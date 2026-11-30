# Docs claims ledger

Every sentence, table row and command line on the published pages, with its proof.

- Paths are relative to the Popper code repo (`gawblin`), branch `main`, commit `4a0d3c46f`.
- Line numbers were found by a script that matches text on that line.
- "Owner-approved claim" means brand copy the owner approved. It was not checked against code.
- Frontmatter `description` lines are claims too, so they are listed.


## `index.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | POPPER runs code reviews on your Mac with an AI subscription or API key you already use. | `apps/desktop/src/renderer/features/onboarding/copy.ts:22`; `apps/desktop/src/renderer/features/onboarding/copy.ts:58-60` |
| 7 | POPPER is a Mac app that reviews your code. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:162-222` |
| 7 | It shows you findings, with a suggested fix when it has one. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:162-222` |
| 11 | **Unlimited local code reviews.** | `design/night-web/src/home/sections/Faq.tsx:20-22`; `apps/desktop/src/renderer/features/onboarding/copy.ts:58-60` |
| 11 | Run as many as you like. | `design/night-web/src/home/sections/Faq.tsx:20-22`; `apps/desktop/src/renderer/features/onboarding/copy.ts:58-60` |
| 11 | Your AI provider's usage limits still apply. | `design/night-web/src/home/sections/Faq.tsx:20-22`; `apps/desktop/src/renderer/features/onboarding/copy.ts:58-60` |
| 12 | **Uses your existing subscriptions.** | `packages/providers/src/detection.ts:29-51`; `packages/providers/src/sign-in.ts:15-24` |
| 12 | Set up the agent you use. | `packages/providers/src/detection.ts:29-51`; `packages/providers/src/sign-in.ts:15-24` |
| 12 | Supported agents include Claude Code, Codex, Grok, Cursor, OpenCode, AntiGravity, Pi, Muse, OMP, Hermes and OpenClaw. | `packages/providers/src/detection.ts:29-51`; `packages/providers/src/sign-in.ts:15-24` |
| 13 | **Or use your own API keys.** | Owner-approved claim; `brand/BRAND-VOICE.md:47` |
| 13 | Bring a key if you'd rather. | Owner-approved claim; `brand/BRAND-VOICE.md:47` |
| 14 | **Findings with proof.** | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 14 | When available, you get evidence, a 0 to 100 risk score and a suggested fix. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 14 | POPPER labels what it couldn't verify. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 20 | Install POPPER and run one review, step by step. | Link or section intro. No product fact. |
| 23 | Get a review on your pull requests. | Link or section intro. No product fact. |
| 31 | Reviews your code and lists the bugs. | `apps/desktop/src/renderer/features/onboarding/copy.ts:17` |
| 34 | Attacks your code or website to find security holes. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506` |
| 37 | Uses your app like a real person and reports the bugs. | `apps/desktop/src/cli/popfood-commands.ts:352` |
| 45 | CLI commands, flags and examples. | Link or section intro. No product fact. |
| 45 | PopFood has its own page. | Link or section intro. No product fact. |
| 48 | The tools POPPER gives your coding agent. | `apps/desktop/src/mcp/server.ts:241-292` |

## `quickstart.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Install POPPER, run one local review and learn how to read the results. | `apps/desktop/src/shared/empty-run.ts:150-165`; `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 7 | In this lesson you install POPPER, connect an AI agent, and review one folder. | Link or section intro. No product fact. |
| 11 | You need these: | Link or section intro. No product fact. |
| 13 | A Mac. | `apps/cli/README.md:7` |
| 14 | An AI coding agent, such as Claude Code or Codex. | `apps/desktop/src/renderer/features/onboarding/copy.ts:22` |
| 14 | An API key works too. | `apps/desktop/src/renderer/features/onboarding/copy.ts:22` |
| 15 | A Git project folder with an uncommitted change to a source code file. | `apps/desktop/src/shared/empty-run.ts:150-165`; `packages/engine-finder/src/selection.ts:96-130` |
| 21 | On the [POPPER website](https://popper.buzz), click **Download for Mac**. | `design/night-web/src/home/Nav.tsx:135-138`; `design/night-web/src/home/sections/Final.tsx:36-81`; `docs.json` logo link. Installer delivery after sign-up is not verified. |
| 21 | Sign up or sign in if the site asks. | `design/night-web/src/home/Nav.tsx:135-138`; `design/night-web/src/home/sections/Final.tsx:36-81`; `docs.json` logo link. Installer delivery after sign-up is not verified. |
| 21 | Then install POPPER and open it. | `design/night-web/src/home/Nav.tsx:135-138`; `design/night-web/src/home/sections/Final.tsx:36-81`; `docs.json` logo link. Installer delivery after sign-up is not verified. |
| 24 | The first run shows Welcome, Sign in, About you, Agents and Permissions screens. | `apps/desktop/src/renderer/features/onboarding/contracts.ts:20`; `apps/desktop/src/renderer/features/onboarding/contracts.ts:24`; `apps/desktop/src/renderer/features/onboarding/steps.ts:9`; `apps/desktop/src/renderer/features/onboarding/steps.ts:10` |
| 24 | You can skip steps with buttons such as **Continue without signing in**, **Not now** and **Skip for now**. | `apps/desktop/src/renderer/features/onboarding/contracts.ts:20`; `apps/desktop/src/renderer/features/onboarding/contracts.ts:24`; `apps/desktop/src/renderer/features/onboarding/steps.ts:9`; `apps/desktop/src/renderer/features/onboarding/steps.ts:10` |
| 26 | The Permissions screen is for testing your Mac apps. | `apps/desktop/src/renderer/features/onboarding/copy.ts:187`; `apps/desktop/src/renderer/features/onboarding/copy.ts:192` |
| 26 | You don't need it for this lesson. | `apps/desktop/src/renderer/features/onboarding/copy.ts:187`; `apps/desktop/src/renderer/features/onboarding/copy.ts:192` |
| 29 | You can skip this step for a local review. | `apps/desktop/src/renderer/features/onboarding/steps.ts:15-19`; `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:40-80`; `apps/desktop/src/renderer/features/account/screen.tsx:63`; `apps/desktop/src/renderer/features/account/screen.tsx:207-211` |
| 29 | To use your phone or Automation, open **Settings**, then **Account**. | `apps/desktop/src/renderer/features/onboarding/steps.ts:15-19`; `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:40-80`; `apps/desktop/src/renderer/features/account/screen.tsx:63`; `apps/desktop/src/renderer/features/account/screen.tsx:207-211` |
| 29 | Click **Connect** and sign in with your browser. | `apps/desktop/src/renderer/features/onboarding/steps.ts:15-19`; `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:40-80`; `apps/desktop/src/renderer/features/account/screen.tsx:63`; `apps/desktop/src/renderer/features/account/screen.tsx:207-211` |
| 32 | Open **Settings**, then **Agents**. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:12`; `apps/desktop/src/renderer/features/settings-providers/add-provider.tsx:690` |
| 32 | Click **Add provider** if your agent isn't in the list. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:12`; `apps/desktop/src/renderer/features/settings-providers/add-provider.tsx:690` |
| 34 | If an agent needs you to sign in, follow the steps POPPER shows. | `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:4-18`; `packages/providers/src/sign-in.ts:15-24`; `apps/desktop/src/renderer/features/settings-providers/detail.tsx:717` |
| 34 | Then click **Check sign-in**. | `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:4-18`; `packages/providers/src/sign-in.ts:15-24`; `apps/desktop/src/renderer/features/settings-providers/detail.tsx:717` |
| 34 | An agent that uses a key shows **Key saved** or **Key needed**. | `apps/desktop/src/renderer/features/settings-providers/auth-status.ts:4-18`; `packages/providers/src/sign-in.ts:15-24`; `apps/desktop/src/renderer/features/settings-providers/detail.tsx:717` |
| 37 | Click **New Review** in the sidebar. | `apps/desktop/src/renderer/sidebar.tsx:1828`; `apps/desktop/src/renderer/features/new-review/screen.tsx:521`; `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:652` |
| 37 | Under **Target**, pick **Folder** and choose your project. | `apps/desktop/src/renderer/sidebar.tsx:1828`; `apps/desktop/src/renderer/features/new-review/screen.tsx:521`; `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:652` |
| 37 | You can also drop a folder on the screen. | `apps/desktop/src/renderer/sidebar.tsx:1828`; `apps/desktop/src/renderer/features/new-review/screen.tsx:521`; `apps/desktop/src/renderer/features/new-review/screen.tsx:539`; `apps/desktop/src/renderer/features/new-review/screen.tsx:652` |
| 39 | In a git folder, POPPER reviews your uncommitted changes. | `apps/desktop/src/shared/empty-run.ts:157` |
| 42 | Under **Depth**, pick **Fast**. | `apps/desktop/src/renderer/features/new-review/screen.tsx:661`; `apps/desktop/src/renderer/features/new-review/model.ts:14`; `apps/desktop/src/renderer/features/new-review/model.ts:19`; `apps/desktop/src/renderer/features/new-review/model.ts:24`; `packages/contracts/src/review-level.ts:11` |
| 42 | The other choices are **Standard** and **Thorough**. | `apps/desktop/src/renderer/features/new-review/screen.tsx:661`; `apps/desktop/src/renderer/features/new-review/model.ts:14`; `apps/desktop/src/renderer/features/new-review/model.ts:19`; `apps/desktop/src/renderer/features/new-review/model.ts:24`; `packages/contracts/src/review-level.ts:11` |
| 45 | Under **Agents**, pick a **Review** agent and a **Validate** agent. | `apps/desktop/src/renderer/features/new-review/screen.tsx:704`; `apps/desktop/src/renderer/features/new-review/screen.tsx:788`; `apps/desktop/src/renderer/features/new-review/screen.tsx:834`; `apps/desktop/src/renderer/features/new-review/screen.tsx:779` |
| 45 | If you pick the same one twice, POPPER tells you two different agents catch more. | `apps/desktop/src/renderer/features/new-review/screen.tsx:704`; `apps/desktop/src/renderer/features/new-review/screen.tsx:788`; `apps/desktop/src/renderer/features/new-review/screen.tsx:834`; `apps/desktop/src/renderer/features/new-review/screen.tsx:779` |
| 48 | Click **Start local review**. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 48 | You can watch findings show up while the review runs. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 48 | POPPER checks them as it goes. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 48 | It labels any it could only partly confirm as **Partly confirmed**. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 48 | It labels any it couldn't verify as **Couldn't verify**. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 51 | Open a finding to see its **Impact**, **How it happens** and **How to fix**, when POPPER has them. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 51 | Reviews only read your code. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 51 | Check any suggested fix before you apply it. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 57 | POPPER found no new changes in your git folder. | `apps/desktop/src/shared/empty-run.ts:150-165`; `packages/engine-finder/src/selection.ts:96-130` |
| 57 | Make an uncommitted change to a source code file and start again, or review a pull request instead. | `apps/desktop/src/shared/empty-run.ts:150-165`; `packages/engine-finder/src/selection.ts:96-130` |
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
| 19 | **A target.** | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-291` |
| 19 | Pick a folder, a repository or a pull request. | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-291` |
| 19 | A Git folder reviews your uncommitted changes by default. | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-291` |
| 19 | A folder without Git gets scanned. | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-291` |
| 19 | To scan eligible files regardless of changes, choose **Whole folder**. | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-291` |
| 19 | In the CLI, use `--whole`. | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-291` |
| 19 | In MCP, set `reviewScope` to `all`. | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-291` |
| 21 | **A depth.** | `apps/desktop/src/renderer/features/new-review/model.ts:14`; `apps/desktop/src/renderer/features/new-review/model.ts:24` |
| 21 | Pick Fast, Standard or Thorough. | `apps/desktop/src/renderer/features/new-review/model.ts:14`; `apps/desktop/src/renderer/features/new-review/model.ts:24` |
| 23 | **Two agents.** | `apps/desktop/src/renderer/features/new-review/screen.tsx:776-780`; `apps/desktop/src/client/client.ts:233` |
| 23 | One agent reviews. | `apps/desktop/src/renderer/features/new-review/screen.tsx:776-780`; `apps/desktop/src/client/client.ts:233` |
| 23 | One agent validates. | `apps/desktop/src/renderer/features/new-review/screen.tsx:776-780`; `apps/desktop/src/client/client.ts:233` |
| 23 | You can pick a different agent for each. | `apps/desktop/src/renderer/features/new-review/screen.tsx:776-780`; `apps/desktop/src/client/client.ts:233` |
| 25 | **A focus, if you like.** | `apps/desktop/src/client/client.ts:227` |
| 25 | Tell the review what to look at, in plain words. | `apps/desktop/src/client/client.ts:227` |
| 29 | POPPER labels what it could verify. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 29 | When available, a finding has evidence, a risk score from 0 to 100 and a suggested fix. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 29 | Reviews only read your code, so you decide what to apply. | `apps/desktop/src/renderer/features/live-findings/checks.tsx:106-222`; `packages/contracts/src/checks.ts:60-76`; `packages/contracts/src/confirm-levels.ts:9-13`; `apps/desktop/src/renderer/features/live-findings/verdict-copy.ts:5` |
| 31 | You can reject a finding with a reason, and you can undo that later. | `apps/desktop/src/cli/main.ts:819`; `apps/desktop/src/cli/main.ts:842` |
| 35 | POPPER runs reviews on your Mac with your agents. | `apps/desktop/src/renderer/features/onboarding/copy.ts:97-100` |
| 35 | Your agents handle your code under your own setup with their AI providers. | `apps/desktop/src/renderer/features/onboarding/copy.ts:97-100` |
| 37 | When you connect a POPPER account, POPPER can sync your run reports to it. | `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 37 | A report can hold findings, code excerpts, evidence and fixes. | `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 37 | It doesn't include a copy of your whole repository. | `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 39 | When you mark a finding useful or not useful, POPPER sends feedback to your account. | `apps/desktop/src/renderer/features/settings-providers/data-privacy.tsx:173-175`; `packages/contracts/src/finding-feedback-rules.ts:212-219`; `packages/contracts/src/finding-feedback-rules.ts:373-398` |
| 39 | That's your vote, your note and the finding's text. | `apps/desktop/src/renderer/features/settings-providers/data-privacy.tsx:173-175`; `packages/contracts/src/finding-feedback-rules.ts:212-219`; `packages/contracts/src/finding-feedback-rules.ts:373-398` |
| 39 | A code snippet can go with them. | `apps/desktop/src/renderer/features/settings-providers/data-privacy.tsx:173-175`; `packages/contracts/src/finding-feedback-rules.ts:212-219`; `packages/contracts/src/finding-feedback-rules.ts:373-398` |
| 41 | To stop sending snippets with feedback, open **Settings**, then **Data & privacy**. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:46-49`; `apps/desktop/src/renderer/features/settings-providers/data-privacy.tsx:355`; `packages/contracts/src/finding-feedback-rules.ts:212-219`; `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 41 | Turn off **Include code snippets with feedback**. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:46-49`; `apps/desktop/src/renderer/features/settings-providers/data-privacy.tsx:355`; `packages/contracts/src/finding-feedback-rules.ts:212-219`; `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 41 | This switch doesn't stop run report sync. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:46-49`; `apps/desktop/src/renderer/features/settings-providers/data-privacy.tsx:355`; `packages/contracts/src/finding-feedback-rules.ts:212-219`; `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 43 | Next: | Link or section intro. No product fact. |
| 43 | [Popshot](/popshot/overview). | Link or section intro. No product fact. |
| 43 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `popshot/overview.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Popshot attacks your code or website to find security holes. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506` |
| 7 | Popshot is a security attack on your own code or website. | `apps/desktop/src/cli/main.ts:501-528` |
| 11 | A review looks at your code for bugs. | `apps/desktop/src/cli/main.ts:511` |
| 11 | Popshot starts from a goal you write, such as "Find authentication bypasses". | `apps/desktop/src/cli/main.ts:511` |
| 15 | A folder on your Mac. | `apps/desktop/src/cli/main.ts:506` |
| 16 | A website address that starts with `https://`. | `apps/desktop/src/mcp/extra-tools.ts:314` |
| 18 | Only attack code and websites that you own or have permission to test. | Advice to the reader. No product fact. |
| 22 | **A target.** | `apps/desktop/src/cli/main.ts:506` |
| 22 | One folder or one website. | `apps/desktop/src/cli/main.ts:506` |
| 23 | **A goal.** | `apps/desktop/src/cli/main.ts:511` |
| 23 | Say what counts as a win. | `apps/desktop/src/cli/main.ts:511` |
| 24 | **An agent.** | `apps/desktop/src/main/features/access/control-features.ts:41-48`; `apps/desktop/src/client/client.ts:359-390` |
| 24 | It does the work. | `apps/desktop/src/main/features/access/control-features.ts:41-48`; `apps/desktop/src/client/client.ts:359-390` |
| 24 | Your account needs access to Popshot, and the agent must be on. | `apps/desktop/src/main/features/access/control-features.ts:41-48`; `apps/desktop/src/client/client.ts:359-390` |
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
| 28 | **An agent.** | `apps/desktop/src/renderer/features/popfood/form.tsx:754-770`; `apps/desktop/src/main/features/access/control-features.ts:49-59` |
| 28 | PopFood runs with Claude or Codex. | `apps/desktop/src/renderer/features/popfood/form.tsx:754-770`; `apps/desktop/src/main/features/access/control-features.ts:49-59` |
| 28 | Claude is the default. | `apps/desktop/src/renderer/features/popfood/form.tsx:754-770`; `apps/desktop/src/main/features/access/control-features.ts:49-59` |
| 28 | Your account needs access to PopFood, and the agent must be on. | `apps/desktop/src/renderer/features/popfood/form.tsx:754-770`; `apps/desktop/src/main/features/access/control-features.ts:49-59` |
| 29 | **Screens.** | `packages/contracts/src/popfood.ts:120`; `apps/desktop/src/cli/popfood-commands.ts:121` |
| 29 | For websites and repos, pick desktop, phone or both. | `packages/contracts/src/popfood.ts:120`; `apps/desktop/src/cli/popfood-commands.ts:121` |
| 33 | PopFood can run with no account, or wait while you sign in yourself. | `apps/desktop/src/mcp/extra-tools.ts:74-90`; `apps/desktop/src/cli/popfood-commands.ts:282-315` |
| 33 | The CLI can use test logins from a file. | `apps/desktop/src/mcp/extra-tools.ts:74-90`; `apps/desktop/src/cli/popfood-commands.ts:282-315` |
| 33 | The CLI and MCP can use a test email inbox. | `apps/desktop/src/mcp/extra-tools.ts:74-90`; `apps/desktop/src/cli/popfood-commands.ts:282-315` |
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
| 7 | Connect a GitHub account or organization, then pick its repositories. | `apps/desktop/src/renderer/features/github-reviews/model.ts:107-132`; `apps/desktop/src/main/features/access/control-features.ts:65-92`; `apps/server/src/github/webhook.ts:1203-1213` |
| 7 | For automatic reviews, your account needs Automation access. | `apps/desktop/src/renderer/features/github-reviews/model.ts:107-132`; `apps/desktop/src/main/features/access/control-features.ts:65-92`; `apps/server/src/github/webhook.ts:1203-1213` |
| 7 | A connected Mac must also have **Reviews on this Mac** turned on. | `apps/desktop/src/renderer/features/github-reviews/model.ts:107-132`; `apps/desktop/src/main/features/access/control-features.ts:65-92`; `apps/server/src/github/webhook.ts:1203-1213` |
| 11 | Connect your POPPER account on this Mac. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:40-80`; `apps/desktop/src/renderer/features/account/screen.tsx:63`; `apps/desktop/src/renderer/features/account/screen.tsx:207-211` |
| 11 | Open **Settings**, then **Account**. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:40-80`; `apps/desktop/src/renderer/features/account/screen.tsx:63`; `apps/desktop/src/renderer/features/account/screen.tsx:207-211` |
| 11 | Click **Connect** and finish signing in in your browser. | `apps/desktop/src/renderer/features/settings-providers/settings-index.ts:40-80`; `apps/desktop/src/renderer/features/account/screen.tsx:63`; `apps/desktop/src/renderer/features/account/screen.tsx:207-211` |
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
| 7 | A Mac with Automation on reviews your pull requests. | `packages/github/src/review.ts:415-425`; `packages/github/src/publishing.ts:868-890`; `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 7 | Your Mac runs the review. | `packages/github/src/review.ts:415-425`; `packages/github/src/publishing.ts:868-890`; `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 7 | Review comments on GitHub can include code excerpts and suggested code. | `packages/github/src/review.ts:415-425`; `packages/github/src/publishing.ts:868-890`; `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 7 | With a connected account, POPPER can also sync the run report. | `packages/github/src/review.ts:415-425`; `packages/github/src/publishing.ts:868-890`; `apps/desktop/src/main/features/run-sync/local-cloud-runs.ts:87-175`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:59-92`; `apps/desktop/src/main/features/run-sync/cloud-run-report.ts:173-230`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:145-175`; `apps/desktop/src/main/features/run-sync/cloud-run-sync.ts:499-529`; `apps/desktop/src/main/index.ts:1364-1371` |
| 9 | POPPER comments on the exact lines when GitHub can place them. | `packages/github/src/publishing.ts:482-500`; `packages/github/src/review.ts:425-443` |
| 9 | Other findings go in the review summary. | `packages/github/src/publishing.ts:482-500`; `packages/github/src/review.ts:425-443` |
| 13 | Open **Automation** and turn on **Reviews on this Mac**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:128`; `apps/desktop/src/renderer/features/github-reviews/feature.tsx:5` |
| 16 | Nothing runs until you turn this on. | `apps/desktop/src/renderer/features/github-reviews/model.ts:131`; `apps/desktop/src/renderer/features/github-reviews/model.ts:131` |
| 16 | POPPER reviews a pull request only when such a Mac is there to take it. | `apps/desktop/src/renderer/features/github-reviews/model.ts:131`; `apps/desktop/src/renderer/features/github-reviews/model.ts:131` |
| 19 | A status label shows how this Mac is doing: | `apps/desktop/src/renderer/features/github-reviews/model.ts:244` |
| 23 | **Receiving reviews** / This Mac is listening for reviews. | `apps/desktop/src/renderer/features/github-reviews/model.ts:248` |
| 24 | **Reviewing** / A review is running. | `apps/desktop/src/renderer/features/github-reviews/model.ts:249` |
| 25 | **Finishing setup** / Setup isn't done yet. | `apps/desktop/src/renderer/features/github-reviews/model.ts:251` |
| 26 | **Can't be reached** / POPPER can't reach its server. Reviews start again here when it's back. | `apps/desktop/src/renderer/features/github-reviews/model.ts:250`; `apps/desktop/src/renderer/features/github-reviews/model.ts:127` |
| 27 | **Off** / Reviews on this Mac are off. | `apps/desktop/src/renderer/features/github-reviews/model.ts:252` |
| 31 | Open the **Repositories** tab. | `apps/desktop/src/renderer/features/github-reviews/model.ts:145`; `apps/desktop/src/renderer/features/github-reviews/model.ts:170`; `apps/desktop/src/renderer/features/github-reviews/model.ts:173`; `apps/desktop/src/renderer/features/github-reviews/model.ts:171` |
| 31 | For each repository you can change **Auto-review**, **When to review** and **Review settings**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:145`; `apps/desktop/src/renderer/features/github-reviews/model.ts:170`; `apps/desktop/src/renderer/features/github-reviews/model.ts:173`; `apps/desktop/src/renderer/features/github-reviews/model.ts:171` |
| 33 | **When to review** has three choices: | `apps/desktop/src/renderer/features/github-reviews/model.ts:483` |
| 35 | **New PRs only** | `apps/desktop/src/renderer/features/github-reviews/model.ts:487` |
| 36 | **New PRs and every push** | `apps/desktop/src/renderer/features/github-reviews/model.ts:488` |
| 37 | **New PRs, and only new commits on each push** | `apps/desktop/src/renderer/features/github-reviews/model.ts:489` |
| 39 | A pull request also counts as new when it's reopened or marked ready. | `apps/desktop/src/renderer/features/github-reviews/model.ts:481` |
| 41 | By default, automatic reviews skip draft, fork and bot pull requests. | `packages/contracts/src/github-reviews.ts:81-89`; `apps/server/src/github/webhook.ts:606-642` |
| 41 | They also skip pull requests labeled `popper:skip`. | `packages/contracts/src/github-reviews.ts:81-89`; `apps/server/src/github/webhook.ts:606-642` |
| 43 | These are the main review settings: | Link or section intro. No product fact. |
| 47 | Depth / Standard / Automation offers Standard and Thorough. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:40`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:42` |
| 48 | Reviewer mode / `single` / Controls how the review runs its groups. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:44`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:45`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:46` |
| 49 | Post mode / Post right away / Or wait for you to post. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:88`; `apps/desktop/src/renderer/features/github-reviews/model.ts:570`; `apps/desktop/src/renderer/features/github-reviews/model.ts:571` |
| 50 | Fail the check on / High or worse / The GitHub check fails for confirmed findings rated High or Critical. | `apps/desktop/src/renderer/features/github-reviews/repos.tsx:1019-1026`; `apps/desktop/src/renderer/features/github-reviews/model.ts:588-594`; `apps/desktop/src/main/features/github-reviews/publish.ts:372-392` |
| 51 | **Hold reviews of PRs from outsiders** / On / A review of a fork or an outside contributor's pull request waits for your approval. Automatic reviews skip forks by default. | `apps/desktop/src/main/features/github-reviews/runner.ts:1157-1172`; `packages/contracts/src/github-reviews.ts:85-87` |
| 54 | This `single` default is for GitHub pull request profiles. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:44`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:83`; `apps/desktop/src/client/client.ts:221` |
| 54 | Reviews started from the CLI or MCP use a different default. | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:44`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:83`; `apps/desktop/src/client/client.ts:221` |
| 54 | See the [MCP reference](/mcp/tools#start-reviews). | `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:44`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:83`; `apps/desktop/src/client/client.ts:221` |
| 59 | In **Automation**, open the **Repositories** tab. | `apps/desktop/src/renderer/features/github-reviews/repos.tsx:428-496`; `apps/desktop/src/renderer/features/github-reviews/model.ts:178` |
| 59 | Under **Review a PR now**, pick the repository and enter the PR number. | `apps/desktop/src/renderer/features/github-reviews/repos.tsx:428-496`; `apps/desktop/src/renderer/features/github-reviews/model.ts:178` |
| 59 | Then click **Review a PR now**. | `apps/desktop/src/renderer/features/github-reviews/repos.tsx:428-496`; `apps/desktop/src/renderer/features/github-reviews/model.ts:178` |
| 63 | A held review shows **Ready to post**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:231` |
| 63 | Open it, then pick one: | `apps/desktop/src/renderer/features/github-reviews/model.ts:231` |
| 65 | **Edit and post** opens the review editor. | `apps/desktop/src/renderer/features/github-reviews/model.ts:155-161`; `apps/desktop/src/renderer/features/github-reviews/detail.tsx:760-770`; `apps/desktop/src/renderer/features/github-reviews/detail.tsx:1154-1162` |
| 65 | Edit the review if you need to, then click **Post review**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:155-161`; `apps/desktop/src/renderer/features/github-reviews/detail.tsx:760-770`; `apps/desktop/src/renderer/features/github-reviews/detail.tsx:1154-1162` |
| 66 | **Discard** drops it without posting. | `apps/desktop/src/renderer/features/github-reviews/model.ts:156`; `apps/desktop/src/renderer/features/github-reviews/model.ts:160` |
| 68 | To take back a posted review, click **Retract** and confirm. | `apps/desktop/src/main/features/github-reviews/runner.ts:2879-2898`; `packages/github/src/publishing.ts:749-777`; `apps/desktop/src/renderer/features/github-reviews/detail.tsx:782-791` |
| 68 | POPPER tries to resolve the threads from that review. | `apps/desktop/src/main/features/github-reviews/runner.ts:2879-2898`; `packages/github/src/publishing.ts:749-777`; `apps/desktop/src/renderer/features/github-reviews/detail.tsx:782-791` |
| 68 | Threads with a reply from a person stay open. | `apps/desktop/src/main/features/github-reviews/runner.ts:2879-2898`; `packages/github/src/publishing.ts:749-777`; `apps/desktop/src/renderer/features/github-reviews/detail.tsx:782-791` |
| 68 | The comments stay on GitHub. | `apps/desktop/src/main/features/github-reviews/runner.ts:2879-2898`; `packages/github/src/publishing.ts:749-777`; `apps/desktop/src/renderer/features/github-reviews/detail.tsx:782-791` |
| 72 | Click **Settings for this Mac**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:186`; `apps/desktop/src/renderer/features/github-reviews/model.ts:188` |
| 72 | These settings apply only to this Mac. | `apps/desktop/src/renderer/features/github-reviews/model.ts:186`; `apps/desktop/src/renderer/features/github-reviews/model.ts:188` |
| 74 | **Reviews at once** sets how many reviews run together. | `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:73` |
| 75 | **When this Mac is busy** can be **Wait for a free spot** or **Leave them for another Mac (Missed if none takes them)**. | `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:87`; `apps/desktop/src/renderer/features/github-reviews/model.ts:191`; `apps/desktop/src/renderer/features/github-reviews/model.ts:192` |
| 76 | **Largest PR to review** sets the file and line limits. | `apps/desktop/src/renderer/features/github-reviews/model.ts:193`; `apps/desktop/src/renderer/features/github-reviews/model.ts:195`; `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:29` |
| 76 | Bigger pull requests get a note on GitHub instead of a review. | `apps/desktop/src/renderer/features/github-reviews/model.ts:193`; `apps/desktop/src/renderer/features/github-reviews/model.ts:195`; `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:29` |
| 76 | Lock, generated and vendored files don't count. | `apps/desktop/src/renderer/features/github-reviews/model.ts:193`; `apps/desktop/src/renderer/features/github-reviews/model.ts:195`; `apps/desktop/src/renderer/features/github-reviews/mac-settings.tsx:29` |
| 80 | The **Missed** tab shows one of these reasons: | `apps/desktop/src/renderer/features/github-reviews/model.ts:133`; `apps/desktop/src/renderer/features/github-reviews/model.ts:256` |
| 84 | **No Mac was on** / Open POPPER and turn on **Reviews on this Mac**. | `apps/desktop/src/renderer/features/github-reviews/model.ts:257`; `apps/desktop/src/renderer/features/github-reviews/model.ts:128` |
| 85 | **Popper couldn't be reached** / Check your connection. | `apps/desktop/src/renderer/features/github-reviews/model.ts:258`; `apps/desktop/src/renderer/features/github-reviews/model.ts:125` |
| 86 | **Too many reviews were waiting** / Comment `@popper review` on the pull request to try again. | `apps/desktop/src/renderer/features/github-reviews/model.ts:259`; `packages/github/src/status-comment.ts:265` |
| 89 | Live checks run only in reviews you start yourself. | `apps/desktop/src/renderer/features/github-reviews/model.ts:182` |
| 94 | [What POPPER posts and its commands](/github/commands) | Link or section intro. No product fact. |
| 95 | [The `.popper.yml` file](/github/popper-yml) | Link or section intro. No product fact. |
| 97 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `github/commands.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | The @popper commands you can comment, and what POPPER posts on a pull request. | Link or section intro. No product fact. |
| 9 | To use these commands, you must be a repository owner, member or collaborator. | `packages/review-trigger/src/webhook.ts:107-146`; `apps/server/src/github/webhook.ts:719-755`; `apps/server/src/github/webhook.ts:1197-1201` |
| 9 | You also need `write`, `maintain` or `admin` access. | `packages/review-trigger/src/webhook.ts:107-146`; `apps/server/src/github/webhook.ts:719-755`; `apps/server/src/github/webhook.ts:1197-1201` |
| 9 | POPPER ignores comments from bots. | `packages/review-trigger/src/webhook.ts:107-146`; `apps/server/src/github/webhook.ts:719-755`; `apps/server/src/github/webhook.ts:1197-1201` |
| 9 | Put the command on the first line of your comment. | `packages/review-trigger/src/webhook.ts:107-146`; `apps/server/src/github/webhook.ts:719-755`; `apps/server/src/github/webhook.ts:1197-1201` |
| 11 | Commands work only in a connected repository with **Auto-review** on. | `apps/server/src/github/webhook.ts:1193-1197` |
| 15 | `@popper review` or `@popper start-review` / Reviews the pull request again. Add a focus after it, such as `@popper review check the auth code`. | `packages/review-trigger/src/commands.ts:4`; `packages/review-trigger/src/commands.ts:6` |
| 16 | `@popper pause` / Pauses automatic reviews on this pull request. It also stops new review, changelog and question requests until you resume. | `apps/server/src/github/webhook.ts:1203-1213`; `apps/server/src/github/webhook.ts:1238-1258` |
| 17 | `@popper resume` / Lifts the pause on this pull request. Your repository's review settings still apply. | `apps/server/src/github/webhook.ts:1238-1258` |
| 18 | `@popper help` / Shows the list of commands. | `packages/review-trigger/src/commands.ts:27` |
| 19 | `@popper ask <question>` / Answers a question about this pull request. POPPER keeps up to 500 characters of it. | `apps/server/src/github/webhook.ts:1198-1203` |
| 20 | `@popper changelog` / Suggests a changelog entry. Post it as a top-level pull request comment. | `apps/server/src/github/webhook.ts:1180-1190` |
| 21 | `@popper wrong` / Reply with it on a POPPER finding's review thread. You can add a reason. POPPER records the finding as not useful and tries to resolve the thread. | `apps/server/src/github/webhook.ts:1056-1067`; `apps/server/src/github/webhook.ts:1117-1149`; `apps/server/src/github/webhook.ts:1221-1236` |
| 23 | Rules for typing them: | Link or section intro. No product fact. |
| 25 | `pause`, `resume` and `help` must be alone on the first line. | `packages/review-trigger/src/webhook.ts:80` |
| 26 | `changelog` must be the whole comment. | `packages/review-trigger/src/webhook.ts:103`; `packages/review-trigger/src/webhook.ts:122` |
| 27 | `review` takes the focus from the first line only. | `packages/review-trigger/src/webhook.ts:45`; `packages/review-trigger/src/webhook.ts:37` |
| 27 | POPPER keeps up to 500 characters of it. | `packages/review-trigger/src/webhook.ts:45`; `packages/review-trigger/src/webhook.ts:37` |
| 28 | `review`, `ask` and `changelog` need an open pull request that isn't paused. | `apps/server/src/github/webhook.ts:1203-1213`; `apps/server/src/github/webhook.ts:1274-1288`; `apps/server/src/github/jobs.ts:167-180` |
| 28 | Your account also needs Automation access, and a Mac with Automation on must take the request. | `apps/server/src/github/webhook.ts:1203-1213`; `apps/server/src/github/webhook.ts:1274-1288`; `apps/server/src/github/jobs.ts:167-180` |
| 34 | POPPER keeps one status comment on the pull request and updates it. | `apps/server/src/github/jobs.ts:167-211`; `apps/server/src/github/webhook.ts:991-1024`; `apps/server/src/github/webhook.ts:1257-1267` |
| 34 | It normally appears after a Mac takes the review. | `apps/server/src/github/jobs.ts:167-211`; `apps/server/src/github/webhook.ts:991-1024`; `apps/server/src/github/webhook.ts:1257-1267` |
| 34 | POPPER can reply to commands before that. | `apps/server/src/github/jobs.ts:167-211`; `apps/server/src/github/webhook.ts:991-1024`; `apps/server/src/github/webhook.ts:1257-1267` |
| 38 | A Popper agent is reviewing this PR. Stand by for results. / A review is running. | `packages/github/src/status-comment.ts:168` |
| 39 | Waiting for your Mac / The Mac went offline. The review waits up to 24 hours. | `packages/github/src/status-comment.ts:163`; `packages/github/src/status-comment.ts:164` |
| 40 | Review ready / POPPER finished. It posts after you approve it in POPPER. | `packages/github/src/status-comment.ts:173`; `packages/github/src/status-comment.ts:174` |
| 41 | Walkthrough / The review has findings. A table counts them by severity. With **Check only**, the result can show in the check instead. | `packages/github/src/status-comment.ts:176-204`; `packages/github/src/review.ts:279-288`; `apps/desktop/src/renderer/features/github-reviews/model.ts:574-577` |
| 42 | No issues found / POPPER posted no findings for what it reviewed. Check the comment for anything it couldn't finish. | `packages/github/src/status-comment.ts:176-204`; `packages/github/src/status-comment.ts:278-284` |
| 43 | Popper couldn't finish this review / The comment gives a reason. | `packages/github/src/status-comment.ts:209`; `packages/github/src/status-comment.ts:210` |
| 44 | Popper didn't review this PR because it's too large / It's over your Mac's size limits. | `packages/github/src/status-comment.ts:256`; `packages/github/src/status-comment.ts:62` |
| 45 | Nothing to review / Automatic reviews are off, or the changes were all skipped. | `packages/github/src/status-comment.ts:247`; `packages/github/src/status-comment.ts:249`; `packages/github/src/status-comment.ts:251` |
| 46 | Your Mac was busy / Your Mac was already running its limit of reviews. | `packages/github/src/status-comment.ts:264` |
| 47 | Review stopped / The pull request closed before the review finished. | `packages/github/src/status-comment.ts:214`; `packages/github/src/status-comment.ts:215` |
| 48 | Review out of date / A new commit made this review out of date before POPPER could post it. | `apps/desktop/src/main/features/github-reviews/runner.ts:1242-1256`; `apps/desktop/src/main/features/github-reviews/publish.ts:209-229`; `packages/github/src/status-comment.ts:217-221` |
| 49 | Review dismissed / This review wasn't posted. | `packages/github/src/status-comment.ts:223` |
| 50 | Review finished after merge / The pull request merged first. Findings stay in POPPER. | `packages/github/src/status-comment.ts:226`; `packages/github/src/status-comment.ts:230` |
| 51 | Review skipped / No Mac took the review, none was online for 24 hours, or an approval wait ran out. This shows only if the status comment had already appeared. | `apps/server/src/github/jobs.ts:167-211`; `packages/github/src/status-comment.ts:233-244` |
| 55 | POPPER comments on the exact lines when GitHub can place them. | `packages/github/src/publishing.ts:482-500`; `packages/github/src/publishing.ts:868-890`; `apps/desktop/src/renderer/features/github-reviews/repos.tsx:899-906` |
| 55 | Other findings go in the review summary. | `packages/github/src/publishing.ts:482-500`; `packages/github/src/publishing.ts:868-890`; `apps/desktop/src/renderer/features/github-reviews/repos.tsx:899-906` |
| 55 | With **One-click fixes** on, a comment can include a fix you apply. | `packages/github/src/publishing.ts:482-500`; `packages/github/src/publishing.ts:868-890`; `apps/desktop/src/renderer/features/github-reviews/repos.tsx:899-906` |
| 55 | A comment can ask you to react with a thumbs up or thumbs down. | `packages/github/src/publishing.ts:482-500`; `packages/github/src/publishing.ts:868-890`; `apps/desktop/src/renderer/features/github-reviews/repos.tsx:899-906` |
| 59 | After the status comment appears, POPPER also reports in a GitHub check named **Popper**. | `apps/server/src/github/jobs.ts:167-211`; `apps/desktop/src/main/features/github-reviews/publish.ts:372-393`; `apps/desktop/src/main/features/github-reviews/publish.ts:829-871`; `apps/desktop/src/renderer/features/github-reviews/model.ts:588-594` |
| 59 | It fails when a confirmed finding meets your **Fail the check on** setting, or a blocker is open. | `apps/server/src/github/jobs.ts:167-211`; `apps/desktop/src/main/features/github-reviews/publish.ts:372-393`; `apps/desktop/src/main/features/github-reviews/publish.ts:829-871`; `apps/desktop/src/renderer/features/github-reviews/model.ts:588-594` |
| 59 | When it reviews only new commits, an earlier failure can stay. | `apps/server/src/github/jobs.ts:167-211`; `apps/desktop/src/main/features/github-reviews/publish.ts:372-393`; `apps/desktop/src/main/features/github-reviews/publish.ts:829-871`; `apps/desktop/src/renderer/features/github-reviews/model.ts:588-594` |
| 59 | The default is **High or worse**. | `apps/server/src/github/jobs.ts:167-211`; `apps/desktop/src/main/features/github-reviews/publish.ts:372-393`; `apps/desktop/src/main/features/github-reviews/publish.ts:829-871`; `apps/desktop/src/renderer/features/github-reviews/model.ts:588-594` |
| 59 | Partly confirmed findings don't fail it on their own. | `apps/server/src/github/jobs.ts:167-211`; `apps/desktop/src/main/features/github-reviews/publish.ts:372-393`; `apps/desktop/src/main/features/github-reviews/publish.ts:829-871`; `apps/desktop/src/renderer/features/github-reviews/model.ts:588-594` |
| 61 | Next: | Link or section intro. No product fact. |
| 61 | [The `.popper.yml` file](/github/popper-yml). | Link or section intro. No product fact. |
| 61 | Back to the [Introduction](/). | Link or section intro. No product fact. |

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
| 36 | `reviews.skip_docs_only` / true or false / `false` / Skips a review when every changed file is in `docs/` or ends in `.md`, `.mdx` or `.txt`. This includes reviews you ask for. | `apps/desktop/src/main/features/github-reviews/runner.ts:1089-1105`; `apps/desktop/src/main/features/github-reviews/runner.ts:2125-2126` |
| 37 | `reviews.rules_files` / List, up to 20 items of up to 300 characters / `AGENTS.md` and `CLAUDE.md` / Replaces the default list with files from the default branch. Use `[]` to load none. | `apps/desktop/src/main/features/github-reviews/runner.ts:860-866`; `apps/desktop/src/main/features/github-reviews/runner.ts:894-918` |
| 38 | `reviews.folders` / List, up to 20 rows / Empty list / Sets extra rules per folder. Use each folder name once. | `packages/contracts/src/github-reviews.ts:126`; `packages/contracts/src/github-reviews.ts:129`; `apps/desktop/src/renderer/features/github-reviews/settings-reference.ts:24` |
| 42 | For each changed file it reviews, POPPER uses the closest matching folder row. | `apps/desktop/src/main/features/github-reviews/runner.ts:273-294`; `apps/desktop/src/main/features/github-reviews/runner.ts:2092-2097`; `apps/desktop/src/main/features/github-reviews/pr-size.ts:98` |
| 42 | Folder rows don't apply to pull requests with 3,000 or more changed files. | `apps/desktop/src/main/features/github-reviews/runner.ts:273-294`; `apps/desktop/src/main/features/github-reviews/runner.ts:2092-2097`; `apps/desktop/src/main/features/github-reviews/pr-size.ts:98` |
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
| 64 | Set `reviews.auto` to `false`. | `apps/desktop/src/main/features/github-reviews/runner.ts:1094-1105`; `apps/server/src/github/webhook.ts:1193-1197` |
| 64 | The pull request comment then says automatic reviews are off. | `apps/desktop/src/main/features/github-reviews/runner.ts:1094-1105`; `apps/server/src/github/webhook.ts:1193-1197` |
| 64 | With **Auto-review** still on in Automation, you can comment `@popper review`. | `apps/desktop/src/main/features/github-reviews/runner.ts:1094-1105`; `apps/server/src/github/webhook.ts:1193-1197` |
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
| 45 | In an interactive terminal, `popper review` and `popper popshot` ask for a missing target or `--agent`. | `apps/desktop/src/cli/home.ts:420-429`; `apps/desktop/src/cli/main.ts:1285-1311` |
| 45 | Popshot also asks for a missing `--objective`. | `apps/desktop/src/cli/home.ts:420-429`; `apps/desktop/src/cli/main.ts:1285-1311` |
| 45 | With `--json`, you get a usage error instead. | `apps/desktop/src/cli/home.ts:420-429`; `apps/desktop/src/cli/main.ts:1285-1311` |
| 49 | Commands that need the app can start it in the background. | `apps/desktop/src/cli/main.ts:186-207`; `apps/desktop/src/cli/main.ts:951-1081` |
| 49 | `popper doctor` and the `popper mcp` commands run without starting it. | `apps/desktop/src/cli/main.ts:186-207`; `apps/desktop/src/cli/main.ts:951-1081` |
| 49 | Add `--no-start` to stop the app from starting. | `apps/desktop/src/cli/main.ts:186-207`; `apps/desktop/src/cli/main.ts:951-1081` |
| 51 | Next: | Link or section intro. No product fact. |
| 51 | [CLI commands](/cli/commands). | Link or section intro. No product fact. |
| 51 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `cli/commands.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Commands and flags for reviews, Popshot and setup. PopFood commands have their own page. | `apps/desktop/src/cli/main.ts:1117-1139` |
| 9 | The subcommands below accept these two flags. | `apps/desktop/src/cli/main.ts:1117-1139`; `apps/desktop/src/cli/main.ts:1285-1295` |
| 9 | `popper ui` is the exception, so run it with nothing after it. | `apps/desktop/src/cli/main.ts:1117-1139`; `apps/desktop/src/cli/main.ts:1285-1295` |
| 9 | `popper mcp` alone is a group, so add `install`, `remove` or `status`. | `apps/desktop/src/cli/main.ts:1117-1139`; `apps/desktop/src/cli/main.ts:1285-1295` |
| 13 | `--json` / Prints one JSON document on stdout. | `apps/desktop/src/cli/main.ts:216` |
| 14 | `--no-start` / Never starts POPPER. Exits with code 3 if POPPER isn't running and the command needs it. | `apps/desktop/src/cli/main.ts:217` |
| 16 | Use `popper --help` for help and `popper --version` for the version. | `apps/desktop/src/cli/main.ts:1175`; `apps/desktop/src/cli/main.ts:1183` |
| 18 | For a review, get the `runId` from `popper runs` and a `findingId` from `popper show`. | `apps/desktop/src/cli/main.ts:590-600`; `apps/desktop/src/cli/main.ts:655-697`; `apps/desktop/src/cli/extra-commands.ts:30-44`; `apps/desktop/src/cli/popfood-commands.ts:191-205` |
| 18 | For Popshot and PopFood run IDs, use `popper popshots` and `popper popfoods`. | `apps/desktop/src/cli/main.ts:590-600`; `apps/desktop/src/cli/main.ts:655-697`; `apps/desktop/src/cli/extra-commands.ts:30-44`; `apps/desktop/src/cli/popfood-commands.ts:191-205` |
| 20 | An agent value looks like `provider[:model[:effort]]`. | `apps/desktop/src/client/input.ts:81`; `apps/desktop/src/cli/main.ts:177`; `packages/contracts/src/base.ts:73` |
| 20 | Run `popper agents` for valid IDs. | `apps/desktop/src/client/input.ts:81`; `apps/desktop/src/cli/main.ts:177`; `packages/contracts/src/base.ts:73` |
| 20 | Effort is `low`, `standard`, `high` or `maximum`. | `apps/desktop/src/client/input.ts:81`; `apps/desktop/src/cli/main.ts:177`; `packages/contracts/src/base.ts:73` |
| 20 | Leave the model empty for automatic. | `apps/desktop/src/client/input.ts:81`; `apps/desktop/src/cli/main.ts:177`; `packages/contracts/src/base.ts:73` |
| 26 | Starts one review. | `apps/desktop/src/cli/main.ts:497`; `apps/desktop/src/cli/main.ts:498` |
| 26 | `popper run` does the same. | `apps/desktop/src/cli/main.ts:497`; `apps/desktop/src/cli/main.ts:498` |
| 28 | The target is a folder path, `owner/repo`, `owner/repo@ref` or `owner/repo#123`. | `apps/desktop/src/client/input.ts:30-53`; `apps/desktop/src/main/composition/review-source.ts:127-169` |
| 28 | Start a folder path with `./` or `/` if it looks like `owner/repo`. | `apps/desktop/src/client/input.ts:30-53`; `apps/desktop/src/main/composition/review-source.ts:127-169` |
| 28 | For a GitHub target, install the GitHub CLI (`gh`) on this Mac and sign in first. | `apps/desktop/src/client/input.ts:30-53`; `apps/desktop/src/main/composition/review-source.ts:127-169` |
| 32 | `--agent` / The review agent. Required. / None | `apps/desktop/src/cli/main.ts:413`; `apps/desktop/src/cli/main.ts:415` |
| 33 | `--validate-agent` / The validate agent. / Same as `--agent` | `apps/desktop/src/cli/main.ts:420` |
| 34 | `--depth` / `fast`, `standard` or `thorough`. The older words `quick`, `deep` and `pentest` also work. / `standard` | `apps/desktop/src/cli/main.ts:401`; `packages/contracts/src/review-level.ts:26`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:82`; `apps/desktop/src/client/client.ts:277` |
| 35 | `--mode` / `parallel` or `single` / `parallel` | `packages/contracts/src/base.ts:63`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:83` |
| 36 | `--focus` / What the review should focus on. / Empty | `apps/desktop/src/cli/main.ts:425`; `apps/desktop/src/main/features/mcp-server/control-socket.ts:92` |
| 37 | `--comment-on-pr` / Saves your comment choice with the review. Starting a review doesn't post to GitHub. To post reviews, set up [Automation](/github/pr-reviews). / Off | `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-339`; `apps/desktop/src/renderer/features/new-review/screen.tsx:915-935`; `apps/desktop/src/main/features/github-reviews/runner.ts:1201-1215` |
| 38 | `--whole` / Reviews eligible files in a folder, with or without Git changes. File exclusions and size limits still apply. / Off | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `packages/engine-finder/src/changeset.ts:774-839` |
| 39 | `--wait` / Waits and prints the report. / Off | `apps/desktop/src/cli/main.ts:433` |
| 40 | `--timeout` / Seconds `--wait` waits. / 1800 | `apps/desktop/src/cli/main.ts:434` |
| 41 | `--fail-on` / With `--wait` only. Takes `critical`, `high`, `medium` or `low`. / Off | `apps/desktop/src/cli/main.ts:446`; `apps/desktop/src/client/input.ts:107` |
| 43 | The default depth, mode and comment choice are the app's defaults for a new review. | `apps/desktop/src/client/client.ts:277`; `apps/desktop/src/client/client.ts:283`; `apps/desktop/src/client/client.ts:287` |
| 46 | popper review ~/code/my-app --agent claude --wait | Example. Flags:; `apps/desktop/src/cli/main.ts:391` |
| 47 | popper review owner/repo#123 --agent codex --depth thorough --focus "Review security boundaries" --wait | Example. Flags:; `apps/desktop/src/cli/main.ts:391` |
| 48 | popper review ~/code/my-app --agent claude --wait --fail-on high --json | Example. Flags:; `apps/desktop/src/cli/main.ts:391` |
| 53 | For a finished review, POPPER exits with code 5 when a finding meets your level. | `apps/desktop/src/client/client.ts:476-482`; `apps/desktop/src/client/input.ts:122-128`; `apps/desktop/src/cli/main.ts:359-366` |
| 53 | Confirmed and partly confirmed findings count. | `apps/desktop/src/client/client.ts:476-482`; `apps/desktop/src/client/input.ts:122-128`; `apps/desktop/src/cli/main.ts:359-366` |
| 53 | A confirmed finding with no severity also counts. | `apps/desktop/src/client/client.ts:476-482`; `apps/desktop/src/client/input.ts:122-128`; `apps/desktop/src/cli/main.ts:359-366` |
| 53 | So does any withheld finding. | `apps/desktop/src/client/client.ts:476-482`; `apps/desktop/src/client/input.ts:122-128`; `apps/desktop/src/cli/main.ts:359-366` |
| 53 | Findings you rejected don't count. | `apps/desktop/src/client/client.ts:476-482`; `apps/desktop/src/client/input.ts:122-128`; `apps/desktop/src/cli/main.ts:359-366` |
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
| 89 | Answers a paused run. | `apps/desktop/src/cli/extra-commands.ts:94-122`; `apps/desktop/src/cli/extra-commands.ts:222-247`; `packages/contracts/src/runs.ts:55-63`; `packages/contracts/src/runs.ts:102-109` |
| 89 | First, run `popper events <runId>`. | `apps/desktop/src/cli/extra-commands.ts:94-122`; `apps/desktop/src/cli/extra-commands.ts:222-247`; `packages/contracts/src/runs.ts:55-63`; `packages/contracts/src/runs.ts:102-109` |
| 89 | Find the `run.paused` event and use its `eventId` as `pauseEventId`. | `apps/desktop/src/cli/extra-commands.ts:94-122`; `apps/desktop/src/cli/extra-commands.ts:222-247`; `packages/contracts/src/runs.ts:55-63`; `packages/contracts/src/runs.ts:102-109` |
| 91 | Put your two IDs in `RUN_ID` and `PAUSE_EVENT_ID`. | `apps/desktop/src/cli/extra-commands.ts:222-247`; `packages/contracts/src/runs.ts:55-60` |
| 91 | Then send one of these decisions: | `apps/desktop/src/cli/extra-commands.ts:222-247`; `packages/contracts/src/runs.ts:55-60` |
| 94 | popper decide "$RUN_ID" "$PAUSE_EVENT_ID" '{"action":"continue"}' | `apps/desktop/src/cli/extra-commands.ts:222-247`; `packages/contracts/src/runs.ts:55-60` |
| 95 | popper decide "$RUN_ID" "$PAUSE_EVENT_ID" '{"action":"stop"}' | `apps/desktop/src/cli/extra-commands.ts:222-247`; `packages/contracts/src/runs.ts:55-60` |
| 96 | popper decide "$RUN_ID" "$PAUSE_EVENT_ID" '{"action":"switch-agent","providerId":"codex"}' | `apps/desktop/src/cli/extra-commands.ts:222-247`; `packages/contracts/src/runs.ts:55-60` |
| 103 | Starts a Popshot run. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506`; `apps/desktop/src/client/input.ts:62`; `apps/desktop/src/client/input.ts:63` |
| 103 | The target is a local folder or a website address starting with `https://`. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506`; `apps/desktop/src/client/input.ts:62`; `apps/desktop/src/client/input.ts:63` |
| 103 | An address starting with `http://` also works. | `apps/desktop/src/cli/main.ts:586`; `apps/desktop/src/cli/main.ts:506`; `apps/desktop/src/client/input.ts:62`; `apps/desktop/src/client/input.ts:63` |
| 107 | `--objective` / What counts as a win. Required. / None | `apps/desktop/src/cli/main.ts:509`; `apps/desktop/src/cli/main.ts:511` |
| 108 | `--agent` / The agent. Required. / None | `apps/desktop/src/cli/main.ts:516` |
| 109 | `--check-model` / A second, blind check model for High findings. / Off | `apps/desktop/src/cli/main.ts:520`; `apps/desktop/src/cli/main.ts:519` |
| 110 | `--max-ticks` / How many turns the run may spend. / Unset | `apps/desktop/src/cli/main.ts:524`; `apps/desktop/src/cli/main.ts:525` |
| 111 | `--wait` / Waits and prints the findings. / Off | `apps/desktop/src/cli/main.ts:527` |
| 112 | `--timeout` / Seconds `--wait` waits. / 10800 | `apps/desktop/src/cli/main.ts:528` |
| 115 | popper popshot https://staging.example.com --agent claude --objective "Find authentication bypasses" --wait | Example. Flags:; `apps/desktop/src/cli/main.ts:501` |
| 122 | `popper popshots` / None / Lists Popshot runs. | `apps/desktop/src/cli/extra-commands.ts:44` |
| 123 | `popper popshot-show <runId>` / `--prompt` / Shows a run and its findings. | `apps/desktop/src/cli/extra-commands.ts:258`; `apps/desktop/src/cli/extra-commands.ts:291` |
| 124 | `popper popshot-direct <runId> <instruction>` / None / Gives a running Popshot a new instruction. | `apps/desktop/src/cli/extra-commands.ts:318` |
| 130 | `popper agents` / None / Lists agents, models, efforts and which are on. | `apps/desktop/src/cli/main.ts:916` |
| 131 | `popper app` / None / Opens the POPPER window, and starts POPPER if needed. | `apps/desktop/src/cli/main.ts:1049` |
| 132 | `popper doctor` / None / Checks the connection, app, agents and `PATH`. | `apps/desktop/src/cli/main.ts:1115` |
| 133 | `popper mcp install` / `--agent <id>`, repeat for more / Adds the MCP server to your agents. With no `--agent`, it uses detected agents that need it. | `apps/desktop/src/cli/main.ts:958`; `apps/desktop/src/cli/main.ts:978` |
| 134 | `popper mcp remove` / `--agent <id>`, repeat for more / Removes it. With no `--agent`, it removes it from each agent that has it. | `apps/desktop/src/cli/main.ts:959`; `apps/desktop/src/cli/main.ts:979` |
| 135 | `popper mcp status` / None / Shows where it's installed. | `apps/desktop/src/cli/main.ts:1021` |
| 136 | `popper ui` / None / Opens the menu in a terminal. | `apps/desktop/src/cli/main.ts:1290` |
| 138 | See [agent IDs](/mcp/install#agent-ids) for `--agent` values. | Link or section intro. No product fact. |
| 140 | For PopFood, see [PopFood commands](/cli/popfood-commands). | Link or section intro. No product fact. |
| 146 | `0` / Success | `apps/desktop/src/cli/main.ts:100` |
| 147 | `1` / Usage error | `apps/desktop/src/cli/main.ts:101` |
| 148 | `2` / The command or run failed | `apps/desktop/src/cli/main.ts:102` |
| 149 | `3` / POPPER isn't running | `apps/desktop/src/cli/main.ts:103` |
| 150 | `4` / A wait timed out | `apps/desktop/src/cli/main.ts:104` |
| 151 | `5` / `--fail-on` matched | `apps/desktop/src/cli/main.ts:105` |
| 152 | `130` / Interrupted | `apps/desktop/src/cli/main.ts:106` |
| 154 | Next: | Link or section intro. No product fact. |
| 154 | [PopFood commands](/cli/popfood-commands). | Link or section intro. No product fact. |
| 154 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `cli/popfood-commands.mdx`

| Line | Claim | Proof |
|---|---|---|
| 3 | Start, follow and manage PopFood tests from your terminal. | Link or section intro. No product fact. |
| 7 | All PopFood commands accept `--json` and `--no-start`. | `apps/desktop/src/cli/popfood-commands.ts:137`; `apps/desktop/src/cli/popfood-commands.ts:139` |
| 11 | The target is one of these: | Link or section intro. No product fact. |
| 13 | A website, such as `https://staging.myapp.com`. | `apps/desktop/src/cli/popfood-commands.ts:79` |
| 14 | A Mac app name. | `apps/desktop/src/cli/popfood-commands.ts:95` |
| 15 | A local repo folder that POPPER can start as a web app. | `apps/desktop/src/cli/popfood-commands.ts:73-95`; `apps/desktop/src/mcp/extra-tools.ts:55-57`; `apps/desktop/src/renderer/features/popfood/form.tsx:468-499` |
| 16 | An iOS Simulator app: `ios:<simulator id>/<bundle id>`. | `apps/desktop/src/main/features/popfood/phone-ios.ts:52-80` |
| 16 | Boot the simulator and install the app first. | `apps/desktop/src/main/features/popfood/phone-ios.ts:52-80` |
| 17 | An Android emulator app: `android:<emulator serial>/<package>`. | `apps/desktop/src/main/features/popfood/phone-android.ts:13-69` |
| 17 | Start the emulator and install the app first. | `apps/desktop/src/main/features/popfood/phone-android.ts:13-69` |
| 17 | You also need `adb`. | `apps/desktop/src/main/features/popfood/phone-android.ts:13-69` |
| 21 | `--focus` / What to test, up to 8,000 characters. Required. / None | `apps/desktop/src/cli/popfood-commands.ts:214-216`; `packages/contracts/src/popfood.ts:162-165` |
| 22 | `--agent` / `claude` or `codex` / `claude` | `apps/desktop/src/cli/popfood-commands.ts:217`; `apps/desktop/src/cli/popfood-commands.ts:100` |
| 23 | `--model` / The model to use. / Unset | `apps/desktop/src/cli/popfood-commands.ts:218` |
| 24 | `--effort` / `low`, `standard`, `high` or `maximum` / Unset | `apps/desktop/src/cli/popfood-commands.ts:102` |
| 25 | `--depth` / `quick`, `thorough` or `every-inch` / `thorough` | `apps/desktop/src/cli/popfood-commands.ts:220`; `apps/desktop/src/cli/popfood-commands.ts:97` |
| 26 | `--screens` / `desktop`, `phone` or `both`. Used for websites and repo folders. / `desktop` | `apps/desktop/src/cli/popfood-commands.ts:221`; `apps/desktop/src/cli/popfood-commands.ts:106`; `apps/desktop/src/cli/popfood-commands.ts:121` |
| 27 | `--account` / `none`, `manual`, `login` or `agent-email`. `login` doesn't work on phone apps. / `none` | `apps/desktop/src/cli/popfood-commands.ts:282-315`; `apps/desktop/src/main/features/popfood/headless.ts:1124-1130` |
| 28 | `--login-file` / A [login file](#login-file). Use only with `--account login`. / Unset | `apps/desktop/src/cli/popfood-commands.ts:282-301` |
| 29 | `--agent-email` / A saved test inbox address, or `auto`. `auto` uses your newest saved inbox, or makes one if you have none. Use only with `--account agent-email`. / `auto` | `apps/desktop/src/cli/popfood-commands.ts:303-315`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:40-68` |
| 30 | `--payment` / `stripe-success`, `stripe-decline`, `stripe-3ds`, `chargebee-test` or `paypal-sandbox`. Test payments don't work on phone apps. / None | `packages/contracts/src/popfood.ts:125-131`; `apps/desktop/src/main/features/popfood/headless.ts:1124-1130` |
| 31 | `--allow-destructive` / On a live website, lets the run click pay, delete, send and publish without your OK. Leave it off for normal tests. / Off | `packages/contracts/src/popfood.ts:174-178`; `packages/engine-popfood/src/guard.ts:19-30`; `apps/desktop/src/renderer/features/popfood/copy.ts:105-107` |
| 32 | `--no-ask` / Skips questions the run would ask you. / Off | `apps/desktop/src/main/features/popfood/helper/session.ts:206-217` |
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
| 49 | Use test accounts. | `apps/desktop/src/main/features/popfood/cli-accounts.ts:8-20`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:75-96` |
| 49 | The login file is a regular JSON file, up to 16 KiB. | `apps/desktop/src/main/features/popfood/cli-accounts.ts:8-20`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:75-96` |
| 49 | It holds a list of one to five logins. | `apps/desktop/src/main/features/popfood/cli-accounts.ts:8-20`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:75-96` |
| 51 | Each login needs a `label`, an `email` and a `password`. | `apps/desktop/src/main/features/popfood/cli-accounts.ts:8-20`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:92-96` |
| 51 | `totp` is optional. | `apps/desktop/src/main/features/popfood/cli-accounts.ts:8-20`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:92-96` |
| 51 | Each `label` must be different. | `apps/desktop/src/main/features/popfood/cli-accounts.ts:8-20`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:92-96` |
| 51 | A label takes up to 80 letters, numbers, spaces, underscores or hyphens. | `apps/desktop/src/main/features/popfood/cli-accounts.ts:8-20`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:92-96` |
| 57 | `popper popfoods` / None / Lists PopFood runs. | `apps/desktop/src/cli/popfood-commands.ts:205` |
| 58 | `popper popfood-show <runId>` / `--fail-on` / Prints a run's report. A run ID starts with `pf-`. | `apps/desktop/src/cli/popfood-commands.ts:356`; `packages/contracts/src/popfood.ts:18`; `packages/contracts/src/popfood.ts:19` |
| 59 | `popper stop <runId>` / None / Stops a PopFood run. | `apps/desktop/src/cli/main.ts:763` |
| 60 | `popper popfood-emails remove <address-or-id>` / None / Removes a saved email and its inbox. If the inbox may still exist, POPPER says so. | `apps/desktop/src/cli/popfood-commands.ts:188`; `apps/desktop/src/cli/popfood-commands.ts:182` |
| 62 | Back to [CLI commands](/cli/commands) or the [Introduction](/). | Link or section intro. No product fact. |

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
| 26 | POPPER adds its tools to each agent you pick. | `apps/desktop/src/main/features/mcp-install/install.ts:798-804`; `apps/desktop/src/main/features/mcp-install/install.ts:1007-1048` |
| 26 | It also adds the `/popper` skill if the agent has a skills folder. | `apps/desktop/src/main/features/mcp-install/install.ts:798-804`; `apps/desktop/src/main/features/mcp-install/install.ts:1007-1048` |
| 26 | If you added your own `popper` skill, POPPER leaves it alone. | `apps/desktop/src/main/features/mcp-install/install.ts:798-804`; `apps/desktop/src/main/features/mcp-install/install.ts:1007-1048` |
| 29 | In your agent's MCP settings, the server is saved under the key `gawblin`. | `apps/desktop/src/main/features/mcp-install/install.ts:498` |
| 29 | Look for that name. | `apps/desktop/src/main/features/mcp-install/install.ts:498` |
| 34 | First, [install the `popper` command](/cli/install). | `apps/desktop/src/main/features/cli-install/install.ts:59-70` |
| 37 | popper mcp install                      # detected agents that need it | `apps/desktop/src/cli/main.ts:958` |
| 38 | popper mcp install --agent claude-code  # one agent, repeat the flag for more | `apps/desktop/src/cli/main.ts:958` |
| 39 | popper mcp status                       # where it's installed | `apps/desktop/src/cli/main.ts:1021` |
| 40 | popper mcp remove --agent codex         # remove it | `apps/desktop/src/cli/main.ts:999` |
| 43 | POPPER backs up a config file before it changes it. | `apps/desktop/src/main/features/mcp-install/install.ts:888`; `apps/desktop/src/main/features/mcp-install/install.ts:489` |
| 43 | If it can't safely read a file, it leaves the file alone. | `apps/desktop/src/main/features/mcp-install/install.ts:888`; `apps/desktop/src/main/features/mcp-install/install.ts:489` |
| 47 | Use these values with `--agent`. | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541`; `apps/desktop/src/renderer/features/settings-providers/contracts.ts:573` |
| 47 | POPPER may ask you to add the server by hand for some agents. | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541`; `apps/desktop/src/renderer/features/settings-providers/contracts.ts:573` |
| 51 | `claude-code` / `codex` / `grok` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 52 | `cursor` / `oh-my-pi` / `antigravity` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 53 | `gemini-cli` / `opencode` / `kimi` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 54 | `kilo` / `copilot` / `factory` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 55 | `qwen` / `cline` / `goose` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 56 | `auggie` / `amp` / `kiro` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 57 | `junie` / `vibe` / `hermes` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 58 | `openclaw` / `codebuddy` / `pi` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 59 | `qoder` / `devin` / `muse` | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 60 | `prime` / `mimo` / | `apps/desktop/src/renderer/features/settings-providers/contracts.ts:541` |
| 62 | Next: | Link or section intro. No product fact. |
| 62 | [MCP tools](/mcp/tools). | Link or section intro. No product fact. |
| 62 | Back to the [Introduction](/). | Link or section intro. No product fact. |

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
| 44 | `commentOnPr` / No / Defaults to `false`. Starting a review with it doesn't post to GitHub. To post reviews, set up [Automation](/github/pr-reviews). | `apps/desktop/src/cli/main.ts:451-465`; `apps/desktop/src/client/client.ts:280-339`; `apps/desktop/src/renderer/features/new-review/screen.tsx:915-935`; `apps/desktop/src/main/features/github-reviews/runner.ts:1201-1215`; `apps/desktop/src/client/client.ts:228-230` |
| 45 | `reviewScope` / No / Folders only. `all` scans eligible files, with or without Git changes. By default, a Git folder reviews uncommitted changes. A folder without Git gets scanned. | `apps/desktop/src/main/composition/review-source.ts:56-67`; `packages/engine-finder/src/selection.ts:96-130`; `apps/desktop/src/shared/desktop-contract.ts:108-109`; `apps/desktop/src/client/client.ts:280-291` |
| 47 | If you leave out `depth`, `reviewerMode`, `customReview` or `commentOnPr`, POPPER uses its New Review defaults. | `apps/desktop/src/client/client.ts:277`; `apps/desktop/src/client/client.ts:283`; `apps/desktop/src/client/client.ts:286`; `apps/desktop/src/client/client.ts:287` |
| 49 | A `target` is one of these: | Link or section intro. No product fact. |
| 51 | A folder: | `apps/desktop/src/client/client.ts:192`; `apps/desktop/src/client/client.ts:194` |
| 51 | `kind` set to `folder`, and an absolute `path`. | `apps/desktop/src/client/client.ts:192`; `apps/desktop/src/client/client.ts:194` |
| 52 | A repository: | `apps/desktop/src/client/client.ts:198`; `apps/desktop/src/client/client.ts:177`; `apps/desktop/src/client/client.ts:201` |
| 52 | `kind` set to `repo`, `repository` as `owner/name`, and an optional `ref`. | `apps/desktop/src/client/client.ts:198`; `apps/desktop/src/client/client.ts:177`; `apps/desktop/src/client/client.ts:201` |
| 53 | A pull request: | `apps/desktop/src/client/client.ts:205`; `apps/desktop/src/client/client.ts:207` |
| 53 | `kind` set to `pr`, `repository` and `number`. | `apps/desktop/src/client/client.ts:205`; `apps/desktop/src/client/client.ts:207` |
| 55 | For a repository or pull request, install the GitHub CLI (`gh`) on this Mac and sign in first. | `apps/desktop/src/main/composition/review-source.ts:127-169` |
| 61 | `popper_list_runs` / None / Lists review runs in the open app. | `apps/desktop/src/mcp/server.ts:95` |
| 62 | `popper_get_run` / `runId` / Reads phase, status, outcome and findings. | `apps/desktop/src/mcp/server.ts:107` |
| 63 | `popper_wait_for_run` / `runId`, optional `timeoutSeconds` (1 to 1800, default 300) / Waits until the run ends or time is up. | `apps/desktop/src/mcp/server.ts:117`; `apps/desktop/src/mcp/server.ts:121`; `apps/desktop/src/mcp/server.ts:122` |
| 64 | `popper_run_report` / `runId` / Returns a short Markdown report. | `apps/desktop/src/mcp/server.ts:135` |
| 65 | `popper_get_events` / `runId`, `since` (0 or more) / Reads events after a number. | `apps/desktop/src/mcp/extra-tools.ts:195`; `apps/desktop/src/mcp/extra-tools.ts:196` |
| 66 | `popper_get_history` / `runId` / Reads finding history. | `apps/desktop/src/mcp/extra-tools.ts:208` |
| 67 | `popper_list_saved_reviews` / None / Lists saved reviews from earlier sessions. | `apps/desktop/src/mcp/server.ts:209` |
| 68 | `popper_read_saved_review` / `runId` / Reads one saved review. | `apps/desktop/src/mcp/server.ts:226` |
| 69 | `popper_trace_path` / `runId` / Returns the diagnostic trace path. | `apps/desktop/src/mcp/extra-tools.ts:299` |
| 70 | `popper_status` / None / Checks POPPER's background host. | `apps/desktop/src/mcp/extra-tools.ts:183` |
| 76 | `popper_stop_run` / `runId` / Stops a running review. | `apps/desktop/src/mcp/server.ts:143` |
| 77 | `popper_decide_pause` / `runId`, `pauseEventId`, `decision` / Answers a paused run. | `apps/desktop/src/mcp/server.ts:152-169` |
| 78 | `popper_resume_run` / `runId` / Resumes an interrupted review as a new run. | `apps/desktop/src/mcp/extra-tools.ts:218` |
| 79 | `popper_verify_rest` / `runId` / Checks the remaining findings. | `apps/desktop/src/mcp/extra-tools.ts:230` |
| 80 | `popper_suggest_patch` / `runId`, `findingId` / Prepares a patch in a scratch copy. Your project stays unchanged. | `apps/desktop/src/mcp/extra-tools.ts:242` |
| 81 | `popper_reject_finding` / `runId`, `findingId`, `reason` (up to 2,000 characters) / Marks a finding rejected by you. | `apps/desktop/src/mcp/server.ts:180`; `apps/desktop/src/mcp/server.ts:184` |
| 82 | `popper_restore_finding` / `runId`, `findingId` / Undoes your rejection. | `apps/desktop/src/mcp/server.ts:197` |
| 83 | `popper_archive_run` / `runId` / Archives a review. | `apps/desktop/src/mcp/extra-tools.ts:265` |
| 84 | `popper_rename_run` / `runId`, `name` (up to 200 characters) / Renames a review. | `apps/desktop/src/mcp/extra-tools.ts:275`; `apps/desktop/src/mcp/extra-tools.ts:276` |
| 85 | `popper_delete_run` / `runId`, `confirm` (must be `true`) / Permanently deletes an archived, finished review. | `apps/desktop/src/mcp/extra-tools.ts:287`; `apps/desktop/src/mcp/extra-tools.ts:288` |
| 87 | To find `pauseEventId`, call `popper_get_events` with the run ID and `since` set to `0`. | `apps/desktop/src/mcp/extra-tools.ts:193-205`; `apps/desktop/src/client/client.ts:527-591`; `packages/contracts/src/runs.ts:102-109` |
| 87 | Use the `eventId` of the `run.paused` event. | `apps/desktop/src/mcp/extra-tools.ts:193-205`; `apps/desktop/src/client/client.ts:527-591`; `packages/contracts/src/runs.ts:102-109` |
| 89 | A `decision` is one of these: | Link or section intro. No product fact. |
| 91 | `{ "action": "continue" }` | `packages/contracts/src/runs.ts:55` |
| 92 | `{ "action": "stop" }` | `packages/contracts/src/runs.ts:55` |
| 93 | `{ "action": "switch-agent", "providerId": "codex" }` | `packages/contracts/src/runs.ts:55` |
| 99 | `popper_start_popshot` / `folder`, `objective`, `agent`, and optional `depth`, `checkModel`, `maxTicks` / Starts a Popshot run. | `apps/desktop/src/mcp/extra-tools.ts:307`; `apps/desktop/src/mcp/extra-tools.ts:322` |
| 100 | `popper_list_popshot` / None / Lists Popshot runs, past ones too. | `apps/desktop/src/mcp/extra-tools.ts:169` |
| 101 | `popper_get_popshot` / `runId` / Reads a run and its saved findings. | `apps/desktop/src/mcp/extra-tools.ts:344` |
| 102 | `popper_wait_for_popshot` / `runId`, optional `timeoutSeconds` (up to 1800, default 300) / Waits for a run. | `apps/desktop/src/mcp/extra-tools.ts:356`; `apps/desktop/src/mcp/extra-tools.ts:360`; `apps/desktop/src/mcp/extra-tools.ts:363` |
| 103 | `popper_direct_popshot` / `runId`, `instruction` (up to 8,000 characters) / Gives a running Popshot a new instruction. | `apps/desktop/src/mcp/extra-tools.ts:385`; `apps/desktop/src/mcp/extra-tools.ts:388` |
| 104 | `popper_stop_popshot` / `runId` / Stops a run. | `apps/desktop/src/mcp/extra-tools.ts:373` |
| 106 | For `popper_start_popshot`: | Link or section intro. No product fact. |
| 108 | `folder` is an absolute folder path, or a website address starting with `http://` or `https://`. | `apps/desktop/src/mcp/extra-tools.ts:311`; `apps/desktop/src/mcp/extra-tools.ts:314` |
| 109 | `objective` is up to 8,000 characters. | `apps/desktop/src/mcp/extra-tools.ts:316` |
| 110 | `agent` is an `AgentInput`. | `apps/desktop/src/mcp/extra-tools.ts:317` |
| 111 | `depth` is `low`, `standard`, `high` or `maximum`. | `apps/desktop/src/mcp/extra-tools.ts:320` |
| 111 | If you leave it out, it follows the agent's effort. | `apps/desktop/src/mcp/extra-tools.ts:320` |
| 112 | `checkModel` is a model name. | `apps/desktop/src/mcp/extra-tools.ts:322` |
| 113 | `maxTicks` is a whole number from 1 to 10,000. | `apps/desktop/src/mcp/extra-tools.ts:322-325`; `packages/contracts/src/base.ts:16` |
| 119 | `popper_start_popfood` / See the next table. / Starts a PopFood run on a website or Mac app. | `apps/desktop/src/mcp/extra-tools.ts:413`; `apps/desktop/src/mcp/extra-tools.ts:414` |
| 120 | `popper_list_popfood` / None / Lists PopFood runs, past ones too. | `apps/desktop/src/mcp/extra-tools.ts:400` |
| 121 | `popper_get_popfood` / `runId` / Reads a run, its findings and any waiting question. | `apps/desktop/src/mcp/extra-tools.ts:432` |
| 122 | `popper_wait_for_popfood` / `runId`, optional `timeoutSeconds` (up to 1800, default 300) / Waits for a run. | `apps/desktop/src/mcp/extra-tools.ts:441`; `apps/desktop/src/mcp/extra-tools.ts:448`; `apps/desktop/src/mcp/extra-tools.ts:445` |
| 123 | `popper_stop_popfood` / `runId` / Stops a run. | `apps/desktop/src/mcp/extra-tools.ts:455` |
| 124 | `popper_answer_popfood` / `runId`, `askId` (up to 64 characters), `answer` / Answers a waiting question, or skips it. | `apps/desktop/src/mcp/extra-tools.ts:467`; `apps/desktop/src/mcp/extra-tools.ts:470` |
| 126 | An `answer` is `{ "text": "..." }`, up to 2,000 characters, or `{ "skip": true }`. | `apps/desktop/src/mcp/extra-tools.ts:472`; `apps/desktop/src/mcp/extra-tools.ts:473`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 126 | Only you can give a text answer for a blocked action or a site password. | `apps/desktop/src/mcp/extra-tools.ts:472`; `apps/desktop/src/mcp/extra-tools.ts:473`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 126 | Your agent can skip those. | `apps/desktop/src/mcp/extra-tools.ts:472`; `apps/desktop/src/mcp/extra-tools.ts:473`; `packages/contracts/src/popfood.ts:376`; `apps/desktop/src/mcp/extra-tools.ts:485` |
| 132 | `target` / Yes / A website: `kind` `website`, `url`, and `owned` set to `true`. Or a Mac app: `kind` `mac-app` and `app`. | `apps/desktop/src/mcp/extra-tools.ts:62`; `apps/desktop/src/mcp/extra-tools.ts:64`; `apps/desktop/src/mcp/extra-tools.ts:66` |
| 133 | `focus` / Yes / What to test, up to 8,000 characters. | `apps/desktop/src/mcp/extra-tools.ts:68` |
| 134 | `depth` / No / `quick`, `thorough` or `every-inch`. Default `thorough`. | `packages/contracts/src/popfood.ts:113`; `apps/desktop/src/mcp/extra-tools.ts:116` |
| 135 | `screens` / No / `desktop`, `phone` or `both`. Used for websites. | `packages/contracts/src/popfood.ts:120`; `apps/desktop/src/mcp/extra-tools.ts:117` |
| 136 | `agent` / No / `claude` or `codex`. Default `claude`. | `packages/contracts/src/popfood.ts:11`; `apps/desktop/src/mcp/extra-tools.ts:120` |
| 137 | `model` / No / A model name. | `apps/desktop/src/mcp/extra-tools.ts:72` |
| 138 | `effort` / No / `low`, `standard`, `high` or `maximum`. | `apps/desktop/src/mcp/extra-tools.ts:73`; `packages/contracts/src/base.ts:73` |
| 139 | `account` / No / `mode` is `none` (default), `sign-in-manually`, `agent-creates` with `emailId`, or `agent-email` with an optional `address`. | `apps/desktop/src/mcp/extra-tools.ts:74`; `apps/desktop/src/mcp/extra-tools.ts:79`; `apps/desktop/src/mcp/extra-tools.ts:123` |
| 140 | `payment` / No / `mode` is `none` (default), or `preset` with a `preset` value. | `apps/desktop/src/mcp/extra-tools.ts:93`; `apps/desktop/src/mcp/extra-tools.ts:124` |
| 142 | The `preset` values are `stripe-success`, `stripe-decline`, `stripe-3ds`, `chargebee-test` and `paypal-sandbox`. | `packages/contracts/src/popfood.ts:125` |
| 144 | For `agent-email`, leave out `address` to reuse your newest saved test inbox. | `apps/desktop/src/mcp/extra-tools.ts:74-96`; `apps/desktop/src/mcp/extra-tools.ts:127-144`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:40-68` |
| 144 | POPPER makes one if you have none. | `apps/desktop/src/mcp/extra-tools.ts:74-96`; `apps/desktop/src/mcp/extra-tools.ts:127-144`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:40-68` |
| 144 | Your agent should do that only when you ask. | `apps/desktop/src/mcp/extra-tools.ts:74-96`; `apps/desktop/src/mcp/extra-tools.ts:127-144`; `apps/desktop/src/main/features/popfood/cli-accounts.ts:40-68` |
| 146 | A local repo run starts only from the app or the CLI. | `apps/desktop/src/mcp/extra-tools.ts:55-57`; `apps/desktop/src/mcp/extra-tools.ts:465-490`; `packages/contracts/src/popfood.ts:365-376` |
| 146 | Login passwords and card numbers never go through MCP. | `apps/desktop/src/mcp/extra-tools.ts:55-57`; `apps/desktop/src/mcp/extra-tools.ts:465-490`; `packages/contracts/src/popfood.ts:365-376` |
| 146 | Only you can OK a blocked action or give a site password, in POPPER. | `apps/desktop/src/mcp/extra-tools.ts:55-57`; `apps/desktop/src/mcp/extra-tools.ts:465-490`; `packages/contracts/src/popfood.ts:365-376` |
| 148 | Back to the [Introduction](/). | Link or section intro. No product fact. |

## `docs.json`

| Line | Claim | Proof |
|---|---|---|
| 5 | Unlimited local code reviews on your Mac, with an AI subscription or API key. | `design/night-web/src/home/sections/Faq.tsx:20-22`; `apps/desktop/src/renderer/features/onboarding/copy.ts:58-60` |

## Writer notes for the checker

### Two review-mode defaults (each in its own context)
- CLI and MCP: the app's new-review default is `parallel` (`apps/desktop/src/main/features/mcp-server/control-socket.ts`, `reviewerMode: "parallel"`). The MCP field text also says "Defaults to parallel." (`apps/desktop/src/client/client.ts`).
- GitHub PR profile: the default is `single` (`apps/desktop/src/renderer/features/github-reviews/settings-reference.ts`, `profile.reviewerMode`; `apps/desktop/src/main/features/github-reviews/compose.ts:49`).

### Left out on purpose (not proved)
- Direct installer address. The quickstart links to the website. Delivery of the installer after sign-up is not verified.
- Dollar prices and the plan table. No page names a plan.
- GitHub App name, slug, ID and permission list.
- `--force` and `--heavy` on `@popper review`. The GitHub review runner applies neither, so no page names them.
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