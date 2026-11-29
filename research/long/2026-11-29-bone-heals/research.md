# 2026-11-29 · long · WHAT HAPPENS · "What happens in your body when a bone breaks (day by day)"
STATUS: BLOCKED before voice — Drive creds doc `claude/google-drive-oauth.md` is not in the Projects doc list, so the Chatterbox TTS relay and the YouTube upload relay (both mandatory per PIPELINE header 2026-11-29; "never fall back to Kokoro") could not be used. No video, no thumbnails, nothing published.

## Why this topic
- Studio formula 1 (curiosity / hidden fact) + our "what happens" format. Outliers (YouTube API, last 30 days, research/2026-11-29-long-youtube.md):
  - "What Happens To Your Body If You Plank Only 1 Minute a Day" — 400,403 views, 5,430 subs (73.7x), 14:04.
  - "What Happens To Your Body In A 500 MPH Plane Crash (According to Science)" — 182,657 views, 4,940 subs (37x), 20:45.
  - Shorts: "What Happens When You Break a Bone?" (Mindvast) — 3,008,932 views, 3,200 subs (940x), 1:13 → the same moment as a long timeline.
- Timeline structure fits exactly (hours → days → weeks → months), physiology only, no gore. Not in topics.md.
- ideas/next.md P3 suggestion "first 24 hours after death" skipped: graphic and outside the no-gore brief.
- Own Metricool numbers (step 1b) were not pulled this run (run stopped at the relay blocker).

## Titles (≤ 70)
- A (curiosity): What Happens Inside Your Body When a Bone Breaks (Day by Day)
- B (warning list, true exam facts): 4 Stages of Bone Healing Every Anatomy Student Gets Mixed Up
- C (explained): Fracture Healing Explained: Hematoma to Remodeling (+ 8 Fracture Types)

## Thumbnail concepts (to render when unblocked, BEAST style)
- A: Gray plate of a long bone with red circle on the break + "WHEN A BONE / BREAKS" + "DAY BY DAY", yellow-orange sunburst.
- B: same focal, words "4 STAGES?" , red background.
- C: own SVG callus diagram (4 stages), words "H-F-B-R?", electric-blue background.

## Short-ready chapters
Ch. 3 mnemonic (Hungry Fish Bite Rocks = Hematoma, Fibrocartilaginous callus, Bony callus, Remodeling); Ch. 6 eight fracture types (Tiny Owls Sing, Chirp, Imitate Green Old Crows). Both mnemonics are OUR OWN, labelled as such in the script.

## Facts / sources (verified by fetch 2026-11-29)
- OpenStax A&P 2e 6.5: https://openstax.org/books/anatomy-and-physiology-2e/pages/6-5-fractures-bone-repair — hematoma ~6–8 h; internal callus ~48 h (endosteal chondrocytes); external callus (periosteal chondrocytes + osteoblasts); osteoclasts resorb dead bone over several weeks; endochondral ossification to trabecular bone; compact bone replaces spongy at outer margins; Table 6.4 fracture types.
- StatPearls "Fracture Healing Overview": https://www.ncbi.nlm.nih.gov/books/NBK551678/ — stages overlap; granulation tissue within 2 weeks; blood supply peaks ~2 weeks, normal by 3–5 months; remodeling months to years; coupled remodeling; RANKL/OPG; strain <2% primary, 2–10% secondary, >10% non-union/delayed union.
- Note: OpenStax does not name "four stages"; the HFBR naming follows StatPearls. The script says "about two weeks" for the soft bridge (StatPearls) and gives no healing times for treatment.

## Script
script.py — 81 lines, 1137 words ≈ 7.3 min at 155 wpm (below the 8–12 min target; add 2–3 sections e.g. bone cell types + periosteum layers + age/blood-supply facts, ~250 words, before voicing). Tones tagged per line for the relay spec.

## To finish once creds exist
1. /tmp/drive_creds.json from Projects doc claude/google-drive-oauth.md; 2. extend script to ~1250 words; 3. tts_client request-spec (voice bookplume); 4. build long/vid scenes (Gray plates of long bone/periosteum + own SVG callus stages), thumbnails A/B/C; 5. Doc Cinema sound + finalize.py; 6. upload via upload_client.py (NOT Metricool), description with free-PDF UTM line (utm_campaign=bone-healing).
