"""Search-engine and AI-search tags for every page (6 Dec 2026).

  python3 tools/seo.py            titles from tools/seo_titles.json into content/, then `cms.py apply`,
                                   then the managed <head> block (canonical, Open Graph, JSON-LD) on every page,
                                   and seo/<domain>/ files (robots.txt, sitemap.xml, llms.txt) for launch.

The preview on GitHub Pages stays out of search (robots.txt there says Disallow: /). Canonical links point at
the company's real domains, so when the pages move there they already name their final address. The domain and
URL style live in DOMAINS / CLEAN_URLS below: change them there if the live paths differ.
"""
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOMAINS = {"market": "https://globalmarket.ge/", "import": "https://glob.ge/", "auction": "https://globalauction.ge/"}
CLEAN_URLS = True  # "cars.html" is served as "/cars" on the live sites
START, END = "<!-- seo:start -->", "<!-- seo:end -->"

# page file -> (content key, area, breadcrumb name, include in sitemap)
PAGES = {
    "index.html": ("home", "market", None, True),
    "cars.html": ("cars", "market", "ყველა ავტომობილი", True),
    "car.html": ("car", "market", "ავტომობილი", False),
    "leasing.html": ("leasing", "market", "ლიზინგი", True),
    "sell.html": ("sell", "market", "ავტომობილის გაყიდვა", True),
    "sold.html": ("sold", "market", "გაყიდული ავტომობილები", True),
    "about.html": ("about", "market", "ჩვენ შესახებ", True),
    "contact.html": ("contact", "market", "კონტაქტი", True),
    "compare.html": ("compare", "market", "შედარება", False),
    "favorites.html": ("favorites", "market", "რჩეულები", False),
    "assistant.html": (None, "market", "Global AI", True),
    "404.html": ("notfound", "market", None, False),
    "glob/index.html": ("glob", "import", None, True),
    "glob/transport.html": ("glob-transport", "import", "ტრანსპორტირების კალკულატორი", True),
    "glob/customs.html": ("glob-customs", "import", "განბაჟების კალკულატორი", True),
    "glob/documents.html": ("glob-documents", "import", "საბუთის შემოწმება", True),
    "glob/tracking.html": ("glob-tracking", "import", "კონტეინერის ძიება", True),
    "glob/about.html": ("glob-about", "import", "ჩვენ შესახებ", True),
    "glob/contact.html": ("glob-contact", "import", "კონტაქტი და ოფისები", True),
    "glob/partner.html": ("glob-partner", "import", "პარტნიორობა დილერებისთვის", True),
    "glob/career.html": ("glob-career", "import", "კარიერა", True),
    "glob/call.html": ("glob-call", "import", "მოითხოვე ზარი", True),
    "glob/privacy.html": ("glob-privacy", "import", "კონფიდენციალურობის პოლიტიკა", True),
    "auction/index.html": ("auction", "auction", None, True),
    "auction/rules.html": ("rules", "auction", "აუქციონის წესები", True),
    "auction/lot.html": ("lot", "auction", "ლოტი", False),
}
NOINDEX = {"404.html", "compare.html", "favorites.html"}

ORG_ID = "https://glob.ge/#organization"
ORG = {
    "@type": "Organization", "@id": ORG_ID, "name": "Global Auto Import", "alternateName": ["Global Auto", "გლობალ ავტო"],
    "url": "https://glob.ge/", "logo": "https://globalmarket.ge/logo_premium.png", "foundingDate": "2017",
    "email": "info@glob.ge", "telephone": "+995322424288",
    "address": {"@type": "PostalAddress", "addressLocality": "თბილისი", "addressCountry": "GE"},
    "areaServed": {"@type": "Country", "name": "Georgia"},
    "contactPoint": [
        {"@type": "ContactPoint", "telephone": "+995322424288", "contactType": "sales", "areaServed": "GE", "availableLanguage": ["ka", "en", "ru"]},
        {"@type": "ContactPoint", "telephone": "+995551119942", "contactType": "customer service", "areaServed": "GE", "availableLanguage": ["ka"]},
    ],
}
DEALER = {
    "@type": "AutoDealer", "@id": "https://globalmarket.ge/#autodealer", "name": "Global Market", "url": "https://globalmarket.ge/",
    "image": "https://globalmarket.ge/assets/og-cover.jpg", "telephone": "+995551119942", "priceRange": "$$",
    "parentOrganization": {"@id": ORG_ID},
    "address": {"@type": "PostalAddress", "streetAddress": "დ. აღმაშენებლის ხეივანი #206", "addressLocality": "თბილისი", "addressCountry": "GE"},
    "geo": {"@type": "GeoCoordinates", "latitude": 41.7946276, "longitude": 44.7692874},
    "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "10:00", "closes": "19:00"}],
}
IMPORT_SERVICE = {
    "@type": "Service", "@id": "https://glob.ge/#import", "name": "ავტომობილის ჩამოყვანა ამერიკიდან",
    "serviceType": "Car import from US auctions", "provider": {"@id": ORG_ID}, "areaServed": {"@type": "Country", "name": "Georgia"},
    "description": "ავტომობილის შერჩევა და ყიდვა ამერიკის აუქციონებზე (Copart, IAAI), დაზღვეული გადაზიდვა კონტეინერით ფოთამდე ან ბათუმამდე, განბაჟება და საბუთები.",
}
AUCTION_ORG = {"@type": "Organization", "@id": "https://globalauction.ge/#organization", "name": "Global Auction", "url": "https://globalauction.ge/", "parentOrganization": {"@id": ORG_ID}}
NAMES = {"market": "Global Market", "import": "Global Auto Import", "auction": "Global Auction"}
LANG = {"market": "ka", "import": "ka", "auction": "ka"}


def url_for(path):
    area = PAGES[path][1]
    rel = path.split("/", 1)[1] if area in ("import", "auction") and "/" in path else path
    if CLEAN_URLS:
        rel = "" if rel == "index.html" else rel.removesuffix(".html")
    return DOMAINS[area] + rel


def titles():
    data = json.loads((ROOT / "tools" / "seo_titles.json").read_text())
    changed = 0
    for key, value in data.items():
        if key.startswith("_"):
            continue
        title, desc = value
        assert "—" not in title + desc, f"em dash in {key}"
        f = ROOT / "content" / "pages" / f"{key}.json"
        page = json.loads(f.read_text())
        if page.get("seo") != {"title": title, "description": desc}:
            page["seo"] = {**page.get("seo", {}), "title": title, "description": desc}
            f.write_text(json.dumps(page, ensure_ascii=False, indent=2) + "\n")
            changed += 1
    print("titles changed:", changed)
    subprocess.run([sys.executable, str(ROOT / "tools" / "cms.py"), "apply"], check=True, cwd=ROOT)


def head_block(path, html):
    key, area, crumb, _ = PAGES[path]
    url = url_for(path)
    title = re.search(r"<title[^>]*>(.*?)</title>", html, re.S).group(1).strip()
    desc_m = re.search(r'<meta[^>]*name="description"[^>]*content="([^"]*)"', html)
    desc = desc_m.group(1) if desc_m else ""
    img_m = re.search(r'<meta property="og:image" content="([^"]*)"', html)
    img = img_m.group(1) if img_m else "assets/v8/hero-etron.jpg"
    img = img if img.startswith("http") else DOMAINS[area] + img.lstrip("./").replace("../", "")
    graph = [ORG, {"@type": "WebSite", "@id": DOMAINS[area] + "#website", "url": DOMAINS[area], "name": NAMES[area], "inLanguage": "ka", "publisher": {"@id": ORG_ID}}]
    if area == "market":
        graph.append(DEALER)
    if area == "import":
        graph.append(IMPORT_SERVICE)
    if area == "auction":
        graph.append(AUCTION_ORG)
    page = {"@type": "WebPage", "@id": url + "#webpage", "url": url, "name": title, "description": desc, "inLanguage": "ka", "isPartOf": {"@id": DOMAINS[area] + "#website"}}
    graph.append(page)
    if crumb:
        page["breadcrumb"] = {"@id": url + "#breadcrumb"}
        graph.append({"@type": "BreadcrumbList", "@id": url + "#breadcrumb", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": NAMES[area], "item": DOMAINS[area]},
            {"@type": "ListItem", "position": 2, "name": crumb, "item": url}]})
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, separators=(",", ":"))
    lines = [START,
             f'  <link rel="canonical" href="{url}">',
             f'  <meta property="og:url" content="{url}">',
             f'  <meta property="og:site_name" content="{NAMES[area]}">',
             '  <meta property="og:locale" content="ka_GE">',
             f'  <meta property="og:image:secure_url" content="{img}">',
             '  <meta name="twitter:card" content="summary_large_image">',
             f'  <meta name="robots" content="{"noindex, follow" if path in NOINDEX else "index, follow, max-image-preview:large, max-snippet:-1"}">',
             f'  <script type="application/ld+json">{ld}</script>',
             "  " + END]
    return "\n".join(lines)


def inject():
    for path in PAGES:
        f = ROOT / path
        html = f.read_text()
        block = head_block(path, html)
        if START in html:
            html = re.sub(re.escape(START) + r".*?" + re.escape(END), block.strip(), html, flags=re.S)
        else:
            html = html.replace("</head>", "  " + block + "\n</head>", 1)
        f.write_text(html)
    print("head blocks:", len(PAGES))


def launch_files():
    today = date.today().isoformat()
    for area, base in DOMAINS.items():
        host = base.split("//")[1].strip("/")
        out = ROOT / "seo" / host
        out.mkdir(parents=True, exist_ok=True)
        urls = [url_for(p) for p, v in PAGES.items() if v[1] == area and v[3]]
        (out / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                         + "".join(f"  <url><loc>{u}</loc><lastmod>{today}</lastmod></url>\n" for u in urls) + "</urlset>\n")
        (out / "robots.txt").write_text(
            "# Search engines and AI search assistants are welcome: being quoted by ChatGPT, Claude, Perplexity and\n"
            "# Google's AI answers brings buyers. Only private pages are closed. One group for every bot: a bot named in\n"
            "# its own group ignores the * group, so separate groups would open the private pages to it.\n"
            + "".join(f"User-agent: {bot}\n" for bot in ["*", "Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended"])
            + "Allow: /\nDisallow: /favorites\nDisallow: /compare\n\n"
            + f"Sitemap: {base}sitemap.xml\n")
        pages = "\n".join(f"- [{re.search(r'<title[^>]*>(.*?)</title>', (ROOT / p).read_text(), re.S).group(1).strip()}]({url_for(p)})" for p, v in PAGES.items() if v[1] == area and v[3])
        about = {
            "market": "Global Market sells used cars in Tbilisi, Georgia: cars already in Georgia (customs cleared, can be seen and test-driven), cars on the way from the US, and cars for restoration. Prices are in US dollars and lari. Leasing with a 20% down payment over up to 60 months; marked cars carry a 6-month engine and gearbox warranty. Phone +995 551 11 99 42. Part of Global Auto Import.",
            "import": "Global Auto Import (since 2017) buys cars for customers at US auctions (Copart, IAAI), ships them insured in containers to Poti (Batumi +250 USD), clears customs and prepares documents. Free document check before buying; problem titles prepared for export free of charge. Customs and transport calculators on the site. Offices in Tbilisi, Poti, Batumi, Rustavi and Gori. Phone +995 32 2 42 42 88, info@glob.ge.",
            "auction": "Global Auction is an online car auction in Georgia run by Global Auto: weekly sessions, each lot lasts 1 minute, 500 GEL deposit, winner pays within 3 working days.",
        }[area]
        (out / "llms.txt").write_text(f"# {NAMES[area]}\n\n> {about}\n\nLanguage of the site: Georgian.\n\n## Pages\n\n{pages}\n")
    print("launch files:", ", ".join(sorted(p.name for p in (ROOT / "seo").iterdir())))


if __name__ == "__main__":
    titles()
    inject()
    launch_files()
