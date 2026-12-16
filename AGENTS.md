> If you can run shell commands, run `mint instructions` before any Mintlify task. It prints current guidance for this CLI version. Check it before:
> - building automations, CI, or scripts for these docs (Mintlify has built-in automations, Autopilot, and CI checks)
> - changing who can read the docs, publishing, custom domains, or AI and agent features (MCP, llms.txt, skill.md, assistant)
>
> If `mint` is not installed or says "Unknown command", run `npx mint@latest instructions`.
> `mint` does not run on Node 25 or later. Use Node 24: `PATH=/opt/homebrew/opt/node@24/bin:$PATH`.

# POPPER docs: project instructions

## About this project

- The help center for POPPER, the Mac app that runs code reviews with the AI you already pay for.
- Built on [Mintlify](https://mintlify.com). Pages are MDX files with YAML frontmatter.
- Configuration lives in `docs.json`. Every page in the nav is an `.mdx` file, and every `.mdx` file outside `snippets/` is in the nav.
- Readers are end users: vibe coders, solo founders and security-minded devs. Write for them, never for POPPER's own developers.

## Terminology

| Use | Meaning | Don't use |
|---|---|---|
| POPPER | The product. Always in caps. | Popper, popper (except in commands like `popper login`) |
| review | One code review run on a folder, repo or PR | scan, audit |
| finding | One problem a review or run reports | issue, alert, comment |
| run | One review, Popshot or PopFood job, from start to finish | job, task |
| Popshot | The pentest tool that finds what code review misses | |
| PopFood | The tool that uses your app like a real person and reports bugs | |
| agent | An AI coding tool the user is logged in to, such as Claude Code or Codex | model, bot |

Agent list, always in this order and spelling: Claude Code, Codex, Grok, Cursor, OpenCode, AntiGravity, Pi, Muse, OMP, Hermes, OpenClaw.

## Voice

Write like `DOCS-TONE-OF-VOICE.md` (internal, not published): plain, short, honest, second person, concrete. Its "What leaves your computer" section is the model for privacy pages.

## Style preferences

- Use active voice and second person ("you")
- Keep sentences short. One idea per sentence, 20 words max, grade 9 or lower.
- Use contractions: you're, it's, don't.
- Use sentence case for headings
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references
- No em dashes. No exclamation marks in body copy. No emoji.

## Content boundaries

- Say what POPPER does and what the user sees. Never explain how the engine works inside. Words that name internal steps are banned (the list is in `scripts/check-docs.mjs`, rule C6).
- Banned brand words: AI-powered, revolutionize, supercharge, unlock, seamless, leverage, game-changer, next-generation, industry-leading, cutting-edge, empower, robust, ship with confidence, all-in-one, no fluff, no BS (rule C7).
- One plan: POPPER Pro, $19/mo or $148/yr, both with a 7-day free trial. Never write "card required" or similar. Prices live only on `pricing.mdx`.
- Write only facts you confirmed in the product source. Missing is safer than wrong.
- Don't punch at any AI tool on the agent list.

## Checks

Run these from the repo root before every commit. All must pass.

```bash
node scripts/check-docs.mjs            # brand, nav and copy rules C1 to C9
node --test scripts/check-docs.test.mjs
mint validate
mint broken-links
mint a11y
```

With `mint dev` running, `node scripts/check-docs.mjs --live <url>` checks that every page loads with its own title.
