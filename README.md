# The Prompt Guide: Visuals & Game Dev

*Vol. 01 · The Prompt Guide Series (SuperiorTitan)*

An offline-first, interactive visual and game-development prompt reference covering **100+ illustrated terms (113 total)**, **3 side-by-side comparisons**, **14 symptom-to-fix diagnostics**, and **6 workflow templates**—with every prompt synced live across **6 engines** (**Roblox Studio**, **Godot 4**, **Unreal Engine 5**, **Unity**, **Blender**, and **Three.js / WebGL**) plus AI image generation.

![The Prompt Guide: Visuals & Game Dev](og-cover.jpg)

## What's Inside

- **5 Production Acts · 20 Chapters · 100+ Terms (113 total)** ordered the way games are actually built:
  1. **Act I — Foundations, Art Styles, Game Feel, AI, Genres, Progression & Encounters:** Clean architecture / FSMs, F3 debug overlays, surgical bug fixing, versioned saves, **8 Art Styles & VFX**, atmosphere, **game feel, juice & weapon craft**, cameras, level metrics, enemy AI, **24 core game genres** (FPS, Boomer & Arena, Tactical One-Life, Hero Shooters, Looter Shooter, Battle Royale, MOBA, Linear Story Campaigns & Immersive Sims, Horror, RPGs, Survival/Roguelike, Open World, Platformer, Fighting & 3D Arena Brawlers, Flight, Superhero, Racing, Sports, RTS, Cozy, Cards, Stealth & Party), **Onboarding, Class Systems & Subclasses, XP Curves, Weapon Attachments, Main/Side Quests & Wayfinding, Inventory & Storage Systems & Living Economies**, plus **Multi-Phase Bosses & 3-Player Dungeons, Large-Group Raids & World Bosses, Fair Loot Drops, Player-First Earned Rewards & Small/Large Easter Eggs**
  2. **Act II — Characters, Materials & Water:** Animation principles, blend trees, procedural IK, spring physics, PBR roughness wear, SSS, anisotropy, iridescence, Fresnel, puddles, refraction & ray-traced reflections
  3. **Act III — Lighting, Audio & UI:** Global illumination, HDRI/IBL, practical neon, god rays, AO, contact shadows, chiaroscuro, caustics, 3D spatial audio, wall occlusion, adaptive music, layered foley, responsive HUDs, unified input, colorblind clarity & accessibility
  4. **Act IV — Multiplayer, Social Hubs, Live Events & Game Modes:** PvP server authority & lag compensation, Co-Op/PvE scaling & revives, PvEvP extraction loops, match lifecycle FSMs, **Ranked MMR ladders (Copper–Diamond) with Peak-Rank earned prestige rewards**, **Community Hubs, Friends Lists & Social Systems**, **Community Events & Seasonal Festivals**, and **Major Updates, Patch Safety & Fair DLC Expansions**
  5. **Act V — Optics, Performance & Modding:** ACES/AgX color grading, bokeh, bloom & halation, anamorphic flares, anisotropic filtering, MSAA/FXAA/TAA, DLSS/FSR/XeSS, GPU instancing, LODs, occlusion culling, ORM atlasing & safe sandboxed modding
- **Interactive Tools:**
  - **6-Engine Live Switcher** (bottom bar) — rewrites every card, diagnostic fix, workflow template, and PDF export to your chosen engine
  - **Fix My Visuals, Feel, AI & MP** — 14 symptom-to-fix diagnostic cards
  - **Live Look-Dev Playground** — real-time WebGL PBR, rim light, fog, bokeh, color temp, and ACES sliders that generate live copy-paste prompts
  - **Interactive Before/After Split Sliders** + **Full-Screen Split Inspector** (compare any 2 terms)
  - **6-Engine Rosetta Stone** — side-by-side property & API translator
  - **Live Prompt Builder** — stack terms, check conflicts/synergies, save project style guides locally, and export Markdown (`.md`)
  - **Client-Side Multi-Page PDF Exporter** — generates a complete engine-specific PDF right in the browser with zero external services

## Running Locally (100% Offline)

This project has **zero npm dependencies**, **zero remote scripts**, and **zero outbound network requests** (fonts are bundled locally under `fonts/`).

### Option A — Windows PowerShell (Recommended)
Run the included local-only preview server from the project folder:

```powershell
pwsh -NoProfile -File .\serve.ps1
```

Then open **http://localhost:4173/** in your browser. (`serve.ps1` binds strictly to `127.0.0.1` / `localhost`, sets strict CSP/security headers, and lets the `PDF` button save exports directly into the folder.)

### Option B — Any Static Web Server (macOS / Linux / Windows)
```bash
python3 -m http.server 4173
```
Then open **http://localhost:4173/**.

*(Opening `index.html` directly via `file://` also works offline using live WebGL shaders; running a local static server enables the 25 bundled AI example plates via `images/manifest.json`.)*

## Security, Privacy & Integrity

- **Zero Outbound Requests:** Strict Content-Security-Policy (`default-src 'self'`, `script-src 'self'`, `font-src 'self'`, `connect-src 'self'`). No analytics, no trackers, no third-party CDNs.
- **Local-Only Storage:** Saved style guides and starred terms stay strictly in your browser's `localStorage`.
- **Checksums:** Run `pwsh -NoProfile -File .\verify-checksums.ps1` to verify all tracked files against `SHA256SUMS.txt`. To verify authenticity of a downloaded archive, compare `SHA256SUMS.txt` against the checksums posted separately on the GitHub Releases page.
- **Visual Examples:** The 25 plates labeled **AI Example** are AI-generated visual examples showing what each prompt produces; all other illustrations are real-time procedural WebGL shaders.

## License

Free to read and share non-commercially; commercial rights reserved by SuperiorTitan (see [LICENSE](LICENSE)):

- **Guide text, editorial compilation, prompts, diagrams & example plates (`images/`):** [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)
- **Static viewer scripts & shaders (`app.js`, `playground.js`, `pdf-export.js`, `shaders.js`, `serve.ps1`):** [MIT License](LICENSE)
- **Bundled local fonts (`fonts/` — Inter, Newsreader, JetBrains Mono):** [SIL Open Font License 1.1](https://openfontlicense.org)
