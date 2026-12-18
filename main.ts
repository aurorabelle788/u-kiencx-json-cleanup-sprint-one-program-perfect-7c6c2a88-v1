import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The judged text: a Node.js 22 program (standard library only) that
// reads a JSON array of records from stdin, keeps the first record
// for each id, sorts by ascending numeric id, and writes the result
// to stdout with every field preserved.
const program = `import { readFileSync } from "node:fs";

// First record wins: one pass indexes records by id, and later
// duplicates, which may carry different data, are ignored.
const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids directly rather than subtracting, so negative and
// large safe-integer ids order numerically with no precision risk.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);
process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

// The gate accepts 1-1000 characters; fail loudly rather than
// silently shipping an entry the judge would never see.
if (program.length < 1 || program.length > 1000) {
  throw new Error(`entry is ${program.length} characters, outside 1-1000`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, program, "utf8");
