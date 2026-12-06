# Design — Sunday 6 December 2026: the world in one image

## The idea

A broadsheet front page, not a collage. One masthead names the day in
letters too big to miss — SUNDAY 6 DECEMBER 2026 — then the page reads
top to bottom by consequence: the Gulf first, then the day's elections,
justice, war, markets and sport, then 24 more stories in brief, a UTC
timeline of the morning, and a date check that says exactly what this
page is and is not.

## What is on the page

- **32 stories, 11 regions, 13 fields.** 8 illustrated panels + 24 briefs.
- **Lead:** five tankers ablaze in the Strait of Hormuz. The IRGC's claim
  is printed as a claim — "Unverified: the AP could not confirm it" — with
  the one independently reported fact beside it (strikes off Fujairah).
- **Second row:** Fort Hood (first U.S. military execution in 65 years),
  Reko Diq (siege ends, 8 hostages dead), Ukraine (overnight strikes, and
  a drone at a Christmas-tree crowd).
- **Third row:** Nigeria's Plateau attacks, Bitcoin's crash below $42,000,
  Chelsea 3–0 Liverpool.
- **Briefs:** MI6's 600,000 Russian dead, China's satellite weapon test,
  the second sea drone sunk, Ratcliffe on Iran and Cuba, Gaza's next storm,
  Kyiv's bridges, Poland scrambling jets, soldier pay, Tehran "ready for a
  deal", NATO's shoot-down invitation, the ICE shooting, the march for chef
  Liang, the filmed execution, Ladakh, Hegseth in Japan, the Dutch ISIS
  sentence, the Tunisia boat, Australia's fire risk, Abiy, the Fujian
  tunnel fire, mehndi at UNESCO, U.S. jobs, 23-hour stock trading.
- **Timeline:** six timed items from the morning in UTC (00:41–03:36).
- **Date check (footer):** every story was first reported on 6 December
  2026 (UTC), or happened on 6 December in its local time zone; the two
  Saturday events (Fort Hood, the Fujian tunnel toll) are dated as such in
  the text. Coverage runs to 05:30 UTC — an early edition, stated honestly.

## Sourcing discipline

Every story carries its outlet and a status: CONFIRMED, REPORTED, STATED,
CLAIMED, COUNTING, PROPOSED, PLANNED, FORECAST, ORDERED, FINAL. Nothing
is invented. Three single-source social-media claims that circulated on
the day (a $1.5tn defence budget, a WEF chair offer, asteroid samples)
were left out because no verifiable outlet confirmed them. No source
named on the page is one this build could not verify as a real outlet.

## Craft

- All eight scenes are inline SVG shapes drawn for this page — no photos,
  no copied artwork, no network at render time.
- High-contrast newsprint palette (cream paper, black ink, dark-red
  accents) so the masthead and panel headlines stay legible at ~300 px.
- The page was fitted to exactly 1024×1024 by measuring each section in a
  real browser and trimming copy, never by scaling: the first render ran
  361 px long; four weak briefs were cut, then copy and scenes were
  tightened until the page measured exactly 1024 px with nothing clipped.
- Legibility was checked with a real Chromium screenshot of the finished
  PNG at 300 px wide: masthead, lead headline and panel headlines read;
  brief text is small at that size, as in any dense front page.

## How it was built

`design.html` is the whole page (inline CSS + inline SVG). `scripts/capture.mjs`
renders it in a real Chromium (Playwright) at 1024×1024 and screenshots it
to `entry.png`. `main.ts` copies the shipped `entry.png` to `/output` after
a local size/format sanity check. Two runs of `main.ts` write identical
bytes (sha256 verified). No network, no clock, no randomness anywhere in
the program's path.
