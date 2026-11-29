#!/usr/bin/env python3
"""Chatterbox TURBO voice (each channel has its OWN reference voice: --voice) via the owner's server (Drive folder "TTS RELAY"). Standard library only.
Used by SWORN, COLD WARRANT and other cloud channels.

  python3 tts_client.py request-spec RUN spec.json --creds /tmp/drive_creds.json [--hint "..."]
      Generic form. spec.json = {"<out_dir_key>": {"lines": ["text", ...], "names": ["raw_01.wav", ...], "tempo": 1.0,
      "speed": 1.0}, ...}. Every line becomes <out_dir_key>/<name> (48 kHz mono wav) in the result zip.
      "tempos": [per-line factors] optional. "tempo" = speed-up factor applied after synthesis (1.0 = natural pace; 1.08–1.12 = brisk; Shorts 1.15).

  python3 tts_client.py request RUN EPISODE_DIR --creds /tmp/drive_creds.json [--hint "Names, Companies"]
      Builds the request from EPISODE_DIR/episode.json (key "vo", speed 0.98) and every short*.json (key "s<N>/vo", speed 1.15)
      — the same keys/speeds pipeline/make.sh passes to tts.py — and uploads req_RUN.json. Voicing takes ~4–6 h on the server.
  python3 tts_client.py status RUN --creds ...          -> prints {"state": "missing|pending|ready|failed", ...}
  python3 tts_client.py wait RUN WORKDIR --creds ... [--timeout 5400] -> polls every 60 s, then fetches (Turbo: ~5 min a Short)
  python3 tts_client.py fetch RUN WORKDIR --creds ...   -> unzips vo_RUN.zip into WORKDIR (WORKDIR/vo, WORKDIR/s1/vo, ...)
      Then run make.sh with the same WORKDIR: tts.py finds matching cache.json keys and keeps the Chatterbox audio.
      Any line whose text changed after the request is re-voiced by Kokoro (mixed voices!) — do not edit text after requesting.
"""
import argparse, glob, io, json, os, re, sys, urllib.parse, urllib.request, zipfile

API = "https://www.googleapis.com"
FOLDER = "TTS RELAY"

def token(path):
    c = json.load(open(path))
    body = urllib.parse.urlencode({"client_id": c["client_id"], "client_secret": c["client_secret"],
                                   "refresh_token": c["refresh_token"], "grant_type": "refresh_token"}).encode()
    with urllib.request.urlopen("https://www.googleapis.com/oauth2/v4/token", body, timeout=60) as r:
        return json.load(r)["access_token"]

def req(method, url, tok, body=None, headers=None):
    h = {"Authorization": "Bearer " + tok}; h.update(headers or {})
    return urllib.request.urlopen(urllib.request.Request(url, data=body, method=method, headers=h), timeout=900)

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

def get(tok, fid):
    with req("GET", f"{API}/drive/v3/files/{fid}?alt=media", tok) as r:
        return r.read()

def build(ep):
    L = json.load(open(f"{ep}/episode.json"))["lines"]
    specs = {"vo": {"speed": 0.98, "lines": [l.get("say", "") for l in L]}}
    if any(l.get("tone") for l in L):  # per-line calm|normal|hype (owner 2026-11-28: work on intonation)
        specs["vo"]["tones"] = [l.get("tone") or "normal" for l in L]
    for f in sorted(glob.glob(f"{ep}/short*.json")):
        n = re.sub(r"\D", "", os.path.basename(f))
        if not n:
            continue
        S = json.load(open(f))["lines"]
        specs[f"s{n}/vo"] = {"speed": 1.15, "lines": [l.get("say", "") for l in S]}
        if any(l.get("tone") for l in S):
            specs[f"s{n}/vo"]["tones"] = [l.get("tone") or "normal" for l in S]
    return specs

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["request", "request-spec", "status", "fetch", "wait"]); ap.add_argument("run"); ap.add_argument("arg", nargs="?")
    ap.add_argument("--creds", default="/tmp/drive_creds.json"); ap.add_argument("--timeout", type=int, default=5400, help="wait: seconds before giving up"); ap.add_argument("--hint", default="")
    ap.add_argument("--voice", default="", help="named reference voice of THIS channel (cw, lc, nmtk, r41, sworn); never another channel's")
    a = ap.parse_args()
    tok = token(a.creds); parent = folder(tok)
    if a.cmd in ("request", "request-spec"):
        specs = build(a.arg) if a.cmd == "request" else json.load(open(a.arg))
        for k, v in specs.items():
            if ".." in k or k.startswith("/") or not v.get("lines"):
                sys.exit("bad spec key or empty lines: " + k)
            if v.get("tempos") and len(v["tempos"]) != len(v["lines"]):
                sys.exit("tempos must match lines: " + k)
            if v.get("names") and len(v["names"]) != len(v["lines"]):
                sys.exit("names must match lines: " + k)
        if a.voice:
            for v in specs.values():
                v.setdefault("voice", a.voice)
        data = json.dumps({"run": a.run, "hint": a.hint, "specs": specs}).encode()
        meta = json.dumps({"name": f"req_{a.run}.json", "parents": [parent]}).encode()
        with req("POST", f"{API}/upload/drive/v3/files?uploadType=resumable", tok, meta,
                 {"Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "application/json"}) as r:
            loc = r.headers["Location"]
        with req("PUT", loc, tok, data, {"Content-Type": "application/json"}) as r:
            json.load(r)
        print(json.dumps({"requested": a.run, "specs": {k: len(v["lines"]) for k, v in specs.items()},
                          "words": sum(len(" ".join(v["lines"]).split()) for v in specs.values())}))
        return
    if a.cmd == "wait":  # poll until the relay has voiced the run, then fetch into WORKDIR (owner 2026-11-29: Chatterbox Turbo everywhere)
        import time
        t0 = time.time()
        while True:
            done = find(tok, parent, f"done_{a.run}.json")
            if done:
                d = json.loads(get(tok, done))
                if not d.get("ok"):
                    sys.exit("relay failed: " + json.dumps(d))
                a.cmd = "fetch"; break
            if time.time() - t0 > a.timeout:
                sys.exit("timeout: still pending after %d s (Turbo usually needs ~5 min per Short, ~1-2 h per long)" % a.timeout)
            print(json.dumps({"state": "pending", "waited_s": int(time.time() - t0)}), flush=True)
            time.sleep(60)
            if time.time() - t0 > 3000:
                tok = token(a.creds)
    done = find(tok, parent, f"done_{a.run}.json")
    if a.cmd == "status":
        if not done:
            print(json.dumps({"state": "pending" if find(tok, parent, f"req_{a.run}.json") else "missing"})); return
        d = json.loads(get(tok, done)); d["state"] = "ready" if d.get("ok") else "failed"; print(json.dumps(d)); return
    if not done or not json.loads(get(tok, done)).get("ok"):
        sys.exit("not ready (run `status`)")
    zid = find(tok, parent, f"vo_{a.run}.zip")
    z = zipfile.ZipFile(io.BytesIO(get(tok, zid)))
    root = os.path.abspath(a.arg)
    for n in z.namelist():
        p = os.path.abspath(os.path.join(root, n))
        if not p.startswith(root + os.sep):
            sys.exit("bad zip entry " + n)
    z.extractall(root)
    print(json.dumps({"fetched": a.run, "files": len(z.namelist()), "into": root}))

if __name__ == "__main__":
    main()
