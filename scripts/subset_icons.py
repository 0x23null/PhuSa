"""Run after adding icons: python -m pip install 'fonttools[woff]' && python scripts/subset_icons.py"""
import re
from pathlib import Path
from shutil import copyfile

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
source = root / "node_modules/material-symbols"
dest = root / "public/fonts"
font = TTFont(source / "material-symbols-outlined.woff2")
chars = {glyph: chr(code) for code, glyph in font.getBestCmap().items() if code < 128}
# Include icon names in screen templates and in JS switching icons at runtime.
words = set()
for script in (root / "src").rglob("*.js"):
    words.update(re.findall(r"[a-z0-9_]+", script.read_text()))

def used(first, rule):
    name = "".join(chars.get(g, "?") for g in [first, *rule.Component])
    return name in words

for lookup in font["GSUB"].table.LookupList.Lookup:
    for sub in lookup.SubTable:
        table = getattr(sub, "ExtSubTable", sub)
        if hasattr(table, "ligatures"):
            for first, rules in table.ligatures.items():
                table.ligatures[first] = [rule for rule in rules if used(first, rule)]

subsetter = subset.Subsetter()
subsetter.populate(text="abcdefghijklmnopqrstuvwxyz0123456789_")
subsetter.subset(font)
# Only the fill and weight axes change in our UI.
instantiateVariableFont(font, {"opsz": 24, "GRAD": 0, "wght": (400, 500)}, inplace=True)
font.save(root / "src/brand/phusa-symbols.woff2")
copyfile(source / "LICENSE", dest / "material-symbols-LICENSE.txt")
