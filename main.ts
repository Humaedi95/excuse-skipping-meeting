// The Funniest Excuse for Skipping a Meeting
// Writes one razor-sharp excuse (200 characters or fewer) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE_TEXT =
  "Sorry, I have to skip — I just checked my calendar and this meeting is the reason I have trust issues with the word 'quick'.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, EXCUSE_TEXT, "utf8");
console.log(`Wrote ${EXCUSE_TEXT.length} characters to ${OUTPUT_FILE}`);
