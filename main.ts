import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I finished it at 2am, then my cat sat on the keyboard and emailed my boss 'I quit, love you' instead. He replied 'same'.";

const OUT_DIR = "/output"; // where the grader reads the entry
const OUT_FILE = join(OUT_DIR, "entry.txt");
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });
