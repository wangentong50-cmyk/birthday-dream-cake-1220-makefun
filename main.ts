import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse works in three beats: a confident claim, a very specific
// 3 a.m. detail, then the blame quietly landing on the birthday person.
const claim = "I did remember your birthday";
const dream = "at 3:12 a.m. I ate your cake in a dream";
const grievance = "and woke up annoyed you still hadn't said thanks";

const excuse = `${claim} — ${dream} ${grievance}.`;

// Gate audit: exactly one line, within 200 characters, and it must
// actually mention the birthday and the cake that carries the joke.
function auditExcuse(text: string): void {
  if (text.includes("\n")) throw new Error("excuse must be one line");
  if ([...text].length > 200) throw new Error("excuse over 200 characters");
  for (const anchor of ["birthday", "cake", "dream"])
    if (!text.includes(anchor)) throw new Error(`missing beat: ${anchor}`);
}
auditExcuse(excuse);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, excuse + "\n", "utf8");
chmodSync(out, 0o644);
console.log(excuse);
