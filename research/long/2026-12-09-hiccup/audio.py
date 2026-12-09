import numpy as np, soundfile as sf, subprocess, pyloudnorm as pyln
from scipy.signal import butter, sosfilt

SR = 44100
END = 500.2
N = int(END * SR)
rng = np.random.default_rng(7)
K = "/home/claude/bookplume-media/templates/sfx/"  # Kenney CC0 sounds, see sfx/KENNEY_LICENSE.txt


def load(path):
    out = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(out, dtype=np.float32).copy()


def lp(x, f, o=2):
    return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)


def hp(x, f, o=2):
    return sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)


def db(x):
    return 10 ** (x / 20)


def place(buf, snd, t, gain_db=0.0):
    i = int(t * SR)
    if i >= len(buf):
        return
    s = snd[: len(buf) - i] * db(gain_db)
    buf[i : i + len(s)] += s


def env_ar(n, a, r):
    e = np.ones(n)
    na = int(a * SR)
    nr = int(r * SR)
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


# ---------------- voice ----------------
voice, vsr = sf.read("/home/claude/work/voice_final.wav", dtype="float32")
assert vsr == SR
voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]

# ---------------- music ----------------
BPM = 96
beat = 60 / BPM
bar = beat * 4
NOTE = {"C": 0, "C#": 1, "D": 2, "Eb": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "Ab": 8, "A": 9, "Bb": 10, "B": 11}


def hz(name, octv):
    return 440 * 2 ** ((NOTE[name] + 12 * (octv + 1) - 69) / 12)


def chord_notes(root, minor):
    r = NOTE[root]
    ints = [0, 3, 7] if minor else [0, 4, 7]
    return [(r + i) % 12 for i in ints]


def nhz(pc, octv):
    return 440 * 2 ** ((pc + 12 * (octv + 1) - 69) / 12)


PROG_A = [("D", True), ("Bb", False), ("F", False), ("C", False)]  # curious minor
PROG_B = [("F", False), ("C", False), ("D", True), ("Bb", False)]  # bright
PROG_M = [("D", True), ("D", True), ("Bb", False), ("A", False)]  # mystery


def pad_tone(freqs, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for f in freqs:
        for det in (-0.12, 0.12):
            ff = f * 2 ** (det / 12)
            for h, a in ((1, 1), (2, 0.35), (3, 0.15), (4, 0.06)):
                x += a * np.sin(2 * np.pi * ff * h * t + rng.uniform(0, 6.28))
    x = lp(x, 1400)
    return x * env_ar(n, min(0.6, dur / 3), min(0.8, dur / 3)) / (len(freqs) * 3)


def pluck(f, dur=1.2):
    n = int(dur * SR)
    p = int(SR / f)
    buf = rng.uniform(-1, 1, p)
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    return lp(out, 3500) * np.exp(-np.arange(n) / SR * 2.5)


PL = {}


def pl(f):
    k = round(f, 2)
    if k not in PL:
        PL[k] = pluck(f)
    return PL[k]


def kick():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 50 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def shaker():
    n = int(0.08 * SR)
    return hp(rng.normal(0, 1, n), 6000) * np.exp(-np.arange(n) / SR * 60) * 0.25


KICK, SHK = kick(), shaker()
music = np.zeros(N)


def section(t0, t1, prog, arp=True, drums=True, padg=1.0, arpg=1.0, oct_=4):
    t = t0
    ci = 0
    while t < t1 - 0.05:
        root, minor = prog[ci % len(prog)]
        pcs = chord_notes(root, minor)
        dur = min(bar, t1 - t)
        place(music, pad_tone([nhz(pcs[0], 3), nhz(pcs[1], 3), nhz(pcs[2], 3), nhz(pcs[0], 2)], dur + 0.4), t, 20 * np.log10(padg))
        if arp:
            pattern = [0, 1, 2, 1, 0, 2, 1, 2]
            for k in range(8):
                tt = t + k * beat / 2
                if tt >= t1:
                    break
                o = oct_ + (1 if k in (2, 5) else 0)
                place(music, pl(nhz(pcs[pattern[k]], o)) * 0.22 * arpg, tt)
        if drums:
            for k in range(4):
                tt = t + k * beat
                if tt >= t1:
                    break
                if k in (0, 2):
                    place(music, KICK * 0.35, tt)
                place(music, SHK, tt + beat / 2)
        t += bar
        ci += 1


section(0.00, 38.83, PROG_A, drums=False, arpg=0.65)
section(38.83, 123.14, PROG_B, drums=False, arpg=0.65)
section(123.14, 175.04, PROG_M, drums=False, arpg=0.65)
section(175.04, 249.94, PROG_A, drums=False, arpg=0.65)
section(249.94, 308.08, PROG_B, drums=False, arpg=0.65)
section(308.08, 371.16, PROG_M, drums=False, arpg=0.65)
section(371.16, 442.45, PROG_A, drums=False, arpg=0.65)
section(442.45, 500.70, PROG_B, drums=False, arpg=0.65)
music[-int(0.08 * SR) :] *= np.linspace(1, 0, int(0.08 * SR))

# ---------------- SFX ----------------
sfx = np.zeros(N)


def whoosh(dur=0.5, up=True):
    n = int(dur * SR)
    x = rng.normal(0, 1, n)
    out = np.zeros(n)
    seg = 512
    for i in range(0, n, seg):
        k = i / n
        fc = 300 + 4000 * (k if up else 1 - k)
        out[i : i + seg] = lp(x[i : i + seg], fc)[: len(out[i : i + seg])]
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return out * e * 0.5


def riser(dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 120 * 2 ** (t / dur * 3)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3
    noise = hp(rng.normal(0, 1, n), 2000) * 0.15
    return (tone + noise) * (t / dur) ** 2


def boom():
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    f = 38 + 90 * np.exp(-t * 12)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.8)
    x += lp(rng.normal(0, 1, n), 900) * np.exp(-t * 8) * 0.4
    return x * 0.9


def beep(f=1000, dur=0.09):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * f * t) * env_ar(n, 0.005, 0.03) * 0.3


S = {k: load(K + v) for k, v in {
    "click": "kenney_interface-sounds/click_002.ogg",
    "tick": "kenney_interface-sounds/tick_002.ogg",
    "pop": "kenney_interface-sounds/drop_002.ogg",
    "pluck": "kenney_interface-sounds/pluck_001.ogg",
    "ding": "kenney_interface-sounds/confirmation_002.ogg",
    "question": "kenney_interface-sounds/question_001.ogg",
    "scratch": "kenney_interface-sounds/scratch_002.ogg",
    "snap": "kenney_impact-sounds/impactPlank_medium_000.ogg",
    "stamp": "kenney_impact-sounds/impactPunch_heavy_000.ogg",
    "paper": "kenney_impact-sounds/impactSoft_medium_000.ogg",
    "rumble": "kenney_sci-fi-sounds/lowFrequency_explosion_000.ogg",
    "select": "kenney_interface-sounds/select_002.ogg",
    "maximize": "kenney_interface-sounds/maximize_003.ogg",
}.items()}
W, WD, BOOM = whoosh(0.5), whoosh(0.6, False), boom()

place(sfx, S["ding"], 0.3, -8)
place(sfx, W, 38.68, -5)
place(sfx, S["maximize"], 38.88, -9)
place(sfx, W, 122.99, -5)
place(sfx, S["maximize"], 123.19, -9)
place(sfx, W, 174.89, -5)
place(sfx, S["maximize"], 175.09, -9)
place(sfx, W, 249.79, -5)
place(sfx, S["maximize"], 249.99, -9)
place(sfx, W, 307.93, -5)
place(sfx, S["maximize"], 308.13, -9)
place(sfx, W, 371.01, -5)
place(sfx, S["maximize"], 371.21, -9)
place(sfx, W, 442.30, -5)
place(sfx, S["maximize"], 442.50, -9)
place(sfx, S["pop"], 50.08, -11)
place(sfx, S["pop"], 60.74, -11)
place(sfx, S["pop"], 70.42, -11)
place(sfx, S["pop"], 76.51, -11)
place(sfx, S["pop"], 83.93, -11)
place(sfx, S["pop"], 87.72, -11)
place(sfx, S["pop"], 99.32, -11)
place(sfx, S["pop"], 109.92, -11)
place(sfx, S["pop"], 127.89, -11)
place(sfx, S["pop"], 137.40, -11)
place(sfx, S["pop"], 143.38, -11)
place(sfx, S["pop"], 149.80, -11)
place(sfx, S["pop"], 157.66, -11)
place(sfx, S["pop"], 165.42, -11)
place(sfx, S["pop"], 172.11, -11)
place(sfx, S["pop"], 181.77, -11)
place(sfx, S["pop"], 190.91, -11)
place(sfx, S["pop"], 197.49, -11)
place(sfx, S["pop"], 217.96, -11)
place(sfx, S["pop"], 226.03, -11)
place(sfx, S["pop"], 237.34, -11)
place(sfx, S["pop"], 253.27, -11)
place(sfx, S["pop"], 260.21, -11)
place(sfx, S["pop"], 270.72, -11)
place(sfx, S["pop"], 281.24, -11)
place(sfx, S["pop"], 288.37, -11)
place(sfx, S["pop"], 293.84, -11)
place(sfx, S["pop"], 303.07, -11)
place(sfx, S["pop"], 316.32, -11)
place(sfx, S["pop"], 325.26, -11)
place(sfx, S["pop"], 331.30, -11)
place(sfx, S["pop"], 339.20, -11)
place(sfx, S["pop"], 345.69, -11)
place(sfx, S["pop"], 353.64, -11)
place(sfx, S["pop"], 359.02, -11)
place(sfx, S["pop"], 375.06, -11)
place(sfx, S["pop"], 381.45, -11)
place(sfx, S["pop"], 393.87, -11)
place(sfx, S["pop"], 406.06, -11)
place(sfx, S["pop"], 418.92, -11)
place(sfx, S["pop"], 432.78, -11)
place(sfx, S["snap"], 284.73, -5)
place(sfx, S["stamp"], 292.41, -6)
place(sfx, S["snap"], 13.28, -7)
place(sfx, S["question"], 445.69, -9)
place(sfx, S["question"], 456.35, -9)
place(sfx, S["question"], 469.01, -9)
place(sfx, S["ding"], 453.44, -7)
place(sfx, S["ding"], 466.12, -7)
place(sfx, S["ding"], 478.72, -7)
place(sfx, S["maximize"], 492.47, -6)

# ---------------- mix ----------------
meter = pyln.Meter(SR)
vl = meter.integrated_loudness(voice)
ml = meter.integrated_loudness(music)
music *= db((vl - 19.0) - ml)

# sidechain ducking: extra -5 dB when voice is active
venv = np.abs(voice)
venv = lp(venv, 8)
venv = np.clip(venv / (np.percentile(venv, 90) + 1e-9), 0, 1)
duck = db(-5 * venv)
music *= duck

# sfx level: below voice
sl = meter.integrated_loudness(sfx)
sfx *= db((vl - 9) - sl)

mix = voice + music + sfx
mix = np.stack([mix, mix], 1)
# stereo widen music slightly
mus_st = np.stack([music, np.roll(music, 300)], 1) - np.stack([music, music], 1)
mix += mus_st * 0.5
sf.write("/home/claude/work/mix_pre.wav", mix.astype(np.float32), SR)
print("voice LUFS", vl)
