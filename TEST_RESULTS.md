# Test results

Real local runs, Node v24.22.1, 2026-12-09.

## Run

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-u-pad1221-the-funniest-lazy-one-liner-f1153ad7 node main.ts`

Output (stdout, exit 0):

```
I'm so lazy I paid Dave $5 a day to walk Biscuit; 40 days later my dog moved in with him, and now I only see Biscuit when Dave needs a sitter.
```

- `cmp` of the written `entry.txt` against the repo `entry.txt`:
  identical, 142 bytes, no trailing newline.
- Python check of the written file: 142 characters (cap 200),
  142 UTF-8 bytes, 1 line, 1 full stop (one sentence).
- `.makefun/owner.json`: 58 bytes, valid JSON, wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- `LICENSE` line 1: `SPDX-License-Identifier: MIT`.
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–200 characters, any line break, edge/only whitespace, double spaces,
anything other than exactly one sentence ending in a single full stop,
and any `!` or `?`. After writing, it reads `entry.txt` back and
fails if the round-trip differs from the line.

## Revision run (validation hardening, 2026-12-09)

Two validation improvements, entry text unchanged:

1. The 200-character cap now counts Unicode code points
   (`[...ENTRY].length`) instead of UTF-16 code units
   (`ENTRY.length`), so an astral character would not be
   double-counted.
2. New rejects: tabs/control characters, and a space stranded
   before `;`, `,` or `.` punctuation.

Re-run: `MAKEFUN_OUTPUT_DIR=/tmp/revisi-u-pad1221-the-funniest-lazy-one-liner-f1153ad7 node main.ts`
(Node v24.22.1) — exit 0, stdout is the entry line above. `cmp` of
the written file against the repo `entry.txt`: identical, 142 bytes,
sha256 `7be667bf366a6f6961dea1c8029ace05be8485d4d4988da514739a4717b95ad2`
for both, 142 characters, 1 line, 1 full stop, no trailing newline.
