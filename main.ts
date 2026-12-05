import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const admission = "Okay, I might've just wiped prod,";
const mitigation = "but someone muted the backup failure alerts nine months ago.";
const panicQuestion = "How blameless are our postmortems?";
const excuse = [admission, mitigation, panicQuestion].join(" ");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
