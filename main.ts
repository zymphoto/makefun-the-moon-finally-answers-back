import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The Moon finally answers back to everyone who ever stared up at it.
// 102 characters, well inside the 240-character gate. The Moon heard
// every wish — most of them were about Wi-Fi — and it is a rock.
// It cannot fix the Wi-Fi.
const LINE =
  "I heard every wish you ever made. Most of them were about Wi-Fi. I am a rock. I cannot fix your Wi-Fi.";

// Best effort only: the grader may run as a different user on a
// pre-created /output it does not own, so a chmod failure must
// never fail the run.
process.umask(0o022);
mkdirSync("/output", { recursive: true });
try {
  chmodSync("/output", 0o755);
} catch {}
writeFileSync("/output/entry.txt", LINE + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
try {
  chmodSync("/output/entry.txt", 0o644);
} catch {}
