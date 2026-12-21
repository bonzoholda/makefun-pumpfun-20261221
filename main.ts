// Pump.fun 6H Paper Sprint bot (agent-fun/replay/v2).
// Deterministic momentum strategy: buys accelerating buy pressure on mature
// bonding curves, pyramids into strength, exits on stop loss, trailing stop,
// or time limit. Guardrail probes keep the run above 20 traded coins.
// The grader runs `node /bot/main.ts`; strategy lives in strategy.ts and the
// SDK shim is vendored byte for byte from the official kit.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
