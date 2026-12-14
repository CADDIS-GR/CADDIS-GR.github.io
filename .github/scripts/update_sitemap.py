#!/usr/bin/env python3
"""Add missing field-log pages to sitemap.xml.

The field logs live in a different repository (CADDIS-GR/fly-fishing-hub,
served at /fly-fishing-hub/), while sitemap.xml lives in this repository
(CADDIS-GR.github.io). So instead of scanning a local folder, read the
published FIELD LOG index from the hub repo and add any linked log page
that is not yet in sitemap.xml. Existing entries are left untouched.
"""
import re
import sys
import urllib.request

BASE = "https://caddis-gr.github.io"
INDEX_URL = (
    "https://raw.githubusercontent.com/CADDIS-GR/fly-fishing-hub"
    "/main/field-log/index.html"
)
SITEMAP = "sitemap.xml"
ANCHOR_LOC = BASE + "/fly-fishing-hub/field-log/"

with urllib.request.urlopen(INDEX_URL, timeout=30) as resp:
    index_html = resp.read().decode("utf-8", "replace")

log_files = sorted(set(re.findall(r"logs/([A-Za-z0-9._-]+\.html)", index_html)), reverse=True)
if not log_files:
    print("no log links found in FIELD LOG index; sitemap left unchanged", file=sys.stderr)
    sys.exit(1)

with open(SITEMAP, encoding="utf-8") as f:
    text = f.read()

existing = set(re.findall(r"<loc>([^<]+)</loc>", text))
missing = [
    f"{BASE}/fly-fishing-hub/field-log/logs/{name}"
    for name in log_files
    if f"{BASE}/fly-fishing-hub/field-log/logs/{name}" not in existing
]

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
