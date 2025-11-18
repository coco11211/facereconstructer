# Assets Directory

Place application assets here:

- `icon.png` - Application icon (512x512 recommended)
- `icon.ico` - Windows icon (for installer)
- Other assets as needed

## Creating Icons

You can generate icons from a single PNG:

### Using online tools:
- [ICO Convert](https://icoconvert.com/)
- [CloudConvert](https://cloudconvert.com/png-to-ico)

### Using command line:
```bash
# Using ImageMagick
convert icon.png -define icon:auto-resize=256,128,96,64,48,32,16 icon.ico
```

The application will use a default icon if none is provided.
