// The Visual Prompt Guide — Structured Flagship Reference Data
// 3 Controlled Side-by-Side Comparison Spreads + 7 Chapters / 28 Flagship Terms

window.GUIDE_DATA = {
  meta: {
    title: "The Visual Prompt Guide",
    subtitle: "48 essential game-dev & visual terms + 3 controlled comparisons",
    edition: "Complete 12-Chapter · 6-Engine Edition",
    tagline:
      "Learn to describe lighting, shaders, camera optics, anti-aliasing, animation, game feel, spatial audio, and GPU performance with precision—with tailored copy-paste prompts for Roblox Studio, Godot 4, Unreal Engine 5, Unity, Blender, Three.js, and AI Image Generators.",
    coverImage: "images/comp01_01_base.jpg",
    coverVisualId: "comp01_04_bokeh"
  },

  engines: [
    { id: "roblox", name: "Roblox Studio", short: "Roblox", lang: "Luau" },
    { id: "godot", name: "Godot 4", short: "Godot 4", lang: "GDScript / GLSL" },
    { id: "unreal", name: "Unreal Engine 5", short: "Unreal 5", lang: "Blueprints / C++" },
    { id: "unity", name: "Unity (URP/HDRP)", short: "Unity", lang: "C# / Shader Graph" },
    { id: "blender", name: "Blender", short: "Blender", lang: "Cycles / EEVEE / bpy" },
    { id: "threejs", name: "Three.js / WebGL", short: "Three.js", lang: "JS / GLSL" }
  ],

  chapters: [
    {
      id: "lighting",
      num: "01",
      title: "Lighting & Radiance",
      range: "01–04",
      summary: "How light enters, bounces through, wraps around, and energizes a scene."
    },
    {
      id: "shadows",
      num: "02",
      title: "Shadows & Occlusion",
      range: "05–08",
      summary: "Where light is blocked, grounded, sculpted, or focused into intricate patterns."
    },
    {
      id: "materials",
      num: "03",
      title: "Materials, Shaders & Surfaces",
      range: "09–12",
      summary: "How micro-roughness, subsurface glow, grain direction, and thin films answer light."
    },
    {
      id: "water",
      num: "04",
      title: "Reflections & Water",
      range: "13–16",
      summary: "Grazing-angle mirrors, ray-traced gloss, wet asphalt puddles, and optical refraction."
    },
    {
      id: "atmosphere",
      num: "05",
      title: "Atmosphere, Sky & World Building",
      range: "17–20",
      summary: "Aerial depth, time-of-day color temperature, lived-in clutter, and monumental scale."
    },
    {
      id: "camera",
      num: "06",
      title: "Camera, Lens & Post-Processing",
      range: "21–24",
      summary: "Optical physics, lens character, highlight bloom, and cinema-grade tone mapping."
    },
    {
      id: "stylization",
      num: "07",
      title: "Art Direction, Stylization & VFX",
      range: "25–28",
      summary: "Deliberate non-photorealistic craft—cel shading, painterly PBR, dioramas, and combat VFX."
    },
    {
      id: "antialiasing",
      num: "08",
      title: "Anti-Aliasing & Upscaling",
      range: "29–32",
      summary: "Taming jagged edges, temporal shimmering, AI reconstruction, and razor-sharp angled textures."
    },
    {
      id: "animation",
      num: "09",
      title: "Animation & Characters",
      range: "33–36",
      summary: "Weight, anticipation, procedural IK foot planting, blend trees, and kinetic spring physics."
    },
    {
      id: "gamefeel",
      num: "10",
      title: "Game Feel & Juice",
      range: "37–40",
      summary: "Hitstop freeze frames, trauma camera shake, coyote time, and responsive controls."
    },
    {
      id: "audio",
      num: "11",
      title: "Audio & Spatial Soundscapes",
      range: "41–44",
      summary: "3D HRTF positioning, acoustic wall occlusion, adaptive music stems, and layered procedural foley."
    },
    {
      id: "performance",
      num: "12",
      title: "Performance & Optimization",
      range: "45–48",
      summary: "GPU instancing, LODs, occlusion culling, and texture atlasing to keep rich worlds locked at 60+ FPS."
    }
  ],

  troubleshooting: [
    {
      id: "fix-plastic",
      symptom: "Everything looks like shiny CGI plastic",
      cause: "Uniform default roughness/smoothness across every prop, missing crevice dirt, and harsh un-tonemapped white clipping.",
      quickFix: "Force contrasting PBR roughness zones (matte 0.80 paint vs. 0.24 scratched metal edges), enable ACES/AgX tone mapping, and add subtle crevice AO.",
      relatedTerms: ["pbr-roughness-wear", "aces-color-grading", "ambient-occlusion"],
      imageFix:
        "eliminate uniform plastic CGI sheen: contrast chalky matte surfaces (roughness ~0.82) against glossy scratched bare-metal bevels and dusty crevices, graded with filmic ACES highlight roll-off and natural crevice ambient occlusion",
      engineFix: {
        roblox: "Replace uniform Plastic/SmoothPlastic parts with full PBR SurfaceAppearance maps (matte Roughness 0.78–0.90 + chipped metal edges 0.24), lower EnvironmentSpecularScale where needed, and bake subtle crevice AO into ColorMaps under Unified Lighting (LightingStyle = Realistic, PrioritizeLightingQuality = true).",
        godot: "Enable ACES/AgX tonemapping in WorldEnvironment, turn on SSAO, and drive StandardMaterial3D with ORM roughness breakup (0.82 matte vs 0.22 worn edges) instead of uniform scalar roughness.",
        unreal: "Audit Roughness viewmode to eliminate flat 0.5 values—blend curvature edge-wear (0.24) with matte paint (0.80) and AO crevice dust (0.95) under ACES filmic tonemapping.",
        unity: "Switch Color Space to Linear, enable Volume Tonemapping (ACES) + SSAO, and author Mask Maps contrasting matte paint (Smoothness 0.18) against chipped bare metal edges (Smoothness 0.78).",
        blender: "Set Color Management View Transform to AgX (Medium High Contrast) and break up Principled BSDF Roughness using Pointiness/AO + Noise masks so paint reads matte (0.82) while worn edges glint cleanly (0.22).",
        threejs: "Set renderer.toneMapping = THREE.ACESFilmicToneMapping and outputColorSpace = THREE.SRGBColorSpace, then drive MeshStandardMaterial with detailed roughnessMap + aoMap contrast instead of flat scalar roughness."
      }
    },
    {
      id: "fix-floating",
      symptom: "Characters & props look pasted-on or floating",
      cause: "Missing tight contact shadows under contact points, high shadow bias ('Peter Panning'), and flat walk animations on stairs/slopes.",
      quickFix: "Add crisp screen-space contact shadows, tune shadow normalBias, enable subtle AO, and lock feet to terrain via 2-bone Foot IK.",
      relatedTerms: ["contact-shadows", "ambient-occlusion", "inverse-kinematics"],
      imageFix:
        "anchor every character boot and prop solidly onto the ground with razor-dark tight contact shadows right along physical seams, soft distance-blurred penumbras, and natural weight distribution",
      engineFix: {
        roblox: "Seat props flush on floors, add soft dark grounding shadow Decals under small furniture, tune Lighting.ShadowSoftness = 0.35, and attach Humanoid IKControl leg rigs raycasting to stairs/slopes with HipHeight lowering.",
        godot: "Tighten DirectionalLight3D shadow_bias (0.02) and shadow_normal_bias (0.8), enable SSAO, and attach SkeletonIK3D (or Godot 4.6+ TwoBoneIK3D) foot solvers with smooth pelvis lowering on slopes.",
        unreal: "Enable Contact Shadow Length (0.08) on key lights alongside Virtual Shadow Maps, enable Lumen Short-Range AO, and add a Control Rig Foot IK graph tracing stairs and lowering the pelvis.",
        unity: "Enable HDRP Contact Shadows (or tighten URP Cascade 0 split + Normal Bias), add SSAO, and wire Animation Rigging TwoBoneIKConstraint foot targets with terrain normal alignment.",
        blender: "Set realistic physical Light Radius/Sun Angle in Cycles so shadows lock razor-sharp at contact seams, add an Ambient Occlusion node into crevices, and Shrinkwrap Rigify Foot IK bones onto uneven stairs.",
        threejs: "Tighten DirectionalLight shadow camera bounds, tune shadow.bias (-0.0003) + normalBias (0.02), layer N8AOPass/baked contact shadow quads under props, and add 2-bone raycast Foot IK."
      }
    },
    {
      id: "fix-night",
      symptom: "Night or horror scenes are either pitch black or muddy gray",
      cause: "Over-cranked uniform gray ambient light destroys mood, while zero rim/practical separation hides playable silhouettes.",
      quickFix: "Drop ambient to cool deep twilight, light with 2 complementary practical emissive accents + crisp rim light separating silhouettes.",
      relatedTerms: ["chiaroscuro", "emissive-neon", "volumetric-lighting"],
      imageFix:
        "moody nocturnal lighting using deep velvet shadows sculpted by localized practical glowing light pools (limit to 2 contrasting colors) and a crisp cool rim light separating hero silhouettes cleanly from darkness",
      engineFix: {
        roblox: "Drop Lighting.Ambient to near-black (8,10,16), keep OutdoorAmbient deep cool navy, place practical Neon fixtures backed by localized shadow-casting SpotLights/PointLights, and add subtle warm/cool Rim lights + Atmosphere density.",
        godot: "Lower WorldEnvironment ambient_light_energy to 0.08 with a deep cool tint, light playable paths via localized practical OmniLight3D/SpotLight3D pools + emissives, and add subtle Volumetric Fog shafts for silhouette readability.",
        unreal: "Dial SkyLight intensity down (0.06–0.12), lock Auto-Exposure EV100 bounds so darkness stays dark, use practical Lumen emissives + gobo SpotLights, and add subtle ExponentialHeightFog volumetric backlight.",
        unity: "Keep Environment Ambient deep cool blue (0.08), clamp Auto-Exposure limits, place localized shadow-casting practical lights along player navigation paths, and carve enemy silhouettes with cool rim lights.",
        blender: "Set World Background Strength to 0.03 (deep twilight tint), light focal zones exclusively with localized practical Emission meshes / narrow Spot Lights + subtle Principled Volume mist for crisp silhouette depth.",
        threejs: "Keep Ambient/Hemisphere fill very low (0.08 cool indigo), place localized practical PointLights/SpotLights with decay = 2 along walkways, and add subtle Fresnel rim highlights + volumetric beam cones."
      }
    },
    {
      id: "fix-floaty",
      symptom: "Movement feels floaty, stiff, or frustratingly unfair",
      cause: "Symmetric moon-gravity arcs, instant missed jumps at ledge edges, and zero input queuing before touchdown.",
      quickFix: "Add 100ms Coyote Time, 120ms Jump Input Buffering, 1.6× asymmetric fall gravity, variable jump release cut, and velocity-matched Blend Trees.",
      relatedTerms: ["coyote-time-buffering", "blend-trees-root-motion", "anticipation-followthrough"],
      imageFix:
        "crisp kinetic action framing showing decisive explosive upward launch, lean-into-turn momentum, and grounded athletic weight",
      engineFix: {
        roblox: "Track 0.11s lastGroundedTime Coyote Time and 0.12s JumpRequest input buffer in a LocalScript, cut AssemblyLinearVelocity.Y by 50% on early jump release, apply 1.6x downward VectorForce fall gravity, and weight-blend locomotion tracks by speed.",
        godot: "In CharacterBody3D/2D add coyote_timer = 0.10, jump_buffer_timer = 0.12, halve velocity.y on early release, multiply gravity by 1.6x while falling, and drive an AnimationTree BlendSpace2D from damped local velocity.",
        unreal: "Track a 0.10s Coyote timer after MOVE_Falling, buffer Enhanced Input jumps for 0.12s, boost CharacterMovementComponent GravityScale to 1.6x on descent, and drive a 2D BlendSpace with acceleration lean.",
        unity: "Add 0.10f coyoteTimer and 0.12f jumpBufferTimer in C#, apply 1.6x fall gravity multiplier, halve upward velocity on Jump key-up, and drive a damped 2D Animator Blend Tree matching stride speed.",
        blender: "In the Graph Editor shape jump arcs with steep Ease-Out upward launch, brief 2-frame apex hang, and faster accelerated downward fall curves paired with NLA stride-matched locomotion strips.",
        threejs: "In your fixed-timestep player controller add 100ms coyoteTimer, 120ms jumpBuffer, 1.6x fall gravity, 50% upward velocity cut on key-up, and velocity-scaled AnimationMixer weights."
      }
    },
    {
      id: "fix-weightless",
      symptom: "Combat hits and abilities feel soft & weightless",
      cause: "Attacks pass right through targets with zero pause, zero impact flash, flat linear camera jitter, and single-layer particle puffs.",
      quickFix: "Add 55ms Hitstop freeze frames, 1-frame white hit-flash, quadratic trauma² camera shake, 4-layer VFX (core/trails/sparks/shockwave), and 3-layer impact audio.",
      relatedTerms: ["hitstop-freeze-frames", "camera-shake-trauma", "vfx-particles-trails", "layered-foley-ducking"],
      imageFix:
        "devastating high-impact combat strike frozen at peak contact with white-hot core flash, crisp sweeping slash ribbons, flying ember sparks, and ground shockwave ring",
      engineFix: {
        roblox: "On hit: drop attacker/victim AnimationTrack speed to 0.02 for 65ms, flash a 1-frame white Highlight, fire quadratic trauma² CFrame camera shake, emit 4-layer spark/trail/shockwave VFX, and play Transient+Body+Tail audio.",
        godot: "On hit: briefly damp Engine.time_scale = 0.04 for 65ms (via unscaled timer), flash a 1-frame white shader uniform, trigger FastNoiseLite trauma² camera shake, burst GPUParticles3D sparks + shockwave, and play randomized 3-layer impact SFX.",
        unreal: "On hit: set Custom Time Dilation = 0.02 on attacker/victim for 65ms, pulse a 1-frame white HitFlash Material Parameter, fire Perlin CameraShakePattern, spawn a 4-emitter Niagara burst, and play MetaSound layered impact audio.",
        unity: "On hit: pause attacker/victim Animator for 60ms realtime, toggle a 1-frame white _HitFlash shader float, fire CinemachineImpulseSource trauma² shake, trigger 4-layer VFX Graph impact, and play pitch-randomized 3-layer SFX.",
        blender: "Hold key melee impact poses for 3–5 stepped frames in Dope Sheet while keeping Camera Shake Noise F-Curves, 1-frame white Emission flash, Geometry Nodes ember burst, and 3-channel VSE impact audio running.",
        threejs: "Scale entity dt by 0.02 for 65ms on heavy contact while keeping simplex-noise trauma² camera rotation, 1-frame emissive white flash, 4-layer WebGL spark/trail/ring impact, and 3-layer Web Audio impact firing at full rate."
      }
    },
    {
      id: "fix-shimmer",
      symptom: "Distant floors look blurry & thin lines shimmer in motion",
      cause: "Default 1× texture filtering smears angled floors, missing mipmaps create static moiré, and raw edges stair-step in motion.",
      quickFix: "Force 16× Anisotropic Filtering + Mipmaps globally, enable TAA/TSR/FSR2 (with subtle CAS sharpening) or 4× MSAA for crisp stylized edges.",
      relatedTerms: ["mipmapping-anisotropic", "taa-ghosting", "msaa-fxaa", "dlss-fsr-upscaling"],
      imageFix:
        "pristine native-4K optical clarity: razor-sharp receding floor tiles all the way to the horizon, clean anti-aliased thin lines, zero moiré shimmer or jagged stair-stepping",
      engineFix: {
        roblox: "Use clean power-of-two SurfaceAppearance textures avoiding noisy 1px stripes, avoid razor-thin 0.02-stud wire meshes that alias in motion, and keep ScreenGui HUD crisp at native resolution.",
        godot: "Set default_filters/anisotropic_filtering_level = 16x, enable Mipmaps on all floor textures, and turn on TAA + FSR 2.2 (with fsr_sharpness 0.3) or 4x MSAA for ghost-free stylized scenes.",
        unreal: "Verify r.MaxAnisotropy = 16 and Mip Gen enabled on floor textures, use TSR / DLSS with accurate WPO velocity output on moving foliage, and apply subtle r.Tonemapper.Sharpen = 0.4.",
        unity: "Set Aniso Level = 16 + Trilinear Mipmaps on all floor/road textures, enable TAA (with Per-Object Motion Vectors) or 4x MSAA in Forward URP, and expose Quality/Balanced/Performance upscaling.",
        blender: "Enable 16x Viewport Anisotropic Filtering, set Image Texture interpolation to Smart/Cubic, and render with Adaptive Sampling + OpenImageDenoise (Albedo + Normal passes) and Blackman-Harris 1.25px filter.",
        threejs: "Set texture.anisotropy = renderer.capabilities.getMaxAnisotropy() (16) and generateMipmaps = true on all floors, plus WebGL2 4x MSAA render targets or SMAAPass/TAARenderPass + subtle CAS sharpening."
      }
    },
    {
      id: "fix-audio",
      symptom: "Audio feels flat, footsteps repeat robotically, & sound passes through walls",
      cause: "2D stereo playback without HRTF rolloff, single non-randomized .wav loops, and zero raycast wall occlusion or reverb zones.",
      quickFix: "Enable 3D HRTF attenuation, pool 5 surface variations with ±8% pitch jitter, add throttled 10Hz wall-occlusion low-pass filters, and duck music during voice/impacts.",
      relatedTerms: ["spatial-audio-hrtf", "audio-occlusion-reverb", "layered-foley-ducking", "adaptive-dynamic-music"],
      imageFix:
        "deep atmospheric architectural separation evoking crisp foreground tactile foley and muffled echoing tension across thick concrete walls",
      engineFix: {
        roblox: "Use AudioEmitter/AudioListener (or 3D Sound with InverseTapered rolloff), randomize PlaybackSpeed (0.92–1.08) across 5 surface clips per Material, add 10Hz raycast Lowpass AudioFilter occlusion through walls, and duck Music SoundGroup.",
        godot: "Use AudioStreamPlayer3D (inverse distance + air absorption), AudioStreamRandomizer (no repeats, ±8% pitch), throttled 10Hz raycast AudioEffectLowPassFilter occlusion, Area3D Reverb buses, and 4-bus sidechain ducking.",
        unreal: "Assign Binaural HRTF SoundAttenuation with Occlusion Low-Pass (900Hz, 0.18s interp), place room AudioVolumes for Reverb, build no-repeat pitch-modulated MetaSound foley pools, and duck Music via SoundMix.",
        unity: "Enable 3D Spatial Blend + HRTF plugin, pool non-repeating surface AudioClips with ±8% pitch jitter, add 10Hz Linecast AudioLowPassFilter occlusion + AudioReverbZones, and enable AudioMixer Duck Volume on Music.",
        blender: "Place 3D OpenAL Speaker objects for spatial pre-vis, vary VSE footstep pitch 0.94–1.06 across surface layers, automate low-pass muffled transitions behind doors, and keyframe -5dB music ducking under dialogue.",
        threejs: "Use THREE.PositionalAudio with panner.panningModel = 'HRTF', pool non-repeating foley with randomized playbackRate (0.92–1.08), run 10Hz raycast BiquadFilterNode low-pass occlusion, and duck musicGain during heavy SFX/voice."
      }
    },
    {
      id: "fix-fps",
      symptom: "Frame rate crashes to 15 FPS when AI populates a rich level",
      cause: "Hundreds of individual un-instanced meshes creating huge draw calls, ultra-dense poly counts far away, no culling, and giant uncompressed 4K textures.",
      quickFix: "Batch repeated props with GPU Instancing, enforce 3-tier LODs, enable Occlusion Culling / Streaming, and pack ORM textures into compressed atlases.",
      relatedTerms: ["gpu-instancing", "lod-impostors", "occlusion-culling", "texture-atlasing"],
      imageFix:
        "cleanly composed expansive game world showcasing vast repeating architectural/foliage detail receding gracefully into optimized distant silhouettes",
      engineFix: {
        roblox: "Enable Workspace.StreamingEnabled (Opportunistic), reuse identical MeshPart AssetIds so Roblox auto-instances them, set RenderFidelity = Automatic on distant props, pack trim-sheet SurfaceAppearances, and cap active shadow-casting lights.",
        godot: "Batch all repeated trees/rocks/clutter into MultiMeshInstance3D, enable Mesh LOD generation + Visibility Ranges, bake OccluderInstance3D walls for occlusion culling, and pack ORM textures with VRAM Compression (VRAM Compressed).",
        unreal: "Enable Nanite + HLODs on static architecture/foliage, scatter repeated props via Instanced Static Meshes (ISM/HISM), enable Hardware Occlusion Culling, and enforce Virtual Texturing + ORM channel packing with sensible Max Texture Size.",
        unity: "Enable GPU Instancing / SRP Batcher on repeated materials, attach LODGroup (LOD0/LOD1/LOD2/Culled) to hero/foliage prefabs, bake Occlusion Culling cells, and pack Metallic/AO/Smoothness into BC7/ASTC compressed atlases.",
        blender: "Use Alt+D Linked Duplicates / Collection Instances and Geometry Nodes Instances (never Shift+D full mesh copies!), swap distant assets via Viewport/Render LOD switches, pack UDIM/Trim sheets, and cap Cycles Texture Limit.",
        threejs: "Collapse all repeated props/foliage into THREE.InstancedMesh (1 draw call!), wrap distant hero assets in THREE.LOD, enable frustumCulled + portal/zone toggling, and serve KTX2 (Basis Universal) compressed texture atlases."
      }
    }
  ],

  comparisons: [
    {
      id: "comp-01",
      num: "COMPARISON 01",
      eyebrow: "BUILD A SHOT",
      title: "Add one detail at a time",
      intro:
        "Great prompting is rarely about stuffing 40 buzzwords into a paragraph. Start with a clean, grounded base subject and camera angle—then layer one high-impact visual cue at a time so every phrase earns its place.",
      tldr:
        "Lock subject + framing first, then stack separation (rim light), surface response (wet floor), and optical focus (shallow bokeh) one clause at a time.",
      gridCols: 2,
      steps: [
        {
          stepNum: "01",
          label: "Base shot",
          image: "images/comp01_01_base.jpg",
          visualType: "photo",
          delta: "Clean subject + setting + neutral light",
          whatChanged:
            "Establishes clear silhouette, three-quarter camera angle, neutral overhead illumination, and uncluttered workshop background. Accurate, but visually flat.",
          imagePrompt:
            "Low three-quarter photograph of a classic 1960s mustard-yellow vintage European sports coupe parked on a dry concrete floor inside a dimly lit tiled industrial workshop, soft even overhead lighting, clean uncluttered background, crisp focus throughout.",
          gameDevPrompt:
            "Set up a 3D showcase scene with a low three-quarter camera (35mm FOV) framing the hero vehicle centered on a dry matte concrete floor (roughness 0.88, metalness 0.0) inside a dark tiled workshop with a single neutral overhead soft key light."
        },
        {
          stepNum: "02",
          label: "+ Rim light",
          image: "images/comp01_02_rim.jpg",
          visualId: "comp01_02_rim",
          visualType: "photo",
          delta: "Added: crisp golden-white backlight along the roofline & silhouette",
          whatChanged:
            "A narrow bright backlight separates the upper silhouette, roof pillar, and hood edge from the dark workshop walls—instantly adding 3D depth without brightening the whole room.",
          imagePrompt:
            "Low three-quarter photograph of a classic 1960s mustard-yellow vintage European sports coupe parked on a dry concrete floor inside a dimly lit tiled industrial workshop, soft overhead key light, plus a crisp golden-white rim light from behind carving a glowing highlight along the roofline and upper silhouette.",
          gameDevPrompt:
            "Keep the base workshop scene and add a warm directional rim light (4200K, intensity 2.8) positioned behind and slightly above the vehicle aimed toward the camera to create a sharp Fresnel edge highlight separating the chassis silhouette from the dark background."
        },
        {
          stepNum: "03",
          label: "+ Wet surface",
          image: "images/comp01_02_rim.jpg",
          visualId: "comp01_03_wet",
          visualType: "composite",
          delta: "Added: rain-slicked dark puddles reflecting chassis & lamps",
          whatChanged:
            "Lowering floor roughness in puddles introduces vertical light streaks and inverted reflections under the tires, doubling visual richness and grounding the car in the space.",
          imagePrompt:
            "Low three-quarter photograph of a classic 1960s mustard-yellow vintage European sports coupe parked on a freshly rain-slicked wet concrete floor with dark mirror puddles reflecting the yellow bodywork and warm overhead lamps, dimly lit tiled workshop, crisp golden-white rim light along the roofline.",
          gameDevPrompt:
            "Upgrade the workshop floor material with a puddle mask blending dry concrete (roughness 0.88) and wet puddles (roughness 0.06, subtle normal ripple map), and enable planar reflection or SSR so the yellow car body and overhead lights reflect cleanly across the wet floor."
        },
        {
          stepNum: "04",
          label: "+ Shallow bokeh",
          image: "images/comp01_02_rim.jpg",
          visualId: "comp01_04_bokeh",
          visualType: "composite",
          delta: "Added: 85mm f/1.4 shallow depth of field melting background lights into golden orbs",
          whatChanged:
            "Opening the virtual aperture compresses background clutter into creamy golden bokeh circles, locking 100% of viewer attention onto the tack-sharp bodywork and wet reflections.",
          imagePrompt:
            "Low three-quarter photograph of a classic 1960s mustard-yellow vintage European sports coupe parked on a rain-slicked wet workshop floor with shimmering reflections, crisp golden-white rim light along the roofline, shot on 85mm lens at f/1.4 shallow depth of field melting distant warm workshop lights into large creamy golden circular bokeh orbs, car tack-sharp.",
          gameDevPrompt:
            "Add cinematic post-processing Depth of Field locked onto the hero car's focal distance (aperture f/1.4, focal length 85mm, hexagonal/circular bokeh kernel) with warm emissive background workshop bulbs so distant lights blur into soft golden bokeh orbs while keeping the foreground vehicle sharp."
        }
      ]
    },
    {
      id: "comp-02",
      num: "COMPARISON 02",
      eyebrow: "LIGHT SOURCES",
      title: "Where is the light coming from?",
      intro:
        "Simply prompting 'dramatic lighting' forces the AI to guess. Naming the physical emitter geometry—a bare point bulb, a tight theatrical spotlight, or a broad studio softbox—gives you exact control over specular highlight shape, falloff radius, and shadow softness.",
      tldr:
        "Small emitters make tiny highlights and sharp shadows; large emitters wrap broad specular reflections and feather shadows smoothly.",
      gridCols: 3,
      steps: [
        {
          stepNum: "01",
          label: "Point light",
          image: "images/comp02_01_point.jpg",
          visualType: "photo",
          delta: "Omnidirectional radial falloff • tiny crisp specular pinpoint",
          whatChanged:
            "Light radiates evenly in all directions from a tiny source, producing inverse-square brightness falloff across the floor, a small bright dot highlight on the sphere, and a moderately firm shadow.",
          imagePrompt:
            "Minimalist studio photograph of a glossy deep burgundy ceramic sphere on a dark matte charcoal floor in a dark studio, lit by a single bare overhead-left point light bulb, radial inverse-square light falloff across the floor, small pinpoint specular highlight, clean spreading shadow.",
          gameDevPrompt:
            "Illuminate the subject with a single PointLight (physically correct decay = 2, radius 0.15) positioned upper-left, producing radial floor falloff, a small crisp specular dot on glossy materials, and omnidirectional shadow casting."
        },
        {
          stepNum: "02",
          label: "Hard spotlight",
          image: "images/comp02_02_spot.jpg",
          visualType: "photo",
          delta: "Focused narrow cone • sharp shadow edge • deep surrounding darkness",
          whatChanged:
            "A narrow beam cuts a theatrical pool of intense light onto the floor while plunging the rest of the studio into pitch darkness—ideal for horror, stealth, and dramatic reveals.",
          imagePrompt:
            "Minimalist studio photograph of a glossy deep burgundy ceramic sphere on a dark matte charcoal floor, lit by a narrow focused theatrical hard spotlight from upper-left carving a tight bright circular pool of light surrounded by deep blackness, razor-sharp high-contrast cast shadow.",
          gameDevPrompt:
            "Replace ambient lighting with a focused SpotLight (inner cone 14 deg, outer penumbra 0.12, high shadow-map resolution 2048x2048, tight shadow bias) aimed at the subject to carve a bright circular pool surrounded by near-black darkness with crisp shadow edges."
        },
        {
          stepNum: "03",
          label: "Soft area light",
          image: "images/comp02_01_point.jpg",
          visualId: "comp02_03_area",
          visualType: "shader",
          delta: "Large rectangular softbox • window-shaped highlight • buttery shadow",
          whatChanged:
            "A physically large rectangular emitter reflects its actual geometric shape across glossy curves and produces ultra-soft, heavily feathered contact shadows—the signature of luxury product design and realistic windows.",
          imagePrompt:
            "Minimalist studio photograph of a glossy deep burgundy ceramic sphere on a dark matte charcoal floor, lit by a large rectangular overhead studio softbox area light, crisp wide rectangular specular reflection wrapping across the sphere's curve, buttery feathered soft shadow underneath.",
          gameDevPrompt:
            "Use a RectAreaLight (width 2.5m, height 1.5m, positioned overhead-left) with LTC area-light specular shading and soft percentage-closer soft shadows (PCSS) so glossy surfaces display a true rectangular reflection and wide feathered shadows."
        }
      ]
    },
    {
      id: "comp-03",
      num: "COMPARISON 03",
      eyebrow: "MATERIALS & PBR",
      title: "How surfaces answer light",
      intro:
        "In Physically Based Rendering (PBR) and real photography, you never 'see' a material directly—you see how its microscopic roughness, clearcoat layer, and metallic conductivity reshape the exact same room light.",
      tldr:
        "Hold the lighting constant and specify Roughness, Clearcoat, and Metalness explicitly to eliminate 'plastic AI sheen.'",
      gridCols: 3,
      steps: [
        {
          stepNum: "01",
          label: "Matte terracotta clay",
          image: "images/comp03_01_clay.jpg",
          visualType: "photo",
          delta: "High roughness (~0.92) • dielectric • zero mirror reflection",
          whatChanged:
            "Microscopic pores scatter incoming light equally in all directions (diffuse reflection). The studio window vanishes into a soft powdery gradient across the clay grain.",
          imagePrompt:
            "Minimalist studio photograph of an oval pebble sculpture made of unglazed matte terracotta clay, fine powdery pores catching soft upper-left window light with zero specular glare, resting on a gray concrete plinth against a deep matte slate-blue backdrop.",
          gameDevPrompt:
            "Configure a PBR dielectric material: metalness 0.0, roughness 0.92 with a subtle micro-porous bump/normal map and muted terracotta albedo (#B45A3C) so light scatters diffusely with zero harsh specular hot spots."
        },
        {
          stepNum: "02",
          label: "Glazed red ceramic",
          image: "images/comp03_02_glazed.jpg",
          visualType: "photo",
          delta: "Dual-layer Clearcoat (roughness ~0.04) over rich colored base",
          whatChanged:
            "A thin transparent glaze sits over deep red pigment: white un-tinted window light bounces sharply off the top clearcoat while red color shows cleanly underneath.",
          imagePrompt:
            "Minimalist studio photograph of an oval pebble sculpture finished in glossy glazed crimson-red ceramic enamel, crisp bright rectangular white window reflection sitting sharply on top of the deep red surface, resting on a gray concrete plinth against deep matte slate-blue.",
          gameDevPrompt:
            "Use a Physical PBR material with deep crimson base albedo (#9A1612), metalness 0.0, roughness 0.22, plus clearcoat 1.0 and clearcoatRoughness 0.04 so un-tinted sharp environment reflections ride cleanly on top of the colored base."
        },
        {
          stepNum: "03",
          label: "Brushed titanium metal",
          image: "images/comp03_03_metal.jpg",
          visualType: "photo",
          delta: "Metallic (~0.95) • directional anisotropic micro-grooves",
          whatChanged:
            "Conductive metals reflect nearly all light as specular tint rather than diffuse color. Fine parallel brush lines stretch reflections perpendicular to the grain, picking up the room's slate-blue tone.",
          imagePrompt:
            "Minimalist studio photograph of an oval pebble sculpture crafted from finely brushed raw titanium metal, directional micro-grooves stretching cool metallic specular sheen and picking up the slate-blue studio ambience, resting on a gray concrete plinth against deep slate-blue.",
          gameDevPrompt:
            "Configure a conductive PBR material: metalness 0.96, roughness 0.28, anisotropy 0.75 with a directional brushed-grain tangent/roughness map and cool titanium reflectance tint (#B8C0C8) driven by an IBL environment map."
        }
      ]
    }
  ],

  terms: [
    // ================= CHAPTER 01: LIGHTING & RADIANCE =================
    {
      id: "global-illumination",
      num: "01",
      chapterId: "lighting",
      categoryTag: "LIGHT PHYSICS",
      title: "Global Illumination (GI) & Bounce Light",
      image: "images/term_01_gi.jpg",
      visualType: "photo",
      gpuCost: "High (Real-Time) / Low (Baked)",
      tldr: "Light doesn't stop on first hit—it bounces off colored surfaces and softly tints nearby shadows.",
      photoCue: "Notice how direct sunlight striking the red brick wall on the left bounces a warm peach-orange glow onto the shaded white plaster wall beside it.",
      inDepth:
        "Direct lighting alone produces harsh, lifeless black shadows typical of early 3D games and flat AI renders. Global Illumination (GI) models indirect light—photons ricocheting off floors, walls, and ceilings, picking up each surface's pigment and pouring that tinted warmth into shadowed corners.\n\nWhen prompting images or game engines, naming the *source surface of the bounce* ('warm terracotta bounce light spilling into cool shaded alcoves') immediately tricks the brain into reading the scene as physically real. Avoid asking for pure black shadows in daytime scenes; real shadows are always filled with sky or surface bounce.",
      proTip: "Always pair a bright colored sunlit surface with a neutral shaded surface nearby to make GI unmistakably readable.",
      trySnippet: "warm terracotta bounce light spilling softly into shaded plaster corners",
      imagePrompt:
        "Architectural daylight photograph of [SUBJECT], direct afternoon sunlight striking a warm terracotta surface and casting rich indirect orange-peach global illumination bounce light into the adjacent shaded white walls, natural soft shadow fill, realistic light transport, shot on 35mm lens. Avoid: crushed pitch-black daytime shadows, flat uniform ambient fill.",
      gameDevPrompt:
        "Enable physically believable Global Illumination for [SCENE]. In Unreal Engine 5 use Lumen Software/Hardware GI with diffuse color boost 1.2; in Unity/Godot bake Lightmaps (Progressive/SDFGI) with at least 3 indirect bounces; in Three.js combine a HemisphereLight with baked lightmap textures or strategically placed low-intensity warm fill lights near sunlit colored walls to simulate color bleeding.",
      builderTokenImage: "realistic global illumination with warm indirect bounce light tinting shaded areas",
      builderTokenGame: "Multi-bounce Global Illumination (Lumen/SDFGI/baked lightmaps or bounce fill lights) so sunlit colored walls bleed subtle indirect tint into shadow regions"
    },
    {
      id: "volumetric-lighting",
      num: "02",
      chapterId: "lighting",
      categoryTag: "ATMOSPHERIC LIGHT",
      title: "Volumetric Lighting (God Rays)",
      image: "images/term_02_volumetric.jpg",
      visualType: "photo",
      gpuCost: "Medium–High",
      tldr: "Visible shafts of light slicing through dust, mist, or smoke to give empty air tangible depth.",
      photoCue: "Follow the crisp diagonal beams cutting cleanly from the tall arched windows across the dark interior, illuminating floating dust motes mid-air.",
      inDepth:
        "In a vacuum, light beams are completely invisible until they hit a solid object. Volumetric lighting—commonly called god rays or crepuscular rays—happens when suspended particles like dust, fog, steam, or pollen scatter light toward the camera along the beam's path.\n\nIn game design, volumetric shafts do double duty: they create instant cinematic drama AND act as subtle diegetic wayfinding (players instinctively walk toward bright shafts of light). The secret to keeping it classy instead of soupy is contrast: volumetric beams only read cleanly against a darker background behind them.",
      proTip: "Pair volumetric rays with a clear occluder (blinds, cathedral arches, dense canopy) and a dark backdrop behind the beams.",
      trySnippet: "dramatic volumetric god rays slicing diagonally through dusty air",
      imagePrompt:
        "Cinematic interior photograph of [SUBJECT], dramatic shafts of golden morning volumetric sunlight slicing diagonally through tall narrow openings into hazy dusty air, illuminated floating dust motes, deep dark background providing crisp beam contrast, atmospheric depth. Avoid: washed-out milky fog covering the whole image.",
      gameDevPrompt:
        "Implement volumetric lighting (god rays) in [SCENE]: enable Volumetric Fog on the primary DirectionalLight (scattering intensity 0.8–1.4, anisotropy 0.65 for forward Mie scattering) with subtle 3D noise density modulation so shafts slice cleanly through window occluders without washing out midtones. For lightweight WebGL/Three.js, layer soft additive cone meshes with a view-angle Fresnel fade shader and drifting dust-mote particles.",
      builderTokenImage: "crisp volumetric god rays slicing diagonally through hazy dusty air against dark shadow areas",
      builderTokenGame: "Volumetric fog / crepuscular light shafts with forward Mie scattering (anisotropy ~0.65) and subtle floating dust particles"
    },
    {
      id: "ibl-hdri",
      num: "03",
      chapterId: "lighting",
      categoryTag: "ENVIRONMENT LIGHT",
      title: "Image-Based Lighting (IBL) & HDRI",
      image: "",
      visualId: "term_03_ibl",
      visualType: "shader",
      gpuCost: "Low (Pre-filtered)",
      tldr: "Wrap a 360-degree high-dynamic-range environment photo around your scene so every reflective surface naturally belongs in its world.",
      photoCue: "Look across the curved stainless steel kettle—it mirrors the green tree canopy, bright sky gaps, and woodland floor from every angle.",
      inDepth:
        "A chrome sword or wet helmet rendered with only 2 or 3 game lights looks cheap and plastic because real-world reflections contain thousands of bright and dark patches—sky gaps, windows, foliage, neon signs, and ground shadows. Image-Based Lighting (IBL) solves this by wrapping a 360° High Dynamic Range Image (HDRI) sphere around the scene.\n\nBecause an HDRI stores true brightness ratios (where the sun can be 100× brighter than surrounding clouds), reflective surfaces automatically capture accurate specular highlights and ambient color harmony. In game dev, dropping in a matched HDRI environment map is the single fastest zero-budget upgrade to make 3D assets look grounded.",
      proTip: "Never render chrome, glass, or glossy paint in an empty black void—always name what environment is reflected on the surface.",
      trySnippet: "curved polished metal reflecting the surrounding forest canopy and bright sky gaps",
      imagePrompt:
        "Close-up editorial photograph of [SUBJECT] featuring polished reflective surfaces illuminated by natural 360-degree environment lighting, crisp distorted reflections of the surrounding sky, foliage, and bright window highlights wrapping seamlessly across curved contours, realistic HDR dynamic range.",
      gameDevPrompt:
        "Configure Image-Based Lighting (IBL) using a pre-filtered 32-bit EXR/HDR environment map matching [SCENE] mood (via Three.js PMREMGenerator + scene.environment, Unity Reflection Probes, Unreal SkyLight, or Godot WorldEnvironment). Keep environmentIntensity around 0.7–1.0 so glossy and metallic materials pick up rich 360° reflections without flattening key shadows.",
      builderTokenImage: "rich 360-degree image-based environment lighting wrapping natural sky and surrounding reflections across curved surfaces",
      builderTokenGame: "HDRI Image-Based Lighting (PMREM/SkyLight/Reflection Probe) matched to scene mood for cohesive 360° ambient and specular reflections"
    },
    {
      id: "emissive-neon",
      num: "04",
      chapterId: "lighting",
      categoryTag: "PRACTICAL LIGHT",
      title: "Emissive & Practical Neon Lighting",
      image: "",
      visualId: "term_04_emissive",
      visualType: "shader",
      gpuCost: "Low–Medium",
      tldr: "Let visible in-world light sources—neon tubes, computer monitors, lanterns, lava—actually cast colored light onto nearby surfaces.",
      photoCue: "Every puddle, pipe, and brick edge in the dark alley is painted in magenta or cyan directly corresponding to the nearest glowing neon sign.",
      inDepth:
        "In cinematography, a 'practical light' is a light fixture that appears directly inside the frame (lamps, car headlights, torches, glowing screens, neon signs). When you light a dark scene primarily with practical emissive sources instead of invisible floating sun lights, every shadow makes intuitive spatial sense.\n\nA common game-dev mistake is setting a mesh's Emissive color high without giving it real light contribution—creating a glowing sticker that illuminates nothing around it. Pair emissive materials with nearby colored fill lights (or Lumen/area lights) plus subtle bloom so the object genuinely radiates energy into the room.",
      proTip: "Limit practical color palettes to 2 complementary accents (e.g., warm amber + cool cyan, or magenta + teal) so neon scenes stay legible instead of muddy.",
      trySnippet: "lit exclusively by glowing magenta and cyan practical neon signs casting colored pools on wet brick",
      imagePrompt:
        "Moody night photograph of [SUBJECT], lit exclusively by glowing practical neon signage and luminous in-world fixtures casting rich pools of magenta and electric-cyan light onto surrounding damp textures and dark surfaces, deep unlit shadows between light pools, authentic color spill.",
      gameDevPrompt:
        "Light [SCENE] using practical emissive sources: give glowing fixtures an HDR emissive intensity (2.5–6.0) paired with matching localized PointLights/RectAreaLights (short decay distance) or emissive GI contribution so each fixture casts physically grounded colored light pools onto adjacent geometry, topped with selective threshold Bloom.",
      builderTokenImage: "dramatic practical emissive light sources casting localized pools of contrasting colored light onto nearby dark surfaces",
      builderTokenGame: "Practical HDR emissive fixtures paired with localized matching fill lights and subtle bloom so glowing objects illuminate surrounding surfaces"
    },

    // ================= CHAPTER 02: SHADOWS & OCCLUSION =================
    {
      id: "ambient-occlusion",
      num: "05",
      chapterId: "shadows",
      categoryTag: "DEPTH & GROUNDING",
      title: "Ambient Occlusion (AO)",
      image: "images/term_05_ao.jpg",
      visualType: "photo",
      gpuCost: "Low–Medium",
      tldr: "Soft shadow darkening tucked into tight corners, cracks, and joints where ambient sky light struggles to reach.",
      photoCue: "Even on pure white clay geometry with zero direct sun, notice the soft dark shading nesting inside wall corners, bookshelf cubbies, and under every chair leg.",
      inDepth:
        "Walk into any softly lit room and look where the wall meets the ceiling or where two books sit pressed together: you'll see a subtle dark crease. That's Ambient Occlusion (AO)—ambient light arrives from all directions, and tight crevices physically block most of that hemisphere from reaching inside.\n\nWithout AO, 3D objects appear to float eerily above floors and architectural joints vanish into flat paste. Modern games combine baked AO texture maps (for micro-crevices on assets) with real-time screen-space techniques like GTAO or HBAO+ for dynamic objects. Keep AO subtle—overcranked black halos around characters scream '2011 game engine.'",
      proTip: "Prompt for 'subtle crevice shadowing and soft corner occlusion' to add instant architectural weight without adding harsh directional shadows.",
      trySnippet: "soft ambient occlusion darkening inside architectural corners, crevices, and beneath resting objects",
      imagePrompt:
        "Clean studio architectural visualization of [SUBJECT] under soft diffuse ambient light, pronounced subtle ambient occlusion darkening tucked neatly into wall corners, tight structural joints, fabric folds, and underneath grounded objects, crisp sculptural volume and tactile depth.",
      gameDevPrompt:
        "Enable high-quality Ambient Occlusion in [SCENE] (GTAO or HBAO+ post-process with radius 0.35–0.6m, intensity 0.7–1.0, plus baked AO texture maps on static meshes multiplied into indirect diffuse only—never direct sunlight) so corners, crevices, and resting props feel physically anchored without muddy dark halos.",
      builderTokenImage: "crisp ambient occlusion shading grounding every corner, crevice, and contact edge",
      builderTokenGame: "Ground-Truth Ambient Occlusion (GTAO/HBAO+) + baked asset AO maps applied to indirect lighting for crisp corner and crevice depth"
    },
    {
      id: "contact-shadows",
      num: "06",
      chapterId: "shadows",
      categoryTag: "SHADOW REALISM",
      title: "Contact Shadows & Penumbra",
      image: "images/term_06_contact.jpg",
      visualType: "photo",
      gpuCost: "Low–Medium",
      tldr: "Shadows are darkest and razor-sharp right where an object touches a surface, then gradually soften and blur the farther away they stretch.",
      photoCue: "Compare the pitch-dark, crisp outline directly under the ceramic mug's rim with the wide, feathery, blurred shadow tail stretching across the oak wood.",
      inDepth:
        "Two tiny details separate photorealistic renders from 'floating CGI': the **contact shadow** (the razor-thin, near-black crease right at the point of physical contact) and **distance-dependent penumbra** (shadows starting sharp near the caster and blurring progressively as distance increases, caused by the finite physical width of the light source).\n\nStandard game shadow maps often suffer from 'Peter Panning' (shadow bias pushing the shadow slightly away from feet or tires, making them look like they hover). Adding screen-space contact shadows and PCSS (Percentage-Closer Soft Shadows) completely fixes floating props and gives every object believable physical weight.",
      proTip: "If an AI image or 3D asset looks 'pasted on,' 9 times out of 10 it is missing a crisp dark contact shadow right under its base.",
      trySnippet: "razor-dark contact shadow where base meets surface, softening smoothly into a blurred penumbra",
      imagePrompt:
        "Close-up natural-light photograph of [SUBJECT] resting solidly on a textured surface, displaying a razor-sharp dark contact shadow right along the physical seam of touch that smoothly feathers outward into a progressively softer, wider blurred penumbra shadow, authentic physical weight.",
      gameDevPrompt:
        "Eliminate floating geometry in [SCENE] by enabling Screen-Space Contact Shadows (length 0.08–0.15m) combined with PCSS / VSM soft shadow filtering so shadows remain crisp and tightly anchored at contact points while naturally softening with blocker distance. Tune normalBias carefully to prevent shadow acne and Peter Panning.",
      builderTokenImage: "tight dark contact shadows grounding every object, feathering smoothly into soft distance-blurred penumbras",
      builderTokenGame: "Screen-space Contact Shadows + PCSS distance-softened penumbras with tuned shadow bias to eliminate floating objects"
    },
    {
      id: "chiaroscuro",
      num: "07",
      chapterId: "shadows",
      categoryTag: "DRAMATIC CONTRAST",
      title: "Chiaroscuro / Hard Dramatic Key",
      image: "",
      visualId: "term_07_chiaroscuro",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Bold, unapologetic contrast between intense pools of light and deep velvet darkness—sculpting drama and mystery.",
      photoCue: "Notice how razor-sharp venetian-blind shadow stripes slice across the wall and silhouette, leaving over half the frame in deep expressive shadow.",
      inDepth:
        "Borrowed from Renaissance painting (Caravaggio) and perfected by 1940s film noir, chiaroscuro uses a single strong, hard directional key light with minimal fill light so 60–75% of the frame falls into deep shadow. Instead of lighting everything evenly, you deliberately hide information so the viewer's eye snaps straight to the lit focal point.\n\nIn horror games, stealth titles, and thriller cinematics, chiaroscuro works well and stays light on GPU budgets because fewer active lights are needed. Use gobos (cookie textures like window slats, tree branches, or grates) in front of a spotlight to give flat walls graphic shadow structure.",
      proTip: "Use the word 'gobo' or name a specific shadow pattern ('venetian blind stripes', 'dappled leaf shadows') to give hard light graphic shape.",
      trySnippet: "high-contrast chiaroscuro lighting with stark venetian-blind shadow stripes and deep noir shadows",
      imagePrompt:
        "Dramatic high-contrast chiaroscuro film still of [SUBJECT], single hard directional key light casting razor-sharp graphic shadow patterns across textured walls, 70 percent of frame sculpted in deep rich noir shadows, minimal fill light, intense emotional tension and silhouette clarity.",
      gameDevPrompt:
        "Design a high-contrast chiaroscuro lighting setup for [SCENE]: reduce ambient/sky fill intensity to near-zero (0.05–0.12), place a single hard SpotLight or DirectionalLight with a high-res shadow map and a projected light cookie/gobo texture (slats, grate, or branches), letting deep shadows carve negative space around the lit focal area.",
      builderTokenImage: "high-contrast chiaroscuro lighting with a single hard directional key carving deep dramatic shadows",
      builderTokenGame: "Chiaroscuro lighting: near-zero ambient fill paired with a single hard key light and projected gobo/cookie shadow pattern"
    },
    {
      id: "caustics",
      num: "08",
      chapterId: "shadows",
      categoryTag: "REFRACTED LIGHT",
      title: "Caustics",
      image: "",
      visualId: "term_08_caustics",
      visualType: "shader",
      gpuCost: "Medium (Animated Texture) / High (Ray-Traced)",
      tldr: "Bright, shimmering webs of focused light projected onto surfaces after bending through moving water or curved glass.",
      photoCue: "Look at the lacy, bright network of refracted light ribbons projected across the submerged blue pool floor tiles.",
      inDepth:
        "When sunlight passes through ripples on water or curves inside a wine glass, the curved surface acts like hundreds of tiny moving lenses—concentrating photons into bright moving filaments called caustics (with darker dimples between them).\n\nCaustics give underwater levels, lakeside docks, pools, and glass-filled rooms convincing light motion. In real-time games, true ray-traced caustics are expensive, so studios typically approximate them by projecting two scrolling, offset Voronoi/caustic noise textures from the sun's angle onto underwater geometry—with a subtle RGB chromatic split at the edges.",
      proTip: "Add subtle chromatic dispersion (faint cyan/orange edges on the bright caustic lines) to sell refraction in water and crystal.",
      trySnippet: "shimmering web of sunlit water caustics dancing across submerged stone and tiles",
      imagePrompt:
        "Sunlit photograph of [SUBJECT] illuminated by intricate, bright shimmering water caustics—lacy webs of refracted light ripples dancing across submerged surfaces and nearby walls, subtle prismatic edges, crystal-clear optical brilliance.",
      gameDevPrompt:
        "Add real-time animated water caustics to [SCENE]: project dual counter-scrolling tileable Voronoi caustic textures from the directional sun vector onto surfaces below the water plane, add slight RGB UV offset for chromatic dispersion, fade smoothly by depth and surface normal dot product, and apply gentle vertex/UV sine-wave distortion.",
      builderTokenImage: "bright shimmering water caustics projecting lacy refracted light webs across nearby surfaces",
      builderTokenGame: "Dual-scrolling projected Voronoi caustic shader with subtle RGB chromatic offset and depth-based fade below the waterline"
    },

    // ================= CHAPTER 03: MATERIALS, SHADERS & SURFACES =================
    {
      id: "subsurface-scattering",
      num: "09",
      chapterId: "materials",
      categoryTag: "TRANSLUCENT SHADER",
      title: "Subsurface Scattering (SSS)",
      image: "images/term_09_sss.jpg",
      visualType: "photo",
      gpuCost: "Medium",
      tldr: "Light penetrates slightly beneath a translucent surface, bounces inside, and glows warmly out through thin edges.",
      photoCue: "Watch how backlight pours right through the thin carved edges of the green jade and cream wax candle, creating a soft luminous inner glow.",
      inDepth:
        "Human ears backlit by sunset, marble statues, milk, jade, wax candles, tree leaves, and snow all look flat and chalky if rendered as purely opaque solids. Subsurface Scattering (SSS) simulates light entering the material, scattering through its interior pigment, and exiting nearby—softening harsh shadows and making thin regions glow from inside.\n\nIn character art, SSS fixes the stiff, waxy plastic look on skin. Even in stylized games, adding cheap wrap-lighting or a thickness-map backlight glow on foliage leaves and character ears makes organic materials read naturally.",
      proTip: "Always backlight translucent subjects—SSS barely shows under flat front lighting, but reads clearly under rim or side light.",
      trySnippet: "backlit translucent subsurface scattering glowing warmly along thin edges",
      imagePrompt:
        "Studio macro photograph of [SUBJECT] strongly backlit from behind, rich subsurface scattering allowing warm light to penetrate translucent edges and glow softly from within the material, velvety shadow transitions, organic luminous depth. Avoid: opaque chalky plastic appearance.",
      gameDevPrompt:
        "Implement Subsurface Scattering (SSS) on organic/translucent materials in [SCENE]: use a pre-integrated skin/foliage SSS profile or a custom thickness-map transmission approximation (`pow(saturate(dot(viewDir, -(lightDir + normal * distortion))), power) * thickness * tint`) so strong backlights softly illuminate thin edges like ears, leaves, wax, or crystal.",
      builderTokenImage: "luminous subsurface scattering where strong backlight penetrates translucent surfaces and glows along thin edges",
      builderTokenGame: "Subsurface Scattering (SSS) shader driven by a baked thickness map so backlighting glows softly through organic/translucent edges"
    },
    {
      id: "pbr-roughness-wear",
      num: "10",
      chapterId: "materials",
      categoryTag: "SURFACE STORYTELLING",
      title: "PBR Roughness & Microsurface Wear",
      image: "",
      visualId: "term_10_pbr",
      visualType: "shader",
      gpuCost: "Low (Texture Driven)",
      tldr: "Real objects never have one uniform glossiness—contrast matte paint, glossy scratched metal edges, oily smudges, and dusty crevices.",
      photoCue: "Notice how light catches the chipped silver metal edges sharply while dying softly on the chalky olive paint and powdery bolt recesses.",
      inDepth:
        "Beginners often spend most of their time tweaking Base Color (Albedo) and leave Roughness as a single flat slider. In practice, **most surface realism comes from the Roughness map.** Look at any real table, weapon, or metal plate—fingerprints are slightly shinier than matte plastic, worn corners expose smooth bare metal, and dust settles matte inside bolted seams.\n\nWhen prompting AI images or textures, explicitly describe *roughness contrast* ('matte scuffed paint chipped at the bevels to reveal shiny bare steel underneath, dusty crevices'). That single distinction removes the uniform 'CG plastic' look.",
      proTip: "Always specify at least TWO contrasting roughness states on a hero prop (e.g., matte weathered paint + bright scratched bare steel edges).",
      trySnippet: "weathered matte painted metal with glossy chipped steel edges, micro-scratches, and dusty crevices",
      imagePrompt:
        "Extreme macro photograph of [SUBJECT] showing hyper-realistic PBR microsurface wear: contrast between chalky high-roughness matte painted areas, chipped beveled edges revealing bright low-roughness bare metal underneath, faint oily handling smudges, and matte dust gathered inside recessed seams.",
      gameDevPrompt:
        "Author full PBR texture channels (Albedo, Normal, Roughness, Metalness, AO) for [ASSET] with deliberate roughness breakup: keep painted zones around roughness 0.65–0.85, drive edge-wear masks (via curvature) to expose bare metal (metalness 0.95, roughness 0.22–0.32), and pack matte dirt/dust (roughness 0.95) inside AO crevices.",
      builderTokenImage: "tactile PBR surface breakup contrasting matte weathered finishes, glossy scratched bare-metal edges, and dusty crevices",
      builderTokenGame: "Detailed PBR Roughness/Metalness breakup using curvature edge-wear masks (bare shiny metal edges) and crevice dirt (high-roughness dust)"
    },
    {
      id: "anisotropic-reflections",
      num: "11",
      chapterId: "materials",
      categoryTag: "MICRO-GROOVE SHADER",
      title: "Anisotropic Specular Reflections",
      image: "",
      visualId: "term_11_anisotropic",
      visualType: "shader",
      gpuCost: "Low–Medium",
      tldr: "Directional micro-grooves stretch circular reflections into sleek streaks or rotating bow-tie bands across brushed metal, vinyl, and hair.",
      photoCue: "Look at the classic bright hourglass / bow-tie specular band stretching cleanly across the circular brushed aluminum platter.",
      inDepth:
        "Most standard shaders are *isotropic*—meaning microscopic surface bumps point randomly in all directions, producing round specular highlights. But many real materials have aligned microscopic grooves: spun stainless steel pots, machined aluminum dials, brushed watch bezels, satin silk, and strands of human hair.\n\nThose parallel grooves stretch highlights perpendicular to the grain—creating the classic bow-tie gleam on a brushed metal knob or the horizontal light band across hair. Calling out 'anisotropic brushed metal' in prompts improves sci-fi UI hardware, audio gear, weapons, and hair rendering.",
      proTip: "Great for luxury industrial design, sci-fi machinery, vinyl records, sword blades, and realistic hair highlights.",
      trySnippet: "precision brushed aluminum with crisp bow-tie anisotropic specular highlights along concentric micro-grooves",
      imagePrompt:
        "Macro studio photograph of [SUBJECT] crafted from precision-machined brushed metal with unmistakable anisotropic specular reflections—crisp stretched hourglass light streaks radiating cleanly across fine directional micro-grooves under angled studio lighting.",
      gameDevPrompt:
        "Enable Anisotropic GGX specular shading on metallic/hair surfaces in [SCENE] (Three.js MeshPhysicalMaterial `anisotropy: 0.8` + tangent rotation map, Unreal Anisotropy material input, or Unity HDRP Lit Anisotropy with radial/linear tangent map) so highlights stretch cleanly perpendicular to brushed micro-grooves.",
      builderTokenImage: "directional brushed textures displaying stretched anisotropic specular light bands",
      builderTokenGame: "Anisotropic GGX specular shader with radial/linear tangent flow maps for brushed metals, machined hardware, and hair strands"
    },
    {
      id: "iridescence",
      num: "12",
      chapterId: "materials",
      categoryTag: "OPTICAL SHADER",
      title: "Iridescence & Thin-Film Interference",
      image: "",
      visualId: "term_12_iridescence",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Color shifts dramatically depending on your viewing angle—like soap bubbles, beetle wings, oil slicks, and pearlescent car paint.",
      photoCue: "Notice how the dark glossy curved surfaces shift fluidly across electric cyan, violet, emerald, and gold along their contours.",
      inDepth:
        "Unlike normal pigments that absorb certain colors, iridescence is *structural color* created by thin-film interference: light bounces off both the top and bottom of an ultra-thin transparent layer (nanometers thick), causing different wavelengths to reinforce or cancel out as your viewing angle changes.\n\nIn game art and sci-fi design, thin-film iridescence makes alien chitin, energy shields, heat-blued titanium exhausts, oil-slicked cyberpunk puddles, and magical armor feel instantly exotic—and computationally it's remarkably cheap, requiring just a Fresnel view-angle lookup into a spectral ramp.",
      proTip: "Put iridescence over a *dark* base material (obsidian, wet asphalt, dark beetle shell) so the shifting cyan/magenta/gold bands pop dramatically.",
      trySnippet: "iridescent thin-film sheen shifting between cyan, violet, and gold across dark curved contours",
      imagePrompt:
        "Dramatic macro photograph of [SUBJECT] featuring glossy dark surfaces coated in vivid iridescent thin-film interference—angle-dependent pearlescent bands of electric cyan, magenta, emerald, and gold shifting seamlessly across curved edges against a moody dark studio backdrop.",
      gameDevPrompt:
        "Add Thin-Film Iridescence to [MATERIAL] using MeshPhysicalMaterial (`iridescence: 1.0`, `iridescenceIOR: 1.35`, `iridescenceThicknessRange: [180, 520]`) or a lightweight Fresnel view-angle cosine palette (`dot(N, V)`) driving a spectral rainbow ramp layered over a dark low-roughness metallic/dielectric base.",
      builderTokenImage: "vivid iridescent thin-film interference shifting across cyan, violet, and gold at grazing angles",
      builderTokenGame: "Thin-film iridescence shader (physical iridescence IOR/thickness or Fresnel view-angle spectral ramp over dark glossy base)"
    },

    // ================= CHAPTER 04: REFLECTIONS & WATER =================
    {
      id: "fresnel-effect",
      num: "13",
      chapterId: "water",
      categoryTag: "GRAZING OPTICS",
      title: "Fresnel Effect",
      image: "images/term_13_fresnel.jpg",
      visualType: "photo",
      gpuCost: "Very Low",
      tldr: "Surfaces look transparent or matte when viewed straight-on, but turn into bright mirrors at shallow grazing angles.",
      photoCue: "Look down into the foreground lake and you see clear submerged pebbles; look farther out at a shallow grazing angle and the exact same water becomes a mirror of the sunset sky.",
      inDepth:
        "Pronounced 'fruh-NELL,' this law of physics governs *every* real-world surface—water, glass, wood floors, skin, fabric, and asphalt. Stand over a clear lake looking straight down and only ~2% of light reflects back, letting you see pebbles underwater. Drop your eye level near the horizon (a grazing angle) and reflectivity climbs toward 100%, turning the water into a mirror.\n\nIn shaders and 3D art, Fresnel (`pow(1.0 - dot(N, V), 5.0)`) is the core math behind realistic water, rim-lit velvet, glass windows, and holograms. Naming 'grazing-angle Fresnel reflections' in your prompts helps avoid uniformly glazed, unnatural water and floors.",
      proTip: "Pair Fresnel reflections with a low camera angle to maximize dramatic sky reflections across floors, lakes, and vehicle hoods.",
      trySnippet: "natural Fresnel transition from transparent foreground water to mirror-like sky reflections near the horizon",
      imagePrompt:
        "Low-angle landscape photograph of [SUBJECT] showcasing natural Fresnel optics: looking down into the near foreground shows crystal-clear transparent depth beneath the surface, while further out at shallow grazing angles the surface transitions seamlessly into a crisp bright mirror reflecting the sky.",
      gameDevPrompt:
        "Drive surface reflectivity in [SCENE] using Schlick's Fresnel approximation (`F0 + (1.0 - F0) * pow(1.0 - saturate(dot(N, V)), 5.0)`, with `F0 = 0.02` for water/dielectrics) to smoothly blend refracted/underwater color at steep angles into crisp sky/environment reflections at grazing angles.",
      builderTokenImage: "physically accurate Fresnel falloff—clear when viewed steeply, mirror-reflective at shallow grazing angles",
      builderTokenGame: "Schlick Fresnel term (F0 = 0.02 for water/glass) blending steep-angle transmission smoothly into grazing-angle reflections"
    },
    {
      id: "raytraced-reflections",
      num: "14",
      chapterId: "water",
      categoryTag: "MIRROR ACCURACY",
      title: "Ray-Traced Specular Reflections",
      image: "",
      visualId: "term_14_raytraced",
      visualType: "shader",
      gpuCost: "High",
      tldr: "True geometry-accurate reflections that mirror off-screen chandeliers, ceilings, and curved contours without screen-space clipping glitches.",
      photoCue: "Inspect the curved jet-black lacquer lid of the grand piano—every crystal chandelier and arched window reflects cleanly with true curved distortion.",
      inDepth:
        "For years, real-time games relied on Screen-Space Reflections (SSR), which could only reflect objects currently visible inside the camera frame—causing reflections to abruptly vanish near screen edges or whenever you looked down at a glossy floor. Ray-traced reflections actually shoot bounce rays into the full 3D scene, accurately reflecting ceilings above you, objects behind the camera, and curved multi-bounce mirrors.\n\nIn visual prompting, specifying exact reflected objects ('black lacquer lid mirroring overhead crystal chandeliers and tall arched windows') gives the AI concrete optical anchors so reflections look coherent rather than surreal hallucinated blobs.",
      proTip: "Always specify *what* is reflected inside mirrors, visors, and glossy black lacquer so the reflection reinforces the room's architecture.",
      trySnippet: "mirror-glossy black lacquer reflecting accurate inverted chandeliers and arched windows across curved contours",
      imagePrompt:
        "Editorial interior photograph of [SUBJECT] featuring ultra-glossy polished dark lacquer and mirror surfaces displaying ray-traced, distortion-accurate inverted reflections of overhead lighting and surrounding room architecture, crisp specular fidelity, zero visual artifacts.",
      gameDevPrompt:
        "Configure accurate high-gloss reflections for [SCENE]: enable Hardware Ray-Traced Reflections (or Lumen High-Quality Reflections / Hybrid SSR + Reflection Probe fallback) with roughness cutoff 0.45 and max 2 reflection bounces so curved glossy surfaces reflect off-screen ceilings and fixtures cleanly without edge-clipping artifacts.",
      builderTokenImage: "crisp distortion-accurate mirror reflections echoing overhead architecture across curved glossy surfaces",
      builderTokenGame: "Ray-traced or hybrid SSR + cubemap reflections (roughness cutoff 0.45) capturing accurate off-screen reflections without edge clipping"
    },
    {
      id: "wet-puddle-reflections",
      num: "15",
      chapterId: "water",
      categoryTag: "URBAN MOOD",
      title: "Planar Wet Puddle Reflections",
      image: "",
      visualId: "term_15_puddles",
      visualType: "shader",
      gpuCost: "Medium",
      tldr: "Rain-soaked puddles on dark rough asphalt act like broken mirrors—doubling vertical color, light, and moody cinematic atmosphere.",
      photoCue: "Notice the sharp contrast between gritty porous wet asphalt and the calm puddle mirroring warm lanterns and turquoise signage upside down.",
      inDepth:
        "There is an old rule of thumb in game graphics: night lighting plus wet ground adds depth quickly. It works because wet surfaces combine two strong visual cues on one ground plane: high roughness contrast (dry gritty stone vs. mirror-flat water puddles) plus elongated vertical streaks of reflected light that guide the player's eye down streets and alleys.\n\nThe key to believable puddles is *imperfection*: keep puddle edges irregular, blend a slightly damp darkened ring around each puddle (wet porous stone gets darker as water fills micro-pores), and add tiny concentric raindrop ripples so the water reads naturally.",
      proTip: "Mention 'darkened damp asphalt bordering irregular mirror puddles with faint raindrop ripples'—never make the whole street uniformly shiny like ice.",
      trySnippet: "rain-washed dark asphalt with irregular mirror puddles reflecting glowing signs and gentle raindrop ripples",
      imagePrompt:
        "Low-angle night street photograph of [SUBJECT] on a quiet rain-washed street, dark gritty damp asphalt contrasted with irregular still puddles acting as crisp planar mirrors reflecting glowing overhead signage upside down, delicate concentric raindrop ripples, rich nocturnal mood.",
      gameDevPrompt:
        "Build a rain-slicked ground shader for [SCENE]: use a noise/height-blended puddle mask that darkens porous wet asphalt albedo by 35% and drops roughness to 0.04 inside puddles while flattening the underlying asphalt normal map to pure horizontal water; layer animated procedural raindrop ripple normals and a planar reflection camera or SSR pass.",
      builderTokenImage: "rain-washed dark textured ground with irregular mirror puddles reflecting glowing lights and gentle raindrop ripples",
      builderTokenGame: "Height-masked wet puddle shader darkening damp porous edges, flattening puddle normals with animated raindrop ripples + planar/SSR reflections"
    },
    {
      id: "refraction-foam",
      num: "16",
      chapterId: "water",
      categoryTag: "WATER SHADER",
      title: "Refraction & Shoreline Foam",
      image: "",
      visualId: "term_16_refraction",
      visualType: "shader",
      gpuCost: "Medium",
      tldr: "Believable water needs three cues working together: bent submerged shapes (refraction), depth-based color absorption, and lacy white foam at intersections.",
      photoCue: "Notice how shallow water stays clear over bent boulders, deepens gradually into rich turquoise-teal with depth, and breaks into delicate white foam right along the rock edge.",
      inDepth:
        "Flat blue translucent planes immediately scream 'placeholder game water.' Real water is optically rich because light bends when entering it (refraction, IOR 1.333), red wavelengths are absorbed fastest as depth increases (shifting shallow clear water to emerald and deep navy), and turbulent collisions against rocks or sand trap tiny air bubbles as lacy white shoreline foam.\n\nIn game shaders, sampling the scene Depth Buffer (`sceneDepth - waterSurfaceDepth`) unlocks all three effects cleanly: use depth difference to drive exponential Beer-Lambert color absorption, warp screen UVs by water normals for refraction, and trigger animated Voronoi foam wherever depth approaches zero.",
      proTip: "Always name water clarity + depth gradient ('crystal clear shallows fading into deep turquoise') + shoreline foam in your prompts.",
      trySnippet: "crystal-clear refracted shallows fading into deep turquoise water with lacy white shoreline foam",
      imagePrompt:
        "Angled daylight photograph of [SUBJECT] beside crystal-clear coastal water showing optically refracted submerged rocks, smooth Beer-Lambert depth color absorption from transparent shallows to rich turquoise-teal, and delicate frothy white lace-like foam hugging the shoreline.",
      gameDevPrompt:
        "Create a stylized/realistic water shader for [SCENE] using the scene depth buffer (`waterDepth = sceneDepth - fragmentDepth`): apply exponential Beer-Lambert color absorption from clear shallow tint to deep teal, distort background screen UVs via dual-scrolling normal maps for refraction (IOR 1.333), and generate animated Voronoi shoreline intersection foam where `waterDepth < 0.45m`.",
      builderTokenImage: "optically refracted water shifting smoothly from crystal shallows to rich turquoise depths with lacy white shoreline foam",
      builderTokenGame: "Depth-buffer water shader with Beer-Lambert depth color absorption, normal-warped refraction (IOR 1.333), and depth-intersection shoreline foam"
    },

    // ================= CHAPTER 05: ATMOSPHERE, SKY & WORLD BUILDING =================
    {
      id: "atmospheric-perspective",
      num: "17",
      chapterId: "atmosphere",
      categoryTag: "SPATIAL DEPTH",
      title: "Atmospheric Perspective (Aerial Depth)",
      image: "",
      visualId: "term_17_aerial",
      visualType: "shader",
      gpuCost: "Very Low",
      tldr: "The farther away objects are, the lighter, lower-contrast, and cooler/hazier they become—creating a clear sense of distance.",
      photoCue: "Count the six overlapping mountain ridges: dark crisp evergreens up front step gradually lighter, softer, and cooler blue-lavender into the distant mist.",
      inDepth:
        "Used since Renaissance landscape painting and explained by Rayleigh scattering, Atmospheric Perspective gives open-world vistas (like *Breath of the Wild*, *Elden Ring*, or *Firewatch*) clear depth. Miles of air between the camera and a distant mountain scatter sky light into view, lifting dark shadows toward the sky color and muting saturation.\n\nIf distant mountains have the exact same jet-black shadows as foreground trees, the world flattens into a small diorama. Adding height-based exponential fog—and layering 3 to 5 distinct silhouette planes (foreground, midground, background, horizon)—makes even a modest game map read as wide and deep.",
      proTip: "Separate landscapes into clear dark-foreground → mid-contrast midground → pale misty horizon layers.",
      trySnippet: "layered mountain ridges receding into pale cool blue-lavender atmospheric haze with fading contrast",
      imagePrompt:
        "Sweeping wide landscape photograph of [SUBJECT] with dramatic atmospheric perspective: rich high-contrast dark foreground silhouettes stepping backward across multiple overlapping depth planes that progressively desaturate and brighten into pale cool blue-lavender aerial mist on the distant horizon.",
      gameDevPrompt:
        "Establish expansive scale in [SCENE] with Exponential Height Fog (`fogDensity` tuned gently, sky-matched inscattering color, subtle directional sun inscattering) so foreground darks stay crisp while distant silhouette planes progressively lose contrast and shift toward cool atmospheric haze.",
      builderTokenImage: "strong atmospheric perspective stepping layered silhouettes cleanly into pale hazy distance",
      builderTokenGame: "Exponential Height Fog with sky-matched aerial inscattering so foreground contrast stays crisp while distant silhouettes fade into haze"
    },
    {
      id: "golden-hour",
      num: "18",
      chapterId: "atmosphere",
      categoryTag: "TIME & COLOR TEMP",
      title: "Golden Hour Lighting",
      image: "",
      visualId: "term_18_goldenhour",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Low-angle warm amber sunlight paired with long, cool slate-blue shadows—nature's built-in complementary color palette.",
      photoCue: "Notice the low raking amber light skimming across the rocky grass and lighthouse, juxtaposed against long cool blue-gray shadows stretched across the cliff.",
      inDepth:
        "High noon overhead sunlight is notoriously unflattering: short stubby shadows, harsh flat white color, and zero directional rhythm. Just before sunset (or after sunrise), sunlight travels through a much thicker slice of Earth's atmosphere—scattering away cool blue wavelengths and leaving rich, low-angle warm amber-gold directional rays.\n\nMeanwhile, the shadows receive light solely from the cool blue dome of the overhead sky. That natural warm-key / cool-shadow split gives you effortless cinematic color contrast AND dramatic raking texture across grass, stone, and architecture.",
      proTip: "Explicitly pair *warm golden raking key light* with *cool slate-blue shadows* so the image doesn't turn uniformly orange.",
      trySnippet: "low-angle golden hour amber sunlight stretching long cool slate-blue shadows across the terrain",
      imagePrompt:
        "Cinematic landscape photograph of [SUBJECT] at golden hour just before sunset, low-angle warm amber-gold directional sunlight raking across textures and casting long cool slate-blue shadows, rich warm-vs-cool color temperature contrast, glowing horizon rim.",
      gameDevPrompt:
        "Set up Golden Hour lighting in [SCENE]: lower the DirectionalLight sun elevation to 8–14 degrees with warm color temperature (3200K–3800K, intensity 3.5–4.5), pair with a cool slate-blue HemisphereLight / SkyLight fill (7500K–9000K) for shadows, and enable physical Rayleigh/Mie sky scattering for a warm horizon glow.",
      builderTokenImage: "low-angle golden hour amber raking sunlight balanced against long cool slate-blue shadows",
      builderTokenGame: "Golden Hour sun rig: 10° elevation warm directional key (3400K) paired with cool blue sky hemisphere fill (8000K) and physical atmospheric sky"
    },
    {
      id: "environmental-storytelling",
      num: "19",
      chapterId: "atmosphere",
      categoryTag: "WORLD BUILDING",
      title: "Environmental Storytelling & Layered Clutter",
      image: "",
      visualId: "term_19_storytelling",
      visualType: "shader",
      gpuCost: "Medium (Draw Calls / Instancing)",
      tldr: "Tell a human story without a single line of dialogue using purposeful, lived-in props arranged in primary, secondary, and micro clutter layers.",
      photoCue: "Scan the desk: rolled blueprints, coffee ring stain, warm brass lamp, soldering iron, and taped photos immediately tell you *who* works here and that they stepped away minutes ago.",
      inDepth:
        "Empty symmetrical rooms feel like architectural CAD renders, not believable game worlds. Environmental storytelling builds history directly into the space using three prop tiers: **Primary** (furniture & architecture), **Secondary** (lamps, tools, blueprints, mugs), and **Micro Clutter** (loose screws, coffee stains, taped notes, dust, frayed cables).\n\nThe rule is *intentional clustering*: leave calm negative space for the eye to rest, then cluster meaningful narrative props near light sources and paths of human habit—making every corner whisper what happened right before the player arrived.",
      proTip: "Name 4–5 specific lived-in narrative objects instead of writing generic words like 'cluttered' or 'detailed.'",
      trySnippet: "lived-in workbench with rolled blueprints, stained coffee mug, warm brass architect lamp, and scattered tools",
      imagePrompt:
        "Intimate cinematic photograph of [SUBJECT] rich with environmental storytelling and intentional lived-in clutter: layered personal artifacts, worn notebooks, half-finished work, faint wear stains, and warm practical desk-lamp illumination creating cozy focal clusters balanced by calm shadowy negative space.",
      gameDevPrompt:
        "Populate [SCENE] using three-tier environmental storytelling asset dressing: primary hero structures, clustered secondary narrative props placed logically along human interaction zones, and instanced micro-clutter decals/debris (stains, notes, cables) concentrated near practical light pools while preserving clean player sightlines.",
      builderTokenImage: "rich environmental storytelling with intentional lived-in prop clusters, subtle wear, and narrative details",
      builderTokenGame: "Three-tier prop dressing (primary geometry, narrative prop clusters near light pools, instanced micro-clutter & surface decals)"
    },
    {
      id: "leading-lines-scale",
      num: "20",
      chapterId: "atmosphere",
      categoryTag: "COMPOSITION",
      title: "Leading Lines & Monumental Scale Contrast",
      image: "",
      visualId: "term_20_scale",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Pair a small human figure with strong architectural lines pointing toward a large landmark to establish monumental scale.",
      photoCue: "Your eye locks onto the lone cloaked traveler on the narrow stone bridge, then follows the bridge lines up into the towering misty citadel.",
      inDepth:
        "Without a familiar size reference, a 500-foot temple looks identical to a 10-inch tabletop miniature. Placing a small human figure (or birds, doorways, lanterns, stair steps) in the foreground gives the viewer's brain a scale ruler—making large architecture read at true size.\n\nPair that scale anchor with **leading lines** (bridges, roads, canyon walls, cables, colonnades) converging toward your focal landmark. In level design, this technique is called a 'weenie' (coined by Walt Disney Imagineers): a tall visible landmark that pulls players forward without needing a HUD waypoint marker.",
      proTip: "Put a tiny human silhouette in the lower third and shoot from a low wide-angle lens looking slightly upward to maximize monumental awe.",
      trySnippet: "tiny lone cloaked figure on a narrow bridge leading the eye toward a colossal towering citadel in mist",
      imagePrompt:
        "Dramatic wide-angle epic landscape composition of [SUBJECT]: a tiny lone human silhouette standing in the lower foreground on a narrow weathered pathway whose strong leading lines pull the eye directly toward a colossal, towering monolithic landmark rising into mist, breathtaking monumental scale contrast.",
      gameDevPrompt:
        "Compose the vistas in [SCENE] around monumental scale contrast and level-design leading lines: anchor a distant towering silhouette landmark on the horizon, route foreground roads/bridges/ruins to converge cleanly toward it, and place human-scaled props (steps, railings, lanterns, birds) nearby so players immediately feel the towering vertical scale.",
      builderTokenImage: "strong architectural leading lines and a tiny foreground human scale anchor framing a colossal distant landmark",
      builderTokenGame: "Vista composition using converging leading-line pathways, human-scaled foreground props, and a towering horizon landmark silhouette"
    },

    // ================= CHAPTER 06: CAMERA, LENS & POST-PROCESSING =================
    {
      id: "shallow-dof-bokeh",
      num: "21",
      chapterId: "camera",
      categoryTag: "OPTICS & LENS",
      title: "Shallow Depth of Field & Bokeh",
      image: "",
      visualId: "term_21_bokeh",
      visualType: "shader",
      gpuCost: "Medium",
      tldr: "Wide camera apertures lock razor focus on your hero subject while melting distracting backgrounds into creamy glowing light circles.",
      photoCue: "Every engraved scratch on the knight's steel visor is razor-sharp while distant courtyard torches dissolve into large soft golden bokeh discs.",
      inDepth:
        "Human vision and real cinema cameras never see near and far simultaneously in crisp focus. Shooting with a longer focal length (85mm–135mm) and wide aperture (`f/1.2` to `f/2.0`) compresses the focal plane into a thin slice—making your subject pop dramatically off the backdrop while turning out-of-focus specular highlights into lush circular or octagonal **bokeh** orbs.\n\nIn games, subtle Depth of Field shines during dialogues, cutscenes, photo modes, and weapon inspection screens—just avoid strong blur during fast gameplay where players need to read distant enemies.",
      proTip: "Specify BOTH focal length and aperture (e.g., '85mm lens at f/1.4')—image models respond far more accurately to real lens numbers than vague words like 'blurry background.'",
      trySnippet: "shot on 85mm f/1.4 shallow depth of field melting distant lights into creamy circular bokeh orbs",
      imagePrompt:
        "Dramatic close-up portrait photograph of [SUBJECT] shot on an 85mm prime lens at f/1.4 shallow depth of field, foreground subject details tack-sharp while distant warm point lights dissolve smoothly into large creamy circular bokeh orbs, natural optical falloff.",
      gameDevPrompt:
        "Add cinematic Bokeh Depth of Field post-processing for dialogue/cutscene cameras in [SCENE] (focal length 85mm, aperture f/1.4–f/2.0, auto-focus distance smoothly damped to the hero target, circular/6-blade bokeh highlight boost) with foreground blur clamped softly to avoid harsh edge bleeding.",
      builderTokenImage: "shot on 85mm f/1.4 shallow depth of field with tack-sharp focus and creamy circular background bokeh orbs",
      builderTokenGame: "Cinematic Bokeh Depth of Field post-process (85mm, f/1.4–2.0) focused smoothly on the active subject"
    },
    {
      id: "anamorphic-flare",
      num: "22",
      chapterId: "camera",
      categoryTag: "CINEMA OPTICS",
      title: "Anamorphic Lens Flare",
      image: "",
      visualId: "term_22_anamorphic",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Wide cylindrical cinema lenses stretch bright headlights and spotlights into iconic razor-thin horizontal blue streaks.",
      photoCue: "Trace the crisp cobalt-blue horizontal light streaks slicing edge-to-edge across the misty hangar directly from the rover's bright headlights.",
      inDepth:
        "Classic widescreen sci-fi and action films (*Blade Runner*, *Alien*, *Star Trek*, *Mass Effect*) owe much of their visual DNA to vintage anamorphic cinema lenses. Because anamorphic glass squeezes a wide image horizontally through cylindrical front elements, intense bright point lights internally reflect into crisp horizontal cobalt-blue or amber streaks—and produce tall oval bokeh.\n\nThe key rule is **restraint.** One or two clean horizontal streaks anchored to actual bright light sources read like cinema glass. Plastering streaks over every lamp clutters the frame.",
      proTip: "Pair '2.39:1 cinemascope widescreen' with 'subtle horizontal cobalt-blue anamorphic lens flare from bright headlights' for instant sci-fi film pedigree.",
      trySnippet: "cinematic anamorphic widescreen frame with crisp horizontal cobalt-blue lens flare streaks from bright headlights",
      imagePrompt:
        "Cinematic 2.39:1 widescreen sci-fi film still of [SUBJECT], shot on vintage anamorphic cinema glass producing crisp horizontal cobalt-blue anamorphic lens flare streaks extending cleanly from bright practical headlights through atmospheric mist, subtle oval bokeh, authentic cinema optics.",
      gameDevPrompt:
        "Implement selective Anamorphic Lens Flare post-processing in [SCENE]: extract only ultra-bright HDR pixels above luminance threshold 2.5, apply a wide horizontal directional Kawase/Gaussian streak blur tinted cool cobalt-blue (`#3A82FF`), and composite additively at subtle intensity (0.18–0.32) so only intense headlights or muzzle flashes trigger streaks.",
      builderTokenImage: "shot on vintage anamorphic cinema lens with subtle horizontal cobalt-blue flare streaks from bright light sources",
      builderTokenGame: "High-threshold HDR horizontal anamorphic lens flare streak pass tinted cobalt-blue at restrained cinematic intensity"
    },
    {
      id: "bloom-halation",
      num: "23",
      chapterId: "camera",
      categoryTag: "POST-PROCESSING",
      title: "Bloom & Film Halation",
      image: "",
      visualId: "term_23_bloom",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Luminous light bleed softens hyper-bright edges (Bloom), while analog film adds a warm red-orange glow along intense contrast boundaries (Halation).",
      photoCue: "Look closely around the glowing neon letters—first a soft bright aura (bloom), then a delicate warm crimson-orange rim hugging the glass edge (halation).",
      inDepth:
        "Monitors can only display white up to 1.0 brightness, so how do you convince a viewer's eye that a neon tube, sun, or laser is *blindingly* bright? **Bloom** simulates tiny light scattering inside the camera lens and human eye, wrapping soft radiant glow around super-bright HDR pixels.\n\n**Halation** is Bloom's analog cousin from 35mm celluloid film: intense light passes straight through the film emulsion, bounces off the backing layer, and re-exposes the red-sensitive layer—creating a gorgeous warm red-orange halo around bright headlights and neon signs. Keep Bloom strictly thresholded (>1.0 HDR) so normal white shirts never glow like radioactive ghosts!",
      proTip: "Prompt for 'subtle HDR bloom and warm 35mm film halation around glowing lights' to add instant nostalgic warmth without turning the whole image hazy.",
      trySnippet: "soft luminous HDR bloom and warm crimson-orange 35mm film halation around glowing bright edges",
      imagePrompt:
        "Atmospheric twilight photograph of [SUBJECT] shot on 35mm Cinestill-style film, bright practical lights radiating soft luminous bloom accompanied by subtle warm crimson-orange film halation halos along intense high-contrast light edges, rich shadow grain, nostalgic cinema glow.",
      gameDevPrompt:
        "Configure physically plausible HDR Bloom + subtle Halation in [SCENE]: use a multi-mip downsample/upsample Kawase Bloom pass with luminance threshold >= 1.15 and low scatter intensity (0.25–0.40) so only true HDR emissives and sun speculars glow; optionally add a secondary warm red-orange (`#FF3B1F`) tighter blur ring around extreme highlights to emulate 35mm halation.",
      builderTokenImage: "subtle luminous HDR bloom and warm 35mm film halation glowing softly around bright light edges",
      builderTokenGame: "Thresholded multi-mip HDR Bloom (threshold >= 1.15, subtle intensity) plus optional warm red-orange film halation ring"
    },
    {
      id: "aces-color-grading",
      num: "24",
      chapterId: "camera",
      categoryTag: "COLOR SCIENCE",
      title: "Color Grading & Filmic Tone Mapping (ACES)",
      image: "",
      visualId: "term_24_aces",
      visualType: "shader",
      gpuCost: "Very Low",
      tldr: "Compresses intense brights smoothly into creamy cinema highlights while unifying shadows and midtones with deliberate color harmony.",
      photoCue: "Look at the blazing desert sunset sky—bright highlights roll off smoothly into warm gold instead of clipping into ugly flat white, balanced by deep cool teal shadows.",
      inDepth:
        "Raw linear 3D renders look harsh and 'video-gamey' because bright colors violently clip into garish neon yellow or flat chalky white. **ACES Filmic Tone Mapping** (the Hollywood Academy standard built into Unreal, Unity, Godot, and Three.js) applies an S-curve highlight roll-off that gently desaturates extreme brights just like motion-picture film stock while anchoring rich, punchy darks.\n\nPaired with restrained **Color Grading** (such as pushing shadows subtly cool teal while keeping key highlights warm amber via a 3D LUT), ACES is arguably the single highest-impact, lowest-cost switch in all of game graphics.",
      proTip: "In Three.js, Unreal, Unity, or Godot, ALWAYS turn on ACES Filmic Tone Mapping on day one before tuning any lights or textures.",
      trySnippet: "filmic ACES tone mapping with smooth highlight roll-off and balanced teal-and-amber cinema color grade",
      imagePrompt:
        "Cinematic high-dynamic-range photograph of [SUBJECT] graded with filmic ACES color science: silky-smooth highlight roll-off with zero harsh white clipping, rich deep shadows tinted subtly cool slate-teal balanced against warm golden-amber midtones and sunlit highlights, theatrical film polish.",
      gameDevPrompt:
        "Enable ACES Filmic Tone Mapping across the entire rendering pipeline in [SCENE] (Three.js `renderer.toneMapping = THREE.ACESFilmicToneMapping`, `toneMappingExposure = 1.0`, `outputColorSpace = THREE.SRGBColorSpace`; Unreal/Unity/Godot ACES Tonemapper) plus a subtle Split-Toning / 3D LUT color grade pushing shadow tint slightly cool and highlights warm with gentle vignette.",
      builderTokenImage: "filmic ACES color science with smooth highlight roll-off, rich shadows, and balanced cinema color grading",
      builderTokenGame: "ACES Filmic Tone Mapping (sRGB output, calibrated exposure) paired with a restrained Split-Tone / 3D LUT color grade"
    },

    // ================= CHAPTER 07: ART DIRECTION, STYLIZATION & VFX =================
    {
      id: "cel-shading",
      num: "25",
      chapterId: "stylization",
      categoryTag: "NON-PHOTOREALISTIC",
      title: "Cel Shading & Toon Outlines",
      image: "",
      visualId: "term_25_cel",
      visualType: "shader",
      gpuCost: "Very Low",
      tldr: "Snaps smooth 3D lighting gradients into crisp flat hand-drawn color bands framed by clean ink contour lines.",
      photoCue: "Notice the sharp stepped transition between lit skin, midtone shadow, and bright rim highlight—wrapped cleanly in consistent dark ink outlines.",
      inDepth:
        "Games like *Zelda: Wind Waker*, *Guilty Gear Strive*, *Hi-Fi Rush*, and *Jet Set Radio* hold up visually for decades because they prioritize graphic clarity over photorealism. Cel shading quantizes the normal lighting dot product (`dot(N, L)`) through a stepped 1D ramp texture into 2 or 3 crisp bands—lit, shadow, and rim—paired with inverted-hull or edge-detected ink outlines.\n\nTwo details separate clean 3D cel shading from noisy flat shading: *custom vertex normals* (especially on faces so shadows fall cleanly across cheeks without messy nose triangles) and tinted shadows (warm purple or cool blue shadows rather than muddy gray-black).",
      proTip: "Never let cel-shaded shadows turn muddy gray—always specify a colorful shadow hue ('cool indigo-violet stepped shadows').",
      trySnippet: "crisp 3-band flat cel shading with clean ink contour outlines and stylized stepped shadows",
      imagePrompt:
        "Stylized 3D anime-inspired game art render of [SUBJECT], crisp 3-band flat cel shading with razor-clean stepped shadow boundaries, vibrant shadow hue, sharp bright rim band, and clean tapered dark ink contour outlines around silhouettes and folds, bold graphic readability.",
      gameDevPrompt:
        "Build a custom Toon / Cel Shader for [SCENE]: quantize `dot(N, L)` via a sharp `smoothstep` or 1D step-ramp texture into 3 distinct bands (lit albedo, hue-shifted cool shadow band, crisp Fresnel rim highlight), and pair with an inverted-hull backface extrusion pass (scaled by view distance) or depth/normal Sobel post-process edge detector for clean ink outlines.",
      builderTokenImage: "crisp 3-band flat cel shading with clean tapered dark ink contour outlines and vivid hue-shifted stepped shadows",
      builderTokenGame: "3-band stepped Toon shader (hue-shifted shadow ramp + sharp Fresnel rim) paired with inverted-hull or Sobel depth-normal ink outlines"
    },
    {
      id: "painterly-pbr",
      num: "26",
      chapterId: "stylization",
      categoryTag: "STYLIZED CRAFT",
      title: "Painterly Stylized PBR (Arcane-Style)",
      image: "",
      visualId: "term_26_painterly",
      visualType: "shader",
      gpuCost: "Medium",
      tldr: "Marries expressive hand-painted acrylic brushstrokes on textures with physically accurate modern lighting, rim highlights, and atmospheric depth.",
      photoCue: "Zoom in on the wood beams and bottles—you see bold sculptural painted brushwork, yet real volumetric light and sharp specular glints wrap across them naturally.",
      inDepth:
        "Popularized by *Arcane*, *Dishonored*, *Sea of Thieves*, and *Overwatch*, Painterly Stylized PBR is one of the most beloved aesthetics in modern gaming. Instead of noisy photographic scans, every texture is simplified into chunky, confident painted strokes and broad color planes—while the game engine still handles real shadows, roughness breakup, bounce light, and atmospheric fog.\n\nWhy does it work so well? Simplified, readable shapes pair well with physically based light behavior. It also scales cleanly on mid-range hardware because stylized normal maps don't need 8K pore textures to look sharp.",
      proTip: "Combine 'visible hand-painted acrylic brushwork textures' with 'physically accurate volumetric rim lighting' to avoid flat 2D illustration drift.",
      trySnippet: "stylized 3D game art blending visible hand-painted brushstroke textures with physically accurate rim lighting",
      imagePrompt:
        "Richly art-directed stylized 3D game environment of [SUBJECT] in an Arcane-inspired painterly PBR style: chunky expressive hand-painted acrylic brushstroke textures and simplified beveled silhouettes lit by physically accurate warm rim lighting, crisp specular accents, and floating atmospheric dust motes.",
      gameDevPrompt:
        "Establish a Painterly Stylized PBR pipeline for [SCENE]: pair simplified beveled silhouettes and directional hand-painted brushstroke Albedo/Roughness maps (avoiding high-frequency photoreal noise) with physically accurate PBR lighting, strong warm/cool rim lights, subtle subsurface accents, and optionally a mild Kuwahara or directional brush post-process filter.",
      builderTokenImage: "Arcane-style painterly stylized PBR blending visible hand-painted acrylic brushwork with physically accurate lighting and crisp rim highlights",
      builderTokenGame: "Stylized PBR pipeline combining simplified chunky forms and hand-painted brushstroke albedo/roughness maps with physical volumetric and rim lighting"
    },
    {
      id: "isometric-diorama",
      num: "27",
      chapterId: "stylization",
      categoryTag: "CAMERA & LAYOUT",
      title: "Isometric Diorama & Tilt-Shift Miniature",
      image: "",
      visualId: "term_27_isometric",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Orthographic 45° cutaway staging that turns complex game worlds into readable, tactile tabletop miniatures.",
      photoCue: "Notice the parallel architectural lines with zero perspective distortion, floating cleanly on a thick cutaway mossy stone base like a handcrafted board-game piece.",
      inDepth:
        "Used in games from *Hades* and *Tunic* to *Monument Valley* and *Animal Crossing*, isometric orthographic framing locks the camera at an elevated diagonal angle (typically ~35.26° pitch, 45° yaw) with minimal or zero perspective distortion. Every floor tile, wall cutaway, and prop stays uniformly readable.\n\nAdding a **cutaway island slab** (showing cross-section soil, stone, or pipes beneath the room) and subtle **tilt-shift blur** at the top and bottom edges makes the scene read like a handcrafted tabletop miniature—a strong fit for indie games, strategy titles, and builders.",
      proTip: "Always include 'orthographic isometric cutaway diorama floating on a square mossy tile, clean solid backdrop' for crisp, centered game-ready compositions.",
      trySnippet: "orthographic isometric 3D cutaway diorama floating on a textured square tile with charming miniature tilt-shift depth",
      imagePrompt:
        "Charming orthographic isometric 3D cutaway game diorama of [SUBJECT] floating neatly on a thick square textured cross-section tile against a clean soft neutral studio backdrop, warm cozy interior lighting contrasting soft daylight exterior, crisp miniature handcrafted detail, subtle tilt-shift depth.",
      gameDevPrompt:
        "Configure an Isometric Diorama camera and stage for [SCENE]: use an OrthographicCamera (or very narrow 18° FOV telephoto camera pulled far back) angled at 45° yaw and 35.26° pitch, frame the level on a clean cutaway cross-section slab, use soft warm/cool three-point studio lighting with crisp soft shadows, and add gentle top/bottom tilt-shift DoF.",
      builderTokenImage: "orthographic isometric 3D cutaway diorama staged on a floating cross-section tile with subtle miniature tilt-shift depth",
      builderTokenGame: "Orthographic isometric camera (45° yaw, 35.26° pitch) framing a cutaway slab stage with clean studio lighting and subtle tilt-shift blur"
    },
    {
      id: "vfx-particles-trails",
      num: "28",
      chapterId: "stylization",
      categoryTag: "GAME FEEL & VFX",
      title: "VFX Particle Systems & Emissive Trails",
      image: "",
      visualId: "term_28_vfx",
      visualType: "shader",
      gpuCost: "Medium",
      tldr: "Layer four distinct ingredients—bright core flash, crisp ribbons/trails, drifting ember sparks, and shockwave distortion—so combat impacts read clearly.",
      photoCue: "Break down the spell burst: white-hot core energy, sweeping curved luminous motion ribbons, hundreds of crisp orange-gold ember sparks, and a translucent ground shockwave ring.",
      inDepth:
        "Great combat VFX isn't a single fuzzy orange cloud—it's carefully timed choreography of **shape, value contrast, and timing**. Studio VFX artists layer effects in four beats: (1) a blinding white-hot emissive core (for 2–4 frames of impact punch), (2) stylized sweeping motion trails/ribbons that show direction of force, (3) crisp high-contrast ember sparks flying along curved velocity vectors, and (4) a subtle dark smoke or refractive shockwave ring framing the bright core so it pops even in bright daylight.\n\nPrompting these four exact layers separately guarantees readable, high-budget action-RPG visuals instead of muddy glowing blobs.",
      proTip: "Follow the 'White Core → Saturated Midtone → Dark Edge Smoke' gradient rule so bright fire and magic VFX never look washed out.",
      trySnippet: "dynamic glowing spell impact with white-hot core, swirling emissive motion trails, crisp ember sparks, and translucent shockwave ring",
      imagePrompt:
        "Dynamic action-RPG real-time VFX render of [SUBJECT] on a dark arena floor, layered high-contrast energy impact featuring a white-hot luminous core transitioning into saturated orange-gold flames, crisp curved emissive motion trails, hundreds of razor-sharp flying ember spark particles, and a translucent refractive shockwave distortion ring.",
      gameDevPrompt:
        "Build a layered real-time VFX impact system for [ABILITY] using GPU particles + additive/alpha-blended meshes: (1) brief 80ms white-hot HDR core flash + transient PointLight burst, (2) UV-scrolling ribbon trails with alpha-erosion noise, (3) curl-noise velocity ember sparks with drag and gravity, and (4) an expanding ground shockwave ring with radial UV screen distortion.",
      builderTokenImage: "layered dynamic VFX with white-hot luminous core, sweeping emissive ribbon trails, crisp ember sparks, and a translucent shockwave ring",
      builderTokenGame: "4-layer VFX system: transient HDR core flash + point light, alpha-eroded ribbon trails, curl-noise ember GPU particles, and expanding shockwave distortion ring"
    },

    // ================= CHAPTER 08: ANTI-ALIASING & UPSCALING =================
    {
      id: "taa-ghosting",
      num: "29",
      chapterId: "antialiasing",
      categoryTag: "EDGE STABILITY",
      title: "TAA (Temporal Anti-Aliasing) & Ghosting Control",
      image: "",
      visualId: "term_29_taa",
      visualType: "shader",
      gpuCost: "Low–Medium",
      tldr: "Blends slightly sub-pixel-jittered frames over time to eliminate jagged edges and specular shimmering—as long as you clamp motion history to stop smeary ghost trails.",
      photoCue: "Compare the jagged stair-stepped diagonal edge on the left with the silky, continuous sub-pixel anti-aliased silhouette on the right.",
      inDepth:
        "Modern games have thin power lines, dense foliage, and fine glossy metal edges that shimmer as the camera moves. **Temporal Anti-Aliasing (TAA)** shifts the camera projection by tiny sub-pixel Halton offsets every frame, then reprojects and blends previous frames using per-pixel **motion vectors**—achieving super-sampled clarity at a fraction of the cost.\n\nThe common catch is **ghosting and blur**: fast-moving objects leave smeared trails behind them if stale history pixels aren't rejected. Well-tuned setups pair TAA with neighborhood color clamping (YCoCg AABB clamp), accurate skinned-mesh motion vectors, and a gentle Contrast Adaptive Sharpening (CAS) pass right afterward.",
      proTip: "Always pair TAA with a subtle post-TAA sharpening pass (CAS ~0.25–0.4) and verify animated meshes output proper motion vectors.",
      trySnippet: "razor-clean sub-pixel anti-aliased edges with zero specular shimmer and crisp temporal clarity",
      imagePrompt:
        "Ultra-crisp high-resolution game screenshot of [SUBJECT] featuring pristine anti-aliased geometry, razor-clean thin architectural lines and foliage silhouettes with zero stair-stepping jaggies, zero moiré shimmer, and tack-sharp micro-detail clarity.",
      gameDevPrompt:
        "Enable Temporal Anti-Aliasing (TAA) with Halton sub-pixel camera jitter, YCoCg neighborhood color-box clamping to eliminate motion ghosting, full dynamic/skinned motion vectors, and a subtle post-TAA Contrast Adaptive Sharpening (CAS 0.3) pass.",
      builderTokenImage: "razor-clean anti-aliased silhouettes and fine architectural lines with zero stair-stepping or shimmering artifacts",
      builderTokenGame: "TAA with Halton jitter, YCoCg neighborhood clamping to prevent ghosting, dynamic motion vectors, and subtle CAS sharpening"
    },
    {
      id: "msaa-fxaa",
      num: "30",
      chapterId: "antialiasing",
      categoryTag: "SPATIAL AA",
      title: "MSAA & FXAA (Spatial Edge Smoothing)",
      image: "",
      visualId: "term_30_msaa",
      visualType: "shader",
      gpuCost: "Low (FXAA) / Medium–High (MSAA)",
      tldr: "Single-frame anti-aliasing with zero temporal blur or ghosting—MSAA samples true 3D polygon edges on hardware, while FXAA smooths contrast edges cheaply in screen space.",
      photoCue: "Notice how 4× multisampling preserves razor-sharp interior textures and clean vector-like polygon edges without smearing motion.",
      inDepth:
        "If you're building a VR game, a crisp stylized cel-shaded indie game, or a WebGL/mobile project, temporal smearing can feel awful. **MSAA (Multisample Anti-Aliasing)** evaluates polygon coverage at 4× or 8× sub-pixel locations per pixel inside a Forward renderer—producing crystal-clear geometric edges with zero ghosting.\n\nWhen working in a Deferred renderer or tight GPU budget where MSAA is expensive, **FXAA** or **SMAA** detects high-contrast edge gradients on the final image in under 0.3ms. SMAA is the sweet spot: dramatically sharper text and UI edges than FXAA with near-zero memory cost.",
      proTip: "Use **4× MSAA** for stylized/VR/Forward-rendered games and **SMAA** (instead of blurry FXAA) when you need fast zero-ghosting post-process AA.",
      trySnippet: "crystal-clear vector-sharp 3D geometry edges with zero motion blur or temporal smearing",
      imagePrompt:
        "Crisp clean stylized 3D render of [SUBJECT] with razor-sharp geometric edge clarity, zero jagged pixel stair-stepping, pristine high-contrast silhouettes, and completely crisp unblurred surface textures.",
      gameDevPrompt:
        "Configure zero-ghosting spatial anti-aliasing: enable 4× MSAA for Forward-rendered/stylized scenes (with Alpha-to-Coverage on foliage) or add an SMAA/FXAA post-process pass for Deferred pipelines without blurring UI overlays.",
      builderTokenImage: "razor-crisp spatial anti-aliased edges with zero temporal blur or motion ghosting",
      builderTokenGame: "4× MSAA (with Alpha-to-Coverage for cutouts) or crisp SMAA post-process pass for ghost-free edge clarity"
    },
    {
      id: "dlss-fsr-upscaling",
      num: "31",
      chapterId: "antialiasing",
      categoryTag: "PERFORMANCE & CLARITY",
      title: "DLSS / FSR / XeSS (Temporal & AI Upscaling)",
      image: "",
      visualId: "term_31_upscaling",
      visualType: "shader",
      gpuCost: "Saves 30–60% GPU Frame Time",
      tldr: "Renders the heavy 3D world internally at 50–75% resolution, then reconstructs crisp native 4K detail using motion vectors, depth, and neural/temporal super-resolution.",
      photoCue: "Look inside the circular reconstruction loupe: coarse low-res shaded pixels outside snap into crisp native high-resolution detail inside.",
      inDepth:
        "Modern ray tracing, volumetric fog, and dense shaders are heavy at native 4K. Super-resolution technologies—**NVIDIA DLSS**, **AMD FSR 2/3**, **Intel XeSS**, and Unreal's built-in **TSR**—render shading at e.g. 1440p or 1080p internally while keeping UI/HUD at native 4K, reconstructing fine detail across frames.\n\nClean upscaled output (without shimmery foliage or smeared particles) depends on accurate inputs: **negative texture mip bias** (`-0.5` to `-1.0` so textures stay sharp as if native), clean **reactive masks** for transparent VFX/water, and keeping HUD rendering strictly *after* the upscaling pass.",
      proTip: "Always expose a clean **Quality / Balanced / Performance** resolution-scale preset slider and apply negative mip bias so textures stay sharp.",
      trySnippet: "razor-sharp 4K upscaled rendering clarity preserving crisp micro-texture detail and clean UI",
      imagePrompt:
        "Native 4K ultra-detailed real-time game frame of [SUBJECT] showing razor-sharp micro-textures, clean reconstructed geometric edges, crisp readable fine lines, and zero low-resolution pixelation or muddy blur.",
      gameDevPrompt:
        "Integrate dynamic resolution scaling and temporal upscaling (TSR / FSR 2 / DLSS / Quality-Balanced-Performance presets at 67%/58%/50% scale), apply negative texture mip-bias (`log2(renderScale)`) for sharp textures, and render HUD/UI strictly at native display resolution.",
      builderTokenImage: "ultra-sharp native-4K visual fidelity with crisp micro-textures and clean reconstructed detail",
      builderTokenGame: "Temporal/AI upscaling (TSR/FSR/DLSS) with Quality/Balanced/Performance presets, negative mip bias, and native-res UI rendering"
    },
    {
      id: "mipmapping-anisotropic",
      num: "32",
      chapterId: "antialiasing",
      categoryTag: "TEXTURE FILTERING",
      title: "Mipmapping & Anisotropic Texture Filtering (16× AF)",
      image: "",
      visualId: "term_32_aniso_tex",
      visualType: "shader",
      gpuCost: "Very Low (Virtually Free on Modern GPUs)",
      tldr: "Mipmaps stop distant textures from sparkling into ugly moiré static, while 16× Anisotropic Filtering keeps floors and roads razor-sharp even at shallow grazing angles.",
      photoCue: "Compare the left floor (muddy gray blur from standard trilinear filtering) with the right floor (crisp stone tile lines all the way to the horizon at 16× AF).",
      inDepth:
        "Look down a tiled hallway or highway in a 3D game: every floor pixel near the horizon stretches across dozens of texture texels along depth, yet only one texel across width. Standard **Trilinear Mipmapping** drops down to a blurry square mip level to stop aliasing—turning roads and floors into smeared soup 10 feet in front of the player.\n\n**16× Anisotropic Texture Filtering (AF)** samples along the stretched trapezoidal footprint of the floor angle, restoring razor-sharp stone, road markings, and wood planks all the way to the horizon at practically zero GPU cost on modern hardware. Turning on Mipmaps + 16× AF is one of the easiest free visual upgrades in 3D development.",
      proTip: "Never leave `anisotropy` at default `1` on floor, road, or terrain textures—set it to `8` or `16` globally.",
      trySnippet: "razor-sharp receding floor tiles and road textures staying crisp all the way to the horizon",
      imagePrompt:
        "Low-angle perspective photograph looking down a long tiled architectural corridor of [SUBJECT], floor textures and stone joints remaining razor-sharp and finely detailed all the way into the distant horizon with zero muddy texture smearing or moiré.",
      gameDevPrompt:
        "Enable full Mipmap chains (`LinearMipmapLinearFilter`) and set Anisotropic Texture Filtering to 16× (`maxAnisotropy`) on all terrain, floor, road, and architectural surface textures so grazing-angle surfaces stay crisp to the horizon without moiré shimmer.",
      builderTokenImage: "crisp grazing-angle floor and architectural textures staying sharp deep into the distance with zero moiré",
      builderTokenGame: "Trilinear mipmapping + 16× Anisotropic Texture Filtering enabled across all floor, terrain, and architectural textures"
    },

    // ================= CHAPTER 09: ANIMATION & CHARACTERS =================
    {
      id: "anticipation-followthrough",
      num: "33",
      chapterId: "animation",
      categoryTag: "MOTION PRINCIPLES",
      title: "Anticipation, Follow-Through & Overlapping Action",
      image: "",
      visualId: "term_33_anticipation",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Great motion happens in three beats: coil back to telegraph intent (Anticipation), explode through the action, then let limbs, cloth, and weight settle naturally (Follow-Through).",
      photoCue: "Trace the glowing motion arc: tight coiled wind-up silhouette → explosive bright strike smear → sweeping trailing follow-through momentum.",
      inDepth:
        "Robotic game animations fail because every bone starts and stops on the exact same frame at constant linear speed. Disney's core motion rules fix this immediately: **Anticipation** (a brief 80–180ms backward coil before a swing, dash, or jump) gives players readable combat telegraphing AND sells physical weight.\n\n**Follow-Through & Overlapping Action** mean the torso stops first, then the sword arm carries slightly past, and finally the cape, hair, or weapon charm settles a beat later using staggered easing curves (`cubic-bezier` / spring overshoot). Even simple procedural tweens look AAA when you stagger timing across parent and child parts.",
      proTip: "For player controls keep anticipation ultra-fast (2–4 frames) so controls stay snappy, while giving enemy attacks longer anticipation (300–500ms) so players can parry or dodge!",
      trySnippet: "dynamic mid-action pose with coiled anticipation, sweeping motion arc, and flowing cape follow-through",
      imagePrompt:
        "Dynamic action keyframe render of [SUBJECT] captured mid-strike with unmistakable weight and kinetic flow: clear coiled silhouette tension, sweeping luminous motion arc, trailing cloak and hair overlapping behind the momentum, readable heroic action pose.",
      gameDevPrompt:
        "Structure character action animations and procedural tweens into 3 distinct phases—Anticipation (fast wind-up telegraph with ease-in), Active Impact (snappy explosive curve), and Follow-Through Recovery (staggered limb/prop settling with subtle overshoot)—exposing phase events for VFX and hitbox sync.",
      builderTokenImage: "dynamic kinetic action silhouette with clear anticipation tension, sweeping motion arc, and overlapping follow-through",
      builderTokenGame: "3-phase animation state machine (Anticipation telegraph → snappy Active frame → staggered Follow-Through recovery) synced to gameplay events"
    },
    {
      id: "inverse-kinematics",
      num: "34",
      chapterId: "animation",
      categoryTag: "PROCEDURAL RIGGING",
      title: "Inverse Kinematics (IK) & Foot Locking",
      image: "",
      visualId: "term_34_ik",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Calculates exact knee, hip, and elbow angles automatically so feet plant solidly on stairs/slopes and hands grip weapons or doorknobs without floating or clipping.",
      photoCue: "Notice the rigged legs bending asymmetrically to lock both soles flush onto different stair heights, guided by glowing ankle IK target nodes.",
      inDepth:
        "Standard pre-baked walk animations assume a perfectly flat floor—so the moment a character steps onto stairs, rocky slopes, or ramps, one foot clips through stone while the other hovers awkwardly in midair. **Inverse Kinematics (IK)** solves this backwards: you raycast straight down from each foot to find the exact ground height and surface normal, then a 2-bone analytical solver bends the hip, knee, and ankle cleanly to plant the sole flat.\n\nDon't forget **pelvis lowering**: drop the character's root/pelvis height down to match the *lower* foot so the leg never hyper-extends straight! The same 2-bone IK powers crisp aim-look heads, two-handed weapon foregrips, and hand-on-wall climbing.",
      proTip: "Always lower the character pelvis by the vertical step delta and smooth IK target weights over ~80ms so stair transitions never snap violently.",
      trySnippet: "grounded character stance with feet firmly planted on uneven stone steps and natural weight shift",
      imagePrompt:
        "Full-body character render of [SUBJECT] standing naturally on uneven weathered stone steps, weight shifted convincingly onto the bent upper knee with both boots planted completely flush against the angled stone geometry, natural grounded posture.",
      gameDevPrompt:
        "Implement 2-bone procedural Foot & Hand Inverse Kinematics (IK): raycast downward from each foot bone to detect terrain height and slope normal, adjust pelvis offset smoothly to the lowest foot target, align foot rotation to ground normal, and support upper-body LookAt/hand-grip IK targets with damped blend weights.",
      builderTokenImage: "naturally grounded character posture with feet planted flush on uneven terrain and realistic weight distribution",
      builderTokenGame: "2-bone procedural Foot IK (terrain raycast + normal alignment + smooth pelvis lowering) and upper-body aim/grip IK solver"
    },
    {
      id: "blend-trees-root-motion",
      num: "35",
      chapterId: "animation",
      categoryTag: "LOCOMOTION SYSTEMS",
      title: "Blend Trees, Animation Layering & Root Motion",
      image: "",
      visualId: "term_35_blendtree",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Smoothly blends Idle, Walk, Run, and Strafe clips by velocity while letting upper-body actions (reloading, aiming, waving) layer independently without ice-skating feet.",
      photoCue: "Look at the 2D directional locomotion radar mapping forward, strafe, and diagonal speeds smoothly onto the character's lean and stride.",
      inDepth:
        "Nothing breaks game immersion faster than 'ice-skating' (feet sliding across the floor faster or slower than the character actually moves) or snapping abruptly from Idle into full Sprint. **2D Blend Trees** continuously interpolate directional clips based on smoothed local `(velocityX, velocityZ)`, while **Animation Layering (Bone Masks)** lets the lower body keep running while the upper spine aims, reloads, or swings a torch.\n\n**Root Motion** takes it one step further by driving character movement directly from the animator's root-bone displacement—ensuring heavy dodge rolls, climbing ledges, and melee combos stay 100% locked to the floor with zero foot sliding.",
      proTip: "Add subtle procedural **turn-in-place banking/lean** tilted into velocity acceleration—it makes locomotion immediately feel twice as responsive.",
      trySnippet: "fluid mid-stride dynamic running posture leaning cleanly into a sharp directional turn",
      imagePrompt:
        "Action game third-person screenshot of [SUBJECT] captured mid-sprint leaning dynamically into a sharp turn while aiming smoothly forward, grounded footwork gripping the terrain with zero awkward stiffness, natural athletic locomotion.",
      gameDevPrompt:
        "Build a layered locomotion animation controller: drive a 2D directional Blend Tree from damped local `(velX, velZ)` with stride-speed matching to eliminate foot skating, add an upper-body bone-masked layer for aiming/reloading/actions while moving, and support Root Motion toggle for heavy combat/dodge states.",
      builderTokenImage: "fluid athletic character locomotion leaning cleanly into turns with grounded stride momentum",
      builderTokenGame: "2D directional velocity Blend Tree with stride-matched speed, upper-body bone-masked action layer, and Root Motion for heavy moves"
    },
    {
      id: "secondary-motion-physics",
      num: "36",
      chapterId: "animation",
      categoryTag: "KINETIC SILHOUETTE",
      title: "Secondary Motion, Cloth & Hair Physics (Spring Bones)",
      image: "",
      visualId: "term_36_secondary",
      visualType: "shader",
      gpuCost: "Low–Medium",
      tldr: "Lightweight spring-damper chains on capes, scarves, hair, pouches, and antennae react automatically to movement and wind—making silhouettes feel alive even when idle.",
      photoCue: "Watch the luminous crimson scarf flowing in a smooth S-curve behind the moving silhouette, articulated along glowing spring-bone joints.",
      inDepth:
        "Compare a rigid plastic cape glued to a character's back with a flowing scarf or hair tail that billows in wind, lags behind dashes, and bounces softly after a jump landing. That's **Secondary Motion**—driven not by heavy full-mesh cloth simulation, but usually by ultra-fast **Verlet / Spring-Bone Chains** with stiffness, damping, gravity, wind turbulence, and simple sphere/capsule body colliders.\n\nEven when the player stands completely still on a cliffside, gentle wind-driven secondary motion on hair, banners, hanging charms, and grass makes the world breathe.",
      proTip: "Put secondary motion on **high-contrast silhouette edges** (scarves, cloaks, ponytails, weapon tassels, backpacks) where players actually see it from third-person distance.",
      trySnippet: "wind-swept flowing crimson scarf and billowing cloak trailing in dramatic S-curves behind the silhouette",
      imagePrompt:
        "Cinematic character silhouette of [SUBJECT] framed in dramatic rim light, wind-swept cloth scarf, tattered cloak hems, and hair strands billowing in sweeping dynamic S-curves catching bright edge highlights, rich kinetic life.",
      gameDevPrompt:
        "Add real-time Secondary Motion using a lightweight Verlet / Spring-Bone chain solver (configurable stiffness, damping, gravity, sinusoidal wind turbulence, and character capsule colliders) attached to capes, scarves, hair tails, and hanging gear so silhouettes react fluidly to movement and wind.",
      builderTokenImage: "kinetic wind-swept cloth, scarves, and hair flowing naturally with trailing secondary motion",
      builderTokenGame: "Lightweight Verlet / Spring-Bone secondary motion chains (stiffness, damping, wind turbulence, body capsule colliders) on cloth, hair, and gear"
    },

    // ================= CHAPTER 10: GAME FEEL & JUICE =================
    {
      id: "hitstop-freeze-frames",
      num: "37",
      chapterId: "gamefeel",
      categoryTag: "COMBAT IMPACT",
      title: "Hitstop (Freeze Frames) & Impact Punch",
      image: "",
      visualId: "term_37_hitstop",
      visualType: "shader",
      gpuCost: "Zero",
      tldr: "Briefly freezing animation for 40–90ms on the exact frame a heavy strike connects—paired with a 1-frame white hit-flash and micro-shake—gives hits physical weight.",
      photoCue: "Look at the crisp frozen slash cross, blinding impact core, radial anime speed lines, and sparks suspended mid-air at the moment of contact.",
      inDepth:
        "Play *Street Fighter*, *Hades*, *Hollow Knight*, or *Monster Hunter* and notice what happens when a heavy attack lands: time momentarily **pauses for 3 to 6 frames (50–100ms)**. That tiny micro-freeze—called **Hitstop**—gives the player's brain just enough time to register the force of impact and psychologically convinces them the target had real physical mass.\n\nPro tip: only freeze the *attacker and victim* (or drop `timeScale` briefly to `0.02` rather than `0.0`), while letting the **camera micro-shake**, **1-frame white emissive hit-flash**, and **directional sparks** keep ticking so the game feels razor-responsive rather than laggy!",
      proTip: "Scale Hitstop duration to damage weight: light jab = 30ms, heavy cleave = 65ms, finishing parry/crit = 110ms + brief zoom punch.",
      trySnippet: "explosive frozen impact frame with crisp white-gold slash cross, radial speed lines, and suspended sparks",
      imagePrompt:
        "Electric action-RPG combat impact frame of [SUBJECT] frozen at the exact millisecond of contact: blinding white-gold slash cross, crisp white hit-flash highlight, radial kinetic speed lines, and razor-sharp ember sparks burst outward with tremendous physical weight.",
      gameDevPrompt:
        "Implement a tuned Hitstop / Impact Juice manager: on melee or crit impact, pause attacker/victim animation velocity (or briefly damp timeScale to 0.03) for 40–90ms scaled by attack weight, trigger a 1-frame pure-white emissive material flash on the target, spawn directional impact sparks, and fire a crisp directional camera punch.",
      builderTokenImage: "explosive high-impact combat moment with bright slash flare, crisp hit-flash contrast, and radial kinetic burst",
      builderTokenGame: "Weighted Hitstop system (40–90ms impact freeze scaled by damage) paired with 1-frame white hit-flash, directional sparks, and camera punch"
    },
    {
      id: "camera-shake-trauma",
      num: "38",
      chapterId: "gamefeel",
      categoryTag: "CAMERA JUICE",
      title: "Camera Shake, Recoil & Trauma Curves",
      image: "",
      visualId: "term_38_camerashake",
      visualType: "shader",
      gpuCost: "Zero",
      tldr: "Drive camera shake from a clamped 0–1 Trauma value squared (trauma²) feeding smooth Perlin noise rotation—never jagged random teleports—so explosions feel visceral without motion sickness.",
      photoCue: "Observe the energetic rotational impact arcs, subtle peripheral chromatic aberration punch, and smooth quadratic trauma-decay curve below.",
      inDepth:
        "Simple camera shake picks random `(x, y)` offsets every frame—which looks jittery and causes motion sickness. A widely proven approach (popularized by Squirrel Eiserloh's GDC talk *Math for Game Programmers: Juicing Your Cameras*) stores a single `trauma` float (`0.0` to `1.0`) that decays linearly over time, while actual **shake intensity = `trauma²` (or `trauma³`)**.\n\nFeed that squared intensity into **2D Perlin/Simplex noise** driving subtle **camera pitch, yaw, and roll** (plus a small 2–4° FOV recoil kick on gunfire or explosions). Because `trauma²` ramps up firmly on heavy hits and settles smoothly near zero, recoil feels tight and controlled.",
      proTip: "Always expose a **Camera Shake Intensity (0%–100%)** accessibility slider in settings, and favor rotational roll/pitch noise over harsh lateral translation.",
      trySnippet: "visceral high-energy explosion frame with dynamic rotational recoil blur and subtle edge chromatic punch",
      imagePrompt:
        "High-intensity action cinema frame of [SUBJECT] reacting to a nearby shockwave blast, dynamic subtle rotational camera shake energy, slight peripheral lens chromatic punch, flying debris streaks, and visceral blockbuster immediacy.",
      gameDevPrompt:
        "Implement a GDC-style Trauma Camera Shake & Recoil system: maintain a clamped `trauma` value `[0..1]` decaying over time, compute `shake = trauma * trauma`, sample smooth Perlin/simplex noise to offset camera pitch/yaw/roll (plus subtle directional FOV kick and distance-attenuated explosion impulse), and include a 0–100% accessibility multiplier.",
      builderTokenImage: "visceral explosive camera punch with subtle rotational motion energy and crisp peripheral impact focus",
      builderTokenGame: "Quadratic Trauma Camera Shake (`shake = trauma²` driving smooth Perlin pitch/yaw/roll + FOV recoil kick + accessibility intensity slider)"
    },
    {
      id: "coyote-time-buffering",
      num: "39",
      chapterId: "gamefeel",
      categoryTag: "RESPONSIVE CONTROLS",
      title: "Coyote Time, Input Buffering & Snappy Curves",
      image: "",
      visualId: "term_39_coyote",
      visualType: "shader",
      gpuCost: "Zero",
      tldr: "Subtle 100ms fairness helpers—letting players still jump right after running off a ledge (Coyote Time) and queuing a jump pressed slightly before landing (Input Buffer)—make controls feel responsive.",
      photoCue: "Notice the glowing teal Coyote-Time grace zone extending just past the cliff edge and the crisp, asymmetric jump parabola (fast snappy ascent, heavier decisive fall).",
      inDepth:
        "Players rarely blame themselves for missing a jump by 2 frames—they blame 'clunky, unresponsive controls.' Precision platformers like *Celeste*, *Mario*, and *Hollow Knight* bend physics slightly in the player's favor using three reliable techniques:\n\n1. **Coyote Time (~90–120ms):** Allow jumping briefly *after* feet leave a ledge.\n2. **Jump Input Buffer (~100–130ms):** If the player taps Jump right before touching the ground, remember it and fire automatically on the exact landing frame.\n3. **Asymmetric Gravity & Variable Jump Height:** Apply `1.4×–1.8×` stronger gravity while falling (and when releasing the jump button early) plus brief apex hang-time near peak velocity—removing 'floaty moon-physics.'",
      proTip: "Also add slight **Ledge / Corner Correction** (nudging a player 4–8px around a ceiling corner if their head barely clips it during a jump) so jumps don't snag unexpectedly.",
      trySnippet: "crisp neon precision platformer leap arcing smoothly across a dramatic chasm with clean readable silhouette",
      imagePrompt:
        "Crisp stylish precision-platformer game screenshot of [SUBJECT] leaping dynamically off a glowing cliff ledge along a clean luminous parabolic jump arc across a moody chasm, ultra-readable foreground silhouette and responsive kinetic energy.",
      gameDevPrompt:
        "Upgrade character movement controls with AAA Game Feel helpers: add 100ms Coyote Time (jump grace timer after leaving ground), 120ms Jump Input Buffering (queued jump fires on landing), Variable Jump Height (cut upward velocity on early button release), asymmetric fall gravity (1.6× gravity while descending), and subtle apex hang-time acceleration boost.",
      builderTokenImage: "crisp precision-platformer kinetic leap with clean readable silhouettes and dynamic momentum arc",
      builderTokenGame: "Responsive movement controller with 100ms Coyote Time, 120ms Input Buffer, Variable Jump Height, and 1.6× asymmetric fall gravity"
    },
    {
      id: "diegetic-ui-telegraphing",
      num: "40",
      chapterId: "gamefeel",
      categoryTag: "PLAYER READABILITY",
      title: "Diegetic UI, Telegraphing & Squash-and-Stretch",
      image: "",
      visualId: "term_40_diegetic",
      visualType: "shader",
      gpuCost: "Low",
      tldr: "Build health, ammo, and combat warnings directly into the 3D world (spine gauges, weapon holo-counters, bright parry glints) and squash/stretch impacts for clear readability.",
      photoCue: "See the sleek glowing cyan-to-amber segmented armor spine gauge mounted physically onto the suit—zero floating HUD bars needed—alongside a sharp luminous attack telegraph glint.",
      inDepth:
        "Cluttered floating HUD boxes pull players out of the world. **Diegetic UI** (made famous by *Dead Space*'s spine health tube, *Metro*'s wrist watch, and *Halo*'s rifle ammo readout) embeds vital player info directly on gear, armor, or holograms inside the 3D space—supporting both immersion and clean framing.\n\nPair diegetic gauges with clear **Combat Telegraphing** (a bright star-glint + rising audio chime right before a parryable strike) and subtle volume-preserving **Squash-and-Stretch** on landings, chests, and pickups (`scale.y *= 0.82`, `scale.xz *= 1.1` springing smoothly back to `1.0`) so interactions give clear physical feedback.",
      proTip: "When squashing an object vertically on impact, always expand its X/Z axes inversely (`1 / sqrt(sy)`) to preserve believable physical volume!",
      trySnippet: "sleek glowing diegetic armor spine health gauge and holographic weapon ammo counter integrated into the 3D gear",
      imagePrompt:
        "Cinematic sci-fi third-person game frame of [SUBJECT] showcasing sleek diegetic UI built right into the physical equipment: luminous cyan-to-amber segmented spine health gauge and holographic ammo readout glowing softly on weathered armor, zero cluttered screen overlay.",
      gameDevPrompt:
        "Implement Diegetic World-Space UI & Feedback Juice: replace flat screen health/ammo bars with emissive segmented mesh/shader gauges mounted directly on the character suit or weapon (shifting color smoothly from cyan → amber → pulsing crimson), add unmistakable high-contrast star-glint telegraph flashes before enemy attacks, and apply volume-preserving spring Squash-and-Stretch on jump/land/pickup events.",
      builderTokenImage: "immersive diegetic glowing gauges mounted directly on physical gear with crisp luminous telegraph accents",
      builderTokenGame: "Diegetic world-space emissive suit/weapon gauges (cyan→amber→red), luminous attack telegraph glints, and volume-preserving spring Squash-and-Stretch"
    },

    // ================= CHAPTER 11: AUDIO & SPATIAL SOUNDSCAPES =================
    {
      id: "spatial-audio-hrtf",
      num: "41",
      chapterId: "audio",
      categoryTag: "3D ACOUSTICS",
      title: "3D Spatial Audio & HRTF Attenuation",
      image: "",
      visualId: "term_41_spatial",
      visualType: "shader",
      gpuCost: "Very Low (CPU)",
      tldr: "Positions sounds accurately in 360° 3D space using human-ear HRTF filtering and realistic inverse-distance rolloff so players can pinpoint footsteps above, behind, or down the hall with eyes closed.",
      photoCue: "Trace the concentric directional acoustic wave rings radiating from the off-axis sound beacon toward the centered listener with distance rolloff.",
      inDepth:
        "Stereo left/right panning alone cannot tell your brain whether a monster is *in front of you*, *directly behind you*, or *one floor above*. **HRTF (Head-Related Transfer Function)** binaural audio simulates the tiny microsecond timing delays and frequency filtering caused by your head and outer ears—unlocking uncanny 3D spatial awareness on headphones.\n\nCombine HRTF spatialization with logarithmic **Inverse-Distance Attenuation** (setting a realistic `minDistance` and `maxDistance` rolloff curve), high-frequency air absorption at long range (distant thunder sounds deeper and darker than close cracks), and subtle Doppler pitch shift on fast projectiles or vehicles.",
      proTip: "Always attach the Audio Listener's *position* near the character (in third-person games) but its *orientation* to the Camera—otherwise directional audio feels disorienting!",
      trySnippet: "immersive 3D directional spatial audio atmosphere with crisp distance falloff and pinpoint acoustic depth",
      imagePrompt:
        "Atmospheric editorial visualization of [SUBJECT] evoking deep spatial acoustic scale, wide cavernous environment with distant echoing sound sources and crisp foreground tactile presence, rich sensory immersion.",
      gameDevPrompt:
        "Configure full 3D Spatial Audio with HRTF binaural panning: use logarithmic inverse-distance attenuation curves (`minDistance`, `maxDistance`, `rolloffFactor`), add distance-driven high-frequency air-absorption low-pass filtering for far emitters, enable subtle Doppler shift on fast moving entities, and align the AudioListener orientation cleanly to the active camera.",
      builderTokenImage: "deep immersive spatial atmosphere evoking expansive acoustic depth and pinpoint environmental presence",
      builderTokenGame: "3D Spatial Audio with HRTF binaural panning, inverse-distance rolloff curves, distance air-absorption filtering, and camera-aligned listener"
    },
    {
      id: "audio-occlusion-reverb",
      num: "42",
      chapterId: "audio",
      categoryTag: "ACOUSTIC ENVIRONMENTS",
      title: "Occlusion, Obstruction & Reverb Zones",
      image: "",
      visualId: "term_42_occlusion",
      visualType: "shader",
      gpuCost: "Low (CPU Raycasts)",
      tldr: "Muffles sounds naturally through walls and closed doors using dynamic low-pass filters while swapping acoustic reverb signatures as players step from tight closets into vast stone halls.",
      photoCue: "Watch bright full-spectrum golden sound waves strike the thick concrete barrier and emerge on the far side as deep, muffled indigo low-pass waves.",
      inDepth:
        "Hearing footsteps across a solid brick wall at crisp full treble volume instantly shatters stealth and horror immersion. **Audio Occlusion** casts lightweight raycasts (every ~100ms, never every frame!) between active 3D sound sources and the listener: when geometry blocks the path, smoothly ramp a **Low-Pass Filter** cutoff down (e.g., `22,000 Hz → 900 Hz`) and drop gain by `6–12 dB`.\n\nPair occlusion with **Reverb Zones** (spatial trigger volumes that smoothly crossfade acoustic tail presets—*Tight Carpeted Office*, *Tiled Bathroom*, *Concrete Stairwell*, *Vast Cathedral*): walking out of a muffled vent into an echoing warehouse immediately makes your world feel physically real.",
      proTip: "Smooth low-pass cutoff transitions over `150–250ms` so audio never clicks or pops harshly when peeking rapidly around a doorframe.",
      trySnippet: "muffled acoustic tension separated by thick concrete walls and echoing cavernous reverb spaces",
      imagePrompt:
        "Moody architectural horror cutaway of [SUBJECT] contrasting a tight muffled dark corridor against a vast echoing concrete hall beyond a heavy half-open steel doorway, palpable acoustic tension and spatial realism.",
      gameDevPrompt:
        "Implement dynamic Audio Occlusion & Reverb Zones: perform throttled (10Hz) line-of-sight raycasts from priority 3D emitters to the listener; when blocked by walls/doors, smoothly interpolate a Low-Pass Filter cutoff (`20kHz → 850Hz`) and volume attenuation (`-8dB`) over 180ms; add spatial trigger Reverb Zones smoothly crossfading room impulse/reverb presets (Office, Hallway, Cavern, Exterior).",
      builderTokenImage: "architectural spatial contrast evoking muffled corridor tension opening into resonant echoing spaces",
      builderTokenGame: "Throttled raycast Audio Occlusion (smooth 180ms Low-Pass Filter 20kHz→850Hz + gain drop) paired with crossfading spatial Reverb Zones"
    },
    {
      id: "adaptive-dynamic-music",
      num: "43",
      chapterId: "audio",
      categoryTag: "INTERACTIVE SCORE",
      title: "Adaptive Dynamic Music (Vertical & Horizontal Mixing)",
      image: "",
      visualId: "term_43_adaptive",
      visualType: "shader",
      gpuCost: "Very Low",
      tldr: "Syncs synchronized musical stems (ambient pad, pulse bass, heavy percussion, boss melody) so the soundtrack swells seamlessly as combat escalates and breathes back down when danger clears.",
      photoCue: "Follow the four synchronized horizontal stems smoothly transitioning from calm teal ambient exploration into intense crimson combat percussion.",
      inDepth:
        "Abruptly stopping an exploration song and hard-cutting to a loud battle track feels jarring and amateur. Adaptive game scores (*DOOM Eternal*, *Hades*, *Breath of the Wild*) use two elegant techniques:\n\n1. **Vertical Layering:** Play 3–4 synchronized musical stems simultaneously (e.g., *01 Ambient Drone*, *02 Tension Pulse*, *03 Combat Drums*, *04 Hero Lead*) and smoothly fade individual stem gains (`0 → 1`) in response to a `tension` parameter (`0.0` to `1.0`).\n2. **Horizontal Re-sequencing:** Wait for the next musical **beat or bar boundary** before triggering a transition stinger or boss phase section so the rhythm never stumbles.",
      proTip: "Fade combat drums *in* quickly (`0.4s`) when ambushed, but fade them *out* slowly (`3.5s–5s`) after combat ends so the adrenaline settles naturally.",
      trySnippet: "escalating cinematic tension shifting smoothly from eerie calm exploration into high-octane combat energy",
      imagePrompt:
        "Cinematic widescreen game art illustrating [SUBJECT] shifting seamlessly from serene misty exploration into high-intensity dramatic boss combat energy, striking teal-to-crimson emotional progression.",
      gameDevPrompt:
        "Build an Adaptive Dynamic Music Controller supporting Vertical Layering and Beat-Quantized Transitions: keep 3–4 tempo-locked music stems playing in sample-accurate sync (Ambient, Tension, Combat Drums, Climax Lead), drive smooth asymmetric stem gain fades (fast 0.4s attack, slow 4.0s release) from a gameplay `intensity` state (`0..1`), and quantize major section switches + transition stingers to BPM bar boundaries.",
      builderTokenImage: "dynamic emotional arc progressing smoothly from tense atmospheric calm into high-energy dramatic climax",
      builderTokenGame: "Tempo-synced Vertical Music Stem Mixer (Ambient/Tension/Combat/Climax layers with asymmetric fades) + BPM bar-quantized section transitions"
    },
    {
      id: "layered-foley-ducking",
      num: "44",
      chapterId: "audio",
      categoryTag: "SOUND DESIGN MIXING",
      title: "Layered Foley, Pitch Randomization & Sidechain Ducking",
      image: "",
      visualId: "term_44_foley",
      visualType: "shader",
      gpuCost: "Very Low",
      tldr: "Eliminate repetitive 'machine-gun' sound fatigue by randomizing pitch/volume ±8%, layering Transient + Body + Tail impacts, and subtly ducking music whenever dialogue or explosions hit.",
      photoCue: "Inspect the 3-layer impact waveform: razor-sharp white Transient snap, warm amber Body punch, and deep teal Tail resonance working cleanly in harmony.",
      inDepth:
        "Play the exact same footstep or gunshot `.wav` 15 times in a row and human ears immediately spot the mechanical loop ('machine-gunning'). Good sound systems prevent this by pooling **4–6 surface-matched variations** (wood, metal, puddle, gravel) and randomizing pitch (`0.92–1.08×`) and gain (`±1.5 dB`) on every trigger.\n\nFor heavy impacts and weapons, split sound into three layers—**Transient** (crisp high crack), **Body** (low/mid punch), and **Tail** (environmental echo)—and add **Sidechain Ducking** on your audio buses so dialogue or large explosions momentarily dip background music by `4–6 dB`, keeping the mix clean instead of muddy.",
      proTip: "Route everything into 4 clean Audio Buses (`Master`, `SFX`, `Music`, `Dialogue/UI`) on day one—it makes mixing, ducking, and user volume sliders trivial.",
      trySnippet: "tactile crisp surface foley, punchy multi-layered impact acoustics, and crystal-clear cinematic mix clarity",
      imagePrompt:
        "Hyper-tactile macro cinematic visual of [SUBJECT] emphasizing crisp physical materiality—sparking steel impact, crunching gravel, splashing water droplets, and palpable sensory weight.",
      gameDevPrompt:
        "Build a production Audio Mixing & Foley system: organize 4 Audio Buses (`Master`, `SFX`, `Music`, `Voice/UI`), implement a Foley Pooler that picks non-repeating random variations per surface material with subtle pitch (`0.92–1.08`) and gain (`±1.5dB`) randomization, support 3-layer impact playback (Transient + Body + Tail), and add automatic Sidechain Ducking dipping `Music` by `-5dB` during `Voice` or heavy `SFX` peaks.",
      builderTokenImage: "tactile high-impact sensory richness emphasizing crisp physical surface interaction and visceral weight",
      builderTokenGame: "4-bus audio mixer (Master/SFX/Music/Voice) with non-repeating pitch-randomized surface foley pools, 3-layer impacts, and automatic music sidechain ducking"
    },

    // ================= CHAPTER 12: PERFORMANCE & OPTIMIZATION =================
    {
      id: "gpu-instancing",
      num: "45",
      chapterId: "performance",
      categoryTag: "DRAW-CALL BUDGET",
      title: "GPU Instancing & Draw-Call Batching",
      image: "",
      visualId: "term_45_instancing",
      visualType: "shader",
      gpuCost: "Saves 50–90% CPU Overhead",
      tldr: "Instead of telling the GPU to draw 5,000 trees or bolts one by one (5,000 draw calls), send one mesh plus a transform buffer and render all 5,000 in a single draw call.",
      photoCue: "Visualize hundreds of varied glowing monoliths sharing a single shared blueprint mesh while varying position, rotation, scale, and color tint via per-instance data.",
      inDepth:
        "One of the top mistakes AI coding agents make when building 3D games is running a `for` loop that spawns 1,500 individual `Mesh` objects for grass, streetlights, crates, or stars. Even on a fast GPU, issuing 1,500 separate CPU draw calls chokes the main thread and tanks frame rates.\n\n**GPU Instancing** uploads the geometry once and feeds a compact array of transform matrices (and optional per-instance color/seed floats) straight to the GPU—drawing thousands of identical-topology objects in **1 single draw call**. Combine instancing with shared materials so your worlds look lush and dense while staying locked at 120 FPS.",
      proTip: "Any repeated asset appearing more than ~15 times (foliage, fence posts, rocks, bolts, modular tiles, bullets) MUST be GPU-instanced—never spawned as individual scene nodes.",
      trySnippet: "vast sweeping field of thousands of richly varied repeating pillars and foliage stretching cleanly to the horizon",
      imagePrompt:
        "Sweeping architectural game landscape of [SUBJECT] featuring thousands of repeating modular pillars, lanterns, and lush grass tufts receding densely into the horizon with organic scale and tint variation, crisp high-framerate clarity.",
      gameDevPrompt:
        "Batch all repeating geometry (foliage, modular props, debris, projectiles) using GPU Instancing (`InstancedMesh` / `MultiMeshInstance3D` / `ISM` / shared asset IDs) with per-instance transform matrices and subtle per-instance color/roughness variation so thousands of objects render in single-digit draw calls.",
      builderTokenImage: "vast lushly populated environment with dense organic clusters of repeating architectural and natural elements",
      builderTokenGame: "GPU Instancing / Draw-Call Batching for all repeated props, foliage, and modular tiles with per-instance transform & tint variation"
    },
    {
      id: "lod-impostors",
      num: "46",
      chapterId: "performance",
      categoryTag: "GEOMETRY SCALING",
      title: "LODs (Level of Detail) & Impostors",
      image: "",
      visualId: "term_46_lod",
      visualType: "shader",
      gpuCost: "Saves 40–70% Vertex Load",
      tldr: "Automatically swaps ultra-detailed close-up models (`LOD0`) for progressively simpler meshes (`LOD1/LOD2`) and flat 2D billboard impostors far away where detail is smaller than a pixel.",
      photoCue: "Compare the three stepped silhouette columns from left to right: dense close-up hero wireframe (`LOD0`) → crisp mid-range silhouette (`LOD1`) → ultra-light distant card (`LOD2/Impostor`).",
      inDepth:
        "Rendering a 40,000-triangle pine tree when it occupies only 12 pixels on the far horizon wastes vertex shader time AND causes shimmering sub-pixel triangle aliasing. **Level of Detail (LOD)** chains preserve the outer silhouette while cutting triangle counts by 50–75% at each distance band.\n\nAt extreme horizon distances, **Octahedral Impostors** replace entire 3D trees or buildings with a single 2-triangle quad baked with multi-angle normal/albedo atlas views—letting open worlds render forests of 100,000 trees smoothly even on laptops and phones. Use dithered cross-fading between LOD steps so swaps never noticeably 'pop.'",
      proTip: "Always preserve the **outer silhouette** in `LOD1` and `LOD2`—players rarely notice simplified interior bevels, but they instantly spot a popping outline.",
      trySnippet: "clean multi-tier distant vista transitioning seamlessly from intricate foreground detail to crisp horizon silhouettes",
      imagePrompt:
        "Technical stylized 3D showcase of [SUBJECT] showing crystal-clear foreground geometric detail transitioning cleanly across midground forms into simplified crisp distant silhouettes with zero visual clutter.",
      gameDevPrompt:
        "Set up a 3-tier LOD pipeline (`LOD0` 100% hero → `LOD1` 35% silhouette-preserved → `LOD2` 10% or octahedral billboard impostor) with dithered screen-size cross-fading so distant foliage and architecture maintain smooth frame times without visible pop-in.",
      builderTokenImage: "intricate foreground geometry transitioning gracefully into clean simplified midground and horizon silhouettes",
      builderTokenGame: "3-tier silhouette-preserving LOD chain (LOD0/LOD1/LOD2 + distant billboard impostors) with smooth dithered cross-fade transitions"
    },
    {
      id: "occlusion-culling",
      num: "47",
      chapterId: "performance",
      categoryTag: "VISIBILITY & STREAMING",
      title: "Frustum & Occlusion Culling (World Streaming)",
      image: "",
      visualId: "term_47_culling",
      visualType: "shader",
      gpuCost: "Saves 30–65% GPU Overdraw",
      tldr: "Never waste GPU time drawing objects behind the camera (Frustum Culling), hidden behind solid walls (Occlusion Culling), or 500 meters away in another zone (Streaming).",
      photoCue: "Look at the top-down visibility cone: bright emerald objects inside the unobstructed camera frustum render, while hidden objects behind the thick concrete wall and outside the cone are culled in dark slate.",
      inDepth:
        "If your player stands inside an office hallway staring at a closed door, why would the GPU spend 6 milliseconds shading 80 desks, chairs, and glowing monitors inside three locked rooms behind that wall? **Frustum Culling** skips everything outside the camera's view cone, while **Occlusion Culling** (via Hi-Z depth pyramids, baked PVS cells, or doorway Portals) skips everything hidden behind solid walls.\n\nFor large maps, **Spatial Streaming** (like Roblox `StreamingEnabled`, Unreal World Partition, or Godot chunk loading) dynamically loads only the nearby grid cells into RAM while keeping towering horizon landmarks marked persistent so the skyline never vanishes.",
      proTip: "Design indoor levels with natural **L-shaped corners, airlocks, and sightline-breaking walls**—they double as great suspense architecture AND natural occlusion culling boundaries!",
      trySnippet: "cleanly staged architectural sightlines framed by bold sightline-breaking corridors and focused focal rooms",
      imagePrompt:
        "Clean architectural cutaway visualization of [SUBJECT] emphasizing tight intentional corridor sightlines, bold spatial framing, and focused lit zones separated cleanly by solid structural walls.",
      gameDevPrompt:
        "Implement visibility culling and world streaming: ensure accurate bounding boxes for Frustum Culling, place Occluder walls / doorway portals (or baked Occlusion Culling / Hi-Z occlusion) to skip hidden interior rooms, and stream distant world chunks dynamically while keeping key horizon landmarks persistent.",
      builderTokenImage: "intentional sightline-framed architecture dividing spaces cleanly into focused high-impact visual zones",
      builderTokenGame: "Frustum + Occlusion Culling (occluder walls / doorway portals / Hi-Z) paired with chunked world streaming and persistent skyline landmarks"
    },
    {
      id: "texture-atlasing",
      num: "48",
      chapterId: "performance",
      categoryTag: "MEMORY & VRAM",
      title: "Texture Atlasing, Trim Sheets & Channel Packing (ORM)",
      image: "",
      visualId: "term_48_atlasing",
      visualType: "shader",
      gpuCost: "Saves 60–80% VRAM & Bandwidth",
      tldr: "Pack multiple prop textures onto shared Trim Sheets, merge grayscale AO/Roughness/Metalness into the R/G/B channels of a single ORM image, and compress with GPU-native BC7/KTX2.",
      photoCue: "See the modular Trim Sheet grid packing metal beams, rivets, vents, and panels cleanly onto one shared texture atlas with R/G/B channel-packed PBR stripes.",
      inDepth:
        "Uncompressed 4K PNGs can easily devour 64 MB of VRAM *each*—and giving every single prop in a room its own 5 separate texture files causes constant GPU material state switches and long load screens. Studio art pipelines solve this with three rules:\n\n1. **Channel Packing (ORM):** Since Ambient Occlusion, Roughness, and Metalness are all single grayscale values, pack them into **Red = AO, Green = Roughness, Blue = Metalness** of ONE texture—instantly cutting texture fetches by 3×!\n2. **Trim Sheets & Atlases:** Put shared architectural strips (pipes, floor edges, vents, wood trim, bolts) onto one shared 2K atlas so 40 props share 1 single material.\n3. **GPU Compression (BC7 / ASTC / KTX2):** Stays compressed directly inside GPU VRAM rather than expanding raw like PNG/JPEG.",
      proTip: "Tell AI asset/shader prompts explicitly: *'Use shared trim-sheet atlases, ORM channel packing (R=AO, G=Roughness, B=Metalness), and GPU-compressed textures (KTX2/BC7) capped at 1K–2K.'*",
      trySnippet: "cohesive modular trim-sheet architectural detailing with crisp unified material language across panels, bolts, and vents",
      imagePrompt:
        "Clean studio technical showcase of [SUBJECT] built from cohesive modular architectural trim sheets featuring crisp unified metallic panels, recessed vents, riveted strips, and consistent tactile PBR micro-detail.",
      gameDevPrompt:
        "Optimize texture memory and material state switches: pack grayscale PBR maps into a single ORM texture (`R = AO`, `G = Roughness`, `B = Metalness`), share modular Trim Sheet / Texture Atlases across repeating props so they batch cleanly, cap prop maps to 1K–2K texel density, and use GPU-native compression (`BC7` / `ASTC` / `KTX2 Basis`).",
      builderTokenImage: "cohesive modular architectural craft with unified trim-sheet panels, recessed vents, and crisp consistent texel density",
      builderTokenGame: "ORM channel packing (R=AO, G=Roughness, B=Metalness), shared modular Trim Sheet texture atlases, and GPU-native BC7/ASTC/KTX2 compression"
    }
  ]
};

// =========================================================================
// CANONICAL GAME-DEV PRODUCTION PIPELINE ORDER (Prototype -> Assets -> Immersion -> Ship)
// Automatically organizes all 12 chapters & 48 terms in the order real games are built!
// =========================================================================
(function () {
  const D = window.GUIDE_DATA;

  D.stages = [
    {
      id: "stage-1",
      num: "ACT I",
      title: "Vision, World & Core Feel",
      when: "Pre-Production & Greybox Prototype",
      summary: "Lock art direction, block out spatial scale, and make controls/combat feel great before detailing assets."
    },
    {
      id: "stage-2",
      num: "ACT II",
      title: "Characters, Materials & Water",
      when: "Core Asset & Rigging Production",
      summary: "Animate grounded characters, author believable PBR shaders, and build reflective/water surfaces."
    },
    {
      id: "stage-3",
      num: "ACT III",
      title: "Lighting, Shadows & Sound",
      when: "Look-Dev & Sensory Immersion",
      summary: "Sculpt mood with GI and practical lights, anchor shadows physically, and layer spatial 3D audio."
    },
    {
      id: "stage-4",
      num: "ACT IV",
      title: "Camera Polish, Image Clarity & Ship",
      when: "Final Look-Dev & 60 FPS Optimization",
      summary: "Finish with cinema tone mapping, crisp anti-aliasing/upscaling, and draw-call/VRAM optimization."
    }
  ];

  const PIPELINE = [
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
      id: "camera",
      stageId: "stage-4",
      terms: ["aces-color-grading", "shallow-dof-bokeh", "bloom-halation", "anamorphic-flare"]
    },
    {
      id: "antialiasing",
      stageId: "stage-4",
      terms: ["mipmapping-anisotropic", "msaa-fxaa", "taa-ghosting", "dlss-fsr-upscaling"]
    },
    {
      id: "performance",
      stageId: "stage-4",
      terms: ["gpu-instancing", "lod-impostors", "occlusion-culling", "texture-atlasing"]
    }
  ];

  const chById = new Map(D.chapters.map((c) => [c.id, c]));
  const tById = new Map(D.terms.map((t) => [t.id, t]));
  const stageById = new Map(D.stages.map((s) => [s.id, s]));

  const orderedChapters = [];
  const orderedTerms = [];
  let termIdx = 1;

  PIPELINE.forEach((spec, cIdx) => {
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
