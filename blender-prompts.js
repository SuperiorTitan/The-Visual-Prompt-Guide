// The Visual Prompt Guide — Native Blender (Cycles / EEVEE / Nodes / bpy) Prompts
// Merges cleanly into window.ENGINE_PROMPTS[id].blender for all 10 comparison steps + 44 terms.

(function () {
  const BLENDER_PROMPTS = {
    // Comparisons
    "comp-01:01":
      "In Blender (Cycles or EEVEE), stage the vintage yellow coupe centered on a dry matte concrete Principled BSDF floor (Roughness 0.88, Metallic 0.0) inside a dark tiled workshop, add one neutral overhead Area Light (Size 2.5m, Power 350W), and frame with a 35mm Camera at a low three-quarter angle (Depth of Field off).",
    "comp-01:02":
      "Keep the Blender base workshop scene and add a warm-white rim Spot or narrow Area Light (Blackbody 4200K, Power 900W, Spread 45°) positioned behind and slightly above the coupe aimed toward the camera to carve a crisp specular silhouette along the roofline and hood.",
    "comp-01:03":
      "In Blender Shader Nodes, upgrade the workshop concrete floor Principled BSDF by driving a Noise Texture → ColorRamp puddle mask into Roughness (dry concrete 0.88 vs. wet puddles 0.04), darkening wet concrete Base Color by 35% around puddle edges, and blending flat puddle normals with subtle ripple Bump.",
    "comp-01:04":
      "In Blender, set the active Camera focal length to 85mm, enable Depth of Field focused on an Empty at the coupe's front fender with Aperture F-Stop = 1.4 and 7 Blades, and place glowing warm Emissive bulb spheres on the far wall so Cycles/EEVEE melts them into creamy golden circular bokeh orbs.",
    "comp-02:01":
      "In Blender (Cycles), set World Background Strength = 0, place a glossy deep burgundy Principled BSDF sphere (Roughness 0.05, Coat Weight 1.0) on a dark charcoal matte plane, and illuminate with a single Point Light (Radius 0.03m, Power 180W) upper-left for radial falloff and a pinpoint highlight.",
    "comp-02:02":
      "In Blender, replace the Point Light with a tight Spot Light (Spot Size 24°, Blend 0.12, Radius 0.02m, Power 650W) aimed down from upper-left onto the glossy burgundy sphere, carving a dramatic high-contrast circular light pool surrounded by pitch-black studio darkness.",
    "comp-02:03":
      "In Blender, replace the Spot Light with a large Rectangle Area Light (Size X 2.2m, Size Y 1.3m, Spread 95°, Power 420W, Ray Visibility Glossy = on) overhead-left so the glossy burgundy sphere reflects a crisp curved rectangular softbox and casts a buttery feathered shadow.",
    "comp-03:01":
      "In Blender Shader Nodes, configure a Principled BSDF matte terracotta clay material: Base Color #B45A3C, Metallic 0.0, Roughness 0.92, Specular IOR Level 0.35, feeding a fine high-scale Noise Texture into a subtle Bump node (Distance 0.004) so upper-left Area Light window illumination scatters powdery-matte.",
    "comp-03:02":
      "In Blender Shader Nodes, configure a Principled BSDF glazed red ceramic material: Base Color #8E1612, Metallic 0.0, Roughness 0.22, Coat Weight 1.0, Coat Roughness 0.04, Coat IOR 1.52 so crisp white rectangular window reflections sit cleanly on top of the deep crimson base.",
    "comp-03:03":
      "In Blender Shader Nodes, configure a Principled BSDF brushed titanium material: Base Color #B8C0C8, Metallic 0.96, Roughness 0.28, Anisotropic 0.78, with a stretched UV-mapped Noise Texture driving micro-groove Bump and Tangent orientation under a slate-blue studio World.",

    // Chapter 01 — Lighting
    "global-illumination":
      "In Blender Cycles, set Light Paths → Max Bounces (Diffuse = 4, Glossy = 4, Total = 8) so direct Sun Light hitting a warm terracotta brick wall naturally bounces warm peach indirect light into shaded white plaster corners; in EEVEE enable Raytracing GI (Method: Screen Trace + Irradiance Volume Light Probe).",
    "volumetric-lighting":
      "In Blender (Cycles / EEVEE), wrap the interior in a Bounding Cube using a Principled Volume shader (`Density = 0.018`, `Anisotropy = 0.68` for forward Mie scattering, subtle 3D Noise modulation) and shine a bright narrow Sun/Spot Light through tall arched windows so crisp golden dust shafts slice through dark space.",
    "ibl-hdri":
      "In Blender World Shader Nodes, connect `Texture Coordinate → Mapping → Environment Texture` loading a 32-bit `.exr`/`.hdr` 360° forest panorama into `Background` (`Strength = 1.0`) so chrome and polished steel objects reflect the full surrounding canopy, sky gaps, and woodland floor accurately.",
    "emissive-neon":
      "In Blender (Cycles / EEVEE), give neon sign curves an `Emission` shader (`Strength = 8.0–15.0`, vibrant magenta/cyan) so Cycles path-traces real colored area light pools onto wet bricks and asphalt (in EEVEE pair with narrow matching Area Lights + Compositor Glare Fog Glow).",

    // Chapter 02 — Shadows & Occlusion
    "ambient-occlusion":
      "In Blender Shader Nodes, wire an `Ambient Occlusion` node (`Samples = 16`, `Distance = 0.45`, `Only Local = false`) through a gentle `ColorRamp` multiplied into Base Color (or enable EEVEE Raytracing Fast GI / Cycles AO Pass) so architectural corners and chair legs hold crisp subtle crevice shading.",
    "contact-shadows":
      "In Blender Cycles, set your key Area/Sun Light physical Size/Angle accurately (e.g., Sun Angle `0.53°` or Area Size `0.6m`) so shadows automatically lock razor-sharp right at physical contact seams and blur progressively with distance; in EEVEE use Raytraced Shadows with fine shadow pool resolution.",
    "chiaroscuro":
      "In Blender, set World Background Strength = `0.02`, place a single high-power Spot Light (`Radius = 0.01m`, `Power = 2500W`) shining through a venetian-blind slat mesh (or connect a Procedural Wave Texture gobo into the Spot Light's Node Tree Emission Strength) so stark graphic light bars slice through deep noir shadows.",
    "caustics":
      "In Blender Cycles, enable Shadow Caustics (`Cast Shadow Caustics` on the refractive water mesh, `Receive Shadow Caustics` on the pool floor, `Shadow Caustics` on the Sun Light)—or for fast artistic control, project a procedural dual-Voronoi (`Distance to Edge`) texture inside a Sun Light Node Tree with slight RGB dispersion.",

    // Chapter 03 — Materials & Shaders
    "subsurface-scattering":
      "In Blender Principled BSDF, enable Subsurface Scattering (`Subsurface Weight = 0.8`, `Method = Random Walk`, `Scale = 0.04`, warm jade/skin `Radius` vector) and place a strong warm Rim/Back Light behind the mesh so thin edges glow organically from within.",
    "pbr-roughness-wear":
      "In Blender Shader Nodes, drive a Principled BSDF using a `Geometry → Pointiness` (or `Bevel` + `Ambient Occlusion`) node mixed with Noise into a `ColorRamp` edge-wear mask: expose scratched bare steel (`Metallic 0.95, Roughness 0.22`) along bevels while keeping painted areas matte (`Roughness 0.78`) and AO crevices dusty (`Roughness 0.95`).",
    "anisotropic-reflections":
      "In Blender Cycles Principled BSDF, set `Metallic = 0.96`, `Roughness = 0.26`, `Anisotropic = 0.82`, and plug a `Tangent` node (`Method = Radial Z` for spun circular platters, or `UV Map` for linear brushes) plus micro-groove Bump so crisp bow-tie specular bands stretch across brushed aluminum.",
    "iridescence":
      "In Blender Shader Nodes, wire a `Layer Weight (Facing/Fresnel)` + swirling 3D `Noise Texture` into a multi-stop `ColorRamp` (cyan → violet → emerald → gold) connected to `Coat Tint` / `Specular Tint` over a dark glossy Principled BSDF (`Roughness = 0.05`)—or use a thin-film interference custom node group for soap bubbles.",

    // Chapter 04 — Reflections & Water
    "fresnel-effect":
      "In Blender Shader Nodes, connect a physical `Fresnel` node (`IOR = 1.333` for water, `1.5` for glass) into the `Fac` of a `Mix Shader` blending transparent/refractive depth at steep viewing angles cleanly into mirror-sharp sky reflections at grazing angles.",
    "raytraced-reflections":
      "In Blender Cycles, give polished black lacquer a `Principled BSDF` (`Base Color = #050507`, `Roughness = 0.02`, `Coat Weight = 1.0`, `Coat Roughness = 0.01`, Max Glossy Bounces = 4) inside a modeled hall so curved surfaces mirror overhead chandeliers and arched windows with true ray-traced accuracy.",
    "wet-puddle-reflections":
      "In Blender Shader Nodes, mix dry gritty asphalt (`Roughness 0.82`, strong gravel Bump) with a large-scale `Noise Texture → ColorRamp` puddle mask that darkens damp borders (`Hue/Sat Value = 0.65`), drops puddle `Roughness` to `0.03`, flattens gravel Bump inside puddles, and adds subtle concentric ripple rings.",
    "refraction-foam":
      "In Blender Cycles, use a `Principled BSDF` (`Transmission Weight = 1.0`, `IOR = 1.333`, `Roughness = 0.03`) paired with a `Volume Absorption` shader (`Color = #1898A8`, `Density = 0.85`) for natural Beer-Lambert shallow-to-deep color shifts, plus an `Ambient Occlusion` intersection mask driving lacy white Voronoi shoreline foam.",

    // Chapter 05 — Atmosphere, Sky & World Building
    "atmospheric-perspective":
      "In Blender, add a World/Domain `Principled Volume` (subtle `Density = 0.0012`, `Anisotropy = 0.55`) or use the Compositor `Mist Pass` (`View Layer → Mist` mapped smoothly from foreground to distant horizon) blended into a cool pale blue-lavender sky tint across 5 overlapping terrain ridges.",
    "golden-hour":
      "In Blender World Shader Nodes, use a `Sky Texture` set to `Nishita` with `Sun Elevation = 9°`, `Air = 1.6`, `Dust = 2.2`, `Ozone = 1.5` so low-angle blazing amber raking sun naturally pairs with deep cool slate-blue skylight filling every long shadow.",
    "environmental-storytelling":
      "In Blender, organize scene dressing into Collections (`01_Architecture`, `02_HeroClusters`, `03_MicroScatter`), use Geometry Nodes (`Distribute Points on Faces` with Poisson Disk spacing & weight-paint density masks) to scatter micro-clutter organically near warm practical lamp pools while leaving calm negative space.",
    "leading-lines-scale":
      "In Blender, compose epic vistas with a wide `24mm` Camera positioned low over a converging bridge or canyon path aimed straight at a colossal misty citadel mesh, dropping a `1.75m` cloaked human figure silhouette in the lower foreground to establish instant monumental scale.",

    // Chapter 06 — Camera, Lens & Post-Processing
    "shallow-dof-bokeh":
      "In Blender, set your Camera to an `85mm` prime lens, enable `Depth of Field` locked onto a target Empty on the hero subject, lower `F-Stop` to `1.4`, set `Blades = 7` (or `0` for pure circular discs), and place bright warm point/emissive lights in the background for creamy bokeh orbs.",
    "anamorphic-flare":
      "In Blender, set Camera Depth of Field `Ratio = 2.0` (authentic oval anamorphic bokeh!) and in the Compositor add a `Glare` node set to `Streaks` (`Streaks = 2`, `Angle Offset = 0°`, `Threshold = 2.5`, `Fade = 0.94`) tinted cool cobalt-blue via a Mix Color node for cinema horizontal flares.",
    "bloom-halation":
      "In Blender Compositor (`Use Nodes` + Viewport Compositor = Always), add a `Glare` node set to `Fog Glow` (`Threshold = 1.2`, `Size = 7`, `Mix = -0.35`) for soft HDR bloom, then branch extreme highlights through a tight Gaussian Blur tinted warm crimson-orange (`#FF3B1F`) screened back for 35mm film halation.",
    "aces-color-grading":
      "In Blender Render Properties → Color Management, set `View Transform = AgX` (Blender's cinema filmic tonemapper with smooth highlight desaturation, or install OCIO ACES), choose `Look = AgX - Medium High Contrast`, and add a subtle `Color Balance (Offset/Power/Slope)` node in the Compositor pushing shadows slightly cool teal and highlights warm amber.",

    // Chapter 07 — Art Direction, Stylization & VFX
    "cel-shading":
      "In Blender EEVEE, build a crisp 3-band Toon Shader using `Diffuse BSDF → Shader to RGB → ColorRamp (Constant interpolation)` with hue-shifted cool indigo shadows + a Fresnel rim step, paired with a `Solidify` Modifier (`Flip Normals = true`, `Material Offset = 1` using an unlit dark ink material) or Grease Pencil Line Art modifier for crisp contour lines.",
    "painterly-pbr":
      "In Blender, combine chunky beveled stylized meshes and hand-painted Texture Paint / procedural directional brushstroke Base & Roughness maps with physical Cycles/EEVEE rim lights, plus the built-in Compositor Kuwahara node (`Anisotropic` mode, subtle Size `3–5`) for authentic Arcane-style impasto brushwork.",
    "isometric-diorama":
      "In Blender, set Camera Type to `Orthographic` (`Orthographic Scale = 10`), rotate camera to `(54.736°, 0°, 45°)` (true isometric angle!), model a cozy floating cutaway cross-section island slab with beveled stone/moss layers over a clean studio backdrop, and light with warm interior glow + cool daylight key.",
    "vfx-particles-trails":
      "In Blender, build a 4-layer VFX burst using Geometry Nodes Simulation Zone: (1) keyframed white-hot Emission core + point light flash, (2) Curve-to-Mesh sweeping ribbons with animated Noise alpha erosion, (3) curl-noise ember spark instances stretched along velocity vectors, and (4) an expanding ground shockwave ring with refractive distortion.",

    // Chapter 08 — Anti-Aliasing & Upscaling
    "taa-ghosting":
      "In Blender EEVEE, tune `Render Properties → Sampling` (64+ viewport/render samples with temporal reprojection) and enable `Motion Blur` cleanly on moving rigs so thin lines and foliage stay temporally stable; in Cycles use Adaptive Sampling + OpenImageDenoise (Albedo + Normal passes) for razor-clean noise-free edges.",
    "msaa-fxaa":
      "In Blender, keep stylized and geometric renders razor-sharp without blur by using Cycles with a tight `Pixel Filter = Blackman-Harris` (`Width = 1.25px`) or EEVEE `Filter Size = 1.1px` so crisp silhouette lines and cartoon textures hold vector-sharp edge clarity.",
    "dlss-fsr-upscaling":
      "In Blender, accelerate heavy 4K previews and animations by rendering at `67%–75%` Resolution Scale with OpenImageDenoise (OIDN) / OptiX AI Denoiser (Prefilter: Accurate, using Denoising Albedo + Normal passes) or Compositor subtle sharpening, then baking final masters at native 100%.",
    "mipmapping-anisotropic":
      "In Blender, keep floor tiles and road textures razor-sharp at shallow camera angles by setting Image Texture interpolation to `Smart` / `Cubic` (and `Preferences → Viewport → Textures → Anisotropic Filtering = 16x`) while ensuring Cycles renders crisp anti-aliased high-res textures with zero moiré.",

    // Chapter 09 — Animation & Characters
    "anticipation-followthrough":
      "In Blender Graph Editor, animate combat/action beats in 3 clear keyframe blocks—Anticipation coil (tight ease-in), explosive Impact frame (steep linear/expo tangent), and staggered Follow-Through (offset child bone keyframes by 2–4 frames with subtle overshoot)—using Pose Library / Breakdowner (`Shift+E`) for clean weight.",
    "inverse-kinematics":
      "In Blender Armature Pose Mode (or Rigify), add an `Inverse Kinematics` Bone Constraint (`Chain Length = 2`) on the shin/forearm targeting a root-level Foot/Hand IK control bone + knee Pole Target, and add a `Shrinkwrap` constraint on foot IK controls to automatically plant feet flush on uneven stair meshes.",
    "blend-trees-root-motion":
      "In Blender, organize reusable locomotion clips (Idle, Walk, Run, Strafe, Aim) as Actions inside the NLA Editor (`Nonlinear Animation`) with smooth `Blend In / Blend Out` strips and additive/bone-group upper-body layers, authoring forward root-bone displacement cleanly for game-engine Root Motion export via glTF/FBX.",
    "secondary-motion-physics":
      "In Blender, simulate capes, scarves, and hair tails using a Cloth Modifier with a pinned vertex group (`Pin Group`), wind `Force Field` (Turbulence + Wind), and character `Collision` meshes—or use lightweight Wiggle Bones / Rigid Body Spring chains baked to keyframes for clean game-engine export.",

    // Chapter 10 — Game Feel & Juice
    "hitstop-freeze-frames":
      "In Blender Dope Sheet / Action Editor, animate heavy melee impacts with explicit 3–5 frame holds (`Constant` / stepped hold keys) right on contact while letting a secondary Camera Shake F-Curve Noise modifier, 1-frame white Material Emission keyframe flash, and spark particles keep advancing cleanly.",
    "camera-shake-trauma":
      "In Blender Graph Editor, drive organic cinematic camera shake by adding a `Noise` F-Curve Modifier onto Camera X/Y/Z Rotation (with `Restrict Frame Range` + smooth `Blend In / Blend Out` falloff mimicking quadratic trauma decay) plus a brief 3-frame `Focal Length` recoil kick on impacts.",
    "coyote-time-buffering":
      "In Blender, when pre-visualizing platformer jump arcs or motion graphics timing, keyframe crisp asymmetric parabola curves in the Graph Editor (fast explosive upward launch with `Ease Out`, brief flat 2-frame apex hang, and steeper accelerated downward gravity drop) so jumps feel snappy rather than floaty.",
    "diegetic-ui-telegraphing":
      "In Blender, model diegetic suit/weapon gauges with a Shader Node `Separate XYZ → Greater Than` step-fill emissive bar driven by a single Custom Property (`health` `0..1`) shifting cyan → amber → pulsing red, and add a `Stretch To` / volume-preserving `Maintain Volume` Bone Constraint for juicy squash-and-stretch impacts.",

    // Chapter 11 — Audio & Spatial Soundscapes
    "spatial-audio-hrtf":
      "In Blender, drop `Speaker` objects directly onto 3D world props (`Distance Reference`, `Attenuation = 1.0`, `Cone Angle Outer/Inner`) so Blender's built-in OpenAL 3D audio engine automatically previews spatial pan, distance rolloff, and Doppler shift right in the 3D Viewport and rendered animations.",
    "audio-occlusion-reverb":
      "In Blender Video Sequencer (VSE) / Audio pre-vis, sync animated room transitions with subtle volume dips and low-pass muffled stems whenever camera cuts move behind closed doors, and export clean spatial sound markers alongside your 3D room geometry for Unreal/Godot/Roblox Reverb Zones.",
    "adaptive-dynamic-music":
      "In Blender Video Sequencer (VSE), lay synchronized tempo-locked music stems on stacked audio channels (`Ch1 Ambient`, `Ch2 Tension`, `Ch3 Combat Drums`, `Ch4 Lead`), keyframing smooth asymmetric `Volume` F-Curves (`0.4s` attack, `3.5s` release) locked cleanly to BPM timeline markers.",
    "layered-foley-ducking":
      "In Blender Video Sequencer (VSE), layer impact sound effects across 3 aligned channels (`Transient Crack`, `Sub Body Punch`, `Room Tail`), slightly vary clip `Pitch` (`0.94–1.06`) on repeated footsteps to stop loop fatigue, and keyframe subtle `-5dB` music volume dips whenever dialogue or heavy hits land.",

    // Chapter 12 — Performance & Optimization
    "gpu-instancing":
      "In Blender, ALWAYS instance repeated props, trees, bolts, and architectural modules using `Alt+D` (Linked Duplicates), Collection Instances, or Geometry Nodes `Instance on Points` (never `Shift+D` full mesh copies!), driving per-instance tint/wear via `Object Info → Random` so scenes with 50,000 trees use minimal RAM and render effortlessly.",
    "lod-impostors":
      "In Blender, build clean multi-tier game-ready LOD meshes non-destructively using stacked `Decimate` (`Collapse` preserving UV seams and silhouette) modifiers exported as `_LOD0`, `_LOD1`, `_LOD2` collections—and use `Simplify → Viewport Max Subdivision` while working in heavy scenes.",
    "occlusion-culling":
      "In Blender, keep heavy architectural scenes blazing fast by organizing rooms into toggled View Layer / Collection visibility groups, enabling `Render Properties → Simplify → Camera Culling` (Frustum + Distance culling in Cycles), and using lightweight bounding-box proxy displays (`Object Properties → Viewport Display → Bounds`) for dense background props.",
    "texture-atlasing":
      "In Blender, author modular Trim Sheets (shared UV strips for panels, bolts, vents, and beams) and bake grayscale Ambient Occlusion, Roughness, and Metallic passes into one single ORM Image (`Combine Color R=AO, G=Roughness, B=Metallic` in Compositor/Bake) before glTF/FBX game-engine export to slash VRAM and draw calls."
  };

  if (!window.ENGINE_PROMPTS) window.ENGINE_PROMPTS = {};
  Object.keys(BLENDER_PROMPTS).forEach((key) => {
    if (!window.ENGINE_PROMPTS[key]) window.ENGINE_PROMPTS[key] = {};
    window.ENGINE_PROMPTS[key].blender = BLENDER_PROMPTS[key];
  });
})();
