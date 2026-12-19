// The Visual Prompt Guide — Interactive Real-Time WebGL Look-Dev Playground
// Drag PBR, Lighting, Atmosphere, Lens & Tone Mapping sliders and watch both
// the 3D scene and the engine-synced copy-paste prompt update instantaneously.

(function () {
  const VERT = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
    #else
      precision mediump float;
    #endif
    varying vec2 vUv;
    uniform vec2 uRes;
    uniform float uRoughness;
    uniform float uMetalness;
    uniform float uRim;
    uniform float uFog;
    uniform float uBokeh;
    uniform float uWarmth;
    uniform float uAces;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
        mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = p * 2.04 + vec2(13.1, 7.7);
        a *= 0.5;
      }
      return v;
    }

    vec3 acesTonemap(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    vec3 envSky(vec3 d, vec3 warmCol, vec3 coolCol) {
      float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
      vec3 grad = mix(vec3(0.03, 0.04, 0.055), mix(coolCol, warmCol, 0.35), pow(h, 1.4));
      // Studio softbox overhead highlight
      float box = smoothstep(0.62, 0.88, dot(normalize(d), normalize(vec3(-0.55, 0.72, 0.42))));
      grad += mix(coolCol, warmCol, uWarmth) * box * 2.4;
      // Backlight panel for reflections
      float back = smoothstep(0.75, 0.96, dot(normalize(d), normalize(vec3(0.55, 0.48, -0.68))));
      grad += vec3(1.4, 0.92, 0.48) * back * uRim * 2.8;
      return grad;
    }

    void main() {
      vec2 uv = vUv;
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

      vec3 ro = vec3(0.0, 0.56, 2.55);
      vec3 ta = vec3(0.0, 0.36, 0.0);
      vec3 ww = normalize(ta - ro);
      vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
      vec3 vv = cross(uu, ww);
      vec3 rd = normalize(p.x * uu + p.y * vv + 1.85 * ww);

      vec3 warmCol = vec3(1.45, 0.86, 0.42);
      vec3 coolCol = vec3(0.42, 0.72, 1.35);
      vec3 keyCol  = mix(coolCol, warmCol, uWarmth);
      vec3 keyDir  = normalize(vec3(-0.62, 0.76, 0.54));
      vec3 rimDir  = normalize(vec3(0.58, 0.42, -0.70));
      vec3 fogCol  = mix(vec3(0.09, 0.14, 0.22), vec3(0.24, 0.17, 0.12), uWarmth * 0.75);

      // Background dark studio gradient + distant bokeh lights
      vec3 col = mix(vec3(0.025, 0.032, 0.042), fogCol * 0.55, smoothstep(-0.25, 0.55, p.y));
      // Background warm/cool practical bulbs that melt into creamy bokeh orbs as uBokeh rises!
      for (int i = 0; i < 7; i++) {
        float fi = float(i);
        vec2 bp = vec2(-0.68 + fi * 0.225, 0.18 + 0.13 * sin(fi * 2.3 + 0.7));
        float dist = length(p - bp);
        float orbRad = mix(0.014, 0.095, uBokeh);
        float soft = mix(0.008, 0.024, uBokeh);
        float disc = smoothstep(orbRad + soft, orbRad - soft * 0.6, dist);
        // Subtle bright rim on bokeh disc (real spherical aberration feel)
        float ring = smoothstep(orbRad + 0.008, orbRad - 0.015, dist) * smoothstep(orbRad * 0.55, orbRad * 0.92, dist);
        vec3 bulbTint = (mod(fi, 2.0) < 0.5) ? mix(vec3(0.45, 0.82, 1.5), vec3(1.85, 1.12, 0.42), uWarmth) : vec3(1.55, 0.95, 0.48);
        float energy = mix(2.2, 0.68, uBokeh);
        col += bulbTint * (disc * 0.75 + ring * 0.45 * uBokeh) * energy * (1.0 - uFog * 0.35);
      }

      // Ray-sphere intersection (Hero Look-Dev Orb)
      vec3 spC = vec3(0.0, 0.44, 0.0);
      float spR = 0.44;
      vec3 oc = ro - spC;
      float b = dot(oc, rd);
      float c = dot(oc, oc) - spR * spR;
      float h = b * b - c;
      float tS = (h > 0.0) ? (-b - sqrt(h)) : 1e5;

      // Ray-plane floor (y = 0)
      float tP = (rd.y < -0.0005) ? (-ro.y / rd.y) : 1e5;

      float tHit = 12.0;

      if (tS < tP && tS < 1e4) {
        tHit = tS;
        vec3 pos = ro + rd * tS;
        vec3 n = normalize(pos - spC);
        // Subtle micro-surface grain modulated by roughness
        float micro = (fbm(pos.xy * 18.0 + pos.z * 9.0) - 0.5) * 0.04 * uRoughness;
        n = normalize(n + vec3(micro, micro * 0.5, -micro));

        vec3 v = -rd;
        vec3 r = reflect(rd, n);
        float NoV = max(dot(n, v), 0.001);
        float NoL = max(dot(n, keyDir), 0.0);
        vec3 halfV = normalize(keyDir + v);
        float NoH = max(dot(n, halfV), 0.0);

        // Rich forest-emerald / warm bronze hero base color
        vec3 baseColor = mix(vec3(0.11, 0.32, 0.25), vec3(0.86, 0.66, 0.34), uMetalness);
        vec3 F0 = mix(vec3(0.04), baseColor, uMetalness);
        vec3 F = F0 + (1.0 - F0) * pow(1.0 - NoV, 5.0);

        float rough = clamp(uRoughness, 0.05, 0.98);
        float specPow = mix(180.0, 6.0, pow(rough, 0.65));
        float specNorm = mix(2.4, 0.22, rough);
        vec3 spec = keyCol * pow(NoH, specPow) * specNorm * F;

        // Diffuse attenuates as Metalness approaches 1.0 (real PBR energy conservation!)
        vec3 diffuse = baseColor * (1.0 - uMetalness) * (0.08 + NoL * 1.15) * keyCol;

        // Environment reflection blurred conceptually by roughness
        vec3 envSharp = envSky(r, warmCol, coolCol);
        vec3 envBlurry = mix(vec3(0.05, 0.07, 0.09), keyCol * 0.42, 0.5 + 0.5 * n.y);
        vec3 envRefl = mix(envSharp, envBlurry, pow(rough, 0.7)) * F * mix(1.2, 0.35, rough);

        // Crisp controllable golden-white Rim Backlight
        float rimPow = pow(1.0 - NoV, 2.8) * smoothstep(-0.35, 0.65, dot(n, rimDir) + 0.35);
        vec3 rimLight = mix(vec3(0.65, 0.92, 1.45), vec3(2.2, 1.55, 0.72), 0.72) * rimPow * uRim * 2.2;

        // Soft warm floor bounce under orb
        vec3 bounce = vec3(0.12, 0.14, 0.13) * smoothstep(0.25, -0.9, n.y) * (1.0 - uMetalness * 0.6);

        col = diffuse + spec + envRefl + rimLight + bounce;
      } else if (tP < 1e4) {
        tHit = tP;
        vec3 pos = ro + rd * tP;
        float distR = length(pos.xz);
        float floorGrain = (fbm(pos.xz * 14.0) - 0.5) * 0.025;
        vec3 floorAlb = vec3(0.09, 0.10, 0.105) + floorGrain;

        // Ground contact shadow + directional cast shadow from key light
        vec3 oc2 = pos - spC;
        float b2 = dot(oc2, keyDir);
        float c2 = dot(oc2, oc2) - spR * spR;
        float h2 = b2 * b2 - c2;
        float sh = (h2 > 0.0 && b2 < 0.0) ? smoothstep(0.0, 0.22, sqrt(h2) / spR) : 0.0;
        float contactAO = smoothstep(0.05, 0.54, distR);

        float pool = exp(-distR * 0.55);
        vec3 floorLit = floorAlb * (0.06 + keyCol * 1.15 * pool * (1.0 - sh * 0.82)) * (0.28 + 0.72 * contactAO);

        // Floor specular reflection scales inversely with roughness (wet puddle feel at low roughness!)
        float wet = clamp(1.0 - uRoughness * 1.05, 0.0, 1.0);
        vec3 rDir = reflect(rd, normalize(vec3(floorGrain * 2.5, 1.0, -floorGrain * 2.5)));
        float fresF = 0.04 + 0.96 * pow(1.0 - max(dot(vec3(0.0, 1.0, 0.0), -rd), 0.0), 4.0);
        vec3 floorRefl = envSky(rDir, warmCol, coolCol) * fresF * wet * 0.72;
        // Subtle reflection of the hero orb directly beneath it
        float orbReflMask = exp(-length(pos.xz * vec2(1.4, 0.85) - vec2(0.0, 0.35)) * 2.8) * wet;
        vec3 orbTint = mix(vec3(0.11, 0.34, 0.25), vec3(0.86, 0.66, 0.34), uMetalness);
        floorLit += floorRefl + orbTint * orbReflMask * 0.45;

        col = floorLit;
      }

      // Controllable Atmospheric Volumetric Fog & Light Shaft Haze
      float fogAmt = 1.0 - exp(-tHit * (0.04 + uFog * 0.58));
      float godRay = smoothstep(0.25, 0.92, sin((p.x * 1.3 - p.y * 0.85) * 9.0) * 0.5 + 0.5);
      col = mix(col, fogCol, clamp(fogAmt * uFog * 0.92, 0.0, 0.88));
      col += keyCol * godRay * uFog * 0.14 * smoothstep(-0.35, 0.45, p.y);

      // Subtle rim/highlight bloom before tone mapping
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col += max(col - 1.15, 0.0) * 0.16;

      // Toggle ACES Filmic vs Raw Linear Clipping!
      if (uAces > 0.5) {
        col = acesTonemap(col);
      } else {
        col = clamp(col, 0.0, 1.0);
      }

      // Subtle vignette + sRGB gamma
      float vig = 1.0 - 0.22 * dot(uv - 0.5, uv - 0.5) * 2.0;
      col = pow(clamp(col * vig, 0.0, 1.0), vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const DEFAULT_PARAMS = {
    roughness: 0.24,
    metalness: 0.18,
    rim: 0.72,
    fog: 0.32,
    bokeh: 0.65,
    warmth: 0.76,
    aces: true
  };

  let params = { ...DEFAULT_PARAMS };
  let gl = null;
  let prog = null;
  let uniforms = {};
  let mode = "gamedev"; // 'gamedev' | 'image'

  function getActiveEngineId() {
    const activeBtn = document.querySelector(".engine-pill.active");
    return (activeBtn && activeBtn.getAttribute("data-global-engine")) || "roblox";
  }

  function initWebGL(canvas) {
    if (gl) return true;
    gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, antialias: true });
    if (!gl) return false;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error("Playground shader error:", gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;

    prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("Playground link error:", gl.getProgramInfoLog(prog));
      return false;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    ["uRes", "uRoughness", "uMetalness", "uRim", "uFog", "uBokeh", "uWarmth", "uAces"].forEach((u) => {
      uniforms[u] = gl.getUniformLocation(prog, u);
    });
    return true;
  }

  function renderFrame() {
    const canvas = document.getElementById("lookdev-canvas");
    if (!canvas || !initWebGL(canvas)) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(prog);
    gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
    gl.uniform1f(uniforms.uRoughness, params.roughness);
    gl.uniform1f(uniforms.uMetalness, params.metalness);
    gl.uniform1f(uniforms.uRim, params.rim);
    gl.uniform1f(uniforms.uFog, params.fog);
    gl.uniform1f(uniforms.uBokeh, params.bokeh);
    gl.uniform1f(uniforms.uWarmth, params.warmth);
    gl.uniform1f(uniforms.uAces, params.aces ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function describeParams() {
    const r = params.roughness;
    const m = params.metalness;
    const roughDesc =
      r < 0.2 ? "mirror-gloss wet sheen" : r < 0.45 ? "satin semi-gloss finish" : r < 0.72 ? "weathered matte finish" : "chalky ultra-matte roughness";
    const matDesc =
      m > 0.75 ? "brushed conductive bare metal" : m > 0.35 ? "hybrid painted-and-worn metallic alloy" : "dielectric painted ceramic / non-metal";
    const tempK = Math.round(7500 - params.warmth * 4300);
    const lightDesc =
      params.warmth > 0.65 ? `warm golden-hour key light (${tempK}K)` : params.warmth < 0.35 ? `cool moonlit overcast key light (${tempK}K)` : `neutral daylight key light (${tempK}K)`;
    const fStop = (16 - params.bokeh * 14.6).toFixed(1);
    const rimDesc = params.rim > 0.55 ? "strong golden-white silhouette rim backlight" : params.rim > 0.2 ? "subtle edge separation rim light" : "no backlight rim";
    const fogDesc = params.fog > 0.55 ? "dense volumetric light-shaft mist" : params.fog > 0.2 ? "light atmospheric depth haze" : "crystal-clear zero-fog air";
    const toneDesc = params.aces ? "filmic ACES / AgX tone mapping with soft highlight roll-off" : "un-tonemapped linear output (harsh clipped highlights)";
    return { roughDesc, matDesc, tempK, lightDesc, fStop, rimDesc, fogDesc, toneDesc };
  }

  function buildLivePrompt() {
    const d = describeParams();
    const rVal = params.roughness.toFixed(2);
    const mVal = params.metalness.toFixed(2);
    const engId = getActiveEngineId();

    if (mode === "image") {
      return `Studio look-dev photograph of a hero prop with ${d.matDesc} (${d.roughDesc}, roughness ~${rVal}), lit by a ${d.lightDesc} and ${d.rimDesc}, set in ${d.fogDesc}, shot on an 85mm lens at f/${d.fStop} depth of field, graded with ${d.toneDesc}.`;
    }

    const engineTemplates = {
      roblox: `In Roblox Studio (Unified Lighting: LightingStyle = Realistic, PrioritizeLightingQuality = true), apply a SurfaceAppearance with a RoughnessMap (~${rVal} grayscale) and MetalnessMap (~${mVal} grayscale) (${d.matDesc}), set key lighting warmth to ${d.tempK}K with ${d.rimDesc}, configure Atmosphere Density=${(params.fog * 0.45).toFixed(2)}, DepthOfFieldEffect targeting f/${d.fStop} bokeh blur, and ${params.aces ? "ColorCorrectionEffect filmic highlight balance" : "raw high-contrast linear clip"}.`,
      godot: `In Godot 4 (Forward+), configure StandardMaterial3D with roughness=${rVal} and metallic=${mVal}, light with a ${d.tempK}K DirectionalLight3D + ${d.rimDesc}, set WorldEnvironment volumetric_fog_density=${(params.fog * 0.08).toFixed(3)}, CameraAttributesPhysical exposure_aperture=${d.fStop} DOF blur (or CameraAttributesPractical dof_blur_amount), and tonemap_mode=${params.aces ? "Environment.TONE_MAPPER_AGX (Godot 4.4+) or Environment.TONE_MAPPER_ACES" : "Environment.TONE_MAPPER_LINEAR"}.`,
      unreal: `In Unreal Engine 5 (Lumen), drive the Hero Material with Roughness=${rVal} and Metallic=${mVal}, set Key Light temperature to ${d.tempK}K + ${d.rimDesc}, configure ExponentialHeightFog Volumetric Fog density ${(params.fog * 0.05).toFixed(3)}, CineCameraComponent aperture f/${d.fStop}, and PostProcessVolume ${params.aces ? "ACES Filmic Tonemapper" : "linear tone curve"}.`,
      unity: `In Unity (URP/HDRP Linear), set Lit Material Smoothness=${(1 - params.roughness).toFixed(2)} and Metallic=${mVal}, light at ${d.tempK}K with ${d.rimDesc}, set Fog density ${(params.fog * 0.04).toFixed(3)}, Volume Depth of Field f/${d.fStop}, and Volume Tonemapping = ${params.aces ? "ACES" : "None (Linear)"}.`,
      blender: `In Blender (Cycles / EEVEE), set Principled BSDF Roughness=${rVal} and Metallic=${mVal}, key Area Light at ${d.tempK}K + ${d.rimDesc}, World Principled Volume density ${(params.fog * 0.06).toFixed(3)}, Camera Depth of Field F-Stop=${d.fStop}, and Color Management View Transform = ${params.aces ? "AgX (Medium High Contrast)" : "Standard (Linear Clip)"}.`,
      threejs: `In Three.js, configure MeshStandardMaterial({ roughness: ${rVal}, metalness: ${mVal} }), light with ${d.tempK}K key + ${d.rimDesc}, scene.fog = new THREE.FogExp2(0x18222c, ${(params.fog * 0.09).toFixed(3)}), BokehPass simulating f/${d.fStop}, and renderer.toneMapping = ${params.aces ? "THREE.ACESFilmicToneMapping" : "THREE.NoToneMapping"}.`
    };
    return engineTemplates[engId] || engineTemplates.roblox;
  }

  function getSuggestedTermsFromParams() {
    const terms = ["pbr-roughness-wear"];
    if (params.rim >= 0.4) terms.push("fresnel-effect");
    if (params.fog >= 0.35) terms.push("volumetric-lighting");
    if (params.bokeh >= 0.45) terms.push("shallow-dof-bokeh");
    if (params.warmth >= 0.65) terms.push("golden-hour");
    if (params.roughness <= 0.3) terms.push("wet-puddle-reflections");
    if (params.aces) terms.push("aces-color-grading");
    return terms.slice(0, 6);
  }

  function updateUI() {
    const setVal = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setVal("val-roughness", params.roughness.toFixed(2));
    setVal("val-metalness", params.metalness.toFixed(2));
    setVal("val-rim", `${Math.round(params.rim * 100)}%`);
    setVal("val-fog", `${Math.round(params.fog * 100)}%`);
    setVal("val-bokeh", `f/${(16 - params.bokeh * 14.6).toFixed(1)}`);
    setVal("val-warmth", `${Math.round(7500 - params.warmth * 4300)}K`);

    const out = document.getElementById("lookdev-prompt-output");
    if (out) out.textContent = buildLivePrompt();
    renderFrame();
  }

  function bindPlayground() {
    const map = [
      ["sl-roughness", "roughness"],
      ["sl-metalness", "metalness"],
      ["sl-rim", "rim"],
      ["sl-fog", "fog"],
      ["sl-bokeh", "bokeh"],
      ["sl-warmth", "warmth"]
    ];

    map.forEach(([elId, key]) => {
      const input = document.getElementById(elId);
      if (!input) return;
      input.value = String(params[key]);
      input.addEventListener("input", () => {
        params[key] = parseFloat(input.value);
        updateUI();
      });
    });

    const acesToggle = document.getElementById("sl-aces");
    if (acesToggle) {
      acesToggle.checked = params.aces;
      acesToggle.addEventListener("change", () => {
        params.aces = acesToggle.checked;
        updateUI();
      });
    }

    document.querySelectorAll("[data-lookdev-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-lookdev-mode");
        document.querySelectorAll("[data-lookdev-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        updateUI();
      });
    });

    const resetBtn = document.getElementById("lookdev-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        params = { ...DEFAULT_PARAMS };
        map.forEach(([elId, key]) => {
          const input = document.getElementById(elId);
          if (input) input.value = String(params[key]);
        });
        if (acesToggle) acesToggle.checked = params.aces;
        updateUI();
      });
    }

    const copyBtn = document.getElementById("lookdev-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = buildLivePrompt();
        if (window.VPG_API && window.VPG_API.copyText) {
          window.VPG_API.copyText(text, copyBtn);
        }
      });
    }

    const sendBtn = document.getElementById("lookdev-send-builder");
    if (sendBtn) {
      sendBtn.addEventListener("click", () => {
        if (window.VPG_API && window.VPG_API.loadCustomStack) {
          const d = describeParams();
          window.VPG_API.loadCustomStack({
            name: "Look-Dev Studio Stack",
            subject: `a hero 3D showcase prop with ${d.matDesc}, ${d.roughDesc}, ${d.lightDesc}, and ${d.fogDesc}`,
            mode,
            engine: getActiveEngineId(),
            terms: getSuggestedTermsFromParams()
          });
        }
      });
    }

    updateUI();
  }

  window.LOOKDEV_PLAYGROUND = {
    refreshPrompt: updateUI
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindPlayground);
  } else {
    bindPlayground();
  }
})();
