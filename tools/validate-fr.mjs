/* Checks the French exercise bank against the English one. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "js", "data");
const frDir = path.join(dataDir, "fr");

const enFiles = [
  "sections.js", "foundations.js", "sequential.js", "c.js",
  "c-control.js", "c-loops.js", "c-arrays.js",
  "selective.js", "flowcharts.js", "loops.js", "arrays1d.js", "arrays2d.js",
  "revision.js", "bonus.js",
  "python-basics.js", "python-operators.js", "python-collections.js", "python-functions.js"
];
const frFiles = [
  "topics.js", "sections.js", "foundations.js", "sequential.js", "c.js",
  "c-control.js", "c-loops.js", "c-arrays.js", "selective.js", "flowcharts.js",
  "loops.js", "arrays1d.js", "arrays2d.js", "revision.js", "bonus.js",
  "python-basics.js", "python-operators.js", "python-collections.js", "python-functions.js"
];

const context = { window: {} };
vm.createContext(context);
for (const file of enFiles) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, file), "utf8"), context, { filename: file });
}
for (const file of frFiles) {
  vm.runInContext(fs.readFileSync(path.join(frDir, file), "utf8"), context, { filename: file });
}

const { EXERCISES, SECTIONS, SECTIONS_FR, FR_EXERCISES, TOPIC_FR } = context.window;
const errors = [];
const warnings = [];

const enIds = new Set();
for (const section of Object.keys(EXERCISES)) {
  for (const ex of EXERCISES[section]) enIds.add(ex.id);
}
const frIds = new Set(Object.keys(FR_EXERCISES));

for (const id of enIds) if (!frIds.has(id)) errors.push(`missing French entry: ${id}`);
for (const id of frIds) if (!enIds.has(id)) errors.push(`orphan French entry: ${id}`);

function tagsBalanced(value, where) {
  const html = String(value == null ? "" : value);
  for (const tag of ["strong", "em", "code"]) {
    const open = (html.match(new RegExp(`<${tag}(\\s[^>]*)?>`, "g")) || []).length;
    const close = (html.match(new RegExp(`</${tag}>`, "g")) || []).length;
    if (open !== close) errors.push(`${where}: unbalanced <${tag}> (${open} open, ${close} close)`);
  }
}

for (const section of Object.keys(EXERCISES)) {
  for (const ex of EXERCISES[section]) {
    const fr = FR_EXERCISES[ex.id];
    if (!fr) continue;
    const where = ex.id;

    if (!fr.prompt) errors.push(`${where}: no French prompt`);
    if (!Array.isArray(fr.hints) || !fr.hints.length) errors.push(`${where}: no French hints`);
    if (!Array.isArray(fr.solution) || !fr.solution.length) errors.push(`${where}: no French solution`);
    if (fr.hints && fr.hints.length !== (ex.hints || []).length) warnings.push(`${where}: hint count ${fr.hints.length} vs ${(ex.hints || []).length}`);

    tagsBalanced(fr.prompt, `${where} prompt`);
    (fr.options || []).forEach((o, i) => tagsBalanced(o, `${where} option ${i}`));
    (fr.why || []).forEach((w, i) => tagsBalanced(w, `${where} why ${i}`));
    (fr.hints || []).forEach((h, i) => tagsBalanced(h, `${where} hint ${i}`));
    (fr.solution || []).forEach((s, i) => tagsBalanced(s, `${where} solution ${i}`));
    (fr.rubric || []).forEach((r, i) => tagsBalanced(r, `${where} rubric ${i}`));

    if (ex.type === "mcq") {
      if (!Array.isArray(fr.options)) errors.push(`${where}: mcq without French options`);
      else if (fr.options.length !== ex.options.length) errors.push(`${where}: ${fr.options.length} options vs ${ex.options.length}`);
      if (!Array.isArray(fr.why)) errors.push(`${where}: mcq without French why`);
      else if (fr.why.length !== (ex.why || []).length) errors.push(`${where}: ${fr.why.length} why vs ${(ex.why || []).length}`);
      if (fr.answer != null && fr.answer !== ex.answer) errors.push(`${where}: French answer index ${fr.answer} vs ${ex.answer}`);
    }

    if (ex.type === "short") {
      if (!fr.accept && !ex.accept) errors.push(`${where}: short without accepted answers`);
      if (fr.accept && !Array.isArray(fr.accept)) errors.push(`${where}: accept is not an array`);
    }

    if (ex.type === "written" || ex.type === "code") {
      if (!fr.modelAnswer) errors.push(`${where}: no French model answer`);
      if (!Array.isArray(fr.rubric) || !fr.rubric.length) errors.push(`${where}: no French rubric`);
      else if (fr.rubric.length !== (ex.rubric || []).length) warnings.push(`${where}: rubric count ${fr.rubric.length} vs ${(ex.rubric || []).length}`);
    }
  }
}

for (const section of SECTIONS) {
  const fr = SECTIONS_FR && SECTIONS_FR[section.id];
  if (!fr) { errors.push(`section ${section.id}: no French metadata`); continue; }
  for (const key of ["title", "short", "desc"]) if (!fr[key]) errors.push(`section ${section.id}: missing French ${key}`);
  if (!Array.isArray(fr.keyIdeas) || fr.keyIdeas.length !== section.keyIdeas.length) {
    errors.push(`section ${section.id}: French keyIdeas length mismatch`);
  }
  (fr.keyIdeas || []).forEach((idea, i) => tagsBalanced(idea, `section ${section.id} idea ${i}`));
}

const topics = new Set();
for (const section of Object.keys(EXERCISES)) {
  for (const ex of EXERCISES[section]) if (ex.topic) topics.add(ex.topic);
}
for (const topic of topics) if (!TOPIC_FR || !TOPIC_FR[topic]) warnings.push(`topic without French label: ${topic}`);

console.log(`English entries: ${enIds.size} · French entries: ${frIds.size}`);
console.log(`Sections: ${SECTIONS.length} · topics: ${topics.size}`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log("  - " + w);
}
if (errors.length) {
  console.log(`\nErrors (${errors.length}):`);
  for (const e of errors) console.log("  - " + e);
  process.exitCode = 1;
} else {
  console.log("\nFrench bank OK.");
}
