# GitVersionControlGuide.md
# CJP — Git & Version Control Guide

**Version:** 1.0
**Audience:** Every contributor to the CJP project, from first-time Git users to senior engineers
**Scope:** This document is the single source of truth for how Git and GitHub are used on CJP, from Milestone 1 through v1.0 and beyond.
**Companion Documents:** [GameDesign.md](GameDesign.md), [DevelopmentEnvironmentSetup.md](DevelopmentEnvironmentSetup.md)

> **Note on branch strategy:** `DevelopmentEnvironmentSetup.md` Section 7.5 introduced a simplified branch naming convention for initial tooling setup. This document supersedes it with the full production branching model (Section 9) used for the remainder of the project.

---

## Table of Contents

1. Introduction to Git
2. Installing Git
3. Git Configuration
4. SSH Authentication
5. Creating the Repository
6. Professional Folder Structure
7. .gitignore
8. README.md
9. Branch Strategy
10. Commit Standards
11. Daily Workflow
12. GitHub Workflow
13. Versioning
14. Release Management
15. Backup Strategy
16. Merge Conflicts
17. Git Commands Reference
18. GitHub Best Practices
19. Common Mistakes
20. Definition of Done

---

## 1. Introduction to Git

### 1.1 What Git Is

Git is a **distributed version control system (DVCS)** — software that records the history of every change made to a project's files over time, allowing anyone to view, compare, revert, or combine those changes. "Distributed" means every developer's machine holds a **complete copy of the entire project history**, not just the latest snapshot — unlike older centralized systems (e.g., SVN) where only one central server held the full history.

### 1.2 Why Git Exists

Before Git (created by Linus Torvalds in 2005 to manage the Linux kernel), teams either emailed zip files back and forth, used shared network folders with manual "final_v2_FINAL.js" naming, or relied on slow centralized version control servers that required constant network access. Git was built to solve four problems simultaneously:

- **Speed** — nearly all operations (commit, diff, branch, log) happen locally, instantly.
- **Distributed resilience** — no single point of failure; every clone is a full backup.
- **Branching cost** — creating a branch is near-instant and cheap, encouraging parallel work.
- **Data integrity** — every piece of content is checksummed (SHA-1/SHA-256), making silent corruption effectively impossible.

### 1.3 Why Every Professional Game Studio Uses Git

- **Parallel development at scale:** dozens of engineers, designers, and technical artists can work on separate features (a new mission, a new UI screen, a new backend endpoint) simultaneously without stepping on each other.
- **Full accountability:** every line of code/config has a traceable author, timestamp, and reason (commit message) — critical when tracking down a regression in a shipped build.
- **Safe experimentation:** branches let a developer try a risky crowd-simulation optimization without any risk to the stable `main` branch.
- **Release engineering:** tags and branches map directly to shipped builds (v1.0.0, v1.1.0, hotfix builds), so "what code shipped in the build players have" is always answerable.
- **Industry standard tooling integration:** CI/CD (GitHub Actions), code review (Pull Requests), issue tracking, and project management all build on top of Git/GitHub.

### 1.4 Git vs. GitHub

| | Git | GitHub |
|---|---|---|
| **What it is** | The version control software itself (a command-line tool, works fully offline) | A cloud hosting service for Git repositories, built on top of Git |
| **Where it runs** | Your local machine (and any server you choose) | GitHub's servers (github.com) |
| **Ownership** | Free, open-source, created by Linus Torvalds | Owned by Microsoft |
| **Could you use one without the other?** | Yes — Git works with no internet connection and no GitHub account | No — GitHub requires Git repositories to function; it's a hosting layer, not a replacement |
| **Adds on top of Git** | N/A | Pull Requests, Issues, Actions (CI/CD), Projects boards, code review UI, Releases, Wiki |

Think of it this way: **Git is the engine; GitHub is the garage, the dealership, and the road network built around it.**

### 1.5 Local Repository vs. Remote Repository

- **Local Repository:** the copy of the project (including its *entire* commit history) living on your own Mac, inside the hidden `.git/` folder at the project root. All day-to-day work — commits, branches, diffs — happens here, fully offline.
- **Remote Repository:** a copy of the same repository hosted elsewhere (GitHub, in CJP's case), used as the shared meeting point where every developer's local work gets synchronized.

```
┌─────────────────────┐        push        ┌─────────────────────┐
│  Local Repository    │ ──────────────────▶ │  Remote Repository   │
│  (your MacBook)      │ ◀────────────────── │  (GitHub: cjp.git)   │
└─────────────────────┘        pull/fetch    └─────────────────────┘
```

### 1.6 Commit, Push, Pull, Fetch, Merge, Rebase

| Term | Definition |
|---|---|
| **Commit** | A saved snapshot of staged changes in your **local** repository, with a message describing what/why. Does not touch the remote. |
| **Push** | Uploads your local commits to the **remote** repository (GitHub), making them visible/available to teammates. |
| **Pull** | Downloads new commits from the remote and **automatically merges** them into your current local branch (`pull` = `fetch` + `merge`). |
| **Fetch** | Downloads new commits/branches from the remote **without** merging them into your working branch — lets you inspect what changed before integrating it. |
| **Merge** | Combines the history of two branches into one, creating a new "merge commit" that has two parents (unless it's a fast-forward). |
| **Rebase** | Replays your branch's commits on top of another branch's latest commit, producing a **linear** history instead of a merge commit — rewrites commit hashes, so never rebase commits already pushed to a shared branch others are using. |

### 1.7 Advantages of Version Control

- Complete, permanent history of every change — nothing is ever truly lost.
- Safe parallel collaboration across the whole team without file-locking or overwrite risk.
- Instant rollback to any previous working state if a change breaks something.
- Clear accountability and code review trail for every change that ships.
- Enables automated testing/deployment (CI/CD) to trigger directly off repository events.
- Makes "what changed between build 1.2 and 1.3" a one-command answer (`git diff v1.2.0 v1.3.0`).

---

## 2. Installing Git

> Already covered in depth in `DevelopmentEnvironmentSetup.md` Section 4.3. Summarized here for completeness of this handbook.

### 2.1 Install (macOS, via Homebrew)

```bash
brew install git
```

### 2.2 Verify Installation

```bash
git --version
```
**Expected output:**
```
git version 2.43.0
```
(Exact patch version will vary; anything 2.30+ is fine for this project.)

### 2.3 Verify Git Location

```bash
which git
```
**Expected output (Apple Silicon Homebrew install):**
```
/opt/homebrew/bin/git
```

### 2.4 Troubleshooting Installation

| Symptom | Fix |
|---|---|
| `git: command not found` | Open a **new** terminal tab/window after installing (PATH loads at shell start) |
| `which git` shows `/usr/bin/git` (Apple's old bundled version) instead of Homebrew's | Ensure `/opt/homebrew/bin` is listed **before** `/usr/bin` in `echo $PATH`; re-check `~/.zprofile` |
| `xcrun: error: invalid active developer path` when running `git` | Run `xcode-select --install` first — macOS's own Git shim depends on Xcode Command Line Tools |
| Homebrew install hangs on "Updating Homebrew" | Check internet connection; run `brew update` separately first, then retry |

---

## 3. Git Configuration

Configuration happens at three possible levels — **system** (all users on the machine), **global** (your user account, most common for personal machines), and **local** (this one repository only). CJP uses **global** config for identity, with an option to override per-repo if using a work vs. personal GitHub account.

### 3.1 Set Your Name

```bash
git config --global user.name "Your Full Name"
```
This name is permanently stamped on every commit you make — use your real name or consistent professional handle, not a nickname that changes.

### 3.2 Set Your Email

```bash
git config --global user.email "sachitreddy.7@gmail.com"
```
**Must match the email on your GitHub account** (or one of the verified emails on it) for commits to be correctly attributed to your GitHub profile with a clickable avatar in the commit history.

### 3.3 Set the Default Branch Name

```bash
git config --global init.defaultBranch main
```
Ensures every new repository you create locally starts on a branch named `main` (modern standard) rather than the legacy default `master`.

### 3.4 Credential Helper

```bash
git config --global credential.helper osxkeychain
```
Stores HTTPS credentials (if you ever use HTTPS instead of SSH) securely in the macOS Keychain instead of prompting for a username/password on every push. (CJP's primary auth method is SSH — Section 4 — but this is a safe default regardless.)

### 3.5 Default Editor

```bash
git config --global core.editor "code --wait"
```
Sets VS Code as the editor Git opens for commit messages, interactive rebases, etc. `--wait` tells Git to pause until you close the VS Code tab.

### 3.6 Line Endings

macOS/Linux use `LF` line endings; Windows uses `CRLF`. Since CJP contributors may be on mixed OSes:

```bash
git config --global core.autocrlf input
```
**What this does (macOS/Linux setting):** converts `CRLF` → `LF` on commit, leaves `LF` as-is on checkout — preventing line-ending noise in diffs. (Windows contributors should instead set `core.autocrlf true`.) This is also enforced repo-wide via `.gitattributes` (Section 6.6) so it doesn't rely on every contributor configuring it correctly.

### 3.7 Verify Full Configuration

```bash
git config --global --list
```
**Expected output (abbreviated):**
```
user.name=Your Full Name
user.email=sachitreddy.7@gmail.com
init.defaultbranch=main
credential.helper=osxkeychain
core.editor=code --wait
core.autocrlf=input
```

To check a single value:
```bash
git config user.email
```

To see where a setting came from (global/local/system):
```bash
git config --show-origin user.email
```

---

## 4. SSH Authentication

### 4.1 Why SSH Is Preferred Over HTTPS

- **No repeated password/token prompts** — once set up, authentication is silent and automatic.
- **Stronger security model** — SSH uses public-key cryptography; your private key never leaves your machine, and GitHub only ever sees the public key.
- **Standard for professional teams** — avoids Personal Access Token (PAT) expiry management for day-to-day git operations.

### 4.2 Generate an SSH Key

```bash
ssh-keygen -t ed25519 -C "sachitreddy.7@gmail.com"
```
- `-t ed25519`: uses the modern, fast, secure Ed25519 algorithm (preferred over older RSA).
- `-C`: a comment (typically your email) to identify the key later.

Press **Enter** to accept the default save location (`~/.ssh/id_ed25519`). You'll be prompted for an optional passphrase — recommended for an extra layer of protection if your laptop is ever lost or stolen.

### 4.3 Add the Key to the SSH Agent (macOS Keychain)

```bash
eval "$(ssh-agent -s)"
```
Create/edit `~/.ssh/config`:
```
Host github.com
  AddKeysToAgent yes
  UseKeychain yes
  IdentityFile ~/.ssh/id_ed25519
```
Then:
```bash
ssh-add --apple-use-keychain ~/.ssh/id_ed25519
```
This stores your passphrase in the macOS Keychain so you aren't re-prompted every terminal session.

### 4.4 Add the Public Key to GitHub

```bash
pbcopy < ~/.ssh/id_ed25519.pub
```
This copies your **public** key (never the private one) to your clipboard. On GitHub:

1. Click your avatar (top-right) → **Settings**
2. **SSH and GPG keys** (left sidebar) → **New SSH key**
3. Title: something identifiable, e.g. `sachit-macbook-2026`
4. Key type: **Authentication Key**
5. Paste into the "Key" field → **Add SSH key**

### 4.5 Test the SSH Connection

```bash
ssh -T git@github.com
```
**Expected output:**
```
Hi <your-github-username>! You've successfully authenticated, but GitHub does not provide shell access.
```
This message is **success** — GitHub intentionally doesn't grant shell access; the message itself confirms the key works.

### 4.6 Common SSH Errors

| Error | Cause | Fix |
|---|---|---|
| `Permission denied (publickey)` | Public key never added to GitHub, or wrong key loaded in agent | Re-run Section 4.4; confirm with `ssh-add -l` that the correct key is loaded |
| `Could not open a connection to your authentication agent` | `ssh-agent` not running in this shell session | Run `eval "$(ssh-agent -s)"` again |
| `Host key verification failed` | First-time connection, GitHub's host key not yet trusted | When prompted "Are you sure you want to continue connecting (yes/no)?", type `yes` |
| Passphrase prompt on every single command | Key not added to Keychain | Re-run `ssh-add --apple-use-keychain ~/.ssh/id_ed25519` and confirm `UseKeychain yes` is in `~/.ssh/config` |
| `git@github.com: Permission denied (publickey).` when cloning via SSH URL | Cloning with an account that doesn't have access to a **private** repo | Confirm you were added as a collaborator, or that you're using the correct GitHub account's key |

---

## 5. Creating the Repository

### 5.1 Create the GitHub Repository

On github.com: **+ (top right) → New repository**

| Field | Value |
|---|---|
| Owner | Your organization or personal account |
| Repository name | `cjp` |
| Description | "CJP — a 2D top-down civic strategy/simulation game built with Phaser 3, Node.js, and Supabase." |
| Visibility | **Private** during development; switch to Public only at/after launch if desired |
| Initialize with README | **Leave unchecked** — we'll push our own from a fully-structured local repo |
| .gitignore template | **None** — we're providing a custom, project-specific one (Section 7) |
| License | MIT (or your studio's preferred license) — see Section 5.8 |

Click **Create repository**.

### 5.2 Clone the Repository Locally

```bash
mkdir -p ~/Developer
cd ~/Developer
git clone git@github.com:<your-org>/cjp.git
cd cjp
```

### 5.3 Alternative: Initialize an Existing Local Folder

If you already have project files locally and need to connect them to a freshly created empty GitHub repo instead:

```bash
cd ~/Developer/cjp
git init
git add .
git commit -m "chore: initial commit"
git branch -M main
git remote add origin git@github.com:<your-org>/cjp.git
git push -u origin main
```

### 5.4 Understanding "Remote Origin"

`origin` is simply the conventional nickname Git gives the remote repository you cloned from or first added — it isn't a keyword, just a default label. Verify it:

```bash
git remote -v
```
**Expected output:**
```
origin  git@github.com:<your-org>/cjp.git (fetch)
origin  git@github.com:<your-org>/cjp.git (push)
```

### 5.5 Repository Naming

- Use lowercase, hyphen-free where possible: `cjp` (matches the project codename used throughout the GDD and setup guide).
- Avoid spaces, special characters, or version numbers in the repo name itself — versioning belongs in tags (Section 13), not the repo name.

### 5.6 Repository Description

Keep it to one sentence, visible on the GitHub repo homepage and in search results — write it for someone who has never heard of the project (e.g., a future hire or open-source contributor).

### 5.7 Visibility

| Stage | Recommended Visibility |
|---|---|
| Pre-alpha / active internal development | Private |
| Public beta / marketing buildup | Optionally Public (read-only impression), or remain Private with a public landing page elsewhere |
| Post-launch, if open-sourcing tools/docs | Public (consider splitting proprietary game code from any open-sourced tooling) |

### 5.8 License Selection

For a commercial premium game, add a **proprietary "All Rights Reserved" LICENSE** file (no public license grant) rather than MIT/Apache, since those permissive licenses would legally allow redistribution of your game's source. Only use MIT/Apache for genuinely open-source components (e.g., a standalone tool you choose to open-source separately).

### 5.9 README

See Section 8 for the full template — commit this in the very first commit, not as an afterthought.

---

## 6. Professional Folder Structure

Git doesn't track empty folders — every directory below must contain at least one file (even a placeholder `.gitkeep`) to be committed. This structure matches `GameDesign.md` Section 39 and `DevelopmentEnvironmentSetup.md` Section 13 exactly, so all three documents stay in sync.

```
cjp/
├── client/       # Phaser 3 game (scenes, entities, systems, UI, assets)
├── server/       # Node.js + Express backend (routes, controllers, services)
├── database/     # SQL migrations + seed data for Supabase/PostgreSQL
├── docs/         # GDD, this guide, technical design docs, art bible
├── scripts/      # Build/asset-pipeline helper scripts (non-gameplay)
├── tests/        # Cross-workspace / end-to-end tests
├── .github/      # GitHub Actions workflows, issue/PR templates
├── assets/*      # (nested under client/assets — sprites, tilemaps, audio, fonts)
└── configs/*     # (root-level dotfiles: .gitignore, .editorconfig, .nvmrc)
```

### 6.1 Why Each Folder Exists (Git Perspective)

| Folder | Why It's Tracked This Way in Git |
|---|---|
| `client/` | Isolates all browser/Electron-facing code so `.gitignore` rules (e.g., `dist/`) can be scoped cleanly per workspace. |
| `server/` | Keeps backend code and its own `node_modules`/`.env` separate from the client's, matching the npm workspaces model. |
| `database/` | Migrations are **append-only** history — Git's commit log doubles as the audit trail of every schema change ever made. |
| `docs/` | Markdown docs versioned alongside the code they describe — a doc change and the code change it documents can land in the same PR. |
| `scripts/` | Small, reviewable automation — kept out of `client`/`server` so it's obvious these aren't shipped runtime files. |
| `tests/` | Separated so CI can target "run everything under `tests/`" without ambiguity with in-workspace unit tests. |
| `.github/` | GitHub-specific automation (Actions, templates) lives here by GitHub convention — GitHub actively looks in this exact path. |
| `assets/` (nested) | Binary art/audio files are tracked but isolated so `.gitignore`/Git LFS rules (large files) can target them specifically without touching source code paths. |
| Root configs | `.gitignore`, `.editorconfig`, `.nvmrc`, `package.json` must live at the repo root — Git and most tooling only look for these at top level by default. |

---

## 7. .gitignore

Create `.gitignore` at the repository root. This is the **production-ready, complete version** for CJP (a superset of the one introduced in `DevelopmentEnvironmentSetup.md` Section 7.7).

```gitignore
# ============================
# Dependencies
# ============================
node_modules/
.pnp
.pnp.js
jspm_packages/

# ============================
# Environment & Secrets
# ============================
.env
.env.local
.env.*.local
.env.development
.env.production
!.env.example

# ============================
# Build Output
# ============================
dist/
build/
out/
client/dist/
server/dist/
release/
*.tsbuildinfo

# ============================
# Logs
# ============================
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# ============================
# Cache
# ============================
.cache/
.parcel-cache/
.eslintcache
.vite/
.turbo/

# ============================
# Test Coverage
# ============================
coverage/
.nyc_output/

# ============================
# Supabase
# ============================
.supabase/
supabase/.branches/
supabase/.temp/

# ============================
# OS-Specific Files
# ============================
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# ============================
# VS Code
# ============================
.vscode/*
!.vscode/settings.json
!.vscode/extensions.json
!.vscode/launch.json
*.code-workspace

# ============================
# Electron Build Artifacts
# ============================
electron/dist/
electron/out/

# ============================
# Editor / Temp Files
# ============================
*.swp
*.swo
*~
.history/

# ============================
# Package Manager Locks (keep only npm's)
# ============================
yarn.lock
pnpm-lock.yaml
```

### 7.1 Explanation of Every Category

| Pattern | Explanation |
|---|---|
| `node_modules/` | Installed dependencies — fully reproducible from `package.json`/`package-lock.json`; committing it would bloat the repo by hundreds of MB and cause cross-OS binary conflicts. |
| `.env` / `.env.*.local` | Contains real secrets (Supabase keys, JWT secrets) — must never be committed; `!.env.example` explicitly un-ignores the safe template file. |
| `dist/` / `build/` / `out/` | Compiled/bundled output — regenerated by `npm run build`; committing built artifacts causes merge conflicts on binary-ish minified files for no benefit. |
| `logs/` / `*.log` | Runtime log output — machine-specific noise, not source. |
| `.cache/`, `.vite/`, `.eslintcache` | Tool-generated caches that speed up repeat local runs — safe to delete/regenerate anytime, never meaningful to version. |
| `coverage/` | Generated test coverage reports — regenerated on every test run. |
| `.supabase/`, `supabase/.temp/` | Local Supabase CLI state and Docker volume metadata — machine-specific, not portable. |
| `.DS_Store` and other OS files | macOS Finder metadata — meaningless outside your machine, and a classic beginner mistake to accidentally commit (see Section 19). |
| `.vscode/*` with exceptions | We intentionally **do** commit `settings.json`/`extensions.json`/`launch.json` (team-shared editor config) while ignoring personal/machine-specific VS Code state. |
| `electron/dist/`, `electron/out/` | Packaged desktop app builds — large binaries, regenerated per release, distributed via GitHub Releases instead of the repo. |
| `*.swp`, `*.swo`, `~` files | Vim/other editor swap/backup files that can appear if any contributor uses a terminal editor. |
| `yarn.lock`, `pnpm-lock.yaml` | CJP standardizes on **npm** as the package manager (per project spec) — ignoring other lockfiles prevents accidental dependency-resolution drift if someone runs the wrong tool. |

### 7.2 .gitattributes (Companion File)

Add alongside `.gitignore` to enforce line endings consistently regardless of individual `core.autocrlf` settings (fixes Common Mistake #37 from the setup guide):

```gitattributes
* text=auto eol=lf
*.png binary
*.jpg binary
*.ogg binary
*.mp3 binary
*.wav binary
```

---

## 8. README.md

Commit this as part of the very first commit. Template:

```markdown
# CJP

A 2D top-down civic strategy, action, and simulation game set in the fictional city
of Nandipur — coordinate a public demonstration as a Civic Organizer, or protect it
as a Public Safety Commander. Built with Phaser 3, Node.js/Express, and Supabase.

## Features

- Two full single-player campaigns (Civic Organizer / Public Safety Commander)
  sharing one simulated city and event timeline
- Real-time crowd simulation (density, mood, flocking behavior)
- Account system with cloud save (Supabase Auth)
- XP/Level progression, dual skill trees, unlockable inventory
- Global online leaderboard
- Runs in-browser (HTML5/WebGL) and as a native desktop build (Windows/macOS/Linux)

## Requirements

- macOS Monterey 12.x or later (or Windows/Linux equivalent)
- Node.js LTS (see `.nvmrc`)
- npm
- Docker Desktop (for local Supabase development stack)
- Supabase CLI

Full environment setup: see [`docs/DevelopmentEnvironmentSetup.md`](docs/DevelopmentEnvironmentSetup.md).

## Installation

\`\`\`bash
git clone git@github.com:<your-org>/cjp.git
cd cjp
nvm use
npm install
cp client/.env.example client/.env
cp server/.env.example server/.env
# fill in your Supabase project values in both .env files
supabase start
npm run dev:client   # in one terminal
npm run dev:server   # in another terminal
\`\`\`

## Folder Structure

\`\`\`
cjp/
├── client/       # Phaser 3 game client
├── server/       # Node.js + Express backend
├── database/     # Supabase migrations & seed data
├── docs/         # Design & technical documentation
├── scripts/      # Build/asset pipeline helpers
├── tests/        # Cross-workspace tests
└── .github/      # CI workflows, issue/PR templates
\`\`\`

## Development Setup

See:
- [`docs/GameDesign.md`](docs/GameDesign.md) — full Game Design Document
- [`docs/DevelopmentEnvironmentSetup.md`](docs/DevelopmentEnvironmentSetup.md) — machine setup guide
- [`docs/GitVersionControlGuide.md`](docs/GitVersionControlGuide.md) — this repository's Git workflow (branching, commits, releases)

## Contributing

1. Read `docs/GitVersionControlGuide.md` in full before your first commit.
2. Create a branch following the naming convention in Section 9.
3. Follow the commit message standard in Section 10.
4. Open a Pull Request against `develop` (not `main`).
5. At least one approving review is required before merge.

## License

Proprietary — All Rights Reserved. See `LICENSE`.

## Credits

CJP Design & Development Team.
```

---

## 9. Branch Strategy

CJP uses a **modified Git Flow** model — well-suited to a project with distinct milestone-based content releases (per the 30-milestone roadmap in `GameDesign.md` Section 45) and a need to hotfix a live, shipped game independently of ongoing feature work.

### 9.1 Branch Types

| Branch | Purpose | Lifetime |
|---|---|---|
| `main` | Always reflects the current **production/shipped** state. Every commit on `main` corresponds to a tagged release. | Permanent |
| `develop` | Integration branch — the "next release in progress." All finished features merge here first. | Permanent |
| `feature/*` | New functionality (a mission, a system, a UI screen). Branches off `develop`, merges back to `develop`. | Temporary |
| `bugfix/*` | Non-urgent bug fixes found during ongoing development (not yet released to players). Branches off `develop`, merges back to `develop`. | Temporary |
| `hotfix/*` | **Urgent** fixes for a bug in the live/shipped build. Branches off `main`, merges to **both** `main` and `develop`. | Temporary |
| `release/*` | Stabilization branch cut from `develop` when preparing a versioned release (final QA, version bump, changelog). Merges to both `main` and `develop`. | Temporary |
| `experimental/*` | Exploratory spikes (e.g., "what if crowd sim used a different flocking model") that may never merge. Branches off `develop`. | Temporary, often discarded |

### 9.2 Branch Diagram

```
main          ●───────────────●───────────●───────────────●──▶  (v0.1.0)  (v1.0.0)  (v1.0.1 hotfix)
               \             /             \               \
release/*       \           ●  release/1.0 ●                \
                  \         /                \                \
develop        ●───●───●───●───●───●───●──────●───●───●───●──▶
                \   \       \       \                    /
feature/*        ●   ●       ●       ●                  ●
                (marshal-ai) (hud)  (skills)      hotfix/* ──▶ merges to main AND develop
```

### 9.3 Naming Conventions

| Type | Pattern | Example |
|---|---|---|
| Feature | `feature/<short-kebab-description>` | `feature/crowd-mood-diffusion` |
| Bug fix | `bugfix/<short-kebab-description>` | `bugfix/objective-panel-overflow` |
| Hotfix | `hotfix/<version>-<short-description>` | `hotfix/1.0.1-leaderboard-crash` |
| Release | `release/<version>` | `release/1.1.0` |
| Experimental | `experimental/<short-kebab-description>` | `experimental/webgpu-renderer-spike` |

Rules:
- Always lowercase, hyphen-separated, no spaces or underscores.
- Reference an issue number where applicable: `feature/142-marshal-fatigue-stat`.
- Keep names short but descriptive enough that `git branch --list` is self-explanatory without opening GitHub.

### 9.4 When to Create Branches

- **Feature branch:** the moment you start work on any GDD-scoped system or mission (never commit new feature work directly to `develop`).
- **Bugfix branch:** as soon as a bug is confirmed reproducible and assigned, even if small.
- **Hotfix branch:** only for defects affecting the **currently live/shipped** build (e.g., players can't log in) — always cut from `main`, never from `develop`.
- **Release branch:** when `develop` has accumulated all features intended for the next version and the team enters stabilization/QA (roughly Milestone 29 — "QA, Balancing & Playtesting" — per the roadmap).
- **Experimental branch:** anytime, for any spike — the low ceremony is intentional; these are allowed to be abandoned without guilt.

### 9.5 When to Merge

| Branch | Merges Into | Trigger |
|---|---|---|
| `feature/*` | `develop` | PR approved, CI green, feature complete per its issue/ticket |
| `bugfix/*` | `develop` | PR approved, CI green, bug verified fixed |
| `release/*` | `main` **and** `develop` | QA sign-off, version bump complete, changelog finalized |
| `hotfix/*` | `main` **and** `develop` | Fix verified against the live issue, CI green |
| `experimental/*` | `develop` (optional) or **deleted** | Only if the spike proves valuable enough to formalize as a real feature branch |

---

## 10. Commit Standards

CJP follows the **Conventional Commits** specification. Format:

```
<type>(<optional scope>): <short, imperative summary>

<optional longer body — explain WHY, not what>

<optional footer — e.g., "Closes #142">
```

### 10.1 Commit Types

| Type | When to Use | Example |
|---|---|---|
| `feat` | A new feature or capability | `feat(crowd-sim): add mood diffusion between adjacent density cells` |
| `fix` | A bug fix | `fix(leaderboard): correct pagination offset causing duplicate rows` |
| `docs` | Documentation-only changes | `docs(gdd): expand skill tree branch descriptions` |
| `style` | Formatting/whitespace, no logic change | `style(hud): run prettier over ObjectivePanel.js` |
| `refactor` | Code restructuring with no behavior change | `refactor(pathfinding): extract A* heuristic into its own module` |
| `test` | Adding or updating tests | `test(scoring): add unit tests for ScoreCalculator edge cases` |
| `perf` | Performance improvement | `perf(crowd-sim): batch density grid updates into a single pass` |
| `build` | Build system or dependency changes | `build(client): upgrade Vite to 5.2.0` |
| `ci` | CI/CD pipeline changes | `ci: add lint step to GitHub Actions workflow` |
| `chore` | Maintenance tasks not covered above | `chore: update .gitignore for Supabase temp files` |

### 10.2 Commit Message Examples (Full)

```
feat(skills): add De-escalate branch tier 3 node

Adds "Faster Negotiation Timer" node to the Public Safety Commander
skill tree, reducing the agitator-calm interaction window from 8s to 5s.
Balances against the Voice/Rumor Immunity Aura node on the Civic side.

Closes #88
```

```
fix(auth): prevent expired JWT from silently failing profile fetch

Previously a stale access token caused /api/v1/profile to return a
generic 401 with no client-side refresh attempt. Now triggers the
refresh-token flow automatically before surfacing an error to the user.

Fixes #103
```

```
chore: bump nodemon to 3.1.0
```

### 10.3 Commit Message Rules

- Subject line: imperative mood ("add", not "added"/"adds"), no trailing period, ideally under 72 characters.
- Body (optional but encouraged for non-trivial changes): explain **why**, since the diff already shows **what**.
- One logical change per commit — don't bundle an unrelated formatting pass with a feature commit.
- Reference issues in the footer (`Closes #142`, `Fixes #103`, `Refs #88`) so GitHub auto-links and, for `Closes`/`Fixes`, auto-closes the issue on merge.

---

## 11. Daily Workflow

### 11.1 Morning

```bash
cd ~/Developer/cjp
git checkout develop
git pull origin develop
```
Always start the day by syncing `develop`, never by continuing directly on yesterday's feature branch without checking for upstream changes.

### 11.2 Create a Branch

```bash
git checkout -b feature/marshal-fatigue-stat
```

### 11.3 Develop

Make changes in VS Code. Run tests/lint frequently while working, not just at the end:
```bash
npm run lint
npm run test
```

### 11.4 Commit

```bash
git status
git add client/src/entities/units/Marshal.js
git commit -m "feat(units): add fatigue stat with rest-point recovery"
```
Review `git status`/`git diff` before staging — never `git add .` on autopilot.

### 11.5 Push

```bash
git push -u origin feature/marshal-fatigue-stat
```
The `-u` (`--set-upstream`) flag is only needed the first time you push a new branch; afterward, plain `git push` suffices.

### 11.6 Open a Pull Request

On GitHub: **Compare & pull request** button appears automatically after a push. Target branch: `develop` (never `main` directly, except for `hotfix/*`/`release/*` per Section 9.5). Fill in:
- A summary of the change
- Linked issue (`Closes #142`)
- Screenshots/GIFs for any visual/UI change
- A note on how it was tested

### 11.7 Code Review

Address review comments with new commits on the same branch (don't force-push over reviewed history mid-review unless asked to squash). Once approved and CI is green, merge.

### 11.8 Merge

Use **Squash and Merge** for feature/bugfix branches with messy intermediate commits (keeps `develop`'s history clean); use a regular **Merge Commit** for `release/*`/`hotfix/*` merges into `main` so the merge point itself stays traceable.

### 11.9 Delete the Branch

```bash
git checkout develop
git pull origin develop
git branch -d feature/marshal-fatigue-stat
git push origin --delete feature/marshal-fatigue-stat
```
(GitHub also offers a one-click "Delete branch" button on a merged PR — either is fine.)

### 11.10 End-of-Day Checklist

- [ ] All meaningful work committed (or explicitly `git stash`'d with a clear message if genuinely mid-thought).
- [ ] No half-finished debug `console.log`s left uncommitted-but-staged accidentally.
- [ ] Pushed to the remote branch (a laptop can fail overnight — don't let a day's work exist only locally).
- [ ] Any blocking questions posted on the relevant GitHub Issue/PR before logging off.

---

## 12. GitHub Workflow

### 12.1 Issues

Every bug, feature request, and task is tracked as a GitHub Issue before work begins — even small ones. Use issue templates (`.github/ISSUE_TEMPLATE/`) for **Bug Report** and **Feature Request** to standardize the information captured (repro steps, expected vs actual, environment).

### 12.2 Projects

A GitHub Projects board (kanban-style: `Backlog → In Progress → In Review → Done`) tracks the 30 milestones from `GameDesign.md` Section 45 as swimlanes or grouped views, giving a real-time visual of where each milestone stands.

### 12.3 Milestones

Each of the 30 roadmap milestones becomes a GitHub Milestone object, with Issues assigned to it — GitHub auto-computes percentage-complete based on closed vs. open issues in that milestone.

### 12.4 Labels

| Label | Meaning |
|---|---|
| `bug` | Confirmed defect |
| `feature` | New capability |
| `enhancement` | Improvement to existing functionality |
| `documentation` | Docs-only work |
| `good first issue` | Suitable for onboarding a new contributor |
| `priority: critical` / `high` / `medium` / `low` | Triage urgency |
| `blocked` | Waiting on another issue/external dependency |
| `needs-design` | Requires a design decision before implementation |

### 12.5 Pull Requests

Every code change reaches `develop`/`main` exclusively through a PR — direct pushes to protected branches are disabled (Section 18.2). PRs must link their originating Issue and pass CI before merge is enabled.

### 12.6 Code Review

Minimum **one approving review** for `feature/*`/`bugfix/*` PRs; **two approving reviews** for anything touching `server/` auth/security code or database migrations, given the higher blast radius of mistakes there.

### 12.7 Discussions

Use GitHub Discussions (not Issues) for open-ended design conversations that don't map to a single actionable task — e.g., "should the Reputation system decay over real-world time between sessions?" Convert a Discussion into an Issue once a decision is reached.

### 12.8 Wiki

Use the GitHub Wiki for living, frequently-updated reference material that doesn't belong in version-controlled `docs/` (e.g., a running FAQ, onboarding tips gathered organically) — keep authoritative design/technical specs in `docs/` instead, since those should be reviewed via PR.

### 12.9 Releases

Every tagged version (Section 13) gets a corresponding **GitHub Release**, with auto-generated or hand-written release notes, and (for desktop builds) the packaged Electron binaries attached as downloadable assets.

---

## 13. Versioning

CJP follows **Semantic Versioning 2.0.0** (`semver.org`): `MAJOR.MINOR.PATCH`, e.g., `v1.2.3`.

### 13.1 Version Segments

| Segment | Increments When | Example |
|---|---|---|
| **MAJOR** | Incompatible/breaking changes, or a significant full-release milestone (e.g., v1.0.0 launch) | `v1.0.0` → `v2.0.0` |
| **MINOR** | New backward-compatible functionality (a new mission pack, a new game mode) | `v1.0.0` → `v1.1.0` |
| **PATCH** | Backward-compatible bug fixes only | `v1.1.0` → `v1.1.1` |

### 13.2 Pre-1.0 Development Versions

While in active pre-launch development, MAJOR stays `0`, and MINOR bumps represent meaningful milestone completions:

| Version | Meaning |
|---|---|
| `v0.1.0` | Milestone 1-3 complete (tooling + core rendering pipeline) |
| `v0.2.0` | Movement/pathfinding + crowd simulation prototype playable |
| `v0.5.0` | First full vertical slice (3 missions per campaign playable end-to-end) |
| `v0.9.0` | Feature-complete, entering QA/balancing (Milestone 29) |
| `v1.0.0` | Public launch (Milestone 30) |

### 13.3 Pre-Release Identifiers

Appended with a hyphen for non-final builds:

```
v1.0.0-alpha.1
v1.0.0-alpha.2
v1.0.0-beta.1
v1.0.0-rc.1
v1.0.0-rc.2
v1.0.0
```

- `alpha`: internal-only, incomplete features expected.
- `beta`: feature-complete, external testers, bugs still expected.
- `rc` (release candidate): believed shippable; only blocker-level fixes allowed before promoting to final.

### 13.4 Creating Tags

```bash
git tag -a v1.0.0 -m "CJP v1.0.0 — public launch"
git push origin v1.0.0
```
`-a` creates an **annotated** tag (stores tagger, date, and message — always prefer this over a lightweight tag for releases, since it's a permanent record).

List all tags:
```bash
git tag --list "v1.*"
```

Check out a specific tagged version (read-only, detached HEAD):
```bash
git checkout v1.0.0
```

---

## 14. Release Management

### 14.1 Release Stages

| Stage | Audience | Purpose | Branch |
|---|---|---|---|
| **Alpha** | Internal team only | Validate core systems work end-to-end; expect missing content and rough edges | `develop` snapshots, tagged `vX.Y.Z-alpha.N` |
| **Beta** | Invited external testers | Validate full feature set under real player behavior; balance tuning | `release/X.Y.0` branch |
| **Release Candidate (RC)** | Wider testing group / QA sign-off | Confirm launch-readiness; only critical-bug fixes permitted | `release/X.Y.0` branch |
| **Production** | General public | Live, shipped build | `main`, tagged `vX.Y.0` |
| **Hotfix** | General public (emergency patch) | Fix a critical live-production defect with minimal risk | `hotfix/X.Y.Z` off `main` |
| **Emergency Release** | General public (severe incident) | Same-day fix for a security vulnerability, data-loss bug, or game-breaking crash | `hotfix/*`, expedited review (still requires at least 1 review + passing CI — never skip both) |

### 14.2 Release Branch Flow

```bash
# Cutting a release branch from develop
git checkout develop
git pull origin develop
git checkout -b release/1.1.0

# Stabilization: only bugfixes land here, no new features
git commit -m "fix(release): correct skill point rounding at level 20"

# When ready:
git checkout main
git merge --no-ff release/1.1.0
git tag -a v1.1.0 -m "CJP v1.1.0"
git push origin main --tags

git checkout develop
git merge --no-ff release/1.1.0
git push origin develop

git branch -d release/1.1.0
git push origin --delete release/1.1.0
```

### 14.3 Hotfix Flow

```bash
git checkout main
git pull origin main
git checkout -b hotfix/1.1.1-login-crash

# fix, commit
git commit -m "fix(auth): resolve crash on expired refresh token during login"

git checkout main
git merge --no-ff hotfix/1.1.1-login-crash
git tag -a v1.1.1 -m "Hotfix: login crash on expired refresh token"
git push origin main --tags

git checkout develop
git merge --no-ff hotfix/1.1.1-login-crash
git push origin develop

git branch -d hotfix/1.1.1-login-crash
git push origin --delete hotfix/1.1.1-login-crash
```

---

## 15. Backup Strategy

| Layer | Method | Frequency | Notes |
|---|---|---|---|
| **Primary — GitHub** | Remote origin, all branches | Every push | Source of truth; GitHub's own infrastructure is independently redundant |
| **Local working copy** | Time Machine → external drive | Continuous/hourly | Protects uncommitted work-in-progress between commits |
| **External SSD** | Manual `git clone --mirror` snapshot | Weekly | An air-gapped, offline copy independent of any single cloud provider |
| **Cloud backup** | Sync `~/Developer/cjp` (excluding `node_modules`) to a secondary cloud drive | Weekly | Defense against a simultaneous GitHub + local-drive incident (rare, but the whole point of layered backup) |
| **Monthly archive** | `git bundle` full-history export, stored off-site | Monthly | A single-file, fully self-contained repository snapshot that can restore everything even without network access |
| **Version tags** | Annotated tags per release (Section 13.4) | Every release | Guarantees any shipped build's exact source is instantly recoverable by tag name alone |

### 15.1 Creating a Full Mirror Backup

```bash
git clone --mirror git@github.com:<your-org>/cjp.git cjp-backup-$(date +%Y%m%d).git
```
This clones **every branch, tag, and ref** — a true disaster-recovery copy, not just a working checkout.

### 15.2 Creating a Portable Bundle

```bash
git bundle create cjp-$(date +%Y%m%d).bundle --all
```
A `.bundle` file is a single portable file containing the full repository history; can be restored anywhere with:
```bash
git clone cjp-20260724.bundle cjp-restored
```

### 15.3 Disaster Recovery Procedure

1. If GitHub is unreachable but your local clone is intact: keep working locally, `git push` once GitHub is back — nothing is lost, since your local repo already holds full history.
2. If your local machine is lost/destroyed: `git clone` fresh from GitHub `origin` — you lose only commits that were never pushed.
3. If **both** local and GitHub are somehow compromised: restore from the most recent external-SSD mirror or monthly bundle, then re-push to a newly created GitHub repository.

---

## 16. Merge Conflicts

### 16.1 What Causes Merge Conflicts

A conflict occurs when Git cannot automatically reconcile two changes to the **same lines** of the **same file** on two different branches (or, less commonly, when one branch deletes a file the other modified). Common triggers on CJP specifically:

- Two developers editing the same mission JSON file's `objectives` array on separate feature branches.
- A long-lived feature branch drifting far from `develop` before finally opening a PR.
- Two people manually reformatting the same file with slightly different Prettier configs (avoided entirely by the shared `.vscode/settings.json` from the setup guide).

### 16.2 Anatomy of a Conflict

```
<<<<<<< HEAD
  megaphoneRange: 6,
=======
  megaphoneRange: 8,
>>>>>>> feature/megaphone-balance-pass
```
- `<<<<<<< HEAD`: your current branch's version, up to the `=======` divider.
- `>>>>>>> feature/megaphone-balance-pass`: the incoming branch's version.

### 16.3 How to Resolve

```bash
git checkout feature/megaphone-balance-pass
git fetch origin
git merge origin/develop
```
If a conflict appears:
1. Open the flagged file(s) in VS Code — the Git integration highlights conflict markers with inline **Accept Current / Accept Incoming / Accept Both / Compare** buttons.
2. Manually edit to the correct final content, removing all `<<<<<<<`, `=======`, `>>>>>>>` markers.
3. Stage the resolved file:
   ```bash
   git add client/src/data/items.json
   ```
4. Complete the merge:
   ```bash
   git commit
   ```
   (Git pre-fills a merge commit message — usually fine to accept as-is.)
5. Run tests before pushing to confirm the resolution didn't silently break anything:
   ```bash
   npm run test
   ```

### 16.4 Aborting a Conflicted Merge

If a merge goes wrong and you want to start over cleanly:
```bash
git merge --abort
```

### 16.5 How to Avoid Merge Conflicts

- **Pull `develop` into your feature branch frequently** (daily, not just right before opening a PR) — small, frequent conflicts are trivial; one massive conflict after two weeks is not.
- **Keep feature branches short-lived** — the branch strategy (Section 9) exists precisely to keep divergence small.
- **Communicate on shared data files** (mission JSON, `items.json`, `skills.json`) — a quick Discord message ("I'm editing `items.json` for the next hour") prevents most simultaneous-edit conflicts on structured data files where line-based diffing is especially painful.
- **Let Prettier/ESLint's shared config own formatting** — never manually reformat a whole file as a drive-by change; this is the single most common cause of unnecessary conflicts.

---

## 17. Git Commands Reference

A comprehensive reference of Git commands used throughout the CJP project lifecycle.

| # | Command | Purpose | Example | Expected Output |
|---|---|---|---|---|
| 1 | `git init` | Initialize a new local repository | `git init` | `Initialized empty Git repository in .../cjp/.git/` |
| 2 | `git clone <url>` | Copy a remote repository locally | `git clone git@github.com:org/cjp.git` | Creates `cjp/` folder with full history |
| 3 | `git status` | Show working tree state | `git status` | Lists staged/unstaged/untracked files |
| 4 | `git add <file>` | Stage a specific file | `git add client/src/main.js` | No output on success |
| 5 | `git add .` | Stage all changes in current dir | `git add .` | No output on success |
| 6 | `git add -p` | Interactively stage hunks | `git add -p` | Prompts per-hunk (y/n/s/q) |
| 7 | `git commit -m "<msg>"` | Commit staged changes | `git commit -m "feat: add HUD"` | `[branch abc1234] feat: add HUD` |
| 8 | `git commit --amend` | Edit the previous commit | `git commit --amend -m "fix typo"` | Rewrites last commit |
| 9 | `git push` | Upload commits to remote | `git push` | `... -> branch` summary |
| 10 | `git push -u origin <branch>` | Push and set upstream tracking | `git push -u origin feature/x` | Sets tracking reference |
| 11 | `git pull` | Fetch + merge from remote | `git pull origin develop` | Fast-forward or merge summary |
| 12 | `git pull --rebase` | Fetch + rebase instead of merge | `git pull --rebase origin develop` | Replays local commits on top |
| 13 | `git fetch` | Download remote refs, no merge | `git fetch origin` | Lists updated refs |
| 14 | `git fetch --all` | Fetch from all remotes | `git fetch --all` | Updates all remote-tracking branches |
| 15 | `git merge <branch>` | Merge a branch into current | `git merge feature/hud` | `Merge made by the 'ort' strategy` |
| 16 | `git merge --no-ff <branch>` | Force a merge commit | `git merge --no-ff release/1.0.0` | Creates explicit merge commit |
| 17 | `git merge --abort` | Cancel an in-progress conflicted merge | `git merge --abort` | Reverts to pre-merge state |
| 18 | `git rebase <branch>` | Replay commits onto another branch | `git rebase develop` | `Successfully rebased and updated` |
| 19 | `git rebase -i HEAD~3` | Interactive rebase (squash/reorder) | `git rebase -i HEAD~3` | Opens editor with commit list |
| 20 | `git rebase --abort` | Cancel an in-progress rebase | `git rebase --abort` | Restores pre-rebase state |
| 21 | `git rebase --continue` | Continue after resolving conflicts | `git rebase --continue` | Proceeds to next commit |
| 22 | `git branch` | List local branches | `git branch` | `* main`, `  develop` |
| 23 | `git branch -a` | List all branches (local + remote) | `git branch -a` | Includes `remotes/origin/*` |
| 24 | `git branch <name>` | Create a new branch | `git branch feature/x` | No output |
| 25 | `git checkout -b <name>` | Create and switch to a new branch | `git checkout -b feature/x` | `Switched to a new branch 'feature/x'` |
| 26 | `git switch -c <name>` | Modern alternative to checkout -b | `git switch -c feature/x` | `Switched to a new branch 'feature/x'` |
| 27 | `git checkout <branch>` | Switch to an existing branch | `git checkout develop` | `Switched to branch 'develop'` |
| 28 | `git switch <branch>` | Modern alternative to checkout | `git switch develop` | `Switched to branch 'develop'` |
| 29 | `git branch -d <name>` | Delete a merged local branch | `git branch -d feature/x` | `Deleted branch feature/x` |
| 30 | `git branch -D <name>` | Force-delete an unmerged branch | `git branch -D experimental/x` | `Deleted branch experimental/x (was ...)` |
| 31 | `git push origin --delete <name>` | Delete a remote branch | `git push origin --delete feature/x` | `- [deleted] feature/x` |
| 32 | `git branch -m <old> <new>` | Rename current branch | `git branch -m feature/x feature/y` | No output |
| 33 | `git log` | Show commit history | `git log` | List of commits, newest first |
| 34 | `git log --oneline` | Compact one-line-per-commit log | `git log --oneline` | `abc1234 feat: add HUD` |
| 35 | `git log --graph --oneline --all` | Visual branch graph | `git log --graph --oneline --all` | ASCII graph of all branches |
| 36 | `git log -p <file>` | Show full diffs per commit for a file | `git log -p client/src/main.js` | Diff output per commit |
| 37 | `git log --author="name"` | Filter commits by author | `git log --author="Sachit"` | Filtered commit list |
| 38 | `git show <commit>` | Show a specific commit's diff | `git show abc1234` | Full diff of that commit |
| 39 | `git diff` | Show unstaged changes | `git diff` | Diff output |
| 40 | `git diff --staged` | Show staged changes | `git diff --staged` | Diff output |
| 41 | `git diff <branch1> <branch2>` | Compare two branches | `git diff main develop` | Diff between branch tips |
| 42 | `git blame <file>` | Show line-by-line authorship | `git blame Marshal.js` | Author/commit per line |
| 43 | `git stash` | Temporarily shelve changes | `git stash` | `Saved working directory ...` |
| 44 | `git stash list` | List stashes | `git stash list` | `stash@{0}: WIP on develop: ...` |
| 45 | `git stash pop` | Reapply and remove latest stash | `git stash pop` | Restores changes, drops stash |
| 46 | `git stash apply` | Reapply without removing stash | `git stash apply` | Restores changes, keeps stash |
| 47 | `git stash drop` | Delete a specific stash | `git stash drop stash@{0}` | `Dropped stash@{0}` |
| 48 | `git stash -u` | Stash including untracked files | `git stash -u` | Includes new files |
| 49 | `git reset <file>` | Unstage a file | `git reset client/src/main.js` | Unstages, keeps working changes |
| 50 | `git reset --soft HEAD~1` | Undo last commit, keep changes staged | `git reset --soft HEAD~1` | Commit undone, changes staged |
| 51 | `git reset --mixed HEAD~1` | Undo last commit, unstage changes | `git reset --mixed HEAD~1` | Commit undone, changes unstaged |
| 52 | `git reset --hard HEAD~1` | Undo last commit, discard changes | `git reset --hard HEAD~1` | **Destructive** — changes lost |
| 53 | `git revert <commit>` | Create a new commit undoing another | `git revert abc1234` | New "Revert ..." commit created |
| 54 | `git tag` | List tags | `git tag` | `v0.1.0`, `v1.0.0`, ... |
| 55 | `git tag -a <name> -m "<msg>"` | Create annotated tag | `git tag -a v1.0.0 -m "Launch"` | No output |
| 56 | `git tag -d <name>` | Delete a local tag | `git tag -d v1.0.0` | `Deleted tag 'v1.0.0'` |
| 57 | `git push origin <tag>` | Push a single tag | `git push origin v1.0.0` | `* [new tag] v1.0.0 -> v1.0.0` |
| 58 | `git push origin --tags` | Push all tags | `git push origin --tags` | Lists all pushed tags |
| 59 | `git push --delete origin <tag>` | Delete a remote tag | `git push --delete origin v1.0.0` | `- [deleted] v1.0.0` |
| 60 | `git remote -v` | List remotes | `git remote -v` | `origin  git@github.com:...` |
| 61 | `git remote add <name> <url>` | Add a new remote | `git remote add upstream ...` | No output |
| 62 | `git remote remove <name>` | Remove a remote | `git remote remove upstream` | No output |
| 63 | `git remote set-url <name> <url>` | Change a remote's URL | `git remote set-url origin ...` | No output |
| 64 | `git config --global user.name` | Set global username | `git config --global user.name "X"` | No output |
| 65 | `git config --global user.email` | Set global email | `git config --global user.email "x@y.com"` | No output |
| 66 | `git config --list` | Show all config | `git config --list` | Key=value pairs |
| 67 | `git rm <file>` | Remove a file from Git and disk | `git rm old-file.js` | `rm 'old-file.js'` |
| 68 | `git rm --cached <file>` | Untrack a file, keep it on disk | `git rm --cached .env` | `rm '.env'` |
| 69 | `git mv <old> <new>` | Rename/move a tracked file | `git mv old.js new.js` | No output |
| 70 | `git clean -n` | Preview untracked files to be removed | `git clean -n` | Lists files (dry run) |
| 71 | `git clean -fd` | Remove untracked files/dirs | `git clean -fd` | **Destructive** — deletes files |
| 72 | `git cherry-pick <commit>` | Apply a specific commit to current branch | `git cherry-pick abc1234` | Applies that commit |
| 73 | `git cherry-pick --abort` | Cancel a cherry-pick in progress | `git cherry-pick --abort` | Reverts to pre-pick state |
| 74 | `git bisect start` | Begin binary-search bug hunt | `git bisect start` | Enters bisect mode |
| 75 | `git bisect bad` / `git bisect good` | Mark current commit during bisect | `git bisect bad` | Narrows search range |
| 76 | `git bisect reset` | End bisect session | `git bisect reset` | Returns to original HEAD |
| 77 | `git reflog` | Show history of HEAD movements | `git reflog` | Lists every checkout/commit/reset |
| 78 | `git fsck` | Check repository integrity | `git fsck` | Reports dangling/corrupt objects |
| 79 | `git gc` | Cleanup/optimize local repo | `git gc` | Compacts `.git` storage |
| 80 | `git archive` | Export a snapshot as zip/tar | `git archive -o release.zip HEAD` | Creates archive file |
| 81 | `git bundle create` | Create a portable repo bundle | `git bundle create cjp.bundle --all` | Creates `.bundle` file |
| 82 | `git clone --mirror` | Full mirror clone (all refs) | `git clone --mirror <url>` | Bare mirror clone |
| 83 | `git submodule add <url>` | Add a submodule | `git submodule add <url> libs/x` | Adds submodule entry |
| 84 | `git submodule update --init` | Initialize/update submodules | `git submodule update --init` | Clones submodule content |
| 85 | `git worktree add <path> <branch>` | Add a linked working tree | `git worktree add ../cjp-hotfix hotfix/1.0.1` | New checkout at path |
| 86 | `git worktree list` | List active worktrees | `git worktree list` | Lists paths + branches |
| 87 | `git describe --tags` | Show nearest tag to current commit | `git describe --tags` | `v1.0.0-4-gabc1234` |
| 88 | `git shortlog -sn` | Summarize commits per author | `git shortlog -sn` | Author names + commit counts |
| 89 | `git diff --stat` | Show file-change summary only | `git diff --stat` | Files changed, +/- counts |
| 90 | `git log --since="2 weeks ago"` | Filter log by date | `git log --since="2 weeks ago"` | Recent commits only |
| 91 | `git show <branch>:<file>` | View a file's content on another branch | `git show develop:client/package.json` | File content at that ref |
| 92 | `git ls-files` | List all tracked files | `git ls-files` | File paths list |
| 93 | `git check-ignore -v <file>` | Debug why a file is ignored | `git check-ignore -v server/.env` | Shows matching `.gitignore` rule |
| 94 | `git rev-parse HEAD` | Show current commit hash | `git rev-parse HEAD` | `abc1234...` full SHA |
| 95 | `git rev-parse --abbrev-ref HEAD` | Show current branch name | `git rev-parse --abbrev-ref HEAD` | `feature/x` |
| 96 | `git diff --name-only` | List only changed file names | `git diff --name-only` | File path list |
| 97 | `git log --merges` | Show only merge commits | `git log --merges` | Merge commits only |
| 98 | `git log --no-merges` | Exclude merge commits | `git log --no-merges` | Non-merge commits only |
| 99 | `git branch --merged` | Show branches already merged | `git branch --merged` | List of merged branch names |
| 100 | `git branch --no-merged` | Show branches not yet merged | `git branch --no-merged` | List of unmerged branch names |
| 101 | `git commit --allow-empty -m "<msg>"` | Create an empty commit (e.g., to trigger CI) | `git commit --allow-empty -m "ci: trigger build"` | Commit with no file changes |
| 102 | `git config --global alias.<name> "<cmd>"` | Create a Git command alias | `git config --global alias.st status` | Enables `git st` |
| 103 | `git whatchanged` | Legacy log with file changes | `git whatchanged -1` | Commit + changed files |
| 104 | `git verify-commit <commit>` | Verify a signed commit's GPG signature | `git verify-commit abc1234` | `Good signature from ...` |

---

## 18. GitHub Best Practices

### 18.1 Repository Security

- Keep the repository **Private** throughout active development (Section 5.7).
- Enable **two-factor authentication (2FA)** on every contributor's GitHub account — organization-enforced where possible (Settings → Organization → Authentication security).
- Restrict who can add outside collaborators; review the collaborator list quarterly.

### 18.2 Branch Protection

Configure on `main` and `develop` (Settings → Branches → Add branch protection rule):

| Rule | Setting |
|---|---|
| Require a pull request before merging | ✅ Enabled |
| Require approvals | ✅ 1 minimum (`main`/`develop`), 2 for `server/` auth or `database/migrations/` changes |
| Dismiss stale approvals on new commits | ✅ Enabled |
| Require status checks to pass (CI) | ✅ Enabled — lint + test workflows must pass |
| Require branches to be up to date before merging | ✅ Enabled |
| Require conversation resolution before merging | ✅ Enabled |
| Include administrators | ✅ Enabled (no one bypasses review, including leads) |
| Restrict who can push to matching branches | ✅ Enabled — direct pushes blocked entirely; PRs only |
| Allow force pushes | ❌ Disabled |
| Allow deletions | ❌ Disabled |

### 18.3 Required Reviews

At least one reviewer must approve every PR; reviewers should verify: the change matches its linked issue, tests were added/updated where meaningful, no secrets are introduced, and the diff doesn't silently reformat unrelated code.

### 18.4 Signed Commits

Configure GPG or SSH commit signing so GitHub marks commits "Verified":

```bash
git config --global commit.gpgsign true
git config --global user.signingkey <your-key-id>
```
Or, using your existing SSH key for signing (simpler, Git 2.34+):
```bash
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
```
Add the same public key under GitHub **Settings → SSH and GPG keys → New SSH key**, but this time as a **Signing Key** type (in addition to the Authentication key from Section 4.4).

### 18.5 Secrets

Store all deployment secrets (Supabase service role key, CI deploy tokens) in **GitHub Actions Secrets** (Settings → Secrets and variables → Actions) — never in the repository, never in workflow YAML files directly, never in a `.env` committed "just for now."

### 18.6 Dependabot

Enable (Settings → Code security and analysis):
- **Dependabot alerts** — notifies on known vulnerabilities in dependencies.
- **Dependabot security updates** — auto-opens PRs patching vulnerable dependency versions.
- **Dependabot version updates** — configure via `.github/dependabot.yml` for routine (non-security) dependency freshness:

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/client"
    schedule:
      interval: "weekly"
  - package-ecosystem: "npm"
    directory: "/server"
    schedule:
      interval: "weekly"
```

### 18.7 Security Alerts

Enable **Secret scanning** and **Push protection** (Settings → Code security and analysis) — GitHub will block a push that appears to contain a live credential pattern (API key, private key) before it ever reaches the remote history.

---

## 19. Common Mistakes

| # | Mistake | Why It Happens | How to Fix | How to Prevent |
|---|---|---|---|---|
| 1 | Committing `.env` with real secrets | `.gitignore` added after the file was already tracked | Remove from history (`git rm --cached .env`), rotate the leaked secret immediately | Add `.gitignore` **before** the first commit, always |
| 2 | Committing `node_modules/` | Cloned a template without a `.gitignore`, or ran `git add .` blindly | `git rm -r --cached node_modules` then commit | Verify `.gitignore` exists before any `git add .` |
| 3 | Running `git add .` without checking `git status` first | Habit/laziness | `git reset` to unstage, review, re-stage selectively | Make `git status` a reflex before every `git add` |
| 4 | Committing directly to `main` | Not yet familiar with the branch strategy | Revert/cherry-pick the commit onto a proper branch, remove from `main` if not yet pushed publicly | Enable branch protection (Section 18.2) immediately in Milestone 1 |
| 5 | Force-pushing to a shared branch | Trying to "clean up" history after already pushing | Coordinate with the team, restore from a teammate's local copy if history was destroyed | Disable force-push in branch protection; only force-push personal feature branches you're sure no one else pulled |
| 6 | Vague commit messages ("fix stuff", "wip", "asdf") | Rushing, not yet using the commit standard (Section 10) | Can't retroactively fix pushed history cleanly; going forward, follow the template | Use a commit message template/hook (Section 10) from day one |
| 7 | Huge, unrelated changes bundled into one commit | Not committing incrementally while working | Use `git add -p` to split into logical commits before pushing | Commit early, commit often — don't save it all for end-of-day |
| 8 | Merging `develop` into a feature branch instead of the reverse when resolving conflicts pre-PR | Confusing which direction integration should flow | Merge `develop` **into** your feature branch (correct), never merge your unfinished feature into `develop` to "test" it | Always: `git checkout feature/x && git merge develop`, never the reverse until the PR itself |
| 9 | Deleting a branch before confirming it merged | Cleaning up too eagerly | Recover via `git reflog` if recent enough, or restore from a teammate's fetch | Use `git branch -d` (lowercase) — it refuses to delete unmerged branches, unlike `-D` |
| 10 | Using `git branch -D` out of habit | Muscle memory from clearing a "stuck" branch once | Same recovery as #9 | Reserve `-D` deliberately for experimental branches you intend to discard |
| 11 | Not pulling before starting new work | Forgetting `develop` has moved since yesterday | `git pull origin develop` before branching | Make it step 1 of the Morning workflow (Section 11.1), every day, no exceptions |
| 12 | Rebasing a branch other people have already pulled | Not realizing rebase rewrites history/hashes | Communicate immediately, have collaborators re-clone or hard-reset to the new history | Never rebase `develop`/`main`; only rebase your own not-yet-shared feature branches |
| 13 | Confusing `git merge` and `git rebase` | Both "combine branches" conceptually, but behave very differently | Understand: merge preserves history as-is with a merge commit; rebase rewrites/replays commits | Re-read Section 1.6 before your first rebase |
| 14 | Panic-deleting the whole repo folder after a mistake | Not knowing Git mistakes are almost always recoverable | Stop — check `git reflog` first; almost nothing is unrecoverable short of `rm -rf .git` | Learn `git reflog` and `git reset` before assuming data is lost |
| 15 | Using `git reset --hard` without realizing it discards uncommitted work | Not understanding the destructive nature of `--hard` | If just run, `git reflog` can sometimes recover a prior HEAD, but uncommitted working-directory changes are gone for good | Always `git stash` first if unsure, and prefer `--soft`/`--mixed` unless certain |
| 16 | Committing generated build output (`dist/`, `build/`) | Missing `.gitignore` entries | Remove from tracking, add correct ignore rules | Copy the `.gitignore` from Section 7 verbatim at project start |
| 17 | Committing `.DS_Store` files | macOS auto-generates them silently in every folder | `git rm --cached .DS_Store` repo-wide, ensure `.gitignore` covers it | Same — `.gitignore` from day one, verified with `git status` regularly |
| 18 | Two people editing the same JSON data file simultaneously without communicating | No convention around "claiming" shared config/data files | Resolve the resulting conflict per Section 16 | Post in team chat before editing shared data files like `items.json`/`skills.json` |
| 19 | Not writing a PR description | Treating the PR as a formality | Go back and add context in a comment | Make PR description fields part of the team's Definition of Done for any PR |
| 20 | Approving your own PR (where technically possible) | Rushing to unblock yourself | Request a genuine second reviewer | Branch protection should require review from someone other than the author |
| 21 | Ignoring failing CI and merging anyway | Assuming "it's probably just flaky" | Revert if already merged; otherwise fix and re-run | Make "required status checks" (Section 18.2) actually required, not advisory |
| 22 | Long-lived feature branches (weeks without merging) | Underestimating scope, avoiding "unfinished" PRs | Break into smaller PRs behind a feature flag if needed | Aim for feature branches to live days, not weeks; split large features |
| 23 | Not deleting merged branches | Forgetting cleanup after merge | Bulk-delete stale merged branches periodically | Delete immediately after merge (Section 11.9), make it a PR-merge habit |
| 24 | Editing files directly on GitHub's web UI for "small" changes | Convenience, bypassing local review flow | Fine for true one-line typo docs fixes; otherwise revert and redo via a proper branch/PR | Reserve web-UI edits strictly for trivial documentation typos |
| 25 | Not tagging releases | Treating tags as optional busywork | Retroactively tag the correct historical commit: `git tag -a v1.0.0 <commit-sha>` | Make tagging part of the release checklist (Section 14.2), every time |
| 26 | Confusing `fetch` and `pull` | Assuming `fetch` updates your working branch | Understand `fetch` only updates remote-tracking refs; you must still merge/rebase | Reread Section 1.6 until the distinction is automatic |
| 27 | Cloning via HTTPS then being confused why SSH-only troubleshooting doesn't apply | Mixed authentication methods across guides | Check `git remote -v` to see which protocol is actually configured | Standardize the whole team on SSH (Section 4) from the start |
| 28 | Storing large binary assets (e.g., huge WAV masters) directly in Git without Git LFS | Not realizing repo size balloons and clone times suffer | Migrate large binaries to Git LFS or external asset storage | Decide on an LFS/asset-storage policy in Milestone 1, before the first large audio/art asset is added |
| 29 | Committing personal editor config (e.g., a personal `.vscode/settings.json` override) that conflicts with the team's | Not realizing `.vscode/settings.json` is intentionally shared, not personal | Move personal preferences to VS Code's **User** settings instead of workspace settings | Only commit settings genuinely meant to be team-wide (per Section 6 of the setup guide) |
| 30 | Assuming `git status` shows remote changes | Not understanding `status` is purely local vs. the last fetch | Run `git fetch` first, then compare | Build the habit: `fetch` → `status`/`log` → `pull`, not just `status` alone |
| 31 | Amending a commit that's already been pushed and pulled by others | Trying to fix a typo in a commit message after pushing | Only amend un-pushed commits; if already shared, make a new commit instead | Double-check `git log` shows the commit as not-yet-pushed before amending |
| 32 | Not using `.gitattributes`, causing line-ending diffs across OSes | Team has mixed Windows/Mac contributors, no enforced normalization | Add `.gitattributes` (Section 7.2), then `git add --renormalize .` once | Set up `.gitattributes` in the very first commit alongside `.gitignore` |
| 33 | Interpreting a merge conflict marker as a syntax error and panicking | Unfamiliarity with conflict marker format | Recognize `<<<<<<<`/`=======`/`>>>>>>>` and resolve per Section 16 | Walk through one practice conflict deliberately during onboarding |
| 34 | Overwriting a teammate's uncommitted changes by force-checking-out a branch | Not realizing checkout can silently discard changes in some configurations | `git stash` before switching branches if you have uncommitted work | Get in the habit of `git status` before every `git checkout`/`git switch` |
| 35 | Naming branches inconsistently (`Fix-bug`, `New_Feature`, `johns-branch`) | No enforced convention early on | Rename via `git branch -m`, communicate the standard | Put the naming convention (Section 9.3) in the README/CONTRIBUTING doc, visible to every new contributor |
| 36 | Squash-merging a `release/*` or `hotfix/*` branch (losing the meaningful merge point) | Applying the same merge strategy everywhere without distinction | Re-merge properly as a true merge commit if caught early | Follow Section 11.8's guidance: squash for feature/bugfix, real merge commit for release/hotfix |
| 37 | Not linking PRs to Issues | Forgetting, or not knowing the `Closes #N` syntax | Edit the PR description to add it | Make "linked issue" part of the PR template |
| 38 | Leaving a Draft PR open indefinitely, blocking visibility into real progress | No habit of marking PRs "Ready for review" | Convert to ready or close/re-scope | Review the Projects board (Section 12.2) weekly for stale drafts |
| 39 | Assuming a `git pull` conflict means you did something wrong | Conflicts are treated as failures rather than normal collaboration friction | Resolve calmly per Section 16 — this is expected, routine behavior on any active team | Frame conflict resolution as a normal skill in onboarding, not an error state |
| 40 | Not backing up before an interactive rebase | Rebase feels "safe" until a mistake happens mid-flight | `git branch backup-before-rebase` before starting any `rebase -i` | Make this a standing habit for any non-trivial interactive rebase |
| 41 | Committing with the wrong `user.email`, causing commits to not link to your GitHub profile | Global config set with a different email than your GitHub account | `git config --global user.email` to the correct one; for past commits, may need to rewrite history (only if not yet pushed) | Verify `git config user.email` matches your GitHub account right after machine setup |
| 42 | Confusing a Fork workflow with the team's shared-repo workflow | Prior experience with open-source contribution patterns | CJP uses a single shared repo with branches, not forks — no fork needed for internal team members | Clarify the workflow model explicitly during onboarding |
| 43 | Not knowing how to undo a bad `git push` | Assuming pushed mistakes are permanent | `git revert` the bad commit and push the revert (safe); avoid force-push rewriting shared history | Prefer `revert` over `reset --hard` + force-push for anything already shared |
| 44 | Ignoring Dependabot PRs indefinitely | Treating them as low-priority noise | Review and merge security-patch PRs promptly, especially `server/` dependencies | Assign a rotating "Dependabot triage" duty weekly |
| 45 | Typing commit messages in the terminal without `-m` and getting stuck in Vim | Unfamiliarity with Vim as the default Git editor | Type `:wq` then Enter to save and exit, or set `core.editor` to VS Code (Section 3.5) | Configure `core.editor` immediately during setup, before it becomes a problem |
| 46 | Assuming `git log` shows the full history of all branches by default | `git log` only shows the current branch's reachable history | Use `git log --all --graph --oneline` for the full picture | Learn the `--all` flag early (Command Reference #35) |
| 47 | Not reviewing your own diff before opening a PR | Skipping self-review, relying entirely on the reviewer | Run `git diff develop...HEAD` locally before pushing, or review the PR's own "Files changed" tab first | Make self-review of the diff part of your personal pre-PR checklist |
| 48 | Committing commented-out dead code "just in case" | Uncertainty about whether it'll be needed again | Delete it — Git history already preserves it permanently if ever needed via `git log -p` | Trust version control; delete confidently instead of commenting out |
| 49 | Not knowing which branch you're currently on before making changes | Not glancing at the terminal prompt / VS Code status bar | `git branch --show-current` or check the VS Code bottom-left branch indicator | Configure a shell prompt that always shows the current Git branch (many zsh themes do this by default) |
| 50 | Treating `main` as a personal scratch/testing branch locally | Habit from solo projects without branch discipline | Always create a feature branch, even for "quick" personal experiments | Internalize Section 9 — no exceptions, even for trivial changes |

---

## 20. Definition of Done

This Git & Version Control milestone is considered **COMPLETE** only when every item below is true:

- [ ] Git is installed on all team machines and `git --version` returns 2.30+.
- [ ] Every contributor has run `git config --global user.name`/`user.email` matching their GitHub account.
- [ ] SSH keys are generated and added to GitHub for every contributor; `ssh -T git@github.com` succeeds on each machine.
- [ ] The `cjp` GitHub repository exists, is Private, has a description, and has no default license conflicting with the proprietary model (Section 5.8).
- [ ] The repository has been cloned successfully by every current team member.
- [ ] `README.md` exists at the repo root, following the template in Section 8, and accurately reflects current setup steps.
- [ ] `.gitignore` and `.gitattributes` are committed exactly as specified in Section 7, verified via `git check-ignore -v server/.env` returning a match.
- [ ] The branch strategy (Section 9) is implemented: `main` and `develop` both exist on the remote, and branch protection rules (Section 18.2) are active on both.
- [ ] At least one real commit following the Conventional Commits standard (Section 10) has been pushed to `develop`.
- [ ] A first version tag (e.g., `v0.1.0`) has been created and pushed, corresponding to the state of the repository at the end of this milestone.
- [ ] This document (`GitVersionControlGuide.md`) is committed under `docs/` and linked from the root `README.md`.
- [ ] Every contributor has read Sections 9–11 (Branch Strategy, Commit Standards, Daily Workflow) and can explain the feature-branch-to-PR-to-merge lifecycle without referring back to the doc.
- [ ] GitHub Issues, Labels, and at least the first Milestone (matching `GameDesign.md` Section 45, Milestone 1) are set up and in use.
- [ ] Dependabot alerts and secret scanning are enabled on the repository (Section 18.6, 18.7).

Once every box is checked, the team is cleared to treat this guide as the **binding Git workflow** for all future work through v1.0 and beyond — any deviation (e.g., a new branch type, a new release stage) should be proposed as a PR updating this document itself, not adopted informally.

**End of Document.**
