<p align="center">
  <a href="https://inigo.co.in/playbook/"><img src="assets/readme/banner.png" alt="The App Playbook: free for first-time app builders. From an idea to Google Play in twelve stages, with your AI coding agent doing the work." width="100%"></a>
</p>

<p align="center">
  <a href="https://inigo.co.in/playbook/"><img src="https://img.shields.io/badge/read_it_online-inigo.co.in%2Fplaybook-0d2a1c?style=for-the-badge&labelColor=f6e016" alt="Read it online at inigo.co.in/playbook"></a>
  <a href="PLAYBOOK.md"><img src="https://img.shields.io/badge/download-PLAYBOOK.md-0d2a1c?style=for-the-badge&labelColor=f6e016" alt="Download PLAYBOOK.md"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-CC_BY_4.0-0d2a1c?style=for-the-badge&labelColor=f6e016" alt="Licence: CC BY 4.0"></a>
</p>

<p align="center"><b>You don't need to write code to build an app. You need a plan your AI agent can follow, and a few good decisions from you.</b></p>

The App Playbook is one Markdown file you hand to your AI coding agent. It walks the two of you from an idea to an app on Google Play in twelve stages. The agent does the work. At the end of every stage it stops at a **gate**, shows you what it made, and waits for your yes.

It came out of building four Android apps, the [Heart Apps](https://heartapps.github.io/), with AI agents, and it keeps every lesson they taught.

## Start in three steps

**1. Save the file.** Download [PLAYBOOK.md](PLAYBOOK.md) and put it in an empty folder on your computer.

**2. Hand it to your agent.** Open Claude Code, Codex, Cursor, Gemini CLI or any coding agent in that folder, and send:

```text
Read PLAYBOOK.md fully, then take me through it from stage 1. Stop at every gate and wait for my answer.
```

**3. Decide at every gate.** Read what the agent shows you, ask questions, then say yes or ask for changes.

## The map

<p align="center"><img src="assets/readme/stages.png" alt="The twelve stages, each ending at a gate: 1 Idea and brief, 2 Name, icon and logo, 3 Look and feel, 4 Project setup, 5 Data and backend, 6 Building it, 7 Quality check, 8 Builds and signing, 9 Website and privacy policy, 10 Store listing, 11 Google Play Console, 12 Release and after." width="100%"></p>

<details>
<summary><b>What happens at each gate</b></summary>
<br>

| # | Stage | The gate: the agent waits until |
|---|---|---|
| 1 | Idea and brief | You approve PRODUCT.md and the decisions table |
| 2 | Name, icon and logo | You approve the name, the permanent package name and the icon at full and tiny size |
| 3 | Look and feel | You pick numbers from a board of real designs, then approve the palette, the type and the key screens |
| 4 | Project setup | The empty app opens on your phone and the checks pass |
| 5 | Data and backend | The database is set up and its security rules are tested |
| 6 | Building it | You try each milestone and say go |
| 7 | Quality check | Every line of the checklist is ticked |
| 8 | Builds and signing | Both files, the APK and the Play bundle, pass every check |
| 9 | Website and privacy policy | You've read the site and the privacy policy |
| 10 | Store listing | You've read the listing and the Data safety answers |
| 11 | Google Play Console | Play approves production access |
| 12 | Release and after | The same version is live everywhere |

</details>

## What you need

| | What | Cost |
|---|---|---|
| **Accounts** | GitHub, Expo | Free |
| | Google Play Console | US$25 once |
| | Supabase, only if your app has sign-in or sync | Free plan |
| **On your computer** | An AI coding agent, Node.js, Git, and an Android phone with a cable | Free |
| **Optional skills** | Expo, React Native, design, Supabase and writing skills for your agent, added with `npx skills add` | Free |

The playbook lists each one, what it's for, and the exact command to add each skill. Your agent sets up the tools with you at stage 4.

## What's inside PLAYBOOK.md

- **Ground rules** the agent keeps at every stage: never print a key, ask before anything leaves your computer, no programmer text on screen, demo data in every screenshot.
- **The twelve stages**, each with its goal, the steps and the gate.
- **Traps we fell into**, from apps that split in two on Play to a free database that went to sleep, and the fix for each.
- **Words you'll meet:** APK, AAB, signing key, OTA update, versionCode and the rest, in plain English.
- **Templates:** intake questions, PRODUCT.md, PLAN.md, a kickoff prompt, HANDOFF.md, a release checklist, and prompts that work.

## Who it's for

- First-time app builders and vibe coders with an idea and an AI agent
- Students and teachers who want a real project that ends on a real store
- Anyone who has started an app with AI and got lost halfway

The examples use Expo and React Native for Android, but most stages (brief, design, quality, store listing, release) work for any stack.

## Licence

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ([full text](LICENSE)). You may share, translate and adapt the playbook, for teaching or commercial use too, as long as you credit Inigo Papu Vinodhan, link to https://inigo.co.in/playbook/ or this repository, and say if you changed it.

## Suggest a change

Found a step that's wrong, out of date or missing? [Open an issue](https://github.com/inigo-code/app-playbook/issues/new/choose). Tell us which stage, what happened, and what would have helped.

---

<p align="center">
  Written by <a href="https://inigo.co.in/">Inigo Papu Vinodhan</a>, Assistant Professor of Business Administration, St. Joseph's College (Autonomous), Tiruchirappalli<br>
  <sub>The page in this repo (<code>index.html</code>) is a copy of <a href="https://inigo.co.in/playbook/">inigo.co.in/playbook</a>, made by <code>mirror.mjs</code>.</sub>
</p>
