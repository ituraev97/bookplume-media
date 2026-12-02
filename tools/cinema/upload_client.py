#!/usr/bin/env python3
"""Publish a finished video (long or Short) to YouTube at FULL quality through the owner's server
(Drive folder "UPLOAD RELAY" -> /opt/hotfix/relay/upload_relay.py on the Oracle server, cron every 5 min,
YouTube Data API). Standard library only; runs in any cloud sandbox.

  python3 upload_client.py request RUN --creds /tmp/drive_creds.json --meta meta.json --video final.mp4 \
          [--thumb thumb.jpg] [--captions en.srt]
      Validates meta.json, uploads the video (resumable, 32 MB chunks, progress, retries; fine for multi-GB files),
      the optional thumbnail / captions, and LAST req_RUN.json. Refuses if req_RUN.json already exists
      (one RUN id = one upload; never reuse a RUN id). Files are stored as vid_RUN.mp4, thumb_RUN.jpg, cap_RUN.srt.
  python3 upload_client.py status RUN [--creds ...]   -> {"state": "missing|pending|ready|failed", ...done_ fields}
  python3 upload_client.py wait RUN [--creds ...] [--timeout 3600]
      Polls every 60 s; prints the done_ JSON; exit 0 when ok, 1 when the relay reports failure, 2 on timeout.
      A normal request is picked up within 5 min; upload time depends on size.

meta.json (only "channel" and "title" are required):
  {
    "channel": "coldwarrant",            # registry key (coldwarrant, sworn, megaplans, ...) or the channel's UC id
    "title": "The Spy Who ...",          # <= 100 chars, no < >
    "description": "...",                # <= 5000 BYTES UTF-8, no < >
    "tags": ["cold war", "espionage"],   # <= 500 chars in total
    "categoryId": "27",                  # default 27 Education (22 People, 24 Entertainment, 25 News, 28 Sci&Tech)
    "defaultLanguage": "en",             # default "en"
    "defaultAudioLanguage": "en-US",     # default "en-US" (needed for YouTube auto-dubbing)
    "publishAt": "2026-12-01T17:00:00Z", # ISO UTC; missing or in the past -> published 10 min after upload
    "madeForKids": false,                # default false
    "containsSyntheticMedia": false,     # default false (altered/synthetic realistic content disclosure)
    "notifySubscribers": true,           # default true
    "captions_lang": "en",               # language of --captions (default "en"); "captions_name": "" optional
    "playlist": "Cold War Files",        # optional: playlist id (PL...) or title (found, else created public)
    "comment": "Sources: ...",           # optional: posted by the channel once the video is PUBLIC (pin it in Studio)
    "type": "long"                       # "long" | "short" (informational; a Short is just a vertical <= 3 min video)
  }
The video is always uploaded as private + publishAt (YouTube publishes it itself at that time).

done_RUN.json (printed by wait/status):
  {"ok": true, "run": "...", "videoId": "...", "url": "https://youtu.be/...", "publishAt": "...Z", "channel": "...",
   "steps": {"thumbnail": "ok|pending: ...|skipped: ...|error: ...", "captions": ..., "playlist": ..., "comment": ...},
   "quota_used": {"uploads": 1, "units": N}, ...}      or      {"ok": false, "run": "...", "error": "..."}
  "pending" steps are retried by the server for up to 3 days (thumbnail: channel not phone-verified yet; comment:
  waiting for the video to go public); done_RUN.json is rewritten when they resolve.
  Captions/playlist are skipped (reported as "skipped: quota guard") when the project's daily quota is nearly spent.
"""
import argparse, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

API = "https://www.googleapis.com"
FOLDER = "UPLOAD RELAY"
CHUNK = 32 * 1024 * 1024   # multiple of 256 KiB


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):   # Drive answers 308 "Resume Incomplete" without Location
        return None


OPENER = urllib.request.build_opener(NoRedirect)


class Drive:
    def __init__(self, creds):
        self.c = json.load(open(creds)); self.refresh()

    def refresh(self):
        body = urllib.parse.urlencode({"client_id": self.c["client_id"], "client_secret": self.c["client_secret"],
                                       "refresh_token": self.c["refresh_token"], "grant_type": "refresh_token"}).encode()
        with urllib.request.urlopen("https://www.googleapis.com/oauth2/v4/token", body, timeout=60) as r:
            self.tok = json.load(r)["access_token"]
        self.t = time.time()

    def req(self, method, url, body=None, headers=None, timeout=600):
        if time.time() - self.t > 2700:
            self.refresh()
        h = {"Authorization": "Bearer " + self.tok}; h.update(headers or {})
        return OPENER.open(urllib.request.Request(url, data=body, method=method, headers=h), timeout=timeout)

    def folder(self):
        q = urllib.parse.quote(f"name = '{FOLDER}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false")
        with self.req("GET", f"{API}/drive/v3/files?q={q}&fields=files(id)") as r:
            f = json.load(r)["files"]
        if f:
            return f[0]["id"]
        b = json.dumps({"name": FOLDER, "mimeType": "application/vnd.google-apps.folder"}).encode()
        with self.req("POST", f"{API}/drive/v3/files?fields=id", b, {"Content-Type": "application/json"}) as r:
            return json.load(r)["id"]

    def find(self, parent, name):
        q = urllib.parse.quote(f"'{parent}' in parents and name = '{name}' and trashed = false")
        with self.req("GET", f"{API}/drive/v3/files?q={q}&fields=files(id)") as r:
            f = json.load(r)["files"]
        return f[0]["id"] if f else None

    def get(self, fid):
        with self.req("GET", f"{API}/drive/v3/files/{fid}?alt=media") as r:
            return r.read()

    def upload(self, path, parent, name, mime):
        """resumable upload with progress; resumes from the server's offset after network errors."""
        size = os.path.getsize(path)
        meta = json.dumps({"name": name, "parents": [parent]}).encode()
        with self.req("POST", f"{API}/upload/drive/v3/files?uploadType=resumable&fields=id,size", meta,
                      {"Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": mime,
                       "X-Upload-Content-Length": str(size)}) as r:
            loc = r.headers["Location"]
        off, fails, t0, last = 0, 0, time.time(), -1
        with open(path, "rb") as f:
            while True:
                f.seek(off); chunk = f.read(CHUNK)
                end = off + len(chunk) - 1
                h = {"Content-Type": mime, "Content-Range": f"bytes {off}-{end}/{size}" if size else "bytes */0"}
                try:
                    with self.req("PUT", loc, chunk, h, timeout=900) as r:
                        res = json.load(r)
                    print(json.dumps({"uploaded": name, "bytes": size, "s": int(time.time() - t0)}), flush=True)
                    return res["id"]
                except urllib.error.HTTPError as e:
                    if e.code == 308:
                        rng = e.headers.get("Range")
                        off = int(rng.split("-")[1]) + 1 if rng else 0; fails = 0
                        pct = int(off * 100 / size) if size else 100
                        if pct // 5 != last:
                            last = pct // 5
                            print(json.dumps({"upload": name, "pct": pct, "mb": round(off / 1e6), "s": int(time.time() - t0)}), flush=True)
                        continue
                    if e.code == 401:
                        self.refresh()
                    elif e.code not in (408, 429, 500, 502, 503, 504) or fails >= 10:
                        raise SystemExit(f"Drive upload failed: HTTP {e.code} {e.read()[:300]!r}")
                except (urllib.error.URLError, OSError, TimeoutError) as e:
                    if fails >= 10:
                        raise SystemExit(f"Drive upload failed: {e}")
                fails += 1
                time.sleep(min(60, 2 ** fails))
                off = self.offset(loc, size)

    def offset(self, loc, size):
        try:
            with self.req("PUT", loc, b"", {"Content-Range": f"bytes */{size}"}, timeout=120):
                return size
        except urllib.error.HTTPError as e:
            if e.code == 308:
                rng = e.headers.get("Range")
                return int(rng.split("-")[1]) + 1 if rng else 0
            if e.code == 404:
                raise SystemExit("resumable session expired; run `request` again with the same RUN (nothing was requested yet)")
            raise
        except Exception:
            return 0


def validate(m):
    e = []
    if not m.get("channel"):
        e.append("channel is required")
    t = m.get("title", "")
    if not t.strip():
        e.append("title is required")
    if len(t) > 100:
        e.append(f"title is {len(t)} chars (max 100)")
    d = m.get("description", "")
    if len(d.encode("utf-8")) > 5000:
        e.append(f"description is {len(d.encode('utf-8'))} bytes (max 5000 bytes UTF-8)")
    for k in ("title", "description"):
        if "<" in m.get(k, "") or ">" in m.get(k, ""):
            e.append(f"{k} contains < or > (YouTube rejects them)")
    tags = m.get("tags", [])
    if not isinstance(tags, list) or sum(len(x) + (2 if " " in x else 0) for x in tags) + max(0, len(tags) - 1) > 500:
        e.append("tags must be a list with <= 500 characters in total")
    if m.get("type", "long") not in ("long", "short"):
        e.append("type must be long|short")
    if m.get("publishAt"):
        if not re.match(r"^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?(\.\d+)?(Z|[+-]\d\d:\d\d)$", m["publishAt"]):
            e.append("publishAt must be ISO 8601 with timezone, e.g. 2026-12-01T17:00:00Z")
    return e


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["request", "pack", "status", "wait", "schedule"]); ap.add_argument("run", help="RUN id (for schedule: the channel key, e.g. keptalive)")
    ap.add_argument("--creds", default="/tmp/drive_creds.json"); ap.add_argument("--meta"); ap.add_argument("--video")
    ap.add_argument("--thumb"); ap.add_argument("--thumbs", nargs="*", default=[]); ap.add_argument("--reuse-video"); ap.add_argument("--captions"); ap.add_argument("--timeout", type=int, default=3600)
    a = ap.parse_args()
    if a.cmd == "schedule":   # what YouTube already has for this channel (relay uploads, last 10 days + future) - use INSTEAD of Metricool
        dr = Drive(a.creds); parent = dr.folder(); fid = dr.find(parent, f"schedule_{a.run}.json")
        print(dr.get(fid).decode() if fid else json.dumps({"channel": a.run, "videos": [], "note": "no relay uploads yet"})); return
    if not re.match(r"^[A-Za-z0-9._-]{1,80}$", a.run):
        sys.exit("RUN may contain only letters, digits, . _ - (max 80)")
    dr = Drive(a.creds); parent = dr.folder()
    if a.cmd == "pack":   # PACKAGING FIRST (2026-12-02): rank titles + thumbnails BEFORE producing. meta: {channel, title, titles:[...], description: topic}
        if not a.meta:
            sys.exit("pack needs --meta (channel, title, titles[], description) and optional --thumbs a.jpg b.jpg")
        m = json.load(open(a.meta)); errs = validate(m)
        if errs:
            sys.exit("invalid request: " + "; ".join(errs))
        if dr.find(parent, f"req_{a.run}.json") or dr.find(parent, f"done_{a.run}.json"):
            sys.exit(f"RUN {a.run} was already requested; use a new RUN id")
        m = {"channel": m["channel"], "title": m["title"], "titles": [str(x) for x in m.get("titles", [])][:7], "description": m.get("description", ""),
             "check_only": True, "thumbnails": [], "run": a.run}
        for i, t in enumerate(([a.thumb] if a.thumb else []) + list(a.thumbs)):
            if i < 4 and os.path.isfile(t):
                ext = ".png" if t.lower().endswith(".png") else ".jpg"; nm = f"pk_{a.run}_{i}{ext}"
                dr.upload(t, parent, nm, "image/png" if ext == ".png" else "image/jpeg"); m["thumbnails"].append(nm)
        tmp = f"/tmp/req_{a.run}.json"; json.dump(m, open(tmp, "w"), ensure_ascii=False)
        dr.upload(tmp, parent, f"req_{a.run}.json", "application/json")
        print(json.dumps({"requested": a.run, "check_only": True, "titles": 1 + len(m["titles"]), "thumbnails": m["thumbnails"],
                          "note": "thumbnail index N in the answer = the N-th file you passed; read the answer with: wait " + a.run})); return
    if a.cmd == "request":
        if not (a.meta and (a.video or a.reuse_video)):
            sys.exit("request needs --meta and --video (or --reuse-video NAME after a packaging reject)")
        m = json.load(open(a.meta))
        errs = validate(m)
        for p in (a.video, a.thumb, a.captions):
            if p and not os.path.isfile(p):
                errs.append(f"file not found: {p}")
        if a.thumb and os.path.splitext(a.thumb)[1].lower() not in (".jpg", ".jpeg", ".png"):
            errs.append("thumbnail must be .jpg or .png")
        if errs:
            sys.exit("invalid request: " + "; ".join(errs))
        if dr.find(parent, f"req_{a.run}.json") or dr.find(parent, f"done_{a.run}.json"):
            sys.exit(f"RUN {a.run} was already requested; use a new RUN id")
        vext = os.path.splitext(a.video or a.reuse_video)[1].lower() or ".mp4"
        if a.reuse_video:      # packaging reject: the QA-passed video is still in the relay folder under its old name
            if not dr.find(parent, a.reuse_video):
                sys.exit(f"{a.reuse_video} is no longer in the relay folder: upload it again with --video")
            m["video"] = a.reuse_video
        else:
            m["video"] = f"vid_{a.run}{vext}"
            dr.upload(a.video, parent, m["video"], "video/mp4" if vext == ".mp4" else "application/octet-stream")
        if a.thumb:
            ext = ".png" if a.thumb.lower().endswith(".png") else ".jpg"
            m["thumbnail"] = f"thumb_{a.run}{ext}"
            dr.upload(a.thumb, parent, m["thumbnail"], "image/png" if ext == ".png" else "image/jpeg")
        else:
            m.pop("thumbnail", None)
        if a.captions:
            m["captions"] = f"cap_{a.run}.srt"
            dr.upload(a.captions, parent, m["captions"], "application/x-subrip")
        else:
            m.pop("captions", None)
        m["run"] = a.run; m["requested"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
        tmp = f"/tmp/req_{a.run}.json"
        json.dump(m, open(tmp, "w"), ensure_ascii=False)
        dr.upload(tmp, parent, f"req_{a.run}.json", "application/json")
        print(json.dumps({"requested": a.run, "channel": m["channel"], "video": m["video"], "thumbnail": m.get("thumbnail"),
                          "captions": m.get("captions"), "publishAt": m.get("publishAt", "upload + 10 min")}))
        return
    t0 = time.time()
    while True:
        done = dr.find(parent, f"done_{a.run}.json")
        if done:
            d = json.loads(dr.get(done)); d["state"] = "ready" if d.get("ok") else "failed"
            print(json.dumps(d, ensure_ascii=False, indent=1))
            sys.exit(0 if d.get("ok") else 1)
        if a.cmd == "status":
            print(json.dumps({"state": "pending" if dr.find(parent, f"req_{a.run}.json") else "missing"})); return
        if time.time() - t0 > a.timeout:
            print(json.dumps({"state": "timeout", "waited_s": int(time.time() - t0)})); sys.exit(2)
        print(json.dumps({"state": "pending", "waited_s": int(time.time() - t0)}), flush=True)
        time.sleep(60)


if __name__ == "__main__":
    main()
