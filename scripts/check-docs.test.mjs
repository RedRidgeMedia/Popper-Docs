import assert from "node:assert/strict";
import { test } from "node:test";
import { checkConfig, checkNav, checkProse, toProse } from "./check-docs.mjs";

const ids = (failures) => failures.map((f) => f.id);

test("prose strips code spans", () => {
  assert.deepEqual(checkProse("Run `popper lanes` now.", "a.mdx"), []);
});

test("prose strips fenced code, JSX and URLs but keeps line numbers", () => {
  const text = "---\ntitle: \"Hi\"\nicon: \"x\"\n---\n```bash\necho hunters!\n```\n<Card href=\"https://x.dev/lanes\" />\nOur hunters look.\n";
  const prose = toProse(text);
  assert.equal(prose.split("\n").length, text.split("\n").length);
  assert.deepEqual(checkProse(text, "a.mdx").map((f) => f.where), ["a.mdx:9"]);
});

test("frontmatter title and JSX title attributes count as prose", () => {
  assert.deepEqual(ids(checkProse('---\ntitle: "Seamless setup"\n---\n', "a.mdx")), ["C7"]);
  assert.deepEqual(ids(checkProse('<Card title="Meet the hunters" href="/x" />', "a.mdx")), ["C6"]);
});

test("C6 flags hunters", () => {
  assert.deepEqual(ids(checkProse("Our hunters look.", "a.mdx")), ["C6"]);
});

test("C6 flags Automation internals", () => {
  assert.deepEqual(ids(checkProse("The relay sends it to your Mac.", "a.mdx")), ["C6"]);
});

test("C7 flags seamless", () => {
  assert.deepEqual(ids(checkProse("It works seamlessly.", "a.mdx")), ["C7"]);
  assert.deepEqual(ids(checkProse("This is AI-powered.", "a.mdx")), ["C7"]);
});

test("C8 flags em dash and Done!", () => {
  assert.deepEqual(ids(checkProse("Fast — and local.", "a.mdx")), ["C8"]);
  assert.deepEqual(ids(checkProse("Done!", "a.mdx")), ["C8"]);
  assert.deepEqual(checkProse("![Logo](/logo.svg)", "a.mdx"), []);
});

test("C9 flags Codex before Claude Code and passes D6 order", () => {
  assert.deepEqual(ids(checkProse("Use Codex, Claude Code or Grok.", "a.mdx")), ["C9"]);
  assert.deepEqual(checkProse("Use Claude Code, Codex, Grok, Cursor or OpenCode.", "a.mdx"), []);
  assert.deepEqual(checkProse("Use Codex or Claude Code.", "a.mdx"), []);
});

test("checkNav flags missing pages, missing frontmatter and orphans", () => {
  const docs = { navigation: { tabs: [{ tab: "Guides", groups: [{ group: "G", pages: ["index", "missing"] }] }] } };
  const files = {
    "index.mdx": '---\ntitle: "Intro"\ndescription: "D"\n---\n',
    "orphan.mdx": "",
    "snippets/x.mdx": "",
  };
  const where = checkNav(docs, files).map((f) => `${f.id} ${f.where}`);
  assert.deepEqual(where, ["C4 index.mdx:1", "C4 docs.json:1", "C5 orphan.mdx:1"]);
});

test("checkConfig passes the brand colors", () => {
  const docs = { name: "POPPER", colors: { primary: "#186CFF", dark: "#4C8DFF" } };
  assert.deepEqual(checkConfig(docs, "{}", { "favicon.svg": "#4C8DFF" }), []);
});

test("checkConfig flags starter name, color, text and logos", () => {
  const docs = { name: "Mintlify Starter Kit", colors: { primary: "#16A34A" } };
  const text = '{\n  "$schema": "https://mintlify.com/docs.json",\n  "name": "Mintlify Starter Kit"\n}';
  const failures = checkConfig(docs, text, { "favicon.svg": null, "logo/dark.svg": "<svg fill='#4c8dff'/>" });
  assert.deepEqual(ids(failures), ["C1", "C1", "C1", "C2", "C3"]);
});
