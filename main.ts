// Explain Your Job to Grandma in One Line — make.fun entry.
// One sentence, at most 25 words: a modern job in plain words, with the
// reversal that Grandma Rose did the same work free for 60 years, and a
// kitchen-table picture to close.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm a community manager, Grandma Rose: I keep 40,000 online strangers polite, work you did free for 60 years with one look at Sunday dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
