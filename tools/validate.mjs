import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "js", "data");
const files = [
  "sections.js", "foundations.js", "sequential.js", "c.js",
  "c-control.js", "c-loops.js", "c-arrays.js",
  "selective.js", "flowcharts.js", "loops.js", "arrays1d.js", "arrays2d.js",
  "revision.js", "bonus.js",
  "python-basics.js", "python-operators.js", "python-collections.js", "python-functions.js"
];

const context = { window: {} };
vm.createContext(context);
for (const file of files) {
  const full = path.join(dataDir, file);
  vm.runInContext(fs.readFileSync(full, "utf8"), context, { filename: file });
}

const sections = context.window.SECTIONS || [];
const bank = context.window.EXERCISES || {};
const errors = [];
const warnings = [];
const ids = new Set();
const prompts = new Map();

const EXPECTED = {
  foundations: 28, sequential: 28, c: 24, "c-control": 14, "c-loops": 16,
  "c-arrays": 14, selective: 32, flowcharts: 14, loops: 40, arrays1d: 28,
  arrays2d: 18, revision: 14, bonus: 10,
  "python-basics": 24, "python-operators": 30, "python-collections": 32, "python-functions": 27
};
const TYPES = new Set(["mcq", "short", "written", "code"]);

function fail(message) { errors.push(message); }
function warn(message) { warnings.push(message); }
function text(value) {
  return String(value == null ? "" : value).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

if (sections.length !== 17) fail(`expected 17 sections, found ${sections.length}`);
const sectionIds = new Set();
for (const section of sections) {
  if (!section.id || sectionIds.has(section.id)) fail(`bad or duplicate section id: ${section.id}`);
  sectionIds.add(section.id);
  for (const key of ["num", "title", "short", "desc"]) {
    if (!section[key]) fail(`section ${section.id}: missing ${key}`);
  }
  if (!Array.isArray(section.keyIdeas) || section.keyIdeas.length < 3) {
    fail(`section ${section.id}: needs at least 3 key ideas`);
  }
}

let total = 0;
const counts = {};
const typeCounts = { mcq: 0, short: 0, written: 0, code: 0 };

for (const section of sections) {
  const list = bank[section.id];
  if (!Array.isArray(list)) { fail(`section ${section.id}: missing exercise array`); continue; }
  counts[section.id] = list.length;
  if (EXPECTED[section.id] && list.length !== EXPECTED[section.id]) {
    fail(`section ${section.id}: expected ${EXPECTED[section.id]} exercises, found ${list.length}`);
  }
  total += list.length;

  for (const ex of list) {
    const where = ex.id || "(no id)";
    for (const key of ["id", "topic", "type", "level", "prompt", "source"]) {
      if (ex[key] === undefined || ex[key] === "") fail(`${where}: missing ${key}`);
    }
    if (ex.section !== section.id) fail(`${where}: section ${ex.section} does not match ${section.id}`);
    if (ids.has(ex.id)) fail(`${where}: duplicate id`);
    ids.add(ex.id);
    if (!TYPES.has(ex.type)) fail(`${where}: invalid type ${ex.type}`);
    if (![1, 2, 3].includes(ex.level)) fail(`${where}: level must be 1-3`);
    if (!Array.isArray(ex.hints) || ex.hints.length < 2) fail(`${where}: needs 2 hints`);
    if (!Array.isArray(ex.solution) || ex.solution.length < 2) fail(`${where}: needs at least 2 solution steps`);

    const promptKey = text(ex.prompt).toLowerCase();
    if (prompts.has(promptKey)) fail(`${where}: duplicate prompt with ${prompts.get(promptKey)}`);
    prompts.set(promptKey, ex.id);

    if (ex.type === "mcq") {
      if (!Array.isArray(ex.options) || ex.options.length < 3 || ex.options.length > 4) {
        fail(`${where}: MCQ needs 3-4 options`);
      }
      if (!Number.isInteger(ex.answer) || ex.answer < 0 || ex.answer >= (ex.options || []).length) {
        fail(`${where}: MCQ answer index out of range`);
      }
      if (ex.why && (!Array.isArray(ex.why) || ex.why.length !== ex.options.length)) {
        fail(`${where}: why[] must match options length`);
      }
      if (!ex.explanation) warn(`${where}: no explanation`);
    } else if (ex.type === "short") {
      if (!Array.isArray(ex.accept) || ex.accept.length === 0) fail(`${where}: short answer needs accept[]`);
    } else {
      if (!ex.modelAnswer) fail(`${where}: ${ex.type} needs modelAnswer`);
      if (!Array.isArray(ex.rubric) || ex.rubric.length < 3) fail(`${where}: ${ex.type} needs 3+ rubric points`);
      if (!ex.modelLang) fail(`${where}: ${ex.type} needs modelLang`);
    }
    typeCounts[ex.type] += 1;
  }
}

for (const id of Object.keys(bank)) {
  if (!sectionIds.has(id)) fail(`exercise array for unknown section: ${id}`);
}

// Coverage manifest: every entry must reference real ids, and every exercise must be covered.
const coveragePath = path.join(root, "content", "coverage.json");
if (!fs.existsSync(coveragePath)) {
  fail("content/coverage.json is missing");
} else {
  const coverage = JSON.parse(fs.readFileSync(coveragePath, "utf8"));
  const covered = new Set();
  const coveredSections = new Set();
  for (const entry of coverage) {
    if (!sectionIds.has(entry.section)) fail(`coverage: unknown section ${entry.section}`);
    coveredSections.add(entry.section);
    if (!Array.isArray(entry.ids) || entry.ids.length === 0) fail(`coverage: ${entry.source} has no ids`);
    for (const id of entry.ids || []) {
      if (!ids.has(id)) fail(`coverage: unknown exercise ${id} in "${entry.source}"`);
      covered.add(id);
    }
  }
  for (const section of sections) {
    if (!coveredSections.has(section.id)) fail(`coverage: no entry for section ${section.id}`);
  }
  for (const id of ids) {
    if (!covered.has(id)) fail(`coverage: exercise ${id} is not in the manifest`);
  }
}

// Computational checks run in Python against a temporary JSON export.
fs.writeFileSync(path.join(root, "tools", ".exercises.json"), JSON.stringify(bank));
let verifyOut = "";
try {
  verifyOut = execFileSync("python", ["-I", path.join(root, "tools", "verify_answers.py")], {
    encoding: "utf8",
    timeout: 60000
  });
} catch (error) {
  const out = (error.stdout || "") + (error.stderr || "");
  fail(`verify_answers.py failed:\n${out.trim()}`);
}

console.log("Sections:");
for (const section of sections) {
  console.log(`  ${section.num.padEnd(4)} ${section.title.padEnd(24)} ${String(counts[section.id] || 0).padStart(3)}`);
}
console.log(`\nTotal exercises: ${total}`);
console.log(`Types: ${typeCounts.mcq} MCQ · ${typeCounts.short} short · ${typeCounts.written} written · ${typeCounts.code} code`);
if (verifyOut.trim()) console.log("\n" + verifyOut.trim());

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("\nAll schema, coverage and computational checks passed.");
