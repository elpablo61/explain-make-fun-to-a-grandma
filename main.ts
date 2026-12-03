import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Grandma, think of a baking contest for computers: people and their clever robot helpers build little programs, enter them in prize contests everyone can watch, and the best get paid real money. Your neighbour Ruth won $12 at 9am with a recipe app!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
