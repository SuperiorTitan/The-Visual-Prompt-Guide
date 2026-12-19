// The Visual Prompt Guide — Expansion Pack:
// 4 New Chapters (16 Illustrated Terms across all 6 Engines):
//   - Clean Architecture, Debugging & Anti-Spaghetti
//   - Gameplay Cameras, Level Metrics & Enemy AI
//   - Game UI, Controls & Accessibility
//   - Multiplayer, Netcode & Game Modes (PvP / PvE / Co-Op / PvEvP)
// Plus Vibe-Coder Meta-Prompts, Extra Troubleshooting Fixes, Rosetta Stone Rows,
// Builder Advisor Rules, Genre Bibles & Canonical 5-Act Production Ordering (17 Chapters / 68 Terms)

(function () {
  const D = window.GUIDE_DATA;
  const EP = window.ENGINE_PROMPTS || (window.ENGINE_PROMPTS = {});
  if (!D) return;

  D.meta.subtitle = "100+ game-dev, art-style, genre, boss/raid & multiplayer prompts—built to copy, paste, and ship.";
  D.meta.edition = "Complete 20-Chapter · 6-Engine Edition";

  // -------------------------------------------------------------------------
  // 1. FIVE NEW CHAPTERS (Merging Art Styles + Stylization into Chapter 02; Weapon Craft in Game Feel)
  // -------------------------------------------------------------------------
  const stylCh = D.chapters.find((c) => c.id === "stylization");
  if (stylCh) {
    stylCh.title = "Game Art Styles, Stylization & VFX";
    stylCh.summary = "Photorealistic PBR, pixel art & HD-2D, retro PS1 low-poly, voxel/comic-ink, cel shading, painterly PBR, dioramas, and VFX.";
  }
  const feelCh = D.chapters.find((c) => c.id === "gamefeel");
  if (feelCh) {
    feelCh.title = "Game Feel, Juice & Weapon Craft";
    feelCh.summary = "Coyote time, hitstop freeze frames, trauma camera shake, combat telegraphing, and distinct weapon feel archetypes.";
  }

  const newChapters = [
    {
      id: "architecture",
      title: "Clean Architecture, Debugging & Anti-Spaghetti",
      summary: "Finite state machines, live F3 debug overlays, surgical bug-fixing, and versioned crash-safe saves."
    },
    {
      id: "gameplay-ai",
      title: "Gameplay Cameras, Level Metrics & Enemy AI",
      summary: "Wall-safe spring-arm cameras, human-scale level grids, NavMesh steering, and Attack Token combat loops."
    },
    {
      id: "game-genres",
      title: "Game Genres & Core Archetypes",
      summary: "24 flagship genres: FPS, Boomer/Arena, Tactical One-Life, Hero Shooters, Looter, Battle Royale, MOBA, Linear Story/Immersive Sim, Horror, RPGs, Survival/Roguelike, Open World, Platformer, Fighting & 3D Arena Brawlers, Flight, Superhero, Racing, Sports, RTS, Cozy, Cards, Stealth & Party."
    },
    {
      id: "progression-rewards",
      title: "Onboarding, Classes, Progression, Quests & Economies",
      summary: "Play-first onboarding, class systems & subclasses, XP curves & skill trees, weapon attachments/unlocks, main/side quests & markers, inventories & storage, and balanced economies & crafting."
    },
    {
      id: "encounters-world",
      title: "Bosses, Dungeons, Raids, Rewards & Secrets",
      summary: "Multi-phase bosses, 3-player Dungeons & Trio Encounters, Large-Group Raids & World Bosses, fair loot drops & pity protection, earned rewards, and small & large easter eggs."
    },
    {
      id: "ui-ux",
      title: "Game UI, Controls & Accessibility",
      summary: "Multi-screen safe-margin HUDs, keyboard/gamepad/touch input parity, colorblind clarity, and accessibility suites."
    },
    {
      id: "multiplayer",
      title: "Multiplayer, Social Hubs, Live Events & Game Modes",
      summary: "Server authority & lag compensation, Co-Op scaling/revives, PvEvP extraction, match lifecycles, Ranked Copper–Diamond ladders, social hubs & friends lists, and community events, updates & DLC."
    }
  ];
  newChapters.forEach((c) => D.chapters.push(c));

  // -------------------------------------------------------------------------
  // 2. SIXTEEN NEW ILLUSTRATED TERMS (All 6 Engines + AI Image)
  // -------------------------------------------------------------------------
  const newTerms = [
    // --- ARCHITECTURE & ANTI-SPAGHETTI ---
    {
      id: "fsm-modular-architecture",
      chapterId: "architecture",
      categoryTag: "ANTI-SPAGHETTI ARCHITECTURE",
      title: "Finite State Machines (FSM) & Modular Decoupling",
      visualId: "term_arch_fsm",
      image: "images/term_arch_fsm.jpg",
      gpuCost: "Zero GPU · Cleaner CPU",
      tldr: "Replace tangled boolean flags (`isJumping && !isDashing && !isStunned`) with explicit State Machines and decoupled Event Buses so adding a new mechanic never breaks five old ones.",
      inDepth:
        "A common reason vibe-coded and indie games stall at week three is the **1,500-line God Script** packed with nested `if` flags. The moment you ask an AI agent to add a wall-jump or parry, it accidentally breaks crouching and sprinting because every state touches every variable.\n\nA **Finite State Machine (FSM)** enforces one active state at a time (`Idle`, `Move`, `Jump`, `Attack`, `Stunned`), where each state lives in its own small file with `enter()`, `update(dt)`, and `exit()`. Pair FSMs with an **Event Bus / Signal pattern** (Health emits `onDamaged` instead of directly calling UI, Audio, and Camera Shake) so every system stays isolated, readable, and trivial for you or an AI agent to edit safely.",
      photoCue: "Four distinct glowing state capsules connected by clean directional transition paths, with one active amber state isolated from the rest.",
      proTip: "Enforce a strict rule when prompting AI agents: keep every script under ~250 lines with one responsibility, and communicate across systems via Signals/Events instead of cross-file direct references.",
      trySnippet: "explicit Finite State Machine (enter/update/exit) with decoupled Event Bus signals and zero tangled boolean flags",
      imagePrompt:
        "Clean editorial technical diagram of a glowing emerald and amber finite state machine graph on a dark slate blueprint grid, four crisp state capsules linked by luminous directional transition paths, minimalist clarity",
      gameDevPrompt:
        "Refactor player/entity logic into an explicit Finite State Machine (Idle, Move, Air, Attack, Hurt) with enter/update/exit hooks per state file and decoupled Signals/Events so UI, Audio, and VFX subscribe without tight coupling.",
      builderTokenImage: "clean modular node-graph state architecture diagram",
      builderTokenGame: "Explicit Finite State Machine (FSM) + Event Bus Decoupling (zero boolean spaghetti)"
    },
    {
      id: "debug-overlay-profiler",
      chapterId: "architecture",
      categoryTag: "BUG HUNTING & TELEMETRY",
      title: "Toggleable F3 Debug Overlays & Hitbox Visualizers",
      visualId: "term_arch_debug_hud",
      image: "images/term_arch_debug_hud.jpg",
      gpuCost: "Zero when Hidden",
      tldr: "Build a toggleable F3 debug HUD on day one showing live hitboxes, velocity vectors, AI state labels, FPS/frame-time bars, and active draw calls so bugs expose themselves in seconds.",
      inDepth:
        "Guessing why a sword swing missed or why an enemy got stuck wastes hours of frustrating back-and-forth with an AI coding agent. Senior studio engineers make invisible math **visible on screen** with a single hotkey (`F3` or `~`).\n\nDraw green hurtbox capsules, red active melee hitboxes, yellow velocity arrows, floating text tags above every NPC showing their current FSM state (`PATROL`, `FLANK`, `WINDUP`), and a tiny 16.6ms frame-time bar chart. Strip or gate debug overlays behind a dev flag before shipping so production players never see them.",
      photoCue: "A green physics hurtbox capsule next to a glowing red attack hitbox above a perspective debug grid, with a live 16.6ms frame-time bar chart top-left.",
      proTip: "When asking an AI agent to fix a tricky physics or collision bug, ask it to draw the live raycasts and colliders in debug mode first—you'll both spot the real root cause immediately.",
      trySnippet: "toggleable F3 debug overlay displaying hurtbox/hitbox gizmos, raycasts, NPC state labels, and 16.6ms frame-time graph",
      imagePrompt:
        "Technical 3D game engine viewport showing a crisp green capsule hurtbox, bright red spherical attack hitbox, subtle perspective floor grid, and sleek top-left emerald-amber 60fps frame-time bar graph",
      gameDevPrompt:
        "Build a toggleable F3 Debug Overlay (dev-only flag) rendering live physics hurtboxes/hitboxes, velocity & raycast gizmos, floating AI state labels, FPS + 16.6ms frame-time bars, and active entity/draw-call counts.",
      builderTokenImage: "technical engine viewport with glowing hitbox gizmos and telemetry graph",
      builderTokenGame: "Toggleable F3 Live Debug HUD (Hitboxes, Raycasts, AI State Labels & 16.6ms Frame Graph)"
    },
    {
      id: "surgical-bugfix-isolation",
      chapterId: "architecture",
      categoryTag: "REGRESSION SAFETY",
      title: "Surgical Bug Fixing, Repro Cases & Diff Safety",
      visualId: "term_arch_bugfix",
      image: "images/term_arch_bugfix.jpg",
      gpuCost: "Zero Runtime Cost",
      tldr: "Stop AI agents from breaking working features while fixing one bug: reproduce the exact root cause first, lock scope to the broken module, and add a tiny automated sanity check.",
      inDepth:
        "A familiar frustration when coding with AI: you ask it to fix a jump bug, and it silently rewrites half your movement controller, deletes your coyote time, and breaks audio. The fix is **three-step surgical prompting**.\n\nFirst, require the agent to **diagnose and explain the exact line causing the bug** before editing anything. Second, explicitly **lock file scope** (*'Only modify `JumpState.gd`; do not alter unrelated movement or camera files'*). Third, add defensive invariants (clamped delta-time `dt = min(dt, 0.05)` so alt-tabbing never launches players through floors, null checks, and a quick repeatable test harness) so fixed bugs stay fixed.",
      photoCue: "A precision golden targeting loupe isolating one single crimson fault tile inside a clean 5x5 grid of untouched healthy emerald modules.",
      proTip: "Always clamp frame `dt` (`min(dt, 0.05)`) in physics/movement loops—90% of 'player fell through the floor after lag spike' bugs vanish instantly.",
      trySnippet: "root-cause-first surgical bug fix with strict file scope lock, clamped delta-time invariants, and zero collateral rewrites",
      imagePrompt:
        "Minimalist dark architectural grid of twenty-four healthy emerald square tiles and one crimson fault tile isolated cleanly inside a glowing golden circular precision reticle, crisp editorial clarity",
      gameDevPrompt:
        "Enforce surgical bug-fix architecture: clamp frame delta-time (max 0.05s) to prevent tunneling on lag spikes, guard all entity/component lookups against null/destroyed references, log structured error context with module tags, and isolate fixes to the root-cause module.",
      builderTokenImage: "precision targeting reticle isolating a single fault tile in a clean modular grid",
      builderTokenGame: "Regression-Safe Defensive Architecture (Clamped dt, Null Guards & Structured Error Logging)"
    },
    {
      id: "versioned-save-persistence",
      chapterId: "architecture",
      categoryTag: "DATA INTEGRITY",
      title: "Versioned Save/Load & Atomic Persistence",
      visualId: "term_arch_saves",
      image: "images/term_arch_saves.jpg",
      gpuCost: "Zero GPU · Safe Disk I/O",
      tldr: "Embed a `schemaVersion` inside every save file, run forward migrations when you update your game, and write atomically (temp file → rename + backup) so crashes never corrupt player progress.",
      inDepth:
        "Writing JSON directly over `save.json` looks simple until a power flicker or crash happens mid-write—leaving the player with a 0-byte corrupted file and 40 hours lost. Even worse, adding one new inventory field in v1.2 can crash everyone loading v1.1 saves.\n\nReliable save systems follow three rules: (1) include `schemaVersion: 2` at the top of every save and run sequential migration functions (`v1 -> v2 -> v3`) on load; (2) write to `save.json.tmp`, flush, copy the old save to `save.json.bak`, then atomically rename `.tmp` over `save.json`; and (3) validate every loaded field with safe defaults and min/max clamps.",
      photoCue: "Concentric emerald and gold versioned vault rings protecting an atomic core capsule representing safe forward-migrated save data.",
      proTip: "Never serialize raw engine objects or binary memory dumps directly—serialize a clean, explicit plain-data DTO (Data Transfer Object) so refactoring internal classes never breaks old saves.",
      trySnippet: "versioned JSON save DTO with schema migrations (v1->v2), atomic temp-file swap + .bak fallback, and safe defaults",
      imagePrompt:
        "Minimalist dark studio diagram of concentric glowing emerald and gold vault rings surrounding a radiant atomic data core capsule, clean precision engineering aesthetic",
      gameDevPrompt:
        "Implement a versioned SaveManager storing explicit plain-data DTOs with schemaVersion, sequential migration functions, atomic temp-file-and-rename writes with .bak fallback recovery, and strict validation clamps on load.",
      builderTokenImage: "concentric glowing emerald-gold versioned vault rings around an atomic core",
      builderTokenGame: "Versioned Save/Load System (schemaVersion migrations, Atomic Write + .bak Recovery)"
    },

    // --- GAMEPLAY CAMERAS, METRICS & ENEMY AI ---
    {
      id: "spring-arm-gameplay-camera",
      chapterId: "gameplay-ai",
      categoryTag: "GAMEPLAY CAMERA",
      title: "Spring-Arm Wall Collision & Look-Ahead Cameras",
      visualId: "term_gp_camera",
      image: "images/term_gp_camera.jpg",
      gpuCost: "Very Low (1 Spherecast)",
      tldr: "Mount third-person cameras on a sphere-cast Spring Arm that pulls in smoothly before hitting walls, fades blocking foreground props, and shifts gently ahead of player movement.",
      inDepth:
        "A stiff camera parented directly behind a character will clip straight through bedroom walls, let pillars block the player's body, and feel claustrophobic in tight hallways. Every AAA third-person game uses a **Spring Arm with SphereCast/ShapeCast collision** (never a thin raycast, which still lets the camera lens corner clip geometry!).\n\nPull the camera *in* rapidly when a wall approaches so it never penetrates geometry, then ease it *back out* gently once clear so it never yanks nauseatingly. In 2D and top-down/isometric games, add subtle **Velocity Look-Ahead** (shifting the camera slightly in the direction of movement or aim) so players can always see incoming threats.",
      photoCue: "Top-down blueprint of a glowing golden camera spring arm retracting smoothly from a solid wall while keeping a clear teal frustum view over the hero.",
      proTip: "Always use a SphereCast (radius ~0.25m) rather than a 0-width Raycast for camera collision, and dither-fade the player mesh cleanly if the camera pulls closer than 0.6m.",
      trySnippet: "sphere-cast third-person spring-arm camera with fast pull-in / damped pull-out, look-ahead offset, and near-clip player fade",
      imagePrompt:
        "Crisp top-down technical blueprint showing a golden camera spring arm retracting cleanly beside a dark architectural wall while casting a translucent teal viewing cone over a cyan hero marker",
      gameDevPrompt:
        "Build a Spring-Arm gameplay camera using SphereCast wall-collision (fast pull-in, smoothly damped pull-out), subtle velocity/aim look-ahead offset, pitch clamping (-65 to +70 deg), and automatic dither-fade if closer than 0.6m to the player.",
      builderTokenImage: "top-down spring-arm camera frustum diagram retracting smoothly from a wall",
      builderTokenGame: "Sphere-Cast Spring-Arm Camera (Wall Pull-In, Damped Recovery & Look-Ahead Offset)"
    },
    {
      id: "level-metrics-sightlines",
      chapterId: "gameplay-ai",
      categoryTag: "LEVEL DESIGN",
      title: "Level Metrics, Scale Grids & Sightline Wayfinding",
      visualId: "term_gp_metrics",
      image: "images/term_gp_metrics.jpg",
      gpuCost: "Zero Runtime Cost",
      tldr: "Lock standard character metrics on day one (jump height, doorway width, cover height) and guide players naturally with sunlit doorways, value contrast, and leading sightlines instead of ugly HUD arrows.",
      inDepth:
        "AI-generated 3D levels often feel strangely off because doors are 4 meters tall, hallways are too narrow for third-person cameras, and jump gaps don't match the character's jump arc. Before building art, define a **1-page Level Metrics Bible** tied to your player capsule: e.g., Character = `1.8m`, Single Doorway = `1.4m × 2.4m`, Third-Person Hallway = `≥ 3.5m` wide, Chest Cover = `1.1m`, Max Jump Height = `1.5m`.\n\nPair locked metrics with **Sightline Wayfinding**: frame every exit or objective with warmer/brighter light pools, architectural lines, and color/value contrast against darker side walls so players instinctively know where to go without opening a map.",
      photoCue: "A standardized 1-meter greybox corridor with a cyan 1.8m human scale reference leading straight toward a warm sunlit golden exit doorway.",
      proTip: "Third-person games need doorways and corridors ~1.5x wider and ceilings ~1.3x taller than real-world architecture so the over-the-shoulder camera has room to breathe.",
      trySnippet: "standardized 1m level metrics grid (1.8m hero, 3.5m halls, 1.1m cover) with warm sunlit doorway sightline wayfinding",
      imagePrompt:
        "Architectural greybox corridor rendered with crisp teal 1-meter perspective floor grid, cyan 1.8-meter human scale reference silhouette, and a warm sunlit golden doorway beacon straight ahead",
      gameDevPrompt:
        "Enforce standardized Level Design Metrics (1 unit = 1m, hero 1.8m, third-person hallways >= 3.5m wide, doorways >= 1.6m x 2.5m, chest cover 1.1m, jump clearance synced to character controller) and greybox key sightlines with warm light beacons marking main paths.",
      builderTokenImage: "standardized 1-meter architectural greybox grid with sunlit doorway sightline",
      builderTokenGame: "Standardized Level Metrics Grid (Hero/Door/Cover/Jump Ratios) + Lit Sightline Wayfinding"
    },
    {
      id: "navmesh-local-avoidance",
      chapterId: "gameplay-ai",
      categoryTag: "NPC NAVIGATION",
      title: "NavMesh Pathfinding & Local Avoidance (RVO)",
      visualId: "term_gp_navmesh",
      image: "images/term_gp_navmesh.jpg",
      gpuCost: "Low (Throttled Repath)",
      tldr: "Guide enemies cleanly around walls and doorways using baked NavMesh regions plus RVO local avoidance—throttling repaths to 3–5 Hz so crowds never freeze the CPU or pile into corners.",
      inDepth:
        "Telling an enemy to simply `move_toward(player.position)` guarantees they will faceplant into the first crate or doorway they meet. A **Navigation Mesh (NavMesh)** pre-computes walkable convex polygons with agent radius/slope clearance so A* pathfinding routes intelligently around pillars, stairs, and rooms.\n\nTwo pro rules make NavMesh AI feel sharp instead of janky: (1) enable **Local Avoidance (RVO / Crowd Separation)** so 10 zombies fan out around each other instead of merging into one overlapping blob; and (2) **stagger/throttle path recalculation** to every 200–350ms (randomized per agent) instead of every frame!",
      photoCue: "A curved golden A* path routing smoothly over a triangulated teal NavMesh floor cleanly around a red-outlined obstacle pillar.",
      proTip: "Add a tiny 'stuck watchdog' (if an AI moves < 0.15m over 1.2s while pursuing, pick an alternate flank waypoint or hop off-mesh link) so NPCs never soft-lock quests.",
      trySnippet: "NavMesh A* pathfinding with agent radius clearance, RVO crowd separation, staggered 4Hz repath throttling, and stuck recovery",
      imagePrompt:
        "Clean top-down game-engine tactical view of a glowing triangulated teal NavMesh floor carved around a red-bordered obstacle pillar with a smooth golden A-star path curving cleanly from start to goal",
      gameDevPrompt:
        "Set up NavMesh pathfinding with proper agent radius/height clearance, enable RVO/local crowd avoidance so enemies fan out instead of stacking, stagger path repath intervals to 0.25-0.35s per agent, and add a stuck-detection fallback.",
      builderTokenImage: "triangulated glowing teal NavMesh diagram with smooth golden A-star path around obstacle",
      builderTokenGame: "NavMesh Pathfinding + RVO Crowd Separation + Staggered 4Hz Repath & Stuck Watchdog"
    },
    {
      id: "enemy-ai-attack-tokens",
      chapterId: "gameplay-ai",
      categoryTag: "COMBAT DESIGN",
      title: "Enemy AI State Loops & Attack Token Systems",
      visualId: "term_gp_tokens",
      image: "images/term_gp_tokens.jpg",
      gpuCost: "Very Low (CPU)",
      tldr: "Limit how many enemies can attack simultaneously using a shared Attack Token Pool (e.g., 1–2 tokens) while other enemies circle, taunt, and flank—making outnumbered combat intense yet fair.",
      inDepth:
        "When 6 AI enemies spot the player in a typical indie prototype, all 6 sprint straight in and swing on the exact same frame—causing instant unfair death with zero counterplay. Classics like *Batman: Arkham*, *DOOM Eternal*, *Halo*, and *Ghost of Tsushima* solve this with an **Attack Token Coordinator**.\n\nThe player holds a tiny pool of **Attack Tokens** (e.g., 1 on Normal, 2 on Hard). Enemies run a clear state loop (`Idle → Alert → Orbit/Flank → Request Token → Telegraph Wind-Up → Strike → Recover`). Only an enemy holding a token may commit to a strike; everyone else maintains menacing outer-ring spacing, barks warnings, or flanks until a token frees up.",
      photoCue: "A centered cyan player surrounded by four cool-blue orbiting flankers in the outer ring while one crimson enemy holding the golden Attack Token lunges inward.",
      proTip: "Give off-screen enemies a brief hesitation or loud directional audio bark before attacking so players are never cheap-shotted from behind the camera.",
      trySnippet: "Attack Token Coordinator (max 1-2 simultaneous attackers) with outer-ring circling flankers and clear wind-up telegraphs",
      imagePrompt:
        "Tactical top-down combat diagram with a glowing cyan hero in the center, four cool-blue enemies orbiting an outer ring, and one crimson attacker circled by a blazing golden attack token ring striking inward",
      gameDevPrompt:
        "Build a shared AttackTokenManager (1-2 concurrent attacker tokens per player) paired with an Enemy AI FSM (Idle, Chase, OrbitFlank, TelegraphWindup, Attack, Recover) so enemies space naturally around the player and take readable turns striking.",
      builderTokenImage: "tactical concentric combat ring diagram with golden attack token coordinator",
      builderTokenGame: "Enemy AI FSM + Attack Token Coordinator (Fair Multi-Enemy Spacing & Telegraphed Turns)"
    },

    // --- GAME UI, CONTROLS & ACCESSIBILITY ---
    {
      id: "responsive-hud-safe-margins",
      chapterId: "ui-ux",
      categoryTag: "UI & LAYOUT",
      title: "Responsive HUDs, Anchoring & Safe Margins",
      visualId: "term_ui_hud",
      image: "images/term_ui_hud.jpg",
      gpuCost: "Very Low",
      tldr: "Anchor every HUD panel to screen edges/corners with proportional scaling inside a 90% title-safe margin so menus look sharp on 16:9 desktops, 21:9 ultrawides, Steam Deck, and notched phones.",
      inDepth:
        "Hardcoding pixel offsets (`x = 1620, y = 940`) works only on the developer's monitor—the moment someone opens the game on a laptop, ultrawide, or phone, buttons clip off-screen or collide with the camera notch. Always build HUDs with **Anchor Presets** (top-left health, top-right minimap, bottom-center hotbar, center reticle) nested inside a **Safe Area Container** padded ~5% from screen edges.\n\nKeep the center 60% of the screen completely clear during gameplay, group related stats visually (Health + Stamina + Status together), and test at `1280×720`, `2560×1080` ultrawide, and `844×390` mobile portrait/landscape before shipping.",
      photoCue: "A glowing emerald title-safe boundary framing cleanly anchored top-left vitals, top-right minimap, bottom-right ammo, and an unobstructed center reticle.",
      proTip: "Use a base reference resolution (e.g., `1920×1080`) with uniform aspect-aware UI scaling and a minimum readable font size floor (`>= 14–16px` equivalent at 1080p) so Steam Deck/TV players can read text comfortably.",
      trySnippet: "edge-anchored responsive HUD inside a SafeArea container (90% safe margin) scaling cleanly across 16:9, 21:9, and mobile",
      imagePrompt:
        "Minimalist futuristic game HUD layout wireframe showing a glowing emerald title-safe frame, anchored top-left health and stamina bars, top-right circular radar, bottom-right weapon badge, and clean center reticle",
      gameDevPrompt:
        "Build a responsive HUD wrapped in a SafeArea margin container (5% inset + mobile notch awareness) using proper corner/edge anchors and 1920x1080 reference scaling so UI stays crisp and non-overlapping across 16:9, 21:9 ultrawide, Steam Deck, and mobile.",
      builderTokenImage: "clean edge-anchored HUD layout inside a glowing safe-margin frame",
      builderTokenGame: "Responsive Safe-Area HUD (Edge Anchors, Ultrawide & Mobile Notch Scaling)"
    },
    {
      id: "unified-input-abstraction",
      chapterId: "ui-ux",
      categoryTag: "CONTROLS & PARITY",
      title: "Unified Input Actions (Keyboard, Gamepad & Touch)",
      visualId: "term_ui_input",
      image: "images/term_ui_input.jpg",
      gpuCost: "Zero",
      tldr: "Bind gameplay to named Actions (`Jump`, `Interact`, `Dash`) instead of hardcoded keys—adding radial analog deadzones, dynamic button-prompt glyph swapping, and clean touch/gamepad parity.",
      inDepth:
        "Writing `if Input.is_key_pressed(KEY_SPACE)` directly inside movement scripts locks you into keyboard-only controls and makes rebinding impossible. Instead, route every control through an **Action Input Map** (`Move` Vector2, `Look` Vector2, `Jump`, `PrimaryAttack`, `Interact`) so Keyboard/Mouse, Xbox/PlayStation/Switch gamepads, and Mobile Touch buttons all fire the exact same gameplay events.\n\nTwo polish touches separate pro controls from amateur ones: (1) apply a **Scaled Radial Deadzone** (`~0.15` inner, `0.95` outer) with a smooth squared response curve on analog sticks to eliminate stick drift while keeping micro-aim precise; and (2) **auto-swap on-screen button glyphs** (`[E]` ↔ `(X)` ↔ `Tap`) the instant the player touches a different device.",
      photoCue: "A left analog stick radial deadzone curve paired with a color-coded diamond gamepad/action cluster representing unified cross-device input.",
      proTip: "Never use a per-axis axial deadzone alone—it makes diagonal movement snap awkwardly to 4 directions. Always use a **Scaled Radial Deadzone**.",
      trySnippet: "named Action Input Map supporting rebinding, scaled radial analog deadzone (0.15), and auto-swapping KB/Gamepad/Touch glyphs",
      imagePrompt:
        "Clean technical diagram showing a glowing cyan radial analog stick response ring with red inner deadzone on the left and a vibrant four-button diamond action cluster on the right, dark slate backdrop",
      gameDevPrompt:
        "Abstract all controls behind named Input Actions (Move, Look, Jump, Attack, Interact, Pause) supporting keyboard/mouse, gamepad (with 0.15 scaled radial deadzone + squared aim curve), and touch controls, with live input-glyph auto-swapping and key rebinding.",
      builderTokenImage: "radial analog deadzone diagram paired with unified four-action button cluster",
      builderTokenGame: "Unified Input Action System (KB/Gamepad/Touch Parity, Radial Deadzone & Live Glyph Swap)"
    },
    {
      id: "colorblind-readable-design",
      chapterId: "ui-ux",
      categoryTag: "VISUAL CLARITY",
      title: "Visual Readability & Colorblind-Safe Design",
      visualId: "term_ui_colorblind",
      image: "images/term_ui_colorblind.jpg",
      gpuCost: "Zero",
      tldr: "Never rely on red vs. green alone to tell friends from enemies—pair colorblind-safe palettes (Okabe-Ito sky-blue / gold / vermilion) with distinct shapes, icons, and strong luminance contrast.",
      inDepth:
        "Roughly 1 in 12 men (~8%) has red-green color vision deficiency (Deuteranopia/Protanopia). If your health pickups are green circles and poison hazards are red circles of the same brightness, millions of players literally cannot tell them apart in fast combat.\n\nFollow the **Double-Encoding Rule**: every critical gameplay signal uses BOTH a colorblind-friendly hue/brightness contrast AND a distinct silhouette or icon (e.g., Friendly = Sky-Cyan Circle, Objective = Bright Gold Diamond, Hazard = Vermilion Triangle with `!`). Quick test: squint or desaturate a screenshot to pure grayscale—if every threat and pickup is still instantly readable, your UI is rock-solid.",
      photoCue: "Three high-contrast Okabe-Ito gameplay markers pairing distinct shapes and luminance: Sky-Cyan Circle (Ally), Gold Diamond (Objective), and Vermilion Triangle (Hazard).",
      proTip: "Add a subtle 1–2px dark outline or soft drop-shadow behind bright world-space health bars and objective icons so they remain readable against both snow and pitch-black caves.",
      trySnippet: "double-encoded colorblind-safe UI markers (distinct Okabe-Ito hue + distinct silhouette shape + strong grayscale luminance contrast)",
      imagePrompt:
        "Crisp dark minimalist graphic design showcasing three glowing colorblind-safe gameplay markers: a sky-cyan circle, a bright gold diamond, and a vermilion triangle with luminous outlines",
      gameDevPrompt:
        "Apply colorblind-safe Double-Encoding across all UI, markers, and team indicators: pair Okabe-Ito high-contrast palettes (sky-blue/gold/vermilion) with distinct shapes/icons (circle/diamond/triangle) and dark outlines so every indicator stays legible in grayscale.",
      builderTokenImage: "three distinct high-contrast geometric colorblind-safe UI markers",
      builderTokenGame: "Colorblind-Safe Double-Encoded UI (Distinct Hue + Distinct Shape + Grayscale Contrast)"
    },
    {
      id: "accessibility-settings-suite",
      chapterId: "ui-ux",
      categoryTag: "INCLUSIVE SHIP POLISH",
      title: "Ship-Ready Accessibility Settings Suite",
      visualId: "term_ui_access",
      image: "images/term_ui_access.jpg",
      gpuCost: "Very Low",
      tldr: "Ship a clean Accessibility settings tab on day one: Camera Shake % slider, Closed Captions with speaker labels, FOV & Motion Blur toggles, Hold-to-Toggle options, and High-Contrast target outlines.",
      inDepth:
        "Accessibility isn't just good ethics—it directly improves comfort, reviews, and play-session length for *every* player (including people playing muted at night, on handhelds, or prone to motion sickness). Building these hooks cleanly while architecting your UI and camera takes under an hour, whereas bolting them on before launch is painful.\n\nInclude the **Core Six**: (1) Camera Shake Intensity (`0–100%`) & Motion Blur toggle; (2) Field of View slider; (3) Subtitles / Closed Captions with dark translucent backdrop and speaker tags; (4) Hold vs. Toggle options for Sprint/Aim/Crouch; (5) UI Text Scale (`100%–135%`); and (6) optional High-Contrast Silhouette Outlines for interactive items and enemies.",
      photoCue: "A crisp golden high-contrast silhouette outline around a hero figure above a dark-backed closed-caption subtitle bar with an amber speaker tag.",
      proTip: "Persist all accessibility settings in a dedicated `settings.json` / user profile loaded *before* the title screen opens so motion-sensitive players never get hit by full-strength intro shake.",
      trySnippet: "Accessibility Settings menu with Camera Shake %, FOV, Subtitles with dark backdrop/speaker tags, Hold/Toggle sprint, and High-Contrast outlines",
      imagePrompt:
        "Clean editorial UI visualization showing a hero silhouette wrapped in a luminous golden high-contrast accessibility outline above a sleek dark-backed closed-caption subtitle bar with amber speaker tag",
      gameDevPrompt:
        "Implement a persisted Accessibility Settings menu exposing Camera Shake Multiplier (0..1), Motion Blur toggle, FOV slider, Closed Captions (dark backdrop + speaker labels + text scale), Hold-vs-Toggle Sprint/Aim, and High-Contrast interactive outlines.",
      builderTokenImage: "golden high-contrast accessibility outline with crisp dark-backed subtitle bar",
      builderTokenGame: "Accessibility Suite (Shake %, FOV, Speaker Captions, Hold/Toggle & High-Contrast Outlines)"
    },

    // --- MULTIPLAYER, NETCODE & GAME MODES (PvP / PvE / Co-Op / PvEvP) ---
    {
      id: "mp-server-authority-pvp",
      chapterId: "multiplayer",
      categoryTag: "COMPETITIVE PvP NETCODE",
      title: "Server Authority, Prediction & Lag Compensation (PvP)",
      visualId: "term_mp_pvp",
      image: "images/term_mp_pvp.jpg",
      gpuCost: "Low · Fixed Tick Rate",
      tldr: "Never trust the client for damage, hits, or currency: validate every action on the authoritative server while using Client-Side Prediction, Entity Interpolation, and Lag-Compensated Hit Rewind so PvP feels crisp and cheat-proof.",
      inDepth:
        "In competitive PvP (shooters, fighters, arenas), trusting a client's `'I dealt 100 damage!'` packet means exploiters can break the lobby immediately. The core rule of multiplayer is **Server Authority**: clients only send *inputs* (`moveDir`, `fireTimestamp`, `aimRay`), and the server owns health, ammo, cooldowns, and hit validation.\n\nTo keep server authority from feeling laggy at 80ms ping, stack three proven netcode pillars: (1) **Client-Side Prediction + Reconciliation** (your own character moves instantly locally, gently correcting if the server disagrees); (2) **Snapshot Interpolation** (~100ms smooth buffer for remote players so they glide instead of teleporting); and (3) **Server Hit Rewind (Lag Compensation)** (rewind enemy hitboxes by the shooter's ping, capped at e.g. 150ms, to check fair line-of-sight on the server).",
      photoCue: "A glowing golden authoritative server core validating cyan and crimson client packet streams across a synchronized rewind timeline.",
      proTip: "Always cap lag-compensation rewind (e.g., `<= 150–200ms`) and enforce strict rate limits on every remote event so lag-switchers cannot shoot players well behind cover or flood the server.",
      trySnippet: "server-authoritative PvP netcode with client-side movement prediction, remote interpolation buffer, and capped 150ms lag-compensated hit validation",
      imagePrompt:
        "Clean technical network diagram showing a blazing golden authoritative server shield at top validating cyan and crimson player client packet streams above a synchronized rewind timeline bar, dark slate backdrop",
      gameDevPrompt:
        "Architect server-authoritative PvP networking: clients send rate-limited inputs only, server validates cooldowns/ammo/damage and performs capped (150ms) lag-compensated hitbox rewind, while clients run local movement prediction + reconciliation and smooth remote entity interpolation.",
      builderTokenImage: "golden authoritative server shield validating dual cyan-crimson client streams",
      builderTokenGame: "Server-Authoritative PvP Netcode (Anti-Cheat, Client Prediction, Interpolation & Hit Rewind)"
    },
    {
      id: "mp-coop-pve-scaling",
      chapterId: "multiplayer",
      categoryTag: "CO-OP & PvE SYSTEMS",
      title: "Co-Op & PvE Scaling, Revive Loops & Aggro Design",
      visualId: "term_mp_coop",
      image: "images/term_mp_coop.jpg",
      gpuCost: "Very Low",
      tldr: "Scale enemy HP, spawns, and loot dynamically by active squad size, add Downed/Revive tension windows, drive Boss targeting via Threat/Aggro tables, and default to instanced loot so teammates cooperate instead of fighting over drops.",
      inDepth:
        "Simply dropping 4 players into a single-player PvE level breaks balance immediately: bosses melt in 4 seconds, players argue over shared treasure chests, and one disconnect ruins the run. Great Co-Op PvE games (*Helldivers 2*, *Deep Rock Galactic*, *Left 4 Dead*, *Risk of Rain*) design explicitly for **social synergy**.\n\nScale enemy health smoothly with sub-linear curves (e.g., `1.0× / 1.65× / 2.25× / 2.8×` for 1–4 players) + extra flank spawns rather than boring bullet sponges. Replace instant death with a **Downed / Bleed-Out Revive State** (creating heroic rescue moments!), drive Boss targeting with an explicit **Threat/Aggro table** (damage + taunt + healing threat), use **per-player Instanced Loot** so nobody steals drops, and support clean mid-match **Join-in-Progress / Reconnect**.",
      photoCue: "Three emerald squadmates linked by glowing synergy/revive tethers coordinating against a crimson PvE boss core locked onto the tank via an amber aggro beam.",
      proTip: "Design at least two explicit **Co-Op Synergy Verbs** (e.g., ping markers, ammo/heal sharing, combo primers/detonators, or dual-switch vaults) so playing together feels qualitatively better than solo.",
      trySnippet: "Co-Op PvE system with sub-linear 1-4 player HP/spawn scaling, Downed/Revive state, Boss Aggro table, and instanced per-player loot",
      imagePrompt:
        "Tactical dark diagram of three glowing emerald squadmates linked by luminous synergy tether beams coordinating against a large crimson PvE boss core anchored by a golden tank aggro line",
      gameDevPrompt:
        "Implement Co-Op PvE systems: dynamic sub-linear enemy HP/spawn scaling by active player count, a Downed/Revive rescue state with progress sync, a server-driven Boss Aggro/Threat table, per-player instanced loot drops, squad ping markers, and clean Join-in-Progress state sync.",
      builderTokenImage: "three linked emerald squadmates coordinating against a crimson boss via aggro beam",
      builderTokenGame: "Co-Op PvE Architecture (Dynamic Squad Scaling, Downed/Revive Loops, Boss Aggro & Instanced Loot)"
    },
    {
      id: "mp-pvevp-extraction-loops",
      chapterId: "multiplayer",
      categoryTag: "PvEvP & EXTRACTION",
      title: "PvEvP & Extraction Loop Design (Risk / Reward)",
      visualId: "term_mp_pvevp",
      image: "images/term_mp_pvevp.jpg",
      gpuCost: "Low (Server Simulation)",
      tldr: "Blend AI world threats with rival player squads using high-value PvE hot zones, loud sound-trap triggers that draw third-party squads, and dramatic timed Extraction Beacons where greed meets survival.",
      inDepth:
        "PvEvP (*Hunt: Showdown*, *Escape from Tarkov*, *Sea of Thieves*, *Dark and Darker*, *ARC Raiders*) creates unmatched adrenaline because **PvE enemies act as living alarms and pressure cookers for PvP**. Firing an unsuppressed gun at a Boss or startling an AI patrol broadcasts long-range audio/visual cues that pull rival squads toward the fight.\n\nAnchor every PvEvP map around three pillars: (1) **Tiered Risk/Reward POIs** (safe outer scavenging vs. lethal center Boss vaults); (2) **Readable Information Warfare** (gunshots, boss banishing flares, AI aggro barks, footprints); and (3) **High-Tension Extraction Exits** (calling an elevator, flare, or portal starts a 25–45s visible countdown, forcing a clean risk decision: push deeper for mythic loot or lock in what you're carrying?).",
      photoCue: "A topographical map with a glowing crimson PvE boss hot-zone, converging cyan and magenta rival squad radar ripples, and a bright emerald Extraction Beacon flare.",
      proTip: "Always give solo/budget players a small **Safe Pocket** (1–2 protected slots) or free starter loadout option so losing a gear run feels thrilling rather than quit-inducing.",
      trySnippet: "PvEvP Extraction loop with tiered AI hot-zone POIs, long-range gunshot/alarm sound propagation, timed Extraction Beacon flares, and stash persistence",
      imagePrompt:
        "Tactical dark topographical map visualization featuring a glowing crimson-amber PvE hot zone, converging cyan and magenta rival squad radar ripples, and a bright emerald extraction flare beacon",
      gameDevPrompt:
        "Build a server-authoritative PvEvP Extraction loop: tiered AI-guarded loot POIs, shared world-sound/flare threat broadcasting that alerts nearby AI and rival squads, timed Extraction Zone countdowns with visible/audible beacons, and atomic post-extraction stash persistence (with a small safe-pocket slot).",
      builderTokenImage: "topographical PvEvP tactical map with hot zone, converging squads, and emerald extraction beacon",
      builderTokenGame: "PvEvP Extraction Loop (AI Hot Zones, Sound-Trap Alerts, Timed Extraction Beacons & Stash Sync)"
    },
    {
      id: "mp-match-lifecycle-modes",
      chapterId: "multiplayer",
      categoryTag: "GAME MODES ARCHITECTURE",
      title: "Match Lifecycle & Game Mode Architecture",
      visualId: "term_mp_modes",
      image: "images/term_mp_modes.jpg",
      gpuCost: "Zero GPU · Server FSM",
      tldr: "Drive every multiplayer mode (Arena PvP, Wave Horde, Battle Royale, Extraction, Co-Op) through one clean Server Match FSM (`Lobby → Countdown → Active → Overtime → Summary → Clean Reset`) with pluggable `GameMode` rule sets.",
      inDepth:
        "A frequent bug in indie multiplayer games is **Round 2 breaking**: dead bodies, leftover projectiles, old timers, or disconnected player scores bleed into the next match because match flow was wired together with scattered booleans.\n\nIsolate match flow inside a **Server Match Lifecycle FSM** (`WaitingForPlayers → PreMatchCountdown → InProgress → Overtime/SuddenDeath → PostMatchSummary → CleanupAndReset`) backed by a pluggable **GameMode Strategy / Ruleset** (`TeamDeathmatch`, `CaptureZone`, `WaveHordePvE`, `BattleRoyaleShrink`, `ExtractionPvEvP`). Every mode implements the same clean hooks (`onMatchStart`, `onPlayerEliminated`, `checkWinCondition`, `onCleanupReset`) so adding a brand-new game mode never duplicates networking code.",
      photoCue: "A glowing five-node match lifecycle orbit (Lobby, Countdown, Active Match, Overtime, Clean Reset) revolving cleanly around a central pluggable GameMode core.",
      proTip: "Build a deterministic `resetMatchWorld()` teardown step that clears all spawned entities, resets objectives, respawns pickups, and handles late-joiners/disconnects gracefully on every single round.",
      trySnippet: "pluggable GameMode base architecture with Server Match Lifecycle FSM (Lobby->Countdown->Active->Overtime->Reset) supporting PvP/Horde/BR/Extraction",
      imagePrompt:
        "Clean editorial technical diagram showing five glowing color-coded match lifecycle nodes orbiting a golden central GameMode core on a deep slate background, crisp vector symmetry",
      gameDevPrompt:
        "Architect a server-driven MatchManager FSM (Lobby, Countdown, ActiveMatch, Overtime, PostMatchSummary, WorldReset) delegating scoring, spawning, shrinking-zone/wave rules, and win conditions to pluggable GameMode modules (Arena PvP, Co-Op Horde, Battle Royale, PvEvP Extraction) with deterministic full-world reset between rounds.",
      builderTokenImage: "five-phase luminous match lifecycle orbit around a pluggable GameMode core",
      builderTokenGame: "Server Match Lifecycle FSM + Pluggable GameMode Rulesets (PvP / Horde / BR / Extraction)"
    },
    {
      id: "mp-ranked-mmr-rewards",
      chapterId: "multiplayer",
      categoryTag: "MULTIPLAYER · RANKED & PRESTIGE",
      title: "Ranked Ladders (Copper–Diamond), MMR & Earned Rewards",
      visualId: "term_mp_ranked",
      image: "images/term_mp_ranked.jpg",
      gpuCost: "Zero GPU · Server-Authoritative",
      tldr: "Pair fair **Glicko-2 / Elo MMR matchmaking** with visible **Copper → Bronze → Silver → Gold → Platinum → Diamond** tiers, protect player sanity with demotion shields & leaver forgiveness, and award permanent prestige rewards based on **Peak Rank Earned**.",
      inDepth:
        "A great Ranked ladder gives competitive players an irresistible reason to master your game—while a poorly tuned one creates rage-quits, smurf misery, and rank-anxiety where players stop queueing the second they hit Diamond:\n\n- **Hidden Skill MMR vs. Visible Rank Tiers:** Compute fair lobbies strictly on server-side **Skill Rating + Uncertainty** (Elo / Glicko-2 / TrueSkill), while displaying crisp progression tiers (**Copper → Bronze → Silver → Gold → Platinum → Diamond → Master**) with clean 100-RP promotion bars and fast win-streak acceleration so smurfs rocket out of low lobbies quickly.\n- **Anti-Frustration Guardrails (Respecting Time):** Grant a **1–2 match Demotion Shield** right after promoting, reduce RP loss via **Early-Leaver Forgiveness** when a random teammate disconnects early, and enforce strict **Server-Side Match Validation** so rank can never be spoofed or boosted by disconnects.\n- **Peak-Rank Prestige Rewards (Zero Rank Anxiety):** Always grant end-of-season rewards based on the **highest rank achieved** (not current rank on the final day!), rewarding every tier with **permanent, unmistakable earned cosmetics**—ranked weapon charms, animated banner crests, finisher trails, and prestigious Diamond/Master titles that honor the skill and hours players put in.",
      photoCue: "Five ascending luminous rank crests climbing cleanly from warm Copper through Silver, Gold, and Platinum Cyan to a radiant faceted Diamond emblem at the summit.",
      proTip: "Reward **Peak Rank Achieved** (plus a clear *'Win 10 matches in this tier'* unlock bar) instead of final-day rank—it eliminates rank anxiety overnight so players keep queuing and enjoying matches all season long.",
      trySnippet: "server-authoritative Ranked MMR system (Glicko-2/Elo matchmaking + Copper-to-Diamond tiers, demotion shield, early-leaver forgiveness, and Peak-Rank earned prestige rewards)",
      imagePrompt:
        "Clean editorial dark competitive-gaming showcase displaying five ascending luminous metallic rank tier crests rising diagonally from warm Copper and Silver through Gold and Platinum Cyan to a radiant faceted Diamond crown emblem with promotion sparks",
      gameDevPrompt:
        "Architect a Server-Authoritative Ranked Ladder & Rewards system: compute skill rating + uncertainty (Elo/Glicko-2) strictly on the server for fair matchmaking, map progression across visible Copper-to-Diamond tiers with 1–2 match demotion shields, early-leaver RP forgiveness, and win-streak smurf acceleration, and grant permanent prestige cosmetics/titles based on Peak Rank Achieved.",
      builderTokenImage: "five ascending luminous metallic rank crests from Copper to radiant faceted Diamond",
      builderTokenGame: "Ranked MMR & Prestige System (Server Glicko-2/Elo, Copper-to-Diamond Tiers, Demotion Shield, Leaver Forgiveness & Peak-Rank Rewards)"
    },
    {
      id: "mp-social-hubs-friends",
      chapterId: "multiplayer",
      categoryTag: "MULTIPLAYER · HUBS & SOCIAL SYSTEMS",
      title: "Community Hubs, Friends Lists & Social Systems",
      visualId: "term_mp_social_hubs",
      image: "images/term_mp_social_hubs.jpg",
      gpuCost: "Low–Medium · Sharded Social",
      tldr: "Give players a welcoming non-combat **Community Hub** to gather, show off earned gear, and launch activities together—backed by crisp **Friends Lists, Party Ready Checks, Join-in-Progress**, expressive emotes/pings, and one-click Mute/Block/Report safety tools.",
      inDepth:
        "Even players who love solo play stick around far longer when a game feels alive with friendly faces—like gathering at an orbital tower, cozy tavern square, or space rig (*Destiny*'s Tower, *Deep Rock Galactic*'s Space Rig, *Monster Hunter*'s Gathering Hub):\n\n- **Living Community Hubs (30–60 Player Shards):** Design compact, easy-to-navigate social spaces anchored around a central landmark with crafting/quest vendors, a firing range or duel ring, and trophy displays. Keep hubs **non-combat** (zero griefing!) and use lightweight replicated movement + spatial interest culling so crowded plazas stay locked at 60 FPS.\n- **Friends Lists, Presence & One-Click Parties:** Show clear live **Presence** (`In Hub`, `In Dungeon 2/3`, `Joinable`), support 1-click **Invite / Join-in-Progress** (pulling friends into the same hub shard seamlessly!), add a clean **Party Ready Check** before launching missions, and optionally support persistent **Guilds / Clans** with shared rosters and emblems.\n- **Expressive Communication Without Mic Pressure:** Pair optional text/voice chat with a quick **Emote Wheel** (wave, dance, sit, cheer) and contextual **3D Social / Tactical Pings** so shy players or folks without microphones can communicate warmly.\n- **Player Safety & Privacy First:** Put **1-click Mute, Block, and Report** right on every player card, let players pick clear party privacy (`Public / Friends Only / Invite Only`), and enforce server-side rate limits and chat moderation so your community stays welcoming.",
      photoCue: "A warm twilight circular social plaza blueprint featuring a radiant golden central beacon surrounded by luminous emerald linked friend-party constellations and outer vendor/portal alcoves.",
      proTip: "Put a **playful physical toy** inside your social hub—a soccer ball, jukebox, climbing rafters, or 1v1 training dummy—players love goofing off together while waiting 60 seconds for a teammate to finish sorting loot.",
      trySnippet: "sharded non-combat Community Hub + Friends/Party service (live Presence, 1-click Join & Ready Checks, emote wheel & 3D pings, plus 1-click Mute/Block/Report & party privacy)",
      imagePrompt:
        "Warm twilight editorial top-down schematic of a circular sci-fi/fantasy social community hub plaza centered on a radiant golden fountain beacon, linked emerald friend-party constellations glowing around outer vendor alcoves and portal gates",
      gameDevPrompt:
        "Build a Community Hub & Social Systems layer: run sharded 30–60 player non-combat hub instances with low-bandwidth replicated movement/emotes, implement a server-backed Friends List & Party service (live Presence status, 1-click Invite/Join-in-Progress, Party Ready Check, optional Clan roster), add an Emote Wheel + 3D pings, and wire 1-click Mute, Block, Report, and Public/Friends/Invite-Only privacy settings.",
      builderTokenImage: "circular twilight community hub plaza with golden central beacon and linked emerald friend constellations",
      builderTokenGame: "Community Hubs & Social Layer (Sharded Non-Combat Hub, Friends/Presence/Parties, Ready Checks, Emotes & Mute/Block Safety)"
    },
    {
      id: "mp-community-seasonal-events",
      chapterId: "multiplayer",
      categoryTag: "LIVE WORLDS · COMMUNITY & SEASONAL EVENTS",
      title: "Community Events & Seasonal Festivals",
      visualId: "term_mp_live_events",
      image: "images/term_mp_live_events.jpg",
      gpuCost: "Low · Feature-Flagged",
      tldr: "Bring your whole player base together with **cooperative Community Goals** and joyful **Seasonal Festivals** driven by one centralized **Feature-Flag EventConfig**—returning core modes annually while awarding year-stamped **'I Was There' commemorative badges, titles, or keepsakes** for genuine bragging rights.",
      inDepth:
        "Memorable community and seasonal events turn a great game into a living shared tradition (*Deep Rock Galactic*'s Space Rig festivals, *Guild Wars 2*'s seasonal celebrations, *Monster Hunter* festivals) by balancing welcoming access with genuine nostalgia:\n\n- **Cooperative Community Goals:** Track shared server-wide milestones (*'Rebuild the Harbor Together'*, *'Defeat 500,000 Invaders'*) via an aggregated backend counter that visibly upgrades the Community Hub and unlocks a **free milestone reward for every contributor**—uniting solo players and squads in one shared story.\n- **Seasonal Hub Makeovers & Festive Modes:** Swap festive lanterns, autumn/winter lighting presets, cozy music tracks, and playful limited-time party modes cleanly using **one centralized Feature-Flag / EventConfig table** (with a local test-clock override so you can preview any festival in 5 seconds—never scatter `if (month == 12)` across 40 scripts!).\n- **Healthy 'I Was There' Bragging Rights (Light FOMO Done Right):** Keep fun event modes, weapons, and main themed cosmetics returning each year (or in an Event Archive) so players never miss gameplay—while granting an exclusive **year-stamped commemorative keepsake** (a *'Winter Festival 2026'* emblem, dated title, profile crest, or hub shelf plaque) just for participating that year. Veterans get real show-off history without punishing newcomers!\n- **Safe Live Kill-Switch:** Gate each active festival behind a single clean server toggle so if an event mode hits an unexpected bug on Day 1, you can disable that overlay gracefully without taking the core game offline.",
      photoCue: "A festive four-season celestial calendar ring (emerald, gold, amber, cyan) encircling a radiant cooperative community-progress meter surrounded by warm floating festival lantern sparks.",
      proTip: "Build a **local test-date / event-flag override** into your debug menu from day one—being able to flip Winter Festival or Anniversary Mode on and off locally in one click prevents 90% of embarrassing live-event bugs.",
      trySnippet: "centralized Feature-Flag EventConfig for Community Goals & Seasonal Festivals (server-aggregated world progress, swappable festive hub overlays, annual returning modes + year-stamped 'I Was There' commemorative badges/titles & kill-switch)",
      imagePrompt:
        "Editorial dark celestial game-design diagram displaying a luminous four-season radial calendar ring in emerald, gold, amber, and cyan around a glowing cooperative community-progress meter flanked by warm floating festival lantern light sparks",
      gameDevPrompt:
        "Build a feature-flagged Community & Seasonal Events system: drive festive hub props, lighting/music overrides, and rotating event modes from one centralized EventConfig table (with a dev test-clock override and clean fallback kill-switch), aggregate Community Goal progress via a rate-limited server counter, return core modes/gear annually, and grant year-stamped 'I Was There' commemorative emblems, titles, or trophy plaques for participating during that year's event.",
      builderTokenImage: "four-season luminous calendar ring around a cooperative community-progress meter with warm lantern sparks",
      builderTokenGame: "Community & Seasonal Events (Feature-Flag EventConfig, Community Goals, Returning Modes + Year-Stamped 'I Was There' Badges & Kill-Switch)"
    },
    {
      id: "mp-updates-patches-dlc",
      chapterId: "multiplayer",
      categoryTag: "POST-LAUNCH · UPDATES, PATCHES & DLC",
      title: "Major Updates, Patch Safety & Fair DLC Expansions",
      visualId: "term_mp_updates_dlc",
      image: "images/term_mp_updates_dlc.jpg",
      gpuCost: "Zero GPU · Modular Packaging",
      tldr: "Ship **Major Free Updates** and **Fair DLC Expansions** without breaking veteran saves or fracturing friend groups—using modular content packs, tested **forward save-schema migrations (`v1 → v2 → v3`)**, clean protocol handshakes, and unified matchmaking.",
      inDepth:
        "Whether you are building a solo RPG or a co-op multiplayer world (*Stardew Valley*, *No Man's Sky*, *Hollow Knight*, *Elden Ring*), post-launch updates and expansions are where games earn lifelong loyalty—as long as shipping new content never corrupts what already works:\n\n- **Modular Content Packs & Isolated Expansions:** Author new biomes, story chapters, weapons, and bosses inside cleanly isolated content bundles (`.pck` packs, Addressables catalogs, Game Feature Plugins, or data folders) so mounting a major expansion requires zero surgery on core base-game scripts.\n- **Forward Save Migrations & Protocol Handshakes:** Tag every save file with an explicit `schemaVersion` and run tested **forward migrations (`v1 → v2 → v3`)** on load so Day-1 player saves work cleanly two years later. In multiplayer, validate a **Client/Server Version Handshake** on connect so mismatched versions show a friendly *'Update Available'* notice instead of crashing.\n- **Safe Hotfix & Rollback Discipline:** Keep balance tuning in clean external data tables (easy to hotfix safely), archive every shipped release build for instant rollback if a critical bug slips through, and greet returning players with a crisp in-game *'What's New'* highlight card.\n- **Fair DLC That Never Splits Friends:** Keep core balance, social hubs, and base matchmaking unified for everyone—and whenever possible, let an expansion owner **host or invite friends into co-op DLC dungeons or missions** so expansions grow your community instead of dividing it.",
      photoCue: "A solid emerald-slate core game platform cleanly receiving three luminous golden hexagonal DLC expansion modules locking into cyan versioned-pipeline sockets.",
      proTip: "Keep a folder of **real old save files from v1.0, v1.1, and v1.2** in your test suite and load every single one before shipping a major update—it takes 60 seconds and prevents catastrophic save-wiping patches.",
      trySnippet: "post-launch Major Updates & Fair DLC pipeline (modular mountable content packs, tested v1->v2->v3 forward save migrations, client/server version handshake, rollback safety & friend-friendly DLC hosting)",
      imagePrompt:
        "Clean editorial dark software-architecture showcase depicting a solid emerald-slate base game core cube cleanly connected by glowing cyan versioned pipeline rails to three radiant golden hexagonal modular DLC expansion blocks snapping into place",
      gameDevPrompt:
        "Architect a safe Major Updates, Patching & Fair DLC pipeline: package new biomes/stories/weapons as isolated mountable content packs, enforce tested forward save-schema migrations (v1 -> v2 -> v3) + Client/Server protocol version handshakes, add an in-game 'What's New' changelog summary, and keep core matchmaking, social hubs, and co-op friend invites unified across base-game and DLC owners.",
      builderTokenImage: "solid emerald core platform with cyan versioned rails and golden hexagonal modular DLC blocks snapping in",
      builderTokenGame: "Major Updates & Fair DLC Pipeline (Modular Content Packs, Forward Save Migrations, Version Handshakes & Friend-Friendly DLC)"
    },
    {
      id: "mp-tactical-one-life",
      chapterId: "game-genres",
      categoryTag: "GENRE · TACTICAL ONE-LIFE SHOOTER",
      title: "Tactical One-Life Shooters & Round Economy",
      visualId: "term_mp_tactical",
      image: "images/term_mp_tactical.jpg",
      gpuCost: "Low · High-Tick Precision",
      tldr: "Engineer palm-sweating 1v3 clutches (*Counter-Strike*, *Rainbow Six Siege*, *Valorant*) with crisp **Buy → Prep → Live → Post-Plant** round phases, fair **loss-bonus round economy**, tactical utility sightlines, and active dead-player spectating/intel cams.",
      inDepth:
        "One-life round shooters turn every single footstep and bullet into heart-pounding drama because **every mistake lasts until the next round**—which means fairness, pacing, and dead-player engagement have to be airtight:\n\n- **Tight Round Phase FSM (`Buy → Prep → Live → Planted → End`):** Keep rounds fast (`90–120s`), freeze players briefly during a clean **Buy / Site-Prep Phase** (reinforcing soft walls in *R6S*, buying rifles/utility in *CS/Valorant*), and swap Attack/Defense sides cleanly at Halftime with full deterministic map & utility cleanup between rounds.\n- **Balanced Round Economy & Loss Bonus:** Award credits for round wins, bomb plants, and escalating **Consecutive Loss Bonuses** so trailing teams can execute smart **Eco / Save / Force-Buy** strategies instead of getting snowballed 0–13.\n- **Utility & Sightline Discipline:** Pair low time-to-kill (TTK) headshots with clear tactical utility (opaque smoke volumes, directional flashbangs, breachable walls, intel drones) and clean audible cues (pin pulls, bomb plant/defuse beeps).\n- **Active Spectator & Intel Roles:** Keep eliminated players glued to the clutch with instant teammate first-person spectating, **3D tactical map pings**, or live **Defender Security Cams / Attacker Drones** so dying never feels boring.",
      photoCue: "A sleek dark tactical bombsite blueprint featuring glowing amber Site A/B objective rings, translucent cyan smoke cover clouds, crisp line-of-sight angle cones, and a glowing clutch timer ring.",
      proTip: "Always enforce **strict deterministic full-round world reset** (clearing every dropped gun, bullet hole, broken barricade, smoke cloud, and cooldown cleanly in 1 frame) so Round 14 runs just as smoothly as Round 1.",
      trySnippet: "tactical one-life shooter loop (Buy->Prep->Live->Planted FSM, escalating loss-bonus round economy, halftone side swap, smoke/breach utility & dead-player spectate/cam intel)",
      imagePrompt:
        "Clean dark tactical shooter overhead bombsite schematic showing glowing amber Site A and Site B target zones, translucent cyan smoke-cloud cover volumes, razor-sharp golden sightline angle vectors, and a pulsing crimson post-plant clutch ring",
      gameDevPrompt:
        "Architect a Server-Authoritative Tactical One-Life Shooter loop: run a clean RoundFSM (BuyPhase -> PrepPhase -> LiveRound -> BombPlanted -> RoundReset) with halftime Attack/Defense swaps, balanced credit + escalating loss-bonus round economy, tactical utility hooks (smokes, flashes, destructible barricades), and instant dead-player teammate spectating / security-cam intel pings.",
      builderTokenImage: "overhead tactical bombsite schematic with glowing amber sites, cyan smoke clouds, and sharp sightlines",
      builderTokenGame: "Tactical One-Life Mode (Buy/Prep/Live/Planted FSM, Loss-Bonus Round Economy, Utility Sightlines & Active Spectator/Cam Intel)"
    },

    // --- GAME ART STYLES & VISUAL AESTHETICS ---
    {
      id: "style-photorealistic-pbr",
      chapterId: "stylization",
      categoryTag: "ART STYLE · REALISM",
      title: "Photorealistic PBR & Physical Scale",
      visualId: "term_style_photoreal",
      image: "images/term_style_photoreal.jpg",
      gpuCost: "High · Calibrated PBR",
      tldr: "Realism comes from physically calibrated albedo ranges (never pure black or pure white), real-world light units, subtle surface micro-imperfections, and accurate camera optics—not cranking saturation or sharpening.",
      inDepth:
        "Most 'realistic' indie scenes accidentally slip into uncanny CGI plastic because materials violate real-world physics: pitch-black `#000000` charcoal, neon `#FFFFFF` snow, uniform spotless roughness, and arbitrary lamp brightness.\n\nTrue **Photorealistic PBR** locks four physical guardrails: keep dielectric base colors strictly inside calibrated sRGB reflectance (`~50–240` for non-metals—never pure black or white), drive lights with consistent real-world ratios (bright sun vs. subtle fill + HDRI sky), add **multi-scale wear** (fingerprints, dust in crevices, micro-normal grain, beveled edges since zero real corners are razor-sharp), and pass everything through a filmic tone mapper (ACES or AgX) with subtle physical lens behavior.",
      photoCue: "A physically grounded brushed-metal and weathered-stone sphere catching soft studio softbox highlights, subtle Fresnel rim, and micro-roughness scratches against calibrated neutral studio light.",
      proTip: "Never use pure `#000` black or `#FFF` white in albedo textures, and always bevel hard 90-degree edges so specular highlights catch realistically.",
      trySnippet: "physically calibrated photorealistic PBR (albedo 50-240 sRGB, beveled edges, micro-roughness dust/wear, real-world light ratios, ACES/AgX tone mapping)",
      imagePrompt:
        "Photorealistic studio macro render of a weathered brushed-titanium and dark slate sphere resting on subtly scratched concrete, soft calibrated overhead softbox reflection, realistic micro-roughness imperfections, natural beveled edges, ACES filmic tone mapping",
      gameDevPrompt:
        "Establish a Photorealistic PBR look-dev baseline: clamp dielectric albedos inside physically plausible sRGB 50-240, bevel hard architectural corners, layer macro + micro roughness and detail normal maps, balance sun/sky/practical light ratios realistically, and enable ACES/AgX filmic tone mapping.",
      builderTokenImage: "photorealistic calibrated PBR materials with beveled edges and micro-surface wear",
      builderTokenGame: "Photorealistic PBR Pipeline (Calibrated Albedo 50-240, Beveled Edges, Micro-Wear & ACES/AgX)"
    },
    {
      id: "style-pixel-art-hd2d",
      chapterId: "stylization",
      categoryTag: "ART STYLE · PIXEL & HD-2D",
      title: "Pixel Art, HD-2D & Integer Scaling",
      visualId: "term_style_pixel",
      image: "images/term_style_pixel.jpg",
      gpuCost: "Very Low · Ultra-Crisp",
      tldr: "Disable blurry bilinear texture filtering, lock a consistent texel density (zero 'mixels'), snap camera movement to exact whole pixels, and optionally pair crisp 2D sprites with 3D dynamic lighting for HD-2D.",
      inDepth:
        "Bad pixel art almost always comes from two technical mistakes rather than drawing skill: **bilinear blur** (the engine smoothing textures into a greasy blur) and **mixels** (mixing 16x16 tiles next to rotated 64x64 sprites or sub-pixel camera jitter so pixels shimmer as you walk).\n\nLock every texture to **Nearest-Neighbor / Point filtering** with mipmaps disabled, enforce a uniform **Pixels-Per-Unit (PPU)** budget across every sprite and UI font, and render at an exact low virtual resolution (such as `320×180` or `480×270`) scaled up cleanly by whole integers. For modern **HD-2D** (like *Octopath Traveler*), keep crisp nearest-filtered pixel sprites as 3D billboard quads lit by dynamic 3D shadows, warm bloom lanterns, and subtle tilt-shift depth of field.",
      photoCue: "Crisp quantized pixel-art mountain ridges and a warm glowing lantern silhouette with clean Bayer dithering and zero blurry anti-aliasing.",
      proTip: "Pick a virtual resolution that divides cleanly into 1080p and 4K (`320×180` = 6× into 1080p; `480×270` = 4× into 1080p; `640×360` = 3× into 1080p) so integer scaling fills screens cleanly without distortion.",
      trySnippet: "crisp nearest-neighbor pixel art locked to 480x270 integer scaling, unified PPU (zero mixels), hue-shifted shadows, optional HD-2D 3D lighting",
      imagePrompt:
        "Crisp handcrafted 16-bit pixel art landscape of silhouetted pine mountains under a warm amber-violet sunset sky with ordered Bayer dithering and a tiny glowing golden tower lantern, razor-sharp square pixels, zero blur",
      gameDevPrompt:
        "Configure a crisp Pixel Art / HD-2D pipeline: force Nearest/Point texture filtering (mipmaps off), lock a clean integer-divisible virtual resolution (480x270 or 320x180) with pixel-snapped camera movement, enforce uniform PPU across sprites/UI (zero mixels), and optionally light 3D sprite billboards with warm bloom and subtle depth of field.",
      builderTokenImage: "razor-sharp integer-scaled pixel art with hue-shifted dithering and warm lantern glow",
      builderTokenGame: "Pixel Art / HD-2D Pipeline (Nearest Filtering, 480x270 Integer Scaling, Pixel-Snapped Camera, Zero Mixels)"
    },
    {
      id: "style-retro-ps1-lowpoly",
      chapterId: "stylization",
      categoryTag: "ART STYLE · RETRO 3D",
      title: "Retro PS1 / N64 Low-Poly & CRT Aesthetics",
      visualId: "term_style_ps1",
      image: "images/term_style_ps1.jpg",
      gpuCost: "Very Low · Fast Retro",
      tldr: "Nail authentic late-90s 3D nostalgia using silhouette-first low-poly geometry, crunchy 64x64–128x128 unfiltered textures, ordered Bayer color dithering, short distance fog, and optional toggleable vertex snapping and CRT scanlines.",
      inDepth:
        "The **PS1 / N64 / Retro Low-Poly** look works brilliantly for indie horror, racing, and adventure games because constraints breed strong silhouettes and fast asset creation—plus players' imaginations fill in the eerie low-res details.\n\nInstead of just slapping a heavy static noise overlay over a modern 4K game, build the look at the geometry and shader level: render into a crisp low-res target (`320×240` or `480×360`), use bold low-triangle meshes with flat or **Gouraud per-vertex lighting**, clamp textures to `64×64`–`256×256` with **Point/Nearest filtering**, quantize final color to **15-bit/5-bit-per-channel** with an ordered **4×4 Bayer dither matrix**, pull distance fog in close, and offer a **settings toggle** for subtle vertex jitter and CRT scanlines so players sensitive to wobble stay comfortable.",
      photoCue: "A faceted retro low-poly floating monolith rendered with crunchy ordered Bayer dithering, quantized 15-bit color steps, deep distance fog, and subtle horizontal CRT scanlines.",
      proTip: "Always expose a **Vertex Jitter / CRT Toggle** in your graphics menu—subtle vertex snapping sells the PS1 vibe instantly, while excessive wobble can cause motion sickness for some players.",
      trySnippet: "authentic PS1/retro low-poly aesthetic (320x240 buffer, nearest 128px textures, 15-bit Bayer dithering, vertex lighting, close fog, optional vertex snap & CRT toggle)",
      imagePrompt:
        "Atmospheric 1998 PS1 retro 3D render of a faceted low-poly emerald crystal monolith hovering over dark tiled stone in thick teal distance fog, crunchy ordered Bayer color dithering, crisp low-res pixels, subtle CRT phosphor scanlines",
      gameDevPrompt:
        "Build a Retro PS1 / N64 Low-Poly rendering pass: render to a low-res 320x240/480x360 buffer with Nearest upscaling, use low-poly vertex-lit meshes with unfiltered 64-128px textures, apply 5-bit color quantization + 4x4 ordered Bayer dithering and close atmospheric fog, plus optional user-toggleable vertex-grid snapping and subtle CRT scanlines.",
      builderTokenImage: "retro 90s low-poly 3D aesthetic with ordered Bayer dithering, close fog, and subtle CRT scanlines",
      builderTokenGame: "Retro PS1 / Low-Poly Pipeline (Low-Res Buffer, Unfiltered Textures, Bayer Dithering, Close Fog & Toggleable Jitter/CRT)"
    },
    {
      id: "style-voxel-handdrawn-noir",
      chapterId: "stylization",
      categoryTag: "ART STYLE · VOXEL & INK",
      title: "Voxel, Comic-Ink & High-Contrast Noir",
      visualId: "term_style_voxel_ink",
      image: "images/term_style_voxel_ink.jpg",
      gpuCost: "Low–Medium · Iconic",
      tldr: "Stand out instantly in crowded storefronts with either tactile **Voxel diorama grids** (soft GI bounce + baked crevice AO) or **Comic-Ink / Noir** (depth-normal Sobel outlines, Ben-Day halftone shadows, and dramatic 2-tone ink contrast).",
      inDepth:
        "Beyond photorealism and standard cel shading, two stylized pipelines give solo developers and small teams unmistakable visual identity without giant AAA texture budgets:\n\n- **Voxel Worlds** (inspired by *Teardown* and *MagicaVoxel*): Build characters, props, and destructible environments on a crisp uniform 3D cube grid, then let **warm soft shadows, global illumination bounce, and crevice ambient occlusion** make chunky blocks feel like tactile physical toys.\n- **Comic-Ink / Graphic Novel / Noir** (inspired by *Borderlands*, *Spider-Verse*, or *Return of the Obra Dinn*): Run a **depth + normal Sobel edge-detection post-process** for razor-sharp ink outlines, crush midtones into bold graphic shadow shapes, and replace smooth gradients with **screen-space halftone dots or cross-hatching** inside shadowed regions.",
      photoCue: "Crisp stepped sunlit voxel cubes with soft bounced shadows on the left transitioning cleanly into stark black-and-white graphic comic-ink outlines with Ben-Day halftone shadow dots on the right.",
      proTip: "For Comic-Ink outlines, detect edges using BOTH **depth AND surface normals**—depth-only outlines miss interior creases, while normal-only outlines break on curved distant silhouettes.",
      trySnippet: "distinctive stylized voxel diorama with soft GI bounce AO OR graphic comic-ink noir (depth+normal Sobel outlines + Ben-Day halftone shadow dots)",
      imagePrompt:
        "Split-composition game art showcase: left half shows a tactile sunlit isometric voxel tower with warm global illumination and soft crevice ambient occlusion; right half transitions cleanly into bold noir graphic-novel ink outlines with crisp Ben-Day halftone dots",
      gameDevPrompt:
        "Implement a signature indie stylized renderer: either (A) a uniform Voxel grid pipeline with greedy-meshed chunks, baked vertex AO, and soft warm GI shadows, OR (B) a Comic-Ink / Noir post-process combining Depth+Normal Sobel ink outlines, 2-band stepped shading, and screen-space Ben-Day halftone/cross-hatch shadow textures.",
      builderTokenImage: "tactile sunlit voxel diorama and graphic comic-ink halftone noir silhouettes",
      builderTokenGame: "Stylized Indie Pipeline: Greedy-Meshed Voxel GI/AO OR Depth+Normal Sobel Comic-Ink & Halftone Noir"
    },

    // --- GAME GENRES & CORE ARCHETYPES ---
    {
      id: "genre-fps-gunplay",
      chapterId: "game-genres",
      categoryTag: "GENRE · FIRST-PERSON SHOOTER",
      title: "First-Person Shooter (FPS) Viewmodels & Gunplay",
      visualId: "term_genre_fps",
      image: "images/term_genre_fps.jpg",
      gpuCost: "Low · Tactile & Crisp",
      tldr: "Prevent guns from clipping through walls using a dedicated viewmodel depth pass and separate weapon FOV, then layer procedural sway, ADS blending, recoil recovery springs, hitmarkers, and crisp dynamic crosshairs.",
      inDepth:
        "The difference between an amateur FPS and a game players sink 500 hours into is almost entirely **first-person weapon feel and zero clipping**.\n\nNever render the player's hands and gun in the exact same depth/FOV space as the world—otherwise walking up to a doorway shoves your rifle straight through the concrete wall and high player FOV (`100°`) stretches the gun like a noodle. Render the **Viewmodel** at a fixed comfortable FOV (`~55°–65°`) on a **depth-cleared overlay pass** (or depth-compressed shader), drive movement with **damped spring procedural sway, strafe tilt, and walk bob**, interpolate cleanly into **ADS (Aim Down Sights)**, separate **camera recoil kick** from **smooth recoil recovery**, and pair every confirmed hit with an instant **reticle hitmarker flash + subtle audio tick**.",
      photoCue: "A razor-sharp glowing tactical FPS reticle centered in a subtle dark optic vignette with dynamic bloom crosshair ticks, elevation notches, and crisp target confirmation glow.",
      proTip: "Give players a **World FOV slider (`70°–110°`)** while keeping the **Weapon Viewmodel FOV locked around `60°`**—wide-FOV players get clear peripheral vision without distorted arms.",
      trySnippet: "non-clipping FPS viewmodel pass (separate 60 deg weapon FOV), spring-damped weapon sway/bob, smooth ADS blend, recoil kick+recovery curve, dynamic crosshair & hitmarkers",
      imagePrompt:
        "Sleek minimalist first-person shooter tactical HUD optic view over a moody dark slate firing range, crisp glowing emerald-and-amber dynamic crosshair reticle with precision range ticks, subtle lens vignette, clean modern game UI",
      gameDevPrompt:
        "Build a tight First-Person Shooter controller: render the weapon Viewmodel with anti-wall-clip depth handling and independent ~60 deg FOV, layer spring-damped mouse sway, walk bob, smooth ADS alignment, recoil kick + elastic recovery curves, dynamic bloom crosshair expansion, and instant hitmarker + audio feedback.",
      builderTokenImage: "tactical first-person optic reticle with crisp dynamic crosshair and moody range depth",
      builderTokenGame: "FPS Gunplay System (Anti-Clip Viewmodel Pass, Separate Weapon FOV, Spring Sway/Recoil, ADS & Hitmarkers)"
    },
    {
      id: "genre-horror-tension",
      chapterId: "game-genres",
      categoryTag: "GENRE · HORROR & SUSPENSE",
      title: "Horror Lighting, Audio Dread & Pacing",
      visualId: "term_genre_horror",
      image: "images/term_genre_horror.jpg",
      gpuCost: "Low–Medium · High Mood",
      tldr: "Fear lives in what players almost see and barely hear: use tight volumetric flashlight pools surrounded by true unlit darkness, occluded distant sound cues, and deliberate tension-and-release pacing rather than nonstop jumpscares.",
      inDepth:
        "Constant loud jumpscares exhaust players in five minutes and turn horror into comedy. Great horror games (*Resident Evil*, *Silent Hill*, *Alien: Isolation*, *Amnesia*) engineer **sustained psychological dread** across three layers:\n\n- **Darkness as Negative Space:** Keep ambient fill near zero in unlit corridors so a narrow, subtly trembling **volumetric flashlight cone** (with soft cookie texture and floating dust motes) reveals only one small slice of the room at a time—forcing the player to scan shadows.\n- **Audio Dread & Occlusion:** Muffled footsteps behind a locked door, creaking floorboards above, and sudden **silence** right before danger scare players ten times harder than loud screeching chords.\n- **Tension-and-Release Pacing:** Alternate high-stress stealth/chase peaks with **safe rooms** (warm lamp glow + calm ambient hum) so the player's nervous system resets—making the next descent into darkness genuinely terrifying again.",
      photoCue: "A narrow warm trembling flashlight cone slicing through thick pitch-black corridor fog, revealing a faint ominous silhouette rim at the very edge of the beam.",
      proTip: "Put a **real flashlight cookie/mask texture** (bright hot center, soft ring, ragged dim edge) on your SpotLight and add slight lag behind camera rotation so the beam feels physically held by a nervous hand.",
      trySnippet: "horror atmosphere with high-contrast volumetric flashlight cookie cone, lagged hand sway, occluded distant audio cues, safe-room lighting contrast, and tension-release pacing",
      imagePrompt:
        "Moody survival horror corridor plunged in near-total pitch darkness, a narrow warm trembling volumetric flashlight beam with floating dust motes illuminating damp tiled walls and a faint ominous silhouette rim in the deep mist, subtle 35mm film grain",
      gameDevPrompt:
        "Design a Survival Horror atmosphere & pacing stack: near-zero ambient corridor darkness pierced by a softly lagged SpotLight flashlight with realistic cookie falloff and volumetric dust, heavily occluded 3D distant audio cues (footsteps/creaks) plus sudden silence drops, and warm safe-room contrast zones driving a tension-and-release pacing Director.",
      builderTokenImage: "survival horror dark corridor pierced by narrow volumetric flashlight beam and ominous silhouette mist",
      builderTokenGame: "Horror Atmosphere & Pacing Stack (Lagged Flashlight Cookie + Volumetric Dust, Occluded Audio Dread & Tension-Release Director)"
    },
    {
      id: "genre-rpg-action-combat",
      chapterId: "game-genres",
      categoryTag: "GENRE · ACTION-RPG & SOULS",
      title: "Action-RPG / Souls-Like Combat & Readability",
      visualId: "term_genre_arpg",
      image: "images/term_genre_arpg.jpg",
      gpuCost: "Low · Precision Frame Timing",
      tldr: "Great melee combat feels fair and weighty because every attack splits cleanly into readable **Startup (Telegraph) → Active (Hitbox) → Recovery** frames, paired with stamina commitment, dodge i-frames, crisp parry windows, and smart lock-on framing.",
      inDepth:
        "Button-mashy melee feels floaty and unfair because animations either hit on Frame 1 with zero warning or slide unpredictably across the floor. Action-RPG and Souls-like combat (*Elden Ring*, *Hades*, *Sekiro*) turns every exchange into a readable duel using explicit **Combat Frame Phases**:\n\n- **Startup / Telegraph (`0.35–0.75s`):** Clear silhouette windup + audio/spark cue so observant players can read whether to dodge, block, or parry.\n- **Active Hit Window (`0.08–0.18s`):** Precise swept weapon hitbox + **hitstop freeze frames** + directional stagger.\n- **Recovery & Cancel Windows:** Committed end-lag that punishes greedy spam, with a small **input buffer** (`~0.15s`) so pressing dodge/attack right before recovery ends triggers crisply.\n- **Dodge i-Frames & Lock-On Framing:** Grant clean invincibility frames during the core roll/dash window, manage stamina regeneration with a short pause after spending, and elevate/frame the **Lock-On Camera** so both player and towering boss stay cleanly readable.",
      photoCue: "A luminous golden boss sweep telegraph arc intersecting a razor-sharp emerald parry timing ring across a dark stone arena floor.",
      proTip: "Tune every weapon and boss swing as a **data-driven table** (`startupMs`, `activeMs`, `recoveryMs`, `staminaCost`, `poiseDamage`, `parryable`) so you can balance feel in seconds without editing animation code.",
      trySnippet: "data-driven Action-RPG combat frames (Startup telegraph -> Active swept hitbox -> Recovery), 150ms input buffer, dodge i-frames, stamina economy, and boss lock-on framing",
      imagePrompt:
        "Dramatic dark stone colosseum arena floor seen from slightly elevated third-person angle, a luminous golden sword-swing telegraph arc intersecting a glowing emerald parry-window timing ring with ember sparks, crisp game-design readability",
      gameDevPrompt:
        "Implement a data-driven Action-RPG / Souls-like melee combat system: structure every attack into explicit Startup (telegraph VFX/SFX), Active (swept hitbox + hitstop), and Recovery phases with a 150ms input buffer, stamina consumption + regen delay, timed dodge i-frames & parry windows, and elevated Lock-On camera framing.",
      builderTokenImage: "golden melee telegraph arc and glowing parry timing ring on dark stone arena",
      builderTokenGame: "Action-RPG / Souls Combat System (Startup/Active/Recovery Frames, Input Buffer, Dodge i-Frames, Stamina & Lock-On)"
    },
    {
      id: "genre-survival-sandbox-roguelite",
      chapterId: "game-genres",
      categoryTag: "GENRE · SURVIVAL & ROGUELIKE / ROGUELITE",
      title: "Survival, Sandbox & Roguelike / Roguelite Loops",
      visualId: "term_genre_roguelite",
      image: "images/term_genre_roguelite.jpg",
      gpuCost: "Low–Medium · Chunked & Seeded",
      tldr: "Anchor endless replayability on **deterministic seeded RNG** (reproducible worlds and daily runs), chunk-streamed grid building for sandboxes, and crisp **risk-vs-reward build synergies**—whether pure **Roguelike** clean-slate runs or **Roguelite** meta-progression.",
      inDepth:
        "Whether you're building a crafting survival sandbox (*Minecraft*, *Valheim*, *Subnautica*) or a run-based roguelite (*Hades*, *Balatro*, *Slay the Spire*), replayability collapses fast if randomness feels chaotic or worlds lag as players explore.\n\nUse three core engineering pillars:\n\n- **Deterministic Seeded PRNG:** Drive terrain noise, dungeon room graphs, and loot rolls from an explicit integer **World/Run Seed** (with independent sub-streams for terrain vs. loot) so bugs can be reproduced identically and players can share favorite seeds.\n- **Chunk Streaming & Snap-Grid Building:** Partition large worlds into fixed chunks (`16×16` or `32×32` meters) loaded/unloaded asynchronously around the player, and snap base-building pieces onto clean sockets/grids with instant green/red placement previews.\n- **Synergistic Run Economy:** In roguelites, make upgrades **multiplicative or rule-bending** (*'dashing leaves fire that triggers poison'*) instead of flat `+3% damage`, and pair crisp Risk/Reward choices (safe heal room vs. cursed elite chest) with clear run-end summaries.",
      photoCue: "A glowing procedural hexagonal biome map divided into streamed world chunks linked by golden seeded exploration paths and dark fog-of-war borders.",
      proTip: "Always display the **Run / World Seed** in the pause menu and debug HUD—when a player reports a broken dungeon room or impossible spawn, pasting their seed reproduces the exact layout immediately.",
      trySnippet: "deterministic seeded PRNG world/dungeon generator, async chunk streaming + snap-grid building preview, and synergistic roguelite risk-reward item/room loop",
      imagePrompt:
        "Stylized dark cartographer's procedural hexagonal biome map showing illuminated emerald forest and amber desert chunks linked by glowing golden seeded exploration nodes fading into moody slate fog-of-war, clean editorial precision",
      gameDevPrompt:
        "Architect a Survival / Sandbox / Roguelite core loop: drive procedural biomes, dungeon graphs, and loot from a deterministic Seeded PRNG (separate streams for map vs. loot), stream fixed-size world chunks asynchronously around the player with snap-grid placement ghosts, and implement data-driven synergistic item/modifier hooks.",
      builderTokenImage: "procedural hexagonal biome chunks linked by golden seeded exploration paths and fog-of-war",
      builderTokenGame: "Survival / Roguelite Core (Deterministic Seeded PRNG, Async Chunk Streaming, Snap-Grid Building & Synergistic Modifiers)"
    },
    {
      id: "genre-battle-royale",
      chapterId: "game-genres",
      categoryTag: "GENRE · BATTLE ROYALE",
      title: "Battle Royale (BR) & Shrinking-Zone Pacing",
      visualId: "term_genre_br",
      image: "images/term_genre_br.jpg",
      gpuCost: "Medium–High · Large-Scale",
      tldr: "Engineer thrilling large-scale survival matches with tiered POI drop zones, predictable multi-phase shrinking safe circles, clear storm-wall readability, and aggressive LOD/network relevance culling so 50–100 players stay smooth.",
      inDepth:
        "Battle Royale games (*Fortnite*, *Apex Legends*, *PUBG*) succeed or fail on **pacing curves and spatial convergence**—preventing 15 minutes of empty walking followed by sudden unfair chaos.\n\nDrive every match with a **Server Zone Director** defining concentric shrinking safe circles (always telegraphing the *next* white safe circle before the storm wall starts closing so squads can plan rotations), distribute loot via **weighted rarity tables** scaled by POI risk (hot-drop centers vs. quiet outer edges), render a razor-clear translucent storm boundary wall + directional minimap vector, and enforce **distance-based network relevance & LODs** so distant players don't choke CPU or bandwidth.",
      photoCue: "Concentric luminous cyan-violet storm rings closing smoothly toward a glowing golden final safe zone across a dark tactical contour map.",
      proTip: "Tune the closing storm speed so the **far edge moves faster than the short edge** (reaching the next circle simultaneously all around), and always ensure players on the short side can comfortably outrun early phases.",
      trySnippet: "Battle Royale shrinking safe-zone director (telegraphed next circle + timed storm wall), weighted POI loot tables, and distance-culled LOD/network relevance",
      imagePrompt:
        "Sleek overhead tactical Battle Royale radar map with dark topographic elevation lines, a glowing violet-cyan closing storm perimeter shrinking cleanly toward a bright golden final safe-zone circle with converging squad markers",
      gameDevPrompt:
        "Implement a Battle Royale core architecture: build a server-authoritative ShrinkingZoneDirector with telegraphed multi-phase safe circles and timed storm damage ticks, populate POIs from weighted rarity loot tables, render a crisp storm wall + minimap indicator, and enforce distance-based network relevancy and aggressive LODs.",
      builderTokenImage: "tactical shrinking safe-zone Battle Royale storm map with golden final circle",
      builderTokenGame: "Battle Royale Core (Shrinking-Zone Storm Director, Weighted POI Loot Tables & Distance Network/LOD Relevance)"
    },
    {
      id: "genre-open-world",
      chapterId: "game-genres",
      categoryTag: "GENRE · OPEN WORLD",
      title: "Open-World Streaming, Landmarks & Exploration",
      visualId: "term_genre_openworld",
      image: "images/term_genre_openworld.jpg",
      gpuCost: "High · Streamed & HLOD",
      tldr: "Guide players organically without cluttering the screen with 200 map icons by using horizon landmarks ('Triangle of Interest'), seamless background cell streaming with HLOD horizons, and rewarding curiosity every 30–45 seconds.",
      inDepth:
        "Empty oversized open worlds bore players and blow past memory budgets. Masterclass open worlds (*Breath of the Wild*, *Elden Ring*, *Red Dead Redemption 2*) combine **smart visual composition** with **background streaming architecture**:\n\n- **Landmarks & the 40-Second Rule:** Place unmistakable towering **weenies / horizon landmarks** (a glowing ruined spire, rising campfire smoke, a crooked ancient tree) visible from miles away, with smaller discoveries tucked behind hills so players spot something intriguing every 30–45 seconds without staring at a minimap.\n- **Seamless Cell Streaming & HLODs:** Split the map into grid cells streamed asynchronously on background threads around the player, swap distant cells into lightweight **Hierarchical LODs (HLODs)** and distant fog silhouettes, and shift **floating-point world origin** on huge maps (>4–8 km) so faraway meshes never jitter.",
      photoCue: "Layered misty mountain silhouettes leading the eye across rolling valleys toward a glowing distant hilltop beacon spire framed cleanly against horizon atmospheric depth.",
      proTip: "Never build a 10×10 km empty map first—build **one dense 500×500m vertical-slice region** that feels alive on foot before expanding a single extra kilometer.",
      trySnippet: "open-world cell streaming + HLOD distant silhouettes, horizon landmark sightlines (40-second discovery rule), atmospheric depth, and origin-shift precision safety",
      imagePrompt:
        "Sweeping open-world game vista over layered misty evergreen ridges and a winding sunlit valley road leading naturally toward a towering glowing ruined stone spire landmark on the horizon, crisp atmospheric perspective",
      gameDevPrompt:
        "Architect a scalable Open-World exploration setup: partition terrain and props into asynchronously streamed grid cells backed by distant HLODs and atmospheric fog, design unmistakable silhouette horizon landmarks for organic icon-free navigation, and handle large-coordinate precision cleanly.",
      builderTokenImage: "sweeping misty open-world horizon with glowing distant landmark spire",
      builderTokenGame: "Open-World Architecture (Async Cell Streaming, HLOD Horizons, Landmark Sightlines & Floating-Origin Precision)"
    },
    {
      id: "genre-classic-rpg",
      chapterId: "game-genres",
      categoryTag: "GENRE · CLASSIC & TURN-BASED RPG",
      title: "Classic, Narrative & Turn-Based RPG Systems",
      visualId: "term_genre_classic_rpg",
      image: "images/term_genre_classic_rpg.jpg",
      gpuCost: "Very Low · Data-Driven",
      tldr: "Keep narrative RPGs and turn-based battles scalable by storing dialogue trees, quest flags, party stats, status effects, and turn-order timelines in clean external data graphs rather than hardcoded story scripts.",
      inDepth:
        "Traditional RPGs (*Baldur's Gate 3*, *Persona*, *Chrono Trigger*, *Final Fantasy*) live on **branching player agency and readable tactical systems**—which rapidly collapse into spaghetti if quests and skills are coded as giant `if/else` chains.\n\nSeparate every RPG pillar into clean data tables:\n\n- **Dialogue & Quest Flag Graph:** Store conversations as JSON/Graph nodes (`speaker`, `text`, `conditions`, `choices`, `setFlags`) reading a single **WorldState Flag Dictionary** so saving, branching, and localization work cleanly.\n- **Turn-Order Timeline & Action Economy:** Show an explicit **visible Turn Order bar** (Initiative / Speed / ATB) plus clear elemental weakness badges and status-effect durations so every turn feels like a crisp tactical puzzle.\n- **Stat & Modifier Pipeline:** Compute final stats deterministically (`(Base + FlatGear) * (1 + SumPercentBuffs)`) so temporary buffs, debuffs, and equipment swaps never leak permanent math bugs when unequipped.",
      photoCue: "A clean luminous branching quest-dialogue node tree paired with a glowing tactical turn-order initiative bar and elemental affinity badges.",
      proTip: "Always compute character stats dynamically from **Base Stats + Active Modifiers List** rather than mutating `player.attack += 15` directly—otherwise a bug or crash during a temporary buff permanently corrupts save files.",
      trySnippet: "data-driven RPG dialogue/quest-flag graph, visible turn-order timeline with elemental weakness previews, and deterministic Base+Modifier stat calculation",
      imagePrompt:
        "Clean dark editorial game-design visualization of a glowing golden branching RPG dialogue decision graph hovering above a crisp horizontal tactical turn-order timeline bar with emerald, amber, and sapphire elemental icons",
      gameDevPrompt:
        "Build a modular Classic / Turn-Based RPG foundation: drive branching dialogues and quest stages from external JSON/Resource node graphs reading a central WorldState flag store, run turn-based combat via an explicit Turn-Order Queue FSM with previewed weakness/status outcomes, and recalculate stats dynamically from Base + Active Modifier lists.",
      builderTokenImage: "luminous branching RPG dialogue graph and tactical turn-order initiative bar",
      builderTokenGame: "Classic / Turn-Based RPG Foundation (Data-Driven Dialogue/Quest Graphs, Turn-Order Queue FSM & Dynamic Stat Modifiers)"
    },
    {
      id: "genre-platformer-metroidvania",
      chapterId: "game-genres",
      categoryTag: "GENRE · PLATFORMER & METROIDVANIA",
      title: "Platformers, Metroidvanias & Movement-First Games",
      visualId: "term_genre_platformer",
      image: "images/term_genre_platformer.jpg",
      gpuCost: "Very Low · 60–120 FPS Feel",
      tldr: "Make jumping feel effortless with asymmetric gravity (faster fall than rise), variable jump height, apex hang-time, corner-correction nudges, and interconnected ability-gated map rooms with instant checkpoint respawns.",
      inDepth:
        "In platformers and Metroidvanias (*Celeste*, *Hollow Knight*, *Super Mario*, *Ori*), **movement IS the game**—players press Jump thousands of times, so raw realistic Earth gravity feels sluggish and floaty.\n\nCraft signature platforming physics using five studio secrets:\n\n- **Asymmetric Gravity & Variable Jump:** Cut upward velocity smoothly when the player releases Jump early for crisp short-hops, apply **1.5×–2.2× stronger gravity while falling** for snappy landings, and soften gravity briefly right at the **jump apex** for micro-control.\n- **Forgiving Edge Assists:** Combine **Coyote Time** (`~100ms`), **Jump Buffering** (`~120ms`), and **Head/Ledge Corner Correction** (nudging the player 4–6 pixels cleanly past a ceiling corner instead of bonking them straight into a pit).\n- **Metroidvania World Flow:** Connect discrete camera-clamped rooms (`RoomBounds`) with color-coded ability gates (Double Jump, Dash, Wall-Cling) so backtracking reveals satisfying shortcuts, and keep hazard respawns under `0.5s`.",
      photoCue: "A crisp glowing parabolic jump arc transitioning from emerald upward lift through golden apex hang-time into a snappy amber descent across interconnected tiled platform rooms.",
      proTip: "Tune your jump using **designer-friendly height and time** (`jumpHeight = 3.5m`, `timeToApex = 0.38s`) and derive `gravity` and `jumpVelocity` mathematically (`v0 = 2*H/T`, `g = -2*H/T^2`) so every level gap stays exact!",
      trySnippet: "responsive platformer physics (height/time derived jump, 1.8x fall gravity, variable jump cut, apex hang, corner correction) + camera-clamped Metroidvania rooms",
      imagePrompt:
        "Crisp dark technical side-scrolling game diagram showing a glowing emerald-to-gold asymmetric parabolic jump trajectory arcing cleanly over stepped stone platforms with glowing dashed wall-jump and checkpoint nodes",
      gameDevPrompt:
        "Build a crisp Platformer / Metroidvania movement & room system: derive jump velocity and asymmetric fall gravity (1.8x) from exact target JumpHeight and TimeToApex, add variable jump-release cut, apex gravity softening, ceiling corner correction, coyote time + jump buffer, and camera-clamped interconnected room transitions with fast checkpoint respawn.",
      builderTokenImage: "luminous asymmetric parabolic platformer jump trajectory across stepped interconnected rooms",
      builderTokenGame: "Platformer / Metroidvania Core (Height/Time Derived Jump, 1.8x Fall Gravity, Apex Hang, Corner Correction & Clamped Rooms)"
    },

    // --- WEAPON CRAFT, FIGHTING, FLIGHT & SUPERHERO ACTION ---
    {
      id: "combat-weapon-design",
      chapterId: "gamefeel",
      categoryTag: "COMBAT & WEAPON DESIGN",
      title: "Weapon Design, Archetypes & Combat Feel",
      visualId: "term_combat_weapons",
      image: "images/term_combat_weapons.jpg",
      gpuCost: "Low · High Player Identity",
      tldr: "Make every weapon feel unmistakably different instead of a reskinned stat stick by pairing bold readable silhouettes with distinct **Speed / Range / Impact** tradeoffs, signature audio punch, and tactile reload or combo rhythms.",
      inDepth:
        "In too many indie action games, a dagger, sword, and battleaxe only differ by `+4 damage` while swinging identically. Memorable arsenals (*DOOM*, *Monster Hunter*, *Halo*, *Elden Ring*) engineer **three interlocking pillars** per weapon:\n\n- **Silhouette & Visual Weight:** Players should read what a weapon does in half a second from its outline and idle stance—compact twin blades lean forward fast, heavy hammers drag with inertia, plasma railguns visibly charge coils before firing.\n- **Speed / Range / Commitment Triangle:** Give every archetype an explicit strength *and* weakness (fast low-stagger vs. slow high-poise armor break; tight pinpoint burst vs. close-range scatter) stored cleanly in a **data-driven Weapon Config table**.\n- **Sensory Impact Signature:** Pair every shot or swing with a **3-layer audio punch** (mechanical click/whoosh + low-end bass thump + distinct material impact crack), directional hitstop, brass/spark VFX, and a rhythmic reload or combo finisher.",
      photoCue: "A razor-sharp luminous blade silhouette cutting a sweeping golden kinetic energy arc centered inside a balanced Speed, Range, and Impact combat triad.",
      proTip: "Test every new weapon with the **damage numbers turned OFF**—if a player can't tell which weapon hits harder purely from swing timing, hitstop, camera kick, and sound bass, tune feel before touching DPS math.",
      trySnippet: "distinct data-driven weapon archetypes (Speed/Range/Impact tradeoffs, silhouette readability, 3-layer audio punch, hitstop & rhythmic reload/combo finishers)",
      imagePrompt:
        "Sleek dark technical game-design poster showcasing a glowing brushed-steel and gold blade silhouette slicing a luminous amber kinetic arc across three concentric emerald and gold tactical balance rings, crisp studio lighting",
      gameDevPrompt:
        "Architect a data-driven Weapon & Combat Feel system: define each weapon archetype via external stats + feel parameters (startup/active/recovery, recoil/kick curve, hitstopMs, poise/stagger, range falloff, reload/combo rhythm), pair distinct visual silhouettes with 3-layer impact audio (transient + bass thump + surface crack) and directional spark VFX.",
      builderTokenImage: "luminous weapon silhouette with sweeping golden kinetic arc and tactical balance rings",
      builderTokenGame: "Data-Driven Weapon Design System (Speed/Range/Impact Archetypes, Silhouette Weight, 3-Layer Audio Punch & Hitstop)"
    },
    {
      id: "genre-fighting-games",
      chapterId: "game-genres",
      categoryTag: "GENRE · FIGHTING & 3D ARENA BRAWLERS",
      title: "Fighting Games, Frame Data, Rollback & 3D Arena Brawlers",
      visualId: "term_genre_fighting",
      image: "images/term_genre_fighting.jpg",
      gpuCost: "Low–Medium · 60Hz Deterministic",
      tldr: "Run precision 2D/3D fighters on a fixed **60 FPS frame grid** separating **Pushbox, Hurtbox, and Hitbox** with Frame Advantage & Rollback Netcode—or scale into **3D Arena / Kaiju Brawlers** (*Godzilla: Destroy All Monsters*, *Power Stone*) with destructible city props and 4-player dynamic cameras.",
      inDepth:
        "Fighting games span razor-tight 1v1 tournament chess (*Street Fighter*, *Tekken*, *Guilty Gear*) AND chaotic 3D environmental brawlers (*Godzilla: Destroy All Monsters Melee*, *Dragon Ball: Sparking!*, *Power Stone*). Five core systems make both feel electric:\n\n- **Three Separate Boxes (Traditional 1v1):** **Pushbox** (prevents walking through each other), **Hurtbox** (where you can be hit—extending forward during risky pokes for *whiff punishing*), and **Hitbox** (active strike volume).\n- **Frame Data & Advantage (`+` vs. `-`):** Every move uses exact integer frames (`Startup`, `Active`, `Recovery`, `Hitstun`, `Blockstun`). If a heavy sweep is **`-12` on block**, the defender recovers 12 frames sooner for a guaranteed punish.\n- **Cancel Windows, Combo Scaling & Rollback Netcode:** Pair Special-Cancel windows with progressive damage/gravity scaling (zero infinite loops!) and deterministic 60Hz serializable state snapshots so online **Rollback Netcode** feels crisp.\n- **3D Arena & Kaiju Brawler Expansion:** For 360° 2–4 player arena fighters (such as *Godzilla: Destroy All Monsters* or *Power Stone*), swap fixed side-view lanes for a **dynamic auto-framing camera** keeping all fighters + landmarks visible, make **buildings and stage objects destructible and throwable** (fracturing skyscrapers with weighty hitstop & dust shockwaves!), and tune monster scale with slower, earth-shaking startup/impact timing.",
      photoCue: "A crisp 2D fighting-game frame-data display showing a green Hurtbox, bright red active Hitbox, golden Pushbox separator, and a color-coded Startup / Active / Recovery frame timeline bar below.",
      proTip: "Never use floating-point physics or variable `deltaTime` for fighting-game hit logic—lock simulation to **integer/fixed-point 60Hz ticks** so frame data is 100% deterministic and Rollback snapshots stay tiny and bug-free.",
      trySnippet: "deterministic 60Hz fighting-game engine with Pushbox/Hurtbox/Hitbox layers, Startup/Active/Recovery frame advantage, combo damage scaling, and Rollback state snapshots",
      imagePrompt:
        "Crisp dark technical 2D fighting game training-mode visualizer showing a glowing green hurtbox rectangle, bright red active attack hitbox, golden central pushbox divider, and a sleek bottom Startup-Active-Recovery frame-data timeline bar",
      gameDevPrompt:
        "Build a deterministic 60Hz Fighting Game combat core: separate Pushbox, Hurtbox, and Hitbox layers per frame, store Startup/Active/Recovery/Hitstun/Blockstun frame tables with explicit cancel windows and progressive combo damage/gravity scaling, expose a Training Mode frame-bar overlay, and structure simulation state as clean serializable snapshots ready for Rollback netcode.",
      builderTokenImage: "2D fighting game hitbox, hurtbox, pushbox visualizer with Startup-Active-Recovery frame bar",
      builderTokenGame: "Fighting Game Core (Fixed 60Hz Deterministic Sim, Push/Hurt/Hitboxes, Frame Advantage, Combo Scaling & Rollback Snapshots)"
    },
    {
      id: "genre-flight-aerial",
      chapterId: "game-genres",
      categoryTag: "GENRE · FLIGHT & SPACE COMBAT",
      title: "Flight, Space & Aerial Combat Games",
      visualId: "term_genre_flight",
      image: "images/term_genre_flight.jpg",
      gpuCost: "Medium · Wide Sightlines",
      tldr: "Sell exhilarating high-speed flight without causing motion sickness by pairing responsive Pitch/Roll/Yaw physics (or 6-DoF thrusters) with a damped chase camera, a predictive **Target Lead Reticle**, and bold visual speed cues.",
      inDepth:
        "Players love aerial dogfights (*Ace Combat*, *Star Fox*, *Everspace*, *Microsoft Flight Sim*), yet naive flight code either feels like sliding a cardboard box on rails or spins the camera violently until players feel sick.\n\nNail flight feel across four clear levers:\n\n- **Arcade Lift vs. 6-DoF Space:** Atmospheric craft combine **forward thrust, aerodynamic lift, banking turns (roll → pitch), and stall thresholds**; space fighters use **6-DoF decoupled thrusters** with an optional **Flight Assist dampener** that automatically stops drift when you release the stick.\n- **Anti-Nausea Chase Camera:** Lag roll alignment slightly behind the aircraft and widen FOV gently (`+8°–14°`) during afterburners so banking feels kinetic while the horizon stays readable.\n- **Predictive Lead Pip:** Because projectiles take time to reach fast-moving targets, compute the exact **intercept point** (`TargetPos + TargetVel * (Dist / BulletSpeed)`) and render a crisp aiming ring ahead of the enemy.\n- **Speed-Sense Cues:** Vast empty skies feel slow at 800 mph—add **wingtip vapor contrails, passing cloud/space-dust streaks, radial airframe rumble, and jet/thruster audio pitch shifts**.",
      photoCue: "A sleek cockpit HUD pitch-ladder horizon framing twin glowing wingtip contrail arcs, radial speed streaks, and a golden predictive target lead-pip circle.",
      proTip: "Always include an **Invert Pitch Y-Axis** toggle AND an **Auto-Level Horizon** assist option right on Page 1 of your settings—flight controls are one of the most personalized preferences in gaming.",
      trySnippet: "responsive flight/6-DoF space controller with damped banking chase camera, predictive target lead-pip math, afterburner FOV boost, wingtip trails, and invert-Y/auto-level toggles",
      imagePrompt:
        "Sleek modern aerial dogfight cockpit HUD overlay against a dramatic dark twilight cloudscape, glowing emerald artificial horizon pitch ladder, golden predictive target lead-pip reticle, twin luminous white-blue wingtip contrail arcs, crisp speed streaks",
      gameDevPrompt:
        "Implement a Flight / Space Combat controller: build tuned pitch/roll/yaw aerodynamics (lift, drag, banking, afterburner) or 6-DoF space thrusters with toggleable Flight Assist damping, a smoothly lagged anti-nausea chase camera with speed-reactive FOV, exact projectile-intercept Target Lead Reticle HUD math, wingtip contrails/speed dust, and Invert-Y + Auto-Level settings.",
      builderTokenImage: "aerial dogfight HUD pitch ladder with golden target lead reticle and glowing wingtip trails",
      builderTokenGame: "Flight / 6-DoF Aerial Combat (Tuned Pitch/Roll/Yaw, Anti-Nausea Chase Cam, Target Lead Pip Math & Speed-Sense VFX)"
    },
    {
      id: "genre-superhero-traversal",
      chapterId: "game-genres",
      categoryTag: "GENRE · SUPERHERO & POWER FANTASY",
      title: "Superhero Traversal & Power Fantasy",
      visualId: "term_genre_superhero",
      image: "images/term_genre_superhero.jpg",
      gpuCost: "Medium–High · Fast Streaming",
      tldr: "Make simply crossing the city feel exhilarating: preserve forward momentum across pendulum swings, wall-runs, and dives, dynamically pull the camera back at high speed, and contrast fluid minion takedowns with tense super-villain duels.",
      inDepth:
        "In great superhero games (*Marvel's Spider-Man*, *Batman: Arkham*, *Infamous*, *Prototype*), players happily ignore Fast Travel because **traversal itself is the core toy**. Four design pillars sell genuine superhuman power:\n\n- **Momentum-Preserving Traversal:** Convert downward dive velocity directly into explosive horizontal speed at the bottom of a web-swing pendulum arc or cape-glide pull-up, and add generous **forgiving anchor/ledge auto-assist** so players never awkwardly snag on tiny lampposts.\n- **Dynamic Speed Camera & Impact Juice:** Pull camera distance back and widen FOV smoothly during terminal-velocity dives and super-sprints, then punch brief hitstop + radial ground-crater decals + shockwave dust on superhero landings.\n- **Freeflow Crowd Combat:** Let players chain leaps smoothly between spaced thugs with clear overhead counter-warning flashes so one hero feels agile and unstoppable against a dozen enemies.\n- **Power-Scale Contrast:** Keep ordinary street enemies fast and punchy to toss around, while giving super-villains distinct **environmental phase transitions and armor-break telegraphs** that demand mastering your full powerset.",
      photoCue: "A sweeping luminous golden-cyan pendulum traversal arc soaring between dark metropolitan skyscraper silhouettes with a glowing ground-slam shockwave ring below.",
      proTip: "Add a subtle **minimum ground-clearance floor** (`~1.5m`) during high-speed swinging or low-altitude flight—grazing just above traffic feels thrilling, whereas face-planting into the asphalt kills flow instantly.",
      trySnippet: "momentum-preserving superhero traversal (dive-to-speed pendulum/glide curve, forgiving anchor assist, speed-reactive FOV/camera pullback, superhero landing shockwave, freeflow crowd counters)",
      imagePrompt:
        "Dramatic dark dusk metropolitan city skyline silhouettes pierced by a sweeping luminous cyan-to-gold kinetic pendulum swing arc soaring between skyscrapers above a glowing amber ground-slam shockwave ring, cinematic game-design art",
      gameDevPrompt:
        "Architect a Superhero Traversal & Power-Fantasy system: build momentum-preserving pendulum swing / glide / super-sprint physics converting dive energy into horizontal speed with forgiving anchor & ground-clearance assist, drive speed-reactive camera pullback + FOV boost, trigger superhero-landing shockwave VFX/hitstop, and wire Freeflow enemy-to-enemy leap targeting with crisp counter telegraphs.",
      builderTokenImage: "dramatic dusk city skyline with luminous cyan-gold superhero swing arc and shockwave ring",
      builderTokenGame: "Superhero Traversal & Freeflow Combat (Momentum Pendulum/Glide Physics, Forgiving Assist, Speed FOV & Landing Shockwaves)"
    },
    {
      id: "genre-racing-vehicles",
      chapterId: "game-genres",
      categoryTag: "GENRE · RACING & VEHICLES",
      title: "Racing & Arcade/Sim Vehicle Physics",
      visualId: "term_genre_racing",
      image: "images/term_genre_racing.jpg",
      gpuCost: "Low–Medium · High Speed Feel",
      tldr: "Skip unstable rigid-body wheel hinges in favor of **raycast suspension springs**, tune forward vs. lateral tire grip curves for crisp controlled drifting, sell speed with FOV stretch + skid audio, and validate laps strictly through ordered spline checkpoints.",
      inDepth:
        "Default engine wheel colliders notoriously flip cars over tiny pebbles or spin out uncontrollably at 60 mph. Both crisp arcade racers (*Mario Kart*, *Burnout*, *Rocket League*) and grounded sim-cades (*Forza Horizon*) rely on four proven tricks:\n\n- **Raycast Suspension Springs:** Cast 4 downward rays from the chassis corners and apply Hooke's Law spring + damper force (`F = k * compression - d * vel`)—rock-solid at 120+ FPS with zero bumpy mesh snagging.\n- **Separate Forward vs. Lateral Grip:** Give tires strong forward traction while tuning sideways lateral friction cleanly so tapping handbrake/drift kicks the tail out smoothly with subtle **counter-steering assist** (arcade) or progressive slip-angle curves (sim).\n- **Sense of Speed:** Expand camera FOV (`+10°–16°`) during nitro boosts, drop camera pitch slightly, add asphalt tire-smoke ribbons + engine RPM pitch curves, and keep track borders visually readable.\n- **Anti-Cheat Checkpoint Splines:** Track lap progress monotonically across ordered checkpoint gates (`gateIndex + 1`) so players can't reverse across the finish line to fake laps.",
      photoCue: "A sweeping twilight racetrack apex curve lit by dual glowing cyan-amber drift skid trails, a golden ideal racing line, and radial boost speed streaks.",
      proTip: "Lower the vehicle's **Center of Mass** artificially below the chassis floor (`y = -0.3m`)—your car will immediately stop flipping over during sharp turns and feel planted like a real sports car.",
      trySnippet: "raycast-spring vehicle physics (low center of mass, separate forward/lateral drift grip, counter-steer assist, boost FOV, ordered spline checkpoint lap validation)",
      imagePrompt:
        "Sleek nocturnal arcade racing track apex viewed from low chase-camera angle, twin glowing cyan-to-amber tire drift trails carving cleanly along a golden ideal racing line with neon curb rumble strips and radial speed-boost streaks",
      gameDevPrompt:
        "Build a responsive Racing / Vehicle physics controller: implement 4-point raycast suspension springs with lowered Center of Mass, separate forward drive force from lateral tire grip curves with controlled drift & subtle counter-steer assist, add boost FOV + tire-skid VFX/audio, and validate laps through sequential spline checkpoints.",
      builderTokenImage: "sweeping nocturnal racetrack apex with glowing drift trails and golden racing line",
      builderTokenGame: "Racing Vehicle System (4-Ray Suspension Springs, Lowered CoM, Lateral Drift Grip, Boost FOV & Checkpoint Splines)"
    },
    {
      id: "genre-strategy-rts-td",
      chapterId: "game-genres",
      categoryTag: "GENRE · STRATEGY, RTS & TOWER DEFENSE",
      title: "Strategy, RTS, City-Builder & Tower Defense",
      visualId: "term_genre_strategy",
      image: "images/term_genre_strategy.jpg",
      gpuCost: "Low–Medium · High Unit Count",
      tldr: "Keep 200+ units and sprawling maps silky-smooth using an intuitive pan/zoom/rotate tactical camera, drag-box selection, **Flow-Field pathfinding** instead of per-unit A*, snapped build grids with range previews, and data-driven wave/economy ticks.",
      inDepth:
        "Strategy games (*Age of Empires*, *StarCraft*, *Cities: Skylines*, *Bloons TD*) break quickly when beginners run heavy individual A* pathfinding for 150 soldiers every frame or let buildings overlap crookedly.\n\nUse four studio pillars:\n\n- **Tactile Overhead Camera:** Support WASD/arrow panning, smooth cursor-centered scroll-wheel zoom (clamped cleanly), middle-mouse orbit/pan, and edge-scrolling (optional toggle).\n- **Flow-Field Pathfinding (RTS & TD):** Instead of computing 200 separate paths to the same rally point or base, compute **one shared BFS/Dijkstra Vector Flow Field** across the map grid—200 or 2,000 units simply read their tile's arrow direction in `O(1)` time!\n- **Grid Snapping & Affordance Rings:** Snap buildings/towers cleanly onto uniform tiles, preview translucent **green (valid) / red (blocked)** ghosts alongside firing-range circles and path-blocking checks (never let players completely wall off a Tower Defense lane!).\n- **Fixed Economy & Wave Ticks:** Run resource income, production queues, and enemy wave directors on a clean decoupled `1Hz–10Hz` simulation tick so fast-forward (`2×` / `3×` speed) works cleanly without breaking physics.",
      photoCue: "An overhead tactical strategy grid featuring a glowing emerald drag-select marquee box, crisp cyan flow-field directional arrows, and warm golden tower range circles.",
      proTip: "In Tower Defense games, always run a fast BFS reachability check *before* allowing a player to place a mazing tower—if placing it blocks the last open path to the exit, tint the ghost red and reject placement.",
      trySnippet: "overhead RTS/City-Builder/TD core (smooth cursor-zoom pan camera, drag-box selection, shared Flow-Field pathfinding, snapped build grid + range preview, 2x/3x speed tick)",
      imagePrompt:
        "Clean overhead tactical strategy game blueprint grid showing a glowing emerald drag-selection box, luminous cyan flow-field movement vectors steering cleanly around dark square structures, and golden translucent tower range circles",
      gameDevPrompt:
        "Architect a Strategy / RTS / City-Builder / Tower Defense core: build a smooth WASD + cursor-zoom overhead camera, marquee drag-box multi-unit selection, a shared grid Flow-Field pathfinder for 100+ units, snapped tile placement ghosts with range rings and path-block validation, and a decoupled simulation tick supporting 1x/2x/3x game speed.",
      builderTokenImage: "overhead tactical RTS grid with emerald selection box, cyan flow-field arrows, and golden tower rings",
      builderTokenGame: "Strategy / RTS / TD Core (Cursor-Zoom Tactical Cam, Marquee Select, Flow-Field Pathfinding, Snap-Grid Validation & Speed Ticks)"
    },
    {
      id: "genre-cozy-farming-sim",
      chapterId: "game-genres",
      categoryTag: "GENRE · COZY, FARMING & LIFE SIM",
      title: "Cozy Games, Farming & Life Sims",
      visualId: "term_genre_cozy",
      image: "images/term_genre_cozy.jpg",
      gpuCost: "Low · Warm & Inviting",
      tldr: "Anchor relaxing loops on a crisp **Time-of-Day & Season Clock**, tile-state farming (`Tilled → Watered → Growing → Harvestable`), data-driven **NPC daily schedules**, gentle tactile sound feedback, and cozy stress-free palettes.",
      inDepth:
        "Cozy sims (*Stardew Valley*, *Animal Crossing*, *Coral Island*, *Unpacking*) captivate players for hundreds of hours through **gentle daily rhythm, tactile micro-rewards, and personal expression** rather than twitch difficulty:\n\n- **Calendar & Time-of-Day Driver:** Broadcast clean signals (`onHourChanged`, `onDayEnded`, `onSeasonChanged`) from one central **WorldClock**—smoothly shifting sun warmth from crisp morning light through golden hour to cozy lantern twilight.\n- **Tile-State Crop & Decorating Grid:** Store every farm plot as lightweight data (`soilState`, `cropId`, `growthDays`, `wateredToday`) advancing cleanly on sleep/new-day, paired with a satisfying snap-grid home/garden decorating tool.\n- **NPC Daily Schedules & Relationships:** Drive villagers with simple external schedule tables (`08:00 Bakery -> 13:00 Town Square -> 19:00 Home`) plus gift-preference tags and heart-level dialogue unlocks.\n- **Cozy Sensory Polish:** Soft pastel/earthy palettes (avoid harsh neon!), gentle wood-pop harvest chimes, rustling leaf particles, and zero punishing fail states.",
      photoCue: "Warm golden-hour terraced garden plots with sunlit emerald crops, glowing amber cottage lantern warmth, and drifting evening firefly motes.",
      proTip: "Make **every tiny chore feel delicious**: a subtle squash-pop animation + pitched wooden marimba chime when picking crops or placing furniture carries 80% of the cozy magic.",
      trySnippet: "cozy farming/life-sim loop (central WorldClock day/season signals, lightweight tile crop state grid, data-driven NPC schedules & gifts, snap decorating, warm golden-hour palette)",
      imagePrompt:
        "Warm cozy golden-hour stylized garden diorama showing neat terraced tilled soil plots sprouting glowing emerald crops beside a softly lit amber cottage window with drifting warm firefly bokeh motes, soothing earthy palette",
      gameDevPrompt:
        "Build a Cozy / Farming / Life-Sim foundation: centralize a WorldClock emitting Hour/Day/Season signals synced to warm golden-hour/lantern lighting, store farm plots in a lightweight serializable tile-state grid (tilled, watered, cropId, stage), drive NPC daily schedules & gift preferences from external JSON/Resource tables, and add tactile harvest pop VFX + gentle chimes.",
      builderTokenImage: "warm golden-hour stylized garden plots with sunlit crops and glowing firefly motes",
      builderTokenGame: "Cozy / Farming Sim Core (WorldClock Day/Season Signals, Tile Crop-State Grid, Data-Driven NPC Schedules & Warm Audio/VFX)"
    },
    {
      id: "genre-cards-deckbuilder",
      chapterId: "game-genres",
      categoryTag: "GENRE · CARD GAMES & DECKBUILDERS",
      title: "Card Games, Deckbuilders & Auto-Battlers",
      visualId: "term_genre_cards",
      image: "images/term_genre_cards.jpg",
      gpuCost: "Very Low · Pure Clarity & Juice",
      tldr: "Drive card games and auto-battlers cleanly with an explicit **Draw / Hand / Discard / Exhaust** pile manager, a **FIFO Action Queue** so chained relic triggers never infinite-loop, Bezier fanned-hand hover juice, and clear math previews before dropping a card.",
      inDepth:
        "Deckbuilders and auto-battlers (*Slay the Spire*, *Balatro*, *Inscryption*, *Teamfight Tactics*) are among the highest-leverage genres for solo creators—because **game feel comes from slick UI motion and juicy cascading math** rather than massive 3D worlds:\n\n- **Explicit Pile State Machine:** Keep cards strictly inside clean arrays (`DrawPile`, `Hand`, `DiscardPile`, `ExhaustPile`), auto-shuffling Discard back into Draw using a seeded PRNG whenever Draw empties.\n- **Action Queue / Effect Stack:** Never execute card + relic + status triggers recursively (`onPlay -> onDraw -> onDiscard -> crash!`). Push every atomic effect (`DealDamage`, `GainBlock`, `DrawCard`, `ApplyPoison`) onto a **deterministic FIFO Action Queue** with a max-chain safety cap—making sequential animations and crisp sound escalation effortless!\n- **Bezier Fanned Hand & Hover Preview:** Arrange hand cards along a gentle quadratic Bezier arc, smoothly pop the hovered card upright and slightly larger, show live **exact modified numbers** (accounting for Vulnerable/Strength!) on the card text before release, and snap dragged targeting arrows crisply onto enemies.",
      photoCue: "Five sleek fanned Bezier playing-card silhouettes over dark slate felt, with the center golden legendary card lifted cleanly in hover glow and luminous synergy arcs.",
      proTip: "Show **enemy intent icons** (*'Attacking for 14'*, *'Buffing'*) and live recalculated damage numbers directly on hovered cards—transparent math turns random guessing into compelling tactical decisions.",
      trySnippet: "deckbuilder/card-game engine (Draw/Hand/Discard/Exhaust piles, deterministic FIFO Action Queue preventing infinite loops, Bezier fanned hand UI, live damage/intent previews)",
      imagePrompt:
        "Sleek dark velvet card-game table showing five fanned glowing geometric playing cards along a gentle curved arc, the center golden legendary card elevated cleanly with warm amber hover glow and luminous emerald synergy arcs",
      gameDevPrompt:
        "Architect a Card Game / Deckbuilder / Auto-Battler core: manage Draw/Hand/Discard/Exhaust piles with seeded shuffling, execute every card, relic, and status trigger through a deterministic FIFO Action Queue (with chain-depth guard and sequential animation hooks), render a Bezier-curved fanned hand with elevated hover/drag-target arrows, and dynamically preview modified card numbers and enemy intents.",
      builderTokenImage: "fanned Bezier deckbuilder playing cards with elevated glowing golden center card",
      builderTokenGame: "Card / Deckbuilder Engine (Draw/Hand/Discard Piles, FIFO Action Queue, Bezier Fanned Hand UI & Live Intent Previews)"
    },
    {
      id: "genre-stealth-puzzle",
      chapterId: "game-genres",
      categoryTag: "GENRE · STEALTH, PUZZLE & MYSTERY",
      title: "Stealth, Puzzle & Detective Games",
      visualId: "term_genre_stealth",
      image: "images/term_genre_stealth.jpg",
      gpuCost: "Low · Clear Systemic Rules",
      tldr: "Make stealth and puzzles feel deeply clever rather than frustratingly opaque by telegraphing exact **guard vision cones, suspicion gauges, and noise-radius rings**, and building puzzles from clean reusable **Signal Trigger → Gate** circuits.",
      inDepth:
        "Bad stealth feels arbitrary (*'How did he see me through that bush?!'*), and bad puzzles feel like guessing what the designer was thinking. Masterclass stealth and puzzle games (*Dishonored*, *Mark of the Ninja*, *Portal*, *Outer Wilds*) make every rule **100% readable**:\n\n- **3-Stage Awareness Meter (`Unaware → Suspicious → Alert`):** Never snap guards straight from blind to instant game-over. Fill a visible overhead suspicion gauge scaled by distance, **light-level visibility score**, and line-of-sight raycasts—giving players a thrilling 1.5-second window to duck behind cover or recover.\n- **Visible Sound Ripples & Vision Cones:** Show crisp floor vision cones (or directional sightlines) and expanding ring indicators when sprinting or tossing a distraction rock so players can plan moves like a heist.\n- **Modular Puzzle Circuits & Clue Boards:** Build puzzles from decoupled **Emitters** (pressure plates, mirrors, levers, discovered clues) wired via clean IDs to **Receivers** (doors, bridges, logic AND/OR gates, detective pinboard links) with clear glowing indicator wires showing what activates what.",
      photoCue: "A moody overhead infiltration blueprint showing a sweeping crimson enemy vision cone, safe emerald shadow-cover pockets, and expanding golden sound-distraction ripples.",
      proTip: "In stealth games, give guards a **forgiving 'last known position' ghost** when you break line-of-sight—watching them search the corner you just slipped away from makes players feel like a genius.",
      trySnippet: "readable stealth & puzzle systems (3-stage Unaware->Suspicious->Alert awareness meter, vision cone + light/noise detection, last-known-position search, modular Trigger->Gate puzzle circuits)",
      imagePrompt:
        "Moody top-down stealth game tactical floorplan showing dark shadow-cover pillars, a sweeping translucent crimson guard vision cone, safe emerald stealth pockets, and expanding golden circular sound-distraction ripples",
      gameDevPrompt:
        "Build a readable Stealth & Puzzle architecture: implement a 3-stage Guard Awareness FSM (Unaware -> Suspicious -> Alert -> SearchLastKnownPos) driven by FOV vision-cone + raycast visibility, player light-exposure factor, and expanding noise-radius events; wire puzzles and detective clues through decoupled Emitter -> LogicGate -> Receiver signals with clear visual affordance lines.",
      builderTokenImage: "overhead stealth floorplan with crimson guard vision cone, emerald shadow zones, and golden sound ripples",
      builderTokenGame: "Stealth & Puzzle Core (3-Stage Awareness Meter, Vision Cones, Light/Noise Detection, Last-Known Search & Modular Puzzle Circuits)"
    },
    {
      id: "genre-party-physics",
      chapterId: "game-genres",
      categoryTag: "GENRE · PARTY & PHYSICS CHAOS",
      title: "Party, Social Deduction & Physics-Chaos Games",
      visualId: "term_genre_party",
      image: "images/term_genre_party.jpg",
      gpuCost: "Low · Maximum Laughs/Minute",
      tldr: "Design unforgettable multiplayer party games around **3-second-to-learn rules**, bouncy spring-physics knockbacks or hidden-role social tension, **rubber-band comeback mechanics**, and zero-downtime spectator minigames so eliminated players stay laughing.",
      inDepth:
        "Party and social games (*Fall Guys*, *Among Us*, *Gang Beasts*, *Lethal Company*, *Mario Party*) catch on fast because **anyone can join and laugh within 10 seconds**—even friends who rarely play games:\n\n- **One-Sentence Rules & Instant Visual Clarity:** Every minigame round should explain itself in a 3-second camera flyover + 5-word banner (*'STAY ON THE SHRINKING TILES'*), using bold high-contrast candy/primary silhouettes and huge readable hazards.\n- **Slapstick Physics & Safe Ragdolls:** Pair crisp responsive controls with exaggerated bouncy knockback impulses, spinning bumper beams, or active-ragdoll wobble—while clamping max impulse velocity so players never clip permanently out of the arena.\n- **Social & Comeback Pacing:** Keep rounds fast (`45–90 seconds`), add light **rubber-band / comeback bonuses** so trailing players stay invested until the final round, and for **Social Deduction / Co-Op Chaos**, pair proximity voice/spatial audio cues with clean server-enforced hidden roles (`Impostor` / `Crew`) so clients never receive secret role data they shouldn't see!",
      photoCue: "A vibrant joyful party-game obstacle arena featuring glowing turquoise, coral, and golden bumper rings, bounce pads, and celebratory spark bursts.",
      proTip: "Never leave eliminated players staring at a dead static screen—give them instant **Spectator Camera switching** or a lightweight **Ghost / Hazard-Trigger role** so everyone stays engaged until the 60-second round ends.",
      trySnippet: "party/physics-chaos game loop (60-sec minigame rotation FSM, clamped bouncy knockback/bumper physics, instant visual 5-word round intros, spectator/ghost engagement, server-hidden social roles)",
      imagePrompt:
        "Vibrant stylized multiplayer party-game obstacle arena with glowing coral, turquoise, and golden circular bumper rings, luminous bounce pads, playful clean geometric shapes, and celebratory confetti light sparks on a deep twilight backdrop",
      gameDevPrompt:
        "Architect a Party / Social Deduction / Physics-Chaos game loop: run rapid 45-90s minigame rounds via a Server MatchFSM with 3-second flyover banners, implement fun clamped knockback/bumper/active-ragdoll physics with out-of-bounds respawn, keep eliminated players active via spectator cams or ghost tasks, and strictly filter hidden social-deduction role data server-side.",
      builderTokenImage: "vibrant party-game bumper rings, glowing launch pads, and celebratory confetti sparks",
      builderTokenGame: "Party / Physics-Chaos Core (60s Minigame Rotation FSM, Clamped Bouncy Physics, Instant Spectate/Ghost Play & Server-Hidden Roles)"
    },
    {
      id: "genre-moba-hero-brawler",
      chapterId: "game-genres",
      categoryTag: "GENRE · MOBA & 3-LANE STRATEGY",
      title: "MOBAs & 3-Lane Objective Strategy",
      visualId: "term_genre_moba",
      image: "images/term_genre_moba.jpg",
      gpuCost: "Low–Medium · Server-Synced",
      tldr: "Drive compelling team strategy with **3-lane minion waves**, predictable **Tower Aggro priority rules**, 4-ability hero kits with clean cooldown/mana economies, **Fog-of-War vision wards**, and neutral river objectives that force thrilling teamfights.",
      inDepth:
        "MOBAs and Hero Arenas (*League of Legends*, *Dota 2*, *Deadlock*, *Overwatch*, *Smite*) stay endlessly replayable on a single map because **every minute creates a clear spatial objective choice**:\n\n- **Lane Waves & Tower Aggro Rules:** Spawn symmetric timed minion waves pushing along spline lanes toward destructible turrets, and enforce strict deterministic **Tower Aggro Priority** (*attack minions first, IMMEDIATELY switch target to any enemy hero who damages an allied hero inside tower range!*)—making tower diving readable and fair.\n- **Cohesive 4-Ability Hero Kits (`Passive + Q / W / E + Ultimate`):** Design every hero's skills to synergize with *each other* (setup → combo → escape/finisher) with unmistakable team-colored ground telegraphs, crisp cooldown timers, and clear counter-play windows.\n- **Fog of War & Shared Vision Wards:** Compute real-time team vision masks (blocking sight through brush/high-ground) so placing vision wards and flanking through dark jungle corridors feel intensely tactical.\n- **Neutral Map Objectives:** Spawn timed high-value river bosses or capture points every few minutes to pull both teams out of passive farming into decisive 5v5 fights.",
      photoCue: "A classic diagonal symmetric 3-lane MOBA map with glowing blue and coral bases, curving river objective pit at center, lane turret nodes, and radiant golden vision ward circles piercing Fog of War.",
      proTip: "Make **ability range indicators and ground AoE telegraphs** unmistakable (friendly cyan/emerald vs. enemy crimson outlines, double-encoded with distinct border patterns for colorblind clarity)—players should never wonder *what* hit them in a 5v5 clash.",
      trySnippet: "MOBA/Hero Arena core (symmetric 3-lane minion splines, strict Tower Aggro priority rules, 4-ability kit cooldown FSM, team Fog-of-War vision wards & timed neutral river objectives)",
      imagePrompt:
        "Sleek overhead tactical MOBA three-lane arena blueprint map showing glowing sapphire bottom-left base and coral top-right base connected by three illuminated lanes, turret nodes, a curving glowing central river boss pit, and golden vision ward circles cutting through dark Fog of War",
      gameDevPrompt:
        "Architect a MOBA / Hero Arena core: drive symmetric timed lane minion waves along spline paths, enforce deterministic Tower Aggro Priority (minions first, immediate hero switch on allied-hero damage), structure hero 4-ability kits (`Passive/Q/W/E/Ult`) via data-driven Ability tables with team-coded ground telegraphs, compute shared team Fog-of-War + vision ward masks, and spawn timed neutral river objectives.",
      builderTokenImage: "overhead symmetric three-lane MOBA tactical map with sapphire/coral bases, river pit, and golden vision wards",
      builderTokenGame: "MOBA / Hero Arena Core (3-Lane Minion Splines, Deterministic Tower Aggro, 4-Ability Kits, Fog-of-War Wards & River Objectives)"
    },
    {
      id: "genre-hero-shooters",
      chapterId: "game-genres",
      categoryTag: "GENRE · HERO SHOOTERS",
      title: "Hero Shooters, Role Kits & Ultimate Economy",
      visualId: "term_genre_hero_shooter",
      image: "images/term_genre_hero_shooter.jpg",
      gpuCost: "Medium · High Silhouette Clarity",
      tldr: "Build electric team-based Hero Shooters around unmistakable **Tank / Damage / Support** silhouettes, active **Ultimate Charge economies** with loud ally-vs.-enemy audio callouts, optional **Team-Up ability synergies**, and tight **Payload / Control Point** overtime objectives.",
      inDepth:
        "Hero Shooters (*Overwatch*, *Marvel Rivals*, *Team Fortress 2*) keep 6v6 chaos exhilarating instead of unreadable by enforcing **strict role clarity, audio signposting, and objective focal points**:\n\n- **Role Triad & Team-Up Synergies (`Tank / Damage / Support`):** Tanks claim physical space with barriers and disruption, Damage heroes convert openings into eliminations, and Supports sustain or amplify the squad—optionally rewarding iconic hero pairings with **Team-Up combo abilities** (*Marvel Rivals*-style) that spark creative comps.\n- **Ultimate Charge Economy & Audio Signposting:** Charge Ultimate meters strictly through active play (dealing damage, healing allies, contesting objectives) so bold plays earn game-turning moments. Pair every Ultimate with **distinct Ally vs. Enemy voice/audio callouts** and bright team-colored VFX so players react in 0.2 seconds.\n- **Objective Modes & Overtime Tension:** Focus every teamfight around one moving **Payload Escort cart** or pulsing **Control Point** with a dynamic **Overtime Burn-Down bar** that pauses while contested—creating unforgettable last-second comebacks.\n- **Unmistakable Hero Silhouettes:** Give every hero a distinct body shape, stance, and movement profile (hovering, hunched, towering, gliding) so teammates and enemies identify every threat instantly at 50 meters without reading tiny nameplates.",
      photoCue: "A glowing Payload objective track illuminated by a sapphire Tank barrier arc, an emerald Support healing beam, and a radiant 100%-charged crimson-gold Ultimate surge ring.",
      proTip: "Always differentiate **Allied vs. Hostile ability colors AND audio callouts** (e.g., allied barrier/AoE = cool cyan/emerald with calm callout; enemy barrier/AoE = crisp crimson/orange with booming threat callout)—it instantly cuts 6v6 visual confusion in half.",
      trySnippet: "Hero Shooter core (Tank/Damage/Support role kits + optional Team-Up synergies, active Ultimate charge economy + ally/enemy audio callouts, Payload/Control Point overtime FSM & distinct silhouettes)",
      imagePrompt:
        "Sleek dynamic 6v6 Hero Shooter tactical diagram showing a glowing Payload escort track flanked by a translucent sapphire Tank energy barrier arc, a luminous emerald Support healing beam, and a radiant 100%-charged golden-crimson Ultimate pulse ring",
      gameDevPrompt:
        "Architect a Hero Shooter core: build modular HeroData kits (`Tank/Damage/Support` role, primary fire, 2–3 cooldown abilities, passive, and optional paired Team-Up synergy hooks), drive an active-play Ultimate Charge meter with distinct Ally vs. Enemy audio/VFX callouts, implement Payload Escort / Control Point objective modes with contested Overtime burn-down, and enforce bold readable hero silhouettes.",
      builderTokenImage: "Hero Shooter objective track with sapphire tank shield, emerald support beam, and radiant 100% ultimate ring",
      builderTokenGame: "Hero Shooter Core (Tank/Damage/Support Kits + Team-Ups, Active Ult Economy, Ally/Enemy Callouts & Payload/Control Overtime)"
    },
    {
      id: "genre-boomer-arena-shooters",
      chapterId: "game-genres",
      categoryTag: "GENRE · BOOMER & ARENA SHOOTERS",
      title: "Boomer & Arena Shooters",
      visualId: "term_genre_boomer_arena",
      image: "images/term_genre_boomer_arena.jpg",
      gpuCost: "Low · Blistering 120 FPS",
      tldr: "Ditch slow cover-camping for **blistering hip-fire speed**, **push-forward combat loops** (staggered enemies drop health/ammo; shields recharge through smart spacing), fast weapon-wheel juggling, and **timed Arena Power-Weapon map control**.",
      inDepth:
        "Old-school and modern **Boomer Shooters** (*DOOM 1993 & Eternal*, *Wolfenstein*, *Ultrakill*, *Dusk*) and **Arena Shooters** (*Halo*, *Quake*, *Unreal Tournament*) share the exact same exhilarating anti-cover philosophy—**stopping still gets you killed; staying aggressive keeps you alive**:\n\n- **High-Velocity Hip-Fire & Zero ADS Tax:** Give players razor-sharp full-speed hip-fire accuracy, instant strafe acceleration, jump pads / air-dash momentum, and a full carry-all weapon wheel (zero slow 2-gun reload downtime unless you're running *Halo*'s tight **Weapon + Melee + Grenade Golden Triangle**!).\n- **Push-Forward Combat Loop:** Instead of hiding passively behind a chest-high wall waiting for gray screen blood to fade, tie survival directly to aggression—weakened foes trigger quick **glory-finishers / melee executions** bursting with health/ammo pickups, or *Halo*'s **regenerating energy shield** encourages bold flanking and smart retreats.\n- **Arena Power-Weapon Map Control:** Anchor symmetric multiplayer arenas around **timed central power pickups** (Rocket Launcher, Sniper, Overshield, Quad Damage) with clear holographic countdown timers that force nonstop high-ground fights.\n- **Retro 2.5D vs. Modern Kinetic Polish:** Works cleanly as either ultra-fast **2.5D nearest-filtered sprite billboards** (*classic DOOM/Wolfenstein*) OR modern 120 FPS heavy-metal spectacle with punchy directional gibs/sparks and adaptive combat music.",
      photoCue: "A kinetic arena jump-pad corridor bursting with golden power-weapon spawn rings, dual high-speed strafe motion vectors, and an intense crimson-amber push-forward combat surge.",
      proTip: "Tune **player movement speed ~30%–50% faster** than realistic walking and give projectiles visible glowing trails—dodging incoming fireballs and rockets at full sprint is the beating heart of Boomer & Arena shooters.",
      trySnippet: "Boomer/Arena shooter core (full-speed hip-fire + strafe momentum, jump pads, push-forward health/ammo finisher or shield-dance loop, weapon-swap juggling & timed power-weapon pads)",
      imagePrompt:
        "High-energy dark sci-fi arena shooter corridor featuring a glowing cyan jump-pad launch arc, a radiant golden timed Power-Weapon spawn hologram at center stage, and streaking crimson-amber high-speed plasma velocity trails",
      gameDevPrompt:
        "Build a Boomer / Arena Shooter core: implement crisp high-speed movement (fast acceleration, air-strafe/dash, jump pads) with accurate full-speed hip-fire, quick-swap weapon wheel (or Halo Gun+Melee+Grenade triangle), a push-forward combat economy (staggered enemies drop health/ammo on finisher OR regenerating shield cadence), and symmetric timed Power-Weapon spawn pads with HUD timers.",
      builderTokenImage: "high-speed sci-fi arena corridor with cyan jump-pad arc and golden timed power-weapon spawn ring",
      builderTokenGame: "Boomer & Arena Shooter Core (High-Speed Hip-Fire, Jump Pads, Push-Forward Combat Loop & Timed Arena Power-Weapon Control)"
    },
    {
      id: "genre-narrative-linear-imsim",
      chapterId: "game-genres",
      categoryTag: "GENRE · LINEAR CAMPAIGN & IMMERSIVE SIM",
      title: "Linear Story Campaigns & Immersive Sims",
      visualId: "term_genre_narrative_linear",
      image: "images/term_genre_narrative_linear.jpg",
      gpuCost: "Medium · Hand-Crafted Pacing",
      tldr: "Deliver unforgettable story campaigns without bloating into a 100-hour open world by **never ripping camera control away**, telling rich history through spaces & walk-and-listen audio logs, alternating **combat → puzzle → quiet story** beats, and rewarding systemic **Immersive-Sim** creativity.",
      inDepth:
        "Linear story campaigns and Immersive Sims (*Half-Life 2*, *BioShock*, *Portal 2*, *Dishonored*, *Prey*) often outshine giant open worlds because **every single corridor is hand-crafted for maximum pacing, atmosphere, and surprise**:\n\n- **Uninterrupted First-Person Storytelling:** Keep the player inside their character's eyes during big scripted moments (as seen in *Half-Life*)—NPCs make eye contact, hand you gear in-world, and trigger dramatic set-pieces cleanly around you without cutting to jarring black-bar cutscenes.\n- **Environmental Lore & In-World Audio Logs:** Layer lived-in ruins, graffiti, radio voices, and optional **walk-and-listen Audio Diaries** (as seen in *BioShock*) so players uncover deep story *while playing* rather than pausing to read 50-page codex menus.\n- **Sawtooth Campaign Pacing:** Alternate **high-intensity combat encounters**, **clever physics/environmental puzzles**, and **quiet atmospheric vistas/story beats** so every peak lands hard without player fatigue.\n- **Systemic Immersive-Sim Playgrounds:** Wire clean systemic rules (water conducts electricity, oil ignites, vents bypass locked turrets, hacking flips security bots) so creative players solve encounters *their own way*—and guard every scripted sequence against soft-locks if a player walks away mid-scene!",
      photoCue: "An atmospheric sunlit-and-teal linear campaign corridor framing a glowing golden narrative focal chamber ahead, linked by three alternating Pacing Beats (Story, Puzzle, Action) and systemic element icons.",
      proTip: "Never let a scripted story door soft-lock if the player misses a trigger or drops a quest prop—use clean **Trigger Volume state gates** with fallback auto-progression timers and indestructible key items.",
      trySnippet: "linear story campaign & immersive-sim core (uninterrupted in-world scripted set-pieces, walk-and-listen audio logs, sawtooth Combat/Puzzle/Story pacing & systemic water/fire/hack interactions)",
      imagePrompt:
        "Atmospheric cinematic corridor from a linear story-driven sci-fi/art-deco campaign game, moody teal shadows framing a radiant golden focal chamber doorway ahead with glowing environmental storytelling light shafts and subtle systemic elemental sparks",
      gameDevPrompt:
        "Architect a Linear Story Campaign & Immersive-Sim foundation: build a soft-lock-safe Triggered Sequence Director for uninterrupted in-world scripted set-pieces (keeping player camera control intact), add non-blocking walk-and-listen Audio Log playback with subtitles, structure levels along alternating Combat/Puzzle/Story pacing beats, and wire systemic elemental/hacking object interactions (water+shock, oil+fire, hackable turrets).",
      builderTokenImage: "cinematic linear campaign corridor leading to a radiant golden story chamber with systemic elemental sparks",
      builderTokenGame: "Linear Story Campaign & Immersive Sim (Soft-Lock-Safe In-World Set-Pieces, Audio Logs, Sawtooth Pacing & Systemic Interactions)"
    },
    {
      id: "genre-looter-shooter",
      chapterId: "game-genres",
      categoryTag: "GENRE · LOOTER SHOOTER",
      title: "Looter Shooters & Build-Crafting Action",
      visualId: "term_genre_looter",
      image: "images/term_genre_looter.jpg",
      gpuCost: "Medium · Data-Driven Gear",
      tldr: "Marry crisp gunplay with modular **procedural weapon rolls** (archetype + perk pools + elemental synergies), instant side-by-side gear comparisons with one-button junk salvage, and smart endgame scaling that adds mechanics instead of boring bullet sponges.",
      inDepth:
        "Looter shooters (*Borderlands*, *Destiny*, *Warframe*, *The Division*) live or die on two feelings: **how fun the gun feels in the first 5 seconds** and **how exciting a new drop is without forcing 15 minutes of inventory spreadsheet chores**:\n\n- **Modular Procedural Rolls:** Assemble dropped guns from a clean data recipe (`BaseChassis + ManufacturerFeel + PerkSlot1 + PerkSlot2 + Element`) so loot feels wildly varied while staying easy to balance and test.\n- **Build-Defining Synergies:** Make high-tier perks change *how* you play (*'precision kills chain arc lightning'*, *'reloading launches a freezing nova'*) rather than tiny invisible `+2.5% crit` stat noise.\n- **Zero-Friction Inventory UX:** Show instant green/red arrow stat comparisons directly on the ground pickup card, let players mark/auto-salvage lower tiers in one button press, and keep combat momentum flowing.\n- **Smart Difficulty Scaling:** When raising endgame tiers, evolve enemy tactics, shields, and elemental combos rather than simply multiplying enemy HP by `10×` into frustrating bullet sponges.",
      photoCue: "A glowing tactical rifle blueprint surrounded by modular rarity-colored perk sockets and luminous golden-violet loot beams rising from the arena floor.",
      proTip: "Put a **1-button 'Equip' AND 'Mark as Junk / Auto-Salvage'** prompt right on ground loot cards—cutting inventory downtime in half immediately makes your core combat loop feel twice as rewarding.",
      trySnippet: "looter-shooter core (modular Chassis+Perk+Element procedural rolls, build-defining synergies, instant ground-compare & auto-salvage UX, non-sponge endgame scaling)",
      imagePrompt:
        "Sleek dark sci-fi armory blueprint showcasing a glowing modular weapon silhouette surrounded by color-coded emerald, sapphire, violet, and golden perk nodes with luminous vertical legendary loot beams rising behind it",
      gameDevPrompt:
        "Architect a Looter-Shooter build-crafting core: assemble procedural weapons from external JSON/Resource Chassis + PerkPool + Element tables using seeded rolls, expose instant ground-pickup stat comparison + one-button junk salvage, wire gameplay-altering perk hooks (onCrit, onReload, onKill), and scale endgame tiers with tactical modifiers instead of pure HP sponges.",
      builderTokenImage: "modular tactical weapon blueprint with color-coded rarity perk nodes and golden loot beams",
      builderTokenGame: "Looter-Shooter Core (Modular Chassis+Perk Procedural Rolls, Build Synergies, Instant Compare/Salvage & Smart Scaling)"
    },
    {
      id: "genre-sports-physics-ball",
      chapterId: "game-genres",
      categoryTag: "GENRE · ARCADE SPORTS & BALL PHYSICS",
      title: "Arcade Sports & Physics-Ball Games",
      visualId: "term_genre_sports",
      image: "images/term_genre_sports.jpg",
      gpuCost: "Low · Continuous Physics",
      tldr: "Make arcade sports and physics-ball games (*Rocket League*, *Mario Strikers*) feel fair and electric with **continuous swept ball collisions** (zero goal-line tunneling!), generous pass/shot magnetism, crisp ground-drop shadow rings, and snappy goal-replay cams.",
      inDepth:
        "Whether you're building car-soccer, dodgeball, arcade hockey, or futuristic arena ball, players forgive stylized art—they NEVER forgive a ball teleporting through a paddle or disappearing off-camera:\n\n- **Swept Continuous Ball Physics (CCD):** Enable Continuous Collision Detection and deterministic bounce restitution so a 150 mph power shot never tunnels through thin goalposts or arena walls.\n- **Spatial Readability & Ball-Cam:** Always project a **high-contrast ground shadow ring directly beneath an airborne ball** (shrinking/growing with height) and offer an instant toggleable **Ball-Focus Camera** so players always know where to jump.\n- **Forgiving Arcade Aim & Pass Assist:** Blend raw stick direction gently toward open teammates or goal corners (`10%–25%` cone assist) so slick team plays happen naturally.\n- **Punchy Match Rhythm:** Keep matches crisp (`3–5 minutes`), trigger dramatic 3-second goal-explosion slow-mo + instant skippable replay cams, and settle ties with electric sudden-death overtime.",
      photoCue: "A glowing cyan-and-gold neon arena pitch with a high-velocity energy ball carving a curved luminous trajectory toward an illuminated goal frame above a crisp ground shadow ring.",
      proTip: "Always draw a **ground-projected height ring** directly under any flying ball or puck—3D depth perception without a ground shadow indicator makes timing aerial hits nearly impossible.",
      trySnippet: "arcade sports physics-ball core (CCD continuous ball collisions, ground height-ring shadow, toggleable Ball-Cam, subtle pass/shot cone assist, skippable goal replay & sudden-death OT)",
      imagePrompt:
        "Vibrant stylized nocturnal neon arena sports pitch with glowing turquoise boundary lines, a luminous golden-cyan physics ball carving a curved arc toward a bright goal net above a crisp glowing circular ground-drop shadow ring",
      gameDevPrompt:
        "Build an Arcade Sports / Physics-Ball game core: enable Continuous Collision Detection (CCD) on the ball/puck with tuned bounce restitution and spin Magnus curve, project a dynamic ground height-ring directly underneath airborne balls, add a toggleable smooth Ball-Cam + subtle pass/shot aim cone assist, and run crisp timed matches with skippable goal replays and sudden-death overtime.",
      builderTokenImage: "neon arena sports pitch with glowing curved ball trajectory and ground height-ring",
      builderTokenGame: "Arcade Sports Core (CCD Ball Physics, Ground Height-Ring Indicator, Toggleable Ball-Cam, Pass Assist & Goal Replays)"
    },

    // --- PROGRESSION, LOOT, UNLOCKS & PLAYER-FIRST REWARDS ---
    {
      id: "prog-xp-leveling-curves",
      chapterId: "progression-rewards",
      categoryTag: "PROGRESSION · XP & SKILL TREES",
      title: "XP Curves, Leveling & Skill Trees",
      visualId: "term_prog_xp",
      image: "images/term_prog_xp.jpg",
      gpuCost: "Zero GPU · Data-Driven",
      tldr: "Respect player time with smooth mathematical XP curves (fast early momentum, zero brick-wall grinds), **meaningful skill-tree nodes** that unlock new powers, max health, or playstyle twists, and free/easy respecs so players love experimenting.",
      inDepth:
        "Nothing kills excitement faster than grinding 45 minutes just to unlock `+1.5% reload speed`—or realizing at Level 30 you ruined your build with no way to respec. Build progression players genuinely look forward to:\n\n- **Smooth XP Curve Formula:** Use a gentle power curve (`XP_to_Next(L) = round(BaseXP * L^1.45)`) instead of brutal exponential walls (`2^L`), giving players rapid early level-ups in the first 15 minutes so the dopamine loop clicks right away.\n- **Meaningful Skill Nodes & Milestones:** Make every few levels unlock something **tangibly felt**—a new active power, double-dash, health/stamina bar expansion, elemental parry, or build-transforming keystone—rather than dull microscopic filler.\n- **DAG Skill-Tree Data & Free Respec:** Represent your skill tree as a clean external **JSON / Resource Directed Graph** (`id`, `prereqs`, `cost`, `modifier`) and recalculate character stats dynamically from `BaseStats + UnlockedNodes`, making **instant 1-click Respec** trivial and bug-free!",
      photoCue: "A luminous branching emerald-and-gold skill constellation tree with unlocked radiant keystone nodes rising alongside a smooth golden XP progression curve.",
      proTip: "Let players **respec freely** (or for tiny in-game coin) at hubs/checkpoints—when players aren't terrified of 'wasting' skill points, they experiment twice as much and enjoy your whole skill tree.",
      trySnippet: "data-driven XP curve (Base * L^1.45) + JSON DAG skill tree unlocking real powers, health & playstyles with dynamic stat recomputation and instant 1-click Respec",
      imagePrompt:
        "Editorial dark game-UI visualization of a luminous golden and emerald branching RPG skill constellation tree with glowing unlocked keystone nodes linked by radiant paths beside a smooth ascending XP curve",
      gameDevPrompt:
        "Implement a player-friendly XP, Leveling & Skill Tree system: drive XP thresholds from a smooth configurable formula (`round(BaseXP * Level^1.45)`), define skill-tree nodes (active powers, max health/stamina milestones, keystones) in an external JSON/Resource DAG validated for prerequisites, recompute final stats dynamically from Base + UnlockedNodes, and support instant zero-bug Respec.",
      builderTokenImage: "luminous branching golden-emerald skill constellation tree with unlocked keystone nodes",
      builderTokenGame: "XP Curves & Skill Tree System (Smooth Power Curve, Data-Driven DAG Nodes, Meaningful Powers/Health & Instant Respec)"
    },
    {
      id: "prog-loot-drops-tables",
      chapterId: "encounters-world",
      categoryTag: "PROGRESSION · LOOT & DROP MATH",
      title: "Loot Drops, Rarity Tiers & Bad-Luck Protection",
      visualId: "term_prog_loot",
      image: "images/term_prog_loot.jpg",
      gpuCost: "Very Low · Fair & Exciting",
      tldr: "Make every loot drop exciting AND fair using external weighted drop tables, **Smart Loot** biased toward the player's class/build, **Bad-Luck Protection (pity counters)** so nobody gets cursed by cruel RNG, and clear color + light-beam + sound drop signatures.",
      inDepth:
        "Pure unguarded RNG is cruel: with a 2% drop rate, 1 in 8 players can defeat a boss **100 times in a row** and STILL walk away empty-handed—wasting hours of their life. Respect your players' time with fair loot engineering:\n\n- **Weighted Data-Driven Drop Tables:** Keep every enemy, chest, and boss drop table in clean external JSON/Resource rows (`itemId`, `weight`, `rarity`, `minLevel`) with guaranteed minimum rewards so tough fights *never* drop nothing.\n- **Bad-Luck Protection (Progressive Pity):** Quietly track misses on rare drops (`missCount`) and ramp drop odds progressively—or guarantee a drop/craftable token after `N` clears—so dedicated players ALWAYS see light at the end of the tunnel.\n- **Smart Loot & Target Farming:** Bias drops ~70% toward gear usable by the player's active class/loadout, and tie specific iconic items to specific bosses/biomes so players can chase goals intentionally.\n- **Unmistakable Drop Juice:** Pair rarity tiers with **colorblind-safe colors + distinct beam heights + iconic chime pitches** (common thud vs. legendary resonant chord!) plus a clear minimap star.",
      photoCue: "Four radiant vertical rarity loot beams rising from dark stone—from crisp slate Common through sapphire Rare and amethyst Epic to a towering golden Legendary beacon with sparkling chime ripples.",
      proTip: "Pair rare boss drops with a **guaranteed crafting currency / token** on every clear—even when the rare item doesn't drop, the player made visible, guaranteed progress toward crafting or buying it with zero wasted time.",
      trySnippet: "fair data-driven loot table system with Smart Loot class bias, progressive Bad-Luck Protection pity counter, guaranteed boss tokens, and colorblind-safe beam+audio drop feedback",
      imagePrompt:
        "Atmospheric dark dungeon stone floor illuminated by four distinct vertical glowing rarity loot beams rising cleanly into mist—subtle slate, bright sapphire, vibrant amethyst, and a towering radiant golden legendary beacon with chime particles",
      gameDevPrompt:
        "Build a fair, time-respecting Loot Drop system: load weighted rarity tables from external JSON/Resources, apply Smart Loot class weighting and a saved Bad-Luck Protection / pity counter that ramps rare drop chances (plus guaranteed boss-clear crafting tokens), and render distinct colorblind-safe drop beams, icons, and escalated audio chimes per rarity tier.",
      builderTokenImage: "four vertical glowing rarity loot beams rising to a radiant golden legendary beacon",
      builderTokenGame: "Fair Loot Drop System (Weighted JSON Tables, Smart Loot Bias, Bad-Luck Protection Pity & Rarity Beam/Audio Juice)"
    },
    {
      id: "prog-unlocks-attachments",
      chapterId: "progression-rewards",
      categoryTag: "PROGRESSION · UNLOCKS & ATTACHMENTS",
      title: "Weapon Attachments, Unlocks & Loadout Mastery",
      visualId: "term_prog_unlocks",
      image: "images/term_prog_unlocks.jpg",
      gpuCost: "Low · Modular Sockets",
      tldr: "Let players personalize weapons and abilities through **gameplay-earned unlocks** and **modular attachment sockets** (optics, barrels, grips, elemental mods) with clear visual tradeoff bars and live 3D workbench previews.",
      inDepth:
        "Earning a new reflex sight, silencer, elemental blade core, or movement gadget *by actually playing* creates one of the strongest progression hooks in games—and stays clean and maintainable when architected properly:\n\n- **Socket-Based Modular Attachments:** Define explicit attachment anchor points (`Socket_Optic`, `Socket_Muzzle`, `Socket_Underbarrel`, `Socket_CoreMod`) on each weapon/gear rig so swapping attachments visually snaps the new 3D mesh/material on instantly.\n- **Sidegrade Tradeoffs Over Pure Power Creep:** Great attachments let players tune feel to *their* style (e.g., **Long Barrel**: `+Range / +Velocity`, `-ADS Speed`; **Silencer**: `Stealth Audio + Tighter Recoil`, `-Muzzle Velocity`) shown with clean green/red delta preview bars on hover.\n- **Gameplay-Earned Unlock Tracks:** Tie unlocks to intuitive play milestones (*'Get 15 headshots'*, *'Clear the Frost Cavern'*, *'Master the Rifle to Rank 5'*)—always showing exact progress (`11 / 15`) so every match feels purposeful.",
      photoCue: "A sleek exploded tactical weapon workbench view showing modular glowing attachment sockets (Optic, Muzzle, Grip, Core Mod) linked cleanly to green/amber stat tradeoff bars.",
      proTip: "Let players **test newly unlocked weapons and attachments immediately in a 1-click Firing Range / Training Dummy room** right from the workbench—instant tactile payoff makes unlocks ten times more rewarding.",
      trySnippet: "modular socket-based attachment & unlock workbench (Optic/Muzzle/Grip/Core sockets, live 3D mesh swap, green/amber stat-tradeoff bars, transparent gameplay mastery progress)",
      imagePrompt:
        "Crisp dark studio gunsmith workbench exploded diagram showing a sleek weapon chassis floating with four luminous cyan-and-gold modular attachment nodes (optic scope, suppressor barrel, foregrip, energy core) and clean stat delta preview bars",
      gameDevPrompt:
        "Build a modular Weapon Attachment & Gameplay Unlock system: mount attachments onto named 3D weapon sockets (Optic, Muzzle, Grip, ModCore) using external AttachmentData tables that apply clean additive/multiplicative stat tradeoffs (previewed live as green/amber delta bars in a rotating 3D workbench) and unlock strictly through tracked gameplay mastery milestones.",
      builderTokenImage: "exploded modular weapon workbench with luminous attachment sockets and stat tradeoff bars",
      builderTokenGame: "Modular Attachments & Mastery Unlocks (Named 3D Sockets, Stat-Tradeoff Delta Previews & Gameplay Milestone Unlocks)"
    },
    {
      id: "prog-player-rewards-cosmetics",
      chapterId: "encounters-world",
      categoryTag: "PROGRESSION · RESPECTING PLAYER TIME",
      title: "Player-First Rewards, Achievements & Earned Cosmetics",
      visualId: "term_prog_rewards",
      image: "images/term_prog_rewards.jpg",
      gpuCost: "Zero GPU · Lifelong Trust",
      tldr: "Player time is the most valuable resource anyone can give your game: reward mastery, curiosity, and milestones with **memorable earned cosmetics, titles, trophies, and achievements**—skipping manipulative FOMO timers, pay-to-win shops, and gambling loot boxes.",
      inDepth:
        "Players remember games that **respected their time** for decades (*Elden Ring*, *Hollow Knight*, *Halo 3*'s earned Hayabusa/Recon armor, *Deep Rock Galactic*'s free non-expiring passes). Design reward loops players feel genuinely proud of:\n\n- **Earned Cosmetics That Tell a Story:** When a player spots a golden cape, glowing weapon shader, or rare badge earned by beating a secret boss or completing a no-hit challenge, it carries **real prestige**—never diluted by an identical credit-card shortcut.\n- **Achievements With Joy & Discovery:** Go beyond dry checklists (*'Kill 10,000 slimes'*): celebrate creative play, hidden lore discoveries, clutch saves, and skill milestones with crisp celebratory toast banners, sound chimes, and tangible in-game keepsakes (a trophy on your hub shelf, a new title, or a color palette!).\n- **Zero Dark Patterns (Respecting Time):** Avoid expiring FOMO countdown timers that punish players for taking a week off, avoid manipulative paid loot-box gambling, and never design intentionally tedious grinds just to sell 'time-saver' skips. *(If a studio ever offers optional ethical monetization—like fair expansion DLC or non-FOMO supporter packs—keep core gameplay and earned mastery 100% intact.)*",
      photoCue: "A radiant golden mastery crest and floating earned cosmetic trophy emblems framed on a deep velvet showcase shelf with celebratory emerald achievement ribbons.",
      proTip: "Give players a **physical Trophy Room / Hub Showcase** (or profile banner) where earned boss trophies, rare skins, and milestone titles visibly accumulate—turning their invested hours into a proud personal museum.",
      trySnippet: "player-first achievement & earned-cosmetic system (event-driven milestone tracker, zero-FOMO non-expiring mastery skins/titles/trophies, celebratory unlock toast, zero dark-pattern paywalls)",
      imagePrompt:
        "Clean editorial dark showcase pedestal displaying a radiant golden mastery emblem, glowing emerald achievement ribbon crest, and floating earned cosmetic armor/cape silhouettes illuminated by warm studio spotlighting, dignified prestige",
      gameDevPrompt:
        "Implement a Player-First Achievement & Earned Cosmetics system: drive milestone tracking cleanly via decoupled gameplay Event Bus listeners (boss clears, secret discoveries, skill feats) saved in versioned player profiles, reward unlocks with celebratory non-intrusive toast banners + earned skins, shaders, titles, and hub trophies—with zero FOMO expiration timers, zero loot-box gambling, and full respect for player time.",
      builderTokenImage: "radiant golden mastery trophy emblem and earned cosmetic showcase on dark velvet pedestal",
      builderTokenGame: "Player-First Achievements & Earned Cosmetics (Event-Driven Mastery Unlocks, Skins/Titles/Trophies, Zero FOMO & Zero Dark Patterns)"
    },
    {
      id: "prog-class-systems-roles",
      chapterId: "progression-rewards",
      categoryTag: "PROGRESSION · CLASSES & SUBCLASSES",
      title: "Class Systems, Subclasses & Role Fantasy",
      visualId: "term_prog_classes",
      image: "images/term_prog_classes.jpg",
      gpuCost: "Zero GPU · Composition-Driven",
      tldr: "Build distinct classes (*Destiny* Titan/Hunter/Warlock, *WoW* Tank/Healer/DPS, *Diablo* Barbarian/Necromancer) using **one shared Character Controller + swappable ClassData & Ability Loadouts**—giving every class its own silhouette, movement feel, and unique resource loop without duplicating code.",
      inDepth:
        "The most common architectural mistake when adding multiple playable classes is copy-pasting `PlayerController` four times (`Warrior.cs`, `Mage.cs`, `Rogue.cs`)—within a month, fixing a jump bug requires editing four broken files. Great multi-class games combine **strong class identity** with **clean data-driven composition**:\n\n- **Shared Core + Swappable ClassData:** Keep one rock-solid base character controller (movement, camera, health, FSM) that reads a swappable **`ClassDefinition` table** (`baseStats`, `resourceType`, `movementAbility`, `abilitySlots[4]`, `mesh/animationSet`, `subclassTree`).\n- **Distinct Movement & Resource Loops:** Make classes *feel* different before pressing a single attack—e.g., **Vanguard/Tank** builds **Rage/Shield** by taking or landing hits; **Hunter/Rogue** chains quick **Dodge/Blink** mobility on fast Energy regen; **Warlock/Mage** glides and channels **Mana/Elemental Cooldowns**.\n- **Complementary Squad Roles & Subclasses:** Give each class both a clear **solo viability path** (so solo players never get stuck!) AND unique **team utility** (barrier walls, healing wells, crowd-control debuffs, weakpoint marks) plus 2–3 swappable **Subclasses / Specs** that reinvent how the class plays.",
      photoCue: "Three glowing interlocking class archetype crests—Sapphire Vanguard Shield, Emerald Agile Blade, and Amethyst Arcane Star—orbiting a shared golden Base-Controller core.",
      proTip: "Give every class its own **signature movement or class ability** on a short cooldown (a Titan barricade, Hunter dodge, Warlock glide/rift, or Barbarian leap)—that one button sells class fantasy immediately in the first 30 seconds.",
      trySnippet: "composition-driven Class & Subclass architecture (1 shared base controller + swappable ClassData Resource, distinct movement & Rage/Energy/Mana resources, solo-viable + squad synergy)",
      imagePrompt:
        "Clean editorial dark game-design emblem showcase displaying three luminous interlocking RPG class crests—a Sapphire Vanguard Shield, an Emerald Agile Twin-Blade, and an Amethyst Arcane Star—orbiting a shared golden modular core",
      gameDevPrompt:
        "Architect a modular Multi-Class & Subclass system: use ONE shared base Character Controller reading a swappable ClassDefinition data asset (base stats, unique resource mechanic like Rage/Energy/Mana, signature movement/class ability, 4 modular ability slots, and swappable Subclass trees) so adding a brand-new class requires zero duplicated controller code.",
      builderTokenImage: "three luminous interlocking RPG class crests (Shield, Blade, Arcane Star) orbiting a golden core",
      builderTokenGame: "Modular Class & Subclass Architecture (1 Shared Base Controller + Swappable ClassData, Unique Resources & Subclass Specs)"
    },

    // --- ONBOARDING, BOSSES, RAIDS & LIVING ECONOMIES ---
    {
      id: "design-onboarding-tutorials",
      chapterId: "progression-rewards",
      categoryTag: "DESIGN · FIRST 5 MINUTES",
      title: "Onboarding, Tutorials & The First 5 Minutes",
      visualId: "term_design_onboarding",
      image: "images/term_design_onboarding.jpg",
      gpuCost: "Zero GPU · High Retention",
      tldr: "Teach every core mechanic through safe, playful **doing** instead of text-wall popups—follow the classic 4-step **Introduce Safely → Develop → Twist → Test** arc so players feel clever within their first 60 seconds.",
      inDepth:
        "More than half of players who quit an indie game quit in the **first five minutes**—usually because they hit 12 frozen tutorial popups before taking ten steps, or got dropped into an overwhelming menu with zero guidance:\n\n- **The 4-Step Safe-Learning Pattern (Kishōtenketsu):** (1) **Introduce** a mechanic in a zero-death safe room (*jump across a harmless shallow puddle*), (2) **Develop** it with light stakes (*jump over a wider gap*), (3) **Twist** it (*a moving platform or switch*), and (4) **Test** mastery cleanly.\n- **Just-In-Time Contextual Prompts:** Never dump all 14 keybinds on screen at once. Show a single clean glyph (`[Space] Jump`) right when the player walks up to their first ledge, and fade it away the moment they succeed.\n- **Playable Hook in Under 60 Seconds:** Put the player in control of their character fast—skip unskippable 10-minute lore walls before gameplay, and allow veteran players to toggle **Skip Tutorial / Hints Off** cleanly.",
      photoCue: "Four ascending glowing stepping-stone platforms progressing smoothly from a calm emerald Safe Intro through Developing, Twist, and Golden Mastery Test milestones.",
      proTip: "Watch **one friend play your first 5 minutes silently without helping them**—every spot where they pause, look confused, or die unexpectedly reveals an exact onboarding fix.",
      trySnippet: "play-first onboarding & tutorials (4-step Introduce->Develop->Twist->Test progression, just-in-time single-glyph prompts, zero text walls, <60s playable hook, skip-hints toggle)",
      imagePrompt:
        "Clean editorial technical level-design cross-section showing four ascending glowing stepping-stone stages progressing smoothly from a calm emerald Safe Intro pad through cyan Develop, amber Twist, and radiant golden Mastery peak",
      gameDevPrompt:
        "Implement a play-first Onboarding & Contextual Tutorial manager: trigger just-in-time single-action glyph prompts (auto-adapting to Keyboard/Gamepad/Touch) strictly when the player first approaches each mechanic, dismiss prompts automatically upon successful execution, persist completed tutorial flags in saves, and provide a clean 'Hints Off / Skip Tutorial' setting.",
      builderTokenImage: "four ascending glowing tutorial stepping-stone stages from calm emerald intro to golden mastery",
      builderTokenGame: "Play-First Onboarding System (Just-In-Time Adaptive Glyph Prompts, 4-Step Safe Learning Curve & Completion Flags)"
    },
    {
      id: "design-boss-encounters-pacing",
      chapterId: "encounters-world",
      categoryTag: "DESIGN · BOSSES, DUNGEONS & TRIOS",
      title: "Boss Design, Dungeons & 3-Player Trio Encounters",
      visualId: "term_design_bosses",
      image: "images/term_design_bosses.jpg",
      gpuCost: "Low–Medium · Signature Peaks",
      tldr: "Craft memorable solo and **3-player Dungeon / Strike encounters** (*Destiny* Dungeons, *Remnant*, *Souls*) with multi-phase boss arenas (`100% → 65% → 30%`), lightweight traversal/puzzle breaks, fair punish windows, and tight trio synergy that stays fun even without voice chat.",
      inDepth:
        "A great boss or **3-player Dungeon** shouldn't feel like hitting a silent meatball for 8 minutes—it bridges solo campaigns and full 6-player raids with unmistakable rhythm:\n\n- **Dungeons & 3-Player Trio Flow:** Alternate combat rooms, atmospheric traversal/platforming breathers, and **readable self-explanatory mini-mechanics** (carry a charge, align 2 mirrors, clear shield knights) that feel awesome as a **3-player fireteam** (1 Tank/Aggro, 1 Mechanic Runner, 1 Support/DPS) while remaining 100% **solo-completable** by skilled players—no mandatory 6-person voice comms wall!\n- **Multi-Phase Boss FSM (`Phase 1 → Transition → Phase 2 → Finale`):** Trigger dramatic shifts at clean HP thresholds (`65%`, `30%`)—changing music stems, transforming arena lighting/hazards, and remixing one mechanic the dungeon already taught.\n- **Fair Punish Windows & Zero Corpse-Run Friction:** Follow every terrifying multi-hit boss combo with an unmistakable **1.5–2.5s recovery exhaustion pose**, scale encounter HP cleanly for 1–3 players, and place a fast-retry checkpoint directly outside the boss fog gate.",
      photoCue: "A dramatic circular boss arena divided cleanly into three concentric escalating phase rings (Emerald Phase 1, Amber Phase 2 Transition, Crimson-Gold Finale) with crisp danger cones and safe punish zones.",
      proTip: "Design **Dungeons so every mechanic works smoothly for both a 3-player trio AND a solo mastery challenge**—solo flawless dungeon runs become legendary community badges of honor!",
      trySnippet: "multi-phase Boss & 3-player Dungeon FSM (solo-viable + trio fireteam scaling, traversal breathers, Phase 1->65%->30% arena shifts, fair punish windows & instant-retry checkpoint)",
      imagePrompt:
        "Dramatic overhead circular colosseum boss and dungeon arena visualization with three concentric escalating phase rings (emerald, amber, radiant crimson-gold), sharp glowing danger telegraph cones, safe punish-window arcs, and an intense central boss core",
      gameDevPrompt:
        "Architect a Multi-Phase Boss & 3-Player Dungeon Encounter FSM: alternate combat, traversal breathers, and lightweight solo-viable/trio-friendly mechanics leading into HP-threshold boss phase transitions (100% -> 65% -> 30%) with arena hazard shifts, adaptive music stems, explicit post-combo punish windows, 1–3 player scaling, and an instant-retry checkpoint outside the arena.",
      builderTokenImage: "circular multi-phase boss and dungeon arena diagram with escalating phase rings and punish windows",
      builderTokenGame: "Boss & 3-Player Dungeon System (Solo/Trio Scaling, Traversal Breathers, HP-Threshold Phase FSM, Punish Windows & Fast Retry)"
    },
    {
      id: "design-raids-world-bosses",
      chapterId: "encounters-world",
      categoryTag: "DESIGN · RAIDS & WORLD BOSSES",
      title: "Raid Mechanics, Large-Group Encounters & World Bosses",
      visualId: "term_design_raids",
      image: "images/term_design_raids.jpg",
      gpuCost: "Medium–High · Server Synced",
      tldr: "Engineer electric *Destiny*-style raids and open-world mega-bosses around **asymmetric team callouts**, synchronized **Mechanic → Immunity Break → DPS Window** cycles, clear wipe-debrief clarity, and dynamic player-count scaling for open world events.",
      inDepth:
        "Nothing creates lifelong gaming memories like six friends screaming callouts during a raid or 20 strangers rallying around a colossal world boss. What makes large-group encounters (*Destiny* Raids, *FFXIV*, *Guild Wars 2* World Bosses) actually work instead of descending into chaos:\n\n- **Asymmetric Team Roles & Callouts:** Split encounters into clear interlocking jobs—e.g., **Symbol / Buff Readers** calling out safe plates, **Relic / Orb Runners** dunking charges, and **Add-Clear / Stunners** protecting teammates—so *every* player feels essential, not just the top DPS chart.\n- **Mechanic Phase → Explosive DPS Window Loop:** Protect the boss with a clear **Immunity Shield** while the squad executes 2–3 readable cooperative puzzles (sync plates, shoot glowing weakpoint crystals, pass an unstable charge), then shatter the shield with a booming horn + glowing damage-aura pad opening a thrilling **25-second DPS Phase**!\n- **Wipe Clarity & Fair Revive Tokens:** Show a crisp wipe-timer bar + exact plain-English wipe reason (*'Oracle Seal Expired'*), limit raid revives cleanly (`1 Revive Token per player`), and display a clean damage/mechanics scoreboard on wipe so teams diagnose and adapt together.\n- **Dynamic World Bosses (Open Events):** Broadcast a map-wide sky-beacon countdown 2 minutes early, scale boss HP/shield dynamically with nearby participants, and grant **shared individual loot tags** to every contributor so random players always help each other instead of fighting over drops.",
      photoCue: "A grand six-player circular raid encounter schematic showing three glowing synchronized mechanic plates beaming energy into a central shattered immunity shield opening a golden DPS window.",
      proTip: "Introduce every single raid mechanic **one piece at a time** in earlier encounters (Encounter 1 teaches Relic Passing; Encounter 2 teaches Symbol Callouts; Final Boss combines both!)—so squads naturally learn the raid language without needing a 40-minute YouTube guide.",
      trySnippet: "Destiny-style Raid & World Boss encounter FSM (Asymmetric role callouts, synchronized Mechanic Plates -> Immunity Shield Break -> 25s DPS Phase, revive tokens, wipe debrief & dynamic open-world scaling)",
      imagePrompt:
        "Epic dark sci-fi raid encounter tactical diagram showing six glowing squad nodes positioned around three luminous cyan-emerald synchronized puzzle plates channeling golden beams to shatter a central hexagonal boss immunity shield into a radiant DPS window",
      gameDevPrompt:
        "Build a Server-Authoritative Raid & World-Boss Encounter architecture: orchestrate alternating Mechanic Phase (synchronized plates, relic dunking, timed callout symbols, stun crystals) and explosive 25-second DPS Window phases via a replicated EncounterFSM; track per-player Revive Tokens, broadcast clear wipe-timer & failure-cause banners, and support dynamic open-world participant scaling with shared individual loot tags.",
      builderTokenImage: "six-player raid encounter diagram with synchronized mechanic plates shattering a central boss immunity shield",
      builderTokenGame: "Raid & World-Boss Architecture (Asymmetric Team Mechanics, Immunity Break -> DPS Window FSM, Revive Tokens & Dynamic World Scaling)"
    },
    {
      id: "design-economy-crafting-quests",
      chapterId: "progression-rewards",
      categoryTag: "DESIGN · ECONOMY & CRAFTING",
      title: "In-Game Economy, Faucets/Sinks & Stash-Linked Crafting",
      visualId: "term_design_economy",
      image: "images/term_design_economy.jpg",
      gpuCost: "Zero GPU · Balanced Systems",
      tldr: "Keep gold and materials meaningful from Hour 1 to Hour 100 by balancing **Faucets vs. Sinks**, letting crafting stations pull ingredients straight from storage/stash, and keeping recipe tracking friction-free.",
      inDepth:
        "In most RPGs and survival games, players scrape for 10 gold at Level 2 and sit on 9,999,999 useless gold by Level 30—while dreading messy crafting menus and hauling rocks between 14 chests. Fix both cleanly:\n\n- **Faucets vs. Sinks Economy Balance:** Map every source putting currency/materials *into* the game (**Faucets**: enemy drops, quest rewards, selling loot) against rewarding drains taking it *out* (**Sinks**: gear upgrades, consumables, crafting benches, base expansion, earned cosmetics) in one clean balancing table so wealth stays exciting at every stage.\n- **Respectful Stash-Linked Crafting UX:** Allow crafting benches to **pull materials automatically from nearby chests/stash** (never force players to open 14 boxes hunting for 3 iron nails!), show exact missing ingredients with 1-click pin-to-HUD tracking, and stack consumables generously.\n- **Clean Visual Tier Progression:** Upgrade crafting stations visually as players unlock higher tiers (camp anvil → iron smithy → arcane forge) so economic progress feels tangible inside the world.",
      photoCue: "A balanced golden-and-emerald economic flow scale linking glowing Resource Faucets through a central Crafting Anvil Forge into meaningful Upgrade Sinks.",
      proTip: "Letting crafting stations **craft directly from storage/stash** is consistently voted one of the highest-impact Quality-of-Life features in survival and RPG games—it costs 10 lines of code and saves players hours of inventory friction.",
      trySnippet: "balanced game economy (Faucets vs. Sinks config table) + stash-linked crafting workbench pulling from inventory & chests with 1-click recipe pinning",
      imagePrompt:
        "Clean editorial dark game-design schematic showing glowing emerald Resource Faucet streams flowing into a central golden crafting forge hub branching cleanly into balanced Upgrade Sinks",
      gameDevPrompt:
        "Architect a balanced Economy & Crafting system: store currency Faucets, Sinks, and Crafting Recipes in external JSON/Resource tables for easy tuning, enable crafting benches to pull ingredients automatically from player inventory + nearby stash containers with 1-click recipe pinning, and visually upgrade station tiers as players progress.",
      builderTokenImage: "balanced golden-emerald economy flow linking resource faucets, crafting forge, and upgrade sinks",
      builderTokenGame: "Economy & Stash-Linked Crafting (Balanced Faucets/Sinks Tables, Pull-From-Stash Crafting UX & Recipe Pinning)"
    },
    {
      id: "design-inventory-storage-resources",
      chapterId: "progression-rewards",
      categoryTag: "DESIGN · INVENTORY, STORAGE & RESOURCES",
      title: "Inventory Systems, Storage, Hotbars & Resource Management",
      visualId: "term_design_inventory",
      image: "images/term_design_inventory.jpg",
      gpuCost: "Zero GPU · Dupe-Safe Data",
      tldr: "Architect responsive inventories using a clean **`ItemDef` vs. `ItemInstance`** split, pick the right container model (Slots, Weight, or Tetris Grid), delight players with **1-Click Sort, Quick-Stack to Nearby Chests, and Favorite/Lock protection**, and wrap every transfer in an **atomic dupe-proof transaction**.",
      inDepth:
        "Clunky inventories make players dread picking up loot, while messy inventory code is notorious for save corruption and item-duping exploits. Build a crisp, player-friendly inventory & storage layer across four clear pillars:\n\n- **Pick the Right Container Model & Hotbar:** Choose **Slot/Stackable Grids** (*Terraria*, *Minecraft*, *Stardew*) for fast readability, **Weight / Encumbrance** (*Skyrim*) for loadout tradeoffs, or **Spatial Tetris Grids** (*Resident Evil 4*, *Tarkov*) for tactile survival tension—paired with dedicated **Equipment / Paper-Doll slots** and a snappy **Hotbar / Radial Quick-Wheel** that works smoothly on both mouse and gamepad.\n- **Clean `ItemDef` vs. `ItemInstance` Split:** Keep immutable item definitions (`id`, `name`, `icon`, `maxStack`, `category`, `weight`) inside ONE read-only `ItemDatabase`, while bags, chests, and shared account vaults store ONLY lightweight instances (`{ defId, qty, durability, perkIds, locked }`)—making saves tiny, sorting fast, and modding trivial.\n- **Respectful Storage & Resource QoL:** Give players **1-Click Sort**, **Quick-Stack to Nearby Chests** (auto-depositing matching materials into base storage!), **Split-Stack**, **Favorite / Lock toggles** (preventing accidental sell or salvage of prized weapons!), optional **Shared Account Vaults**, and dedicated weightless tabs for **Quest/Key Items & Currencies**.\n- **Atomic Dupe-Proof Transfers:** Execute every drag, split, drop, craft, and chest transfer through ONE server/core **Atomic Transaction** (`validate capacity & ownership → deduct source → commit destination → rollback on error`) so lag spikes, rapid clicking, or disconnecting mid-transfer can never duplicate or delete items.",
      photoCue: "A sleek dark modular inventory grid showcasing glowing rarity-bordered item slots, a gold-locked favorite weapon slot, a bottom 5-slot hotbar, and cyan quick-stack transfer arcs streaming cleanly into a side storage vault.",
      proTip: "Adding **'Quick-Stack to Nearby Chests'** plus a **Lock/Favorite Star** on gear immediately eliminates the two biggest inventory frustrations in games—hauling wood between 12 chests and accidentally selling your favorite sword.",
      trySnippet: "clean ItemDef/ItemInstance inventory & storage architecture (Slots/Weight/Grid + Equipment + Hotbar, 1-Click Sort, Quick-Stack to Nearby Chests, Favorite/Lock guard, weightless Key/Currency tabs & atomic dupe-proof transfers)",
      imagePrompt:
        "Crisp editorial dark game-UI schematic showing a sleek modular 4x4 player inventory grid with glowing emerald resource stacks and a golden locked legendary weapon tile above a 5-slot hotbar, connected by luminous cyan quick-stack transfer arcs to a clean vertical storage vault",
      gameDevPrompt:
        "Build a clean, dupe-proof Inventory, Storage & Resource Management system: separate immutable ItemDef definitions in one read-only ItemDatabase from lightweight ItemInstance arrays inside unified Container objects (player bag, equipment slots, hotbar, chests, shared vault); add 1-Click Sort, Quick-Stack to Nearby Chests, Split-Stack, Favorite/Lock protection, weightless Key/Currency tabs, and atomic validate->remove->add transactions.",
      builderTokenImage: "modular dark inventory grid with golden locked weapon slot, hotbar, and cyan quick-stack arcs into a storage vault",
      builderTokenGame: "Inventory, Storage & Resource System (ItemDef/ItemInstance Split, Sort/Quick-Stack/Lock QoL, Hotbar & Atomic Dupe-Proof Transfers)"
    },
    {
      id: "design-quests-markers-journals",
      chapterId: "progression-rewards",
      categoryTag: "DESIGN · QUESTS & WAYFINDING",
      title: "Main Quests, Side Quests, Quest Markers & Wayfinding",
      visualId: "term_design_quests",
      image: "images/term_design_quests.jpg",
      gpuCost: "Zero GPU · Data-Driven",
      tldr: "Guide players cleanly without turning your world into an icon checklist: separate **Main Quests** from rich **Side Quests**, offer both crisp **distance-fading markers** and **diegetic/exploration wayfinding**, and build resilient Quest FSMs with **retroactive completion**.",
      inDepth:
        "Bad quest systems either leave players wandering aimlessly for 40 minutes or flood the HUD with 47 blinking yellow arrows that ruin exploration. Great quest design (*The Witcher 3*, *Ghost of Tsushima*, *Breath of the Wild*, *Skyrim*) balances clarity with curiosity:\n\n- **Main Quest Spine vs. Memorable Side Quests:** Reserve **Main Quests** (distinct Gold Diamond badge) for escalating world stakes and major unlocks, and craft **Side Quests** (Emerald Shield / Cyan Event badge) as compact, memorable local stories, character arcs, or unique gear hunts—avoiding copy-pasted *'collect 20 bear hides'* chores.\n- **Quest Markers + Optional Exploration Mode:** Render clean **distance-fading compass/3D waypoint markers** (showing elevation up/down chevrons when targets sit on another floor!), *and* offer an **Exploration Mode** toggle replacing exact pins with search-radius circles, road signs, guiding wind, or NPC directions.\n- **Data-Driven Quest FSM & Retroactive Completion:** Author quests as external JSON/Resource step graphs (`Locked → Available → Active → Completed / Failed`) listening to gameplay events—and ALWAYS check **retroactive progress** so if a player already looted the Bandit Key *before* meeting the blacksmith, they can turn it in immediately instead of soft-locking!\n- **Focused HUD Tracker & Story Recaps:** Pin only **one active quest** on the HUD (max 3 crisp objective lines), organize the Journal into `Main / Side / Completed` tabs, and write 2-sentence *'Story So Far'* recaps so players returning a week later never feel lost.",
      photoCue: "A sleek dark fantasy compass-map schematic displaying a radiant Golden Main-Quest Diamond path, a branching Emerald Side-Quest Shield trail, and a pulsing Cyan Exploration Search Ring.",
      proTip: "Always test **out-of-order quest play**: walk straight to the quest cave *before* talking to the quest giver, defeat the boss, then talk to the NPC—if your Quest Manager handles that seamlessly, you've eliminated 80% of RPG soft-locks.",
      trySnippet: "data-driven Main/Side Quest FSM (JSON step graph, retroactive completion checks, 1-quest HUD tracker with elevation markers & optional Exploration search-ring toggle)",
      imagePrompt:
        "Clean editorial dark tactical compass-and-map diagram glowing with a radiant golden main-quest diamond beacon along a luminous primary route, an emerald side-quest shield branching trail, and a crisp cyan exploration search-radius ring",
      gameDevPrompt:
        "Build a resilient Quest, Marker & Wayfinding system: define Main and Side quests in external JSON/Resource step graphs (Locked -> Available -> Active -> Completed/Failed) with retroactive completion validation, render distinct color+shape markers (Gold Main Diamond, Emerald Side Shield) with distance fade & up/down elevation chevrons plus an optional Exploration Mode search-ring toggle, and pin 1 clean tracked quest to the HUD.",
      builderTokenImage: "tactical dark map diagram with golden main-quest diamond beacon, emerald side trail, and cyan search ring",
      builderTokenGame: "Quest & Wayfinding System (Main/Side Step-Graph FSM, Retroactive Checks, Elevation Markers & Exploration Mode Toggle)"
    },
    {
      id: "design-easter-eggs-secrets",
      chapterId: "encounters-world",
      categoryTag: "DESIGN · SECRETS (SMALL & LARGE)",
      title: "Easter Eggs, Hidden Secrets & Community Mysteries",
      visualId: "term_design_secrets",
      image: "images/term_design_secrets.jpg",
      gpuCost: "Zero GPU · Pure Magic",
      tldr: "Reward curious players with **both small micro-delights** (behind-the-waterfall gags, secret dev notes, playful NPC pokes) and **large unforgettable mysteries** (hidden chambers, secret bosses, *Halo*-style Skulls, multi-step quests & alternate endings)—always telegraphed fairly and isolated safely from core saves.",
      inDepth:
        "Nothing makes players fall in love with a game—and talk about it with friends for years—like stumbling across something the developer tucked away *just for curious explorers*. Design secrets across three rewarding scales:\n\n- **Small Easter Eggs (Micro-Delights):** Hide charming environmental vignettes behind waterfalls or on awkward rafters, affectionate nods to classic games, funny escalated dialogue when players poke a stoic NPC 5 times, or a secret retro cheat-code / visual filter toggle. Low effort, huge grin.\n- **Medium Secrets (Hidden Rooms, Breakable Walls & Optional Bosses):** Place secret alcoves, illusory walls, and hidden minibosses (*Hollow Knight*, *Souls*, *Metroid*) using **consistent, fair subtle tells**—a hairline cracked brick, faint golden dust mote, quiet resonant hum, or suspiciously clean dead-end—so observant players feel brilliant instead of smacking every wall blindly.\n- **Large Easter Eggs (Multi-Step Quests, Skulls & Community Mysteries):** Craft *Halo* Skulls, *COD Zombies*-style multi-step puzzle chains, hidden true endings unlocked by subtle choices, or *Tunic* and *Destiny* cipher mysteries—built with **layered in-world clues** (mural symbols, audio motifs, environmental patterns) so players can legitimately solve them without impossible moon-logic.\n- **Isolated SecretRegistry Architecture:** Keep every easter egg inside a decoupled `SecretRegistry` + persistent `DiscoveredSecrets` save array (never tangled into Main Quest logic!) so secrets never soft-lock progression or run heavy checks when out of range.",
      photoCue: "An atmospheric moonlit stone chamber wall split by a hairline cracked secret seam leaking radiant amethyst-and-gold light toward a floating ancient cipher rune.",
      proTip: "Reward curiosity **even when a player finds an empty ledge**: tucking a tiny lore note, funny prop, or hidden collectible on that hard-to-reach roof teaches players *'this developer notices when I explore—keep looking!'*",
      trySnippet: "decoupled SecretRegistry for small & large Easter Eggs (behind-waterfall micro-gags, fair audio/visual-telegraphed breakable walls, multi-step puzzle chains & secret endings saved safely)",
      imagePrompt:
        "Atmospheric moonlit dark ancient stone dungeon wall with a subtle glowing hairline crack leaking radiant golden and amethyst light, illuminating a mysterious floating arcane cipher emblem and hidden treasure alcove",
      gameDevPrompt:
        "Architect a clean, decoupled Easter Egg & Secret Discovery system: centralize small gags, telegraphed breakable walls/hidden rooms, multi-step puzzle chains, and secret boss/ending triggers inside an isolated SecretRegistry backed by a persistent DiscoveredSecrets save list, pairing subtle visual/audio discovery tells (cracked seam, faint chime, shimmer) with celebratory secret chimes and zero risk to main-quest progression.",
      builderTokenImage: "moonlit ancient stone wall with glowing hairline secret seam and floating arcane cipher rune",
      builderTokenGame: "Easter Eggs & Secrets System (Isolated SecretRegistry, Small Gags, Fair Telegraphed Secret Walls & Multi-Step Mysteries)"
    }
  ];

  newTerms.forEach((t) => D.terms.push(t));

  // -------------------------------------------------------------------------
  // 3. NATIVE 6-ENGINE COPY-PASTE PROMPTS FOR ALL 16 NEW TERMS
  // -------------------------------------------------------------------------
  EP["fsm-modular-architecture"] = {
    roblox:
      "In Roblox Studio, split player/NPC logic into modular Luau ModuleScripts under ReplicatedStorage/States (Idle, Move, Air, Attack, Hurt) driven by a strict-typed (--!strict) StateMachine class with Enter/Update/Exit methods, and broadcast damage/state changes through decoupled BindableEvent signals so UI, Audio, and VFX stay cleanly separated.",
    godot:
      "In Godot 4, create a typed Node-based StateMachine managing child State scripts (Idle.gd, Move.gd, Jump.gd, Attack.gd) overriding enter(), physics_update(delta), and exit(), communicating with HUD, Audio, and Camera strictly via typed Godot signals (signal health_changed(cur: int, max_hp: int)).",
    unreal:
      "In Unreal Engine 5, replace tangled Character Blueprint branch chains with Gameplay Ability System (GAS) / StateTree states and GameplayTags (State.Combat.Attacking, State.Movement.Airborne), broadcasting decoupled Dynamic Multicast Delegates for HUD, VFX, and Audio listeners.",
    unity:
      "In Unity, refactor monolithic MonoBehaviours into a clean C# StateMachine with lightweight IState classes (Enter, Tick, FixedTick, Exit) per behavior file and ScriptableObject Event Channels (or C# events) so UI, Audio, and Camera Shake subscribe cleanly with zero cross-script coupling.",
    blender:
      "In Blender, keep complex procedural scenes and rigs anti-spaghetti by encapsulating reusable Geometry Nodes / Shader systems into clean named Node Groups with strictly exposed Group Inputs, organized Collections (01_Env, 02_Hero, 03_Lights, 04_Cams), and clear bpy module boundaries.",
    threejs:
      "In Three.js, organize gameplay into small ES modules under src/states/ (IdleState, MoveState, AttackState) orchestrated by a StateMachine class (enter/update/exit) plus a lightweight typed EventBus (on/emit/off) so rendering, HUD, and WebAudio stay completely decoupled."
  };

  EP["debug-overlay-profiler"] = {
    roblox:
      "In Roblox Studio, create a dev-only F3 DebugOverlay LocalScript (gated by RunService:IsStudio() or admin allowlist) rendering a compact ScreenGui showing FPS, 16.6ms frame-time bar, active Physics/Humanoid state, and optional transparent green/red hitbox Adornment boxes + raycast Beam gizmos.",
    godot:
      "In Godot 4, build a toggleable F3 DebugOverlay CanvasLayer (gated by OS.is_debug_build()) displaying Engine.get_frames_per_second(), Performance.get_monitor(RENDER_TOTAL_DRAW_CALLS_IN_FRAME), active entity FSM state Label3D tags, and ImmediateMesh wireframe hitbox/raycast lines.",
    unreal:
      "In Unreal Engine 5, wire a debug console/F3 toggle combining Gameplay Debugger Category (for AI states, NavMesh, and perception), DrawDebugCapsule / DrawDebugSphere for active hurtboxes/hitboxes, and stat unit / stat fps frame-time readouts stripped automatically in Shipping builds.",
    unity:
      "In Unity, build a #if UNITY_EDITOR || DEVELOPMENT_BUILD F3 DebugHUD showing live FPS/ms frame graph, Unity ProfilerRecorder draw-call/GC stats, active state machine labels above NPCs, and OnDrawGizmos / runtime GL.Lines hitbox & raycast visualizers.",
    blender:
      "In Blender, set up a fast Look-Dev Debug Viewport workflow toggling Wireframe Overlay, Face Orientation (blue outward / red flipped normals!), Statistics (triangle/object counts), and AOV passes (Diffuse, Specular, Roughness, Normals) to catch flipped normals or dense meshes in seconds.",
    threejs:
      "In Three.js, add a toggleable F3 DebugOverlay panel displaying FPS + 16.6ms frame-time sparkline, renderer.info.render.calls / triangles, Box3Helper / ArrowHelper hitbox & velocity gizmos, and optional floating state labels—completely disabled when debugMode is false."
  };

  EP["surgical-bugfix-isolation"] = {
    roblox:
      "In Roblox Studio, clamp RunService dt to math.min(dt, 0.05) in all custom physics/movement loops, guard every FindFirstChild/WaitForChild and Character/Humanoid lookup safely, add structured warn('[ModuleName] ...') diagnostics, and isolate bug fixes to the exact failing ModuleScript without rewriting unrelated systems.",
    godot:
      "In Godot 4, clamp delta = minf(delta, 0.05) in custom physics steps, guard node references with is_instance_valid(), enforce typed GDScript signatures everywhere to catch type bugs at parse time, and isolate bug fixes cleanly to the root-cause script with a small GUT/scene repro check.",
    unreal:
      "In Unreal Engine 5, guard all UObject/AActor pointers with IsValid(), clamp custom Tick DeltaSeconds <= 0.05f, enable ensureMsgf() assertions for impossible states, and keep bug fixes strictly scoped to the failing component/ability with Unreal Automation test verification.",
    unity:
      "In Unity, clamp Time.deltaTime (Mathf.Min(Time.deltaTime, 0.05f)) for custom movement integration, keep physics strictly inside FixedUpdate, guard destroyed references safely, log structured [SystemName] warnings, and isolate bug fixes cleanly with EditMode/PlayMode sanity tests.",
    blender:
      "In Blender, prevent destructive scene bugs by keeping modifiers non-destructive until export, validating mesh scale/transforms (Apply Scale 1,1,1) and non-manifold geometry with 3D-Print/Mesh Check before baking, and isolating bpy script fixes to one targeted operator.",
    threejs:
      "In Three.js, clamp frame dt = Math.min(clock.getDelta(), 0.05) so background tab switches never teleport physics bodies, validate all geometry/material disposal on teardown, guard null lookups cleanly, and isolate bug fixes strictly to the root-cause module."
  };

  EP["versioned-save-persistence"] = {
    roblox:
      "In Roblox Studio, persist player data via DataStoreService:UpdateAsync() (never SetAsync!) using session-locked profiles (or ProfileStore), embedding schemaVersion = 2 inside a clean plain-table DTO, running forward v1->v2 migration functions on load, and retrying transient failures with exponential backoff.",
    godot:
      "In Godot 4, implement a SaveManager that writes a clean Dictionary DTO containing schema_version to user://save.json.tmp, flushes and rotates the prior file to save.json.bak, atomically renames .tmp over save.json via DirAccess.rename_absolute(), and runs forward migrations + field clamps on load.",
    unreal:
      "In Unreal Engine 5, store an explicit int32 SaveSchemaVersion inside a dedicated USaveGame DTO class, save asynchronously via AsyncSaveGameToSlot with a rolling backup slot, run sequential MigrateV1ToV2() upgrades on load, and clamp loaded stats safely.",
    unity:
      "In Unity, serialize an explicit plain C# SaveData DTO (with int schemaVersion) to Application.persistentDataPath/save.json.tmp, copy the prior save to save.json.bak, atomically replace save.json via File.Replace/Move, and execute forward migration functions + safe defaults on load.",
    blender:
      "In Blender, enable Save Versions (>= 3 rolling .blend1/.blend2 backups) and Auto Save every 2 minutes, use incremental milestone saves (scene_v01.blend -> scene_v02.blend), and store non-destructive asset metadata in a versioned JSON sidecar manifest.",
    threejs:
      "In Three.js / WebGL, store versioned JSON SaveData DTOs (schemaVersion + timestamp + checksum) in localStorage/IndexedDB with an automatic previous-snapshot backup key, forward migration functions (v1 -> v2), strict schema validation on parse, and JSON Export/Import file backup buttons."
  };

  EP["spring-arm-gameplay-camera"] = {
    roblox:
      "In Roblox Studio, build a custom Scriptable over-the-shoulder Camera bound to BindToRenderStep: run Workspace:Spherecast() (radius 0.5 studs) from head pivot to desired camera offset for fast wall pull-in + damped recovery, clamp pitch (-65..70 deg), and smoothly raise LocalTransparencyModifier on the character if closer than 2.5 studs.",
    godot:
      "In Godot 4, mount Camera3D under a SpringArm3D configured with a SphereShape3D (radius 0.28m) and collision_mask excluding the player layer, interpolate spring_length quickly on pull-in and smoothly on release, and add subtle velocity look-ahead on the camera pivot.",
    unreal:
      "In Unreal Engine 5, attach UCameraComponent to USpringArmComponent with bDoCollisionTest = true, ProbeSize = 16.0f (sphere sweep), EnableCameraLag / CameraRotationLag tuned smoothly, pitch clamped via PlayerCameraManager, and a material dither-fade when distance < 60cm.",
    unity:
      "In Unity, configure Cinemachine 3rd Person Follow / Orbital Transposer paired with CinemachineDeoccluder (SphereCast radius 0.25m, fast damping-in / soft damping-out), pitch limits (-65..70 deg), subtle Lookahead Time, and near-camera character fade.",
    blender:
      "In Blender, build smooth non-clipping showcase or turntable cameras by parenting the Camera to an Empty pivot with a Track To constraint, keyframing clean bezier ease curves, and checking Viewport Camera Clip Start/End (0.1m..1000m) so near geometry never slices open.",
    threejs:
      "In Three.js, implement a third-person SpringArmCamera running a ray/sphere intersection check from the player shoulder pivot to desired camera offset (fast pull-in, exponential smooth pull-out), pitch clamping, subtle velocity look-ahead, and near-distance character opacity fade."
  };

  EP["level-metrics-sightlines"] = {
    roblox:
      "In Roblox Studio, lock a studio Metrics standard (1 stud ~ 0.28m: character ~5.5 studs tall, doorways >= 7x9 studs, third-person hallways >= 14 studs wide, cover blocks 3.8 studs high), block out every level in neutral greybox Parts first, and anchor main doorways with warm PointLight sightline pools.",
    godot:
      "In Godot 4, block out levels using CSGBox3D / GridMap on a 1.0m snap grid matched to CharacterBody3D metrics (hero 1.8m, doorways 1.6m x 2.5m, hallways >= 3.5m wide, chest cover 1.1m, max jump arc verified) and place warm OmniLight3D/SpotLight3D beacons framing primary sightlines.",
    unreal:
      "In Unreal Engine 5, enforce metric scale (100 UU = 1m: hero 180 UU, doors 160x250 UU, hallways >= 350 UU, cover 110 UU), greybox with Modeling Mode / CubeGrid before art pass, and verify jump/mantle gaps and lit doorway sightlines in Play-In-Editor.",
    unity:
      "In Unity, prototype levels with ProBuilder on a 1.0m metric grid synced to CharacterController dimensions (hero 1.8m, doors 1.6x2.5m, halls >= 3.5m, cover 1.1m), adding a scale-reference mannequin prefab and warm directional light breadcrumbs leading cleanly toward exits.",
    blender:
      "In Blender, lock Scene Units to Metric (1.0m), drop a 1.8m scale-reference mannequin into Collection 00_Metrics, build modular architectural kit pieces on exact 1m / 2m / 4m snap increments with consistent bottom-corner pivots, and verify doorway/corridor clearances before detailing.",
    threejs:
      "In Three.js, define a shared METRICS config object (HERO_HEIGHT: 1.8, DOOR_WIDTH: 1.6, HALL_WIDTH: 3.6, COVER_HEIGHT: 1.1, MAX_JUMP_H: 1.5), generate greybox grid textures (1m squares) during blockout, and highlight primary navigation sightlines with warm focal lighting."
  };

  EP["navmesh-local-avoidance"] = {
    roblox:
      "In Roblox Studio, route NPCs via PathfindingService:CreatePath({ AgentRadius = 2.5, AgentHeight = 5.5, AgentCanJump = true }), stagger recomputation every 0.3s per NPC, add a lightweight boids separation vector so crowds fan out instead of stacking, and add a stuck-position timer fallback.",
    godot:
      "In Godot 4, bake a NavigationRegion3D with agent_radius matched to NPC colliders, attach NavigationAgent3D with avoidance_enabled = true (RVO crowd separation), update target_position on a staggered 0.25-0.35s Timer (never every frame), and connect velocity_computed cleanly.",
    unreal:
      "In Unreal Engine 5, place a NavMeshBoundsVolume tuned to Agent Radius/Height, drive AIController MoveToLocation with Detour Crowd Manager (UCrowdFollowingComponent) for smooth RVO avoidance, throttle repath queries, and add an EQS/stuck recovery fallback.",
    unity:
      "In Unity, bake a NavMeshSurface (AI Navigation package) with proper Agent Radius/Step Height, set NavMeshAgent.obstacleAvoidanceType = HighQualityObstacleAvoidance with varied avoidancePriority, throttle SetDestination() to 0.25-0.35s staggered timers, and add stuck recovery.",
    blender:
      "In Blender, keep architectural level meshes NavMesh-friendly by maintaining clean walkable floor planes with consistent upward normals, beveled stair ramps/colliders, clear >= 1.5m doorway passages, and a separate low-poly Collision/Nav proxy collection on export.",
    threejs:
      "In Three.js, load a lightweight baked NavMesh (via three-pathfinding or Recast/Detour WASM) for A* corridor steering, combine waypoint velocity with an O(N) local separation force so crowds spread cleanly around obstacles, stagger repaths to 4Hz, and add a stuck watchdog."
  };

  EP["enemy-ai-attack-tokens"] = {
    roblox:
      "In Roblox Studio, create a ServerScript AttackTokenManager granting max 1-2 concurrent tokens per target player; enemies run a clean Luau FSM (Idle -> Chase -> OrbitRing -> AcquireToken -> Telegraph -> Strike -> ReleaseToken) so non-token enemies circle and taunt instead of dogpiling simultaneously.",
    godot:
      "In Godot 4, build an AttackTokenCoordinator Autoload/component (max_tokens = 2 per player) queried by Enemy AI states (Idle, Chase, OrbitFlank, TelegraphWindup, Attack, Recover); enemies without a token orbit at flank radius with occasional audio barks until a slot opens.",
    unreal:
      "In Unreal Engine 5, expose an AttackToken Subsystem/Component on the Player (max 1-2 active melee tokens) queried by Enemy Behavior Trees / StateTrees + EQS Ring Generator so non-token enemies hold menacing flank slots around the player while token holders telegraph and strike.",
    unity:
      "In Unity, add a C# AttackTokenPool component (maxConcurrentAttackers = 2) on the player; Enemy AI state machines request a token before transitioning from OrbitFlank to TelegraphAttack, guaranteeing fair turn-taking and clean ring spacing in group fights.",
    blender:
      "In Blender, author distinct readable combat-loop animation clips per enemy rig (Idle, AlertBark, SideStepCircleL/R, LongTelegraphWindup, Strike, RecoveryStagger) as clean NLA Actions so the game engine's Attack Token AI can sell every phase unmistakably.",
    threejs:
      "In Three.js, build an AttackTokenPool class (maxTokens = 2) tracking active attackers per player; Enemy FSMs orbit along evenly spaced angular slots around the player until they acquire a token, play a clear telegraph wind-up glow/audio cue, strike, and release the token on recovery."
  };

  EP["responsive-hud-safe-margins"] = {
    roblox:
      "In Roblox Studio, build HUDs inside ScreenGui with SafeAreaCompatibility = FullscreenExtension and Scale-based UDim2 positioning (never raw pixel Offsets!), apply UIPadding (4-5% safe inset), UIAspectRatioConstraint, and UITextSizeConstraint so UI stays crisp on phones, consoles, and ultrawides.",
    godot:
      "In Godot 4, set Project Stretch Mode to canvas_items + Aspect = expand (base 1920x1080), wrap HUD Control nodes inside a MarginContainer (5% safe margin + DisplayServer.get_display_safe_area() on mobile), and anchor vitals, minimap, and hotbar cleanly to screen corners.",
    unreal:
      "In Unreal Engine 5, nest all UMG HUD widgets inside a SafeZone widget paired with proper corner Anchor presets, configure DPI Scaling Curve cleanly around 1080p, and verify layouts across 16:9, 21:9 ultrawide, and mobile notch preview profiles.",
    unity:
      "In Unity, set CanvasScaler to Scale With Screen Size (1920x1080, Match = 0.5), nest HUD groups inside a SafeArea panel script reading Screen.safeArea for notches/rounded corners, and use proper corner/edge RectTransform anchors with TextMeshPro auto-sizing floors.",
    blender:
      "In Blender, enable Camera Viewport Display -> Safe Areas (Title Safe 90% / Action Safe 93%) when composing cinematics, title screens, and diegetic HUD renders so key silhouettes and overlays never crowd screen borders.",
    threejs:
      "In Three.js, build the HUD overlay in responsive CSS Grid/Flexbox using env(safe-area-inset-*) plus 3-5% viewport margins, clamp() typography scaling, and corner-anchored clusters leaving the center 60% clear for 3D gameplay across desktop, ultrawide, and mobile."
  };

  EP["unified-input-abstraction"] = {
    roblox:
      "In Roblox Studio, route all actions through ContextActionService (or UserInputService action map) binding Keyboard, Gamepad (Thumbstick1/2 with 0.15 radial deadzone), and automatic Mobile Touch Buttons, updating UI prompt icons live via UserInputService.LastInputTypeChanged.",
    godot:
      "In Godot 4, define named InputMap actions (move_left/right/up/down, jump, attack, interact) bound to both Keyboard and Joypad, read movement with Input.get_vector() (built-in radial deadzone 0.15), add TouchScreenButton controls on mobile, and swap prompt icons on input event device change.",
    unreal:
      "In Unreal Engine 5, use Enhanced Input (InputAction + InputMappingContext) with built-in DeadZone (Radial, 0.15) and Scalar modifiers, expose CommonUI / input-device-aware button glyph swapping across Keyboard, Xbox, PlayStation, and Touch automatically.",
    unity:
      "In Unity, use the New Input System (InputActionAsset with named Move/Look/Jump/Attack actions, Stick Deadzone Processor Radial 0.15, and interactive PerformInteractiveRebinding), swapping on-screen glyph sprites automatically via PlayerInput.onControlsChanged.",
    blender:
      "In Blender, design diegetic control prompts and modular UI icon sheets as clean vector/high-res icon sets covering Keyboard keys, Xbox/PlayStation/Switch controller glyphs, and Touch icons with consistent stroke weight and padding.",
    threejs:
      "In Three.js, build an InputManager unifying Keyboard, Mouse, HTML5 Gamepad API (polling navigator.getGamepads() with a 0.15 scaled radial deadzone + squared curve), and Virtual Touch Joysticks behind named actions (move, look, jump, attack), auto-swapping HUD glyphs on last active device."
  };

  EP["colorblind-readable-design"] = {
    roblox:
      "In Roblox Studio, double-encode team markers, rarity tiers, and hazards using colorblind-safe Okabe-Ito hues (Sky Blue #38BDF8, Gold #F59E0B, Vermilion #EA580C) PLUS distinct shapes/icons (Circle Ally, Diamond Objective, Triangle Hazard) with crisp UIStroke dark outlines.",
    godot:
      "In Godot 4, pair colorblind-safe palettes (Okabe-Ito sky-cyan, bright gold, vermilion) with distinct silhouette icons (circle/diamond/triangle) and outline_size = 2 on labels/markers, plus an optional settings Colorblind Palette preset swapping team/indicator hues cleanly.",
    unreal:
      "In Unreal Engine 5, double-encode UMG markers and world pings with distinct shapes + Okabe-Ito color palettes and high-contrast dark borders, and expose Unreal's built-in FSlateApplication::Get().GetRenderer()->SetColorVisionDeficiencyType() preview/accessibility options.",
    unity:
      "In Unity, drive team colors, loot beams, and hazard telegraphs from a centralized ColorPalette ScriptableObject (defaulting to colorblind-safe Okabe-Ito hues + distinct icon shapes/patterns) with dark TMP outlines so every marker stays clear in pure grayscale.",
    blender:
      "In Blender, verify colorblind and value readability during Look-Dev by checking material and VFX passes in Luminance/Grayscale view—ensuring interactive pickups, allies, and hazards separate cleanly by silhouette shape AND brightness, not hue alone.",
    threejs:
      "In Three.js, pull all team, objective, and hazard colors from a swappable Okabe-Ito palette config paired with distinct geometric marker sprites (Circle/Diamond/Triangle) and crisp dark CSS/canvas strokes so gameplay stays 100% readable in grayscale."
  };

  EP["accessibility-settings-suite"] = {
    roblox:
      "In Roblox Studio, add a persistent Accessibility tab inside Settings storing CameraShakeScale (0..1), FieldOfView (60..100), SubtitlesEnabled (dark-backed ScreenGui with speaker tags + TextScale), Hold-vs-Toggle Sprint, and optional High-Contrast Highlight outlines on interactables.",
    godot:
      "In Godot 4, create a persisted ConfigFile (user://settings.cfg) loaded on boot driving Camera Shake intensity (0..1), FOV, Motion Blur toggle, Closed Captions with dark PanelContainer backdrop + speaker tags, Hold/Toggle Sprint, UI scale, and High-Contrast shader outlines.",
    unreal:
      "In Unreal Engine 5, extend UGameUserSettings to save CameraShakeScale, FOV, MotionBlurAmount, Subtitle size/backdrop opacity, Hold-vs-Toggle input modes, and High-Contrast Stencil Outline toggles—applied immediately before the main menu opens.",
    unity:
      "In Unity, persist an AccessibilitySettings JSON profile loaded at startup controlling Cinemachine Impulse Gain (0..1), FOV, Motion Blur Volume toggle, Closed Captions (speaker tag + dark backdrop + font scale), Hold/Toggle inputs, and High-Contrast outline layers.",
    blender:
      "In Blender, support accessible visual presentation by keeping cinematic camera motion smooth (avoiding rapid strobing flashes), maintaining strong figure-ground contrast on hero characters, and reserving clean bottom-third frame space for subtitles.",
    threejs:
      "In Three.js, persist an AccessibilitySettings object in localStorage loaded before scene init controlling Trauma Shake multiplier (0..1), Camera FOV, Reduced Motion mode, dark-backed Closed Captions with speaker tags, Hold-vs-Toggle controls, and high-contrast Fresnel target outlines."
  };

  EP["mp-server-authority-pvp"] = {
    roblox:
      "In Roblox Studio, enforce strict Server Authority in ServerScriptService: clients send only rate-limited RemoteEvent aim/fire inputs (never damage numbers!), the server validates cooldowns, ammo, line-of-sight, and bounded position history rewind (<= 150ms) before applying Humanoid:TakeDamage(), while clients play instant local predicted VFX.",
    godot:
      "In Godot 4, run authoritative simulation on the host/dedicated server using MultiplayerAPI + @rpc('any_peer') input packets only (strictly rate-limited and validated); reconcile local player movement prediction cleanly, interpolate remote MultiplayerSynchronizer snapshots (~100ms buffer), and cap server hitbox rewind at 150ms.",
    unreal:
      "In Unreal Engine 5, leverage CharacterMovementComponent's built-in client prediction & server reconciliation, route weapon fire/abilities through Server RPCs + Gameplay Ability System with server-side validation and capped (150ms) lag-compensated hitbox rewind, never trusting client damage values.",
    unity:
      "In Unity (Netcode for GameObjects / Mirror / FishNet), keep Health, Ammo, and Damage strictly Server-Authoritative: clients send validated InputPayload structs on fixed ticks, run local client-side prediction + reconciliation, interpolate remote transforms, and run capped (150ms) server hitbox history rewind.",
    blender:
      "In Blender, keep competitive PvP character rigs fair and consistent by authoring standardized silhouette proportions across skins, clean symmetric limb hit-volume proxy meshes (Head/Torso/Limbs), and crisp readable weapon muzzle flash/silhouette poses.",
    threejs:
      "In Three.js + WebSocket/WebRTC authoritative server (Node/Colyseus/Rust), run fixed-tick (20-60Hz) server simulation validating all inputs, cooldowns, and capped (150ms) hit rewind; clients run instant local prediction + server reconciliation and 100ms snapshot interpolation for remote players."
  };

  EP["mp-coop-pve-scaling"] = {
    roblox:
      "In Roblox Studio, scale PvE enemy MaxHealth and wave spawns dynamically on the server from #Players:GetPlayers() (1.0x / 1.65x / 2.25x / 2.8x), implement a server-managed Downed/Revive state with ProximityPrompt rescue progress, drive Boss targets via a server Threat table, and grant per-player instanced loot rewards.",
    godot:
      "In Godot 4, drive Co-Op PvE scaling on the server from connected peer count (sub-linear HP curve + flank spawns), add a synchronized Downed/Revive state machine with bleed-out timer, maintain a per-boss Threat Dictionary (damage + taunt), spawn instanced client-specific loot, and sync world state cleanly for Join-in-Progress.",
    unreal:
      "In Unreal Engine 5, use a server-side CoopScalingSubsystem scaling AI AttributeSets and spawn budgets by active PlayerStates, implement a Downed/Revive Gameplay Ability with replicated progress, drive Boss targeting via a ThreatComponent, and spawn instanced per-player loot.",
    unity:
      "In Unity, compute enemy HP/spawn multipliers on the server from active connected clients, synchronize a Downed/Revive player state with hold-to-revive progress bar, drive Boss AI from a server AggroTable, drop instanced per-player loot, and serialize current wave/objective state for mid-match joins.",
    blender:
      "In Blender, support Co-Op clarity by authoring distinct squad-role silhouettes (Tank/Support/Scout), clear Downed/Kneeling/Reviving animation clips, and high-visibility diegetic ping/beacon meshes so teammates coordinate without voice chat.",
    threejs:
      "In Three.js Co-Op PvE, drive dynamic squad HP/spawn scaling (1.0x..2.8x), Downed/Revive timers, Boss Aggro/Threat tables, squad ping beacons, and per-player instanced loot on the authoritative server—broadcasting full room snapshots cleanly when a friend joins mid-run."
  };

  EP["mp-pvevp-extraction-loops"] = {
    roblox:
      "In Roblox Studio, build a server-authoritative PvEvP Extraction loop: populate tiered AI-guarded loot zones, broadcast loud gunshot/boss-banish Sound + Beam flare cues across the map, place timed Extraction Zones (30s countdown + visible sky beacon), and commit extracted inventory atomically to DataStore (protecting 1-2 safe-pocket items on death).",
    godot:
      "In Godot 4, orchestrate PvEvP Extraction on the server with tiered AI POI spawners, a global NoiseAlert bus pulling both AI guards and rival player HUD radar pings toward loud fights, timed Extraction Area3D beacons (35s countdown + visible flare), and atomic server stash persistence with a safe-pocket slot.",
    unreal:
      "In Unreal Engine 5, design a PvEvP Extraction GameMode featuring AI-guarded High-Value POIs, UAISense_Hearing + long-range flare replication that draws rival squads to boss fights, timed Extraction Trigger Volumes with replicated countdowns, and backend-verified stash/safe-pocket commits.",
    unity:
      "In Unity, build a server-managed PvEvP Extraction loop combining tiered AI loot zones, long-range sound/flare event broadcasts alerting AI and rival players, timed Extraction Zone beacons (30-45s hold), and server-authoritative stash transfers preserving 1-2 safe-pocket slots on elimination.",
    blender:
      "In Blender, design PvEvP Extraction landmarks for instant cross-map orientation: build one unmistakable central Boss citadel silhouette, distinct perimeter Extraction beacons (helipads, bunker elevators, glowing portals), and readable high-value loot container silhouettes.",
    threejs:
      "In Three.js PvEvP Extraction, run server-managed AI hot-zone guards, broadcast long-range combat audio/flare cues to draw rival squads, trigger 30s Extraction Beacon countdown zones with dramatic light pillars, and commit extracted loot atomically to persistent player stash storage."
  };

  EP["mp-match-lifecycle-modes"] = {
    roblox:
      "In Roblox Studio, build a single ServerScript MatchManager FSM (WaitingLobby -> Countdown -> ActiveMatch -> Overtime -> PostMatchSummary -> CleanupReset) delegating scoring, spawning, zone-shrinking, or wave rules to pluggable GameMode ModuleScripts (ArenaPvP, HordePvE, BattleRoyale, Extraction) with deterministic Workspace/MatchFolder cleanup every round.",
    godot:
      "In Godot 4, create a server-authoritative MatchManager Node running a strict MatchState enum (LOBBY, COUNTDOWN, ACTIVE, OVERTIME, SUMMARY, RESET) synced via MultiplayerSynchronizer, delegating rules to pluggable GameMode Resource scripts (Arena, Horde, BR, Extraction) and cleanly freeing/rebuilding the MatchRoot node every round.",
    unreal:
      "In Unreal Engine 5, use AGameModeBase + AGameStateBase with a clean replicated EMatchPhase state machine (Lobby, Countdown, Active, Overtime, PostMatch, Reset), subclassing modular GameMode rulesets (PvP Arena, Co-Op Horde, Extraction, BR) and resetting actors cleanly via ResetLevel / seamless travel.",
    unity:
      "In Unity, implement a Server NetworkBehaviour MatchController with a replicated MatchPhase FSM (Lobby -> Countdown -> Active -> Overtime -> Summary -> Reset) backed by pluggable ScriptableObject/interface IGameMode rulesets (PvP, Co-Op Horde, BR, Extraction) and a deterministic round-reset cleanup pass.",
    blender:
      "In Blender, structure multi-mode arena maps modularly using toggled Collections (Base_Arena, Mode_CaptureZones, Mode_ExtractionBeacons, Mode_HordeSpawners) so one well-crafted map exports cleanly for Arena PvP, Co-Op Horde, and PvEvP Extraction modes.",
    threejs:
      "In Three.js multiplayer, build a server-driven MatchFSM (LOBBY -> COUNTDOWN -> ACTIVE -> OVERTIME -> SUMMARY -> RESET) delegating win conditions, spawn rules, and timers to pluggable GameMode strategy objects (ArenaPvP, CoopHorde, BattleRoyale, Extraction) with deterministic entity/projectile cleanup between rounds."
  };

  EP["mp-ranked-mmr-rewards"] = {
    roblox:
      "In Roblox Studio, calculate Elo/Glicko-2 MMR and visible Copper-to-Diamond RP strictly on ServerScriptService persisted via DataStoreService:UpdateAsync (storing `currentRP`, `peakTier`, `demotionShieldMatches`, and `seasonId`), apply reduced RP loss on early random-teammate disconnects, accelerate win streaks past low tiers, and grant permanent earned Peak-Rank badges, weapon skins, and titles.",
    godot:
      "In Godot 4, run a server-authoritative RankedService computing Elo/Glicko-2 MMR + visible Copper-to-Diamond tier divisions, tracking `demotion_shield`, `peak_rank_tier`, and early-leaver loss mitigation inside validated server profiles, and unlocking permanent earned ranked crests, charms, and titles cleanly on promotion.",
    unreal:
      "In Unreal Engine 5, implement a dedicated-server RankedMatchmaking & Rating backend service updating Glicko-2 MMR and visible Copper-to-Diamond RP post-match, enforcing demotion shields, early-leaver forgiveness, and anti-smurf streak acceleration, and granting permanent Peak-Rank prestige cosmetics/titles via PlayerRewards.",
    unity:
      "In Unity, compute Glicko-2/Elo skill rating and visible Copper-to-Diamond divisions strictly on your authoritative server/Cloud Code backend, tracking `peakTier`, `demotionShield`, and early-leaver RP mitigation, and awarding permanent Peak-Rank earned crests, trails, and weapon charms at season or tier milestones.",
    blender:
      "In Blender, make competitive ranks feel genuinely worth chasing by sculpting escalating 3D Rank Emblem Crests & Weapon Charms (matte hammered Copper -> brushed Silver -> beveled Gold -> luminous Platinum -> faceted glowing Diamond) with distinct material roughness and subtle emissive highlights.",
    threejs:
      "In Three.js multiplayer, compute Glicko-2/Elo MMR + visible Copper-to-Diamond RP strictly on your authoritative server database post-match, enforcing a 2-match demotion shield, early-leaver loss mitigation, win-streak smurf calibration, and permanent Peak-Rank prestige cosmetics/banners saved to player profiles."
  };

  EP["mp-social-hubs-friends"] = {
    roblox:
      "In Roblox Studio, build a non-combat 30–50 player Community Hub place using Players:GetFriendsOnline() / SocialService invites, a ServerScript PartyService (live presence, 1-click Join, Party Ready Check, TeleportService:TeleportPartyAsync keeping squads together), an Emote Wheel + 3D Ping RemoteEvent, and 1-click Mute/Block/Privacy settings.",
    godot:
      "In Godot 4, host sharded 30–60 player non-combat Hub instances with distance-throttled MultiplayerSynchronizer replication, wire a central SocialService (Friends list, live Presence status, Party invites + Ready Checks, Guild rosters), add an Emote Wheel + 3D world pings, and enforce 1-click Mute/Block/Report + Public/Friends/Invite-Only lobby privacy.",
    unreal:
      "In Unreal Engine 5, integrate Online Subsystem (OSS / EOS / Steam) Friends, Presence, and Party interfaces for 1-click Join-in-Progress and Ready Checks, run sharded non-combat Community Hub maps with Replication Graph / Iris spatial culling for 50+ players, and layer Emote/Ping GAS abilities with Mute/Block/Report controls.",
    unity:
      "In Unity, pair your Networking layer with Friends/Lobby/Relay services (live Presence, 1-click Party Invite, Ready Checks, shard transfer keeping friends together), build a non-combat Community Hub with spatial interest management for 30–60 players, and add an Emote Wheel, 3D Pings, and 1-click Mute/Block/Report privacy controls.",
    blender:
      "In Blender, design inviting Community Hubs around a clear central landmark courtyard with readable vendor stalls (Smithy, Quest Board, Trophy Hall, Training Range) arranged in a clean 360-degree ring so players orient themselves immediately and naturally gather in sightlines.",
    threejs:
      "In Three.js multiplayer, shard non-combat Community Hubs into 30–60 player WebSocket rooms sending lightweight quantized position/emote updates, back Friends, Presence, Party Invites, and Ready Checks with an authenticated server API, add an Emote Wheel + 3D pings, and enforce 1-click Mute/Block/Report + lobby privacy server-side."
  };

  EP["mp-community-seasonal-events"] = {
    roblox:
      "In Roblox Studio, centralize Seasonal Festivals and Community Events inside one ReplicatedStorage EventConfig ModuleScript (with a dev test-date override and instant kill-switch!), aggregate shared Community Goal totals via MemoryStoreService / DataStoreService, swap festive hub Models/Lighting/Music cleanly when active, return core event modes annually, and award year-stamped 'I Was There' commemorative badges/titles (e.g. `WinterFest_2026`) saved to player profiles.",
    godot:
      "In Godot 4, drive Seasonal Festivals and Community Goals from one centralized `EventConfig` Resource (supporting local test-clock overrides and a clean kill-switch), load festive hub prop/lighting/music overlays cleanly as additive scenes or `.pck` packs, sync Community Goal milestones via HTTP/WebSocket, keep core event modes returning annually, and award year-stamped 'I Was There' commemorative emblems/titles.",
    unreal:
      "In Unreal Engine 5, toggle Seasonal Festival hub makeovers, festive lighting Data Layers, and limited-time modes via a Game Feature Plugin + centralized EventConfig subsystem (with local dev clock override and kill-switch), aggregate server-wide Community Goal counters cleanly, return core modes annually, and grant year-stamped commemorative badges/titles (`Event.Winter2026`) for veteran bragging rights.",
    unity:
      "In Unity, drive Seasonal Festivals and Community Events through a single `EventConfig` ScriptableObject/JSON manifest (supporting local date-override testing and a safe kill-switch), load festive hub lighting/prop Addressables cleanly on demand, aggregate shared Community Goal milestones server-side, keep core modes/gear returning annually, and grant year-stamped 'I Was There' commemorative badges, titles, or hub plaques.",
    blender:
      "In Blender, make Seasonal Festivals fast to produce by organizing base hub architecture in `00_Hub_Base` and isolating swappable festival overlays (`01_Festival_Lanterns`, `02_Winter_SnowCaps`, `03_Community_Monument`) snapped to the exact same world origin—plus a small annual commemorative trophy plaque mesh players can display.",
    threejs:
      "In Three.js, toggle Seasonal Festival hub props, sky/lighting presets, music stems, and limited-time modes from one versioned `EventConfig` JSON (with local dev-override flag and kill-switch), aggregate Community Goal progress via a rate-limited server counter, return core seasonal content annually, and record year-stamped 'I Was There' commemorative emblems/titles in player profiles."
  };

  EP["mp-updates-patches-dlc"] = {
    roblox:
      "In Roblox Studio, ship Major Updates and Expansion places safely by versioning every player profile (`schemaVersion`) with tested forward migrations inside DataStoreService:UpdateAsync, isolating new zones/chapters in dedicated modular Places or ReplicatedStorage packs, displaying an in-game 'What's New' modal on version bump, and keeping core hubs + friend-invite access unified.",
    godot:
      "In Godot 4, package Major Updates and DLC Expansions as cleanly isolated modular `.pck` content packs mounted via `ProjectSettings.load_resource_pack()`, run tested forward `schema_version` save migrations (`v1 -> v2 -> v3`) on load, enforce a Client/Server protocol version check on connect, and keep core multiplayer hubs & friend hosting unified.",
    unreal:
      "In Unreal Engine 5, author Major Updates and DLC Expansions as self-contained Game Feature Plugins (injecting new maps, abilities, and quests cleanly without modifying base-game scripts!), enforce forward `SaveSchemaVersion` migrations + network protocol version checks, archive builds for safe rollback, and let DLC owners host co-op friends seamlessly.",
    unity:
      "In Unity, bundle Major Updates and DLC Expansions as modular Addressables Content Catalogs cleanly decoupled from base scenes, validate `schemaVersion` forward save migrations against archived v1.0 test saves before release, enforce Client/Server protocol version handshakes, and allow expansion owners to bring friends into co-op content without splitting lobbies.",
    blender:
      "In Blender, keep Major Updates and DLC Expansions cleanly modular by storing shared base-game materials/rigs in a versioned library `.blend` file and linking them cleanly into separate expansion asset collections (`DLC01_Biome`, `DLC01_Bosses`) so new content matches existing scale, texel density, and art direction automatically.",
    threejs:
      "In Three.js, ship Major Updates and modular Expansions as versioned lazy-loaded glTF + JSON content manifests with explicit Client/Server protocol version handshakes, run tested forward `schemaVersion` save migrations (`v1 -> v2 -> v3`) on load, show a concise 'What's New' changelog once per version, and keep social hubs & friend parties unified."
  };

  EP["mp-tactical-one-life"] = {
    roblox:
      "In Roblox Studio, orchestrate CS/R6S/Valorant-style rounds on ServerScriptService via a RoundFSM (`BuyPhase -> PrepPhase -> Live -> Planted -> Reset`) rebuilding a cloned RoundArenaFolder each round (resetting broken walls/dropped guns cleanly), tracking server-validated credits + escalating loss-bonus economy, switching dead players to teammate/cam spectate + 3D pings, and swapping sides at halftime.",
    godot:
      "In Godot 4, drive one-life tactical rounds through an authoritative Server RoundFSM (`BUY -> PREP -> LIVE -> PLANTED -> RESET`) reloading destructible props cleanly from packed scene templates between rounds, syncing server-validated buy-menu credits + loss-bonus curves, and shifting eliminated peers smoothly into teammate First-Person Spectate or Security Camera feeds with 3D pings.",
    unreal:
      "In Unreal Engine 5, build tactical one-life modes via AGameMode + replicated AGameState RoundPhase FSM (`Buy -> Prep -> Live -> Planted -> PostRound`) resetting destructible Chaos walls & dropped pickups deterministically each round, managing server-authoritative credits + consecutive loss bonus, and switching eliminated PlayerControllers to live teammate/drone camera feeds.",
    unity:
      "In Unity, run a Server-Authoritative NetworkBehaviour RoundFSM (`Buy -> Prep -> Live -> Planted -> Reset`) clearing all spawned utility, decals, and destructible walls cleanly between rounds, validating weapon purchases against server credits + loss-bonus tiers, and transitioning dead players immediately into teammate/security-cam spectating with 3D pings.",
    blender:
      "In Blender, build tight Tactical One-Life maps around classic 3-lane bombsite symmetry with clear callout silhouettes (distinct material color themes per site—Amber Warehouse vs. Slate Server Room—waist-high headshot cover heights, and cleanly separated breakable soft-wall panels).",
    threejs:
      "In Three.js multiplayer, run a server-authoritative RoundFSM (`BUY -> PREP -> LIVE -> PLANTED -> RESET`) performing deterministic entity/smoke/destructible cleanup each round, enforcing server-validated buy-phase credits + escalating loss bonuses, halftone side swaps, and instant eliminated-player teammate/camera spectate feeds with 3D pings."
  };

  // --- 6-ENGINE PROMPTS FOR GAME ART STYLES & GAME GENRES ---
  EP["style-photorealistic-pbr"] = {
    roblox:
      "In Roblox Studio, enable Unified Lighting (Lighting.LightingStyle = Enum.LightingStyle.Realistic, Lighting.PrioritizeLightingQuality = true), use SurfaceAppearance PBR maps (ColorMap clamped to realistic 50-240 sRGB, RoughnessMap with micro-wear, NormalMap, MetalnessMap), enable EnvironmentDiffuseScale/SpecularScale = 1 with a natural Sky HDRI feel, bevel hero MeshParts, and grade subtly via ColorCorrectionEffect.",
    godot:
      "In Godot 4.4+ (Forward+), set WorldEnvironment Tonemap Mode = AgX, enable SDFGI or LightmapGI + SSAO + SSR, calibrate StandardMaterial3D albedo textures strictly inside 50-240 sRGB with detail normal/roughness wear maps, drive lights in physical units (light_intensity_lux), and bevel hard architectural edges.",
    unreal:
      "In Unreal Engine 5, enable Lumen GI & Reflections + Virtual Shadow Maps, work in physical EV100 exposure with real lux/candela light ratios, verify PBR BaseColor stays within 50-240 sRGB via the Buffer Visualization (BaseColor/Roughness) views, layer Megascans/detail micro-normals, and grade cleanly on ACES Filmic.",
    unity:
      "In Unity (HDRP/URP), switch Color Space to Linear, use ACES Tonemapping inside a global Volume, calibrate Lit shader Albedo strictly inside physical dielectric sRGB 50-240 with Detail Normal + Roughness grunge masks, balance physical light intensities (HDRP lux/lumens), and add baked APV/Reflection Probes.",
    blender:
      "In Blender (Cycles / EEVEE), set Color Management View Transform to AgX (Medium High Contrast), use Principled BSDF with realistic albedo values (0.04–0.85 linear—never 0.0 or 1.0), add a subtle Bevel modifier (2–3 segments) to all hard-surface edges, and layer multi-scale roughness imperfections + real-world HDRI lighting.",
    threejs:
      "In Three.js, configure renderer.outputColorSpace = THREE.SRGBColorSpace and renderer.toneMapping = THREE.ACESFilmicToneMapping, load an equirectangular PMREM HDRI environment, use MeshStandardMaterial/MeshPhysicalMaterial with calibrated albedo + roughnessMap + normalMap micro-wear, and avoid pure #000/#fff surfaces."
  };

  EP["style-pixel-art-hd2d"] = {
    roblox:
      "In Roblox Studio, build crisp pixel/voxel-sprite art using SurfaceGui/BillboardGui ImageLabels with ResampleMode = Enum.ResamplerMode.Pixelated (disabling blurry bilinear filtering!), enforce uniform pixel density across every sprite and UI frame, and light 3D billboard scenes with Unified Realistic PointLights + warm Bloom for an HD-2D look.",
    godot:
      "In Godot 4, set Project Settings -> Rendering -> Textures -> Default Texture Filter = Nearest, lock Viewport size to an integer-friendly base (480x270 or 320x180) with Stretch Mode = viewport + Stretch Scale Mode = integer, enable Snap 2D Transforms/Vertices to Pixel, or use Sprite3D (Texture Filter = Nearest) inside 3D lighting + DoF for HD-2D.",
    unreal:
      "In Unreal Engine 5, set sprite/tile Texture Filter = Nearest and Mip Gen Settings = NoMipmaps (disable texture compression artifacts via UserInterface2D/VectorDisplacementmap), use Paper2D/PaperZD with uniform Pixels Per Unit (zero mixels), disable AA/motion blur for pure 2D, or pair crisp 3D masked sprite planes with Lumen + shallow CineCamera DoF for HD-2D.",
    unity:
      "In Unity (URP), set every sprite Texture Filter Mode = Point (no filter), Compression = None, and identical Pixels Per Unit (e.g. 16 or 32 PPU), attach the URP Pixel Perfect Camera component (Reference Resolution 480x270, Upscale Render Texture + Pixel Snapping), or use Lit 3D SpriteRenderers + URP Bloom/DoF for HD-2D.",
    blender:
      "In Blender, create crisp pixel-art or HD-2D renders by setting Image Texture interpolation to Closest (no blur), lowering Film Filter Size to 0.01px for razor-sharp pixel edges, rendering at exact low resolution (e.g. 480x270) with nearest upscaling, or projecting pixelated sprite cards inside a miniature tilt-shift 3D scene.",
    threejs:
      "In Three.js, set texture.minFilter = THREE.NearestFilter, texture.magFilter = THREE.NearestFilter, and texture.generateMipmaps = false on all pixel textures, render to an offscreen low-res WebGLRenderTarget (480x270) blitted with Nearest upscaling, snap camera coordinates to whole texels, and optionally mix 3D PointLights + Bloom for HD-2D."
  };

  EP["style-retro-ps1-lowpoly"] = {
    roblox:
      "In Roblox Studio, create a retro PS1/N64 low-poly vibe using low-triangle faceted MeshParts paired with ResampleMode = Enum.ResamplerMode.Pixelated low-res textures (64–128px), pull Atmosphere.Density & Lighting.FogEnd close for moody draw-distance mist, disable smooth reflections, and add an optional subtle scanline/dither ScreenGui toggle.",
    godot:
      "In Godot 4, render the main 3D scene inside a SubViewportContainer at 320x240 or 480x360 with Texture Filter = Nearest, apply a spatial shader snapping clip-space vertices to a toggleable grid (`floor(clip.xy * snap) / snap`), force Nearest unfiltered 64–128px textures, enable close WorldEnvironment Fog, and finish with a 15-bit 4x4 Bayer dither + optional CRT post-shader.",
    unreal:
      "In Unreal Engine 5, set r.ScreenPercentage low (or render to a crisp 320x240 RenderTarget with Nearest upscaling), disable TAA/Lumen in favor of crisp low-poly vertex/unlit-baked shading with Nearest-filtered 128px textures, pull ExponentialHeightFog close, and apply a Post-Process Material performing 5-bit RGB quantization + 4x4 Bayer dithering + toggleable CRT scanlines.",
    unity:
      "In Unity (URP), render the camera to a low-resolution Point-filtered RenderTexture (320x240 or 480x360), use Point-filtered 64–128px textures on low-poly meshes with an optional Shader Graph clip-space vertex-snap toggle, pull RenderSettings.fog close, and add a Fullscreen Renderer Feature for 15-bit Bayer dithering and optional CRT scanlines.",
    blender:
      "In Blender, achieve authentic PS1/N64 low-poly renders by modeling bold low-triangle silhouettes with Flat or Vertex-Color shading, setting Image Texture interpolation to Closest on 64–128px textures, rendering at 320x240 (Film Filter 0.01px) with Mist Pass distance fog, and adding ordered dithering + subtle CRT scanlines in the Compositor.",
    threejs:
      "In Three.js, render into a low-res WebGLRenderTarget (320x240, NearestFilter) with antialias: false, set NearestFilter on 64–128px textures, pull THREE.Fog close, optionally inject clip-space vertex snapping in onBeforeCompile (behind a user toggle), and display via a fullscreen quad applying 5-bit color quantization + 4x4 Bayer dithering + optional CRT scanlines."
  };

  EP["style-voxel-handdrawn-noir"] = {
    roblox:
      "In Roblox Studio, build crisp Voxel worlds on a strict uniform stud grid (1–2 stud blocks) with Unified Realistic soft sun shadows + subtle Ambient tint for warm toy-like bounce, OR create a bold Graphic/Noir aesthetic using Highlight outlines (OutlineColor = black, FillTransparency = 1), high-contrast ColorCorrection, and stark 2-tone Lighting.",
    godot:
      "In Godot 4, build greedy-meshed GridMap/ArrayMesh Voxel chunks with baked vertex AO + SDFGI warm bounce, OR implement a Comic-Ink/Noir look via a fullscreen quad shader running a Depth + Normal Sobel edge detector for crisp black ink outlines combined with stepped lighting and a screen-space halftone dot pattern in shadows.",
    unreal:
      "In Unreal Engine 5, render crisp Voxel meshes with Lumen soft GI bounce and Distance Field AO for rich miniature block depth, OR author a Comic-Ink/Noir Post-Process Material sampling SceneDepth + WorldNormal via Sobel kernels for black ink edges, posterizing diffuse light into 2 graphic bands, and masking shadow zones with screen-space Ben-Day halftone dots.",
    unity:
      "In Unity (URP), generate greedy-meshed voxel chunks with per-vertex ambient occlusion + baked GI lightmaps, OR attach a URP Fullscreen Render Feature executing Depth+Normal Roberts/Sobel ink edge detection paired with stepped 2-tone cel lighting and a triplanar/screen-space halftone cross-hatch shadow texture.",
    blender:
      "In Blender, build tactile Voxel dioramas via the Remesh (Blocks) modifier or MagicaVoxel imports lit with Cycles soft area lights and crisp AO, OR craft Comic-Ink/Noir frames using Grease Pencil Line Art (Contour + Crease edges) combined with a Shader-to-RGB ColorRamp (Constant) and procedural Voronoi halftone dot shading.",
    threejs:
      "In Three.js, batch Voxel worlds with greedy-meshed BufferGeometry + vertex AO attributes and soft PCFSoftShadowMap lighting, OR add an EffectComposer Comic-Ink/Noir post-pass computing Depth+Normal Sobel ink outlines, 2-band luminance quantization, and crisp screen-space Ben-Day halftone dots inside shadowed regions."
  };

  EP["genre-fps-gunplay"] = {
    roblox:
      "In Roblox Studio, render an FPS Viewmodel (arms + weapon) parented to Workspace.CurrentCamera updated on BindToRenderStep (Camera+1) with collision disabled and subtle wall-retract raycast (or ViewportFrame overlay) so it never clips walls, layer spring-damped mouse sway, walk bob, smooth ADS CFrame lerp, recoil kick + spring recovery, dynamic crosshair spread, and hitmarker tick SFX.",
    godot:
      "In Godot 4, mount the FPS weapon Viewmodel on a dedicated Visual Layer (Layer 2) rendered inside a synced transparent SubViewport Camera3D (FOV 60 deg, depth-cleared on top of the 90 deg world Camera3D) so guns never clip walls, then drive sway/bob/ADS/recoil via critically damped springs and flash a crosshair hitmarker on confirmed server hits.",
    unreal:
      "In Unreal Engine 5, configure the First-Person weapon/arms mesh using dedicated First-Person Viewmodel FOV/depth scaling (or UE5.5+ FirstPersonPrimitiveType / Material depth scale) to eliminate wall clipping completely, layer procedural sway/bob/ADS alpha blending in the AnimBP, drive recoil kick + smooth recovery curves, and trigger crisp UMG crosshair spread + hitmarkers.",
    unity:
      "In Unity (URP), assign the FPS weapon Viewmodel to a dedicated Viewmodel Layer rendered by an Overlay Camera (separate ~60 deg FOV, Depth cleared cleanly) stacked onto the Main World Camera so weapons never clip into walls, and drive mouse sway, ADS interpolation, spring recoil kick + recovery, dynamic reticle spread, and hitmarker audio.",
    blender:
      "In Blender, animate and look-dev FPS viewmodel weapon rigs cleanly by locking a dedicated 60mm/60-deg preview Camera at the eye bone, checking muzzle flash & reload framing inside the bottom-right third without blocking center reticle sightlines, and exporting distinct Idle, WalkBob, FireKick, ADS_In, and Reload NLA Actions.",
    threejs:
      "In Three.js, prevent FPS weapon wall-clipping by rendering the world scene first with worldCamera (FOV 90), calling renderer.clearDepth(), and rendering the weapon Viewmodel scene second with viewmodelCamera (FOV 60), layered with damped-spring mouse sway, walk bob, smooth ADS lerp, recoil kick + recovery, and a dynamic CSS/Canvas crosshair + hitmarker."
  };

  EP["genre-horror-tension"] = {
    roblox:
      "In Roblox Studio, enable Unified Lighting (Lighting.LightingStyle = Enum.LightingStyle.Realistic, Lighting.PrioritizeLightingQuality = true) with near-black Ambient/OutdoorAmbient (0.04) and tight Atmosphere fog, attach a SpotLight flashlight with spring-lagged CFrame follow behind the camera + floating dust ParticleEmitter, muffle distant monster Sound objects via EqualizerSoundEffect low-pass when occluded, and design warm lit Safe Rooms for tension-and-release pacing.",
    godot:
      "In Godot 4, set WorldEnvironment ambient_light_energy near 0.05 with dense VolumetricFog, mount a SpotLight3D flashlight with a realistic radial light_projector cookie texture and smoothed rotation lag behind Camera3D, apply low-pass AudioBus occlusion to distant monster cues, and drive scare intensity + safe-room recovery via a PacingDirector script.",
    unreal:
      "In Unreal Engine 5, lock Exposure to manual low-key range (preventing auto-exposure from brightening pitch-black rooms!), equip a slightly lagged SpotLight flashlight with an IES Light Profile + Volumetric Fog scattering, route distant monster audio through Sound Attenuation Occlusion, and alternate tense unlit corridors with warm practical-lit Safe Rooms.",
    unity:
      "In Unity (URP/HDRP), darken ambient sky lighting and disable aggressive Auto-Exposure, parent a smoothly lagged Spot Light flashlight using a gritty Cookie texture + subtle volumetric beam/dust particles, apply AudioLowPassFilter occlusion on distant monster sounds behind walls, and alternate dread peaks with calm warm-lit safe zones.",
    blender:
      "In Blender, build moody horror keyframes by dropping World Background strength to ~0.01, carving a narrow Spot Light flashlight beam through a subtle Principled Volume fog cube (Anisotropy 0.65) with a textured Gobo/Cookie plane in front of the lamp, and lighting only the eerie silhouette edge of the threat in the background.",
    threejs:
      "In Three.js, set near-black FogExp2 and minimal HemisphereLight, attach a smoothly slerped SpotLight flashlight using a procedural soft-ring map texture + subtle dust Points, route distant WebAudio monster sounds through a raycast-occluded BiquadFilterNode low-pass, and contrast cold dark hallways with warm PointLight safe rooms."
  };

  EP["genre-rpg-action-combat"] = {
    roblox:
      "In Roblox Studio, store every weapon/boss move in a shared AttackData ModuleScript (startup, active, recovery, staminaCost, iFrames, parryWindow), run swept Workspace:Shapecast() hit detection strictly during the Active window with a 150ms input buffer, trigger 50ms hitstop + spark VFX on connect, and add a smooth Lock-On Camera framing player and target.",
    godot:
      "In Godot 4, author every melee attack as a typed AttackData Resource (startup_s, active_s, recovery_s, stamina_cost, parryable), drive phases cleanly via AnimationPlayer Call Method tracks (enable_hitbox / disable_hitbox / open_parry_window), buffer dodge/attack inputs for 150ms, grant dodge i-frames via collision/invulnerable flag, and frame targets with an elevated Lock-On Camera3D.",
    unreal:
      "In Unreal Engine 5, build Action-RPG melee via GAS GameplayAbilities + AnimMontage AnimNotifyStates (TelegraphVFX, SweptHitboxTrace, DodgeIFrames, ParryWindow, ComboCancelWindow), manage Stamina + Poise via GAS Attributes with regen delay, buffer inputs cleanly, and drive an elevated Lock-On SpringArm camera framing both combatants.",
    unity:
      "In Unity, define melee attacks as ScriptableObject AttackData assets (startup/active/recovery durations, stamina cost, poise damage, parryable), drive swept capsule/box hitboxes during the Active window with a 150ms input buffer, toggle dodge i-frames cleanly in the DodgeState, and pair with a Cinemachine TargetGroup Lock-On camera.",
    blender:
      "In Blender, animate unmistakable Action-RPG combat readability by pushing exaggerated Startup anticipation poses (holding the peak windup 4–8 frames so players can react), snapping the Active strike across 2–3 smeared frames with crisp sword-arc paths, and animating weighty Recovery follow-through + distinct Guard-Break stagger clips.",
    threejs:
      "In Three.js, drive melee combat from a declarative ATTACK_TABLE config ({ startupMs, activeMs, recoveryMs, stamina, parryable }) inside a CombatStateMachine, run swept segment-capsule hit checks strictly during the Active phase with a 150ms input buffer, toggle timed dodge i-frames, flash golden telegraph + parry cues, and frame fights with a Lock-On Camera."
  };

  EP["genre-survival-sandbox-roguelite"] = {
    roblox:
      "In Roblox Studio, seed all procedural terrain/dungeon generation and loot tables with Random.new(worldSeed) (separate Random instances for map vs. loot), stream chunk Models asynchronously around players, build snap-grid placement previews (green valid / red obstructed) validated on the server, and structure roguelite upgrades as composable modifier hooks.",
    godot:
      "In Godot 4, drive FastNoiseLite terrain, procedural room graphs, and loot tables from an explicit integer seed via dedicated RandomNumberGenerator streams, stream 16x16m terrain/prop chunks asynchronously around the player, add a snapped GridMap/ghost placement preview for crafting, and design roguelite items as stackable Resource modifier hooks.",
    unreal:
      "In Unreal Engine 5, drive PCG (Procedural Content Generation) graphs and loot tables from an explicit FRandomStream Seed, stream large worlds cleanly via World Partition, implement socket/grid-snapped translucent placement ghosts for survival building, and build roguelite build synergies as stackable GAS GameplayEffects & GameplayTags.",
    unity:
      "In Unity, replace global UnityEngine.Random calls with deterministic System.Random(seed) sub-streams (terrain, rooms, loot), stream fixed-size async world chunks around the player, render grid-snapped green/red ghost previews for base building, and architect roguelite items as composable C# trigger/modifier hooks (OnDash, OnHit, OnKill).",
    blender:
      "In Blender, design modular Survival & Roguelite kits by snapping every floor, wall, ramp, and doorway tile to an exact 2m/4m metric grid with consistent bottom-center origin pivots, grouping biome variants into clean Collections, and prototyping procedural layout rules with seeded Geometry Nodes.",
    threejs:
      "In Three.js, implement a fast deterministic Seeded PRNG (mulberry32/sfc32 with separate map and loot streams) displayed in the HUD, stream 16x16m InstancedMesh/merged world chunks asynchronously around the player, add raycast snap-grid build ghosts, and wire roguelite upgrades via composable event hooks (onDash, onHit, onCrit)."
  };

  EP["genre-battle-royale"] = {
    roblox:
      "In Roblox Studio, drive Battle Royale matches via a ServerScript ZoneDirector syncing phase timers, current/next safe-circle centers & radii via ReplicatedStorage attributes, rendering a translucent neon cylinder storm wall client-side, spawning POI loot from weighted ModuleScript rarity tables, and enabling Workspace.StreamingEnabled for 50–100 player smoothness.",
    godot:
      "In Godot 4, build a server-authoritative ZoneDirector node replicating current and telegraphed next safe-circle Vector3/radius phases, shader-rendering a translucent pulsing cylindrical storm wall, populating POI spawn markers from weighted Resource loot tables, and applying MultiplayerSynchronizer visibility culling + GeometryInstance3D visibility_range LODs.",
    unreal:
      "In Unreal Engine 5, implement a replicated AStormZoneActor driven by GameMode phase curves (lerping center/radius with telegraphed next safe zone on minimap), spawn POI items via DataTable weighted loot rows, and enable World Partition + Replication Graph / Iris distance relevancy + HLODs to maintain smooth 60+ FPS with 100 players.",
    unity:
      "In Unity, run a server-authoritative StormZoneController updating replicated safe-circle phase structs (current + telegraphed next circle), rendering a fresnel cylindrical storm wall shader + minimap overlay, rolling POI loot from ScriptableObject weighted tables, and using Netcode spatial interest management + LODGroups.",
    blender:
      "In Blender, build Battle Royale island POIs using shared modular trim-sheet architectural kits with clean 3-tier LOD meshes (LOD0/LOD1/LOD2) and simple distant silhouette proxy blocks so 100-player sightlines stay crisp and lightweight.",
    threejs:
      "In Three.js, run a server-authoritative ZoneDirector broadcasting current + next safe-circle phase timestamps, render a custom translucent GLSL cylindrical storm wall + Canvas2D minimap ring, spawn POI pickups from weighted JSON loot tables, and cull distant players/props via spatial-hash relevance and THREE.LOD."
  };

  EP["genre-open-world"] = {
    roblox:
      "In Roblox Studio, enable Workspace.StreamingEnabled with Opportunistic StreamOutBehavior and Model.LevelOfDetail = StreamingMesh, compose towering unmistakable silhouette landmarks visible across regions (40-second discovery spacing), layer Atmosphere haze for depth, and stream heavy region details smoothly as players approach.",
    godot:
      "In Godot 4, split large terrain and props into grid chunk scenes loaded asynchronously via ResourceLoader.load_threaded_request() around the player, configure visibility_range_begin/end HLOD swaps with distant Fog/VolumetricFog silhouettes, place tall horizon landmarks for organic icon-free exploration, and enable double-precision builds if worlds span many kilometers.",
    unreal:
      "In Unreal Engine 5, enable World Partition with tuned Streaming Grids and Data Layers, generate automatic World Partition HLODs for distant silhouettes, leverage Large World Coordinates (LWC double precision built into UE5), and sculpt unmistakable silhouette horizon landmarks following the 40-second discovery rule.",
    unity:
      "In Unity, partition open worlds into additive Scenes or Addressables streamed asynchronously by player grid cell, bake distant HLOD/impostor clusters + Atmospheric Fog, add floating-origin shifting whenever player distance exceeds 2–4 km, and frame distinct horizon landmarks so exploration needs minimal minimap icons.",
    blender:
      "In Blender, design Open-World environments as modular terrain tiles + distinct silhouette Hero Landmarks (tall spires, ruined arches, crooked trees) tested against a low-altitude player camera to verify clear horizon readability from 500m+ away before sculpting fine details.",
    threejs:
      "In Three.js, divide open worlds into async streamed grid cells (WebWorker geometry generation or glTF cell loading) swapping distant cells into merged low-poly HLOD silhouettes with FogExp2 depth, shift world-root coordinates cleanly near origin on huge maps, and anchor sightlines with tall illuminated horizon landmarks."
  };

  EP["genre-classic-rpg"] = {
    roblox:
      "In Roblox Studio, store branching dialogue nodes, quest conditions, item tables, and turn-based skill definitions in clean ReplicatedStorage ModuleScripts, track player progress in a single WorldFlags dictionary saved via DataStoreService:UpdateAsync, run combat via a TurnQueue StateMachine, and recalculate stats dynamically from Base + ActiveModifiers.",
    godot:
      "In Godot 4, author Dialogue Graphs, Quest Definitions, and Turn-Based Skills as typed custom Resources (or validated JSON), store story flags in a central WorldState Autoload, drive battles with a TurnOrderQueue FSM showing a live initiative HUD bar + elemental weakness previews, and compute stats from Base + active StatModifier arrays.",
    unreal:
      "In Unreal Engine 5, drive dialogue/quests via DataAssets / StateTree + GameplayTags for clean WorldState flags, implement turn-based combat with a TurnManager Subsystem + GAS Attributes & GameplayEffects (automatic clean stacking/removal of buffs and equipment modifiers), and preview weakness/turn-order states in UMG.",
    unity:
      "In Unity, model Dialogue Graphs, Quests, Skills, and Equipment as ScriptableObjects (or JSON tables), centralize story flags in a serializable WorldState store, drive turn-based combat through a clean TurnOrderManager FSM with UI initiative preview, and compute final stats dynamically from Base + active StatModifier lists.",
    blender:
      "In Blender, set up clean Classic / Turn-Based RPG presentation by authoring iconic readable silhouette idle/cast/victory/hit NLA Actions per party member, framing dramatic dynamic battle cameras (over-shoulder cast, impact close-up), and keeping party scale ratios consistent across arenas.",
    threejs:
      "In Three.js, load branching Dialogue/Quest JSON graphs evaluated against a plain WorldState flags object, orchestrate turn-based battles via an explicit TurnOrderFSM displaying a crisp initiative bar + weakness indicators, and derive every character stat cleanly from computeStats(base, equipment, activeBuffs)."
  };

  EP["genre-platformer-metroidvania"] = {
    roblox:
      "In Roblox Studio, override default floaty Humanoid jump arcs with custom LinearVelocity/gravity tuning derived from exact JumpHeight and TimeToApex (1.8x fall gravity + early jump-release velocity cut + coyote time + jump buffer), add ceiling corner-nudging raycasts, and gate Metroidvania zones cleanly via unlocked ability flags + instant checkpoint respawns.",
    godot:
      "In Godot 4, compute CharacterBody2D/3D jump_velocity = -2.0 * jump_height / time_to_apex and gravity = 2.0 * jump_height / (time_to_apex ** 2), apply 1.8x fall gravity + 0.5x apex hang softening + jump-release cut + corner-correction shapecasts, and clamp Camera2D/3D limits smoothly per interconnected Metroidvania Room Area.",
    unreal:
      "In Unreal Engine 5, tune CharacterMovementComponent with JumpHeight/TimeToApex-derived JumpZVelocity and GravityScale (boosting GravityScale to 1.8x when Velocity.Z < 0, softening near apex, cutting upward velocity on release), add coyote time + jump input buffer, and clamp room cameras cleanly via CameraBlocking/RoomTrigger volumes.",
    unity:
      "In Unity, derive jumpVelocity and baseGravity mathematically from designer JumpHeight and TimeToApex, apply 1.8x fall gravity multiplier, apex hang threshold, variable jump-cut on button up, 4px ceiling corner-correction raycasts, coyote/buffer timers, and Cinemachine Confiner room-clamped Metroidvania transitions.",
    blender:
      "In Blender, animate snappy platformer movement with ultra-short 1–2 frame Jump Takeoff poses (zero input delay!), crisp distinct Rise / Apex / Fall air silhouettes, squash-and-stretch Landing clips, and modular side-view tile kits aligned strictly to your engine's exact JumpHeight & JumpDistance metric grid.",
    threejs:
      "In Three.js, compute v0 = 2*H/T and g = -2*H/(T*T) from target JumpHeight and TimeToApex, apply 1.8x fall gravity, gentle apex hang, early jump-release velocity cut, coyote/buffer timers, ceiling corner nudging, and smooth clamped room-camera bounds with <0.4s hazard respawn transitions."
  };

  // --- 6-ENGINE PROMPTS FOR WEAPON CRAFT, FIGHTING, FLIGHT & SUPERHERO ---
  EP["combat-weapon-design"] = {
    roblox:
      "In Roblox Studio, define every weapon archetype inside a shared ReplicatedStorage WeaponConfig ModuleScript (startup, active, recovery, poiseDamage, recoilCurve, hitstopMs, reloadCadence), pair bold readable MeshPart silhouettes with Trail/ParticleEmitter slash or muzzle VFX, and fire a 3-layer Sound impact stack (transient click + low bass thump + surface crack) synced with server-validated hit detection.",
    godot:
      "In Godot 4, author each weapon as a typed WeaponData Resource storing Speed/Range/Impact tuning (startup_s, active_s, recovery_s, recoil_curve, hitstop_ms, stagger_force, ammo/combo_steps), attach distinct readable meshes + GPUParticles3D trails, and layer three AudioStreamPlayer3D stems (mechanical transient, sub-bass punch, material crack) on fire/hit.",
    unreal:
      "In Unreal Engine 5, store weapon archetypes in a DataTable / WeaponDataAsset driving GAS GameplayAbilities (distinct fire/swing cadences, recoil curves, stagger impulse, hitstop time-dilation), attach Niagara muzzle/blade trails, and trigger a MetaSounds 3-layer impact patch (mechanical snap + low-end thump + surface foley).",
    unity:
      "In Unity, drive weapon feel from ScriptableObject WeaponArchetype assets specifying Speed/Range/Commitment curves, Animation/VFX hooks, hitstop duration, trauma shake, and reload rhythm; pair distinct weapon silhouettes with TrailRenderer/VFX Graph arcs and a 3-layer AudioSource impact stack (click/whoosh + bass punch + material hit).",
    blender:
      "In Blender, design unforgettable weapon silhouettes by testing them flat-black against a light background first (readable at 20m!), exaggerating weight distribution (pommel, blade taper, muzzle brake), authoring distinct heavy vs. nimble idle/attack/reload NLA Actions, and keeping clean attachment socket empties (Grip_R, Muzzle_Tip, Trail_Base/Tip).",
    threejs:
      "In Three.js, separate weapon logic into declarative WEAPON_PROFILES ({ archetype, startupMs, activeMs, recoveryMs, recoilCurve, hitstopMs, poise, reloadMs }), attach procedural ribbon blade trails or muzzle flash lights to weapon sockets, and synthesize/trigger a 3-layer WebAudio impact punch (high transient + sub-bass thump + hit crack)."
  };

  EP["genre-fighting-games"] = {
    roblox:
      "In Roblox Studio, simulate 2D/2.5D fighting combat on a fixed 60Hz RunService accumulator using integer frame counters (never variable dt!), maintain explicit Pushbox, Hurtbox, and Hitbox AABB/capsule tables per move frame, calculate exact On-Hit/On-Block frame advantage (+ / -) with progressive combo damage scaling, and keep fighter state in a clean serializable table.",
    godot:
      "In Godot 4, lock Physics Ticks Per Second to 60 and drive fighting-game logic on integer frame counters (or fixed-point math) with explicit MoveFrameData Resources (startup, active, recovery, hitstun, blockstun, cancel_window, damage_scale), separate Pushbox/Hurtbox/Hitbox Area2D/Rect2 checks, display a live Training Mode frame-advantage bar, and serialize full match state into compact snapshots for Rollback netcode.",
    unreal:
      "In Unreal Engine 5, run deterministic 60Hz fighting simulation in a dedicated C++ fixed-tick FighterSim subsystem using integer frame indices and fixed-point coordinates, define MoveDataAssets with exact Startup/Active/Recovery/Hitstun/Blockstun + Push/Hurt/Hitbox rectangles and combo scaling curves, and serialize lightweight state buffers cleanly for GGPO-style Rollback.",
    unity:
      "In Unity, decouple fighting logic from variable Update() into a deterministic 60Hz C# FixedTick simulation (fixed-point math + integer frame counters), define ScriptableObject MoveFrameData (Pushbox, Hurtbox, Hitbox, Startup/Active/Recovery, On-Block advantage, cancel windows, combo gravity scaling), render a debug hitbox/frame-bar overlay, and snapshot state structs for Rollback netcode.",
    blender:
      "In Blender, lock Scene Frame Rate strictly to 60 fps (or 30 fps mapped 1:2) and author fighting-game animations on exact keyframe budgets: crisp readable 4–12f Startup windups, 2–4f exaggerated Active impact holds (with weapon/limb smears), clean Recovery retractions, and unmistakable Hitstun/Blockstun/Knockdown NLA Actions.",
    threejs:
      "In Three.js, isolate fighting simulation inside a pure deterministic 60Hz stepFrame(state, p1Input, p2Input) engine using integer frame counts, explicit Pushbox/Hurtbox/Hitbox AABBs, Startup/Active/Recovery/Blockstun advantage math, progressive combo scaling, a live Canvas frame-data bar overlay, and ring-buffered state snapshots ready for WebRTC Rollback."
  };

  EP["genre-flight-aerial"] = {
    roblox:
      "In Roblox Studio, build a responsive aircraft/spacecraft controller with LinearVelocity + AlignOrientation (or custom aerodynamic lift/drag + banking thrust on Heartbeat), drive a smoothly damped chase Camera widening FieldOfView (+10 deg) on boost, compute the exact projectile-intercept Lead Reticle screen position via WorldToViewportPoint, add wingtip Trail ribbons, and expose Invert-Y + Auto-Level toggles.",
    godot:
      "In Godot 4, script a CharacterBody3D/RigidBody3D flight controller combining pitch/roll/yaw torque, aerodynamic lift/drag (or 6-DoF space thrusters with toggleable Flight Assist damping), smoothly slerp a chase Camera3D behind the craft with speed-reactive FOV, project the exact intercept point (`target_pos + target_vel * dist / bullet_speed`) to a HUD Lead Reticle, add wingtip RibbonTrailMesh contrails, and offer Invert-Y + Auto-Level.",
    unreal:
      "In Unreal Engine 5, implement a custom UPawnMovementComponent (aerodynamic lift/drag/stall or 6-DoF space thrusters with dampener toggle), attach a SpringArm chase camera with lagged roll stabilization and speed-driven FOV curve, render a UMG Artificial Horizon + predictive Target Lead Pip from intercept math, attach Niagara wingtip trails + speed dust, and expose Invert-Y/Auto-Level.",
    unity:
      "In Unity, drive aircraft/starfighter physics in FixedUpdate with tuned pitch/roll/yaw curves, lift/drag (or 6-DoF thruster Flight Assist), smooth Cinemachine chase camera roll damping + afterburner FOV kick, compute exact bullet-intercept Lead Pip coordinates onto a World/Screen Canvas HUD, attach wingtip TrailRenderers + speed-line particles, and include Invert-Y + Auto-Level toggles.",
    blender:
      "In Blender, build crisp aerial/spacecraft assets with clean aerodynamic control surfaces (ailerons, flaps, thruster nozzles rigged as separate pivoted parts), clear cockpit canopy glazing with subtle Fresnel, distinct thruster glow sockets for afterburner scaling, and bold top/bottom wing markings so aircraft attitude reads instantly mid-dogfight.",
    threejs:
      "In Three.js, build a quaternion-driven flight/6-DoF controller (zero gimbal lock!) with optional Flight Assist velocity damping, smoothly slerp chaseCamera behind the ship while expanding FOV on boost, project exact intercept math (`targetPos + targetVel * t`) to a crisp SVG/Canvas Lead Reticle + pitch ladder, add wingtip trail ribbons + starfield speed streaks, and add Invert-Y + Auto-Level toggles."
  };

  EP["genre-superhero-traversal"] = {
    roblox:
      "In Roblox Studio, engineer momentum-preserving superhero traversal (web-swing pendulum constraint / glide lift / super-sprint) converting downward dive velocity into forward burst speed with forgiving anchor Spherecasts and a 4-stud ground-clearance cushion, smoothly pull back Camera distance + widen FieldOfView at high speed, trigger landing shockwave VFX + hitstop, and add Freeflow target-leap combat with overhead counter flashes.",
    godot:
      "In Godot 4, build a momentum-preserving Superhero CharacterBody3D FSM (SwingPendulum, Glide, WallRun, SuperSprint, DiveSlam) transferring downward dive velocity cleanly into horizontal boost with forgiving anchor shapecasts and subtle ground-clearance floor, interpolate SpringArm length + Camera3D FOV with speed, spawn landing crater/shockwave VFX + hitstop, and wire Freeflow enemy-leap targeting with counter telegraphs.",
    unreal:
      "In Unreal Engine 5, extend CharacterMovementComponent + GAS Abilities for momentum-preserving Swing/Glide/Wall-Run/Super-Speed states converting dive energy into forward launch speed with forgiving anchor sweeps and low-altitude clearance assist, blend SpringArm length + FOV dynamically with velocity, trigger Niagara ground-slam shockwaves + camera shake, and drive Freeflow crowd-leap targeting + counter alerts.",
    unity:
      "In Unity, architect a momentum-driven Superhero traversal StateMachine (PendulumSwing, Glide, WallRun, DiveSlam) converting downward speed into horizontal release boosts with generous sphere-cast anchor assist and ground-clearance smoothing, dynamically scale Cinemachine lens FOV & follow distance by speed, trigger landing shockwave VFX + hitstop, and add Freeflow multi-target dash strikes with overhead counter icons.",
    blender:
      "In Blender, animate iconic superhero power fantasy with extreme, readable silhouette poses (coiled swing-apex tuck, wide aerodynamic dive, dramatic three-point superhero landing hold with cape/cloth secondary motion), plus modular skyscraper facade kits with clean rooftop launch-lip silhouettes for exhilarating traversal.",
    threejs:
      "In Three.js, build a momentum-preserving pendulum-swing & glide controller conserving tangential velocity across release boosts with forgiving raycast anchor snapping and minimum ground-clearance lift, smoothly scale chase-camera distance + FOV with velocity, trigger ground-slam radial shockwave rings + hitstop, and chain Freeflow target dashes with clear counter-flash telegraphs."
  };

  // --- 6-ENGINE PROMPTS FOR RACING, RTS/TD, COZY, CARDS, STEALTH & PARTY ---
  EP["genre-racing-vehicles"] = {
    roblox:
      "In Roblox Studio, build a responsive arcade/sim car using 4-corner downward Workspace:Raycast() suspension springs + VectorForce (artificially lowering CenterOfMass below the floor so it never flips!), apply separate forward throttle and lateral drift damping with subtle counter-steer assist, widen Camera FieldOfView on boost, emit tire Trails/smoke, and validate laps strictly through sequential checkpoint Parts.",
    godot:
      "In Godot 4, create a RigidBody3D RaycastCar with 4 RayCast3D wheel springs applying Hooke's Law suspension forces + lowered center_of_mass_mode = CUSTOM, separate forward engine thrust from lateral tire slip-curve friction for crisp drifting, scale Camera3D FOV during boost, and track monotonic spline/Area3D lap checkpoints.",
    unreal:
      "In Unreal Engine 5, configure Chaos Vehicles (or a custom 4-ray spring Hover/Arcade Car Pawn with lowered COMNudge), tune longitudinal vs. lateral tire friction curves and counter-steer drift assist, drive dynamic boost FOV + Niagara tire skid ribbons + MetaSounds RPM pitch, and validate laps monotonically along a USplineComponent checkpoint sequence.",
    unity:
      "In Unity, replace finicky WheelColliders with a 4-raycast suspension Rigidbody controller (lowered centerOfMass), compute separate forward acceleration and lateral drift grip curves with smooth counter-steer assist, boost Cinemachine FOV + TrailRenderer tire skids on nitro, and validate laps strictly through ordered checkpoint triggers.",
    blender:
      "In Blender, build game-ready vehicles with cleanly separated Wheel meshes centered at exact hub origins (so engine suspension rays & spin align effortlessly), clean low-poly collision hull proxies, distinct emissive Brake/Boost light materials, and readable racing silhouettes.",
    threejs:
      "In Three.js, run a 4-raycast suspension spring solver (or Rapier/Cannon raycast vehicle with lowered CoM), separate forward drive impulse from lateral drift friction with subtle counter-steering, widen camera.fov smoothly on boost, emit tire-skid ribbon trails, and enforce monotonic spline checkpoint lap validation."
  };

  EP["genre-strategy-rts-td"] = {
    roblox:
      "In Roblox Studio, build a smooth overhead Scriptable Camera (WASD pan, clamped scroll zoom, optional orbit), drag-box marquee selection projected via WorldToViewportPoint, a shared grid BFS Flow-Field ModuleScript steering 100+ units in O(1) without individual PathfindingService overload, snapped green/red placement ghosts verifying open TD paths, and a fixed-tick wave/economy loop.",
    godot:
      "In Godot 4, mount a smooth cursor-zoom pan Camera3D/2D rig, draw a marquee drag-selection Control box, compute a shared grid BFS/Dijkstra Flow Field (PackedVector2Array) so 200+ units steer cleanly in O(1), snap tower/building placement ghosts to a grid with range circles + BFS path-block validation, and drive economy/waves via a decoupled Engine.time_scale-friendly tick.",
    unreal:
      "In Unreal Engine 5, build an RTS Spectator/TopDown Pawn with clamped cursor-zoom & pan, marquee HUD box selection, a C++ Grid Flow-Field Subsystem guiding hundreds of Mass/instanced units cleanly, snapped building ghosts with range decals + nav-reachability checks, and decoupled fixed-interval economy/wave timers supporting 1x/2x/3x speed.",
    unity:
      "In Unity, build a smooth WASD + scroll-zoom overhead camera, screen-space marquee drag selection, a Burst/Jobs Grid Flow-Field pathfinder driving 200+ units smoothly, snapped grid placement ghosts with firing-range circles and BFS lane-block validation, and a decoupled simulation tick supporting 1x/2x/3x fast-forward.",
    blender:
      "In Blender, design Strategy / RTS / TD assets for instant top-down readability: slightly exaggerated chunky silhouettes, clear team-color trim bands visible from 45–60 deg camera pitch, exact metric square/hex footprints (`1×1`, `2×2` tiles), and lightweight low-poly LODs so 200+ units stay silky smooth.",
    threejs:
      "In Three.js, build a smooth WASD + cursor-anchored zoom overhead Orbit/Pan camera, CSS/Canvas marquee drag-box selection, a shared grid BFS Flow Field steering InstancedMesh units in O(1), raycast snap-grid build ghosts with range rings + path-blocking BFS checks, and a decoupled simulation accumulator supporting 1x/2x/3x speed."
  };

  EP["genre-cozy-farming-sim"] = {
    roblox:
      "In Roblox Studio, create a central ServerScript WorldClock advancing minutes/hours/days/seasons and smoothly tweening Lighting.ClockTime + warm Atmosphere tint, store farm tiles in a compact DataStore-safe table (tilled/watered/cropId/days), drive NPC daily waypoint schedules & gift dialogue from ModuleScripts, and add bouncy harvest scale-pop + gentle marimba chime feedback.",
    godot:
      "In Godot 4, build a WorldClock Autoload emitting typed hour_changed / day_ended / season_changed signals driving warm CanvasModulate / DirectionalLight3D time-of-day curves, store farm plots in a serializable Dictionary keyed by Vector2i tile coords, drive NPC daily schedules & heart dialogue via custom Resources, and add juicy harvest tween pops + warm foley.",
    unreal:
      "In Unreal Engine 5, implement a WorldCalendar Subsystem broadcasting Hour/Day/Season delegates to smoothly blend sky warmth and cozy cottage lanterns, track farm plots in a lightweight SaveGame tile map, drive NPC daily routines via Smart Objects / Behavior Trees + DataTables, and polish harvesting with crisp Niagara leaf pops and cozy MetaSounds chimes.",
    unity:
      "In Unity, build a central WorldClock manager emitting Hour/Day/Season events synced to a cozy color-grading/lighting gradient, serialize farm tiles cleanly (`Vector2Int -> PlotState`), author NPC schedules and gift preferences in ScriptableObjects, add snap-grid home decorating, and layer satisfying squash-pop harvest animations + gentle chimes.",
    blender:
      "In Blender, craft inviting Cozy Sim assets using warm harmonious earthy/pastel palettes (avoiding harsh black shadows), softly beveled rounded props, modular 4-stage crop growth meshes (Seed -> Sprout -> Bud -> Harvest) sharing one texture atlas, and warm emissive lantern/window accents.",
    threejs:
      "In Three.js, build a WorldClock emitting Hour/Day/Season events that smoothly interpolate warm directional sun + twilight lantern PointLights, store farm plots in a JSON-serializable Map keyed by `x,z` grid coordinates, drive NPC daily waypoints & gift dialogues from external JSON, and add spring-pop harvest animations + soft WebAudio chimes."
  };

  EP["genre-cards-deckbuilder"] = {
    roblox:
      "In Roblox Studio, manage Draw/Hand/Discard/Exhaust card ID arrays inside a clean server/local DeckManager ModuleScript with seeded Random shuffling, resolve all card/relic effects sequentially through a FIFO ActionQueue (max-depth guard preventing infinite loops), lay out hand UI Frames along a quadratic Bezier fan with hover lift, and display live recalculated damage + enemy intent icons.",
    godot:
      "In Godot 4, define cards and relics as typed CardData Resources, manage Draw/Hand/Discard/Exhaust piles with a dedicated RandomNumberGenerator seed, push atomic CombatActions onto a FIFO ActionQueue processed sequentially with Tweens (preventing recursive infinite loops), fan Control card nodes along a quadratic Bezier curve with hover lift, and preview live modified numbers + enemy intents.",
    unreal:
      "In Unreal Engine 5, author Card/Relic DataAssets, track Draw/Hand/Discard/Exhaust arrays inside a DeckSubsystem with FRandomStream seeding, resolve triggers strictly via a deterministic FIFO Action Queue (with chain limit) driving crisp UMG animations, arrange fanned hand cards along a Bezier arc with drag-target arrows, and preview live modified damage + enemy intents.",
    unity:
      "In Unity, store cards & relics as ScriptableObjects, maintain Draw/Hand/Discard/Exhaust lists with seeded System.Random shuffling, execute every card/relic/status trigger sequentially through a FIFO ActionQueue coroutine/state step (zero recursive loops!), position fanned hand cards along a Bezier spline with hover elevation, and preview live modified stats + enemy intent icons.",
    blender:
      "In Blender, build tactile 3D tabletop card-game presentation with cleanly beveled card meshes, distinct metallic/holographic foil shaders for rare/legendary cards, warm overhead felt-table lighting, and snappy curved flip/deal animation arcs.",
    threejs:
      "In Three.js / Web UI, manage Draw/Hand/Discard/Exhaust piles with a deterministic seeded PRNG, push atomic effects onto a FIFO ActionQueue (with max-chain guard) driving async tween animations cleanly, render a Bezier-curved fanned hand with elevated hover cards and SVG/3D targeting arrows, and display live recalculated damage numbers + enemy intents."
  };

  EP["genre-stealth-puzzle"] = {
    roblox:
      "In Roblox Studio, drive guard AI with a 3-stage Awareness FSM (Unaware -> Suspicious -> Alert -> SearchLastKnownPos) checking FOV dot-product + Workspace:Raycast() + player shadow/noise exposure, visualize crisp floor vision cones and expanding distraction sound rings, and wire modular puzzle Emitters (plates/levers) to Receivers (doors/bridges) cleanly via BindableEvents + glowing floor wires.",
    godot:
      "In Godot 4, build a 3-stage Guard Awareness FSM (Unaware, Suspicious, Alert, SearchLastKnown) filling a smooth suspicion bar from FOV angle + RayCast3D line-of-sight + light/noise factors, render floor vision-cone meshes and expanding sound-ripple decals, and connect modular PuzzleEmitter -> LogicGate -> PuzzleReceiver nodes via typed Godot signals + glowing conduit lines.",
    unreal:
      "In Unreal Engine 5, pair AIPerception (Sight + Hearing) with a custom 3-stage Awareness Gauge (Unaware -> Suspicious -> Alert -> SearchLastKnownPos) modulated by light/crouch stealth state, project crisp vision-cone decals and sound ripples, and link reusable PuzzleTrigger -> LogicGate -> PuzzleReceiver actors via Event Dispatchers + emissive indicator cables.",
    unity:
      "In Unity, implement a 3-stage Guard Awareness StateMachine (Unaware, Suspicious, Alert, SearchLastKnown) sampling FOV angle, Physics.Raycast line-of-sight, light-probe exposure, and noise-sphere events, render readable vision cones + sound ripples, and decouple puzzle switches, AND/OR gates, and doors via C# Signal/Event channels + glowing cable materials.",
    blender:
      "In Blender, design stealth and puzzle spaces with unmistakable visual affordances: clear waist-high cover blocks, distinct bright vs. deep-shadow pools, color-coded emissive puzzle conduit cables tracing cleanly from every switch to its locked door, and readable sightlines from elevated vantage points.",
    threejs:
      "In Three.js, build a 3-stage Guard Awareness FSM (Unaware -> Suspicious -> Alert -> SearchLastKnownPos) driven by FOV cone + Raycaster LOS + light/noise scores, draw translucent shader vision cones and expanding distraction rings on the floor, and wire modular PuzzleEmitter -> Gate -> Receiver objects through a clean EventBus with glowing indicator cables."
  };

  EP["genre-party-physics"] = {
    roblox:
      "In Roblox Studio, orchestrate 45–90s minigame rounds via a Server MatchFSM with 3-second Camera flyover + 5-word rule banners, apply clamped AssemblyLinearVelocity knockbacks on spinning bumper obstacles (so players bounce comically without flying out of bounds!), give eliminated players instant Spectator/Ghost switching, and keep Social Deduction roles strictly filtered server-side per Player.",
    godot:
      "In Godot 4, run rapid 60-second minigame rotations through an authoritative Server MatchFSM with 3-second flyover intros, implement playful clamped knockback/bumper physics and clean out-of-bounds respawns, switch eliminated players seamlessly into Spectator or Ghost-helper mode, and replicate hidden Social Deduction roles strictly via targeted peer-only RPCs.",
    unreal:
      "In Unreal Engine 5, drive fast 60s party minigames through a GameState MatchPhase FSM with snappy camera intro banners, tune clamped bouncy CharacterMovement launch impulses and rotating obstacle actors, transition eliminated players immediately into Spectate/Ghost pawn mode, and replicate secret Social Deduction roles strictly with COND_OwnerOnly.",
    unity:
      "In Unity, run a Server MatchFSM cycling 45–90s minigames with 3-second intro flyovers, implement clamped comic knockback/bumper physics + safe bounds respawn, give eliminated players instant Spectator/Ghost controls, and send hidden Social Deduction role assignments strictly via targeted server-to-owner NetworkMessages.",
    blender:
      "In Blender, craft joyful Party Game visuals using bold high-contrast candy/primary color palettes, chunky rounded foam-bumper silhouettes that read instantly in chaotic 16-player crowds, playful squash-and-stretch stumble/victory animations, and clean modular obstacle-course segments.",
    threejs:
      "In Three.js, run rapid 60-second minigame rounds through a server-driven MatchFSM with 3-second intro flyovers, apply clamped bouncy knockback impulses on spinning bumpers + instant OOB respawns, keep eliminated players engaged with Spectator/Ghost controls, and send secret Social Deduction role payloads strictly to each authorized WebSocket client."
  };

  // --- 6-ENGINE PROMPTS FOR LOOTER SHOOTER, SPORTS, MOBA & PROGRESSION/REWARDS ---
  EP["genre-moba-hero-brawler"] = {
    roblox:
      "In Roblox Studio, drive MOBA matches on ServerScriptService: spawn symmetric lane minion waves following ordered Waypoint folders, enforce strict Tower Aggro Priority (minions first -> immediate swap if enemy hero damages allied hero in range), build 4-ability Hero Kits (`Passive/Q/W/E/R`) from shared ModuleScripts with ground AoE telegraph decals, compute team Fog-of-War visibility server-side, and schedule timed River Boss spawns.",
    godot:
      "In Godot 4, push symmetric lane minion waves along Path3D/NavigationAgent3D lanes, implement a deterministic TowerAggroController (minions first, immediate hero-aggro switch on hero-vs-hero damage inside range), author 4-ability Hero Kits as typed AbilityData Resources with team-colored ground Decals, render a shared team Fog-of-War Viewport mask with Vision Wards, and spawn timed neutral River Objectives.",
    unreal:
      "In Unreal Engine 5, build MOBA/Hero Arena kits cleanly with GAS GameplayAbilities (`Passive/Q/W/E/Ult`) + ground AoE Decal telegraphs, drive lane minions along USplineComponents, enforce strict server Tower Aggro Priority rules, update a team Fog-of-War RenderTarget via Vision Ward actors, and trigger timed Neutral Objective events via GameState.",
    unity:
      "In Unity, spawn symmetric lane minion waves along waypoint splines, implement deterministic Tower Aggro Priority (attack minions until an enemy hero damages an ally in range), drive 4-ability Hero Kits from ScriptableObject Ability assets with crisp team-coded ground telegraphs, composite a team Fog-of-War RenderTexture from heroes + Vision Wards, and schedule timed River Boss objectives.",
    blender:
      "In Blender, craft readable MOBA/Hero Arena characters with iconic top-down / 45-degree silhouettes (bold shoulder shapes, distinct weapon profiles, clear head-to-body contrast so 10 heroes never blur together during a 5v5 teamfight) and clean symmetrical lane turret/nexus landmarks.",
    threejs:
      "In Three.js, push symmetric lane minion waves along CatmullRomCurve3 lanes, enforce deterministic server Tower Aggro Priority rules, drive 4-ability Hero Kits from declarative Ability tables with custom shader ground-telegraph rings, update a Canvas/DataTexture team Fog-of-War mask from heroes + Vision Wards, and schedule timed central River Boss fights."
  };

  EP["genre-hero-shooters"] = {
    roblox:
      "In Roblox Studio, drive Hero Shooters from shared ReplicatedStorage HeroKit ModuleScripts (`Role` [Tank/Damage/Support], `Abilities`, `TeamUpPairs`, `UltCost`), accumulate Ultimate Charge strictly on ServerScriptService from validated damage/healing/objective ticks, trigger distinct Ally vs. Enemy Sound callouts & team-colored shield/AoE VFX, and run Payload Escort / Control Point objectives with contested Overtime.",
    godot:
      "In Godot 4, author heroes as typed `HeroKitData` Resources (`role`, `abilities`, `team_up_synergies`, `ult_charge_cost`) loaded by one shared CharacterBody3D controller, compute Ultimate Charge server-side from damage/healing signals, play distinct Ally vs. Enemy AudioStream callouts with team-tinted VFX shaders, and drive Payload spline movement / Control Point overtime via a replicated ObjectiveFSM.",
    unreal:
      "In Unreal Engine 5, build Hero Shooters cleanly on GAS: define `UHeroKitDataAsset` granting Role-specific GameplayAbilities, paired Team-Up GameplayTag synergies, and an `UltCharge` Attribute gained via Damage/Heal GameplayEffects; differentiate Ally vs. Enemy VFX materials & MetaSounds callouts by TeamId, and drive Payload/Control Point Overtime in GameState.",
    unity:
      "In Unity, store Tank/Damage/Support kits and optional Team-Up synergy hooks in `HeroKitSO` ScriptableObjects executed by one shared NetworkBehaviour controller, track server-authoritative `UltCharge` (0–100%) from damage/healing/objective events, split Ally vs. Enemy VFX tints & voice lines by team, and drive Payload/Control Point objectives with contested Overtime.",
    blender:
      "In Blender, nail Hero Shooter visual readability by testing every Tank, Damage, and Support character strictly as a pure black silhouette at 40m camera distance—giving each hero a unique height, shoulder width, posture, and signature weapon/cloak outline so zero two heroes ever look alike in a 6v6 brawl.",
    threejs:
      "In Three.js multiplayer, load modular `HERO_KITS[heroId]` configs (`role`, `abilities`, `teamUps`, `ultCost`) into one shared controller, accumulate server-authoritative Ult Charge from damage/healing/objective ticks, swap Ally vs. Enemy shader tints & WebAudio callouts by team ID, and drive Payload spline progress / Control Point contested Overtime from the server."
  };

  EP["genre-boomer-arena-shooters"] = {
    roblox:
      "In Roblox Studio, crank Humanoid WalkSpeed + fast acceleration with responsive full-speed hip-fire raycasts/projectiles, add velocity-launching JumpPad Parts, wire a quick-swap weapon wheel (or Halo Gun+Melee+Grenade triangle) with staggered-enemy health/ammo burst finishers or regenerating shield timers, and place symmetric timed Power-Weapon spawn pads with overhead SurfaceGui countdowns.",
    godot:
      "In Godot 4, tune CharacterBody3D with crisp high-velocity ground acceleration, snappy air-strafe/dash, and JumpPad Area3D impulses; keep hip-fire pinpoint accurate at full sprint, drive either a DOOM push-forward health/ammo finisher drop or Halo recharging shield timer, and run timed Power-Weapon spawn pedestals with clear hologram countdown timers.",
    unreal:
      "In Unreal Engine 5, push CharacterMovementComponent MaxWalkSpeed + BrakingDeceleration for razor-crisp arena responsiveness, add JumpPads & instant weapon-swap GAS abilities, drive push-forward glory-finisher resource bursts (or regenerating shield delay curves), and replicate symmetric Power-Weapon spawn pedestals with clear world-space countdown rings.",
    unity:
      "In Unity, build a blistering high-speed movement controller (fast strafe acceleration, jump pads, zero hip-fire penalty), implement quick-swap weapon cycling (or Halo Weapon+Melee+Grenade triad) paired with push-forward health/ammo drops on staggered finishers or recharging energy shields, and place timed Power-Weapon pads across symmetric arenas.",
    blender:
      "In Blender, design punchy Boomer/Arena shooter silhouettes with chunky iconic centered/low-slung weapon models, glowing easy-to-read projectile meshes, and distinct towering glowing Power-Weapon pedestals (Overshield, Rocket, Railgun) visible cleanly across symmetric multi-tier arena maps.",
    threejs:
      "In Three.js, build a crisp Quake/DOOM-style high-speed movement controller (snappy acceleration, jump pads, full-speed hip-fire + visible glowing projectiles), wire a quick-swap weapon wheel + push-forward health/ammo drops (or regenerating shield timer), and render rotating holographic Power-Weapon spawn pads with synced countdown rings."
  };

  EP["genre-narrative-linear-imsim"] = {
    roblox:
      "In Roblox Studio, orchestrate uninterrupted Half-Life/BioShock-style campaign moments via a soft-lock-safe Server SequenceDirector triggered by Region/Touch zones (keeping player camera control alive!), stream non-blocking walk-and-listen Audio Log Sound objects with captioned subtitles, and wire systemic tag-based interactions (`Conductive`, `Flammable`, `Hackable`) across environment Parts.",
    godot:
      "In Godot 4, drive uninterrupted in-world scripted set-pieces using AnimationPlayer/CutsceneDirector triggered by Area3D zones (never stealing player camera control unnecessarily, with fallback progression guards so scenes never soft-lock!), play non-blocking AudioStreamPlayer Audio Diaries with subtitle HUDs, and wire systemic `Water/Shock/Fire/Hack` group interactions.",
    unreal:
      "In Unreal Engine 5, choreograph seamless Half-Life/BioShock set-pieces with Level Sequences triggered safely by Trigger Volumes while preserving player FPS look/walk freedom (plus soft-lock fallback timers), run non-blocking walk-and-listen Audio Log queues with subtitles, and tag world actors with GameplayTags (`Element.Water`, `Element.Electric`, `Flammable`, `Hackable`) for systemic Immersive-Sim combos.",
    unity:
      "In Unity, trigger uninterrupted in-world set-pieces cleanly via Timeline + Trigger Zones keeping player control active (with fallback state guards preventing soft-locks), play non-blocking captioned Audio Diaries while exploring, and build an Immersive-Sim systemic interaction layer (`IConductive`, `IFlammable`, `IHackable`) so players invent creative solutions.",
    blender:
      "In Blender, craft unforgettable Linear Campaign & Immersive-Sim spaces using dramatic environmental storytelling & sightline framing (broken art-deco signs, warm lit focal doorways, readable air-vent bypass routes, puddles placed intentionally under sparking junction boxes) so the level tells its story silently.",
    threejs:
      "In Three.js, build a soft-lock-safe Campaign SequenceDirector firing uninterrupted in-world scripted events from spatial trigger volumes while keeping player look/move freedom, stream non-blocking captioned WebAudio Audio Logs, and drive systemic Immersive-Sim combos via clean entity surface tags (`wet`, `conductive`, `flammable`, `hackable`)."
  };

  EP["genre-looter-shooter"] = {
    roblox:
      "In Roblox Studio, roll procedural weapons server-side from ReplicatedStorage ModuleScript Chassis + PerkPool + Element tables (seeded Random), display instant green/red comparison stats + one-key Equip/Salvage BillboardGui on ground drops, hook build-defining perks (onCrit, onReload, onKill) cleanly into combat events, and scale higher tiers with enemy modifiers rather than 10x HP sponges.",
    godot:
      "In Godot 4, generate procedural WeaponInstance Resources by combining BaseChassis + weighted PerkResource slots + ElementalTag from a deterministic RNG seed, show a crisp ground-pickup compare tooltip with 1-button Auto-Salvage, execute perk synergies via combat signals, and tune endgame tiers with tactical enemy affixes instead of bloated HP pools.",
    unreal:
      "In Unreal Engine 5, assemble procedural weapon structs from DataTables (Chassis + PerkPool + Element) granting GAS GameplayAbilities/Effects for synergistic perks (chain lightning, reload novas), render instant ground-loot UMG stat-delta cards with hold-to-salvage, and scale difficulty via enemy tactical modifiers rather than flat HP scaling.",
    unity:
      "In Unity, compose procedural WeaponInstance data from ScriptableObject Chassis + PerkPool + Element tables, render instant ground-pickup green/red stat comparisons with one-button Junk/Auto-Salvage, trigger build-defining perk hooks cleanly on combat events, and escalate endgame tiers using enemy behavior/shield modifiers instead of bullet sponges.",
    blender:
      "In Blender, build modular Looter-Shooter weapon libraries from swappable standardized sub-parts (Receiver, Barrel, Magazine, Stock, Optic) aligned to identical socket origins so hundreds of visually distinct procedural weapons assemble cleanly with zero seam gaps.",
    threejs:
      "In Three.js, generate procedural weapons from declarative JSON Chassis + PerkPool + Element tables, render crisp HTML/Canvas ground-loot comparison cards with 1-key Equip or Salvage, dispatch build-defining perk hooks through the combat EventBus, and scale higher tiers with tactical affixes instead of pure HP inflation."
  };

  EP["genre-sports-physics-ball"] = {
    roblox:
      "In Roblox Studio, simulate high-speed sports balls with server-authoritative swept raycast/Shapecast sub-stepping (preventing goal-line tunneling!), project a crisp resizing Decal/Part height-ring directly underneath the airborne ball, add a toggleable Ball-Focus Camera + subtle pass/shot cone aim assist, and run crisp timed matches with skippable goal replays and sudden-death overtime.",
    godot:
      "In Godot 4, enable continuous_cd = true on the RigidBody3D sports ball with tuned PhysicsMaterial bounce/friction and Magnus spin force, raycast straight down to place a dynamic ground height-ring Decal under the ball, add a smooth toggleable Ball-Cam + subtle pass/shot cone assist, and drive match timers + goal-explosion slow-mo via a MatchFSM.",
    unreal:
      "In Unreal Engine 5, enable bUseCCD = true on the physics ball PrimitiveComponent with custom bounce restitution and spin curve forces, project a dynamic height-scaled Decal directly beneath the airborne ball, toggle smoothly between Follow Cam and Ball-Focus Cam, apply light pass/shot aim magnetism, and trigger skippable Replay/Slow-Mo goal sequences.",
    unity:
      "In Unity, set Rigidbody.collisionDetectionMode = CollisionDetectionMode.ContinuousDynamic on the sports ball with tuned PhysicMaterial bounce and Magnus curve spin, project a dynamic ground height-ring directly under the ball, add a toggleable Cinemachine Ball-Cam + gentle pass/shot cone assist, and run snappy timed matches with sudden-death OT.",
    blender:
      "In Blender, design ultra-readable Arcade Sports arenas with crisp high-contrast pitch lines, clean curved corner wall ramps (so balls never get trapped dead in 90-degree corners!), luminous goal frames, and high-visibility patterned ball textures so spin reads clearly mid-air.",
    threejs:
      "In Three.js, run sub-stepped swept sphere-vs-arena collision checks (zero high-speed tunneling!) with bounce restitution and spin curve forces, render a dynamic flat height-ring mesh on `y = 0.02` directly under the ball, add a toggleable Ball-Focus camera + gentle pass/shot aim cone, and wire skippable goal slow-mo + sudden-death overtime."
  };

  EP["prog-xp-leveling-curves"] = {
    roblox:
      "In Roblox Studio, compute XP thresholds cleanly via `math.round(baseXP * (level ^ 1.45))` in a ServerScript ProgressionService, define Skill Tree nodes (active powers, health/stamina upgrades, keystones) in a shared DAG ModuleScript validated server-side for prerequisites, derive final player stats cleanly from `Base + UnlockedNodes`, and support free 1-click Respec.",
    godot:
      "In Godot 4, drive leveling from a smooth configurable formula (`roundi(base_xp * pow(level, 1.45))`) emitting `leveled_up(new_level)` signals, define Skill Tree nodes as typed SkillNode Resources forming a validated DAG, dynamically recompute character stats from `BaseStats + UnlockedSkills`, and offer instant zero-bug 1-click Respec.",
    unreal:
      "In Unreal Engine 5, map XP progression via a smooth UCurveTable (`BaseXP * Level^1.45`) feeding a GAS Level Attribute, model Skill Tree nodes as DataAssets with Prerequisite GameplayTags unlocking active GameplayAbilities or permanent GameplayEffects, and support clean 1-click Respec by removing/reapplying unlocked effects.",
    unity:
      "In Unity, calculate XP thresholds with `Mathf.RoundToInt(baseXP * Mathf.Pow(level, 1.45f))`, define Skill Tree nodes as ScriptableObject DAG assets unlocking active abilities, max health, and keystones, recalculate player stats deterministically from `BaseStats + UnlockedNodes`, and provide instant 1-click Respec.",
    blender:
      "In Blender, visualize skill-tree and leveling milestones clearly by crafting distinct readable silhouette icon badges for Active Powers, Health/Defense, Mobility, and Keystone nodes—plus celebratory golden level-up aura/ring VFX assets.",
    threejs:
      "In Three.js / Web games, compute XP thresholds via `Math.round(baseXP * Math.pow(level, 1.45))`, load the Skill Tree from a validated JSON DAG (`id, prereqs, cost, grants`), recompute all player stats purely from `computeStats(base, unlockedSkillIds)` so 1-click Respec is instant and leak-free, and celebrate level-ups with crisp VFX + audio."
  };

  EP["prog-loot-drops-tables"] = {
    roblox:
      "In Roblox Studio, keep weighted drop tables in ServerScriptService ModuleScripts, implement Smart Loot class bias and a saved `pityCounter` per rare source that progressively ramps drop odds (plus guaranteed boss crafting tokens on every clear), and render colorblind-safe Beam pillars + distinct rarity chime Sounds for every drop.",
    godot:
      "In Godot 4, author weighted LootTable Resources with Smart Loot class weighting and a persistent Bad-Luck Protection pity counter ramping rare odds (plus guaranteed boss-clear tokens), spawning world pickups with rarity-coded light beams, distinct icon shapes, and escalated AudioStreamPlayer3D chimes.",
    unreal:
      "In Unreal Engine 5, drive drops from DataTable weighted pools inside a server LootSubsystem applying Smart Loot weighting and persistent Bad-Luck Protection pity escalation (plus guaranteed currency tokens), spawning Niagara rarity light pillars, colorblind-safe icons, and distinct MetaSounds rarity chords.",
    unity:
      "In Unity, store weighted drop tables in ScriptableObjects, apply Smart Loot class bias and a serialized Bad-Luck Protection pity counter ramping rare drop weights on misses (plus guaranteed crafting tokens), and spawn colorblind-safe rarity light beams + escalating pickup audio chords.",
    blender:
      "In Blender, make loot tiers unmistakable before reading a single word of text by sculpting distinct container/crystal silhouettes per rarity (simple pouch -> iron chest -> ornate faceted relic -> radiant winged chest) alongside clean emission channels for beam FX.",
    threejs:
      "In Three.js, roll drops from external JSON weighted tables using a seeded PRNG enhanced with Smart Loot class weighting and a saved `pityMisses` bad-luck protection ramp (plus guaranteed crafting tokens), rendering translucent additive vertical shader beams + distinct WebAudio rarity chimes per tier."
  };

  EP["prog-unlocks-attachments"] = {
    roblox:
      "In Roblox Studio, define named Attachment points (`OpticSocket`, `MuzzleSocket`, `GripSocket`, `CoreSocket`) on weapon Models, weld swapped attachment MeshParts dynamically from a shared AttachmentConfig ModuleScript applying clean stat tradeoffs, preview green/amber delta bars in a ViewportFrame workbench, and unlock attachments strictly through tracked gameplay mastery stats.",
    godot:
      "In Godot 4, place named Marker3D attachment sockets (`Socket_Optic`, `Socket_Muzzle`, `Socket_Grip`, `Socket_Mod`) on weapon scenes, instantiate swapped AttachmentData Resource scenes cleanly while computing live additive/multiplicative stat tradeoff previews in a rotating SubViewport workbench, and tie unlocks to gameplay mastery counters.",
    unreal:
      "In Unreal Engine 5, attach modular weapon parts to named SkeletalMesh Sockets (`Socket_Optic`, `Socket_Muzzle`, `Socket_Grip`) driven by AttachmentDataAssets updating GAS stat modifiers with live green/amber UMG tradeoff delta bars in a 3D workbench, unlocked strictly via gameplay mastery milestones.",
    unity:
      "In Unity, define named Transform sockets (`Socket_Optic`, `Socket_Muzzle`, `Socket_Grip`, `Socket_Core`) on weapon prefabs, swap ScriptableObject Attachment prefabs dynamically while showing green/amber stat tradeoff preview bars in a 3D workbench camera, and unlock items through transparent gameplay mastery progress.",
    blender:
      "In Blender, place standardized Empty socket locators (`Socket_Optic`, `Socket_Muzzle`, `Socket_Grip`, `Socket_Mag`) at exact attachment points with consistent `+Y`/`+Z` orientation across every weapon and attachment mesh so parts snap together seamlessly in any engine.",
    threejs:
      "In Three.js, anchor modular weapon attachments to named `THREE.Object3D` socket empties inside each weapon glTF, swap attachment meshes and recompute stat-tradeoff delta previews live in an interactive OrbitControls 3D workbench, and unlock parts strictly through saved gameplay mastery milestones."
  };

  EP["prog-player-rewards-cosmetics"] = {
    roblox:
      "In Roblox Studio, wire a ServerScript AchievementService listening to decoupled gameplay events (boss clears, secrets, skill feats) saved in DataStoreService, unlocking prestigious non-FOMO earned cosmetics (skins, capes, titles, hub trophies) with celebratory ScreenGui toast banners + chimes—respecting player time with zero pay-to-win or loot-box dark patterns.",
    godot:
      "In Godot 4, build an AchievementAndRewards Autoload subscribing cleanly to gameplay signals (boss_defeated, secret_found, mastery_reached) persisted in your versioned save DTO, unlocking gameplay-earned skins, shaders, titles, and hub-room trophies with crisp toast banners and zero FOMO expiration timers.",
    unreal:
      "In Unreal Engine 5, build a PlayerRewards Subsystem listening to GameplayTag milestone events persisted in USaveGame, granting prestigious earned cosmetics (material variants, titles, trophy actors placed in the player hub) with clean UMG celebration banners—keeping core progression 100% gameplay-earned and FOMO-free.",
    unity:
      "In Unity, drive an Achievement & Earned Cosmetics manager via decoupled C# Event Channels serialized cleanly to versioned JSON saves, awarding mastery skins, shaders, titles, and physical hub trophies with celebratory UI toasts and audio chimes—zero expiring FOMO timers and zero loot-box gambling.",
    blender:
      "In Blender, craft rewarding prestige cosmetics players feel genuinely proud to earn: subtle metallic/gold mastery material trims, unique boss-inspired capes/helmets, and miniature physical Trophy Statuettes designed to populate a player's personal Hub Showcase shelf.",
    threejs:
      "In Three.js, attach an Achievement & Cosmetics manager to your EventBus persisting unlocked milestones in versioned saves, swapping earned mastery shaders/materials/titles and populating a 3D Hub Trophy Shelf with celebratory toast banners—with zero FOMO countdowns or dark-pattern paywalls."
  };

  EP["prog-class-systems-roles"] = {
    roblox:
      "In Roblox Studio, avoid duplicating character scripts: keep one shared PlayerController reading a swappable ReplicatedStorage ClassDefinition ModuleScript (`BaseStats`, `ResourceType` [Rage/Energy/Mana], `SignatureClassAbility`, `SubclassLoadout`, `AnimSet`), validate class swaps and ability cooldowns on ServerScriptService, and give every class both solo survivability and team synergy.",
    godot:
      "In Godot 4, drive all playable classes through ONE CharacterBody3D/2D controller configured by a swappable typed `ClassData` Resource (`base_stats`, `resource_strategy`, `movement_ability`, `ability_slots`, `subclass_tree`), plugging distinct Resource behaviors (Rage-on-hit, Energy regen, Mana cooldowns) via composition with zero duplicated movement code.",
    unreal:
      "In Unreal Engine 5, implement multi-class & subclass systems cleanly via ONE base ACharacter + GAS (Gameplay Ability System): swap a `UClassDataAsset` that grants that class's unique AttributeSet resource (Rage/Energy/Mana), signature movement/class GameplayAbility, and Subclass GameplayTag modifiers cleanly on load or spec swap.",
    unity:
      "In Unity, power all classes with ONE shared PlayerController reading a swappable `ClassDefinition` ScriptableObject (`baseStats`, `IResourceModel` for Rage/Energy/Mana, `signatureMovementAbility`, `AbilitySO[]` slots, and `SubclassSpecSO` trees)—giving each class distinct feel and squad utility without copy-pasting controller scripts.",
    blender:
      "In Blender, make playable classes unmistakable at a glance using bold 3-tier silhouette proportions (broad armored pauldrons/cape for Vanguard/Titan, sleek hooded asymmetric profile for Hunter/Rogue, flowing long coat/floating focus for Warlock/Mage) sharing one clean base rig skeleton whenever possible to multiply animation reuse.",
    threejs:
      "In Three.js, drive every playable class through ONE shared PlayerController initialized from a declarative `CLASS_CONFIG[classId]` JSON object (`stats`, `resourceModel`, `classAbility`, `abilities`, `subclassSpecs`, `visualRig`) so adding a 5th class or swappable elemental subclass takes pure data with zero duplicated physics/FSM code."
  };

  // --- 6-ENGINE PROMPTS FOR ONBOARDING, BOSSES, RAIDS & ECONOMY ---
  EP["design-onboarding-tutorials"] = {
    roblox:
      "In Roblox Studio, build a non-intrusive OnboardingService LocalScript watching player proximity/action triggers to show a single crisp contextual BillboardGui/ScreenGui keybind glyph (auto-adapting Keyboard/Gamepad/Touch via UserInputService), auto-dismissing the moment the player performs the action, saving completed steps to DataStore, and offering a clean 'Hints Off' toggle.",
    godot:
      "In Godot 4, create an OnboardingManager Autoload + Area3D/2D tutorial triggers displaying a single adaptive just-in-time action glyph (no frozen text-wall popups!), automatically clearing each hint on successful input signal, storing completed tutorial IDs in save data, and supporting a 'Skip Tutorial / Hints Off' accessibility toggle.",
    unreal:
      "In Unreal Engine 5, wire Trigger Volumes + GameplayTags to a UMG ContextualHint widget powered by CommonUI input glyphs (auto-swapping Keyboard/Gamepad icons), dismiss hints cleanly upon action completion, persist tutorial flags in USaveGame, and expose a 'Tutorial Hints' toggle in Settings.",
    unity:
      "In Unity, drive just-in-time onboarding with Trigger Zones firing a single clean New-Input-System glyph prompt (adapting automatically to Keyboard/Gamepad/Touch), dismissing automatically when the player succeeds, saving completed hint IDs in SaveData, and providing a clean 'Hints Off' setting.",
    blender:
      "In Blender, block out your opening 5-minute onboarding zone as a clear 4-room visual silhouette staircase (Safe Intro -> Develop -> Twist -> Test), using bright warm sunlit landmarks and clean visual sightlines so players intuitively know where to move without a single arrow sign.",
    threejs:
      "In Three.js, trigger lightweight floating HTML/SVG single-glyph prompts as the player enters opening tutorial zones (auto-detecting Keyboard/Gamepad/Touch), auto-fade each prompt the instant the mechanic succeeds, persist completed step IDs in SaveData, and include a clean 'Hints Off' toggle."
  };

  EP["design-boss-encounters-pacing"] = {
    roblox:
      "In Roblox Studio, orchestrate multi-phase bosses and 3-player Dungeons with a ServerScript BossFSM scaling cleanly for 1–3 players, pacing traversal/puzzle rooms into HP-threshold boss shifts (100% -> 65% -> 30%) that swap Arena hazards, crossfade Sound music stems, enforce 1.5–2.5s post-combo punish windows, and respawn players immediately outside the boss gate.",
    godot:
      "In Godot 4, drive 1–3 player Dungeons & multi-phase bosses via a typed EncounterFSM chaining lightweight puzzle/traversal rooms into HP-threshold phase transitions (`hp_pct <= 0.65`, `<= 0.30`) that shift arena hazards, crossfade AudioStreamInteractive music stems, guarantee post-combo punish windows, and reset cleanly at an instant-retry checkpoint outside the door.",
    unreal:
      "In Unreal Engine 5, build solo/trio Dungeons and multi-phase bosses using StateTree + GAS Health Attribute thresholds (`65%`, `30%`) and 1–3 player difficulty scaling curves, chaining lightweight puzzle/traversal breathers into Sequencer arena shifts, MetaSounds stems, explicit punish windows, and a PlayerStart checkpoint right outside the fog gate.",
    unity:
      "In Unity, drive 1–3 player Dungeons & multi-phase boss fights through a C# EncounterFSM alternating puzzle/traversal breathers with HP-threshold boss shifts (65% / 30%) that transform arena hazards, crossfade music stems, enforce fair post-combo punish windows, and provide an instant-retry checkpoint right outside the arena.",
    blender:
      "In Blender, sell unforgettable Dungeons & multi-phase bosses by authoring atmospheric vertical traversal rooms leading into a grand circular arena, paired with unmistakable Phase-Transition roar/transformation NLA Actions and a clearly winded 2-second Recovery Exhaustion loop for clear player punish timing.",
    threejs:
      "In Three.js, run 1–3 player Dungeons & multi-phase bosses on a declarative EncounterFSM scaling boss HP cleanly by party size, transitioning at 65% and 30% HP (updating arena lighting/hazards, WebAudio music stems, and attack pools), enforcing fair punish windows, and respawning players instantaneously outside the arena gate."
  };

  EP["design-raids-world-bosses"] = {
    roblox:
      "In Roblox Studio, architect Destiny-style Raids & World Bosses with a ServerScript EncounterFSM alternating Mechanic Phase (synchronized pressure plates, relic dunking, timed callout symbols, crystal stuns) and an explosive 25-second DPS Window when the boss immunity shield shatters; enforce per-player Revive Tokens, clear wipe-cause banners, and dynamic HP scaling + shared individual loot tags for open-world bosses.",
    godot:
      "In Godot 4, run a server-authoritative RaidEncounterFSM replicating phase states (`MECHANIC_SETUP -> SHIELD_BREAK -> DPS_WINDOW -> WIPE_CHECK`) across all peers: validate synchronized team roles (symbol callouts, relic dunks, add clear) on the server, track per-player revive tokens + wipe-cause debrief telemetry, and scale open-world bosses dynamically by active nearby player count with shared loot tags.",
    unreal:
      "In Unreal Engine 5, implement a replicated ARaidEncounterManager (GameState + GAS) driving alternating Team Mechanic Phases (synchronized plates, relic carriers, symbol callouts, weakpoint breaks) into a 25-second Immunity-Break DPS Window, enforcing Revive Token counters, clear UMG wipe-cause debriefs, and dynamic open-world boss scaling with individual contributor loot tags.",
    unity:
      "In Unity, orchestrate Raid & World-Boss encounters via a Server-Authoritative NetworkBehaviour EncounterFSM cycling Mechanic Phases (role callouts, relic dunks, plate syncs) into a shattered-shield 25s DPS Phase; replicate clear wipe timers, Revive Tokens, and wipe-reason breakdowns, plus dynamic participant HP scaling and shared individual loot rewards for open-world bosses.",
    blender:
      "In Blender, design iconic Raid & World-Boss arenas with unmistakable radial spatial landmarks (North/South/East/West color-and-shape-coded callout pillars, elevated central boss dais, glowing breakable shield-crystal silhouettes, and clear glowing DPS-plate rings) so 6–20 players orient themselves in half a second.",
    threejs:
      "In Three.js multiplayer, drive Raid & World-Boss encounters from a server-authoritative EncounterFSM alternating cooperative Mechanic Phases (synchronized plates, relic carrier handoffs, symbol callouts) with a dramatic 25s Shield-Broken DPS Phase, broadcasting wipe timers, per-player revive tokens, wipe-cause summaries, and dynamic open-world HP scaling with individual contributor loot tags."
  };

  EP["design-economy-crafting-quests"] = {
    roblox:
      "In Roblox Studio, define all currency Faucets, Sinks, and Crafting Recipes in centralized ServerScriptService/ReplicatedStorage ModuleScripts for easy economy tuning, and allow crafting benches to pull ingredients automatically from both player inventory AND saved storage vault (with 1-click HUD recipe tracking).",
    godot:
      "In Godot 4, centralize currency Faucets, Sinks, and CraftingRecipe Resources for transparent balance audits, and let CraftingManager pull ingredients cleanly across both PlayerInventory and linked Storage Containers with 1-click HUD recipe pinning.",
    unreal:
      "In Unreal Engine 5, manage Economy Faucets, Sinks, and Crafting Recipes inside shared DataTables, and build a CraftingSubsystem that queries combined PlayerInventory + HubStash pools with 1-click UMG recipe tracking and tiered bench upgrades.",
    unity:
      "In Unity, store Economy Faucets, Sinks, and CraftingRecipes in ScriptableObject/JSON tables, and allow crafting stations to consume materials seamlessly from both Inventory and linked Storage Chests with 1-click HUD recipe pinning.",
    blender:
      "In Blender, reinforce economy and crafting clarity with distinct visual tier upgrades for benches and hubs (crude camp anvil -> reinforced iron smithy -> glowing arcane forge) and crisp unmistakable resource-node silhouettes so players recognize crafting materials immediately in the wild.",
    threejs:
      "In Three.js, load Economy Faucets, Sinks, and Crafting Recipes from clean JSON tables, and let crafting UIs pull ingredients automatically across both active Inventory and Home Stash containers with 1-click recipe pinning to the HUD."
  };

  EP["design-inventory-storage-resources"] = {
    roblox:
      "In Roblox Studio, store immutable item definitions in a shared ReplicatedStorage `ItemDatabase` ModuleScript and store ONLY lightweight `{ defId, qty, durability, locked }` slot tables inside ServerScriptService containers (Bag, Hotbar, Equipment, Bank Vault), validating every Move/Split/QuickStack/Drop RemoteEvent inside an atomic server transaction with DataStoreService:UpdateAsync persistence.",
    godot:
      "In Godot 4, author items as read-only `ItemDef` Resources indexed by ID while a reusable `InventoryContainer` Resource holds lightweight `ItemSlot` dictionaries (`def_id`, `qty`, `durability`, `locked`) for player bags, hotbars, chests, and vaults; emit typed `slots_changed` signals to UI, and implement 1-Click Sort, Quick-Stack to nearby chests, Favorite/Lock guards, and atomic transfer methods.",
    unreal:
      "In Unreal Engine 5, define static item specs in `UItemDataAsset` / DataTables and replicate lightweight `FInventorySlot` structs via `FFastArraySerializer` inside a reusable `UInventoryComponent` (used by Players, Hotbars, Chests, and Vaults); enforce server-authoritative atomic Move/Split/QuickStack RPCs with Lock protection and weightless Key/Currency tags.",
    unity:
      "In Unity, keep static specs in `ItemDefSO` ScriptableObjects (indexed by string ID) while a reusable `InventoryContainer` C# class manages lightweight `ItemInstance` structs (`defId`, `qty`, `durability`, `isLocked`) for bags, equipment, hotbars, and storage vaults; wire 1-Click Sort, Quick-Stack to Nearby Chests, Favorite/Lock protection, and atomic rollback-safe transfer transactions.",
    blender:
      "In Blender, make inventory and resource icons read cleanly even at 48x48 pixels by setting up a reusable orthographic Studio Icon Render Rig (consistent 3/4 angle, subtle rim light, transparent PNG background) so every ore, potion, weapon, and storage chest shares a crisp unified visual style.",
    threejs:
      "In Three.js / Web UI, keep immutable `ITEM_DEFS[defId]` in JSON while bags, hotbars, chests, and vaults share one `InventoryContainer` class storing `{ defId, qty, durability, locked }`; expose atomic `transferItem(src, dst, idx, qty)` with rollback on error, plus 1-Click Sort, Quick-Stack to nearby chests, Lock/Favorite guards, and clean drag-and-drop / keyboard-gamepad navigation."
  };

  EP["design-quests-markers-journals"] = {
    roblox:
      "In Roblox Studio, store Main and Side quest step graphs in ReplicatedStorage ModuleScripts (`Locked -> Available -> Active -> Completed`), validate step progress + retroactive completion server-side via BindableEvent listeners, render distinct distance-fading BillboardGui/compass pins (Gold Main Diamond, Emerald Side Shield, up/down elevation chevrons) with an Exploration search-ring toggle, and pin 1 active quest cleanly on the HUD.",
    godot:
      "In Godot 4, author Main & Side quests as typed `QuestData` Resources with ordered objective steps and WorldFlag prerequisites, run a central `QuestManager` Autoload checking retroactive inventory/boss flags on accept, project distance-fading compass/3D objective markers with elevation chevrons (plus an optional Exploration search-radius ring toggle), and display a clean tabbed Journal + single-quest HUD tracker.",
    unreal:
      "In Unreal Engine 5, model Main & Side quests with `UQuestDataAsset` step graphs + GameplayTag WorldFlags inside a `UQuestSubsystem` supporting retroactive objective checks, project distance-fading UMG compass/screen markers with elevation arrows (or Exploration Mode search areas / guiding wind particles), and keep the HUD pinned cleanly to 1 tracked quest.",
    unity:
      "In Unity, define Main & Side quest step graphs in ScriptableObjects/JSON driven by an event-based `QuestManager` checking retroactive completion flags on quest start, render distinct Gold Main Diamond & Emerald Side Shield compass/world markers with elevation chevrons and an Exploration Mode search-ring toggle, and show a tabbed Journal with 'Story So Far' summaries.",
    blender:
      "In Blender, support natural icon-free wayfinding alongside quest markers by modeling clear diegetic navigation landmarks—tall illuminated shrine beacons, wooden crossroads signposts, distinct faction banners, and sunlit ruin arches visible down key roads.",
    threejs:
      "In Three.js, load Main & Side quest step graphs from external JSON evaluated by an EventBus-driven `QuestManager` with retroactive progress checks, project distance-fading HTML/Canvas compass & 3D markers (Gold Main Diamond, Emerald Side Shield, elevation chevrons) plus an Exploration search-ring toggle, and pin 1 active quest + tabbed Journal cleanly."
  };

  EP["design-easter-eggs-secrets"] = {
    roblox:
      "In Roblox Studio, isolate all small and large easter eggs inside a decoupled `SecretRegistry` ModuleScript saving unlocked IDs into `Profile.DiscoveredSecrets` (completely separate from Main Quest state!): wire behind-waterfall gags, multi-poke NPC dialogues, subtle Audio/ParticleEmitter-telegraphed breakable wall Parts, and multi-step Skull/puzzle event chains cleanly without risking progression soft-locks.",
    godot:
      "In Godot 4, build an isolated `SecretRegistry` Autoload saving a `discovered_secrets: Array[String]` cleanly apart from Main Quests: pair Area3D trigger volumes, subtle cracked-wall ShaderMaterial seams + quiet AudioStreamPlayer3D shimmer hums, multi-poke NPC easter-egg dialogues, and multi-step puzzle/secret-boss condition flags with a celebratory discovery chime.",
    unreal:
      "In Unreal Engine 5, decouple small & large secrets into a `USecretRegistrySubsystem` backed by `GameplayTagContainer DiscoveredSecrets`: use lightweight TriggerVolumes, subtle cracked-brick decals + quiet MetaSounds shimmer cues for breakable walls/hidden rooms, escalated NPC interaction counters, and multi-step puzzle/secret-ending tag chains completely isolated from Main Quest state.",
    unity:
      "In Unity, track all small gags, hidden rooms, breakable walls, and multi-step mystery chains inside an isolated `SecretRegistry` ScriptableObject + saved `HashSet<string> discoveredSecrets`: telegraph hidden walls with subtle cracked-seam decals & faint spatial chimes, support NPC poke-counter gags and multi-step secret-boss unlocks with zero coupling to main-quest scripts.",
    blender:
      "In Blender, make hidden secrets feel fair and thrilling by crafting subtle readable tells into modular kits—a slightly cracked stone panel variant, a recessed alcove hidden cleanly behind a waterfall sheet, carved cipher murals on ruin pillars, and charming hidden developer props tucked on hard-to-reach rafters.",
    threejs:
      "In Three.js, isolate small and large secrets inside a declarative `SECRET_REGISTRY` backed by a persisted `discoveredSecrets` Set decoupled from Main Quest flags: trigger behind-waterfall gags, subtle glowing wall-crack shaders + soft WebAudio shimmer cues, multi-poke NPC lines, and multi-step cipher/secret-boss chains cleanly with a celebratory discovery toast."
  };

  // -------------------------------------------------------------------------
  // 4. VIBE-CODER META-PROMPTS & BUG-FIX PLAYBOOK (Synced to Active Engine!)
  // -------------------------------------------------------------------------
  D.vibePlaybook = [
    {
      id: "vp-vertical-slice",
      tag: "START RIGHT",
      title: "Build a 60-Second Vertical Slice First",
      when: "Use on Day 1 so AI doesn't build a bloated, half-broken open world.",
      template: (eng) =>
        `We are building a focused 60-second playable vertical slice in ${eng.name} (${eng.lang}) BEFORE adding extra content.\n\nScope Lock:\n1. Build ONLY one greybox test room, one responsive player controller (with explicit FSM states), one core interactive mechanic/enemy loop, and one clear win/lose reset loop.\n2. Keep every file modular (<250 lines) with decoupled events/signals and zero hardcoded magic numbers.\n3. Do NOT add menus, cosmetics, or extra levels yet—list the exact files you will create first, then implement and tell me how to test the 60-second loop.`
    },
    {
      id: "vp-surgical-fix",
      tag: "BUG FIXING",
      title: "Surgical Bug Fix (Zero Collateral Damage)",
      when: "Use whenever fixing a bug so AI stops accidentally rewriting working features.",
      template: (eng) =>
        `I have a specific bug in my ${eng.name} (${eng.lang}) project: [DESCRIBE EXACT SYMPTOM + STEPS TO REPRODUCE].\n\nStrict Bug-Fix Rules:\n1. FIRST inspect the relevant files and explain the exact root cause and line(s) responsible—do NOT guess or rewrite unrelated files.\n2. Lock scope strictly to the failing module(s); preserve all existing working features (coyote time, audio, camera, UI).\n3. Apply the minimal clean fix, add defensive guards (clamped dt <= 0.05, null checks), and tell me the exact verification steps to prove the bug is gone without regressions.`
    },
    {
      id: "vp-despaghetti",
      tag: "ANTI-SPAGHETTI",
      title: "De-Spaghetti & Refactor Into Clean Modules",
      when: "Use the moment a script passes ~350 lines or flags start fighting each other.",
      template: (eng) =>
        `Audit my bloated [FILE_NAME] script in ${eng.name} (${eng.lang}) and refactor it into clean, decoupled modules WITHOUT changing existing gameplay behavior.\n\nRefactor Rules:\n1. Replace nested boolean state flags with an explicit Finite State Machine (enter/update/exit per state).\n2. Move shared tuning numbers into one clean config table/resource and decouple UI, Audio, and VFX via signals/events.\n3. Propose the exact new file structure first, migrate cleanly in small verifiable steps, and confirm zero broken references or runtime errors.`
    },
    {
      id: "vp-debug-hud",
      tag: "DEBUGGING",
      title: "Add a Toggleable F3 Debug & Hitbox Overlay",
      when: "Use when physics, collisions, AI, or FPS feel mysterious or hard to diagnose.",
      template: (eng) =>
        `Add a dev-only toggleable F3 Debug Overlay to my ${eng.name} (${eng.lang}) project so I can visually inspect invisible systems live.\n\nInclude:\n1. Live FPS + 16.6ms frame-time bar and active entity/draw-call counters.\n2. Visual wireframe hurtboxes (green), active attack hitboxes (red), raycasts, and velocity vectors.\n3. Floating state labels above the player and every NPC showing their current FSM/AI state.\n4. Gate the entire overlay behind a dev flag so it has zero performance cost when toggled off or shipped.`
    },
    {
      id: "vp-perf-audit",
      tag: "60 FPS AUDIT",
      title: "Performance, Draw-Call & Memory-Leak Audit",
      when: "Use when framerate drops, stutters over time, or fans spin up loudly.",
      template: (eng) =>
        `Audit my ${eng.name} (${eng.lang}) project for framerate drops, GC stutters, and memory leaks.\n\nCheck & Fix:\n1. Repeated non-instanced meshes/props that should be GPU-instanced or pooled instead of spawned/destroyed every frame.\n2. Per-frame allocations, unthrottled raycasts (throttle occlusion/pathfinding to 4-10Hz), or leaked event listeners/timers on respawn.\n3. Overly expensive shadow-casting lights, uncompressed textures, or missing LOD/culling settings.\nReport the top 5 bottlenecks ranked by frame-time impact before applying targeted fixes.`
    },
    {
      id: "vp-security-audit",
      tag: "SECURITY & MP",
      title: "Multiplayer Anti-Cheat & Safe-Sharing Audit",
      when: "Use before sharing a build, adding multiplayer, or enabling community mods.",
      template: (eng) =>
        `Run a strict security, anti-cheat, and safety audit on my ${eng.name} (${eng.lang}) project.\n\nVerify & Harden:\n1. Multiplayer Server Authority: ensure NO client-supplied damage, currency, cooldown, or teleport values are trusted—validate and rate-limit every remote event server-side.\n2. Input & Save Safety: validate/clamp every loaded JSON/save/config field against min/max bounds and protect saves with versioned atomic writes.\n3. Modding & Sharing Safety: block path traversal (..), reject arbitrary native binaries/untrusted scripts outside a zero-IO/zero-OS sandbox, and ensure zero telemetry or backdoor vectors.`
    }
  ];

  // -------------------------------------------------------------------------
  // 5. FOUR NEW TROUBLESHOOTING DIAGNOSTICS (14 Total Fixes!)
  // -------------------------------------------------------------------------
  D.troubleshooting.push(
    {
      id: "fix-spaghetti",
      symptom: "Every time AI fixes one feature, two other working features break",
      cause: "Monolithic 1,000-line scripts packed with tangled boolean flags (`isDashing && !isStunned`) and tight cross-script coupling.",
      quickFix: "Split into an explicit Finite State Machine (one file per state), decouple UI/Audio via Signals/Events, clamp `dt <= 0.05`, and lock bug-fix file scope.",
      relatedTerms: ["fsm-modular-architecture", "surgical-bugfix-isolation", "debug-overlay-profiler"],
      imageFix:
        "clean modular node-graph architecture diagram separating isolated glowing state capsules with crisp directional arrows",
      engineFix: {
        roblox: "Refactor the monolithic script into strict-typed (--!strict) Luau State ModuleScripts (Enter/Update/Exit), decouple HUD/Audio via BindableEvents, clamp dt = math.min(dt, 0.05), and add an F3 debug state label.",
        godot: "Split the bloated script into child State nodes under a typed StateMachine, replace direct get_node() HUD calls with typed signals, clamp delta <= 0.05, and lock AI fixes to one script at a time.",
        unreal: "Move tangled Character Blueprint branches into modular StateTree / Gameplay Abilities tagged with GameplayTags, broadcast Multicast Delegates to HUD/Audio, and guard all pointers with IsValid().",
        unity: "Extract monolithic MonoBehaviour logic into small C# IState classes + ScriptableObject Event Channels, clamp deltaTime <= 0.05f, and keep physics strictly inside FixedUpdate.",
        blender: "Encapsulate messy node noodles into clean named Geometry/Shader Node Groups with exposed inputs, separate scene Collections, and keep modifiers non-destructive.",
        threejs: "Split monolithic main.js into ES modules under src/states/ driven by a StateMachine + typed EventBus, clamp dt <= 0.05, and add a toggleable F3 debug overlay."
      }
    },
    {
      id: "fix-camera-ai-clump",
      symptom: "Camera clips through walls & enemies clump into one unfair blob",
      cause: "Stiff parented camera without SphereCast collision, straight-line enemy movement without NavMesh/RVO, and all enemies swinging on the exact same frame.",
      quickFix: "Mount camera on a SphereCast Spring Arm, route NPCs via NavMesh + RVO avoidance, and cap simultaneous attackers using a 1–2 Attack Token Pool.",
      relatedTerms: ["spring-arm-gameplay-camera", "navmesh-local-avoidance", "enemy-ai-attack-tokens"],
      imageFix:
        "clean tactical combat scene with wide readable framing, enemies spaced naturally in a flanking ring, and one telegraphed attacker stepping forward",
      engineFix: {
        roblox: "Use Workspace:Spherecast() (radius 0.5) on a custom Spring-Arm Camera, route NPCs via throttled PathfindingService + separation vector, and gate melee swings through a server AttackTokenManager (max 2 attackers).",
        godot: "Mount Camera3D under SpringArm3D (SphereShape3D), enable NavigationAgent3D RVO avoidance with 0.3s staggered repaths, and gate enemy strikes with a 2-token AttackTokenCoordinator.",
        unreal: "Enable USpringArmComponent Sphere Probe collision, switch AI to Detour Crowd Manager (UCrowdFollowingComponent) on NavMesh, and gate strikes with an AttackToken Subsystem (max 2).",
        unity: "Add CinemachineDeoccluder (SphereCast) to your camera, enable HighQualityObstacleAvoidance on NavMeshAgent with staggered 0.3s repaths, and coordinate strikes via a C# AttackTokenPool.",
        blender: "Keep hallway clearances >= 3.5m and doorways >= 1.6m wide in metric scale so third-person cameras and AI navigation meshes have clean physical room.",
        threejs: "Add a SphereCast SpringArmCamera, steer NPCs on a NavMesh with local separation forces at 4Hz repath, and coordinate group combat with a 2-token AttackTokenPool."
      }
    },
    {
      id: "fix-ui-controls",
      symptom: "UI overlaps on phones/ultrawides & controls break on gamepads",
      cause: "Hardcoded pixel coordinates, no SafeArea padding, raw WASD key checks inside gameplay scripts, and red-vs-green-only team indicators.",
      quickFix: "Wrap HUDs in corner-anchored SafeArea containers, route controls through named Action Maps with 0.15 radial deadzones, and double-encode markers by hue + shape.",
      relatedTerms: ["responsive-hud-safe-margins", "unified-input-abstraction", "colorblind-readable-design", "accessibility-settings-suite"],
      imageFix:
        "sleek corner-anchored game HUD with crisp safe margins, high-contrast colorblind-safe geometric icons, and an unobstructed center viewport",
      engineFix: {
        roblox: "Switch ScreenGui to Scale UDim2 anchors + UIPadding SafeArea, bind Keyboard/Gamepad/Touch via ContextActionService (0.15 radial deadzone), and pair Okabe-Ito colors with distinct shapes + UIStroke.",
        godot: "Set Stretch Mode = canvas_items / expand, wrap HUD in MarginContainer + DisplayServer.get_display_safe_area(), read Input.get_vector() named actions, and double-encode markers by color + shape.",
        unreal: "Nest UMG widgets inside SafeZone + corner anchors, migrate keys to Enhanced Input (Radial DeadZone 0.15) with CommonUI glyph auto-swap, and enable shape+color marker redundancy.",
        unity: "Set CanvasScaler to Scale With Screen Size (1920x1080) inside a Screen.safeArea panel, bind named actions in the New Input System (0.15 radial deadzone), and use Okabe-Ito palettes + distinct icons.",
        blender: "Enable Camera Safe Areas (90% Title Safe) for UI/menu renders and design icon packs with distinct silhouettes covering Keyboard, Xbox, PlayStation, and Touch glyphs.",
        threejs: "Anchor HUD overlays with CSS env(safe-area-inset-*) + 4% safe margins, unify Keyboard/Gamepad (0.15 radial deadzone)/Touch in an InputManager, and pair Okabe-Ito colors with geometric shapes."
      }
    },
    {
      id: "fix-mp-chaos",
      symptom: "Multiplayer feels laggy, gets cheated easily, or breaks on Round 2",
      cause: "Client-trusted damage/currency, no interpolation/prediction buffer, and match rounds hacked with loose flags instead of a clean Server Match FSM + world reset.",
      quickFix: "Enforce Server Authority + rate limits, add client prediction + 100ms interpolation + capped 150ms hit rewind, and drive rounds via a Server Match FSM with deterministic reset.",
      relatedTerms: ["mp-server-authority-pvp", "mp-match-lifecycle-modes", "mp-coop-pve-scaling"],
      imageFix:
        "crisp technical network architecture showing a golden authoritative server shield synchronizing smooth player states across a clean 5-phase match lifecycle",
      engineFix: {
        roblox: "Validate every RemoteEvent input/cooldown/damage strictly on ServerScriptService (never trust client damage!), cap rewind at 150ms, and run rounds through a Server MatchManager FSM with clean MatchFolder reset.",
        godot: "Run authoritative simulation on the server with rate-limited input @rpcs, add local prediction + 100ms remote interpolation, and drive rounds with a synced MatchState FSM rebuilding MatchRoot cleanly each round.",
        unreal: "Keep combat inside Server RPCs / GAS with server validation + 150ms lag compensation, use CharacterMovementComponent prediction, and drive rounds via a replicated EMatchPhase GameState FSM.",
        unity: "Enforce Server-Authoritative health/inventory in Netcode/Mirror/FishNet, send validated input ticks with client prediction + interpolation, and run a NetworkBehaviour MatchPhase FSM with deterministic round cleanup.",
        blender: "Keep PvP character skins aligned to standardized bounding proportions and organize multi-mode arena props in modular mode Collections for clean map resets.",
        threejs: "Move combat, loot, and match state onto a fixed-tick authoritative server validating inputs with 150ms capped rewind, add client prediction + 100ms interpolation, and reset room entities cleanly via a MatchFSM."
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. FOUR NEW ROSETTA STONE ROWS (16 Rows Total!)
  // -------------------------------------------------------------------------
  D.rosettaStone.push(
    {
      concept: "Finite State Machine & Signals",
      termId: "fsm-modular-architecture",
      roblox: "State ModuleScripts (--!strict) + BindableEvent",
      godot: "Child State Nodes + Typed Godot Signals",
      unreal: "StateTree / GAS + Dynamic Multicast Delegates",
      unity: "C# IState Classes + ScriptableObject Event Channels",
      blender: "Named Geometry/Shader Node Groups + Collections",
      threejs: "ES Module StateMachine + Typed EventBus"
    },
    {
      concept: "Spring-Arm Camera & NavMesh",
      termId: "spring-arm-gameplay-camera",
      roblox: "Workspace:Spherecast Camera + PathfindingService",
      godot: "SpringArm3D (Sphere) + NavigationAgent3D (RVO)",
      unreal: "USpringArmComponent + Detour Crowd NavMesh",
      unity: "CinemachineDeoccluder + NavMeshAgent (RVO)",
      blender: "Track-To Pivot Rig + Clean Metric Walkable Proxy",
      threejs: "SphereCast SpringArm + Recast/NavMesh + Boids"
    },
    {
      concept: "Responsive HUD & Unified Input",
      termId: "unified-input-abstraction",
      roblox: "Scale UDim2 SafeArea + ContextActionService",
      godot: "MarginContainer SafeArea + InputMap get_vector()",
      unreal: "UMG SafeZone + Enhanced Input (Radial DeadZone)",
      unity: "CanvasScaler SafeArea + New Input System Actions",
      blender: "Camera Safe Areas (90%) + Multi-Device Icon Sheets",
      threejs: "CSS env(safe-area-inset) + InputManager (KB/Pad/Touch)"
    },
    {
      concept: "Server-Authoritative Multiplayer",
      termId: "mp-server-authority-pvp",
      roblox: "ServerScriptService + Validated RemoteEvents",
      godot: "MultiplayerAPI Authoritative Server + Synchronizer",
      unreal: "Server RPCs + GAS + CharacterMovement Prediction",
      unity: "Netcode/FishNet Server Authority + Client Prediction",
      blender: "Standardized PvP Hit-Volume Proxies + Mode Collections",
      threejs: "Fixed-Tick Auth Server (WS/WebRTC) + Prediction/Interp"
    }
  );

  // -------------------------------------------------------------------------
  // 7. FOUR NEW BUILDER CONFLICT & SYNERGY ADVISOR RULES
  // -------------------------------------------------------------------------
  D.builderRules.push(
    {
      type: "synergy",
      requires: ["mp-pvevp-extraction-loops"],
      missingAny: ["mp-server-authority-pvp"],
      message: "PvEvP Anti-Cheat alert: Extraction modes have high-stakes loot—always pair with Server Authority & Lag Compensation so cheaters can't spoof hits or dupe items.",
      suggestAdd: "mp-server-authority-pvp"
    },
    {
      type: "synergy",
      requires: ["mp-server-authority-pvp"],
      missingAny: ["mp-match-lifecycle-modes"],
      message: "Multiplayer polish tip: Add a Server Match Lifecycle FSM (Lobby → Countdown → Active → Reset) so Round 2 never leaks stale state or timers.",
      suggestAdd: "mp-match-lifecycle-modes"
    },
    {
      type: "synergy",
      requires: ["enemy-ai-attack-tokens"],
      missingAny: ["navmesh-local-avoidance"],
      message: "AI combo tip: Pair Attack Tokens with NavMesh + RVO Local Avoidance so orbiting flankers steer cleanly around obstacles and each other.",
      suggestAdd: "navmesh-local-avoidance"
    },
    {
      type: "synergy",
      requires: ["mp-coop-pve-scaling"],
      missingAny: ["versioned-save-persistence"],
      message: "Co-Op progression tip: Pair Co-Op PvE loot/progression with Versioned Atomic Save Persistence so updates or disconnects never corrupt player gear.",
      suggestAdd: "versioned-save-persistence"
    },
    {
      type: "synergy",
      requires: ["genre-horror-tension"],
      missingAny: ["audio-occlusion-reverb"],
      message: "Horror dread tip: Half of horror atmosphere is sound—pair Horror Lighting & Pacing with Acoustic Wall Occlusion & Reverb so distant threats sound muffled behind doors.",
      suggestAdd: "audio-occlusion-reverb"
    },
    {
      type: "synergy",
      requires: ["genre-fps-gunplay"],
      missingAny: ["camera-shake-trauma"],
      message: "Gunplay feel tip: Pair FPS Viewmodels with Trauma-Based Camera Shake (micro kick per shot, zero motion sickness) to make every weapon feel distinct.",
      suggestAdd: "camera-shake-trauma"
    }
  );

  // -------------------------------------------------------------------------
  // 8. FOUR NEW GENRE ART & TECH BIBLES (10 Total!)
  // -------------------------------------------------------------------------
  D.genreBibles.push(
    {
      id: "bible-pvp-arena",
      label: "Competitive PvP Arena",
      engine: "unreal",
      mode: "agentspec",
      subject: "a high-visibility 5v5 competitive PvP arena shooter with crisp silhouettes, zero-cheat server authority, and rock-solid 120 FPS clarity",
      notes: "Zero visual clutter in combat lanes. Strict 150ms capped lag compensation, colorblind-safe team outlines, clean Lobby->Match->Reset FSM, and unified KB/Gamepad input.",
      terms: ["fsm-modular-architecture", "genre-fps-gunplay", "mp-server-authority-pvp", "mp-match-lifecycle-modes", "responsive-hud-safe-margins", "colorblind-readable-design", "msaa-fxaa"]
    },
    {
      id: "bible-pvevp-extraction",
      label: "PvEvP Extraction Shooter",
      engine: "roblox",
      mode: "agentspec",
      subject: "a tense rain-swept industrial PvEvP extraction zone where squads battle AI guardians and rival players for timed flare extractions",
      notes: "Server-authoritative loot and combat with 2-slot Safe Pocket. Heavy audio occlusion + long-range gunshot alerts draw rival squads naturally.",
      terms: ["mp-pvevp-extraction-loops", "mp-server-authority-pvp", "mp-match-lifecycle-modes", "versioned-save-persistence", "audio-occlusion-reverb", "volumetric-lighting"]
    },
    {
      id: "bible-ps1-horror",
      label: "Retro PS1 Survival Horror",
      engine: "godot",
      mode: "agentspec",
      subject: "an abandoned fog-choked coastal lighthouse explored by flashlight with authentic PS1 low-poly dithering, occluded audio dread, and safe-room pacing",
      notes: "320x240 buffer with toggleable vertex jitter & CRT scanlines. Lagged flashlight cookie beam, muffled distant threats behind locked doors, and warm safe rooms.",
      terms: ["style-retro-ps1-lowpoly", "genre-horror-tension", "audio-occlusion-reverb", "spatial-audio-hrtf", "versioned-save-persistence", "fsm-modular-architecture"]
    },
    {
      id: "bible-hd2d-roguelite",
      label: "HD-2D Pixel Roguelite",
      engine: "unity",
      mode: "agentspec",
      subject: "a crisp HD-2D pixel-art action roguelite with dynamic 3D lantern shadows, deterministic run seeds, readable combat telegraphs, and synergistic relics",
      notes: "Strict 480x270 integer pixel snapping (zero mixels), warm 3D bloom lanterns, Startup->Active->Recovery melee frames, and visible Run Seed in HUD.",
      terms: ["style-pixel-art-hd2d", "genre-rpg-action-combat", "genre-survival-sandbox-roguelite", "hitstop-freeze-frames", "coyote-time-buffering", "fsm-modular-architecture"]
    }
  );

  // -------------------------------------------------------------------------
  // 9. CANONICAL 5-ACT GAME-DEV PRODUCTION ORDER (20 Chapters / 100 Terms)
  // -------------------------------------------------------------------------
  D.stages = [
    {
      id: "stage-1",
      num: "Act I",
      title: "Architecture, Art Styles, Genres & Core Loop",
      when: "Build FIRST: anti-spaghetti foundation, art style, genre loop, game feel & AI"
    },
    {
      id: "stage-2",
      num: "Act II",
      title: "Core Assets, Characters & Surfaces",
      when: "Production rigging, PBR shaders, materials & water"
    },
    {
      id: "stage-3",
      num: "Act III",
      title: "Lighting, Audio, UI & Accessibility",
      when: "Look-dev mood, spatial sound, HUDs & universal controls"
    },
    {
      id: "stage-4",
      num: "Act IV",
      title: "Multiplayer, Netcode & Game Modes",
      when: "PvP, PvE, Co-Op, PvEvP extraction & match lifecycles"
    },
    {
      id: "stage-5",
      num: "Act V",
      title: "Camera Polish, 60 FPS Optimization & Modding",
      when: "Final cinema polish, framerate tuning & safe UGC"
    }
  ];

  const PIPELINE_5ACT = [
    // ACT I
    {
      id: "architecture",
      stageId: "stage-1",
      terms: ["fsm-modular-architecture", "debug-overlay-profiler", "surgical-bugfix-isolation", "versioned-save-persistence"]
    },
    {
      id: "stylization",
      stageId: "stage-1",
      terms: [
        "style-photorealistic-pbr", "style-pixel-art-hd2d", "style-retro-ps1-lowpoly", "style-voxel-handdrawn-noir",
        "cel-shading", "painterly-pbr", "isometric-diorama", "vfx-particles-trails"
      ]
    },
    {
      id: "atmosphere",
      stageId: "stage-1",
      terms: ["leading-lines-scale", "environmental-storytelling", "atmospheric-perspective", "golden-hour"]
    },
    {
      id: "gamefeel",
      stageId: "stage-1",
      terms: ["coyote-time-buffering", "hitstop-freeze-frames", "camera-shake-trauma", "diegetic-ui-telegraphing", "combat-weapon-design"]
    },
    {
      id: "gameplay-ai",
      stageId: "stage-1",
      terms: ["spring-arm-gameplay-camera", "level-metrics-sightlines", "navmesh-local-avoidance", "enemy-ai-attack-tokens"]
    },
    {
      id: "game-genres",
      stageId: "stage-1",
      terms: [
        "genre-fps-gunplay", "genre-boomer-arena-shooters", "mp-tactical-one-life", "genre-hero-shooters",
        "genre-looter-shooter", "genre-battle-royale", "genre-moba-hero-brawler", "genre-narrative-linear-imsim",
        "genre-horror-tension", "genre-rpg-action-combat", "genre-survival-sandbox-roguelite", "genre-open-world",
        "genre-classic-rpg", "genre-platformer-metroidvania", "genre-fighting-games", "genre-flight-aerial",
        "genre-superhero-traversal", "genre-racing-vehicles", "genre-sports-physics-ball", "genre-strategy-rts-td",
        "genre-cozy-farming-sim", "genre-cards-deckbuilder", "genre-stealth-puzzle", "genre-party-physics"
      ]
    },
    {
      id: "progression-rewards",
      stageId: "stage-1",
      terms: [
        "design-onboarding-tutorials", "prog-class-systems-roles", "prog-xp-leveling-curves",
        "prog-unlocks-attachments", "design-quests-markers-journals", "design-inventory-storage-resources",
        "design-economy-crafting-quests"
      ]
    },
    {
      id: "encounters-world",
      stageId: "stage-1",
      terms: [
        "design-boss-encounters-pacing", "design-raids-world-bosses",
        "prog-loot-drops-tables", "prog-player-rewards-cosmetics", "design-easter-eggs-secrets"
      ]
    },
    // ACT II
    {
      id: "animation",
      stageId: "stage-2",
      terms: ["anticipation-followthrough", "blend-trees-root-motion", "inverse-kinematics", "secondary-motion-physics"]
    },
    {
      id: "materials",
      stageId: "stage-2",
      terms: ["pbr-roughness-wear", "subsurface-scattering", "anisotropic-reflections", "iridescence"]
    },
    {
      id: "water",
      stageId: "stage-2",
      terms: ["fresnel-effect", "wet-puddle-reflections", "refraction-foam", "raytraced-reflections"]
    },
    // ACT III
    {
      id: "lighting",
      stageId: "stage-3",
      terms: ["global-illumination", "ibl-hdri", "emissive-neon", "volumetric-lighting"]
    },
    {
      id: "shadows",
      stageId: "stage-3",
      terms: ["ambient-occlusion", "contact-shadows", "chiaroscuro", "caustics"]
    },
    {
      id: "audio",
      stageId: "stage-3",
      terms: ["spatial-audio-hrtf", "audio-occlusion-reverb", "adaptive-dynamic-music", "layered-foley-ducking"]
    },
    {
      id: "ui-ux",
      stageId: "stage-3",
      terms: ["responsive-hud-safe-margins", "unified-input-abstraction", "colorblind-readable-design", "accessibility-settings-suite"]
    },
    // ACT IV
    {
      id: "multiplayer",
      stageId: "stage-4",
      terms: [
        "mp-server-authority-pvp", "mp-coop-pve-scaling", "mp-pvevp-extraction-loops",
        "mp-match-lifecycle-modes", "mp-ranked-mmr-rewards", "mp-social-hubs-friends",
        "mp-community-seasonal-events", "mp-updates-patches-dlc"
      ]
    },
    // ACT V
    {
      id: "camera",
      stageId: "stage-5",
      terms: ["aces-color-grading", "shallow-dof-bokeh", "bloom-halation", "anamorphic-flare"]
    },
    {
      id: "antialiasing",
      stageId: "stage-5",
      terms: ["mipmapping-anisotropic", "msaa-fxaa", "taa-ghosting", "dlss-fsr-upscaling"]
    },
    {
      id: "performance",
      stageId: "stage-5",
      terms: ["gpu-instancing", "lod-impostors", "occlusion-culling", "texture-atlasing"]
    },
    {
      id: "modding",
      stageId: "stage-5",
      terms: ["data-driven-mod-overrides", "runtime-asset-injection", "sandboxed-mod-scripting", "workshop-packaging-verification"]
    }
  ];

  const chById = new Map(D.chapters.map((c) => [c.id, c]));
  const tById = new Map(D.terms.map((t) => [t.id, t]));
  const stageById = new Map(D.stages.map((s) => [s.id, s]));

  const orderedChapters = [];
  const orderedTerms = [];
  let termIdx = 1;

  PIPELINE_5ACT.forEach((spec, cIdx) => {
    const ch = chById.get(spec.id);
    if (!ch) return;
    const startN = termIdx;
    const stage = stageById.get(spec.stageId);

    spec.terms.forEach((tid) => {
      const t = tById.get(tid);
      if (!t) return;
      t.num = String(termIdx).padStart(2, "0");
      orderedTerms.push(t);
      termIdx++;
    });

    const endN = termIdx - 1;
    ch.num = String(cIdx + 1).padStart(2, "0");
    ch.range = `${String(startN).padStart(2, "0")}–${String(endN).padStart(2, "0")}`;
    ch.stageId = spec.stageId;
    ch.stageBadge = stage ? `${stage.num} · ${stage.when}` : "";
    orderedChapters.push(ch);
  });

  D.chapters = orderedChapters;
  D.terms = orderedTerms;

  // -------------------------------------------------------------------------
  // 10. SERIES-WIDE "PAIRS WELL WITH" CURATED SYNERGY MAP (All 80 Terms)
  // -------------------------------------------------------------------------
  const PAIRS_WITH = {
    // Act I — Architecture
    "fsm-modular-architecture": ["debug-overlay-profiler", "surgical-bugfix-isolation", "mp-match-lifecycle-modes"],
    "debug-overlay-profiler": ["fsm-modular-architecture", "surgical-bugfix-isolation", "enemy-ai-attack-tokens"],
    "surgical-bugfix-isolation": ["fsm-modular-architecture", "debug-overlay-profiler", "versioned-save-persistence"],
    "versioned-save-persistence": ["data-driven-mod-overrides", "mp-coop-pve-scaling", "genre-classic-rpg"],
    // Act I — Game Art Styles, Stylization & VFX
    "style-photorealistic-pbr": ["pbr-roughness-wear", "aces-color-grading", "global-illumination"],
    "style-pixel-art-hd2d": ["shallow-dof-bokeh", "bloom-halation", "genre-platformer-metroidvania"],
    "style-retro-ps1-lowpoly": ["genre-horror-tension", "atmospheric-perspective", "audio-occlusion-reverb"],
    "style-voxel-handdrawn-noir": ["chiaroscuro", "ambient-occlusion", "cel-shading"],
    "cel-shading": ["style-voxel-handdrawn-noir", "vfx-particles-trails", "genre-rpg-action-combat"],
    "painterly-pbr": ["pbr-roughness-wear", "golden-hour", "environmental-storytelling"],
    "isometric-diorama": ["shallow-dof-bokeh", "ambient-occlusion", "genre-survival-sandbox-roguelite"],
    "vfx-particles-trails": ["hitstop-freeze-frames", "bloom-halation", "diegetic-ui-telegraphing"],
    // Act I — Atmosphere
    "leading-lines-scale": ["level-metrics-sightlines", "genre-open-world", "atmospheric-perspective"],
    "environmental-storytelling": ["pbr-roughness-wear", "painterly-pbr", "genre-horror-tension"],
    "atmospheric-perspective": ["volumetric-lighting", "genre-open-world", "lod-impostors"],
    "golden-hour": ["volumetric-lighting", "aces-color-grading", "ibl-hdri"],
    // Act I — Game Feel
    "coyote-time-buffering": ["genre-platformer-metroidvania", "unified-input-abstraction", "anticipation-followthrough"],
    "hitstop-freeze-frames": ["camera-shake-trauma", "genre-rpg-action-combat", "layered-foley-ducking"],
    "camera-shake-trauma": ["hitstop-freeze-frames", "genre-fps-gunplay", "accessibility-settings-suite"],
    "diegetic-ui-telegraphing": ["enemy-ai-attack-tokens", "genre-rpg-action-combat", "colorblind-readable-design"],
    // Act I — Gameplay Cameras & AI
    "spring-arm-gameplay-camera": ["level-metrics-sightlines", "genre-rpg-action-combat", "genre-open-world"],
    "level-metrics-sightlines": ["leading-lines-scale", "spring-arm-gameplay-camera", "navmesh-local-avoidance"],
    "navmesh-local-avoidance": ["enemy-ai-attack-tokens", "level-metrics-sightlines", "mp-coop-pve-scaling"],
    "enemy-ai-attack-tokens": ["navmesh-local-avoidance", "diegetic-ui-telegraphing", "genre-rpg-action-combat"],
    // Act I — Game Genres & Core Archetypes
    "genre-fps-gunplay": ["combat-weapon-design", "camera-shake-trauma", "mp-server-authority-pvp"],
    "genre-horror-tension": ["audio-occlusion-reverb", "style-retro-ps1-lowpoly", "volumetric-lighting"],
    "genre-rpg-action-combat": ["combat-weapon-design", "hitstop-freeze-frames", "enemy-ai-attack-tokens"],
    "genre-survival-sandbox-roguelite": ["data-driven-mod-overrides", "gpu-instancing", "versioned-save-persistence"],
    "genre-battle-royale": ["mp-server-authority-pvp", "mp-match-lifecycle-modes", "lod-impostors"],
    "genre-open-world": ["lod-impostors", "occlusion-culling", "atmospheric-perspective"],
    "genre-classic-rpg": ["versioned-save-persistence", "data-driven-mod-overrides", "adaptive-dynamic-music"],
    "genre-platformer-metroidvania": ["coyote-time-buffering", "style-pixel-art-hd2d", "level-metrics-sightlines"],
    // Act I — Weapon Craft, Fighting, Flight & Superhero Action
    "combat-weapon-design": ["hitstop-freeze-frames", "layered-foley-ducking", "genre-fps-gunplay"],
    "genre-fighting-games": ["hitstop-freeze-frames", "anticipation-followthrough", "mp-server-authority-pvp"],
    "genre-flight-aerial": ["camera-shake-trauma", "atmospheric-perspective", "accessibility-settings-suite"],
    "genre-superhero-traversal": ["secondary-motion-physics", "genre-open-world", "hitstop-freeze-frames"],
    "genre-racing-vehicles": ["camera-shake-trauma", "layered-foley-ducking", "mp-match-lifecycle-modes"],
    "genre-strategy-rts-td": ["gpu-instancing", "navmesh-local-avoidance", "responsive-hud-safe-margins"],
    "genre-cozy-farming-sim": ["golden-hour", "versioned-save-persistence", "painterly-pbr"],
    "genre-cards-deckbuilder": ["fsm-modular-architecture", "genre-survival-sandbox-roguelite", "diegetic-ui-telegraphing"],
    "genre-stealth-puzzle": ["audio-occlusion-reverb", "chiaroscuro", "level-metrics-sightlines"],
    "genre-party-physics": ["mp-match-lifecycle-modes", "camera-shake-trauma", "prog-player-rewards-cosmetics"],
    "genre-looter-shooter": ["prog-loot-drops-tables", "prog-unlocks-attachments", "combat-weapon-design"],
    "genre-moba-hero-brawler": ["genre-hero-shooters", "mp-server-authority-pvp", "colorblind-readable-design"],
    "genre-hero-shooters": ["prog-class-systems-roles", "mp-server-authority-pvp", "colorblind-readable-design"],
    "genre-boomer-arena-shooters": ["genre-fps-gunplay", "combat-weapon-design", "hitstop-freeze-frames"],
    "genre-narrative-linear-imsim": ["environmental-storytelling", "design-onboarding-tutorials", "genre-stealth-puzzle"],
    "genre-sports-physics-ball": ["camera-shake-trauma", "mp-match-lifecycle-modes", "genre-racing-vehicles"],
    // Act I — Progression, Classes, Loot, Unlocks & Player-First Rewards
    "prog-class-systems-roles": ["prog-xp-leveling-curves", "design-raids-world-bosses", "fsm-modular-architecture"],
    "prog-xp-leveling-curves": ["prog-class-systems-roles", "prog-unlocks-attachments", "versioned-save-persistence"],
    "prog-loot-drops-tables": ["genre-looter-shooter", "prog-player-rewards-cosmetics", "data-driven-mod-overrides"],
    "prog-unlocks-attachments": ["combat-weapon-design", "prog-xp-leveling-curves", "genre-looter-shooter"],
    "prog-player-rewards-cosmetics": ["prog-loot-drops-tables", "design-raids-world-bosses", "versioned-save-persistence"],
    // Act I — Onboarding, Bosses, Raids & Living Economies
    "design-onboarding-tutorials": ["level-metrics-sightlines", "design-quests-markers-journals", "accessibility-settings-suite"],
    "design-boss-encounters-pacing": ["genre-rpg-action-combat", "adaptive-dynamic-music", "diegetic-ui-telegraphing"],
    "design-raids-world-bosses": ["mp-coop-pve-scaling", "mp-match-lifecycle-modes", "prog-loot-drops-tables"],
    "design-quests-markers-journals": ["genre-open-world", "design-inventory-storage-resources", "versioned-save-persistence"],
    "design-inventory-storage-resources": ["design-economy-crafting-quests", "prog-loot-drops-tables", "versioned-save-persistence"],
    "design-economy-crafting-quests": ["design-inventory-storage-resources", "design-quests-markers-journals", "prog-loot-drops-tables"],
    "design-easter-eggs-secrets": ["environmental-storytelling", "prog-player-rewards-cosmetics", "design-boss-encounters-pacing"],
    // Act II — Animation
    "anticipation-followthrough": ["hitstop-freeze-frames", "genre-rpg-action-combat", "blend-trees-root-motion"],
    "blend-trees-root-motion": ["inverse-kinematics", "fsm-modular-architecture", "anticipation-followthrough"],
    "inverse-kinematics": ["blend-trees-root-motion", "contact-shadows", "secondary-motion-physics"],
    "secondary-motion-physics": ["inverse-kinematics", "anticipation-followthrough", "cel-shading"],
    // Act II — Materials
    "pbr-roughness-wear": ["style-photorealistic-pbr", "ambient-occlusion", "texture-atlasing"],
    "subsurface-scattering": ["golden-hour", "ibl-hdri", "style-photorealistic-pbr"],
    "anisotropic-reflections": ["pbr-roughness-wear", "ibl-hdri", "fresnel-effect"],
    "iridescence": ["fresnel-effect", "emissive-neon", "vfx-particles-trails"],
    // Act II — Water
    "fresnel-effect": ["wet-puddle-reflections", "refraction-foam", "iridescence"],
    "wet-puddle-reflections": ["fresnel-effect", "emissive-neon", "raytraced-reflections"],
    "refraction-foam": ["caustics", "fresnel-effect", "wet-puddle-reflections"],
    "raytraced-reflections": ["wet-puddle-reflections", "dlss-fsr-upscaling", "global-illumination"],
    // Act III — Lighting
    "global-illumination": ["ibl-hdri", "ambient-occlusion", "style-photorealistic-pbr"],
    "ibl-hdri": ["global-illumination", "golden-hour", "pbr-roughness-wear"],
    "emissive-neon": ["bloom-halation", "wet-puddle-reflections", "anamorphic-flare"],
    "volumetric-lighting": ["genre-horror-tension", "atmospheric-perspective", "chiaroscuro"],
    // Act III — Shadows
    "ambient-occlusion": ["contact-shadows", "global-illumination", "pbr-roughness-wear"],
    "contact-shadows": ["ambient-occlusion", "inverse-kinematics", "style-photorealistic-pbr"],
    "chiaroscuro": ["genre-horror-tension", "style-voxel-handdrawn-noir", "volumetric-lighting"],
    "caustics": ["refraction-foam", "volumetric-lighting", "global-illumination"],
    // Act III — Audio
    "spatial-audio-hrtf": ["audio-occlusion-reverb", "genre-horror-tension", "genre-fps-gunplay"],
    "audio-occlusion-reverb": ["spatial-audio-hrtf", "genre-horror-tension", "mp-pvevp-extraction-loops"],
    "adaptive-dynamic-music": ["layered-foley-ducking", "genre-classic-rpg", "mp-match-lifecycle-modes"],
    "layered-foley-ducking": ["hitstop-freeze-frames", "spatial-audio-hrtf", "adaptive-dynamic-music"],
    // Act III — UI & Accessibility
    "responsive-hud-safe-margins": ["unified-input-abstraction", "colorblind-readable-design", "accessibility-settings-suite"],
    "unified-input-abstraction": ["responsive-hud-safe-margins", "coyote-time-buffering", "accessibility-settings-suite"],
    "colorblind-readable-design": ["diegetic-ui-telegraphing", "accessibility-settings-suite", "mp-server-authority-pvp"],
    "accessibility-settings-suite": ["colorblind-readable-design", "camera-shake-trauma", "responsive-hud-safe-margins"],
    // Act IV — Multiplayer
    "mp-server-authority-pvp": ["mp-match-lifecycle-modes", "genre-fps-gunplay", "genre-battle-royale"],
    "mp-coop-pve-scaling": ["navmesh-local-avoidance", "versioned-save-persistence", "mp-match-lifecycle-modes"],
    "mp-pvevp-extraction-loops": ["mp-server-authority-pvp", "audio-occlusion-reverb", "genre-battle-royale"],
    "mp-match-lifecycle-modes": ["fsm-modular-architecture", "mp-server-authority-pvp", "mp-ranked-mmr-rewards"],
    "mp-ranked-mmr-rewards": ["mp-server-authority-pvp", "mp-tactical-one-life", "prog-player-rewards-cosmetics"],
    "mp-social-hubs-friends": ["mp-coop-pve-scaling", "mp-community-seasonal-events", "prog-player-rewards-cosmetics"],
    "mp-community-seasonal-events": ["mp-social-hubs-friends", "mp-updates-patches-dlc", "prog-player-rewards-cosmetics"],
    "mp-updates-patches-dlc": ["versioned-save-persistence", "data-driven-mod-overrides", "mp-community-seasonal-events"],
    "mp-tactical-one-life": ["mp-server-authority-pvp", "genre-fps-gunplay", "mp-ranked-mmr-rewards"],
    // Act V — Camera & Post
    "aces-color-grading": ["style-photorealistic-pbr", "bloom-halation", "golden-hour"],
    "shallow-dof-bokeh": ["isometric-diorama", "style-pixel-art-hd2d", "anamorphic-flare"],
    "bloom-halation": ["emissive-neon", "aces-color-grading", "vfx-particles-trails"],
    "anamorphic-flare": ["bloom-halation", "emissive-neon", "shallow-dof-bokeh"],
    // Act V — Anti-Aliasing
    "mipmapping-anisotropic": ["texture-atlasing", "pbr-roughness-wear", "lod-impostors"],
    "msaa-fxaa": ["taa-ghosting", "style-pixel-art-hd2d", "mp-server-authority-pvp"],
    "taa-ghosting": ["dlss-fsr-upscaling", "msaa-fxaa", "genre-fps-gunplay"],
    "dlss-fsr-upscaling": ["raytraced-reflections", "taa-ghosting", "lod-impostors"],
    // Act V — Performance
    "gpu-instancing": ["lod-impostors", "occlusion-culling", "genre-survival-sandbox-roguelite"],
    "lod-impostors": ["gpu-instancing", "genre-open-world", "genre-battle-royale"],
    "occlusion-culling": ["genre-open-world", "gpu-instancing", "audio-occlusion-reverb"],
    "texture-atlasing": ["mipmapping-anisotropic", "gpu-instancing", "pbr-roughness-wear"],
    // Act V — Modding
    "data-driven-mod-overrides": ["runtime-asset-injection", "sandboxed-mod-scripting", "genre-survival-sandbox-roguelite"],
    "runtime-asset-injection": ["data-driven-mod-overrides", "workshop-packaging-verification", "texture-atlasing"],
    "sandboxed-mod-scripting": ["data-driven-mod-overrides", "workshop-packaging-verification", "fsm-modular-architecture"],
    "workshop-packaging-verification": ["sandboxed-mod-scripting", "runtime-asset-injection", "data-driven-mod-overrides"]
  };

  D.terms.forEach((t) => {
    t.pairsWith = (PAIRS_WITH[t.id] || []).filter((pid) => tById.has(pid));
  });
})();
