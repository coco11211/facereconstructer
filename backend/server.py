#!/usr/bin/env python3
"""
Simple server process to keep Python runtime alive
This helps with faster processing by keeping models loaded
"""

import sys
import time

def main():
    print("Python backend server started", file=sys.stderr)
    print("Ready for processing requests", file=sys.stderr)
    sys.stderr.flush()

    # Keep the process alive
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("Server shutting down", file=sys.stderr)
        sys.exit(0)

if __name__ == '__main__':
    main()
