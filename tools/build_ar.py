# Builds the Arabic site in /ar/ from the English pages, and keeps the English pages linked to it.
#
#   node tools/extract_i18n.mjs assets/main.js > /tmp/i18n.json
#   python3 tools/build_ar.py . /tmp/i18n.json
#   python3 tools/bust_cache.py .
#
# Rerun after any change to an English page or to the texts in assets/main.js.
# Every visible text comes from the same I18N / ARTWORKS tables the site's script uses,
# so the static Arabic HTML matches what the language switch used to show.
import json, os, re, sys, glob
from bs4 import BeautifulSoup

ROOT, I18N_JSON = sys.argv[1], sys.argv[2]
SITE = "https://safiyahfathy.pages.dev"
D = json.load(open(I18N_JSON, encoding="utf-8"))
EN, AR, ARTS = D["en"], D["ar"], {a["id"]: a for a in D["arts"]}

def slug(fn):                         # index.html -> "" ; gallery.html -> "gallery"
    return "" if fn == "index.html" else fn[:-5]

def url(fn, ar):                      # clean public URL (Cloudflare serves /gallery for gallery.html)
    return SITE + ("/ar/" if ar else "/") + slug(fn)

AR_META = {
    "index.html":       ("مشاعر لم تُقَل — صفية فتحي | لوحات أكريليك أصلية", AR["heroLead"]),
    "gallery.html":     ("المعرض — مشاعر لم تُقَل | لوحات صفية فتحي", AR["galleryLead"]),
    "about.html":       ("عن الفنانة — صفية فتحي", AR["aboutP1"]),
    "commissions.html": ("اطلب عملاً فنياً — صفية فتحي", AR["comLead"]),
    "404.html":         ("الصفحة غير موجودة — مشاعر لم تُقَل", AR["nfText"]),
}
for aid, a in ARTS.items():
    AR_META[f"artwork-{aid}.html"] = (f"{a['t']['ar']} — لوحة {a['m']['ar']} | صفية فتحي",
                                      f"{a['d']['ar']} {a['m']['ar']}، {a['s']['ar']}.")

PAGE_LINK = re.compile(r'^(index|gallery|about|commissions|404|artwork-[a-z-]+)\.html(#.*)?$')

def clean_href(v):
    """gallery.html -> gallery ; index.html -> ./ (relative, so it works in / and /ar/)."""
    m = PAGE_LINK.match(v)
    if not m: return v
    return ("./" if m.group(1) == "index" else m.group(1)) + (m.group(2) or "")

def is_local_asset(v):
    return v and not re.match(r'^(https?:|//|/|#|mailto:|tel:|data:|\./|\.\./)', v) and not PAGE_LINK.match(v) \
        and not re.match(r'^(gallery|about|commissions|404|artwork-[a-z-]+)(#.*)?$', v)

def head_links(soup, fn, ar):
    head = soup.head
    for t in head.find_all("link", rel="alternate"): t.decompose()
    can = head.find("link", rel="canonical")
    if fn == "404.html":
        if can: can.decompose()
        return
    if can: can["href"] = url(fn, ar)
    og = head.find("meta", property="og:url")
    if og: og["content"] = url(fn, ar)
    anchor = can or head.find("title")
    for lang_, href in [("en", url(fn, False)), ("ar", url(fn, True)), ("x-default", url(fn, False))]:
        tag = soup.new_tag("link", rel="alternate", hreflang=lang_, href=href)
        anchor.insert_after(tag); anchor = tag

def lang_switch(soup, fn, ar):
    for el in soup.select(".lang"):
        a = soup.new_tag("a")
        a["class"] = "lang"
        if ar:
            a["href"] = "../" + (slug(fn) if fn != "404.html" else ""); a["hreflang"] = "en"; a["lang"] = "en"
            a["aria-label"] = AR["langLabel"]; a.string = AR["toggle"]
        else:
            a["href"] = "ar/" + (slug(fn) if fn != "404.html" else ""); a["hreflang"] = "ar"; a["lang"] = "ar"
            a["aria-label"] = EN["langLabel"]; a.string = EN["toggle"]
        if fn == "404.html": a["href"] = "/ar/" if not ar else "/"
        el.replace_with(a)

def page_links(soup):
    for a in soup.find_all("a", href=True):
        a["href"] = clean_href(a["href"])

def translate(soup, fn):
    T = AR
    def set_text(el, text):
        if el.find(True) is None: el.string = text
    for el in soup.select("[data-k]"):
        k = el["data-k"]
        if k in T and isinstance(T[k], str): set_text(el, T[k])
    for el in soup.select("[data-kph]"):
        if el["data-kph"] in T: el["placeholder"] = T[el["data-kph"]]
    for el in soup.select("[data-ka]"):
        if el["data-ka"] in T: el["aria-label"] = T[el["data-ka"]]
    for attr, field in [("data-art-title", "t"), ("data-art-desc", "d"), ("data-art-story", "story"),
                        ("data-art-size", "s"), ("data-art-medium", "m")]:
        for el in soup.select(f"[{attr}]"):
            a = ARTS.get(el[attr])
            if a: set_text(el, a[field]["ar"])
    for el in soup.select("[data-art-status]"):
        a = ARTS.get(el["data-art-status"])
        if a: set_text(el, T["available"] if a["status"] == "available" else T["sold"])
    for im in soup.select("img[data-art-alt]"):
        a = ARTS.get(im["data-art-alt"])
        if a: im["alt"] = a["t"]["ar"] + " — لوحة لصفية فتحي"
    for i, th in enumerate(soup.select(".th"), 1):
        th["aria-label"] = f"{T['photoLabel']} {i}"
    for el in soup.find_all(string=lambda s: s and s.strip() == "by Safiyah Fathy"):
        el.replace_with(T["heroAlt"])
    hp = soup.select_one('label[for="f-website"]')
    if hp: hp.string = "الموقع"
    for sel_id, key in [("f-type", "types"), ("f-deliver", "delivers")]:
        sel = soup.find(id=sel_id)
        if sel:
            for opt, text in zip(sel.find_all("option"), T[key]): opt.string = text
    # head
    title, desc = AR_META[fn]
    soup.title.string = title
    for sel, attr, val in [('meta[name="description"]', "content", desc),
                           ('meta[property="og:title"]', "content", title),
                           ('meta[property="og:description"]', "content", desc)]:
        m = soup.select_one(sel)
        if m: m[attr] = val
    og_site = soup.select_one('meta[property="og:site_name"]')
    if og_site: og_site["content"] = "مشاعر لم تُقَل — صفية فتحي"
    loc = soup.select_one('meta[property="og:locale"]')
    if not loc:
        loc = soup.new_tag("meta", property="og:locale"); soup.head.append(loc)
    loc["content"] = "ar_AR"
    soup.html["lang"] = "ar"; soup.html["dir"] = "rtl"

def prefix_assets(soup):
    """Pages in /ar/ are one folder down: point local files back to the root."""
    for tag in soup.find_all(True):
        for attr in ("src", "href", "data-src", "poster"):
            v = tag.get(attr)
            if isinstance(v, str) and is_local_asset(v): tag[attr] = "../" + v
        ss = tag.get("srcset")
        if ss:
            tag["srcset"] = ", ".join(("../" + p.strip() if is_local_asset(p.strip().split(" ")[0]) else p.strip())
                                      for p in ss.split(","))

def write(soup, path):
    html = str(soup)
    if not html.lstrip().lower().startswith("<!doctype"): html = "<!DOCTYPE html>\n" + html
    open(path, "w", encoding="utf-8").write(html)

pages = sorted(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, "*.html")))
os.makedirs(os.path.join(ROOT, "ar"), exist_ok=True)
for fn in pages:
    src = open(os.path.join(ROOT, fn), encoding="utf-8").read()
    # English page: clean links, hreflang, language link
    en = BeautifulSoup(src, "html.parser")
    page_links(en); head_links(en, fn, ar=False); lang_switch(en, fn, ar=False)
    write(en, os.path.join(ROOT, fn))
    # Arabic copy
    ar = BeautifulSoup(str(en), "html.parser")
    translate(ar, fn); head_links(ar, fn, ar=True); lang_switch(ar, fn, ar=True)
    if fn != "404.html": prefix_assets(ar)
    write(ar, os.path.join(ROOT, "ar", fn))

# sitemap: both languages, clean URLs
from datetime import date
urls = [fn for fn in pages if fn != "404.html"]
today = date.today().isoformat()
sm = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for fn in urls:
    for ar in (False, True):
        sm.append(f'  <url><loc>{url(fn, ar)}</loc><lastmod>{today}</lastmod>'
                  f'<xhtml:link rel="alternate" hreflang="en" href="{url(fn, False)}"/>'
                  f'<xhtml:link rel="alternate" hreflang="ar" href="{url(fn, True)}"/></url>')
sm.append("</urlset>")
open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8").write("\n".join(sm) + "\n")
print(f"built {len(pages)} Arabic pages; sitemap has {len(urls) * 2} URLs")
