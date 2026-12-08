import { mkdirSync, writeFileSync } from "node:fs";

// Tomorrow's BTC call: $50,000 on the short-covering rebound from Saturday's $40,800 flush; dead below $45,500.
const thesis = "Bitcoin reclaims $50,000 tomorrow as shorts keep covering";
const flush = "Saturday's $40,800 flush; the call is dead on a daily close below $45,500.";
const prediction = [thesis, flush].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", prediction, "utf8");
