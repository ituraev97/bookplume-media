#!/usr/bin/env python3
"""Official-page fetcher for the cloud YouTube tasks. Cloud WebFetch cannot open army.mil / cdc.gov / nps.gov / nlm /
history.army.mil (PROVENANCE_REQUIRED or 403), so the owner's server fetches them and hands the text back through
Google Drive folder "WEB RELAY" (server: /opt/hotfix/relay/web_relay.py, cron every 2 min).

  python3 web_client.py get RUN OUTDIR URL [URL ...] --creds /tmp/drive_creds.json [--timeout 900]
  python3 web_client.py get RUN OUTDIR --file urls.txt --creds /tmp/drive_creds.json
Writes OUTDIR/<n>_<slug>.txt (header lines: URL / FETCHED_FROM / VIA / TITLE, then the page text) + OUTDIR/pages.json.
VIA = direct | wayback | jina. Cite the official URL; a wayback FETCHED_FROM is the exact archived copy of it.
A page with an error is listed in pages.json and must not be used as a source. Python standard library only.
"""
import argparse, json, os, re, sys, time, urllib.parse, urllib.request

API = "https://www.googleapis.com"
FOLDER = "WEB RELAY"

def token(path):
    c = json.load(open(path))
    body = urllib.parse.urlencode({"client_id": c["client_id"], "client_secret": c["client_secret"],
                                   "refresh_token": c["refresh_token"], "grant_type": "refresh_token"}).encode()
    with urllib.request.urlopen("https://www.googleapis.com/oauth2/v4/token", body, timeout=60) as r:
        return json.load(r)["access_token"]

def req(method, url, tok, body=None, headers=None):
    h = {"Authorization": "Bearer " + tok}; h.update(headers or {})
    return urllib.request.urlopen(urllib.request.Request(url, data=body, method=method, headers=h), timeout=300)

def folder(tok):
    q = urllib.parse.quote(f"name = '{FOLDER}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false")
    with req("GET", f"{API}/drive/v3/files?q={q}&fields=files(id)", tok) as r:
        f = json.load(r)["files"]
    if f:
        return f[0]["id"]
    b = json.dumps({"name": FOLDER, "mimeType": "application/vnd.google-apps.folder"}).encode()
    with req("POST", f"{API}/drive/v3/files?fields=id", tok, b, {"Content-Type": "application/json"}) as r:
        return json.load(r)["id"]

def find(tok, parent, name):
    q = urllib.parse.quote(f"'{parent}' in parents and name = '{name}' and trashed = false")
    with req("GET", f"{API}/drive/v3/files?q={q}&fields=files(id)", tok) as r:
        f = json.load(r)["files"]
    return f[0]["id"] if f else None

def put_json(tok, parent, name, obj):
    bnd = "xX" + str(int(time.time()))
    meta = json.dumps({"name": name, "parents": [parent]})
    body = (f"--{bnd}\r\nContent-Type: application/json\r\n\r\n{meta}\r\n--{bnd}\r\nContent-Type: application/json\r\n\r\n"
            f"{json.dumps(obj)}\r\n--{bnd}--").encode()
    with req("POST", f"{API}/upload/drive/v3/files?uploadType=multipart", tok, body,
             {"Content-Type": f"multipart/related; boundary={bnd}"}) as r:
        return json.load(r)["id"]

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("cmd", choices=["get"]); ap.add_argument("run"); ap.add_argument("outdir")
    ap.add_argument("urls", nargs="*"); ap.add_argument("--file"); ap.add_argument("--creds", required=True)
    ap.add_argument("--timeout", type=int, default=900); a = ap.parse_args()
    urls = list(a.urls)
    if a.file:
        urls += [l.strip() for l in open(a.file) if l.strip().startswith("http")]
    if not urls:
        sys.exit("no urls")
    tok = token(a.creds); parent = folder(tok)
    if not find(tok, parent, f"req_{a.run}.json"):
        put_json(tok, parent, f"req_{a.run}.json", {"run": a.run, "urls": urls[:30]})
        print(f"requested {len(urls[:30])} pages, waiting for the server ...", flush=True)
    t0 = time.time()
    while True:
        fid = find(tok, parent, f"done_{a.run}.json")
        if fid:
            break
        if time.time() - t0 > a.timeout:
            sys.exit(f"timeout: no done_{a.run}.json after {a.timeout}s (server relay down?)")
        time.sleep(30)
        if time.time() - t0 > 1800: tok = token(a.creds)
    with req("GET", f"{API}/drive/v3/files/{fid}?alt=media", tok) as r:
        res = json.load(r)
    os.makedirs(a.outdir, exist_ok=True)
    summary = {}
    for i, (u, p) in enumerate(res["pages"].items(), 1):
        if "error" in p:
            summary[u] = {"error": p["error"]}; print("FAIL", u, p["error"]); continue
        slug = re.sub(r"[^a-z0-9]+", "-", u.lower().split("//", 1)[-1])[:60].strip("-")
        fn = f"{a.outdir}/{i:02d}_{slug}.txt"
        with open(fn, "w") as f:
            f.write(f"URL: {u}\nFETCHED_FROM: {p['fetched_from']}\nVIA: {p['via']}\nTITLE: {p.get('title','')}\n\n{p['text']}\n")
        summary[u] = {"file": fn, "via": p["via"], "fetched_from": p["fetched_from"], "chars": len(p["text"])}
        print("OK  ", p["via"].ljust(7), u, "->", fn)
    json.dump(summary, open(f"{a.outdir}/pages.json", "w"), indent=1)

if __name__ == "__main__":
    main()
