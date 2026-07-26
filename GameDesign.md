# GameDesign.md
# CJP — Game Design Document

**Version:** 1.0
**Document Owner:** Game Design Team
**Status:** Approved for Production
**Last Updated:** 2026-07-24

---

## Table of Contents

1. Executive Summary
2. High Concept
3. Genre
4. Target Audience
5. Target Platforms
6. Core Gameplay Pillars
7. Story
8. World Building
9. Main Characters
10. NPC Types
11. Game Modes
12. Core Gameplay Loop
13. Controls
14. Camera System
15. Movement System
16. AI Behavior
17. Mission Structure
18. Objectives
19. Failure States
20. Victory Conditions
21. Difficulty Levels
22. Player Progression
23. XP System
24. Level System
25. Unlockables
26. Currency System
27. Achievements
28. Reputation System
29. Skills
30. Inventory
31. UI/UX Design
32. Audio Design
33. Music Design
34. Sound Effects
35. Visual Effects
36. Animation List
37. Database Design
38. API Design
39. Folder Structure
40. Technical Architecture
41. Security
42. Performance Goals
43. Minimum Hardware Requirements
44. Recommended Hardware
45. Development Roadmap
46. Estimated File Count
47. Estimated Lines of Code
48. Risks
49. Future DLC Ideas
50. Conclusion

---

## 1. Executive Summary

**CJP** is a single-player 2D top-down strategy, action, and simulation game built with Phaser 3 (HTML5/JavaScript) that runs natively in the browser and as a packaged desktop build for Windows, macOS, and Linux. Set in the fictional city of **Nandipur**, CJP places the player in one of two campaigns during a large civic demonstration: as a **Civic Organizer** coordinating volunteers and public messaging, or as a **Public Safety Commander** coordinating police and emergency services to keep everyone safe.

CJP is a management-and-decision game first, and a light real-time action game second. The player issues orders, allocates resources, reads crowd and situational data, and reacts to a living event-simulation engine that models crowd mood, media attention, congestion, and risk. There is no combat against other people, no weapons progression, and no player-directed violence — success is measured by minimizing harm, maximizing lawful outcomes, and completing objectives with a strong reputation.

The game includes a full account system (Supabase Auth), cloud save, a persistent XP/Level/Skill progression system, a soft-currency economy, unlockable cosmetics and equipment, and a global online leaderboard ranking players by mission performance across both campaigns.

**Core Fantasy:** "You are the calm, competent hand steering a chaotic, real, human situation toward the best possible outcome for everyone involved."

---

## 2. High Concept

> *A city square is filling with people. Feelings are running high. You have twenty minutes, twelve volunteers (or twelve officers), and a radio. What you do next decides how this day is remembered.*

CJP is a **civic-simulation strategy game**: think *Democracy* meets *This Is the Police* meets *Frostpunk*'s pressure-management loop, staged in a single contained urban space (a city district) instead of a whole nation or city. The player never controls a single "hero" character in the traditional sense — instead they play as a **coordinator**, giving orders to a roster of named units (volunteers/officers) rendered as 2D pixel-art sprites moving in real time across a top-down map of Nandipur, while a strategic layer (radio commands, area assignments, resource deployment) drives the simulation forward.

Both campaigns take place on the **same map, same event, same timeline** — just from opposite operational perspectives — which lets the game reuse art, level geometry, and simulation code while telling two very different stories about the same day.

---

## 3. Genre

| Axis | Classification |
|---|---|
| Primary Genre | Strategy / Simulation |
| Secondary Genre | Light Real-Time Tactics (Action) |
| Sub-genre | Civic / Crowd-Management Sim |
| Comparable Titles | *This Is the Police*, *Frostpunk*, *Democracy 4*, *Two Point Hospital* (unit-routing), *Placebo Effect*-style event ticking |
| Perspective | 2D Top-Down |
| Session Length | 10–35 minutes per mission |
| Monetization | Premium (one-time purchase); no pay-to-win mechanics |

---

## 4. Target Audience

- **Age rating:** 13+ (ESRB Teen / PEGI 12-13 equivalent content — thematic elements, mild peril, no graphic violence, no gore).
- **Primary audience:** Players 16–35 who enjoy management/strategy sims, civic and political simulation games, and narrative-driven decision games.
- **Secondary audience:** Educators and students interested in civics, public administration, emergency management, and urban planning, using the game as a discussion tool for lawful assembly and public safety trade-offs.
- **Psychographics:** Enjoys systems mastery, morally-gray decision-making, non-violent conflict resolution, and replayable scenario design.
- **Content stance:** No playable violence against people; no player weapon use against demonstrators; conflict is expressed through logistics, communication, morale, and crowd-safety systems, not combat.

---

## 5. Target Platforms

| Platform | Delivery Method | Notes |
|---|---|---|
| Web Browser | Direct HTML5 build (Phaser 3 Canvas/WebGL) | Primary platform; hosted via CDN |
| Windows | Electron-wrapped build | Steam / itch.io / direct download |
| macOS | Electron-wrapped build (universal binary) | Notarized `.dmg` |
| Linux | Electron-wrapped build | `.AppImage` / `.deb` |

All platforms share a single Phaser 3 codebase. Electron wrappers add local save fallback, full-screen handling, and native menu bars; core gameplay code is 100% shared.

---

## 6. Core Gameplay Pillars

1. **Command, Don't Control** — The player is a coordinator giving orders to autonomous units, not a twin-stick avatar. Mastery comes from planning and reacting, not reflexes.
2. **Every Crowd Is a System** — Crowd mood, density, and movement are simulated (agent-based flocking + mood diffusion), not scripted. The same mission can play out differently every time.
3. **Two Sides, One Truth** — Civic Organizer and Public Safety Commander campaigns depict the same event from two legitimate perspectives, reinforcing that public safety and lawful assembly are compatible goals, not opposites.
4. **Non-Violent Conflict Resolution** — All win conditions reward de-escalation, communication, and harm reduction. Player-directed force against people is not a mechanic; the game has no player weapons fired at crowds.
5. **Legible Complexity** — Despite simulated systems, the HUD, radio-command UI, and map overlays always make the *current* state and *next best action* readable at a glance.
6. **Consequence Over Time** — Choices persist across a mission's timeline (reputation, fatigue, trust) and across the campaign (unlocked skills, equipment, city reputation).

---

## 7. Story

### 7.1 Setting

The city of **Nandipur** is a mid-sized, densely populated fictional metropolis experiencing a wave of public demonstrations sparked by a proposed change to a public transit and land-use policy (the **Nandipur Transit & Housing Ordinance**, referred to in-game as "the Ordinance"). Citizens are demonstrating in **Circle Maidan**, the city's largest public square, and along connecting arterial roads.

The story is intentionally apolitical about the Ordinance itself — the game never tells the player whether the protesters or the city government are "right." Instead, the narrative focuses on the **operational reality** of the day: crowds, weather, misinformation, media, fatigue, and the thousand small decisions that determine whether the day ends peacefully.

### 7.2 Campaign 1 — Civic Organizer: "The Square Belongs to Everyone"

The player is **Meera Anand**, a first-time lead organizer for the **Nandipur Civic Collective**, thrust into coordinating a demonstration of unexpected size after the original lead organizer is hospitalized with a minor injury two days prior. Across 10 missions, Meera must:

- Build a volunteer marshal network from scratch.
- Coordinate a march route with the city.
- Keep participants informed via runners, megaphones, and a rudimentary phone tree.
- Manage flashpoints (counter-protesters, agitators, heatstroke, lost children, rumor cascades).
- Decide how to respond when Public Safety Commander units request route changes or dispersal.
- End the day having maximized turnout, message clarity, and safety, while minimizing injuries and property damage.

**Emotional arc:** self-doubt → operational competence → moral test (a genuine dilemma in Mission 8 where a fast, "effective" tactic risks safety) → earned legitimacy.

### 7.3 Campaign 2 — Public Safety Commander: "Serve the Square"

The player is **Inspector Raghav Oberoi**, a 14-year veteran assigned as on-ground safety commander for Circle Maidan on the day of the demonstration. Across 10 parallel missions (same in-game day, same map, different mission scripts and objectives), Raghav must:

- Deploy officers and medical/fire units to keep roads passable and bystanders safe.
- Establish and adjust safety perimeters without infringing on lawful assembly.
- De-escalate confrontations between counter-protest groups.
- Coordinate with Meera's organizer network (in-fiction) via a shared radio channel.
- Handle a real emergency (a structural scare at a temporary stage) that requires cooperation, not confrontation, with the demonstrators.
- End the day having protected life and property while respecting the legal right to assemble.

**Emotional arc:** procedural caution → institutional pressure to "clear the square" → principled resistance to disproportionate force → a peaceful, cooperative resolution.

### 7.4 Narrative Delivery

- Mission briefings: illustrated radio-call cutscenes (static portrait + waveform, voiced or fully-subtitled).
- In-mission story beats: dynamic radio chatter, news-ticker headlines, and NPC dialogue bubbles.
- Between missions: a "City Desk" newspaper-style recap screen reflecting player choices (reputation-driven headline variants).
- No cutscene forces a specific outcome — headlines and epilogue slides are generated from tracked state (Reputation, Order, Casualties, Trust).

---

## 8. World Building

### 8.1 Nandipur

- A fictional composite of a modern South Asian metropolitan city: dense mixed-use blocks, wide ceremonial boulevards, older market quarters, a metro line, and a large central maidan (park/square) used historically for public gatherings.
- Nandipur has a functioning, professional municipal government and police force depicted respectfully; no dystopian or corrupt-state framing.
- Weather and time-of-day are simulated per mission (heat, rain, dusk) and affect crowd fatigue, morale, and visibility.

### 8.2 Circle Maidan District (Primary Map)

The single shared map spans roughly a 900m x 700m in-fiction area, tile-mapped at 32x32 px pixel-art tiles, divided into named zones used throughout missions and UI:

| Zone | Description | Gameplay Role |
|---|---|---|
| Circle Maidan (Central Square) | Main assembly ground | Primary crowd-gathering point, stage location |
| Gandhi Boulevard (North Arm) | Wide ceremonial road | March route, vehicle corridor |
| Old Market Quarter (West) | Dense narrow streets | Chokepoints, high risk of crush/panic |
| Transit Plaza (East) | Metro station entrance | High foot traffic, evacuation route |
| Riverside Promenade (South) | Open waterfront path | Overflow crowd area, media staging |
| Municipal Block | City Hall + Police HQ | Command posts (Public Safety side) |
| Community Center | Volunteer HQ | Command post (Civic Organizer side) |
| Field Hospital / Aid Tents | Deployed dynamically | Medical response |

### 8.3 Factions & Groups

- **Nandipur Civic Collective (NCC)** — the organizing coalition (player faction, Campaign 1).
- **Nandipur Police Department (NPD) / Emergency Services** — the safety faction (player faction, Campaign 2).
- **Demonstrators** — the simulated crowd (playable-adjacent; an emergent system, not a controlled faction).
- **Counter-Protest Group ("Civic Unity Front")** — a smaller, vocal opposing group present in select missions, creating friction without becoming a combat target.
- **Press Corps** — journalists whose presence affects the Reputation/Media meter.
- **Bystanders & Vendors** — non-aligned civilians who add crowd density and can become victims of mismanagement (injury, panic) if the player fails.

### 8.4 Tone

Grounded, respectful, and hopeful. The game explicitly frames both lawful assembly and professional public safety work as legitimate, coexisting civic goods. Marketing and UI copy avoid partisan framing of the Ordinance itself.

---

## 9. Main Characters

| Character | Role | Campaign | Description |
|---|---|---|---|
| **Meera Anand** | Player Character | 1 — Civic Organizer | 29, urban planner by training, thrust into lead-organizer role. Calm under pressure, learns fast, values transparency with participants. |
| **Inspector Raghav Oberoi** | Player Character | 2 — Public Safety Commander | 46, 14-year NPD veteran, believes in community policing, resistant to top-down pressure to over-police. |
| **Priya Nair** | Deputy Organizer | 1 | Meera's second-in-command; handles the volunteer roster and radio triage. Unlockable advisor whose Skill dialogue provides tactical hints. |
| **Sub-Inspector Devika Rao** | Field Commander | 2 | Raghav's tactical lead on the ground; manages perimeter squads. |
| **Commissioner Arvind Sethi** | Political Pressure NPC | 2 | Raghav's superior, periodically pushes for faster, harder dispersal — represents institutional pressure the player can accept or push back on. |
| **Councilwoman Fatima Iqbal** | Political Liaison | 1 & 2 (shared) | City council member who negotiates route permits and appears in both campaigns as a bridge character. |
| **"The Voice" (Radio Dispatcher)** | Support/UI Character | Both | Unseen dispatcher voice/text that relays incoming events, mission updates, and objective changes. |
| **Amit Kulkarni** | Journalist | Both | Represents the Press/Media meter; his coverage tone shifts based on player performance. |

---

## 10. NPC Types

| NPC Type | Behavior Summary | Relevant Campaign |
|---|---|---|
| **Volunteer Marshal** | Player-directed unit; guides crowd, distributes water/info, calms flashpoints | Civic Organizer |
| **Runner** | Fast, low-authority unit; relays messages between command post and field marshals | Civic Organizer |
| **Medic (Volunteer)** | Treats minor injuries, manages heat exhaustion | Civic Organizer |
| **Police Officer (Patrol)** | Player-directed unit; holds a perimeter line, monitors a zone | Public Safety Commander |
| **Officer (Traffic)** | Manages vehicle corridors, reroutes traffic | Public Safety Commander |
| **Paramedic (EMS)** | Player-directed unit; treats serious injuries, requires ambulance transport | Public Safety Commander |
| **Firefighter/Rescue** | Handles structural incidents (stage scare mission) | Public Safety Commander |
| **Demonstrator (Crowd Agent)** | Simulated agent: flocks, reacts to mood/density/heat/announcements | Both (background sim) |
| **Agitator** | Rare crowd agent that seeds unrest; can be isolated/calmed by either faction | Both |
| **Counter-Protester** | Simulated agent belonging to Civic Unity Front; creates localized tension | Both |
| **Bystander/Vendor** | Passive agent; adds density, may need evacuation | Both |
| **Journalist** | Roams, "records" nearby events, feeds the Media meter | Both |
| **Child (Lost)** | Scripted micro-event agent; must be reunited with guardian | Both |

---

## 11. Game Modes

| Mode | Description |
|---|---|
| **Campaign Mode** | Story-driven, 10 sequential missions per campaign (20 total), unlocked in order. |
| **Free Play (Sandbox)** | Any unlocked map/scenario, adjustable crowd size, weather, and event frequency, no story constraints; used for score-chasing and leaderboards. |
| **Daily Scenario** | A server-seeded, identical-for-all-players scenario refreshed every 24 hours; scores post to a dedicated Daily leaderboard. |
| **Challenge Missions** | Unlockable, hand-authored high-difficulty scenarios (e.g., sudden storm + stage collapse + counter-protest, simultaneously). |
| **Replay/Debrief Mode** | Watch a compressed replay of a completed mission's simulation with the decision timeline annotated (non-interactive). |

---

## 12. Core Gameplay Loop

### 12.1 Moment-to-Moment Loop (seconds-to-minutes)

1. **Observe** the map/HUD: crowd density heatmap, mood indicator, unit positions, incoming radio events.
2. **Prioritize** the most urgent zone or event (a flashpoint alert, a resource shortage, an objective timer).
3. **Command** one or more units: move, assign task (calm/guide/treat/hold/redirect), or use an item/ability.
4. **Resolve**: the simulation ticks forward, units execute orders, crowd/mood updates, new events may spawn.
5. **Review** feedback: HUD meters shift (Support, Order, Safety, Media), XP ticks accrue.

### 12.2 Mission Loop (minutes)

Briefing → Deployment (place starting units/resources) → Live Mission (moment-to-moment loop repeated against a mission timer and objective list) → Dynamic Events (2-6 scripted/randomized incidents) → Resolution (final tally) → Debrief/Rewards.

### 12.3 Meta Loop (session-to-session)

Complete Mission → Earn XP & Currency → Level Up → Unlock Skill Points/Equipment/Cosmetics → Spend on Skill Tree/Loadout → Attempt Next Mission or Replay Previous for Higher Score → Compare on Leaderboard → Repeat.

```
 ┌─────────────┐     ┌──────────────┐     ┌───────────────┐
 │  Briefing   │ --> │  Deployment  │ --> │ Live Mission  │
 └─────────────┘     └──────────────┘     └───────┬───────┘
                                                   │
                                                   v
 ┌─────────────┐     ┌──────────────┐     ┌───────────────┐
 │  Leaderboard│ <-- │  Debrief /   │ <-- │  Resolution   │
 │  / Meta Loop│     │  Rewards     │     │  (Tally)      │
 └─────────────┘     └──────────────┘     └───────────────┘
```

---

## 13. Controls

### 13.1 Mouse & Keyboard (Primary — Web/Desktop)

| Action | Input |
|---|---|
| Select unit | Left Click |
| Box-select multiple units | Left Click + Drag |
| Move / Move-to-zone | Right Click on tile |
| Assign task to zone | Right Click on zone + hold (radial menu) |
| Open command radial menu | `Q` or Right Click (hold) |
| Cycle units | `Tab` |
| Center camera on selected unit | `Space` |
| Pan camera | `W A S D` or Arrow Keys, or Middle-Mouse Drag |
| Zoom camera | Scroll Wheel |
| Open Inventory | `I` |
| Open Skills | `K` |
| Open Map (full overview) | `M` |
| Pause / Menu | `Esc` |
| Confirm / Interact | `E` or Left Click |
| Cancel order | `X` or Right Click on empty ground while an order is queued |
| Speed up simulation | `+` / `.` |
| Slow / pause simulation | `-` / `,` / `Spacebar (hold)` |
| Toggle heatmap overlay | `H` |
| Quick-save (sandbox only) | `F5` |

### 13.2 Gamepad (Secondary Support)

| Action | Input |
|---|---|
| Move cursor | Left Stick |
| Select | `A` / Cross |
| Cancel | `B` / Circle |
| Radial command menu | Hold `RT` / `R2` |
| Cycle units | `LB/RB` or `L1/R1` |
| Camera pan | Right Stick |
| Zoom | D-Pad Up/Down |
| Pause | `Start` |

### 13.3 Touch (Web Mobile — Secondary)

| Action | Input |
|---|---|
| Select unit | Tap |
| Move | Tap-hold then drag destination pin |
| Radial menu | Long-press on zone |
| Camera pan | Two-finger drag |
| Zoom | Pinch |

---

## 14. Camera System

- **Perspective:** Fixed top-down orthographic camera (Phaser 3 `Camera` with zoom locked to 2D plane, no rotation).
- **Default Zoom:** 1.0x showing an approx. 20x14 tile viewport (640x448px at base resolution, scaled to fit canvas).
- **Zoom Range:** 0.6x (tactical overview, ~33 tiles wide) to 1.8x (close-in, ~11 tiles wide).
- **Bounds:** Camera clamps to map bounds via `Phaser.Cameras.Scene2D.Camera.setBounds()`; no seeing beyond the playable map edge.
- **Follow Mode:** Optional soft-follow on selected unit (toggle with `Space`), using `startFollow()` with lerp 0.08 for smooth tracking.
- **Free-Pan Mode:** Default mode; camera stays where the player left it, only recentring on explicit command.
- **Full Map View (`M` key):** Snaps to a zoomed-out state showing the entire mission map with zone labels and a simplified heatmap, input-locked to camera controls only until closed.
- **Screen Shake:** Minor camera shake (2-4px, 150ms) on high-impact events (stage-scare incident, crowd surge) — capped and toggleable in Settings for accessibility.
- **Letterboxing:** Canvas scales via Phaser `Scale.FIT` mode with a fixed 16:9 internal resolution (1280x720 design resolution), letterboxed on ultrawide/narrow viewports.

---

## 15. Movement System

### 15.1 Unit Movement

- Units (Marshals, Officers, Medics, etc.) move via **pathfinding on a navmesh grid** (A* over a 32px tile grid with dynamic obstacle cost from crowd density).
- Movement speed is per-unit-type (see table) and modified by terrain (roads faster, market alleys slower) and local crowd density (dense crowd = movement penalty, simulating pushing through a crowd).
- Orders are queued (right-click to set waypoint, shift-right-click to queue additional waypoints) and executed autonomously — the player does not directly steer a unit frame-by-frame.

| Unit Type | Base Speed (tiles/sec) | Density Penalty |
|---|---|---|
| Volunteer Marshal | 2.2 | High |
| Runner | 3.0 | Medium |
| Volunteer Medic | 2.0 | High |
| Police Officer | 2.4 | Medium |
| Traffic Officer | 2.4 | Low (has right-of-way) |
| Paramedic (on foot) | 2.2 | High |
| Ambulance (vehicle) | 5.0 (road only) | N/A (blocked, not slowed, by crowd) |
| Firefighter/Rescue | 2.3 | Medium |

### 15.2 Crowd Agent Movement (Simulation)

- Demonstrator/Bystander/Counter-protester agents use a **lightweight boids-style flocking model**: separation, cohesion, alignment, plus two custom forces — *goal-seeking* (toward stage/exit/announcement source) and *mood-diffusion avoidance* (fleeing high-tension cells).
- Crowd simulated in aggregate via a **density grid** (one value per 32px cell) for performance; only a capped number of "hero" crowd agents (default 150 visible sprites) are individually rendered, with the remainder abstracted into density-driven crowd-tile visuals (a lightweight LOD/instancing technique) to hit performance targets on lower-end hardware.
- Crowd flow updates on a fixed simulation tick (10 Hz) decoupled from render frame rate (60 FPS) for determinism and performance.

### 15.3 Vehicles

- Ambulances and barricade trucks move only along road tiles, obey one-way/closure states set by the player (Public Safety campaign), and cannot enter pedestrian-only zones.

---

## 16. AI Behavior

### 16.1 Crowd AI (Core Simulation)

State machine per crowd agent: `Idle → Gathering → Engaged (listening/marching) → Agitated → Fleeing/Dispersing → Exited`.

Transition drivers:
- **Local Mood Value** (-100 hostile to +100 supportive), diffused across neighboring density cells each tick.
- **Heat/Fatigue Accumulator** — rises over mission time and with sun exposure zones; raises agitation risk.
- **Density Pressure** — crush risk flag triggers when density exceeds a safety threshold in a cell for >N ticks, prompting an Objective/Failure-state check.
- **Nearby Authority Presence** — Officer/Marshal proximity nudges mood toward calm if the unit's Task is "Calm"/"Guide"; nudges toward agitated if Task is "Hold Line" performed aggressively (Skill/Order dependent) without communication support.
- **Broadcast Events** — Megaphone/PA announcements apply a mood/direction pulse to all agents in range.

### 16.2 Agitator & Counter-Protester AI

- Agitators spawn probabilistically (increasing with low Support/high Tension) and actively seek to lower the mood of nearby cells (a "spreading" behavior) until neutralized (isolated by a Marshal/Officer "Engage" task) or the mood recovers around them.
- Counter-protesters follow a separate small flocking group with their own goal point, generating localized tension where their path intersects the main crowd; the player's job is spatial separation and calm communication, not conflict.

### 16.3 Friendly Unit AI (Player-Directed, Autonomous Execution)

- Each ordered unit runs a simple **behavior tree**: `Move To Target → Perform Task Action (loop) → Report Status → Await New Order`.
- Idle units (no order) default to a low-level "Observe" behavior — mild passive area-calm effect and event-spotting (raises fog-of-war visibility).
- Units have a **Fatigue** stat; sustained high-density work drains it, reducing task effectiveness until rotated to a Rest Point.

### 16.4 Director AI (Meta-Level Pacing System)

A lightweight **"Event Director"** (inspired by *Left 4 Dead*'s AI Director) monitors overall mission tension (aggregate of Order/Support/Density/Time) and selects the next dynamic event from a weighted pool, biasing toward events the current state can support narratively and difficulty-wise (e.g., won't spawn a stage-collapse scare in the first 2 minutes; will surface a rumor-cascade event if Support is trending down).

---

## 17. Mission Structure

Each mission is authored as a data-driven JSON scenario definition consumed by a shared `MissionScene`:

```
Mission
 ├─ id, title, campaign, order_index, difficulty_base
 ├─ briefing { text, portrait, audio_id }
 ├─ map_id (references shared Circle Maidan zone layout + variant)
 ├─ starting_units[] (type, count, spawn_zone)
 ├─ starting_inventory[]
 ├─ objectives[] (primary[], secondary[]/optional[])
 ├─ timeline_events[] (scripted, time-triggered)
 ├─ director_event_pool[] (weighted random pool)
 ├─ failure_conditions[]
 ├─ victory_conditions[]
 ├─ time_limit_seconds
 └─ rewards { xp_base, currency_base, unlock_ids[] }
```

### 17.1 Mission Flow

1. **Briefing Screen** — narrative context, objectives preview, difficulty selector (if first attempt) or locked difficulty (if replay for score).
2. **Deployment Phase** — player places starting units at designated spawn zones and equips starting inventory loadout (60-second untimed planning phase).
3. **Live Mission** — real-time simulation against the mission timer; HUD tracks objectives, meters, and events.
4. **Dynamic Events** — a mix of scripted timeline events (always occur, same mission) and Director-selected random events (vary per playthrough) fire throughout.
5. **Mission End Trigger** — either all primary objectives complete, time expires, or a failure condition is met.
6. **Resolution/Debrief** — score tally, meter summary, XP/currency awarded, unlocks revealed, leaderboard submission prompt.

### 17.2 Mission List (Representative — 10 per Campaign)

| # | Civic Organizer Mission | Public Safety Commander Mission |
|---|---|---|
| 1 | Setting Up the March | Securing the Perimeter |
| 2 | Spreading the Word | Traffic Control |
| 3 | The Permit Dispute | Escort Duty |
| 4 | Heatwave | Heat Response |
| 5 | Rumors in the Crowd | Managing Misinformation |
| 6 | The Counter-Protest Arrives | Keeping the Peace |
| 7 | Lost in the Crowd | Search and Reunite |
| 8 | The Fast Route (Moral Dilemma) | The Order to Clear (Moral Dilemma) |
| 9 | Structural Scare at the Stage | Emergency Response |
| 10 | The Final Address | Standing Down |

---

## 18. Objectives

### 18.1 Objective Types

| Type | Example | Tracking |
|---|---|---|
| **Primary (Required)** | "Keep average Support above 50 for the march duration" | Fails mission if missed |
| **Secondary (Optional)** | "Reunite the lost child within 4 minutes" | Bonus XP/Currency, no fail |
| **Sustained** | "Keep Density below Crush Threshold in Old Market Quarter" | Continuously checked |
| **Timed** | "Clear Gandhi Boulevard for the ambulance within 90 seconds" | Countdown-based |
| **Escort** | "Get the medical team safely to the Field Hospital" | Path-completion based |
| **Reactive** | "Respond to the Structural Scare event within 60 seconds of trigger" | Event-triggered window |

### 18.2 Objective UI

Objectives are always visible in a collapsible HUD panel (see Section 31), color-coded (white = in progress, green = complete, red = failed/at risk, yellow = optional).

---

## 19. Failure States

| Failure Condition | Trigger | Result |
|---|---|---|
| **Crush Incident** | Density exceeds critical threshold in any cell for 8+ consecutive ticks with no player response | Immediate mission failure (major) |
| **Support Collapse** | Support meter falls below 15 for 30+ seconds | Mission failure |
| **Order Collapse** | Order meter (Public Safety side) falls below 15 for 30+ seconds | Mission failure |
| **Time Expired w/ Incomplete Primary Objective** | Timer reaches 0 | Mission failure (soft — partial rewards) |
| **Casualty Threshold** | 3+ serious injuries untreated for over 60 seconds each | Mission failure |
| **Objective-Specific Failure** | e.g., lost child not found within window | Secondary-only, no full fail unless flagged Primary |

Failures always route to a **Debrief screen** explaining the specific cause, with a one-click "Retry Mission" action; no permadeath, no progress loss on the meta-layer (XP already earned pre-failure is partially retained at 25%).

---

## 20. Victory Conditions

- All **Primary Objectives** completed before time expiry, AND no active Failure Condition is met at mission end.
- Final Score is computed from: Support/Order average, Casualties (fewer = better), Property Damage (lower = better), Media tone, Time remaining, Secondary Objectives completed.
- Victory tiers: **Bronze / Silver / Gold / Platinum** star rating per mission (used for leaderboard segment and replay-ability incentive), based on Score thresholds defined per mission.
- Campaign is "won" when all 10 missions in a campaign are completed at least at Bronze tier; Platinum-clearing all 20 missions unlocks the "Peacekeeper" and "Voice of the People" platinum achievements and a unique cosmetic set.

---

## 21. Difficulty Levels

| Difficulty | Crowd Size Multiplier | Event Frequency | Resource Budget | Fatigue Rate | Target Player |
|---|---|---|---|---|---|
| **Calm (Easy)** | 0.7x | Low | Generous | Slow | New players, learning systems |
| **Standard (Normal)** | 1.0x | Medium | Balanced | Normal | Default experience |
| **Tense (Hard)** | 1.3x | High | Tight | Fast | Experienced players |
| **Powder Keg (Expert)** | 1.6x | Very High + extra Director events | Scarce | Fast | Leaderboard chasers |
| **Daily/Challenge (Fixed Seed)** | Scenario-defined | Scenario-defined | Scenario-defined | Scenario-defined | All (competitive parity) |

Difficulty affects simulation tuning only (no different objective text) and is locked once a mission attempt begins; switching difficulty is available at the Briefing screen and reflected in leaderboard filters.

---

## 22. Player Progression

Progression is **account-bound** (persisted via Supabase) and shared conceptually across both campaigns but tracked with **separate campaign-specific skill trees** while sharing one account Level and one currency pool.

Progression pillars:
1. **Account Level** (see Section 24) — unlocks skill points, inventory slots, difficulty tiers, cosmetic slots.
2. **Skill Trees** (see Section 29) — one per campaign, spent with Skill Points earned via Leveling.
3. **Inventory/Loadout** (see Section 30) — unlockable equipment purchased with Currency or earned via Achievements.
4. **Reputation** (see Section 28) — a persistent, slower-moving "how the city sees you" stat influenced by mission outcomes, gating certain narrative variants and cosmetics.

---

## 23. XP System

### 23.1 XP Sources

| Source | XP Awarded |
|---|---|
| Mission Completion (Bronze) | 100 base |
| Mission Completion (Silver) | 150 base |
| Mission Completion (Gold) | 220 base |
| Mission Completion (Platinum) | 300 base |
| Secondary Objective Completed | 25 each |
| Zero-Casualty Bonus | 50 |
| First-Time Mission Clear Bonus | +50% (one-time) |
| Daily Scenario Completion | 120 flat |
| Achievement Unlocked | 30–200 (per achievement tier) |

### 23.2 XP Curve

XP required for level `n` follows: `XP(n) = 100 * n^1.5` (rounded to nearest 10), giving a smooth early curve and a meaningful long-tail grind toward the level cap.

| Level | XP to Next |
|---|---|
| 1→2 | 100 |
| 5→6 | 1,120 |
| 10→11 | 3,160 |
| 25→26 | 12,500 |
| 40 (cap) | — |

### 23.3 Difficulty Multiplier

XP is multiplied by the Difficulty coefficient: Calm x0.8, Standard x1.0, Tense x1.25, Powder Keg x1.5 — rewarding harder play without making Calm difficulty non-viable for progression (still positive, just slower).

---

## 24. Level System

- **Level Cap:** 40 (account-wide, shared across both campaigns).
- Every level grants **+1 Skill Point** (spendable in either campaign's tree).
- Every 5th level grants **+1 Inventory Loadout Slot** (up to a max of 8 slots at Level 40).
- Every 10th level unlocks a **cosmetic tier** (uniform color variants, radio skins, command-post banner designs).
- Level 20 unlocks **Powder Keg** difficulty.
- Level 40 unlocks the **"Veteran" title** shown on the Leaderboard and Profile screen.

```
Level Progress Bar (HUD/Profile):
[■■■■■■■■■■■■■■■■■□□□□□□□] Lv. 17   4,230 / 6,000 XP
```

---

## 25. Unlockables

| Category | Examples | Unlock Method |
|---|---|---|
| **Equipment** | Reinforced megaphone, cooling vests, folding barricades, upgraded radios, riot-safe batons (defensive only, non-lethal, cannot be used offensively on crowd), thermal water stations | Currency purchase (Inventory Shop) |
| **Cosmetics** | Marshal vest colors, officer uniform trims, vehicle liveries, banner designs, radio skins | Level milestones + Currency |
| **Advisors** | Priya Nair (tactical hint voice-lines), Devika Rao (perimeter hint voice-lines) | Campaign story unlock |
| **Difficulty Tiers** | Tense, Powder Keg | Level milestones |
| **Challenge Missions** | "The Storm," "Double Flashpoint" | Complete all campaign missions at Silver+ |
| **Titles** | "Rookie Organizer," "Calm Voice," "Veteran," "Peacekeeper" | Achievements / Level / Campaign completion |
| **Map Variants (Sandbox)** | Night version, Rainy version, Festival-crowd version | Currency purchase after Level 10 |

---

## 26. Currency System

Single soft currency: **Civic Credits (CC)**.

| Source | CC Awarded |
|---|---|
| Mission Completion (Bronze/Silver/Gold/Platinum) | 50 / 80 / 120 / 180 |
| Secondary Objective | 10 each |
| Daily Scenario | 60 flat |
| Achievement Unlock | 20–150 |
| Weekly Leaderboard Top-100 Bonus | 250 (claimed from Leaderboard screen) |

**Spending:** Inventory equipment (100–800 CC), cosmetics (50–500 CC), Sandbox map variants (300 CC), Skill Point Reset Token (150 CC — respec safety valve).

There is no premium/hard currency and no real-money microtransactions; CC is purely a time/skill-earned progression currency (premium one-time purchase model, per Section 3).

---

## 27. Achievements

| Achievement | Condition | Tier | XP/CC Reward |
|---|---|---|---|
| First Steps | Complete Mission 1 of either campaign | Bronze | 30 XP / 20 CC |
| Zero Harm | Complete any mission with 0 casualties | Silver | 60 XP / 40 CC |
| Voice of the People | Complete Civic Organizer campaign at Gold+ average | Gold | 150 XP / 100 CC |
| Peacekeeper | Complete Public Safety campaign at Gold+ average | Gold | 150 XP / 100 CC |
| Both Sides Now | Complete both campaigns fully | Platinum | 200 XP / 150 CC |
| Steady Hands | Clear a Powder Keg mission with Platinum rating | Platinum | 200 XP / 150 CC |
| The Long Day | Complete a full Daily Scenario streak of 7 days | Gold | 120 XP / 100 CC |
| Reunited | Complete "Lost in the Crowd" secondary objective in under 60 seconds | Bronze | 30 XP / 20 CC |
| Cool Heads | Prevent any Crush Incident across 5 consecutive missions | Silver | 60 XP / 40 CC |
| Full Roster | Unlock every Inventory item | Gold | 150 XP / 100 CC |
| Top of the City | Reach Top 100 on the Global Leaderboard | Gold | 150 XP / 100 CC |
| Veteran | Reach Account Level 40 | Platinum | 250 XP / 200 CC |

---

## 28. Reputation System

Reputation is a **persistent, slow-moving, account-level stat**, distinct from the per-mission Support/Order meters (which reset each mission). It represents "how Nandipur remembers you" and is computed from a rolling weighted average of your last 10 completed missions' end-state meters plus achievement/casualty history.

| Reputation Tier | Score Range | Effect |
|---|---|---|
| Unknown | 0–199 | Default starting state; no narrative variant unlocked |
| Recognized | 200–399 | NPC dialogue acknowledges past missions; minor cosmetic unlock |
| Trusted | 400–649 | Unique epilogue newspaper headlines; Advisor voice-lines expand |
| Respected | 650–849 | Unlocks "Trusted Voice" title; special radio-chatter variant across missions |
| Legendary | 850–1000 | Unlocks Platinum-exclusive cosmetic set + Leaderboard badge icon |

Reputation is tracked **per campaign** (`reputation_civic`, `reputation_safety`) and also rolled into a combined **Profile Reputation** shown on the Profile screen and Leaderboard.

Reputation contributes negatively when: casualties occur, Crush Incidents happen, or missions are Failed; positively when: Zero-Harm missions, high Support/Order averages, and Secondary Objectives are completed.

---

## 29. Skills

Two independent skill trees, one per campaign, each with 3 branches of 5 tiers (15 nodes per tree, 1 Skill Point per node, respec available via Currency).

### 29.1 Civic Organizer Skill Tree — "Organize"

| Branch | Node Examples (Tier 1 → 5) |
|---|---|
| **Voice** (Communication) | Louder Megaphone Range → Faster Runner Speed → Multi-Zone Broadcast → Rumor Immunity Aura → "One Voice" (city-wide Support pulse, once per mission) |
| **Care** (Welfare) | Faster Medic Treatment → Extra Water Station Radius → Heat Resistance Boost → Parallel Treatment (medic treats 2 at once) → "Field Hospital" (deployable free heal zone) |
| **Lead** (Coordination) | Extra Starting Marshal → Faster Order Queuing → Marshal Fatigue Reduction → Zone Auto-Calm (passive) → "Rally Point" (temporary Support surge ability) |

### 29.2 Public Safety Commander Skill Tree — "Command"

| Branch | Node Examples (Tier 1 → 5) |
|---|---|
| **Perimeter** (Control) | Wider Barricade Radius → Faster Barricade Deploy → Traffic Officer Efficiency → Perimeter Auto-Adjust (passive) → "Full Lockdown" (temporary hard perimeter ability) |
| **Aid** (Emergency Response) | Faster Paramedic Response → Extra Ambulance → Parallel Triage → Fire/Rescue Efficiency → "Rapid Response" (free instant unit reposition, once per mission) |
| **De-escalate** (Diplomacy) | Calm Radius Boost → Agitator Detection Range → Faster Negotiation Timer → Order Auto-Stabilize (passive) → "Steady Hand" (temporary Order surge ability) |

Skill Points are earned from Leveling (Section 24) and Achievements; each node has a small numeric effect (e.g., +8% radius, -10% cooldown) balanced to avoid a single "correct build," encouraging playstyle specialization (Voice/Perimeter builds favor broadcast-heavy control; Care/Aid builds favor reactive medical response; Lead/De-escalate builds favor proactive prevention).

---

## 30. Inventory

Inventory represents the **Loadout** the player selects during the Deployment Phase of a mission (Section 17.1), constrained by the number of Loadout Slots unlocked (Section 24).

### 30.1 Item Categories

| Category | Campaign | Examples |
|---|---|---|
| Communication | Civic | Megaphone, Runner Radio, Phone-Tree Kit |
| Welfare | Civic | Water Station, First-Aid Kit, Cooling Tent |
| Signage/Coordination | Civic | Route Banners, Marshal Vests (visibility buff) |
| Perimeter | Safety | Folding Barricade, Traffic Cone Set, Portable Sign |
| Medical | Safety | Ambulance, Trauma Kit, Triage Tent |
| Response | Safety | Fire/Rescue Van, Rapid-Response Bike Unit |
| Cosmetic | Both | Uniform colors, banner skins, vehicle liveries (no gameplay effect) |

### 30.2 Item Data Shape

```json
{
  "item_id": "megaphone_mk2",
  "name": "Reinforced Megaphone",
  "category": "communication",
  "campaign": "civic_organizer",
  "effect": { "broadcast_radius": 6, "mood_pulse": 12 },
  "cost_cc": 250,
  "unlock_level": 8,
  "rarity": "uncommon"
}
```

### 30.3 Rarity Tiers

Common (white), Uncommon (green), Rare (blue), Signature (gold — tied to Achievements, not purchasable). Rarity affects stat magnitude only (~10-15% steps), never pay-to-win power spikes.

---

## 31. UI/UX Design

Design principles: **legible-at-a-glance, low-clutter, colorblind-safe palettes (deuteranopia/protanopia tested), consistent iconography across both campaigns** (only palette/label swaps between Civic=teal/gold and Safety=navy/amber themes).

### 31.1 Main Menu

```
┌──────────────────────────────────────────────────────────────┐
│                                                                │
│                          C  J  P                              │
│                 "The Square Belongs to Everyone"               │
│                                                                │
│                     ┌───────────────────┐                     │
│                     │   CONTINUE        │                     │
│                     ├───────────────────┤                     │
│                     │   NEW CAMPAIGN    │                     │
│                     ├───────────────────┤                     │
│                     │   FREE PLAY       │                     │
│                     ├───────────────────┤                     │
│                     │   DAILY SCENARIO  │                     │
│                     ├───────────────────┤                     │
│                     │   LEADERBOARD     │                     │
│                     ├───────────────────┤                     │
│                     │   PROFILE         │                     │
│                     ├───────────────────┤                     │
│                     │   SETTINGS        │                     │
│                     ├───────────────────┤                     │
│                     │   QUIT            │                     │
│                     └───────────────────┘                     │
│                                                                │
│  v1.0.0                                    [Signed in: sachit] │
└──────────────────────────────────────────────────────────────┘
```

### 31.2 HUD (In-Mission)

```
┌──────────────────────────────────────────────────────────────┐
│ ▌MISSION: Rumors in the Crowd     ⏱ 08:42     ⚙ ⏸           │
├──────────────────────────────────────────────────────────────┤
│ SUPPORT ████████████░░░░░░░  62   ORDER ██████████░░░░░  55  │
│ MEDIA   ▲ Neutral            DENSITY [Old Market: HIGH]       │
├──────────────────────────────────────────────────────────────┤
│ OBJECTIVES                          │      [ MINIMAP ]        │
│ ✔ Deploy marshals to Boulevard      │   ┌──────────────┐      │
│ ▸ Keep Support > 50 (in progress)   │   │  . . o . .   │      │
│ ▸ Calm the rumor before it spreads  │   │  . [x]. . .  │      │
│ ○ (Optional) Reunite lost child     │   │  . . . o .   │      │
├──────────────────────────────────────┴──└──────────────┘──────┤
│ [Marshal x4] [Runner x2] [Medic x1]      🎒 Inventory  ⚡ Skill │
└──────────────────────────────────────────────────────────────┘
```

### 31.3 Pause Menu

```
┌───────────────────────────────┐
│           PAUSED              │
├───────────────────────────────┤
│   RESUME                      │
│   RESTART MISSION              │
│   MISSION OBJECTIVES           │
│   SETTINGS                     │
│   QUIT TO MENU                 │
└───────────────────────────────┘
```

### 31.4 Inventory

```
┌──────────────────────────────────────────────────────────────┐
│ LOADOUT (5/6 slots used)                        Civic Credits: 1,240 │
├──────────────────────────────────────────────────────────────┤
│ EQUIPPED:                          │ SHOP:                    │
│ [Megaphone Mk2]  [Water Station]   │ ( ) Cooling Vest   250cc │
│ [First-Aid Kit]  [Route Banner]    │ ( ) Rumor Shield    400cc│
│ [Marshal Vest]   [ + Empty ]       │ ( ) Phone Tree Kit  180cc│
├──────────────────────────────────────────────────────────────┤
│  Selected: Megaphone Mk2                                      │
│  "Extends broadcast radius by 6 tiles, +12 mood pulse."        │
│  [ Unequip ]                              [ Buy Selected ]     │
└──────────────────────────────────────────────────────────────┘
```

### 31.5 Profile

```
┌──────────────────────────────────────────────────────────────┐
│  👤 sachit                              Title: Trusted Voice  │
│  Level 17  [■■■■■■■■■■■■■■■■■□□□□□□] 4,230 / 6,000 XP        │
├──────────────────────────────────────────────────────────────┤
│  Reputation — Civic: 612 (Trusted)   Safety: 480 (Trusted)    │
│  Campaign Progress: Civic 8/10   Safety 6/10                  │
│  Achievements: 14 / 30 unlocked                                │
│  Best Ratings: Gold x9  Platinum x3                           │
├──────────────────────────────────────────────────────────────┤
│  [ View Achievements ]   [ View Skill Trees ]   [ Statistics ]│
└──────────────────────────────────────────────────────────────┘
```

### 31.6 Leaderboard

```
┌──────────────────────────────────────────────────────────────┐
│  GLOBAL LEADERBOARD          [Civic ▾] [All Missions ▾] [Powder Keg ▾]│
├──────┬───────────────────┬─────────┬───────────┬─────────────┤
│ Rank │ Player             │ Score   │ Rating    │ Time        │
├──────┼───────────────────┼─────────┼───────────┼─────────────┤
│  1   │ nandipur_hero      │ 98,420  │ Platinum  │ 07:12       │
│  2   │ marshal_priya      │ 96,110  │ Platinum  │ 07:44       │
│  3   │ calm_voice_88      │ 94,900  │ Platinum  │ 08:02       │
│ ...  │ ...                │ ...     │ ...       │ ...         │
│ 42   │ ➤ sachit (you)     │ 81,330  │ Gold      │ 09:51       │
├──────┴───────────────────┴─────────┴───────────┴─────────────┤
│              [ Claim Weekly Top-100 Bonus: 250 CC ]            │
└──────────────────────────────────────────────────────────────┘
```

### 31.7 Settings

```
┌──────────────────────────────────────────────────────────────┐
│  SETTINGS                                                     │
├──────────────────────────────────────────────────────────────┤
│  AUDIO      Master ──●────── 80%   Music ──●─── 60%           │
│             SFX    ────●──── 70%   Voice ────●─ 75%           │
│  DISPLAY    Resolution [1920x1080 ▾]   Fullscreen [x]          │
│             Colorblind Mode [Off ▾]                            │
│  CONTROLS   Bindings...   Gamepad [Auto-detect]                │
│  GAMEPLAY   Screen Shake [x]   Simulation Speed Default [1x ▾] │
│  ACCOUNT    Signed in as sachitreddy.7@gmail.com               │
│             [ Sign Out ]     [ Manage Cloud Save ]             │
├──────────────────────────────────────────────────────────────┤
│                        [ Back ]                                │
└──────────────────────────────────────────────────────────────┘
```

### 31.8 Mission Complete Screen

```
┌──────────────────────────────────────────────────────────────┐
│                     MISSION COMPLETE                           │
│                     ★ ★ ★  GOLD                                │
├──────────────────────────────────────────────────────────────┤
│  Support Avg: 71     Casualties: 0     Media: Positive         │
│  Time Remaining: 01:48     Secondary Objectives: 2/2            │
├──────────────────────────────────────────────────────────────┤
│  Score: 8,420                                                  │
│  XP Earned:      +260  [■■■■■■■■■■■■■■■□□□□□] Lv 17 → 18       │
│  CC Earned:      +140                                          │
│  Reputation:     +18 (Civic)                                   │
│  Unlocked: "Cool Heads" Achievement                             │
├──────────────────────────────────────────────────────────────┤
│   [ Submit to Leaderboard ]  [ Replay ]  [ Next Mission ]       │
└──────────────────────────────────────────────────────────────┘
```

---

## 32. Audio Design

- **Engine:** Phaser 3 Sound Manager (Web Audio API backend) with a custom `AudioManager` wrapper supporting bus routing (Master/Music/SFX/Voice), ducking (music ducks -6dB during radio-call barks), and pooled playback for high-frequency SFX.
- **Format:** OGG Vorbis primary, MP3 fallback for Safari compatibility; loudness-normalized to -16 LUFS for music, -18 LUFS for ambience.
- **Spatialization:** Lightweight 2D pseudo-panning based on sprite screen-x position relative to camera center (stereo pan only, no full 3D audio needed for top-down view).
- **Dynamic Mixing:** Ambience crowd-noise layer crossfades across 4 intensity bands (Calm/Murmur/Tense/Loud) driven directly by the aggregate Mood/Density simulation values.
- **Accessibility:** Full subtitle/caption support for all voiced lines and a "visual SFX cues" option (on-screen icon flashes for key audio events) for hearing-impaired players.

---

## 33. Music Design

- **Style:** Modern minimalist orchestral-electronic hybrid, restrained percussion, no bombastic "action" stingers — mirrors the game's non-violent tone.
- **Adaptive Layering:** Each mission has a 4-layer stem (Base pad, Percussion, Melodic Lead, Tension Riser) mixed live based on the Director AI's current tension score — smooth crossfade transitions (2-4 bar quantized) rather than hard cuts.
- **Menu Theme:** A calm, hopeful 90-second loop establishing Nandipur's identity (mixes South-Asian-influenced instrumentation with modern synth pads).
- **Campaign Themes:** Distinct thematic motif per campaign (Civic Organizer: warmer, acoustic-leaning; Public Safety Commander: cooler, brass/synth-leaning) that recombine in shared missions' finale tracks.
- **Victory/Failure Stingers:** Short (4-8 second), understated musical stings — no "game over" harshness, tonally consistent with the game's respectful theme.
- **Estimated Track List:** ~28 tracks total (2 menu, 20 mission base loops shared with variation, 6 stingers/transitions).

---

## 34. Sound Effects

| Category | Examples |
|---|---|
| UI | Button hover/click, menu open/close, objective complete "chime," notification pop |
| Unit | Footsteps (per surface: pavement/dirt/grass), radio click, whistle, megaphone crackle |
| Crowd | Layered murmur loops, cheer swell, gasp/alarm swell, chant loop (non-lexical) |
| Environment | Wind, distant traffic, birds, rain (mission-variant), fabric/banner flap |
| Vehicles | Ambulance siren (distant/near), engine idle, horn |
| Feedback | Meter-shift tick, warning klaxon (Crush Incident alert), success jingle, failure tone |
| Radio/Voice | Dispatcher barks, mission-specific voiced lines, static bursts |

All SFX authored/sourced as royalty-free or original recordings; peak levels normalized to prevent clipping when many crowd-layer sounds overlap (dynamic voice-count limiter, max 12 concurrent crowd-layer instances).

---

## 35. Visual Effects

- **Crowd Density Heatmap Overlay** — toggleable (H key) translucent color-graded grid (green→yellow→red) over the tile map.
- **Mood Pulse Ring** — expanding circular VFX when a broadcast/announcement fires, showing affected radius.
- **Agitation Particle** — small red "spark" particle above agitator/agitated agents, visible at normal zoom.
- **Calm Aura** — soft blue/green pulsing ring under Marshal/Officer units actively performing a Calm/Guide task.
- **Weather VFX** — rain particle layer + wet-tile shader tint; heat-haze shimmer shader on hot missions.
- **Crush-Risk Warning** — pulsing red tile-border overlay + screen-edge vignette flash when density nears critical.
- **Screen Transitions** — soft newspaper-page-turn wipe for debrief/epilogue screens (thematic to the "City Desk" framing).
- **Particle Budget:** capped at 400 concurrent particles to preserve the 60 FPS target on minimum-spec hardware (Section 43).

---

## 36. Animation List

### 36.1 Unit Sprite Animations (per unit type; 8-directional or 4-directional simplified to isometric-feel top-down 4-way + idle)

- Idle (breathing loop)
- Walk (4-directional cycle)
- Run (Runner/urgent-order units only)
- Task: Calm/Guide gesture loop
- Task: Treat (Medic/Paramedic kneeling loop)
- Task: Hold Line (Officer stance loop)
- Task: Broadcast (Megaphone raise loop)
- Fatigued idle (slumped variant, triggers at low Fatigue stat)
- Enter/Exit vehicle

### 36.2 Crowd Agent Animations (LOD-simplified, shared across many instances)

- Idle sway
- Walk cycle
- Cheer/raise-arms burst
- Flee/scatter cycle
- Agitated shove-gesture loop
- Sit/rest (heat-fatigue state)

### 36.3 Environment/UI Animations

- Banner flap loop
- Ambulance light-bar flash
- Barricade deploy/fold
- HUD meter fill/drain tween
- Objective checkmark pop
- Screen wipe (mission transition)
- Radial command menu open/close
- Newspaper page-turn (debrief)

### 36.4 VFX Animations

- Mood pulse ring expand/fade
- Crush-warning pulse
- Weather particle loops (rain, heat-haze)
- Achievement unlock banner slide-in

---

## 37. Database Design

**Database:** PostgreSQL via Supabase. All tables use `uuid` primary keys (`gen_random_uuid()`) except pure lookup tables, and `timestamptz` audit columns (`created_at`, `updated_at`). Row Level Security (RLS) is enabled on every user-scoped table (see Section 41).

### 37.1 Entity-Relationship Overview

```mermaid
erDiagram
    USERS ||--o| PROFILES : has
    USERS ||--o{ USER_SESSIONS : has
    USERS ||--o{ MISSION_PROGRESS : has
    USERS ||--o{ USER_ACHIEVEMENTS : has
    USERS ||--o{ USER_INVENTORY : owns
    USERS ||--o{ USER_SKILLS : owns
    USERS ||--o{ CURRENCY_TRANSACTIONS : has
    USERS ||--o{ LEADERBOARD_ENTRIES : has
    USERS ||--o{ REPUTATION_LOGS : has
    USERS ||--o{ SAVE_GAMES : has

    CAMPAIGNS ||--o{ MISSIONS : contains
    MISSIONS ||--o{ MISSION_PROGRESS : "attempted via"
    MISSIONS ||--o{ LEADERBOARD_ENTRIES : "scored on"

    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : "unlocked as"
    INVENTORY_ITEMS ||--o{ USER_INVENTORY : "instance of"
    SKILLS ||--o{ USER_SKILLS : "instance of"
    DIFFICULTY_SETTINGS ||--o{ MISSION_PROGRESS : "played at"
```

### 37.2 Table Definitions

#### `users`
*(Managed primarily by Supabase Auth `auth.users`; this is the public shadow/profile-adjacent table referenced by app logic.)*

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, FK → `auth.users.id` |
| email | text | UNIQUE, NOT NULL |
| created_at | timestamptz | NOT NULL, default now() |
| last_login_at | timestamptz | NULL |
| is_banned | boolean | NOT NULL, default false |

#### `profiles`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, FK → `users.id` |
| display_name | text | NOT NULL, UNIQUE |
| avatar_url | text | NULL |
| title | text | NULL (e.g. "Trusted Voice") |
| level | integer | NOT NULL, default 1 |
| xp_total | bigint | NOT NULL, default 0 |
| currency_balance | integer | NOT NULL, default 0 |
| reputation_civic | integer | NOT NULL, default 0 |
| reputation_safety | integer | NOT NULL, default 0 |
| skill_points_civic | integer | NOT NULL, default 0 |
| skill_points_safety | integer | NOT NULL, default 0 |
| loadout_slots | integer | NOT NULL, default 3 |
| created_at | timestamptz | NOT NULL, default now() |
| updated_at | timestamptz | NOT NULL, default now() |

#### `user_sessions`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| device_info | jsonb | NULL |
| started_at | timestamptz | NOT NULL, default now() |
| ended_at | timestamptz | NULL |

#### `campaigns`

| Column | Type | Constraints |
|---|---|---|
| id | smallint | PK |
| code | text | UNIQUE NOT NULL (e.g. `civic_organizer`, `public_safety`) |
| name | text | NOT NULL |
| description | text | NULL |

#### `missions`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| campaign_id | smallint | FK → `campaigns.id`, NOT NULL |
| order_index | integer | NOT NULL |
| title | text | NOT NULL |
| map_id | text | NOT NULL |
| time_limit_seconds | integer | NOT NULL |
| xp_base | integer | NOT NULL |
| currency_base | integer | NOT NULL |
| definition_json | jsonb | NOT NULL (objectives/events/rewards schema, Section 17) |
| is_challenge | boolean | NOT NULL, default false |
| created_at | timestamptz | NOT NULL, default now() |

UNIQUE (`campaign_id`, `order_index`)

#### `difficulty_settings`

| Column | Type | Constraints |
|---|---|---|
| id | smallint | PK |
| code | text | UNIQUE NOT NULL (`calm`, `standard`, `tense`, `powder_keg`, `fixed_seed`) |
| crowd_multiplier | numeric(3,2) | NOT NULL |
| event_frequency_multiplier | numeric(3,2) | NOT NULL |
| xp_multiplier | numeric(3,2) | NOT NULL |

#### `mission_progress`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| mission_id | uuid | FK → `missions.id`, NOT NULL |
| difficulty_id | smallint | FK → `difficulty_settings.id`, NOT NULL |
| status | text | NOT NULL, CHECK IN (`in_progress`,`completed`,`failed`) |
| rating | text | NULL, CHECK IN (`bronze`,`silver`,`gold`,`platinum`) |
| score | integer | NULL |
| casualties | integer | NOT NULL, default 0 |
| support_avg | numeric(5,2) | NULL |
| order_avg | numeric(5,2) | NULL |
| time_remaining_seconds | integer | NULL |
| attempt_number | integer | NOT NULL, default 1 |
| completed_at | timestamptz | NULL |
| created_at | timestamptz | NOT NULL, default now() |

INDEX (`user_id`, `mission_id`)

#### `save_games`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| slot_number | integer | NOT NULL |
| campaign_id | smallint | FK → `campaigns.id`, NOT NULL |
| current_mission_id | uuid | FK → `missions.id`, NULL |
| state_json | jsonb | NOT NULL |
| updated_at | timestamptz | NOT NULL, default now() |

UNIQUE (`user_id`, `slot_number`)

#### `achievements`

| Column | Type | Constraints |
|---|---|---|
| id | smallint | PK |
| code | text | UNIQUE NOT NULL |
| name | text | NOT NULL |
| description | text | NOT NULL |
| tier | text | NOT NULL, CHECK IN (`bronze`,`silver`,`gold`,`platinum`) |
| xp_reward | integer | NOT NULL |
| currency_reward | integer | NOT NULL |

#### `user_achievements`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| achievement_id | smallint | FK → `achievements.id`, NOT NULL |
| unlocked_at | timestamptz | NOT NULL, default now() |

UNIQUE (`user_id`, `achievement_id`)

#### `inventory_items`

| Column | Type | Constraints |
|---|---|---|
| id | text | PK (item_id, e.g. `megaphone_mk2`) |
| campaign_id | smallint | FK → `campaigns.id`, NULL (NULL = shared/cosmetic) |
| name | text | NOT NULL |
| category | text | NOT NULL |
| rarity | text | NOT NULL, CHECK IN (`common`,`uncommon`,`rare`,`signature`) |
| effect_json | jsonb | NOT NULL |
| cost_currency | integer | NOT NULL |
| unlock_level | integer | NOT NULL, default 1 |

#### `user_inventory`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| item_id | text | FK → `inventory_items.id`, NOT NULL |
| is_equipped | boolean | NOT NULL, default false |
| acquired_at | timestamptz | NOT NULL, default now() |

UNIQUE (`user_id`, `item_id`)

#### `skills`

| Column | Type | Constraints |
|---|---|---|
| id | text | PK (skill_id, e.g. `voice_tier3`) |
| campaign_id | smallint | FK → `campaigns.id`, NOT NULL |
| branch | text | NOT NULL (`voice`,`care`,`lead`,`perimeter`,`aid`,`de_escalate`) |
| tier | smallint | NOT NULL CHECK (tier BETWEEN 1 AND 5) |
| name | text | NOT NULL |
| effect_json | jsonb | NOT NULL |
| requires_skill_id | text | FK → `skills.id`, NULL |

#### `user_skills`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| skill_id | text | FK → `skills.id`, NOT NULL |
| unlocked_at | timestamptz | NOT NULL, default now() |

UNIQUE (`user_id`, `skill_id`)

#### `currency_transactions`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| amount | integer | NOT NULL (positive = credit, negative = debit) |
| reason | text | NOT NULL (`mission_reward`,`purchase`,`achievement`,`leaderboard_bonus`,`respec`) |
| reference_id | uuid | NULL (mission_progress.id, user_inventory.id, etc.) |
| balance_after | integer | NOT NULL |
| created_at | timestamptz | NOT NULL, default now() |

#### `reputation_logs`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| campaign_id | smallint | FK → `campaigns.id`, NOT NULL |
| delta | integer | NOT NULL |
| reason | text | NOT NULL |
| mission_progress_id | uuid | FK → `mission_progress.id`, NULL |
| created_at | timestamptz | NOT NULL, default now() |

#### `leaderboard_entries`

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK, default gen_random_uuid() |
| user_id | uuid | FK → `users.id`, NOT NULL |
| mission_id | uuid | FK → `missions.id`, NOT NULL |
| difficulty_id | smallint | FK → `difficulty_settings.id`, NOT NULL |
| score | integer | NOT NULL |
| rating | text | NOT NULL |
| time_seconds | integer | NOT NULL |
| submitted_at | timestamptz | NOT NULL, default now() |

INDEX (`mission_id`, `difficulty_id`, `score` DESC) — powers ranked leaderboard queries.
UNIQUE (`user_id`, `mission_id`, `difficulty_id`) with `ON CONFLICT DO UPDATE` (best score kept).

### 37.3 Relationship Summary

- `users` (1) → (1) `profiles`
- `users` (1) → (N) `user_sessions`, `mission_progress`, `user_achievements`, `user_inventory`, `user_skills`, `currency_transactions`, `reputation_logs`, `leaderboard_entries`, `save_games`
- `campaigns` (1) → (N) `missions`, `skills`
- `missions` (1) → (N) `mission_progress`, `leaderboard_entries`
- `achievements` (1) → (N) `user_achievements`
- `inventory_items` (1) → (N) `user_inventory`
- `skills` (1) → (N) `user_skills`; self-referencing FK `requires_skill_id` for tree prerequisites
- `difficulty_settings` (1) → (N) `mission_progress`, `leaderboard_entries`

---

## 38. API Design

**Base URL:** `/api/v1`
**Auth:** Bearer JWT (Supabase Auth session token) required on all routes except `/auth/register`, `/auth/login`, and public leaderboard reads.

### 38.1 Authentication

**POST `/api/v1/auth/register`**
```json
// Request
{ "email": "sachitreddy.7@gmail.com", "password": "••••••••", "display_name": "sachit" }

// Response 201
{
  "user": { "id": "b3f1...", "email": "sachitreddy.7@gmail.com" },
  "session": { "access_token": "eyJ...", "refresh_token": "v1.M..." }
}
```

**POST `/api/v1/auth/login`**
```json
// Request
{ "email": "sachitreddy.7@gmail.com", "password": "••••••••" }

// Response 200
{
  "user": { "id": "b3f1...", "email": "sachitreddy.7@gmail.com" },
  "session": { "access_token": "eyJ...", "refresh_token": "v1.M..." }
}
```

**POST `/api/v1/auth/logout`** → 204 No Content
**POST `/api/v1/auth/refresh`** → `{ "session": {...} }`

### 38.2 Profile

**GET `/api/v1/profile`**
```json
// Response 200
{
  "display_name": "sachit",
  "level": 17,
  "xp_total": 26430,
  "currency_balance": 1240,
  "reputation_civic": 612,
  "reputation_safety": 480,
  "title": "Trusted Voice",
  "loadout_slots": 5
}
```

**PATCH `/api/v1/profile`**
```json
// Request
{ "display_name": "sachit_organizer" }
// Response 200 → updated profile object
```

### 38.3 Missions

**GET `/api/v1/missions?campaign=civic_organizer`**
```json
// Response 200
{
  "missions": [
    { "id": "m-001", "order_index": 1, "title": "Setting Up the March", "is_challenge": false, "best_rating": "gold" }
  ]
}
```

**GET `/api/v1/missions/:id`** → full mission definition (briefing, objectives, map_id) for the Briefing screen.

**POST `/api/v1/missions/:id/start`**
```json
// Request
{ "difficulty": "standard" }
// Response 201
{ "mission_progress_id": "mp-123", "status": "in_progress" }
```

**POST `/api/v1/missions/:id/complete`**
```json
// Request
{
  "mission_progress_id": "mp-123",
  "status": "completed",
  "rating": "gold",
  "score": 8420,
  "casualties": 0,
  "support_avg": 71.2,
  "time_remaining_seconds": 108,
  "secondary_objectives_completed": 2
}

// Response 200
{
  "xp_awarded": 260,
  "currency_awarded": 140,
  "reputation_delta": 18,
  "leveled_up": true,
  "new_level": 18,
  "achievements_unlocked": ["cool_heads"]
}
```

### 38.4 Leaderboard

**GET `/api/v1/leaderboard?mission_id=m-001&difficulty=standard&limit=50&offset=0`**
```json
// Response 200
{
  "entries": [
    { "rank": 1, "display_name": "nandipur_hero", "score": 98420, "rating": "platinum", "time_seconds": 432 }
  ],
  "my_rank": 42
}
```

**POST `/api/v1/leaderboard/submit`**
```json
// Request
{ "mission_id": "m-001", "difficulty": "standard", "score": 8420, "rating": "gold", "time_seconds": 591 }
// Response 201
{ "accepted": true, "rank": 42 }
```

### 38.5 Inventory

**GET `/api/v1/inventory`** → owned + equipped items
**POST `/api/v1/inventory/purchase`**
```json
// Request
{ "item_id": "cooling_vest" }
// Response 200
{ "purchased": true, "currency_balance": 990 }
```

**POST `/api/v1/inventory/equip`**
```json
{ "item_id": "cooling_vest", "equip": true }
```

### 38.6 Skills

**GET `/api/v1/skills?campaign=civic_organizer`** → tree definition + which nodes the user has unlocked
**POST `/api/v1/skills/unlock`**
```json
// Request
{ "skill_id": "voice_tier2" }
// Response 200
{ "unlocked": true, "skill_points_remaining": 4 }
```

**POST `/api/v1/skills/respec`** → refunds a campaign's skill points for `respec_cost_cc` (150 CC), debited via `currency_transactions`.

### 38.7 Achievements

**GET `/api/v1/achievements`** → all achievements + unlocked status/timestamps.

### 38.8 Save Games

**GET `/api/v1/saves`** → list of save slots
**PUT `/api/v1/saves/:slot`** → upsert save state (`state_json`)
**DELETE `/api/v1/saves/:slot`** → clear slot

### 38.9 Route Summary Table

| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | /auth/register | No | Create account |
| POST | /auth/login | No | Sign in |
| POST | /auth/logout | Yes | End session |
| POST | /auth/refresh | Yes (refresh token) | Rotate access token |
| GET | /profile | Yes | Fetch profile |
| PATCH | /profile | Yes | Update profile |
| GET | /missions | Yes | List missions |
| GET | /missions/:id | Yes | Mission detail |
| POST | /missions/:id/start | Yes | Begin attempt |
| POST | /missions/:id/complete | Yes | Submit results, grant rewards |
| GET | /leaderboard | No (public read) | Ranked scores |
| POST | /leaderboard/submit | Yes | Submit score |
| GET | /inventory | Yes | Owned items |
| POST | /inventory/purchase | Yes | Buy item |
| POST | /inventory/equip | Yes | Equip/unequip |
| GET | /skills | Yes | Tree + unlocked nodes |
| POST | /skills/unlock | Yes | Spend skill point |
| POST | /skills/respec | Yes | Refund tree |
| GET | /achievements | Yes | List + unlock status |
| GET | /saves | Yes | List save slots |
| PUT | /saves/:slot | Yes | Save/overwrite slot |
| DELETE | /saves/:slot | Yes | Delete slot |

---

## 39. Folder Structure

```
cjp/
├── client/                              # Phaser 3 game client
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── main.js                      # Phaser game bootstrap
│   │   ├── config/
│   │   │   ├── gameConfig.js
│   │   │   └── constants.js
│   │   ├── scenes/
│   │   │   ├── BootScene.js
│   │   │   ├── PreloadScene.js
│   │   │   ├── MainMenuScene.js
│   │   │   ├── BriefingScene.js
│   │   │   ├── DeploymentScene.js
│   │   │   ├── MissionScene.js
│   │   │   ├── DebriefScene.js
│   │   │   ├── PauseScene.js
│   │   │   ├── LeaderboardScene.js
│   │   │   ├── ProfileScene.js
│   │   │   ├── InventoryScene.js
│   │   │   ├── SkillsScene.js
│   │   │   └── SettingsScene.js
│   │   ├── entities/
│   │   │   ├── units/
│   │   │   │   ├── Marshal.js
│   │   │   │   ├── Runner.js
│   │   │   │   ├── Medic.js
│   │   │   │   ├── Officer.js
│   │   │   │   ├── Paramedic.js
│   │   │   │   └── Vehicle.js
│   │   │   └── crowd/
│   │   │       ├── CrowdAgent.js
│   │   │       ├── Agitator.js
│   │   │       └── Journalist.js
│   │   ├── systems/
│   │   │   ├── PathfindingSystem.js
│   │   │   ├── CrowdSimulationSystem.js
│   │   │   ├── MoodDiffusionSystem.js
│   │   │   ├── DensityGridSystem.js
│   │   │   ├── DirectorAI.js
│   │   │   ├── ObjectiveTracker.js
│   │   │   ├── FailureConditionTracker.js
│   │   │   ├── ScoreCalculator.js
│   │   │   ├── AudioManager.js
│   │   │   └── SaveManager.js
│   │   ├── ui/
│   │   │   ├── HUD.js
│   │   │   ├── RadialMenu.js
│   │   │   ├── ObjectivePanel.js
│   │   │   ├── Minimap.js
│   │   │   ├── MeterBar.js
│   │   │   └── Tooltip.js
│   │   ├── data/
│   │   │   ├── missions/
│   │   │   │   ├── civic_organizer/*.json
│   │   │   │   └── public_safety/*.json
│   │   │   ├── items.json
│   │   │   ├── skills.json
│   │   │   └── achievements.json
│   │   ├── api/
│   │   │   ├── apiClient.js
│   │   │   ├── authApi.js
│   │   │   ├── missionApi.js
│   │   │   ├── leaderboardApi.js
│   │   │   ├── inventoryApi.js
│   │   │   └── skillsApi.js
│   │   └── utils/
│   │       ├── mathUtils.js
│   │       ├── gridUtils.js
│   │       └── eventBus.js
│   ├── assets/
│   │   ├── sprites/
│   │   ├── tilemaps/
│   │   ├── audio/
│   │   │   ├── music/
│   │   │   ├── sfx/
│   │   │   └── voice/
│   │   └── fonts/
│   ├── package.json
│   ├── vite.config.js
│   └── electron/
│       ├── main.js
│       └── preload.js
│
├── server/                               # Node.js + Express backend
│   ├── src/
│   │   ├── index.js
│   │   ├── app.js
│   │   ├── config/
│   │   │   ├── env.js
│   │   │   └── supabaseClient.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── profile.routes.js
│   │   │   ├── missions.routes.js
│   │   │   ├── leaderboard.routes.js
│   │   │   ├── inventory.routes.js
│   │   │   ├── skills.routes.js
│   │   │   ├── achievements.routes.js
│   │   │   └── saves.routes.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── profile.controller.js
│   │   │   ├── missions.controller.js
│   │   │   ├── leaderboard.controller.js
│   │   │   ├── inventory.controller.js
│   │   │   ├── skills.controller.js
│   │   │   └── saves.controller.js
│   │   ├── services/
│   │   │   ├── xpService.js
│   │   │   ├── currencyService.js
│   │   │   ├── reputationService.js
│   │   │   ├── achievementService.js
│   │   │   └── scoringService.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── validateRequest.js
│   │   │   ├── rateLimiter.js
│   │   │   └── errorHandler.js
│   │   └── utils/
│   │       └── logger.js
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   ├── package.json
│   └── .env.example
│
├── database/
│   ├── migrations/
│   │   ├── 0001_init_core_tables.sql
│   │   ├── 0002_missions_and_campaigns.sql
│   │   ├── 0003_inventory_and_skills.sql
│   │   ├── 0004_leaderboard.sql
│   │   └── 0005_rls_policies.sql
│   └── seed/
│       ├── seed_missions.sql
│       ├── seed_items.sql
│       ├── seed_skills.sql
│       └── seed_achievements.sql
│
├── docs/
│   ├── GameDesign.md
│   ├── TechnicalDesign.md
│   └── ArtBible.md
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
│
├── docker-compose.yml
├── README.md
└── package.json                          # monorepo root (workspaces: client, server)
```

---

## 40. Technical Architecture

### 40.1 System Overview

```
Game Client (Phaser 3, HTML5/JS)
        ↓
Backend (Node.js + Express REST API)
        ↓
Authentication (Supabase Auth, JWT)
        ↓
Database (PostgreSQL via Supabase, RLS-enforced)
        ↓
Leaderboard (Postgres tables + indexed ranked queries, served via API)
        ↓
Cloud Storage (Supabase Storage — save-game blobs, user avatars, replay data)
```

### 40.2 Mermaid Architecture Diagram

```mermaid
flowchart TD
    A[Game Client<br/>Phaser 3 - HTML5/JS<br/>Web / Electron: Win/Mac/Linux] -->|HTTPS REST + JWT| B[Backend API<br/>Node.js + Express]
    B -->|Verify JWT| C[Supabase Auth]
    B -->|SQL via service role<br/>+ RLS-scoped client queries| D[(PostgreSQL<br/>Supabase)]
    B --> E[Leaderboard Service<br/>ranked queries over<br/>leaderboard_entries]
    E --> D
    B --> F[Cloud Storage<br/>Supabase Storage<br/>saves / avatars / replays]
    C -.->|issues session JWT| A
    A -.->|cached session token| A

    subgraph Client Runtime
        A
    end
    subgraph Server Runtime
        B
        E
    end
    subgraph Supabase Platform
        C
        D
        F
    end
```

### 40.3 Request Lifecycle (Example: Mission Completion)

1. Client finishes a mission → computes local result payload (score, casualties, etc. via `ScoreCalculator.js`).
2. Client calls `POST /api/v1/missions/:id/complete` with the JWT in `Authorization: Bearer`.
3. Express `authMiddleware` verifies the JWT against Supabase's JWKS/secret.
4. `missions.controller.js` invokes `xpService`, `currencyService`, `reputationService`, `achievementService` in a single DB transaction.
5. Postgres RLS ensures the authenticated user can only write rows where `user_id = auth.uid()`.
6. Response returns updated XP/Level/Currency/Reputation/Achievements to the client, which updates local UI state and prompts leaderboard submission.

### 40.4 Hosting

- **Client:** Static build hosted on a CDN (e.g., Netlify/Vercel/Cloudflare Pages) for the web target; Electron builds distributed via GitHub Releases/itch.io/Steam.
- **Backend:** Containerized Node/Express service (Docker) deployed to a managed host (Render/Fly.io/Railway), horizontally scalable behind a load balancer; stateless (all state in Postgres).
- **Database/Auth/Storage:** Fully managed Supabase project (single source of truth for Auth, Postgres, Storage).

---

## 41. Security

### 41.1 Authentication

- All identity managed by **Supabase Auth** (email/password, with optional OAuth providers as a future enhancement). Passwords never touch the game's own backend in plaintext — Supabase Auth handles credential storage and issuance of JWTs.

### 41.2 Authorization

- Every table with user-owned data enforces **Row Level Security (RLS)**: policies restrict `SELECT/INSERT/UPDATE/DELETE` to rows where `user_id = auth.uid()`, except public-read tables (`leaderboard_entries` SELECT is public; INSERT restricted to the owning authenticated user).
- The Express backend uses the **Supabase service role key** only for privileged, validated operations (e.g., granting XP after server-side score validation) — never exposed to the client.

### 41.3 JWT

- Supabase issues short-lived **access tokens (JWT, ~1 hour)** and longer-lived **refresh tokens**; the client stores tokens in memory + `httpOnly`-equivalent secure storage where platform allows (Electron: OS keychain via `safeStorage`; Web: memory + secure refresh flow, avoiding `localStorage` for the access token to reduce XSS token theft risk).
- Backend middleware (`authMiddleware.js`) verifies JWT signature and expiry on every protected route.

### 41.4 HTTPS

- All client-server traffic enforced over **HTTPS/TLS 1.2+** in every environment, including local development via mkcert-generated certs for parity; HTTP requests are redirected/rejected in production.

### 41.5 Password Hashing

- Handled entirely by Supabase Auth (bcrypt-based hashing under the hood); the game backend never stores or processes raw passwords.

### 41.6 Row Level Security

- Example policy (`mission_progress`):
```sql
alter table mission_progress enable row level security;

create policy "Users can view their own mission progress"
  on mission_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert their own mission progress"
  on mission_progress for insert
  with check (auth.uid() = user_id);
```
- `leaderboard_entries` uses a public-select / owner-only-insert policy pair to allow anonymous leaderboard browsing while preventing spoofed submissions.

### 41.7 Input Validation

- All Express routes validate request bodies with a schema library (e.g., Zod/Joi) in `middleware/validateRequest.js` before touching the database — rejecting malformed types, out-of-range scores, and unexpected fields.
- Parameterized queries only (Supabase client / `pg` prepared statements) — no raw string-concatenated SQL, eliminating SQL injection vectors.

### 41.8 Anti-Cheat Basics

- **Server-side score validation:** the backend recomputes plausibility bounds for a submitted score (max possible score per mission/difficulty, minimum mission duration) and rejects/flags outliers rather than trusting client-reported numbers outright.
- **Rate limiting:** `rateLimiter.js` middleware caps mission-completion and leaderboard-submission requests per user/IP window to blunt scripted submission spam.
- **Idempotency/replay protection:** each `mission_progress` row is single-use for reward granting (`status` transitions are one-directional; a completed row cannot be re-completed for duplicate rewards).
- **Telemetry flags:** anomalous patterns (e.g., impossible time-to-completion, repeated identical score submissions) are logged for manual review rather than auto-banning, avoiding false-positive bans.

---

## 42. Performance Goals

| Metric | Target |
|---|---|
| Frame Rate | 60 FPS sustained on Recommended hardware; 30 FPS floor on Minimum hardware |
| Simulation Tick Rate | 10 Hz fixed-step crowd simulation, decoupled from render loop |
| Load Time (Web, cached) | < 3 seconds to Main Menu after first load |
| Load Time (Web, cold) | < 8 seconds on a 25 Mbps connection |
| Memory Footprint | < 500 MB browser tab memory during a mission |
| Max Concurrent Rendered Agents | 150 individually-rendered crowd sprites + density-tile abstraction for overflow |
| Max Concurrent Particles | 400 |
| API Response Time (p95) | < 200ms for standard CRUD routes; < 400ms for leaderboard ranked queries |
| Leaderboard Query at Scale | Sub-second at 1M+ rows via composite index on (`mission_id`, `difficulty_id`, `score DESC`) |

---

## 43. Minimum Hardware Requirements

| Component | Requirement |
|---|---|
| OS | Windows 10 / macOS 11 / Ubuntu 20.04 (or equivalent) / any evergreen browser |
| Processor | Dual-core 2.0 GHz |
| Memory | 4 GB RAM |
| Graphics | Integrated GPU with WebGL 1.0 support |
| Storage | 500 MB available space |
| Network | Broadband internet (required for Auth, Leaderboard, Cloud Save) |
| Browser (Web target) | Chrome 100+, Firefox 100+, Safari 15+, Edge 100+ |

---

## 44. Recommended Hardware

| Component | Requirement |
|---|---|
| OS | Windows 11 / macOS 13+ / Ubuntu 22.04+ |
| Processor | Quad-core 3.0 GHz+ |
| Memory | 8 GB RAM |
| Graphics | Dedicated GPU or modern integrated GPU with WebGL 2.0 |
| Storage | 1 GB available space (SSD) |
| Network | Stable broadband, < 100ms latency to backend region |

---

## 45. Development Roadmap

| # | Milestone | Deliverable |
|---|---|---|
| 1 | Project Setup & Tooling | Monorepo scaffold, Phaser 3 + Vite client boilerplate, Express server boilerplate, CI pipeline |
| 2 | Supabase Project Bootstrap | Auth config, initial Postgres schema migration, RLS baseline |
| 3 | Core Rendering Pipeline | Tilemap loader, camera system, base scenes (Boot/Preload/MainMenu) |
| 4 | Unit Movement & Pathfinding | A* navmesh grid, order queueing, unit behavior tree v1 |
| 5 | Crowd Simulation Prototype | Density grid, boids flocking, mood diffusion v1 |
| 6 | HUD & Objective System v1 | Meter bars, objective panel, radial command menu |
| 7 | Mission Data Pipeline | JSON mission schema, MissionScene loader, Deployment phase |
| 8 | Director AI v1 | Weighted dynamic event selection, timeline-event scripting |
| 9 | Failure/Victory Condition System | Crush detection, meter-collapse checks, scoring formula |
| 10 | Civic Organizer Campaign — Missions 1-3 | Playable vertical slice, Meera narrative intro |
| 11 | Public Safety Campaign — Missions 1-3 | Playable vertical slice, Raghav narrative intro |
| 12 | Backend API v1 | Auth, Profile, Missions routes wired to Supabase |
| 13 | XP/Level/Currency Systems | Server-side reward calculation, profile persistence |
| 14 | Inventory System | Item data, shop UI, equip/loadout logic |
| 15 | Skill Tree System | Two trees, unlock/respec logic, effect application |
| 16 | Reputation System | Rolling reputation calc, tier effects, narrative variant hooks |
| 17 | Achievements System | Achievement definitions, unlock triggers, UI |
| 18 | Leaderboard System | Ranked queries, submission validation, Leaderboard UI |
| 19 | Remaining Campaign Missions (4-10, both campaigns) | Full 20-mission content build-out |
| 20 | Moral Dilemma Missions (Mission 8 both campaigns) | Branching consequence scripting, epilogue variants |
| 21 | Audio Implementation | AudioManager, adaptive music layering, full SFX pass |
| 22 | VFX & Animation Pass | Particle systems, sprite animation sets, weather effects |
| 23 | Accessibility Pass | Colorblind modes, subtitles, visual SFX cues, remappable controls |
| 24 | Cloud Save & Cross-Session Continuity | Save slots, `save_games` table, resume flow |
| 25 | Anti-Cheat & Security Hardening | Server-side score validation, rate limiting, RLS audit |
| 26 | Performance Optimization Pass | LOD crowd rendering, particle budget enforcement, profiling |
| 27 | Electron Packaging (Win/Mac/Linux) | Signed/notarized builds, auto-update scaffolding |
| 28 | Daily Scenario & Challenge Missions | Seeded scenario generator, dedicated leaderboard segment |
| 29 | QA, Balancing & Playtesting | Full regression pass, difficulty tuning, balance patch |
| 30 | Launch Candidate & Release | Store page/build submission, marketing assets, v1.0 ship |

---

## 46. Estimated File Count

| Category | Estimated Files |
|---|---|
| Client — Scenes | ~15 |
| Client — Entities (Units/Crowd) | ~12 |
| Client — Systems | ~14 |
| Client — UI Components | ~15 |
| Client — API modules | ~8 |
| Client — Data (JSON: 20 missions + items/skills/achievements) | ~26 |
| Client — Assets (sprites, tilemaps, audio combined) | ~350+ |
| Server — Routes/Controllers/Services/Middleware | ~30 |
| Database — Migrations & Seeds | ~14 |
| Tests (unit + integration) | ~60 |
| Config/Docs/CI | ~15 |
| **Total (code + data + config, excluding raw art/audio binaries)** | **~210 files** |
| **Total including estimated art/audio asset files** | **~560+ files** |

---

## 47. Estimated Lines of Code

| Layer | Estimated LOC |
|---|---|
| Client — Scenes | 4,500 |
| Client — Entities & Systems | 6,000 |
| Client — UI Components | 3,500 |
| Client — API Layer | 1,200 |
| Client — Mission/Data Definitions (JSON, counted as data not code) | (excluded) |
| Server — Routes/Controllers/Services/Middleware | 4,000 |
| Database — SQL Migrations & Seeds | 1,500 |
| Tests (unit + integration) | 3,500 |
| **Total Estimated LOC (JS + SQL)** | **~24,200 LOC** |

---

## 48. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Crowd simulation performance degrades on low-end/mobile-web hardware | Medium | High | LOD density-tile abstraction, particle/agent caps, early profiling (Milestone 26) |
| Thematic sensitivity — depicting civil demonstrations could be misread as political commentary | Medium | High | Apolitical framing of the Ordinance, dual respectful campaigns, editorial review pass, clear "no real-world political stance" disclaimer |
| Scope creep on 20-mission narrative content | High | Medium | Data-driven mission schema to parallelize content authoring; strict milestone gating (Milestone 19) |
| Supabase RLS misconfiguration exposing user data | Low | High | Mandatory RLS policy review + automated policy tests before each release (Milestone 25) |
| Leaderboard cheating/score spoofing | Medium | Medium | Server-side score plausibility checks, rate limiting, anomaly logging (Section 41.8) |
| Cross-platform Electron packaging/signing issues (macOS notarization) | Medium | Medium | Early Electron packaging spike (Milestone 27), CI-based build verification |
| Adaptive music/audio middleware complexity delays polish | Low | Medium | Stub layered audio early, iterate incrementally (Milestone 21) |
| Difficulty balancing across 4 tiers x 20 missions | High | Medium | Dedicated QA/balance milestone (Milestone 29), telemetry-informed tuning |
| Accessibility requirements discovered late | Medium | Medium | Dedicated Accessibility Pass milestone (Milestone 23), not left to the end |

---

## 49. Future DLC Ideas

- **"Monsoon Season"** — A weather-driven scenario pack introducing flash flooding as a new environmental hazard affecting both campaigns' crowd routing.
- **"The Election Rally"** — A new event type (political rally rather than protest) with new crowd behaviors (partisan chanting factions) and new missions for both campaigns.
- **"Night Shift"** — Nighttime variants of Circle Maidan missions with visibility mechanics (flashlights, streetlight sabotage events) and new lighting VFX.
- **"Community Liaison" Campaign 3** — A new playable role (city ombudsperson) mediating directly between the Civic Organizer and Public Safety factions, unlocking a three-way narrative perspective.
- **Map Pack: "Riverside District"** — A brand-new map (different geometry, different chokepoints) reusing all core systems for Free Play/Challenge/Daily Scenario modes.
- **"Youth Marshal Corps"** — New unit types and skill-tree branch focused on youth volunteer coordination and school-safety scenarios.
- **Esports/Community Challenge Mode** — Weekly community-designed scenario voting, with top community-submitted scenarios rotated into the Daily Scenario pool.
- **Replay Sharing & Spectator Mode** — Export/share mission replays with friends, plus a spectator UI for viewing others' top leaderboard runs.

---

## 50. Conclusion

CJP set out to prove that a strategy-simulation game can generate real tension, mastery, and emotional stakes **without violence as its core interaction** — by making crowds, communication, and care the primary systems worth mastering. By staging both campaigns on the same day, in the same city, from two legitimate and cooperative perspectives, CJP reframes "public safety versus public assembly" as a shared logistical and human challenge rather than an adversarial one.

The technical foundation — a single shared Phaser 3 simulation core, a clean Node/Express + Supabase backend, a fully specified database and API layer, and a milestone-driven 30-step roadmap — gives a development team everything needed to move from this document directly into production: mission data schemas to author content in parallel, a security model that's safe by default (RLS-first), and a progression/economy design that rewards mastery without resorting to pay-to-win mechanics.

CJP's north star remains simple: **the best outcome in Nandipur is the one where everyone goes home safe, and both the crowd's voice and the city's order are respected.** Every system in this document — from the mood-diffusion simulation to the shared reputation model to the dual skill trees — exists to make that outcome something the player has to *earn* through good judgment, not something the game hands them for free.

**End of Document.**
