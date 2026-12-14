#!/usr/bin/env python3
"""Add missing field-log pages to sitemap.xml.

Scans fly-fishing-hub/field-log/logs/*.html and inserts any URL that is
not already in sitemap.xml, right after the FIELD LOG index entry.
Existing entries, comments and priorities are left untouched.
"""
import glob
import os
import re
import sys

BASE = "https://caddis-gr.github.io"
LOGS_GLOB = "fly-fishing-hub/field-log/logs/*.html"
SITEMAP = "sitemap.xml"
ANCHOR_LOC = BASE + "/fly-fishing-hub/field-log/"

with open(SITEMAP, encoding="utf-8") as f:
    text = f.read()

existing = set(re.findall(r"<loc>([^<]+)</loc>", text))
missing = []
for path in sorted(glob.glob(LOGS_GLOB), reverse=True):
    url = BASE + "/" + path.replace(os.sep, "/")
    if url not in existing:
        missing.append(url)

if not missing:
    print("sitemap already up to date")
    sys.exit(0)

blocks = "".join(
    "  <url>\n"
    f"    <loc>{url}</loc>\n"
    "    <changefreq>monthly</changefreq>\n"
    "    <priority>0.8</priority>\n"
    "  </url>\n"
    for url in missing
)

# Insert after the FIELD LOG index </url> block.
pattern = re.compile(
    r"(  <url>\n    <loc>" + re.escape(ANCHOR_LOC) + r"</loc>\n"
    r"    <changefreq>[^<]+</changefreq>\n"
    r"    <priority>[^<]+</priority>\n  </url>\n)"
)
new_text, count = pattern.subn(lambda m: m.group(1) + blocks, text, count=1)
if count != 1:
    print("anchor entry not found; sitemap left unchanged", file=sys.stderr)
    sys.exit(1)

with open(SITEMAP, "w", encoding="utf-8") as f:
    f.write(new_text)
print("added:", *missing, sep="\n  ")
