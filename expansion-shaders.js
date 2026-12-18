// The Visual Prompt Guide — 16 Bespoke WebGL1 GLSL Shaders for:
// Clean Architecture & Anti-Spaghetti, Gameplay Cameras & Enemy AI,
// Game UI/UX & Accessibility, and Multiplayer (PvP / PvE / Co-Op / PvEvP)

(function () {
  if (!window.VISUAL_STUDIO || !window.VISUAL_STUDIO.registerShaders) return;

  window.VISUAL_STUDIO.registerShaders({
    // ------------------------------------------------------------------
    // CLEAN ARCHITECTURE, DEBUGGING & ANTI-SPAGHETTI
    // ------------------------------------------------------------------
    // Finite State Machine & Modular Architecture (Clean glowing node graph vs tangled chaos)
    term_arch_fsm: `
      float segDist(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h);
      }
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.045, 0.052), vec3(0.06, 0.11, 0.12), smoothstep(-0.5, 0.5, p.y));
        // Subtle blueprint grid
        float g = smoothstep(0.012, 0.0, abs(fract(p.x * 8.0) - 0.5)) + smoothstep(0.012, 0.0, abs(fract(p.y * 8.0) - 0.5));
        col += vec3(0.10, 0.24, 0.22) * g * 0.25;

        // 4 Clean FSM State Nodes (Idle, Move, Jump, Attack) connected by crisp directed transitions
        vec2 n0 = vec2(-0.24,  0.16);
        vec2 n1 = vec2( 0.24,  0.16);
        vec2 n2 = vec2( 0.24, -0.18);
        vec2 n3 = vec2(-0.24, -0.18);

        float e01 = segDist(p, n0, n1);
        float e12 = segDist(p, n1, n2);
        float e23 = segDist(p, n2, n3);
        float e30 = segDist(p, n3, n0);
        float ed  = segDist(p, n0, n2);
        float edges = min(min(min(e01, e12), min(e23, e30)), ed);
        col += vec3(0.28, 0.88, 0.72) * exp(-edges * 70.0) * 0.95;

        // Glowing rounded state capsules
        vec2 d0 = abs(p - n0) - vec2(0.11, 0.055);
        vec2 d1 = abs(p - n1) - vec2(0.11, 0.055);
        vec2 d2 = abs(p - n2) - vec2(0.11, 0.055);
        vec2 d3 = abs(p - n3) - vec2(0.11, 0.055);
        float s0 = length(max(d0, 0.0)) + min(max(d0.x, d0.y), 0.0) - 0.025;
        float s1 = length(max(d1, 0.0)) + min(max(d1.x, d1.y), 0.0) - 0.025;
        float s2 = length(max(d2, 0.0)) + min(max(d2.x, d2.y), 0.0) - 0.025;
        float s3 = length(max(d3, 0.0)) + min(max(d3.x, d3.y), 0.0) - 0.025;

        col = mix(col, vec3(0.08, 0.28, 0.22), smoothstep(0.008, -0.008, min(min(s0, s1), min(s2, s3))));
        col = mix(col, vec3(0.88, 0.64, 0.18), smoothstep(0.008, -0.008, s1) * 0.85); // Active state!
        float rim = smoothstep(0.012, 0.0, abs(min(min(s0, s1), min(s2, s3))));
        col += vec3(0.45, 0.98, 0.78) * rim * 1.1;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Toggleable F3 Debug & Hitbox Overlay (Wireframe collider + velocity vector + frame-time graph)
    term_arch_debug_hud: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.03, 0.04, 0.06), vec3(0.07, 0.10, 0.14), smoothstep(-0.5, 0.5, p.y));

        // 3D floor perspective grid
        if (p.y < -0.08) {
          float z = 0.26 / (-p.y - 0.04);
          float x = p.x * z;
          float g = smoothstep(0.06, 0.0, abs(fract(x * 1.6) - 0.5)) + smoothstep(0.06, 0.0, abs(fract(z * 1.6) - 0.5));
          col += vec3(0.12, 0.45, 0.42) * g * exp(-z * 0.35) * 0.48;
        }

        // Green physics capsule hurtbox + Red active attack hitbox
        vec2 cP = p - vec2(-0.10, 0.02);
        vec2 capQ = vec2(cP.x, cP.y - clamp(cP.y, -0.14, 0.14));
        float capD = length(capQ) - 0.095;
        col += vec3(0.22, 0.95, 0.52) * exp(-abs(capD) * 75.0) * 1.25;
        col = mix(col, vec3(0.08, 0.35, 0.20), smoothstep(0.005, -0.005, capD) * 0.35);

        float hitD = length(p - vec2(0.14, 0.06)) - 0.105;
        col += vec3(1.15, 0.28, 0.22) * exp(-abs(hitD) * 70.0) * 1.3;
        col = mix(col, vec3(0.45, 0.10, 0.08), smoothstep(0.005, -0.005, hitD) * 0.35);

        // Top-left FPS / 16.6ms frame-time telemetry bar chart
        if (p.x > -0.44 && p.x < -0.04 && p.y > 0.24 && p.y < 0.43) {
          col = mix(col, vec3(0.04, 0.08, 0.07), 0.85);
          float bx = (p.x + 0.44) / 0.40;
          float barH = 0.05 + 0.08 * hash12(vec2(floor(bx * 18.0), 4.2));
          float yRel = p.y - 0.25;
          if (yRel < barH) {
            col = mix(vec3(0.20, 0.88, 0.55), vec3(0.95, 0.72, 0.22), smoothstep(0.08, 0.125, barH));
          }
          // 16.6ms budget line
          col += vec3(0.95, 0.75, 0.24) * smoothstep(0.006, 0.0, abs(yRel - 0.11));
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Surgical Bug Fixing & Diff-Safe Isolation (Precision laser isolating one crimson fault cell)
    term_arch_bugfix: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = vec3(0.03, 0.045, 0.055);

        // Clean modular code blocks grid (5x5 tiles); 24 healthy emerald tiles + 1 isolated amber/red bug tile!
        vec2 gp = p * 5.2 + 2.5;
        vec2 id = floor(gp);
        vec2 f = fract(gp) - 0.5;
        float box = max(abs(f.x), abs(f.y)) - 0.40;

        if (id.x >= 0.0 && id.x < 5.0 && id.y >= 0.0 && id.y < 5.0) {
          bool isBug = (id.x == 3.0 && id.y == 2.0);
          float fill = smoothstep(0.02, -0.02, box);
          float edge = smoothstep(0.03, 0.0, abs(box));
          vec3 tileCol = isBug ? vec3(0.92, 0.28, 0.20) : vec3(0.08, 0.26, 0.21) * (0.75 + 0.35 * hash12(id));
          vec3 rimCol  = isBug ? vec3(1.4, 0.65, 0.25) : vec3(0.24, 0.72, 0.58);
          col = mix(col, tileCol, fill * 0.88);
          col += rimCol * edge * (isBug ? 1.4 : 0.42);
        }

        // Precision targeting loupe locking strictly onto the single fault tile (zero collateral damage!)
        vec2 target = (vec2(3.5, 2.5) - 2.5) / 5.2;
        float dRing = abs(length(p - target) - 0.16);
        col += vec3(0.98, 0.80, 0.32) * exp(-dRing * 75.0) * 1.4;
        float crossH = (abs(p.y - target.y) < 0.004 && abs(p.x - target.x) > 0.12 && abs(p.x - target.x) < 0.23) ? 1.0 : 0.0;
        float crossV = (abs(p.x - target.x) < 0.004 && abs(p.y - target.y) > 0.12 && abs(p.y - target.y) < 0.23) ? 1.0 : 0.0;
        col += vec3(0.98, 0.82, 0.36) * (crossH + crossV) * 0.85;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Versioned Save/Load & Atomic Persistence (Vault rings + atomic swap capsule)
    term_arch_saves: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.04, 0.05), vec3(0.06, 0.12, 0.11), smoothstep(-0.5, 0.5, p.y));

        // Concentric versioned save vault rings (v1 -> v2 -> v3 migrated cleanly!)
        float r = length(p);
        float a = atan(p.y, p.x);
        for (int i = 0; i < 3; i++) {
          float fi = float(i);
          float rad = 0.14 + fi * 0.11;
          float seg = smoothstep(-0.2, 0.2, sin(a * (4.0 + fi * 2.0) + fi * 1.3));
          float ring = exp(-abs(r - rad) * 65.0) * (0.45 + 0.55 * seg);
          vec3 tint = (i == 2) ? vec3(0.95, 0.74, 0.26) : vec3(0.24, 0.88, 0.68);
          col += tint * ring * 1.1;
        }
        // Atomic golden swap core
        float core = smoothstep(0.085, 0.065, r);
        col = mix(col, vec3(0.14, 0.45, 0.34), core);
        col += vec3(0.98, 0.82, 0.36) * exp(-abs(r - 0.075) * 80.0) * 1.4;
        col += vec3(0.42, 0.98, 0.78) * exp(-r * 16.0) * 0.75;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // GAMEPLAY CAMERAS, LEVEL METRICS & SMART ENEMY AI
    // ------------------------------------------------------------------
    // Spring-Arm Wall-Collision & Look-Ahead Camera (Top-down camera arm retracting cleanly from wall)
    term_gp_camera: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = vec3(0.03, 0.048, 0.062);

        // Thick architectural wall on left that forces spring-arm pullback
        float wall = smoothstep(-0.24, -0.25, p.x);
        col = mix(col, vec3(0.16, 0.19, 0.22), wall);
        col += vec3(0.45, 0.52, 0.58) * smoothstep(0.008, 0.0, abs(p.x + 0.245));

        // Hero player circle at center-right
        vec2 hero = vec2(0.12, -0.02);
        vec2 camPos = vec2(-0.18, -0.02);
        // Spring arm beam from hero to pulled-in camera
        float arm = (p.x > camPos.x && p.x < hero.x) ? abs(p.y - hero.y) : 1.0;
        col += vec3(0.95, 0.75, 0.26) * exp(-arm * 85.0) * 1.25;

        // Forward camera frustum cone looking past the hero
        vec2 dp = p - camPos;
        float ang = atan(dp.y, dp.x);
        float inCone = smoothstep(0.42, 0.38, abs(ang)) * smoothstep(0.0, 0.05, dp.x) * exp(-length(dp) * 1.4);
        col += vec3(0.24, 0.85, 0.72) * inCone * 0.42;

        // Hero & Camera nodes
        col += vec3(0.32, 0.96, 0.76) * smoothstep(0.055, 0.042, length(p - hero)) * 1.2;
        col += vec3(0.98, 0.78, 0.28) * smoothstep(0.042, 0.030, length(p - camPos)) * 1.3;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Level Metrics, Scale Grid & Sightline Wayfinding (Standardized architectural meter grid + sunlit doorway beacon)
    term_gp_metrics: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.05, 0.07, 0.09), vec3(0.12, 0.16, 0.20), smoothstep(-0.4, 0.5, p.y));

        // 1m standardized architectural greybox corridor + glowing golden doorway sightline!
        vec2 door = abs(p - vec2(0.0, 0.04)) - vec2(0.11, 0.19);
        float dDoor = max(door.x, door.y);
        // Perspective walls converging toward golden exit doorway
        float floorMask = smoothstep(-0.15, -0.16, p.y);
        if (p.y < -0.15) {
          float z = 0.22 / (-p.y - 0.11);
          float x = p.x * z;
          float g = smoothstep(0.05, 0.0, abs(fract(x * 1.5) - 0.5)) + smoothstep(0.05, 0.0, abs(fract(z * 1.5) - 0.5));
          col = mix(vec3(0.10, 0.13, 0.15), vec3(0.35, 0.65, 0.58), g * exp(-z * 0.25) * 0.55);
        }
        // Golden sightline doorway & subtle warm floor light pool guiding player naturally
        col = mix(col, vec3(1.35, 0.92, 0.36), smoothstep(0.01, -0.01, dDoor));
        col += vec3(1.1, 0.74, 0.28) * exp(-max(dDoor, 0.0) * 14.0) * 0.55;
        // Standardized 1.8m human scale silhouette marker right inside corridor
        float head = length(p - vec2(-0.19, -0.03)) - 0.028;
        vec2 bodyD = abs(p - vec2(-0.19, -0.11)) - vec2(0.025, 0.055);
        float fig = min(head, max(bodyD.x, bodyD.y));
        col = mix(col, vec3(0.18, 0.92, 0.72), smoothstep(0.005, -0.005, fig));
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // NavMesh Pathfinding & Local Avoidance (Triangulated cyan NavMesh routing cleanly around obstacle pillars)
    term_gp_navmesh: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = vec3(0.03, 0.05, 0.065);

        // Triangulated teal NavMesh floor overlay
        vec2 tp = p * 6.0;
        float tri = smoothstep(0.04, 0.0, abs(fract(tp.x) - 0.5)) +
                    smoothstep(0.04, 0.0, abs(fract(tp.y) - 0.5)) +
                    smoothstep(0.04, 0.0, abs(fract(tp.x + tp.y) - 0.5));
        col += vec3(0.12, 0.52, 0.48) * clamp(tri, 0.0, 1.0) * 0.42;

        // Carved dark obstacle pillar in middle (excluded from NavMesh!)
        vec2 ob = abs(p - vec2(0.0, 0.02)) - vec2(0.11, 0.14);
        float dOb = max(ob.x, ob.y);
        col = mix(col, vec3(0.06, 0.07, 0.08), smoothstep(0.01, -0.01, dOb));
        col += vec3(0.95, 0.34, 0.24) * exp(-abs(dOb) * 70.0) * 0.9;

        // Smooth curved A* path steering cleanly around the obstacle!
        float curveY = -0.22 + 0.44 * smoothstep(-0.38, 0.38, p.x) + 0.22 * exp(-p.x * p.x * 16.0);
        float pathD = abs(p.y - curveY);
        if (abs(p.x) < 0.38) {
          col += vec3(0.98, 0.78, 0.26) * exp(-pathD * 72.0) * 1.45;
        }
        // Start & Goal markers
        col += vec3(0.28, 0.96, 0.68) * smoothstep(0.036, 0.024, length(p - vec2(-0.36, -0.21)));
        col += vec3(0.98, 0.78, 0.28) * smoothstep(0.036, 0.024, length(p - vec2( 0.36,  0.21)));
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Enemy AI State Loops & Attack Token Coordinator (Ring of waiting flankers + 1 gold active attacker!)
    term_gp_tokens: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.03, 0.04, 0.055), vec3(0.07, 0.10, 0.12), smoothstep(-0.5, 0.5, p.y));

        // Engagement & Outer Orbit rings around centered player
        float r = length(p);
        col += vec3(0.20, 0.58, 0.52) * exp(-abs(r - 0.16) * 75.0) * 0.7;
        col += vec3(0.20, 0.45, 0.55) * exp(-abs(r - 0.32) * 75.0) * 0.55;

        // Centered Player Hero (Cyan-Emerald)
        col += vec3(0.28, 0.96, 0.78) * smoothstep(0.055, 0.04, r) * 1.2;

        // 5 AI enemies: 4 orbiting politely in outer ring (cool blue), 1 holding the Golden Attack Token striking inward!
        for (int i = 0; i < 5; i++) {
          float ang = float(i) * 1.2566 + 0.4;
          float rad = (i == 0) ? 0.155 : 0.32;
          vec2 ep = vec2(cos(ang), sin(ang)) * rad;
          float ed = length(p - ep);
          vec3 eCol = (i == 0) ? vec3(1.35, 0.42, 0.22) : vec3(0.35, 0.65, 0.95);
          col += eCol * smoothstep(0.045, 0.03, ed) * 1.25;
          if (i == 0) {
            // Golden token halo on active attacker!
            col += vec3(1.1, 0.85, 0.26) * exp(-abs(ed - 0.068) * 70.0) * 1.4;
          }
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // GAME UI, CONTROLS & ACCESSIBILITY
    // ------------------------------------------------------------------
    // Responsive HUD & Safe Margins (Crisp 16:9 safe-zone frame + anchored corner HUD panels)
    term_ui_hud: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.04, 0.06, 0.08), vec3(0.09, 0.14, 0.17), smoothstep(-0.5, 0.5, p.y));

        // Title-safe 90% margin dashed/glowing green boundary
        vec2 sb = abs(p) - vec2(0.40, 0.38);
        float dSafe = max(sb.x, sb.y);
        col += vec3(0.24, 0.88, 0.64) * exp(-abs(dSafe) * 85.0) * 0.85;

        // Top-left Health & Stamina bars anchored inside safe margin
        vec2 hp = abs(p - vec2(-0.22, 0.30)) - vec2(0.14, 0.022);
        col = mix(col, vec3(0.18, 0.88, 0.52), smoothstep(0.005, -0.005, max(hp.x, hp.y)));
        vec2 st = abs(p - vec2(-0.26, 0.25)) - vec2(0.10, 0.014);
        col = mix(col, vec3(0.95, 0.74, 0.24), smoothstep(0.005, -0.005, max(st.x, st.y)));

        // Top-right circular minimap radar
        float mm = length(p - vec2(0.28, 0.26)) - 0.075;
        col = mix(col, vec3(0.08, 0.24, 0.22), smoothstep(0.005, -0.005, mm));
        col += vec3(0.35, 0.92, 0.76) * exp(-abs(mm) * 85.0);

        // Bottom-right weapon / ammo module + clean center reticle
        vec2 wp = abs(p - vec2(0.25, -0.29)) - vec2(0.11, 0.04);
        col = mix(col, vec3(0.12, 0.20, 0.24), smoothstep(0.005, -0.005, max(wp.x, wp.y)));
        col += vec3(0.85, 0.92, 0.95) * exp(-abs(length(p) - 0.022) * 120.0);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Unified Input Abstraction (Keyboard + Gamepad + Touch concentric deadzone & action icons)
    term_ui_input: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.03, 0.045, 0.06), vec3(0.07, 0.11, 0.14), smoothstep(-0.5, 0.5, p.y));

        // Left: Radial analog stick response curve + inner deadzone ring
        vec2 lp = p - vec2(-0.20, 0.0);
        float lr = length(lp);
        col += vec3(0.95, 0.35, 0.24) * smoothstep(0.065, 0.055, lr) * 0.55; // Deadzone
        col += vec3(0.28, 0.92, 0.72) * exp(-abs(lr - 0.18) * 75.0) * 1.1;
        col += vec3(0.95, 0.76, 0.28) * smoothstep(0.032, 0.02, length(lp - vec2(0.09, 0.08))) * 1.3;

        // Right: Unified diamond face-button / WASD action cluster
        vec2 rc = vec2(0.21, 0.0);
        for (int i = 0; i < 4; i++) {
          float ang = float(i) * 1.5708;
          vec2 bp = rc + vec2(cos(ang), sin(ang)) * 0.11;
          float bd = length(p - bp) - 0.042;
          vec3 bCol = (i == 0) ? vec3(0.95, 0.38, 0.28)
                    : (i == 1) ? vec3(0.95, 0.76, 0.26)
                    : (i == 2) ? vec3(0.28, 0.72, 0.96)
                               : vec3(0.24, 0.90, 0.58);
          col = mix(col, bCol, smoothstep(0.006, -0.006, bd));
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Visual Readability & Colorblind-Safe Design (Distinct Shape + Luminance + Icon contrast)
    term_ui_colorblind: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = vec3(0.04, 0.055, 0.07);

        // 3 Colorblind-safe Okabe-Ito distinct markers combining BOTH distinct hue AND distinct silhouette shape!
        // 1. Friendly Circle (Sky Cyan)
        float c1 = length(p - vec2(-0.27, 0.02)) - 0.11;
        col = mix(col, vec3(0.22, 0.74, 0.96), smoothstep(0.008, -0.008, c1));
        col += vec3(0.95, 0.98, 1.0) * exp(-abs(c1) * 90.0) * 0.8;

        // 2. Objective Diamond (Bright Gold)
        vec2 q2 = p - vec2(0.0, 0.02);
        float c2 = (abs(q2.x) + abs(q2.y)) * 0.7071 - 0.105;
        col = mix(col, vec3(0.96, 0.78, 0.20), smoothstep(0.008, -0.008, c2));
        col += vec3(1.0, 0.96, 0.85) * exp(-abs(c2) * 90.0) * 0.8;

        // 3. Hazard Triangle (Vermilion Orange-Red + dark inner exclamation dot)
        vec2 q3 = p - vec2(0.27, -0.01);
        float c3 = max(abs(q3.x) * 0.866 + q3.y * 0.5, -q3.y) - 0.095;
        col = mix(col, vec3(0.92, 0.34, 0.16), smoothstep(0.008, -0.008, c3));
        col += vec3(1.0, 0.90, 0.85) * exp(-abs(c3) * 90.0) * 0.8;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Ship-Ready Accessibility Suite (High-contrast silhouette outline + crisp subtitle plate)
    term_ui_access: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.05, 0.07, 0.09), vec3(0.11, 0.14, 0.18), smoothstep(-0.4, 0.5, p.y));

        // High-contrast interactive hero silhouette with unmistakable golden accessibility outline
        float head = length(p - vec2(0.0, 0.22)) - 0.065;
        vec2 torso = abs(p - vec2(0.0, 0.06)) - vec2(0.09, 0.10);
        float fig = min(head, length(max(torso, 0.0)) + min(max(torso.x, torso.y), 0.0) - 0.025);
        col = mix(col, vec3(0.10, 0.28, 0.24), smoothstep(0.008, -0.008, fig));
        col += vec3(1.0, 0.84, 0.22) * exp(-abs(fig) * 75.0) * 1.45;

        // High-contrast dark-backed Closed Caption / Subtitle bar at bottom
        vec2 subBox = abs(p - vec2(0.0, -0.28)) - vec2(0.36, 0.075);
        float dSub = max(subBox.x, subBox.y);
        col = mix(col, vec3(0.03, 0.04, 0.045), smoothstep(0.008, -0.008, dSub) * 0.92);
        col += vec3(0.45, 0.88, 0.70) * exp(-abs(dSub) * 90.0) * 0.6;
        // Speaker tag pill + crisp caption text bars
        vec2 tag = abs(p - vec2(-0.24, -0.255)) - vec2(0.08, 0.018);
        vec2 ln1 = abs(p - vec2(0.06, -0.255)) - vec2(0.19, 0.012);
        vec2 ln2 = abs(p - vec2(-0.04, -0.305)) - vec2(0.24, 0.012);
        col = mix(col, vec3(0.95, 0.76, 0.26), smoothstep(0.004, -0.004, max(tag.x, tag.y)));
        col = mix(col, vec3(0.92, 0.95, 0.94), smoothstep(0.004, -0.004, min(max(ln1.x, ln1.y), max(ln2.x, ln2.y))));
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // MULTIPLAYER, NETCODE & GAME MODES (PvP / PvE / Co-Op / PvEvP)
    // ------------------------------------------------------------------
    // Server Authority, Client Prediction & Lag Compensation (Competitive PvP)
    term_mp_pvp: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.04, 0.06), vec3(0.06, 0.10, 0.15), smoothstep(-0.5, 0.5, p.y));

        // Central Authoritative Server Core (Golden Shield) validating Client A (Cyan) vs Client B (Crimson)
        vec2 srv = vec2(0.0, 0.16);
        vec2 cA  = vec2(-0.30, -0.18);
        vec2 cB  = vec2( 0.30, -0.18);

        // Verified packet streams connecting clients to server
        float lA = length((p - cA) - (srv - cA) * clamp(dot(p - cA, srv - cA) / dot(srv - cA, srv - cA), 0.0, 1.0));
        float lB = length((p - cB) - (srv - cB) * clamp(dot(p - cB, srv - cB) / dot(srv - cB, srv - cB), 0.0, 1.0));
        col += vec3(0.26, 0.88, 0.96) * exp(-lA * 72.0) * 1.15;
        col += vec3(0.98, 0.38, 0.28) * exp(-lB * 72.0) * 1.15;

        // Rewind / Lag-compensation timeline bar underneath
        float tBar = (abs(p.x) < 0.30) ? abs(p.y + 0.18) : 1.0;
        col += vec3(0.95, 0.78, 0.30) * exp(-tBar * 85.0) * 0.55;

        // Nodes
        col += vec3(0.98, 0.80, 0.28) * smoothstep(0.095, 0.075, length(p - srv)) * 1.3;
        col += vec3(0.28, 0.92, 0.98) * smoothstep(0.065, 0.048, length(p - cA)) * 1.25;
        col += vec3(1.0,  0.36, 0.26) * smoothstep(0.065, 0.048, length(p - cB)) * 1.25;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Co-Op & PvE Scaling, Revive Loops & Aggro Design (Squad triangle linking heals/aggro against Boss core)
    term_mp_coop: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.05, 0.055), vec3(0.06, 0.12, 0.13), smoothstep(-0.5, 0.5, p.y));

        // Giant PvE Boss threat core at top
        vec2 boss = vec2(0.0, 0.20);
        float bd = length(p - boss);
        col += vec3(1.05, 0.32, 0.24) * smoothstep(0.11, 0.085, bd) * 1.25;
        col += vec3(1.0, 0.45, 0.25) * exp(-abs(bd - 0.15) * 65.0) * 0.8;

        // 3 Co-op Squadmates linked by glowing emerald synergy/revive tether arcs
        vec2 s1 = vec2(-0.26, -0.14);
        vec2 s2 = vec2( 0.00, -0.26);
        vec2 s3 = vec2( 0.26, -0.14);

        float d12 = length((p - s1) - (s2 - s1) * clamp(dot(p - s1, s2 - s1) / dot(s2 - s1, s2 - s1), 0.0, 1.0));
        float d23 = length((p - s2) - (s3 - s2) * clamp(dot(p - s2, s3 - s2) / dot(s3 - s2, s3 - s2), 0.0, 1.0));
        float d31 = length((p - s3) - (s1 - s3) * clamp(dot(p - s3, s1 - s3) / dot(s1 - s3, s1 - s3), 0.0, 1.0));
        col += vec3(0.26, 0.94, 0.68) * exp(-min(min(d12, d23), d31) * 70.0) * 1.0;

        // Tank aggro beam locking boss focus onto s1
        float ag = length((p - boss) - (s1 - boss) * clamp(dot(p - boss, s1 - boss) / dot(s1 - boss, s1 - boss), 0.0, 1.0));
        col += vec3(0.98, 0.72, 0.24) * exp(-ag * 75.0) * 0.95;

        col += vec3(0.32, 0.96, 0.72) * smoothstep(0.055, 0.04, min(min(length(p - s1), length(p - s2)), length(p - s3))) * 1.25;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // PvEvP & Extraction Loop Design (High-risk hot zone POI + extraction flare beacon + converging squads)
    term_mp_pvevp: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.03, 0.04, 0.05), vec3(0.08, 0.09, 0.11), smoothstep(-0.5, 0.5, p.y));

        // Topographical map contour lines
        float topo = smoothstep(0.06, 0.0, abs(fract(fbm(p * 3.2) * 8.0) - 0.5));
        col += vec3(0.16, 0.34, 0.30) * topo * 0.4;

        // Hot-zone PvE boss/loot circle (Crimson-Amber) at center-left
        vec2 poi = vec2(-0.14, 0.02);
        float dPoi = length(p - poi);
        col += vec3(0.95, 0.38, 0.22) * smoothstep(0.16, 0.02, dPoi) * 0.45;
        col += vec3(1.0, 0.62, 0.24) * exp(-abs(dPoi - 0.14) * 65.0) * 1.1;

        // Extraction Zone Beacon (Bright Emerald Flare) at top-right!
        vec2 ext = vec2(0.24, 0.18);
        float dExt = length(p - ext);
        col += vec3(0.24, 0.98, 0.68) * exp(-abs(dExt - 0.10) * 68.0) * 1.35;
        col += vec3(0.45, 1.0, 0.78) * exp(-dExt * 22.0) * 0.85;

        // Rival squad sound-radar ripples converging from opposite sides
        float rA = abs(length(p - vec2(-0.30, -0.24)) - 0.11);
        float rB = abs(length(p - vec2( 0.26, -0.22)) - 0.11);
        col += vec3(0.32, 0.82, 0.98) * exp(-rA * 75.0) * 0.95;
        col += vec3(0.98, 0.34, 0.48) * exp(-rB * 75.0) * 0.95;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // Match Lifecycle & Game Mode Architecture (Clean 5-stage match state wheel: Lobby -> Ready -> Match -> Overtime -> Reset)
    term_mp_modes: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.045, 0.055), vec3(0.06, 0.11, 0.13), smoothstep(-0.5, 0.5, p.y));

        // Clean circular match lifecycle orbit connecting 5 phases
        float r = length(p);
        col += vec3(0.24, 0.78, 0.66) * exp(-abs(r - 0.25) * 65.0) * 0.9;

        for (int i = 0; i < 5; i++) {
          float ang = float(i) * 1.2566 + 1.5708;
          vec2 np = vec2(cos(ang), sin(ang)) * 0.25;
          float nd = length(p - np);
          vec3 tint = (i == 0) ? vec3(0.32, 0.78, 0.96)  // Lobby
                    : (i == 1) ? vec3(0.96, 0.78, 0.26)  // Countdown
                    : (i == 2) ? vec3(0.24, 0.94, 0.62)  // Active Match
                    : (i == 3) ? vec3(0.98, 0.36, 0.28)  // Overtime / Sudden Death
                               : vec3(0.72, 0.56, 0.96); // Post-Match & Clean Reset
          col = mix(col, tint, smoothstep(0.056, 0.044, nd));
          col += tint * exp(-nd * 22.0) * 0.42;
        }
        // Central reusable GameMode base core
        col += vec3(0.95, 0.88, 0.68) * smoothstep(0.075, 0.06, r) * 0.95;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `
  });
})();
