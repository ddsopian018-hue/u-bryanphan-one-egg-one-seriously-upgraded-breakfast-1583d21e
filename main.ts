import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const breakfast =
  "Crack one egg into sizzling chilli crisp, spoon-baste with the hot oil until edges lace and shatter and the yolk stays jammy; soy, spring onion, buttered toast. Three minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), breakfast + "\n", "utf8");
