#!/usr/bin/env python3
"""9:16 Shorts layout shared by every channel (owner 2026-11-29 "fix the Shorts"; qa_gate picture-share >= 0.55).

Frame 1080x1920:  y 0-380      hook/title band (flat brand-dark colour, static text goes here)
                  y 380-1560   PICTURE WINDOW 1080x1180 (61% of the frame): the 16:9 source centre-cropped to fill it
                               (cover, never letterboxed, never a blurred copy), slow push-in over the clip
                  y 1560-1920  caption band (captions centred at CAP_Y; or over the lower picture with a dark gradient)
Vertical/portrait sources fill the whole 1080x1920 frame instead (use full()).
Reference: HOTFIX /opt/hotfix/engine/src/Short.tsx (1080x1180 window). Do NOT go back to "16:9 band over a blurred copy".

python usage (ffmpeg -filter_complex fragments):
    from vertical import window, full, TOP, WIN, CAP_Y
    fc = window("[0:v]", "[v]", dur)                 # -> 1080x1920, 30 fps
    fc = window("[0:v]", "[v]", dur, push=0)         # no push-in (cheaper)
CLI check:  python3 vertical.py in16x9.mp4 out.mp4 [seconds]   (renders a test layout)
"""
import subprocess, sys

W, H = 1080, 1920
TOP, WIN = 380, 1180          # window y = TOP .. TOP+WIN  (380 .. 1560)
BOT = H - TOP - WIN           # 360 px caption band
CAP_Y = TOP + WIN + BOT // 2  # 1740: caption centre in the band below the picture
HOOK_Y = TOP // 2             # 190: hook centre in the band above
BG = "0x0B0B0D"


def window(inp, out, dur, push=0.05, top=TOP, win=WIN, bg=BG, fps=30, tag="w"):
    """16:9 (or any) source -> 1080x1920 with the picture filling a 1080 x win window at y=top.
    push = total zoom gained over `dur` seconds (0.05 = 5 % slow push-in); 2x supersampled so the move is smooth."""
    n = max(1, int(round(dur * fps)))
    if push > 0:
        pic = (f"{inp}fps={fps},scale={2 * W}:{2 * win}:force_original_aspect_ratio=increase:flags=bicubic,"
               f"crop={2 * W}:{2 * win},zoompan=z='1+{push}*on/{n}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s={W}x{win}:fps={fps},setsar=1[{tag}p]")
    else:
        pic = f"{inp}fps={fps},scale={W}:{win}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{win},setsar=1[{tag}p]"
    return (f"{pic};color=c={bg}:s={W}x{H}:r={fps}:d={dur + 1:.3f}[{tag}b];"
            f"[{tag}b][{tag}p]overlay=0:{top}:shortest=1,format=yuv420p{out}")


def full(inp, out, fps=30):
    """portrait / vertical source: cover the whole 1080x1920 frame."""
    return f"{inp}fps={fps},scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},setsar=1{out}"


if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]; d = float(sys.argv[3]) if len(sys.argv) > 3 else 20
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-t", f"{d}", "-i", src, "-filter_complex", window("[0:v]", "[v]", d),
                    "-map", "[v]", "-map", "0:a?", "-t", f"{d}", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", dst], check=True)
