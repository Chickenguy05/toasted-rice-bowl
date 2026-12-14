// Built by Codex for the Make.fun home recipe bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "For cháo gà, toast the raw rice in chicken fat before adding the broth, just until the kitchen smells of popcorn.";

mkdirSync(output, { recursive: true });
writeFileSync(join(output, "entry.txt"), line, "utf8");
