# pip install pillow  ثم من فولدر المشروع:  python tools/fetch_images.py
import io, json, time, pathlib, urllib.parse, urllib.request, urllib.error
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "public" / "images" / "sites"; out.mkdir(parents=True, exist_ok=True)
sites = json.loads((root / "src/data/sites.json").read_text(encoding="utf-8"))
def get(url, tries=7):
    for n in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "KemetProtocol/1.0 (student project; yh1410@fayoum.edu.eg)"}), timeout=90).read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503) or n == tries - 1: raise
            wait = e.headers.get("Retry-After", "")
            wait = max(int(wait) if wait.isdigit() else 0, 30 * (n + 1))
            print(f"  server busy, waiting {wait}s..."); time.sleep(wait)
credits, failed = {}, []
for s in sites:
    cf = out / "credits.json"
    if not credits and cf.exists(): credits.update(json.loads(cf.read_text(encoding="utf-8")))
    if (out / f"{s['slug']}-s.webp").exists() and s["slug"] in credits: continue
    try:
        q = urllib.parse.urlencode({"action": "query", "format": "json", "redirects": 1, "titles": s["wiki"],
                                    "prop": "pageimages", "piprop": "thumbnail|name", "pithumbsize": 1280, "pilicense": "free"})
        page = next(iter(json.loads(get("https://en.wikipedia.org/w/api.php?" + q))["query"]["pages"].values()))
        if "thumbnail" not in page:  # no free lead photo: search Wikimedia Commons
            q = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search", "gsrnamespace": 6,
                "gsrsearch": s["title"] + " Egypt filetype:bitmap", "gsrlimit": 1, "prop": "imageinfo", "iiprop": "url", "iiurlwidth": 1280})
            hit = next(iter(json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]["pages"].values()))
            page = {"thumbnail": {"source": hit["imageinfo"][0]["thumburl"]}, "pageimage": hit["title"][5:]}
        if not (out / f"{s['slug']}-s.webp").exists():
            im = Image.open(io.BytesIO(get(page["thumbnail"]["source"]))).convert("RGB")
            for suffix, size, quality in (("", 1280, 76), ("-s", 520, 70)):
                c = im.copy(); c.thumbnail((size, size)); c.save(out / f"{s['slug']}{suffix}.webp", quality=quality, method=6)
        credits[s["slug"]] = "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(page["pageimage"])
        print("OK ", s["slug"])
    except Exception as e:
        failed.append(s["slug"]); print("FAIL", s["slug"], e)
    time.sleep(3)
(out / "credits.json").write_text(json.dumps(credits, indent=1), encoding="utf-8")
print("Missing:", failed or "none")
