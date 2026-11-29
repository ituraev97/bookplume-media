#!/usr/bin/env python3
"""QA GATE — one automatic pre-publication check for EVERY YouTube video (long + Shorts, all channels).
Owner 2026-11-29: "run a proper check that checks everything, I keep having to show you problems".

usage: qa_gate.py VIDEO [--type long|short] [--thumb FILE] [--json OUT.json]
                  [--record --channel KEY --run ID --title TITLE]
Prints ONE JSON line {verdict: PASS|WARN|FAIL, fails:[...], warns:[...], checks:{...}, sheet}, writes OUT.json
(default VIDEO.qa.json) and a 4x4 contact sheet OUT.sheet.jpg next to it. Exit 1 on FAIL, 0 on PASS/WARN.
Needs ffmpeg/ffprobe + numpy. Runs voicecheck.py and mixcheck.py from this folder.

Checks (FAIL = must be fixed before the video may go public; WARN = look at it):
  format    Short: 9:16 vertical, <= 60 s, >= 1080 px wide (720 FAIL). Long: horizontal, >= 1080p. fps 24-60.
  audio     audio track present, AAC/Opus..., 44.1/48 kHz, <= 2 ch, audio as long as the video, both stereo channels alive,
            loudness -20..-9 LUFS (WARN outside -16..-12), true peak <= -1 dBTP (WARN),
            no silence (< -50 dB) >= 1.5 s inside the video, sound starts within 1.5 s.
  voice     voicecheck.py: narrator median pitch < 160 Hz long / < 180 Hz Short (female / wrong voice -> FAIL).
  mix       mixcheck.py: voice >= 12 dB over the music/ambience in the pauses.
  stills    black or frozen picture > 2 s anywhere (packet sizes over the whole file + decoded confirmation;
            the last 20 s of a long video = end screen are exempt). first 3 s: not black, not static.
  variety   same dHash method as variety_check.py: repeat_share <= 0.15, top_visual <= 0.12 (Shorts: top_visual counts
            only the picture coming back in other shots - one 5-s shot of a 30-s Short is not a repeat).
  picture   vertical only: share of the frame that is real moving picture (not blurred / flat fill, not static
            title area). A picture bounded by full-width hard edges that persist through the video (the
            "16:9 band in the middle of a 9:16 frame" layout) counts only inside its band. FAIL < 0.55.
  text      vertical only, heuristic (no OCR): separate high-contrast text blocks per frame; WARN when >= 3 blocks
            in > 30 % of the sampled frames (stacked title + subtitle + big caption of the same words).
  thumbnail long only: missing -> WARN; < 1280x720 or not 16:9 -> WARN.
Long videos are sampled on keyframes (no full decode): ~1-2 min for a 15-min 1440p video on the 2-core server.
A crash inside one check never fails the video: that check becomes a WARN ("check X crashed").
"""
import argparse, json, os, re, shutil, subprocess, sys, tempfile, time, traceback
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
PY = sys.executable or "python3"
RUNS_LOG = "/opt/ytdash/data/qa_runs.jsonl"
COLLECT = "/opt/ytdash/collect/qa_collect.py"

LIM = dict(short_max_s=60.5, long_min_h=1080, lufs_fail=(-20.0, -9.0), lufs_warn=(-16.0, -12.0), tp_warn=-1.0,
           silence_db=-50, silence_s=1.5, still_s=2.0, endscreen_s=20.0, repeat=0.15, top=0.12, picture=0.55,
           text_bands=3, text_frames=0.30)


def run(cmd, timeout=900, text=False):
    return subprocess.run(cmd, capture_output=True, timeout=timeout, text=text)


def probe(f):
    o = run(["ffprobe", "-v", "error", "-show_entries",
             "format=duration,bit_rate:stream=index,codec_type,codec_name,width,height,avg_frame_rate,sample_rate,channels,duration",
             "-of", "json", f], 120, True).stdout
    return json.loads(o or "{}")


def packets(f):
    o = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "packet=pts_time,size,flags",
             "-of", "csv=p=0", f], 300, True).stdout
    t, s, k = [], [], []
    for ln in o.splitlines():
        p = ln.split(",")
        if len(p) < 3 or p[0] in ("", "N/A"):
            continue
        try:
            t.append(float(p[0])); s.append(int(p[1])); k.append("K" in p[2])
        except ValueError:
            pass
    t, s, k = np.array(t), np.array(s), np.array(k, bool)
    o = np.argsort(t)
    return t[o], s[o], k[o]


def grab(f, t, w, h, n=1, fps=None, dur=None):
    """gray frames (n, h, w) starting at t."""
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-ss", f"{max(0, t):.3f}"]
    if dur:
        cmd += ["-t", f"{dur:.3f}"]
    vf = (f"fps={fps}," if fps else "") + f"scale={w}:{h},format=gray"
    cmd += ["-i", f, "-an", "-vf", vf] + ([] if dur else ["-frames:v", str(n)]) + ["-f", "rawvideo", "-"]
    b = run(cmd, 120).stdout
    m = len(b) // (w * h)
    return np.frombuffer(b[: m * w * h], np.uint8).reshape(m, h, w).astype(np.float32)


def is_black(fr):
    """black like ffmpeg blackdetect (98 % of pixels < ~0.1 of the range) AND nothing readable on it (dark maps/cards with
    thin lines or small captions are not black)."""
    return fr.mean() < 18 and np.percentile(fr, 98) < 28 and np.percentile(fr, 99.8) < 60


# ---------------------------------------------------------------- decode pass (one ffmpeg)
def decode(f, dur, vertical, mode, key_t, tmp, sheet_path):
    """mode: "2fps" (Shorts: full decode, 2 fps), "keyframes" (long, GOP <= 2.5 s: keyframes only),
    "bidir" (long with sparse keyframes: B-frames + loop filter skipped, 1 fps). Long 1440p never gets a full decode."""
    keymode = mode == "keyframes"
    AW, AH = (270, 480) if vertical else (192, 108)
    SW, SH = (180, 320) if vertical else (320, 180)
    if keymode:
        n_est = len(key_t)
        pre = ["-skip_frame", "nokey"]
        head = "[0:v]split=3[a][b][c]"
        hb = "[b]scale=68:64,format=gray[h]"
    elif mode == "bidir":
        n_est = int(dur)
        pre = ["-skip_frame", "bidir", "-skip_loop_filter", "all"]
        head = "[0:v]fps=1,split=3[a][b][c]"
        hb = "[b]scale=68:64,format=gray[h]"
    else:
        n_est = int(dur * 2)
        pre = []
        head = "[0:v]fps=2,split=3[a][b][c]"
        hb = "[b]fps=1,scale=68:64,format=gray[h]"
    idx = sorted({int(round(x)) for x in np.linspace(0, max(0, n_est - 1), 16)}) or [0]
    sel = "+".join(f"eq(n\\,{i})" for i in idx)
    fc = f"{head};[a]scale={AW}:{AH}:flags=area,format=gray[g];{hb};[c]select='{sel}',scale={SW}:{SH},tile=4x4[s]"
    g, h = os.path.join(tmp, "g.raw"), os.path.join(tmp, "h.raw")
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-y", *pre, "-i", f, "-an", "-filter_complex", fc, "-vsync", "0",
           "-map", "[g]", "-f", "rawvideo", g, "-map", "[h]", "-f", "rawvideo", h,
           "-map", "[s]", "-frames:v", "1", "-q:v", "4", sheet_path]
    r = run(cmd, 1200)
    if not os.path.exists(g):
        raise RuntimeError("decode failed: " + r.stderr.decode(errors="ignore")[-300:])
    G = np.fromfile(g, np.uint8); G = G[: len(G) // (AW * AH) * AW * AH].reshape(-1, AH, AW).astype(np.float32)
    Hh = np.fromfile(h, np.uint8); Hh = Hh[: len(Hh) // 4352 * 4352].reshape(-1, 64, 68).astype(np.float32)
    if keymode:
        tg = key_t[: len(G)] if len(key_t) >= len(G) else np.linspace(0, dur, len(G), endpoint=False)
        th = tg[: len(Hh)]
    elif mode == "bidir":
        tg = np.arange(len(G)) * 1.0; th = np.arange(len(Hh)) * 1.0
    else:
        tg = np.arange(len(G)) / 2.0; th = np.arange(len(Hh)) * 1.0
    return G, tg, Hh, th


# ---------------------------------------------------------------- checks
def c_format(P, typ, dur, R):
    v = next((s for s in P.get("streams", []) if s.get("codec_type") == "video"), None)
    if not v:
        R.fail("format", "no video stream"); return {"status": "FAIL"}
    w, h = int(v.get("width", 0)), int(v.get("height", 0))
    try:
        a, b = v.get("avg_frame_rate", "0/1").split("/"); fps = float(a) / float(b)
    except Exception:
        fps = 0
    c = {"size": f"{w}x{h}", "duration": round(dur, 2), "fps": round(fps, 2), "vcodec": v.get("codec_name")}
    if typ == "short":
        if not (h > w and abs(w / h - 9 / 16) < 0.02):
            R.fail("format", f"Short is {w}x{h}, not 9:16 vertical")
        if dur > LIM["short_max_s"]:
            R.fail("format", f"Short is {dur:.1f} s long (max 60 s)")
        if min(w, h) < 720:
            R.fail("format", f"Short is only {w}x{h} (need 1080x1920)")
        elif min(w, h) < 1080:
            R.warn("format", f"Short is {w}x{h} (deliver 1080x1920)")
    else:
        if h > w:
            R.fail("format", f"long video is vertical {w}x{h}")
        elif h < LIM["long_min_h"]:
            R.fail("format", f"long video is {w}x{h} (< 1080p; deliver the 1440p master via deliver.py)")
        if dur < 60:
            R.warn("format", f"long video is only {dur:.0f} s")
    if fps and not 23.5 <= fps <= 61:
        R.warn("format", f"frame rate {fps:.2f} fps")
    if v.get("codec_name") not in ("h264", "hevc", "vp9", "av1", "prores", "mpeg4"):
        R.warn("format", f"video codec {v.get('codec_name')}")
    return c


def c_audio(f, P, dur, R):
    a = next((s for s in P.get("streams", []) if s.get("codec_type") == "audio"), None)
    if not a:
        R.fail("audio", "no audio track"); return {"status": "FAIL"}
    c = {"codec": a.get("codec_name"), "rate": int(a.get("sample_rate", 0) or 0), "channels": int(a.get("channels", 0) or 0)}
    if c["codec"] not in ("aac", "opus", "mp3", "ac3", "eac3", "flac", "vorbis", "alac") and not str(c["codec"]).startswith("pcm"):
        R.warn("audio", f"audio codec {c['codec']}")
    if c["rate"] and c["rate"] < 44100:
        R.warn("audio", f"audio sample rate {c['rate']} Hz")
    if c["channels"] > 2:
        R.warn("audio", f"{c['channels']} audio channels (stereo expected)")
    try:
        ad = float(a.get("duration") or 0)
        if ad:
            c["audio_duration"] = round(ad, 2)
            if ad < dur - 3:
                R.fail("audio", f"audio ends {dur - ad:.1f} s before the picture")
            elif abs(ad - dur) > 1:
                R.warn("audio", f"audio {ad:.1f} s vs video {dur:.1f} s")
    except ValueError:
        pass
    e = run(["ffmpeg", "-nostdin", "-hide_banner", "-vn", "-i", f, "-map", "0:a:0", "-af",
             f"astats=metadata=0,silencedetect=n={LIM['silence_db']}dB:d={LIM['silence_s']},ebur128=peak=true",
             "-f", "null", "-"], 600, True).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", e); TP = re.findall(r"Peak:\s+(-?[\d.]+|-inf) dBFS", e)
    LRA = re.findall(r"LRA:\s+([\d.]+) LU", e)
    c["lufs"] = float(I[-1]) if I else None
    c["true_peak"] = float(TP[-1]) if TP and TP[-1] != "-inf" else None
    c["lra"] = float(LRA[-1]) if LRA else None
    rms, ch = {}, None
    for ln in e.splitlines():
        m = re.search(r"Channel: (\d+)", ln)
        if m:
            ch = int(m.group(1)); continue
        if "Overall" in ln:
            ch = "all"; continue
        m = re.search(r"RMS level dB: (-?[\d.]+|-inf)", ln)
        if m and ch is not None and ch not in rms:
            rms[ch] = -120.0 if m.group(1) == "-inf" else float(m.group(1))
    c["rms_db"] = rms
    if c["lufs"] is not None:
        lo, hi = LIM["lufs_fail"]; wl, wh = LIM["lufs_warn"]
        if not lo <= c["lufs"] <= hi:
            R.fail("audio", f"loudness {c['lufs']} LUFS (target -14)")
        elif not wl <= c["lufs"] <= wh:
            R.warn("audio", f"loudness {c['lufs']} LUFS (target -14)")
    if c["true_peak"] is not None and c["true_peak"] > LIM["tp_warn"]:
        R.warn("audio", f"true peak {c['true_peak']} dBTP (max -1)")
    chans = [v for k, v in rms.items() if k != "all"]
    if len(chans) == 2 and abs(chans[0] - chans[1]) > 15:
        R.fail("audio", f"stereo channels differ by {abs(chans[0] - chans[1]):.0f} dB (one side silent?)")
    if rms.get("all", 0) < -55:
        R.fail("audio", f"audio is practically silent (RMS {rms.get('all')} dB)")
    st = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", e)]
    en = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", e)]
    sil = [(max(0.0, s), en[i] if i < len(en) else dur) for i, s in enumerate(st)]
    c["silences"] = [(round(a_, 1), round(b_, 1)) for a_, b_ in sil][:20]
    inside = [(s, t) for s, t in sil if s >= 0.3 and t <= dur - 1.0 and t - s >= LIM["silence_s"]]
    lead = [(s, t) for s, t in sil if s < 0.3 and t > LIM["silence_s"]]
    tail = [(s, t) for s, t in sil if t > dur - 1.0 and s >= 0.3 and t - s > 3]
    if lead:
        R.fail("audio", f"first {lead[0][1]:.1f} s are silent")
    if inside:
        R.fail("audio", f"{len(inside)} silent gap(s) >= {LIM['silence_s']} s inside the video: " +
               ", ".join(f"{s:.1f}-{t:.1f}s" for s, t in inside[:4]))
    if tail:
        R.warn("audio", f"last {tail[0][1] - tail[0][0]:.1f} s are silent")
    return c


def c_tool(name, script, f, R):
    r = run([PY, os.path.join(HERE, script), f], 600, True)
    lines = [l for l in r.stdout.splitlines() if l.strip().startswith("{")]
    if not lines:
        raise RuntimeError(f"{script} gave no result: {r.stderr[-300:]}")
    d = json.loads(lines[-1])
    if d.get("verdict") == "FAIL":
        if name == "voice":
            hz = d.get("narrator_median_hz")
            R.fail("voice", f"narrator pitch {hz} Hz >= {d.get('limit_hz')} Hz: female / wrong voice, re-voice with the channel's male Turbo voice"
                   if hz else "no narration found by voicecheck")
        else:
            R.fail("mix", f"music too loud: voice only {d.get('voice_over_background_db')} dB over the background (need >= 12)")
    return {k: v for k, v in d.items() if k != "file"}


def c_stills(f, dur, typ, pk, G, tg, vertical, R):
    """black / frozen > 2 s: packet sizes over the whole file -> candidate runs -> decoded confirmation."""
    t, s, k = pk
    c = {"black": [], "frozen": []}
    tail = LIM["endscreen_s"] if typ == "long" else 1.0
    lim_t = dur - tail
    if len(t) > 10:
        nk = s[~k]
        thr = max(250, 0.03 * float(np.median(nk))) if len(nk) else 250
        small = (s < thr) | k                                    # a keyframe inside a still does not break it
        small[k] = small[k] & np.r_[False, small[:-1]][k]        # ...but a run cannot start on a keyframe
        cands, i, n = [], 0, len(t)
        while i < n:
            if small[i] and not k[i]:
                j = i
                while j + 1 < n and small[j + 1]:
                    j += 1
                a_, b_ = t[i] - 1 / 30, t[j] + 1 / 30
                if b_ - a_ >= LIM["still_s"] and a_ < lim_t:
                    cands.append((a_, min(b_, lim_t) if typ == "long" else b_))
                i = j + 1
            else:
                i += 1
        c["packet_threshold"] = int(thr); c["candidates"] = len(cands)
        w, h = (108, 192) if vertical else (192, 108)
        for a_, b_ in sorted(cands, key=lambda x: x[0] - x[1])[:12]:
            if b_ - a_ < LIM["still_s"]:
                continue
            x = grab(f, a_ + 0.15, w, h); y = grab(f, b_ - 0.15, w, h)
            if not len(x) or not len(y):
                continue
            mad = float(np.abs(x[0] - y[0]).mean())
            if is_black(x[0]) and is_black(y[0]):
                c["black"].append((round(a_, 1), round(b_ - a_, 1)))
            elif mad < 1.5:
                if b_ >= dur - 0.5:
                    c["end_card"] = round(b_ - a_, 1)
                else:
                    c["frozen"].append((round(a_, 1), round(b_ - a_, 1)))
    # black from the decoded samples too (black with noise/grain has big packets)
    if len(G) > 2:
        bl = np.array([is_black(g) for g in G])
        i = 0
        while i < len(G):
            if bl[i]:
                j = i
                while j + 1 < len(G) and bl[j + 1]:
                    j += 1
                a_, b_ = tg[i], (tg[j + 1] if j + 1 < len(tg) else dur)
                if j > i and b_ - a_ > LIM["still_s"] and a_ < lim_t and not any(abs(a_ - x) < 2 for x, _ in c["black"]):
                    c["black"].append((round(float(a_), 1), round(float(b_ - a_), 1)))
                i = j + 1
            else:
                i += 1
    if c["black"]:
        R.fail("stills", f"black picture > {LIM['still_s']:.0f} s: " + ", ".join(f"{a_}s ({d_}s)" for a_, d_ in sorted(c["black"])[:5]))
    if c["frozen"]:
        R.fail("stills", f"frozen picture > {LIM['still_s']:.0f} s ({len(c['frozen'])}x, {sum(d_ for _, d_ in c['frozen']):.0f} s total): " +
               ", ".join(f"{a_}s ({d_}s)" for a_, d_ in sorted(c["frozen"])[:5]))
    if c.get("end_card"):
        R.warn("stills", f"static end card for the last {c['end_card']} s")
    c["black"] = sorted(c["black"])[:20]; c["frozen"] = sorted(c["frozen"])[:20]
    return c


def c_opening(f, vertical, R):
    w, h = (108, 192) if vertical else (192, 108)
    fr = grab(f, 0, w, h, fps=4, dur=3.05)
    if len(fr) < 3:
        raise RuntimeError("could not decode the first 3 s")
    bl = [is_black(x) for x in fr]
    cons = float(max(np.abs(fr[i + 1] - fr[i]).mean() for i in range(len(fr) - 1)))
    total = float(np.abs(fr[-1] - fr[0]).mean())
    c = {"frame0_mean": round(float(fr[0].mean()), 1), "black_frames": int(sum(bl)), "frames": len(fr),
         "max_step": round(cons, 2), "change_0_to_3s": round(total, 2)}
    if all(bl):
        R.fail("opening", "first 3 s are black")
    elif sum(bl) >= len(fr) * 0.5:
        R.fail("opening", f"{sum(bl)}/{len(fr)} frames of the first 3 s are black")
    elif cons < 1.0 and total < 1.5:
        R.fail("opening", "first 3 s are a static picture (no motion, no cut)")
    elif bl[0]:
        R.warn("opening", "frame 0 is black (it is the hook and the feed/preview frame)")
    return c


def c_variety(Hh, th, R, typ="long"):
    """variety_check.py method on the sampled frames (1/s for Shorts, keyframes for long videos)."""
    N = len(Hh)
    if N < 6:
        return {"skipped": "too few frames"}
    small = Hh.reshape(-1, 16, 4, 17, 4).mean(axis=(2, 4))
    bits = (small[:, :, 1:] > small[:, :, :-1]).reshape(N, -1)
    hs = np.packbits(bits, axis=1)
    valid = Hh.std(axis=(1, 2)) > 12
    ham = lambda x, ys: np.unpackbits(np.bitwise_xor(ys, x), axis=1).sum(1)
    TH = 22
    wts = np.diff(np.r_[th, th[-1] + (np.median(np.diff(th)) if N > 1 else 1)])
    shot = np.zeros(N, int)
    for i in range(1, N):
        shot[i] = shot[i - 1] + (1 if ham(hs[i], hs[i - 1:i])[0] > TH else 0)
    rep = np.zeros(N, bool)
    for i in range(N):
        if not valid[i]:
            continue
        kk = np.where(valid & (th <= th[i] - 8) & (shot < shot[i] - 1))[0]
        if len(kk) and ham(hs[i], hs[kk]).min() <= TH:
            rep[i] = True
    vi = np.where(valid)[0]
    if not len(vi):
        return {"skipped": "no valid frames"}
    tot = wts[vi].sum()
    if typ == "short":
        # a 30-s Short is a few shots: one 5-s shot is already 17 %. Count only the picture coming BACK in other shots.
        best = max(float(wts[i] + wts[vi][(ham(hs[i], hs[vi]) <= TH) & (np.abs(shot[vi] - shot[i]) > 1)].sum()) for i in vi)
    else:
        best = max(float(wts[vi][ham(hs[i], hs[vi]) <= TH].sum()) for i in vi[:: max(1, len(vi) // 400)])
    step = float(np.median(np.diff(th))) if N > 1 else 1.0
    raw_rep = float(wts[rep].sum() / tot)
    # sampling every ~2 s (keyframes) finds ~86 % (83-92 %) of the repeats the 1-fps variety_check.py finds (measured on
    # HOTFIX, SWORN, COLD WARRANT, MEGA PLANS masters 2026-11-29) -> scale back so the 0.15 limit means the same thing;
    # because the estimate is +-0.01, 0.15-0.16 is only a WARN in this mode
    corr = 0.86 if step > 1.5 else 1.0
    c = {"samples": int(N), "sample_step_s": round(step, 2), "repeat_share": round(min(1.0, raw_rep / corr), 3),
         "repeat_share_sampled": round(raw_rep, 3), "top_visual": round(best / tot, 3)}
    tol = 0.01 if corr < 1 else 0.0
    if c["repeat_share"] > LIM["repeat"] + tol:
        R.fail("variety", f"repeated shots: {c['repeat_share'] * 100:.0f}% of the runtime re-shows a clip/still/page already used (max 15%)")
    elif c["repeat_share"] > LIM["repeat"]:
        R.warn("variety", f"repeated shots ~{c['repeat_share'] * 100:.1f}% (limit 15%, estimate from keyframes): run variety_check.py for the exact number")
    if c["top_visual"] > LIM["top"]:
        R.fail("variety", f"one picture fills {c['top_visual'] * 100:.0f}% of the runtime (max 12%)")
    return c


def c_variety_pre(vj, R):
    """reuse a fresh full 1-fps variety_check.py result (HOTFIX night.sh runs it on the master just before the gate)."""
    d = json.load(open(vj))
    c = {"source": "variety_check.py (1 fps, full video)", "repeat_share": d.get("repeat_share"), "top_visual": d.get("top_visual"),
         "cross_share": d.get("cross_share")}
    if (c["repeat_share"] or 0) > LIM["repeat"]:
        R.fail("variety", f"repeated shots: {c['repeat_share'] * 100:.0f}% of the runtime re-shows a clip/still/page already used (max 15%)")
    if (c["top_visual"] or 0) > LIM["top"]:
        R.fail("variety", f"one picture fills {c['top_visual'] * 100:.0f}% of the runtime (max 12%)")
    if c["cross_share"] is not None and c["cross_share"] > 0.10:
        R.fail("variety", f"{c['cross_share'] * 100:.0f}% of the pictures were already used in the previous episodes (max 10%)")
    return c


def persistent_edges(G, axis):
    """rows (axis=1) / columns (axis=2) where a full-width hard edge sits in >= 50 % of frames."""
    d = np.abs(np.diff(G, axis=axis)) > 10
    frac = d.mean(axis=2 if axis == 1 else 1)            # (n, H-1) or (n, W-1)
    per = (frac > 0.6).mean(axis=0)
    per = np.maximum.reduce([per, np.r_[per[1:], 0], np.r_[0, per[:-1]]])
    L = per.shape[0] + 1
    rows = [i for i in np.where(per >= 0.5)[0] if 8 <= i <= L - 9]
    out = []
    for r in rows:
        if out and r - out[-1][-1] <= 4:
            out[-1].append(r)
        else:
            out.append([r])
    return [int(round(np.mean(x))) + 1 for x in out]


def c_picture(G, R):
    """share of the vertical frame that is real moving picture."""
    v = G[G.std(axis=(1, 2)) > 8]
    if len(v) < 4:
        return {"skipped": "too few frames"}
    n, H, W = v.shape; bh, bw = 16, 15; nr, nc = H // bh, W // bw
    gr = np.zeros_like(v)
    gr[:, :, :-1] += np.abs(np.diff(v, axis=2)); gr[:, :-1, :] += np.abs(np.diff(v, axis=1))
    S = gr[:, :nr * bh, :nc * bw].reshape(n, nr, bh, nc, bw).mean(axis=(0, 2, 4))
    A = np.abs(np.diff(v, axis=0))[:, :nr * bh, :nc * bw].reshape(n - 1, nr, bh, nc, bw).mean(axis=(0, 2, 4))
    P = (A >= 8) & (S >= 2.0)
    Pm = np.kron(P.astype(np.float32), np.ones((bh, bw), np.float32))
    raw = float(P.mean())
    he, ve = persistent_edges(v, 1), persistent_edges(v, 2)
    if he or ve:
        ys = [0] + he + [nr * bh]; xs = [0] + ve + [nc * bw]; area = 0.0; cells = []
        for y0, y1 in zip(ys, ys[1:]):
            for x0, x1 in zip(xs, xs[1:]):
                sh = float(Pm[y0:y1, x0:x1].mean()) if y1 > y0 and x1 > x0 else 0
                if sh >= 0.5:
                    area += (y1 - y0) * (x1 - x0)
                cells.append((y0, y1, x0, x1, round(sh, 2)))
        share = area / (nr * bh * nc * bw)
    else:
        share, cells = raw, []
    c = {"picture_share": round(share, 3), "moving_block_share": round(raw, 3),
         "hard_edges_rows": [int(y * 4) for y in he], "hard_edges_cols": [int(x * 4) for x in ve],
         "rows_profile": "".join("#" if x > 0.66 else "+" if x > 0.33 else "." for x in P.mean(axis=1))}
    if share < LIM["picture"]:
        where = f" (picture band y={he[0] * 4}-{he[-1] * 4} px of 1920)" if len(he) >= 2 else ""
        R.fail("picture", f"real picture fills only {share * 100:.0f}% of the 9:16 frame{where}; the rest is blurred/flat fill or static text. "
               "Fill the frame with the picture (crop/zoom the footage to 9:16)")
    return c


def text_blocks(fr):
    """separate high-contrast text blocks in one gray 270x480 frame: rows dense with sharp bright edges
    (|dx| > 60 and bright side > 170 = white/yellow caption strokes), 5-45 px tall lines with quiet margins;
    lines of similar size closer than ~1 line height are one block (a 2-line title = 1 block; a small subtitle
    above a big caption = 2 blocks)."""
    H, W = fr.shape
    a, b = fr[:, :-1], fr[:, 1:]
    strong = (np.abs(b - a) > 60) & (np.maximum(a, b) > 170)
    dens = strong.mean(axis=1)
    rows = np.where(dens >= 0.05)[0]
    bands, cur = [], []
    for r in rows:
        if cur and r - cur[-1] > 2:
            bands.append(cur); cur = []
        cur.append(r)
    if cur:
        bands.append(cur)
    lines = []
    for bd in bands:
        h = bd[-1] - bd[0] + 1
        if not 5 <= h <= 45:
            continue
        cols = np.where(strong[bd[0]:bd[-1] + 1].any(axis=0))[0]
        if len(cols) < 8 or (cols[-1] - cols[0]) / W < 0.15:
            continue
        top = dens[max(0, bd[0] - 5):bd[0] - 1].mean() if bd[0] > 2 else 0
        bot = dens[bd[-1] + 2:bd[-1] + 6].mean() if bd[-1] < H - 3 else 0
        if max(top, bot) > 0.5 * dens[bd].mean():
            continue
        lines.append((bd[0], bd[-1]))
    blocks = []
    for y0, y1 in lines:
        hh = y1 - y0 + 1
        if blocks and y0 - blocks[-1][1] <= 1.2 * max(hh, blocks[-1][2]) and max(hh, blocks[-1][2]) <= 1.6 * min(hh, blocks[-1][2]):
            blocks[-1] = (blocks[-1][0], y1, max(y1 - y0 + 1, blocks[-1][2]))
        else:
            blocks.append((y0, y1, y1 - y0 + 1))
    return [(y0 * 4, y1 * 4) for y0, y1, _ in blocks]


def c_text(G, R):
    v = G[G.std(axis=(1, 2)) > 8]
    if len(v) < 4:
        return {"skipped": "too few frames"}
    v = v[:: max(1, len(v) // 80)]
    counts = np.array([len(text_blocks(x)) for x in v])
    c = {"frames": int(len(v)), "median_blocks": float(np.median(counts)), "max_blocks": int(counts.max()),
         "share_frames_ge3": round(float((counts >= LIM["text_bands"]).mean()), 3), "method": "heuristic (no OCR)"}
    if c["share_frames_ge3"] > LIM["text_frames"]:
        R.warn("text", f"{c['share_frames_ge3'] * 100:.0f}% of frames show >= 3 separate text blocks (title + subtitle + caption stacked?) "
               "- keep ONE caption line, never the same words twice")
    return c


def c_thumb(thumb, typ, R):
    if typ != "long":
        return {"skipped": "Short"}
    if not thumb:
        R.warn("thumbnail", "no thumbnail for a long video"); return {"present": False}
    if not os.path.exists(thumb):
        R.warn("thumbnail", f"thumbnail file not found: {thumb}"); return {"present": False}
    p = probe(thumb); s = next((x for x in p.get("streams", []) if x.get("width")), {})
    w, h = int(s.get("width", 0)), int(s.get("height", 0))
    c = {"present": True, "size": f"{w}x{h}", "bytes": os.path.getsize(thumb)}
    if not w:
        R.warn("thumbnail", "thumbnail is not a readable image")
    elif w < 1280 or h < 720:
        R.warn("thumbnail", f"thumbnail is {w}x{h} (need 1280x720)")
    elif abs(w / h - 16 / 9) > 0.05:
        R.warn("thumbnail", f"thumbnail is {w}x{h}, not 16:9")
    return c


# ---------------------------------------------------------------- main
class Rep:
    def __init__(self):
        self.fails, self.warns, self.status = [], [], {}

    def fail(self, chk, msg):
        self.fails.append(f"{chk}: {msg}"); self.status[chk] = "FAIL"

    def warn(self, chk, msg):
        self.warns.append(f"{chk}: {msg}")
        if self.status.get(chk) != "FAIL":
            self.status[chk] = "WARN"


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("video"); ap.add_argument("--type", choices=["long", "short"]); ap.add_argument("--thumb")
    ap.add_argument("--json"); ap.add_argument("--record", action="store_true")
    ap.add_argument("--channel", default=""); ap.add_argument("--run", default=""); ap.add_argument("--title", default="")
    a = ap.parse_args()
    t0 = time.time()
    try:
        if os.nice(0) < 10:
            os.nice(10 - os.nice(0))
    except OSError:
        pass
    f = os.path.abspath(a.video)
    out = os.path.abspath(a.json or f + ".qa.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    sheet = out[:-5] + ".sheet.jpg" if out.endswith(".json") else out + ".sheet.jpg"
    R = Rep(); checks = {}
    P = probe(f)
    dur = float(P.get("format", {}).get("duration", 0) or 0)
    v = next((s for s in P.get("streams", []) if s.get("codec_type") == "video"), {})
    W_, H_ = int(v.get("width", 0) or 0), int(v.get("height", 0) or 0)
    vertical = H_ > W_
    typ = a.type or ("short" if vertical and dur <= 180 else "long")
    res = {"file": f, "type": typ, "duration": round(dur, 2), "size": f"{W_}x{H_}"}
    if not v or dur <= 0:
        R.fail("format", "not a readable video")
    else:
        def guard(name, fn, *args):
            try:
                checks[name] = fn(*args)
            except Exception as e:
                R.warn(name, f"check crashed ({type(e).__name__}: {str(e)[:160]}) - look at it by hand")
                checks[name] = {"error": traceback.format_exc()[-600:]}
        guard("format", c_format, P, typ, dur, R)
        guard("audio", c_audio, f, P, dur, R)
        if any(s.get("codec_type") == "audio" for s in P.get("streams", [])):
            guard("voice", c_tool, "voice", "voicecheck.py", f, R)
            guard("mix", c_tool, "mix", "mixcheck.py", f, R)
        tmp = tempfile.mkdtemp(prefix="qa_")
        try:
            pk = (np.array([]), np.array([]), np.array([], bool))
            try:
                pk = packets(f)
            except Exception as e:
                R.warn("stills", f"packet scan failed ({e})")
            key_t = pk[0][pk[2]] if len(pk[0]) else np.array([])
            gop = float(np.median(np.diff(key_t))) if len(key_t) > 2 else 99
            mode = "2fps" if dur <= 200 else "keyframes" if (gop <= 2.5 and len(key_t) >= 20) else "bidir"
            G, tg, Hh, th = np.zeros((0, 1, 1)), np.array([]), np.zeros((0, 64, 68)), np.array([])
            try:
                G, tg, Hh, th = decode(f, dur, vertical, mode, key_t, tmp, sheet)
                checks["decode"] = {"mode": mode, "frames": int(len(G)), "gop_s": round(gop, 2)}
            except Exception as e:
                R.warn("decode", f"sampling the picture failed ({str(e)[:160]})")
            guard("stills", c_stills, f, dur, typ, pk, G, tg, vertical, R)
            guard("opening", c_opening, f, vertical, R)
            vj = f + ".variety.json"
            if os.path.exists(vj) and os.path.getmtime(vj) >= os.path.getmtime(f):
                guard("variety", c_variety_pre, vj, R)
            else:
                guard("variety", c_variety, Hh, th, R, typ)
            if vertical and len(G):
                guard("picture", c_picture, G, R)
                guard("text", c_text, G, R)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
        guard("thumbnail", c_thumb, a.thumb, typ, R)
    for k, c in checks.items():
        if isinstance(c, dict):
            c["status"] = R.status.get(k, "PASS" if "error" not in c else "WARN")
    res.update(verdict="FAIL" if R.fails else "WARN" if R.warns else "PASS", fails=R.fails, warns=R.warns,
               checks=checks, sheet=sheet if os.path.exists(sheet) else None, json=out,
               runtime_s=round(time.time() - t0, 1), checked=time.strftime("%Y-%m-%dT%H:%M:%S%z"),
               file_size=os.path.getsize(f) if os.path.exists(f) else None)
    if a.channel or a.run or a.title:
        res.update(channel=a.channel, run=a.run, title=a.title)
    with open(out, "w") as fh:
        json.dump(res, fh, indent=1, ensure_ascii=False, default=float)
    if a.record:
        try:
            rec = {k: res.get(k) for k in ("checked", "channel", "run", "title", "type", "verdict", "fails", "warns", "sheet", "json", "duration")}
            os.makedirs(os.path.dirname(RUNS_LOG), exist_ok=True)
            with open(RUNS_LOG, "a") as fh:
                fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
            if os.path.exists(COLLECT):
                run([PY, COLLECT], 120)
        except Exception:
            pass
    short = {k: res[k] for k in ("verdict", "fails", "warns", "type", "duration", "size", "sheet", "json", "runtime_s")}
    short["checks"] = {k: {kk: vv for kk, vv in c.items() if kk not in ("error", "rows_profile", "silences", "rms_db")}
                       for k, c in checks.items() if isinstance(c, dict)}
    print(json.dumps(short, ensure_ascii=False, default=float))
    sys.exit(1 if R.fails else 0)


if __name__ == "__main__":
    main()
