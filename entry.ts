// The entry text and its gate self-check, kept apart from the writer
// in main.ts so the line can be audited without running anything.

// Chosen from 18 candidates by elimination tournament against the judge
// criteria in order: warm on-brief apology, deep politeness (own the
// mistake, no blame-shift, offer to help restore), comedy in the gulf
// between the disaster and the smallness of the courtesy, tightness,
// freshness. The apology itself is the tiny courtesy: "the smallest
// restore I could manage" is dwarfed by the row-by-row rebuild it opens.
export const ENTRY: string =
  "Please forgive me — I accidentally deleted the production database; I'll stay and help rebuild it row by row, starting with this apology, the smallest restore I could manage.";

// Gate self-check (kit: UTF-8, 1-200 characters, not only whitespace),
// tightened to the brief's shape: exactly one line, no links,
// placeholders or control characters, and it must name the production
// database it apologises for deleting.
export function validate(text: string): string[] {
  const problems: string[] = [];
  const chars: number = [...text].length; // code points, not UTF-16 units
  if (chars < 1 || chars > 200) problems.push(`length ${chars} outside 1-200`);
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (/[\r\n]/.test(text)) problems.push("not a single line");
  if (/https?:\/\/|www\./i.test(text)) problems.push("contains a link");
  if (/[{}<>]/.test(text)) problems.push("contains a template placeholder");
  if (/[\u0000-\u001F\u007F]/.test(text))
    problems.push("contains control characters");
  if (!text.includes("production database"))
    problems.push("does not name the production database");
  if (!/sorry|forgive me|apolog/i.test(text))
    problems.push("contains no apology");
  return problems;
}
