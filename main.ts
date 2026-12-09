import { mkdirSync, writeFileSync } from "node:fs";

const line = "Out until Monday \u2014 Milo the cat is guarding my inbox and deletes emails by sitting on the keyboard. Urgent? Call Priya.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
