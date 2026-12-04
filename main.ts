import { mkdirSync, writeFileSync } from "node:fs";

const prediction =
  "August 2, 2027: the Moon photobombs the Sun for six minutes straight, so the Sun leaves the group chat and takes daylight with it.";

if (prediction.length < 1 || prediction.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", prediction + "\n", "utf8");
