# SEO Audit for Next.js (www.dekoratifpergola.com)
# Usage:
#   py tools/seo-audit.py
#   py tools/seo-audit.py http://localhost:3000

from __future__ import annotations

import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"

ROUTES = [
    "/",
    "/hakkimizda",
    "/hizmetler",
    "/urunler",
    "/sss",
    "/iletisim",
    "/sitemap.xml",
    "/robots.txt",
]


def fetch(path: str) -> tuple[int, str]:
    url = f"{BASE.rstrip('/')}{path}"
    req = urllib.request.Request(url, headers={"User-Agent": "SEO-Audit/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=15) as res:
            body = res.read().decode("utf-8", errors="replace")
            return res.status, body
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        return exc.code, body


def extract(pattern: str, html: str) -> list[str]:
    return re.findall(pattern, html, flags=re.I | re.S)


def audit_html(path: str, status: int, html: str) -> dict:
    titles = extract(r"<title>(.*?)</title>", html)
    descriptions = extract(r'<meta\s+name=["\']description["\']\s+content=["\'](.*?)["\']', html)
    canonicals = extract(r'<link\s+rel=["\']canonical["\']\s+href=["\'](.*?)["\']', html)
    robots = extract(r'<meta\s+name=["\']robots["\']\s+content=["\'](.*?)["\']', html)
    h1s = [re.sub(r"<[^>]+>", "", h).strip() for h in extract(r"<h1[^>]*>(.*?)</h1>", html)]
    og_title = extract(r'<meta\s+property=["\']og:title["\']\s+content=["\'](.*?)["\']', html)
    og_desc = extract(r'<meta\s+property=["\']og:description["\']\s+content=["\'](.*?)["\']', html)
    og_image = extract(r'<meta\s+property=["\']og:image["\']\s+content=["\'](.*?)["\']', html)
    og_url = extract(r'<meta\s+property=["\']og:url["\']\s+content=["\'](.*?)["\']', html)
    twitter = extract(r'<meta\s+name=["\']twitter:card["\']\s+content=["\'](.*?)["\']', html)
    jsonld = "application/ld+json" in html.lower()
    missing_alt = 0
    for attrs in extract(r"<img\b([^>]*)>", html):
        if not re.search(r"\balt\s*=", attrs, re.I):
            missing_alt += 1
    internal_links = extract(r'href=["\'](/[^"\']*|https://www\.dekoratifpergola\.com[^"\']*)["\']', html)

    title = re.sub(r"\s+", " ", titles[0]).strip() if titles else ""
    desc = descriptions[0] if descriptions else ""
    issues: list[str] = []

    if status != 200:
        issues.append(f"HTTP {status}")
    if not title:
        issues.append("Missing title")
    elif not (30 <= len(title) <= 70):
        issues.append(f"Title length {len(title)} (ideal 30-70)")
    if not desc:
        issues.append("Missing meta description")
    elif not (70 <= len(desc) <= 170):
        issues.append(f"Description length {len(desc)} (ideal 70-170)")
    if not canonicals:
        issues.append("Missing canonical")
    if len(h1s) != 1:
        issues.append(f"H1 count={len(h1s)} (expected 1)")
    if not (og_title and og_desc and og_image and og_url):
        issues.append("Incomplete Open Graph")
    if not twitter:
        issues.append("Missing Twitter card")
    if not jsonld:
        issues.append("Missing JSON-LD")
    if missing_alt:
        issues.append(f"{missing_alt} images missing alt")
    if "pergole" not in html.lower():
        issues.append("Keyword 'pergole' not found")

    return {
        "url": path,
        "status": status,
        "title": title,
        "title_len": len(title),
        "description": (desc[:90] + "...") if len(desc) > 90 else desc,
        "description_len": len(desc),
        "h1_count": len(h1s),
        "h1": h1s[0] if h1s else "",
        "canonical": canonicals[0] if canonicals else "",
        "robots": robots[0] if robots else "(default indexable)",
        "og": bool(og_title and og_desc and og_image and og_url),
        "twitter": bool(twitter),
        "jsonld": jsonld,
        "internal_links": len(set(internal_links)),
        "missing_alt": missing_alt,
        "issues": issues,
    }


def main() -> None:
    print("=== DECORATIFPERGOLA SEO AUDIT (Next.js) ===")
    print(f"Base: {BASE}\n")

    # Special endpoints
    for path in ("/robots.txt", "/sitemap.xml"):
        status, body = fetch(path)
        ok = status == 200 and bool(body.strip())
        print(f"[{'PASS' if ok else 'FAIL'}] {path} -> HTTP {status}")
        if path == "/robots.txt" and "sitemap.xml" not in body.lower():
            print("  - robots.txt missing Sitemap directive")
        print()

    all_ok = True
    for path in ("/", "/hakkimizda", "/hizmetler", "/urunler", "/sss", "/iletisim"):
        status, html = fetch(path)
        result = audit_html(path, status, html)
        status_label = "PASS" if not result["issues"] else "WARN"
        if result["issues"]:
            all_ok = False
        print(f"[{status_label}] {result['url']} (HTTP {result['status']})")
        print(f"  Title ({result['title_len']}): {result['title']}")
        print(f"  Desc ({result['description_len']}): {result['description']}")
        print(f"  H1 ({result['h1_count']}): {result['h1']}")
        print(f"  Canonical: {result['canonical']}")
        print(f"  Robots: {result['robots']}")
        print(f"  OG/Twitter/JSON-LD: {result['og']}/{result['twitter']}/{result['jsonld']}")
        print(f"  Internal links: {result['internal_links']} | Missing alt: {result['missing_alt']}")
        for issue in result["issues"]:
            print(f"  - {issue}")
        print()

    print("Overall:", "PASS" if all_ok else "WARNINGS PRESENT")


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    main()
