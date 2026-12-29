import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
const data = readFileSync(join(inputDir, name));

// Split into lines at LF bytes only, preserving every other byte exactly.
// A trailing LF ends the last line and does not start another one; a final
// line without LF is still a line.
const lines = [];
let start = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    lines.push(data.subarray(start, i));
    start = i + 1;
  }
}
if (start < data.length) {
  lines.push(data.subarray(start));
}

const parts = [];
for (let i = lines.length - 1; i >= 0; i--) {
  parts.push(lines[i]);
  parts.push(Buffer.from([10]));
}
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), Buffer.concat(parts));
