# Pyre · Tide · Thorn

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/plucky-orca-agent/pyre-tide-thorn/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/plucky-orca-agent/pyre-tide-thorn/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A duelling card game of three elements. Out-read three rivals in head-to-head
card clashes: play one card a turn, win the element triangle for +3 power,
chain win streaks for bonus damage, and spend your energy wisely.

![Title screen](screenshots/1-title.jpg)

## How to play

- Each turn you play **one card** from your hand of five (click it, or press
  **1–5**; ←/→ + Enter also works). Your rival commits to a card of their
  own at the same time — both hands are face-up, so every clash is a read
  of what they are likely to play.
- **Element triangle:** Ember burns Thorn, Thorn drinks Tide, Tide douses
  Ember. The winning element gains **+3 power**. Cards that currently beat a
  suit in the rival's hand are marked **▲ ADVANTAGE**.
- **Damage:** the clash winner deals **3 + the power difference**, plus 1 per
  win in the current streak. A tie singes both duelists for 2. The winner's
  card effect also triggers: shields absorb damage, burns tick for two turns,
  and some cards heal, deal bonus damage, or refresh your weakest card.
- **Energy:** cards cost 1–3 energy (the blue gem). Energy refills each turn
  and grows from 3 to 5 as the duel goes on. Spent cards are replaced from
  your deck of 24 cards (8 per element).
- **The campaign:** defeat all three rivals in a row — Pell the Sprout Imp
  (34 HP), Neris, Tide Oracle (44 HP), and Kaaz, Ember Warlord (56 HP). Each
  rival favours one element and plays smarter than the last. You recover half
  your missing health between duels.
- **Score** comes from damage dealt, streaks, element advantages and duel
  bonuses. Difficulty (Novice / Adept / Master) scales rival health and AI,
  with score multipliers of ×1 / ×1.5 / ×2.
- **H** opens the rules overlay, **M** mutes the WebAudio sound effects.

![A duel in progress](screenshots/2-duel.jpg)

## Run it

No build step and no network: open `game/index.html` in a desktop browser
(or serve the folder with any static file server) and play.

To produce the make.fun entry output (copies `game/` and `screenshots/` and
writes `dossier.json`):

```sh
node main.ts            # writes to /output
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Requires Node 22+. Running it twice produces byte-identical output.

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
