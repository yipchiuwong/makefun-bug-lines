import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "Bug: app lost final_final2, the last copy standing after I deleted every backup to stay organized";
writeFileSync(out + "/entry.txt", entry + "\n");
