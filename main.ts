// SPDX-License-Identifier: MIT
// Funniest Robot Vacuum Dating Bio — the entry writes one line: the bio
// a robot vacuum cleaner would post about itself on a dating app.
//
// Gen-3 defense champion: "I have commitment issues: I commit to one room,
// then the next, then I die under the sofa — and my dock has already moved
// on." Four beats in one line — a three-beat escalation (room, room, die
// under the sofa) with an em-dash turn that reframes the charging dock as
// the ex who moved on — against the Gen-2 height joke's single subversion.
// Mean game score 0.90 vs the live entry (margin 4 in both slot orders).
// 124 characters, inside the 1-160 gate. The em dash is the turn; everything
// before it is the setup, everything after it is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "I have commitment issues: I commit to one room, then the next, then I die under the sofa — and my dock has already moved on.";

// The gate refuses anything outside 1–160 characters, anything that is
// only whitespace, or anything spanning more than one line — fail loudly
// here instead of shipping a dead entry.
if (
  BIO.length < 1 ||
  BIO.length > 160 ||
  !/\S/.test(BIO) ||
  BIO.includes("\n")
) {
  throw new Error(`entry bio fails the 1-160 char gate: ${BIO.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
