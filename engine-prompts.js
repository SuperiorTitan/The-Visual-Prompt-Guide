// The Visual Prompt Guide — Native Engine-Specific Copy-Paste Prompts
// Covers Roblox Studio (Luau), Godot 4 (GDScript/Forward+), Unreal Engine 5, Unity (URP/HDRP), and Three.js/WebGL
// Keyed by comparison step ID ("comp-01:01", etc.) and all 44 term IDs.

window.ENGINE_PROMPTS = {
  // =========================================================================
  // COMPARISON SPREADS (10 Steps × 5 Engines)
  // =========================================================================
  "comp-01:01": {
    roblox:
      "In Roblox Studio, set Lighting.LightingStyle = Enum.LightingStyle.Realistic and Lighting.PrioritizeLightingQuality = true (Unified Lighting), build a dark tiled workshop with a dry Matte Concrete BasePart floor (Material = Enum.Material.Concrete, Reflectance = 0), place the hero coupe model centered, add one neutral overhead SurfaceLight (Color 245,245,250, Brightness 1.8, Shadows = true), and position a Scriptable Camera at low three-quarter angle (FieldOfView = 42).",
    godot:
      "In Godot 4 (Forward+), create a dark tiled workshop with a StandardMaterial3D dry concrete floor (roughness = 0.88, metallic = 0.0), center the hero car mesh, light with a single neutral overhead OmniLight3D/SpotLight3D (shadow_enabled = true), and frame with a Camera3D (fov = 40) at a low three-quarter angle.",
    unreal:
      "In Unreal Engine 5, stage the hero car centered on a dry matte concrete floor (Roughness 0.88, Metallic 0.0) inside a dark tiled workshop with a single neutral overhead RectLight, framing it with a CineCameraActor (35mm focal length, f/8 deep focus) at a low three-quarter angle.",
    unity:
      "In Unity (URP/HDRP), place the hero car on a dry concrete Lit material (Smoothness 0.12, Metallic 0.0) inside a dark tiled workshop with one neutral overhead soft shadow-casting light, framed by a Main Camera (FOV 38) at a low three-quarter angle.",
    threejs:
      "In Three.js, build a dark tiled workshop with a dry matte concrete floor (MeshStandardMaterial roughness: 0.88, metalness: 0.0), center the hero car, add one neutral overhead SpotLight casting PCFSoftShadowMap shadows, and frame with a PerspectiveCamera (fov: 38) at a low three-quarter angle."
  },
  "comp-01:02": {
    roblox:
      "Keep the Roblox Studio workshop base scene and add a warm-white SpotLight (Color3.fromRGB(255, 224, 170), Brightness = 4.5, Angle = 55, Shadows = true) mounted on an invisible anchored Part behind and slightly above the coupe aimed toward the camera to carve a crisp silhouette rim highlight along the roof and hood.",
    godot:
      "Keep the Godot 4 base scene and add a warm SpotLight3D (light_color = Color(1.0, 0.88, 0.68), light_energy = 3.2, shadow_enabled = true) behind and above the coupe pointing toward the camera so specular Fresnel carves a bright rim highlight separating the silhouette from the dark wall.",
    unreal:
      "Keep the UE5 workshop scene and add a warm directional Rim SpotLight (Temperature 4200K, Intensity 2500 cd, narrow outer cone 38°) positioned behind and slightly above the coupe aimed back toward the CineCameraActor to separate the roofline from the dark workshop wall.",
    unity:
      "Keep the Unity base scene and add a warm-white rim Spot Light (4200K, Intensity 4.0, Shadow Type Soft) placed behind and above the coupe aimed toward the camera to carve a crisp specular edge highlight separating the car from the dark background.",
    threejs:
      "Keep the Three.js base scene and add a warm back-rim SpotLight (0xffe0a8, intensity: 3.2, angle: Math.PI / 5, penumbra: 0.35) positioned behind and above the coupe aimed at the roof to separate its silhouette cleanly from the dark workshop."
  },
  "comp-01:03": {
    roblox:
      "In Roblox Studio, upgrade the workshop floor with a custom SurfaceAppearance (PBR RoughnessMap blending rough concrete 0.88 with glossy wet puddles 0.06 + subtle rippled NormalMap) and raise Lighting.EnvironmentSpecularScale = 1 so the wet floor puddles reflect the yellow car and overhead workshop lights.",
    godot:
      "In Godot 4 (Forward+), enable Environment.ssr_enabled = true (ssr_max_steps = 64) and author a floor ShaderMaterial blending dry concrete (ROUGHNESS = 0.88) into height-masked dark wet puddles (ROUGHNESS = 0.05, darkened ALBEDO * 0.65, subtle ripple NORMAL_MAP) so the coupe and lights mirror cleanly across the floor.",
    unreal:
      "In Unreal Engine 5, enable Lumen Reflections on the workshop floor Material using a puddle Vertex-Paint or noise mask that darkens porous wet concrete albedo by 35%, drops Roughness to 0.05 inside puddles, and flattens puddle normals with subtle ripple perturbation.",
    unity:
      "In Unity HDRP/URP, enable Screen Space Reflections (or a Planar Reflection Probe on the floor plane) and author a Shader Graph floor material blending dry matte concrete (Smoothness 0.12) into darkened wet puddles (Smoothness 0.95) with subtle water ripple normals.",
    threejs:
      "In Three.js, upgrade the floor with a MeshReflectorMaterial (or planar mirror RenderTarget blended via a procedural puddle roughnessMask: dry 0.88 vs wet 0.05) and subtle normal-map ripples so the yellow chassis and overhead workshop bulbs reflect crisply across wet puddles."
  },
  "comp-01:04": {
    roblox:
      "In Roblox Studio, insert a DepthOfFieldEffect into Lighting (FocusDistance matched to the distance from Camera to the coupe, InFocusRadius = 12, FarIntensity = 0.72, NearIntensity = 0.15) and place glowing Neon warm workshop bulbs on the far wall (plus subtle BloomEffect) so background lights melt into creamy golden bokeh while the coupe stays razor-sharp.",
    godot:
      "In Godot 4, attach a CameraAttributesPractical resource to Camera3D with dof_blur_far_enabled = true, dof_blur_far_distance matched to the car, dof_blur_amount = 0.18, and Environment.glow_enabled = true with bright emissive warm bulbs on the back wall to melt background lights into golden bokeh orbs.",
    unreal:
      "In Unreal Engine 5, set the CineCameraActor to an 85mm lens at Current Aperture = f/1.4, lock Manual Focus Distance onto the coupe's front fender, set Diaphragm Blade Count = 7, and add warm emissive background workshop bulbs so distant lights bloom into creamy golden bokeh circles.",
    unity:
      "In Unity URP/HDRP, add a Depth Of Field (Bokeh mode) override to the Volume Profile (Focus Distance locked to the coupe, Focal Length 85mm, Aperture f/1.4, Blade Count 7) paired with bright emissive warm lamps in the background for golden bokeh discs.",
    threejs:
      "In Three.js, add a Postprocessing DepthOfFieldEffect / BokehPass locked onto the car's world focus distance (focalLength: 0.085, bokehScale: 4.5) paired with bright warm emissive background wall lamps and UnrealBloomPass so distant lights melt into creamy golden bokeh orbs."
  },
  "comp-02:01": {
    roblox:
      "In Roblox Studio (LightingStyle = Realistic, PrioritizeLightingQuality = true), turn Lighting.Ambient and OutdoorAmbient to Color3.new(0,0,0), Brightness = 0, and place a single PointLight (Range = 18, Brightness = 2.4, Shadows = true) upper-left of a glossy burgundy Sphere Part (SmoothPlastic/SurfaceAppearance Roughness 0.06) on a matte charcoal floor.",
    godot:
      "In Godot 4, set ambient_light_energy = 0 in WorldEnvironment, place a glossy burgundy StandardMaterial3D sphere (roughness = 0.05) on a dark charcoal floor, and light it with a single OmniLight3D (omni_attenuation = 2.0, shadow_enabled = true) upper-left for radial falloff and a pinpoint specular dot.",
    unreal:
      "In Unreal Engine 5, turn off SkyLight and illuminate a glossy burgundy sphere (Roughness 0.05) on a dark charcoal matte floor with a single PointLight (Source Radius = 2cm, Inverse Squared Falloff enabled) upper-left for radial floor falloff and a small pinpoint highlight.",
    unity:
      "In Unity, zero out ambient environment lighting and place a single Point Light (Shadows: Soft, Range 8m) upper-left of a glossy burgundy sphere (Smoothness 0.94) on a dark charcoal matte floor to produce radial falloff and a crisp specular dot.",
    threejs:
      "In Three.js, use physically correct lighting with a single PointLight (decay: 2, intensity: 14, castShadow: true) upper-left of a glossy burgundy MeshPhysicalMaterial sphere (roughness: 0.05, clearcoat: 1.0) on a dark matte charcoal floor."
  },
  "comp-02:02": {
    roblox:
      "In Roblox Studio (LightingStyle = Realistic), replace the PointLight with a narrow SpotLight (Angle = 28, Brightness = 6.5, Range = 24, Shadows = true) aimed downward from upper-left onto the glossy burgundy sphere, carving a dramatic high-contrast circular pool of light surrounded by pitch darkness.",
    godot:
      "In Godot 4, replace the OmniLight3D with a SpotLight3D (spot_angle = 16.0, spot_angle_attenuation = 0.35, light_energy = 6.0, shadow_enabled = true, shadow_blur = 0.2) aimed down from upper-left to create a tight dramatic pool and sharp cast shadow.",
    unreal:
      "In Unreal Engine 5, replace the PointLight with a SpotLight (Inner Cone Angle 12°, Outer Cone Angle 17°, Source Radius 1cm, high intensity) aimed down from upper-left for a sharp theatrical pool surrounded by pitch-dark studio floor.",
    unity:
      "In Unity, replace the Point Light with a Spot Light (Inner/Outer Spot Angle 16°/22°, high Intensity, Hard or tight Soft Shadows with 2048px resolution) aimed down from upper-left to carve a tight bright circle surrounded by darkness.",
    threejs:
      "In Three.js, replace the PointLight with a focused SpotLight (angle: Math.PI / 11, penumbra: 0.14, intensity: 42, shadow.mapSize: 2048) aimed at the burgundy sphere to carve a crisp theatrical pool surrounded by deep blackness."
  },
  "comp-02:03": {
    roblox:
      "In Roblox Studio (LightingStyle = Realistic), mount a large thin rectangular Part overhead-left with a SurfaceLight on its bottom face (Brightness = 2.6, Angle = 110, Range = 20, Shadows = true) plus a dim white Neon softbox face so the glossy burgundy sphere catches a wide rectangular reflection and broad soft falloff.",
    godot:
      "In Godot 4, emulate a studio softbox Area Light by placing an Area/rectangular SpotLight3D with large light_size = 1.4 and high shadow_blur = 3.5 paired with an unshaded white emissive softbox QuadMesh overhead-left (visible in SDFGI/SSR) so the glossy sphere shows a crisp rectangular highlight and buttery soft shadow.",
    unreal:
      "In Unreal Engine 5, replace the spotlight with a RectLight (Source Width 180cm, Source Height 110cm, Barn Door Angle 88°) positioned overhead-left so the glossy burgundy sphere reflects a crisp curved rectangle and casts a buttery feathered area shadow.",
    unity:
      "In Unity HDRP, place a Rectangle Area Light (Width 2.0m, Height 1.2m, Cast Shadows enabled) overhead-left; in URP pair a wide low-contrast baked/soft light with a bright emissive softbox quad captured in a local Reflection Probe for the rectangular specular wrap.",
    threejs:
      "In Three.js, import RectAreaLightUniformsLib and add a RectAreaLight (width: 2.4, height: 1.4, intensity: 4.5) overhead-left aimed at the burgundy sphere, paired with a soft shadow-casting helper light (shadow.radius: 10) for buttery feathered contact shadows."
  },
  "comp-03:01": {
    roblox:
      "In Roblox Studio, apply a SurfaceAppearance to the pebble MeshPart with a terracotta Albedo (#B45A3C), high-roughness RoughnessMap (~0.92 uniform light gray), black MetalnessMap (0.0), and subtle fine-grain clay NormalMap so upper-left window light scatters powdery-matte with zero glare.",
    godot:
      "In Godot 4, set a StandardMaterial3D on the pebble with albedo_color = Color('#B45A3C'), metallic = 0.0, roughness = 0.92, diffuse_mode = DIFFUSE_BURLEY, and a fine porous clay normal_texture so studio window light scatters softly without specular reflection.",
    unreal:
      "In Unreal Engine 5, author a matte terracotta clay Material with Base Color #B45A3C, Metallic 0.0, Roughness 0.92, Specular 0.35, and a fine micro-porous Normal map so window light diffuses smoothly across clay pores.",
    unity:
      "In Unity URP/HDRP Lit, set Base Color #B45A3C, Metallic 0.0, Smoothness 0.08, and assign a subtle fine-grain terracotta Normal Map so incoming studio light creates a soft powdery diffuse gradient with no mirror sheen.",
    threejs:
      "In Three.js, configure MeshStandardMaterial({ color: 0xb45a3c, metalness: 0.0, roughness: 0.92, bumpMap: clayNoiseTex, bumpScale: 0.008 }) so studio window light diffuses softly with zero glossy highlights."
  },
  "comp-03:02": {
    roblox:
      "In Roblox Studio, apply a SurfaceAppearance to the pebble MeshPart with deep crimson Albedo (#8E1612), near-black RoughnessMap (0.04 for mirror glaze), black MetalnessMap (0.0), and ensure Lighting.EnvironmentSpecularScale = 1 with a bright studio window Skybox/emissive panel so crisp white reflections ride on top of the deep red.",
    godot:
      "In Godot 4, configure StandardMaterial3D with albedo_color = Color('#8E1612'), metallic = 0.0, roughness = 0.22, clearcoat_enabled = true, clearcoat = 1.0, and clearcoat_roughness = 0.04 so sharp un-tinted rectangular window reflections sit cleanly on top of the red ceramic glaze.",
    unreal:
      "In Unreal Engine 5, set Material Shading Model to Clear Coat (or Substrate Slab), Base Color #8E1612, Metallic 0.0, Roughness 0.22, Clear Coat 1.0, Clear Coat Roughness 0.04 so crisp white window highlights ride cleanly above the red ceramic pigment.",
    unity:
      "In Unity HDRP Lit (Material Type: Standard + Coat Mask) or URP Complex Lit, set Base Color #8E1612, Metallic 0.0, Smoothness 0.78, Clear Coat Mask 1.0, Clear Coat Smoothness 0.96 so sharp white reflections sit on top of rich red ceramic.",
    threejs:
      "In Three.js, configure MeshPhysicalMaterial({ color: 0x8e1612, metalness: 0.0, roughness: 0.22, clearcoat: 1.0, clearcoatRoughness: 0.04 }) under a studio HDRI window environment so sharp white window reflections sit cleanly over deep crimson."
  },
  "comp-03:03": {
    roblox:
      "In Roblox Studio, apply a SurfaceAppearance to the pebble with cool titanium Albedo (#B8C0C8), near-white MetalnessMap (0.95), directional brushed-streak RoughnessMap (~0.26–0.34), and subtle brushed horizontal NormalMap with EnvironmentSpecularScale = 1 so reflections stretch across the metal grain.",
    godot:
      "In Godot 4, configure StandardMaterial3D with albedo_color = Color('#B8C0C8'), metallic = 0.96, roughness = 0.28, anisotropy_enabled = true, anisotropy = 0.75, plus a directional brushed anisotropy flow/normal map so metallic sheen stretches along micro-grooves.",
    unreal:
      "In Unreal Engine 5, author a brushed titanium Material with Base Color #B8C0C8, Metallic 0.96, Roughness 0.28, Anisotropy 0.75, and a fine directional brushed Normal/Tangent map driven by a studio SkyLight reflection capture.",
    unity:
      "In Unity HDRP Lit (Material Type: Anisotropy), set Base Color #B8C0C8, Metallic 0.96, Smoothness 0.72, Anisotropy 0.75 with a directional brushed Tangent Map so studio reflections stretch cleanly across titanium micro-grooves.",
    threejs:
      "In Three.js, configure MeshPhysicalMaterial({ color: 0xb8c0c8, metalness: 0.96, roughness: 0.28, anisotropy: 0.75, anisotropyMap: brushedDirTex }) under an IBL studio room map so metallic reflections stretch along brushed micro-grooves."
  },

  // =========================================================================
  // CHAPTER 01: LIGHTING & RADIANCE (Terms 01–04)
  // =========================================================================
  "global-illumination": {
    roblox:
      "In Roblox Studio, set Lighting.LightingStyle = Enum.LightingStyle.Realistic (PrioritizeLightingQuality = true), tune Lighting.EnvironmentDiffuseScale = 0.85, set subtle warm Lighting.ColorShift_Bottom / Ambient tints matching sunlit walls, and place low-brightness (0.35–0.6), wide-range shadowless warm bounce PointLights/SurfaceLights near brightly sunlit colored walls to simulate warm indirect color bleed into shaded corners.",
    godot:
      "In Godot 4 (Forward+), enable Environment.sdfgi_enabled = true (sdfgi_bounce_feedback = 0.65, sdfgi_use_occlusion = true) for dynamic open worlds—or bake a LightmapGI node with bounces = 3 and directional = true for crisp indoor architectural color bleed.",
    unreal:
      "In Unreal Engine 5, enable Lumen Global Illumination in Project Settings and add a PostProcessVolume (Lumen Scene Lighting Quality = 1.5, Final Gather Quality = 1.5, Indirect Lighting Intensity = 1.2) so sunlit colored walls naturally bounce warm indirect radiance into shaded alcoves.",
    unity:
      "In Unity URP/HDRP, configure Baked Global Illumination (Progressive GPU Lightmapper, Max Bounces = 4, Indirect Intensity = 1.2) with Light Probes + APV (Adaptive Probe Volumes) for dynamic characters, or enable HDRP SSGI for real-time screen-space bounce light.",
    threejs:
      "In Three.js, simulate crisp Global Illumination by pairing a HemisphereLight (warm ground bounce + cool sky) with baked lightmap textures (`material.lightMap`) or low-intensity shadowless bounce PointLights placed beside sunlit colored walls to tint shaded corners."
  },
  "volumetric-lighting": {
    roblox:
      "In Roblox Studio, add a SunRaysEffect (Intensity = 0.18, Spread = 0.65) and Atmosphere (Density = 0.34, Glare = 0.45, Haze = 1.6) inside Lighting; for indoor window god rays, layer soft angled translucent Beam instances (LightEmission = 0.85, Transparency NumberSequence fading 0.65 → 1.0) paired with slow floating dust-mote ParticleEmitters.",
    godot:
      "In Godot 4 (Forward+), enable Environment.volumetric_fog_enabled = true (volumetric_fog_density = 0.025, volumetric_fog_anisotropy = 0.68, volumetric_fog_gi_inject = 0.8) and increase light_volumetric_fog_energy = 2.0 on your sun DirectionalLight3D so crisp diagonal shafts slice through window occluders.",
    unreal:
      "In Unreal Engine 5, add an ExponentialHeightFog actor with Volumetric Fog enabled (Scattering Distribution = 0.65, Extinction Scale = 0.8, View Distance = 6000) and raise Volumetric Scattering Intensity = 1.8 on the primary DirectionalLight with Cast Volumetric Shadow = true.",
    unity:
      "In Unity HDRP, enable Volumetric Fog in the Volume Profile (Anisotropy = 0.65, Mean Free Path = 35m) and enable Volumetrics on the Directional Light; in URP add a custom raymarched volumetric light-shaft Render Feature or Fresnel-faded additive beam cones + dust particles.",
    threejs:
      "In Three.js, build lightweight volumetric god rays using angled additive cone meshes with a custom GLSL shader that multiplies soft depth-fade, view-normal Fresnel edge fade (`pow(abs(dot(N, V)), 2.2)`), and animated 2D dust noise, paired with drifting Points dust motes."
  },
  "ibl-hdri": {
    roblox:
      "In Roblox Studio, insert a high-contrast Sky object matching your environment inside Lighting, set Lighting.EnvironmentDiffuseScale = 1 and Lighting.EnvironmentSpecularScale = 1, and ensure metallic/glossy assets use SurfaceAppearance PBR maps so they accurately mirror the 360° sky and ambient tones.",
    godot:
      "In Godot 4, create a WorldEnvironment with a PanoramaSkyMaterial loading a 32-bit `.exr`/`.hdr` 360° panorama, set background_mode = BG_SKY and ambient_light_source = AMBIENT_SOURCE_SKY, and place local ReflectionProbe nodes indoors for accurate room-matched specular reflections.",
    unreal:
      "In Unreal Engine 5, add a SkyLight with Source Type = SLS Specified Cubemap (using a matched 32-bit HDRI) or Real Time Capture enabled, paired with SphereReflectionCapture actors in interior spaces so chrome and glossy surfaces accurately reflect their surroundings.",
    unity:
      "In Unity URP/HDRP, assign a 32-bit `.exr`/`.hdr` Panoramic Skybox Material in Lighting → Environment Reflections (Source: Skybox, Intensity Multiplier 0.9) and place Box-Projected Reflection Probes indoors so reflective assets pick up cohesive 360° reflections.",
    threejs:
      "In Three.js, load a 32-bit `.hdr`/`.exr` via RGBELoader/EXRLoader, pre-filter it with `THREE.PMREMGenerator`, and assign the resulting texture to `scene.environment` (tuning `scene.environmentIntensity = 0.85`) so all PBR metals and glossy curves reflect the full 360° world."
  },
  "emissive-neon": {
    roblox:
      "In Roblox Studio (LightingStyle = Realistic), give glowing signs `Material = Enum.Material.Neon` with vibrant Color3 values, attach matching colored SurfaceLights/PointLights (Shadows = true, Range = 18–26, Brightness = 2.5) right next to each sign so they actually paint wet floors and walls, and add a restrained BloomEffect (Threshold = 1.15, Intensity = 0.45).",
    godot:
      "In Godot 4 (Forward+), set StandardMaterial3D emission_enabled = true with emission_energy_multiplier = 3.5, pair each hero neon fixture with a short-range matching OmniLight3D/SpotLight3D (or enable SDFGI so emissives cast real bounce light), and turn on Environment.glow_enabled = true (glow_hdr_threshold = 1.1).",
    unreal:
      "In Unreal Engine 5, drive the Material Emissive Color input at HDR values (4.0–10.0) so Lumen GI automatically turns emissive neon tubes into real colored area light sources, optionally backed by local RectLights for crisp specular highlights and PostProcess Bloom.",
    unity:
      "In Unity URP/HDRP, enable Emission on Lit materials with HDR color intensity `3.0–5.0`, attach matching short-range colored Point/Area Lights (or mark static emissive signs Contribute GI for baked bounce), and add a Volume Bloom override with Threshold = 1.15.",
    threejs:
      "In Three.js, give emissive fixtures `emissiveIntensity: 3.5` and `toneMapped: false` to push them past the bloom threshold, pair each key sign with a localized matching `PointLight` or `RectAreaLight` so nearby surfaces receive real colored light pools, and composite selective `UnrealBloomPass`."
  },

  // =========================================================================
  // CHAPTER 02: SHADOWS & OCCLUSION (Terms 05–08)
  // =========================================================================
  "ambient-occlusion": {
    roblox:
      "In Roblox Studio, bake subtle crevice Ambient Occlusion directly into your MeshPart ColorMap/SurfaceAppearance textures (multiplied softly in corners and joints), set Lighting.GlobalShadows = true with Unified Lighting (LightingStyle = Realistic), and keep Lighting.Ambient low so interior crevices hold crisp architectural depth.",
    godot:
      "In Godot 4 (Forward+), enable Environment.ssao_enabled = true (ssao_radius = 0.65, ssao_intensity = 1.4, ssao_power = 1.5, ssao_detail = 0.6) and assign baked ORM/AO textures to StandardMaterial3D ao_texture (ao_light_affect = 0.0 so AO only darkens indirect light, never direct sun).",
    unreal:
      "In Unreal Engine 5, connect baked asset AO maps into Material Ambient Occlusion, and let Lumen Short-Range AO (or PostProcessVolume Ambient Occlusion Intensity = 0.6, Radius = 55cm) naturally ground corners, shelf joints, and resting props without black halos.",
    unity:
      "In Unity URP, add the Screen Space Ambient Occlusion (SSAO) Renderer Feature (Source: Depth Normals, Radius = 0.35, Intensity = 0.85, Direct Lighting Strength = 0.1); in HDRP enable GTAO in the Volume Profile alongside baked asset Occlusion Maps.",
    threejs:
      "In Three.js, enable `N8AOPass` or `GTAOPass` in EffectComposer (aoRadius: 0.45, intensity: 1.2) and assign baked `aoMap` textures on static architectural meshes (`aoMapIntensity: 0.85`, using `uv2`) so crevices and floor contacts feel physically anchored."
  },
  "contact-shadows": {
    roblox:
      "In Roblox Studio (LightingStyle = Realistic), set Lighting.ShadowSoftness = 0.35 for natural outdoor penumbra, ensure hero props sit flush with zero floating gap, and add subtle dark soft-edged shadow Decals (Transparency 0.55) underneath small props/furniture where shadow resolution is too coarse.",
    godot:
      "In Godot 4, tighten DirectionalLight3D `shadow_bias = 0.02`, `shadow_normal_bias = 0.8`, `directional_shadow_max_distance = 60`, enable `shadow_blur = 1.5`, and set `directional_shadow_mode = SHADOW_PARALLEL_4_SPLITS` so near-camera contact shadows stay razor-tight without Peter Panning.",
    unreal:
      "In Unreal Engine 5, enable Virtual Shadow Maps (VSM) and set `Contact Shadow Length = 0.08` (in screen space) on your key DirectionalLight and SpotLights so tiny mugs, boots, and foliage stay tightly grounded while longer shadows soften cleanly with distance.",
    unity:
      "In Unity HDRP, enable Contact Shadows in the Volume Profile (Length = 0.12, Opacity = 0.85) plus PCSS soft shadows on key lights; in URP tighten Cascade 0 split near camera (`10%`), tune Normal Bias carefully, and enable Soft Shadows High quality.",
    threejs:
      "In Three.js, enable `renderer.shadowMap.type = THREE.PCFSoftShadowMap`, fit the DirectionalLight shadow camera frustum tightly around the playable area with `shadow.mapSize = 2048`, tune `shadow.bias = -0.0003` and `shadow.normalBias = 0.02`, and layer soft baked contact-shadow planes under grounded props."
  },
  "chiaroscuro": {
    roblox:
      "In Roblox Studio (LightingStyle = Realistic), drop Lighting.Ambient and OutdoorAmbient to near-black (8,9,12), Lighting.EnvironmentDiffuseScale = 0.08, place a single high-intensity SpotLight (Brightness = 7, Angle = 45, Shadows = true) outside a slotted venetian-blind Part frame so razor-sharp diagonal light bars slice across the dark room.",
    godot:
      "In Godot 4, lower WorldEnvironment ambient_light_energy = 0.06, place a single SpotLight3D (`shadow_enabled = true`, `shadow_blur = 0.15`, high energy) with a custom `light_projector` venetian-blind/grate gobo texture to slice dramatic hard light pools across deep noir shadow.",
    unreal:
      "In Unreal Engine 5, dial SkyLight intensity to 0.05, place a single sharp SpotLight (Source Radius = 0.5cm, Cast Shadows = true) with a Light Function Material projecting venetian-blind slats or grate shadows so 70% of the frame falls into velvet darkness.",
    unity:
      "In Unity URP/HDRP, set Environment Ambient Intensity = 0.08, add a single hard-shadow Spot Light with a Cookie texture (venetian blinds, tree branches, or industrial grate) and crisp shadow resolution to carve dramatic high-contrast chiaroscuro pools.",
    threejs:
      "In Three.js, keep Ambient/Hemisphere fill near zero (`0.06`), place a single high-res `SpotLight` (`shadow.mapSize = 2048`, `map: blindGoboTexture` light cookie, tight `penumbra: 0.08`) so stark graphic shadow stripes sculpt deep noir contrast."
  },
  "caustics": {
    roblox:
      "In Roblox Studio, simulate animated water caustics below the waterline by projecting a scrolling `SurfaceGui` / dual overlapping `Texture` or `Beam` layers with a tileable Voronoi caustic decal (`LightInfluence = 0`, `Transparency = 0.45`) driven by a Luau `RunService.RenderStepped` UV offset loop on submerged surfaces.",
    godot:
      "In Godot 4, author a spatial `.gdshader` (or Decal/Light3D projector) below the water plane that samples two counter-scrolling Voronoi caustic textures along the sun projection vector with slight RGB UV offsets for chromatic dispersion and smooth depth-based fade.",
    unreal:
      "In Unreal Engine 5, create a Light Function Material on the sun DirectionalLight (or a Water Caustics Decal Material) blending two panner-offset Voronoi caustic textures warped by sine waves, masked strictly below the water Z-height with depth attenuation.",
    unity:
      "In Unity URP/HDRP, build a Shader Graph Caustics Decal or Custom Renderer Feature reconstructing world position from the Depth Buffer below the water Y-plane, projecting dual-scrolling Voronoi textures with RGB chromatic split and depth/normal fade.",
    threejs:
      "In Three.js, inject a custom GLSL world-space caustics pass (or underwater mesh shader) projecting two counter-scrolling procedural Voronoi edge fields along the sun vector with tiny RGB UV dispersion, attenuated smoothly by water depth and `max(dot(N, sunDir), 0.0)`."
  },

  // =========================================================================
  // CHAPTER 03: MATERIALS, SHADERS & SURFACES (Terms 09–12)
  // =========================================================================
  "subsurface-scattering": {
    roblox:
      "In Roblox Studio, simulate backlit Subsurface Scattering on foliage, wax, or gems by pairing a warm tinted SurfaceAppearance with subtle backlighting PointLights, slightly translucent inner glow meshes (`Neon` at 0.85 transparency inside wax/jade), or bright backlit `BillboardGui` / `Beam` rim accents.",
    godot:
      "In Godot 4, enable `subsurf_scatter_enabled = true` (`subsurf_scatter_strength = 0.65`, `subsurf_scatter_skin_mode` for characters, or `backlight_enabled = true` with warm `backlight` tint for thin leaves/cloth) on StandardMaterial3D so backlighting glows softly through thin edges.",
    unreal:
      "In Unreal Engine 5, set Material Shading Model to `Subsurface` (for wax/jade/snow) or `Subsurface Profile` (for realistic human skin) or `Two Sided Foliage` (for leaves), feeding a baked Thickness map into Opacity/Subsurface Color so backlights illuminate thin rims.",
    unity:
      "In Unity HDRP Lit, switch Material Type to `Subsurface Scattering` or `Translucent` with a Diffusion Profile + baked Thickness Map; in URP Shader Graph add a fast wrap-backlight term (`pow(saturate(dot(V, -(L + N * 0.3))), 4) * thickness * warmTint`) to emissive/diffuse.",
    threejs:
      "In Three.js, use `MeshPhysicalMaterial` with `thickness` + `attenuationColor` + `transmission` for gems/wax, or inject a fast view-dependent translucent backlight term (`pow(clamp(dot(V, -(L + N * 0.35)), 0.0, 1.0), 4.0) * thicknessMap * tint`) via `onBeforeCompile`."
  },
  "pbr-roughness-wear": {
    roblox:
      "In Roblox Studio, attach a `SurfaceAppearance` (or custom `MaterialVariant`) to hero meshes with all 4 PBR maps (`ColorMap`, `MetalnessMap`, `RoughnessMap`, `NormalMap`)—keeping painted metal matte (`0.72–0.85` brightness in RoughnessMap) while painting scratched bevel edges dark (`0.22`) in RoughnessMap and white (`1.0`) in MetalnessMap.",
    godot:
      "In Godot 4, author an ORM-packed texture (R = AO crevice dust, G = Roughness breakup contrasting 0.82 matte paint vs. 0.24 scratched edges, B = Metallic edge-wear mask) assigned to `StandardMaterial3D` with crisp Normal Map bevel detail.",
    unreal:
      "In Unreal Engine 5, build a Master PBR Material blending painted base layers (`Roughness 0.75, Metallic 0.0`) with curvature-masked chipped edge wear (`Roughness 0.24, Metallic 0.95`) and AO-masked matte crevice dust (`Roughness 0.95`) via Material Layers or RGB mask textures.",
    unity:
      "In Unity URP/HDRP Lit, pack Metallic (R), Occlusion (G), Detail Mask (B), and Smoothness (A) into a Mask Map so weathered paint reads matte (`Smoothness 0.18`), chipped edges pop shiny bare metal (`Metallic 0.95, Smoothness 0.78`), and crevices hold dusty roughness.",
    threejs:
      "In Three.js, supply full `map`, `normalMap`, `roughnessMap`, `metalnessMap`, and `aoMap` textures to `MeshStandardMaterial` (keeping `roughness: 1.0, metalness: 1.0` multipliers so the maps drive exact contrast between matte paint, dusty seams, and glossy chipped steel edges)."
  },
  "anisotropic-reflections": {
    roblox:
      "In Roblox Studio, approximate brushed anisotropic metal by using a `SurfaceAppearance` with high-frequency directional brushed lines in both the `NormalMap` and `RoughnessMap` (`MetalnessMap = 0.95`, `Roughness` alternating `0.22–0.38` along fine parallel streaks) under Unified Lighting (`LightingStyle = Realistic`).",
    godot:
      "In Godot 4, enable `anisotropy_enabled = true` on `StandardMaterial3D`, set `anisotropy = 0.78`, `metallic = 0.95`, `roughness = 0.26`, and assign a radial or linear tangent `anisotropy_flowmap` texture so specular highlights stretch cleanly perpendicular to brushed micro-grooves.",
    unreal:
      "In Unreal Engine 5, connect an Anisotropy value (`0.75`) and a radial/linear Tangent Map into the Material's Anisotropy & Tangent pins (with `Metallic = 0.95`, `Roughness = 0.26`) to produce physically accurate GGX bow-tie highlights on machined metal or hair.",
    unity:
      "In Unity HDRP Lit, set Material Type to `Anisotropy`, drive `Anisotropy = 0.75` with a brushed Tangent Map (`Metallic = 0.95, Smoothness = 0.74`); in URP implement a custom Ward/GGX Anisotropic lighting node inside Shader Graph.",
    threejs:
      "In Three.js, use `MeshPhysicalMaterial({ metalness: 0.95, roughness: 0.26, anisotropy: 0.8, anisotropyRotation: 0.4, anisotropyMap: radialBrushTex })` under a sharp studio HDRI so rotating bow-tie specular bands glide cleanly across brushed metal."
  },
  "iridescence": {
    roblox:
      "In Roblox Studio, simulate iridescent oil-slicks, energy shields, or alien shells using a dark smooth MeshPart (`Reflectance = 0.35`) paired with a `Highlight` or Fresnel-layered `Beam`/`SurfaceAppearance` shifting hue via a Luau `RenderStepped` view-angle script (or pearlescent color ramp texture).",
    godot:
      "In Godot 4, write a lightweight spatial `.gdshader` computing Fresnel (`float f = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 2.5);`) to drive a cosine spectral rainbow palette (`0.5 + 0.5 * cos(6.283 * (f * 1.8 + vec3(0.0, 0.33, 0.67)))`) blended over a dark glossy base (`ROUGHNESS = 0.08`, `METALLIC = 0.7`).",
    unreal:
      "In Unreal Engine 5, enable Substrate Iridescence or wire a `Fresnel` node into a 1D spectral Color Curve / Cosine Palette added onto a dark low-roughness metallic Material (`Roughness 0.08`) so colors shift smoothly across cyan, violet, and gold at grazing angles.",
    unity:
      "In Unity HDRP Lit, set Material Type to `Iridescence` (`Iridescence Mask = 1.0`, `Iridescence Thickness Map` driven by noise); in URP Shader Graph use a `Fresnel Effect` node sampling a custom rainbow Gradient node blended onto a dark glossy surface.",
    threejs:
      "In Three.js, enable native thin-film interference on `MeshPhysicalMaterial({ color: 0x0b0e14, metalness: 0.3, roughness: 0.08, iridescence: 1.0, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 520] })` for physically accurate shifting rainbow sheen."
  },

  // =========================================================================
  // CHAPTER 04: REFLECTIONS & WATER (Terms 13–16)
  // =========================================================================
  "fresnel-effect": {
    roblox:
      "In Roblox Studio, tune `Workspace.Terrain.WaterTransparency = 0.75` and `WaterReflectance = 0.85` with a rich sunset Skybox so Roblox's built-in water Fresnel reveals clear submerged rocks when looking steeply down while mirroring the sky brightly at shallow grazing angles.",
    godot:
      "In Godot 4, add Schlick's Fresnel (`float fresnel = 0.02 + 0.98 * pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 5.0);`) inside your water or glass `.gdshader` to smoothly mix refracted `SCREEN_TEXTURE` at steep viewing angles into crisp sky/SSR reflections at grazing angles.",
    unreal:
      "In Unreal Engine 5, use a `Fresnel` node (ExponentIn = 5.0, BaseReflectFraction = 0.02) in your Water/Glass Material to blend crisp refracted underwater depth into high-angle Lumen sky reflections.",
    unity:
      "In Unity Shader Graph (URP/HDRP), wire a `Fresnel Effect` node (Power = 5.0) into a `Lerp` between steep-angle transparent underwater depth and grazing-angle reflection probe/SSR sky bounce.",
    threejs:
      "In Three.js, compute Schlick's Fresnel (`0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0)`) in your water/glass GLSL fragment shader (or use `MeshPhysicalMaterial` `ior: 1.333`, `transmission: 0.92`) to transition naturally from clear foreground depth to mirror-like horizon reflections."
  },
  "raytraced-reflections": {
    roblox:
      "In Roblox Studio, maximize glossy mirror fidelity by setting `Lighting.LightingStyle = Enum.LightingStyle.Realistic` (`PrioritizeLightingQuality = true`), `EnvironmentSpecularScale = 1`, placing indoor reflective hero assets (`SurfaceAppearance` Roughness `0.02`) inside well-lit spaces, and using a lightweight ViewportFrame mirror camera for true planar mirrors when exact off-screen reflections are needed.",
    godot:
      "In Godot 4 (Forward+), combine `Environment.ssr_enabled = true` with localized Box-Projected `ReflectionProbe` nodes (and a secondary SubViewport planar reflection camera for flat mirrors/floors) so curved glossy black surfaces mirror overhead chandeliers and arched windows cleanly.",
    unreal:
      "In Unreal Engine 5, enable Hardware Ray Tracing + Lumen High-Quality Reflections in PostProcessVolume (`Ray Lighting Mode = Hit Lighting for Reflections`, `Max Roughness to Trace = 0.45`, `Max Reflection Bounces = 2`) for accurate curved mirror reflections of off-screen architecture.",
    unity:
      "In Unity HDRP, enable Ray-Traced Reflections in the Volume Profile (or Hybrid SSR + Box-Projected Reflection Probes with Smoothness Fade Start `0.55`) so glossy curved surfaces mirror overhead chandeliers without screen-edge clipping.",
    threejs:
      "In Three.js, render dynamic environment reflections onto curved glossy objects using a `THREE.CubeCamera` (`WebGLCubeRenderTarget` updated when lighting changes) assigned to `material.envMap`, capturing true 360° off-screen architecture with zero screen-space clipping."
  },
  "wet-puddle-reflections": {
    roblox:
      "In Roblox Studio, build rainy night streets by assigning a custom `SurfaceAppearance` puddle RoughnessMap (porous damp asphalt `0.78`, irregular glossy puddles `0.04`) over darkened asphalt (`ColorMap` darkened 30% around puddle borders), raising `EnvironmentSpecularScale = 1`, and layering subtle animated `ParticleEmitter` raindrop ring splatters on the ground.",
    godot:
      "In Godot 4 (Forward+), enable SSR and write a street `.gdshader` using a world-space noise puddle mask: darken damp asphalt border `ALBEDO *= 0.65`, drop puddle `ROUGHNESS = 0.03`, flatten asphalt normals inside puddles while adding animated concentric sine raindrop ripples.",
    unreal:
      "In Unreal Engine 5, author a Rainy Asphalt Material with height-blended puddle masks (darkening porous edges by 35%, setting puddle `Roughness = 0.03`, lerping normal map flat + animated raindrop ripple flipbook) backed by Lumen Reflections.",
    unity:
      "In Unity URP/HDRP, build a Shader Graph Wet Street material blending gritty damp asphalt (`Smoothness 0.22`) into height-masked mirror puddles (`Smoothness 0.96`, flattened normal + animated procedural ripple rings) paired with SSR or a Planar Reflection Probe.",
    threejs:
      "In Three.js, build a custom rain-street shader (or extended `MeshReflectorMaterial`) blending gritty asphalt roughness (`0.82`) with noise-masked puddles (`0.04`), darkened damp borders, animated concentric raindrop ripple normals, and planar vertical neon reflections."
  },
  "refraction-foam": {
    roblox:
      "In Roblox Studio, sculpt coastal shorelines with `Terrain` Water (`WaterColor = Color3.fromRGB(16, 118, 138)`, `WaterTransparency = 0.72`, `WaterWaveSize = 0.18`) and add custom animated white foam `Beam` / `ParticleEmitter` strips hugging rocky shorelines for extra crisp stylized foam contrast.",
    godot:
      "In Godot 4, write a water `.gdshader` sampling `DEPTH_TEXTURE` (`float water_depth = linear_scene_depth - linear_frag_depth;`): apply Beer-Lambert color absorption `exp(-water_depth * vec3(1.8, 0.55, 0.35))`, distort `SCREEN_TEXTURE` UVs by dual-scrolling normal maps for refraction, and blend animated Voronoi foam where `water_depth < 0.45`.",
    unreal:
      "In Unreal Engine 5, use the SingleLayerWater Shading Model (with built-in physical Scattering/Absorption coefficients and Refraction IOR `1.333`) plus `DistanceToNearestSurface` (Mesh Distance Fields) driving animated lacy white foam right where water meets rocks and shore.",
    unity:
      "In Unity URP/HDRP Shader Graph, compute `Scene Depth - Screen Position.w` to drive Beer-Lambert exponential water color absorption, warp `Scene Color` UVs using scrolling normal maps for refraction, and trigger animated Voronoi shoreline foam where depth `< 0.5m`.",
    threejs:
      "In Three.js, render a scene depth + color pre-pass into a `WebGLRenderTarget`, then in a custom GLSL water shader apply exponential Beer-Lambert depth absorption (`clear → turquoise → deep teal`), warp color UVs by dual-scrolling wave normals for refraction, and draw Voronoi intersection foam where `depthDiff < 0.4`."
  },

  // =========================================================================
  // CHAPTER 05: ATMOSPHERE, SKY & WORLD BUILDING (Terms 17–20)
  // =========================================================================
  "atmospheric-perspective": {
    roblox:
      "In Roblox Studio, insert an `Atmosphere` inside `Lighting` with `Density = 0.36`, `Offset = 0.22`, cool lavender-blue `Color` and `Decay`, and `Haze = 2.1`, then arrange distant mountain meshes in 4–5 stepped depth planes so foreground silhouettes stay rich while far ridges fade smoothly into mist.",
    godot:
      "In Godot 4, enable `Environment.fog_enabled = true` with `fog_mode = FOG_MODE_EXPONENTIAL`, `fog_aerial_perspective = 0.85`, `fog_density = 0.004`, and `fog_height_density` so distant mountain ridges smoothly desaturate and lift toward the cool sky color while foreground foliage stays crisp.",
    unreal:
      "In Unreal Engine 5, pair `SkyAtmosphere` (physical Rayleigh/Mie scattering) with `ExponentialHeightFog` (`Fog Inscattering Color` driven by SkyAtmosphere, subtle `Start Distance = 1500`) so layered terrain ridges step smoothly from crisp dark foreground to pale hazy horizon.",
    unity:
      "In Unity HDRP, enable Physically Based Sky + Volumetric/Height Fog with sky-matched Aerial Perspective; in URP enable Exponential Squared Fog matched to the horizon sky tint (or a custom height-fog post-process) separating foreground, midground, and misty background layers.",
    threejs:
      "In Three.js, add `scene.fog = new THREE.FogExp2(0x9fb2cc, 0.008)` (or a custom height + distance aerial perspective GLSL chunk) matched to the lower horizon sky color, staging 4–5 overlapping silhouette planes so contrast drops naturally with distance."
  },
  "golden-hour": {
    roblox:
      "In Roblox Studio (LightingStyle = Realistic), set `Lighting.ClockTime = 17.6` (low sun angle ~11°), warm golden `Lighting.ColorShift_Top = Color3.fromRGB(255, 190, 120)`, cool slate-blue `Lighting.OutdoorAmbient = Color3.fromRGB(58, 78, 115)`, and add an `Atmosphere` with warm `Glare = 0.5` + `SunRaysEffect`.",
    godot:
      "In Godot 4, tilt `DirectionalLight3D` to `-11°` X-pitch with warm amber `light_color = Color('#FFAD58')` (`light_energy = 2.8`), pair with a `PhysicalSkyMaterial` (`rayleigh_coefficient = 2.4`, `mie_coefficient = 0.008`) and cool slate-blue ambient sky fill so long shadows hold rich blue-gray contrast.",
    unreal:
      "In Unreal Engine 5, set your `DirectionalLight` sun pitch to `10°` with `Use Temperature = true` (`3400K`), enable `SkyAtmosphere` + `SkyLight` Real-Time Capture so shadowed areas naturally pull cool blue zenith skylight against blazing amber raking sunlight.",
    unity:
      "In Unity URP/HDRP, rotate the Directional Sun Light to `10°` X-elevation with warm amber color (`3400K`, Intensity `3.8`), set Environment Sky/Shadow fill to cool slate-blue (`7800K`), and enable a Procedural/Physically Based Skybox for glowing horizon scatter.",
    threejs:
      "In Three.js, pair `THREE.Sky` (low sun elevation `10°`, `turbidity: 8`, `rayleigh: 2.5`, `mieCoefficient: 0.006`) with a warm amber `DirectionalLight` (`0xffaa52`, intensity `3.6`) and a cool slate-blue `HemisphereLight` (`0x5c7eb0`, `0x221b18`, intensity `0.85`)."
  },
  "environmental-storytelling": {
    roblox:
      "In Roblox Studio, dress interiors in 3 modular Folder passes (`01_Architecture`, `02_NarrativeClusters`, `03_MicroDecals`): keep central player paths clean, cluster lived-in props (mugs, notes, tools, cables) directly inside warm `PointLight` pools, and use `CollectionService` + `StreamingEnabled` to keep prop counts smooth.",
    godot:
      "In Godot 4, organize level art into 3 passes: base structural meshes, clustered hero storytelling prop groups anchored near practical lights, and `MultiMeshInstance3D` + `Decal` nodes (stains, notes, scuffs, dust) for zero-overhead micro-clutter.",
    unreal:
      "In Unreal Engine 5, dress environments in 3 passes—Primary architecture, Secondary narrative clusters near practical light pools, and Nanite / Instanced Static Mesh micro-clutter + Deferred Decals (coffee rings, scuffs, grime, taped notes) guiding the eye without cluttering navigation.",
    unity:
      "In Unity URP/HDRP, structure scene dressing with modular Prefab Variants for storytelling clusters near light fixtures, GPU Instanced micro-clutter props, and URP/HDRP Decal Projectors (water stains, wear marks, paper clutter) balanced against clean negative space.",
    threejs:
      "In Three.js, build rich lived-in scenes cleanly by separating primary architecture, focused prop clusters placed inside warm practical light pools, and `THREE.InstancedMesh` batches + `DecalGeometry` surface wear marks so draw calls stay under 60."
  },
  "leading-lines-scale": {
    roblox:
      "In Roblox Studio, place a colossal silhouette landmark far along the horizon (with `ModelStreamingMode = Persistent` so StreamingEnabled never hides it!), route foreground bridges, cables, or paths to converge straight toward it, and place human-scaled props (lanterns, railings, steps) next to the spawn camera for instant awe.",
    godot:
      "In Godot 4, compose exterior levels around a towering silhouette landmark mesh (with high `visibility_range_end` / LODs), align roads, canyon edges, and bridges as converging leading lines toward it, and frame the opening camera slightly low with human-scaled foreground props.",
    unreal:
      "In Unreal Engine 5, anchor vista composition with a towering Nanite horizon landmark (`Never Distance Cull`), route bridges/ruins/canyon walls as converging leading lines from the player's entry point, and place human-scaled lanterns, steps, and flocking Niagara birds to establish monumental scale.",
    unity:
      "In Unity, compose vista landmarks with generous LOD / far clip plane distances, build strong converging architectural leading lines (bridges, colonnades, paths) toward the focal silhouette, and pair with human-scaled foreground props and low-angle framing.",
    threejs:
      "In Three.js, increase `camera.far` cleanly for horizon landmarks, design converging foreground bridge/path geometry leading directly to a towering misty citadel silhouette, and drop a tiny human-scaled figure or glowing lanterns in the lower third as an instant visual ruler."
  },

  // =========================================================================
  // CHAPTER 06: CAMERA, LENS & POST-PROCESSING (Terms 21–24)
  // =========================================================================
  "shallow-dof-bokeh": {
    roblox:
      "In Roblox Studio, add a `DepthOfFieldEffect` to `Lighting` (`InFocusRadius = 10`, `FarIntensity = 0.78`, `NearIntensity = 0.2`) and update `FocusDistance = (Camera.CFrame.Position - target.Position).Magnitude` smoothly in a Luau `RunService.RenderStepped` loop for dialogue, inspect, or cutscene cameras.",
    godot:
      "In Godot 4, assign a `CameraAttributesPractical` to `Camera3D` with `dof_blur_far_enabled = true`, `dof_blur_amount = 0.16`, `dof_blur_far_transition = 4.0`, and smoothly lerp `dof_blur_far_distance` toward the target raycast distance in `_process` during cutscenes/dialogues.",
    unreal:
      "In Unreal Engine 5, use a `CineCameraActor` with `85mm` Focal Length, `Aperture = f/1.4`, `Diaphragm Blade Count = 7`, and Focus Tracking locked onto the hero actor (or PostProcessVolume Depth of Field) so distant bright lights melt into creamy circular bokeh orbs.",
    unity:
      "In Unity URP/HDRP, add a Volume `Depth Of Field` override in `Bokeh` mode (`Focal Length = 85`, `Aperture = 1.4`, `Blade Count = 7`) and smoothly damp `Focus Distance` via C# toward the active dialogue/inspect target.",
    threejs:
      "In Three.js, add `pmndrs/postprocessing` `DepthOfFieldEffect` (`focalLength: 0.085`, `bokehScale: 5.0`) or `BokehPass` with smooth lerp targeting the hero object's distance to camera, keeping gameplay DoF subtle and cutscene DoF lush."
  },
  "anamorphic-flare": {
    roblox:
      "In Roblox Studio, build crisp sci-fi anamorphic lens flares by placing wide, razor-thin horizontal cyan/cobalt `BillboardGui` streak gradients (`LightInfluence = 0`, `AlwaysOnTop = false`) anchored to bright headlight/thruster Attachments, scaling width and opacity dynamically in Luau based on camera view-angle dot product and line-of-sight raycast.",
    godot:
      "In Godot 4, implement selective anamorphic flares via a lightweight `CompositorEffect` / full-screen post-process `.gdshader` extracting HDR pixels above luminance `2.2`, applying a wide horizontal directional streak blur tinted cobalt-blue (`#3A82FF`), and adding it back at subtle intensity (`0.22`).",
    unreal:
      "In Unreal Engine 5, configure `PostProcessVolume → Lens Flares` (or an Anamorphic Bloom Post-Process Material with wide horizontal blur passes, `Bloom Threshold = 2.5`, cobalt-blue tint `#3A82FF`, and subtle `0.25` intensity) so only intense headlights and muzzle flashes cast horizontal streaks.",
    unity:
      "In Unity HDRP, enable `Lens Flare (SRP)` on bright lights with stretched horizontal cobalt-blue streak elements (or set Volume `Bloom` Anamorphic stretch in HDRP/custom URP horizontal Kawase streak Render Feature above HDR threshold `2.2`).",
    threejs:
      "In Three.js, write a custom post-processing ShaderPass that thresholds HDR luminance `> 2.2`, runs a wide horizontal 1D directional blur tinted cobalt-blue (`vec3(0.18, 0.56, 2.0)`), and composites additively at `0.22` strength over bright headlights/lasers."
  },
  "bloom-halation": {
    roblox:
      "In Roblox Studio, add a `BloomEffect` inside `Lighting` with strict `Threshold = 1.25`, `Intensity = 0.42`, and `Size = 24` so only Neon/bright sky highlights glow cleanly (never white shirts!), plus a very subtle warm `ColorCorrectionEffect` tint for nostalgic twilight mood.",
    godot:
      "In Godot 4, enable `Environment.glow_enabled = true` with `glow_hdr_threshold = 1.15`, `glow_intensity = 0.35`, `glow_bloom = 0.12`, `glow_blend_mode = GLOW_BLEND_MODE_SCREEN` (and an optional custom red-orange screen-space halation shader around extreme highlights).",
    unreal:
      "In Unreal Engine 5, configure `PostProcessVolume → Bloom` in `Convolution` or `Standard` mode (`Threshold = 1.2`, `Intensity = 0.45`) and layer a subtle red-orange highlight edge tint in a Post-Process Material for authentic 35mm Cinestill halation.",
    unity:
      "In Unity URP/HDRP, add a Volume `Bloom` override (`Threshold = 1.15`, `Intensity = 0.38`, `Scatter = 0.68`, `High Quality Filtering = true`) so only HDR emissives glow cleanly, optionally paired with a warm red-orange halation shader pass.",
    threejs:
      "In Three.js, add `UnrealBloomPass` (or `pmndrs/postprocessing` `BloomEffect` with `mipmapBlur: true`, `luminanceThreshold: 1.15`, `intensity: 0.45`) plus an optional tight warm crimson-orange (`#ff3b1f`) secondary blur pass for 35mm film halation."
  },
  "aces-color-grading": {
    roblox:
      "In Roblox Studio, enable Unified Lighting (`Lighting.LightingStyle = Enum.LightingStyle.Realistic`, `PrioritizeLightingQuality = true`, which uses Roblox's built-in filmic tonemapper) and tune a `ColorCorrectionEffect` (`Contrast = 0.08`, `Saturation = 0.06`, subtle warm `TintColor`), keeping `Lighting.ExposureCompensation` calibrated around `0.0–0.2` so bright skies roll off smoothly without white clipping.",
    godot:
      "In Godot 4, set `Environment.tonemap_mode = Environment.TONE_MAPPER_ACES` (or `TONE_MAPPER_AGX` in Godot 4.4+), `tonemap_exposure = 1.0`, `tonemap_white = 6.0`, and enable `adjustment_enabled = true` with a custom 3D Color Grading LUT (`adjustment_color_correction`) for teal-and-amber cinema polish.",
    unreal:
      "In Unreal Engine 5, leverage Unreal's native ACES Filmic Tonemapper inside a `PostProcessVolume`: fine-tune `Color Grading → Shadows` (push slightly cool teal) and `Highlights` (slightly warm amber), lock sensible Auto-Exposure min/max EV100 bounds, and keep `Vignette Intensity = 0.28`.",
    unity:
      "In Unity URP/HDRP, add Volume overrides for `Tonemapping (Mode: ACES)`, `Split Toning` (cool teal shadows, warm amber highlights, Balance `-10`), and subtle `Vignette (0.22)` inside Linear Color Space so extreme highlights roll off silkily.",
    threejs:
      "In Three.js, configure `renderer.toneMapping = THREE.ACESFilmicToneMapping`, `renderer.toneMappingExposure = 1.0`, and `renderer.outputColorSpace = THREE.SRGBColorSpace` on day one, optionally adding a lightweight Split-Toning / 3D LUT pass in `EffectComposer`."
  },

  // =========================================================================
  // CHAPTER 07: ART DIRECTION, STYLIZATION & VFX (Terms 25–28)
  // =========================================================================
  "cel-shading": {
    roblox:
      "In Roblox Studio, achieve crisp cel-shaded anime style by using flat simplified `ColorMap` textures with baked graphic color blocks, lowering `EnvironmentSpecularScale = 0.15`, adding crisp dark inverted-hull outline meshes (flipped-normal dark clones slightly scaled up ~1.03×) or a `Highlight` (`FillTransparency = 1`, crisp dark `OutlineColor`) around hero characters.",
    godot:
      "In Godot 4, write a custom spatial `.gdshader` with a `void light()` function that quantizes `dot(NORMAL, LIGHT)` into 3 crisp bands (`step`/`smoothstep` or 1D gradient ramp) using cool indigo-tinted shadow colors + sharp Fresnel rim band, paired with a `next_pass` inverted-hull outline shader (`cull_front`, `VERTEX += NORMAL * outline_width`).",
    unreal:
      "In Unreal Engine 5, build a Post-Process Cel Shading Material dividing `SceneColor` by `BaseColor` to extract lighting luminance, stepping it cleanly through a 3-band color curve (with hue-shifted shadows), and compositing a Sobel Depth+Normal ink contour edge detector.",
    unity:
      "In Unity URP, create a Custom Lighting Shader Graph (or HLSL Toon Shader) stepping `dot(N, L)` into 3 crisp bands with cool-tinted shadows + Fresnel rim, paired with an inverted-hull backface extrusion pass or Sobel Edge Detection Renderer Feature.",
    threejs:
      "In Three.js, use `THREE.MeshToonMaterial` with a crisp 3-pixel nearest-neighbor `gradientMap` DataTexture (`THREE.NearestFilter`) + hue-shifted ambient fill, paired with `OutlineEffect` (inverted-hull contour pass) for razor-clean ink silhouettes."
  },
  "painterly-pbr": {
    roblox:
      "In Roblox Studio, craft an Arcane-style painterly PBR look by authoring stylized hand-painted brushstroke `ColorMap` and chunky beveled `NormalMap`/`RoughnessMap` `SurfaceAppearance` sets (avoiding noisy photo scans), paired with strong warm/cool contrasting `SpotLight` rim lights under Unified Lighting (`LightingStyle = Realistic`) and slow floating dust `ParticleEmitter`s.",
    godot:
      "In Godot 4, pair chunky simplified beveled meshes and hand-painted brushstroke albedo/roughness maps in `StandardMaterial3D` with dramatic warm/cool rim `SpotLight3D`s, volumetric dust motes, and an optional lightweight Kuwahara brushstroke screen-space post-process shader.",
    unreal:
      "In Unreal Engine 5, combine simplified stylized sculpted silhouettes and directional hand-painted brushstroke textures (Roughness `0.35–0.85` breakup) with Lumen warm/cool rim lighting, subtle subsurface scatter on foliage/skin, and an optional subtle Kuwahara post-process filter.",
    unity:
      "In Unity URP/HDRP, pair expressive hand-painted acrylic brushstroke Base/Roughness maps on chunky beveled models with physically accurate rim lights, volumetric fog shafts, and an optional directional Kuwahara Renderer Feature.",
    threejs:
      "In Three.js, blend hand-painted directional brushstroke albedo/roughness maps on clean beveled low-mid poly geometry with physical PBR rim lights, ACES tone mapping, warm/cool color split, and floating golden dust-mote `THREE.Points`."
  },
  "isometric-diorama": {
    roblox:
      "In Roblox Studio, create a crisp isometric cutaway diorama by setting `Camera.CameraType = Enum.CameraType.Scriptable`, narrowing `Camera.FieldOfView = 16` (pulled far back along a `45°` yaw / `35.26°` pitch diagonal to mimic true orthographic lines!), staging the level on a thick floating stone/moss slab, and adding gentle top/bottom `DepthOfFieldEffect`.",
    godot:
      "In Godot 4, set `Camera3D.projection = Camera3D.PROJECTION_ORTHOGONAL` (`size = 12`), rotate to `(-35.264°, 45°, 0°)`, stage the scene on a thick floating cutaway stone/grass slab over a clean warm studio backdrop, and enable subtle soft directional shadows.",
    unreal:
      "In Unreal Engine 5, use a `CameraActor` set to Orthographic (or narrow `18°` FOV telephoto pulled far back) angled at `(-35.26°, 45°, 0°)` framing a floating cutaway island slab with clean warm/cool three-point studio lighting and subtle tilt-shift DoF.",
    unity:
      "In Unity URP/HDRP, set the Main Camera to `Orthographic` angled at `(35.264°, 45°, 0°)` framing a clean floating cutaway slab stage, use crisp soft directional shadows + warm interior point lights, and add subtle tilt-shift Depth of Field.",
    threejs:
      "In Three.js, configure `THREE.OrthographicCamera` positioned along `(d, d * 0.82, d)` looking at `(0,0,0)` framing a floating cutaway cross-section diorama slab over a clean studio backdrop, lit with warm/cool three-point lighting and crisp soft shadows."
  },
  "vfx-particles-trails": {
    roblox:
      "In Roblox Studio, layer a 4-beat combat VFX impact inside an Attachment: (1) brief white-hot expanding Neon core sphere + short-lived `PointLight` flash, (2) curved `Trail` / `Beam` ribbons with eroding alpha textures, (3) burst `ParticleEmitter` (`Squash` stretched spark textures, `Drag = 4`, `LightEmission = 1`), and (4) an expanding ground shockwave `MeshPart` ring tweened via `TweenService`.",
    godot:
      "In Godot 4, build a 4-layer impact `Node3D` combining: (1) 80ms HDR white-hot core flash + transient `OmniLight3D`, (2) alpha-eroded scrolling ribbon mesh trails, (3) `GPUParticles3D` velocity-aligned ember sparks with turbulence & gravity, and (4) an expanding ground ring with refractive screen-UV distortion `.gdshader`.",
    unreal:
      "In Unreal Engine 5, build a multi-emitter Niagara System: (1) HDR core burst sprite + Niagara Light Renderer, (2) Ribbon Renderer trails with panning noise alpha erosion, (3) GPU Sprite ember sparks driven by Curl Noise Force + velocity alignment, and (4) an expanding ground shockwave mesh with refractive distortion.",
    unity:
      "In Unity, build a 4-layer VFX Graph (or Shuriken Particle System): (1) brief white-hot HDR core + transient Point Light, (2) Trail Renderer ribbons with Shader Graph dissolve noise, (3) velocity-stretched GPU ember sparks with curl turbulence, and (4) an expanding ground ring distorting `Scene Color` UVs.",
    threejs:
      "In Three.js, assemble a 4-layer WebGL VFX impact: (1) 80ms HDR white-core additive sprite + transient `PointLight` burst, (2) UV-scrolling ribbon trail geometry with GLSL noise erosion, (3) instanced velocity-stretched ember spark particles with curl drag, and (4) an expanding shockwave ring mesh."
  },

  // =========================================================================
  // CHAPTER 08: ANTI-ALIASING & UPSCALING (Terms 29–32)
  // =========================================================================
  "taa-ghosting": {
    roblox:
      "In Roblox Studio, Roblox automatically manages anti-aliasing across graphics quality tiers—keep fine silhouettes clean and shimmer-free by avoiding ultra-thin 0.02-stud noisy meshes, authoring clean mipmapped high-contrast textures (avoiding 1px moiré stripes), and keeping `GraphicsQualityLevel` scaling smooth without harsh aliasing.",
    godot:
      "In Godot 4 (Forward+), enable `rendering/anti_aliasing/quality/use_taa = true` in Project Settings, pair it with `scaling_3d_mode = FSR2` or subtle sharpening (`fsr_sharpness = 0.35`), and ensure custom vertex-animated shaders don't skip motion-vector updates so moving silhouettes stay ghost-free.",
    unreal:
      "In Unreal Engine 5, set Anti-Aliasing Method to `TSR` (Temporal Super Resolution) or `TAA` in Project Settings, enable `Velocity Output` on vertex-animated WPO materials (like foliage wind) so motion vectors clamp ghosting cleanly, and add subtle `r.Tonemapper.Sharpen = 0.4`.",
    unity:
      "In Unity URP/HDRP, set Camera Anti-Aliasing to `Temporal Anti-aliasing (TAA)`, enable Per-Object Motion Vectors on skinned/animated meshes, tune `History Influence` (`0.85`) to balance edge stability vs. ghosting, and add a subtle Contrast Adaptive Sharpening pass.",
    threejs:
      "In Three.js, add `TAARenderPass` (or `pmndrs/postprocessing` temporal AA with Halton projection jitter + velocity buffer neighborhood YCoCg clamping) followed by a lightweight 5-tap Contrast Adaptive Sharpening (CAS `0.3`) shader pass."
  },
  "msaa-fxaa": {
    roblox:
      "In Roblox Studio, for razor-sharp zero-ghosting stylized visuals (especially VR or cartoon/low-poly games), avoid heavy `DepthOfFieldEffect`/`BlurEffect` smears, use clean solid bevels and crisp high-res Decal/SurfaceAppearance assets, and rely on Roblox's native hardware MSAA on desktop/VR.",
    godot:
      "In Godot 4, set `viewport.msaa_3d = Viewport.MSAA_4X` for ghost-free razor-sharp Forward+ or VR edges (enabling `alpha_antialiasing_mode = ALPHA_ANTIALIASING_ALPHA_TO_COVERAGE` on cutout foliage), or toggle `screen_space_aa = SCREEN_SPACE_AA_FXAA` for ultra-cheap post-process smoothing.",
    unreal:
      "In Unreal Engine 5, switch to Forward Shading + `4× MSAA` for razor-sharp VR or stylized games with zero temporal smearing, or select `FXAA` in Project Settings when targeting lightweight zero-ghosting Deferred pipelines.",
    unity:
      "In Unity URP Forward rendering, enable `4× MSAA` in the URP Asset for crystal-clear geometric edges with zero ghosting (and `Alpha to Mask` on foliage), or select `SMAA (High)` on the Camera for crisp deferred anti-aliasing without FXAA's soft blur.",
    threejs:
      "In Three.js, pass `{ antialias: true }` to `WebGLRenderer` (and set `samples: 4` on WebGL2 `WebGLRenderTarget` when using `EffectComposer`!) for crisp hardware 4× MSAA, or append `SMAAPass` for sharp zero-ghosting post-process edge smoothing."
  },
  "dlss-fsr-upscaling": {
    roblox:
      "In Roblox Studio, implement dynamic visual scalability across mobile, laptop, and 4K desktop players by exposing a custom Settings menu that adapts non-essential VFX particle rates, `ShadowSoftness`, local detail streaming distances, and reflection updates while keeping all `ScreenGui` HUD elements crisp at native display resolution.",
    godot:
      "In Godot 4 (Forward+), enable built-in `rendering/scaling_3d/mode = FSR 2.2` in Project Settings with exposed user presets (`Quality = 0.67`, `Balanced = 0.58`, `Performance = 0.50`), `fsr_sharpness = 0.25`, and keep 2D CanvasLayer UI strictly at native display resolution.",
    unreal:
      "In Unreal Engine 5, enable `TSR` (native) plus official DLSS / FSR 3 / XeSS plugins, expose Quality/Balanced/Performance `r.ScreenPercentage` presets (`67% / 58% / 50%`), apply automatic negative texture mip bias for razor-sharp textures, and keep UMG HUD rendering post-upscale.",
    unity:
      "In Unity HDRP/URP, enable `Dynamic Resolution` with `DLSS / FSR 2 / STP` (Spatial-Temporal Post-Processing), wire a Settings UI dropdown (`Quality 67%`, `Balanced 58%`, `Performance 50%`), adjust global mipmap bias (`log2(scale)`), and render UI Canvas at native screen resolution.",
    threejs:
      "In Three.js, implement an adaptive resolution scaler adjusting `renderer.setPixelRatio(Math.min(window.devicePixelRatio, targetScale))` (Quality `1.0`, Balanced `0.75`, Performance `0.6`) combined with a lightweight CAS sharpening pass while keeping HTML/CSS HUD overlays crisp at native DPR."
  },
  "mipmapping-anisotropic": {
    roblox:
      "In Roblox Studio, Roblox automatically generates mipmaps and applies anisotropic filtering to textures—avoid texture shimmer at grazing angles by authoring clean power-of-two `SurfaceAppearance` / `Texture` assets (512–1024px) without overly noisy 1-pixel high-frequency patterns on long floors and roads.",
    godot:
      "In Godot 4, set `rendering/textures/default_filters/anisotropic_filtering_level = 16x` in Project Settings and ensure all floor/road `StandardMaterial3D` textures use `TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC` so corridors stay sharp to the horizon.",
    unreal:
      "In Unreal Engine 5, ensure floor/road/terrain textures have `Mip Gen Settings = FromTextureGroup` (never `NoMipmaps`!) and set `r.MaxAnisotropy = 16` in `DefaultEngine.ini` so grazing-angle roads and tiles stay razor-sharp with zero moiré.",
    unity:
      "In Unity, enable `Generate Mip Maps` on all 3D floor/road Texture Importers, set Filter Mode to `Trilinear`, set `Aniso Level = 16`, and confirm `QualitySettings.anisotropicFiltering = AnisotropicFiltering.ForceEnable`.",
    threejs:
      "In Three.js, enable `texture.generateMipmaps = true`, `texture.minFilter = THREE.LinearMipmapLinearFilter`, and set `texture.anisotropy = renderer.capabilities.getMaxAnisotropy()` (typically `16`) on every floor, road, and architectural texture."
  },

  // =========================================================================
  // CHAPTER 09: ANIMATION & CHARACTERS (Terms 33–36)
  // =========================================================================
  "anticipation-followthrough": {
    roblox:
      "In Roblox Studio, author melee/action animations with explicit `KeyframeMarker` events (`AnticipationStart`, `HitActive`, `FollowThrough`), play them via `Animator:LoadAnimation()`, and use `TweenService` with `Enum.EasingStyle.Back` / `Quint` for snappy procedural weapon/UI wind-ups and staggered settling.",
    godot:
      "In Godot 4, split combat clips in `AnimationPlayer` into 3 timed phases (fast Anticipation coil, explosive Active frame calling `spawn_hitbox()` via Call Method Track, and staggered Follow-Through settle), or drive procedural props with `create_tween().set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)`.",
    unreal:
      "In Unreal Engine 5, structure attack `AnimMontage` sections into Anticipation, Strike, and Recovery with `AnimNotifyState` windows driving hitbox activation, VFX arcs, and early dodge-cancel windows during Follow-Through for crisp responsive feel.",
    unity:
      "In Unity, author 3-beat `AnimationClip` curves (snappy ease-in anticipation, explosive contact frame firing Animation Events for hitboxes/SFX, and staggered limb follow-through), plus Animation Curves driving procedural weapon recoil and cape overshoot.",
    threejs:
      "In Three.js, structure procedural or glTF `AnimationMixer` actions into Anticipation (`easeInBack`), Active Strike (`easeOutExpo`), and Follow-Through (`spring damped settle`), firing gameplay hitbox and particle callbacks precisely on the Active transition timestamp."
  },
  "inverse-kinematics": {
    roblox:
      "In Roblox Studio, add native `IKControl` instances under the character's `Humanoid` (`Type = Enum.IKControlType.Position` or `Transform`, `ChainRoot = UpperLeg`, `EndEffector = Foot`, `SmoothTime = 0.08`), raycast down from each foot every `PreRender` using `Workspace:Raycast()`, plant the IK `Target` flush on stairs/slopes, and smoothly lower `Humanoid.HipHeight` to the lowest foot.",
    godot:
      "In Godot 4, attach `SkeletonIK3D` (or Godot 4.4+ `LookAtModifier3D` / Godot 4.6+ `TwoBoneIK3D`) nodes to your `Skeleton3D`, raycast down from each foot bone in `_physics_process` to find ground height & normal, lerp the IK targets smoothly (`weight` ~80ms), and offset the pelvis bone downward to match the lower foot.",
    unreal:
      "In Unreal Engine 5, build a Control Rig Foot IK graph using `SphereTraceByChannel` per foot bone, compute vertical pelvis offset (`min(leftOffset, rightOffset)`), solve 2-bone `Basic IK` for legs + `Aim` for head/weapon look-at, and interpolate smoothly with `Spring Interpolate`.",
    unity:
      "In Unity, install the Animation Rigging package and add `TwoBoneIKConstraint` rigs for left/right legs and hand grips; raycast downward per foot in `LateUpdate`, smoothly align foot targets to `hit.normal`, and shift pelvis Y-height down to prevent knee hyper-extension.",
    threejs:
      "In Three.js, implement a fast analytical 2-bone Law-of-Cosines IK solver in JS (or `THREE.CCDIKSolver`) driven by downward `THREE.Raycaster` hits per foot bone, aligning foot quaternions to terrain surface normals and smoothly lowering the root pelvis bone on stairs."
  },
  "blend-trees-root-motion": {
    roblox:
      "In Roblox Studio, drive smooth locomotion by loading Idle, Walk, Run, and Strafe `AnimationTrack`s on the `Animator`, dynamically calling `track:AdjustWeight()` and `track:AdjustSpeed(speed / baseStride)` every frame from local velocity, and layering upper-body aim/reload tracks at higher `Enum.AnimationPriority.Action` with torso-only keyframe masks.",
    godot:
      "In Godot 4, set up an `AnimationTree` with a `BlendSpace2D` node fed smoothed local `(vel.x, vel.z)` for 8-way locomotion, wire a `Blend2` node with an upper-body Skeleton Bone Filter for independent aiming/reloading, and read `get_root_motion_position()` during dodge rolls/combos.",
    unreal:
      "In Unreal Engine 5, build an Anim Blueprint driving a 2D `BlendSpace` from local velocity + acceleration lean, layer upper-body combat montages via `Layered Blend per Bone` (`spine_01`), and enable `Root Motion from Montages Only` for zero-slide melee combos and dodges.",
    unity:
      "In Unity, configure an `Animator Controller` with a 2D Freeform Directional `Blend Tree` (`VelX`, `VelZ` damped via `SetFloat(..., dampTime)`), add a second Animator Layer with an Upper-Body `AvatarMask` for aiming/reloading, and enable `Apply Root Motion` selectively in combat states.",
    threejs:
      "In Three.js, manage locomotion via `THREE.AnimationMixer`: keep directional clip `AnimationAction`s running synchronously, dynamically adjust `.setEffectiveWeight()` from damped local `(velX, velZ)` and `.setEffectiveTimeScale()` to match stride speed, and mask upper-body bone tracks for layered actions."
  },
  "secondary-motion-physics": {
    roblox:
      "In Roblox Studio, add lively secondary motion to capes, scarves, weapon charms, or hair tails using lightweight `BallSocketConstraint` / `SpringConstraint` chains (with `LimitsEnabled` + damping) OR a client-side Luau Verlet/spring-bone `RenderStepped` loop rotating accessory `Motor6D.Transform`s smoothly in response to character velocity and sinusoidal wind.",
    godot:
      "In Godot 4, attach `SpringBoneSimulator3D` (Godot 4.4+) or a lightweight GDScript Verlet bone chain with configurable `stiffness`, `drag`, `gravity`, `wind_noise`, and spherical character body colliders onto capes, scarves, ponytails, and hanging pouches.",
    unreal:
      "In Unreal Engine 5, add `AnimDynamics` or `KawaiiPhysics`-style spring bone chains in your Anim Blueprint (or lightweight `Chaos Cloth` on capes) with wind turbulence, angular limits, and capsule body colliders so silhouettes billow smoothly without clipping.",
    unity:
      "In Unity, drive capes, hair tails, and pouches using a lightweight Verlet / Spring-Bone C# component in `LateUpdate` (stiffness, damping, gravity, Perlin wind vector, and torso/head sphere colliders) or Unity's `Cloth` component on low-poly hero cape meshes.",
    threejs:
      "In Three.js, write a fast 50-line Verlet / Spring-Bone chain solver running in your animation loop over skeleton bone arrays (applying velocity drag, gravity, sinusoidal wind gust, angular clamps, and sphere collider push-out) so hair, scarves, and pendants flow organically."
  },

  // =========================================================================
  // CHAPTER 10: GAME FEEL & JUICE (Terms 37–40)
  // =========================================================================
  "hitstop-freeze-frames": {
    roblox:
      "In Roblox Studio, implement crisp client-safe Hitstop on melee impacts by temporarily calling `track:AdjustSpeed(0.02)` on the attacker & target `AnimationTrack`s for `0.045–0.09s` (scaled by hit weight), firing a 1-frame white `Highlight` (`FillColor = White, FillTransparency = 0.1`) hit-flash, emitting directional sparks, and applying a crisp camera recoil kick.",
    godot:
      "In Godot 4, trigger Hitstop via a brief `Engine.time_scale = 0.04` (restored via `get_tree().create_timer(duration, true, false, true)` ignoring time scale!) or pause entity animators for `50–85ms`, paired with a 1-frame white shader `hit_flash` uniform, sparks, and directional camera punch.",
    unreal:
      "In Unreal Engine 5, apply per-actor `Custom Time Dilation = 0.02` on attacker and victim for `0.05–0.09s` (leaving camera shake and Niagara sparks running at full 60fps!), trigger a 1-frame white Material Parameter `HitFlash`, and play a weighted camera shake.",
    unity:
      "In Unity, trigger Hitstop via an unscaled coroutine (`WaitForSecondsRealtime(0.06f)`) pausing attacker/victim `Animator.speed = 0f` (or `Time.timeScale = 0.03f`), toggling a 1-frame white `_HitFlash` shader float, emitting directional impact particles, and firing a `CinemachineImpulseSource`.",
    threejs:
      "In Three.js, build a `hitstopTimer` in your game loop that scales character animation/physics `dt` by `0.02` for `50–85ms` on heavy hits while keeping camera shake and impact spark particles ticking at full speed, paired with a 1-frame white `emissive` material flash."
  },
  "camera-shake-trauma": {
    roblox:
      "In Roblox Studio, build a smooth Trauma Camera Shake module bound to `RunService:BindToRenderStep('CamShake', Enum.RenderPriority.Camera.Value + 1)`: store `trauma` `[0..1]` decaying linearly, compute `shake = trauma * trauma`, sample `math.noise(t * freq, seed)` to apply smooth `CFrame.Angles` pitch/yaw/roll + brief `Camera.FieldOfView` kick, scaled by a user accessibility multiplier.",
    godot:
      "In Godot 4, add a `CameraShake` script using `FastNoiseLite`: clamp `trauma = clamp(trauma - decay * delta, 0.0, 1.0)`, compute `shake = trauma * trauma`, apply smooth rotational `h_offset`/`v_offset`/roll noise + brief FOV punch on explosions/gunfire, and expose a 0–100% accessibility setting.",
    unreal:
      "In Unreal Engine 5, author a Perlin Noise `CameraShakePattern` triggered via `PlayerCameraManager->StartCameraShake` scaled by quadratic trauma (`trauma * trauma`) and distance falloff, combining subtle pitch/yaw/roll oscillation with a brief 3° FOV recoil kick.",
    unity:
      "In Unity, pair Cinemachine Impulse (or a custom `TraumaCamera` script using `Mathf.PerlinNoise`) where `shake = trauma * trauma` drives smooth rotational pitch/yaw/roll + recoil FOV kick, exposing a `ShakeIntensity` accessibility multiplier (`0..1`).",
    threejs:
      "In Three.js, maintain a decaying `trauma` float (`0..1`), compute `shake = trauma * trauma`, sample smooth 1D/2D simplex noise to offset camera `rotation.x/y/z` and temporary `camera.fov` recoil kick cleanly without jarring random teleports, with a user intensity slider."
  },
  "coyote-time-buffering": {
    roblox:
      "In Roblox Studio, build crisp platformer feel in a LocalScript over `Humanoid`: track `lastGroundedTime` (allow jumping if `os.clock() - lastGroundedTime <= 0.11` for Coyote Time), store `jumpBufferTime` (`0.12s`) on `UserInputService.JumpRequest` so pre-land presses fire instantly on `Landed`, cut upward `AssemblyLinearVelocity.Y * 0.5` on early release, and add extra downward `VectorForce` gravity while falling.",
    godot:
      "In Godot 4 (`CharacterBody3D`/`2D`), add `coyote_timer = 0.10` (reset while `is_on_floor()`), `jump_buffer_timer = 0.12` (set on `is_action_just_pressed('jump')`), trigger jump whenever both are valid, halve upward `velocity.y` on early jump release, and multiply fall gravity by `1.6x` when `velocity.y < 0`.",
    unreal:
      "In Unreal Engine 5 (`CharacterMovementComponent`), track a `0.10s` Coyote Time grace timer after `OnMovementModeChanged(MOVE_Falling)`, queue `0.12s` Enhanced Input jump buffers, set higher falling `GravityScale` (`1.6x`) during descent, and clamp upward velocity on `StopJumping()` for crisp variable jump height.",
    unity:
      "In Unity C#, track `coyoteTimer = 0.10f` and `jumpBufferTimer = 0.12f` in `Update`/`FixedUpdate`, trigger jump when `coyoteTimer > 0 && jumpBufferTimer > 0`, multiply falling gravity by `1.6f`, and cut upward Y-velocity by `50%` on early button release.",
    threejs:
      "In Three.js / JS game loops, implement `coyoteTimer = 0.10` and `jumpBuffer = 0.12` in your fixed-timestep player controller, firing jump immediately on ground contact if buffered, applying `1.6x` asymmetric fall gravity, and halving upward Y velocity on early key-up."
  },
  "diegetic-ui-telegraphing": {
    roblox:
      "In Roblox Studio, mount a sleek `SurfaceGui` or segmented glowing `Neon` spine/weapon gauge directly on the character's backpack or tool (lerping color from Cyan → Amber → pulsing Crimson via Luau as `Humanoid.Health` drops), flash a bright `BillboardGui` star-glint before enemy attacks, and animate landing squash-and-stretch via smooth spring scaling.",
    godot:
      "In Godot 4, embed diegetic health/ammo gauges directly on 3D gear using a `SubViewport` or emissive step-fill `.gdshader` (shifting cyan → amber → crimson), trigger a bright 4-point star-glint sprite + chime before enemy strikes, and apply volume-preserving spring scale (`y = 0.84, xz = 1 / sqrt(y)`) on landings.",
    unreal:
      "In Unreal Engine 5, mount a World-Space `WidgetComponent` or emissive Dynamic Material Instance gauge directly onto the armor spine/weapon, spawn a bright Niagara star-glint telegraph on enemy wind-ups, and drive volume-preserving spring Squash-and-Stretch via a Timeline on impacts.",
    unity:
      "In Unity, attach a World-Space Canvas or Shader Graph emissive bar directly on the weapon/suit mesh (shifting cyan → amber → crimson), flash a high-contrast telegraph glint + audio chime before enemy swings, and apply damped spring Squash-and-Stretch (`scale.xz = 1 / sqrt(scale.y)`) on landings.",
    threejs:
      "In Three.js, build diegetic emissive shader bars right onto 3D weapon/armor geometry (interpolating cyan → amber → pulsing red by health/ammo uniform), trigger a bright additive star-glint sprite on attack wind-ups, and run a volume-preserving spring Squash-and-Stretch helper (`xz = 1 / Math.sqrt(y)`) on jumps/impacts."
  },

  // =========================================================================
  // CHAPTER 11: AUDIO & SPATIAL SOUNDSCAPES (Terms 41–44)
  // =========================================================================
  "spatial-audio-hrtf": {
    roblox:
      "In Roblox Studio, use the modern Roblox Audio API (`AudioEmitter` attached to world Attachments wired to `AudioListener` on the Camera, or classic `Sound` inside BaseParts with `RollOffMode = Enum.RollOffMode.InverseTapered`, tuned `RollOffMinDistance = 8`, `RollOffMaxDistance = 90`, and `SoundService.DopplerScale = 1.0`) for pinpoint 3D directional positioning.",
    godot:
      "In Godot 4, place `AudioStreamPlayer3D` nodes on sound emitters with `attenuation_model = ATTENUATION_INVERSE_DISTANCE`, tuned `unit_size` and `max_distance`, `attenuation_filter_cutoff_hz = 5000` (natural distance high-frequency air rolloff), `doppler_tracking = DOPPLER_TRACKING_PHYSICS_STEP`, and an active `AudioListener3D` aligned with the camera.",
    unreal:
      "In Unreal Engine 5, assign a `SoundAttenuation` asset with `Spatialization Method = Binaural (HRTF)`, Logarithmic distance falloff, `Enable Air Absorption` (low-pass filtering distant sounds naturally), and Doppler enabled so players track threats purely by ear.",
    unity:
      "In Unity, set `AudioSource.spatialBlend = 1.0`, `rolloffMode = AudioRolloffMode.Logarithmic`, enable `spatialize = true` with an HRTF spatializer plugin (Steam Audio / Meta XR / Resonance), tune `minDistance`/`maxDistance` + `dopplerLevel`, and align the `AudioListener` orientation to the camera.",
    threejs:
      "In Three.js, attach `THREE.AudioListener` to the camera and emit 3D sounds via `THREE.PositionalAudio` configured with `panner.panningModel = 'HRTF'`, `panner.distanceModel = 'inverse'`, `refDistance: 6`, `rolloffFactor: 1.4`, plus a distance-driven `BiquadFilterNode` for air absorption."
  },
  "audio-occlusion-reverb": {
    roblox:
      "In Roblox Studio, add an `EqualizerSoundEffect` (or modern `AudioFilter` set to `Lowpass`) to priority 3D sound emitters, run a throttled 10Hz Luau `Workspace:Raycast` from emitter to `Camera.CFrame.Position`, smoothly tween high frequencies & volume down when walls block line-of-sight, and switch `SoundService.AmbientReverb` presets cleanly as the player enters room trigger zones.",
    godot:
      "In Godot 4, route priority 3D emitters through per-channel or pooled buses with an `AudioEffectLowPassFilter`; run a throttled 10Hz `PhysicsRayQueryParameters3D` check to the listener, smoothly tweening cutoff (`20000 Hz → 850 Hz`) and `volume_db` (`-8 dB`) when occluded, and use `Area3D` nodes with `audio_bus_override` routing into room Reverb buses.",
    unreal:
      "In Unreal Engine 5, enable `Occlusion` inside your `SoundAttenuation` asset (`Occlusion Low Pass Filter Frequency = 900 Hz`, `Volume Attenuation = 0.45`, `Interpolation Time = 0.18s`), and place `AudioVolume` boxes with room-specific `Reverb Settings` (Office, Hallway, Cavern) smoothly crossfading on entry.",
    unity:
      "In Unity, attach an `AudioLowPassFilter` to key 3D emitters and run a 10Hz `Physics.Linecast` to the listener smoothly lerping `cutoffFrequency` (`22000 → 850 Hz`) and volume when blocked, paired with spatial `AudioReverbZone` spheres/triggers for seamless acoustic room transitions.",
    threejs:
      "In Three.js / Web Audio API, route each priority `PositionalAudio` through a `BiquadFilterNode` (`type = 'lowpass'`), run a throttled 10Hz `THREE.Raycaster` toward the camera, use `linearRampToValueAtTime` (`20000 → 850 Hz`, `0.18s`) when blocked, and crossfade `ConvolverNode` impulse-response sends per room zone."
  },
  "adaptive-dynamic-music": {
    roblox:
      "In Roblox Studio, load 3–4 tempo-matched music stems (`Ambient`, `Tension`, `CombatDrums`, `BossLead`) into a `SoundGroup`, call `:Play()` on all stems on the exact same frame (`Looped = true`) so they stay in sync, and use `TweenService` to smoothly fade `Volume` (fast `0.4s` fade-in on combat, slow `4.0s` fade-out on calm) driven by a shared `CombatIntensity` attribute.",
    godot:
      "In Godot 4.3+, use an `AudioStreamSynchronized` (for vertical stem layering) or `AudioStreamInteractive` (for BPM beat/bar-quantized horizontal transitions!) inside an `AudioStreamPlayer`, driving smooth asymmetric stem volume fades from your game's `combat_intensity` state.",
    unreal:
      "In Unreal Engine 5, build a MetaSound Source playing synchronized loop stems routed through smooth `InterpTo` gain nodes driven by an `Intensity` float input (`0..1`), paired with a Quartz Clock subsystem so boss phase switches and transition stingers fire accurately on the next musical bar.",
    unity:
      "In Unity, synchronize 3–4 stem `AudioSource`s via `PlayScheduled(AudioSettings.dspTime + 0.1)` routed to separate `AudioMixer` groups, smoothly blending mixer `Snapshots` (Exploration → Tension → Combat, `0.4s` attack / `4.0s` release) or scheduling bar-quantized transitions via `dspTime`.",
    threejs:
      "In Three.js / Web Audio API, start all decoded music stem `AudioBufferSourceNode`s at the exact same `audioCtx.currentTime + 0.1` timestamp, route each through its own `GainNode`, and use `setTargetAtTime` (fast `0.35s` attack, slow `3.5s` release) plus BPM bar-clock scheduling for seamless transitions."
  },
  "layered-foley-ducking": {
    roblox:
      "In Roblox Studio, organize 4 `SoundGroup`s (`Master`, `SFX`, `Music`, `VoiceUI`), create a Luau Foley Module holding 4–6 sound IDs per `Enum.Material` (Concrete, Wood, Metal, Water) that picks a non-repeating random clip with `PlaybackSpeed = 0.92 + math.random() * 0.16`, layers crisp Transient + Body + Tail clips on heavy impacts, and smoothly tweens `Music` SoundGroup volume down `-40%` during dialogue.",
    godot:
      "In Godot 4, create 4 Audio Buses (`Master`, `SFX`, `Music`, `Voice`), use `AudioStreamRandomizer` (`random_pitch = 1.08`, `random_volume_offset_db = 1.5`, `playback_mode = PLAYBACK_RANDOM_NO_REPEATS`) per surface material, layer Transient + Body + Tail players on big impacts, and duck the `Music` bus (`-5 dB`) whenever `Voice` or heavy `SFX` triggers.",
    unreal:
      "In Unreal Engine 5, organize `SoundClasses` + `SoundMix` modifiers for automatic Music ducking during Dialogue/Explosions, and build a MetaSound / `SoundCue` with `Random (No Repeat)` surface pools, `Modulator` pitch (`0.92–1.08`) & volume jitter, and 3-layer Transient/Body/Tail mixing.",
    unity:
      "In Unity, create a 4-group `AudioMixer` (`Master`, `SFX`, `Music`, `Voice`) with a Duck Volume effect on `Music` sidechained from `Voice`/heavy `SFX`, and build a C# Foley Pooler picking non-repeating `AudioClip[]` per ground physics material with `pitch = Random.Range(0.92f, 1.08f)` and 3-layer impact playback.",
    threejs:
      "In Three.js / Web Audio API, route sound through 4 `GainNode` buses (`master`, `sfx`, `music`, `voice`), implement a Foley Pooler avoiding back-to-back repeats with randomized `playbackRate` (`0.92–1.08`) and gain (`±1.5dB`), layer Transient + Body + Tail buffers on impacts, and duck `musicGain` by `-5dB` smoothly whenever voice/explosions fire."
  },

  // =========================================================================
  // CHAPTER 12: PERFORMANCE & OPTIMIZATION (Terms 45–48)
  // =========================================================================
  "gpu-instancing": {
    roblox:
      "In Roblox Studio, automatically trigger Roblox's native mesh instancing by reusing identical `MeshId` + `TextureId` / `SurfaceAppearance` assets across all repeated trees, rocks, and props (never duplicating slightly edited unique unions!), keeping `CastShadow = false` on tiny ground grass/clutter to slash draw-call overhead.",
    godot:
      "In Godot 4, collapse all repeated foliage, rocks, bolts, and props into `MultiMeshInstance3D` nodes (`use_colors = true` / `use_custom_data = true` for subtle per-instance tint, scale, and wind phase variation) so thousands of objects render in 1 single draw call.",
    unreal:
      "In Unreal Engine 5, scatter repeated props and foliage using `InstancedStaticMeshComponent` (ISM / HISM) or PCG / Foliage Mode (paired with Nanite) with `PerInstanceRandom` driving subtle Material tint and roughness variation so thousands of assets batch cleanly.",
    unity:
      "In Unity URP/HDRP, check `Enable GPU Instancing` on shared Materials (or use `Graphics.RenderMeshInstanced` / SRP Batcher + `MaterialPropertyBlock` for per-instance color/scale variation) so dense grass, rocks, and props render in minimal draw calls.",
    threejs:
      "In Three.js, merge all repeated props, trees, crates, or particles into `THREE.InstancedMesh` (`setMatrixAt` + `setColorAt` with `instanceMatrix.needsUpdate = true`), keeping a single shared `BufferGeometry` + `Material` so 10,000 objects render in 1 single draw call."
  },
  "lod-impostors": {
    roblox:
      "In Roblox Studio, set `MeshPart.RenderFidelity = Enum.RenderFidelity.Automatic` (or `Performance`) and `CollisionFidelity = Enum.CollisionFidelity.Box` on non-interactive distant props/trees so Roblox automatically simplifies far geometry, and swap ultra-distant forest belts for clean low-poly silhouette cards.",
    godot:
      "In Godot 4, keep automatic Mesh LOD generation enabled on glTF imports (`meshes/generate_lods = true`), tune `mesh_lod_threshold` cleanly, and configure `visibility_range_begin` / `visibility_range_end` with `VISIBILITY_RANGE_FADE_SELF` to swap far meshes smoothly into billboard impostors.",
    unreal:
      "In Unreal Engine 5, enable Nanite on static architecture and dense foliage for continuous pixel-perfect micro-LODs, or configure 3-step Static Mesh LODs + HLOD (Hierarchical LOD) + Octahedral Impostor cards for distant vista forests with dithered LOD transitions.",
    unity:
      "In Unity, attach a `LODGroup` component to hero props and trees (`LOD0` 100% → `LOD1` 35% → `LOD2` 10% / billboard → `Culled`), enable `Fade Mode = Cross Fade` + `Animate Cross-fading` (dithered fade in Shader Graph) to eliminate jarring visual pop-in.",
    threejs:
      "In Three.js, wrap detailed assets in `THREE.LOD` (`lod.addLevel(hiMesh, 0); lod.addLevel(midMesh, 25); lod.addLevel(billboardQuad, 75);`), updating `lod.update(camera)` each frame so distant trees and buildings stay lightweight without breaking horizon silhouettes."
  },
  "occlusion-culling": {
    roblox:
      "In Roblox Studio, enable `Workspace.StreamingEnabled = true` (`StreamOutBehavior = Opportunistic`, tuned `StreamingMinRadius` / `StreamingTargetRadius`), mark towering horizon landmarks `ModelStreamingMode = Persistent`, and design L-shaped corridors and closed doors to take advantage of Roblox's built-in hardware occlusion culling.",
    godot:
      "In Godot 4, enable `rendering/occlusion_culling/use_occlusion_culling = true` in Project Settings and place lightweight `OccluderInstance3D` (Box/Quad/Polygon occluders) inside solid architectural walls and floors so hidden rooms and props behind walls cost zero GPU cycles.",
    unreal:
      "In Unreal Engine 5, use World Partition spatial streaming cells with `Is Spatially Loaded = false` on skyline landmarks, enable Hardware Occlusion Queries / Precomputed Visibility Volumes indoors, and use sightline-breaking L-corridors to cull off-screen rooms cleanly.",
    unity:
      "In Unity, mark structural walls `Occluder Static` and interior props `Occludee Static`, bake Occlusion Culling (`Window → Rendering → Occlusion Culling`) with tuned Smallest Occluder/Hole sizes, and stream large zones asynchronously via `Addressables` / additive scenes.",
    threejs:
      "In Three.js, keep `object.frustumCulled = true` with tight `computeBoundingSphere()`, organize indoor levels into spatial Room/Portal groups that toggle `.visible = false` when behind closed doors/corridors, and stream heavy glTF zone chunks on demand."
  },
  "texture-atlasing": {
    roblox:
      "In Roblox Studio, avoid loading dozens of unique 1024px textures per room: combine architectural trims, vents, pipes, and bolts onto shared modular Trim Sheet `SurfaceAppearance` sets reused across many MeshParts, keeping `ColorMap`/`RoughnessMap`/`NormalMap` crisp and consistent in texel density.",
    godot:
      "In Godot 4, pack grayscale Ambient Occlusion (R), Roughness (G), and Metallic (B) into a single ORM Texture assigned to `StandardMaterial3D.orm_texture`, share modular Trim Sheet atlases across architectural props, and import with `Compress Mode = VRAM Compressed` (BPTC/ETC2).",
    unreal:
      "In Unreal Engine 5, pack `R = AO`, `G = Roughness`, `B = Metallic` into one Linear-space ORM Texture (`Compression Settings = Masks`), build reusable modular Trim Sheets for architectural kits, and enable Virtual Texturing (`VT`) + `Max Texture Size` budgets per asset tier.",
    unity:
      "In Unity URP/HDRP, pack Metallic (R), AO (G), Detail (B), and Smoothness (A) into a single Mask Map, author shared Trim Sheet atlases for modular buildings so meshes share 1 Material (maximizing SRP Batcher efficiency), and compress with `BC7` (Desktop) / `ASTC` (Mobile).",
    threejs:
      "In Three.js, pack `R = AO`, `G = Roughness`, `B = Metalness` into one shared texture (`aoMap`, `roughnessMap`, `metalnessMap` referencing the same GPU texture!), build shared Trim Sheet atlases for environment kits, and compress via `KTX2Loader` (Basis Universal) to slash VRAM by 75%."
  }
};
