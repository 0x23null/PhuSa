"""Subset Material Symbols Outlined into compact static TTF fonts (outlined + filled)
with deterministic Private Use Area codepoints so Android renders crisp vector icons
with zero ligature bugs and minimal bundle size.

Requires: fonttools[woff] and material-symbols WOFF2/TTF source.
"""
import re
import sys
from pathlib import Path
from shutil import copyfile

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._c_m_a_p import CmapSubtable
from fontTools.varLib.instancer import instantiateVariableFont

MOBILE_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = MOBILE_ROOT.parents[1]
FONTS_DST = MOBILE_ROOT / "assets" / "fonts"
GLYPH_MAP_TS = MOBILE_ROOT / "src" / "components" / "iconGlyphMap.ts"

# Explicit allowlist covering every icon used across all 25 member screens + chrome
REQUIRED_ICONS = {
    "ac_unit",
    "accessibility_new",
    "add",
    "add_circle",
    "arrow_back",
    "arrow_forward",
    "arrow_upward",
    "assignment",
    "autorenew",
    "build",
    "calendar_month",
    "calendar_today",
    "check",
    "check_circle",
    "chevron_right",
    "close",
    "cloud_download",
    "content_copy",
    "delete",
    "edit_note",
    "edit_square",
    "error_outline",
    "event_available",
    "event_note",
    "expand_less",
    "expand_more",
    "fitness_center",
    "home",
    "hourglass_top",
    "info",
    "laptop_mac",
    "logout",
    "notifications",
    "pause_circle",
    "person",
    "qr_code_2",
    "refresh",
    "replay",
    "restart_alt",
    "schedule",
    "self_improvement",
    "settings",
    "trending_up",
    "undo",
    "visibility",
    "visibility_off",
    "wifi_off",
}


def find_source_font() -> tuple[Path, Path]:
    candidates = [
        REPO_ROOT / "node_modules" / "material-symbols",
        Path("/tmp/phusa-icons/node_modules/material-symbols"),
    ]
    for base in candidates:
        for fname in ("material-symbols-outlined.woff2", "MaterialSymbolsOutlined[FILL,GRAD,opsz,wght].ttf"):
            fp = base / fname
            if fp.exists():
                return fp, base / "LICENSE"
    raise FileNotFoundError("Could not find material-symbols source font.")


def collect_icons() -> list[str]:
    icons = set(REQUIRED_ICONS)
    for folder in (MOBILE_ROOT / "src", MOBILE_ROOT / "app"):
        if not folder.exists():
            continue
        for f in folder.rglob("*.ts*"):
            txt = f.read_text(encoding="utf-8", errors="ignore")
            icons.update(re.findall(r'name=["\']([a-z0-9_]+)["\']', txt))
            icons.update(re.findall(r'icon:\s*["\']([a-z0-9_]+)["\']', txt))
    return sorted(icons)


def resolve_ligature_glyphs(font: TTFont, icon_names: list[str]) -> dict[str, str]:
    cmap = font.getBestCmap()
    code_to_char = {g: chr(c) for c, g in cmap.items() if c < 128}
    icon_set = set(icon_names)
    resolved: dict[str, str] = {}

    if "GSUB" not in font:
        raise RuntimeError("Source font has no GSUB table")

    for lookup in font["GSUB"].table.LookupList.Lookup:
        for sub in lookup.SubTable:
            table = getattr(sub, "ExtSubTable", sub)
            if not hasattr(table, "ligatures"):
                continue
            for first, rules in table.ligatures.items():
                first_ch = code_to_char.get(first)
                if not first_ch:
                    continue
                for rule in rules:
                    chars = [first_ch]
                    ok = True
                    for g in rule.Component:
                        ch = code_to_char.get(g)
                        if not ch:
                            ok = False
                            break
                        chars.append(ch)
                    if not ok:
                        continue
                    name = "".join(chars)
                    if name in icon_set and name not in resolved:
                        resolved[name] = rule.LigGlyph
    return resolved


def build_static_pua_font(
    source_path: Path,
    dst_path: Path,
    glyph_mapping: dict[str, int],
    fill: int,
    wght: int,
    family_name: str,
) -> None:
    font = TTFont(source_path)
    # Remove GSUB ligatures after mapping exact glyphs to PUA codepoints
    pua_map = {code: glyph_name for glyph_name, code in glyph_mapping.items()}

    # Subset strictly to .notdef + target glyphs
    keep_glyphs = {".notdef", *glyph_mapping.keys()}
    options = subset.Options()
    options.name_IDs = ["*"]
    options.notdef_outline = True
    options.layout_features = []  # drop GSUB/GPOS; direct PUA lookup is faster and safer
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(glyphs=keep_glyphs)
    subsetter.subset(font)

    # Instantiate static variable axes
    instantiateVariableFont(
        font,
        {"opsz": 24, "GRAD": 0, "wght": wght, "FILL": fill},
        inplace=True,
    )

    # Rebuild cmap cleanly with only our PUA mapping (format 4 + 12 for full Android compatibility)
    cmap_table = font["cmap"]
    new_tables = []
    for platform_id, enc_id, fmt in [(3, 1, 4), (0, 3, 4), (3, 10, 12)]:
        sub = CmapSubtable.newSubtable(fmt)
        sub.platformID = platform_id
        sub.platEncID = enc_id
        sub.language = 0
        sub.cmap = dict(pua_map)
        new_tables.append(sub)
    cmap_table.tables = new_tables

    # Update font name table so Android registers outlined and filled as distinct families
    name_table = font["name"]
    ps_name = family_name.replace(" ", "")
    for rec in name_table.names:
        if rec.nameID in (1, 16):
            rec.string = family_name
        elif rec.nameID in (2, 17):
            rec.string = "Regular"
        elif rec.nameID == 4:
            rec.string = family_name
        elif rec.nameID == 6:
            rec.string = ps_name

    # Output TTF (Android native Typeface loads TTF reliably)
    font.flavor = None
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    font.save(dst_path)


def main() -> None:
    source_path, license_path = find_source_font()
    print(f"Using source font: {source_path}")
    raw_font = TTFont(source_path)
    icon_names = sorted(REQUIRED_ICONS)
    resolved = resolve_ligature_glyphs(raw_font, icon_names)

    missing = [n for n in icon_names if n not in resolved]
    if missing:
        print(f"WARNING: missing glyphs skipped: {missing}", file=sys.stderr)

    found_icons = [n for n in icon_names if n in resolved]
    # Assign deterministic PUA codepoints starting at U+E000
    icon_to_code: dict[str, int] = {}
    glyph_to_code: dict[str, int] = {}
    for idx, name in enumerate(found_icons):
        code = 0xE000 + idx
        glyph = resolved[name]
        icon_to_code[name] = code
        glyph_to_code[glyph] = code

    out_outlined = FONTS_DST / "phusa-symbols-outlined.ttf"
    out_filled = FONTS_DST / "phusa-symbols-filled.ttf"

    build_static_pua_font(source_path, out_outlined, glyph_to_code, fill=0, wght=400, family_name="PhuSaSymbolsOutlined")
    build_static_pua_font(source_path, out_filled, glyph_to_code, fill=1, wght=500, family_name="PhuSaSymbolsFilled")

    if license_path.exists():
        copyfile(license_path, FONTS_DST / "material-symbols-LICENSE.txt")

    # Generate TypeScript glyph map
    lines = [
        "// Auto-generated by apps/mobile/scripts/subset_icons.py. Do not edit manually.",
        "export const ICON_GLYPHS = {",
    ]
    for name, code in icon_to_code.items():
        lines.append(f"  '{name}': '\\u{code:04X}',")
    lines.append("} as const;")
    lines.append("")
    lines.append("export type IconName = keyof typeof ICON_GLYPHS;")
    lines.append("")
    GLYPH_MAP_TS.parent.mkdir(parents=True, exist_ok=True)
    GLYPH_MAP_TS.write_text("\n".join(lines), encoding="utf-8")

    print(f"OK  Icons mapped: {len(found_icons)}")
    print(f"OK  {out_outlined.name}: {out_outlined.stat().st_size} bytes ({out_outlined.stat().st_size/1024:.1f} KB)")
    print(f"OK  {out_filled.name}:   {out_filled.stat().st_size} bytes ({out_filled.stat().st_size/1024:.1f} KB)")


if __name__ == "__main__":
    main()
