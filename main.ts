// One-liner entry program for make.fun.
// Node 22, no dependencies, no network, deterministic output.
// Writes the contest entry text verbatim to /output/entry.txt.
// Contest: "The 3AM Changelog: One Sentence, Maximum Dread"
// (u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
// This entry is 154 characters, one sentence, deadpan release-note copy:
// it reads like a routine retry-policy tweak, and only on the second
// read does the reader work out that customers were charged eleven
// times for one declined card — the dread stays understated.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Changed the payments webhook retry policy to stop after three attempts, so a single declined card is no longer charged eleven times before anyone notices.";

// The entry is written exactly as given, with no added trailing newline,
// so the file content matches the submitted text character for character.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
