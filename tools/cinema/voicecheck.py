#!/usr/bin/env python3
"""Narrator voice gate (owner 2026-11-29: "why is there a female voice on REEL 41?").
Every channel's voice is a MALE Chatterbox Turbo voice (relay --voice <channel voice>). This measures the narrator's
median pitch at 5 points of the finished video. Male Turbo narration on our channels measures ~105-145 Hz; anything >= 160 Hz
means the video was voiced with something else (Kokoro / a female voice / a too-high reference) -> FAIL, re-voice through
the TTS relay before upload. (Threshold lowered 175 -> 160 Hz on 2026-11-29 after the owner heard SWORN's ~135 Hz voice as female.)
Usage: python3 voicecheck.py final.mp4   (prints one JSON line, exit 1 on FAIL; needs ffmpeg + numpy)"""
import json, subprocess, sys
import numpy as np
f = sys.argv[1]; SR = 16000
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip() or 0)
def seg(t):
    b = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t), "-t", "14", "-i", f, "-ac", "1", "-ar", str(SR), "-af", "highpass=f=70,lowpass=f=1000", "-f", "s16le", "-"], capture_output=True).stdout
    return np.frombuffer(b, np.int16).astype(float) / 32768
fs = []; pts = []        # 2026-12-04: 15 points + median of per-point medians, so quoted clips (streamers, women) cannot outvote the narrator
for t in np.linspace(dur * 0.05, dur * 0.9, 15 if dur > 90 else 5):
    y = seg(max(0, t)); n0 = len(fs)
    for i in range(0, len(y) - 640, 320):
        x = y[i:i + 640]
        if np.sqrt(np.mean(x ** 2)) < 0.02: continue
        x = x - x.mean(); a = np.correlate(x, x, "full")[639:]
        lo, hi = SR // 400, SR // 60; k = lo + int(np.argmax(a[lo:hi]))
        if a[k] > 0.5 * a[0]: fs.append(SR / k)
    if len(fs) - n0 >= 8: pts.append(float(np.median(fs[n0:])))
med = (float(np.median(pts)) if len(pts) >= 3 else float(np.median(fs))) if fs else None
LIM = 160 if dur > 90 else 180   # Shorts are read faster/more excited: HOTFIX male Shorts measure up to ~170 Hz
r = {"file": f, "narrator_median_hz": round(med, 1) if med else None, "limit_hz": LIM, "verdict": "PASS" if med and med < LIM else "FAIL"}
if r["verdict"] == "FAIL": r["fix"] = "narration is not the channel's male Turbo voice (female/Kokoro?) - re-voice via tts_client.py with --voice <channel voice>"
print(json.dumps(r)); sys.exit(0 if r["verdict"] == "PASS" else 1)
