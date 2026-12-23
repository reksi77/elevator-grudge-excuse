import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I stopped between 3 and 4 because the courier leans his bike on my Close Door button and blames me for beeping; today, he can carry it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
