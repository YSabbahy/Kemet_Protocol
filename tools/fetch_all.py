# pip install pillow ثم:  python tools/fetch_all.py   (لو وقف شغله تاني وهيكمل)
import io, json, time, html, re, pathlib, urllib.parse, urllib.request, urllib.error
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "public" / "images" / "all"
UA = {"User-Agent": "KemetProtocol/1.0 (student project; yh1410@fayoum.edu.eg)"}
# archaeological site, pyramid, temple, tomb, fortification, monument, palace
ANCIENT = "wd:Q839954 wd:Q12516 wd:Q44539 wd:Q381885 wd:Q57821 wd:Q4989906 wd:Q16560"
# mosque, church, synagogue, monastery: kept only if built before 1900
RELIGIOUS = "wd:Q32815 wd:Q16970 wd:Q34627 wd:Q44613"

def get(url, tries=7):
    for n in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503) or n == tries - 1: raise
            wait = e.headers.get("Retry-After", "")
            wait = max(int(wait) if wait.isdigit() else 0, 30 * (n + 1))
            print(f"  server busy, waiting {wait}s..."); time.sleep(wait)

def query(types, extra=""):
    q = f"""SELECT ?i ?iLabel ?iDescription ?img ?coord WHERE {{
      VALUES ?t {{ {types} }}
      ?i wdt:P17 wd:Q79; wdt:P31/wdt:P279* ?t; wdt:P18 ?img. {extra}
      OPTIONAL {{ ?i wdt:P625 ?coord }}
      SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en,ar". }} }}"""
    url = "https://query.wikidata.org/sparql?" + urllib.parse.urlencode({"query": q, "format": "json"})
    return json.loads(get(url))["results"]["bindings"]

def region(coord):
    m = re.match(r"Point\(([-\d.]+) ([-\d.]+)\)", coord or "")
    if not m: return "Other"
    lon, lat = map(float, m.groups())
    if lon > 32.6 and lat > 27.7: return "Sinai"
    if lon < 29.8 and lat < 30: return "Oases"
    if lat > 30.6: return "Alexandria & Coast"
    if 29.7 <= lat: return "Cairo & Giza"
    if 28.9 <= lat and 30.2 <= lon <= 31.1: return "Fayoum"
    if lat < 25.4: return "Aswan"
    if 25.4 <= lat <= 26 and lon > 32.3: return "Luxor"
    return "Upper Egypt"

norm = lambda s: re.sub(r"[^a-z0-9\u0621-\u064a]", "", s.lower())

def dhash(path):
    px = Image.open(path).convert("L").resize((17, 16)).tobytes()
    return sum(1 << (y * 16 + x) for y in range(16) for x in range(16) if px[y * 17 + x] > px[y * 17 + x + 1])

def is_copy(h, hashes):
    return any(bin(h ^ o).count("1") <= 24 for o in hashes)

def unique_base():
    """Hashes of the site's own photos; deletes repeats among images/sites."""
    hashes = [dhash(p) for p in (root / "public" / "images").glob("*-o.webp")]
    for p in sorted((root / "public" / "images" / "sites").glob("*-s.webp")):
        h = dhash(p)
        if is_copy(h, hashes):
            print("duplicate photo removed:", p.name)
            p.unlink(); p.with_name(p.name.replace("-s.webp", ".webp")).unlink(missing_ok=True)
        else:
            hashes.append(h)
    return hashes

def main():
    out.mkdir(parents=True, exist_ok=True)
    rows = query(ANCIENT) + query(RELIGIOUS, "?i wdt:P571 ?d. FILTER(YEAR(?d) < 1900)")
    base = (root / "src/data/sites.json").read_text(encoding="utf-8")
    seen = {norm(s["title"]) for s in json.loads(base)}
    seen |= {norm(x) for x in ("Great Sphinx of Giza", "Karnak", "Abu Simbel", "Giza pyramid complex", "Rosetta Stone")}
    sites, credits, done = [], {}, {"Q2422298", "Q12218198", "Q135332", "Q459608", "Q2671839", "Q1698602", "Q11818430", "Q3114835"}  # duplicates of curated sites
    hashes = unique_base()
    print("found rows:", len(rows))
    for r in rows:
        qid = r["i"]["value"].rsplit("/", 1)[1]
        name = r["iLabel"]["value"]
        if qid in done or name == qid or norm(name) in seen: continue
        done.add(qid); seen.add(norm(name))
        slug, img = "w-" + qid.lower(), r["img"]["value"].replace("http://", "https://")
        big, small = out / f"{slug}.webp", out / f"{slug}-s.webp"
        try:
            if not (big.exists() and small.exists()):
                im = Image.open(io.BytesIO(get(img + "?width=1280"))).convert("RGB")
                for path, size, quality in ((big, 800, 52), (small, 360, 48)):
                    c = im.copy(); c.thumbnail((size, size)); c.save(path, quality=quality, method=6)
                time.sleep(2)
            h = dhash(small)
            if is_copy(h, hashes):
                big.unlink(); small.unlink(); continue
            hashes.append(h)
        except Exception as e:
            print("skip", name, e); continue
        desc = r.get("iDescription", {}).get("value") or "Historic site in Egypt."
        reg = region(r.get("coord", {}).get("value"))
        sites.append({"slug": slug, "title": html.escape(name), "region": reg, "date": "See source",
                      "place": reg, "desc": html.escape(desc), "dir": "all"})
        credits[slug] = "https://commons.wikimedia.org/wiki/File:" + img.rsplit("/", 1)[1]
        if len(sites) % 10 == 0: print(len(sites), "sites..."); save(sites, credits)
    save(sites, credits)
    print("DONE:", len(sites), "new sites")

def save(sites, credits):
    f = root / "src/data/sitesAll.json"
    prev = {s["slug"]: s for s in json.loads(f.read_text(encoding="utf-8"))} if f.exists() else {}
    have = {s["slug"] for s in sites}
    sites = [prev.get(s["slug"], s) for s in sites] + [s for k, s in prev.items() if k not in have]  # keep manual edits
    removed = set(json.loads((root / "tools/removed.json").read_text(encoding="utf-8")))
    sites = [s for s in sites if s["slug"] not in removed]
    credits = {k: v for k, v in credits.items() if k not in removed}
    (root / "src/data/sitesAll.json").write_text(json.dumps(sites), encoding="utf-8")
    (out / "credits.json").write_text(json.dumps(credits, indent=1), encoding="utf-8")

if __name__ == "__main__": main()
