// The Visual Prompt Guide — Chapter 13 (Modding & Safe Extensibility),
// 6-Engine Rosetta Stone, Builder Conflict/Synergy Advisor & Genre Art/Tech Bibles

(function () {
  const D = window.GUIDE_DATA;
  const EP = window.ENGINE_PROMPTS || (window.ENGINE_PROMPTS = {});
  if (!D) return;

  // Update metadata & Act IV title to encompass Modding & Safe Extensibility
  D.meta.subtitle = "52 essential visual, game-dev & modding terms + 3 controlled comparisons";
  D.meta.edition = "Complete 13-Chapter · 6-Engine + Modding Edition";

  const stage4 = (D.stages || []).find((s) => s.id === "stage-4");
  if (stage4) {
    stage4.title = "Camera Polish, Optimization & Modding";
    stage4.when = "Final polish, 60 FPS optimization & safe UGC";
  }

  // -------------------------------------------------------------------------
  // 1. CHAPTER 13: MODDING, UGC & SAFE EXTENSIBILITY (Terms 49–52)
  // -------------------------------------------------------------------------
  D.chapters.push({
    id: "modding",
    num: "13",
    title: "Modding, UGC & Safe Extensibility",
    range: "49–52",
    stageId: "stage-4",
    stageBadge: stage4 ? `${stage4.num} · ${stage4.when}` : "Act IV · Ship & Modding",
    summary: "Data-driven overrides, runtime asset hot-swapping, sandboxed script APIs, and tamper-safe Workshop packaging."
  });

  const moddingTerms = [
    {
      id: "data-driven-mod-overrides",
      num: "49",
      chapterId: "modding",
      categoryTag: "MODDING & ARCHITECTURE",
      title: "Data-Driven Configs & Load-Order Overrides",
      visualId: "term_49_data_driven",
      image: "images/term_49_data_driven.jpg",
      gpuCost: "Zero GPU · Startup Parse",
      tldr: "Keep item stats, recipes, enemy tables, and tuning in external JSON/TOML/YAML manifests layered by deterministic load order so players can mod your game without recompiling.",
      inDepth:
        "Hard-coding weapon damage, loot drops, or biome rules inside compiled code makes modding fragile and forces players to patch binaries. Instead, treat your base game itself as **Mod #0 (`core`)** loaded from human-readable JSON/TOML files validated against a strict JSON Schema.\n\nCommunity mods sit in a `/mods/<mod_id>/` folder with a `manifest.json` declaring `id`, `version`, `minGameVersion`, and `dependencies`. At startup, your loader resolves load order deterministically and **deep-merges only the keys a mod overrides** (`patch` semantics) rather than replacing whole files—allowing two unrelated mods to coexist cleanly without overwriting each other.",
      photoCue: "Stacked isometric configuration slabs rising from Base Core through Mod A and Mod B patches to the final merged runtime state.",
      proTip: "Validate every incoming JSON/YAML field with strict min/max clamps and schema checks before applying it—never trust raw user numbers (`health: -99999` or `NaN`) inside combat math.",
      trySnippet: "data-driven JSON registry with schema validation and deterministic mod load-order deep-merge overrides",
      imagePrompt:
        "Clean isometric technical diorama showing glowing stacked translucent glass layers representing base game data and modular community override patches merging along a golden vertical beam, deep slate studio backdrop, crisp editorial lighting",
      gameDevPrompt:
        "Refactor hardcoded stats into a data-driven JSON registry where base game data loads first as core, followed by validated /mods/*/manifest.json overrides using deterministic load-order sorting and non-destructive key-level deep merging.",
      builderTokenImage: "modular layered data-architecture visualization with glowing override layers",
      builderTokenGame: "Data-Driven JSON Mod Registry with schema validation and deterministic load-order deep-merge overrides"
    },
    {
      id: "runtime-asset-injection",
      num: "50",
      chapterId: "modding",
      categoryTag: "MODDING & PIPELINES",
      title: "Runtime Asset Injection & Hot-Swapping",
      visualId: "term_50_asset_injection",
      image: "images/term_50_asset_injection.jpg",
      gpuCost: "Low · Validated Load",
      tldr: "Load community .glb meshes, .png textures, and .ogg audio cleanly at runtime through a virtual asset table—enforcing path safety, polygon/VRAM caps, and instant fallback meshes.",
      inDepth:
        "The moment players can swap a sword mesh, character skin, or custom sound pack just by dropping `.glb`, `.png`, and `.ogg` files into a mod folder, your game's lifespan multiplies. Route every asset request through a central **Virtual File System (VFS) Asset Registry** that maps logical IDs (like `weapons/iron_sword`) to the highest-priority enabled mod.\n\nTo keep community assets from crashing players' GPUs or escaping directories, strictly canonicalize every relative path inside the mod root (blocking `..` traversal), enforce sane caps (max texture resolution, max triangle count, decoded audio length), and fall back gracefully to the core asset with a clear console warning whenever a mod file is corrupt.",
      photoCue: "A greybox base wireframe mesh transitioning seamlessly across a glowing scanline into a hot-swapped custom PBR modded asset.",
      proTip: "Never let a single broken mod texture crash the whole game—catch load failures per asset, log the exact mod ID and filename, and display the fallback core asset cleanly.",
      trySnippet: "runtime glTF/PNG/OGG mod asset loader with VFS ID overrides, triangle/VRAM budgets, and safe fallback",
      imagePrompt:
        "3D technical render of a sphere splitting seamlessly along a luminous cyan scanline from a clean wireframe greybox mesh on the left into an intricate custom emerald-and-gold PBR modded asset on the right, dark studio grid floor",
      gameDevPrompt:
        "Build a VFS Asset Registry that loads external mod .glb meshes, .png textures, and .ogg audio at runtime by logical ID override, enforcing strict canonical path checks inside the mod directory, max triangle/texture limits, and automatic core-asset fallback.",
      builderTokenImage: "wireframe-to-textured runtime asset hot-swap scanline reveal",
      builderTokenGame: "Safe Runtime Asset Injection VFS (.glb/.png/.ogg) with path validation, VRAM/poly caps, and fallback"
    },
    {
      id: "sandboxed-mod-scripting",
      num: "51",
      chapterId: "modding",
      categoryTag: "MODDING & SECURITY",
      title: "Sandboxed Mod Scripting & Safe Hook APIs",
      visualId: "term_51_mod_sandbox",
      image: "images/term_51_mod_sandbox.jpg",
      gpuCost: "Low · CPU Budgeted",
      tldr: "Run community gameplay scripts inside a stripped-down sandbox VM with whitelisted event hooks and instruction limits—zero filesystem, shell, or network access so mods can never backdoor players.",
      inDepth:
        "Arbitrary native code (like raw `.dll` injection or unrestricted Python/C# `System.IO` / `Process.Start`) turns community mods into a serious **malware and backdoor risk**. The proven architecture for safe game modding—used by Factorio, Roblox, and modern indie engines—is a **capability-based sandbox** (such as Luau, stripped Lua, or WebAssembly/WASI with zero host capabilities).\n\nStrip `os`, `io`, `debug`, `loadfile`, raw sockets, and reflection completely. Expose only narrow, read/write-controlled gameplay hooks (`onMatchStart`, `onEntityDamaged`, `registerItem`) and attach a **per-frame instruction/CPU quota** so an infinite `while true` loop kills the misbehaving mod cleanly instead of freezing the player's machine.",
      photoCue: "A glowing emerald-and-gold hexagonal containment shield protecting whitelisted gameplay event nodes while blocking red external OS/network vectors.",
      proTip: "Default-deny every host API. If a mod genuinely needs persistence, give it a tiny scoped key-value store (`modStorage.set(key, value)`, max 64 KB) rather than raw disk paths.",
      trySnippet: "sandboxed Luau/WASM mod scripting VM with whitelisted event hooks, zero OS/IO/network APIs, and per-tick CPU budget",
      imagePrompt:
        "Minimalist dark architectural diagram of a glowing emerald hexagonal containment shield surrounding three golden core event nodes while deflecting crimson perimeter rays outside the vault barrier, crisp studio lighting",
      gameDevPrompt:
        "Implement a capability-sandboxed mod scripting runtime (Luau / stripped Lua / WASM) that removes all OS, filesystem, shell, and network APIs, exposes only whitelisted gameplay event hooks, and enforces a strict per-frame instruction budget to prevent infinite loops or backdoors.",
      builderTokenImage: "luminous containment shield protecting modular event nodes",
      builderTokenGame: "Capability-Sandboxed Mod Scripting VM with whitelisted hooks, zero IO/OS/network access, and CPU budgets"
    },
    {
      id: "workshop-packaging-verification",
      num: "52",
      chapterId: "modding",
      categoryTag: "MODDING & DISTRIBUTION",
      title: "Mod Kits, Workshop Packaging & Checksums",
      visualId: "term_52_workshop_pack",
      image: "images/term_52_workshop_pack.jpg",
      gpuCost: "Zero Runtime Cost",
      tldr: "Ship a clean Creator Mod Kit with UV/rig templates, one-click zip/pak validation, semantic version manifests, and SHA-256 checksums so mods install safely across Steam Workshop, mod.io, or direct downloads.",
      inDepth:
        "Even the best modding API sits unused if creators have to guess your character scale, skeleton bone names, PBR channel packing (`R=AO, G=Roughness, B=Metallic`), or folder structure. Ship a lightweight **Creator Starter Kit** containing one sample weapon/prop `.blend` template, one working example mod, and a one-command **Validator / Packager**.\n\nBefore uploading to Steam Workshop, mod.io, or sharing a standalone bundle, the packager verifies the `manifest.json` schema, rejects forbidden executable binaries (`.exe`, `.dll`, `.bat`, `.ps1`, `.sh`), and writes a `SHA256SUMS` integrity manifest so players and servers can verify every file is 100% authentic and untampered.",
      photoCue: "A beveled dark-emerald and gold-banded Workshop package crate illuminated by a verified teal integrity checksum ring.",
      proTip: "Publish a clear 1-page Creator Spec listing your exact unit scale (1 unit = 1 meter), forward axis (`-Z` vs `+X`), ORM texture channels, and allowed file extensions.",
      trySnippet: "mod packager with manifest schema validation, forbidden binary blocker, Creator .blend template, and SHA-256 verification",
      imagePrompt:
        "Studio product render of a sleek beveled dark-emerald modular crate bound with brushed gold seal bands and a glowing teal holographic verification ring, minimalist charcoal backdrop, soft studio lighting",
      gameDevPrompt:
        "Create a mod packaging and verification pipeline with a versioned manifest.json schema, strict extension allowlist (blocking executables/scripts outside sandbox), sample Creator Mod Kit templates, and SHA-256 integrity checksum generation and verification.",
      builderTokenImage: "precision sealed modular crate with holographic integrity verification ring",
      builderTokenGame: "Workshop Mod Packager & Creator Kit with extension allowlist, manifest validation, and SHA-256 integrity checks"
    }
  ];

  moddingTerms.forEach((t) => D.terms.push(t));

  // Native 6-Engine Copy-Paste Prompts for Terms 49–52
  EP["data-driven-mod-overrides"] = {
    roblox:
      "In Roblox Studio, store item, enemy, and recipe configs as frozen ModuleScript data tables in ReplicatedStorage/CoreData, and build a ModRegistry that deep-merges optional UGC/community override ModuleScripts (or validated JSON Attribute configs) in deterministic priority order while clamping every numeric stat to safe server-validated min/max bounds.",
    godot:
      "In Godot 4, load core game definitions from res://data/*.json first, then scan user://mods/*/manifest.json sorted by declared load_order and dependencies; validate every entry against a typed GDScript schema validator and apply non-destructive key-level dictionary deep merges so multiple mods patch stats cleanly without colliding.",
    unreal:
      "In Unreal Engine 5, drive items and balance from DataTables and Primary Data Assets via the Asset Manager, allowing modular Game Feature Plugins (.pak mounts) to register DataTable override rows and GameplayTag patches in deterministic mount priority order with strict range clamping on load.",
    unity:
      "In Unity, load base ScriptableObject/JSON definitions from StreamingAssets/Core first, then enumerate validated mod manifests in Application.persistentDataPath/Mods ordered by topological dependency sort, deep-merging JSON overrides via Newtonsoft.Json / System.Text.Json with strict min/max clamping before hydrating runtime registries.",
    blender:
      "In Blender, structure modular kitbash & asset-pack libraries with a clean JSON metadata manifest (declaring scale, material slots, Asset Browser catalog UUIDs, and variant overrides) so a lightweight bpy loader can batch-swap props, palettes, and wear presets non-destructively across scenes.",
    threejs:
      "In Three.js, separate all scene, prop, and gameplay parameters into clean JSON registries loaded via fetch(), then merge optional user mod manifest JSON files in deterministic load order using a prototype-pollution-safe deepMerge() (explicitly blocking __proto__, constructor, and prototype keys) with strict numeric schema clamping."
  };

  EP["runtime-asset-injection"] = {
    roblox:
      "In Roblox Studio, route swappable character gear, skins, and sounds through a server-validated AssetRegistry that accepts only verified Roblox AssetIds / InsertService / ContentProvider preloads checked against MarketplaceService type rules, falling back cleanly to default core MeshParts and SoundIds if any user-supplied asset fails moderation or load.",
    godot:
      "In Godot 4, build a VFS AssetRegistry that checks enabled user://mods/<id>/assets/ folders before falling back to res://; load runtime .glb meshes via GLTFDocument.append_from_file(), .png textures via Image.load_from_file() + ImageTexture.create_from_image(), and .ogg via AudioStreamOggVorbis.load_from_file(), enforcing canonical path containment plus max texture size (2048px) and triangle caps.",
    unreal:
      "In Unreal Engine 5, mount signed user .pak / Game Feature Plugin archives via FPakPlatformFile through a virtual mount point, or import safe runtime glTF assets using glTFRuntime with strict bounds on texture dimensions, vertex counts, and automatic fallback to core UStaticMesh / UTexture2D assets on validation failure.",
    unity:
      "In Unity, resolve logical asset IDs through a Virtual Asset Registry (Addressables Mod Catalogs or runtime glTFast + UnityWebRequestTexture / AudioClip loaders) strictly canonicalized inside persistentDataPath/Mods, enforcing max 2048px textures, mesh vertex budgets, and clean try/catch fallback to core assets.",
    blender:
      "In Blender, standardize community asset drop-ins by exporting clean glTF 2.0 (.glb) files with applied scale (1 unit = 1m), -Z forward / +Y up orientation, single UV0 map, packed ORM textures, and centered origin pivot so any target engine can hot-swap modded meshes cleanly with zero transform offsets.",
    threejs:
      "In Three.js, build a logical AssetRegistry that lets users load local .glb models (GLTFLoader via File/Blob URLs), .png textures, and .ogg audio safely in the browser with zero server upload—validating file magic bytes, enforcing max triangle/texture budgets, disposing replaced GPU buffers cleanly, and falling back to base assets on parse errors."
  };

  EP["sandboxed-mod-scripting"] = {
    roblox:
      "In Roblox Studio, run all gameplay logic inside Luau's native sandboxed VM with strict server authority: expose only whitelisted BindableEvent / RemoteEvent gameplay hooks to community plugins or UGC scripts, validate every client payload on the server, never use loadstring(), and enforce per-tick rate limits to prevent DoS loops.",
    godot:
      "In Godot 4, NEVER execute untrusted GDScript directly from user://mods/ (since GDScript can access OS/FileAccess/HTTPClient); instead embed a sandboxed Lua (Luau/MoonSharp) or WebAssembly (Wasmtime/WasmEdge) runtime with zero OS/IO/network host imports, exposing only whitelisted gameplay hooks and a strict per-frame instruction budget.",
    unreal:
      "In Unreal Engine 5, prevent arbitrary C++ DLL mods by restricting community scripting to sandboxed Blueprint/Verse/Luau whitelisted APIs exposed through an explicit UModAPI Subsystem (zero FFileManager, FPlatformProcess, or raw HTTP access), paired with strict execution-iteration limits per tick.",
    unity:
      "In Unity, NEVER load untrusted .NET DLL assemblies directly via Assembly.LoadFile (which gives full System.IO and Process.Start access!); instead run community mod scripts inside a stripped MoonSharp/Lua or Jint/WASM sandbox with zero reflection/IO/network globals, whitelisted event hooks, and a strict per-frame statement limit.",
    blender:
      "In Blender, when creating shareable mod kits or Geometry Nodes tools, prefer pure declarative Geometry Nodes and Shader Node Groups over embedded auto-run Python driver scripts so artists can open your .blend safely with Auto Run Python Scripts disabled and zero arbitrary code execution risk.",
    threejs:
      "In Three.js / WebGL, execute community gameplay mods inside an isolated Web Worker (or SES / WebAssembly sandbox) communicating exclusively via structured postMessage() whitelisted game events—with zero DOM, window, fetch, cookie, or localStorage access and a watchdog timer that terminates runaway loops cleanly."
  };

  EP["workshop-packaging-verification"] = {
    roblox:
      "In Roblox Studio, ship a clean Starter Mod Kit .rbxl template with documented rig attachment names, SurfaceAppearance PBR channel rules, and a validation script that checks triangle budgets, texture sizes, and missing attributes before creators publish packages or UGC items.",
    godot:
      "In Godot 4, provide a Creator Starter Kit project + CLI validator script that checks manifest.json schema, rejects executable binaries (.exe/.dll/.so/.sh/.ps1), enforces asset size caps, exports clean .pck/.zip mod bundles, and verifies SHA-256 checksums via HashingContext.HASH_SHA256 before mounting.",
    unreal:
      "In Unreal Engine 5, ship an Unreal Mod Kit plugin template with documented skeleton/material conventions, automated pak-packaging profiles for Steam Workshop / mod.io, strict file-type allowlists, and SHA-256 manifest verification prior to mounting user packages.",
    unity:
      "In Unity, distribute a lightweight Mod SDK package containing sample Addressables/glTF templates, a one-click Build & Validate Mod window that blocks unsafe extensions (.dll/.exe/.bat), enforces manifest semver rules, and embeds SHA-256 file hashes verified with System.Security.Cryptography.SHA256 on load.",
    blender:
      "In Blender, package a clean Creator Starter .blend containing scale reference mannequins, named rig bones, PBR ORM material templates, and an Export Preset (.glb) so community modders author drop-in-ready assets that pass automated engine validation on the first try.",
    threejs:
      "In Three.js / WebGL, package mods as pure data + asset .zip bundles validated in-browser with strict extension allowlists (.json, .glb, .png, .webp, .ogg), JSON Schema checks, and Web Crypto API crypto.subtle.digest('SHA-256', buffer) integrity verification before loading."
  };

  // Add 2 Modding Troubleshooting Diagnostics to Fix My Visuals & Game Feel (10 total!)
  D.troubleshooting.push(
    {
      id: "fix-mod-conflicts",
      symptom: "Installing two mods breaks each other or crashes the game",
      cause: "Mods overwrite entire config files instead of patching specific keys, load in random filesystem order, or crash when a referenced asset fails to parse.",
      quickFix: "Switch to deterministic manifest load order, key-level JSON deep-merge overrides, strict schema clamping, and per-asset core fallbacks.",
      relatedTerms: ["data-driven-mod-overrides", "runtime-asset-injection", "workshop-packaging-verification"],
      imageFix:
        "clean modular architecture diagram illustrating non-destructive layered patch overrides with clear priority order and fallback safeguards",
      engineFix: {
        roblox: "Load CoreData first, apply mod ModuleScript patches in deterministic priority order via key-level deep merge, validate/clamp all numeric values, and fall back cleanly to default AssetIds on load error.",
        godot: "Sort user://mods/*/manifest.json topologically by dependencies, deep-merge only overridden JSON keys, and wrap GLTF/Image/Audio loaders in safe error checks returning res:// fallback assets.",
        unreal: "Mount Game Feature Plugins in deterministic priority order, apply row-level DataTable overrides instead of replacing whole tables, and provide soft-object fallback references for missing mod assets.",
        unity: "Order mod manifests by dependency graph, apply patch-level JSON overrides with strict min/max clamping, and catch runtime glTF/texture load failures per asset with automatic core-asset fallback.",
        blender: "Use non-destructive Collection Overrides, Linked Libraries, and documented material/rig naming conventions so community asset packs drop into scenes without breaking existing hierarchy links.",
        threejs: "Sort mod manifests deterministically, apply a prototype-pollution-safe deepMerge() over core JSON configs, validate asset magic bytes on load, and fall back to core meshes/textures on parse errors."
      }
    },
    {
      id: "fix-mod-security",
      symptom: "Worried community mods could sneak in malware or backdoors",
      cause: "Loading raw native binaries (.dll/.exe) or unrestricted scripting APIs (filesystem, shell, raw HTTP) lets a malicious mod take over a player's PC.",
      quickFix: "Enforce capability-sandboxed scripting (Luau/WASM/Worker) with zero OS/IO/network APIs, strict extension allowlists, and SHA-256 package verification.",
      relatedTerms: ["sandboxed-mod-scripting", "workshop-packaging-verification", "data-driven-mod-overrides"],
      imageFix:
        "clean technical security architecture showing a glowing hexagonal sandbox boundary isolating whitelisted gameplay event hooks from blocked OS and network vectors",
      engineFix: {
        roblox: "Keep all authoritative logic server-side inside Luau's sandbox, never use loadstring(), validate every RemoteEvent argument type and range, and rate-limit per-player script hooks.",
        godot: "Block untrusted GDScript in user://mods/ completely—run community logic only inside a stripped Lua/WASM sandbox with zero FileAccess/OS/HTTP APIs, per-tick CPU budgets, and SHA-256 pak checks.",
        unreal: "Disallow raw C++ DLL mods; expose only a narrow whitelisted UModAPI subsystem to sandboxed Blueprint/Verse/Luau scripts with tick quotas and signed/checksummed Workshop archives.",
        unity: "Never call Assembly.LoadFile() on user mods; run mod scripts inside a stripped MoonSharp/Lua or WASM sandbox with zero System.IO/Process/Net access, extension allowlists, and SHA-256 validation.",
        blender: "Distribute community rigs and generators as pure Geometry Nodes / Shader Node Groups (no auto-run Python scripts), and verify shared asset packs against published SHA-256 checksums.",
        threejs: "Execute user scripts only inside a locked-down Web Worker or WASM sandbox with strict Content-Security-Policy (no eval, no external connect-src), extension allowlists, and crypto.subtle SHA-256 checks."
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. 6-ENGINE ROSETTA STONE (Side-by-Side Property Translator)
  // -------------------------------------------------------------------------
  D.rosettaStone = [
    {
      concept: "Tone Mapping & Filmic Grade",
      termId: "aces-color-grading",
      roblox: "Lighting.LightingStyle = Realistic + ColorCorrectionEffect",
      godot: "WorldEnvironment → tonemap_mode = ACES / AgX",
      unreal: "PostProcessVolume → Film / ACES Tonemapper",
      unity: "Volume → Tonemapping (ACES) + Linear Color Space",
      blender: "Color Management → View Transform: AgX",
      threejs: "renderer.toneMapping = ACESFilmicToneMapping"
    },
    {
      concept: "Global Illumination / Bounce",
      termId: "global-illumination",
      roblox: "Lighting.EnvironmentDiffuseScale + Voxel GI",
      godot: "SDFGI / VoxelGI / LightmapGI",
      unreal: "Lumen Hardware / Software Global Illumination",
      unity: "APV (Adaptive Probe Volumes) / Baked Lightmapper",
      blender: "Cycles Path Tracing / EEVEE Raytracing",
      threejs: "PMREMGenerator EnvMap + HemisphereLight / Baked LM"
    },
    {
      concept: "Volumetric Fog & God Rays",
      termId: "volumetric-lighting",
      roblox: "Atmosphere (Density/Haze/Glare) + SunRaysEffect",
      godot: "WorldEnvironment → volumetric_fog_enabled",
      unreal: "ExponentialHeightFog → Volumetric Fog",
      unity: "HDRP Volumetric Fog / URP Raymarched Fog Pass",
      blender: "Principled Volume (Anisotropy 0.65) in World/Box",
      threejs: "FogExp2 + additive raymarched beam shader / pass"
    },
    {
      concept: "Ambient & Contact Shadows",
      termId: "contact-shadows",
      roblox: "Lighting.ShadowSoftness + grounding Decals / Baked AO",
      godot: "Environment SSAO + Light3D shadow_normal_bias",
      unreal: "Lumen Short-Range AO + Contact Shadow Length (0.08)",
      unity: "SSAO Renderer Feature + HDRP Contact Shadows",
      blender: "Cycles Physical Light Radius + Ambient Occlusion node",
      threejs: "N8AOPass / GTAOPass + tightened shadow.normalBias"
    },
    {
      concept: "PBR Roughness & Wear Maps",
      termId: "pbr-roughness-wear",
      roblox: "SurfaceAppearance (Color, Normal, Roughness, Metalness)",
      godot: "StandardMaterial3D (ORM Roughness/Metallic/AO)",
      unreal: "Material Graph (ORM Texture + Curvature Wear Mask)",
      unity: "Lit Shader Mask Map (R=Met, G=AO, A=Smoothness)",
      blender: "Principled BSDF + Pointiness / AO Roughness Mix",
      threejs: "MeshStandardMaterial (roughnessMap + metalnessMap)"
    },
    {
      concept: "Water Reflections & Fresnel",
      termId: "fresnel-effect",
      roblox: "Terrain Water / Realistic Specular + Planar Reflections",
      godot: "SSR / ReflectionProbe + Shader Fresnel (pow 5)",
      unreal: "Lumen Reflections + Single Layer Water Material",
      unity: "SSR (HDRP) / Planar Reflection Probe + Fresnel Node",
      blender: "Principled BSDF (IOR 1.333, Roughness 0.03) + Volume",
      threejs: "Water / Reflector Planar Pass + Schlick Fresnel GLSL"
    },
    {
      concept: "Depth of Field & Bloom",
      termId: "shallow-dof-bokeh",
      roblox: "DepthOfFieldEffect + BloomEffect (Threshold > 1.0)",
      godot: "CameraAttributesPractical (DOF) + Glow (Softlight)",
      unreal: "CineCameraComponent (f/1.4) + PostProcess Bloom",
      unity: "Volume → Depth of Field (Bokeh) + Bloom (Threshold 1.1)",
      blender: "Camera Depth of Field (f/1.4) + Compositor Glare (Fog)",
      threejs: "BokehPass + UnrealBloomPass (threshold 1.05)"
    },
    {
      concept: "Anti-Aliasing & Upscaling",
      termId: "dlss-fsr-upscaling",
      roblox: "Anisotropic textures + Studio Render Quality scaling",
      godot: "FSR 2.2 / TAA / MSAA 4x + Anisotropic 16x",
      unreal: "TSR (native) + DLSS / FSR 3 / XeSS plugins",
      unity: "TAA / SMAA + STP / DLSS / FSR 3 Dynamic Resolution",
      blender: "OpenImageDenoise (OIDN) / OptiX Denoiser + 67% Scale",
      threejs: "MSAA WebGLRenderTarget / SMAA + maxAnisotropy = 16"
    },
    {
      concept: "Procedural Foot IK & Blend Trees",
      termId: "inverse-kinematics",
      roblox: "Humanoid IKControl + AnimationTrack:AdjustWeight()",
      godot: "SkeletonIK3D / TwoBoneIK3D (4.6+) + AnimationTree BlendSpace2D",
      unreal: "Control Rig Foot IK + AnimBP 2D BlendSpace",
      unity: "Animation Rigging TwoBoneIK + Animator 2D Blend Tree",
      blender: "Rigify Inverse Kinematics Constraint + NLA Editor",
      threejs: "2-Bone Analytic IK Solver + AnimationAction.crossFadeTo"
    },
    {
      concept: "Spatial 3D Audio & Occlusion",
      termId: "audio-occlusion-reverb",
      roblox: "AudioEmitter/Listener + Raycast Lowpass AudioFilter",
      godot: "AudioStreamPlayer3D + Raycast Bus LowPassFilter",
      unreal: "MetaSounds + Steam Audio / Sound Attenuation Occlusion",
      unity: "AudioSource Spatial Blend 1.0 + AudioLowPassFilter",
      blender: "VSE Multi-Track Sound Strips + Spatial Speaker Objects",
      threejs: "THREE.PositionalAudio (HRTF) + BiquadFilterNode lowpass"
    },
    {
      concept: "GPU Instancing & Culling",
      termId: "gpu-instancing",
      roblox: "Shared MeshPart AssetIds + StreamingEnabled",
      godot: "MultiMeshInstance3D + OccluderInstance3D / VisibilityRange",
      unreal: "Nanite / HISM + World Partition + Hardware Occlusion",
      unity: "Graphics.RenderMeshInstanced + LODGroup + Occlusion Bake",
      blender: "Alt+D Linked Duplicates / Geometry Nodes Instance on Points",
      threejs: "THREE.InstancedMesh + THREE.LOD + Frustum Culling"
    },
    {
      concept: "Safe Sandboxed Modding",
      termId: "sandboxed-mod-scripting",
      roblox: "Luau Native Sandbox + Server-Validated ModuleScripts",
      godot: "JSON Overrides + Sandboxed Lua/WASM (No Untrusted GDScript)",
      unreal: "Game Feature Plugins (.pak) + Whitelisted UModAPI",
      unity: "JSON Registry + MoonSharp/WASM Sandbox (No Raw DLLs)",
      blender: "Declarative Geometry Nodes Kits + glTF 2.0 Templates",
      threejs: "JSON Registry + Locked Web Worker / WASM + SHA-256"
    }
  ];

  // -------------------------------------------------------------------------
  // 3. BUILDER CONFLICT & SYNERGY ADVISOR RULES
  // -------------------------------------------------------------------------
  D.builderRules = [
    {
      type: "conflict",
      requires: ["cel-shading", "subsurface-scattering"],
      message: "Style tension: Cel Shading flattens light into hard stepped bands, which can fight photoreal Subsurface Scattering unless you tint the shadow step edge.",
      suggestRemove: null,
      suggestAdd: null
    },
    {
      type: "conflict",
      requires: ["cel-shading", "pbr-roughness-wear"],
      message: "Art-direction note: Mixing flat Cel Shading with photoreal PBR micro-wear can look muddy—consider Painterly PBR instead for hand-painted material depth.",
      suggestAdd: "painterly-pbr"
    },
    {
      type: "conflict",
      requires: ["chiaroscuro", "golden-hour"],
      message: "Lighting clash: Chiaroscuro demands deep velvet darkness with tiny key pools, while Golden Hour floods the world with warm sun—choose one as primary.",
      suggestAdd: null
    },
    {
      type: "conflict",
      requires: ["msaa-fxaa", "taa-ghosting"],
      message: "Redundant AA stack: Pick either crisp MSAA (Forward/stylized) or tuned TAA/TSR (Deferred/photoreal)—running both wastes frame time.",
      suggestAdd: null
    },
    {
      type: "perf",
      requires: ["volumetric-lighting", "raytraced-reflections"],
      missingAny: ["dlss-fsr-upscaling", "lod-impostors", "gpu-instancing"],
      message: "Heavy GPU combo: Volumetrics + Ray-Traced Reflections are expensive together. Add Upscaling (DLSS/FSR/TSR) or GPU Instancing to stay locked at 60 FPS.",
      suggestAdd: "dlss-fsr-upscaling"
    },
    {
      type: "perf",
      requires: ["global-illumination", "shallow-dof-bokeh", "wet-puddle-reflections"],
      missingAny: ["aces-color-grading"],
      message: "Pro polish tip: Stacking GI + wet reflections + bokeh pops dramatically better with ACES / AgX Filmic Tone Mapping to stop bright highlights from clipping.",
      suggestAdd: "aces-color-grading"
    },
    {
      type: "synergy",
      requires: ["hitstop-freeze-frames", "camera-shake-trauma"],
      missingAny: ["layered-foley-ducking"],
      message: "Combat feel synergy! Hitstop + Trauma Shake hits twice as hard when paired with Layered Foley & Sidechain Ducking on impact.",
      suggestAdd: "layered-foley-ducking"
    },
    {
      type: "synergy",
      requires: ["data-driven-mod-overrides", "runtime-asset-injection"],
      missingAny: ["sandboxed-mod-scripting"],
      message: "Modding safety tip: Pair data/asset modding with Sandboxed Mod Scripting & Safe Hook APIs so community mods can never introduce backdoors.",
      suggestAdd: "sandboxed-mod-scripting"
    }
  ];

  // -------------------------------------------------------------------------
  // 4. GENRE ART & TECH BIBLES (One-Click Full Production Stacks)
  // -------------------------------------------------------------------------
  D.genreBibles = [
    {
      id: "bible-roblox-frontpage",
      label: "Roblox Front-Page Polish",
      engine: "roblox",
      mode: "gamedev",
      subject: "a stylized multiplayer adventure hub and combat arena built for smooth 60 FPS on mobile and desktop",
      notes: "Target 60 FPS on mid-range mobile. Use Unified Lighting (LightingStyle = Realistic, PrioritizeLightingQuality = true), strict Luau typing (--!strict), and zero floating props.",
      terms: ["golden-hour", "contact-shadows", "pbr-roughness-wear", "hitstop-freeze-frames", "coyote-time-buffering", "gpu-instancing"]
    },
    {
      id: "bible-retro-horror",
      label: "Atmospheric Indie Horror",
      engine: "godot",
      mode: "gamedev",
      subject: "an abandoned coastal research bunker during a nocturnal storm with flickering emergency lamps",
      notes: "Pitch-dark silhouette tension without muddy gray ambient. Heavy reliance on acoustic wall occlusion and diegetic flashlight cues.",
      terms: ["chiaroscuro", "volumetric-lighting", "wet-puddle-reflections", "audio-occlusion-reverb", "camera-shake-trauma", "aces-color-grading"]
    },
    {
      id: "bible-anime-rpg",
      label: "Stylized Anime Action RPG",
      engine: "unity",
      mode: "gamedev",
      subject: "a sun-drenched ruined sky-temple arena with crisp melee combos and sweeping cloaks",
      notes: "Keep shadows bold and legible in motion. Prioritize responsive combat feel, 3-frame hitstop, and zero ghosting trails.",
      terms: ["cel-shading", "vfx-particles-trails", "anticipation-followthrough", "hitstop-freeze-frames", "secondary-motion-physics", "adaptive-dynamic-music"]
    },
    {
      id: "bible-moddable-sandbox",
      label: "Moddable Survival Sandbox",
      engine: "godot",
      mode: "gamedev",
      subject: "a systemic base-building and exploration world built from day one for safe community Workshop mods",
      notes: "Zero raw DLL/untrusted script execution. All items/recipes data-driven via JSON overrides with SHA-256 verified mod packs.",
      terms: ["data-driven-mod-overrides", "runtime-asset-injection", "sandboxed-mod-scripting", "workshop-packaging-verification", "gpu-instancing", "occlusion-culling"]
    },
    {
      id: "bible-aaa-vista",
      label: "Next-Gen Photoreal Vista",
      engine: "unreal",
      mode: "gamedev",
      subject: "a rain-soaked Nordic cliffside fortress overlooking mist-filled fjords at dusk",
      notes: "Lumen + Nanite scalability profile targeting 60 FPS via TSR/DLSS Quality mode. Grounded contact shadows and filmic ACES rolloff.",
      terms: ["global-illumination", "atmospheric-perspective", "fresnel-effect", "pbr-roughness-wear", "dlss-fsr-upscaling", "aces-color-grading"]
    },
    {
      id: "bible-blender-hero",
      label: "Blender Hero Product Shot",
      engine: "blender",
      mode: "gamedev",
      subject: "a weathered retro-futuristic field synthesizer resting on a damp slate workshop bench",
      notes: "Cycles AgX Medium High Contrast, 85mm f/1.8 lens, clean non-destructive modifiers, and packed ORM textures ready for glTF export.",
      terms: ["pbr-roughness-wear", "anisotropic-reflections", "shallow-dof-bokeh", "bloom-halation", "aces-color-grading", "texture-atlasing"]
    }
  ];
})();
