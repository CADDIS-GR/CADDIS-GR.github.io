#!/usr/bin/env python3
"""Add missing field-log and research pages to sitemap.xml.

Both indexes live in CADDIS-GR/fly-fishing-hub (served at /fly-fishing-hub/),
while sitemap.xml lives in CADDIS-GR.github.io. Read the published FIELD LOG
and RESEARCH indexes and add any linked page not yet in sitemap.xml.
Existing entries are left untouched.
"""
import re
import sys
import urllib.request

BASE = "https://caddis-gr.github.io"
HUB_RAW = "https://raw.githubusercontent.com/CADDIS-GR/fly-fishing-hub/main"
SITEMAP = "sitemap.xml"

SOURCES = [
    {
        "name": "field-log",
        "index_url": f"{HUB_RAW}/field-log/index.html",
        "pattern": r"logs/([A-Za-z0-9._-]+\.html)",
        "url_prefix": f"{BASE}/fly-fishing-hub/field-log/logs/",
        "anchor_loc": f"{BASE}/fly-fishing-hub/field-log/",
        "priority": "0.8",
    },
    {
        "name": "research",
        "index_url": f"{HUB_RAW}/research/index.html",
        # Card links are relative hrefs ending in .html, possibly nested
        # under archive/. Navigation links start with ../ and are excluded
        # because the pattern only allows word chars, dot, dash, slash
        # without a leading dot segment.
        "pattern": r'class="content-card" href="((?:[A-Za-z0-9._-]+/)*[A-Za-z0-9._-]+\.html)"',
        "url_prefix": f"{BASE}/fly-fishing-hub/research/",
        "anchor_loc": f"{BASE}/fly-fishing-hub/research/",
        "priority": "0.7",
    },
]


def fetch(url):
    with urllib.request.urlopen(url, timeout=30) as resp:
        return resp.read().decode("utf-8", "replace")


def insert_after_anchor(text, anchor_loc, urls, priority):
    if not urls:
        return text, True
    blocks = "".join(
        "  <url>\n"
        f"    <loc>{url}</loc>\n"
        "    <changefreq>monthly</changefreq>\n"
        f"    <priority>{priority}</priority>\n"
        "  </url>\n"
        for url in urls
    )
    pattern = re.compile(
        r"(  <url>\n    <loc>" + re.escape(anchor_loc) + r"</loc>\n"
        r"    <changefreq>[^<]+</changefreq>\n"
        r"    <priority>[^<]+</priority>\n  </url>\n)"
    )
    new_text, count = pattern.subn(lambda m: m.group(1) + blocks, text, count=1)
    return new_text, count == 1


with open(SITEMAP, encoding="utf-8") as f:
    text = f.read()

added = []
for src in SOURCES:
    index_html = fetch(src["index_url"])
    files = sorted(set(re.findall(src["pattern"], index_html)), reverse=True)
    # The research index links to itself only via ../research/index.html,
    # which the pattern excludes; guard anyway.
    files = [name for name in files if name != "index.html"]
    if not files:
        print(f"no links found in {src['name']} index; sitemap left unchanged",
              file=sys.stderr)
        sys.exit(1)
    existing = set(re.findall(r"<loc>([^<]+)</loc>", text))
    missing = [
        src["url_prefix"] + name
        for name in files
        if src["url_prefix"] + name not in existing
    ]
    text, ok = insert_after_anchor(text, src["anchor_loc"], missing,
                                   src["priority"])
    if not ok:
        print(f"anchor entry for {src['name']} not found; sitemap left unchanged",
              file=sys.stderr)
        sys.exit(1)
    added.extend(missing)

if not added:
    print("sitemap already up to date")
    sys.exit(0)

with open(SITEMAP, "w", encoding="utf-8") as f:
    f.write(text)
print("added:", *added, sep="\n  ")
