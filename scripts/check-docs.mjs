#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const SKIP_DIRS = new Set([".git", ".omc", "node_modules", ".mintlify"]);
const BRAND_BLUE = "#4c8dff";
// Same hue as BRAND_BLUE, the lightest that reaches 4.5:1 on white, so `mint a11y` passes in light mode.
const LIGHT_MODE_BLUE = "#186cff";

// Kept identical to the POPPER app's own user-copy test, so docs and app ban the same words.
const banned =
  /\b(jury|juries|lens|lenses|ballots?|quorum|repanel|red ?team|redteam|batter(?:y|ies)|hunters?|rubric|checklists?|best[- ]practices?|rule files?|team rules?|popper-rules|alibaba|kodus|agent-call budget|sweeps?|tiers?|lanes?)\b/i;
const automationBanned =
  /\b(relays?|rings?|ringing|rung|receivers?|leases?|sockets?|doorbells?|heartbeats?|claim(?:s|ed)?|drain(?:s|ed)?|presence)\b/i;

// The brand voice's banned words. A trailing \w* also catches inflections (unlocks, leveraged).
const BRAND_BANNED = [
  "AI-powered", "revolutionize", "supercharge", "unlock", "seamless", "leverage",
  "game-changer", "next-generation", "industry-leading", "cutting-edge", "empower",
  "robust", "ship with confidence", "all-in-one", "no fluff", "no BS",
];
const brandBanned = new RegExp(
  `(?<![\\w-])(${BRAND_BANNED.map((w) => w.replace(/[-\s]/g, "[-\\s]")).join("|")})\\w*`,
  "i",
);

// The brand voice's agent order.
export const AGENT_ORDER = [
  "Claude Code", "Codex", "Grok", "Cursor", "OpenCode", "AntiGravity",
  "Pi", "Muse", "OMP", "Hermes", "OpenClaw",
];

const STARTER = /mintlify|#16a34a|#07c983|#15803d/i;

const blankKeepingLines = (s) => s.replace(/[^\n]/g, " ");

export function parseFrontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!m) return { data: {}, end: 0, raw: "" };
  const data = {};
  for (const line of m[1].split("\n")) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (kv) data[kv[1]] = kv[2].trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  return { data, end: m[0].length, raw: m[0] };
}

/**
 * The words a reader sees, with line numbers kept. Removes code, URLs, comments
 * and JSX tags. Keeps frontmatter title/description and JSX title attributes,
 * because readers see those too.
 */
export function toProse(text) {
  const fm = parseFrontmatter(text);
  const fmLines = fm.raw.split("\n").map((line) =>
    /^(title|description):/.test(line) ? line.replace(/^(title|description):\s*/, "") : "",
  );
  let body = fm.raw ? fmLines.join("\n") + text.slice(fm.end) : text;
  body = body
    .replace(/^(\s*)(```|~~~)[\s\S]*?^\s*\2[^\n]*$/gm, blankKeepingLines)
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, blankKeepingLines)
    .replace(/`[^`\n]*`/g, " ")
    .replace(/<\/?[A-Za-z][\w.]*(?:\s[^>]*)?\/?>/g, (tag) => {
      const title = /\stitle=(["'])(.*?)\1/.exec(tag)?.[2] ?? "";
      return ` ${title} ${tag.replace(/[^\n]/g, "")}`;
    })
    .replace(/\]\([^)\s]*\)/g, "]")
    .replace(/https?:\/\/\S+/g, " ");
  return body;
}

function agentPositions(line) {
  const found = [];
  AGENT_ORDER.forEach((name, rank) => {
    const m = new RegExp(`(?<![\\w-])${name}(?![\\w-])`).exec(line);
    if (m) found.push({ rank, at: m.index });
  });
  return found.sort((a, b) => a.at - b.at);
}

export function checkProse(text, file) {
  const failures = [];
  const fail = (id, n, msg) => failures.push({ id, where: `${file}:${n}`, msg });
  toProse(text).split("\n").forEach((line, i) => {
    const n = i + 1;
    for (const [id, re] of [["C6", banned], ["C6", automationBanned], ["C7", brandBanned]]) {
      const m = re.exec(line);
      if (m) fail(id, n, `"${m[0]}"`);
    }
    if (line.includes("—")) fail("C8", n, "em dash");
    if (/!(?=["')\]*_]*(\s|$))/.test(line)) fail("C8", n, "exclamation mark");
    const agents = agentPositions(line);
    if (agents.length >= 3 && agents.some((a, k) => k > 0 && a.rank < agents[k - 1].rank)) {
      fail("C9", n, `agents out of order: ${agents.map((a) => AGENT_ORDER[a.rank]).join(", ")}`);
    }
  });
  return failures;
}

export function navPages(docsJson) {
  const pages = [];
  const walk = (node) => {
    if (typeof node === "string") pages.push(node);
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === "object") {
      for (const key of ["pages", "groups", "tabs", "anchors", "dropdowns", "versions", "languages"]) {
        if (key in node) walk(node[key]);
      }
    }
  };
  walk(docsJson.navigation ?? {});
  return pages;
}

export function checkNav(docsJson, files) {
  const failures = [];
  const pages = navPages(docsJson);
  for (const p of pages) {
    const file = `${p}.mdx`;
    if (!(file in files)) {
      failures.push({ id: "C4", where: "docs.json:1", msg: `nav page "${p}" has no ${file}` });
      continue;
    }
    const { data } = parseFrontmatter(files[file]);
    for (const key of ["title", "description", "icon"]) {
      if (!data[key]) failures.push({ id: "C4", where: `${file}:1`, msg: `frontmatter has no ${key}` });
    }
  }
  const inNav = new Set(pages.map((p) => `${p}.mdx`));
  for (const file of Object.keys(files)) {
    if (!file.startsWith("snippets/") && !inNav.has(file)) {
      failures.push({ id: "C5", where: `${file}:1`, msg: "page is not in the nav" });
    }
  }
  return failures;
}

export function checkConfig(docsJson, docsJsonText, assets) {
  const failures = [];
  if (docsJson.name !== "POPPER") failures.push({ id: "C1", where: "docs.json:1", msg: `name is "${docsJson.name}"` });
  for (const [key, want] of [["primary", LIGHT_MODE_BLUE], ["dark", BRAND_BLUE]]) {
    if (docsJson.colors?.[key]?.toLowerCase() !== want) {
      failures.push({ id: "C1", where: "docs.json:1", msg: `colors.${key} is "${docsJson.colors?.[key]}"` });
    }
  }
  docsJsonText.split("\n").forEach((line, i) => {
    if (!/"\$schema"/.test(line) && STARTER.test(line)) {
      failures.push({ id: "C2", where: `docs.json:${i + 1}`, msg: line.trim() });
    }
  });
  for (const [path, text] of Object.entries(assets)) {
    if (text === null) failures.push({ id: "C3", where: `${path}:1`, msg: "file missing" });
    else if (!text.toLowerCase().includes(BRAND_BLUE)) failures.push({ id: "C3", where: `${path}:1`, msg: "no #4C8DFF" });
  }
  return failures;
}

export function checkStarterText(text, file) {
  return text.split("\n").flatMap((line, i) =>
    STARTER.test(line) ? [{ id: "C2", where: `${file}:${i + 1}`, msg: line.trim().slice(0, 80) }] : [],
  );
}

function mdxFiles(dir = ROOT) {
  return readdirSync(dir).flatMap((name) => {
    if (SKIP_DIRS.has(name)) return [];
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return mdxFiles(path);
    return name.endsWith(".mdx") ? [relative(ROOT, path)] : [];
  });
}

const readOrNull = (path) => (existsSync(join(ROOT, path)) ? readFileSync(join(ROOT, path), "utf8") : null);

function loadSite() {
  const docsJsonText = readFileSync(join(ROOT, "docs.json"), "utf8");
  const files = Object.fromEntries(mdxFiles().map((f) => [f, readFileSync(join(ROOT, f), "utf8")]));
  return { docsJson: JSON.parse(docsJsonText), docsJsonText, files };
}

function staticCheck() {
  const { docsJson, docsJsonText, files } = loadSite();
  const assets = Object.fromEntries(["logo/light.svg", "logo/dark.svg", "favicon.svg"].map((p) => [p, readOrNull(p)]));
  return [
    ...checkConfig(docsJson, docsJsonText, assets),
    ...checkNav(docsJson, files),
    ...Object.entries(files).flatMap(([f, t]) => [...checkStarterText(t, f), ...checkProse(t, f)]),
  ];
}

const decodeEntities = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function liveCheck(baseUrl) {
  const { docsJson, files } = loadSite();
  const base = baseUrl.replace(/\/$/, "");
  const pages = navPages(docsJson);
  let failures = 0;
  for (const p of pages) {
    const url = p === "index" ? `${base}/` : `${base}/${p}`;
    const want = parseFrontmatter(files[`${p}.mdx`] ?? "").data.title ?? "";
    try {
      const res = await fetch(url);
      const html = await res.text();
      const title = decodeEntities(/<title[^>]*>([^<]*)<\/title>/i.exec(html)?.[1] ?? "");
      if (res.status !== 200) {
        failures++;
        console.log(`FAIL R7 ${p} status ${res.status}`);
      } else if (!want || !title.startsWith(want)) {
        failures++;
        console.log(`FAIL R7 ${p} title "${title}" does not start with "${want}"`);
      }
    } catch (err) {
      failures++;
      console.log(`FAIL R7 ${p} ${err.message}`);
    }
  }
  console.log(`check-docs live: ${pages.length - failures} pages ok, ${failures} failures`);
  return failures;
}

async function main(argv) {
  const live = argv.indexOf("--live");
  if (live !== -1) {
    if (!argv[live + 1]) {
      console.log("usage: node scripts/check-docs.mjs --live <baseUrl>");
      return 1;
    }
    return (await liveCheck(argv[live + 1])) > 0 ? 1 : 0;
  }
  const failures = staticCheck();
  for (const f of failures) console.log(`FAIL ${f.id} ${f.where} ${f.msg}`);
  console.log(`check-docs: ${failures.length} failures`);
  return failures.length > 0 ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = await main(process.argv.slice(2));
}
