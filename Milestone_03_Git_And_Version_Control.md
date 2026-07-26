# Milestone 3 — Git & Version Control

| | |
|---|---|
| **Project** | CJP |
| **Milestone Number** | 3 |
| **Milestone Title** | Git & Version Control |
| **Engine** | Phaser 3 |
| **Language** | JavaScript (ES6) |
| **Backend** | Node.js + Express.js |
| **Database** | Supabase PostgreSQL (Supabase Auth) |
| **IDE** | Visual Studio Code |
| **OS** | macOS Monterey |
| **Repository Host** | GitHub |
| **Primary Source of Truth** | [`docs/GitVersionControlGuide.md`](GitVersionControlGuide.md) (this milestone operationalizes that guide) |
| **Companion Documents** | [`GameDesign.md`](GameDesign.md), [`DevelopmentEnvironmentSetup.md`](DevelopmentEnvironmentSetup.md) |
| **Document Status** | Official milestone manual — binding until superseded by a reviewed PR |

> **⚠️ Roadmap numbering note:** `GameDesign.md` §45 lists a 30-item roadmap in which "Git" is not a standalone numbered milestone (Git bootstrap is folded into Milestone 1's "tooling" and Milestone 2's Definition of Done in `DevelopmentEnvironmentSetup.md`). **For this project, Milestone 3 is defined explicitly as "Git & Version Control"** and this document is authoritative for that scope. It formalizes and completes the Git work only partially started in `DevelopmentEnvironmentSetup.md` §7 (local Git identity + SSH only) into the **full production Git/GitHub system** specified in `GitVersionControlGuide.md`. Treat this document, not the roadmap table, as the source of truth for what Milestone 3 contains.

> **Current repository state at the start of this milestone (verified 2026-07-25):** No `.git` folder, no GitHub repository, and no `client/`/`server/`/`database/` folders exist yet — only three planning documents (`GameDesign.md`, `DevelopmentEnvironmentSetup.md`, `GitVersionControlGuide.md`) sit in the project root. This milestone starts from that exact state and ends with a fully configured, pushed, protected, and documented Git repository.

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Learning Objectives](#2-learning-objectives)
3. [Prerequisites](#3-prerequisites)
4. [Deliverables](#4-deliverables)
5. [Architecture](#5-architecture)
6. [Folder Structure](#6-folder-structure)
7. [Step-by-Step Implementation](#7-step-by-step-implementation)
8. [Best Practices](#8-best-practices)
9. [Security](#9-security)
10. [Performance](#10-performance)
11. [Code Standards](#11-code-standards)
12. [Documentation](#12-documentation)
13. [Git Workflow](#13-git-workflow)
14. [Testing Plan](#14-testing-plan)
15. [Verification Checklist](#15-verification-checklist)
16. [Common Errors](#16-common-errors)
17. [Debugging Guide](#17-debugging-guide)
18. [Quality Assurance](#18-quality-assurance)
19. [Definition of Done](#19-definition-of-done)
20. [Final Validation](#20-final-validation)
21. [Final Completion Report](#21-final-completion-report)
22. [Handover Notes](#22-handover-notes)
23. [FINAL AUTOMATED VERIFICATION](#final-automated-verification)

---

## 1 Executive Summary

### Purpose

Milestone 3 establishes **Git and GitHub as the permanent nervous system of the CJP project** — the single mechanism through which every line of gameplay code, every server route, every database migration, and every piece of documentation will be created, reviewed, merged, released, and (if necessary) rolled back for the entire remaining lifetime of the project, from this point through v1.0 launch and beyond.

Before this milestone, CJP exists only as three Markdown planning documents on a single laptop's disk, with no version history, no backup beyond Time Machine, no collaboration mechanism, and no audit trail. That is an unacceptable foundation for a project that intends to become a commercial, live-serviced game with a 30-milestone, ~24,200 LOC roadmap (`GameDesign.md` §45–47) built by potentially more than one contributor over more than a year.

### Why This Milestone Exists

- **Every subsequent milestone depends on it.** Milestone 4 onward (Supabase bootstrap, rendering pipeline, movement system, etc.) all assume a working repository with `main`/`develop` branches, a commit convention, and CI gating — none of that exists yet.
- **Data loss risk is currently unacceptably high.** A single laptop failure today would destroy 100% of the project's existing work product (three large planning documents representing tens of hours of design work) with no recovery path.
- **Team scaling is currently impossible.** Without a shared remote repository, branch protection, and a PR review process, a second contributor cannot safely be added to the project without immediately colliding with the first.
- **"What shipped in this build" must always be answerable.** Commercial games require this for support, certification (console platforms), post-mortem debugging of live incidents, and legal/compliance audit trails.

### How It Fits Into the Overall Project

```mermaid
flowchart LR
    M1["Milestone 1\nProject Setup & Tooling"] --> M2["Milestone 2\nSupabase Bootstrap"]
    M2 --> M3["Milestone 3\nGit & Version Control\n(THIS MILESTONE)"]
    M3 --> M4["Milestone 4+\nCore Rendering, Movement,\nCrowd Sim, Backend API,\n...through Milestone 30\nLaunch Candidate"]
    M3 -. "every future commit,\nbranch, PR, tag, and\nrelease flows through\nthe system built here" .-> M4
    style M3 fill:#2563eb,stroke:#1e3a8a,color:#fff
```

Milestone 3 is a **foundational infrastructure milestone**, structurally identical in importance to Milestone 1 (tooling) and Milestone 2 (Supabase). It produces no gameplay code and is not meant to — its entire deliverable is the version-control substrate that every future milestone will be built, reviewed, and shipped through.

### Expected Outcome

At the end of this milestone:

- A **private GitHub repository** named `cjp` exists, contains the full professional folder skeleton, and is the authoritative remote for the project.
- The local project (currently a bare folder of Markdown files) is a fully initialized Git repository, cloned from that remote, with `main` and `develop` branches both present, pushed, and protected.
- `.gitignore`, `.gitattributes`, `README.md`, and `LICENSE` are committed and correct.
- The full Conventional Commits standard, branch-naming convention, and modified Git Flow model from `GitVersionControlGuide.md` are **in force**, not just documented.
- GitHub Issues, Labels, a Milestones list (mirroring `GameDesign.md` §45), and a Projects board exist.
- Dependabot and secret scanning are enabled.
- A first annotated version tag (`v0.1.0`) is pushed, marking the exact commit at which the repository became production-grade.
- Every developer (currently: one) can go from "empty machine" to "cloned, configured, pushed a test branch through a merged PR" following only this document.

---

## 2 Learning Objectives

After completing this milestone, you should be able to, **without referring back to any documentation**:

1. Explain the difference between Git and GitHub, and between a local and remote repository, in your own words.
2. Configure Git's global identity, default branch, credential helper, editor, and line-ending behavior on a fresh macOS machine.
3. Generate an Ed25519 SSH key, register it with GitHub, and verify the connection.
4. Create a new private GitHub repository following CJP's naming, description, visibility, and licensing conventions.
5. Initialize a local repository, connect it to a remote via `origin`, and push an initial commit — from either direction (clone-first or init-first).
6. Explain and correctly author `.gitignore` and `.gitattributes` for a mixed Node.js/Phaser/Supabase/Electron project, and diagnose why a file is or isn't being ignored.
7. Explain the modified Git Flow branch model CJP uses (`main`, `develop`, `feature/*`, `bugfix/*`, `hotfix/*`, `release/*`, `experimental/*`) — when each is created, and where each merges to.
8. Write a correct Conventional Commits message (type, optional scope, imperative summary, body, footer) from memory.
9. Execute the full daily workflow: sync `develop`, branch, develop, commit, push, open a PR, respond to review, merge (squash vs. merge-commit), delete the branch.
10. Configure GitHub branch protection rules and explain what each rule prevents.
11. Create an annotated Git tag and explain CJP's Semantic Versioning scheme, including pre-1.0 conventions and pre-release identifiers (`alpha`/`beta`/`rc`).
12. Execute a full release branch flow and a hotfix flow from the command line.
13. Identify, diagnose, and resolve a merge conflict using both the CLI and VS Code's conflict UI.
14. Perform a full disaster-recovery restoration from a mirror clone or `git bundle`.
15. Recognize at least 30 common Git/GitHub mistakes before making them, and know the recovery procedure for each if they happen anyway.
16. Explain what GitHub Issues, Labels, Milestones, Projects, Discussions, Wiki, and Releases are each *for*, and correctly choose among them.
17. Enable and interpret Dependabot alerts and GitHub secret scanning / push protection.

---

## 3 Prerequisites

### 3.1 Must Already Be Complete

| # | Prerequisite | Source | Verification Command |
|---|---|---|---|
| 1 | Xcode Command Line Tools installed | `DevelopmentEnvironmentSetup.md` §4.1 | `xcode-select -p` |
| 2 | Homebrew installed | `DevelopmentEnvironmentSetup.md` §4.2 | `brew --version` |
| 3 | Git installed via Homebrew (2.30+) | `DevelopmentEnvironmentSetup.md` §4.3 | `git --version` |
| 4 | Node.js LTS installed via nvm | `DevelopmentEnvironmentSetup.md` §4.4 | `node -v` |
| 5 | Visual Studio Code installed, `code` CLI linked | `DevelopmentEnvironmentSetup.md` §4.6 | `code --version` |
| 6 | GitHub account exists, with 2FA enabled | `DevelopmentEnvironmentSetup.md` §7.3, `GitVersionControlGuide.md` §18.1 | Manual: github.com/settings/security |
| 7 | `GameDesign.md`, `DevelopmentEnvironmentSetup.md`, `GitVersionControlGuide.md` exist in the project root | This session (verified) | `ls ~/Desktop/Game/*.md` |
| 8 | You have read `GitVersionControlGuide.md` §1–10 at least once | N/A | Self-attested |

> **Note:** `DevelopmentEnvironmentSetup.md` §7.1–7.2 already covers *basic* Git identity + SSH key generation as part of environment bootstrap. If you completed those steps exactly as written there, you may skip directly to verifying them in Task 7.1/7.2 of this document rather than repeating them — but **do not skip the verification commands**, since this milestone treats them as load-bearing prerequisites, not optional extras.

### 3.2 Explicitly NOT Required Yet

- A Supabase project does **not** need to exist yet (that is Milestone 2/4 scope — `database/` folder in this milestone contains only placeholder structure, no real migrations).
- No gameplay code, Phaser scenes, or Express routes are required or expected — this milestone is Git-infrastructure-only, matching the "no gameplay code has been written yet" constraint carried over from `DevelopmentEnvironmentSetup.md` §20.
- A second human contributor is **not** required to complete this milestone — every multi-person workflow (PR review, branch protection "require approvals") is configured correctly for a solo developer today and scales unchanged when a second contributor joins.

### 3.3 Dependency Verification From Previous Milestones

Run this block before starting Task 1. Every line must succeed with no error.

```bash
xcode-select -p
brew --version
git --version
node -v
npm -v
code --version
```

If any command fails, **stop** and complete the corresponding step in `DevelopmentEnvironmentSetup.md` first — this milestone assumes a working, verified development machine.

---

## 4 Deliverables

By the end of this milestone, the following must exist, exactly as specified:

### 4.1 Remote (GitHub)

- [ ] Private GitHub repository `cjp` (or `<org>/cjp`) with description set.
- [ ] `main` branch (protected).
- [ ] `develop` branch (protected).
- [ ] Branch protection rules active on both (§9 detail below).
- [ ] Dependabot alerts + security updates enabled.
- [ ] Dependabot version-update config: `.github/dependabot.yml`.
- [ ] Secret scanning + push protection enabled.
- [ ] At least 8 GitHub Labels created (`bug`, `feature`, `enhancement`, `documentation`, `good first issue`, `priority: critical/high/medium/low`, `blocked`, `needs-design`).
- [ ] GitHub Milestone objects created for at least Milestones 1–5 of the roadmap.
- [ ] A GitHub Projects board (`Backlog → In Progress → In Review → Done`).
- [ ] Issue templates: `.github/ISSUE_TEMPLATE/bug_report.md`, `.github/ISSUE_TEMPLATE/feature_request.md`.
- [ ] A PR template: `.github/PULL_REQUEST_TEMPLATE.md`.
- [ ] Annotated tag `v0.1.0` pushed, with a corresponding GitHub Release.

### 4.2 Local Filesystem

- [ ] `~/Developer/cjp/` exists as a fully initialized Git working copy (moved from `~/Desktop/Game/`, or the Desktop folder itself converted in place — see Task 5).
- [ ] `.git/` folder present, `git remote -v` shows `origin` pointing at the GitHub repo.
- [ ] Full folder skeleton per §6 below, every directory containing at least a `.gitkeep` placeholder where no real file exists yet.
- [ ] `.gitignore` — committed, matching `GitVersionControlGuide.md` §7 exactly.
- [ ] `.gitattributes` — committed, matching `GitVersionControlGuide.md` §7.2 exactly.
- [ ] `README.md` — committed, matching the template in `GitVersionControlGuide.md` §8.
- [ ] `LICENSE` — proprietary "All Rights Reserved" text committed.
- [ ] `.editorconfig` — committed.
- [ ] `.nvmrc` — committed, pinning the Node LTS version verified in §3.3.
- [ ] `docs/GameDesign.md`, `docs/DevelopmentEnvironmentSetup.md`, `docs/GitVersionControlGuide.md` — the three existing planning docs, moved into `docs/` and committed there (not left at repo root).
- [ ] `docs/Milestone_03_Git_And_Version_Control.md` — this document itself, committed.
- [ ] SSH key pair at `~/.ssh/id_ed25519` / `id_ed25519.pub`, registered with GitHub as both an **Authentication** key and a **Signing** key.
- [ ] `~/.ssh/config` with a `github.com` host block.

### 4.3 Configuration State

- [ ] `git config --global --list` shows `user.name`, `user.email`, `init.defaultbranch=main`, `credential.helper=osxkeychain`, `core.editor=code --wait`, `core.autocrlf=input`, `gpg.format=ssh`, `commit.gpgsign=true`.
- [ ] A commit-message Git hook or VS Code default confirmed working (Task 13).

### 4.4 Evidence / Artifacts

- [ ] Terminal output (or screenshot) of `ssh -T git@github.com` showing successful authentication.
- [ ] Terminal output (or screenshot) of a merged test Pull Request showing a green CI-independent review approval (CI itself is wired up starting Milestone 1's pipeline; this milestone verifies the *branch protection + review* mechanics work even before real CI checks are added).
- [ ] Screenshot of GitHub repo Settings → Branches showing both protection rules active.
- [ ] Screenshot of GitHub repo Settings → Code security and analysis showing Dependabot + secret scanning enabled.
- [ ] `git log --graph --oneline --all` output captured showing `main`, `develop`, and at least one merged/deleted feature branch in history.

---

## 5 Architecture

### 5.1 System Overview

Git/GitHub sit **outside** the Phaser/Express/Supabase runtime architecture described in `GameDesign.md` §40 — they are the delivery and collaboration layer that produces the code those runtime systems execute. This milestone's "architecture" is the **repository topology and process flow**, not a running system.

```mermaid
flowchart TB
    subgraph Local["Local Machine — your Mac (full history, works offline)"]
        WD["Working Directory\n(files you edit)"]
        Stage["Staging Area\n(git add)"]
        LocalRepo["Local Repository\n.git/ (git commit)"]
        WD -->|git add| Stage
        Stage -->|git commit| LocalRepo
    end

    subgraph Remote["Remote — GitHub (github.com/&lt;org&gt;/cjp)"]
        Origin["origin\n(shared meeting point)"]
        MainB["main\n(protected, production)"]
        DevB["develop\n(protected, integration)"]
        FeatB["feature/*, bugfix/*,\nhotfix/*, release/*"]
        Origin --- MainB
        Origin --- DevB
        Origin --- FeatB
    end

    LocalRepo -->|git push| Origin
    Origin -->|git pull / fetch| LocalRepo

    subgraph Automation["GitHub Automation"]
        CI["GitHub Actions CI\n(lint + test on every PR)"]
        Dependabot["Dependabot\n(dependency + security PRs)"]
        SecretScan["Secret Scanning +\nPush Protection"]
    end

    FeatB -->|Pull Request| CI
    CI -->|status check required to merge| DevB
    Dependabot -.-> FeatB
    SecretScan -.->|blocks push containing secrets| Origin
```

### 5.2 Branch Topology (Modified Git Flow)

```mermaid
gitGraph
    commit id: "chore: initial commit"
    branch develop
    checkout develop
    commit id: "chore: scaffold docs/ folder"
    branch feature/example-setup-check
    checkout feature/example-setup-check
    commit id: "test: verify workflow"
    checkout develop
    merge feature/example-setup-check id: "merge feature (squash)"
    checkout main
    merge develop tag: "v0.1.0" id: "release v0.1.0"
    checkout develop
    commit id: "feat: begin Milestone 4 work"
```

### 5.3 Request Lifecycle Example — "A Feature Branch's Life"

```mermaid
sequenceDiagram
    participant Dev as Developer (local)
    participant GH as GitHub (origin)
    participant CI as GitHub Actions
    participant Rev as Reviewer

    Dev->>Dev: git checkout develop && git pull
    Dev->>Dev: git checkout -b feature/x
    Dev->>Dev: edit, commit, commit
    Dev->>GH: git push -u origin feature/x
    GH->>CI: trigger lint + test workflow
    CI-->>GH: ✅ status check passes
    Dev->>GH: Open Pull Request → base: develop
    GH->>Rev: request review
    Rev-->>GH: Approve (or request changes)
    Dev->>GH: Squash and Merge
    GH->>GH: delete feature/x (remote)
    Dev->>Dev: git checkout develop && git pull && git branch -d feature/x
```

### 5.4 Where This Fits the Overall Technical Architecture

Per `GameDesign.md` §40.2, the production system is Client (Phaser/Vite) ↔ Express API ↔ Supabase Postgres. Git/GitHub wrap the **entire left side of that diagram** (all client and server source) plus the SQL migrations under `database/` — it is the substrate, not a peer component. No runtime request in the shipped game ever touches Git; Git only governs how the code that serves those requests gets written, reviewed, and released.

---

## 6 Folder Structure

Exact structure to be created/committed during this milestone (matches `GitVersionControlGuide.md` §6 and `DevelopmentEnvironmentSetup.md` §13 — all three documents must stay in sync; if you ever change this structure, update all three in the same PR):

```
cjp/
├── .git/                          (created by git init/clone — not manually authored)
├── .vscode/
│   ├── settings.json
│   ├── extensions.json
│   └── launch.json
├── .github/
│   ├── workflows/
│   │   └── .gitkeep               (real ci.yml/deploy.yml land in Milestone 1's CI scope)
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml
├── client/
│   ├── public/.gitkeep
│   ├── src/.gitkeep
│   ├── assets/.gitkeep
│   ├── electron/.gitkeep
│   └── .env.example
├── server/
│   ├── src/.gitkeep
│   ├── tests/.gitkeep
│   └── .env.example
├── database/
│   ├── migrations/.gitkeep
│   └── seed/.gitkeep
├── docs/
│   ├── GameDesign.md
│   ├── DevelopmentEnvironmentSetup.md
│   ├── GitVersionControlGuide.md
│   └── Milestone_03_Git_And_Version_Control.md
├── scripts/.gitkeep
├── tests/.gitkeep
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .nvmrc
├── LICENSE
├── README.md
└── package.json                   (minimal root placeholder — full workspace config is Milestone 1 scope)
```

> **Why `.gitkeep` everywhere:** Git does not track empty directories (§6.1 of `GitVersionControlGuide.md`). Every folder above with no real file yet needs a placeholder `.gitkeep` (an empty file, by convention) so the directory structure itself is committed and visible to every future contributor from the very first clone, rather than silently appearing only once each folder happens to receive its first real file in a later milestone.

---

## 7 Step-by-Step Implementation

> Work through these tasks **in order**. Each assumes the previous task's "Verification" step passed. Do not skip verification steps even when a task "feels obviously fine" — Git mistakes made early (wrong default branch, missing `.gitignore` before first commit) are exactly the ones that are expensive to fix later (`GitVersionControlGuide.md` §19, mistakes #1, #4).

### Task 1 — Verify Git Installation

**Objective:** Confirm Git itself is correctly installed via Homebrew (not the older Apple-bundled version) before any configuration begins.

**Explanation:** macOS ships an old Apple-maintained Git behind an Xcode CLT shim. CJP standardizes on the Homebrew-managed Git so every contributor has the same modern version regardless of macOS release.

**Files involved:** None (shell environment only).

**Commands:**
```bash
git --version
which git
```

**Expected output:**
```
git version 2.43.0
/opt/homebrew/bin/git
```
(Any 2.30+ patch version is acceptable; the path must be under `/opt/homebrew/`, not `/usr/bin/git`.)

**Verification:** Both commands succeed and the path is Homebrew's, not Apple's.

**Common mistakes:** Opening the same terminal tab that was open *before* installing Homebrew/Git, so the shell's `PATH` was never reloaded.

**Recovery steps:** Open a brand-new terminal tab/window. If `which git` still shows `/usr/bin/git`, check that `/opt/homebrew/bin` precedes `/usr/bin` in `echo $PATH`, and inspect `~/.zprofile` for the Homebrew shellenv line (`eval "$(/opt/homebrew/bin/brew shellenv)"`).

---

### Task 2 — Configure Git Global Identity & Preferences

**Objective:** Set the identity, default branch name, credential handling, editor, and line-ending behavior that will be stamped on every future commit.

**Explanation:** These are **global** (per-user, all repos) settings per `GitVersionControlGuide.md` §3. The email must match a verified email on your GitHub account or commits won't link to your profile.

**Files involved:** `~/.gitconfig` (managed via `git config`, never hand-edited directly unless you know exactly what you're changing).

**Commands:**
```bash
git config --global user.name "Your Full Name"
git config --global user.email "sachitreddy.7@gmail.com"
git config --global init.defaultBranch main
git config --global credential.helper osxkeychain
git config --global core.editor "code --wait"
git config --global core.autocrlf input
```

**Expected output:** No output on success for any of the six commands.

**Verification:**
```bash
git config --global --list
```
Must include all six keys with the values above. Double-check with:
```bash
git config user.email
```

**Common mistakes:** Using a nickname/handle inconsistent with your GitHub display name; using a personal email that differs from the one verified on GitHub, so commits show up as "unverified"/unlinked in the GitHub UI.

**Recovery steps:** Re-run the `git config --global user.email` command with the correct value. This only affects **future** commits — already-made commits keep the old author email baked in unless you rewrite history (only safe if not yet pushed/shared — see Common Error #6 in §16).

---

### Task 3 — Generate and Register an SSH Key

**Objective:** Create an Ed25519 SSH key pair and register the public half with GitHub so all future `git push`/`git pull`/`git clone` operations authenticate silently.

**Explanation:** Per `GitVersionControlGuide.md` §4.1, SSH avoids repeated password/token prompts and is the professional-team standard, avoiding Personal Access Token expiry management.

**Files involved:** `~/.ssh/id_ed25519`, `~/.ssh/id_ed25519.pub`, `~/.ssh/config`.

**Commands:**
```bash
ssh-keygen -t ed25519 -C "sachitreddy.7@gmail.com"
# Press Enter to accept ~/.ssh/id_ed25519 as the save path.
# Enter an optional (recommended) passphrase.

eval "$(ssh-agent -s)"
```

Create/edit `~/.ssh/config`:
```
Host github.com
  AddKeysToAgent yes
  UseKeychain yes
  IdentityFile ~/.ssh/id_ed25519
```

```bash
ssh-add --apple-use-keychain ~/.ssh/id_ed25519
pbcopy < ~/.ssh/id_ed25519.pub
```

On GitHub: avatar (top-right) → **Settings** → **SSH and GPG keys** → **New SSH key** → Title `sachit-macbook-2026` → Key type **Authentication Key** → paste → **Add SSH key**.

**Expected output:** `ssh-keygen` prints a randomart key fingerprint image; `ssh-add` prints `Identity added: ...`.

**Verification:**
```bash
ssh -T git@github.com
```
Expected:
```
Hi <your-github-username>! You've successfully authenticated, but GitHub does not provide shell access.
```
This message **is** success (not an error) — GitHub deliberately never grants shell access.

**Common mistakes:** Pasting the **private** key (`id_ed25519`, no `.pub`) into GitHub instead of the public one; forgetting to run `eval "$(ssh-agent -s)"` in a new terminal session, causing "Could not open a connection to your authentication agent."

**Recovery steps:** If `Permission denied (publickey)`, re-run §Section 4.4 of `GitVersionControlGuide.md` and confirm with `ssh-add -l` that the correct key fingerprint is loaded. If prompted for a passphrase on every command, re-run `ssh-add --apple-use-keychain ~/.ssh/id_ed25519` and confirm `UseKeychain yes` is present in `~/.ssh/config`.

---

### Task 4 — Create the GitHub Repository

**Objective:** Create the empty remote `cjp` repository on GitHub with correct name, description, visibility, and no auto-generated files.

**Explanation:** Per `GitVersionControlGuide.md` §5.1, we intentionally do **not** let GitHub auto-initialize a README/.gitignore/LICENSE, because we push our own project-specific versions in the very first commit.

**Files involved:** None locally yet — this is a GitHub web UI action.

**Commands:** None (web UI). Settings to use:

| Field | Value |
|---|---|
| Owner | Your personal account (or org, if one exists) |
| Repository name | `cjp` |
| Description | "CJP — a 2D top-down civic strategy/simulation game built with Phaser 3, Node.js, and Supabase." |
| Visibility | **Private** |
| Initialize with README | **Unchecked** |
| .gitignore template | **None** |
| License | **None** (proprietary LICENSE added manually, Task 8) |

Click **Create repository**.

**Expected output:** GitHub shows the empty repo's "Quick setup" page with clone URLs.

**Verification:** Repository visible at `https://github.com/<your-username>/cjp`, marked **Private** in the UI, with the description text showing under the repo name.

**Common mistakes:** Checking "Initialize with README," producing an unwanted first commit on `main` that conflicts with the local scaffold you're about to push.

**Recovery steps:** If already initialized with a README, either delete and recreate the repo (safe — nothing else depends on it yet), or `git pull origin main --allow-unrelated-histories` after connecting your local repo, then resolve the trivial README conflict manually.

---

### Task 5 — Initialize the Local Repository and Connect It to GitHub

**Objective:** Convert the existing `~/Desktop/Game` folder (three Markdown files) into a Git working copy connected to the `cjp` GitHub remote — **without yet committing anything**, so the folder skeleton and `.gitignore` can be built first (Tasks 6–9) and included cleanly in the first commit.

**Explanation:** Because local files already exist (unlike a fresh `git clone` into an empty directory), we use the "initialize an existing local folder" path from `GitVersionControlGuide.md` §5.3.

**Files involved:** Whole project root; creates `.git/`.

**Commands:**
```bash
cd ~/Desktop/Game
git init
git branch -M main
git remote add origin git@github.com:<your-username>/cjp.git
git remote -v
```

**Expected output:**
```
Initialized empty Git repository in /Users/sachitreddy.k/Desktop/Game/.git/
```
`git remote -v` shows:
```
origin  git@github.com:<your-username>/cjp.git (fetch)
origin  git@github.com:<your-username>/cjp.git (push)
```

**Verification:**
```bash
git status
```
Shows all three existing `.md` files as untracked, on branch `main`, and confirms no commits exist yet (`No commits yet`).

**Common mistakes:** Running `git add .` and `git commit` immediately at this step, **before** `.gitignore` exists — this is Common Mistake #1/#16 from `GitVersionControlGuide.md` §19 and is exactly what this task sequence is structured to avoid.

**Recovery steps:** If you already committed prematurely and later realize a file should have been ignored, use `git rm --cached <file>` to untrack it (keeping it on disk) in a follow-up commit, then ensure `.gitignore` covers it going forward.

---

### Task 6 — Create the Folder Skeleton

**Objective:** Build the full directory structure from §6 above, with `.gitkeep` placeholders so every folder is committable even though most contain no real files yet.

**Explanation:** Git tracks files, not directories — an empty `client/src/` folder is invisible to Git until it contains something.

**Files involved:** New empty directories + `.gitkeep` files as listed in §6.

**Commands:**
```bash
cd ~/Desktop/Game

mkdir -p .github/workflows .github/ISSUE_TEMPLATE
mkdir -p client/public client/src client/assets client/electron
mkdir -p server/src server/tests
mkdir -p database/migrations database/seed
mkdir -p docs scripts tests

touch .github/workflows/.gitkeep
touch client/public/.gitkeep client/src/.gitkeep client/assets/.gitkeep client/electron/.gitkeep
touch server/src/.gitkeep server/tests/.gitkeep
touch database/migrations/.gitkeep database/seed/.gitkeep
touch scripts/.gitkeep tests/.gitkeep
```

**Expected output:** No output; directories created silently.

**Verification:**
```bash
find . -type d -not -path './.git*' | sort
```
Output must match the tree in §6 (minus files not yet created in later tasks).

**Common mistakes:** Forgetting `-p` on `mkdir` for nested paths, causing a "No such file or directory" error on the parent.

**Recovery steps:** Re-run the specific `mkdir -p` line that failed; `-p` is idempotent and safe to re-run.

---

### Task 7 — Author `.gitignore` and `.gitattributes`

**Objective:** Commit the production-ready ignore rules and line-ending normalization **before** the first real commit, so no unwanted file is ever accidentally tracked.

**Explanation:** This is the single most important ordering rule in this whole milestone (`GitVersionControlGuide.md` §19, mistake #1). Content is copied verbatim from `GitVersionControlGuide.md` §7 and §7.2 (a superset of the simplified version in `DevelopmentEnvironmentSetup.md` §7.7).

**Files involved:** `.gitignore`, `.gitattributes` (repo root).

**Commands:** Create `.gitignore` with this exact content:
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

Create `.gitattributes` with this exact content:
```gitattributes
* text=auto eol=lf
*.png binary
*.jpg binary
*.ogg binary
*.mp3 binary
*.wav binary
```

**Expected output:** Two new files at repo root.

**Verification:**
```bash
git status
```
`.gitignore` and `.gitattributes` appear as untracked (not yet added). Test that ignoring works once `.env` files exist later (placeholder test now):
```bash
touch server/.env
git check-ignore -v server/.env
```
Expected: prints the `.gitignore` line number/pattern that matches (`.gitignore:26:.env`), confirming it would be ignored. Then remove the placeholder: `rm server/.env`.

**Common mistakes:** Typos in glob patterns (e.g., `.evn` instead of `.env`); forgetting the `!.env.example` negation, which would silently ignore the safe template file too.

**Recovery steps:** Re-copy the block verbatim from this document (or from `GitVersionControlGuide.md` §7) rather than hand-retyping.

---

### Task 8 — Author `README.md`, `LICENSE`, `.editorconfig`, `.nvmrc`

**Objective:** Commit the remaining root-level files required before the first commit.

**Explanation:** `README.md` is the project's front door (per `GitVersionControlGuide.md` §8); `LICENSE` establishes CJP as proprietary "All Rights Reserved" software (§5.8) since it is intended to become a commercial product; `.editorconfig`/`.nvmrc` keep formatting and Node version consistent across contributors and machines.

**Files involved:** `README.md`, `LICENSE`, `.editorconfig`, `.nvmrc` (repo root).

**Commands:** Create `README.md` with the template from `GitVersionControlGuide.md` §8 (reproduced there in full — copy verbatim, replacing `<your-org>` with your actual GitHub username).

Create `LICENSE`:
```text
All Rights Reserved

Copyright (c) 2026 <Your Name / Studio Name>

This source code and all associated assets are proprietary and confidential.
No part of this repository may be copied, modified, distributed, sublicensed,
or used in any form without the prior written permission of the copyright holder.
```

Create `.editorconfig`:
```ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = space
indent_size = 2

[*.md]
trim_trailing_whitespace = false
```

Create `.nvmrc` (match the version confirmed in Task 3.3's `node -v` output, e.g.):
```
20
```

**Expected output:** Four new files at repo root.

**Verification:** `cat README.md LICENSE .editorconfig .nvmrc` all display the correct content with no placeholder text (`<your-org>`, `<Your Name>`) left unfilled.

**Common mistakes:** Leaving `<your-org>` placeholders un-replaced in the README's clone URL, causing every future contributor to copy a broken command.

**Recovery steps:** `grep -rn "your-org\|Your Name" README.md LICENSE` to catch any leftover placeholders before committing.

---

### Task 9 — Move Documentation Into `docs/`

**Objective:** Relocate the three existing planning documents (currently at the project root) into `docs/`, matching the folder structure this document and its companions specify.

**Explanation:** `GitVersionControlGuide.md` §6 and `DevelopmentEnvironmentSetup.md` §13 both place design/technical docs under `docs/`, not the repo root — only `README.md`/`LICENSE`/dotfiles belong at root.

**Files involved:** `GameDesign.md`, `DevelopmentEnvironmentSetup.md`, `GitVersionControlGuide.md`, and this document itself.

**Commands:**
```bash
cd ~/Desktop/Game
mv GameDesign.md docs/GameDesign.md
mv DevelopmentEnvironmentSetup.md docs/DevelopmentEnvironmentSetup.md
mv GitVersionControlGuide.md docs/GitVersionControlGuide.md
mv Milestone_03_Git_And_Version_Control.md docs/Milestone_03_Git_And_Version_Control.md
```

**Expected output:** No output; files relocated.

**Verification:**
```bash
ls docs/
```
Shows all four `.md` files. Confirm internal cross-links still resolve (they reference each other as `GameDesign.md`, `DevelopmentEnvironmentSetup.md`, etc. — since they now share the same `docs/` directory, relative links remain valid unchanged).

**Common mistakes:** Moving the files but forgetting to update the root `README.md`'s links (which correctly already point at `docs/GameDesign.md` etc. per the Task 8 template — verify this rather than assume it).

**Recovery steps:** `git mv` instead of `mv` if files were already staged/tracked at the old path (not applicable yet at this point in the sequence, but relevant if you reorder tasks).

---

### Task 10 — First Commit and Push to `main`

**Objective:** Create the repository's foundational commit containing the entire scaffold, and push it to GitHub.

**Explanation:** Per `GitVersionControlGuide.md` §5.3 and §10.3 — one deliberate, reviewed commit, not an accidental partial one.

**Files involved:** Everything created in Tasks 6–9.

**Commands:**
```bash
cd ~/Desktop/Game
git status
git add .
git status   # review staged file list carefully before committing
git commit -m "chore: initial commit — repository scaffold, docs, and tooling config"
git push -u origin main
```

**Expected output:**
```
[main (root-commit) a1b2c3d] chore: initial commit — repository scaffold, docs, and tooling config
 NN files changed, ...
```
Push output ends with:
```
* [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

**Verification:**
1. `git log --oneline` shows exactly one commit on `main`.
2. Refresh the GitHub repo page in a browser — all files and folders from §6 are visible.
3. `git status` reports `nothing to commit, working tree clean`.

**Common mistakes:** Running `git add .` without first reviewing `git status`/`git diff --staged` (Common Mistake #3, §16 below) — always inspect the staged list before committing, especially on the very first commit where a mistake becomes permanent history.

**Recovery steps:** If an unwanted file was committed, `git rm --cached <file>` + amend (only safe pre-push): `git commit --amend`. If already pushed, add a follow-up `chore` commit removing it and add the correct `.gitignore` rule — never force-push over a commit that might already be shared, even solo, as a matter of practiced discipline.

---

### Task 11 — Create and Push the `develop` Branch

**Objective:** Create the permanent integration branch that all future feature/bugfix work targets.

**Explanation:** Per `GitVersionControlGuide.md` §9.1, `main` reflects only shipped/tagged state; `develop` is where all day-to-day integration happens.

**Files involved:** None (branch pointer only).

**Commands:**
```bash
git checkout -b develop
git push -u origin develop
```

**Expected output:**
```
Switched to a new branch 'develop'
...
* [new branch]      develop -> develop
Branch 'develop' set up to track remote branch 'develop' from 'origin'.
```

**Verification:** `git branch -a` lists both `main`, `develop`, and their `remotes/origin/*` counterparts. GitHub's branch dropdown shows both branches.

**Common mistakes:** Branching `develop` off some later, uncommitted state instead of directly off the Task 10 commit, causing immediate unnecessary divergence.

**Recovery steps:** If `develop` was created off the wrong point, delete and recreate it: `git branch -D develop && git checkout main && git checkout -b develop && git push -u origin develop --force-with-lease` (safe only because nothing has merged into `develop` yet at this early stage).

---

### Task 12 — Configure Branch Protection Rules

**Objective:** Lock `main` and `develop` against direct pushes, requiring every change to go through a reviewed Pull Request with passing status checks.

**Explanation:** Per `GitVersionControlGuide.md` §18.2 — this is the single control that prevents the majority of Common Mistakes in §16 (accidental direct commits to `main`, force-pushes, unreviewed merges) from ever being physically possible.

**Files involved:** None locally — GitHub web UI (Settings → Branches → Add branch protection rule), applied twice (once per branch, or once via a wildcard pattern if using GitHub's newer ruleset UI).

**Commands:** None (web UI). Apply to **both** `main` and `develop`:

| Rule | Setting |
|---|---|
| Require a pull request before merging | ✅ Enabled |
| Require approvals | ✅ 1 minimum |
| Dismiss stale approvals on new commits | ✅ Enabled |
| Require status checks to pass before merging | ✅ Enabled (will bind to CI checks once Milestone 1's `ci.yml` exists) |
| Require branches to be up to date before merging | ✅ Enabled |
| Require conversation resolution before merging | ✅ Enabled |
| Include administrators | ✅ Enabled |
| Restrict who can push to matching branches | ✅ Enabled |
| Allow force pushes | ❌ Disabled |
| Allow deletions | ❌ Disabled |

**Expected output:** GitHub shows a green "Your branch protection rules are active" state per branch.

**Verification:** Attempt a direct push to `main` and confirm it is **rejected**:
```bash
git checkout main
git commit --allow-empty -m "chore: test direct push rejection"
git push origin main
```
Expected: GitHub rejects the push with `remote: error: GH006: Protected branch update failed ...`. This failure is the **correct, expected** result — it proves protection is working. Afterward, undo the local test commit:
```bash
git reset --hard HEAD~1
```

**Common mistakes:** Forgetting to also protect `develop` (only protecting `main`), leaving the integration branch exposed to accidental direct pushes.

**Recovery steps:** If a direct push somehow succeeded (protection misconfigured), revert it (`git revert <commit>`, then push a fix), and re-check every checkbox in the table above.

---

### Task 13 — Establish the Commit Message Convention

**Objective:** Make Conventional Commits the enforced, muscle-memory default for every commit from this point forward.

**Explanation:** Per `GitVersionControlGuide.md` §10 — format is `<type>(<scope>): <summary>`, imperative mood, optional body/footer.

**Files involved:** `.gitmessage` template (optional but recommended), local Git config.

**Commands:** Create a commit template at repo root:
```bash
cat > .gitmessage << 'EOF'
# <type>(<scope>): <short imperative summary, under 72 chars, no trailing period>
#
# <optional body — explain WHY, not what>
#
# <optional footer — e.g. Closes #142>
#
# Types: feat | fix | docs | style | refactor | test | perf | build | ci | chore
EOF
git config --local commit.template .gitmessage
git add .gitmessage
git commit -m "chore: add commit message template"
git push
```

**Expected output:** Future `git commit` (without `-m`) opens VS Code pre-filled with the template comment block.

**Verification:** Run `git commit` with no `-m` flag on any staged change and confirm VS Code opens showing the template; close without saving to abort cleanly, or write a real message above the comment lines.

**Common mistakes:** Confusing this template with actual enforcement — it is a **reminder**, not a hard gate. A commit-msg hook (e.g., via Husky + commitlint) is the actual enforcement mechanism and is explicitly deferred to Milestone 1's CI/tooling scope, not this milestone, to avoid coupling this Git-infrastructure milestone to `package.json`/npm tooling that doesn't exist yet.

**Recovery steps:** If a non-conforming message is committed, and it hasn't been pushed yet: `git commit --amend -m "correct: message"`. If already pushed and shared, leave it — do not rewrite shared history over a cosmetic message issue (Common Mistake #31, §16).

---

### Task 14 — Configure GitHub Issues, Labels, Milestones, and Projects

**Objective:** Stand up the project-management layer that will track all future work against the `GameDesign.md` §45 roadmap.

**Explanation:** Per `GitVersionControlGuide.md` §12.1–12.3.

**Files involved:** `.github/ISSUE_TEMPLATE/bug_report.md`, `.github/ISSUE_TEMPLATE/feature_request.md`, `.github/PULL_REQUEST_TEMPLATE.md` (local + committed); Labels/Milestones/Projects (GitHub web UI, no local files).

**Commands:** Create `.github/ISSUE_TEMPLATE/bug_report.md`:
```markdown
---
name: Bug Report
about: Report a defect in CJP
labels: bug
---

**Describe the bug**
A clear description of what's wrong.

**Steps to reproduce**
1.
2.

**Expected vs. actual behavior**

**Environment**
- OS:
- Branch/commit:
- Browser (if client-side):
```

Create `.github/ISSUE_TEMPLATE/feature_request.md`:
```markdown
---
name: Feature Request
about: Propose a new capability for CJP
labels: feature
---

**Which GameDesign.md / roadmap section does this relate to?**

**Description**

**Acceptance criteria**
- [ ]
- [ ]
```

Create `.github/PULL_REQUEST_TEMPLATE.md`:
```markdown
## Summary

## Linked Issue
Closes #

## How was this tested?

## Screenshots (if UI-facing)
```

```bash
git add .github/
git commit -m "chore: add issue and PR templates"
git push
```

Then, on GitHub (web UI, no CLI equivalent needed for this task):
1. **Labels** (Issues → Labels): create `bug`, `feature`, `enhancement`, `documentation`, `good first issue`, `priority: critical`, `priority: high`, `priority: medium`, `priority: low`, `blocked`, `needs-design`.
2. **Milestones** (Issues → Milestones → New milestone): create at minimum Milestones 1–5 from `GameDesign.md` §45, using the exact names from that table.
3. **Projects** (repo → Projects → New project): create a board with columns `Backlog`, `In Progress`, `In Review`, `Done`.

**Expected output:** Templates appear automatically when clicking "New issue" or opening a PR on GitHub.

**Verification:** Click **New Issue** on GitHub and confirm both templates are offered as choices. Confirm the Labels list and Milestones list match what was created.

**Common mistakes:** Naming GitHub Milestones differently than the exact roadmap table text in `GameDesign.md` §45, breaking the intended 1:1 mapping.

**Recovery steps:** Rename via Issues → Milestones → Edit to exactly match the roadmap wording.

---

### Task 15 — Enable Dependabot and Secret Scanning

**Objective:** Turn on GitHub's automated dependency-vulnerability and credential-leak protections.

**Explanation:** Per `GitVersionControlGuide.md` §18.5–18.7.

**Files involved:** `.github/dependabot.yml`.

**Commands:** Create `.github/dependabot.yml`:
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
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```
```bash
git add .github/dependabot.yml
git commit -m "ci: configure Dependabot version updates"
git push
```

On GitHub: **Settings → Code security and analysis** → enable **Dependabot alerts**, **Dependabot security updates**, **Secret scanning**, and **Push protection**.

**Expected output:** All four toggles show "Enabled" (green) on the settings page.

**Verification:** Attempt to push a dummy commit containing a fake-but-recognizable secret pattern (e.g., a string matching AWS key format) to confirm push protection intercepts it, then remove it:
```bash
echo "AKIAABCDEFGHIJKLMNOP" > test-secret.txt
git add test-secret.txt
git commit -m "test: verify push protection"
git push
```
Expected: GitHub **rejects** the push with a secret-scanning error. This rejection is the correct outcome. Then:
```bash
git reset --hard HEAD~1
rm -f test-secret.txt
```

**Common mistakes:** Assuming `client/` and `server/` will automatically both be scanned once one is configured — each `package-ecosystem` entry is scoped to its own `directory`, so both must be listed explicitly, as shown above.

**Recovery steps:** If push protection did not trigger on the test, re-check the toggle is actually enabled (it can take a minute to activate after enabling) and retry.

---

### Task 16 — Configure Commit Signing

**Objective:** Configure SSH-based commit signing so GitHub marks your commits "Verified."

**Explanation:** Per `GitVersionControlGuide.md` §18.4 — reuses the same Ed25519 key from Task 3, registered a second time as a **Signing Key**.

**Files involved:** Global Git config only.

**Commands:**
```bash
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
```
On GitHub: **Settings → SSH and GPG keys → New SSH key** → paste the same public key (`pbcopy < ~/.ssh/id_ed25519.pub`) → Key type: **Signing Key**.

**Expected output:** No terminal output for the three config commands.

**Verification:** Make any small commit and push it, then check the commit on GitHub's web UI — it must show a green **"Verified"** badge.

**Common mistakes:** Registering the key only as "Authentication" (Task 3) and forgetting the separate "Signing Key" registration — GitHub treats these as two independent purposes even for the identical key.

**Recovery steps:** If commits show "Unverified," re-check `git config --global --list` for all three signing keys above, and confirm the exact same public key text is registered under **both** key-type entries on GitHub.

---

### Task 17 — Create the First Version Tag and GitHub Release

**Objective:** Mark the exact commit at which the repository became fully bootstrapped with an annotated tag and a corresponding GitHub Release.

**Explanation:** Per `GitVersionControlGuide.md` §13.2, `v0.1.0` conventionally marks "Milestone 1-3 complete (tooling + core rendering pipeline)" in the original roadmap wording — for this project's actual milestone numbering, `v0.1.0` here specifically marks **Milestone 3 (Git & Version Control) complete**.

**Files involved:** None (tag + GitHub Release only).

**Commands:**
```bash
git checkout main
git pull origin main
git tag -a v0.1.0 -m "CJP v0.1.0 — Milestone 3: Git & Version Control complete"
git push origin v0.1.0
```

**Expected output:**
```
* [new tag]         v0.1.0 -> v0.1.0
```

Then on GitHub: **Releases → Draft a new release** → choose tag `v0.1.0` → title "v0.1.0 — Git & Version Control Bootstrap" → describe what this milestone delivered → **Publish release**.

**Verification:**
```bash
git tag --list "v0.*"
git describe --tags
```
Shows `v0.1.0`; GitHub Releases page shows the published release.

**Common mistakes:** Creating a lightweight tag (`git tag v0.1.0`, no `-a`/`-m`) instead of an annotated one, losing the permanent tagger/date/message record.

**Recovery steps:** Delete and recreate correctly: `git tag -d v0.1.0 && git push origin --delete v0.1.0`, then re-run the annotated version above.

---

### Task 18 — Establish the Backup Strategy

**Objective:** Create the first mirror clone and portable bundle backups, per the layered backup strategy.

**Explanation:** Per `GitVersionControlGuide.md` §15 — GitHub alone is the primary backup, but a local air-gapped mirror and portable bundle provide defense against a simultaneous GitHub + local-drive incident.

**Files involved:** External backup artifacts (outside the repo itself — do not commit these into `cjp`).

**Commands:**
```bash
mkdir -p ~/Backups/cjp
cd ~/Backups/cjp
git clone --mirror git@github.com:<your-username>/cjp.git cjp-backup-$(date +%Y%m%d).git
git bundle create ~/Backups/cjp/cjp-$(date +%Y%m%d).bundle --all
```
(Run from inside `~/Desktop/Game` for the bundle command, since it operates on the local working repo, not a fresh clone — adjust the second command's working directory accordingly.)

**Expected output:** A `cjp-backup-YYYYMMDD.git/` bare mirror folder and a `cjp-YYYYMMDD.bundle` file both exist under `~/Backups/cjp/`.

**Verification:** Test bundle restoration into a scratch location:
```bash
git clone ~/Backups/cjp/cjp-$(date +%Y%m%d).bundle /tmp/cjp-restore-test
cd /tmp/cjp-restore-test && git log --oneline
rm -rf /tmp/cjp-restore-test
```
The restored clone's log must match the real repository's history.

**Common mistakes:** Storing the mirror/bundle **inside** the `cjp` working copy itself, causing Git to attempt to track a `.git` folder within a `.git` folder (a corrupt, confusing state).

**Recovery steps:** Move any accidentally-nested backup folders out of the working copy immediately; add a defensive `.gitignore` line if this becomes a recurring risk (e.g., `*.bundle`, `*-backup-*.git/`).

---

### Task 19 — Full End-to-End Workflow Test

**Objective:** Prove the entire system works together — branch, commit, push, PR, review, merge, tag — using a disposable test change.

**Explanation:** This is the acceptance test for the whole milestone; every mechanism configured in Tasks 1–18 is exercised in one pass.

**Files involved:** A disposable test file, deleted at the end.

**Commands:**
```bash
git checkout develop
git pull origin develop
git checkout -b feature/milestone-3-workflow-check

echo "This file proves the Milestone 3 Git workflow end-to-end." > docs/WORKFLOW_TEST.md
git add docs/WORKFLOW_TEST.md
git commit -m "test(git): verify Milestone 3 end-to-end workflow"
git push -u origin feature/milestone-3-workflow-check
```

On GitHub: open a Pull Request, base `develop` ← compare `feature/milestone-3-workflow-check`. Approve it yourself is **not** possible with branch protection correctly requiring a non-author review in a real team — as a solo developer today, temporarily approve via a second GitHub account if you have one, or document that this single check will be exercised for real on the first genuine multi-contributor PR; do not weaken the protection rule to pass this test.

Once mergeable (CI checks, if present, green; required review satisfied per your actual team size today), **Squash and Merge**.

```bash
git checkout develop
git pull origin develop
git branch -d feature/milestone-3-workflow-check
git push origin --delete feature/milestone-3-workflow-check
```

Finally remove the test artifact from `develop` in a follow-up commit:
```bash
git rm docs/WORKFLOW_TEST.md
git commit -m "chore: remove Milestone 3 workflow test artifact"
git push
```

**Expected output:** PR shows as merged and closed on GitHub; local `develop` no longer contains `WORKFLOW_TEST.md`; `git branch -a` no longer lists the feature branch.

**Verification:**
```bash
git log --graph --oneline --all
```
Shows the full topology: initial commit on `main`, `develop` branching off it, the merged-and-deleted feature branch's commit(s) folded into `develop`'s history, and the `v0.1.0` tag on `main`.

**Common mistakes:** Force-pushing over the test branch mid-review instead of adding new commits (Common Mistake #5, §16).

**Recovery steps:** If the branch protection genuinely blocks solo self-merge and no second reviewer is available yet, temporarily lower "Require approvals" to 0 **only** for this verification pass, document that this is a known temporary relaxation, and raise it back to 1 immediately after — never leave it permanently disabled.

---

### Task 20 — Final Documentation Pass

**Objective:** Confirm every cross-reference between the four Markdown documents is correct now that they all live under `docs/`, and that this milestone document itself is committed.

**Explanation:** Documentation correctness is a deliverable, not an afterthought — `GitVersionControlGuide.md` §20's Definition of Done explicitly requires this document be "committed under `docs/` and linked from the root `README.md`."

**Files involved:** `README.md`, all four `docs/*.md` files.

**Commands:**
```bash
grep -rn "\.md)" README.md docs/*.md
```
Manually confirm every link target exists at the path referenced. Then:
```bash
git add docs/ README.md
git status
git commit -m "docs: finalize Milestone 3 documentation cross-references" --allow-empty
git push
```

**Expected output:** No broken-link false positives found in the grep output; final commit lands cleanly on `develop` (or `main`, if this is the very last action of the milestone and warrants a direct, protection-compliant PR merge like everything else).

**Verification:** Open the repository on GitHub's web UI and click through every Markdown link in `README.md` and each `docs/*.md` file to confirm none 404.

**Common mistakes:** Leaving a stale relative link pointing at the old root-level location (e.g., `[GameDesign.md](GameDesign.md)` instead of `[GameDesign.md](docs/GameDesign.md)`) after the Task 9 move.

**Recovery steps:** Fix any broken link, commit as `docs: fix broken cross-reference`, push through the normal PR flow.

---

## 8 Best Practices

- **Never commit directly to `main` or `develop`, even solo.** Branch protection enforces this mechanically (Task 12), but the habit matters more than the gate — it's the same discipline a growing team will need.
- **Commit early, commit often, in small logical units.** One conceptual change per commit; never bundle an unrelated formatting pass with a feature commit.
- **Pull before you branch, every single morning**, without exception — this is the single highest-leverage habit for avoiding painful merge conflicts.
- **Review your own diff before opening a PR** (`git diff develop...HEAD`) — self-review catches a surprising fraction of issues before a human reviewer ever sees them.
- **Keep feature branches short-lived** (days, not weeks) — long divergence is the root cause of most serious merge conflicts.
- **Use Squash and Merge for `feature/*`/`bugfix/*`**, and a real merge commit for `release/*`/`hotfix/*` — the two strategies exist for different reasons and are not interchangeable.
- **Tag every release, without exception** — an untagged release is an unanswerable "what code shipped" question waiting to happen.
- **Delete branches immediately after merge** — a `git branch -a` cluttered with dozens of stale merged branches actively slows down navigation for everyone.
- **Communicate before editing shared structured-data files** (once `items.json`/`skills.json`/mission JSON exist in later milestones) — line-based diffing on structured data is exactly where conflicts hurt most.
- **Trust the history — don't comment out dead code "just in case."** Delete it; `git log -p` can always resurrect it.
- **Treat the Definition of Done (§19) as a hard gate, not a suggestion** — a milestone that's "basically done" is not done; every checkbox must be independently verifiable, not assumed.

---

## 9 Security

### 9.1 Threats Specific to This Milestone

| Threat | Mitigation |
|---|---|
| Committing `.env`/real Supabase keys into history | `.gitignore` authored and committed **before** the first real commit (Task 7, before Task 10); secret scanning + push protection (Task 15) as a second, automated layer |
| Leaked private SSH key | Private key never leaves `~/.ssh/`, never pasted anywhere, never committed; only the `.pub` file is ever shared, and only via `pbcopy`, never by hand-typing into a browser field where clipboard history could linger insecurely |
| Unauthorized direct pushes to `main`/`develop` | Branch protection (Task 12) with "Restrict who can push," "Include administrators," and force-push/deletion disabled |
| Malicious/compromised dependency introduced via a PR | Dependabot alerts + security updates (Task 15); required review before merge (Task 12) |
| Stolen GitHub account credentials | 2FA required on the GitHub account (prerequisite §3.1 item 6); SSH-key auth (not password) for Git operations |
| Repository made Public prematurely, exposing proprietary game logic/story content | Repository created **Private** (Task 4) and kept Private for the entire active-development period per `GitVersionControlGuide.md` §5.7 |
| Someone impersonating a commit author | Commit signing (Task 16) — a "Verified" badge proves the commit truly came from the holder of the registered signing key |
| Force-push silently rewriting shared history | Force-push disabled at the branch-protection level (Task 12), not just left as a personal-discipline rule |

### 9.2 How to Avoid Security Issues Going Forward

- Never type a real secret into a commit message, PR description, or GitHub Issue — assume anything typed into any of those fields is permanent, indexed, and effectively public within the org even on a Private repo.
- If a secret is ever accidentally committed: **rotate the actual credential immediately** (in Supabase's dashboard, once that milestone exists) — removing it from Git history alone (`git rm --cached`) is necessary but insufficient, since the old value may already be cached/cloned elsewhere.
- Review the collaborator list quarterly (`GitVersionControlGuide.md` §18.1) once the team grows beyond one person.
- Never disable branch protection "temporarily" without immediately re-enabling it and documenting why it was touched (see Task 19's caveat about solo-developer review).

---

## 10 Performance

Git/GitHub performance considerations are minor at this milestone's scale but worth establishing correctly now:

- **Repository size discipline:** never commit binary art/audio masters directly (Common Mistake #28, §16) — decide on a Git LFS or external asset-storage policy **before** the first large asset lands in a future milestone, since retrofitting LFS onto an already-bloated history is expensive.
- **Clone/fetch speed:** keeping `node_modules/`, `dist/`, and other generated output out of the repo (via `.gitignore`, Task 7) is what keeps `git clone` fast for every future contributor and CI run — a repo with generated output committed can balloon clone times from seconds to minutes.
- **`.git` folder health:** periodically run `git gc` on long-lived local clones to compact storage as history grows (not needed yet at this milestone's single-commit scale, but worth knowing for later).
- **CI feedback loop:** requiring status checks (Task 12) only becomes a performance/velocity concern once CI (Milestone 1 scope) is slow — flag it for review at that point, not now.

---

## 11 Code Standards

### 11.1 Naming Conventions

| Category | Convention | Example |
|---|---|---|
| Branch names | lowercase, hyphen-separated, `<type>/<description>` | `feature/crowd-mood-diffusion`, `bugfix/objective-panel-overflow`, `hotfix/1.0.1-leaderboard-crash`, `release/1.1.0`, `experimental/webgpu-renderer-spike` |
| Repository name | lowercase, no spaces/version numbers | `cjp` |
| Tags/versions | Semantic Versioning, `v` prefix | `v0.1.0`, `v1.0.0-rc.1` |
| Folder names | lowercase, plural where it's a collection | `client/`, `server/`, `docs/`, `scripts/`, `tests/` |
| Commit types | Conventional Commits, lowercase | `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `perf`, `build`, `ci`, `chore` |
| GitHub Labels | lowercase, colon-scoped for priority | `bug`, `priority: high` |

### 11.2 Commit Message Standard

```
<type>(<optional scope>): <short, imperative summary>

<optional longer body — explain WHY, not what>

<optional footer — e.g. "Closes #142">
```

- Subject line under 72 characters, imperative mood ("add", not "added"), no trailing period.
- One logical change per commit.
- Reference issues in the footer so GitHub auto-links (and, for `Closes`/`Fixes`, auto-closes on merge).

### 11.3 Documentation Standards

- Every Markdown doc lives under `docs/` except `README.md` at root.
- Every doc that defines conventions (this one included) is the **binding** version for its scope — deviations are proposed as a PR editing the document itself, never adopted informally (per `GitVersionControlGuide.md` §20's closing statement).
- Cross-references use relative Markdown links (`[GameDesign.md](GameDesign.md)`), always verified after any file move (Task 20).

---

## 12 Documentation

Documents that must be updated as part of, or immediately after, this milestone:

| Document | Update Required |
|---|---|
| `README.md` | Created fresh (Task 8); must reflect final folder structure and clone/setup steps exactly. |
| `docs/GitVersionControlGuide.md` | No content changes required — this milestone *implements* it; if any deviation was necessary during implementation, that deviation must be reflected back into this guide via its own PR, per its closing statement. |
| `docs/DevelopmentEnvironmentSetup.md` | No content changes required for this milestone, but its §7.5 "simplified branch naming convention" note already correctly defers to this guide's full model — verify that note is still accurate after this milestone (it is). |
| `docs/GameDesign.md` | §45 roadmap table is **not** altered by this milestone (per the numbering note at the top of this document) — no edit required unless the team decides to formally renumber the roadmap to match actual practice, which would be a separate, deliberate decision. |
| `docs/Milestone_03_Git_And_Version_Control.md` (this file) | Committed as the permanent record of this milestone (Task 9/20). |
| `CONTRIBUTING.md` (optional, not required by this milestone) | Consider authoring in a future milestone once a second contributor joins — until then, `README.md`'s "Contributing" section (from the Task 8 template) suffices. |

---

## 13 Git Workflow

### 13.1 Branch Name

For work on *this milestone itself*, if performed after the initial scaffold commit (e.g., fixing something after Task 10): `chore/milestone-3-git-setup` or, for the workflow-proof, `feature/milestone-3-workflow-check` (as used in Task 19).

### 13.2 Commit Messages

Follow §11.2 exactly. Example real commits produced by this milestone:
```
chore: initial commit — repository scaffold, docs, and tooling config
chore: add commit message template
chore: add issue and PR templates
ci: configure Dependabot version updates
test(git): verify Milestone 3 end-to-end workflow
chore: remove Milestone 3 workflow test artifact
docs: finalize Milestone 3 documentation cross-references
```

### 13.3 Merge Strategy

- `feature/*` / `bugfix/*` → `develop`: **Squash and Merge**.
- `release/*` / `hotfix/*` → `main` and `develop`: **Merge commit** (`--no-ff`), never squash.

### 13.4 Tagging

Annotated tag on `main` at milestone completion:
```bash
git tag -a v0.1.0 -m "CJP v0.1.0 — Milestone 3: Git & Version Control complete"
git push origin v0.1.0
```

---

## 14 Testing Plan

### 14.1 Unit Tests

Not applicable — this milestone produces no application code. (Unit testing infrastructure itself is scoped to Milestone 1.)

### 14.2 Manual Tests

| # | Test | Steps | Expected Result |
|---|---|---|---|
| 1 | Git identity correct | `git config --global --list` | Name/email match GitHub account |
| 2 | SSH auth works | `ssh -T git@github.com` | "successfully authenticated" |
| 3 | Repo clone works from scratch | `git clone git@github.com:<user>/cjp.git /tmp/cjp-clone-test` | Clean clone, no errors; `rm -rf` afterward |
| 4 | `.gitignore` correctly ignores `.env` | `touch server/.env && git check-ignore -v server/.env` | Match printed |
| 5 | `main` push rejected (protection) | Direct `git push origin main` after a test commit | Rejected with `GH006` error |
| 6 | `develop` push rejected (protection) | Same test, targeting `develop` | Rejected with `GH006` error |
| 7 | PR merges successfully | Full Task 19 sequence | PR shows "Merged" |
| 8 | Secret scanning blocks a fake secret | Push a dummy AWS-key-shaped string | Push rejected |
| 9 | Commit signing shows "Verified" | Push any commit, check GitHub UI | Green "Verified" badge |
| 10 | Tag/Release visible | `git tag --list`, GitHub Releases page | `v0.1.0` present in both |

### 14.3 Integration Tests

| # | Test | Steps | Expected Result |
|---|---|---|---|
| 1 | Full clone-to-push round trip on a second directory | `git clone` into a fresh path, make a change, branch, push, PR, merge, pull back into original working copy | Both directories converge to identical `git log` |
| 2 | Backup restoration | Restore `git bundle` into a scratch directory (Task 18 verification) | Restored history matches origin exactly |
| 3 | Mirror clone completeness | `git clone --mirror`, then `git branch -a` inside it | Shows all branches/tags, not just `main` |

### 14.4 Regression Tests

Re-run the full Verification Checklist (§15) after any future change to `.gitignore`, branch protection, or the folder structure, to confirm nothing in this milestone's contract silently broke.

### 14.5 Stress Tests

Not applicable at this milestone's scale (single contributor, near-empty repository). Revisit if/when repository size or contributor count grows significantly — at that point, test clone time on a fresh machine/connection as a proxy for onboarding friction.

---

## 15 Verification Checklist

- [ ] `git --version` returns 2.30 or higher.
- [ ] `git config --global user.name` and `user.email` are set and match the GitHub account.
- [ ] `ssh -T git@github.com` returns the "successfully authenticated" message.
- [ ] The `cjp` GitHub repository exists, is **Private**, has the correct description, and has no conflicting default license.
- [ ] `git remote -v` (inside the local repo) shows `origin` pointing at the correct GitHub URL for both fetch and push.
- [ ] The full folder skeleton from §6 exists and is committed, with `.gitkeep` in every currently-empty folder.
- [ ] `.gitignore` matches §7's Task 7 content exactly; `git check-ignore -v server/.env` (with a placeholder file) confirms it works.
- [ ] `.gitattributes` matches Task 7's content exactly.
- [ ] `README.md`, `LICENSE`, `.editorconfig`, `.nvmrc` all exist at repo root with no leftover placeholder text.
- [ ] All four planning documents exist under `docs/`, not at repo root.
- [ ] `main` and `develop` both exist locally and on the remote.
- [ ] Branch protection is active on **both** `main` and `develop`, matching the Task 12 table exactly.
- [ ] A direct push to `main` was attempted and correctly **rejected**.
- [ ] Commit message template is configured (`git config --local commit.template`).
- [ ] Issue templates, PR template, and `.github/dependabot.yml` exist and are committed.
- [ ] GitHub Labels, Milestones (1–5 minimum), and a Projects board all exist.
- [ ] Dependabot alerts, security updates, secret scanning, and push protection are all enabled.
- [ ] A push containing a fake secret was attempted and correctly **rejected**.
- [ ] Commit signing is configured and a pushed commit shows "Verified" on GitHub.
- [ ] Annotated tag `v0.1.0` exists locally and on the remote, with a corresponding GitHub Release published.
- [ ] The full end-to-end workflow test (Task 19) completed: branch → commit → push → PR → review → merge → branch deletion.
- [ ] A mirror clone and a `git bundle` backup both exist outside the working copy, and bundle restoration was verified.
- [ ] Every Markdown cross-reference across `README.md` and `docs/*.md` resolves correctly (no 404s).
- [ ] `git log --graph --oneline --all` shows the expected topology (initial commit, branch point, merged/deleted feature branch, tag).

---

## 16 Common Errors

At least 30 errors you may realistically encounter during this milestone, with full diagnosis and prevention. (Numbers are milestone-local, not references to `GitVersionControlGuide.md`'s own mistake list, though several overlap in substance.)

| # | Error | Cause | Symptoms | Diagnosis | Solution | Prevention |
|---|---|---|---|---|---|---|
| 1 | `git: command not found` | Homebrew Git not yet on `PATH` in current shell | Terminal reports command not found | `which git` returns nothing | Open a new terminal tab/window | Always open a fresh shell after any Homebrew install |
| 2 | `which git` shows `/usr/bin/git` | Apple's old Git shadows Homebrew's in `PATH` order | Old Git version reported | `echo $PATH`, check ordering | Fix `~/.zprofile` so `/opt/homebrew/bin` precedes `/usr/bin` | Verify Homebrew shellenv line is present right after install |
| 3 | `Permission denied (publickey)` on push/clone | Public key never added to GitHub, or wrong key loaded | Push/clone fails immediately with auth error | `ssh-add -l` to list loaded keys | Re-add the public key to GitHub (Task 3); confirm correct key loaded | Verify `ssh -T git@github.com` succeeds before doing any repo work |
| 4 | `Could not open a connection to your authentication agent` | `ssh-agent` not running in current shell | SSH commands fail with agent error | Try `ssh-add -l` | Run `eval "$(ssh-agent -s)"` | Add the eval line to `~/.zshrc` if it recurs every session |
| 5 | Repeated SSH passphrase prompts | Key not added to macOS Keychain | Prompted every single git command | Check `~/.ssh/config` for `UseKeychain yes` | Re-run `ssh-add --apple-use-keychain ~/.ssh/id_ed25519` | Configure `~/.ssh/config` correctly in Task 3, once |
| 6 | Accidentally committed `.env` with real secrets | `.gitignore` created/committed after the file was already tracked | `.env` visible in `git log -p` or on GitHub | `git log --all --full-history -- '**/.env'` | `git rm --cached .env`, commit removal, **rotate the leaked secret immediately** | Always author and commit `.gitignore` before the first real commit (Task 7 before Task 10) |
| 7 | `node_modules/` accidentally committed | Missing/incomplete `.gitignore` at time of `git add .` | Repo bloats to hundreds of MB; PR diffs show thousands of files | `git ls-files | grep node_modules` | `git rm -r --cached node_modules`, commit | Verify `.gitignore` exists and is correct before any `git add .` |
| 8 | `git push` to `main` rejected with `GH006` | Branch protection correctly blocking a direct push | Push fails with "Protected branch update failed" | Read the error text — it names the rule | This is **expected** — create a branch and open a PR instead | Never attempt direct pushes to `main`/`develop`; branch first, always |
| 9 | GitHub secret-scanning push rejection | A real or fake string matched a known secret pattern | Push blocked with a link to the detected secret | GitHub's error message names the file/line | Remove the offending content, commit the fix, retry | Never paste real or realistic-looking credential strings into tracked files |
| 10 | Merge conflict on `.gitignore` or `README.md` | Two branches both modified the same lines independently | `git merge`/`git pull` reports `CONFLICT (content)` | Open the file, look for `<<<<<<<` markers | Manually resolve, `git add`, `git commit` | Pull `develop` into feature branches frequently to keep divergence small |
| 11 | `fatal: not a git repository` | Command run outside the repo folder, or before `git init` | Any git command fails immediately | `pwd` to confirm location | `cd` into the repo, or run `git init` if genuinely not yet initialized | Always confirm `pwd` matches the expected repo root before git commands |
| 12 | `fatal: remote origin already exists` | `git remote add origin` run twice | Second `remote add` fails | `git remote -v` | Use `git remote set-url origin <url>` instead, or `git remote remove origin` first | Check `git remote -v` before adding a remote |
| 13 | Detached HEAD state after checking out a tag | `git checkout v0.1.0` intentionally puts you in read-only detached HEAD | `git status` warns "You are in 'detached HEAD' state" | `git branch --show-current` returns nothing | `git checkout main` (or `develop`) to return to a real branch | Understand this is expected/safe for inspecting a tag, not an error |
| 14 | Accidentally deleted an unmerged branch (`-D` instead of `-d`) | Muscle memory / habit | Branch and its unique commits disappear from `git branch` | `git reflog` still shows the commits | `git reflog`, find the last commit hash on that branch, `git checkout -b <name> <hash>` | Use lowercase `-d` by default; it refuses to delete unmerged branches |
| 15 | `git reset --hard` discarded uncommitted work | Not realizing `--hard` also wipes the working directory | Local edits vanish instantly | Too late to "diagnose" after the fact — working-directory-only changes are not recoverable via `reflog` | If just run, check `git reflog` for a prior commit (won't recover *uncommitted* edits, only commits) | Always `git stash` before any `reset --hard` if even slightly unsure |
| 16 | `.DS_Store` files appearing in `git status` | macOS Finder auto-generates them in every browsed folder | Untracked `.DS_Store` clutter in `git status` output | Confirm `.gitignore` includes the OS-files block | Should already be ignored per Task 7; if not, add the pattern and `git rm --cached` any already-tracked instance | Copy the `.gitignore` from Task 7 verbatim; never author OS ignore rules from scratch |
| 17 | `fatal: refusing to merge unrelated histories` | Remote repo was accidentally initialized with a README (Task 4 mistake) | `git pull`/`git push` fails after connecting local to a non-empty remote | `git log` on both sides shows no common ancestor | `git pull origin main --allow-unrelated-histories`, resolve any trivial conflict | Leave "Initialize with README" unchecked when creating the GitHub repo |
| 18 | Branch protection didn't actually block the test push | A rule checkbox was missed or not saved | Task 12's verification step unexpectedly succeeds | Re-open Settings → Branches and re-check every row against the table | Re-apply every checkbox from the Task 12 table exactly, on both `main` and `develop` | Always run the negative-test verification step, don't assume the UI saved correctly |
| 19 | Commit shows "Unverified" despite signing configured | Signing key registered as Authentication only, not also Signing | GitHub commit view shows grey "Unverified," not green "Verified" | Check Settings → SSH and GPG keys for two separate entries | Add the same public key a second time as a **Signing Key** | Remember Task 3 and Task 16 are two separate GitHub key registrations, same key file |
| 20 | `nothing to commit, working tree clean` when a change should exist | Forgot to `git add` before `git commit`, or edited the wrong file/path | `git commit` reports nothing to do | `git status` shows the file as unstaged or unmodified | `git add <file>` first, or check you edited the file inside the actual repo path (not a stray copy) | Always run `git status` immediately before every `git commit` |
| 21 | Line-ending noise appearing in every diff | `.gitattributes` missing or not yet applied to already-tracked files | Diffs show every line as changed despite no real edits | `git diff` shows whole-file replacement | Add `.gitattributes` (Task 7), then `git add --renormalize .` once, commit | Commit `.gitattributes` in the very first commit alongside `.gitignore` |
| 22 | `error: failed to push some refs` (non-fast-forward) | Remote has commits your local branch doesn't | Push rejected, git suggests `pull` first | `git status` shows "behind 'origin/...' by N commits" | `git pull` (or `git pull --rebase`), resolve any conflict, then push | Pull before push whenever working across sessions/machines |
| 23 | Accidentally squash-merged a `release/*` branch | Applying the feature-branch merge habit uncategorically | `main`'s merge point loses its distinct merge commit | `git log --graph` shows no merge node for that release | Re-merge properly as a true `--no-ff` merge commit if caught early | Follow Task 13.3: squash for feature/bugfix, real merge commit for release/hotfix, without exception |
| 24 | GitHub Milestone names don't match `GameDesign.md` §45 | Typed from memory instead of copying exact roadmap text | Milestone dropdown shows slightly different wording | Compare side-by-side with the roadmap table | Rename via Issues → Milestones → Edit | Copy-paste milestone titles directly from `GameDesign.md` §45, Task 14 |
| 25 | `.env.example` accidentally ignored along with `.env` | Missing the `!.env.example` negation line | The safe template file is invisible to `git status`/never gets committed | `git check-ignore -v client/.env.example` shows a match | Add `!.env.example` immediately after the `.env*` block | Copy the full Environment & Secrets block from Task 7 verbatim, in order |
| 26 | `dependabot.yml` "directory not found" warning | `client/`/`server/` don't yet contain a `package.json` | Dependabot config validation fails/warns on GitHub | Check the repo for `client/package.json`, `server/package.json` | This is expected at this milestone (no `package.json` yet per §3.2) — will self-resolve once Milestone 1 adds them; no action needed now | Note this as a known, harmless, temporary state in the completion report (§21) |
| 27 | Two-factor authentication not enabled, blocking org security requirements | Account created without 2FA, or 2FA later disabled | GitHub warns or blocks certain actions requiring 2FA | Check github.com/settings/security | Enable 2FA (authenticator app recommended) | Enable 2FA as part of prerequisite verification (§3.1 item 6), not as an afterthought |
| 28 | `fatal: 'origin' does not appear to be a git repository` when pushing | Remote URL typo, or repo deleted/renamed on GitHub | Push fails immediately citing the remote | `git remote -v`, compare to the actual GitHub URL | `git remote set-url origin git@github.com:<user>/cjp.git` with the correct URL | Copy the clone URL directly from GitHub's UI, never retype by hand |
| 29 | Large accidental commit (e.g., an entire `~/Downloads` folder dragged in) | Ran `git add .` from the wrong working directory | `git status` shows hundreds of unexpected files | `pwd`, then `git status` | `git reset` to unstage everything, verify `pwd`, re-stage correctly | Always confirm `pwd` is the repo root before any bulk `git add` |
| 30 | `git push origin v0.1.0` fails with "tag already exists" | Tag was created twice, or a previous attempt partially succeeded | Push rejected citing existing ref | `git tag --list "v0.1.0"` (locally) and check GitHub's Tags page | If genuinely wrong, `git tag -d v0.1.0 && git push origin --delete v0.1.0`, then recreate correctly (Task 17) | Check `git tag --list` before creating a tag to avoid duplicate attempts |
| 31 | `xcrun: error: invalid active developer path` when running any `git` command | Xcode Command Line Tools missing or corrupted | Every git command fails with this specific Xcode-related error | `xcode-select -p` returns an error instead of a path | Run `xcode-select --install` | Verify `xcode-select -p` in the §3.3 prerequisite check before starting this milestone |
| 32 | Homebrew install/update hangs indefinitely | Network connectivity issue, or Homebrew's own remote is slow/down | `brew install`/`brew update` never completes | Check general internet connectivity separately | Verify connection, retry `brew update` alone first, then the original command | Not preventable outright, but isolate Homebrew's own health from your task's health when hangs happen |

---

## 17 Debugging Guide

### 17.1 Debugging Git Configuration Issues

```bash
git config --list --show-origin
```
Shows every effective config value **and which file it came from** (system/global/local) — the fastest way to find a conflicting or shadowed setting.

### 17.2 Debugging Authentication Issues

```bash
ssh -vT git@github.com
```
The `-v` flag produces verbose output showing exactly which key file was offered and why the handshake succeeded or failed — far more informative than the plain `-T` form for troubleshooting.

### 17.3 Debugging Why a File Is or Isn't Ignored

```bash
git check-ignore -v <path/to/file>
```
Prints the exact `.gitignore` line and file that caused (or would cause) a match. If no output appears, the file is **not** ignored by anything.

### 17.4 Debugging Unexpected Repository State

```bash
git status
git log --oneline --graph --all -10
git reflog -10
```
Run all three together whenever "something looks wrong" — `status` for the immediate working-tree state, `log --graph --all` for the branch topology, `reflog` for a safety-net view of every recent HEAD movement (including ones no longer reachable from any branch, which is where "lost" commits are almost always still hiding).

### 17.5 Debugging a Rejected Push

1. Read the **entire** error text — GitHub's rejection messages (`GH006` for protected branch, secret-scanning block, non-fast-forward) are specific and self-diagnosing.
2. `git status` to confirm you're on the branch you think you're on.
3. `git fetch origin` then `git log HEAD..origin/<branch>` to see what's on the remote that you don't have locally, if it's a non-fast-forward rejection.

### 17.6 Debugging Branch Protection Not Behaving as Expected

Re-open GitHub Settings → Branches for the specific branch and compare, row by row, against the Task 12 table. GitHub sometimes requires the branch to exist (have at least one commit) before a protection rule can be fully saved — if a rule silently didn't apply, confirm the branch existed and was pushed before the rule was configured.

### 17.7 Debugging Commit Signing

```bash
git config --global --get gpg.format
git config --global --get user.signingkey
git config --global --get commit.gpgsign
```
All three must be set. Then check the specific commit:
```bash
git verify-commit HEAD
```

---

## 18 Quality Assurance

### 18.1 QA Procedure

1. On a **second, clean checkout** (or a `/tmp` scratch clone) — not the machine that built the repo — run the full Verification Checklist (§15) top to bottom.
2. Confirm every deliverable in §4 exists exactly as specified, with no placeholder text remaining anywhere.
3. Attempt every "should fail" test explicitly (direct push to `main`, fake secret push) and confirm each **actually fails** — a QA pass that only checks the happy path is incomplete.
4. Read `README.md` from the perspective of a brand-new contributor who has never seen this project, following it literally from `git clone` onward, and note any step that assumes unstated context.

### 18.2 Acceptance Criteria

- All items in §4 Deliverables exist and are verifiable, not assumed.
- All items in §15 Verification Checklist pass.
- Both negative tests (protected-branch push rejection, secret-scanning rejection) were actually executed and actually failed as expected.
- No document (`README.md`, any `docs/*.md`) contains unresolved placeholder text (`<your-org>`, `<Your Name>`, `TODO`, etc.).

### 18.3 Review Checklist

- [ ] Does the folder structure exactly match §6, with no extra or missing top-level items?
- [ ] Does `.gitignore` match Task 7's content byte-for-byte (no accidental omissions)?
- [ ] Is `main` truly unreachable via direct push, verified by an actual rejected attempt (not just "the checkbox is on")?
- [ ] Does every commit in `git log` on `main`/`develop` follow the Conventional Commits format?
- [ ] Are both the Authentication and Signing SSH key registrations present on GitHub?
- [ ] Is the `v0.1.0` tag annotated (not lightweight) and does it carry a real message?

---

## 19 Definition of Done

This milestone is **COMPLETE** only when every item below is true. If even one is missing, the milestone is **NOT** complete.

- [ ] Git is installed (2.30+) and correctly resolves to the Homebrew binary.
- [ ] Global Git identity (`user.name`, `user.email`) is configured and matches the GitHub account.
- [ ] An Ed25519 SSH key exists, is loaded via the macOS Keychain, and is registered on GitHub as **both** an Authentication key and a Signing key.
- [ ] `ssh -T git@github.com` succeeds.
- [ ] The `cjp` GitHub repository exists, is Private, has a correct description, and carries no conflicting public license.
- [ ] The repository has been cloned/initialized successfully on the local machine, with `origin` correctly configured.
- [ ] `README.md`, `LICENSE`, `.editorconfig`, `.nvmrc`, `.gitignore`, and `.gitattributes` all exist at repo root, committed, matching this document's specifications exactly.
- [ ] The full folder skeleton from §6 exists and is committed, with `.gitkeep` placeholders where needed.
- [ ] All four project Markdown documents live under `docs/`, correctly cross-linked.
- [ ] `main` and `develop` both exist on the remote, and branch protection (§Task 12 table) is verifiably active on both — proven via an actual rejected direct push, not assumed.
- [ ] At least one real Conventional-Commits-formatted commit has been merged into `develop` via a reviewed Pull Request (Task 19).
- [ ] Commit signing is configured and at least one pushed commit shows "Verified" on GitHub.
- [ ] Dependabot alerts, security updates, secret scanning, and push protection are all enabled, with the fake-secret rejection test actually performed.
- [ ] `.github/dependabot.yml`, both Issue templates, and the PR template exist and are committed.
- [ ] GitHub Labels (minimum 8), Milestones (minimum 5, matching `GameDesign.md` §45 wording exactly), and a Projects board all exist.
- [ ] An annotated tag `v0.1.0` has been created and pushed, with a corresponding GitHub Release published.
- [ ] A mirror clone and a `git bundle` backup exist outside the working copy, and bundle restoration has been verified once.
- [ ] This document itself is committed under `docs/` and linked from the root `README.md`.
- [ ] The full Verification Checklist (§15) passes, on a second/fresh checkout, not just the original working directory.
- [ ] No gameplay code has been written as part of this milestone — scope was strictly Git/GitHub infrastructure.

Once every box above is checked, the project is cleared to begin whatever work is designated **Milestone 4** next.

---

## 20 Final Validation

Run this complete validation pass, in order, as the closing act of the milestone. Every numbered step must show the "Expected" result before the milestone can be marked complete.

### 20.1 Files

```bash
ls -la ~/Desktop/Game
ls docs/
```
**Expected:** `README.md`, `LICENSE`, `.editorconfig`, `.gitignore`, `.gitattributes`, `.nvmrc`, `package.json` at root; four `.md` files under `docs/`.

### 20.2 Folders

```bash
find . -type d -not -path './.git*' | sort
```
**Expected:** Matches §6 exactly.

### 20.3 Configuration

```bash
git config --global --list
```
**Expected:** All values from §4.3 present.

### 20.4 Environment

```bash
node -v && npm -v && git --version && code --version
```
**Expected:** All print valid versions with no errors (environment prerequisites still intact).

### 20.5 Dependencies

Not applicable yet — no `package.json` dependencies exist at this milestone's scope (deferred to Milestone 1).

### 20.6 Database

Not applicable — no Supabase project or migrations are part of this milestone's scope (§3.2).

### 20.7 APIs

Not applicable — no Express server exists yet.

### 20.8 Authentication

Not applicable to Supabase Auth (future milestone); **GitHub** authentication (SSH + 2FA) **is** in scope — re-verify:
```bash
ssh -T git@github.com
```

### 20.9 Git

```bash
git remote -v
git branch -a
git tag --list
git log --graph --oneline --all
```
**Expected:** `origin` correct; `main`/`develop` present locally and remotely; `v0.1.0` listed; graph shows the expected topology from §5.2.

### 20.10 Security

Re-check GitHub Settings → Branches (both protection rules active) and Settings → Code security and analysis (all four toggles enabled). Re-run the two negative tests (protected push, fake secret push) one final time.

### 20.11 Performance

Not applicable at this milestone's scale (§10).

### 20.12 Logs / Console / Browser

Not applicable — no running application exists yet at this milestone.

### 20.13 Final Sign-Off

Only after every subsection above shows its expected result may this milestone be marked complete in the GitHub Milestones list and the completion report (§21) filed.

---

## 21 Final Completion Report

Copy this template into the closing PR description or a `docs/completion-reports/Milestone_03.md` file once finished.

```markdown
# Milestone Completion Report

**Milestone Number:** 3
**Milestone Title:** Git & Version Control
**Date Completed:** <YYYY-MM-DD>
**Developer:** <Your Name>
**Duration:** <e.g., "1 day", "6 hours">

## Files Created
- README.md
- LICENSE
- .editorconfig
- .gitignore
- .gitattributes
- .nvmrc
- .gitmessage
- .github/dependabot.yml
- .github/ISSUE_TEMPLATE/bug_report.md
- .github/ISSUE_TEMPLATE/feature_request.md
- .github/PULL_REQUEST_TEMPLATE.md
- docs/Milestone_03_Git_And_Version_Control.md
- (list any additional files created)

## Files Modified
- (e.g., none — GameDesign.md, DevelopmentEnvironmentSetup.md, GitVersionControlGuide.md were relocated, not content-modified)

## Files Moved
- GameDesign.md -> docs/GameDesign.md
- DevelopmentEnvironmentSetup.md -> docs/DevelopmentEnvironmentSetup.md
- GitVersionControlGuide.md -> docs/GitVersionControlGuide.md

## Problems Encountered
- <e.g., "Dependabot config initially warned about missing client/package.json — expected per Common Error #26, resolved by documenting as known/deferred.">

## Solutions
- <corresponding fix for each problem above>

## Lessons Learned
- <e.g., "Branch protection must be verified with an actual rejected push, not just the checkbox state — caught a misconfigured rule this way.">

## Next Milestone
<Milestone 4 — name/title, once defined>
```

---

## 22 Handover Notes

Read this section fully before starting the next milestone — it captures state and decisions that won't be obvious from the code/repo alone.

1. **The GameDesign.md §45 roadmap numbering and this project's actual milestone numbering have diverged.** This document is Milestone 3 ("Git & Version Control") by explicit project decision, not by the roadmap table. Before starting the next milestone, confirm with whoever is directing the project whether "Milestone 4" means the roadmap's item #4 ("Unit Movement & Pathfinding") or a renumbered scheme that accounts for this Git milestone having been inserted. **Do not assume** — this is the single highest-risk ambiguity carried out of this milestone.
2. **No `package.json` dependencies, CI pipeline, or Phaser/Express scaffolding exist yet.** This milestone deliberately stayed Git-infrastructure-only (§3.2). The next milestone that touches tooling (Vite config, npm workspaces, ESLint/Prettier, GitHub Actions `ci.yml`) will be the first to populate `client/package.json` and `server/package.json` — at that point, revisit Common Error #26 (`dependabot.yml` directory warnings) and confirm it has self-resolved.
3. **Branch protection currently requires only 1 approval**, appropriate for a solo developer. The moment a second contributor joins, revisit `GitVersionControlGuide.md` §12.6 — PRs touching `server/` auth code or `database/` migrations should be bumped to **2 required approvals** at that time, not before (no `server/`/`database/` real code exists yet to protect at that stricter level).
4. **The Task 19 workflow test required a documented, temporary relaxation of "Require approvals" to 0** (only if no second reviewer was available) to prove the mechanics work end-to-end. Confirm this was set back to 1 before considering the milestone done — check Settings → Branches now, don't rely on memory.
5. **Backups (mirror clone, bundle) are a one-time proof-of-process in this milestone, not yet a recurring automated job.** Decide in a future milestone (likely alongside CI setup) whether to automate the weekly/monthly cadence from `GitVersionControlGuide.md` §15's table, or keep it manual — either is acceptable, but it should be a deliberate decision, not silently forgotten.
6. **The proprietary `LICENSE` text is a minimal placeholder.** Before any public-facing action (open-sourcing a tool, a public landing page, investor/publisher due diligence), have actual legal counsel review and finalize the license text — what's committed here is sufficient for internal development, not for external legal exposure.
7. **`v0.1.0` is now the permanent, correct marker for "Git/GitHub infrastructure complete."** Any future re-tagging or version scheme change must account for this tag already existing in the public (to GitHub) history — don't delete/reuse it casually.

---

# FINAL AUTOMATED VERIFICATION

This is the closing gate. **The milestone must never be marked COMPLETE until every single item below passes.** Run top to bottom; where a fix is needed, apply it, then re-run that item (and only that item) before continuing.

---

### ✓ Folder Structure

- **What to verify:** Every folder in §6 exists.
- **Expected result:** `find . -type d -not -path './.git*' | sort` output matches §6 exactly.
- **How to verify:** Run the command; diff mentally (or with `diff`) against the §6 tree.
- **Common failure:** A folder was created with a typo (e.g., `srvr/` instead of `src/`) or under the wrong parent.
- **Recovery:** `mkdir -p` the correct path, `git mv` any misplaced files into it, remove the incorrect empty folder, commit as `chore: fix folder structure typo`.

### ✓ Files

- **What to verify:** All files in §4.2 exist with correct, final (non-placeholder) content.
- **Expected result:** `ls` at root and in `docs/` shows every listed file; `grep -rn "your-org\|Your Name\|TODO" README.md LICENSE docs/*.md` returns nothing.
- **How to verify:** Run both commands.
- **Common failure:** Leftover `<your-org>` in README clone URLs (Common Error, Task 8).
- **Recovery:** Edit the file, replace the placeholder, commit as `docs: fix leftover placeholder text`.

### ✓ Configuration

- **What to verify:** `git config --global --list` contains every key from §4.3.
- **Expected result:** All 8 keys present with correct values (`user.name`, `user.email`, `init.defaultbranch`, `credential.helper`, `core.editor`, `core.autocrlf`, `gpg.format`, `commit.gpgsign`) plus `user.signingkey`.
- **How to verify:** Run the command, visually confirm each key.
- **Common failure:** A key was set with `git config` (local, not `--global`) and won't appear in the global list.
- **Recovery:** Re-run the specific `git config --global ...` command from Task 2 or Task 16.

### ✓ Environment

- **What to verify:** `node -v`, `npm -v`, `git --version`, `code --version` all succeed.
- **Expected result:** All four print valid version numbers.
- **How to verify:** Run each command in sequence.
- **Common failure:** `nvm` not auto-loading the pinned version from `.nvmrc` in a new shell.
- **Recovery:** Run `nvm use` manually inside the repo directory; add `nvm` auto-use hooks to `.zshrc` if this becomes recurring friction (out of scope to fix permanently in this milestone).

### ✓ Dependencies

- **What to verify:** Not applicable at this milestone's scope — no `package.json` dependencies exist yet.
- **Expected result:** `client/`, `server/` contain only placeholder structure, no `node_modules/`.
- **How to verify:** `find . -name node_modules -maxdepth 3` returns nothing.
- **Common failure:** A stray `node_modules/` from an unrelated experiment got copied in.
- **Recovery:** Delete it; confirm `.gitignore` (Task 7) would have caught it anyway.

### ✓ Database

- **What to verify:** Not applicable at this milestone's scope.
- **Expected result:** `database/migrations/` and `database/seed/` exist and are empty except for `.gitkeep`.
- **How to verify:** `ls database/migrations database/seed`.
- **Common failure:** Someone jumped ahead and added real migration SQL prematurely.
- **Recovery:** Not an error, but flag it — confirm with the project owner whether that work should move to a `feature/*` branch scoped to the actual database milestone instead of living on `develop` ahead of schedule.

### ✓ APIs

- **What to verify:** Not applicable at this milestone's scope — no Express server exists.
- **Expected result:** `server/src/` contains only `.gitkeep`.
- **How to verify:** `ls server/src`.
- **Common failure:** N/A.
- **Recovery:** N/A.

### ✓ Authentication

- **What to verify:** GitHub SSH authentication (not Supabase Auth, out of scope) works.
- **Expected result:** `ssh -T git@github.com` returns the success message.
- **How to verify:** Run the command.
- **Common failure:** Passphrase prompt loop (Common Error #5) or `Permission denied (publickey)` (Common Error #3).
- **Recovery:** Follow the specific recovery steps for those errors in §16.

### ✓ Git

- **What to verify:** Remote, branches, tags, and history topology are all correct.
- **Expected result:** `git remote -v` correct; `git branch -a` shows `main`, `develop`, and their remote-tracking counterparts, with no lingering merged feature branches; `git tag --list` shows `v0.1.0`; `git log --graph --oneline --all` shows the expected shape from §5.2.
- **How to verify:** Run all four commands.
- **Common failure:** Feature branch from Task 19 not actually deleted both locally and remotely.
- **Recovery:** `git branch -d <name>` locally, `git push origin --delete <name>` remotely.

### ✓ Security

- **What to verify:** Branch protection, Dependabot, secret scanning, push protection, and commit signing are all active — verified with actual failing tests, not just settings toggles.
- **Expected result:** Protected-branch push rejected; fake-secret push rejected; commits show "Verified."
- **How to verify:** Re-run the two negative tests from Tasks 12 and 15; check any recent commit on GitHub's web UI for the "Verified" badge.
- **Common failure:** A protection rule was configured but not saved (Common Error #18).
- **Recovery:** Re-open Settings → Branches, re-check every row against the Task 12 table, save again, re-test.

### ✓ Performance

- **What to verify:** Not applicable at this milestone's scale (§10).
- **Expected result:** Repository clone completes in well under a minute on a normal connection.
- **How to verify:** Time a fresh clone: `time git clone git@github.com:<user>/cjp.git /tmp/cjp-perf-test && rm -rf /tmp/cjp-perf-test`.
- **Common failure:** An accidentally-committed large binary bloats clone time.
- **Recovery:** See Common Error #7/#29 patterns — identify and remove via `git rm --cached`, or in the worst case (already deeply embedded in history) plan a history-rewrite in a dedicated future task, not casually mid-milestone.

### ✓ Logs

- **What to verify:** Not applicable — no running application exists yet to produce logs.
- **Expected result:** N/A.
- **How to verify:** N/A.
- **Common failure:** N/A.
- **Recovery:** N/A.

### ✓ Console

- **What to verify:** Not applicable — no browser-facing client exists yet.
- **Expected result:** N/A.
- **How to verify:** N/A.
- **Common failure:** N/A.
- **Recovery:** N/A.

### ✓ Browser

- **What to verify:** GitHub web UI reflects local state correctly.
- **Expected result:** Repository page, Branches settings, Code security settings, Releases page, Milestones/Labels/Projects all show the state configured in Tasks 4, 12, 14, 15, 17.
- **How to verify:** Manually click through each page listed.
- **Common failure:** A local push succeeded but the corresponding GitHub-side configuration (protection rule, label, milestone) was never actually saved through the web UI.
- **Recovery:** Re-apply the specific web UI step from the relevant task.

### ✓ Build

- **What to verify:** Not applicable — no build system exists yet at this milestone's scope.
- **Expected result:** N/A.
- **How to verify:** N/A.
- **Common failure:** N/A.
- **Recovery:** N/A.

### ✓ Runtime

- **What to verify:** Not applicable — no runtime application exists yet.
- **Expected result:** N/A.
- **How to verify:** N/A.
- **Common failure:** N/A.
- **Recovery:** N/A.

### ✓ Warnings

- **What to verify:** No warnings surfaced during any git/GitHub operation in this milestone went uninvestigated.
- **Expected result:** No unexplained warning text in any command output captured during Tasks 1–20.
- **How to verify:** Review terminal scrollback / re-run key commands and read output fully, not just the final line.
- **Common failure:** A Dependabot config validation warning (Common Error #26) was seen and correctly dismissed as expected/deferred — confirm it was actually understood, not just ignored.
- **Recovery:** Re-read Common Error #26's explanation; if any other warning appeared and wasn't accounted for, diagnose it individually before proceeding.

### ✓ Errors

- **What to verify:** No unresolved error state remains anywhere in the repository or GitHub configuration.
- **Expected result:** `git status` clean; no open, unresolved "failed" states on GitHub Actions (if any exist yet), branch protection, or security settings pages.
- **How to verify:** `git status`; visually scan every GitHub settings page touched in this milestone.
- **Common failure:** A leftover test artifact (e.g., `test-secret.txt` from Task 15) not actually removed.
- **Recovery:** `git status` will reveal it; remove and commit the removal.

### ✓ Linting

- **What to verify:** Not applicable — no linter is configured yet at this milestone's scope (deferred to Milestone 1's tooling setup).
- **Expected result:** N/A.
- **How to verify:** N/A.
- **Common failure:** N/A.
- **Recovery:** N/A.

### ✓ Formatting

- **What to verify:** `.editorconfig` is present and consistent; Markdown files use consistent formatting (headings, tables).
- **Expected result:** `.editorconfig` matches Task 8's content; all `docs/*.md` files render correctly as Markdown (no broken table syntax, no unclosed code fences).
- **How to verify:** Open each file in VS Code's Markdown preview.
- **Common failure:** An unclosed triple-backtick code fence breaks rendering for the remainder of a file.
- **Recovery:** Count fences (`grep -c '\`\`\`' <file>` should be even), fix the unmatched one, commit.

### ✓ Documentation

- **What to verify:** All items in §12 are satisfied; all cross-references resolve.
- **Expected result:** No broken links found in the Task 20 grep/manual click-through.
- **How to verify:** Re-run Task 20's verification steps.
- **Common failure:** A relative link still points at the pre-move root-level path.
- **Recovery:** Fix the link, commit as `docs: fix broken cross-reference`.

### ✓ Version Control

- **What to verify:** The full Definition of Done (§19) passes in its entirety.
- **Expected result:** Every checkbox in §19 is checked and independently verified (not assumed).
- **How to verify:** Walk the list top to bottom, executing the referenced command/check for each line.
- **Common failure:** A box was checked based on memory ("I did that earlier") rather than re-verified now.
- **Recovery:** Re-run the actual verification command for any box you can't currently prove is true.

### ✓ Backup

- **What to verify:** Mirror clone and bundle backups exist and were restore-tested.
- **Expected result:** Task 18's verification (restore into `/tmp`, compare `git log`) was actually performed, not skipped.
- **How to verify:** Re-run the Task 18 restoration test if any doubt remains.
- **Common failure:** Backup files were created but never actually restore-tested, so a corrupt/incomplete backup would go unnoticed until a real disaster.
- **Recovery:** Perform the restore test now; if it fails, recreate the mirror/bundle from a known-good current state.

### ✓ Deployment Readiness

- **What to verify:** Not applicable in the "ship a build" sense — this milestone's "deployment readiness" is specifically **Git/GitHub readiness to support all future deployment work**.
- **Expected result:** Branch strategy, release/hotfix flows, tagging, and CI-gating hooks (branch protection's "require status checks," ready to bind to Milestone 1's future `ci.yml`) are all correctly in place per §5.2, §13.4, §14.2–14.3 of `GitVersionControlGuide.md`, as implemented in Tasks 9–17.
- **How to verify:** Confirm branch protection's "Require status checks to pass" is enabled (Task 12) even though no checks exist yet to require — this is the forward-compatible hook that Milestone 1's CI will attach to without any further Git-side configuration change.
- **Common failure:** Assuming "no CI yet" means this checkbox can be skipped — it should be enabled now precisely so nothing needs to be revisited later.
- **Recovery:** Enable the setting if it was skipped; no other action needed until CI itself exists.

---

## ✅ Milestone Sign-Off

**This milestone is COMPLETE only when:**
1. Every checkbox in §15 Verification Checklist is checked.
2. Every checkbox in §19 Definition of Done is checked.
3. Every item in the FINAL AUTOMATED VERIFICATION section above shows its expected result.
4. The Final Completion Report (§21) has been filled in and committed.

**If any single item fails, the milestone is NOT complete — fix it, re-verify only that item, and continue. Do not mark this milestone done with any outstanding failure, however minor it seems.**

**End of Document.**
