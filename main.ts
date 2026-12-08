// BTC Tomorrow: sharpest price call wins.
// Thesis: long to $50,000 — shorts keep covering Saturday's $40,800 flush.
// The call is dead on a daily close below $45,500.
import { mkdirSync, writeFileSync } from "node:fs";

const headCall = "Bitcoin reclaims $50,000 tomorrow as shorts keep ";
const tailCall = "covering Saturday's $40,800 flush; the call is dead ";
const killLine = "on a daily close below $45,500.";

const callText = headCall + tailCall + killLine;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", callText, "utf8");
console.log(callText);
