# CJP — Master Requirements & Parameters Checklist

**Purpose:** A single consolidated reference listing **every parameter, value, account, tool, variable, and system** required to take CJP from its current state (planning documents only) to a shipped, commercial v1.0 game. This document does not replace `GameDesign.md`, `DevelopmentEnvironmentSetup.md`, `GitVersionControlGuide.md`, or any `Milestone_*.md` — it is the checklist view that sits on top of all of them, so you can answer "what, exactly, still needs a value or a checkbox" without re-reading four long documents.

**How to use this document:** Work top to bottom by category. Every row is either a checkbox (something to obtain/configure once) or a parameter (a value that must be decided/entered). Cross-references point back to the authoritative source document/section for full detail — this file intentionally does not re-explain *why*, only *what* and *where*.

**Source documents this checklist is derived from:**
- [`GameDesign.md`](GameDesign.md) — GDD
- [`DevelopmentEnvironmentSetup.md`](DevelopmentEnvironmentSetup.md) — DEV
- [`GitVersionControlGuide.md`](GitVersionControlGuide.md) — GIT
- [`Milestone_03_Git_And_Version_Control.md`](Milestone_03_Git_And_Version_Control.md) — M3

---

## Table of Contents

1. [Accounts & External Services](#1-accounts--external-services)
2. [Local Development Tools & Exact Versions](#2-local-development-tools--exact-versions)
3. [Environment Variables (Full Reference)](#3-environment-variables-full-reference)
4. [Git / GitHub Configuration Parameters](#4-git--github-configuration-parameters)
5. [Repository Folder Structure Requirement](#5-repository-folder-structure-requirement)
6. [Database Schema Parameters](#6-database-schema-parameters)
7. [API Endpoint Parameters](#7-api-endpoint-parameters)
8. [Authentication & Security Parameters](#8-authentication--security-parameters)
9. [Game Design Parameters](#9-game-design-parameters)
10. [Performance Target Parameters](#10-performance-target-parameters)
11. [Hardware & Platform Requirements](#11-hardware--platform-requirements)
12. [Client & Server Runtime Config Parameters](#12-client--server-runtime-config-parameters)
13. [Content Production Parameters](#13-content-production-parameters)
14. [Full Milestone Roadmap Checklist (1–30)](#14-full-milestone-roadmap-checklist-130)
15. [Deployment & Release Parameters](#15-deployment--release-parameters)
16. [Master "Ready for v1.0" Gate](#16-master-ready-for-v10-gate)

---

## 1 Accounts & External Services

Every third-party account/service that must exist before the corresponding milestone can be completed. Rows marked **DECIDED** were resolved on 2026-07-25 based on lowest-cost-first priority; all others still require you to personally sign up (payment/email/identity verification — not something that can be automated).

| # | Service | Needed For | Required By | Decision | Status |
|---|---|---|---|---|---|
| 1 | GitHub account (2FA enabled) | Source control, CI/CD, Issues/PRs | M3 | — | ☐ |
| 2 | GitHub organization (optional — personal account also valid) | Repo ownership if multiple contributors | M3 | Skip — personal account is fine solo | ☐ N/A |
| 3 | Supabase account + project (`cjp-dev`) | Auth, Postgres, Storage | Milestone 2 (Supabase Bootstrap) | — | ☐ |
| 4 | Supabase project (`cjp-prod`, separate from dev) | Production database, isolated from dev data | Pre-launch (Milestone 30) | — | ☐ |
| 5 | Docker Hub (implicit — Docker Desktop) | Local Supabase stack containers | Milestone 2 | — | ☐ |
| 6 | Hosting — client static build | Web deployment | Milestone 27+/Deployment | **DECIDED: Vercel** — free tier, zero-config Vite/static deploys, generous bandwidth | ☐ |
| 7 | Hosting — backend | Express API deployment | Milestone 27+/Deployment | **DECIDED: Render (free web service)** — $0/mo; note: free tier sleeps after 15 min idle (cold start ~30-60s), fine for dev/beta, re-evaluate before real launch traffic (Milestone 30) | ☐ |
| 8 | Domain name registrar | Production URL | Pre-launch | **DEFERRED** — branding/marketing decision, revisit near Milestone 30 | ☐ Deferred |
| 9 | Apple Developer Program account ($99/yr) | macOS Electron app notarization/signing | Milestone 27 (Electron Packaging) | — | ☐ |
| 10 | Windows code-signing certificate | Windows Electron build trust (avoids SmartScreen warnings) | Milestone 27 | — | ☐ |
| 11 | Steam / itch.io publisher account (if distributing via those platforms) | Storefront distribution | Milestone 30 | — | ☐ |
| 12 | Aseprite license (~$20 one-time) OR free alternative (LibreSprite/Piskel) | Sprite/animation authoring | DEV §4.14 | — | ☐ |
| 13 | Error/crash monitoring service (e.g., Sentry — not yet specified in GDD, decide before launch) | Production error tracking | Pre-launch | — | ☐ |
| 14 | Analytics service (optional — not yet specified in GDD, decide before launch) | Player behavior/retention tracking | Pre-launch | — | ☐ |

> **Note:** Items 13–14 are not yet specified anywhere in `GameDesign.md` — flag as an open decision before Milestone 25 (Anti-Cheat & Security Hardening) or Milestone 26 (Performance Optimization), since both benefit from real telemetry.

### 1.1 Next Steps for Items 6–7 (Once You Reach Milestone 27/Deployment)

**Vercel (client):**
```bash
npm install -g vercel
vercel login
# from client/ directory, after Milestone 1's Vite scaffold exists:
vercel --prod
```

**Render (backend):**
1. Sign up at render.com (GitHub OAuth login recommended — reuses your GitHub account, no new password).
2. New → Web Service → connect the `cjp` GitHub repo → root directory `server/`.
3. Build command: `npm install`; Start command: `npm start` (once `server/package.json` defines it in Milestone 1).
4. Add the `server/.env` variables (§3.1) as Render environment variables — never commit them.
5. Free tier plan; upgrade to a paid always-on plan before real launch traffic to avoid cold-start latency on the first request after idle.

---

## 2 Local Development Tools & Exact Versions

Per `DevelopmentEnvironmentSetup.md` §2 and §4. One row per machine that will develop CJP. **Status column reflects an actual check of this machine run on 2026-07-25** — most tooling is not yet installed; this machine has not yet gone through `DevelopmentEnvironmentSetup.md`.

| # | Tool | Minimum Version | Verification Command | Required? | Status (this machine) |
|---|---|---|---|---|---|
| 1 | macOS | Monterey 12.0+ (Sonoma 14.x+ recommended) | `sw_vers` | Required | ☐ Not checked |
| 2 | Xcode Command Line Tools | Latest | `xcode-select -p` | Required | ☐ Not confirmed |
| 3 | Homebrew | 4.x | `brew --version` | Required | ✅ Installed (6.0.12) |
| 4 | Git | 2.30+ | `git --version` | Required | ⚠️ **Apple's bundled Git (2.37.1) is active, not Homebrew's** — run `brew install git` and fix `PATH` per `DevelopmentEnvironmentSetup.md` §4.3 |
| 5 | nvm | Latest | `nvm --version` | Required | ❌ Not installed |
| 6 | Node.js | LTS (pinned via `.nvmrc`) | `node -v` | Required | ❌ Not installed |
| 7 | npm | Bundled with Node (10.x) | `npm -v` | Required | ❌ Not installed (depends on Node) |
| 8 | Visual Studio Code | Latest | `code --version` | Required | ☐ Not checked |
| 9 | Google Chrome | 100+ | Launch check | Required | ☐ Not checked |
| 10 | Firefox | 100+ | Launch check | Required | ☐ Not checked |
| 11 | Postman | Latest | Launch check | Required | ☐ Not checked |
| 12 | Docker Desktop | Latest | `docker info` | Required | ❌ Not installed |
| 13 | Supabase CLI | Latest | `supabase --version` | Required | ❌ Not installed |
| 14 | ImageMagick | Latest | `magick --version` | Required | ☐ Not checked |
| 15 | FFmpeg (with libvorbis) | Latest | `ffmpeg -encoders \| grep vorbis` | Required | ☐ Not checked |
| 16 | Aseprite or LibreSprite/Piskel | Latest | Launch check | Required | ☐ Not checked |
| 17 | Tiled Map Editor | Latest | Launch check | Required | ☐ Not checked |
| 18 | Audacity | Latest | Launch check | Required | ☐ Not checked |
| 19 | GitHub Desktop | Latest | Launch check | Optional | ☐ Not checked |
| 20 | OBS Studio | Latest | Launch check | Optional | ☐ Not checked |
| 21 | Discord | Latest | Launch check | Optional | ☐ Not checked |

**Also missing:** `~/.ssh/` directory does not exist — no SSH key has been generated yet (required before `Milestone_03_Git_And_Version_Control.md` Task 3 can be completed).

**Recommended immediate next command** (installs the required-but-missing core: Git, nvm, Docker, Supabase CLI in one pass, per `DevelopmentEnvironmentSetup.md` §4.19):
```bash
xcode-select --install
brew install git nvm supabase/tap/supabase
brew install --cask docker
mkdir ~/.nvm
```
Then follow `DevelopmentEnvironmentSetup.md` §4.4 onward to finish Node/nvm setup, and `Milestone_03_Git_And_Version_Control.md` Task 1–3 for Git identity + SSH.

---

## 3 Environment Variables (Full Reference)

Per `DevelopmentEnvironmentSetup.md` §12. All values below are **placeholders** — real values are generated once the Supabase project (item 3, §1) exists, and must never be committed (`.gitignore` — see `GitVersionControlGuide.md` §7).

### 3.1 `server/.env` (gitignored — copy from `server/.env.example`)

| Variable | Example / Type | Secret? | Source |
|---|---|---|---|
| `PORT` | `3000` | No | Fixed |
| `NODE_ENV` | `development` \| `production` | No | Fixed per environment |
| `SUPABASE_URL` | `https://xxxxxxxxxxxx.supabase.co` | No | Supabase Dashboard → Settings → API |
| `SUPABASE_ANON_KEY` | public key string | No (RLS-scoped) | Supabase Dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | admin key string | **Yes — server only** | Supabase Dashboard → Settings → API |
| `DATABASE_URL` | `postgresql://postgres:••••@db.xxxxxxxxxxxx.supabase.co:5432/postgres` | **Yes** | Supabase Dashboard → Settings → Database |
| `JWT_SECRET` | random string | **Yes** | Self-generated (only if custom token verification is added) |
| `CLIENT_ORIGIN` | `http://localhost:5173` | No | Fixed per environment |
| `RATE_LIMIT_WINDOW_MS` | `60000` | No | Tunable |
| `RATE_LIMIT_MAX_REQUESTS` | `100` | No | Tunable |

### 3.2 `client/.env` (gitignored — copy from `client/.env.example`)

| Variable | Example / Type | Secret? | Source |
|---|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:3000/api/v1` | No | Fixed per environment |
| `VITE_SUPABASE_URL` | `https://xxxxxxxxxxxx.supabase.co` | No | Supabase Dashboard → Settings → API |
| `VITE_SUPABASE_ANON_KEY` | public key string | No (client-safe, RLS-scoped) | Supabase Dashboard → Settings → API |

> **Rule:** Any variable prefixed `VITE_` ships inside the public client bundle — never place a secret behind that prefix. `SUPABASE_SERVICE_ROLE_KEY` and `DATABASE_URL` must **only** ever exist in `server/.env`, never `client/.env`.

### 3.3 CI/CD Secrets (GitHub Actions Secrets, not `.env` files)

| Secret Name | Purpose | Configured In |
|---|---|---|
| `SUPABASE_ACCESS_TOKEN` | CLI auth for CI migrations | GitHub → Settings → Secrets and variables → Actions |
| `SUPABASE_PROJECT_REF` | Target project for CI deploys | Same |
| `DEPLOY_HOST_TOKEN` (name varies by chosen host) | Backend deployment auth | Same |
| Apple notarization credentials (Apple ID, app-specific password, Team ID) | Electron macOS signing | Same — Milestone 27 |
| Windows code-signing cert + password | Electron Windows signing | Same — Milestone 27 |

---

## 4 Git / GitHub Configuration Parameters

Per `GitVersionControlGuide.md` and `Milestone_03_Git_And_Version_Control.md`.

| Parameter | Required Value |
|---|---|
| Repository name | `cjp` |
| Visibility | Private (during active development) |
| Default branch | `main` |
| Integration branch | `develop` |
| Branch naming — feature | `feature/<kebab-description>` |
| Branch naming — bugfix | `bugfix/<kebab-description>` |
| Branch naming — hotfix | `hotfix/<version>-<kebab-description>` |
| Branch naming — release | `release/<version>` |
| Branch naming — experimental | `experimental/<kebab-description>` |
| Commit convention | Conventional Commits (`type(scope): summary`) |
| Commit types | `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `perf`, `build`, `ci`, `chore` |
| Branch protection — required approvals | 1 (solo/small team) → 2 for `server/` auth or `database/migrations/` |
| Branch protection — force push | Disabled |
| Branch protection — deletions | Disabled |
| Versioning scheme | Semantic Versioning 2.0.0 (`MAJOR.MINOR.PATCH`) |
| Pre-1.0 milestone tags | `v0.1.0`, `v0.2.0`, `v0.5.0`, `v0.9.0` (see GIT §13.2) |
| Launch tag | `v1.0.0` |
| Pre-release identifiers | `alpha.N`, `beta.N`, `rc.N` |
| License type | Proprietary "All Rights Reserved" |
| SSH key algorithm | Ed25519 |
| Commit signing | SSH-based (`gpg.format=ssh`) |
| Required Labels (minimum) | `bug`, `feature`, `enhancement`, `documentation`, `good first issue`, `priority: critical/high/medium/low`, `blocked`, `needs-design` |
| Dependabot ecosystems tracked | `npm` (`/client`, `/server`), `github-actions` (`/`) |
| Dependabot update interval | Weekly |

---

## 5 Repository Folder Structure Requirement

Per `GitVersionControlGuide.md` §6 and `DevelopmentEnvironmentSetup.md` §13 (must stay identical across both documents and the actual repo):

```
cjp/
├── .vscode/
├── .github/
│   ├── workflows/
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml
├── client/
│   ├── public/
│   ├── src/{scenes,entities,systems,ui,data,api,utils}/
│   ├── assets/{sprites,tilemaps,audio/{music,sfx,voice},fonts}/
│   ├── electron/
│   └── .env.example
├── server/
│   ├── src/{routes,controllers,services,middleware,config,utils}/
│   ├── tests/{unit,integration}/
│   └── .env.example
├── database/
│   ├── migrations/
│   └── seed/
├── docs/
├── scripts/
├── tests/
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .nvmrc
├── LICENSE
├── README.md
└── package.json
```

---

## 6 Database Schema Parameters

Per `GameDesign.md` §37. Every table that must exist by the time Milestone 2 (Supabase Bootstrap) is complete, and the milestone by which each is actually populated with real data.

| # | Table | Key Columns / Constraints | Populated By |
|---|---|---|---|
| 1 | `users` | `id` (PK, FK→`auth.users`), `email` UNIQUE, `is_banned` | Milestone 2 (schema), Milestone 12 (Backend API) |
| 2 | `profiles` | `id` PK, `display_name` UNIQUE, `level`, `xp_total`, `currency_balance`, `reputation_civic`, `reputation_safety`, `skill_points_civic`, `skill_points_safety`, `loadout_slots` | Milestone 12–13 |
| 3 | `user_sessions` | `id` PK, `user_id` FK, `device_info` jsonb | Milestone 12 |
| 4 | `campaigns` | `id` PK (smallint), `code` UNIQUE (`civic_organizer`, `public_safety`) | Milestone 2 (seed) |
| 5 | `missions` | `id` PK, `campaign_id` FK, `order_index`, `time_limit_seconds`, `xp_base`, `currency_base`, `definition_json` | Milestone 7 (Mission Data Pipeline), Milestone 10–11 (content) |
| 6 | `difficulty_settings` | `id` PK, `code` UNIQUE (`calm`,`standard`,`tense`,`powder_keg`,`fixed_seed`), multipliers | Milestone 2 (seed) |
| 7 | `mission_progress` | `id` PK, `user_id` FK, `mission_id` FK, `status`, `rating`, `score`, `casualties` | Milestone 9, 12 |
| 8 | `save_games` | `id` PK, `user_id` FK, `slot_number`, `state_json` | Milestone 24 (Cloud Save) |
| 9 | `achievements` | `id` PK, `code` UNIQUE, `tier`, `xp_reward`, `currency_reward` | Milestone 17 (seed) |
| 10 | `user_achievements` | `user_id` FK, `achievement_id` FK, UNIQUE pair | Milestone 17 |
| 11 | `inventory_items` | `id` PK (text), `rarity` CHECK, `effect_json`, `cost_currency` | Milestone 14 (seed) |
| 12 | `user_inventory` | `user_id` FK, `item_id` FK, `is_equipped` | Milestone 14 |
| 13 | `skills` | `id` PK (text), `branch`, `tier` CHECK 1–5, `requires_skill_id` self-FK | Milestone 15 (seed) |
| 14 | `user_skills` | `user_id` FK, `skill_id` FK, UNIQUE pair | Milestone 15 |
| 15 | `currency_transactions` | `id` PK, `amount`, `reason` CHECK, `balance_after` | Milestone 13 |
| 16 | `reputation_logs` | `id` PK, `campaign_id` FK, `delta`, `reason` | Milestone 16 |
| 17 | `leaderboard_entries` | `id` PK, composite INDEX (`mission_id`,`difficulty_id`,`score DESC`), UNIQUE (`user_id`,`mission_id`,`difficulty_id`) | Milestone 18 |

**Row Level Security requirement:** every table above except `campaigns`, `difficulty_settings`, `achievements`, `inventory_items`, `skills` (reference/lookup tables) must have RLS enabled with an `auth.uid() = user_id` policy before Milestone 2 is considered done (per `GameDesign.md` §41.6).

---

## 7 API Endpoint Parameters

Per `GameDesign.md` §38.9. Base URL parameter: `/api/v1`. Every route the backend must implement, and the milestone that delivers it.

| Method | Route | Auth Required | Delivered By |
|---|---|---|---|
| POST | `/auth/register` | No | Milestone 12 |
| POST | `/auth/login` | No | Milestone 12 |
| POST | `/auth/logout` | Yes | Milestone 12 |
| POST | `/auth/refresh` | Yes (refresh token) | Milestone 12 |
| GET | `/profile` | Yes | Milestone 12 |
| PATCH | `/profile` | Yes | Milestone 12 |
| GET | `/missions` | Yes | Milestone 12 |
| GET | `/missions/:id` | Yes | Milestone 12 |
| POST | `/missions/:id/start` | Yes | Milestone 12 |
| POST | `/missions/:id/complete` | Yes | Milestone 12–13 |
| GET | `/leaderboard` | No (public read) | Milestone 18 |
| POST | `/leaderboard/submit` | Yes | Milestone 18 |
| GET | `/inventory` | Yes | Milestone 14 |
| POST | `/inventory/purchase` | Yes | Milestone 14 |
| POST | `/inventory/equip` | Yes | Milestone 14 |
| GET | `/skills` | Yes | Milestone 15 |
| POST | `/skills/unlock` | Yes | Milestone 15 |
| POST | `/skills/respec` | Yes | Milestone 15 |
| GET | `/achievements` | Yes | Milestone 17 |
| GET | `/saves` | Yes | Milestone 24 |
| PUT | `/saves/:slot` | Yes | Milestone 24 |
| DELETE | `/saves/:slot` | Yes | Milestone 24 |

**Cross-cutting parameters required on every protected route:** JWT verification middleware, request-schema validation (Zod/Joi), rate limiting (`RATE_LIMIT_WINDOW_MS`/`RATE_LIMIT_MAX_REQUESTS`).

---

## 8 Authentication & Security Parameters

Per `GameDesign.md` §41.

| Parameter | Required Value/Approach |
|---|---|
| Identity provider | Supabase Auth (email/password; OAuth optional future) |
| Password storage | Handled entirely by Supabase (bcrypt) — never touched by CJP's own backend |
| Access token lifetime | ~1 hour (Supabase default) |
| Refresh token | Longer-lived, Supabase-managed |
| Client token storage (Web) | Memory + secure refresh flow — never `localStorage` for access token |
| Client token storage (Electron) | OS keychain via `safeStorage` |
| Transport security | HTTPS/TLS 1.2+ everywhere, including local dev via mkcert |
| Authorization model | Row Level Security (RLS) on every user-owned table |
| Service role key usage | Server-only, never exposed to client |
| Input validation library | Zod or Joi, applied in `middleware/validateRequest.js` |
| SQL injection prevention | Parameterized queries only (Supabase client / `pg` prepared statements) |
| Anti-cheat: score validation | Server recomputes plausibility bounds per mission/difficulty |
| Anti-cheat: rate limiting | `rateLimiter.js`, values from §3.1 env vars |
| Anti-cheat: replay protection | `mission_progress.status` transitions are one-directional |
| Anti-cheat: telemetry | Anomalies logged for manual review, not auto-ban |
| GitHub: 2FA | Required on all contributor accounts |
| GitHub: secret scanning + push protection | Enabled (M3) |
| GitHub: Dependabot alerts + security updates | Enabled (M3) |

---

## 9 Game Design Parameters

Per `GameDesign.md` §22–30. Numeric/tunable values that must be encoded into game data (JSON/DB seed) exactly as specified, or deliberately rebalanced with a documented reason.

### 9.1 Progression

| Parameter | Value |
|---|---|
| Account Level Cap | 40 |
| XP curve formula | `XP(n) = 100 * n^1.5` (rounded to nearest 10) |
| Skill Points per level | +1 |
| Inventory slot grant | +1 every 5th level (max 8 at Level 40) |
| Cosmetic tier unlock | Every 10th level |
| Powder Keg difficulty unlock | Level 20 |
| "Veteran" title unlock | Level 40 |

### 9.2 XP Sources

| Source | XP |
|---|---|
| Mission Bronze / Silver / Gold / Platinum | 100 / 150 / 220 / 300 base |
| Secondary Objective | 25 each |
| Zero-Casualty Bonus | 50 |
| First-Time Clear Bonus | +50% (one-time) |
| Daily Scenario | 120 flat |
| Achievement | 30–200 (tier-dependent) |

### 9.3 Difficulty Multipliers

| Difficulty | XP Multiplier | Crowd Multiplier | Event Frequency Multiplier |
|---|---|---|---|
| Calm | x0.8 | per `difficulty_settings` seed | per `difficulty_settings` seed |
| Standard | x1.0 | 1.0 baseline | 1.0 baseline |
| Tense | x1.25 | higher | higher |
| Powder Keg | x1.5 | highest | highest |

### 9.4 Currency (Civic Credits — CC)

| Parameter | Value |
|---|---|
| Mission reward (Bronze/Silver/Gold/Platinum) | 50 / 80 / 120 / 180 CC |
| Secondary Objective | 10 CC each |
| Daily Scenario | 60 CC flat |
| Achievement | 20–150 CC |
| Weekly Leaderboard Top-100 Bonus | 250 CC |
| Equipment cost range | 100–800 CC |
| Cosmetic cost range | 50–500 CC |
| Sandbox map variant cost | 300 CC |
| Skill Point Reset Token (respec) | 150 CC |
| Premium/hard currency | None — no microtransactions |

### 9.5 Reputation Tiers

| Tier | Score Range |
|---|---|
| Unknown | 0–199 |
| Recognized | 200–399 |
| Trusted | 400–649 |
| Respected | 650–849 |
| Legendary | 850–1000 |

Computed from a rolling weighted average of the last 10 completed missions plus achievement/casualty history; tracked per campaign (`reputation_civic`, `reputation_safety`).

### 9.6 Skill Trees

| Parameter | Value |
|---|---|
| Trees | 2 (one per campaign) |
| Branches per tree | 3 |
| Tiers per branch | 5 |
| Total nodes per tree | 15 |
| Cost per node | 1 Skill Point |
| Respec cost | 150 CC (see §9.4) |
| Civic Organizer branches | Voice, Care, Lead |
| Public Safety branches | Perimeter, Aid, De-escalate |

### 9.7 Inventory Rarity Tiers

| Rarity | Color | Acquisition | Stat Impact |
|---|---|---|---|
| Common | White | Purchase | Baseline |
| Uncommon | Green | Purchase | ~10–15% step up |
| Rare | Blue | Purchase | ~10–15% step up |
| Signature | Gold | Achievement-only, not purchasable | ~10–15% step up |

### 9.8 Achievements (12 defined — see `GameDesign.md` §27 for full table)

Tiers used: Bronze, Silver, Gold, Platinum — each with its own XP/CC reward range per §9.2/§9.4 above.

---

## 10 Performance Target Parameters

Per `GameDesign.md` §42. Must be verified/profiled starting Milestone 26 (Performance Optimization Pass), but designed toward from the start.

| Metric | Target |
|---|---|
| Frame Rate | 60 FPS sustained (Recommended HW); 30 FPS floor (Minimum HW) |
| Simulation Tick Rate | 10 Hz fixed-step, decoupled from render loop |
| Load Time (Web, cached) | < 3 seconds to Main Menu |
| Load Time (Web, cold) | < 8 seconds on 25 Mbps |
| Memory Footprint | < 500 MB browser tab during a mission |
| Max Concurrent Rendered Agents | 150 sprites + density-tile abstraction overflow |
| Max Concurrent Particles | 400 |
| API Response Time (p95, standard CRUD) | < 200ms |
| API Response Time (p95, leaderboard ranked query) | < 400ms |
| Leaderboard query at scale | Sub-second at 1M+ rows |

---

## 11 Hardware & Platform Requirements

Per `GameDesign.md` §43–44.

### 11.1 Player-Facing Minimum

| Component | Requirement |
|---|---|
| OS | Windows 10 / macOS 11 / Ubuntu 20.04 / any evergreen browser |
| Processor | Dual-core 2.0 GHz |
| Memory | 4 GB RAM |
| Graphics | Integrated GPU, WebGL 1.0 |
| Storage | 500 MB |
| Network | Broadband (required — Auth/Leaderboard/Cloud Save) |
| Browser | Chrome 100+, Firefox 100+, Safari 15+, Edge 100+ |

### 11.2 Player-Facing Recommended

| Component | Requirement |
|---|---|
| OS | Windows 11 / macOS 13+ / Ubuntu 22.04+ |
| Processor | Quad-core 3.0 GHz+ |
| Memory | 8 GB RAM |
| Graphics | Dedicated GPU or modern integrated, WebGL 2.0 |
| Storage | 1 GB SSD |
| Network | Stable broadband, < 100ms latency to backend |

### 11.3 Developer Machine (per `DevelopmentEnvironmentSetup.md` §1)

| Component | Minimum | Recommended |
|---|---|---|
| CPU | Apple M1 / Intel i5 8th gen+ | Apple M2/M3 / Intel i7+ |
| RAM | 8 GB | 16 GB+ |
| Storage | 20 GB free SSD | 50 GB+ free SSD |
| Internet | 10 Mbps | 50 Mbps+ |
| OS | macOS Monterey 12.0+ | macOS Sonoma 14.x+ |

---

## 12 Client & Server Runtime Config Parameters

| Parameter | Value |
|---|---|
| Client dev server URL | `http://localhost:5173` (Vite default) |
| Server dev port | `3000` |
| Client build tool | Vite |
| Package manager | npm only (yarn/pnpm lockfiles gitignored) |
| Node version pin | via `.nvmrc` |
| CORS allowed origin (dev) | `http://localhost:5173` |
| Desktop packaging | Electron (Windows/macOS/Linux) |
| Web hosting model | Static CDN build |
| Backend hosting model | Containerized (Docker), stateless, horizontally scalable |
| Database/Auth/Storage | Fully managed Supabase project |

---

## 13 Content Production Parameters

Per `GameDesign.md` §46–47 (estimates) and §17 (mission structure).

| Parameter | Value |
|---|---|
| Total missions (both campaigns) | 20 (10 per campaign) |
| Moral Dilemma missions | Mission 8 of each campaign (branching consequences) |
| Estimated total files (code+data+config) | ~210 |
| Estimated total files (incl. art/audio) | ~560+ |
| Estimated total LOC (JS + SQL) | ~24,200 |
| Client — Scenes LOC estimate | 4,500 |
| Client — Entities & Systems LOC estimate | 6,000 |
| Client — UI Components LOC estimate | 3,500 |
| Client — API Layer LOC estimate | 1,200 |
| Server LOC estimate | 4,000 |
| Database SQL LOC estimate | 1,500 |
| Test LOC estimate | 3,500 |
| Colorblind modes required | Deuteranopia, Protanopia tested |

---

## 14 Full Milestone Roadmap Checklist (1–30)

Per `GameDesign.md` §45. **Note:** this project's actual Milestone 3 was defined as "Git & Version Control" (see `Milestone_03_Git_And_Version_Control.md`'s numbering note), diverging from this original roadmap table's item #3 ("Core Rendering Pipeline"). Reconcile numbering with the project owner before treating this table as the literal execution order — it is preserved here unmodified as the GDD's canonical content parameter list.

| # | Milestone | Deliverable | Status |
|---|---|---|---|
| 1 | Project Setup & Tooling | Monorepo scaffold, Phaser 3 + Vite client boilerplate, Express server boilerplate, CI pipeline | ☐ |
| 2 | Supabase Project Bootstrap | Auth config, initial Postgres schema migration, RLS baseline | ☐ |
| 3 | Core Rendering Pipeline *(see numbering note above)* | Tilemap loader, camera system, base scenes (Boot/Preload/MainMenu) | ☐ |
| 4 | Unit Movement & Pathfinding | A* navmesh grid, order queueing, unit behavior tree v1 | ☐ |
| 5 | Crowd Simulation Prototype | Density grid, boids flocking, mood diffusion v1 | ☐ |
| 6 | HUD & Objective System v1 | Meter bars, objective panel, radial command menu | ☐ |
| 7 | Mission Data Pipeline | JSON mission schema, MissionScene loader, Deployment phase | ☐ |
| 8 | Director AI v1 | Weighted dynamic event selection, timeline-event scripting | ☐ |
| 9 | Failure/Victory Condition System | Crush detection, meter-collapse checks, scoring formula | ☐ |
| 10 | Civic Organizer Campaign — Missions 1-3 | Playable vertical slice, Meera narrative intro | ☐ |
| 11 | Public Safety Campaign — Missions 1-3 | Playable vertical slice, Raghav narrative intro | ☐ |
| 12 | Backend API v1 | Auth, Profile, Missions routes wired to Supabase | ☐ |
| 13 | XP/Level/Currency Systems | Server-side reward calculation, profile persistence | ☐ |
| 14 | Inventory System | Item data, shop UI, equip/loadout logic | ☐ |
| 15 | Skill Tree System | Two trees, unlock/respec logic, effect application | ☐ |
| 16 | Reputation System | Rolling reputation calc, tier effects, narrative variant hooks | ☐ |
| 17 | Achievements System | Achievement definitions, unlock triggers, UI | ☐ |
| 18 | Leaderboard System | Ranked queries, submission validation, Leaderboard UI | ☐ |
| 19 | Remaining Campaign Missions (4-10, both campaigns) | Full 20-mission content build-out | ☐ |
| 20 | Moral Dilemma Missions (Mission 8 both campaigns) | Branching consequence scripting, epilogue variants | ☐ |
| 21 | Audio Implementation | AudioManager, adaptive music layering, full SFX pass | ☐ |
| 22 | VFX & Animation Pass | Particle systems, sprite animation sets, weather effects | ☐ |
| 23 | Accessibility Pass | Colorblind modes, subtitles, visual SFX cues, remappable controls | ☐ |
| 24 | Cloud Save & Cross-Session Continuity | Save slots, `save_games` table, resume flow | ☐ |
| 25 | Anti-Cheat & Security Hardening | Server-side score validation, rate limiting, RLS audit | ☐ |
| 26 | Performance Optimization Pass | LOD crowd rendering, particle budget enforcement, profiling | ☐ |
| 27 | Electron Packaging (Win/Mac/Linux) | Signed/notarized builds, auto-update scaffolding | ☐ |
| 28 | Daily Scenario & Challenge Missions | Seeded scenario generator, dedicated leaderboard segment | ☐ |
| 29 | QA, Balancing & Playtesting | Full regression pass, difficulty tuning, balance patch | ☐ |
| 30 | Launch Candidate & Release | Store page/build submission, marketing assets, v1.0 ship | ☐ |

**Custom project milestone insert:**

| # | Milestone | Deliverable | Status |
|---|---|---|---|
| 3 (project-actual) | Git & Version Control | Full repo bootstrap, branch strategy, protection, backups | ☐ (documented in `Milestone_03_Git_And_Version_Control.md`) |

---

## 15 Deployment & Release Parameters

| Parameter | Value |
|---|---|
| Client hosting | Static CDN (Netlify / Vercel / Cloudflare Pages) |
| Backend hosting | Containerized Node/Express (Render / Fly.io / Railway) |
| Desktop distribution | GitHub Releases / itch.io / Steam (Electron builds) |
| Release stages | Alpha → Beta → Release Candidate (RC) → Production → Hotfix |
| Release branch pattern | `release/<version>` cut from `develop` |
| Hotfix branch pattern | `hotfix/<version>-<description>` cut from `main` |
| Launch version | `v1.0.0` |
| Required reviews before merge to `main` | 1 (or 2 for `server/`/`database/` changes) |
| CI required checks | lint + test (bound to branch protection at M3, populated at Milestone 1) |
| Backup cadence — GitHub push | Every push (automatic) |
| Backup cadence — mirror clone | Weekly |
| Backup cadence — portable bundle | Monthly |

---

## 16 Master "Ready for v1.0" Gate

The project cannot ship v1.0 (Milestone 30) until every category above resolves to "done":

- [ ] All Accounts & External Services (§1) obtained and configured.
- [ ] All Local Development Tools (§2) verified on every contributor's machine.
- [ ] All Environment Variables (§3) populated with real, rotated-if-ever-exposed values in production.
- [ ] Git/GitHub configuration (§4) fully active, including branch protection and signing.
- [ ] Folder structure (§5) matches exactly across `GameDesign.md`, `DevelopmentEnvironmentSetup.md`, `GitVersionControlGuide.md`, and the real repository.
- [ ] All 17 database tables (§6) exist, migrated, seeded where applicable, and RLS-verified.
- [ ] All 21 API routes (§7) implemented, tested, and rate-limited.
- [ ] All Security parameters (§8) implemented and verified via a dedicated security pass (Milestone 25).
- [ ] All Game Design parameters (§9) encoded into data files/DB seeds and balance-tested (Milestone 29).
- [ ] All Performance targets (§10) measured and met (Milestone 26).
- [ ] Hardware requirements (§11) validated on both Minimum and Recommended reference machines.
- [ ] All 20 missions + Daily Scenario system authored (Milestones 10, 11, 19, 20, 28).
- [ ] All 30 roadmap milestones (§14) marked complete, with the Milestone 3 numbering divergence formally reconciled.
- [ ] Deployment pipeline (§15) exercised end-to-end at least once before the real launch day.
- [ ] Legal: proprietary LICENSE reviewed by actual counsel (flagged in `Milestone_03_Git_And_Version_Control.md` Handover Notes).
- [ ] Crash/error monitoring and analytics decisions (§1, items 13–14) made and implemented.

**This document should be re-read and updated at the start of every future milestone** — treat it as a living index, not a one-time artifact.

**End of Document.**
