# pip install pillow  ثم من فولدر المشروع:  python tools/fetch_images.py
import io, json, time, pathlib, urllib.parse, urllib.request
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "public" / "images" / "sites"; out.mkdir(parents=True, exist_ok=True)
sites = json.loads((root / "src/data/sites.json").read_text(encoding="utf-8"))
def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "KemetProtocol/1.0 (student project)"})
    return urllib.request.urlopen(req, timeout=30).read()
credits, failed = {}, []
for s in sites:
    try:
        q = urllib.parse.urlencode({"action": "query", "format": "json", "redirects": 1, "titles": s["wiki"],
                                    "prop": "pageimages", "piprop": "thumbnail|name", "pithumbsize": 1280, "pilicense": "free"})
        page = next(iter(json.loads(get("https://en.wikipedia.org/w/api.php?" + q))["query"]["pages"].values()))
        if not (out / f"{s['slug']}-s.webp").exists():
            im = Image.open(io.BytesIO(get(page["thumbnail"]["source"]))).convert("RGB")
            for suffix, size, quality in (("", 1280, 76), ("-s", 520, 70)):
                c = im.copy(); c.thumbnail((size, size)); c.save(out / f"{s['slug']}{suffix}.webp", quality=quality, method=6)
        credits[s["slug"]] = "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(page["pageimage"])
        print("OK ", s["slug"])
    except Exception as e:
        failed.append(s["slug"]); print("FAIL", s["slug"], e)
    time.sleep(1)
(out / "credits.json").write_text(json.dumps(credits, indent=1), encoding="utf-8")
print("Missing:", failed or "none")
