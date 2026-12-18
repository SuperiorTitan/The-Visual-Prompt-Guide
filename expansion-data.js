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

  D.meta.subtitle = "68 game-dev, visual & multiplayer prompts—built to copy, paste, and ship.";
  D.meta.edition = "Complete 17-Chapter · 6-Engine Edition";

  // -------------------------------------------------------------------------
  // 1. FOUR NEW CHAPTERS
  // -------------------------------------------------------------------------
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
      id: "ui-ux",
      title: "Game UI, Controls & Accessibility",
      summary: "Multi-screen safe-margin HUDs, keyboard/gamepad/touch input parity, colorblind clarity, and accessibility suites."
    },
    {
      id: "multiplayer",
      title: "Multiplayer, Netcode & Game Modes (PvP / PvE / Co-Op / PvEvP)",
      summary: "Server authority & lag compensation, Co-Op scaling/revives, PvEvP extraction tension, and clean match lifecycles."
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
      message: "Multiplayer polish tip: Add a Server Match Lifecycle FSM (Lobby -> Countdown -> Active -> Reset) so Round 2 never leaks stale state or timers.",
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
    }
  );

  // -------------------------------------------------------------------------
  // 8. TWO NEW GENRE ART & TECH BIBLES (8 Total!)
  // -------------------------------------------------------------------------
  D.genreBibles.push(
    {
      id: "bible-pvp-arena",
      label: "Competitive PvP Arena",
      engine: "unreal",
      mode: "agentspec",
      subject: "a high-visibility 5v5 competitive PvP arena shooter with crisp silhouettes, zero-cheat server authority, and rock-solid 120 FPS clarity",
      notes: "Zero visual clutter in combat lanes. Strict 150ms capped lag compensation, colorblind-safe team outlines, clean Lobby->Match->Reset FSM, and unified KB/Gamepad input.",
      terms: ["fsm-modular-architecture", "mp-server-authority-pvp", "mp-match-lifecycle-modes", "responsive-hud-safe-margins", "colorblind-readable-design", "msaa-fxaa"]
    },
    {
      id: "bible-pvevp-extraction",
      label: "PvEvP Extraction Shooter",
      engine: "roblox",
      mode: "agentspec",
      subject: "a tense rain-swept industrial PvEvP extraction zone where squads battle AI guardians and rival players for timed flare extractions",
      notes: "Server-authoritative loot and combat with 2-slot Safe Pocket. Heavy audio occlusion + long-range gunshot alerts draw rival squads naturally.",
      terms: ["mp-pvevp-extraction-loops", "mp-server-authority-pvp", "mp-match-lifecycle-modes", "versioned-save-persistence", "audio-occlusion-reverb", "volumetric-lighting"]
    }
  );

  // -------------------------------------------------------------------------
  // 9. CANONICAL 5-ACT GAME-DEV PRODUCTION ORDER (17 Chapters / 68 Terms)
  // -------------------------------------------------------------------------
  D.stages = [
    {
      id: "stage-1",
      num: "Act I",
      title: "Architecture, Vision & Core Playable Loop",
      when: "Build FIRST: anti-spaghetti foundation, art target, game feel & AI"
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
      terms: ["cel-shading", "painterly-pbr", "isometric-diorama", "vfx-particles-trails"]
    },
    {
      id: "atmosphere",
      stageId: "stage-1",
      terms: ["leading-lines-scale", "environmental-storytelling", "atmospheric-perspective", "golden-hour"]
    },
    {
      id: "gamefeel",
      stageId: "stage-1",
      terms: ["coyote-time-buffering", "hitstop-freeze-frames", "camera-shake-trauma", "diegetic-ui-telegraphing"]
    },
    {
      id: "gameplay-ai",
      stageId: "stage-1",
      terms: ["spring-arm-gameplay-camera", "level-metrics-sightlines", "navmesh-local-avoidance", "enemy-ai-attack-tokens"]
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
      terms: ["mp-server-authority-pvp", "mp-coop-pve-scaling", "mp-pvevp-extraction-loops", "mp-match-lifecycle-modes"]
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
})();
