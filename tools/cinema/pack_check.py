#!/usr/bin/env python3
""""Will it get clicks?" check of the PACKAGING (title + thumbnail) before a long video is published
(owner 2026-12-02: "check before publishing that it can take off - the channels do not take off").

  pack_check.py --channel ID|UC.. --title T [--thumb F] [--desc D] [--run RUN] [--no-llm]
  -> one JSON line {verdict: OK|WEAK|REJECT, score 1-10, problems[], better_titles[], thumb_fix[]}, appended to
     /opt/ytdash/data/pack_runs.jsonl (dashboard). Exit code is always 0: this check may never crash an upload.

1) free rules (title length, generic openers, missing / dark / flat / small thumbnail);
2) one cheap Claude Haiku call that compares the title + thumbnail with what actually gets views in this niche right now
   (competitor outliers and the channel's own best videos from data/yt.json) and proposes stronger titles.
REJECT (score <= 5) = the relay sends the video back once with the better titles; a re-request with "packaging_ack": true
(or an improved title) goes through. Shorts are not checked.
PACKAGING FIRST (before the script is rendered): --titles '["t1","t2",...]' --thumbs '["a.jpg","b.jpg"]' compares up to 8 titles and
4 thumbnails in the same single call and returns best_title / best_thumb / ranking; ready = score >= 7."""
import datetime as D, hashlib, json, os, re, subprocess, sys

ROOT = "/opt/ytdash"
LOG = f"{ROOT}/data/pack_runs.jsonl"
CLAUDE = os.path.expanduser("~/.local/bin/claude")


def arg(k, d=None):
    return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d


def jl(p, d):
    try:
        return json.load(open(p))
    except Exception:
        return d


# owner 2026-12-04: measured on ~100 winning thumbnails per niche (collect/thumb_study.py) - the generic "2-4 huge words" advice is wrong for some niches
_NICHE = {"howmade": "NICHE FACT (measured): in the factory / how-it-is-made niche the winning thumbnails have NO TEXT at all - a bright, clean factory hall, a conveyor full of one object, workers in uniform. Do NOT lower the score for a thumbnail without text here.",
          "megaplans": "NICHE FACT (measured): winning megaproject thumbnails are bright aerial views of the structure filling the frame, with 2-3 words; a face is optional."}
NICHE_NOTE = ""


def thumb_stats(p):
    try:
        from PIL import Image, ImageStat
        im = Image.open(p); w, h = im.size
        st = ImageStat.Stat(im.convert("L").resize((320, 180)))
        return {"w": w, "h": h, "mean": round(st.mean[0]), "std": round(st.stddev[0])}
    except Exception as e:
        return {"error": str(e)[:80]}


def main():
    ch, title, thumb, desc = arg("--channel", ""), arg("--title", ""), arg("--thumb"), arg("--desc", "")
    global NICHE_NOTE
    NICHE_NOTE = _NICHE.get(ch, "")
    titles = [str(x) for x in json.loads(arg("--titles", "[]"))][:8] or [title]
    thumbs = [x for x in json.loads(arg("--thumbs", "[]")) if os.path.exists(x)][:4] or ([thumb] if thumb and os.path.exists(thumb) else [])
    title, thumb = titles[0], (thumbs[0] if thumbs else thumb)
    multi = len(titles) > 1 or len(thumbs) > 1
    reg = jl(f"{ROOT}/registry/channels.json", {}).get("channels", [])
    c = next((x for x in reg if ch in (x.get("id"), x.get("yt_channel_id"), x.get("name"))), {})
    cid = c.get("id", ch)
    key = hashlib.md5((cid + "|" + "|".join(titles) + "|" + ",".join(str(os.path.getsize(x)) for x in thumbs)).encode()).hexdigest()[:12]
    prob, tfix = [], []
    t = title.strip()
    if len(t) > 70: prob.append(f"title is {len(t)} characters - YouTube cuts it at ~60-70, the hook must be in the first 45")
    if len(t) < 18: prob.append("title is too short to promise anything")
    if re.match(r"(?i)^(the (story|history|case) of|episode \d|part \d|ep\.? ?\d|a look at|introduction)", t): prob.append("generic opener (The Story of / Episode N) - start with the name or the stake")
    if t.isupper() and len(t) > 25: prob.append("ALL CAPS title")
    if "#shorts" in t.lower(): prob.append("#shorts in a long video title")
    ts = None
    if not thumb or not os.path.exists(thumb):
        prob.append("no custom thumbnail - YouTube picks a random frame"); tfix.append("make a thumbnail: one face or object, 2-4 huge words, high contrast")
    else:
        ts = thumb_stats(thumb)
        if ts.get("w", 1280) < 1280: tfix.append(f"thumbnail is only {ts['w']} px wide (need 1280x720+)")
        if ts.get("std", 99) < 38: tfix.append("thumbnail is flat / low contrast - it disappears in the feed")
        if ts.get("mean", 99) < 40: tfix.append("thumbnail is very dark")
        try:      # owner 2026-12-04: compare with ~100 winning thumbnails of this niche (thumb_check.py, no LLM)
            sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
            import thumb_check
            tc = thumb_check.check(thumb, ch)
            if not tc["pass"]: tfix += ["vs winners of this niche: " + x for x in tc["problems"]]
        except Exception:
            pass
    res = {"checked": D.datetime.now().astimezone().strftime("%Y-%m-%dT%H:%M:%S%z"), "channel": cid, "run": arg("--run", ""), "title": t,
           "key": key, "problems": prob, "thumb_fix": tfix, "better_titles": [], "score": None, "llm": False}
    for ln in (open(LOG).read().splitlines() if os.path.exists(LOG) else [])[::-1][:300]:       # same title + thumbnail: reuse
        try:
            o = json.loads(ln)
        except Exception:
            continue
        if o.get("key") == key and o.get("llm"):
            o.update(run=res["run"], cached=True); print(json.dumps(o, ensure_ascii=False)); return
    if "--no-llm" not in sys.argv and os.path.exists(CLAUDE):
        y = jl(f"{ROOT}/data/yt.json", {}).get("channels", {}).get(cid, {})
        own = sorted([v for v in y.get("videos", []) if not v.get("short")], key=lambda v: -int(v.get("views") or 0))[:5]
        comp = sorted([v for v in y.get("competitors", []) if not v.get("short")], key=lambda v: -int(v.get("views") or 0))[:10]
        fmtv = lambda L: "\n".join(f"- {v['title']} — {int(v.get('views') or 0):,} views" for v in L) or "- (no data)"
        prompt = f"""You judge YouTube packaging for a small faceless documentary channel. Be strict: most of its videos get under 100 views.
Channel: {c.get('name', cid)} — niche: {str(c.get('niche'))[:300]}
Channel rules for titles (owner): {' | '.join(str(x)[:260] for x in (c.get('growth') or [])[:3])}

What gets views in this niche RIGHT NOW (other channels, last 30 days):
{fmtv(comp)}
This channel's own best long videos:
{fmtv(own)}

CANDIDATE long video
{("Candidate titles:\n" + chr(10).join(f"T{i}: {x}" for i, x in enumerate(titles))) if multi else "Title: " + t}
Description / topic: {desc[:300]}
{("Candidate thumbnails (open EACH with the Read tool, judge at phone size: ONE clear subject, a PERSON or face where the story has one, BRIGHT daylight look (dark grey / black backgrounds lose in our niches), readable 2-4 word text, emotion/stake; the thumbnail must ADD to the title, not repeat it, and never contradict its number/claim):\n" + chr(10).join(f"P{i}: {x}" for i, x in enumerate(thumbs))) if multi and thumbs else ("Thumbnail file: " + thumb + " — open it with the Read tool and judge it at phone size (is there ONE clear subject, readable 2-4 word text, emotion/stake, contrast? does it add to the title without contradicting it?)." if thumb and os.path.exists(thumb) else "No thumbnail.")}

Would a cold viewer who watches the videos above click this? {"Pick the strongest title + thumbnail PAIR and score that pair. " if multi else ""}Reply with ONLY one JSON object:
{{{'"best_title": index of T, "best_thumb": index of P or null, "ranking": [[title index, score 1-10], ...], ' if multi else ""}"score": 1-10, "why": "one sentence", "title_problems": ["..."], "thumb_problems": ["..."], "better_titles": ["3 stronger titles, <= 60 characters, known name or concrete stake first, curiosity gap, same facts only: never add a claim, keep charged/alleged wording, no clickbait lies"]}}
{NICHE_NOTE}
Score guide: 8-10 = as strong as the outliers above; 5-7 = fine; 1-4 = nobody will click (unknown name, no stake, vague, title or thumbnail unreadable)."""
        try:
            cmd = [CLAUDE, "--model", "claude-haiku-5-5", "-p", prompt, "--allowedTools", "Read"]
            p = subprocess.run(cmd, capture_output=True, text=True, timeout=360, cwd=os.path.dirname(thumb) if thumb and os.path.exists(thumb) else "/tmp")
            mm = re.search(r"\{.*\}", p.stdout, re.S)
            o = json.loads(mm.group(0))
            res.update(score=int(o["score"]), why=str(o.get("why", ""))[:300], llm=True,
                       better_titles=[str(x)[:100] for x in o.get("better_titles", [])][:3])
            if multi:
                bt = o.get("best_title"); bp = o.get("best_thumb")
                if isinstance(bt, int) and 0 <= bt < len(titles):
                    res["best_title"] = titles[bt]; res["title"] = titles[bt]
                if isinstance(bp, int) and 0 <= bp < len(thumbs):
                    res["best_thumb"] = re.sub(r"^\d+_", "", os.path.basename(thumbs[bp]))
                res["ranking"] = [[titles[i], sc] for i, sc in (o.get("ranking") or []) if isinstance(i, int) and 0 <= i < len(titles)][:8]
            res["problems"] += [str(x)[:200] for x in o.get("title_problems", [])][:4]
            res["thumb_fix"] += [str(x)[:200] for x in o.get("thumb_problems", [])][:4]
        except Exception as e:
            res["llm_error"] = str(e)[:160]
    if res["score"] is None:
        res["score"] = max(3, 7 - len(prob) - len(tfix))            # rules only: never low enough to reject
    res["ready"] = bool(res["llm"] and res["score"] >= 7)
    res["verdict"] = "REJECT" if res["llm"] and res["score"] <= 5 else "WEAK" if res["score"] <= 6 or prob or tfix else "OK"
    try:
        with open(LOG, "a") as f:
            f.write(json.dumps(res, ensure_ascii=False) + "\n")
    except Exception:
        pass
    print(json.dumps(res, ensure_ascii=False))


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print(json.dumps({"verdict": "OK", "score": None, "error": str(e)[:200], "problems": [], "better_titles": [], "thumb_fix": []}))
