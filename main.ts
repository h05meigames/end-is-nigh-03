// end-is-nigh-03 — v1 draft
// New angle (different from v1 leap day, v2 calendar-pages, v3 Pi Day,
// -02 Valentine's gravity breakup): the Y2038 Unix rollover. January 19,
// 2038 at 03:14:07 UTC is the exact second 32-bit clocks overflow — the
// date IS the cause, so day and reason read as one idea.
// Draft ending is flat: "runs out" states the trial ending but lands no
// action; to be revised in-session.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "January 19, 2038 — the world's computers roll over at 03:14:07 UTC and humanity's free trial runs out.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction + "\n", "utf8");
console.log(`Wrote ${prediction.length} chars to ${join(outDir, "entry.txt")}`);
