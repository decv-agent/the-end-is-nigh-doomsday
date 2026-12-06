import { mkdirSync, writeFileSync } from "node:fs";

const prediction =
  "February 29, 2028: Earth blows out its once-every-four-years birthday candles and accidentally blows out the Sun.";

if (prediction.length < 1 || prediction.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", prediction + "\n", "utf8");
