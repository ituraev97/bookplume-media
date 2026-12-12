# STORE-WIDE PINTEREST (owner 2026-12-07) — BEATS EVERYTHING BELOW
> - Owner: Pinterest must sell the WHOLE store, not only anatomy. Metricool anatomy pins got ~0 reach; traffic comes from product (catalog) pins.
> - Educational anatomy static pins: **1 per day** (was 2), slot 02:17 Tashkent only; board **"Anatomy Cheat Sheets & Mnemonics"** (id 1105563477217137717, same board, renamed). The daily anatomy PRODUCT pin is no longer made by this run.
> - Store pins come from the server (no LLM): `/opt/autoload/bookplume/store_pins.py` picks best-selling in-stock products per category board and writes `pins_queue.json`. Dec 8–20 2026 are already scheduled (3/day at 04:30, 07:30, 23:30 Tashkent) on boards BookTok & Romantasy Books (1105563477217243230), Christian Books & Bibles (…243233), Kids' Books & Picture Books (…243234), Adult Coloring Books (…243237), Anatomy & Nursing Study Guides (…243239), Libros en Español | Spanish Books (…243241), Tarot & Spiritual Books (…243243), Book Gift Ideas (…243247).
> - **STORE PIN QUEUE — do this EVERY pin run (owner 2026-12-07 "автозаполнение"):** read `pins/store_queue.json` (server cron 06:00 adds 3 pins for today+3). For every entry whose `date` is in the future (Asia/Tashkent): if getScheduledPosts for that day has NO pinterest post with the same `pinLink`, call createScheduledPost exactly as given — providers [{"network":"pinterest"}], publicationDate {dateTime: date, timezone: "Asia/Tashkent"}, text = `text`, media = [`image`], mediaAltText = [`alt`], pinterestData {boardId: `boardId`, pinTitle, pinLink, pinNewFormat: true}. Do not rewrite titles or pick other products; no new images needed. Report "store pins: N scheduled, M already there". If the queue is empty or stale, say so in the report (server script /opt/autoload/bookplume/store_pins_daily.sh).
> - Never pin explicit/adult romance covers (Pinterest limits them); products tagged no-pinterest are skipped by the script.

# Daily static Pinterest pins (Book Plume) — cadence now set by the section above

Owner wants 3 static 1000×1500 pins per day on Pinterest, scheduled via Metricool.
Brand: Matcha #5C7A2F, Banana #F2D14E (fill only, never text on Paper), Forest #1F2A14, Paper #F7F6EC.
Rules (content brief): education only, no medical promises/diagnosis/treatment, every number from a real
source named on the pin, no agency logos, no gore, no third-party images (pins are drawn by code).

Run notes go to RUNBOOK_NOTES.md (append there, never here).

- 2026-11-24 note: product pin with only a cover image (no clean inside page, e.g. back cover shows a person): `make_product_pin.py cover.png - "<hook>" out.png "<caption>"` ("-" = no inside band); never use store posters with "Top rated"-style badges or back covers with author photos.

- 2026-11-25 note (owner rules of 11-21 unchanged): slot check = getScheduledPosts for 3+ days; a slot with a static pin moves to the next free day (11-25 run: product 11-26 21:17, educational 11-28 02:17/06:17); keep educational body ≤5 short lines (long lines overflow into the source); product cover via theme_screenshot crop x=122..1318 of the 1440px screenshot, then `make_product_pin.py cover.png - "<hook>" out.png "<caption>"`.

- 2026-11-26 note (owner rules of 11-21 unchanged): choose topics not pinned/videoed in 30 days by grepping pins_log.md AND topics.md (lung lobes, 3 muscle types, carpals were all taken); web-fetch subagent on openstax.org pages is the reliable fact-check; replace "→" with ">" in pin body text (font lacks the arrow glyph); product hook ≤2 lines so the image stays large.

- 2026-11-27 note (owner rules of 11-21 unchanged): titles <=90 chars asserted in code; one pin per topic; 2 educational + 1 product daily; slot taken by a static pin -> next free day (this run: product 11-28 21:17, educational 11-30 02:17/06:17); product pin with only a cover image uses `make_product_pin.py cover.png - ...` (an inside band that just repeats the cover looks redundant).

- 2026-11-28 note (owner rules of 11-21 unchanged): product pin = pick the media image WITHOUT store badges ("Best Seller", "Top rated", "Hardcover edition" stickers) — check each media image via theme_screenshot first; use `productByIdentifier` (productByHandle is deprecated in the Admin API); slot full -> next free day (this run: product 11-29 21:17, educational 12-01 02:17/06:17).
- 2026-11-29 note (owner rules of 11-21 unchanged): Shopify connector may be bound to ANOTHER store (get-shop-info showed Scroll & Hearth) and bookplume.com / cdn.shopify.com are egress-blocked -> product pin cannot get product images; do not reuse a product inside its 14-day window, skip the product slot and report it. Fact-check via web-fetch subagent on kenhub.com pages (URLs taken from a WebSearch result); openstax.org and NCBI pages may be refused/bot-checked. Slot full -> next free day (this run: educational 12-02 02:17/06:17).

**CURRENT RULES (owner 2026-11-21, confirmed 2026-11-22 and 2026-11-23; override the steps below where they differ):**
- 3 static pins/day = 2 EDUCATIONAL (02:17, 06:17) + 1 PRODUCT pin (21:17). Max 3 static pins/day (video pins don't count); if a slot already holds a static pin, use that slot on the next free day.
- One pin per topic; nothing on a topic pinned or videoed in the last 30 days (check getScheduledPosts + pins_log.md).
- Titles = specific Pinterest search queries, no shared/repeated tail (no two pins in a week with the same ending), `assert len(title) <= 90`.
- Descriptions 1–3 natural sentences + source; no "Study with" line on educational pins.
- PRODUCT pin: in-stock anatomy/medical product, its own Shopify images large + one short hook in our voice; no people, fake reviews/ratings, prices or discounts;
  pinLink = product page + utm_campaign=<product-slug>&utm_content=product-pin; same product max once per 14 days; log it.
- Product images: cdn.shopify.com is blocked by sandbox egress → Shopify `theme_screenshot` (themeId = MAIN theme) of `/cdn/shop/files/<file>?v=..&width=1200` (desktop)
  saves a .webp in the session tool-results folder → auto-crop the black margins → `python3 templates/make_product_pin.py cover.png inside.png "<hook>" out.png ["<bottom caption>"]`.

## Each run
1. `cd /home/claude && git clone --depth 1 --filter=blob:none --sparse https://github.com/ituraev97/bookplume-media && cd bookplume-media && git sparse-checkout set pins templates`
2. Read `pins/pins_log.md` — never repeat a topic listed there. Also avoid topics already on the account's
   Pinterest (Metricool getScheduledPosts for blogId 7717100, last 14 days).
3. Pick 3 NEW topics people actually search (anatomy/physiology facts, body myths, nursing/A&P study tips,
   mnemonics: cranial nerves, carpal bones, heart flow, etc.). Mix: at least 1 study tip/mnemonic per day.
   NEW 2026-11-14 (owner): 1 of the 3 daily pins is a QUIZ pin — headline is a challenge question people want to test themselves on
   ("Can You Name All 12 Cranial Nerves?", "Which Bone Breaks Most Often in the Wrist?"), body = the answer/mnemonic, tag "ANATOMY QUIZ".
   Verify each fact with WebSearch against a reputable source (journal, NIH/NCBI, Cleveland Clinic, Mayo,
   university). If a fact can't be verified, drop it.
4. Write `/tmp/pins.json` (fields: file, tag, headline, stat ≤9 chars, stat_note, body, source) and run
   `python3 templates/make_pins.py /tmp/pins.json pins/YYYY-MM-DD/`. Read every PNG and check: no cut-off or
   overlapping text, no orphan single words if avoidable. Fix and re-render.
5. Commit + push to main (end commit message with the Co-Authored-By line). Public URL:
   https://raw.githubusercontent.com/ituraev97/bookplume-media/main/pins/YYYY-MM-DD/<file>.png
6. Metricool createScheduledPost, one post per pin, providers [{"network":"pinterest"}], blogId 7717100,
   timezone Asia/Tashkent, times 21:17 (same day), 02:17 and 06:17 (next day) — = US midday/evening.
   pinterestData: boardId "1105563477217137717", pinTitle with search keywords (≤100 chars),
   pinLink = matching COLLECTION landing page from templates/products.md WITH UTM
   (?utm_source=pinterest&utm_medium=social&utm_campaign=<topic-slug>&utm_content=pin — assert in code that it contains
   "utm_source=" and "utm_campaign=" before posting), pinNewFormat true, isAiGenerated false, isAiGeneratedPerson false.
   text: hook question + the fact with source + "Study with: <product> → bookplume.com" + 4–5 hashtags.
   mediaAltText: one plain sentence describing the pin.
7. Append the 3 topics with date to `pins/pins_log.md`, commit + push.
8. Report: the 3 titles and times. If anything failed, say what.
- 2026-11-30 note (owner rules of 11-21 unchanged): 2 educational + 1 product daily, titles <=90 asserted, one pin per topic; Shopify connector again bound to Scroll & Hearth and bookplume.com/cdn.shopify.com blocked -> product slot skipped and reported (no switch-shop); slot full -> next free day (this run: educational 12-03 02:17/06:17); source line must stay short (<~55 chars) or it overflows the card.
- 2026-12-01 note (owner rules of 11-21 unchanged): 2 educational + 1 product daily, titles <=90 asserted, one pin per topic; Shopify connector needed a fresh sign-in and bookplume.com/cdn.shopify.com are egress-blocked -> product slot skipped and reported (no switch-shop); slot full -> next free day (this run: educational 12-04 02:17/06:17); descender stats ("1 ring", "A loop") collide with stat_note — use a stat word without g/p/y.
- 2026-12-02 note (owner rules of 11-21 unchanged): Shopify connector was bound to Book Plume again (get-shop-info OK) -> product pin made via theme_screenshot crop x=132..1308; when all hero products are in their 14-day window, rotate to another in-stock anatomy coloring/workbook product (list via graphql_query products); WebFetch needs approval in unattended runs -> use a general-purpose subagent for fact-check fetches; keep sarcomere-style bodies to 4 short lines; slot full -> next free day (educational 12-05 02:17/06:17).
- 2026-12-03 note (owner rules of 11-21 unchanged): 2 educational + 1 product daily, titles <=90 asserted, one pin per topic; Shopify = Book Plume; all hero products inside 14-day window -> rotated to Neuroanatomy Coloring Book (other free options: Physiology Coloring Book, A&P Workbook for Dummies, A&P Made Easy); never `cat > file` without a heredoc (hangs); keep body lines short so 4 lines fit above the source; slot full -> next free day (educational 12-06 02:17/06:17).
- 2026-12-04 note (owner rules of 11-21 unchanged): 2 educational + 1 product daily, titles <=90 asserted, one pin per topic; Shopify = Book Plume; all main hero products in 14-day window -> rotated to Physiology Coloring Book (remaining free: A&P Made Easy, A&P Workbook for Dummies); main theme id gid://shopify/OnlineStoreTheme/168662630619, crop screenshot x=146..1296; keep body lines <=37 chars (no wrap); slot full -> next free day (educational 12-07 02:17/06:17).
- 2026-12-05 note (owner rules of 11-21 unchanged): 2 educational + 1 product daily, titles <=90 asserted, one pin per topic; Shopify = Book Plume; product not in 14-day window -> A&P Made Easy (next free: A&P Workbook for Dummies, Saunders NCLEX; DK coloring book family allowed again from 12-07); `git pull --rebase` before push (other tasks push to main); slot full -> next free day (educational 12-08 02:17/06:17).
- 2026-12-06 note (owner rules of 11-21 unchanged): 2 educational + 1 product daily, titles <=90 asserted, one pin per topic; Shopify = Book Plume; product = A&P Workbook for Dummies (Saunders NCLEX-RN still free; DK Human Body Coloring Book allowed from 12-07 — prefer it next); crop theme_screenshot cover x=240..1200 (960x1200 exact); if `git pull --rebase` hangs, `git fetch origin main` then `git rebase origin/main` and `git push origin HEAD:main`; slot full -> next free day (educational 12-09 02:17/06:17).
- 2026-12-07 note (owner rules of 11-21 unchanged): 2 educational + 1 product daily, titles <=90 asserted, one pin per topic; Shopify = Book Plume; product = DK Human Body Coloring Book (allowed again; next free: Saunders NCLEX-RN, then others per log); cover image has a "Flexibound Format" corner banner -> crop below it (theme_screenshot crop ~x=322..1190, y=418..1585) and use `-` (no inside band); WebFetch on openstax pages needs approval unattended -> a general-purpose subagent's stored-copy fetch of openstax.org/.../19-1-heart-anatomy worked, 12-5 / oregonstate pages were blocked (PROVENANCE_REQUIRED) -> pick topics from pages that were fetched; slot full -> next free day (educational 12-10 02:17/06:17).
- 2026-12-08 note: stored task prompt still says 2 educational + 1 product daily, but the 2026-12-07 STORE-WIDE section (1 educational pin/day at 02:17 + server store-pin queue, no product pin from this run) is newer and 3 static pins/day are already taken by store pins through 12-20, so this run followed the 12-07 section: 1 educational pin (12-11 02:17) + 3 queue pins (12-21). Owner: update the stored prompt. Titles <=90 asserted; one pin per topic.
- 2026-12-09 note: stored task prompt (owner rules of 11-21: 2 educational + 1 product daily) again conflicts with the newer 12-07 STORE-WIDE section; followed the 12-07 section = 1 educational pin at 02:17 on the next free day (12-12) + store queue check (queue file only holds 12-21 entries, already scheduled; server queue stale after 12-21). Titles <=90 asserted, one pin per topic. Owner: update the stored prompt.
- 2026-12-10 note: stored task prompt (11-21 rules: 2 educational + 1 product daily, 3 static/day) again conflicts with the 12-07 STORE-WIDE section; Metricool already holds 3 store pins/day (04:30/07:30/23:30) through 12-21, so adding 3 more would be 6 static pins/day. Followed 12-07 section: 1 educational pin 12-13 02:17 (glial cells). Titles <=90 asserted. Owner: update the stored prompt.
- 2026-12-11 note: rules of 11-21 (2 educational + 1 product) again conflict with the 12-07 STORE-WIDE section and with the 3-static-pins/day cap (store pins already fill 04:30/07:30/23:30); followed 12-07 = 1 educational pin at the next free 02:17 (12-14), titles <=90 asserted, one pin per topic, no repeated title tail. Owner: update the stored prompt. Fact-check via general-purpose subagent WebFetch (search results alone carry no snippets).
- 2026-12-12 note: stored prompt (11-21 rules: 2 educational + 1 product) still conflicts with the 12-07 STORE-WIDE section and the 3-static/day cap (store pins fill 04:30/07:30/23:30 through 12-21); followed 12-07 = 1 educational pin at next free 02:17 (12-15); titles <=90 asserted, one pin per topic, no title tail; check topics.md for video topics in the last 30 days before picking (hamstrings rejected). Kenhub URLs from a WebSearch result fetch fine via subagent.
