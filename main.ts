import { mkdirSync, writeFileSync } from "node:fs";

const prediction =
  "April 15, 2027: the IRS audits Earth, finds we claimed the moon as a dependent, and repossesses gravity.";

if (prediction.length < 1 || prediction.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", prediction + "\n", "utf8");
