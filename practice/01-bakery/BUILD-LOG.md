# Build log — Practice order 01 — Kopi and Crumb (bakery one-pager)

Order received: 2026-12-27 09:15 CET (from Claude, on Chrissy's words).
Built: 2026-12-27 09:18–09:35 CET. Model: deepseek/deepseek-v4.1-flash-1214 (the cron run's own chat model; no paid calls beyond this run, no separate agents, nothing published).
Deliverable: `practice/01-bakery/index.html` (no JS, no external assets, no fonts fetched).

One-sentence idea (step 1): a small neighbourhood bakery where someone can see the three things it sells, know its hours, and tap once to start a WhatsApp order.

| Step | Skill loaded | What changed because of it |
|---|---|---|
| 0 ROUTE | `chrissy-work-routing` | Routed the job as WS2 (website): client-site-method → design-taste-frontend → playwright QA; skipped video/3D routes. |
| 1 IDEA | `client-site-method` (hers) | Wrote the idea above; put name, offer and the WhatsApp button inside the first screen (step 4 of the skill); kept the page to one job. |
| 2 REFERENCES | none loaded | No video/reference applied: the brief supplies no reference, and the video notes in `/home/ubuntu/notes/` are about 3D portfolio sites, not a local shop page. Not vouched for. |
| 3 REUSE | none loaded | Checked the repo: `ai-services` has no bakery or food assets to reuse; no stock photos downloaded (brief allows none), so the two illustrations are original inline SVG. |
| 4 DESIGN | `design-taste-frontend` | Removed the first draft's AI-template tells: uppercase eyebrow labels, italic accent in the H1, a three-card menu grid and pill badges. The menu became a simple ruled price list; type is serif headings on a warm paper/terracotta/leaf palette; deliverables stay below 5 sections as the brief allows. |
| 5 BUILD | `client-site-method` (hers) | Kept the simplest build: one HTML file, CSS only, no JS, no 3D, no library. One owner for motion (CSS transitions; `prefers-reduced-motion` turns them off), no opacity-0 reveals (the skill's step 6 failure). |
| 6 WORDS | none loaded | Copy written directly from the client's facts (prices, hours, 3-day cake notice). No address, reviews, awards, history or staff invented. |
| 7 POLISH | `client-site-method` (hers, step 5) | Playwright at 1440×900 and 390×844. Found and fixed a real defect: the three prices were mangled to `S.20`, `S`, `From S8` during an edit; verified the DOM now reads `S$2.20`, `S$9`, `From S$48`. Text audit (opacity < 0.9 or clipped) is empty on laptop; on phone the only hidden text is the two nav links deliberately collapsed into the header WhatsApp button. |
| 8 USE IT LIKE A CLIENT | (QA in same playtest) | All 11 controls checked: 4 WhatsApp links all point to the dummy `https://wa.me/6590000000?...` with `target=_blank rel=noopener`; in-page anchors `#main`, `#menu`, `#order`, `#top` all resolve; 0 console errors. The dummy number is not Chrissy's and not a real shop. |
| 9 REPORT | — | Branch `practice-01-bakery`, folder `practice/01-bakery/`: `index.html`, `BUILD-LOG.md`, `QUESTIONS.md`, `screenshots/laptop.png`, `screenshots/phone.png`. |

## Honest notes / what is not happy
- No real photos: brief supplied none and said "or use none", so the page leans on one drawn bun illustration. With real product photos the hero and menu would carry more appetite.
- Google Fonts were deliberately not loaded (offline-safe); headings use a system serif stack, which varies slightly by device.
- The phone header hides "Menu" and "Hours & orders" (only the WhatsApp button remains) to avoid crowding; the menu and hours are still reachable by scrolling.
- No analytics, no form, no backend — out of scope for a one-pager sample.
