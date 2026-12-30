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

# The ticket has 4 dp padding around its 226 dp raster and a 20 dp clipped
# paper radius. Model that clip independently of the device renderer. Check
# that no dark modules are cut and the four-module quiet band is retained.
# Read the QR version from its decoded straight grid, not guessed payload size.
import numpy as np

member = cv2.imread(str(ASSETS / "member-demo.png"))
for size in (180, 206, 226, member.shape[0]):
    raster = cv2.resize(member, (size, size), interpolation=cv2.INTER_AREA)
    _, _, grid = detector.detectAndDecode(raster)
    pitch = size / (grid.shape[0] + 8)
    yy, xx = np.nonzero(np.max(raster, axis=2) < 100)
    quiet = min(xx.min(), yy.min(), size - 1 - xx.max(), size - 1 - yy.max())
    # Rounding/resampling at screen size can shift the threshold by one pixel.
    assert quiet >= 4 * pitch - 1, (size, quiet, pitch)

# Current ticket layout, at 1x and 2x density (equivalent pixel geometry).
for density in (1, 2):
    size, padding, radius = 226 * density, 4 * density, 20 * density
    card_size = size + 2 * padding
    raster = cv2.resize(member, (size, size), interpolation=cv2.INTER_AREA)
    card = cv2.copyMakeBorder(raster, padding, padding, padding, padding,
                              cv2.BORDER_CONSTANT, value=(240, 250, 255))
    mask = np.zeros((card_size, card_size), dtype=np.uint8)
    cv2.rectangle(mask, (radius, 0), (card_size-radius-1, card_size-1), 255, -1)
    cv2.rectangle(mask, (0, radius), (card_size-1, card_size-radius-1), 255, -1)
    for x in (radius, card_size-radius-1):
        for y in (radius, card_size-radius-1):
            cv2.circle(mask, (x, y), radius, 255, -1)
    assert not np.any((np.max(card, axis=2) < 100) & (mask == 0)), "clip cuts QR modules"
    card[mask == 0] = (91, 147, 236)  # copper ticket underneath
    decoded, _, _ = detector.detectAndDecode(card)
    assert decoded == CASES["member-demo.png"][0], (density, decoded)
    print(f"PASS rounded ticket model @{density}x: dark modules preserved, decoded {decoded}")
