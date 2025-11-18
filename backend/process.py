#!/usr/bin/env python3
"""
Face Analysis Processing Script
Performs depth map generation, facial landmark detection, and artistic B&W conversion
"""

import sys
import json
import base64
import io
import cv2
import numpy as np
from PIL import Image
import mediapipe as mp
import traceback

# Import depth estimation (will be lazy loaded to save startup time)
depth_model = None


def load_depth_model():
    """Lazy load the depth estimation model"""
    global depth_model
    if depth_model is None:
        try:
            import torch
            # Use MiDaS small model for faster processing
            depth_model = torch.hub.load('intel-isl/MiDaS', 'MiDaS_small')
            depth_model.eval()
            if torch.cuda.is_available():
                depth_model = depth_model.cuda()
        except Exception as e:
            print(f"Warning: Could not load depth model: {e}", file=sys.stderr)
            depth_model = None
    return depth_model


def load_image_from_path(image_path):
    """Load image from file path"""
    try:
        # Handle both file paths and base64 data URLs
        if image_path.startswith('data:image'):
            # Extract base64 data
            header, encoded = image_path.split(',', 1)
            data = base64.b64decode(encoded)
            image = Image.open(io.BytesIO(data))
            # Convert to RGB if necessary
            if image.mode != 'RGB':
                image = image.convert('RGB')
            return cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)
        else:
            # Load from file path
            image = cv2.imread(image_path)
            if image is None:
                raise ValueError(f"Could not load image from {image_path}")
            return image
    except Exception as e:
        raise Exception(f"Error loading image: {str(e)}")


def image_to_base64(image, format='PNG'):
    """Convert OpenCV image to base64 data URL"""
    # Convert BGR to RGB
    if len(image.shape) == 3 and image.shape[2] == 3:
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    else:
        image_rgb = image

    # Convert to PIL Image
    pil_image = Image.fromarray(image_rgb)

    # Save to bytes buffer
    buffer = io.BytesIO()
    pil_image.save(buffer, format=format)
    buffer.seek(0)

    # Encode to base64
    img_str = base64.b64encode(buffer.read()).decode()
    mime_type = f'image/{format.lower()}'

    return f'data:{mime_type};base64,{img_str}'


def generate_depth_map(image):
    """Generate depth map using MiDaS model"""
    try:
        import torch
        import torch.nn.functional as F

        model = load_depth_model()
        if model is None:
            # Fallback: simple depth estimation using grayscale
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            depth = cv2.GaussianBlur(gray, (21, 21), 0)
            depth = cv2.normalize(depth, None, 0, 255, cv2.NORM_MINMAX)
            depth_colored = cv2.applyColorMap(depth, cv2.COLORMAP_MAGMA)
            return depth_colored

        # Prepare image for model
        img_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        # Load transforms
        midas_transforms = torch.hub.load('intel-isl/MiDaS', 'transforms')
        transform = midas_transforms.small_transform

        # Transform input
        input_batch = transform(img_rgb)

        if torch.cuda.is_available():
            input_batch = input_batch.cuda()

        # Predict depth
        with torch.no_grad():
            prediction = model(input_batch)
            prediction = F.interpolate(
                prediction.unsqueeze(1),
                size=img_rgb.shape[:2],
                mode='bicubic',
                align_corners=False
            ).squeeze()

        # Convert to numpy
        depth_map = prediction.cpu().numpy()

        # Normalize to 0-255
        depth_map = cv2.normalize(depth_map, None, 0, 255, cv2.NORM_MINMAX, cv2.CV_8U)

        # Apply beautiful colormap
        depth_colored = cv2.applyColorMap(depth_map, cv2.COLORMAP_MAGMA)

        # Enhance contrast
        lab = cv2.cvtColor(depth_colored, cv2.COLOR_BGR2LAB)
        l, a, b = cv2.split(lab)
        clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8, 8))
        l = clahe.apply(l)
        enhanced = cv2.merge([l, a, b])
        depth_colored = cv2.cvtColor(enhanced, cv2.COLOR_LAB2BGR)

        return depth_colored

    except Exception as e:
        print(f"Depth map error: {str(e)}", file=sys.stderr)
        # Fallback method
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        depth = cv2.GaussianBlur(gray, (21, 21), 0)
        depth = cv2.normalize(depth, None, 0, 255, cv2.NORM_MINMAX)
        return cv2.applyColorMap(depth, cv2.COLORMAP_MAGMA)


def detect_landmarks(image):
    """Detect facial landmarks and draw them on the image"""
    try:
        # Initialize MediaPipe Face Mesh
        mp_face_mesh = mp.solutions.face_mesh
        mp_drawing = mp.solutions.drawing_utils
        mp_drawing_styles = mp.solutions.drawing_styles

        # Create a copy for drawing
        output_image = image.copy()

        # Convert to RGB for MediaPipe
        rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        # Process with Face Mesh
        with mp_face_mesh.FaceMesh(
            static_image_mode=True,
            max_num_faces=1,
            refine_landmarks=True,
            min_detection_confidence=0.5
        ) as face_mesh:

            results = face_mesh.process(rgb_image)

            if not results.multi_face_landmarks:
                # No face detected, return original with message
                cv2.putText(output_image, "No face detected", (50, 50),
                           cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)
                return output_image

            # Draw face mesh with custom style
            for face_landmarks in results.multi_face_landmarks:
                # Create a dark overlay for better visibility
                overlay = output_image.copy()
                cv2.rectangle(overlay, (0, 0), (output_image.shape[1], output_image.shape[0]),
                            (0, 0, 0), -1)
                output_image = cv2.addWeighted(output_image, 0.3, overlay, 0.7, 0)

                # Define important landmark connections (jawline, eyes, nose, mouth)
                # Jawline
                jawline_indices = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288,
                                  397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136,
                                  172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]

                # Draw enhanced landmarks
                h, w = output_image.shape[:2]

                # Draw all facial landmarks
                for idx, landmark in enumerate(face_landmarks.landmark):
                    x = int(landmark.x * w)
                    y = int(landmark.y * h)

                    # Color code different regions
                    if idx in jawline_indices:
                        color = (255, 100, 255)  # Pink for jawline
                        radius = 3
                    elif idx in range(33, 133):  # Eyes region
                        color = (100, 255, 255)  # Cyan for eyes
                        radius = 2
                    elif idx in range(1, 17):  # Nose region
                        color = (100, 255, 100)  # Green for nose
                        radius = 2
                    elif idx in range(61, 91):  # Mouth region
                        color = (255, 255, 100)  # Yellow for mouth
                        radius = 2
                    else:
                        color = (255, 255, 255)  # White for others
                        radius = 1

                    cv2.circle(output_image, (x, y), radius, color, -1)
                    cv2.circle(output_image, (x, y), radius + 1, (0, 0, 0), 1)

                # Draw connections for face contours
                mp_drawing.draw_landmarks(
                    image=output_image,
                    landmark_list=face_landmarks,
                    connections=mp_face_mesh.FACEMESH_TESSELATION,
                    landmark_drawing_spec=None,
                    connection_drawing_spec=mp_drawing_styles.DrawingSpec(
                        color=(80, 80, 80), thickness=1, circle_radius=1)
                )

                mp_drawing.draw_landmarks(
                    image=output_image,
                    landmark_list=face_landmarks,
                    connections=mp_face_mesh.FACEMESH_CONTOURS,
                    landmark_drawing_spec=None,
                    connection_drawing_spec=mp_drawing_styles.DrawingSpec(
                        color=(180, 180, 180), thickness=1, circle_radius=1)
                )

        return output_image

    except Exception as e:
        print(f"Landmark detection error: {str(e)}", file=sys.stderr)
        traceback.print_exc(file=sys.stderr)
        cv2.putText(image, f"Error: {str(e)}", (50, 50),
                   cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)
        return image


def convert_to_artistic_bw(image):
    """Convert image to artistic black and white"""
    try:
        # Convert to grayscale
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

        # Apply bilateral filter for edge preservation
        bilateral = cv2.bilateralFilter(gray, 9, 75, 75)

        # Enhance contrast using CLAHE
        clahe = cv2.createCLAHE(clipLimit=4.0, tileGridSize=(8, 8))
        enhanced = clahe.apply(bilateral)

        # Apply unsharp masking for sharpness
        gaussian = cv2.GaussianBlur(enhanced, (0, 0), 2.0)
        sharpened = cv2.addWeighted(enhanced, 1.5, gaussian, -0.5, 0)

        # Adjust levels for dramatic effect
        # Darken shadows and brighten highlights
        adjusted = np.clip(sharpened * 1.2 - 20, 0, 255).astype(np.uint8)

        # Add slight vignette effect
        rows, cols = adjusted.shape
        kernel_x = cv2.getGaussianKernel(cols, cols / 2)
        kernel_y = cv2.getGaussianKernel(rows, rows / 2)
        kernel = kernel_y * kernel_x.T
        mask = kernel / kernel.max()
        vignette = adjusted * mask
        vignette = np.clip(vignette, 0, 255).astype(np.uint8)

        # Convert back to BGR for consistency
        result = cv2.cvtColor(vignette, cv2.COLOR_GRAY2BGR)

        return result

    except Exception as e:
        print(f"B&W conversion error: {str(e)}", file=sys.stderr)
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        return cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)


def main():
    """Main processing function"""
    try:
        if len(sys.argv) < 3:
            raise ValueError("Usage: process.py <image_path> <operations_json>")

        image_path = sys.argv[1]
        operations = json.loads(sys.argv[2])

        # Load image
        image = load_image_from_path(image_path)

        # Resize if too large (for performance)
        max_dimension = 1920
        h, w = image.shape[:2]
        if max(h, w) > max_dimension:
            scale = max_dimension / max(h, w)
            new_w = int(w * scale)
            new_h = int(h * scale)
            image = cv2.resize(image, (new_w, new_h), interpolation=cv2.INTER_AREA)

        # Process based on selected operations
        results = {}

        if operations.get('depthMap', False):
            print("Generating depth map...", file=sys.stderr)
            depth_map = generate_depth_map(image)
            results['depthMap'] = image_to_base64(depth_map)

        if operations.get('landmarks', False):
            print("Detecting landmarks...", file=sys.stderr)
            landmarks_image = detect_landmarks(image)
            results['landmarks'] = image_to_base64(landmarks_image)

        if operations.get('blackWhite', False):
            print("Converting to artistic B&W...", file=sys.stderr)
            bw_image = convert_to_artistic_bw(image)
            results['blackWhite'] = image_to_base64(bw_image)

        # Output results as JSON
        print(json.dumps(results))
        sys.exit(0)

    except Exception as e:
        error_msg = {
            'error': str(e),
            'traceback': traceback.format_exc()
        }
        print(json.dumps(error_msg), file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
