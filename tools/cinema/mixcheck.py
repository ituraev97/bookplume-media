#!/usr/bin/env python3
"""Music-loudness check on a FINISHED video (owner 2026-11-29: "is the background music too loud?").
2026-12-06: measured on 50 ms RMS frames (was 400 ms momentary loudness, which could not see the short gaps of dense
narration: a voice-only track read 10-13 dB and failed at random). Speech level = 70th percentile of the loud frames,
background = 8th percentile of all frames (the gaps between words, where only music/ambience is left).
The reported number is calibrated so that "music about 12 dB under the voice" reads about 12.
PASS when it is >= 12 dB (good documentaries: 14-20 dB). Usage: python3 mixcheck.py final.mp4 [--min 12]
Prints one JSON line, exit 1 on FAIL. Needs ffmpeg + numpy."""
import json, re, subprocess, sys
import numpy as np
f = sys.argv[1]; mn = float(sys.argv[sys.argv.index("--min") + 1]) if "--min" in sys.argv else 12.0
p = subprocess.run(["ffmpeg", "-v", "info", "-i", f, "-vn", "-af", "ebur128", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True)
I = re.findall(r"I:\s*(-?[\d.]+) LUFS", p.stderr.decode("utf8", "ignore"))
x = np.frombuffer(p.stdout, dtype=np.float32); n = 800; x = x[:len(x) // n * n].reshape(-1, n)
d = 10 * np.log10((x.astype(np.float64) ** 2).mean(1) + 1e-12); d = d[d > -90]
sp, gp = float(np.percentile(d[d > d.max() - 40], 70)), float(np.percentile(d, 8))
gap = sp - gp - 2.0
r = {"file": f, "integrated": float(I[-1]) if I else None, "speech": round(sp, 1), "pauses": round(gp, 1), "voice_over_background_db": round(gap, 1)}
r["verdict"] = "PASS" if gap >= mn else "FAIL"
if r["verdict"] == "FAIL":
    r["fix"] = f"background is only {gap:.1f} dB under the voice (need >= {mn}): lower the music bed / ambience ~{mn-gap+3:.0f} dB, duck it harder under the voice"
print(json.dumps(r)); sys.exit(0 if r["verdict"] == "PASS" else 1)
