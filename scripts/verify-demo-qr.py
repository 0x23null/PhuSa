#!/usr/bin/env python3
"""Decode shipped *demo* QR rasters at native and rendered sizes. Needs opencv-python-headless."""
from pathlib import Path
import sys

try:
    import cv2
except ImportError:
    sys.exit("Missing OpenCV. Install opencv-python-headless in a QA-only Python environment; no app dependency is needed.")

ASSETS = Path(__file__).resolve().parents[1] / "apps/mobile/assets/qr"
CASES = {
    "member-demo.png": ("PHUSA-DEMO:MEMBER:PS-2026-0842", [180, 206, 226]),
    "payment-demo.png": ("PHUSA DEMO ONLY - NO PAYMENT", [150, 166, 186]),
}
detector = cv2.QRCodeDetector()
for name, (expected, sizes) in CASES.items():
    image = cv2.imread(str(ASSETS / name))
    if image is None or image.shape[0] != image.shape[1]:
        sys.exit(f"{name}: missing, invalid or non-square PNG")
    for size in sorted({*sizes, image.shape[0]}):
        raster = cv2.resize(image, (size, size), interpolation=cv2.INTER_AREA)
        text, corners, _ = detector.detectAndDecode(raster)
        if corners is None or text != expected:
            sys.exit(f"{name} at {size}px: expected {expected!r}, decoded {text!r}")
        print(f"PASS {name} @ {size}px: {text}")
