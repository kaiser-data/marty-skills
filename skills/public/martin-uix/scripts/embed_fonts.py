#!/usr/bin/env python3
"""Inline {{FONT:path}} placeholders as base64 woff2 data URIs.

Usage: embed_fonts.py SRC.html OUT.html

Relative font paths resolve against this skill's directory first (so
`assets/fonts/newsreader-400.woff2` works), then against SRC's directory.
Fails if any placeholder is left or a font file is missing.
"""
import base64
import pathlib
import re
import sys

SKILL = pathlib.Path(__file__).resolve().parent.parent
PAT = re.compile(r"\{\{FONT:([^}]+)\}\}")


def resolve(raw: str, src_dir: pathlib.Path) -> pathlib.Path:
    p = pathlib.Path(raw).expanduser()
    if p.is_absolute():
        return p
    for base in (SKILL, src_dir):
        if (base / p).is_file():
            return base / p
    raise FileNotFoundError(raw)


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    html = src.read_text(encoding="utf-8")
    cache: dict[str, str] = {}

    def sub(m: re.Match) -> str:
        key = m.group(1).strip()
        if key not in cache:
            data = resolve(key, src.parent).read_bytes()
            cache[key] = "data:font/woff2;base64," + base64.b64encode(data).decode()
        return cache[key]

    html = PAT.sub(sub, html)
    if "{{FONT:" in html:
        sys.exit("unresolved {{FONT:...}} placeholder left")
    out.write_text(html, encoding="utf-8")
    print(f"{out}  {len(html) // 1024} KB  ({len(cache)} fonts embedded)")


if __name__ == "__main__":
    main()
