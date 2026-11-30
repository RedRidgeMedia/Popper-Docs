# Docs claims ledger

Every sentence, table row and command line on the published pages, with its proof.

- Paths are relative to the Popper code repo (`gawblin`), branch `main`, commit `4a0d3c46f`.
- Line numbers were found by a script that matches text on that line.
- "Owner-approved claim" means brand copy the owner approved. It was not checked against code.
- Frontmatter `description` lines are claims too, so they are listed.


## `index.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | POPPER runs code reviews on your Mac with the AI you already pay for. | `apps/desktop/src/client/client.ts:225`; `apps/desktop/src/renderer/features/onboarding/copy.ts:22`; `apps/cli/README.md:7` |
| 7 | POPPER is a Mac app that reviews your code. | `apps/cli/README.md:7`; `apps/desktop/src/renderer/features/onboarding/copy.ts:17`; `brand/BRAND-VOICE.md:52` |
| 7 | It shows you the bugs and how to fix them. | `apps/cli/README.md:7`; `apps/desktop/src/renderer/features/onboarding/copy.ts:17`; `brand/BRAND-VOICE.md:52` |
| 11 | **Unlimited code reviews.** | Owner-approved claim; `brand/BRAND-VOICE.md:45` |
| 11 | Run as many reviews as you like. | Owner-approved claim; `brand/BRAND-VOICE.md:45` |
| 12 | **Uses your existing subscriptions.** | Owner-approved claim; `brand/BRAND-VOICE.md:46`; `brand/BRAND-VOICE.md:46` |
| 12 | Claude Code, Codex, Grok, Cursor, OpenCode, AntiGravity, Pi, Muse, OMP, Hermes, OpenClaw. | Owner-approved claim; `brand/BRAND-VOICE.md:46`; `brand/BRAND-VOICE.md:46` |
| 13 | **Or use your own API keys.** | Owner-approved claim; `brand/BRAND-VOICE.md:47` |
| 13 | Bring a key if you'd rather. | Owner-approved claim; `brand/BRAND-VOICE.md:47` |
| 14 | **Every bug comes with proof.** | Owner-approved claim; `brand/BRAND-VOICE.md:52`; `packages/contracts/src/findings.ts:30` |
| 14 | You also get a 0 to 100 risk score and a fix you can apply. | Owner-approved claim; `brand/BRAND-VOICE.md:52`; `packages/contracts/src/findings.ts:30` |
| 20 | Install POPPER and run one review, step by step. | Link or section intro. No product fact. |
| 23 | Get a review on your pull requests. | Link or section intro. No product fact. |
| 31 | Reviews your code and lists the bugs. | `apps/desktop/src/renderer/features/onboarding/copy.ts:17` |
| 34 | Attacks your code or website to find security holes. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506` |
| 37 | Uses your app like a real person and reports the bugs. | `apps/desktop/src/cli/popfood-commands.ts:352` |
| 45 | Every `popper` command and flag. | Link or section intro. No product fact. |
| 48 | Every tool your coding agent can call. | Link or section intro. No product fact. |

## `quickstart.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | A short lesson that takes you from install to your first finding. | Link or section intro. No product fact. |
| 7 | In this lesson you install POPPER, connect an AI agent, and review one folder. | Link or section intro. No product fact. |
| 11 | You need these: | Link or section intro. No product fact. |
| 13 | A Mac. | `apps/cli/README.md:7` |
| 14 | An AI coding agent, such as Claude Code or Codex. | `apps/desktop/src/renderer/features/onboarding/copy.ts:22` |
| 14 | An API key works too. | `apps/desktop/src/renderer/features/onboarding/copy.ts:22` |
| 15 | A project folder with a change you haven't committed. | `apps/desktop/src/shared/empty-run.ts:157` |
| 21 | POPPER ships as a Mac app in a DMG file. | `apps/cli/README.md:7` |
| 21 | Get it with **Download for Mac**, then open POPPER. | `apps/cli/README.md:7` |
| 24 | The first run shows Welcome, Sign in, About you, Agents and Permissions screens. | `apps/desktop/src/renderer/features/onboarding/contracts.ts:20`; `apps/desktop/src/renderer/features/onboarding/contracts.ts:24`; `apps/desktop/src/renderer/features/onboarding/steps.ts:9`; `apps/desktop/src/renderer/features/onboarding/steps.ts:10` |
| 24 | You can skip steps with buttons such as **Continue without signing in**, **Not now** and **Skip for now**. | `apps/desktop/src/renderer/features/onboarding/contracts.ts:20`; `apps/desktop/src/renderer/features/onboarding/contracts.ts:24`; `apps/desktop/src/renderer/features/onboarding/steps.ts:9`; `apps/desktop/src/renderer/features/onboarding/steps.ts:10` |
| 26 | The Permissions screen is for testing your Mac apps. | `apps/desktop/src/renderer/features/onboarding/copy.ts:187`; `apps/desktop/src/renderer/features/onboarding/copy.ts:192` |
| 26 | You don't need it for this lesson. | `apps/desktop/src/renderer/features/onboarding/copy.ts:187`; `apps/desktop/src/renderer/features/onboarding/copy.ts:192` |
| 29 | Connect your account to use your phone, Automation and your plan on this Mac. | `apps/desktop/src/renderer/features/account/contracts.ts:47`; `apps/desktop/src/renderer/features/account/contracts.ts:64` |
| 29 | Open **Account** and click **Connect**. | `apps/desktop/src/renderer/features/account/contracts.ts:47`; `apps/desktop/src/renderer/features/account/contracts.ts:64` |
| 29 | You sign in with your browser. | `apps/desktop/src/renderer/features/account/contracts.ts:47`; `apps/desktop/src/renderer/features/account/contracts.ts:64` |
| 32 | Open **Settings**, then **Agents**. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:12`; `apps/desktop/src/renderer/features/settings-providers/add-provider.tsx:690` |
| 32 | Click **Add provider** if your agent isn't in the list. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:12`; `apps/desktop/src/renderer/features/settings-providers/add-provider.tsx:690` |
| 34 | An agent shows **Signed in** or **Signed out**. | `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:11`; `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:13`; `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:84` |
| 34 | If it's signed out, sign in inside that agent's own app. | `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:11`; `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:13`; `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:84` |
| 34 | Then choose **Check sign-in**. | `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:11`; `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:13`; `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:84` |
| 37 | Click **New Review** in the sidebar. | `apps/desktop/src/renderer/sidebar.tsx:1828`; `apps/desktop/src/renderer/features/new-review/screen.tsx:521`; `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:652` |
| 37 | Under **Target**, pick **Folder** and choose your project. | `apps/desktop/src/renderer/sidebar.tsx:1828`; `apps/desktop/src/renderer/features/new-review/screen.tsx:521`; `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:652` |
| 37 | You can also drop a folder on the screen. | `apps/desktop/src/renderer/sidebar.tsx:1828`; `apps/desktop/src/renderer/features/new-review/screen.tsx:521`; `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:652` |
| 39 | In a git folder, POPPER reviews your uncommitted changes. | `apps/desktop/src/shared/empty-run.ts:157` |
| 42 | Under **Depth**, pick **Fast**. | `apps/desktop/src/renderer/features/new-review/screen.tsx:661`; `apps/desktop/src/renderer/features/new-review/model.ts:14`; `apps/desktop/src/renderer/features/new-review/model.ts:19`; `apps/desktop/src/renderer/features/new-review/model.ts:24`; `packages/contracts/src/review-level.ts:11` |
| 42 | The other choices are **Standard** and **Thorough**. | `apps/desktop/src/renderer/features/new-review/screen.tsx:661`; `apps/desktop/src/renderer/features/new-review/model.ts:14`; `apps/desktop/src/renderer/features/new-review/model.ts:19`; `apps/desktop/src/renderer/features/new-review/model.ts:24`; `packages/contracts/src/review-level.ts:11` |
| 45 | Under **Agents**, pick a **Review** agent and a **Validate** agent. | `apps/desktop/src/renderer/features/new-review/screen.tsx:704`; `apps/desktop/src/renderer/features/new-review/screen.tsx:788`; `apps/desktop/src/renderer/features/new-review/screen.tsx:834`; `apps/desktop/src/renderer/features/new-review/screen.tsx:779` |
| 45 | If you pick the same one twice, POPPER tells you two different agents catch more. | `apps/desktop/src/renderer/features/new-review/screen.tsx:704`; `apps/desktop/src/renderer/features/new-review/screen.tsx:788`; `apps/desktop/src/renderer/features/new-review/screen.tsx:834`; `apps/desktop/src/renderer/features/new-review/screen.tsx:779` |
| 48 | Click **Start local review**. | `apps/desktop/src/renderer/features/new-review/screen.tsx:1124`; `apps/desktop/src/renderer/features/onboarding/copy.ts:32`; `apps/desktop/src/renderer/features/onboarding/copy.ts:17` |
| 48 | You can watch bugs show up while the review runs. | `apps/desktop/src/renderer/features/new-review/screen.tsx:1124`; `apps/desktop/src/renderer/features/onboarding/copy.ts:32`; `apps/desktop/src/renderer/features/onboarding/copy.ts:17` |
| 48 | Every bug gets checked a second time before you see it. | `apps/desktop/src/renderer/features/new-review/screen.tsx:1124`; `apps/desktop/src/renderer/features/onboarding/copy.ts:32`; `apps/desktop/src/renderer/features/onboarding/copy.ts:17` |
| 51 | Open a finding to see its **Impact**, **How it happens** and **How to fix**. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:166`; `apps/desktop/src/renderer/features/live-findings/checks.tsx:172`; `apps/desktop/src/renderer/features/live-findings/checks.tsx:219`; `apps/desktop/src/renderer/features/onboarding/copy.ts:27` |
| 51 | Reviews only read your code. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:166`; `apps/desktop/src/renderer/features/live-findings/checks.tsx:172`; `apps/desktop/src/renderer/features/live-findings/checks.tsx:219`; `apps/desktop/src/renderer/features/onboarding/copy.ts:27` |
| 51 | A fix comes back as a suggestion you apply. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:166`; `apps/desktop/src/renderer/features/live-findings/checks.tsx:172`; `apps/desktop/src/renderer/features/live-findings/checks.tsx:219`; `apps/desktop/src/renderer/features/onboarding/copy.ts:27` |
| 57 | POPPER found no new changes in your git folder. | `apps/desktop/src/shared/empty-run.ts:156`; `apps/desktop/src/shared/empty-run.ts:157` |
| 57 | Edit a file and start again, or review a pull request instead. | `apps/desktop/src/shared/empty-run.ts:156`; `apps/desktop/src/shared/empty-run.ts:157` |
| 61 | Learn what each engine does in [Review](/review/overview). | Link or section intro. No product fact. |
| 62 | Set up [GitHub reviews](/github/install-the-app). | Link or section intro. No product fact. |
| 63 | Run reviews from your [terminal](/cli/install). | Link or section intro. No product fact. |
| 65 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `review/overview.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | What a code review covers, what you choose, and what you get back. | Link or section intro. No product fact. |
| 7 | Review is the engine that reads your code and reports bugs. | Link or section intro. No product fact. |
| 7 | POPPER has two more engines: | Link or section intro. No product fact. |
| 7 | [Popshot](/popshot/overview) and [PopFood](/popfood/overview). | Link or section intro. No product fact. |
| 13 | Review / Find bugs in code / A folder, a GitHub repository or a pull request | `apps/desktop/src/client/client.ts:192`; `apps/desktop/src/client/client.ts:198`; `apps/desktop/src/client/client.ts:205` |
| 14 | Popshot / Find security holes by attacking / A local folder or a website | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506` |
| 15 | PopFood / See what breaks when someone uses your app / A website, a Mac app, a repo folder or a phone app | `apps/desktop/src/cli/popfood-commands.ts:211` |
| 19 | **A target.** | `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:540`; `apps/desktop/src/renderer/features/new-review/screen.tsx:541`; `apps/desktop/src/client/client.ts:233`; `apps/desktop/src/cli/main.ts:431` |
| 19 | Pick a folder, a repository or a pull request. | `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:540`; `apps/desktop/src/renderer/features/new-review/screen.tsx:541`; `apps/desktop/src/client/client.ts:233`; `apps/desktop/src/cli/main.ts:431` |
| 19 | For a folder, POPPER reviews your uncommitted changes by default. | `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:540`; `apps/desktop/src/renderer/features/new-review/screen.tsx:541`; `apps/desktop/src/client/client.ts:233`; `apps/desktop/src/cli/main.ts:431` |
| 19 | From the CLI or MCP, you can ask for every file instead. | `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:540`; `apps/desktop/src/renderer/features/new-review/screen.tsx:541`; `apps/desktop/src/client/client.ts:233`; `apps/desktop/src/cli/main.ts:431` |
| 21 | **A depth.** | `apps/desktop/src/renderer/features/new-review/model.ts:14`; `apps/desktop/src/renderer/features/new-review/model.ts:24` |
| 21 | Pick Fast, Standard or Thorough. | `apps/desktop/src/renderer/features/new-review/model.ts:14`; `apps/desktop/src/renderer/features/new-review/model.ts:24` |
| 23 | **Two agents.** | `apps/desktop/src/renderer/features/new-review/screen.tsx:788`; `apps/desktop/src/renderer/features/new-review/screen.tsx:834`; `apps/desktop/src/renderer/features/new-review/screen.tsx:779` |
| 23 | One agent reviews. | `apps/desktop/src/renderer/features/new-review/screen.tsx:788`; `apps/desktop/src/renderer/features/new-review/screen.tsx:834`; `apps/desktop/src/renderer/features/new-review/screen.tsx:779` |
| 23 | One agent validates. | `apps/desktop/src/renderer/features/new-review/screen.tsx:788`; `apps/desktop/src/renderer/features/new-review/screen.tsx:834`; `apps/desktop/src/renderer/features/new-review/screen.tsx:779` |
| 23 | Two different agents catch more. | `apps/desktop/src/renderer/features/new-review/screen.tsx:788`; `apps/desktop/src/renderer/features/new-review/screen.tsx:834`; `apps/desktop/src/renderer/features/new-review/screen.tsx:779` |
| 25 | **A focus, if you like.** | `apps/desktop/src/client/client.ts:227` |
| 25 | Tell the review what to look at, in plain words. | `apps/desktop/src/client/client.ts:227` |
| 29 | Every bug gets checked a second time before you see it. | `apps/desktop/src/renderer/features/onboarding/copy.ts:17`; `packages/contracts/src/findings.ts:30`; `brand/BRAND-VOICE.md:52`; `apps/desktop/src/renderer/features/onboarding/copy.ts:27` |
| 29 | Each one comes with proof, a risk score from 0 to 100 and a fix. | `apps/desktop/src/renderer/features/onboarding/copy.ts:17`; `packages/contracts/src/findings.ts:30`; `brand/BRAND-VOICE.md:52`; `apps/desktop/src/renderer/features/onboarding/copy.ts:27` |
| 29 | Reviews only read your code, so you decide what to apply. | `apps/desktop/src/renderer/features/onboarding/copy.ts:17`; `packages/contracts/src/findings.ts:30`; `brand/BRAND-VOICE.md:52`; `apps/desktop/src/renderer/features/onboarding/copy.ts:27` |
| 31 | You can reject a finding with a reason, and you can undo that later. | `apps/desktop/src/cli/main.ts:819`; `apps/desktop/src/cli/main.ts:842` |
| 35 | POPPER runs on your Mac with your agents. | `apps/desktop/src/renderer/features/onboarding/copy.ts:22`; `apps/desktop/src/renderer/features/onboarding/copy.ts:150` |
| 35 | POPPER never receives your repo, your API keys or your saved passwords. | `apps/desktop/src/renderer/features/onboarding/copy.ts:22`; `apps/desktop/src/renderer/features/onboarding/copy.ts:150` |
| 37 | POPPER does share some things. | `apps/desktop/src/renderer/features/onboarding/copy.ts:136`; `apps/desktop/src/renderer/features/onboarding/copy.ts:141` |
| 37 | Your votes on findings go with each finding's text. | `apps/desktop/src/renderer/features/onboarding/copy.ts:136`; `apps/desktop/src/renderer/features/onboarding/copy.ts:141` |
| 37 | A run's name, start time and bug count are shared too. | `apps/desktop/src/renderer/features/onboarding/copy.ts:136`; `apps/desktop/src/renderer/features/onboarding/copy.ts:141` |
| 37 | When you vote, a few lines of code can go with your vote. | `apps/desktop/src/renderer/features/onboarding/copy.ts:136`; `apps/desktop/src/renderer/features/onboarding/copy.ts:141` |
| 37 | You can turn that off in Settings, under Account, Telemetry. | `apps/desktop/src/renderer/features/onboarding/copy.ts:136`; `apps/desktop/src/renderer/features/onboarding/copy.ts:141` |
| 39 | Next: | Link or section intro. No product fact. |
| 39 | [Popshot](/popshot/overview). | Link or section intro. No product fact. |
| 39 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `popshot/overview.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Popshot attacks your code or website to find security holes. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506` |
| 7 | Popshot is a security attack on your own code or website. | `apps/desktop/src/cli/main.ts:586`; `brand/BRAND-VOICE.md:51` |
| 7 | It finds what code review misses. | `apps/desktop/src/cli/main.ts:586`; `brand/BRAND-VOICE.md:51` |
| 11 | A review looks at your code for bugs. | `apps/desktop/src/cli/main.ts:511` |
| 11 | Popshot starts from a goal you write, such as "Find authentication bypasses". | `apps/desktop/src/cli/main.ts:511` |
| 15 | A folder on your Mac. | `apps/desktop/src/cli/main.ts:506` |
| 16 | A website address that starts with `https://`. | `apps/desktop/src/mcp/extra-tools.ts:314` |
| 18 | Only attack code and websites that you own or have permission to test. | Advice to the reader. No product fact. |
| 22 | **A target.** | `apps/desktop/src/cli/main.ts:506` |
| 22 | One folder or one website. | `apps/desktop/src/cli/main.ts:506` |
| 23 | **A goal.** | `apps/desktop/src/cli/main.ts:511` |
| 23 | Say what counts as a win. | `apps/desktop/src/cli/main.ts:511` |
| 24 | **An agent.** | `apps/desktop/src/cli/main.ts:516` |
| 24 | It does the work. | `apps/desktop/src/cli/main.ts:516` |
| 25 | **Optional limits.** | `apps/desktop/src/cli/main.ts:524`; `apps/desktop/src/mcp/extra-tools.ts:320` |
| 25 | You can set how many turns the run may spend. | `apps/desktop/src/cli/main.ts:524`; `apps/desktop/src/mcp/extra-tools.ts:320` |
| 25 | From MCP, you can also set how hard it looks. | `apps/desktop/src/cli/main.ts:524`; `apps/desktop/src/mcp/extra-tools.ts:320` |
| 26 | **Optional second check.** | `apps/desktop/src/cli/main.ts:520` |
| 26 | You can name a second model that checks high findings on its own. | `apps/desktop/src/cli/main.ts:520` |
| 30 | You can give a running Popshot a new instruction. | `apps/desktop/src/mcp/extra-tools.ts:385`; `apps/desktop/src/mcp/extra-tools.ts:373` |
| 30 | You can also stop it. | `apps/desktop/src/mcp/extra-tools.ts:385`; `apps/desktop/src/mcp/extra-tools.ts:373` |
| 34 | Popshot saves its findings with the run. | `apps/desktop/src/mcp/extra-tools.ts:344`; `apps/desktop/src/mcp/extra-tools.ts:151`; `apps/desktop/src/mcp/extra-tools.ts:155`; `apps/desktop/src/mcp/extra-tools.ts:156`; `apps/desktop/src/mcp/extra-tools.ts:157` |
| 34 | The run list can show how many were confirmed, rejected or duplicates. | `apps/desktop/src/mcp/extra-tools.ts:344`; `apps/desktop/src/mcp/extra-tools.ts:151`; `apps/desktop/src/mcp/extra-tools.ts:155`; `apps/desktop/src/mcp/extra-tools.ts:156`; `apps/desktop/src/mcp/extra-tools.ts:157` |
| 34 | It can also count hardening items. | `apps/desktop/src/mcp/extra-tools.ts:344`; `apps/desktop/src/mcp/extra-tools.ts:151`; `apps/desktop/src/mcp/extra-tools.ts:155`; `apps/desktop/src/mcp/extra-tools.ts:156`; `apps/desktop/src/mcp/extra-tools.ts:157` |
| 36 | See the commands in the [CLI reference](/cli/commands#popshot) and the tools in the [MCP reference](/mcp/tools#popshot). | Link or section intro. No product fact. |
| 38 | Next: | Link or section intro. No product fact. |
| 38 | [PopFood](/popfood/overview). | Link or section intro. No product fact. |
| 38 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `popfood/overview.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | PopFood uses your app like a real person and reports the bugs it finds. | `apps/desktop/src/cli/popfood-commands.ts:352` |
| 7 | PopFood tests your app by using it like a real user. | `apps/desktop/src/cli/popfood-commands.ts:352` |
| 7 | Then it reports the bugs it finds. | `apps/desktop/src/cli/popfood-commands.ts:352` |
| 11 | Review looks at code. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/popfood-commands.ts:352` |
| 11 | Popshot attacks for security holes. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/popfood-commands.ts:352` |
| 11 | PopFood uses the running app. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/popfood-commands.ts:352` |
| 17 | A website / CLI or MCP | `apps/desktop/src/cli/popfood-commands.ts:211`; `apps/desktop/src/mcp/extra-tools.ts:414` |
| 18 | A Mac app / CLI or MCP | `apps/desktop/src/cli/popfood-commands.ts:211`; `apps/desktop/src/mcp/extra-tools.ts:414` |
| 19 | A repo folder / App or CLI | `apps/desktop/src/mcp/extra-tools.ts:414` |
| 20 | A phone app on the iOS Simulator or Android emulator / CLI | `apps/desktop/src/cli/popfood-commands.ts:211`; `apps/desktop/src/cli/popfood-commands.ts:76` |
| 22 | Only test apps and websites that you own or have permission to test. | Advice to the reader. No product fact. |
| 26 | **A focus.** | `apps/desktop/src/cli/popfood-commands.ts:215` |
| 26 | Say what to test, such as sign-up and checkout. | `apps/desktop/src/cli/popfood-commands.ts:215` |
| 27 | **A depth.** | `packages/contracts/src/popfood.ts:113`; `apps/desktop/src/cli/popfood-commands.ts:220`; `packages/engine-popfood/src/budget.ts:13`; `packages/engine-popfood/src/budget.ts:14`; `packages/engine-popfood/src/budget.ts:15` |
| 27 | Pick `quick`, `thorough` or `every-inch`. | `packages/contracts/src/popfood.ts:113`; `apps/desktop/src/cli/popfood-commands.ts:220`; `packages/engine-popfood/src/budget.ts:13`; `packages/engine-popfood/src/budget.ts:14`; `packages/engine-popfood/src/budget.ts:15` |
| 27 | The default is `thorough`. | `packages/contracts/src/popfood.ts:113`; `apps/desktop/src/cli/popfood-commands.ts:220`; `packages/engine-popfood/src/budget.ts:13`; `packages/engine-popfood/src/budget.ts:14`; `packages/engine-popfood/src/budget.ts:15` |
| 27 | Their time limits are 15, 45 and 120 minutes. | `packages/contracts/src/popfood.ts:113`; `apps/desktop/src/cli/popfood-commands.ts:220`; `packages/engine-popfood/src/budget.ts:13`; `packages/engine-popfood/src/budget.ts:14`; `packages/engine-popfood/src/budget.ts:15` |
| 28 | **An agent.** | `packages/contracts/src/popfood.ts:11`; `apps/desktop/src/cli/popfood-commands.ts:98` |
| 28 | PopFood runs with Claude or Codex. | `packages/contracts/src/popfood.ts:11`; `apps/desktop/src/cli/popfood-commands.ts:98` |
| 28 | Claude is the default. | `packages/contracts/src/popfood.ts:11`; `apps/desktop/src/cli/popfood-commands.ts:98` |
| 29 | **Screens.** | `packages/contracts/src/popfood.ts:120`; `apps/desktop/src/cli/popfood-commands.ts:121` |
| 29 | For websites and repos, pick desktop, phone or both. | `packages/contracts/src/popfood.ts:120`; `apps/desktop/src/cli/popfood-commands.ts:121` |
| 33 | PopFood can run with no account, or wait while you sign in yourself. | `apps/desktop/src/cli/popfood-commands.ts:54`; `apps/desktop/src/cli/popfood-commands.ts:291`; `apps/desktop/src/cli/popfood-commands.ts:306` |
| 33 | The CLI can also use test logins from a file, or a test email inbox. | `apps/desktop/src/cli/popfood-commands.ts:54`; `apps/desktop/src/cli/popfood-commands.ts:291`; `apps/desktop/src/cli/popfood-commands.ts:306` |
| 35 | For checkout tests, you can pick a test payment preset. | `packages/contracts/src/popfood.ts:125`; `apps/desktop/src/cli/popfood-commands.ts:112` |
| 35 | Card numbers never go on the command line. | `packages/contracts/src/popfood.ts:125`; `apps/desktop/src/cli/popfood-commands.ts:112` |
| 39 | A run can stop to ask you something. | `apps/desktop/src/mcp/extra-tools.ts:467`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 39 | Your coding agent can answer some questions. | `apps/desktop/src/mcp/extra-tools.ts:467`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 39 | Only you can answer a blocked action or a site password. | `apps/desktop/src/mcp/extra-tools.ts:467`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 41 | On a Mac app test, POPPER needs two macOS permissions. | `apps/desktop/src/renderer/features/onboarding/copy.ts:187`; `apps/desktop/src/renderer/features/onboarding/copy.ts:188`; `apps/desktop/src/renderer/features/onboarding/copy.ts:192`; `apps/desktop/src/renderer/features/onboarding/copy.ts:196` |
| 41 | **Accessibility** lets POPPER click and type in your app. | `apps/desktop/src/renderer/features/onboarding/copy.ts:187`; `apps/desktop/src/renderer/features/onboarding/copy.ts:188`; `apps/desktop/src/renderer/features/onboarding/copy.ts:192`; `apps/desktop/src/renderer/features/onboarding/copy.ts:196` |
| 41 | **Screen Recording** lets it see your app's window. | `apps/desktop/src/renderer/features/onboarding/copy.ts:187`; `apps/desktop/src/renderer/features/onboarding/copy.ts:188`; `apps/desktop/src/renderer/features/onboarding/copy.ts:192`; `apps/desktop/src/renderer/features/onboarding/copy.ts:196` |
| 45 | See [PopFood commands](/cli/popfood-commands) and the [PopFood MCP tools](/mcp/tools#popfood). | Link or section intro. No product fact. |
| 47 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `github/install-the-app.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Connect GitHub so POPPER can review your pull requests. | Link or section intro. No product fact. |
| 7 | Connect GitHub once. | `apps/desktop/src/renderer/features/github-reviews/model.ts:113` |
| 7 | Then POPPER can review your pull requests. | `apps/desktop/src/renderer/features/github-reviews/model.ts:113` |
| 11 | Connect your POPPER account on this Mac. | `apps/desktop/src/renderer/features/account/contracts.ts:47`; `apps/desktop/src/renderer/features/account/contracts.ts:64` |
| 11 | Open **Account** and click **Connect**. | `apps/desktop/src/renderer/features/account/contracts.ts:47`; `apps/desktop/src/renderer/features/account/contracts.ts:64` |
| 12 | To connect an organization, you need to be an owner of it. | `apps/server/src/github/connect.ts:596` |
| 18 | Click **Automation** in the sidebar. | `apps/desktop/src/renderer/features/github-reviews/feature.tsx:5`; `apps/desktop/src/renderer/features/github-reviews/model.ts:117` |
| 21 | Finish in your browser. | `apps/desktop/src/renderer/features/github-reviews/model.ts:118`; `apps/desktop/src/renderer/features/github-reviews/model.ts:120` |
| 21 | Pick the repositories POPPER can review. | `apps/desktop/src/renderer/features/github-reviews/model.ts:118`; `apps/desktop/src/renderer/features/github-reviews/model.ts:120` |
| 24 | The page updates when you're done. | `apps/desktop/src/renderer/features/github-reviews/model.ts:120` |
| 29 | If POPPER didn't hear back from GitHub, click **Try again** when you're ready. | `apps/desktop/src/renderer/features/github-reviews/model.ts:122`; `apps/desktop/src/renderer/features/github-reviews/model.ts:123` |
| 34 | On the **Repositories** tab, click **Manage** to change the repository list. | `apps/desktop/src/renderer/features/github-reviews/model.ts:145`; `apps/desktop/src/renderer/features/github-reviews/model.ts:140`; `apps/desktop/src/renderer/features/github-reviews/model.ts:168` |
| 35 | Click **Connect another account** to add another GitHub account. | `apps/desktop/src/renderer/features/github-reviews/model.ts:141` |
| 39 | Reviews only run when a Mac with Automation on is there to take them. | `apps/desktop/src/renderer/features/github-reviews/model.ts:131` |
| 39 | Set that up in [Pull request reviews](/github/pr-reviews). | `apps/desktop/src/renderer/features/github-reviews/model.ts:131` |
| 41 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `github/pr-reviews.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Turn on reviews, set up each repository and handle held reviews. | Link or section intro. No product fact. |
| 7 | A Mac with Automation on reviews your pull requests. | `apps/desktop/src/renderer/features/github-reviews/model.ts:113`; `apps/desktop/src/renderer/features/github-reviews/model.ts:114`; `apps/desktop/src/renderer/features/github-reviews/model.ts:115` |
| 7 | Your Mac reviews the code, and the code never leaves your machine. | `apps/desktop/src/renderer/features/github-reviews/model.ts:113`; `apps/desktop/src/renderer/features/github-reviews/model.ts:114`; `apps/desktop/src/renderer/features/github-reviews/model.ts:115` |
| 7 | You get comments on the exact lines. | `apps/desktop/src/renderer/features/github-reviews/model.ts:113`; `apps/desktop/src/renderer/features/github-reviews/model.ts:114`; `apps/desktop/src/renderer/features/github-reviews/model.ts:115` |
| 11 | Open **Automation** and turn on **Reviews on this Mac**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:128`; `apps/desktop/src/renderer/features/github-reviews/feature.tsx:5` |
| 14 | Nothing runs until you turn this on. | `apps/desktop/src/renderer/features/github-reviews/model.ts:131`; `apps/desktop/src/renderer/features/github-reviews/model.ts:131` |
| 14 | POPPER reviews a pull request only when such a Mac is there to take it. | `apps/desktop/src/renderer/features/github-reviews/model.ts:131`; `apps/desktop/src/renderer/features/github-reviews/model.ts:131` |
| 17 | A status label shows how this Mac is doing: | `apps/desktop/src/renderer/features/github-reviews/model.ts:244` |
| 21 | **Receiving reviews** / This Mac is listening for reviews. | `apps/desktop/src/renderer/features/github-reviews/model.ts:248` |
| 22 | **Reviewing** / A review is running. | `apps/desktop/src/renderer/features/github-reviews/model.ts:249` |
| 23 | **Finishing setup** / Setup isn't done yet. | `apps/desktop/src/renderer/features/github-reviews/model.ts:251` |
| 24 | **Can't be reached** / POPPER can't reach its server. Reviews start again here when it's back. | `apps/desktop/src/renderer/features/github-reviews/model.ts:250`; `apps/desktop/src/renderer/features/github-reviews/model.ts:127` |
| 25 | **Off** / Reviews on this Mac are off. | `apps/desktop/src/renderer/features/github-reviews/model.ts:252` |
| 29 | Open the **Repositories** tab. | `apps/desktop/src/renderer/features/github-reviews/model.ts:145`; `apps/desktop/src/renderer/features/github-reviews/model.ts:170`; `apps/desktop/src/renderer/features/github-reviews/model.ts:173`; `apps/desktop/src/renderer/features/github-reviews/model.ts:171` |
| 29 | For each repository you can change **Auto-review**, **When to review** and **Review settings**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:145`; `apps/desktop/src/renderer/features/github-reviews/model.ts:170`; `apps/desktop/src/renderer/features/github-reviews/model.ts:173`; `apps/desktop/src/renderer/features/github-reviews/model.ts:171` |
| 31 | **When to review** has three choices: | `apps/desktop/src/renderer/features/github-reviews/model.ts:483` |
| 33 | **New PRs only** | `apps/desktop/src/renderer/features/github-reviews/model.ts:487` |
| 34 | **New PRs and every push** | `apps/desktop/src/renderer/features/github-reviews/model.ts:488` |
| 35 | **New PRs, and only new commits on each push** | `apps/desktop/src/renderer/features/github-reviews/model.ts:489` |
| 37 | A pull request also counts as new when it's reopened or marked ready. | `apps/desktop/src/renderer/features/github-reviews/model.ts:481` |
| 39 | By default, POPPER doesn't automatically review draft pull requests, fork pull requests or bot pull requests. | `packages/contracts/src/github-reviews.ts:85`; `packages/contracts/src/github-reviews.ts:86`; `packages/contracts/src/github-reviews.ts:87`; `packages/contracts/src/github-reviews.ts:89` |
| 39 | A pull request with the `popper:skip` label is skipped. | `packages/contracts/src/github-reviews.ts:85`; `packages/contracts/src/github-reviews.ts:86`; `packages/contracts/src/github-reviews.ts:87`; `packages/contracts/src/github-reviews.ts:89` |
| 41 | These are the main review settings: | Link or section intro. No product fact. |
| 45 | Depth / Standard / Automation offers Standard and Thorough. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:40`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:42` |
| 46 | Reviewer mode / `single` / Controls how the review runs its groups. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:44`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:45`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:46` |
| 47 | Post mode / Post right away / Or wait for you to post. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:88`; `apps/desktop/src/renderer/features/github-reviews/model.ts:570`; `apps/desktop/src/renderer/features/github-reviews/model.ts:571` |
| 48 | Fail level / High / The GitHub check fails at this severity. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:92`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:94` |
| 49 | **Hold reviews of PRs from outsiders** / On / Fork pull requests and outside contributors wait for you. | `apps/desktop/src/renderer/features/github-reviews/repos.tsx:1051`; `apps/desktop/src/renderer/features/github-reviews/repos.tsx:796`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:142` |
| 52 | This `single` default is for GitHub pull request profiles. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:44`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:83`; `apps/desktop/src/client/client.ts:221` |
| 52 | Reviews started from the CLI or MCP use a different default. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:44`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:83`; `apps/desktop/src/client/client.ts:221` |
| 52 | See the [MCP reference](/mcp/tools#start-reviews). | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:44`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:83`; `apps/desktop/src/client/client.ts:221` |
| 57 | Click **Review a PR now** and enter its number. | `apps/desktop/src/renderer/features/github-reviews/model.ts:178`; `apps/desktop/src/renderer/features/github-reviews/model.ts:180` |
| 61 | A held review shows **Ready to post**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:231` |
| 61 | Open it, then pick one: | `apps/desktop/src/renderer/features/github-reviews/model.ts:231` |
| 63 | **Post review** posts it. | `apps/desktop/src/renderer/features/github-reviews/model.ts:161` |
| 64 | **Edit and post** lets you change it first. | `apps/desktop/src/renderer/features/github-reviews/model.ts:155` |
| 65 | **Discard** drops it without posting. | `apps/desktop/src/renderer/features/github-reviews/model.ts:156`; `apps/desktop/src/renderer/features/github-reviews/model.ts:160` |
| 67 | To take back a posted review, click **Retract**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:158`; `apps/desktop/src/renderer/features/github-reviews/model.ts:159` |
| 67 | POPPER asks to resolve every comment it posted on that pull request. | `apps/desktop/src/renderer/features/github-reviews/model.ts:158`; `apps/desktop/src/renderer/features/github-reviews/model.ts:159` |
| 71 | Click **Settings for this Mac**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:186`; `apps/desktop/src/renderer/features/github-reviews/model.ts:188` |
| 71 | These settings apply only to this Mac. | `apps/desktop/src/renderer/features/github-reviews/model.ts:186`; `apps/desktop/src/renderer/features/github-reviews/model.ts:188` |
| 73 | **Reviews at once** sets how many reviews run together. | `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:73` |
| 74 | **When this Mac is busy** can be **Wait for a free spot** or **Leave them for another Mac (Missed if none takes them)**. | `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:87`; `apps/desktop/src/renderer/features/github-reviews/model.ts:191`; `apps/desktop/src/renderer/features/github-reviews/model.ts:192` |
| 75 | **Largest PR to review** sets the file and line limits. | `apps/desktop/src/renderer/features/github-reviews/model.ts:193`; `apps/desktop/src/renderer/features/github-reviews/model.ts:195`; `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:29` |
| 75 | Bigger pull requests get a note on GitHub instead of a review. | `apps/desktop/src/renderer/features/github-reviews/model.ts:193`; `apps/desktop/src/renderer/features/github-reviews/model.ts:195`; `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:29` |
| 75 | Lock, generated and vendored files don't count. | `apps/desktop/src/renderer/features/github-reviews/model.ts:193`; `apps/desktop/src/renderer/features/github-reviews/model.ts:195`; `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:29` |
| 79 | The **Missed** tab shows one of these reasons: | `apps/desktop/src/renderer/features/github-reviews/model.ts:133`; `apps/desktop/src/renderer/features/github-reviews/model.ts:256` |
| 83 | **No Mac was on** / Open POPPER and turn on **Reviews on this Mac**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:257`; `apps/desktop/src/renderer/features/github-reviews/model.ts:128` |
| 84 | **Popper couldn't be reached** / Check your connection. | `apps/desktop/src/renderer/features/github-reviews/model.ts:258`; `apps/desktop/src/renderer/features/github-reviews/model.ts:125` |
| 85 | **Too many reviews were waiting** / Comment `@popper review` on the pull request to try again. | `apps/desktop/src/renderer/features/github-reviews/model.ts:259`; `packages/github/src/status-comment.ts:265` |
| 88 | Live checks run only in reviews you start yourself. | `apps/desktop/src/renderer/features/github-reviews/model.ts:182` |
| 93 | [What POPPER posts and its commands](/github/commands) | Link or section intro. No product fact. |
| 94 | [The `.popper.yml` file](/github/popper-yml) | Link or section intro. No product fact. |
| 96 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `github/commands.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | The @popper commands you can comment, and what POPPER posts on a pull request. | Link or section intro. No product fact. |
| 9 | Only the repository's owners, members and collaborators can use these commands. | `packages/review-trigger/src/webhook.ts:146`; `packages/review-trigger/src/webhook.ts:112`; `packages/review-trigger/src/webhook.ts:48` |
| 9 | POPPER ignores comments from bots. | `packages/review-trigger/src/webhook.ts:146`; `packages/review-trigger/src/webhook.ts:112`; `packages/review-trigger/src/webhook.ts:48` |
| 9 | Put the command on the first line of your comment. | `packages/review-trigger/src/webhook.ts:146`; `packages/review-trigger/src/webhook.ts:112`; `packages/review-trigger/src/webhook.ts:48` |
| 13 | `@popper review` or `@popper start-review` / Reviews the pull request again. Add a focus after it, such as `@popper review check the auth code`. | `packages/review-trigger/src/commands.ts:4`; `packages/review-trigger/src/commands.ts:6` |
| 14 | `@popper pause` / Stops automatic reviews on this pull request. | `packages/review-trigger/src/commands.ts:13` |
| 15 | `@popper resume` / Turns automatic reviews back on. | `packages/review-trigger/src/commands.ts:20` |
| 16 | `@popper help` / Shows the list of commands. | `packages/review-trigger/src/commands.ts:27` |
| 17 | `@popper ask <question>` / Answers a question about this pull request. | `packages/review-trigger/src/commands.ts:34` |
| 18 | `@popper changelog` / Suggests a changelog entry for this pull request. | `packages/review-trigger/src/commands.ts:41` |
| 19 | `@popper wrong` / Marks a finding as wrong. Reply to its comment with your reason. | `packages/review-trigger/src/commands.ts:48` |
| 21 | Rules for typing them: | Link or section intro. No product fact. |
| 23 | `pause`, `resume` and `help` must be alone on the first line. | `packages/review-trigger/src/webhook.ts:80` |
| 24 | `changelog` must be the whole comment. | `packages/review-trigger/src/webhook.ts:103`; `packages/review-trigger/src/webhook.ts:122` |
| 25 | `review` takes the focus from the first line only. | `packages/review-trigger/src/webhook.ts:45`; `packages/review-trigger/src/webhook.ts:37` |
| 25 | POPPER keeps up to 500 characters of it. | `packages/review-trigger/src/webhook.ts:45`; `packages/review-trigger/src/webhook.ts:37` |
| 26 | `review` also accepts the `--force` and `--heavy` options. | `packages/review-trigger/src/commands.ts:5` |
| 32 | POPPER keeps one comment on the pull request and updates it. | `packages/github/src/status-comment.ts:20`; `packages/github/src/status-comment.ts:20` |
| 32 | Nothing shows up until a Mac has taken the review. | `packages/github/src/status-comment.ts:20`; `packages/github/src/status-comment.ts:20` |
| 36 | A Popper agent is reviewing this PR. Stand by for results. / A review is running. | `packages/github/src/status-comment.ts:168` |
| 37 | Waiting for your Mac / The Mac went offline. The review waits up to 24 hours. | `packages/github/src/status-comment.ts:163`; `packages/github/src/status-comment.ts:164` |
| 38 | Review ready / POPPER finished. It posts after you approve it in POPPER. | `packages/github/src/status-comment.ts:173`; `packages/github/src/status-comment.ts:174` |
| 39 | Walkthrough / The review found issues. A table counts them by severity. | `packages/github/src/status-comment.ts:194`; `packages/github/src/status-comment.ts:198` |
| 40 | No issues found / The review found nothing to fix. | `packages/github/src/status-comment.ts:190`; `packages/github/src/status-comment.ts:191` |
| 41 | Popper couldn't finish this review / The comment gives a reason. | `packages/github/src/status-comment.ts:209`; `packages/github/src/status-comment.ts:210` |
| 42 | Popper didn't review this PR because it's too large / It's over your Mac's size limits. | `packages/github/src/status-comment.ts:256`; `packages/github/src/status-comment.ts:62` |
| 43 | Nothing to review / Automatic reviews are off, or the changes were all skipped. | `packages/github/src/status-comment.ts:247`; `packages/github/src/status-comment.ts:249`; `packages/github/src/status-comment.ts:251` |
| 44 | Your Mac was busy / Your Mac was already running its limit of reviews. | `packages/github/src/status-comment.ts:264` |
| 45 | Review stopped / The pull request closed before the review finished. | `packages/github/src/status-comment.ts:214`; `packages/github/src/status-comment.ts:215` |
| 46 | Review out of date / A new commit arrived before POPPER finished. | `packages/github/src/status-comment.ts:219` |
| 47 | Review dismissed / This review wasn't posted. | `packages/github/src/status-comment.ts:223` |
| 48 | Review finished after merge / The pull request merged first. Findings stay in POPPER. | `packages/github/src/status-comment.ts:226`; `packages/github/src/status-comment.ts:230` |
| 49 | Review skipped / No Mac picked it up, or none was online for 24 hours. | `packages/github/src/status-comment.ts:235`; `packages/github/src/status-comment.ts:236`; `packages/github/src/status-comment.ts:243` |
| 53 | POPPER comments on the exact lines, with fixes you can apply. | `apps/desktop/src/renderer/features/github-reviews/model.ts:115`; `packages/contracts/src/finding-feedback.ts:163` |
| 53 | A comment can ask you to react with a thumbs up or thumbs down. | `apps/desktop/src/renderer/features/github-reviews/model.ts:115`; `packages/contracts/src/finding-feedback.ts:163` |
| 57 | POPPER adds a check named **Popper**. | `apps/desktop/src/main/features/github-reviews/publish.ts:523`; `apps/desktop/src/main/features/github-reviews/publish.ts:372`; `apps/desktop/src/main/features/github-reviews/publish.ts:379`; `apps/desktop/src/main/features/github-reviews/publish.ts:388`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:92` |
| 57 | It fails when a finding meets your fail level, or when a blocker is open. | `apps/desktop/src/main/features/github-reviews/publish.ts:523`; `apps/desktop/src/main/features/github-reviews/publish.ts:372`; `apps/desktop/src/main/features/github-reviews/publish.ts:379`; `apps/desktop/src/main/features/github-reviews/publish.ts:388`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:92` |
| 57 | The default fail level is **High**. | `apps/desktop/src/main/features/github-reviews/publish.ts:523`; `apps/desktop/src/main/features/github-reviews/publish.ts:372`; `apps/desktop/src/main/features/github-reviews/publish.ts:379`; `apps/desktop/src/main/features/github-reviews/publish.ts:388`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:92` |
| 57 | Findings that are only partly confirmed don't fail it. | `apps/desktop/src/main/features/github-reviews/publish.ts:523`; `apps/desktop/src/main/features/github-reviews/publish.ts:372`; `apps/desktop/src/main/features/github-reviews/publish.ts:379`; `apps/desktop/src/main/features/github-reviews/publish.ts:388`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:92` |
| 59 | Next: | Link or section intro. No product fact. |
| 59 | [The `.popper.yml` file](/github/popper-yml). | Link or section intro. No product fact. |
| 59 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `github/popper-yml.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Every key you can set in a repository's .popper.yml file. | Link or section intro. No product fact. |
| 7 | Add a `.popper.yml` file to your repository to control GitHub reviews. | `apps/desktop/src/main/features/github-reviews/runner.ts:2011`; `apps/desktop/src/main/features/github-reviews/runner.ts:751` |
| 7 | POPPER reads it from your default branch. | `apps/desktop/src/main/features/github-reviews/runner.ts:2011`; `apps/desktop/src/main/features/github-reviews/runner.ts:751` |
| 12 | reviews: | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 13 | auto: true | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 14 | ignore: | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 15 | - "dist/**" | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 16 | instructions: "Check every new API route for missing auth." | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 17 | skip_docs_only: true | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 18 | rules_files: | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 19 | - "docs/review-notes.md" | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 20 | folders: | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 21 | - folder: "apps/web" | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 22 | ignore: | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 23 | - "public/**" | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 24 | instructions: "Watch for client-side secrets." | Example file. Keys and shapes:; `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:105`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:28` |
| 29 | Every key goes under `reviews`. | `packages/contracts/src/github-reviews.ts:112`; `packages/contracts/src/github-reviews.ts:113` |
| 33 | `reviews.auto` / true or false / `true` / Allows automatic reviews for this repository. | `packages/contracts/src/github-reviews.ts:115`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:10` |
| 34 | `reviews.ignore` / List, up to 100 items of up to 300 characters / Empty list / Leaves matching paths out of the review. | `packages/contracts/src/github-reviews.ts:117`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:11` |
| 35 | `reviews.instructions` / Text / Empty / Adds repository-wide instructions. POPPER keeps up to 2,000 characters. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:14`; `apps/desktop/src/main/features/github-reviews/runner.ts:724` |
| 36 | `reviews.skip_docs_only` / true or false / `false` / Skips automatic reviews when only documentation changed. | `packages/contracts/src/github-reviews.ts:120`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:16` |
| 37 | `reviews.rules_files` / List, up to 20 items of up to 300 characters / Default instruction files / Adds instructions from named files on the default branch. | `packages/contracts/src/github-reviews.ts:121`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:20`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:22` |
| 38 | `reviews.folders` / List, up to 20 rows / Empty list / Sets extra rules per folder. Use each folder name once. | `packages/contracts/src/github-reviews.ts:126`; `packages/contracts/src/github-reviews.ts:129`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:24` |
| 42 | POPPER applies the nearest matching folder row to each changed file. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:26` |
| 46 | `folder` / Required. A relative path with `/`, or `.` for the root / Names the folder. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:30`; `packages/contracts/src/github-reviews.ts:106` |
| 47 | `ignore` / List, up to 100 items of up to 300 characters / Leaves matching paths under this folder out of the review. | `packages/contracts/src/github-reviews.ts:108`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:34` |
| 48 | `instructions` / Text, up to 2,000 characters / Adds instructions only for files under this rule. | `packages/contracts/src/github-reviews.ts:110`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:38` |
| 52 | Paths in `reviews.ignore` add to the paths you ignore in the repository's settings in Automation. | `apps/desktop/src/main/features/github-reviews/runner.ts:2025`; `packages/contracts/src/github-reviews.ts:166` |
| 56 | The file can be up to 16 KiB. | `apps/desktop/src/main/features/github-reviews/runner.ts:246`; `apps/desktop/src/main/features/github-reviews/runner.ts:686` |
| 56 | A bigger file, or one with YAML errors or warnings, can't be read. | `apps/desktop/src/main/features/github-reviews/runner.ts:246`; `apps/desktop/src/main/features/github-reviews/runner.ts:686` |
| 57 | If POPPER can't read the file, it says: "Popper couldn't read .popper.yml, so it used this repo's settings." | `apps/desktop/src/main/features/github-reviews/runner.ts:248` |
| 58 | If POPPER skips some settings, it says how many it ignored. | `apps/desktop/src/main/features/github-reviews/runner.ts:676` |
| 59 | If the folder rules are invalid, POPPER ignores them and says so. | `apps/desktop/src/main/features/github-reviews/runner.ts:714` |
| 60 | With no `.popper.yml` file, POPPER uses its defaults. | `apps/desktop/src/main/features/github-reviews/runner.ts:757` |
| 64 | Set `reviews.auto` to `false`. | `packages/github/src/status-comment.ts:249` |
| 64 | The pull request comment then says automatic reviews are off. | `packages/github/src/status-comment.ts:249` |
| 64 | You can still comment `@popper review`. | `packages/github/src/status-comment.ts:249` |
| 66 | Next: | Link or section intro. No product fact. |
| 66 | [Commands and comments](/github/commands). | Link or section intro. No product fact. |
| 66 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `cli/install.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Add the popper command to your terminal from POPPER's Settings. | `apps/desktop/src/main/features/cli-install/install.ts:59`; `apps/desktop/src/renderer/features/settings-providers/install-cli.tsx:94` |
| 7 | The `popper` command comes with the Mac app. | `apps/cli/README.md:7`; `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:84` |
| 7 | You turn it on from Settings. | `apps/cli/README.md:7`; `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:84` |
| 13 | In POPPER, open **Settings**, then **Integrations**. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:42` |
| 16 | In the **Command line** card, click **Install CLI**. | `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:84`; `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:87`; `apps/desktop/src/renderer/features/settings-providers/install-cli.tsx:94`; `apps/desktop/src/renderer/features/settings-providers/install-cli.tsx:195` |
| 16 | Then click **Install**. | `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:84`; `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:87`; `apps/desktop/src/renderer/features/settings-providers/install-cli.tsx:94`; `apps/desktop/src/renderer/features/settings-providers/install-cli.tsx:195` |
| 19 | You'll see "Installed. | `apps/desktop/src/renderer/features/settings-providers/install-cli.tsx:13` |
| 19 | Open a new terminal and run popper --help." Do that. | `apps/desktop/src/renderer/features/settings-providers/install-cli.tsx:13` |
| 23 | The command lives at `~/.local/bin/popper`. | `apps/desktop/src/main/features/cli-install/install.ts:59`; `apps/desktop/src/main/features/cli-install/install.ts:57` |
| 23 | If your shell can't find it, add this line to your shell profile: | `apps/desktop/src/main/features/cli-install/install.ts:59`; `apps/desktop/src/main/features/cli-install/install.ts:57` |
| 26 | export PATH="$HOME/.local/bin:$PATH" | `apps/desktop/src/main/features/cli-install/install.ts:57` |
| 30 | If another `popper` command is already there, POPPER leaves it alone and shows **Name taken**. | `apps/desktop/src/main/features/cli-install/install.ts:59`; `apps/desktop/src/renderer/features/settings-providers/install-cli.tsx:28` |
| 36 | popper doctor | `apps/desktop/src/cli/main.ts:1069` |
| 39 | It checks the connection to the app, the agents that are on, and your `PATH`. | `apps/desktop/src/cli/main.ts:1115` |
| 43 | Run `popper` with nothing after it, or run `popper ui`, to open a menu in your terminal. | `apps/desktop/src/cli/main.ts:1290`; `apps/desktop/src/cli/main.ts:1288` |
| 43 | This works only in a real terminal window. | `apps/desktop/src/cli/main.ts:1290`; `apps/desktop/src/cli/main.ts:1288` |
| 45 | If you leave a field out of `popper review` or `popper popshot` in a terminal, it asks you for it. | `apps/desktop/src/cli/main.ts:1271`; `apps/desktop/src/cli/main.ts:1310` |
| 49 | A command starts POPPER in the background if it isn't running. | `apps/desktop/src/cli/main.ts:192`; `apps/desktop/src/cli/main.ts:217` |
| 49 | Add `--no-start` to stop that. | `apps/desktop/src/cli/main.ts:192`; `apps/desktop/src/cli/main.ts:217` |
| 51 | Next: | Link or section intro. No product fact. |
| 51 | [CLI commands](/cli/commands). | Link or section intro. No product fact. |
| 51 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `cli/commands.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Every popper command and flag. PopFood commands have their own page. | Link or section intro. No product fact. |
| 9 | Every command below accepts these two flags. | `apps/desktop/src/cli/main.ts:215`; `apps/desktop/src/cli/extra-commands.ts:23`; `apps/desktop/src/cli/popfood-commands.ts:137`; `apps/desktop/src/cli/main.ts:1022` |
| 9 | `popper mcp` alone is a group, so add `install`, `remove` or `status`. | `apps/desktop/src/cli/main.ts:215`; `apps/desktop/src/cli/extra-commands.ts:23`; `apps/desktop/src/cli/popfood-commands.ts:137`; `apps/desktop/src/cli/main.ts:1022` |
| 13 | `--json` / Prints one JSON document on stdout. | `apps/desktop/src/cli/main.ts:216` |
| 14 | `--no-start` / Never starts POPPER. Exits with code 3 if POPPER isn't running and the command needs it. | `apps/desktop/src/cli/main.ts:217` |
| 16 | Use `popper --help` for help and `popper --version` for the version. | `apps/desktop/src/cli/main.ts:1175`; `apps/desktop/src/cli/main.ts:1183` |
| 18 | A `runId` is a run's ID from `popper runs`. | `apps/desktop/src/cli/main.ts:222`; `apps/desktop/src/cli/main.ts:226` |
| 18 | A `findingId` is a finding's ID from `popper show`. | `apps/desktop/src/cli/main.ts:222`; `apps/desktop/src/cli/main.ts:226` |
| 20 | An agent value looks like `provider[:model[:effort]]`. | `apps/desktop/src/client/input.ts:81`; `apps/desktop/src/cli/main.ts:177`; `packages/contracts/src/base.ts:73` |
| 20 | Run `popper agents` for valid IDs. | `apps/desktop/src/client/input.ts:81`; `apps/desktop/src/cli/main.ts:177`; `packages/contracts/src/base.ts:73` |
| 20 | Effort is `low`, `standard`, `high` or `maximum`. | `apps/desktop/src/client/input.ts:81`; `apps/desktop/src/cli/main.ts:177`; `packages/contracts/src/base.ts:73` |
| 20 | Leave the model empty for automatic. | `apps/desktop/src/client/input.ts:81`; `apps/desktop/src/cli/main.ts:177`; `packages/contracts/src/base.ts:73` |
| 26 | Starts one review. | `apps/desktop/src/cli/main.ts:497`; `apps/desktop/src/cli/main.ts:498` |
| 26 | `popper run` does the same. | `apps/desktop/src/cli/main.ts:497`; `apps/desktop/src/cli/main.ts:498` |
| 28 | The target is a folder path, `owner/repo`, `owner/repo@ref` or `owner/repo#123`. | `apps/desktop/src/cli/main.ts:396`; `apps/desktop/src/client/input.ts:31` |
| 28 | Start a folder path with `./` or `/` if it looks like `owner/repo`. | `apps/desktop/src/cli/main.ts:396`; `apps/desktop/src/client/input.ts:31` |
| 32 | `--agent` / The review agent. Required. / None | `apps/desktop/src/cli/main.ts:413`; `apps/desktop/src/cli/main.ts:415` |
| 33 | `--validate-agent` / The validate agent. / Same as `--agent` | `apps/desktop/src/cli/main.ts:420` |
| 34 | `--depth` / `fast`, `standard` or `thorough`. The older words `quick`, `deep` and `pentest` also work. / `standard` | `apps/desktop/src/cli/main.ts:401`; `packages/contracts/src/review-level.ts:26`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:82`; `apps/desktop/src/client/client.ts:277` |
| 35 | `--mode` / `parallel` or `single` / `parallel` | `packages/contracts/src/base.ts:63`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:83` |
| 36 | `--focus` / What the review should focus on. / Empty | `apps/desktop/src/cli/main.ts:425`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:92` |
| 37 | `--comment-on-pr` / Posts findings on the PR, says the help text. The app screen says this choice alone doesn't post. / Off | `apps/desktop/src/cli/main.ts:428`; `apps/desktop/src/renderer/features/new-review/screen.tsx:918`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:93` |
| 38 | `--whole` / Reviews every file in a folder, not only uncommitted changes. / Off | `apps/desktop/src/cli/main.ts:431` |
| 39 | `--wait` / Waits and prints the report. / Off | `apps/desktop/src/cli/main.ts:433` |
| 40 | `--timeout` / Seconds `--wait` waits. / 1800 | `apps/desktop/src/cli/main.ts:434` |
| 41 | `--fail-on` / With `--wait` only. Takes `critical`, `high`, `medium` or `low`. / Off | `apps/desktop/src/cli/main.ts:446`; `apps/desktop/src/client/input.ts:107` |
| 43 | The default depth, mode and comment choice are the app's defaults for a new review. | `apps/desktop/src/client/client.ts:277`; `apps/desktop/src/client/client.ts:283`; `apps/desktop/src/client/client.ts:287` |
| 46 | popper review ~/code/my-app --agent claude --wait | Example. Flags:; `apps/desktop/src/cli/main.ts:391` |
| 47 | popper review owner/repo#123 --agent codex --depth thorough --focus "Review security boundaries" --wait | Example. Flags:; `apps/desktop/src/cli/main.ts:391` |
| 48 | popper review ~/code/my-app --agent claude --wait --fail-on high --json | Example. Flags:; `apps/desktop/src/cli/main.ts:391` |
| 53 | POPPER exits with code 5 when a confirmed finding has your level or higher. | `apps/desktop/src/client/input.ts:109`; `apps/desktop/src/client/input.ts:110`; `apps/desktop/src/client/input.ts:125`; `apps/desktop/src/client/input.ts:124` |
| 53 | A confirmed finding with no severity also counts. | `apps/desktop/src/client/input.ts:109`; `apps/desktop/src/client/input.ts:110`; `apps/desktop/src/client/input.ts:125`; `apps/desktop/src/client/input.ts:124` |
| 53 | So does any withheld finding. | `apps/desktop/src/client/input.ts:109`; `apps/desktop/src/client/input.ts:110`; `apps/desktop/src/client/input.ts:125`; `apps/desktop/src/client/input.ts:124` |
| 53 | Findings you rejected don't count. | `apps/desktop/src/client/input.ts:109`; `apps/desktop/src/client/input.ts:110`; `apps/desktop/src/client/input.ts:125`; `apps/desktop/src/client/input.ts:124` |
| 57 | Shows one run with its findings. | `apps/desktop/src/cli/main.ts:697`; `apps/desktop/src/cli/main.ts:698`; `packages/contracts/src/finding-handle.ts:28`; `apps/desktop/src/cli/main.ts:655` |
| 57 | `popper view` does the same. | `apps/desktop/src/cli/main.ts:697`; `apps/desktop/src/cli/main.ts:698`; `packages/contracts/src/finding-handle.ts:28`; `apps/desktop/src/cli/main.ts:655` |
| 57 | You can pass a finding code such as `POP-1a2b3c` instead of a run ID. | `apps/desktop/src/cli/main.ts:697`; `apps/desktop/src/cli/main.ts:698`; `packages/contracts/src/finding-handle.ts:28`; `apps/desktop/src/cli/main.ts:655` |
| 61 | `--fail-on` / Exits 5 when the rule above matches. | `apps/desktop/src/cli/main.ts:691` |
| 62 | `--prompt` / Prints the fix prompt. PopFood runs don't have one yet. | `apps/desktop/src/cli/main.ts:675`; `apps/desktop/src/cli/main.ts:609` |
| 68 | `popper runs` / None / Lists runs. | `apps/desktop/src/cli/main.ts:600` |
| 69 | `popper wait <runId>` / `--timeout` (default 1800, at least 1), `--fail-on` / Waits for a run to finish. | `apps/desktop/src/cli/main.ts:706`; `apps/desktop/src/cli/main.ts:717`; `apps/desktop/src/cli/main.ts:709` |
| 70 | `popper report <runId>` / `--format md` or `--format json` (default `md`) / Prints the run report. | `apps/desktop/src/cli/main.ts:739`; `apps/desktop/src/cli/main.ts:740` |
| 71 | `popper stop <runId>` / None / Stops a run. An ID starting `ps-` is Popshot. `pf-` is PopFood. | `apps/desktop/src/cli/main.ts:787`; `apps/desktop/src/cli/main.ts:763`; `apps/desktop/src/cli/main.ts:765` |
| 72 | `popper reject <runId> <findingId>` / `--reason` (required, up to 2,000 characters) / Rejects a finding. | `apps/desktop/src/cli/main.ts:819`; `apps/desktop/src/cli/main.ts:795` |
| 73 | `popper restore <runId> <findingId>` / None / Undoes your rejection. | `apps/desktop/src/cli/main.ts:842` |
| 74 | `popper suggest-patch <runId> <findingId>` / None / Prepares a patch in a scratch copy. | `apps/desktop/src/cli/extra-commands.ts:93` |
| 75 | `popper verify-rest <runId>` / None / Checks the remaining findings. | `apps/desktop/src/cli/extra-commands.ts:48`; `apps/desktop/src/cli/extra-commands.ts:65` |
| 76 | `popper resume <runId>` / None / Resumes an interrupted review as a new run. | `apps/desktop/src/cli/extra-commands.ts:64` |
| 77 | `popper history <runId>` / None / Reads a review's finding history. | `apps/desktop/src/cli/extra-commands.ts:134` |
| 78 | `popper events <runId>` / `--since` (default 0) / Reads review updates after an event number. | `apps/desktop/src/cli/extra-commands.ts:98`; `apps/desktop/src/cli/extra-commands.ts:99`; `apps/desktop/src/cli/extra-commands.ts:122` |
| 79 | `popper prepare <path>` / None / Gets a folder ready so its review starts sooner. | `apps/desktop/src/cli/extra-commands.ts:156` |
| 80 | `popper rename <runId> <name>` / None / Renames a review. | `apps/desktop/src/cli/extra-commands.ts:174`; `apps/desktop/src/cli/extra-commands.ts:190` |
| 81 | `popper archive <runId>` / None / Archives a finished review. | `apps/desktop/src/cli/extra-commands.ts:169` |
| 82 | `popper delete <runId>` / `--yes` (required to delete) / Deletes an archived, finished review for good. | `apps/desktop/src/cli/extra-commands.ts:195`; `apps/desktop/src/cli/extra-commands.ts:219` |
| 83 | `popper saved` / `--limit` (1 or more) / Lists saved reviews from earlier app sessions. | `apps/desktop/src/cli/main.ts:878`; `apps/desktop/src/cli/main.ts:896` |
| 84 | `popper saved show <runId>` / None / Reads one saved review. | `apps/desktop/src/cli/main.ts:861` |
| 85 | `popper trace <runId>` / None / Prints the path of the run's diagnostic trace. | `apps/desktop/src/cli/main.ts:1067` |
| 89 | Answers a paused run. | `apps/desktop/src/cli/extra-commands.ts:256`; `apps/desktop/src/cli/extra-commands.ts:226` |
| 89 | The decision is one of these: | `apps/desktop/src/cli/extra-commands.ts:256`; `apps/desktop/src/cli/extra-commands.ts:226` |
| 92 | popper decide <runId> <pauseEventId> '{"action":"continue"}' | `packages/contracts/src/runs.ts:55` |
| 93 | popper decide <runId> <pauseEventId> '{"action":"stop"}' | `packages/contracts/src/runs.ts:55` |
| 94 | popper decide <runId> <pauseEventId> '{"action":"switch-agent","providerId":"codex"}' | `packages/contracts/src/runs.ts:55` |
| 101 | Starts a Popshot run. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506`; `apps/desktop/src/client/input.ts:62`; `apps/desktop/src/client/input.ts:63` |
| 101 | The target is a local folder or a website address starting with `https://`. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506`; `apps/desktop/src/client/input.ts:62`; `apps/desktop/src/client/input.ts:63` |
| 101 | An address starting with `http://` also works. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506`; `apps/desktop/src/client/input.ts:62`; `apps/desktop/src/client/input.ts:63` |
| 105 | `--objective` / What counts as a win. Required. / None | `apps/desktop/src/cli/main.ts:509`; `apps/desktop/src/cli/main.ts:511` |
| 106 | `--agent` / The agent. Required. / None | `apps/desktop/src/cli/main.ts:516` |
| 107 | `--check-model` / A second, blind check model for High findings. / Off | `apps/desktop/src/cli/main.ts:520`; `apps/desktop/src/cli/main.ts:519` |
| 108 | `--max-ticks` / How many turns the run may spend. / Unset | `apps/desktop/src/cli/main.ts:524`; `apps/desktop/src/cli/main.ts:525` |
| 109 | `--wait` / Waits and prints the findings. / Off | `apps/desktop/src/cli/main.ts:527` |
| 110 | `--timeout` / Seconds `--wait` waits. / 10800 | `apps/desktop/src/cli/main.ts:528` |
| 113 | popper popshot https://staging.example.com --agent claude --objective "Find authentication bypasses" --wait | Example. Flags:; `apps/desktop/src/cli/main.ts:501` |
| 120 | `popper popshots` / None / Lists Popshot runs. | `apps/desktop/src/cli/extra-commands.ts:44` |
| 121 | `popper popshot-show <runId>` / `--prompt` / Shows a run and its findings. | `apps/desktop/src/cli/extra-commands.ts:258`; `apps/desktop/src/cli/extra-commands.ts:291` |
| 122 | `popper popshot-direct <runId> <instruction>` / None / Gives a running Popshot a new instruction. | `apps/desktop/src/cli/extra-commands.ts:318` |
| 128 | `popper agents` / None / Lists agents, models, efforts and which are on. | `apps/desktop/src/cli/main.ts:916` |
| 129 | `popper app` / None / Opens the POPPER window, and starts POPPER if needed. | `apps/desktop/src/cli/main.ts:1049` |
| 130 | `popper doctor` / None / Checks the connection, app, agents and `PATH`. | `apps/desktop/src/cli/main.ts:1115` |
| 131 | `popper mcp install` / `--agent <id>`, repeat for more / Adds the MCP server to your agents. With no `--agent`, it uses detected agents that need it. | `apps/desktop/src/cli/main.ts:958`; `apps/desktop/src/cli/main.ts:978` |
| 132 | `popper mcp remove` / `--agent <id>`, repeat for more / Removes it. With no `--agent`, it removes it from each agent that has it. | `apps/desktop/src/cli/main.ts:959`; `apps/desktop/src/cli/main.ts:979` |
| 133 | `popper mcp status` / None / Shows where it's installed. | `apps/desktop/src/cli/main.ts:1021` |
| 134 | `popper ui` / None / Opens the menu in a terminal. | `apps/desktop/src/cli/main.ts:1290` |
| 136 | See [agent IDs](/mcp/install#agent-ids) for `--agent` values. | Link or section intro. No product fact. |
| 138 | For PopFood, see [PopFood commands](/cli/popfood-commands). | Link or section intro. No product fact. |
| 144 | `0` / Success | `apps/desktop/src/cli/main.ts:100` |
| 145 | `1` / Usage error | `apps/desktop/src/cli/main.ts:101` |
| 146 | `2` / The command or run failed | `apps/desktop/src/cli/main.ts:102` |
| 147 | `3` / POPPER isn't running | `apps/desktop/src/cli/main.ts:103` |
| 148 | `4` / A wait timed out | `apps/desktop/src/cli/main.ts:104` |
| 149 | `5` / `--fail-on` matched | `apps/desktop/src/cli/main.ts:105` |
| 150 | `130` / Interrupted | `apps/desktop/src/cli/main.ts:106` |
| 152 | Next: | Link or section intro. No product fact. |
| 152 | [PopFood commands](/cli/popfood-commands). | Link or section intro. No product fact. |
| 152 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `cli/popfood-commands.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Start, follow and manage PopFood tests from your terminal. | Link or section intro. No product fact. |
| 7 | All PopFood commands accept `--json` and `--no-start`. | `apps/desktop/src/cli/popfood-commands.ts:137`; `apps/desktop/src/cli/popfood-commands.ts:139` |
| 11 | The target is one of these: | Link or section intro. No product fact. |
| 13 | A website, such as `https://staging.myapp.com`. | `apps/desktop/src/cli/popfood-commands.ts:79` |
| 14 | A Mac app name. | `apps/desktop/src/cli/popfood-commands.ts:95` |
| 15 | A local folder. | `apps/desktop/src/cli/popfood-commands.ts:94` |
| 16 | An iOS Simulator app: | `apps/desktop/src/cli/popfood-commands.ts:76`; `apps/desktop/src/cli/popfood-commands.ts:87` |
| 16 | `ios:<simulator id>/<bundle id>`. | `apps/desktop/src/cli/popfood-commands.ts:76`; `apps/desktop/src/cli/popfood-commands.ts:87` |
| 17 | An Android emulator app: | `apps/desktop/src/cli/popfood-commands.ts:76`; `apps/desktop/src/cli/popfood-commands.ts:87` |
| 17 | `android:<emulator serial>/<package>`. | `apps/desktop/src/cli/popfood-commands.ts:76`; `apps/desktop/src/cli/popfood-commands.ts:87` |
| 21 | `--focus` / What to test. Required. / None | `apps/desktop/src/cli/popfood-commands.ts:214`; `apps/desktop/src/cli/popfood-commands.ts:215` |
| 22 | `--agent` / `claude` or `codex` / `claude` | `apps/desktop/src/cli/popfood-commands.ts:217`; `apps/desktop/src/cli/popfood-commands.ts:100` |
| 23 | `--model` / The model to use. / Unset | `apps/desktop/src/cli/popfood-commands.ts:218` |
| 24 | `--effort` / `low`, `standard`, `high` or `maximum` / Unset | `apps/desktop/src/cli/popfood-commands.ts:102` |
| 25 | `--depth` / `quick`, `thorough` or `every-inch` / `thorough` | `apps/desktop/src/cli/popfood-commands.ts:220`; `apps/desktop/src/cli/popfood-commands.ts:97` |
| 26 | `--screens` / `desktop`, `phone` or `both`. Used for websites and repo folders. / `desktop` | `apps/desktop/src/cli/popfood-commands.ts:221`; `apps/desktop/src/cli/popfood-commands.ts:106`; `apps/desktop/src/cli/popfood-commands.ts:121` |
| 27 | `--account` / `none`, `manual`, `login` or `agent-email` / `none` | `apps/desktop/src/cli/popfood-commands.ts:222`; `apps/desktop/src/cli/popfood-commands.ts:109` |
| 28 | `--login-file` / A file of test logins. Use only with `--account login`. / Unset | `apps/desktop/src/cli/popfood-commands.ts:299`; `apps/desktop/src/cli/popfood-commands.ts:291` |
| 29 | `--agent-email` / A saved test inbox address, or `auto`. Use only with `--account agent-email`. / `auto` | `apps/desktop/src/cli/popfood-commands.ts:277`; `apps/desktop/src/cli/popfood-commands.ts:310` |
| 30 | `--payment` / `stripe-success`, `stripe-decline`, `stripe-3ds`, `chargebee-test` or `paypal-sandbox` / None | `packages/contracts/src/popfood.ts:125`; `apps/desktop/src/cli/popfood-commands.ts:131` |
| 31 | `--allow-destructive` / Turns on the allow-destructive setting for the run. / Off | `apps/desktop/src/cli/popfood-commands.ts:226`; `apps/desktop/src/cli/popfood-commands.ts:132` |
| 32 | `--no-ask` / Turns on the no-ask setting for the run. / Off | `apps/desktop/src/cli/popfood-commands.ts:229`; `apps/desktop/src/cli/popfood-commands.ts:133` |
| 33 | `--wait` / Waits and prints the report. / Off | `apps/desktop/src/cli/popfood-commands.ts:230` |
| 34 | `--timeout` / Seconds `--wait` waits. / The depth's time limit plus 300 seconds | `apps/desktop/src/cli/popfood-commands.ts:59`; `apps/desktop/src/cli/popfood-commands.ts:57` |
| 35 | `--fail-on` / With `--wait` only. Takes `critical`, `high`, `medium` or `low`. Repeat findings don't count. / Off | `apps/desktop/src/cli/popfood-commands.ts:242`; `apps/desktop/src/cli/popfood-commands.ts:153`; `apps/desktop/src/client/input.ts:107` |
| 37 | Card numbers never go on the command line. | `apps/desktop/src/cli/popfood-commands.ts:112` |
| 39 | With `--wait`, the default waits are 1200 seconds for `quick`, 3000 for `thorough` and 7500 for `every-inch`. | `packages/engine-popfood/src/budget.ts:13`; `packages/engine-popfood/src/budget.ts:14`; `packages/engine-popfood/src/budget.ts:15`; `apps/desktop/src/cli/popfood-commands.ts:57` |
| 41 | With `--wait`, a complete run exits 0. | `apps/desktop/src/cli/popfood-commands.ts:340`; `apps/desktop/src/cli/popfood-commands.ts:342`; `apps/desktop/src/cli/popfood-commands.ts:244` |
| 41 | A stopped or failed run exits 2. | `apps/desktop/src/cli/popfood-commands.ts:340`; `apps/desktop/src/cli/popfood-commands.ts:342`; `apps/desktop/src/cli/popfood-commands.ts:244` |
| 41 | A timeout exits 4. | `apps/desktop/src/cli/popfood-commands.ts:340`; `apps/desktop/src/cli/popfood-commands.ts:342`; `apps/desktop/src/cli/popfood-commands.ts:244` |
| 41 | A complete run that matches `--fail-on` exits 5. | `apps/desktop/src/cli/popfood-commands.ts:340`; `apps/desktop/src/cli/popfood-commands.ts:342`; `apps/desktop/src/cli/popfood-commands.ts:244` |
| 41 | A wrong flag exits 1. | `apps/desktop/src/cli/popfood-commands.ts:340`; `apps/desktop/src/cli/popfood-commands.ts:342`; `apps/desktop/src/cli/popfood-commands.ts:244` |
| 44 | popper popfood https://staging.myapp.com --focus "Sign up, then buy the Pro plan" --account agent-email --payment stripe-success --wait | Example. Flags:; `apps/desktop/src/cli/popfood-commands.ts:207` |
| 51 | `popper popfoods` / None / Lists PopFood runs. | `apps/desktop/src/cli/popfood-commands.ts:205` |
| 52 | `popper popfood-show <runId>` / `--fail-on` / Prints a run's report. A run ID starts with `pf-`. | `apps/desktop/src/cli/popfood-commands.ts:356`; `packages/contracts/src/popfood.ts:18`; `packages/contracts/src/popfood.ts:19` |
| 53 | `popper stop <runId>` / None / Stops a PopFood run. | `apps/desktop/src/cli/main.ts:763` |
| 54 | `popper popfood-emails remove <address-or-id>` / None / Removes a saved email and its inbox. If the inbox may still exist, POPPER says so. | `apps/desktop/src/cli/popfood-commands.ts:188`; `apps/desktop/src/cli/popfood-commands.ts:182` |
| 56 | Back to [CLI commands](/cli/commands) or the [Introduction](/). | Link or section intro. No product fact. |

## `mcp/install.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Add POPPER's MCP server to your coding agent. | Link or section intro. No product fact. |
| 7 | MCP is how a coding agent talks to other tools. | `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:144`; `apps/cli/README.md:7` |
| 7 | POPPER's MCP server lets your agent start reviews, wait for them and read findings. | `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:144`; `apps/cli/README.md:7` |
| 13 | In POPPER, open **Settings**, then **Integrations**. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:42` |
| 16 | In the **Agent tools and skill** card, click **Connect agents**. | `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:127`; `apps/desktop/src/renderer/features/settings-providers/integrations.tsx:136`; `apps/desktop/src/renderer/features/settings-providers/install-mcp.tsx:103` |
| 19 | Tick the agents you use. | `apps/desktop/src/renderer/features/settings-providers/install-mcp.tsx:264` |
| 22 | Click **Install**. | `apps/desktop/src/renderer/features/settings-providers/install-mcp.tsx:357`; `apps/desktop/src/renderer/features/settings-providers/install-mcp.tsx:90` |
| 22 | Restart the agents you changed. | `apps/desktop/src/renderer/features/settings-providers/install-mcp.tsx:357`; `apps/desktop/src/renderer/features/settings-providers/install-mcp.tsx:90` |
| 26 | POPPER adds its tools and the `/popper` skill to each agent you pick. | `apps/desktop/src/renderer/features/settings-providers/install-mcp.tsx:249` |
| 29 | In your agent's MCP settings, the server is saved under the key `gawblin`. | `apps/desktop/src/main/features/mcp-install/install.ts:498` |
| 29 | Look for that name. | `apps/desktop/src/main/features/mcp-install/install.ts:498` |
| 35 | popper mcp install                      # detected agents that need it | `apps/desktop/src/cli/main.ts:958` |
| 36 | popper mcp install --agent claude-code  # one agent, repeat the flag for more | `apps/desktop/src/cli/main.ts:958` |
| 37 | popper mcp status                       # where it's installed | `apps/desktop/src/cli/main.ts:1021` |
| 38 | popper mcp remove --agent codex         # remove it | `apps/desktop/src/cli/main.ts:999` |
| 41 | POPPER backs up a config file before it changes it. | `apps/desktop/src/main/features/mcp-install/install.ts:888`; `apps/desktop/src/main/features/mcp-install/install.ts:489` |
| 41 | If it can't safely read a file, it leaves the file alone. | `apps/desktop/src/main/features/mcp-install/install.ts:888`; `apps/desktop/src/main/features/mcp-install/install.ts:489` |
| 45 | Use these values with `--agent`. | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541`; `apps/desktop/src/renderer/features/settings-providers/contracts.ts:573` |
| 45 | POPPER may ask you to add the server by hand for some agents. | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541`; `apps/desktop/src/renderer/features/settings-providers/contracts.ts:573` |
| 49 | `claude-code` / `codex` / `grok` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 50 | `cursor` / `oh-my-pi` / `antigravity` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 51 | `gemini-cli` / `opencode` / `kimi` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 52 | `kilo` / `copilot` / `factory` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 53 | `qwen` / `cline` / `goose` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 54 | `auggie` / `amp` / `kiro` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 55 | `junie` / `vibe` / `hermes` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 56 | `openclaw` / `codebuddy` / `pi` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 57 | `qoder` / `devin` / `muse` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 58 | `prime` / `mimo` / | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 60 | Next: | Link or section intro. No product fact. |
| 60 | [MCP tools](/mcp/tools). | Link or section intro. No product fact. |
| 60 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `mcp/tools.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Every tool on POPPER's MCP server and every input it takes. | Link or section intro. No product fact. |
| 7 | The server calls itself `popper`, version `0.1.0`. | `apps/desktop/src/mcp/server.ts:267` |
| 7 | Your agent picks tools from what you ask. | `apps/desktop/src/mcp/server.ts:267` |
| 10 | Many tool descriptions tell your agent to act only when you ask. | `apps/desktop/src/mcp/server.ts:27`; `apps/desktop/src/mcp/extra-tools.ts:164` |
| 10 | Your agent decides whether to follow that. | `apps/desktop/src/mcp/server.ts:27`; `apps/desktop/src/mcp/extra-tools.ts:164` |
| 10 | Check each action before you approve it. | `apps/desktop/src/mcp/server.ts:27`; `apps/desktop/src/mcp/extra-tools.ts:164` |
| 15 | 13 tools also answer to an older `gawblin_` name. | `apps/desktop/src/mcp/server.ts:241`; `apps/desktop/src/mcp/server.ts:247`; `apps/desktop/src/mcp/extra-tools.ts:166`; `apps/desktop/src/mcp/server.ts:240`; Count: 13 legacy + 13 aliases + 23 extra = 49 |
| 15 | Each one has the same inputs as its `popper_` twin. | `apps/desktop/src/mcp/server.ts:241`; `apps/desktop/src/mcp/server.ts:247`; `apps/desktop/src/mcp/extra-tools.ts:166`; `apps/desktop/src/mcp/server.ts:240`; Count: 13 legacy + 13 aliases + 23 extra = 49 |
| 15 | Those are `list_agents`, `start_review`, `start_reviews`, `list_runs`, `get_run`, `wait_for_run`, `run_report`, `stop_run`, `decide_pause`, `reject_finding`, `restore_finding`, `list_saved_reviews` and `read_saved_review`. | `apps/desktop/src/mcp/server.ts:241`; `apps/desktop/src/mcp/server.ts:247`; `apps/desktop/src/mcp/extra-tools.ts:166`; `apps/desktop/src/mcp/server.ts:240`; Count: 13 legacy + 13 aliases + 23 extra = 49 |
| 15 | With the 23 other `popper_` tools, the server lists 49 names. | `apps/desktop/src/mcp/server.ts:241`; `apps/desktop/src/mcp/server.ts:247`; `apps/desktop/src/mcp/extra-tools.ts:166`; `apps/desktop/src/mcp/server.ts:240`; Count: 13 legacy + 13 aliases + 23 extra = 49 |
| 21 | `runId` / A run's ID. | `apps/desktop/src/mcp/server.ts:30` |
| 22 | `findingId` / A finding's ID. | `apps/desktop/src/mcp/server.ts:31` |
| 23 | `AgentInput` / `providerId` (required, from `popper_list_agents`), optional `model`, optional `effort` (`low`, `standard`, `high` or `maximum`). | `apps/desktop/src/client/client.ts:178`; `apps/desktop/src/client/client.ts:180`; `packages/contracts/src/base.ts:73` |
| 29 | `popper_list_agents` / None / Lists agents, models, efforts and review defaults. | `apps/desktop/src/mcp/server.ts:36` |
| 30 | `popper_start_review` / See the next table. / Starts one review. | `apps/desktop/src/mcp/server.ts:52` |
| 31 | `popper_start_reviews` / `reviews`: 1 to 10 review inputs / Starts several reviews. Each one succeeds or fails on its own. | `apps/desktop/src/mcp/server.ts:62`; `apps/desktop/src/mcp/server.ts:66` |
| 32 | `popper_prepare_folder` / `path` / Gets a folder ready ahead of its review. Answers `started`, `not-a-folder`, `refused` or `busy`. | `apps/desktop/src/mcp/extra-tools.ts:255` |
| 38 | `target` / Yes / See below. | `apps/desktop/src/client/client.ts:211` |
| 39 | `reviewAgent` / Yes / An `AgentInput`. | `apps/desktop/src/client/client.ts:223` |
| 40 | `validateAgent` / Yes / An `AgentInput`. | `apps/desktop/src/client/client.ts:224` |
| 41 | `depth` / No / Fast, Standard or Thorough. The tool says it defaults to Standard. Older depth words also work. | `apps/desktop/src/client/client.ts:218` |
| 42 | `reviewerMode` / No / `parallel` or `single`. The tool says it defaults to `parallel`. | `apps/desktop/src/client/client.ts:221`; `apps/desktop/src/client/client.ts:220` |
| 43 | `customReview` / No / What to focus on, up to 8,000 characters. | `apps/desktop/src/client/client.ts:226` |
| 44 | `commentOnPr` / No / The tool says it posts findings on the PR. It defaults to `false`. | `apps/desktop/src/client/client.ts:229` |
| 45 | `reviewScope` / No / Folders only. `all` reviews every file. By default, POPPER reviews uncommitted changes. | `apps/desktop/src/client/client.ts:233` |
| 47 | If you leave out `depth`, `reviewerMode`, `customReview` or `commentOnPr`, POPPER uses its New Review defaults. | `apps/desktop/src/client/client.ts:277`; `apps/desktop/src/client/client.ts:283`; `apps/desktop/src/client/client.ts:286`; `apps/desktop/src/client/client.ts:287` |
| 49 | A `target` is one of these: | Link or section intro. No product fact. |
| 51 | A folder: | `apps/desktop/src/client/client.ts:192`; `apps/desktop/src/client/client.ts:194` |
| 51 | `kind` set to `folder`, and an absolute `path`. | `apps/desktop/src/client/client.ts:192`; `apps/desktop/src/client/client.ts:194` |
| 52 | A repository: | `apps/desktop/src/client/client.ts:198`; `apps/desktop/src/client/client.ts:177`; `apps/desktop/src/client/client.ts:201` |
| 52 | `kind` set to `repo`, `repository` as `owner/name`, and an optional `ref`. | `apps/desktop/src/client/client.ts:198`; `apps/desktop/src/client/client.ts:177`; `apps/desktop/src/client/client.ts:201` |
| 53 | A pull request: | `apps/desktop/src/client/client.ts:205`; `apps/desktop/src/client/client.ts:207` |
| 53 | `kind` set to `pr`, `repository` and `number`. | `apps/desktop/src/client/client.ts:205`; `apps/desktop/src/client/client.ts:207` |
| 59 | `popper_list_runs` / None / Lists review runs in the open app. | `apps/desktop/src/mcp/server.ts:95` |
| 60 | `popper_get_run` / `runId` / Reads phase, status, outcome and findings. | `apps/desktop/src/mcp/server.ts:107` |
| 61 | `popper_wait_for_run` / `runId`, optional `timeoutSeconds` (1 to 1800, default 300) / Waits until the run ends or time is up. | `apps/desktop/src/mcp/server.ts:117`; `apps/desktop/src/mcp/server.ts:121`; `apps/desktop/src/mcp/server.ts:122` |
| 62 | `popper_run_report` / `runId` / Returns a short Markdown report. | `apps/desktop/src/mcp/server.ts:135` |
| 63 | `popper_get_events` / `runId`, `since` (0 or more) / Reads events after a number. | `apps/desktop/src/mcp/extra-tools.ts:195`; `apps/desktop/src/mcp/extra-tools.ts:196` |
| 64 | `popper_get_history` / `runId` / Reads finding history. | `apps/desktop/src/mcp/extra-tools.ts:208` |
| 65 | `popper_list_saved_reviews` / None / Lists saved reviews from earlier sessions. | `apps/desktop/src/mcp/server.ts:209` |
| 66 | `popper_read_saved_review` / `runId` / Reads one saved review. | `apps/desktop/src/mcp/server.ts:226` |
| 67 | `popper_trace_path` / `runId` / Returns the diagnostic trace path. | `apps/desktop/src/mcp/extra-tools.ts:299` |
| 68 | `popper_status` / None / Checks POPPER's background host. | `apps/desktop/src/mcp/extra-tools.ts:183` |
| 74 | `popper_stop_run` / `runId` / Stops a running review. | `apps/desktop/src/mcp/server.ts:143` |
| 75 | `popper_decide_pause` / `runId`, `pauseEventId` (the `run.paused` event ID from `popper_get_run`), `decision` / Answers a paused run. | `apps/desktop/src/mcp/server.ts:154`; `apps/desktop/src/mcp/server.ts:158` |
| 76 | `popper_resume_run` / `runId` / Resumes an interrupted review as a new run. | `apps/desktop/src/mcp/extra-tools.ts:218` |
| 77 | `popper_verify_rest` / `runId` / Checks the remaining findings. | `apps/desktop/src/mcp/extra-tools.ts:230` |
| 78 | `popper_suggest_patch` / `runId`, `findingId` / Prepares a patch in a scratch copy. Your project stays unchanged. | `apps/desktop/src/mcp/extra-tools.ts:242` |
| 79 | `popper_reject_finding` / `runId`, `findingId`, `reason` (up to 2,000 characters) / Marks a finding rejected by you. | `apps/desktop/src/mcp/server.ts:180`; `apps/desktop/src/mcp/server.ts:184` |
| 80 | `popper_restore_finding` / `runId`, `findingId` / Undoes your rejection. | `apps/desktop/src/mcp/server.ts:197` |
| 81 | `popper_archive_run` / `runId` / Archives a review. | `apps/desktop/src/mcp/extra-tools.ts:265` |
| 82 | `popper_rename_run` / `runId`, `name` (up to 200 characters) / Renames a review. | `apps/desktop/src/mcp/extra-tools.ts:275`; `apps/desktop/src/mcp/extra-tools.ts:276` |
| 83 | `popper_delete_run` / `runId`, `confirm` (must be `true`) / Permanently deletes an archived, finished review. | `apps/desktop/src/mcp/extra-tools.ts:287`; `apps/desktop/src/mcp/extra-tools.ts:288` |
| 85 | A `decision` is one of these: | Link or section intro. No product fact. |
| 87 | `{ "action": "continue" }` | `packages/contracts/src/runs.ts:55` |
| 88 | `{ "action": "stop" }` | `packages/contracts/src/runs.ts:55` |
| 89 | `{ "action": "switch-agent", "providerId": "codex" }` | `packages/contracts/src/runs.ts:55` |
| 95 | `popper_start_popshot` / `folder`, `objective`, `agent`, and optional `depth`, `checkModel`, `maxTicks` / Starts a Popshot run. | `apps/desktop/src/mcp/extra-tools.ts:307`; `apps/desktop/src/mcp/extra-tools.ts:322` |
| 96 | `popper_list_popshot` / None / Lists Popshot runs, past ones too. | `apps/desktop/src/mcp/extra-tools.ts:169` |
| 97 | `popper_get_popshot` / `runId` / Reads a run and its saved findings. | `apps/desktop/src/mcp/extra-tools.ts:344` |
| 98 | `popper_wait_for_popshot` / `runId`, optional `timeoutSeconds` (up to 1800, default 300) / Waits for a run. | `apps/desktop/src/mcp/extra-tools.ts:356`; `apps/desktop/src/mcp/extra-tools.ts:360`; `apps/desktop/src/mcp/extra-tools.ts:363` |
| 99 | `popper_direct_popshot` / `runId`, `instruction` (up to 8,000 characters) / Gives a running Popshot a new instruction. | `apps/desktop/src/mcp/extra-tools.ts:385`; `apps/desktop/src/mcp/extra-tools.ts:388` |
| 100 | `popper_stop_popshot` / `runId` / Stops a run. | `apps/desktop/src/mcp/extra-tools.ts:373` |
| 102 | For `popper_start_popshot`: | Link or section intro. No product fact. |
| 104 | `folder` is an absolute folder path, or a website address starting with `http://` or `https://`. | `apps/desktop/src/mcp/extra-tools.ts:311`; `apps/desktop/src/mcp/extra-tools.ts:314` |
| 105 | `objective` is up to 8,000 characters. | `apps/desktop/src/mcp/extra-tools.ts:316` |
| 106 | `agent` is an `AgentInput`. | `apps/desktop/src/mcp/extra-tools.ts:317` |
| 107 | `depth` is `low`, `standard`, `high` or `maximum`. | `apps/desktop/src/mcp/extra-tools.ts:320` |
| 107 | If you leave it out, it follows the agent's effort. | `apps/desktop/src/mcp/extra-tools.ts:320` |
| 108 | `checkModel` is a model name. | `apps/desktop/src/mcp/extra-tools.ts:322` |
| 109 | `maxTicks` is a whole number up to 10,000. | `apps/desktop/src/mcp/extra-tools.ts:324` |
| 115 | `popper_start_popfood` / See the next table. / Starts a PopFood run on a website or Mac app. | `apps/desktop/src/mcp/extra-tools.ts:413`; `apps/desktop/src/mcp/extra-tools.ts:414` |
| 116 | `popper_list_popfood` / None / Lists PopFood runs, past ones too. | `apps/desktop/src/mcp/extra-tools.ts:400` |
| 117 | `popper_get_popfood` / `runId` / Reads a run, its findings and any waiting question. | `apps/desktop/src/mcp/extra-tools.ts:432` |
| 118 | `popper_wait_for_popfood` / `runId`, optional `timeoutSeconds` (up to 1800, default 300) / Waits for a run. | `apps/desktop/src/mcp/extra-tools.ts:441`; `apps/desktop/src/mcp/extra-tools.ts:448`; `apps/desktop/src/mcp/extra-tools.ts:445` |
| 119 | `popper_stop_popfood` / `runId` / Stops a run. | `apps/desktop/src/mcp/extra-tools.ts:455` |
| 120 | `popper_answer_popfood` / `runId`, `askId` (up to 64 characters), `answer` / Answers a waiting question, or skips it. | `apps/desktop/src/mcp/extra-tools.ts:467`; `apps/desktop/src/mcp/extra-tools.ts:470` |
| 122 | An `answer` is `{ "text": "..." }`, up to 2,000 characters, or `{ "skip": true }`. | `apps/desktop/src/mcp/extra-tools.ts:472`; `apps/desktop/src/mcp/extra-tools.ts:473`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 122 | Only you can give a text answer for a blocked action or a site password. | `apps/desktop/src/mcp/extra-tools.ts:472`; `apps/desktop/src/mcp/extra-tools.ts:473`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 122 | Your agent can skip those. | `apps/desktop/src/mcp/extra-tools.ts:472`; `apps/desktop/src/mcp/extra-tools.ts:473`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 128 | `target` / Yes / A website: `kind` `website`, `url`, and `owned` set to `true`. Or a Mac app: `kind` `mac-app` and `app`. | `apps/desktop/src/mcp/extra-tools.ts:62`; `apps/desktop/src/mcp/extra-tools.ts:64`; `apps/desktop/src/mcp/extra-tools.ts:66` |
| 129 | `focus` / Yes / What to test, up to 8,000 characters. | `apps/desktop/src/mcp/extra-tools.ts:68` |
| 130 | `depth` / No / `quick`, `thorough` or `every-inch`. Default `thorough`. | `packages/contracts/src/popfood.ts:113`; `apps/desktop/src/mcp/extra-tools.ts:116` |
| 131 | `screens` / No / `desktop`, `phone` or `both`. Used for websites. | `packages/contracts/src/popfood.ts:120`; `apps/desktop/src/mcp/extra-tools.ts:117` |
| 132 | `agent` / No / `claude` or `codex`. Default `claude`. | `packages/contracts/src/popfood.ts:11`; `apps/desktop/src/mcp/extra-tools.ts:120` |
| 133 | `model` / No / A model name. | `apps/desktop/src/mcp/extra-tools.ts:72` |
| 134 | `effort` / No / `low`, `standard`, `high` or `maximum`. | `apps/desktop/src/mcp/extra-tools.ts:73`; `packages/contracts/src/base.ts:73` |
| 135 | `account` / No / `mode` is `none` (default), `sign-in-manually`, `agent-creates` with `emailId`, or `agent-email` with an optional `address`. | `apps/desktop/src/mcp/extra-tools.ts:74`; `apps/desktop/src/mcp/extra-tools.ts:79`; `apps/desktop/src/mcp/extra-tools.ts:123` |
| 136 | `payment` / No / `mode` is `none` (default), or `preset` with a `preset` value. | `apps/desktop/src/mcp/extra-tools.ts:93`; `apps/desktop/src/mcp/extra-tools.ts:124` |
| 138 | The `preset` values are `stripe-success`, `stripe-decline`, `stripe-3ds`, `chargebee-test` and `paypal-sandbox`. | `packages/contracts/src/popfood.ts:125` |
| 140 | For `agent-email`, leave out `address` to make a new test inbox. | `apps/desktop/src/mcp/extra-tools.ts:88` |
| 140 | Your agent should do that only when you ask. | `apps/desktop/src/mcp/extra-tools.ts:88` |
| 142 | A local repo run starts only from the app or the CLI. | `apps/desktop/src/mcp/extra-tools.ts:414`; `apps/desktop/src/mcp/extra-tools.ts:414` |
| 142 | Logins, cards and OKs for actions you can't undo never go through MCP. | `apps/desktop/src/mcp/extra-tools.ts:414`; `apps/desktop/src/mcp/extra-tools.ts:414` |
| 144 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## Writer notes for the checker

### Two review-mode defaults (each in its own context)
- CLI and MCP: the app's new-review default is `parallel` (`apps/desktop/src/main/features/mcp-server/control-socket.ts`, `reviewerMode: "parallel"`). The MCP field text also says "Defaults to parallel." (`apps/desktop/src/client/client.ts`).
- GitHub PR profile: the default is `single` (`apps/desktop/src/renderer/features/github-reviews/settings-reference.ts`, `profile.reviewerMode`; `apps/desktop/src/main/features/github-reviews/compose.ts:49`).

### Left out on purpose (not proved)
- Mac app download address. The pages say "Download for Mac" and give no link. The old navbar download button is removed.
- Dollar prices and the plan table. No page names a plan.
- GitHub App name, slug, ID and permission list.
- What `--force`, `--heavy`, `--allow-destructive` and `--no-ask` change in a run. The pages only name them.
- PopFood permissions walkthrough.
- Standalone-only commands (`serve`, `mcp serve`, `config`, `login`, `logout`, `account`, `skill`). `apps/cli/README.md` says the CLI ships with the app and npm is not offered now.
- The hidden `--lab` flag of `popper review`.
- Competitor price claim in the brand file.

### Pages from the old draft that are not in this change
The old draft (`feat/knowledge-base`) is unchanged. These pages were not proved against today's code, so they are not published here. Several name controls that a search of today's code did not find (for example a `Providers` settings tab, an `Install MCP` button, the flag `--allow-irreversible`, and the live-check URL form).
- `account/settings.mdx`
- `account/sign-in.mdx`
- `account/your-data.mdx`
- `get-started/connect-your-ai.mdx`
- `get-started/how-popper-keeps-code-safe.mdx`
- `get-started/install.mdx`
- `help/faq.mdx`
- `help/get-help.mdx`
- `help/troubleshooting.mdx`
- `mcp/agent-skill.mdx`
- `phone/use-your-phone.mdx`
- `popfood/accounts-and-emails.mdx`
- `popfood/permissions.mdx`
- `popfood/start-a-run.mdx`
- `popshot/prove-a-fix.mdx`
- `popshot/read-results.mdx`
- `popshot/start-a-hunt.mdx`
- `review/apply-a-fix.mdx`
- `review/live-checks.mdx`
- `review/read-findings.mdx`
- `review/review-depths.mdx`
- `review/run-a-review.mdx`
- `review/saved-reviews-and-exports.mdx`
- `review/schedules.mdx`