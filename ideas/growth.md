# FIX FIRST — automatic health check of this channel (2026-12-28)
Do these BEFORE anything else in this run; say in the run report what you fixed.
- Shorts keep stacking 3+ text blocks (title + subtitles + caption). Keep ONE caption line + at most a small title.

# DEMAND FIRST — owner 2026-12-03 (overrides every older topic / title / thumbnail line below)
Measured 2026-12-03 with the YouTube API: in our own niches, channels 1–3 months old with under 20k subscribers got 0.4–4.5 MILLION views
on long videos this month, on the SAME topics we covered (Florida Learjet: theirs 4.5M, ours 54; Midway: 1.2M vs 131; NEOM: 370k vs 63).
The niche and the topic are fine. We lose on the title, the thumbnail and speed. So:
1. TOPIC: take it from the "PROVEN THIS MONTH" list at the end of this file (long videos of SMALL channels that won this month) or a clear
   sibling of one (same event, same person, same kind of story). A topic with no proven sibling is not produced as a long video.
   News-type topics (crash, arrest, verdict, game scandal): publish within 48 h of the event, 8–12 minutes. Late = skip.
2. TITLE: human stakes in plain words, the way the winners write: "The Last 77 Seconds of ...", "... Was Even Worse Than We Thought",
   "The Twins Who Sold Out El Chapo". FORBIDDEN in titles: agency names as the hook (NTSB, DOJ, DEA said/found), "So Far", "What X Has Said",
   model codes in brackets "(CRJ-900)", case numbers, hedging. Accuracy stays in the VIDEO, not in the title. Never lie; simplify.
3. THUMBNAIL: bright and colourful, readable at phone size, PEOPLE in it (a face, or people visible inside the plane/ship/cell),
   one phrase of 2–3 words about the people ("9 ON BOARD", "NO WARNING"). FORBIDDEN: dark grey/black backgrounds, document or "REPORT"
   badges, HUD/terminal text, a number nobody understands ("0.0%"), a frame from the video. Look at the winners thumbnails first
   (https://i.ytimg.com/vi/<id>/mqdefault.jpg for ids in the list) and beat them in the same visual language.
4. FIRST 30 SECONDS: open on the most dramatic moment and the open question; no channel intro, no source list, no "in this video".
5. Shorts are trailers of the current long video (same event, title points to the long), not separate small topics.
6. WATCHED 2026-12-03 (the winners themselves): they are SIMPLER than our videos. The 4.5M Learjet film is a plain white 3D plane +
   the REAL radio recording with subtitles; it opens at second 0 with the mayday call, then one line "77 seconds, nine people on board.
   What really happened inside that cockpit?", and only then the sources. So: second 0 = the real recording / real voice / strongest real
   footage of the event (ATC, 911 call, courtroom audio, interview, archive film), never narration over a title card. Spend the effort on
   the cold open, title and thumbnail, not on extra graphics.
   - megaplans: winners state the shocking money fact in the first 20 seconds ("Saudi Arabia now budgets more to CANCEL NEOM than to build it").
   - howmade: winners are NOT textbook topics (steel, glass). They are odd "strange raw material → luxury/everyday product" journeys
     (bull horn → eyeglasses, grasshoppers → protein powder, bamboo → clothing, money printing, reborn dolls), shown as one continuous
     process with people working, almost no graphics. Pick topics of that kind from the PROVEN list.
   - coldwarrant / sworn: named people with their photos on screen from the first minute, drone/real footage, source line small at the bottom.
7. WATCHED 2026-12-03, per niche (what the winning small channels actually do — copy the FORM, not the video):
   - sworn: second 0 = real news clip of the person being confronted ("Do you owe the people of Dixon an apology, Rita?"), then
     small town + huge sum + "21 audits found nothing", then the question "So who caught her?". Real local-TV footage with a small source badge,
     real faces all the way. 9–16 min. Title = sum + ordinary place + impossible detail ("$53M Gone From A Small Illinois Town For 22 Years").
   - reel41: winners are "The Real Life Inside a T-34 in the Russian Winter" (daily life of ordinary soldiers, one named man, exact date,
     present tense, opens in the middle of the scene) and "They Asked Jodl Why Germany Invaded Russia. He Was Surprisingly Honest"
     (a famous name answers a question). Battles retold from above do worse. Say "Real Color Footage" in the title when we have it.
   - keptalive: winners are survival stories of NAMED ordinary people ("117 Days Lost at Sea on a Tiny Raft: A Couple's True Survival Story"),
     the people visible in every scene. Statistics and army medical history do not win: use them inside one person's story, never as the topic.
   - nmtk: two famous names + a broken belief ("You Were LIED To About Malcolm X and MLK"); opens on one dated scene with both people in it.
   - hotfix: besides fast news, long retrospectives win ("Why Sega Gave Up After the Dreamcast", "How Assassin's Creed Fell Off", 60+ min),
     built on scans of old magazines/posts with the key sentence highlighted and clean number cards.
   - bookplume LONG: "What Happens to Your Body If You <everyday habit or supplement> Every Day" (magnesium, creatine, plank, fasting, coffee).
     Open with the object in the viewer's home ("Right now, on a kitchen counter near you, there is a bottle of magnesium"), name the organ
     that pays for it, promise 3 concrete things (the limit, the hidden sources, the first warning sign), then follow it through the body in
     order / by timeline (minute 1, hour 1, week 1, week 4). Winners use flat AI slides; our 3D glass body is the advantage. No medical advice,
     numbers from NIH ODS / textbooks, say what the research does NOT show.
8. THUMBNAILS — measured 2026-12-04 on 1,041 winning thumbnails (small channels, 20k+ views this month) vs 470 losers vs 68 of ours.
   In EVERY niche winners are: BRIGHTER (brightness 110–150 of 255; ours 70–110), with LESS near-black area (10–35%; ours 35–60%),
   LESS saturated (natural photo / painting look, not a neon poster), with MORE real picture detail (people, objects fill the frame;
   ours were flat background + text), and with almost NO yellow/red paint (ours 5–15x more). Losers differ from winners the same way we do.
   MANDATORY: run `python3 tools/cinema/thumb_check.py THUMB.jpg --channel <id>` (no LLM; benchmarks = winners of this niche). FAIL = redo.
   The old advice "bright subject on a dark background" is WRONG for us: do not use it.
   What the winners show (looked at 640 of them):
   - lastcontact: the aircraft in daylight + a PERSON (pilot, victim, investigator face) + one red arrow or circle on the failure point +
     2–3 words in a white/red box ("NO ONE SURVIVED", "ONE FATAL MISTAKE?", "NEW EVIDENCE!"). Cutaway plane with coloured people inside wins often.
   - coldwarrant: 1–3 BIG real faces of the named criminals (mugshot / news photo), each face ≥ 1/4 of the frame, 2–3 words
     ("KILLED IN PRISON", "THE REAL SHOT CALLER", "SNITCHES"). No silhouettes, no waveforms, no "WIRETAP" badges.
   - sworn: the real face of the fraudster (court / news photo), often two faces; text = the sum or the verdict in plain words
     ("$53M TOWN MONEY GONE FOR 22 YEARS", "NOBODY LISTENED", "LIFE RUINED").
   - reel41: a painted or colourised SCENE with soldiers' faces and an emotion (surprise, fear, eating, cold), short question or exclamation
     in the corner ("THEY EAT THIS?!", "HE SPEAKS GERMAN?!", "SEALED ALIVE"). Ships-from-above and smoke on black lose.
   - megaplans: bright aerial of the structure filling the frame + sometimes a leader's face + 2–3 words ("STILL NOT BUILT", "NEOM FAILED!",
     "TOO SLOW?", "WHO'S LAUGHING NOW?"). Blue sky, sand, water. Never a satellite map texture or a number card.
   - howmade: NO text at all. A bright, clean factory hall, a conveyor full of ONE strange object repeated many times, workers in coloured
     uniforms looking at it. The stranger the raw material, the better.
   - bookplume long (body): the organ or body drawn large and bright + the everyday object (bottle, food) + 2–4 words
     ("AFTER 70?", "JUST 2 SPOONS", "INSIDE YOUR BRAIN"). Cartoon or realistic both win; clinical dark renders do not.
   - hotfix: the game's own bright key art / characters or a creator's shocked face; for retrospectives the console or box on a plain
     bright background with 2 words ("PIRACY WON", "THE END.").
   Text on any thumbnail: at most 4 words, white with black outline, ONE accent colour; it must add to the title, not repeat it.
9. BIG STUDY 2026-12-04 — 4,687 hits vs 4,761 flops INSIDE the same 612 small channels (same subscribers, same niche; 16,600 long videos):
   - Thumbnail brightness / dark area / saturation / detail / paint are THE SAME for a channel's hits and flops (paired test ~50/50 in all
     11 niches). So the numbers in item 8 are an ENTRY TICKET (a channel below them never gets tested), not what makes a hit.
     Pass thumb_check.py, then stop polishing pixels.
   - Title length, digits, question marks, capitals are also the same for hits and flops. Formulas do not make the hit.
   - What separates a hit from a flop on the same channel is the TOPIC and how CONCRETE the promise is. Words that sit in hit titles:
     sworn "caught, stole, fraud, heist, biggest, $"; keptalive "true, alone, island, survived, years, family, blizzard, mountains";
     reel41 "found, family, women, later, invaded, carriers, panzer"; lastcontact "captain, solved, mystery, saw";
     coldwarrant named groups and roles "Zetas, Mexican, hitman, fall of"; anatomy "med school, exam, week, 365, only, hours";
     books "actually, only, every, need, free, series". Words that sit in FLOP titles in almost every niche:
     "history, secret(s), hidden, documentary, entire, ancient, world, files, behind, explained, part". Never build a title on those.
     A concrete person/place/event + what happened to them beats any "the hidden history of X".
   - Hits are LONGER than flops on the same channel (median minutes hit/flop: keptalive 32/25, nmtk 43/34, coldwarrant 29/26,
     books 19/15, howmade 18/15, megaplans 21/18). When a topic is strong, do not cut it short.
   - Fewer question-mark titles among hits in coldwarrant, nmtk, megaplans, keptalive (about half as many): state the fact, do not ask.
10. NARRATION PACE — measured 2026-12-04 from YouTube captions (words per minute overall / while speaking / share of pauses > 1.5 s).
   Winners in our niches: 141–177 overall, 149–182 while speaking, pauses 1–6%. Comfortable target for LONG: 150–165 overall,
   155–172 while speaking, pauses 3–7%. SHORTS: 160–185, never above 190.
   Ours: hotfix long 168–170 (OK), hotfix Short 216 (TOO FAST: cut words, do not speed up); sworn long 127–141 (TOO SLOW: raise to ~155,
   the niche winner speaks at 177); lastcontact long 133 and 156 (uneven: keep every episode at 150–160), lastcontact Short 135 with 17%
   pauses (remove the dead air); keptalive long speaks at 190 with 15% pauses (slow the speech to ~165 and shorten the gaps);
   nmtk long 164–171 with 0–1% pauses (no room to breathe: add a 0.4–0.6 s beat after each key fact); bookplume long one episode 127 with
   29% pauses (gaps too long); reel41 140–160 and megaplans 150 (OK). Check the pace of the finished voice track before the mix.
11. WHERE VIEWERS LEAVE — our own retention curves, 2026-12-04: 74–86% are still watching at 0:30, but HALF are gone by 0:54–2:08
   (HOTFIX 1:31, LAST CONTACT 1:14, NMTK 0:54–1:21, SWORN 2:02). The hook works; we lose people in the SECOND half-minute to minute two,
   when the script steps back into background, context and sources. So: no "let's go back to the beginning" block right after the hook.
   From 0:30 to 2:00 stay inside the event itself (what happened next, to whom), give the first real payoff before 1:00, and feed the
   background in single sentences later, when the viewer needs it. Best of ours: REEL 41 "The Tide That Failed" keeps 51% to the END
   because it stays in the scene. Length: 10–20 min by default; go longer only for a topic from the PROVEN list (item 9 "hits are longer"
   is about strong topics, our own 30-minute list videos end at 6–15%).
12. THREE-ELEMENT THUMBNAIL (owner 2026-12-11, from a creator breakdown of MrBeast-style thumbnails): a viewer gives a thumbnail a fraction of a second
   while scrolling, so it may contain AT MOST THREE elements, each big and separate: e.g. (1) one person/face or one main object, (2) one second object
   or place that creates the contrast, (3) one short text or number (max 3 words) — or a third object instead of text. Nothing else: no extra logos,
   badges, source labels, small captions, collages, second text line, busy background. Before producing, name the 3 elements in one line in the
   packaging notes ("1: MBS face, 2: empty desert line, 3: STILL NOT BUILT"); if you need a fourth, remove one. Test: shrink to 160 px wide — all
   three must still be readable and the topic clear without the title. This rule comes on top of item 8 (bright, real detail) and does not replace it.
13. THE TITLE MUST ANSWER "WHAT NEW WILL I GET?" (owner 2026-12-11, from a creator breakdown: BBC with 200x more subscribers got 200k on
   "Chernobyl: how the catastrophe happened", a small channel got 1M+ on the same topic with a title promising something the viewer does not know yet;
   a famous blogger got 74k/year on "How to change your life through discipline", a no-name got 690k in 3 months by promising a concrete result + a method).
   Packaging beats subscribers. So: a neutral description of the topic ("X: how it happened", "How to do Y", "The story of Z") is NOT a title.
   Every title carries (a) the known name/topic AND (b) a specific promise of something new for THIS viewer: an unknown fact, a concrete result for
   them, a number, a time span, a method, a contradiction ("... Was Due in 2025. Here is What is There Now"). Ask of every draft: "why would I click
   if I already know this topic?" — if there is no answer in the title, rewrite it. Same for the thumbnail: a calm person at a desk = "this will be
   boring"; show the stake.
   Limits: the promise must be TRUE and paid off in the first 60 s (PROMISE RULE) — no invented secrets. Item 9 still holds: the bare words
   secret / hidden / truth / history / documentary measured as flop words on our channels, so make the intrigue from the concrete fact itself
   (who, what number, how long, what changed), not from those words.

# GROWTH RULES — all channels (owner 2026-11-28)
Source: YouTube Help Center / Creator Insider (Todd Beaupré, Sep 2026) / YPP policy + our own YouTube Analytics (28 days).

## What our numbers say
- 85–97% of our views come from the **Shorts feed**; long videos get almost nothing from Home/Suggested. The fastest growth lever is turning Shorts viewers into long-video viewers and packaging long videos better.
- New channels get tested on non-subscribers in the first hour; if nobody clicks AND watches, impressions stop. One weak video does not hurt the channel — repeated ignored videos do.

## Every long video
1. The promise of the title/thumbnail is paid off in the first 30 s (show it, don't tease it). No slow intros, no logo stings longer than 2 s.
2. Length follows the story: **10–20 min** by default; longer only for a topic from the PROVEN list (DEMAND FIRST items 9 and 11); our 30–50 min list videos are not watched (6–15% at the end on NMTK).
3. Original script with a clear thesis + analysis + sources. Vary structure and visuals between episodes — YouTube's "inauthentic content" policy (Jul 2025) demonetizes whole channels for "templated, mass-produced" videos with minimal variation. No still image on screen > 6 s; use maps, diagrams, timelines, real footage.
4. Title ≤ 70 chars, the plain topic keywords (who/what) in the first 5 words; title and thumbnail complement each other, never repeat the same words.
5. Make 2–3 thumbnail variants for Test & Compare (YouTube picks the winner by WATCH-TIME share, not CTR).
6. Description: 2-line summary, chapters, sources. Tags barely matter.
7. Realistic AI reconstructions of real people/events → tick "altered or synthetic content". Plain AI narration needs no label. Never generate a real person's face with AI.

## Every Short
- A trailer of the current long video (DEMAND FIRST item 5): number / famous name / paradox in second 0, payoff at the end, 20–40 s. A steady daily flow matters more than volume (Shorts older than ~30 days fade).
- Cut Shorts FROM the long video and name the long topic, so the Shorts → long path exists ("related video" link is set in Studio).

## Thumbnails (all channels)
- ONE focal point a phone viewer gets in 0.5 s: a human face with a strong emotion, or one iconic object. Max 3 big words. Bright daylight, natural photo look (not neon / oversaturated), the frame filled with the real subject; dark or empty scenes lose. Details and numbers: DEMAND FIRST item 8.
- Not the same template every time (inauthentic-content risk) — rotate 3–4 layouts.
- Never AI-generated faces of real people; real photos only (government releases, archive), AI may only relight/extend.

## Variety & promise (all channels) — owner 2026-11-28: "the same clips and graphics keep coming out, and it is not clear what the title has to do with it"
Audit of the last 4 long videos per channel found the same problem everywhere: one stock clip cut into dozens of slices (COLD WARRANT 027: one aircraft clip = 49% of the video; RELEASED IN FULL 021: the same 5-second Capitol shot 61 times, the same Capitol clip in 17 episodes), the same document page shown 12 times (SWORN 023), the same code-generated music bed in every episode, one thumbnail template for months, the same opening line ("<Date>, twenty twenty-six.") and the same chapter names, and titles promising something that is not on screen (CW 026 "gunfire" with no gunfire shot; SWORN 024 Meng Wanzhou on the thumbnail although she was not on trial; HOTFIX "GTA 6 mode" with GTA in 4% of the footage).
## MEASURED 2026-11-29 — what our published videos actually look and sound like (owner: "sound must be good, frames sharp and not repeating")
The latest long video of 8 channels was downloaded from YouTube and measured with our own tools. Only HOTFIX and Book Plume passed.
- **Frozen picture**: COLD WARRANT 46 % of the runtime, KEPT ALIVE 45 %, LAST CONTACT 26 % (pieces up to 19 s where nothing moves). Text cards filled 15 of 24 sampled frames on COLD WARRANT — that is a slideshow, and YouTube serves it at 0.7 Mbit/s.
- **Repeats**: SWORN 19 %, NMTK 18.5 %, KEPT ALIVE 16 % (limit 15 %); the same press conference three times in one video.
- **Flat sound**: loudness range 1.5–2.5 LU on six channels (HOTFIX 5.9). Music was only ~6 dB under the voice. Nothing can be an accent when everything is equally loud.
- **Black first frame** on SWORN, COLD WARRANT, NMTK, KEPT ALIVE — frame 0 is what the Shorts feed, hover preview and autoplay show.
- **Sharpness**: REEL 41 tops out at 720p. 1080p uploads are served at 0.7–1.3 Mbit/s; the same picture uploaded as 1440p gets ~4 Mbit/s. Source footage was fetched at 720p and stretched.
- **Captions too small** for a phone on COLD WARRANT and REEL 41; a caption said "an empty cell" over a picture of a gym.

### Fixes that are now mandatory (all tools are in `tools/cinema/`)
1. **Upload master = 1440p, one encode.** Render at 1920×1080 or larger, then `python3 tools/cinema/deliver.py final.mp4 upload.mp4 --finish` (film finish + lanczos upscale to 2560×1440 + size cap 440 MB, audio untouched). Upload `upload.mp4`. Do NOT also run `look.py finish` (two encodes soften the picture). Shorts stay 1080×1920. Never deliver a long video below 1080p.
2. **Sources at 1080p.** The footage relay now delivers 1080p. Ask for the best available quality, crop only when ≥ 720 px of real height remains, never enlarge a clip more than 1.5×; a soft or tiny source is shown smaller on a designed background instead of being stretched full-frame.
3. **Moving picture, not cards.** Frozen picture ≤ 10 % of the runtime and no piece > 4 s (critique.py fails otherwise). Text/number/quote/list cards together ≤ 20 % of the runtime, each ≤ 4 s, and every card sits over moving footage or a slow-moving image, never on a flat dark background. A list of N points = N pictures. If a fact has no footage: map, document crop that pushes to the quoted line, photo with a move, timeline — rotate these, do not repeat one type back to back.
4. **Frame 0 is a picture**: the strongest shot or the key number over footage. Never black, never a fade-in from black, never a logo.
5. **Sound levels are set by the tool, relative to the voice.** `sound_design.py --used-music used_music.json --episode <id>` (commit `used_music.json`): music 17 dB under the voice while it speaks and 9 dB under it in the gaps, a chain of different tracks instead of one loop, no track from the last 4 episodes. Do not add your own music/SFX gain on top. Narration: no heavy compression (ratio ≤ 2:1), no single-pass `loudnorm` on the voice or on the final mix — loudness is normalised once, by sound_design.py. Target loudness range of the final mix ≥ 4 LU; `sound_qa.json` must show `music_under_voice_db` ≥ 13.
6. **Captions readable on a phone**: burned-in captions ≥ 4.5 % of the frame height (≥ 48 px at 1080p, ≥ 64 px at 1440p), max 2 lines, max 7 words on screen, dark plate or 3 px outline. Captions never cover a broadcaster's lower third, a source line or on-screen text of the clip — move them to the top third for that shot. A label must describe what is literally in the picture.
7. **Length**: 10–15 minutes for every channel under 10k subscribers (KEPT ALIVE and NOT MEANT TO KNOW included: their 30–45 min videos keep ~13 % of viewers at the midpoint). A longer story becomes two episodes.

**QA GATE — every video, long AND Short, all channels (owner 2026-11-29: "I keep having to show you problems").** Before you request an upload run `python3 tools/cinema/qa_gate.py final.mp4 --type long|short [--thumb thumb.jpg]` on the exact file you will upload and fix every FAIL first (it prints one JSON line and writes a 4x4 contact sheet; exit 1 = FAIL). It checks: format (Short 9:16 and <= 60 s; long >= 1080p), audio present and sane, loudness, silence >= 1.5 s, narrator voice (voicecheck: female/wrong voice = FAIL), music level (mixcheck: voice >= 12 dB over the background), black/frozen picture > 2 s, first 3 s black or static, repeated shots (variety), Shorts: the real picture must fill >= 55 % of the 9:16 frame (a 16:9 band in the middle with blurred/dark fill = FAIL) and no stacked title + subtitle + caption of the same words (WARN); long: thumbnail present (WARN). The upload relay runs the same gate on the server. Since 2026-11-30 (owner: private restricted videos piling up in Studio) a FAIL is NOT UPLOADED AT ALL: done_<RUN>.json comes back `ok:false, rejected:true` with the fails and a fix hint, and the video file is deleted from Drive. The run MUST then fix every fail (music lower under the voice: duck to >= 12 dB, remix; Shorts: use the full-frame vertical template, picture >= 55 %; repeats: add new shots; voice: re-voice with the channel voice via tts_client.py) and re-request with a NEW run id in the same run. A rejected video = nothing published that day. NEVER upload the same video twice (no v2 copies next to old ones); before uploading check `upload_client.py schedule <channel>`. Put the gate's JSON line in the run report.

**ONE COMMAND before scheduling a long video:** `python3 tools/cinema/finalize.py final.mp4 --episode <id> --events events.json` — makes the 1440p upload master (`final.upload.mp4`), then runs critique + variety on it and prints `"verdict": "PASS"|"FAIL"`. Schedule only that file and only on PASS; put its JSON line in the run report; commit `variety_ledger.json`. (Shorts: add `--no-finish`.) The separate commands below are what it runs.

**Hard gate — run on every finished long video AND Short before scheduling (both commands, on the file you will upload):**
`python3 tools/cinema/critique.py <upload.mp4> --events events.json` → must print ОК (frame 0, frozen picture, black gaps, loudness, true peak; warnings about flat sound / resolution are fixed too).

`python3 tools/cinema/variety_check.py <final.mp4> --ledger variety_ledger.json --episode <id>` (commit `variety_ledger.json`). It hashes the picture once per second: `repeat_share` ≤ 0.15 (the same clip moment/still/page shown again), `top_visual` ≤ 0.12 (one picture dominating), `cross_share` ≤ 0.10 (pictures from the previous episodes). FAIL → fix the edit (more sources, different moments) and re-run; never schedule a FAIL. Put its JSON line in the run report.
**Picture:**
- ≥ 25 distinct footage/image sources for a 10+ min video (≥ 30 for 15+ min). Order more footage early instead of stretching what you have.
- No source > 10–15% of the runtime; never wrap a clip back to its start; no round-robin over a small fixed pool; pick moments at random among unused ones.
- A clip/still used in any of the previous 5 episodes: ≤ 10 s in the new one. Generic stock (Capitol, courthouse, aircraft, city skyline, military jets): ≤ 20 s per video in total.
- Never use a source video's own title/intro/text card as b-roll, never zoom until text is cut off or blurry, never upscale a frame beyond ~150%; a soft/low-res frame is replaced, not stretched. On-screen overlays never cover faces or other text.
- The first 3 seconds are a real, striking moment with people or action (never a text card, black screen or logo).
- The same document page/photo at most twice per video — show the next page, a different crop of a different line, or another document.
- Graphics: no card type more than ~12 times or 8% of runtime; nothing holds still > 6 s.
- IN-SCENE HANDLE (owner 2026-11-29: "just write our YouTube user"): in 3D/composited scenes with a natural surface for signage — airport billboard, hangar wall, terminal screen, ground vehicle, building sign, a TV in the background — put THIS channel's YouTube @handle (listed under "This channel") as if it were a real ad: correct perspective, lighting and wear, readable at phone size for 1–3 s, about once per 3–5 minutes. NEVER on the aircraft/vehicle/person/document the story is about, never on evidence, never in a way that looks like part of the real event.
- SUPER-REALISTIC (owner 2026-11-28): every 3D model / AI picture must show THE specific thing — correct model/type and its real markings (airline livery and logo, ship name and hull number, police/army insignia, company branding, the real building). A UPS crash shows a UPS MD-11, not a white airliner. Generic white/placeholder models are banned; if it cannot be made convincingly, use real photos or footage instead.
**Narrator voice gate (owner 2026-11-29: "why is there a female voice on REEL 41?" — REEL 41's Bikini long IiIPv81XK8A was narrated by a ~225 Hz female voice instead of r41):** EVERY narration of EVERY video (long, Short, TikTok) is voiced through the TTS relay with this channel's own male Turbo voice — never Kokoro, never a built-in/default female voice, never voiced inside the cloud sandbox. Gate before upload: `python3 tools/cinema/voicecheck.py final.mp4` must PASS (narrator median < 160 Hz; male Turbo narration on our channels measures 105–145 Hz — lowered from 175 Hz on 2026-11-29 after SWORN sounded female); put its JSON in the run report. A FAIL is never uploaded.
**Music loudness (owner 2026-11-29: "check the background music, is it too loud?" — measured: SWORN 6.5 dB, LAST CONTACT 8.0, KEPT ALIVE 8.1, NMTK 9.1, MEGA 9.6 under the voice = too loud; COLD WARRANT 14.6, REEL 41 16.2, HOTFIX 18.9, Book Plume 23 = fine):** the music bed sits ≥ 15 dB under the narration while it speaks and ≥ 10 dB under it in pauses; ambience lower still. Gate: `python3 tools/cinema/mixcheck.py final.mp4` must PASS (voice over background ≥ 12 dB) before upload; put its JSON line in the run report. If your pipeline mixes music itself (not sound_design.py), lower its music gain until it passes.
**Sound check (owner 2026-11-29: mixes keep coming out flat, LRA 2.1–2.8 LU):** run `python3 tools/cinema/critique.py <final.mp4> --events events.json`; the mix must reach loudness range ≥ 4 LU with an audible accent on every reveal/chapter (riser + short near-silence + impact from `tools/cinema/library`), −14 LUFS, true peak ≤ −1 dBTP. A flat-mix warning is fixed before scheduling (less voice compression, music ducked deeper under voice and lifted between lines, real whooshes/impacts on events), not shipped. The sound library (`tools/cinema/library/*.mp3`, 20 music tracks + SFX + ambiences) is in the repo — never substitute external music when it is available.
**Sound:** never generate the music bed in code (fixed chords/seed = the same track every episode). Use `tools/cinema/library/music_*` (6 moods × several tracks), choose the mood; `sound_design.py --used-music used_music.json --episode <id>` rotates the tracks itself (nothing from the last 4 episodes) — commit `used_music.json`.
**Packaging and structure:**
- THUMBNAIL CHECK (owner 2026-11-29: two COLD WARRANT longs went out with a random frame — the Metricool posts for 030 and 031 had NO `videoThumbnailUrl` although thumb files existed): after scheduling, call getScheduledPosts for the dates you scheduled and confirm EVERY long video post has `videoThumbnailUrl` set and that the URL returns HTTP 200; if missing, fix it with updateScheduledPost before the run ends. Put "thumbnail check: N/N OK" in the run report.
- Thumbnail: rotate at least 3 layouts; never the same layout + accent colour twice in a row, never the same wording pattern within 5 episodes. Never AI-drawn documents (garbled text looks fake) — real crops only. Only show a person's face if the video is about THEM.
- Opening line and title formula: not the same pattern as the previous long video (no "<Date>, twenty twenty-six." twice in a row). Chapter titles used in the last 5 episodes are not reused.
- PROMISE: the person/object/event named in the title or shown on the thumbnail is ON SCREEN and named within the first 30 s; backstory ≤ 60 s before the promised thing. If the footage for a promised moment does not exist (e.g. "gunfire"), change the title — do not promise it.
- A remake of an old episode gets a new title, thumbnail and opening, and the old video must be hidden before the remake is scheduled.

## Token economy (owner 2026-11-29: "the Ultra plan doesn't last even a week")
Background subagents are the most expensive thing: one agent costs 150–650k tokens — dozens of normal messages at once. In every run of this channel: do the work yourself inline, without subagents; spawn one only for a genuinely big independent job, and for routine work (uploads, checks, file edits, simple lookups) use a cheaper model (`model: "sonnet"` or `"haiku"`). Never run agents in parallel for something one agent or a script can do. Reuse scripts in tools/ instead of re-deriving code; keep tool output small (tail/grep), view few images, no browser automation unless the owner asked.

## YouTube publishing = UPLOAD RELAY, not Metricool (owner 2026-11-29: "maximum quality for every video")
Every YouTube video of this channel — long AND Shorts — is uploaded through the YouTube Data API by the owner's server, in the ORIGINAL file quality (1440p master, no re-encode for Metricool's size limit), with the video language, thumbnail, captions and publish time set at upload. Metricool is now ONLY for TikTok / Instagram / Facebook / Threads / Pinterest posts; never create a YouTube post in Metricool (that would publish the video twice).
How (stdlib client, Drive creds = Projects doc `claude/google-drive-oauth.md` → /tmp/drive_creds.json):
1. Write `meta.json`: {"channel": "<this channel's registry key>", "title": "...", "description": "... (≤5000 bytes, no < or >)", "tags": [...], "categoryId": "27", "publishAt": "2026-12-01T17:00:00Z", "type": "long|short", "playlist": "<series title or PL id, optional>", "comment": "<pinned-style first comment, e.g. CC BY music credits, optional>"} (defaults: language en / en-US, madeForKids false, notifySubscribers true; containsSyntheticMedia true only for realistic AI depictions of real people/events).
2. `python3 tools/cinema/upload_client.py request <RUN> --creds /tmp/drive_creds.json --meta meta.json --video final.mp4 --thumb thumb_A.jpg [--captions en.srt]` — RUN = unique id like `<channel>-<episode>-long` / `<channel>-<episode>-s1`; one RUN = one upload, never reuse.
3. `python3 tools/cinema/upload_client.py wait <RUN> --creds /tmp/drive_creds.json --timeout 3600` → done JSON with videoId/url and steps (thumbnail/captions/playlist/comment: ok|pending|skipped|error). The server picks requests up every 5 min. Put the videoId and every step result in the run report. `pending` thumbnails/comments are retried by the server automatically (comment is posted once the video is public).
Limits: 100 uploads/day for ALL channels together (the relay stops at 95) — upload only finished, QA-passed videos; don't re-request a RUN that failed after "uploading" without checking Studio first. Long videos: upload the full-quality master (do not shrink it to fit anything). Shorts: vertical 1080×1920 master.

**Thumbnails (owner 2026-11-29, reference: the big-documentary style he showed for NEOM):** one idea per thumbnail, readable at 168 px. Pick ONE of three layouts and make all three for Test & Compare: (A) SPLIT — left the promise/before (render, official photo), right the reality/after (satellite, real photo), black 10 px divider, a 1–2 word label over each half (white vs red); (B) BIG NUMBER — real photo/satellite darkened, one huge number + one word ("$50B SPENT") in Anton white with a thick black stroke and drop shadow, a red glowing arrow/line for the drama; (C) ZOOM CALLOUT — real wide image, a bright yellow-green circle on the key detail, a white line to a white-bordered inset showing it close up, 2–3 words top-left (number in red, word in white). Always: REAL imagery from the video (no AI scenes, no stock faces), boosted saturation/contrast, max 3 words, red only for the number or the bad news, nothing in the bottom-right 200×120 (timestamp), the subject recognisable at phone size. No small text, no logos of broadcasters, no plain cards.

**What YouTube already has = `upload_client.py schedule <channel>`, NOT Metricool (owner 2026-11-30).** Since 2026-11-29 YouTube posts are no longer in Metricool, so any run step that checks Metricool `getScheduledPosts` to decide "is a long/Short already scheduled for this day?" (LONG/OFF cadence, slot picking, duplicates) must read `python3 tools/cinema/upload_client.py schedule <channel> --creds /tmp/drive_creds.json` (JSON: every relay upload of the last 10 days + all future ones: type, videoId, publishAt, held). Metricool is checked only for TikTok/Instagram. A `held: true` video does NOT count as published — fix and re-upload it.
**Shorts → long link (owner 2026-11-30):** in a Short's meta.json set `"long_run": "<RUN of the long video>"` (or `"long_video": "<videoId>"`); upload the long first. The relay then puts "Full story: <long url>" at the top of the description and as the first comment (posted when the Short goes public). Without it the relay links the channel's newest long uploaded in the last 72 h.

## Voice (all channels) — owner 2026-11-28: work HARD on intonation, pace and pronunciation; every channel has its OWN voice
Engine: Chatterbox **Turbo** for EVERY voice of EVERY English channel — long videos, Shorts, TikToks, quizzes, sleep readings (owner 2026-11-29: "Chatterbox everywhere, with Turbo everything makes it in time"). **Kokoro is retired:** any Kokoro instruction in this repo's runbook or tools is overridden by this line. Never ElevenLabs for the English channels.
How: `python3 tools/cinema/tts_client.py request-spec <RUN> spec.json --creds /tmp/drive_creds.json --voice <this channel's voice> --hint "<names>"` (spec = {"<out_key>": {"lines": [...], "names": ["l_00.wav", ...], "tones": ["calm|normal|hype", ...], "tempo": 1.0}}; Shorts tempo ≤ 1.10, long ≤ 1.0), keep working, then `python3 tools/cinema/tts_client.py wait <RUN> <workdir> --creds /tmp/drive_creds.json --timeout 5400` (48 kHz wav per line). Turbo on the office PC returns a Short in ~5–15 min and a long in ~1–2 h: order the voice the moment the script is final. Drive creds: Projects doc `claude/google-drive-oauth.md` → /tmp/drive_creds.json (never into git). If the relay reports failed or is still pending after the timeout: move the post to the next slot and say so in the report — do NOT fall back to Kokoro.

**Own voice per channel (never borrow another channel's voice):** use exactly the voice listed under "This channel's voice" below. Every voice is a named Chatterbox Turbo reference clip (relay `--voice <name>`), one per channel. A new channel gets a new voice that is checked against all existing ones.

**Intonation (read the script aloud in your head before voicing):**
- Tag every paragraph with a tone: ~25% "hype" (reveals, numbers, verdicts, twists), ~15% "calm" (context, aftermath, sad facts), rest "normal". Never a whole video in one tone.
- Write for the ear: short sentences, vary sentence length, questions where the viewer would ask one, the key word at the END of the sentence. Commas where a speaker breathes; no semicolons/parentheses/colons in narration.
- Turbo understands a few sound tags — `[sigh]` `[chuckle]` `[gasp]` `[clear throat]` — at most one per minute, only where a human narrator would really do it.
- After voicing, LISTEN-CHECK by measurement: pitch variation ≥ 4 semitones, loudness range ≥ 6 LU; a flat take is re-voiced with more hype/calm contrast, not shipped.

**Pace:** long narration 150–165 wpm, Shorts 160–180 wpm. Never speed long narration up with atempo to fit a duration — cut words. No silence > 0.6 s inside narration except one deliberate beat before a reveal. Sentence gaps 0.3–0.45 s.

**Pronunciation:**
- Numbers, dates, money and units are written OUT in words in the TTS text ("twenty twenty-four", "fifty billion dollars", "forty percent").
- Every name, place, brand or foreign/rare word gets a phonetic respelling in the TTS text the first time it is unclear, e.g. `Jaquan` → `Jay-kwahn`, `Huwaitat` → `Hoo-why-tat`, `Riyadh` → `Ree-yahd`; keep the real spelling in subtitles/titles. Keep a per-channel list in `voice_lexicon.md` (word → respelling) and reuse it every episode.
- Acronyms: letters with hyphens when spelled (`F-B-I`), as a word only if people say it as a word (NASA).
- Check the Whisper QA report: any line with similarity < 0.86 or a misread name is re-voiced before rendering.

## PACKAGING FIRST — owner 2026-12-02: "package to the maximum" (overrides older title/thumbnail steps)
Low views on every channel come from weak click-through (1-3% on long videos), not from production quality. So the package is made and
approved BEFORE the script is recorded, and the video is built to deliver exactly that package.
1. Topic -> write 6-8 candidate titles (known name or concrete stake in the first 45 characters, <= 60 characters, a curiosity gap, facts only,
   charged/alleged wording kept) and 2-3 thumbnail drafts (ONE subject, 2-4 huge words, readable at phone size; the thumbnail ADDS to the
   title - a second hook - never repeats it and never shows a different number/claim).
2. Ask the relay to rank them (free, ~1 min, no YouTube quota): meta.json = {"channel", "title": best guess, "titles": [the others],
   "description": the topic in 1-2 sentences};  `python3 tools/cinema/upload_client.py pack <RUN>-pk1 --meta meta.json --thumbs a.jpg b.jpg`
   then `upload_client.py wait <RUN>-pk1`. The answer has packaging.score, ready, best_title, best_thumb, ranking, problems, thumb_fix, better_titles.
3. ready (score >= 7) -> produce with best_title + best_thumb. Not ready -> rewrite from problems / better_titles and ask again (max 3 rounds,
   then take the best pair). If the TOPIC itself cannot reach 6 after 3 rounds, change the topic: take the next idea from ideas/next.md.
4. The first 30 seconds of the video must show/say exactly what the title + thumbnail promise (same name, same number).
5. Shorts cut from this long: first frame = the strongest picture (no title card), hook sentence inside the first 2 seconds, and the Short's
   title names the same person/stake as the long so viewers can find it.
6. The final upload is scored again: <= 5/10 is rejected. After a packaging reject do NOT re-upload the video:
   `upload_client.py request <NEW RUN> --meta meta.json --reuse-video vid_<OLD RUN>.mp4 --thumb new.jpg`.

## PACKAGING GATE + AUTO-REPAIR (owner 2026-12-02)
- Every LONG video sent to the upload relay is scored on title + thumbnail against what gets views in the niche right now. Score <= 5/10 = `rejected` in done_<RUN>.json with `packaging.better_titles` / `packaging.thumb_fix`: re-request with a NEW run id, the SAME video file (it stays on Drive, do not re-upload) and the stronger title/thumbnail. Title and thumbnail must state the SAME number/claim.
- Before rendering write 5 candidate titles (known name or concrete stake in the first 45 characters, <= 60 characters, curiosity gap, facts only) and take the strongest; thumbnail = ONE subject + 2-4 huge words, readable at phone size.
- Audio: the relay now repairs small level problems itself (music up to ~4 dB too loud, loudness, peaks) and releases the video; `autofix` in done_<RUN>.json lists what it changed. Anything else (voice, picture, repeats, Shorts layout) is still rejected - fix and re-request.
- `ideas/growth.md` may start with "FIX FIRST": those lines come from the dashboard health check and go before any new work.
- MIX CHECK FIXED (2026-12-06): `tools/cinema/mixcheck.py` used to read 10-13 dB even on a voice-only track (dense narration has no gaps long enough for its old 400 ms window), so many "music too loud: voice only 10-12 dB" rejections were false. It now measures 50 ms frames. If a video was rejected ONLY for mix at 9-12 dB, do not lengthen pauses or rebuild the mix: run the new `qa_gate.py` on the same master and, on PASS, re-request it with a new run id. Music that is really loud (voice less than ~12 dB over it) still fails.

## Last video — measured automatically (2026-12-27)
"Your Thigh Nerves Hide Inside One Muscle: Lumbar Plexus Quiz": FIX in the next episode:
- served at 1080p max (739 kbit/s) — upload the 1440p master (deliver.py)

## This channel
- OWNER DECISION 2026-12-24 (full channel audit) — NO LONG VIDEOS, SHORTS ONLY until the owner says otherwise. Numbers: long videos of this channel get a 14-day median of 2 views, its Shorts 416. Do not write, voice, render or request any long video; the upload relay refuses long uploads for this channel (long_per_7d = 0). Put the whole run into Shorts: keep the Shorts cadence, take topics from this channel's own best Shorts, one concrete promise in the first second. This line overrides every older line about long videos.
- VARIETY FIX (audit 2026-11-28): all 37 images in recent longs are Gray's Anatomy 1918 plates, 5–7 plates for 22–27 questions (one plate = 8 questions) → max 4 questions per plate, no figure used in the last 3 long videos, ≥ 30% non-Gray visuals (own SVG / templates/r3d models). The seahorse/hippocampus video (A6npycSe7yU) put its title topic at question 17 of 22 (~5:00) and not on the thumbnail → the structure named in the title comes first (≤ 60 s) and is on the thumbnail. All 4 long thumbnails = the same sunburst + red circle + "0/N?" sticker (Quiz.tsx) → rotate layouts, explainers get their own. Music: templates/long/audio_example.py and quiz/audio_quiz.py use fixed BPM/chords → tools/cinema library per episode. YouTube Shorts: 13 of 13 = the same "Can you name all N…?" template (YouTube median 66 views vs Instagram 1,815) → the mnemonic template stays mandatory on INSTAGRAM only; on YouTube max 1 of 3 daily slots per template and vary the title opener.
- The orange quiz thumbnail system works — keep it but rotate 2–3 layouts. Shorts = 81% of views; mnemonic Shorts win, plain 'name all 5' quizzes stall.
- MONETIZATION PUSH: 184 subs (+62 in 28 days). Subs come from Shorts — keep 2–3 mnemonic Shorts/day. Cross-promote from Instagram (10.4k followers): Stories/bio point to the YouTube channel. Longs 8–10 min quiz/mnemonic compilations of the best-performing Shorts topics.
- IN-SCENE HANDLE: this channel's YouTube handle is @bookplume — use exactly this text for in-scene signage (see Variety & promise).

## Voice
- This channel's voice: Chatterbox Turbo, relay voice "bookplume" (bookplume (LibriVox PD reader, male ~119 Hz, clear)). Send --voice bookplume with every tts_client request. Kokoro is retired. Do not use any other channel's voice.
- Longs 150–160 words/min, no pause > 0.6 s; Shorts keep the current pace (143 wpm is fine).

## PROVEN THIS MONTH — long videos of small channels that won in this niche (auto, YouTube API)
views | minutes | channel (subs, channel age) | title | id
- 2,616,730 | 33 min | Othram Studios (90,400 subs, 10 mo) | A Fisherman Pulled Up Human Bones From 2,000 Feet Below the Surface. | x_-4VTFR5oU
- 809,226 | 59 min | Ali Explica (79,900 subs, 11 mo) | How the Grinch Stole Christmas (1966) Full Film in English | Christmas Fantasy Film | Explain & Fact | ly93zHXIkbk
- 772,039 | 11 min | Dr Danny Ash | Well-Read, Eventually. (21,700 subs, 5 mo) | These People Read More Than Humanly Possible | rL9hR1il-w8
- 748,687 | 13 min | StickyAnomalies (1,740 subs, 1 mo) | What If Humans Were the Most Feared Species in the Universe? | 7WR9rQKFQxw
- 744,650 | 9 min | Incrívora (1,770 subs, 2 mo) | O QUE ACONTECE COM O SEU CORPO NO PRIMEIRO MÊS DEPOIS DO ENTERRO? | KDzZpqs7o9s
- 690,544 | 19 min | Niko (50,100 subs, 8 mo) | What If You Only Trained Your BODY in MAGIC SCHOOL? | oSgkWVO6w-c
- 674,757 | 17 min | Hypo Room (97,600 subs, 2 mo) | What If You Got Stuck INSIDE Your Crush's Body? | E_rVsbryeoM
- 662,884 | 51 min | mercy grace (5,960 subs, 3 mo) | disney princess bedtime stories [asmr] | tPgCZHd8eUo
- 651,202 | 18 min | Chill008 (10,800 subs, 7 mo) | What If You Did 100 Push-Ups Every Day For 365 Days? | GxIJYGZo4tg
- 576,476 | 20 min | English with Ralph (32,300 subs, 4 mo) | Learn English with a Novel | The Little Prince | Deep Reading | Part 1 | HuX9aZOsMrQ
- 569,462 | 28 min | The Ben Azadi Show (5,810 subs, 6 mo) | I Read the Same 3 Chapters Every Day for a Year… My Dream Life Became Reality | N1evd3I0x8s
- 539,479 | 13 min | CITY OF CORNER (13,900 subs, 14 mo) | I Read The Book Leon Begged Franklin To Read | uV58ZzntHHA
- 494,372 | 59 min | English with Ralph (32,300 subs, 4 mo) | Become Fluent in English with a Novel | 1 Hour Deep Reading | The Little Prince | Chapter 10 | KqqU3GNPbz0
- 489,940 | 10 min | Dr. Tim Scott | Before The ER (4,810 subs, 2 mo) | What GLP-1s Are REALLY Doing to YOUR Body (ER Doctor Explains) | Hek2CrOH7zY
- 401,449 | 27 min | Dr. Devin Senior Health (33,400 subs, 2 mo) | Nobel Prize Winner REVEALED: Eating 2 Eggs a Day Starts IRREVERSIBLE Processes in Your Body | uL_mwI_TyH4
