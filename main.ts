import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Our 'fully autonomous' agent ran the company for six glorious demo minutes, then burned $312 in tokens emailing itself notes on why it needs a babysitter.";

if (line.includes("\n") || line.length < 1 || line.length > 160) {
  throw new Error(`roast must be one line of 1-160 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), line);
console.log(line);
