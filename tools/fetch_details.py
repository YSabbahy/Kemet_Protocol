# python tools/fetch_details.py   (لو وقف شغله تاني وهيكمل)
import json, re, time, pathlib, urllib.parse, urllib.request
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "public" / "data" / "details.json"
UA = {"User-Agent": "KemetProtocol/1.0 (student project; yh1410@fayoum.edu.eg)"}
SKIP = {"References", "External links", "See also", "Notes", "Gallery", "Further reading", "Bibliography", "Sources"}

def api(host, **p):
    url = f"https://{host}/w/api.php?" + urllib.parse.urlencode({**p, "format": "json"})
    for n in range(5):
        try:
            return json.loads(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read())
        except OSError:
            if n == 4: raise
            time.sleep(15 * (n + 1))

def entity(qid):
    return api("www.wikidata.org", action="wbgetentities", ids=qid, props="sitelinks|claims")["entities"][qid]

def article(title):
    page = next(iter(api("en.wikipedia.org", action="query", redirects=1, titles=title, prop="extracts|info",
                         explaintext=1, inprop="url")["query"]["pages"].values()))
    text = page.get("extract")
    if not text: return None
    parts = re.split(r"\n==(?!=)\s*(.*?)\s*==\n", text)
    sections = [[h, b.strip()[:1200].rsplit(". ", 1)[0] + "."] for h, b in zip(parts[1::2], parts[2::2])
                if h not in SKIP and len(b.strip()) > 150][:3]
    return {"lead": parts[0].strip()[:900], "sections": sections, "facts": [["SOURCE", page["fullurl"] + " (CC BY-SA)"]]}

def main():
    sites = [s for f in ("sites.json", "sitesAll.json") for s in json.loads((root / "src/data" / f).read_text(encoding="utf-8"))]
    out.parent.mkdir(parents=True, exist_ok=True)
    data = json.loads(out.read_text(encoding="utf-8")) if out.exists() else {}
    missing = []
    for i, s in enumerate(sites, 1):
        if s["slug"] in data: continue
        try:
            title, year = s.get("wiki"), None
            if not title:
                e = entity(s["slug"][2:].upper())
                title = e.get("sitelinks", {}).get("enwiki", {}).get("title")
                try: year = int(e["claims"]["P571"][0]["mainsnak"]["datavalue"]["value"]["time"].split("-")[0])
                except (KeyError, IndexError, ValueError): pass
            info = article(title) if title else None
            if not info: missing.append(s["title"]); continue
            if year: info["facts"].insert(0, ["PERIOD", str(year)])
            data[s["slug"]] = info
            out.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
            print(i, "/", len(sites), "OK", s["slug"])
        except Exception as ex:
            print("FAIL", s["slug"], ex)
        time.sleep(1)
    print("done:", len(data), "| no English article:", len(missing))

if __name__ == "__main__": main()
