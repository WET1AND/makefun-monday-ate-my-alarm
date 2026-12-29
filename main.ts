// Candidate pool (9, distinct mechanisms): 4-word tension hook "The elevator took a hostage" (M1);
// elevator + three-tier wedding cake + refusal to wreck a wedding (M2); same elevator + 9:00 ceremony
// duty (M3); espresso machine spraying the ceiling (M4); dryer + sequined WEEKEND sweater (M5);
// cat locked in the bathroom with a double-rate locksmith (M6); walking washing machine (M7);
// pigeon stealing a shoe heel (M8); misdelivered pepperoni pizza (M9). No keys-inside, no fridge note.
// Pairwise ranking on specificity / twist / numbers / scene / memorability / voice:
// M2 > M3 > M4 > M5 > M6 > M7 > M8 > M9 > M1. M3 is the same scene but ends on plain duty; M4 has
// great texture ("crema off the light fixture") yet ends flat; M5 has two competing punchlines.
// Beats: 7:44, stalled elevator, stranger with a three-tier wedding cake, self-serving excuse
// recast as moral heroism in the last 12 words, one scene and no pile-up of disasters.
// Cap check: CAP = 160, aim 90-158; code-point length guard throws before any file is written.
// Output contract: mkdirSync("/output",{recursive:true}), writeFileSync("/output/entry.txt", text+"\n"),
// console.log `${codePoints}/${CAP}` plus the single line; no quotes, no title, one line only.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const text = "The elevator stalled at 7:44 with a stranger holding a three-tier wedding cake, and I refuse to be the reason someone misses their own wedding.";

const len = [...text].length;
if (len > CAP) throw new Error(`Entry is ${len}/${CAP} code points, over cap`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${len}/${CAP}`, text);
