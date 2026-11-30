# POPPER docs

The help center for POPPER. POPPER reviews your code on your Mac with the AI you already pay for. It flags real bugs with low noise, each with proof and a fix.

The site is built with [Mintlify](https://mintlify.com). Pages are `.mdx` files. The menu, colors and logo live in `docs.json`.

## Preview

Use Node 24. The `mint` CLI does not run on Node 25 or later.

```bash
npm i -g mint
PATH=/opt/homebrew/opt/node@24/bin:$PATH mint dev
```

Open the URL `mint dev` prints.

## Check

Run these from the repo root. Each must pass before you commit.

```bash
node scripts/check-docs.mjs             # brand, menu and copy rules
node --test scripts/check-docs.test.mjs # tests for the checker
mint validate
mint broken-links
mint a11y
```

With `mint dev` running, check that every page loads:

```bash
node scripts/check-docs.mjs --live http://localhost:3000
```

Writing rules are in `AGENTS.md`.

## Publish

A push to the default branch deploys the site.
