// The content rules of section 11 of the spec that a machine can check in
// what a visitor reads on a built page.
import { existsSync, readFileSync } from "node:fs";

// The mark of the example content: a phrase that is still to be written.
export const PLACEHOLDER = /\[(Example|Exemplo)\]/;

// What ages on its own: years of experience and "full stack".
export const AGEING = /full[\s-]?stack|years of experience|anos de experiência/i;

// What no text about the research says: that the system diagnoses or treats.
export const CLINICAL_CLAIM = /\bdiagn[oó]s|\btreat\w*|\btrat(a|ar|am|ou|amento|amentos)\b/i;

// The words that may not appear. The repo is public and the list would say
// them, so it lives only on the machine of the owner, outside git. The tests
// that need it fail with a clear message where it is missing.
// FORBIDDEN_WORDS_FILE points to it from another folder, such as a worktree.
const FORBIDDEN_WORDS_FILE =
  process.env.FORBIDDEN_WORDS_FILE ??
  new URL("../../.scratch/portfolio/dossiers/termos-proibidos.md", import.meta.url).pathname;

// GitHub runs the tests without the list, and says so with this variable:
// the tests then check everything but the words. Where the list exists, the
// variable changes nothing.
export const FORBIDDEN_WORDS_SKIPPED =
  process.env.SKIP_FORBIDDEN_WORDS === "true" && !existsSync(FORBIDDEN_WORDS_FILE);

// The groups of the list: the words of every page and the ones each project
// story leaves out.
type WordGroup = "everywhere" | "beto" | "rabbit-hole" | "ensaio";

// The words of a group: the line that comes after its "## <group>" title.
function forbiddenGroup(group: WordGroup): string[] {
  if (!existsSync(FORBIDDEN_WORDS_FILE)) {
    throw new Error(
      `the list of forbidden words is not on this machine: ${FORBIDDEN_WORDS_FILE}. Without it, no test can say that a page is safe to publish`,
    );
  }
  const list = readFileSync(FORBIDDEN_WORDS_FILE, "utf8");
  const words = wordsOf(list.match(new RegExp(`^## ${group}\\b.*\\n(.+)$`, "m"))?.[1] ?? "");
  if (words.length === 0) throw new Error(`the list of forbidden words has no group "${group}"`);
  return words;
}

// The words of a text, in lowercase and without accents.
function wordsOf(text: string): string[] {
  return (
    text
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .match(/[a-z0-9]+/g) ?? []
  );
}

// The forbidden words a text has: the ones of every page and the ones of the
// given list.
export function forbiddenWordsIn(text: string, group?: Exclude<WordGroup, "everywhere">) {
  if (FORBIDDEN_WORDS_SKIPPED) return [];
  const forbidden = new Set([
    ...forbiddenGroup("everywhere"),
    ...(group ? forbiddenGroup(group) : []),
  ]);
  return [...new Set(wordsOf(text).filter((word) => forbidden.has(word)))];
}

// The sentences of a text. A period inside a number or a name (82.5, .NET)
// does not close a sentence, and neither does the one of "Prof.".
export function sentencesOf(text: string): string[] {
  return text
    .split(/(?<=[.!?])(?<!\bProf\.)\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence !== "");
}

// The numbers of a text that are not a percentage: "90%" is left out, and
// "12" or "4.37 million" is not.
export function numbersBesidesPercentages(text: string): string[] {
  return (text.match(/\S*\d\S*/g) ?? []).filter(
    (word) => !/^\(?\d+([.,]\d+)?%[.,;:)]*$/.test(word),
  );
}

// Section 11 of the spec: the patients are always "simulated". The sentences
// that name a patient or a persona without saying so.
export function patientsNotSimulated(text: string): string[] {
  return sentencesOf(text).filter(
    (sentence) =>
      /patient|pacient|\bpersonas?\b/i.test(sentence) && !/simulated|simulad/i.test(sentence),
  );
}

// Section 11 of the spec: a result number only shows next to the caveat. The
// sentences with a number that do not say the patients are simulated. It
// reads only the word: whether the caveat is whole is for a person to judge.
export function numbersWithoutTheCaveat(text: string): string[] {
  return sentencesOf(text).filter(
    (sentence) => /\d/.test(sentence) && !/simulated|simulad/i.test(sentence),
  );
}
