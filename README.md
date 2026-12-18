[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/aurorabelle788/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88-v1/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/aurorabelle788/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88-v1/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint: One Program, Perfect Output

Entry for the make.fun bounty
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` (Node.js 22, standard library only) writes the judged program
to `/output/entry.txt` (or `$OUTPUT_PATH` when set). That program reads a
JSON array of records from stdin, keeps the first record for each `id`,
sorts the survivors by ascending numeric `id`, and writes the resulting
JSON array to stdout with every field preserved.

## Approach

- **First record wins, in one pass:** records are indexed in a `Map`
  keyed by `id`, inserting only when the id is unseen, so later
  duplicates carrying different data are dropped and the surviving
  record objects pass through untouched (all fields, original order).
- **Numeric sort without precision risk:** ids are compared directly
  (`<` / `>`) rather than by subtraction, so negative and large
  safe-integer ids order numerically, never as strings.
- **No needless work:** O(n) indexing plus one sort of the survivors;
  empty input array yields `[]`; output is exactly the JSON array.

## Run

```sh
node main.ts            # writes /output/entry.txt
echo '[{"id":2,"a":1},{"id":-1},{"id":2,"a":9}]' | node --input-type=module -e "$(cat /output/entry.txt)"
# [{"id":-1},{"id":2,"a":1}]
```

## License

MIT — see `LICENSE`.
