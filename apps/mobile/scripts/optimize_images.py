"""Compress all raster images for apps/mobile to WebP strictly under 100 KB,
and generate crisp supersampled brand PNG icons matching src/brand/phusa-stacked.svg.
"""
from pathlib import Path
from PIL import Image, ImageDraw

MOBILE_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = MOBILE_ROOT.parents[1]
SRC_IMAGES = REPO_ROOT / "public" / "images"
DST_IMAGES = MOBILE_ROOT / "assets" / "images"
ASSETS = MOBILE_ROOT / "assets"
MAX_BYTES = 100 * 1024  # strictly < 100 KB


def compress_to_webp(src: Path, dst: Path, max_width: int, start_q: int = 80) -> int:
    img = Image.open(src).convert("RGB")
    if img.width > max_width:
        new_h = round(img.height * (max_width / img.width))
        img = img.resize((max_width, new_h), Image.Resampling.LANCZOS)

    dst.parent.mkdir(parents=True, exist_ok=True)
    for q in range(start_q, 24, -5):
        img.save(dst, "WEBP", quality=q, method=6)
        size = dst.stat().st_size
        if size < MAX_BYTES:
            return size

    # Fallback: scale down slightly if still >= MAX_BYTES
    scale = 0.85
    while dst.stat().st_size >= MAX_BYTES and scale > 0.35:
        small = img.resize(
            (max(1, round(img.width * scale)), max(1, round(img.height * scale))),
            Image.Resampling.LANCZOS,
        )
        small.save(dst, "WEBP", quality=60, method=6)
        scale -= 0.1
    size = dst.stat().st_size
    if size >= MAX_BYTES:
        raise RuntimeError(f"{dst.name} exceeded 100 KB ({size} bytes)")
    return size


# Exact polygon points from src/brand/phusa-stacked.svg (viewBox 0 0 256 136)
STACKED_POLYS = [
    # P (0, 0)
    [(0, 64), (0, 0), (67, 0), (79, 12), (79, 26), (67, 38), (22, 38), (22, 26), (65, 26), (65, 12), (14, 12), (14, 64)],
    # H (86, 0)
    [(86, 64), (86, 0), (100, 0), (100, 26), (156, 26), (168, 38), (168, 64), (154, 64), (154, 38), (100, 38), (100, 64)],
    # U grave accent (173, 0): M-58 0 H28 V10 H-58 Z
    [(115, 0), (201, 0), (201, 10), (115, 10)],
    # U body (173, 0): M0 15 H14 V52 H69 V0 H83 V52 L71 64 H12 L0 52 Z
    [(173, 15), (187, 15), (187, 52), (242, 52), (242, 0), (256, 0), (256, 52), (244, 64), (185, 64), (173, 52)],
    # S (37, 72): M0 64 V52 H71 V38 H0 V12 L12 0 H85 V12 H14 V26 H73 L85 38 V52 L73 64 Z
    [(37, 136), (37, 124), (108, 124), (108, 110), (37, 110), (37, 84), (49, 72), (122, 72), (122, 84), (51, 84), (51, 98), (110, 98), (122, 110), (122, 124), (110, 136)],
    # A (127, 72): M0 52 L46 0 H72 L84 12 V64 H70 V49 H24 L35 37 H70 V13 H52 L17 52 Z
    [(127, 124), (173, 72), (199, 72), (211, 84), (211, 136), (197, 136), (197, 121), (151, 121), (162, 109), (197, 109), (197, 85), (179, 85), (144, 124)],
]


def draw_stacked_brand(
    size: int,
    bg_color: tuple[int, int, int, int],
    fg_top: tuple[int, int, int, int],
    fg_bottom: tuple[int, int, int, int],
    logo_width_ratio: float = 0.62,
    rounded_ratio: float = 0.0,
) -> Image.Image:
    ss = 2  # supersample for smooth edges
    w = size * ss
    img = Image.new("RGBA", (w, w), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    if bg_color[3] > 0:
        if rounded_ratio > 0:
            draw.rounded_rectangle([0, 0, w - 1, w - 1], radius=round(w * rounded_ratio), fill=bg_color)
        else:
            draw.rectangle([0, 0, w, w], fill=bg_color)

    target_w = w * logo_width_ratio
    scale = target_w / 256.0
    target_h = 136.0 * scale
    ox = (w - target_w) / 2.0
    oy = (w - target_h) / 2.0

    for idx, poly in enumerate(STACKED_POLYS):
        color = fg_top if idx < 4 else fg_bottom
        pts = [(ox + x * scale, oy + y * scale) for x, y in poly]
        draw.polygon(pts, fill=color)

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main() -> None:
    specs = [
        ("auth.webp", "auth.webp", 960, 76),
        ("abcgym_strength_workout.webp", "abcgym_strength_workout.webp", 960, 78),
        ("member_avatar_hai.webp", "member_avatar_hai.webp", 256, 80),
        ("silt_hero_strength.jpg", "silt_hero_strength.webp", 960, 74),
        ("abcgym_editorial_studio.jpg", "abcgym_editorial_studio.webp", 960, 72),
    ]
    print("=== Optimizing content images to WebP < 100 KB ===")
    for src_name, dst_name, max_w, q in specs:
        src = SRC_IMAGES / src_name
        dst = DST_IMAGES / dst_name
        if not src.exists():
            print(f"SKIP missing {src}")
            continue
        size = compress_to_webp(src, dst, max_w, q)
        assert size < MAX_BYTES, f"{dst_name} is {size} bytes (>= {MAX_BYTES})"
        print(f"OK  {dst_name:32s} {size:7d} bytes ({size/1024:.1f} KB)")

    deep_earth = (0x35, 0x25, 0x1D, 255)
    warm_ivory = (0xF8, 0xF5, 0xEF, 255)
    natural_clay = (0xD4, 0x9A, 0x73, 255)
    transparent = (0, 0, 0, 0)

    print("=== Generating brand PNG assets ===")
    ASSETS.mkdir(parents=True, exist_ok=True)
    draw_stacked_brand(1024, deep_earth, warm_ivory, natural_clay, 0.64, 0.0).save(ASSETS / "icon.png")
    draw_stacked_brand(1024, transparent, warm_ivory, natural_clay, 0.50, 0.0).save(ASSETS / "adaptive-icon.png")
    draw_stacked_brand(512, transparent, warm_ivory, natural_clay, 0.80, 0.0).save(ASSETS / "splash-icon.png")
    draw_stacked_brand(48, deep_earth, warm_ivory, natural_clay, 0.68, 0.22).save(ASSETS / "favicon.png")
    for p in ["icon.png", "adaptive-icon.png", "splash-icon.png", "favicon.png"]:
        fp = ASSETS / p
        print(f"OK  {p:32s} {fp.stat().st_size:7d} bytes")


if __name__ == "__main__":
    main()
