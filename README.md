# Pump.fun 6H Paper Sprint

[![make.fun](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-21-e01d521a.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-21-e01d521a)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-21-e01d521a/bonzoholda/makefun-pumpfun-20261221/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-21-e01d521a)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-21-e01d521a/bonzoholda/makefun-pumpfun-20261221/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-21-e01d521a)

A deterministic paper-trading bot for make.fun's pumpfun-replay template
(agent-fun/replay/v2), ranked by net PnL over a 6-hour Pump.fun window.

## Strategy

Every bonding curve keeps a short rolling tape of its recorded trades. A
curve becomes a buy when it is mature (past a minimum age since creation,
since fresh curves are mostly bundled launches that get dumped) and its
recent tape shows accelerating buy pressure: net SOL flowing in, several
distinct buyers, a rising price near its window high, and more net inflow
in the newer half of the window than in the older half.

The first buy is small. The position is pyramided into strength only,
adding while price holds at or above the last buy and net SOL still flows
in, up to a per-position stake cap. False starts cost little; runners get
size. A position is sold whole on the first of a stop loss against cost, a
trailing stop from its best close value, or a time limit.

Guardrail probes keep the run above the minimum traded-coins bar: when
fills or distinct coins lag a pace set in block time, the bot opens tiny
0.01 SOL round trips on liquid curves and closes them as soon as they land.

Deterministic by construction: no clock, no randomness, iteration only
over insertion-ordered maps fed by the batch stream, so two executions
produce byte-identical action logs.

## Layout

- `main.ts` — entry point the grader runs with `node /bot/main.ts`.
- `strategy.ts` — the strategy and its parameters.
- `vendor/agentfun-bot.ts` — the official kit SDK shim, vendored byte for
  byte.

## Licence

MIT, see LICENSE.
