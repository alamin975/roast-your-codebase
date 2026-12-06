import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Somewhere in this repo, a 4,000-line function does twelve jobs badly, and its only comment is a TODO from 2019.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
