// end-is-nigh-03 — v2, revised in this session
// New angle (different from v1 leap day, v2 calendar-pages, v3 Pi Day,
// -02 Valentine's gravity breakup): the Y2038 Unix rollover. January 19,
// 2038 at 03:14:07 UTC is the exact second 32-bit clocks overflow — the
// date IS the cause, so day and reason read as one idea.
// Revised in this session: draft ending was flat ("runs out" states the
// trial ending but lands no action). Final line gives the computers an
// active verdict — "decides ... has expired and cancels the subscription"
// — so the apocalypse arrives as a cancellation, not a shrug.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "January 19, 2038 — at 03:14:07 UTC every computer on Earth decides humanity's free trial has expired and cancels the subscription.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction + "\n", "utf8");
console.log(`Wrote ${prediction.length} chars to ${join(outDir, "entry.txt")}`);
