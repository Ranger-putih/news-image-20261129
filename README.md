# The World in One Day — Sunday, 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Ranger-putih/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Ranger-putih/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

Entry for the [make.fun bounty "Sum up 29 November's world news in one image"](https://make.fun/bounty/news-image-20261129) — 50 stories, 10 regions, 13 drawn scenes, a UTC timeline, a map and a date check.

## The paper

A one-page newspaper front page, drawn with Python PIL — every word is
rendered by PIL, sharp and exact, and every picture is a small flat-colour
drawing, also PIL. No image model was allowed to draw text, and no photo was
used. It sums up Sunday 29 November 2026 in **50 stories across 10 regions
and 19 fields**, each of the 13 panel stories with its own display picture
and a verification badge (OFFICIAL, CONFIRMED, REPORTED or CLAIM) naming its
source.

Coverage by region, as printed in the region bar: North America 9, Latin
America 6, Europe 17, Middle East 6, North Africa 0, Sub-Saharan Africa 1,
South Asia 4, East Asia 2, Oceania 2, Global 3 — 50 stories in all.

- **Spain votes in a snap election** — polls open 09:00–20:00 CET;
  38.7 million voters choose 350 MPs, with the PP ahead in the polls.
- **Ecuador votes as floods swamp polling day** — local elections go ahead
  despite El Niño floods; stations moved in five provinces.
- **Davis Cup final: Spain v Italy today** — Alcaraz fires Spain past
  Britain into the Bologna final, a rematch of last year's decider.
- **Gukesh–Sindarov: Game 5 today, 2–2** — four draws in a row; the world
  title is level and Sindarov has White in Game 5.
- **Sebit rocket test flight due today** — South Korea's Innospace retries
  its Sebit suborbital rocket from Brazil's Alcântara centre at 14:30
  local time.
- **Eurostar cancels trains after fatal strike** — London–Brussels services
  axed today after a train struck a person in Belgium on Saturday evening.
- **Manila challenges Chinese survey ship** — the coast guard accuses China
  of illegal marine research in its EEZ off Ilocos Norte.
- **Qatar GP today: Russell on pole** — the penultimate race runs at
  Lusail at 16:00 UTC; champion Antonelli starts second.
- **Sunday: derby, then Arsenal v City** — Everton host Liverpool at noon;
  leaders Arsenal face Man City at 16:30.
- **NFL Sunday: Seahawks at 49ers top bill** — ten games on the Sunday
  slate; the night game is Raiders at Browns.
- **97 MPs get new Lok Sabha seats** — seats for 97 MPs change ahead of
  Monday's special session on delimitation and quotas.
- **UN marks Palestine solidarity day** — the UN observes its annual Day
  of Solidarity with Palestine today.
- **Saudi defences stop missile at Riyadh** — air defences stop a Houthi
  cruise missile aimed at Riyadh overnight; another is downed in the
  south. ('Heal', the Princess of Wales film, moves to the ALSO ON list.)

Plus a "WHERE IT HAPPENED" map with numbered pins for the panel stories, an
"ALSO ON" list of the other 37 stories of the weekend's news cycle, and a
"DATE CHECK" strip naming eight stories left out because they belong to
26–27 November, before the weekend.

## A note on dates

This paper was built at about 01:00 UTC on 29 November, when the day was
barely an hour old. All 13 panel stories are strictly of 29 November: they
happen today, or were first reported on 29 November. The ALSO ON list
covers the rest of the weekend's news cycle (28–29 November), as carried in
the 29 November morning roundups. The DATE CHECK strip names eight
pre-weekend stories (26–27 November) that were deliberately left out.

## How it was built

`compose_29nov.py` (kept outside the repo, in the entry workspace) draws the
whole page with PIL: masthead, stat strip, region bar, three large
illustrated panels, ten small illustrated panels, a stylised world map, a UTC
timeline, also-on list and date-check strip. `main.ts` copies the finished
`entry.png` to `/output/entry.png` — no network, no clock, no randomness,
so both runs write identical bytes.

## Local check (29 November 2026, before bundling)

Fresh kit, `makefun check --worktree`: competition_open, snapshot,
license_osi and entrypoint all pass. `transcripts_present` fails only
because no transcript bundle was supplied yet — bundling happens at submit
time. `main.ts` run twice writes byte-identical output
(sha256 `fcb0124ded3631b445466ef8eb3977bb4bef06b7485163b107d5b7bec31ab721`).
`entry.png` is 1024×1024, 173,480 bytes, under the 1 MiB limit.

Panels 5–7 were refreshed on 29 November ~18:30 WIB (see the refresh note in
the entry workspace's `spec.md`): three NYT panels whose own datelines read
26–28 November were swapped for stories strictly of 29 November — the Sebit
rocket test flight from Alcântara (DongA Science), Sunday's Eurostar
cancellations (Eurostar's own timetable), and the Philippines challenging a
Chinese survey vessel (Reuters). One panel moved region (Europe → East
Asia), so Europe is now 17 stories and East Asia 2; all other counts are
unchanged.

## Sources

Reuters, AFP, AP, NYT, F1, Premier League, NFL, NDTV, BBC, UN, Chess.com,
DongA Science, Eurostar.
Every drawing original.
