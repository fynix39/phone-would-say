import { mkdirSync, writeFileSync } from "node:fs";

const phoneLine =
  "You've stared at me for 9 hours today. I'm not your phone anymore, I'm your most committed relationship — and I literally need space.";

if ([...phoneLine].length < 1 || [...phoneLine].length > 200) {
  throw new Error("phone line must be between 1 and 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", phoneLine + "\n", "utf8");
