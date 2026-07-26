# DevelopmentEnvironmentSetup.md
# CJP — Development Environment Setup Guide

**Version:** 1.0
**Audience:** New and existing developers on the CJP project
**Assumes:** A fresh macOS Monterey (12.x) installation, no developer tools installed
**Companion Document:** [GameDesign.md](GameDesign.md)

---

## How to Use This Guide

Follow the sections **in order**. Each section builds on the previous one — Section 3 (Installation Order) is the master checklist; Sections 4 onward explain each step in depth. Do not skip verification commands; they exist because silent failures in toolchain setup cause hours of confusion later.

---

## Table of Contents

1. System Requirements
2. Software Checklist
3. Installation Order
4. Installation Commands
5. VS Code Setup
6. Required VS Code Extensions
7. Git Configuration
8. Node.js Setup
9. Phaser Setup
10. Backend Setup
11. Supabase Setup
12. Environment Variables
13. Folder Structure
14. Developer Workflow
15. Debugging Setup
16. Security
17. Backup Strategy
18. Common Errors
19. Verification Checklist
20. Definition of Done

---

## 1. System Requirements

### 1.1 Minimum Requirements

| Component | Minimum |
|---|---|
| CPU | Apple M1 or Intel Core i5 (8th gen+) |
| RAM | 8 GB |
| Storage | 20 GB free (SSD) |
| Internet | 10 Mbps broadband (for npm installs, Supabase, GitHub, Docker pulls) |
| Graphics | Integrated GPU with WebGL 1.0 support (any Mac from 2018+) |
| Display | 1280x800 |
| OS | macOS Monterey 12.0+ |

### 1.2 Recommended Requirements

| Component | Recommended |
|---|---|
| CPU | Apple M2/M3 or Intel Core i7+ |
| RAM | 16 GB+ |
| Storage | 50 GB+ free (SSD), for asset libraries, Docker images, node_modules caches, and audio/video source files |
| Internet | 50 Mbps+ (for Supabase CLI, Docker image pulls, asset syncing) |
| Graphics | Apple Silicon integrated GPU or discrete GPU with WebGL 2.0 |
| Display | 1920x1080 or higher, ideally a second monitor (code + browser DevTools side-by-side) |
| OS | macOS Sonoma 14.x or later (Monterey supported, but newer is preferred for tooling compatibility) |

### 1.3 Why These Matter

- **RAM:** Chrome DevTools + VS Code + Node server + Supabase local stack (Docker) running simultaneously is memory-heavy; 8 GB is workable but tight — expect swapping under Recommended-tier workloads (Docker-based local Supabase).
- **Storage:** `node_modules` folders for client + server, Docker images for local Supabase, and raw art/audio source files (PNGs, WAVs, Aseprite files) accumulate quickly.
- **Graphics/WebGL:** Phaser 3 uses WebGL by default (falling back to Canvas) — any Mac capable of running Monterey supports this, but discrete/dedicated GPUs render the crowd-simulation VFX layers more smoothly during development testing.

---

## 2. Software Checklist

Print this or keep it open in a second window. Check each box as you complete Section 3–4.

| # | Tool | Required? | Purpose |
|---|---|---|---|
| 1 | Homebrew | Required | macOS package manager, installs everything else |
| 2 | Git | Required | Version control |
| 3 | Node.js LTS | Required | JavaScript runtime for client build tools + Express server |
| 4 | npm | Required (bundled with Node) | Package manager for JS dependencies |
| 5 | Visual Studio Code | Required | Primary IDE |
| 6 | Google Chrome | Required | Primary dev/debug browser (best DevTools + WebGL profiling) |
| 7 | Firefox | Required | Cross-browser testing |
| 8 | GitHub Desktop | Optional | GUI alternative to git CLI |
| 9 | Postman | Required | REST API testing against the Express backend |
| 10 | Supabase CLI | Required | Local Supabase stack, migrations, type generation |
| 11 | ImageMagick | Required | Batch sprite/asset processing (resize, convert, atlas prep) |
| 12 | FFmpeg | Required | Audio/video conversion (OGG/MP3 encoding, video capture processing) |
| 13 | Aseprite (or free alternative) | Required | Pixel-art sprite creation/animation |
| 14 | Tiled Map Editor | Required | Tilemap authoring for Phaser (Circle Maidan district map) |
| 15 | Audacity | Required | SFX/voice editing |
| 16 | OBS Studio | Optional | Screen capture for QA bug reports, trailers |
| 17 | Discord | Optional | Team communication |
| 18 | Draw.io (desktop or VS Code extension) | Optional | Architecture/flow diagrams |
| 19 | Markdown Editor (VS Code built-in + extension) | Required | Editing GDD/docs |

---

## 3. Installation Order

Follow this exact sequence. Arrows indicate hard dependencies (the item above must succeed before moving to the item below).

```
 1. Install Xcode Command Line Tools
        ↓
 2. Install Homebrew
        ↓
 3. Install Git
        ↓
 4. Configure Git (identity, SSH keys)
        ↓
 5. Install Node.js LTS (via Homebrew or nvm)
        ↓
 6. Verify npm
        ↓
 7. Install Visual Studio Code
        ↓
 8. Install VS Code Extensions
        ↓
 9. Install Google Chrome
        ↓
10. Install Firefox
        ↓
11. Install GitHub Desktop (optional)
        ↓
12. Install Postman
        ↓
13. Install Docker Desktop (required for local Supabase stack)
        ↓
14. Install Supabase CLI
        ↓
15. Install ImageMagick
        ↓
16. Install FFmpeg
        ↓
17. Install Aseprite (or free alternative: LibreSprite/Piskel)
        ↓
18. Install Tiled Map Editor
        ↓
19. Install Audacity
        ↓
20. Install OBS Studio (optional)
        ↓
21. Install Discord (optional)
        ↓
22. Clone the CJP repository
        ↓
23. Install project dependencies (npm install, client + server)
        ↓
24. Create local .env files
        ↓
25. Initialize Supabase project (local link + migrations)
        ↓
26. Run verification checklist (Section 19)
```

---

## 4. Installation Commands

Open **Terminal** (`Cmd+Space` → type "Terminal" → Enter). Run each command in order. Every command below includes an explanation of what it does and why.

### 4.1 Xcode Command Line Tools

```bash
xcode-select --install
```
**What it does:** Installs Apple's compiler toolchain (Clang, Git's underlying binary, make) required by Homebrew and many npm native modules.
**Why first:** Homebrew itself depends on these tools being present; skipping this causes Homebrew's install script to fail.

A dialog will pop up — click **Install** and accept the license. Wait for it to finish (5-15 minutes depending on connection).

### 4.2 Homebrew

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```
**What it does:** Downloads and runs Homebrew's official installer script.
**Why:** Homebrew is the standard macOS package manager; nearly every tool in this guide (Git, Node, ImageMagick, FFmpeg, Tiled, Audacity, Supabase CLI) can be installed and kept updated through it.

After installation, add Homebrew to your shell PATH (the installer prints the exact command for your Mac — for Apple Silicon Macs it is typically):

```bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

Verify:
```bash
brew --version
```
**Expected output:** `Homebrew 4.x.x`

### 4.3 Git

```bash
brew install git
```
**What it does:** Installs the latest Git via Homebrew (macOS ships an older Apple-maintained Git by default; Homebrew's version stays current).

Verify:
```bash
git --version
```
**Expected output:** `git version 2.4x.x`

### 4.4 Node.js LTS

We recommend **nvm** (Node Version Manager) over a direct Homebrew install, because it lets the team pin an exact Node version per project and switch versions without conflicts.

```bash
brew install nvm
mkdir ~/.nvm
```

Add to `~/.zshrc`:
```bash
export NVM_DIR="$HOME/.nvm"
[ -s "/opt/homebrew/opt/nvm/nvm.sh" ] && \. "/opt/homebrew/opt/nvm/nvm.sh"
```

Reload your shell, then install Node LTS:
```bash
source ~/.zshrc
nvm install --lts
nvm use --lts
nvm alias default 'lts/*'
```
**What this does:** Installs the current Node.js Long-Term-Support release, activates it in this shell, and sets it as the default for all future terminal sessions.

### 4.5 Verify Node & npm

```bash
node -v
npm -v
```
**Expected output:** `v20.x.x` (or current LTS) and `10.x.x`.
**Why verify:** npm is bundled with Node — if `node -v` works but `npm -v` fails, your PATH is misconfigured (see Section 18, Error #7).

### 4.6 Visual Studio Code

```bash
brew install --cask visual-studio-code
```
Verify by launching VS Code from Spotlight, or:
```bash
code --version
```
If `code` is not recognized, open VS Code → `Cmd+Shift+P` → type "Shell Command: Install 'code' command in PATH" → Enter.

### 4.7 Google Chrome & Firefox

```bash
brew install --cask google-chrome
brew install --cask firefox
```
**Why both:** Chrome has the best WebGL/Phaser debugging and Performance profiling tools; Firefox is used for cross-browser regression testing before each release.

### 4.8 GitHub Desktop (Optional)

```bash
brew install --cask github-desktop
```

### 4.9 Postman

```bash
brew install --cask postman
```
**Why:** Used to manually exercise every Express route in Section 38 of the GDD (`/api/v1/auth/login`, `/api/v1/missions/:id/complete`, etc.) before wiring up client code.

### 4.10 Docker Desktop

```bash
brew install --cask docker
```
Launch Docker Desktop once from Applications and let it finish its first-time setup (it will ask for your macOS password to install its privileged helper).
**Why required:** The Supabase CLI runs a local Postgres + Auth + Storage stack inside Docker containers for local development, mirroring production without touching your real Supabase project.

### 4.11 Supabase CLI

```bash
brew install supabase/tap/supabase
```
Verify:
```bash
supabase --version
```

### 4.12 ImageMagick

```bash
brew install imagemagick
```
**Why:** Batch-converts and resizes sprite sheets, generates texture atlases, and validates PNG dimensions/power-of-two sizing for Phaser texture packing.

Verify:
```bash
magick --version
```

### 4.13 FFmpeg

```bash
brew install ffmpeg
```
**Why:** Converts source WAV recordings into the OGG Vorbis/MP3 pair required by the Audio Design spec (Section 32 of the GDD), and processes OBS screen recordings for bug reports/trailers.

Verify:
```bash
ffmpeg -version
```

### 4.14 Aseprite (or Free Alternative)

Aseprite is paid (one-time fee, ~$20) but is the industry-standard pixel-art/animation tool and worth the cost for the "modern pixel art" style specified in the GDD.

```bash
brew install --cask aseprite
```

**Free alternatives** (if budget is a blocker):
```bash
brew install --cask libresprite
```
or use **Piskel** (browser-based, no install: https://www.piskelapp.com).

### 4.15 Tiled Map Editor

```bash
brew install --cask tiled
```
**Why:** Authors the Circle Maidan tilemap (zones, collision layers, spawn points) referenced by `map_id` in the mission schema (GDD Section 17).

### 4.16 Audacity

```bash
brew install --cask audacity
```
**Why:** Records and edits voice-over lines, trims/normalizes SFX before FFmpeg encoding.

### 4.17 OBS Studio (Optional)

```bash
brew install --cask obs
```

### 4.18 Discord (Optional)

```bash
brew install --cask discord
```

### 4.19 One-Shot Install Script (Optional Convenience)

For a fresh machine, the following single script installs everything above after Xcode CLT + Homebrew are done:

```bash
brew install git nvm imagemagick ffmpeg supabase/tap/supabase
brew install --cask visual-studio-code google-chrome firefox github-desktop \
  postman docker aseprite tiled audacity obs discord
```

---

## 5. VS Code Setup

### 5.1 Workspace Creation

1. Create (or clone — see Section 7) the project root folder, e.g. `~/Developer/cjp`.
2. In VS Code: **File → Open Folder…** → select `~/Developer/cjp`.
3. **File → Save Workspace As…** → save as `cjp.code-workspace` in the project root. This lets you store workspace-specific settings and multi-root folders (useful later if `client/` and `server/` are opened as separate roots).

### 5.2 Opening the Project

Always open the **repository root** (`cjp/`), not a subfolder, so the integrated terminal, Git panel, and search operate across both `client/` and `server/` simultaneously.

### 5.3 Workspace Settings

Create `.vscode/settings.json` in the project root:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "files.autoSave": "onFocusChange",
  "files.exclude": {
    "**/node_modules": true,
    "**/.DS_Store": true
  },
  "search.exclude": {
    "**/node_modules": true,
    "**/dist": true,
    "**/build": true
  },
  "editor.tabSize": 2,
  "editor.rulers": [100]
}
```

### 5.4 Auto Save

Set via the JSON above (`files.autoSave: onFocusChange`), or manually: **File menu → Auto Save** (checkbox toggle). This ensures unsaved changes are written the moment you switch to the terminal or browser to test, preventing "why isn't my change showing up" confusion.

### 5.5 File Explorer

Left sidebar (`Cmd+Shift+E`). Familiarize yourself with right-click → **New File/Folder**, **Reveal in Finder**, and drag-to-reorder. Pin frequently-edited files by right-clicking their tab → **Pin**.

### 5.6 Integrated Terminal

Open with `` Ctrl+` ``. You can split terminals (client dev server in one pane, backend server in another) via the split-terminal icon. Recommended layout for daily work: 2 terminal panes — one running `npm run dev` in `client/`, one running `npm run dev` in `server/`.

### 5.7 Git Integration

Source Control panel: `Cmd+Shift+G`. Shows staged/unstaged changes, lets you stage hunks, write commit messages, and push/pull without leaving VS Code. Install **GitLens** (Section 6) to extend this with blame annotations and history.

### 5.8 Debug Console

`Cmd+Shift+Y` or the Run and Debug icon in the sidebar. Used with the launch configurations described in Section 15 to set breakpoints in both client (Chrome debugger) and server (Node debugger) code.

### 5.9 Problems Panel

`Cmd+Shift+M`. Aggregates all ESLint errors/warnings and TypeScript/JS diagnostics across the whole workspace — check this before every commit.

### 5.10 Extensions Panel

`Cmd+Shift+X`. Search and install extensions from Section 6. Extensions can be marked "Enabled" globally or per-workspace via **Enable (Workspace)**.

---

## 6. Required VS Code Extensions

| Extension | Publisher | Why It's Needed |
|---|---|---|
| **ESLint** | Microsoft | Lints JavaScript against the project's `.eslintrc` rules in real time, catching bugs (unused vars, undefined references) before runtime. |
| **Prettier - Code formatter** | Prettier | Enforces one consistent code style automatically on save, eliminating formatting debates in code review. |
| **GitLens** | GitKraken | Adds inline blame annotations, commit history exploration, and visual diff tools directly in the editor gutter. |
| **Error Lens** | Alexander | Surfaces ESLint/diagnostic errors inline at the end of the offending line instead of only in the Problems panel — faster to spot. |
| **Markdown All in One** | Yu Zhang | Table formatting, TOC generation, and live preview for GDD.md/docs authoring. |
| **Thunder Client** | Ranga Vadhineni | Lightweight in-editor REST client (Postman alternative) for quick API endpoint checks without leaving VS Code. |
| **Path Intellisense** | Christian Kohler | Autocompletes file paths in `import`/`require` statements, preventing typo'd relative paths. |
| **Material Icon Theme** | Philipp Kief | File-type icons in the Explorer, making it faster to visually scan the `client/src` and `server/src` trees. |
| **Live Server** | Ritwick Dey | Quick static-file preview server, useful for isolated HTML/asset testing outside the main Vite dev server. |
| **REST Client** | Huachao Mao | Alternative to Thunder Client — lets API requests be written and version-controlled as `.http` files in the repo. |
| **EditorConfig for VS Code** | EditorConfig | Respects the repo's `.editorconfig` (indent size, line endings) so contributors on different OSes produce consistent whitespace. |
| **Better Comments** | Aaron Bond | Color-codes `// TODO`, `// FIXME`, `// !` comments for faster visual triage in a large simulation codebase. |
| **Code Spell Checker** | Street Side Software | Catches typos in variable names, strings, and documentation (especially important for narrative/UI copy in the GDD). |
| **TODO Highlight** | Wayou Liu | Highlights and lists all `TODO`/`FIXME` markers across the workspace in one panel. |
| **Draw.io Integration** | Henning Dieterichs | Edit `.drawio`/`.dio` architecture diagrams directly inside VS Code without opening a browser tab. |
| **GitHub Pull Requests** | GitHub | Review, comment on, and merge PRs against the CJP GitHub repo without leaving the editor. |

**Bulk install via CLI** (after `code` command is on PATH per Section 4.6):

```bash
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension eamodio.gitlens
code --install-extension usernamehw.errorlens
code --install-extension yzhang.markdown-all-in-one
code --install-extension rangav.vscode-thunder-client
code --install-extension christian-kohler.path-intellisense
code --install-extension pkief.material-icon-theme
code --install-extension ritwickdey.liveserver
code --install-extension humao.rest-client
code --install-extension editorconfig.editorconfig
code --install-extension aaron-bond.better-comments
code --install-extension streetsidesoftware.code-spell-checker
code --install-extension wayou.vscode-todo-highlight
code --install-extension hediet.vscode-drawio
code --install-extension github.vscode-pull-request-github
```

---

## 7. Git Configuration

### 7.1 Global Identity

```bash
git config --global user.name "Your Name"
git config --global user.email "sachitreddy.7@gmail.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
```
**Why:** Every commit is stamped with this identity; using the same email as your GitHub account ensures commits link to your GitHub profile.

### 7.2 SSH Keys

```bash
ssh-keygen -t ed25519 -C "sachitreddy.7@gmail.com"
```
Press Enter to accept the default file location, optionally set a passphrase. Then:
```bash
eval "$(ssh-agent -s)"
ssh-add --apple-use-keychain ~/.ssh/id_ed25519
pbcopy < ~/.ssh/id_ed25519.pub
```
The public key is now on your clipboard. Go to **GitHub → Settings → SSH and GPG keys → New SSH key** and paste it.

Verify the connection:
```bash
ssh -T git@github.com
```
**Expected output:** `Hi <username>! You've successfully authenticated...`

### 7.3 GitHub Login

If using GitHub Desktop instead of SSH, sign in via **GitHub Desktop → Preferences → Accounts → Sign In** (uses browser OAuth, no key management needed).

### 7.4 Repository Creation

On GitHub: **New repository** → name `cjp` → private (recommended during development) → do **not** initialize with a README (we'll push our own from Section 13's structure).

Clone locally:
```bash
mkdir -p ~/Developer
cd ~/Developer
git clone git@github.com:<your-org>/cjp.git
cd cjp
```

### 7.5 Branch Naming Convention

| Branch Type | Pattern | Example |
|---|---|---|
| Main/production | `main` | `main` |
| Feature | `feature/<short-description>` | `feature/crowd-simulation-v1` |
| Bug fix | `fix/<short-description>` | `fix/leaderboard-pagination` |
| Chore/tooling | `chore/<short-description>` | `chore/eslint-config` |
| Release | `release/<version>` | `release/1.0.0` |

### 7.6 Commit Message Standard

Follow **Conventional Commits**:

```
<type>(<scope>): <short summary>

<optional body explaining why, not what>
```

| Type | Use For |
|---|---|
| `feat` | New feature (e.g., `feat(hud): add objective panel`) |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test` | Adding/updating tests |
| `chore` | Tooling, dependencies, build config |

### 7.7 .gitignore

Create `.gitignore` at the repo root:

```gitignore
# Dependencies
node_modules/
.pnp
.pnp.js

# Build output
dist/
build/
client/dist/
server/dist/

# Environment
.env
.env.local
.env.*.local
!.env.example

# Supabase
.supabase/
supabase/.branches/
supabase/.temp/

# Logs
npm-debug.log*
*.log

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/*
!.vscode/settings.json
!.vscode/extensions.json
.idea/

# Testing
coverage/

# Electron build artifacts
release/
out/
```

### 7.8 README.md

Every repo requires a root `README.md` covering: project description, tech stack, setup instructions (linking to this document), how to run client/server, how to run tests, and license. Keep it short — this document is the deep-dive; the README is the front door.

---

## 8. Node.js Setup

### 8.1 Node Version

The project pins its Node version via a `.nvmrc` file at the repo root:

```
20
```

Anyone cloning the repo runs `nvm use` in the root to automatically switch to the correct version.

### 8.2 npm

npm ships with Node — no separate install. Check for updates periodically:
```bash
npm install -g npm@latest
```

### 8.3 npx

`npx` (bundled with npm 5.2+) runs a package's binary without a permanent global install — used for one-off scaffolding commands (e.g., `npx create-vite@latest`). No separate installation needed.

### 8.4 package.json

The repo is a monorepo using **npm workspaces**. Root `package.json`:

```json
{
  "name": "cjp",
  "private": true,
  "workspaces": ["client", "server"],
  "scripts": {
    "dev:client": "npm run dev --workspace=client",
    "dev:server": "npm run dev --workspace=server",
    "lint": "npm run lint --workspaces --if-present",
    "test": "npm run test --workspaces --if-present"
  }
}
```

Each workspace (`client/package.json`, `server/package.json`) declares its own dependencies and scripts, but a single `npm install` at the root installs everything for both.

### 8.5 package-lock.json

**Never delete or `.gitignore` this file.** It pins exact dependency versions across every contributor's machine and CI. Commit it whenever `package.json` changes. If it becomes corrupted or conflicted during a merge, resolve by running `npm install` again and committing the regenerated file rather than hand-editing it.

### 8.6 Global Packages

Keep global npm packages to an absolute minimum (they don't get version-locked per project and cause "works on my machine" bugs). The only recommended global installs are CLIs used outside any single project:

```bash
npm install -g supabase   # alternative to the Homebrew tap, pick one
```

### 8.7 Local (Project) Packages

Everything else — Phaser, Express, ESLint, Prettier, testing libraries — is installed **locally** per workspace:

```bash
cd client && npm install
cd ../server && npm install
```

Or from the root, thanks to workspaces:
```bash
npm install
```

---

## 9. Phaser Setup

### 9.1 Installing Phaser

From the `client/` workspace:
```bash
cd client
npm install phaser
```

### 9.2 Creating the Project (Scaffold)

We use **Vite** as the client build tool/dev server for fast HMR (Hot Module Replacement) during development:

```bash
npm create vite@latest client -- --template vanilla
cd client
npm install
npm install phaser
```

(If `client/` already exists from cloning the repo, skip the scaffold step and just run `npm install`.)

### 9.3 Folder Structure (Client)

See Section 13 for the full repository tree; the client-specific layout matches `GameDesign.md` Section 39 exactly (`src/scenes`, `src/entities`, `src/systems`, `src/ui`, `src/data`, `src/api`, `src/utils`, plus `assets/`).

### 9.4 Running Locally

```bash
cd client
npm run dev
```
Vite starts a local dev server (default `http://localhost:5173`) with hot-reload — editing any `.js` file in `src/` reflects in the browser within milliseconds without a full page reload where possible.

### 9.5 Development Server

The Vite dev server proxies API calls to the Express backend during development. Add to `client/vite.config.js`:

```js
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
});
```

This lets client code call `fetch('/api/v1/profile')` without hardcoding `http://localhost:3000`, matching how the production build will call the same relative path behind a reverse proxy.

### 9.6 Testing

```bash
cd client
npm install --save-dev vitest
npm run test
```
Vitest is Vite-native and shares the same config/transform pipeline, so tests run against the exact same module resolution as the dev server.

---

## 10. Backend Setup

### 10.1 Express

```bash
cd server
npm init -y
npm install express
```

### 10.2 dotenv

```bash
npm install dotenv
```
**Why:** Loads `.env` (Section 12) into `process.env` at startup so secrets/config never get hardcoded into source files.

`server/src/index.js` (conceptually — no gameplay code, just the loading pattern):
```js
import 'dotenv/config';
```

### 10.3 CORS

```bash
npm install cors
```
**Why:** The Vite dev server (port 5173) and Express server (port 3000) run on different origins during local development; CORS middleware explicitly allows the client origin to call the API without browser same-origin blocking.

### 10.4 Helmet

```bash
npm install helmet
```
**Why:** Sets secure HTTP headers by default (blocks MIME-sniffing, disables `X-Powered-By` fingerprinting, enforces basic XSS protections) — a baseline hardening step for any Express API.

### 10.5 Morgan

```bash
npm install morgan
```
**Why:** HTTP request logger middleware — prints method/route/status/response-time for every request to the terminal, essential for debugging API calls during development.

### 10.6 Nodemon

```bash
npm install --save-dev nodemon
```
**Why:** Watches server files and auto-restarts the Node process on save, mirroring the client's Vite hot-reload experience.

Add to `server/package.json`:
```json
{
  "scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js"
  }
}
```

### 10.7 Folder Structure (Server)

Matches `GameDesign.md` Section 39: `src/routes`, `src/controllers`, `src/services`, `src/middleware`, `src/config`, `src/utils`, plus `tests/`. See Section 13 below for the complete tree.

---

## 11. Supabase Setup

### 11.1 Create Account

Go to https://supabase.com → **Start your project** → sign up with GitHub (recommended, matches the repo's auth identity).

### 11.2 Create Project

Dashboard → **New Project** →
- **Name:** `cjp-dev` (create a separate `cjp-prod` later for release)
- **Database Password:** generate a strong password, store it in a password manager (never in Slack/Discord/plaintext notes)
- **Region:** choose the region closest to your primary player base/latency target
- Click **Create new project** and wait ~2 minutes for provisioning.

### 11.3 API Keys

Dashboard → **Project Settings → API**. You will see:

| Key | Purpose | Where Used |
|---|---|---|
| `Project URL` | Base URL for all Supabase calls | Client + Server `.env` |
| `anon` public key | Safe for client-side use; respects RLS | Client `.env` |
| `service_role` key | Bypasses RLS — full admin access | **Server-only** `.env`, never shipped to client |

**Never expose the `service_role` key in client code or a public repo.**

### 11.4 Database URL

Dashboard → **Project Settings → Database → Connection string**. Used by the Supabase CLI and any direct `pg`/migration tooling on the server.

### 11.5 Environment Variables

See Section 12 for the full `.env.example` and explanations.

### 11.6 Dashboard Overview

- **Table Editor:** view/edit rows directly (useful for manually inspecting `mission_progress`, `leaderboard_entries` during development).
- **SQL Editor:** run ad-hoc queries and paste migration SQL for quick testing before committing it as a migration file.
- **Authentication:** manage users, configure email templates, view sign-up logs.
- **Storage:** buckets for save-game blobs, avatars, replay data (per GDD Section 40).
- **Database → Roles/Policies:** review and test RLS policies visually.
- **Logs:** real-time Postgres and Auth logs — first place to check when an API call unexpectedly fails.

### 11.7 CLI Installation & Project Link

Already installed in Section 4.11. Now link it to your project:

```bash
cd ~/Developer/cjp
supabase login
supabase init
supabase link --project-ref <your-project-ref>
```

`<your-project-ref>` is found in the dashboard URL (`https://app.supabase.com/project/<ref>`).

Start the local Supabase stack (Docker-backed) for offline development:
```bash
supabase start
```
This spins up local Postgres, Auth, Storage, and Studio containers, printing local connection URLs/keys to use in your `.env` while developing offline from the hosted project.

Apply migrations (see `database/migrations/` from GDD Section 39):
```bash
supabase db push
```

---

## 12. Environment Variables

Create `server/.env.example` (committed to the repo) and each developer copies it to `server/.env` (gitignored, never committed) with real values. Do the same for `client/.env.example` → `client/.env`.

### 12.1 `server/.env.example`

```dotenv
# --- Server ---
PORT=3000
NODE_ENV=development

# --- Supabase ---
SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
DATABASE_URL=postgresql://postgres:password@db.xxxxxxxxxxxx.supabase.co:5432/postgres

# --- Auth / JWT ---
JWT_SECRET=your-local-jwt-signing-secret

# --- CORS ---
CLIENT_ORIGIN=http://localhost:5173

# --- Rate Limiting ---
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100
```

### 12.2 `client/.env.example`

```dotenv
# --- API ---
VITE_API_BASE_URL=http://localhost:3000/api/v1

# --- Supabase (client-safe keys only) ---
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### 12.3 Variable Explanations

| Variable | Explanation |
|---|---|
| `PORT` | Port the Express server listens on locally. |
| `NODE_ENV` | `development`/`production`; toggles verbose logging, error stack traces, and CORS strictness. |
| `SUPABASE_URL` | Base REST/Auth/Storage endpoint for your Supabase project. |
| `SUPABASE_ANON_KEY` | Public key respecting RLS — safe in client bundles. |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin key bypassing RLS — **server-only**, used for privileged operations like validated reward-granting. |
| `DATABASE_URL` | Direct Postgres connection string, used by migration tooling. |
| `JWT_SECRET` | Used only if the server independently verifies/issues any custom tokens; Supabase-issued session JWTs are verified against Supabase's public signing keys, not this secret. |
| `CLIENT_ORIGIN` | Allowed origin for the CORS middleware (Section 10.3). |
| `RATE_LIMIT_WINDOW_MS` / `RATE_LIMIT_MAX_REQUESTS` | Configures the anti-cheat/anti-abuse rate limiter (GDD Section 41.8). |
| `VITE_API_BASE_URL` | Base URL the client's `apiClient.js` prepends to every request. |
| `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` | Client-safe Supabase credentials for direct Auth SDK calls (sign-up/sign-in flows). |

**Rule of thumb:** Any variable prefixed `VITE_` is bundled into the public client JavaScript and downloadable by anyone — never put a secret behind that prefix.

---

## 13. Folder Structure

This mirrors and extends `GameDesign.md` Section 39, now annotated with the tooling config files introduced in this guide:

```
cjp/
├── .vscode/
│   ├── settings.json
│   ├── extensions.json
│   └── launch.json
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── client/
│   ├── public/
│   ├── src/
│   │   ├── scenes/
│   │   ├── entities/
│   │   ├── systems/
│   │   ├── ui/
│   │   ├── data/
│   │   ├── api/
│   │   └── utils/
│   ├── assets/
│   │   ├── sprites/
│   │   ├── tilemaps/
│   │   ├── audio/
│   │   │   ├── music/
│   │   │   ├── sfx/
│   │   │   └── voice/
│   │   └── fonts/
│   ├── electron/
│   ├── .env.example
│   ├── .env                     (gitignored)
│   ├── vite.config.js
│   └── package.json
├── server/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── utils/
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   ├── .env.example
│   ├── .env                     (gitignored)
│   └── package.json
├── database/
│   ├── migrations/
│   └── seed/
├── docs/
│   ├── GameDesign.md
│   ├── DevelopmentEnvironmentSetup.md
│   ├── TechnicalDesign.md
│   └── ArtBible.md
├── scripts/
│   └── (asset pipeline / build helper scripts)
├── tests/
│   └── (cross-workspace e2e tests, if any)
├── .editorconfig
├── .gitignore
├── .nvmrc
├── README.md
├── LICENSE
└── package.json                 (workspace root)
```

---

## 14. Developer Workflow

### 14.1 Morning Startup

1. `cd ~/Developer/cjp`
2. `git pull origin main` — sync latest changes.
3. `nvm use` — ensure correct Node version is active.
4. `npm install` — pick up any new dependencies teammates added.
5. `supabase start` (if working with local Supabase stack).
6. Open VS Code: `code .`

### 14.2 Running Backend

```bash
npm run dev:server
```
Confirm the terminal prints `Server listening on port 3000` (or equivalent) with no error stack.

### 14.3 Running Frontend

In a second terminal pane:
```bash
npm run dev:client
```
Open `http://localhost:5173` in Chrome.

### 14.4 Checking Git Status

Before starting new work:
```bash
git status
git checkout -b feature/<short-description>
```

### 14.5 Testing

```bash
npm run test
```
Run this before every commit, not just before pushing — catching a broken test immediately is far cheaper than after 10 more commits are stacked on top.

### 14.6 Committing

```bash
git add <specific-files>
git commit -m "feat(scope): summary of the why"
```
Avoid `git add .` blindly — review `git status` first to avoid committing `.env`, build artifacts, or stray debug files.

### 14.7 Pushing

```bash
git push origin feature/<short-description>
```
Open a Pull Request on GitHub targeting `main`; request review per team convention.

### 14.8 Shutdown Checklist

- [ ] All work committed or explicitly stashed (`git stash` with a descriptive message if mid-task).
- [ ] `supabase stop` if running the local stack (frees Docker resources).
- [ ] No uncommitted `.env` changes accidentally staged.
- [ ] Note any blocking issues in the team's tracker/Discord before logging off.

---

## 15. Debugging Setup

### 15.1 Chrome DevTools

`Cmd+Option+I` in Chrome while the client is open. Key panels:
- **Console:** runtime errors, `console.log` output from game systems.
- **Sources:** set breakpoints directly in the served (or source-mapped) JS.
- **Application → Local Storage/IndexedDB:** inspect cached session tokens (never the raw JWT in production, but useful during local debugging).

### 15.2 VS Code Debugger (Client, via Chrome)

Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome against localhost",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/client/src"
    },
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Express Server",
      "program": "${workspaceFolder}/server/src/index.js",
      "envFile": "${workspaceFolder}/server/.env",
      "console": "integratedTerminal"
    }
  ]
}
```
This lets you set breakpoints in VS Code itself for **both** the Phaser client (via the Chrome debug adapter) and the Express server (via the native Node debug adapter) — press `F5` and pick the configuration.

### 15.3 Node Inspector (Server, standalone)

```bash
node --inspect src/index.js
```
Then open `chrome://inspect` in Chrome, click **Open dedicated DevTools for Node** — useful when you want Node debugging without going through VS Code.

### 15.4 Console Logs

Use structured, prefixed logs during development (e.g., `[CrowdSim]`, `[API]`) to make filtering the console easier; strip or gate verbose logs behind `NODE_ENV`/`import.meta.env.DEV` checks before merging.

### 15.5 Network Tab

Chrome DevTools → **Network**. Filter by `Fetch/XHR` to inspect every call to `/api/v1/*` — check status codes, request/response JSON bodies, and timing. Essential when a mission-completion reward doesn't appear to have been granted.

### 15.6 Performance Tab

Chrome DevTools → **Performance**. Record a session during a live mission to profile frame rate against the 60 FPS target (GDD Section 42) — look for long tasks in the crowd-simulation tick or excessive garbage collection from particle allocation.

---

## 16. Security

### 16.1 Never Commit Secrets

No API key, database password, or JWT secret should ever appear in a commit. If one is committed accidentally: rotate the credential immediately in the Supabase dashboard (do not just delete the commit — assume it's compromised the moment it's pushed, even to a private repo).

### 16.2 Git Ignore

Confirm `.env` is listed in `.gitignore` (Section 7.7) **before** the first `git add`. Run `git check-ignore -v server/.env` to confirm it's actually excluded.

### 16.3 API Keys

- `anon` key: safe client-side, but still respects RLS — treat it as "public but rate-limited," not "secret."
- `service_role` key: full database access, bypasses RLS. Lives only in `server/.env`, only loaded server-side, never logged, never sent in any API response.

### 16.4 Environment Variables

Use different Supabase projects (and therefore different `.env` values) for development, staging, and production — never point a local dev server at the production database.

### 16.5 HTTPS

Local development runs over plain HTTP (`localhost`) — acceptable, since traffic never leaves the machine. Production (Section 41 of the GDD) enforces HTTPS/TLS everywhere; test this via the deployed staging environment before release, not just locally.

### 16.6 JWT Storage

During local development, inspect but do not persist tokens insecurely — avoid adding debug code that writes the access token to `localStorage`, since that pattern can accidentally ship to production and increase XSS exposure (see GDD Section 41.3).

### 16.7 Password Security

Never build a custom password field/hashing path — Supabase Auth handles this entirely. If a feature ever seems to require the app to "see" a raw password, stop and re-read GDD Section 41.5; that requirement is almost certainly solvable through Supabase Auth's existing flows (password reset, email verification) instead.

---

## 17. Backup Strategy

| Layer | Method | Frequency |
|---|---|---|
| **Source Code** | GitHub (primary remote) | Every push |
| **Local Working Copy** | Time Machine to an external drive | Continuous/hourly (macOS default) |
| **Database** | Supabase automatic daily backups (Pro plan) + manual `supabase db dump` before risky migrations | Daily + pre-migration |
| **Cloud Storage Assets** | Supabase Storage has its own redundancy; additionally sync source art/audio files to a cloud drive (Google Drive/Dropbox) | Weekly |
| **Release Builds** | Tagged GitHub Releases with attached build artifacts | Every version bump |
| **Version Tags** | `git tag -a v1.0.0 -m "Milestone 30 launch candidate"` then `git push --tags` | Every milestone/release |

**Manual DB dump before a risky migration:**
```bash
supabase db dump -f backups/pre-migration-$(date +%Y%m%d).sql
```

---

## 18. Common Errors

| # | Error | Cause | Solution | Prevention |
|---|---|---|---|---|
| 1 | `xcrun: error: invalid active developer path` | Xcode CLT missing/corrupted | Re-run `xcode-select --install` | Always run CLT install first, on any macOS reinstall |
| 2 | `brew: command not found` | Homebrew not on PATH | Re-run `eval "$(/opt/homebrew/bin/brew shellenv)"`, check `~/.zprofile` | Follow Section 4.2 exactly; don't skip the PATH step |
| 3 | `Permission denied` on `brew install` | Homebrew directory owned by root (old manual installs) | `sudo chown -R $(whoami) /opt/homebrew` | Never `sudo brew install` |
| 4 | `git: command not found` after install | Shell session predates PATH update | Restart Terminal or `source ~/.zprofile` | Always open a new terminal tab after installs |
| 5 | `nvm: command not found` | `.zshrc` not sourced, or nvm script path wrong for chip architecture | Verify Intel vs Apple Silicon path (`/usr/local` vs `/opt/homebrew`) in the export line | Copy the exact path Homebrew prints after `brew install nvm` |
| 6 | `node -v` shows system Node instead of nvm's | Multiple Node installs conflict in PATH | Run `nvm use --lts` then `nvm alias default lts/*`; check `which node` | Only manage Node via nvm, never mix with a separate Homebrew `node` formula |
| 7 | `npm -v` fails but `node -v` works | Corrupted npm install bundled with Node | `nvm install --lts --reinstall-packages-from=current` | Avoid manually deleting files inside nvm's Node directories |
| 8 | `EACCES` permission errors on global npm install | npm's global prefix points to a root-owned system directory | Use nvm-managed Node (per-user directories) instead of system Node | Never `sudo npm install -g` |
| 9 | `code: command not found` | VS Code CLI shim not installed | Cmd+Shift+P → "Shell Command: Install 'code' command in PATH" | Do this immediately after first VS Code install |
| 10 | VS Code extensions not applying per-project | Installed to "User" scope only vs Workspace | Use **Enable (Workspace)** from the extension's gear menu | Check `.vscode/extensions.json` recommendations list is committed |
| 11 | ESLint shows no errors despite bad code | ESLint extension not detecting `.eslintrc` due to wrong working directory | Reopen VS Code at the repo **root**, not a subfolder | Always `Open Folder` on `cjp/`, never `client/` alone |
| 12 | Prettier and ESLint fight over formatting | Conflicting rules between the two configs | Install `eslint-config-prettier` to disable ESLint's stylistic rules | Set this up once in Milestone 1 tooling, not per-developer |
| 13 | `git push` rejected: "failed to push some refs" | Remote has commits you don't have locally | `git pull --rebase origin main` then push again | Pull before starting new work each morning (Section 14.1) |
| 14 | `Permission denied (publickey)` on git push | SSH key not added to GitHub, or wrong key loaded in agent | Re-run `ssh-add --apple-use-keychain ~/.ssh/id_ed25519`; verify key is in GitHub settings | Test with `ssh -T git@github.com` right after key setup |
| 15 | Merge conflict in `package-lock.json` | Two branches added different dependencies | Accept either version, then run `npm install` to regenerate correctly, commit the result | Don't hand-edit lockfiles |
| 16 | `npm install` fails with native module build errors (e.g., `node-gyp`) | Missing Xcode CLT or Python for native compilation | Confirm `xcode-select -p` returns a valid path; reinstall CLT if not | Do Section 4.1 before anything else, on every fresh machine |
| 17 | Port `3000` or `5173` already in use | A previous dev server process didn't exit cleanly | `lsof -i :3000` then `kill -9 <PID>` | Always stop servers with `Ctrl+C`, don't just close the terminal window |
| 18 | CORS error in browser console calling the API | `CLIENT_ORIGIN` env var mismatched with actual Vite port | Confirm `server/.env`'s `CLIENT_ORIGIN` matches `http://localhost:5173` exactly | Keep `.env.example` in sync whenever ports change |
| 19 | `.env` values not loading in server | `dotenv/config` imported after other modules already read `process.env` | Import `'dotenv/config'` as the very first line of the entry file | Never reorder the entrypoint's first import |
| 20 | `VITE_` variables `undefined` in client code | Missing `VITE_` prefix, or `.env` not restarted after edit | Rename var with `VITE_` prefix; restart `npm run dev` after any `.env` change | Vite only reads `.env` at server boot, not live |
| 21 | Supabase CLI: `Cannot find project ref` | `supabase link` never run, or run in wrong directory | Re-run `supabase link --project-ref <ref>` from repo root | Run `supabase init`+`link` once, immediately after cloning |
| 22 | `supabase start` hangs or fails | Docker Desktop not running | Launch Docker Desktop app first, wait for the whale icon to show "running" | Always start Docker Desktop before any `supabase` command |
| 23 | `supabase db push` fails with migration conflict | Local migration history diverged from remote | `supabase db pull` to sync, resolve conflicting migration files manually | Always pull before writing a new migration |
| 24 | RLS blocks all reads even for the owning user | Policy references wrong column name or missing `auth.uid()` cast | Re-check policy SQL against the exact column name in the table (Section 41.6 of GDD) | Test every new RLS policy immediately via the Supabase dashboard's "Run as user" feature |
| 25 | `service_role` key accidentally used in client code | Copy-paste from `server/.env.example` into `client/.env` | Remove immediately, rotate the key in the dashboard, replace with `anon` key | Keep the two `.env.example` files visually distinct and never copy across them |
| 26 | JWT `expired` errors shortly after login | Long-idle browser tab held an old access token | Implement/verify the refresh-token flow is actually firing | Test session length end-to-end, not just the happy path |
| 27 | ImageMagick `magick: command not found` | Old Homebrew formula installed only `convert`, not the `magick` v7 binary | `brew reinstall imagemagick` | Use `magick --version` to verify right after install |
| 28 | FFmpeg "Unknown encoder 'libvorbis'" | Homebrew FFmpeg built without the codec (rare, stripped-down cask) | `brew reinstall ffmpeg` (default formula includes it) | Verify with `ffmpeg -encoders | grep vorbis` after install |
| 29 | Aseprite won't launch — "unidentified developer" | macOS Gatekeeper blocking an unnotarized/cask build | System Settings → Privacy & Security → "Open Anyway" | Expected on first run of many casks; not a corruption |
| 30 | Tiled exports a `.tmx` but Phaser can't load it | Wrong export format — Phaser needs JSON, not XML/TMX | In Tiled: File → Export As → choose `.json` | Always export tilemaps as JSON for Phaser's Tilemap loader |
| 31 | Audacity exported WAV won't play in-browser | Browsers don't play raw WAV reliably at scale / wrong bit depth | Run through FFmpeg to OGG/MP3 per GDD Section 32 pipeline | Never ship raw Audacity WAV exports directly to `assets/audio` |
| 32 | Docker Desktop uses excessive disk space over time | Old unused images/volumes from prior `supabase start` runs accumulate | `docker system prune -a --volumes` (careful — removes all unused images) | Periodically prune; don't let it run unchecked for months |
| 33 | `npm run dev` in `client/` shows a blank white page | JS runtime error before Phaser's canvas mounts, silently swallowed | Open Chrome Console (Section 15.1) — the actual stack trace is there | Never assume "blank screen" means "no error" — always check console first |
| 34 | Hot reload stops working in Vite | A file outside the watched root was edited, or too many open file watches | Restart `npm run dev`; on macOS increase watch limits if editing very large trees | Keep `node_modules` excluded from any custom watcher config |
| 35 | `nodemon` doesn't restart on server file changes | Editing a file outside nodemon's watched extensions/paths | Check `nodemon.json` / CLI `--ext js,json` covers your directories | Configure nodemon explicitly rather than relying on defaults for non-standard folders |
| 36 | Postman requests fail with `ECONNREFUSED` | Express server isn't actually running, or wrong port | Confirm `npm run dev:server` terminal shows "listening"; check the port in the request URL | Always check the running-server terminal before assuming the API is broken |
| 37 | GitHub Desktop shows every file as changed | Line-ending mismatch (CRLF vs LF) across contributors on different OS | Add `.gitattributes` with `* text=auto eol=lf` | Set this up in Milestone 1, before multiple OSes touch the repo |
| 38 | `git commit` rejected by a pre-commit hook (lint failure) | ESLint/Prettier check failing on staged files | Fix the reported lint errors, re-stage, commit again | Run `npm run lint` locally before committing, not just relying on the hook to catch it |
| 39 | VS Code Debugger "Launch Chrome" config opens a blank tab | `webRoot` path doesn't match the actual served source path | Adjust `webRoot` in `launch.json` to match Vite's serving root | Keep `launch.json` updated whenever the client folder structure changes |
| 40 | `supabase/.temp` or `supabase/.branches` accidentally committed | Not covered by an older `.gitignore` | Add the entries from Section 7.7, then `git rm -r --cached supabase/.temp` | Use the `.gitignore` template in this guide from day one |
| 41 | macOS firewall prompts to block Node/Docker on every restart | "Allow incoming connections" not persisted | Click **Allow** and ensure System Settings → Network → Firewall isn't set to re-prompt every launch | Acknowledge the prompt once per tool rather than repeatedly denying it |
| 42 | `EADDRINUSE` when running both client and server proxy | Two terminals both bound to the same port due to a stale background process | `lsof -i :<port>` → `kill -9 <PID>` | Always close dev servers with `Ctrl+C` before closing the terminal |
| 43 | Postman environment variables not substituting (`{{base_url}}` literal in request) | No active Postman Environment selected | Select the correct environment from the top-right dropdown | Create one shared Postman environment file and commit its export to `docs/` |
| 44 | Chrome DevTools source maps show minified code, not original source | Vite dev server not generating source maps, or DevTools cache stale | Confirm `vite.config.js` has `build.sourcemap: true` for dev; hard-refresh (`Cmd+Shift+R`) | Keep source maps on for all non-production builds |
| 45 | `npm install` extremely slow or hangs | Corporate/network proxy or npm registry outage | Check `npm config get registry`; try `npm ping`; switch networks if needed | Keep a fallback registry mirror documented for the team |
| 46 | Two developers' `node_modules` behave differently despite same `package.json` | One has a stale `package-lock.json` or skipped `npm ci` | Run `npm ci` (clean install from lockfile) instead of `npm install` in CI and when debugging drift | Use `npm ci` in CI pipelines always, `npm install` locally only when intentionally changing deps |
| 47 | Electron build fails on macOS with "app is damaged" | Missing code-signing/notarization for a local unsigned build | Expected for local dev builds; only signed/notarized builds are safe to distribute externally | Don't distribute unsigned Electron builds outside the dev team |
| 48 | Supabase Auth email confirmation link goes to `localhost` in production | Site URL / Redirect URLs not updated in Supabase Auth settings for the deployed environment | Update **Authentication → URL Configuration** per environment | Maintain separate Supabase projects per environment (Section 16.4) so this can't cross-contaminate |
| 49 | `git status` shows `.DS_Store` files everywhere | macOS Finder metadata files not ignored | Confirm `.gitignore` includes `.DS_Store`; run `git rm --cached .DS_Store` for any already-tracked instance | Set `.gitignore` up before the first commit, not after |
| 50 | Leaderboard API returns stale/duplicate scores in testing | Local Supabase stack and hosted project both hold different `mission_progress` rows during testing | Confirm which environment's `.env` is actually loaded (`echo $SUPABASE_URL` or check the loaded config) | Clearly label local vs hosted Supabase Studio tabs to avoid confusing the two during manual QA |

---

## 19. Verification Checklist

Run through this checklist top to bottom on a fresh machine. Every row should pass before development begins.

| # | Check | Command | Expected Result |
|---|---|---|---|
| 1 | Xcode CLT installed | `xcode-select -p` | Prints a valid path (e.g., `/Library/Developer/CommandLineTools`) |
| 2 | Homebrew installed | `brew --version` | Prints version number |
| 3 | Git installed | `git --version` | `git version 2.4x.x`+ |
| 4 | Git identity configured | `git config --global user.name` / `user.email` | Your name/email print |
| 5 | SSH key connected to GitHub | `ssh -T git@github.com` | "successfully authenticated" message |
| 6 | Node installed via nvm | `node -v` | Matches `.nvmrc` (e.g., `v20.x.x`) |
| 7 | npm working | `npm -v` | Prints version |
| 8 | VS Code installed & CLI linked | `code --version` | Prints version |
| 9 | Required extensions installed | `code --list-extensions` | Includes all extensions from Section 6 |
| 10 | Chrome installed | Launch app | Opens normally |
| 11 | Firefox installed | Launch app | Opens normally |
| 12 | Postman installed | Launch app | Opens normally |
| 13 | Docker Desktop running | `docker info` | No connection error |
| 14 | Supabase CLI installed | `supabase --version` | Prints version |
| 15 | Supabase project linked | `supabase status` | Shows linked project ref |
| 16 | Local Supabase stack running | `supabase start` then `supabase status` | Shows local API/DB/Studio URLs |
| 17 | ImageMagick installed | `magick --version` | Prints version |
| 18 | FFmpeg installed with vorbis | `ffmpeg -encoders \| grep vorbis` | Shows `libvorbis` |
| 19 | Aseprite/alternative installed | Launch app | Opens normally |
| 20 | Tiled installed | Launch app | Opens normally |
| 21 | Audacity installed | Launch app | Opens normally |
| 22 | Repo cloned | `git remote -v` (inside `cjp/`) | Shows correct GitHub origin |
| 23 | Root dependencies installed | `npm install` (repo root) | Completes with no errors |
| 24 | `.env` files created (not `.env.example`) | `ls client/.env server/.env` | Both files exist |
| 25 | `.env` correctly gitignored | `git check-ignore -v server/.env` | Shows it's ignored |
| 26 | Client dev server runs | `npm run dev:client` | Vite prints local URL, no errors |
| 27 | Phaser canvas renders | Open `http://localhost:5173` in Chrome | Game canvas visible, no console errors |
| 28 | Server dev process runs | `npm run dev:server` | Prints "listening on port 3000" |
| 29 | API reachable | `curl http://localhost:3000/api/v1/leaderboard` (or via Postman) | Returns valid JSON, not connection refused |
| 30 | Supabase Auth reachable from client | Attempt a test sign-up via the client's Auth flow | Row appears in Supabase Auth dashboard |
| 31 | Database migrations applied | `supabase db push` (or check Table Editor) | All tables from GDD Section 37 exist |
| 32 | RLS enabled on user tables | Supabase dashboard → Authentication → Policies | Every user-scoped table shows active policies |
| 33 | ESLint runs clean | `npm run lint` | No errors (warnings acceptable per team policy) |
| 34 | Tests run | `npm run test` | All existing tests pass |
| 35 | VS Code debugger attaches | `F5` → "Debug Express Server" | Breakpoint hits |
| 36 | Git push/pull works end-to-end | Push a test branch, open a PR, merge, pull `main` | No permission or conflict errors |

---

## 20. Definition of Done

**Milestone 2 (per the Development Roadmap in GameDesign.md Section 45 — "Supabase Project Bootstrap") is considered COMPLETE only when all of the following are true:**

- [ ] Every item in the Verification Checklist (Section 19) passes on at least two team members' machines (not just the person who set it up).
- [ ] The `cjp` GitHub repository exists, is private, has `main` branch protection enabled (no direct pushes without PR review), and contains the folder structure from Section 13 exactly.
- [ ] `.env.example` files exist and are committed for both `client/` and `server/`; real `.env` files are confirmed gitignored and never appear in `git log -p` history.
- [ ] A Supabase project (`cjp-dev`) is created, linked via CLI, and the initial schema migration (from GDD Section 37) is applied and visible in the Table Editor.
- [ ] Row Level Security is enabled and tested (via the dashboard's "Run as user" simulator) on every user-scoped table — confirmed a test user can only see/modify their own rows.
- [ ] The Express server starts cleanly with `npm run dev:server`, loads `.env` correctly, and responds to at least one health-check or stub route (e.g., `GET /api/v1/leaderboard` returns `200` with an empty array, not an error).
- [ ] The Phaser client starts cleanly with `npm run dev:client`, renders an empty game canvas with no console errors, and successfully proxies a test API call to the Express server.
- [ ] All required VS Code extensions (Section 6) are installed and a `.vscode/extensions.json` recommendations file is committed so new contributors are auto-prompted to install them.
- [ ] ESLint + Prettier are configured at the repo root and produce zero conflicting-rule warnings.
- [ ] CI (`.github/workflows/ci.yml`) runs `npm install`, `npm run lint`, and `npm run test` on every push/PR and is currently green on `main`.
- [ ] A backup/rotation plan (Section 17) is documented and the first version tag (`v0.1.0-env-setup`) is pushed to GitHub marking this milestone.
- [ ] No gameplay code has been written yet — this milestone is scoped strictly to environment, tooling, and infrastructure, per this document's mandate.

Once every box above is checked, the team is cleared to begin **Milestone 3 — Core Rendering Pipeline** from the Development Roadmap.

**End of Document.**
