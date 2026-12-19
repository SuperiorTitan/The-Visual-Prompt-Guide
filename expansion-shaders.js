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
    `,

    // ------------------------------------------------------------------
    // GAME ART STYLES & VISUAL AESTHETICS
    // ------------------------------------------------------------------
    // 1. Photorealistic PBR & Physical Scale (Calibrated studio PBR sphere + micro-wear + softbox)
    term_style_photoreal: `
      float mapPR(vec3 p) {
        float fl = p.y + 0.52;
        float sp = sdSphere(p - vec3(0.0, 0.0, 0.0), 0.52);
        return min(fl, sp);
      }
      vec3 normPR(vec3 p) {
        vec2 e = vec2(0.0015, 0.0);
        return normalize(vec3(
          mapPR(p + e.xyy) - mapPR(p - e.xyy),
          mapPR(p + e.yxy) - mapPR(p - e.yxy),
          mapPR(p + e.yyx) - mapPR(p - e.yyx)
        ));
      }
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 ro = vec3(0.0, 0.22, 1.75);
        vec3 rd = normalize(vec3(p, -1.45));
        float t = 0.0;
        for (int i = 0; i < 64; i++) {
          float d = mapPR(ro + rd * t);
          if (d < 0.001 || t > 8.0) break;
          t += d;
        }
        vec3 col = mix(vec3(0.08, 0.09, 0.11), vec3(0.18, 0.20, 0.23), smoothstep(-0.3, 0.6, p.y));
        if (t < 8.0) {
          vec3 pos = ro + rd * t;
          vec3 n = normPR(pos);
          bool isSphere = (pos.y > -0.515);
          // Micro-roughness wear + subtle normal grain
          float micro = fbm(pos.xz * 12.0 + pos.xy * 8.0);
          float scratch = smoothstep(0.68, 0.85, fbm(vec2(pos.x * 28.0, pos.y * 5.0)));
          vec3 l1 = normalize(vec3(0.55, 0.82, 0.45));
          vec3 l2 = normalize(vec3(-0.75, 0.35, -0.45));
          vec3 v = -rd;
          vec3 h1 = normalize(l1 + v);
          float fres = pow(1.0 - max(dot(n, v), 0.0), 5.0);
          if (isSphere) {
            // Calibrated dielectric/metal dark slate-titanium (never pure #000/#fff)
            vec3 alb = mix(vec3(0.14, 0.16, 0.18), vec3(0.26, 0.25, 0.23), micro * 0.7);
            float rough = mix(0.24, 0.52, micro) - scratch * 0.12;
            float spec = pow(max(dot(n, h1), 0.0), mix(90.0, 18.0, rough)) * (1.2 - rough);
            // Overhead softbox reflection
            vec3 refl = reflect(rd, n);
            float softbox = smoothstep(0.55, 0.72, refl.y) * smoothstep(0.45, 0.15, abs(refl.x));
            float diff = max(dot(n, l1), 0.0) * 0.85 + max(dot(n, l2), 0.0) * 0.22;
            col = alb * (diff + 0.16) + vec3(1.05, 0.98, 0.90) * (spec + softbox * 0.65);
            col += vec3(0.45, 0.62, 0.78) * fres * 0.48;
          } else {
            // Scratched concrete floor with grounded contact shadow
            float ao = smoothstep(0.18, 0.88, length(pos.xz));
            vec3 flAlb = mix(vec3(0.16, 0.17, 0.18), vec3(0.24, 0.24, 0.23), micro);
            float diff = max(dot(n, l1), 0.0) * 0.75 + 0.2;
            col = flAlb * diff * (0.28 + 0.72 * ao);
          }
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 2. Pixel Art, HD-2D & Integer Scaling (Quantized 64x64 pixel landscape + Bayer dither + warm lantern)
    term_style_pixel: `
      float bayer4(vec2 px) {
        vec2 m = mod(floor(px), 4.0);
        int x = int(m.x);
        int y = int(m.y);
        int idx = y * 4 + x;
        if (idx == 0) return 0.0 / 16.0;  if (idx == 1) return 8.0 / 16.0;  if (idx == 2) return 2.0 / 16.0;  if (idx == 3) return 10.0 / 16.0;
        if (idx == 4) return 12.0 / 16.0; if (idx == 5) return 4.0 / 16.0;  if (idx == 6) return 14.0 / 16.0; if (idx == 7) return 6.0 / 16.0;
        if (idx == 8) return 3.0 / 16.0;  if (idx == 9) return 11.0 / 16.0; if (idx == 10) return 1.0 / 16.0; if (idx == 11) return 9.0 / 16.0;
        if (idx == 12) return 15.0 / 16.0;if (idx == 13) return 7.0 / 16.0; if (idx == 14) return 13.0 / 16.0;return 5.0 / 16.0;
      }
      void main() {
        vec2 grid = vec2(64.0, 64.0);
        vec2 px = floor(vUv * grid);
        vec2 uv = (px + 0.5) / grid;
        float b = bayer4(px) - 0.5;

        // Quantized sunset sky with ordered Bayer dithering
        float skyT = clamp(uv.y * 1.15 + b * 0.12, 0.0, 1.0);
        vec3 col = vec3(0.95, 0.64, 0.30);
        if (skyT > 0.38) col = vec3(0.76, 0.34, 0.36);
        if (skyT > 0.62) col = vec3(0.32, 0.20, 0.38);
        if (skyT > 0.82) col = vec3(0.11, 0.11, 0.24);

        // Crisp pixel sun disk
        float sunD = length(uv - vec2(0.54, 0.58));
        if (sunD < 0.145) col = vec3(1.0, 0.88, 0.52);

        // Layered hue-shifted pixel mountain ridges
        float m1 = 0.40 + 0.13 * sin(uv.x * 7.5 + 0.6) + 0.06 * sin(uv.x * 19.0);
        float m2 = 0.27 + 0.09 * sin(uv.x * 11.0 + 2.2) + 0.04 * cos(uv.x * 23.0);
        if (uv.y < m1) col = vec3(0.19, 0.15, 0.28);
        if (uv.y < m2) col = vec3(0.08, 0.14, 0.18);

        // Foreground silhouette tower + glowing HD-2D warm lantern pixels
        if (uv.x > 0.22 && uv.x < 0.34 && uv.y < 0.54) col = vec3(0.06, 0.08, 0.12);
        if (uv.x > 0.20 && uv.x < 0.36 && uv.y >= 0.54 && uv.y < 0.60) col = vec3(0.09, 0.12, 0.16);
        vec2 lPos = vec2(0.28, 0.50);
        float lD = length(uv - lPos);
        if (lD < 0.16) col = mix(col, vec3(1.0, 0.78, 0.30), smoothstep(0.16, 0.03, lD) * 0.55);
        if (abs(uv.x - lPos.x) < 0.025 && abs(uv.y - lPos.y) < 0.03) col = vec3(1.0, 0.95, 0.68);

        // Subtle reflective water band at bottom
        if (uv.y < 0.15) {
          float wRipple = step(0.45, fract(uv.x * 9.0 + floor(uv.y * 42.0) * 0.37));
          col = mix(vec3(0.07, 0.12, 0.20), vec3(0.95, 0.64, 0.34), wRipple * 0.35 * smoothstep(0.32, 0.0, abs(uv.x - 0.54)));
        }
        gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }
    `,

    // 3. Retro PS1 / N64 Low-Poly & CRT Aesthetics (Low-res faceted crystal + Bayer dither + fog + scanlines)
    term_style_ps1: `
      float bayerPS1(vec2 px) {
        vec2 m = mod(floor(px), 4.0);
        int idx = int(m.y) * 4 + int(m.x);
        if (idx == 0) return 0.0/16.0;  if (idx == 1) return 8.0/16.0;  if (idx == 2) return 2.0/16.0;  if (idx == 3) return 10.0/16.0;
        if (idx == 4) return 12.0/16.0; if (idx == 5) return 4.0/16.0;  if (idx == 6) return 14.0/16.0; if (idx == 7) return 6.0/16.0;
        if (idx == 8) return 3.0/16.0;  if (idx == 9) return 11.0/16.0; if (idx == 10) return 1.0/16.0; if (idx == 11) return 9.0/16.0;
        if (idx == 12) return 15.0/16.0;if (idx == 13) return 7.0/16.0; if (idx == 14) return 13.0/16.0;return 5.0/16.0;
      }
      float mapPS1(vec3 p) {
        float fl = p.y + 0.55;
        vec3 q = p - vec3(0.0, 0.08, 0.0);
        q.xz = rot2(0.55) * q.xz;
        float oct = (abs(q.x) + abs(q.y * 0.65) + abs(q.z) - 0.56) * 0.577;
        return min(fl, oct);
      }
      vec3 normPS1(vec3 p) {
        vec2 e = vec2(0.004, 0.0);
        return normalize(vec3(
          mapPS1(p + e.xyy) - mapPS1(p - e.xyy),
          mapPS1(p + e.yxy) - mapPS1(p - e.yxy),
          mapPS1(p + e.yyx) - mapPS1(p - e.yyx)
        ));
      }
      void main() {
        // Low-res 96x96 PS1 internal framebuffer
        vec2 resPS = vec2(96.0, 96.0);
        vec2 px = floor(vUv * resPS);
        vec2 uv = (px + 0.5) / resPS;
        vec2 p = uv - 0.5;
        vec3 ro = vec3(0.0, 0.25, 1.9);
        vec3 rd = normalize(vec3(p, -1.2));
        float t = 0.0;
        for (int i = 0; i < 48; i++) {
          float d = mapPS1(ro + rd * t);
          if (d < 0.004 || t > 6.5) break;
          t += d;
        }
        vec3 fogCol = vec3(0.08, 0.18, 0.19);
        vec3 col = fogCol;
        if (t < 6.5) {
          vec3 pos = ro + rd * t;
          vec3 n = normPS1(pos);
          vec3 l = normalize(vec3(0.6, 0.85, 0.5));
          float diff = max(dot(n, l), 0.0);
          if (pos.y > -0.54) {
            col = vec3(0.18, 0.78, 0.58) * (0.28 + 0.9 * diff) + vec3(0.55, 0.95, 0.82) * pow(diff, 6.0) * 0.45;
          } else {
            float chk = mod(floor(pos.x * 2.4) + floor(pos.z * 2.4), 2.0);
            col = mix(vec3(0.13, 0.16, 0.18), vec3(0.24, 0.28, 0.30), chk) * (0.35 + 0.65 * diff);
          }
          float fog = smoothstep(1.4, 5.4, t);
          col = mix(col, fogCol, fog);
        }
        // 5-bit color quantization + ordered 4x4 Bayer dithering
        float dither = (bayerPS1(px) - 0.5) / 14.0;
        col = floor(clamp(col + dither, 0.0, 1.0) * 14.0 + 0.5) / 14.0;
        // Subtle CRT horizontal phosphor scanlines at native screen res
        float scan = 0.90 + 0.10 * sin(gl_FragCoord.y * 1.85);
        col *= scan;
        gl_FragColor = vec4(col, 1.0);
      }
    `,

    // 4. Voxel, Comic-Ink & High-Contrast Noir (Split showcase: Sunlit Voxel blocks left | Comic Halftone Ink right)
    term_style_voxel_ink: `
      float mapVox(vec3 p) {
        float fl = p.y + 0.50;
        vec3 q = p;
        q.xz = rot2(0.62) * q.xz;
        float b1 = sdBox(q - vec3(0.0, -0.22, 0.0), vec3(0.42, 0.28, 0.42));
        float b2 = sdBox(q - vec3(-0.08, 0.18, -0.06), vec3(0.24, 0.20, 0.24));
        float b3 = sdBox(q - vec3(0.20, 0.04, 0.18), vec3(0.14, 0.14, 0.14));
        return min(fl, min(b1, min(b2, b3)));
      }
      vec3 normVox(vec3 p) {
        vec2 e = vec2(0.002, 0.0);
        return normalize(vec3(
          mapVox(p + e.xyy) - mapVox(p - e.xyy),
          mapVox(p + e.yxy) - mapVox(p - e.yxy),
          mapVox(p + e.yyx) - mapVox(p - e.yyx)
        ));
      }
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 ro = vec3(0.0, 0.52, 1.85);
        vec3 rd = normalize(vec3(p.x, p.y - 0.22, -1.35));
        float t = 0.0;
        for (int i = 0; i < 64; i++) {
          float d = mapVox(ro + rd * t);
          if (d < 0.0015 || t > 7.5) break;
          t += d;
        }
        vec3 l = normalize(vec3(0.65, 0.88, 0.42));
        vec3 col = mix(vec3(0.10, 0.16, 0.18), vec3(0.18, 0.28, 0.30), smoothstep(-0.4, 0.5, p.y));
        float shade = 0.5;
        float edge = 0.0;
        if (t < 7.5) {
          vec3 pos = ro + rd * t;
          vec3 n = normVox(pos);
          shade = max(dot(n, l), 0.0);
          float ao = smoothstep(-0.50, -0.30, pos.y) * 0.35 + 0.65;
          // Left half: Warm sunlit Voxel Diorama
          vec3 voxCol = (pos.y > -0.49)
            ? mix(vec3(0.22, 0.72, 0.56), vec3(0.96, 0.74, 0.32), step(0.0, pos.y))
            : vec3(0.22, 0.26, 0.29);
          col = voxCol * (0.28 + 0.85 * shade) * ao;
          // Approximate normal/crevice edge factor for right-half Comic-Ink mode
          vec3 n2 = normVox(pos + vec3(0.018, 0.018, 0.0));
          edge = smoothstep(0.18, 0.45, length(n - n2));
        }

        // Right half: Graphic Comic-Ink Noir + Ben-Day Halftone shadow dots!
        if (uv.x > 0.5) {
          vec2 hp = rot2(0.52) * (gl_FragCoord.xy / 7.5);
          float dotD = length(fract(hp) - 0.5);
          float halftone = step(0.30, dotD);
          vec3 inkCol = vec3(0.95, 0.93, 0.87);
          if (shade < 0.52) inkCol = mix(vec3(0.11, 0.12, 0.14), vec3(0.86, 0.84, 0.78), halftone);
          if (shade < 0.20 || t >= 7.5) inkCol = vec3(0.07, 0.08, 0.10);
          inkCol = mix(inkCol, vec3(0.03, 0.03, 0.04), edge);
          col = inkCol;
        }
        // Clean gold split divider
        col = mix(col, vec3(0.95, 0.76, 0.32), smoothstep(0.005, 0.0, abs(uv.x - 0.5)));
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // GAME GENRES & CORE ARCHETYPES
    // ------------------------------------------------------------------
    // 5. FPS Viewmodels & Gunplay (Tactical optic reticle, dynamic bloom crosshair & firing range depth)
    term_genre_fps: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Moody tactical firing-range backdrop with perspective floor
        vec3 col = mix(vec3(0.03, 0.05, 0.07), vec3(0.08, 0.12, 0.15), smoothstep(-0.4, 0.5, p.y));
        if (p.y < -0.05) {
          float z = 0.24 / (-p.y - 0.02);
          float g = smoothstep(0.05, 0.0, abs(fract(p.x * z * 1.4) - 0.5)) + smoothstep(0.05, 0.0, abs(fract(z * 1.4) - 0.5));
          col += vec3(0.12, 0.28, 0.32) * g * exp(-z * 0.32) * 0.45;
        }
        // Subtle distant target silhouette at center
        float tgt = smoothstep(0.07, 0.06, length(p - vec2(0.0, 0.02)));
        col = mix(col, vec3(0.14, 0.18, 0.22), tgt * 0.8);

        // Tactical optic outer housing ring + lens glass tint
        float r = length(p);
        col = mix(col, vec3(0.015, 0.02, 0.025), smoothstep(0.36, 0.42, r) * 0.82);
        col += vec3(0.22, 0.88, 0.72) * exp(-abs(r - 0.36) * 85.0) * 0.85;

        // Crisp dynamic crosshair segments + range elevation ticks
        float hBar = step(0.055, abs(p.x)) * step(abs(p.x), 0.19) * smoothstep(0.007, 0.002, abs(p.y));
        float vBar = step(0.055, abs(p.y)) * step(abs(p.y), 0.19) * smoothstep(0.007, 0.002, abs(p.x));
        col += vec3(0.28, 0.98, 0.72) * (hBar + vBar) * 1.15;

        // Glowing amber confirmed Hitmarker X at center!
        vec2 dp = abs(rot2(0.785398) * p);
        float hitX = step(0.022, dp.x) * step(dp.x, 0.068) * smoothstep(0.008, 0.002, dp.y)
                   + step(0.022, dp.y) * step(dp.y, 0.068) * smoothstep(0.008, 0.002, dp.x);
        col += vec3(1.15, 0.72, 0.22) * hitX * 1.25;
        col += vec3(1.10, 0.35, 0.26) * exp(-r * 65.0) * 1.4;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 6. Horror Lighting, Audio Dread & Pacing (Pitch-black corridor pierced by narrow volumetric flashlight & silhouette)
    term_genre_horror: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Near-pitch-black damp corridor background
        vec3 col = vec3(0.008, 0.010, 0.013);

        // Perspective corridor wall ribs receding into darkness
        float wallX = abs(p.x);
        float z = 0.28 / max(max(wallX, abs(p.y)), 0.05);
        float ribs = smoothstep(0.10, 0.0, abs(fract(z * 1.3) - 0.5));
        float damp = fbm(p * 6.5 + vec2(z * 0.4, 0.0));

        // Flashlight beam cone off-center slightly (trembling hand feel!)
        vec2 beamC = vec2(0.04, 0.02);
        float bd = length(p - beamC);
        // Realistic flashlight cookie: bright hot inner spot + subtle ring + soft outer spill
        float hot = exp(-bd * bd * 48.0);
        float ring = exp(-abs(bd - 0.24) * 28.0) * 0.42;
        float spill = smoothstep(0.36, 0.02, bd) * 0.55;
        float dust = smoothstep(0.55, 0.88, fbm(p * 11.0 + vec2(1.4, -2.1))) * spill;
        float beam = hot * 1.35 + ring + spill + dust * 0.55;

        vec3 wallCol = mix(vec3(0.16, 0.18, 0.17), vec3(0.32, 0.29, 0.24), damp) * (0.65 + 0.35 * ribs);
        col += wallCol * vec3(1.05, 0.90, 0.68) * beam * smoothstep(5.5, 0.5, z);

        // Eerie dark looming silhouette near the edge of the flashlight cone!
        vec2 sP = p - vec2(0.11, -0.06);
        float body = smoothstep(0.065, 0.045, length(vec2(sP.x * 1.35, (sP.y + 0.08) * 0.55)));
        float head = smoothstep(0.036, 0.026, length(sP - vec2(0.0, 0.095)));
        float sil = max(body, head);
        col = mix(col, vec3(0.012, 0.014, 0.018), sil * 0.92);
        // Subtle eerie cold rim highlight along the silhouette edge
        float silEdge = smoothstep(0.042, 0.032, length(sP - vec2(0.0, 0.095))) - head;
        col += vec3(0.55, 0.72, 0.80) * max(silEdge, 0.0) * 0.85;

        // Extra heavy moody horror vignette + film grain
        col *= smoothstep(0.72, 0.14, length(p));
        col += (hash12(uv * uRes) - 0.5) * 0.035;
        gl_FragColor = vec4(pow(clamp(aces(col), 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
      }
    `,

    // 7. Action-RPG / Souls-Like Combat & Readability (Golden boss telegraph sweep + glowing emerald parry timing ring)
    term_genre_arpg: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Dark weathered stone arena perspective plane
        vec3 col = mix(vec3(0.03, 0.032, 0.04), vec3(0.08, 0.075, 0.09), smoothstep(-0.5, 0.5, p.y));
        vec2 fp = vec2(p.x, p.y * 1.65 + 0.10);
        float stone = fbm(fp * 7.0);
        col += vec3(0.07, 0.065, 0.06) * stone;

        // Luminous Golden Boss Telegraph Sweep Arc (Startup -> Active cone)
        float r = length(fp);
        float ang = atan(fp.y, fp.x);
        float inArc = smoothstep(-0.95, -0.82, ang) * smoothstep(0.68, 0.55, ang);
        float band = smoothstep(0.14, 0.16, r) * smoothstep(0.42, 0.39, r) * inArc;
        float arcRim = exp(-abs(r - 0.40) * 75.0) * inArc;
        col += vec3(0.95, 0.52, 0.16) * band * 0.55;
        col += vec3(1.15, 0.78, 0.24) * arcRim * 1.35;

        // Crisp Emerald Parry-Window Timing Ring at player intersection point
        vec2 parryP = fp - vec2(0.18, -0.05);
        float pr = length(parryP);
        col += vec3(0.22, 0.98, 0.68) * exp(-abs(pr - 0.115) * 85.0) * 1.45;
        col += vec3(0.45, 1.0, 0.78) * exp(-pr * 26.0) * 0.75;

        // Boss origin node (crimson ember)
        col += vec3(1.05, 0.28, 0.22) * exp(-r * 16.0) * 1.1;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 8. Survival, Sandbox & Roguelite Loops (Procedural hexagonal biome chunks + golden seeded nodes + fog-of-war)
    term_genre_roguelite: `
      float hexDist(vec2 p) {
        p = abs(p);
        return max(dot(p, normalize(vec2(1.0, 1.73205))), p.x);
      }
      vec4 hexCoords(vec2 uv) {
        vec2 r = vec2(1.0, 1.73205);
        vec2 h = r * 0.5;
        vec2 a = mod(uv, r) - h;
        vec2 b = mod(uv - h, r) - h;
        vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
        vec2 id = uv - gv;
        return vec4(gv, id);
      }
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec4 hc = hexCoords(p * 6.5);
        float d = hexDist(hc.xy);
        float seedVal = hash12(floor(hc.zw * 2.0 + 17.3));

        // Deterministic seeded biomes: emerald forest, amber desert, deep slate water
        vec3 biome = (seedVal < 0.30) ? vec3(0.08, 0.22, 0.30)
                   : (seedVal < 0.72) ? vec3(0.12, 0.38, 0.26)
                                      : vec3(0.42, 0.30, 0.14);
        float border = smoothstep(0.48, 0.44, d);
        vec3 col = mix(vec3(0.04, 0.07, 0.08), biome, border);

        // Fog-of-war perimeter fading outer unstreamed chunks smoothly
        float vis = smoothstep(0.46, 0.16, length(p));
        col = mix(vec3(0.025, 0.038, 0.045), col, 0.22 + 0.78 * vis);

        // Glowing golden seeded run/dungeon nodes along the central path
        float n1 = length(p - vec2(-0.20, -0.14));
        float n2 = length(p - vec2( 0.00,  0.02));
        float n3 = length(p - vec2( 0.20,  0.14));
        float nodes = exp(-n1 * 28.0) + exp(-n2 * 24.0) + exp(-n3 * 28.0);
        col += vec3(1.0, 0.80, 0.30) * nodes * 1.15;

        // Luminous route line connecting seeded nodes
        vec2 ba1 = vec2(0.20, 0.16);
        float l1 = length((p - vec2(-0.20, -0.14)) - ba1 * clamp(dot(p - vec2(-0.20, -0.14), ba1) / dot(ba1, ba1), 0.0, 1.0));
        vec2 ba2 = vec2(0.20, 0.12);
        float l2 = length((p - vec2(0.00, 0.02)) - ba2 * clamp(dot(p - vec2(0.00, 0.02), ba2) / dot(ba2, ba2), 0.0, 1.0));
        col += vec3(0.32, 0.96, 0.74) * exp(-min(l1, l2) * 75.0) * 1.0;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 9. Battle Royale (BR) & Shrinking-Zone Pacing (Topographic radar + violet-cyan storm wall + golden final safe circle)
    term_genre_br: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.035, 0.055), vec3(0.06, 0.08, 0.12), smoothstep(-0.5, 0.5, p.y));
        // Topographical island contour lines
        float elev = fbm(p * 3.8 + vec2(2.1, -1.4));
        float contour = smoothstep(0.07, 0.0, abs(fract(elev * 8.0) - 0.5));
        col += vec3(0.14, 0.30, 0.36) * contour * 0.45;

        // Outer Closing Storm Wall (Electric Violet-Cyan)
        float rOuter = length(p);
        float inStorm = smoothstep(0.34, 0.38, rOuter);
        col = mix(col, vec3(0.32, 0.10, 0.46), inStorm * 0.58);
        col += vec3(0.64, 0.36, 1.05) * exp(-abs(rOuter - 0.35) * 65.0) * 1.35;

        // Mid phase ring (Cyan dashed feel)
        float rMid = length(p - vec2(0.06, 0.05));
        col += vec3(0.26, 0.88, 0.96) * exp(-abs(rMid - 0.21) * 75.0) * 0.85;

        // Final Telegraphed Safe Circle (Bright Gold!)
        float rSafe = length(p - vec2(0.10, 0.07));
        col += vec3(1.05, 0.78, 0.24) * exp(-abs(rSafe - 0.095) * 80.0) * 1.4;
        col += vec3(0.95, 0.72, 0.22) * smoothstep(0.095, 0.01, rSafe) * 0.22;

        // Converging squad pings
        col += vec3(0.28, 0.98, 0.68) * exp(-length(p - vec2(-0.18, -0.14)) * 45.0) * 1.2;
        col += vec3(1.0, 0.34, 0.32) * exp(-length(p - vec2( 0.22, -0.10)) * 45.0) * 1.2;
        col += vec3(0.36, 0.82, 1.0) * exp(-length(p - vec2(-0.10,  0.20)) * 45.0) * 1.2;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 10. Open-World Streaming, Landmarks & Exploration (Layered misty mountain ridges + glowing distant landmark spire)
    term_genre_openworld: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Golden-teal atmospheric sky gradient
        vec3 col = mix(vec3(0.88, 0.64, 0.38), vec3(0.10, 0.24, 0.36), smoothstep(-0.08, 0.52, p.y));
        // Soft horizon sun glow behind the distant landmark spire
        vec2 spireTop = vec2(0.08, 0.22);
        col += vec3(1.15, 0.84, 0.42) * exp(-length(p - spireTop) * 4.5) * 0.85;

        // Far misty mountain ridge + towering hero Landmark Spire ("Triangle of Interest")
        float rFar = 0.04 + 0.10 * fbm(vec2(p.x * 3.5 + 1.2, 2.0));
        // Spire silhouette rising proudly on the ridge
        float spire = smoothstep(0.028, 0.008, abs(p.x - 0.08) + max(0.0, p.y - 0.02) * 0.14) * step(p.y, 0.24) * step(-0.02, p.y);
        if (p.y < rFar || spire > 0.5) col = mix(vec3(0.16, 0.27, 0.34), vec3(0.45, 0.48, 0.50), 0.35);
        // Glowing beacon crystal atop landmark
        col += vec3(1.25, 0.88, 0.34) * exp(-length(p - spireTop) * 32.0) * 1.4;

        // Mid atmospheric valley ridge
        float rMid = -0.07 + 0.09 * fbm(vec2(p.x * 5.2 + 4.4, 1.0));
        if (p.y < rMid) col = mix(vec3(0.08, 0.20, 0.22), vec3(0.22, 0.34, 0.34), smoothstep(-0.35, rMid, p.y));

        // Foreground dark ridge + subtle winding golden sunlit path leading toward the spire
        float rNear = -0.22 + 0.06 * sin(p.x * 6.0 + 0.8);
        if (p.y < rNear) {
          col = vec3(0.045, 0.10, 0.09);
          float pathX = 0.08 + (p.y + 0.22) * -0.45 + sin(p.y * 14.0) * 0.03;
          float road = smoothstep(0.045, 0.008, abs(p.x - pathX));
          col = mix(col, vec3(0.42, 0.34, 0.20), road * 0.7);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 11. Classic, Narrative & Turn-Based RPG Systems (Glowing branching dialogue/quest graph + tactical turn-order bar)
    term_genre_classic_rpg: `
      float segRpg(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h);
      }
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.03, 0.04, 0.065), vec3(0.07, 0.09, 0.14), smoothstep(-0.5, 0.5, p.y));

        // Branching Dialogue & Quest-Flag Graph (top 2/3)
        vec2 root = vec2(-0.30, 0.14);
        vec2 b1 = vec2(-0.02, 0.27);
        vec2 b2 = vec2(-0.02, 0.02);
        vec2 c1 = vec2( 0.28, 0.32);
        vec2 c2 = vec2( 0.28, 0.16);
        vec2 c3 = vec2( 0.28, -0.02);

        float e = min(min(segRpg(p, root, b1), segRpg(p, root, b2)),
                  min(min(segRpg(p, b1, c1), segRpg(p, b1, c2)), segRpg(p, b2, c3)));
        col += vec3(0.95, 0.74, 0.26) * exp(-e * 72.0) * 1.1;

        vec2 nodes[6];
        nodes[0] = root; nodes[1] = b1; nodes[2] = b2; nodes[3] = c1; nodes[4] = c2; nodes[5] = c3;
        for (int i = 0; i < 6; i++) {
          float nd = length(p - nodes[i]);
          vec3 nc = (i == 0 || i == 1 || i == 3) ? vec3(0.98, 0.78, 0.30) : vec3(0.26, 0.82, 0.76);
          col = mix(col, nc, smoothstep(0.044, 0.034, nd));
          col += nc * exp(-nd * 26.0) * 0.45;
        }

        // Bottom Tactical Turn-Order Initiative Bar with 4 color-coded party/enemy slots
        vec2 barD = abs(p - vec2(0.0, -0.26)) - vec2(0.38, 0.075);
        float barS = length(max(barD, 0.0)) + min(max(barD.x, barD.y), 0.0);
        col = mix(col, vec3(0.06, 0.09, 0.13), smoothstep(0.008, -0.008, barS) * 0.92);
        col += vec3(0.32, 0.78, 0.88) * exp(-abs(barS) * 90.0) * 0.8;

        for (int j = 0; j < 4; j++) {
          vec2 sp = vec2(-0.26 + float(j) * 0.175, -0.26);
          float sd = length(p - sp);
          vec3 tc = (j == 0) ? vec3(0.24, 0.94, 0.62)
                  : (j == 1) ? vec3(0.98, 0.34, 0.32)
                  : (j == 2) ? vec3(0.34, 0.76, 1.0)
                             : vec3(0.96, 0.74, 0.26);
          col = mix(col, tc, smoothstep(0.046, 0.036, sd));
          if (j == 0) col += tc * exp(-abs(sd - 0.056) * 80.0) * 1.1; // Active turn ring!
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 12. Platformers, Metroidvanias & Movement-First Games (Asymmetric parabolic jump arc + apex hang + stepped platforms)
    term_genre_platformer: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.042, 0.055), vec3(0.06, 0.11, 0.14), smoothstep(-0.5, 0.5, p.y));
        // Subtle tile grid
        float g = smoothstep(0.014, 0.0, abs(fract(p.x * 10.0) - 0.5)) + smoothstep(0.014, 0.0, abs(fract(p.y * 10.0) - 0.5));
        col += vec3(0.10, 0.22, 0.26) * g * 0.22;

        // Three stepped platform ledges
        vec2 plat1 = abs(p - vec2(-0.30, -0.24)) - vec2(0.14, 0.035);
        vec2 plat2 = abs(p - vec2( 0.02, -0.08)) - vec2(0.10, 0.030);
        vec2 plat3 = abs(p - vec2( 0.31, -0.22)) - vec2(0.14, 0.035);
        float p1 = length(max(plat1, 0.0)) + min(max(plat1.x, plat1.y), 0.0);
        float p2 = length(max(plat2, 0.0)) + min(max(plat2.x, plat2.y), 0.0);
        float p3 = length(max(plat3, 0.0)) + min(max(plat3.x, plat3.y), 0.0);
        float plats = min(p1, min(p2, p3));
        col = mix(col, vec3(0.14, 0.28, 0.26), smoothstep(0.006, -0.006, plats));
        col += vec3(0.32, 0.88, 0.72) * exp(-abs(plats) * 90.0) * 0.85;

        // Asymmetric parabolic jump trajectory (smooth rise -> golden apex hang -> steeper 1.8x fall!)
        float t = clamp((p.x + 0.28) / 0.58, 0.0, 1.0);
        float rise = 4.0 * t * (1.0 - t);
        float asym = mix(rise, pow(max(rise, 0.0), 0.72), smoothstep(0.35, 0.85, t));
        float arcY = -0.20 + 0.44 * asym;
        float arcD = abs(p.y - arcY);
        float inSpan = step(-0.28, p.x) * step(p.x, 0.30);
        vec3 arcCol = mix(vec3(0.24, 0.96, 0.66), vec3(1.0, 0.72, 0.24), smoothstep(0.35, 0.85, t));
        col += arcCol * exp(-arcD * 75.0) * inSpan * 1.35;

        // Apex hang-time highlight dot + takeoff/landing markers
        col += vec3(1.05, 0.88, 0.38) * exp(-length(p - vec2(0.01, 0.24)) * 30.0) * 1.3;
        col += vec3(0.28, 0.98, 0.72) * exp(-length(p - vec2(-0.28, -0.20)) * 36.0) * 1.1;
        col += vec3(1.0, 0.52, 0.26) * exp(-length(p - vec2( 0.30, -0.18)) * 36.0) * 1.1;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 13. Weapon Design, Archetypes & Combat Feel (Luminous blade silhouette + sweeping golden kinetic arc + triad rings)
    term_combat_weapons: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.032, 0.042), vec3(0.075, 0.085, 0.105), smoothstep(-0.5, 0.5, p.y));

        // Balanced Speed / Range / Impact tactical triad rings
        float r = length(p);
        col += vec3(0.22, 0.72, 0.58) * exp(-abs(r - 0.34) * 70.0) * 0.65;
        col += vec3(0.95, 0.72, 0.24) * exp(-abs(r - 0.22) * 75.0) * 0.55;

        // Sweeping golden kinetic weapon slash arc
        float ang = atan(p.y, p.x);
        float slashMask = smoothstep(-0.85, -0.45, ang) * smoothstep(1.35, 0.85, ang);
        float slashBand = smoothstep(0.18, 0.27, r) * smoothstep(0.35, 0.29, r) * slashMask;
        float slashRim = exp(-abs(r - 0.30) * 85.0) * slashMask;
        col += vec3(0.95, 0.54, 0.14) * slashBand * 0.65;
        col += vec3(1.18, 0.84, 0.28) * slashRim * 1.35;

        // Crisp diagonal greatsword silhouette (rotated +40 deg)
        vec2 bp = rot2(-0.72) * p;
        // Tapered steel blade + guard + hilt
        float bladeW = mix(0.036, 0.004, smoothstep(-0.10, 0.34, bp.y));
        float blade = smoothstep(bladeW + 0.004, bladeW - 0.002, abs(bp.x)) * step(-0.10, bp.y) * step(bp.y, 0.34);
        float guard = smoothstep(0.095, 0.090, abs(bp.x)) * smoothstep(0.018, 0.012, abs(bp.y + 0.11));
        float hilt  = smoothstep(0.016, 0.011, abs(bp.x)) * step(-0.27, bp.y) * step(bp.y, -0.11);
        float pomm  = smoothstep(0.030, 0.022, length(bp - vec2(0.0, -0.28)));

        float steelShade = 0.55 + 0.45 * smoothstep(-0.02, 0.02, bp.x);
        col = mix(col, vec3(0.72, 0.78, 0.84) * steelShade, blade);
        col += vec3(0.95, 0.98, 1.0) * smoothstep(0.006, 0.0, abs(bp.x)) * blade * 0.45; // crisp fuller ridge!
        col = mix(col, vec3(0.94, 0.72, 0.26), max(guard, pomm));
        col = mix(col, vec3(0.24, 0.18, 0.15), hilt);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 14. Fighting Games, Frame Data & Rollback Netcode (Green Hurtbox + Red Hitbox + Gold Pushbox + Frame Timeline)
    term_genre_fighting: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.035, 0.048), vec3(0.065, 0.09, 0.12), smoothstep(-0.5, 0.5, p.y));
        // Clean training-stage wall grid
        float g = smoothstep(0.014, 0.0, abs(fract(p.x * 10.0) - 0.5)) + smoothstep(0.014, 0.0, abs(fract(p.y * 10.0) - 0.5));
        col += vec3(0.10, 0.22, 0.28) * g * 0.26;
        // Training stage floor line
        col += vec3(0.32, 0.48, 0.58) * smoothstep(0.008, 0.0, abs(p.y + 0.16)) * 0.85;

        // Green Fighter Hurtbox (left)
        vec2 hbD = abs(p - vec2(-0.18, 0.06)) - vec2(0.10, 0.21);
        float hb = length(max(hbD, 0.0)) + min(max(hbD.x, hbD.y), 0.0);
        col = mix(col, vec3(0.10, 0.42, 0.24), smoothstep(0.005, -0.005, hb) * 0.48);
        col += vec3(0.24, 0.96, 0.56) * exp(-abs(hb) * 90.0) * 1.15;

        // Golden Central Pushbox (body separation core)
        vec2 pbD = abs(p - vec2(-0.18, 0.01)) - vec2(0.055, 0.16);
        float pb = length(max(pbD, 0.0)) + min(max(pbD.x, pbD.y), 0.0);
        col += vec3(0.98, 0.78, 0.26) * exp(-abs(pb) * 95.0) * 0.95;

        // Bright Crimson Active Attack Hitbox extending right!
        vec2 atkD = abs(p - vec2(0.07, 0.10)) - vec2(0.145, 0.065);
        float atk = length(max(atkD, 0.0)) + min(max(atkD.x, atkD.y), 0.0);
        col = mix(col, vec3(0.55, 0.10, 0.12), smoothstep(0.005, -0.005, atk) * 0.55);
        col += vec3(1.15, 0.26, 0.24) * exp(-abs(atk) * 85.0) * 1.35;

        // Defender Hurtbox (right, blue-teal)
        vec2 dfD = abs(p - vec2(0.24, 0.06)) - vec2(0.09, 0.21);
        float df = length(max(dfD, 0.0)) + min(max(dfD.x, dfD.y), 0.0);
        col = mix(col, vec3(0.10, 0.28, 0.44), smoothstep(0.005, -0.005, df) * 0.45);
        col += vec3(0.34, 0.78, 1.0) * exp(-abs(df) * 90.0) * 1.05;

        // Bottom 60Hz Frame-Data Timeline Bar (Startup=Emerald | Active=Crimson | Recovery=Amber)
        if (p.y > -0.36 && p.y < -0.25 && abs(p.x) < 0.39) {
          float tx = (p.x + 0.39) / 0.78;
          float seg = step(0.12, fract(tx * 16.0));
          vec3 fc = (tx < 0.32) ? vec3(0.22, 0.88, 0.56)
                  : (tx < 0.50) ? vec3(1.02, 0.28, 0.24)
                                : vec3(0.94, 0.68, 0.22);
          col = mix(vec3(0.04, 0.06, 0.08), fc, seg * 0.92);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 15. Flight, Space & Aerial Combat Games (HUD pitch ladder, golden predictive lead-pip, twin wingtip trails & speed streaks)
    term_genre_flight: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // High-altitude twilight sky-to-horizon gradient
        vec3 col = mix(vec3(0.03, 0.06, 0.12), vec3(0.14, 0.24, 0.36), smoothstep(-0.35, 0.15, p.y));
        col += vec3(0.88, 0.54, 0.26) * exp(-abs(p.y + 0.08) * 11.0) * 0.45;

        // Radial Mach speed-dust streaks around the perimeter
        float r = length(p);
        float ang = atan(p.y, p.x);
        float streaks = pow(hash12(vec2(floor(ang * 28.0), 3.1)), 5.0) * smoothstep(0.18, 0.48, r);
        col += vec3(0.65, 0.88, 1.0) * streaks * 0.55;

        // Twin glowing banked wingtip contrail arcs sweeping from bottom edges
        float trL = abs((p.x + 0.06) + pow(max(-p.y + 0.04, 0.0), 1.4) * 0.95);
        float trR = abs((p.x - 0.06) - pow(max(-p.y + 0.04, 0.0), 1.4) * 0.95);
        float below = smoothstep(0.06, -0.08, p.y);
        col += vec3(0.75, 0.94, 1.0) * (exp(-trL * 65.0) + exp(-trR * 65.0)) * below * 0.95;

        // Cockpit HUD Artificial Horizon & Pitch Ladder (Emerald)
        vec2 hp = rot2(0.18) * p; // slight dynamic banking roll!
        float hor = step(0.08, abs(hp.x)) * step(abs(hp.x), 0.34) * smoothstep(0.007, 0.002, abs(hp.y));
        float r1  = step(0.09, abs(hp.x)) * step(abs(hp.x), 0.20) * smoothstep(0.006, 0.002, abs(abs(hp.y) - 0.14));
        float r2  = step(0.09, abs(hp.x)) * step(abs(hp.x), 0.16) * smoothstep(0.006, 0.002, abs(abs(hp.y) - 0.26));
        col += vec3(0.24, 0.96, 0.66) * (hor + r1 + r2) * 1.1;

        // Golden Predictive Target Lead-Pip Circle + Intercept Line
        vec2 enemy = vec2(0.15, 0.14);
        vec2 lead  = vec2(0.04, 0.18);
        vec2 ba = lead - enemy;
        float seg = length((p - enemy) - ba * clamp(dot(p - enemy, ba) / dot(ba, ba), 0.0, 1.0));
        col += vec3(0.95, 0.72, 0.26) * exp(-seg * 85.0) * 0.75;
        col += vec3(1.05, 0.34, 0.28) * exp(-abs(length(p - enemy) - 0.032) * 90.0) * 1.25;
        col += vec3(1.12, 0.84, 0.26) * exp(-abs(length(p - lead) - 0.052) * 85.0) * 1.4;
        col += vec3(1.15, 0.92, 0.45) * exp(-length(p - lead) * 60.0) * 1.1;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 16. Superhero Traversal & Power Fantasy (Dusk city skyline + sweeping cyan-gold pendulum arc + landing shockwave)
    term_genre_superhero: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Dramatic dusk superhero skyline gradient
        vec3 col = mix(vec3(0.86, 0.42, 0.24), vec3(0.06, 0.12, 0.24), smoothstep(-0.22, 0.44, p.y));
        col += vec3(1.05, 0.66, 0.32) * exp(-length(p - vec2(0.0, -0.10)) * 3.2) * 0.55;

        // Procedural metropolitan skyscraper silhouettes with tiny warm window lights
        float bIdx = floor((p.x + 0.6) * 9.5);
        float bH = -0.16 + 0.38 * hash12(vec2(bIdx, 7.4));
        if (abs(p.x) > 0.20) bH += 0.14; // Tall framing skyscrapers on left & right!
        if (p.y < bH) {
          col = vec3(0.025, 0.038, 0.062);
          // Warm lit skyscraper windows
          vec2 wGrid = fract(vec2(p.x * 54.0, p.y * 42.0));
          float winOn = step(0.68, hash12(floor(vec2(p.x * 54.0, p.y * 42.0))));
          float winBox = step(0.28, wGrid.x) * step(wGrid.x, 0.72) * step(0.30, wGrid.y) * step(wGrid.y, 0.75);
          col += vec3(0.95, 0.76, 0.36) * winOn * winBox * 0.55;
        }

        // Pendulum web/grapple tether line anchored to top-right skyscraper corner
        vec2 anchor = vec2(0.28, 0.34);
        vec2 heroPos = vec2(0.06, -0.04);
        vec2 tb = heroPos - anchor;
        float tether = length((p - anchor) - tb * clamp(dot(p - anchor, tb) / dot(tb, tb), 0.0, 1.0));
        col += vec3(0.82, 0.96, 1.0) * exp(-tether * 95.0) * 1.1;

        // Sweeping Cyan-to-Gold Momentum Pendulum Swing Arc soaring across skyline!
        float swingR = length(p - vec2(0.06, 0.36));
        float swingAng = atan(p.y - 0.36, p.x - 0.06);
        float inSwing = smoothstep(-2.45, -2.15, swingAng) * smoothstep(-0.68, -0.95, swingAng);
        vec3 swingCol = mix(vec3(0.24, 0.92, 1.0), vec3(1.12, 0.78, 0.24), smoothstep(-2.3, -0.8, swingAng));
        col += swingCol * exp(-abs(swingR - 0.40) * 72.0) * inSwing * 1.45;
        // Luminous hero momentum core
        col += vec3(1.15, 0.92, 0.42) * exp(-length(p - heroPos) * 26.0) * 1.3;

        // Ground-slam superhero landing shockwave ring at bottom center
        vec2 slamP = vec2((p.x + 0.02) * 0.9, (p.y + 0.34) * 3.4);
        col += vec3(1.05, 0.58, 0.22) * exp(-abs(length(slamP) - 0.24) * 52.0) * 1.15;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 17. Racing & Arcade/Sim Vehicle Physics (Sweeping nocturnal apex + dual drift trails + golden racing line + speed streaks)
    term_genre_racing: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.032, 0.055), vec3(0.08, 0.06, 0.14), smoothstep(-0.1, 0.5, p.y));
        // Distant twilight horizon glow
        col += vec3(0.95, 0.42, 0.26) * exp(-abs(p.y - 0.14) * 14.0) * 0.45;

        // Perspective curved asphalt highway below horizon (p.y < 0.14)
        if (p.y < 0.14) {
          float z = 0.28 / max(0.16 - p.y, 0.02);
          float curve = 0.18 * (z * 0.25) * (z * 0.25) - 0.12;
          float rx = p.x * z - curve;
          float onRoad = smoothstep(0.62, 0.56, abs(rx));
          // Dark textured asphalt
          col = mix(vec3(0.03, 0.05, 0.06), vec3(0.07, 0.08, 0.10), onRoad);
          // Alternating red/white apex rumble curbs along road edges
          float curb = smoothstep(0.08, 0.02, abs(abs(rx) - 0.58));
          float stripe = step(0.5, fract(z * 1.4));
          col = mix(col, mix(vec3(0.95, 0.22, 0.24), vec3(0.95, 0.94, 0.90), stripe), curb * 0.85);
          // Golden ideal racing line sweeping through apex
          float ideal = exp(-abs(rx + 0.12 * sin(z * 0.5)) * 22.0) * onRoad;
          col += vec3(1.05, 0.78, 0.24) * ideal * 0.95;
          // Twin glowing cyan-amber drift tire trails!
          float t1 = exp(-abs(rx - 0.14) * 28.0) * onRoad;
          float t2 = exp(-abs(rx + 0.16) * 28.0) * onRoad;
          vec3 driftCol = mix(vec3(0.24, 0.92, 1.0), vec3(1.05, 0.56, 0.18), smoothstep(0.4, 3.5, z));
          col += driftCol * (t1 + t2) * 1.15 * exp(-z * 0.16);
        }
        // Radial nitro boost streaks around outer frame
        float ang = atan(p.y - 0.12, p.x);
        float streaks = pow(hash12(vec2(floor(ang * 32.0), 8.2)), 5.0) * smoothstep(0.20, 0.52, length(p));
        col += vec3(0.45, 0.90, 1.0) * streaks * 0.55;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 18. Strategy, RTS, City-Builder & Tower Defense (Overhead grid + emerald drag-select box + flow-field vectors + tower rings)
    term_genre_strategy: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.042, 0.052), vec3(0.055, 0.088, 0.105), smoothstep(-0.5, 0.5, p.y));
        // Clean overhead strategy placement tile grid
        float g = smoothstep(0.015, 0.0, abs(fract(p.x * 8.0) - 0.5)) + smoothstep(0.015, 0.0, abs(fract(p.y * 8.0) - 0.5));
        col += vec3(0.12, 0.28, 0.30) * g * 0.32;

        // Golden translucent Tower Defense range circles + tower bases
        vec2 tw1 = vec2( 0.18,  0.14);
        vec2 tw2 = vec2(-0.14, -0.18);
        float r1 = length(p - tw1), r2 = length(p - tw2);
        col += vec3(0.96, 0.74, 0.22) * (smoothstep(0.22, 0.02, r1) + smoothstep(0.20, 0.02, r2)) * 0.16;
        col += vec3(1.05, 0.78, 0.26) * (exp(-abs(r1 - 0.22) * 75.0) + exp(-abs(r2 - 0.20) * 75.0)) * 1.1;
        col = mix(col, vec3(0.98, 0.78, 0.28), smoothstep(0.042, 0.032, min(r1, r2)));

        // Cyan Flow-Field unit stream curving cleanly between the two towers
        float lane = abs(p.y - 0.14 * sin(p.x * 4.5));
        col += vec3(0.24, 0.88, 0.98) * exp(-lane * 42.0) * 0.72;
        // Selected squad unit dots inside marquee
        for (int i = 0; i < 6; i++) {
          float fi = float(i);
          vec2 up = vec2(-0.28 + mod(fi, 3.0) * 0.085, 0.06 + floor(fi / 3.0) * 0.095);
          float ud = length(p - up);
          col = mix(col, vec3(0.26, 0.96, 0.62), smoothstep(0.024, 0.017, ud));
          col += vec3(0.26, 0.96, 0.62) * exp(-abs(ud - 0.030) * 95.0) * 0.85;
        }

        // Crisp Emerald RTS Drag-Select Marquee Box (top-left)
        vec2 mD = abs(p - vec2(-0.195, 0.108)) - vec2(0.145, 0.115);
        float marq = length(max(mD, 0.0)) + min(max(mD.x, mD.y), 0.0);
        col = mix(col, vec3(0.14, 0.45, 0.30), smoothstep(0.004, -0.004, marq) * 0.24);
        col += vec3(0.28, 0.98, 0.64) * exp(-abs(marq) * 110.0) * 1.25;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 19. Cozy Games, Farming & Life Sims (Warm golden-hour terraced crop plots + glowing amber cottage lantern + fireflies)
    term_genre_cozy: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Soothing warm golden-hour sunset sky
        vec3 col = mix(vec3(0.94, 0.66, 0.38), vec3(0.22, 0.30, 0.44), smoothstep(-0.06, 0.50, p.y));
        col += vec3(1.12, 0.86, 0.48) * exp(-length(p - vec2(0.18, 0.24)) * 3.8) * 0.65;

        // Rolling sunlit emerald garden hills
        float hill1 = 0.05 + 0.08 * sin(p.x * 4.2 + 0.8);
        if (p.y < hill1) col = mix(vec3(0.16, 0.36, 0.22), vec3(0.30, 0.52, 0.28), smoothstep(-0.35, hill1, p.y));

        // Cozy cottage silhouette + warm glowing amber lantern window (top-left ridge)
        if (p.x > -0.32 && p.x < -0.10 && p.y > 0.02 && p.y < 0.18) col = vec3(0.22, 0.17, 0.15);
        float roof = step(0.18, p.y) * step(p.y, 0.28 - abs(p.x + 0.21) * 0.72);
        if (roof > 0.5) col = vec3(0.42, 0.20, 0.16);
        // Warm glowing lantern window
        float win = step(abs(p.x + 0.21), 0.036) * step(abs(p.y - 0.10), 0.036);
        col = mix(col, vec3(1.18, 0.86, 0.36), win);
        col += vec3(1.05, 0.74, 0.28) * exp(-length(p - vec2(-0.21, 0.10)) * 7.5) * 0.55;

        // Neat isometric tilled soil farm plot grid + bright sunlit crop sprouts (bottom half)
        if (p.y < -0.06) {
          vec2 gp = vec2(p.x * 7.0, (p.y + 0.06) * 10.0);
          vec2 cell = fract(gp) - 0.5;
          float inPlots = step(abs(p.x), 0.36) * step(-0.38, p.y);
          float soilBox = smoothstep(0.42, 0.36, max(abs(cell.x), abs(cell.y)));
          col = mix(col, vec3(0.28, 0.18, 0.12), soilBox * inPlots * 0.88);
          // Sprouting golden-emerald crops on each tile!
          float crop = smoothstep(0.18, 0.08, length(cell));
          col = mix(col, vec3(0.42, 0.86, 0.34), crop * inPlots);
        }

        // Drifting warm golden evening firefly bokeh motes
        for (int i = 0; i < 6; i++) {
          float fi = float(i);
          vec2 fp = vec2(-0.32 + fi * 0.13, -0.02 + 0.22 * sin(fi * 2.1 + 0.5));
          col += vec3(1.15, 0.88, 0.38) * exp(-length(p - fp) * 34.0) * 0.95;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 20. Card Games, Deckbuilders & Auto-Battlers (5 fanned Bezier playing cards + elevated glowing golden card + synergy arcs)
    term_genre_cards: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Deep velvet tabletop gradient with subtle emerald felt glow
        vec3 col = mix(vec3(0.025, 0.045, 0.05), vec3(0.06, 0.12, 0.11), smoothstep(0.55, 0.0, length(p)));

        // Glowing synergy arc behind the fanned hand
        col += vec3(0.24, 0.92, 0.72) * exp(-abs(length(p - vec2(0.0, -0.52)) - 0.62) * 55.0) * 0.65;

        // Draw 5 fanned Bezier playing cards (left to right, center card elevated on hover!)
        for (int i = 0; i < 5; i++) {
          float fi = float(i) - 2.0;
          bool isHero = (i == 2);
          vec2 center = vec2(fi * 0.145, -0.08 - fi * fi * 0.028 + (isHero ? 0.12 : 0.0));
          vec2 cp = rot2(-fi * 0.14) * (p - center);
          vec2 sz = isHero ? vec2(0.092, 0.142) : vec2(0.078, 0.122);
          vec2 q = abs(cp) - sz;
          float cardD = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.012;

          if (cardD < 0.015) {
            vec3 fill = isHero ? vec3(0.18, 0.14, 0.08) : vec3(0.09, 0.13, 0.16);
            vec3 rim  = isHero ? vec3(1.12, 0.82, 0.26) : vec3(0.32, 0.72, 0.68);
            col = mix(col, fill, smoothstep(0.005, -0.005, cardD));
            col += rim * exp(-abs(cardD) * 95.0) * (isHero ? 1.35 : 0.85);
            // Inner artwork window + mana gem dot top-left
            vec2 artQ = abs(cp - vec2(0.0, 0.03)) - (sz * vec2(0.76, 0.42));
            float artD = length(max(artQ, 0.0)) + min(max(artQ.x, artQ.y), 0.0);
            col = mix(col, rim * 0.42, smoothstep(0.004, -0.004, artD) * 0.65);
            float gem = length(cp - vec2(-sz.x + 0.022, sz.y - 0.022));
            col = mix(col, isHero ? vec3(1.15, 0.86, 0.30) : vec3(0.28, 0.88, 0.98), smoothstep(0.018, 0.012, gem));
          }
          if (isHero) col += vec3(1.0, 0.74, 0.22) * exp(-max(cardD, 0.0) * 18.0) * 0.42;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 21. Stealth, Puzzle & Detective Games (Top-down shadow floorplan + crimson guard vision cone + emerald safe cover + sound ripples)
    term_genre_stealth: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.02, 0.03, 0.042), vec3(0.05, 0.072, 0.095), smoothstep(-0.5, 0.5, p.y));
        float g = smoothstep(0.014, 0.0, abs(fract(p.x * 10.0) - 0.5)) + smoothstep(0.014, 0.0, abs(fract(p.y * 10.0) - 0.5));
        col += vec3(0.10, 0.20, 0.26) * g * 0.24;

        // Sweeping Crimson Guard Vision Cone originating from top-right guard node
        vec2 guard = vec2(0.24, 0.20);
        vec2 gp = p - guard;
        float gd = length(gp);
        float ga = atan(gp.y, gp.x); // pointing down-left (~ -2.4 rad)
        float cone = smoothstep(0.44, 0.36, abs(ga + 2.42)) * smoothstep(0.50, 0.04, gd);
        col += vec3(0.98, 0.22, 0.24) * cone * 0.45;
        col += vec3(1.12, 0.34, 0.30) * exp(-abs(abs(ga + 2.42) - 0.40) * 35.0) * smoothstep(0.50, 0.05, gd) * 0.9;
        col = mix(col, vec3(1.05, 0.30, 0.28), smoothstep(0.034, 0.024, gd));

        // Dark solid stealth cover pillar blocking line of sight + safe emerald shadow pocket behind it
        vec2 pilD = abs(p - vec2(-0.04, -0.02)) - vec2(0.075, 0.075);
        float pil = length(max(pilD, 0.0)) + min(max(pilD.x, pilD.y), 0.0);
        vec2 player = vec2(-0.18, -0.14);
        float pd = length(p - player);
        col += vec3(0.20, 0.88, 0.56) * smoothstep(0.14, 0.02, pd) * 0.25;
        col = mix(col, vec3(0.08, 0.11, 0.14), smoothstep(0.004, -0.004, pil));
        col += vec3(0.32, 0.44, 0.54) * exp(-abs(pil) * 90.0) * 0.7;
        col = mix(col, vec3(0.26, 0.98, 0.64), smoothstep(0.032, 0.022, pd));

        // Expanding Golden Distraction Sound Ripples (bottom-right)
        vec2 snd = vec2(0.20, -0.20);
        float sd = length(p - snd);
        col += vec3(1.05, 0.80, 0.26) * (exp(-abs(sd - 0.06) * 85.0) + exp(-abs(sd - 0.13) * 75.0) * 0.7 + exp(-abs(sd - 0.20) * 65.0) * 0.4);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 22. Party, Social Deduction & Physics-Chaos Games (Vibrant obstacle arena + glowing turquoise/coral/gold bumper rings + confetti)
    term_genre_party: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Playful deep indigo-twilight backdrop making candy obstacle colors pop
        vec3 col = mix(vec3(0.05, 0.06, 0.14), vec3(0.11, 0.10, 0.24), smoothstep(-0.5, 0.5, p.y));

        // Rotating obstacle arena floor ring
        float arena = length(p);
        col += vec3(0.24, 0.88, 0.96) * exp(-abs(arena - 0.37) * 62.0) * 0.95;
        col = mix(col, vec3(0.08, 0.10, 0.20), smoothstep(0.37, 0.35, arena) * 0.55);

        // Three vibrant bouncy bumper rings (Coral, Turquoise, Gold)
        vec2 b1 = vec2(-0.15,  0.11);
        vec2 b2 = vec2( 0.16,  0.09);
        vec2 b3 = vec2( 0.00, -0.15);
        float d1 = length(p - b1), d2 = length(p - b2), d3 = length(p - b3);
        col += vec3(1.08, 0.36, 0.52) * (smoothstep(0.10, 0.08, d1) * 0.55 + exp(-abs(d1 - 0.10) * 72.0) * 1.3);
        col += vec3(0.22, 0.96, 0.86) * (smoothstep(0.10, 0.08, d2) * 0.55 + exp(-abs(d2 - 0.10) * 72.0) * 1.3);
        col += vec3(1.10, 0.82, 0.24) * (smoothstep(0.11, 0.09, d3) * 0.55 + exp(-abs(d3 - 0.11) * 72.0) * 1.3);

        // Sweeping central spinner beam
        vec2 sp = rot2(0.45) * p;
        float beam = smoothstep(0.22, 0.21, abs(sp.x)) * smoothstep(0.022, 0.015, abs(sp.y));
        col = mix(col, vec3(0.98, 0.96, 0.90), beam * 0.9);
        col += vec3(1.0, 0.72, 0.32) * exp(-length(p) * 28.0) * 1.1;

        // Joyful celebratory confetti light sparks around the arena!
        for (int i = 0; i < 8; i++) {
          float fi = float(i);
          float a = fi * 0.7854 + 0.28;
          vec2 cp = vec2(cos(a), sin(a)) * (0.28 + 0.10 * mod(fi, 2.0));
          vec3 cc = (mod(fi, 3.0) < 1.0) ? vec3(1.1, 0.38, 0.58)
                  : (mod(fi, 3.0) < 2.0) ? vec3(0.26, 0.96, 0.88)
                                         : vec3(1.12, 0.86, 0.28);
          col += cc * exp(-length(p - cp) * 42.0) * 1.1;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 23. Looter Shooters & Build-Crafting Action (Modular weapon blueprint + color-coded perk nodes + golden loot beams)
    term_genre_looter: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.022, 0.030, 0.048), vec3(0.06, 0.075, 0.115), smoothstep(-0.5, 0.5, p.y));
        float g = smoothstep(0.014, 0.0, abs(fract(p.x * 10.0) - 0.5)) + smoothstep(0.014, 0.0, abs(fract(p.y * 10.0) - 0.5));
        col += vec3(0.10, 0.22, 0.30) * g * 0.22;

        // Rising vertical legendary & epic loot beams behind blueprint
        col += vec3(1.05, 0.78, 0.22) * exp(-abs(p.x - 0.24) * 28.0) * smoothstep(-0.42, 0.28, p.y) * 0.55;
        col += vec3(0.76, 0.34, 1.05) * exp(-abs(p.x + 0.26) * 32.0) * smoothstep(-0.42, 0.22, p.y) * 0.45;

        // Stylized modular sci-fi rifle chassis silhouette across center
        vec2 rec = abs(p - vec2(-0.02, 0.02)) - vec2(0.20, 0.045);
        vec2 brl = abs(p - vec2( 0.24, 0.03)) - vec2(0.11, 0.018);
        vec2 stk = abs(p - vec2(-0.27, 0.00)) - vec2(0.08, 0.032);
        vec2 mag = abs(p - vec2( 0.02,-0.06)) - vec2(0.026, 0.055);
        float gun = min(min(length(max(rec, 0.0)) + min(max(rec.x, rec.y), 0.0),
                            length(max(brl, 0.0)) + min(max(brl.x, brl.y), 0.0)),
                        min(length(max(stk, 0.0)) + min(max(stk.x, stk.y), 0.0),
                            length(max(mag, 0.0)) + min(max(mag.x, mag.y), 0.0)));
        col = mix(col, vec3(0.14, 0.19, 0.25), smoothstep(0.005, -0.005, gun));
        col += vec3(0.45, 0.88, 1.0) * exp(-abs(gun) * 85.0) * 0.95;

        // 4 Rarity-coded procedural perk nodes linked cleanly above & below
        vec2 n0 = vec2(-0.22,  0.22); // Emerald
        vec2 n1 = vec2( 0.02,  0.25); // Sapphire
        vec2 n2 = vec2( 0.24,  0.21); // Amethyst
        vec2 n3 = vec2( 0.16, -0.22); // Legendary Gold
        col += vec3(0.24, 0.94, 0.58) * exp(-length(p - n0) * 24.0) * 1.15;
        col += vec3(0.26, 0.72, 1.05) * exp(-length(p - n1) * 24.0) * 1.15;
        col += vec3(0.78, 0.36, 1.08) * exp(-length(p - n2) * 24.0) * 1.15;
        col += vec3(1.12, 0.82, 0.24) * exp(-length(p - n3) * 22.0) * 1.35;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 24. Arcade Sports & Physics-Ball Games (Neon arena pitch + curved golden ball trajectory + crisp ground height-ring)
    term_genre_sports: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.02, 0.045, 0.075), vec3(0.06, 0.12, 0.18), smoothstep(-0.5, 0.5, p.y));

        // Perspective neon arena pitch floor below y = 0.04
        if (p.y < 0.04) {
          float z = 0.25 / max(0.08 - p.y, 0.02);
          float fx = p.x * z;
          float pitchG = smoothstep(0.05, 0.0, abs(fract(fx * 0.9) - 0.5)) + smoothstep(0.05, 0.0, abs(fract(z * 0.9) - 0.5));
          col = mix(vec3(0.03, 0.10, 0.12), vec3(0.06, 0.22, 0.24), smoothstep(4.0, 0.5, z));
          col += vec3(0.20, 0.86, 0.82) * pitchG * exp(-z * 0.32) * 0.45;
          // Crisp Goal Box Frame on horizon
          float goalW = smoothstep(0.32, 0.28, abs(p.x)) * smoothstep(0.02, 0.0, abs(p.y - 0.02));
          col += vec3(0.32, 0.96, 0.88) * goalW * 0.7;
        }
        // Illuminated Arena Goal Frame above pitch
        vec2 glD = abs(p - vec2(0.0, 0.11)) - vec2(0.24, 0.09);
        float glB = length(max(glD, 0.0)) + min(max(glD.x, glD.y), 0.0);
        col += vec3(0.24, 0.92, 1.0) * exp(-abs(glB) * 85.0) * 1.1;

        // Ground-projected height-ring shadow directly under airborne ball!
        vec2 ringP = vec2((p.x + 0.06) * 1.0, (p.y + 0.22) * 3.0);
        col += vec3(0.28, 0.96, 0.78) * exp(-abs(length(ringP) - 0.11) * 60.0) * 1.25;

        // Sweeping luminous golden shot trajectory arc into top-right corner of goal!
        float t = clamp((p.x + 0.28) / 0.46, 0.0, 1.0);
        float arcY = -0.22 + 0.38 * t + 0.16 * 4.0 * t * (1.0 - t);
        float arcD = abs(p.y - arcY);
        float inSpan = step(-0.28, p.x) * step(p.x, 0.18);
        col += vec3(1.05, 0.76, 0.24) * exp(-arcD * 65.0) * inSpan * 1.25;

        // Glowing airborne physics ball at crest
        vec2 ball = vec2(-0.06, 0.10);
        float bd = length(p - ball);
        col = mix(col, vec3(0.98, 0.92, 0.72), smoothstep(0.068, 0.056, bd));
        col += vec3(1.12, 0.78, 0.26) * exp(-abs(bd - 0.064) * 70.0) * 1.35;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 25. XP Curves, Leveling & Skill Trees (Branching luminous golden-emerald skill constellation + smooth XP curve)
    term_prog_xp: `
      float segXp(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h);
      }
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.022, 0.036, 0.048), vec3(0.06, 0.10, 0.12), smoothstep(-0.5, 0.5, p.y));

        // Subtle smooth ascending power-curve XP graph in background (Base * L^1.45)
        float tx = clamp((p.x + 0.44) / 0.88, 0.0, 1.0);
        float xpY = -0.36 + 0.68 * pow(tx, 1.45);
        col += vec3(0.24, 0.78, 0.64) * exp(-abs(p.y - xpY) * 55.0) * 0.45;

        // Branching Skill Tree Constellation (Root -> 2 Branches -> 3 Unlocked Keystones)
        vec2 r0 = vec2( 0.00, -0.30);
        vec2 m1 = vec2(-0.18, -0.06);
        vec2 m2 = vec2( 0.18, -0.06);
        vec2 t1 = vec2(-0.28,  0.22);
        vec2 t2 = vec2( 0.00,  0.24);
        vec2 t3 = vec2( 0.28,  0.22);

        float unlocked = min(min(segXp(p, r0, m1), segXp(p, m1, t1)), min(segXp(p, m1, t2), segXp(p, r0, m2)));
        float locked   = segXp(p, m2, t3);
        col += vec3(1.05, 0.78, 0.24) * exp(-unlocked * 72.0) * 1.15;
        col += vec3(0.32, 0.44, 0.52) * exp(-locked * 78.0) * 0.55;

        // Radiant unlocked nodes (Gold & Emerald) + muted available node (Slate)
        col += vec3(1.12, 0.84, 0.28) * (exp(-length(p - r0) * 24.0) + exp(-length(p - m1) * 24.0) + exp(-length(p - t2) * 20.0)) * 1.25;
        col += vec3(0.26, 0.96, 0.66) * (exp(-length(p - t1) * 22.0) + exp(-length(p - m2) * 26.0)) * 1.1;
        col += vec3(0.42, 0.54, 0.64) * exp(-abs(length(p - t3) - 0.044) * 85.0) * 0.95;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 26. Loot Drops, Rarity Tiers & Bad-Luck Protection (4 vertical rarity beams rising from dark stone to golden legendary!)
    term_prog_loot: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.02, 0.026, 0.036), vec3(0.055, 0.065, 0.09), smoothstep(-0.5, 0.5, p.y));
        // Dark dungeon stone floor at bottom
        if (p.y < -0.24) {
          float fl = fbm(p * 12.0);
          col = vec3(0.06, 0.07, 0.085) * (0.7 + 0.5 * fl);
        }

        // 4 Distinct Rarity Beams (Common Slate, Rare Sapphire, Epic Amethyst, Legendary Towering Gold!)
        float bx0 = -0.30, bx1 = -0.10, bx2 = 0.10, bx3 = 0.28;
        float above = smoothstep(-0.26, -0.22, p.y);
        // Common
        col += vec3(0.62, 0.70, 0.76) * exp(-abs(p.x - bx0) * 38.0) * smoothstep(0.04, -0.24, p.y) * above * 0.85;
        // Rare (Sapphire)
        col += vec3(0.22, 0.70, 1.08) * exp(-abs(p.x - bx1) * 34.0) * smoothstep(0.20, -0.24, p.y) * above * 1.1;
        // Epic (Amethyst)
        col += vec3(0.78, 0.34, 1.12) * exp(-abs(p.x - bx2) * 30.0) * smoothstep(0.36, -0.24, p.y) * above * 1.2;
        // Legendary (Radiant Gold towering to top + ground chime ring!)
        col += vec3(1.18, 0.84, 0.24) * exp(-abs(p.x - bx3) * 22.0) * smoothstep(0.55, -0.24, p.y) * above * 1.45;
        vec2 ring = vec2((p.x - bx3) * 1.0, (p.y + 0.24) * 3.2);
        col += vec3(1.15, 0.86, 0.30) * exp(-abs(length(ring) - 0.11) * 55.0) * 1.2;

        // Glowing pickup orb bases on floor
        col += vec3(0.75, 0.82, 0.88) * exp(-length(p - vec2(bx0, -0.24)) * 34.0) * 0.9;
        col += vec3(0.32, 0.80, 1.10) * exp(-length(p - vec2(bx1, -0.24)) * 30.0) * 1.1;
        col += vec3(0.86, 0.44, 1.15) * exp(-length(p - vec2(bx2, -0.24)) * 28.0) * 1.2;
        col += vec3(1.25, 0.92, 0.36) * exp(-length(p - vec2(bx3, -0.24)) * 22.0) * 1.45;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 27. Weapon Attachments, Unlocks & Loadout Mastery (Exploded modular weapon workbench + 4 sockets + stat delta bars)
    term_prog_unlocks: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.022, 0.036, 0.046), vec3(0.06, 0.095, 0.115), smoothstep(-0.5, 0.5, p.y));
        float g = smoothstep(0.014, 0.0, abs(fract(p.x * 12.0) - 0.5)) + smoothstep(0.014, 0.0, abs(fract(p.y * 12.0) - 0.5));
        col += vec3(0.10, 0.24, 0.26) * g * 0.24;

        // Central Weapon Receiver Chassis
        vec2 bodyD = abs(p - vec2(-0.02, 0.06)) - vec2(0.16, 0.042);
        float body = length(max(bodyD, 0.0)) + min(max(bodyD.x, bodyD.y), 0.0);
        col = mix(col, vec3(0.16, 0.22, 0.27), smoothstep(0.004, -0.004, body));
        col += vec3(0.35, 0.86, 0.96) * exp(-abs(body) * 90.0) * 0.9;

        // 4 Exploded Floating Attachment Modules (Optic top, Suppressor right, Foregrip bottom, Core left)
        vec2 aOpt = abs(p - vec2(-0.02, 0.24)) - vec2(0.075, 0.028);
        vec2 aMuz = abs(p - vec2( 0.29, 0.07)) - vec2(0.075, 0.020);
        vec2 aGrp = abs(p - vec2( 0.05,-0.08)) - vec2(0.024, 0.045);
        vec2 aCor = abs(p - vec2(-0.28, 0.06)) - vec2(0.042, 0.036);
        float mods = min(min(length(max(aOpt, 0.0)) + min(max(aOpt.x, aOpt.y), 0.0),
                             length(max(aMuz, 0.0)) + min(max(aMuz.x, aMuz.y), 0.0)),
                         min(length(max(aGrp, 0.0)) + min(max(aGrp.x, aGrp.y), 0.0),
                             length(max(aCor, 0.0)) + min(max(aCor.x, aCor.y), 0.0)));
        col = mix(col, vec3(0.22, 0.18, 0.09), smoothstep(0.004, -0.004, mods));
        col += vec3(1.05, 0.78, 0.26) * exp(-abs(mods) * 90.0) * 1.25;

        // Socket snap connector dashes
        float snapV = exp(-abs(p.x + 0.02) * 95.0) * step(0.11, p.y) * step(p.y, 0.20);
        float snapH = exp(-abs(p.y - 0.07) * 95.0) * step(0.15, p.x) * step(p.x, 0.21);
        col += vec3(0.32, 0.98, 0.76) * (snapV + snapH) * 0.9;

        // Bottom Stat Tradeoff Preview Bars (Green +Range, Emerald +Control, Amber -ADS Speed)
        for (int i = 0; i < 3; i++) {
          float yBar = -0.22 - float(i) * 0.068;
          float barW = (i == 0) ? 0.62 : (i == 1) ? 0.50 : 0.34;
          float inTrack = step(-0.34, p.x) * step(p.x, 0.34) * smoothstep(0.018, 0.012, abs(p.y - yBar));
          float inFill  = step(-0.34, p.x) * step(p.x, -0.34 + barW) * smoothstep(0.018, 0.012, abs(p.y - yBar));
          vec3 bc = (i < 2) ? vec3(0.24, 0.94, 0.60) : vec3(0.98, 0.66, 0.22);
          col = mix(col, vec3(0.08, 0.12, 0.15), inTrack * 0.85);
          col = mix(col, bc, inFill * 0.95);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 28. Player-First Rewards, Achievements & Earned Cosmetics (Radiant golden mastery crest + emerald ribbon + trophy glow)
    term_prog_rewards: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Dignified dark velvet trophy-room spotlight backdrop
        vec3 col = mix(vec3(0.025, 0.032, 0.044), vec3(0.09, 0.11, 0.13), smoothstep(0.55, 0.0, length(p - vec2(0.0, 0.08))));
        // Warm overhead pedestal spotlight cone
        col += vec3(0.95, 0.74, 0.32) * exp(-abs(p.x) * 3.8) * smoothstep(-0.35, 0.45, p.y) * 0.28;

        // Emerald Achievement Ribbon tails flowing cleanly behind crest
        float ribL = smoothstep(0.048, 0.042, abs(p.x + 0.085)) * step(-0.30, p.y) * step(p.y, -0.02);
        float ribR = smoothstep(0.048, 0.042, abs(p.x - 0.085)) * step(-0.30, p.y) * step(p.y, -0.02);
        col = mix(col, vec3(0.12, 0.54, 0.38), max(ribL, ribR));
        col += vec3(0.28, 0.96, 0.66) * (exp(-abs(abs(p.x + 0.085) - 0.045) * 95.0) + exp(-abs(abs(p.x - 0.085) - 0.045) * 95.0)) * step(-0.30, p.y) * step(p.y, -0.02) * 0.7;

        // Radiant Golden Hexagonal Mastery Crest Emblem at center!
        vec2 cp = abs(p - vec2(0.0, 0.05));
        float hex = max(dot(cp, normalize(vec2(1.0, 1.73205))), cp.x);
        float outerRing = exp(-abs(hex - 0.22) * 75.0);
        float innerFill = smoothstep(0.20, 0.185, hex);
        col = mix(col, vec3(0.20, 0.15, 0.07), innerFill);
        col += vec3(1.18, 0.86, 0.28) * outerRing * 1.45;

        // 4-point Golden Mastery Star inside crest
        vec2 sp = abs(p - vec2(0.0, 0.05));
        float star = smoothstep(0.026, 0.008, sp.x * sp.y * 28.0 + max(sp.x, sp.y) * 0.15) * smoothstep(0.14, 0.02, length(sp));
        col += vec3(1.22, 0.92, 0.36) * star * 1.35;

        // Floating celebratory prestige halo sparks
        for (int i = 0; i < 6; i++) {
          float a = float(i) * 1.0472 + 0.52;
          vec2 gp = vec2(cos(a), sin(a)) * 0.31 + vec2(0.0, 0.05);
          col += vec3(1.05, 0.82, 0.30) * exp(-length(p - gp) * 38.0) * 0.95;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 29. MOBAs, Hero Shooters & Objective Lane Loops (Classic symmetric 3-lane map + river objective + golden vision wards)
    term_genre_moba: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Dark Fog-of-War jungle background
        vec3 col = mix(vec3(0.018, 0.028, 0.036), vec3(0.04, 0.065, 0.075), smoothstep(0.55, 0.0, length(p)));

        // Three iconic symmetric lanes: Top-Left/Top, Diagonal Mid, Bottom/Right
        float midLane = exp(-abs(p.x - p.y) * 34.0) * step(max(abs(p.x), abs(p.y)), 0.36);
        float topLane = (exp(-abs(p.x + 0.34) * 34.0) * step(-0.34, p.y) * step(p.y, 0.34))
                      + (exp(-abs(p.y - 0.34) * 34.0) * step(-0.34, p.x) * step(p.x, 0.34));
        float botLane = (exp(-abs(p.y + 0.34) * 34.0) * step(-0.34, p.x) * step(p.x, 0.34))
                      + (exp(-abs(p.x - 0.34) * 34.0) * step(-0.34, p.y) * step(p.y, 0.34));
        col += vec3(0.16, 0.30, 0.34) * clamp(midLane + topLane + botLane, 0.0, 1.0) * 0.85;

        // Diagonal Glowing River slicing top-left to bottom-right + Neutral River Boss Pits!
        float river = exp(-abs(p.x + p.y) * 26.0) * step(length(p), 0.44);
        col += vec3(0.14, 0.62, 0.84) * river * 0.62;
        col += vec3(0.86, 0.42, 1.05) * exp(-length(p - vec2(-0.14,  0.14)) * 28.0) * 1.1; // Baron/Nashor pit
        col += vec3(1.05, 0.58, 0.22) * exp(-length(p - vec2( 0.14, -0.14)) * 28.0) * 1.1; // Dragon pit

        // Radiant Golden Vision Ward Circles piercing Fog of War in jungle
        float w1 = length(p - vec2(-0.16, -0.02));
        float w2 = length(p - vec2( 0.04,  0.16));
        col += vec3(1.05, 0.82, 0.28) * (smoothstep(0.10, 0.01, w1) + smoothstep(0.10, 0.01, w2)) * 0.24;
        col += vec3(1.12, 0.86, 0.30) * (exp(-abs(w1 - 0.10) * 80.0) + exp(-abs(w2 - 0.10) * 80.0)) * 0.95;

        // Sapphire Allied Nexus (Bottom-Left) vs Coral Enemy Nexus (Top-Right)
        col += vec3(0.24, 0.78, 1.15) * exp(-length(p - vec2(-0.32, -0.32)) * 16.0) * 1.4;
        col += vec3(1.12, 0.32, 0.38) * exp(-length(p - vec2( 0.32,  0.32)) * 16.0) * 1.4;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 30. Onboarding, Tutorials & The First 5 Minutes (4 ascending Introduce->Develop->Twist->Mastery stepping stones)
    term_design_onboarding: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.022, 0.04, 0.048), vec3(0.06, 0.105, 0.115), smoothstep(-0.5, 0.5, p.y));
        float g = smoothstep(0.014, 0.0, abs(fract(p.x * 10.0) - 0.5)) + smoothstep(0.014, 0.0, abs(fract(p.y * 10.0) - 0.5));
        col += vec3(0.10, 0.24, 0.24) * g * 0.22;

        // Four ascending tutorial stages (Safe Intro -> Develop -> Twist -> Golden Mastery)
        for (int i = 0; i < 4; i++) {
          float fi = float(i);
          vec2 c = vec2(-0.30 + fi * 0.20, -0.22 + fi * 0.14);
          vec2 d = abs(p - c) - vec2(0.075, 0.026);
          float box = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
          vec3 sc = (i == 0) ? vec3(0.24, 0.94, 0.62)
                  : (i == 1) ? vec3(0.26, 0.84, 0.98)
                  : (i == 2) ? vec3(0.98, 0.68, 0.24)
                             : vec3(1.15, 0.88, 0.30);
          col = mix(col, sc * 0.25, smoothstep(0.005, -0.005, box));
          col += sc * exp(-abs(box) * 90.0) * 1.15;
          // Floating completion beacon orb above each stage
          col += sc * exp(-length(p - (c + vec2(0.0, 0.075))) * 30.0) * 1.05;
        }
        // Smooth ascending player progression arc connecting all 4 stages
        float tx = clamp((p.x + 0.34) / 0.68, 0.0, 1.0);
        float curveY = -0.14 + 0.42 * tx + 0.045 * sin(tx * 18.85);
        col += vec3(0.98, 0.88, 0.55) * exp(-abs(p.y - curveY) * 75.0) * step(-0.34, p.x) * step(p.x, 0.34) * 1.1;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 31. Boss Design, Multi-Phase Arenas & Level Pacing (3 concentric escalating phase rings + danger cones + safe punish arcs)
    term_design_bosses: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.024, 0.022, 0.032), vec3(0.075, 0.055, 0.068), smoothstep(0.55, 0.0, length(p)));

        float r = length(p);
        float ang = atan(p.y, p.x);

        // 3 Concentric Multi-Phase Arena Rings (Phase 1 Emerald -> Phase 2 Amber -> Phase 3 Crimson-Gold)
        col += vec3(0.24, 0.88, 0.62) * exp(-abs(r - 0.37) * 72.0) * 0.95;
        col += vec3(0.98, 0.68, 0.22) * exp(-abs(r - 0.26) * 72.0) * 1.05;
        col += vec3(1.10, 0.28, 0.24) * exp(-abs(r - 0.15) * 72.0) * 1.25;

        // Twin Crimson Boss Danger Telegraph Cones (Left & Right)
        float danger = (smoothstep(0.42, 0.34, abs(ang)) + smoothstep(0.42, 0.34, abs(abs(ang) - 3.14159))) * smoothstep(0.37, 0.06, r);
        col += vec3(0.98, 0.22, 0.20) * danger * 0.38;

        // Clear Emerald Safe Punish-Window Arcs (Top & Bottom!)
        float safeP = (smoothstep(0.38, 0.28, abs(ang - 1.5708)) + smoothstep(0.38, 0.28, abs(ang + 1.5708))) * smoothstep(0.36, 0.18, r) * smoothstep(0.14, 0.19, r);
        col += vec3(0.24, 0.98, 0.68) * safeP * 0.45;

        // Intense Central Boss Core
        col += vec3(1.18, 0.44, 0.24) * exp(-r * 16.0) * 1.4;
        col = mix(col, vec3(1.0, 0.90, 0.64), smoothstep(0.05, 0.038, r));
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 32. Raid Mechanics, Large-Group Encounters & World Bosses (6 squad nodes + 3 synchronized plates shattering central boss shield!)
    term_design_raids: `
      float segRaid(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h);
      }
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.02, 0.028, 0.048), vec3(0.065, 0.085, 0.14), smoothstep(0.55, 0.0, length(p)));

        // Outer Raid Arena perimeter
        float r = length(p);
        col += vec3(0.24, 0.56, 0.78) * exp(-abs(r - 0.39) * 65.0) * 0.65;

        // 3 Synchronized Team Mechanic Plates channeling golden shield-break beams to center!
        for (int i = 0; i < 3; i++) {
          float a = float(i) * 2.0944 + 1.5708;
          vec2 plate = vec2(cos(a), sin(a)) * 0.29;
          float pd = length(p - plate);
          col += vec3(0.24, 0.94, 0.88) * exp(-abs(pd - 0.065) * 85.0) * 1.25;
          col += vec3(0.20, 0.82, 0.86) * smoothstep(0.065, 0.01, pd) * 0.35;
          // Energy beam into central boss immunity shield!
          float bm = segRaid(p, plate, vec2(0.0, 0.0));
          col += vec3(1.10, 0.82, 0.26) * exp(-bm * 72.0) * 1.1;
        }

        // 6 Squad Guardian Nodes positioned around the encounter
        for (int j = 0; j < 6; j++) {
          float a = float(j) * 1.0472 + 0.5236;
          vec2 sp = vec2(cos(a), sin(a)) * 0.33;
          col += vec3(0.32, 0.98, 0.66) * exp(-length(p - sp) * 38.0) * 1.15;
        }

        // Central Shattered Boss Immunity Hex-Shield opening Radiant Golden DPS Window!
        vec2 hp = abs(p);
        float hex = max(dot(hp, normalize(vec2(1.0, 1.73205))), hp.x);
        col += vec3(0.98, 0.36, 0.42) * exp(-abs(hex - 0.115) * 75.0) * 1.25;
        col += vec3(1.22, 0.90, 0.32) * exp(-r * 18.0) * 1.5;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 33. In-Game Economy, Crafting & Quest Pacing (Balanced golden flow linking Emerald Faucets -> Forge Hub -> Upgrade Sinks)
    term_design_economy: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.024, 0.036, 0.042), vec3(0.065, 0.095, 0.105), smoothstep(-0.5, 0.5, p.y));

        // Left: 3 Emerald Resource Faucet streams converging into Central Forge Hub
        for (int i = 0; i < 3; i++) {
          float yOff = (float(i) - 1.0) * 0.22;
          float tL = clamp((p.x + 0.42) / 0.42, 0.0, 1.0);
          float yL = yOff * (1.0 - tL * tL);
          float dL = abs(p.y - yL);
          float inL = step(-0.42, p.x) * step(p.x, 0.0);
          col += vec3(0.24, 0.92, 0.62) * exp(-dL * 72.0) * inL * 1.1;
          col += vec3(0.28, 0.98, 0.68) * exp(-length(p - vec2(-0.34, yOff)) * 28.0) * 1.0;

          // Right: 3 Balanced Golden/Blue Upgrade Sinks flowing cleanly out of Forge Hub
          float tR = clamp(p.x / 0.42, 0.0, 1.0);
          float yR = yOff * (tR * tR);
          float dR = abs(p.y - yR);
          float inR = step(0.0, p.x) * step(p.x, 0.42);
          vec3 sc = (i == 1) ? vec3(1.08, 0.80, 0.26) : vec3(0.32, 0.80, 1.0);
          col += sc * exp(-dR * 72.0) * inR * 1.1;
          col += sc * exp(-length(p - vec2(0.34, yOff)) * 28.0) * 1.0;
        }

        // Central Golden Crafting & Economy Balance Hub Diamond
        float dia = abs(p.x) + abs(p.y);
        col = mix(col, vec3(0.20, 0.15, 0.07), smoothstep(0.125, 0.115, dia));
        col += vec3(1.16, 0.84, 0.26) * exp(-abs(dia - 0.12) * 80.0) * 1.45;
        col += vec3(1.12, 0.88, 0.36) * exp(-length(p) * 24.0) * 1.1;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 34. Class Systems, Subclasses & Role Fantasy (3 interlocking crests: Sapphire Shield, Emerald Blade, Amethyst Star orbiting golden core)
    term_prog_classes: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.02, 0.028, 0.045), vec3(0.065, 0.085, 0.125), smoothstep(0.55, 0.0, length(p)));

        // Subtle connecting synergy orbit linking the 3 class roles
        float r = length(p);
        col += vec3(0.95, 0.74, 0.28) * exp(-abs(r - 0.22) * 72.0) * 0.75;

        // 1. Top: Sapphire Vanguard / Tank Shield Crest
        vec2 c1 = vec2(0.0, 0.21);
        vec2 q1 = p - c1;
        float sh = max(abs(q1.x) * 1.15, abs(q1.y + 0.01) * 0.95) - 0.095;
        col = mix(col, vec3(0.09, 0.22, 0.38), smoothstep(0.005, -0.005, sh));
        col += vec3(0.26, 0.76, 1.15) * exp(-abs(sh) * 85.0) * 1.3;

        // 2. Bottom-Left: Emerald Agile / Hunter Diamond Blade Crest
        vec2 c2 = vec2(-0.20, -0.13);
        vec2 q2 = p - c2;
        float bl = abs(q2.x) * 1.2 + abs(q2.y) * 0.85 - 0.115;
        col = mix(col, vec3(0.08, 0.28, 0.20), smoothstep(0.005, -0.005, bl));
        col += vec3(0.24, 0.98, 0.64) * exp(-abs(bl) * 85.0) * 1.3;

        // 3. Bottom-Right: Amethyst Arcane / Warlock Star Crest
        vec2 c3 = vec2(0.20, -0.13);
        vec2 q3 = abs(p - c3);
        float hex = max(dot(q3, normalize(vec2(1.0, 1.73205))), q3.x) - 0.095;
        col = mix(col, vec3(0.22, 0.10, 0.32), smoothstep(0.005, -0.005, hex));
        col += vec3(0.84, 0.42, 1.15) * exp(-abs(hex) * 85.0) * 1.3;

        // Shared Golden Modular Base-Controller Core at center
        col += vec3(1.16, 0.84, 0.28) * exp(-abs(r - 0.072) * 85.0) * 1.35;
        col += vec3(1.18, 0.90, 0.38) * exp(-r * 24.0) * 1.25;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 35. Ranked Ladders (Copper–Diamond), MMR & Earned Rewards (5 ascending glowing metallic crests to faceted Diamond!)
    term_mp_ranked: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.02, 0.028, 0.044), vec3(0.06, 0.085, 0.13), smoothstep(-0.5, 0.5, p.y));

        // Subtle diagonal ladder progression beam from bottom-left Copper to top-right Diamond
        float ladder = exp(-abs(p.y - p.x * 0.65) * 38.0) * step(abs(p.x), 0.36);
        col += vec3(0.28, 0.72, 0.95) * ladder * 0.42;

        // 5 Ascending Metallic Rank Tier Crests: Copper -> Silver -> Gold -> Platinum -> Radiant Diamond!
        for (int i = 0; i < 5; i++) {
          float fi = float(i);
          vec2 c = vec2(-0.32 + fi * 0.16, -0.21 + fi * 0.105);
          vec2 q = p - c;
          float sz = 0.054 + fi * 0.008;
          // Faceted diamond / shield silhouette
          float d = (i == 4) ? (abs(q.x) * 1.1 + abs(q.y) * 0.85 - sz * 1.35)
                             : (max(abs(q.x) * 1.1, abs(q.y)) - sz);
          vec3 rc = (i == 0) ? vec3(0.84, 0.46, 0.26)  // Copper / Bronze
                  : (i == 1) ? vec3(0.76, 0.82, 0.88)  // Silver
                  : (i == 2) ? vec3(1.06, 0.80, 0.24)  // Gold
                  : (i == 3) ? vec3(0.28, 0.94, 0.86)  // Platinum Cyan
                             : vec3(0.54, 0.86, 1.25); // Radiant Diamond!
          col = mix(col, rc * 0.28, smoothstep(0.005, -0.005, d));
          col += rc * exp(-abs(d) * 85.0) * (1.05 + fi * 0.12);
          col += rc * exp(-length(q) * (28.0 - fi * 3.0)) * (0.35 + fi * 0.14);
        }

        // Extra radiant crown halo sparks around top-right Diamond summit!
        vec2 diaC = vec2(0.32, 0.21);
        for (int k = 0; k < 4; k++) {
          float a = float(k) * 1.5708 + 0.7854;
          vec2 sp = diaC + vec2(cos(a), sin(a)) * 0.145;
          col += vec3(0.75, 0.94, 1.25) * exp(-length(p - sp) * 42.0) * 1.1;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 36. Tactical One-Life Shooters & Round Economy (CS / R6S / Valorant bombsite map + smoke cover + sightlines + clutch timer)
    term_mp_tactical: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.02, 0.028, 0.038), vec3(0.055, 0.075, 0.095), smoothstep(-0.5, 0.5, p.y));
        float g = smoothstep(0.014, 0.0, abs(fract(p.x * 10.0) - 0.5)) + smoothstep(0.014, 0.0, abs(fract(p.y * 10.0) - 0.5));
        col += vec3(0.10, 0.22, 0.28) * g * 0.22;

        // Tactical architectural walls / cover blocks
        vec2 w1 = abs(p - vec2( 0.00,  0.04)) - vec2(0.024, 0.17);
        vec2 w2 = abs(p - vec2(-0.18, -0.10)) - vec2(0.11, 0.024);
        vec2 w3 = abs(p - vec2( 0.20,  0.14)) - vec2(0.11, 0.024);
        float walls = min(length(max(w1, 0.0)) + min(max(w1.x, w1.y), 0.0),
                      min(length(max(w2, 0.0)) + min(max(w2.x, w2.y), 0.0),
                          length(max(w3, 0.0)) + min(max(w3.x, w3.y), 0.0)));
        col = mix(col, vec3(0.14, 0.19, 0.24), smoothstep(0.004, -0.004, walls));
        col += vec3(0.32, 0.46, 0.56) * exp(-abs(walls) * 90.0) * 0.75;

        // Glowing Amber Bomb Site A (top-left) & Site B (bottom-right) rings
        vec2 siteA = vec2(-0.22,  0.18);
        vec2 siteB = vec2( 0.22, -0.18);
        float dA = length(p - siteA), dB = length(p - siteB);
        col += vec3(1.08, 0.74, 0.22) * (exp(-abs(dA - 0.105) * 78.0) + exp(-abs(dB - 0.105) * 78.0)) * 1.25;
        col += vec3(1.05, 0.34, 0.24) * smoothstep(0.10, 0.01, dA) * 0.38; // Active planted clutch pulse on Site A!
        col += vec3(1.18, 0.42, 0.28) * exp(-dA * 26.0) * 1.2;

        // Translucent Cyan Tactical Smoke Cloud blocking Mid Chokepoint
        vec2 smk = p - vec2(0.01, -0.14);
        float sD = length(smk) - 0.095 - 0.018 * fbm(smk * 16.0);
        col = mix(col, vec3(0.24, 0.78, 0.88), smoothstep(0.02, -0.04, sD) * 0.48);
        col += vec3(0.36, 0.94, 1.0) * exp(-abs(sD) * 55.0) * 0.85;

        // Sharp golden crossfire sightline vectors holding Site A
        vec2 ba = siteA - vec2(-0.34, -0.24);
        float seg = length((p - vec2(-0.34, -0.24)) - ba * clamp(dot(p - vec2(-0.34, -0.24), ba) / dot(ba, ba), 0.0, 1.0));
        col += vec3(0.96, 0.80, 0.32) * exp(-seg * 85.0) * 0.85;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 37. Hero Shooters, Role Kits & Ultimate Economy (Payload track + Sapphire Tank Shield + Emerald Heal Beam + 100% Ult Surge!)
    term_genre_hero_shooter: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.022, 0.032, 0.052), vec3(0.065, 0.088, 0.135), smoothstep(-0.5, 0.5, p.y));

        // Glowing Payload Escort objective rail curving smoothly across the arena
        float trackY = -0.18 + 0.08 * sin(p.x * 5.0);
        col += vec3(0.96, 0.78, 0.28) * exp(-abs(p.y - trackY) * 58.0) * step(abs(p.x), 0.42) * 0.85;
        // Payload Objective Core Node on track
        vec2 cart = vec2(0.0, -0.18);
        vec2 cD = abs(p - cart) - vec2(0.075, 0.042);
        float cBox = length(max(cD, 0.0)) + min(max(cD.x, cD.y), 0.0);
        col = mix(col, vec3(0.16, 0.22, 0.30), smoothstep(0.004, -0.004, cBox));
        col += vec3(1.08, 0.82, 0.28) * exp(-abs(cBox) * 85.0) * 1.15;

        // Sapphire Translucent Tank Energy Barrier Arc shielding the Payload!
        vec2 shP = p - vec2(0.0, -0.04);
        float shR = length(shP);
        float shA = atan(shP.y, shP.x);
        float inArc = smoothstep(0.35, 0.55, shA) * smoothstep(2.79, 2.59, shA);
        col += vec3(0.22, 0.76, 1.18) * exp(-abs(shR - 0.24) * 55.0) * inArc * 1.35;
        col += vec3(0.18, 0.62, 1.05) * smoothstep(0.24, 0.14, shR) * inArc * 0.22;

        // Emerald Support Healing Beam arcing from left flank into Tank/Core!
        float tH = clamp((p.x + 0.34) / 0.34, 0.0, 1.0);
        float healY = -0.08 + 0.10 * sin(tH * 3.14159) + 0.06 * tH;
        col += vec3(0.24, 0.98, 0.64) * exp(-abs(p.y - healY) * 65.0) * step(-0.34, p.x) * step(p.x, 0.0) * 1.15;
        col += vec3(0.28, 1.0, 0.68) * exp(-length(p - vec2(-0.34, -0.08)) * 30.0) * 1.1;

        // Radiant 100%-Charged Crimson-Gold Ultimate Surge Ring (top-right Damage Hero!)
        vec2 ultC = vec2(0.22, 0.19);
        float uR = length(p - ultC);
        col += vec3(1.15, 0.42, 0.24) * exp(-abs(uR - 0.105) * 72.0) * 1.4;
        col += vec3(1.18, 0.86, 0.28) * exp(-uR * 20.0) * 1.35;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 38. Boomer & Arena Shooters (DOOM / Wolfenstein / Halo / Quake — Cyan jump-pad launch + Golden timed Power-Weapon ring + speed streaks)
    term_genre_boomer_arena: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.03, 0.022, 0.036), vec3(0.09, 0.055, 0.075), smoothstep(-0.5, 0.5, p.y));

        // Perspective symmetric arena floor
        if (p.y < -0.02) {
          float z = 0.24 / max(-0.01 - p.y, 0.02);
          float gx = p.x * z;
          float g = smoothstep(0.06, 0.0, abs(fract(gx * 1.1) - 0.5)) + smoothstep(0.06, 0.0, abs(fract(z * 1.1) - 0.5));
          col += vec3(0.28, 0.14, 0.18) * g * exp(-z * 0.28) * 0.65;
        }

        // Cyan Arena Jump-Pad launch arc sweeping up from bottom-left!
        vec2 pad = vec2(-0.24, -0.24);
        vec2 padE = vec2((p.x - pad.x) * 1.1, (p.y - pad.y) * 2.8);
        col += vec3(0.20, 0.94, 1.08) * exp(-abs(length(padE) - 0.12) * 58.0) * 1.25;
        float tJ = clamp((p.x + 0.24) / 0.42, 0.0, 1.0);
        float jY = -0.24 + 0.46 * sin(tJ * 2.35);
        col += vec3(0.24, 0.92, 1.05) * exp(-abs(p.y - jY) * 65.0) * step(-0.24, p.x) * step(p.x, 0.18) * 1.15;

        // Radiant Golden Central Power-Weapon Spawn Hologram Ring (Overshield / Rockets / BFG!)
        vec2 pw = vec2(0.10, 0.04);
        float pR = length(p - pw);
        col += vec3(1.16, 0.78, 0.22) * exp(-abs(pR - 0.135) * 72.0) * 1.4;
        col += vec3(1.12, 0.44, 0.18) * exp(-pR * 18.0) * 1.35;
        col = mix(col, vec3(1.0, 0.92, 0.65), smoothstep(0.042, 0.030, pR));

        // High-velocity crimson-amber plasma bolts streaking across horizon
        float b1 = exp(-abs(p.y - 0.22 - p.x * 0.15) * 85.0) * step(-0.38, p.x) * step(p.x, 0.04);
        float b2 = exp(-abs(p.y + 0.04 + p.x * 0.18) * 85.0) * step(0.06, p.x) * step(p.x, 0.42);
        col += vec3(1.18, 0.36, 0.20) * (b1 + b2) * 1.25;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 39. Linear Story Campaigns & Immersive Sims (Half-Life / BioShock — Atmospheric teal corridor framing radiant golden story chamber)
    term_genre_narrative_linear: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Moody art-deco / sci-fi linear corridor receding smoothly to a golden narrative doorway
        vec3 col = vec3(0.02, 0.045, 0.058);

        // Perspective corridor tunnel ribs leading the player's eye straight to the focal door
        float dBox = max(abs(p.x) * 1.15, abs(p.y - 0.02) * 0.95);
        float z = 0.26 / max(dBox, 0.06);
        float rib = smoothstep(0.10, 0.0, abs(fract(z * 1.15) - 0.5));
        float walls = smoothstep(0.08, 0.42, dBox);
        col += mix(vec3(0.05, 0.14, 0.18), vec3(0.10, 0.24, 0.26), rib) * walls * smoothstep(5.5, 0.6, z);

        // Radiant Golden Narrative Focal Chamber Doorway at vanishing point!
        vec2 doorD = abs(p - vec2(0.0, 0.02)) - vec2(0.095, 0.155);
        float door = length(max(doorD, 0.0)) + min(max(doorD.x, doorD.y), 0.0);
        col = mix(col, vec3(0.95, 0.72, 0.32), smoothstep(0.01, -0.01, door) * 0.88);
        col += vec3(1.12, 0.82, 0.36) * exp(-max(door, 0.0) * 11.0) * 0.95;

        // Subtle reflective wet floor pool + systemic electric cyan spark (BioShock / Half-Life signature!)
        if (p.y < -0.14) {
          float refl = exp(-abs(p.x) * 8.0) * smoothstep(-0.48, -0.14, p.y);
          col += vec3(0.92, 0.66, 0.28) * refl * 0.45;
          float spark = exp(-length(p - vec2(-0.14, -0.26)) * 28.0);
          col += vec3(0.28, 0.94, 1.12) * spark * 1.15;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 40. Main Quests, Side Quests, Quest Markers & Wayfinding (Golden Main Diamond + Emerald Side Shield + Cyan Exploration Ring)
    term_design_quests: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Dark parchment-slate tactical map with gentle topo contour lines
        vec3 col = mix(vec3(0.025, 0.036, 0.046), vec3(0.055, 0.082, 0.095), smoothstep(-0.5, 0.5, p.y));
        float topo = fbm(p * 4.5 + vec2(1.2, -0.7));
        float contours = smoothstep(0.055, 0.0, abs(fract(topo * 7.5) - 0.5));
        col += vec3(0.10, 0.22, 0.24) * contours * 0.45;

        // Top subtle compass bar with golden main-quest tick!
        float compBar = smoothstep(0.008, 0.0, abs(p.y - 0.34)) * step(abs(p.x), 0.38);
        col += vec3(0.24, 0.42, 0.46) * compBar * 0.75;
        col += vec3(1.12, 0.84, 0.28) * exp(-length(p - vec2(0.16, 0.34)) * 36.0) * 1.25;

        // Glowing Golden Main-Quest Spine Route from player node (-0.28,-0.16) to Main Diamond (0.20, 0.10)
        vec2 a = vec2(-0.28, -0.16);
        vec2 b = vec2(0.20, 0.10);
        vec2 ba = b - a;
        float h1 = clamp(dot(p - a, ba) / dot(ba, ba), 0.0, 1.0);
        float dMain = length((p - a) - ba * h1);
        col += vec3(1.12, 0.80, 0.24) * exp(-dMain * 65.0) * 1.1;

        // Branching Emerald Side-Quest Trail to Side Shield (0.04, -0.22)
        vec2 c = vec2(0.04, -0.22);
        vec2 ca = c - a;
        float h2 = clamp(dot(p - a, ca) / dot(ca, ca), 0.0, 1.0);
        float dSide = length((p - a) - ca * h2);
        col += vec3(0.22, 0.96, 0.64) * exp(-dSide * 68.0) * 0.95;

        // Cyan Exploration Mode Search-Radius Ring around Main Objective!
        float sr = length(p - b);
        col += vec3(0.22, 0.86, 1.08) * exp(-abs(sr - 0.145) * 65.0) * 1.05;
        col += vec3(0.16, 0.68, 0.92) * smoothstep(0.145, 0.04, sr) * 0.18;

        // Radiant Golden Main-Quest Diamond Beacon at b
        float diam = abs(p.x - b.x) + abs(p.y - b.y);
        col = mix(col, vec3(1.0, 0.86, 0.42), smoothstep(0.048, 0.036, diam));
        col += vec3(1.18, 0.82, 0.24) * exp(-diam * 18.0) * 1.25;

        // Crisp Emerald Side-Quest Marker at c + Player origin node at a
        float sD = length(p - c);
        col = mix(col, vec3(0.28, 0.98, 0.68), smoothstep(0.034, 0.025, sD));
        col += vec3(0.22, 0.96, 0.64) * exp(-sD * 22.0) * 1.0;
        col += vec3(0.95, 0.98, 1.0) * exp(-length(p - a) * 28.0) * 1.15;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 41. Easter Eggs, Hidden Secrets & Community Mysteries (Moonlit stone wall with glowing secret crack & arcane cipher rune)
    term_design_secrets: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Moonlit ancient stone blocks
        vec2 brickUv = p * vec2(4.2, 7.5);
        brickUv.x += 0.5 * floor(mod(brickUv.y, 2.0));
        vec2 bCell = fract(brickUv);
        float mortar = smoothstep(0.06, 0.0, min(min(bCell.x, 1.0 - bCell.x), min(bCell.y, 1.0 - bCell.y)));
        float stone = fbm(p * 9.0 + vec2(2.3, -1.1));
        vec3 col = mix(vec3(0.045, 0.055, 0.075), vec3(0.09, 0.11, 0.14), stone);
        col = mix(col, vec3(0.018, 0.022, 0.032), mortar * 0.85);

        // Jagged glowing hairline secret-wall crack leaking golden & amethyst mystery light!
        float jag = 0.025 * sin(p.y * 22.0) + 0.014 * sin(p.y * 51.0 + 1.4);
        float crackX = abs(p.x - jag);
        float crackLen = smoothstep(0.32, 0.24, abs(p.y));
        float crack = exp(-crackX * 115.0) * crackLen;
        float leak = exp(-crackX * 14.0) * crackLen;

        // Hidden amethyst mystery aura + warm golden discovery light spilling from inside the crack
        col += vec3(0.68, 0.34, 1.15) * leak * 0.52;
        col += vec3(1.18, 0.84, 0.32) * crack * 1.55;

        // Subtle floating arcane cipher / key-rune ring hovering softly at center of the secret!
        float r = length(p);
        float ang = atan(p.y, p.x);
        float runeRing = exp(-abs(r - 0.19) * 65.0) * (0.55 + 0.45 * sin(ang * 8.0));
        float innerHex = exp(-abs(r - 0.11) * 58.0) * (0.6 + 0.4 * cos(ang * 6.0));
        col += vec3(0.45, 0.94, 1.12) * runeRing * 0.95;
        col += vec3(1.15, 0.78, 0.28) * innerHex * 1.15;

        // Faint floating discovery sparkles
        float sp1 = exp(-length(p - vec2(-0.12, 0.14)) * 38.0);
        float sp2 = exp(-length(p - vec2( 0.15, -0.09)) * 42.0);
        float sp3 = exp(-length(p - vec2( 0.08,  0.22)) * 45.0);
        col += vec3(1.1, 0.92, 0.55) * (sp1 + sp2 + sp3) * 1.1;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 42. Community Hubs, Friends Lists & Social Systems (Circular twilight social plaza, golden beacon & linked emerald friend constellations)
    term_mp_social_hubs: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Deep welcoming twilight courtyard
        vec3 col = mix(vec3(0.025, 0.040, 0.052), vec3(0.065, 0.095, 0.115), smoothstep(-0.5, 0.5, p.y));

        // Concentric plaza floor rings + radial walkways
        float r = length(p);
        float ang = atan(p.y, p.x);
        float ring1 = exp(-abs(r - 0.17) * 58.0);
        float ring2 = exp(-abs(r - 0.34) * 52.0);
        float spokes = exp(-abs(sin(ang * 3.0)) * 32.0) * smoothstep(0.36, 0.14, r) * smoothstep(0.06, 0.12, r);
        col += vec3(0.22, 0.48, 0.52) * (ring1 * 0.75 + ring2 * 0.85 + spokes * 0.45);

        // Warm Golden Central Hub Gathering Beacon
        col += vec3(1.15, 0.82, 0.30) * exp(-r * 13.5) * 1.35;
        col = mix(col, vec3(1.0, 0.92, 0.68), smoothstep(0.052, 0.036, r));

        // Linked 3-Player Emerald Friend Party Constellation on upper-right plaza!
        vec2 f1 = vec2(0.18, 0.15);
        vec2 f2 = vec2(0.29, 0.02);
        vec2 f3 = vec2(0.14, -0.05);
        vec2 e12 = f2 - f1;
        float d12 = length((p - f1) - e12 * clamp(dot(p - f1, e12) / dot(e12, e12), 0.0, 1.0));
        vec2 e23 = f3 - f2;
        float d23 = length((p - f2) - e23 * clamp(dot(p - f2, e23) / dot(e23, e23), 0.0, 1.0));
        vec2 e31 = f1 - f3;
        float d31 = length((p - f3) - e31 * clamp(dot(p - f3, e31) / dot(e31, e31), 0.0, 1.0));
        col += vec3(0.24, 0.98, 0.68) * exp(-min(min(d12, d23), d31) * 72.0) * 1.05;
        col += vec3(0.32, 1.02, 0.72) * (exp(-length(p - f1) * 26.0) + exp(-length(p - f2) * 26.0) + exp(-length(p - f3) * 26.0)) * 1.25;

        // Second Friendly Duo Cluster on left courtyard (Cyan social presence)
        vec2 g1 = vec2(-0.24, 0.08);
        vec2 g2 = vec2(-0.18, -0.14);
        vec2 eg = g2 - g1;
        float dg = length((p - g1) - eg * clamp(dot(p - g1, eg) / dot(eg, eg), 0.0, 1.0));
        col += vec3(0.24, 0.86, 1.12) * exp(-dg * 72.0) * 0.95;
        col += vec3(0.32, 0.92, 1.18) * (exp(-length(p - g1) * 26.0) + exp(-length(p - g2) * 26.0)) * 1.15;

        // Warm outer vendor / activity portal glow markers
        float v1 = exp(-length(p - vec2(0.0, 0.34)) * 22.0);
        float v2 = exp(-length(p - vec2(0.0, -0.34)) * 22.0);
        col += vec3(1.05, 0.68, 0.24) * (v1 + v2) * 1.0;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 43. Community Events & Seasonal Festivals (Four-season celestial calendar ring + glowing community progress meter + warm festival lantern sparks)
    term_mp_live_events: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.024, 0.032, 0.048), vec3(0.060, 0.075, 0.110), smoothstep(-0.5, 0.5, p.y));

        // Four-Season Celestial Ring (Spring Emerald, Summer Gold, Autumn Amber, Winter Cyan)
        float r = length(p);
        float ang = atan(p.y, p.x);
        float ringMask = exp(-abs(r - 0.27) * 46.0);
        vec3 sCol = (ang > 1.5708) ? vec3(0.24, 0.96, 0.66)
                  : (ang > 0.0)    ? vec3(1.12, 0.84, 0.28)
                  : (ang > -1.5708)? vec3(1.08, 0.48, 0.22)
                                   : vec3(0.28, 0.88, 1.15);
        float sep = smoothstep(0.03, 0.10, abs(sin(ang * 2.0)));
        col += sCol * ringMask * sep * 1.35;

        // Central Cooperative Community Progress Ring (filled ~78% radiant gold-emerald!)
        float progMask = exp(-abs(r - 0.14) * 62.0);
        float filled = smoothstep(-2.3, -2.15, ang);
        col += vec3(0.22, 0.30, 0.36) * progMask * 0.55;
        col += vec3(1.15, 0.86, 0.32) * progMask * filled * 1.35;
        col += vec3(0.95, 0.72, 0.26) * exp(-r * 15.0) * 0.90;

        // Warm Floating Festival Lantern Sparks orbiting the calendar ring
        float l1 = exp(-length(p - vec2(-0.35,  0.22)) * 22.0);
        float l2 = exp(-length(p - vec2( 0.36,  0.20)) * 24.0);
        float l3 = exp(-length(p - vec2( 0.34, -0.23)) * 22.0);
        float l4 = exp(-length(p - vec2(-0.33, -0.21)) * 26.0);
        col += vec3(1.18, 0.78, 0.28) * (l1 + l2 + l3 + l4) * 1.2;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 44. Major Updates, Patch Safety & Fair DLC Expansions (Emerald base core + cyan versioned rails + 3 golden hexagonal DLC expansion modules)
    term_mp_updates_dlc: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.022, 0.036, 0.042), vec3(0.055, 0.088, 0.098), smoothstep(-0.5, 0.5, p.y));

        // Subtle blueprint coordinate grid
        float g = smoothstep(0.04, 0.0, abs(fract(p.x * 6.0) - 0.5)) + smoothstep(0.04, 0.0, abs(fract(p.y * 6.0) - 0.5));
        col += vec3(0.08, 0.20, 0.22) * g * 0.25;

        // Cyan versioned pipeline rails connecting Base Core (-0.18, 0.0) to 3 Expansion Hex Modules
        vec2 core = vec2(-0.18, 0.0);
        vec2 m1 = vec2(0.18,  0.22);
        vec2 m2 = vec2(0.24,  0.00);
        vec2 m3 = vec2(0.18, -0.22);
        vec2 r1 = m1 - core; float d1 = length((p - core) - r1 * clamp(dot(p - core, r1) / dot(r1, r1), 0.0, 1.0));
        vec2 r2 = m2 - core; float d2 = length((p - core) - r2 * clamp(dot(p - core, r2) / dot(r2, r2), 0.0, 1.0));
        vec2 r3 = m3 - core; float d3 = length((p - core) - r3 * clamp(dot(p - core, r3) / dot(r3, r3), 0.0, 1.0));
        col += vec3(0.22, 0.90, 1.12) * exp(-min(min(d1, d2), d3) * 68.0) * 1.15;

        // Solid Emerald-Slate Base Game Core Hexagon on left
        vec2 cp = p - core;
        float coreHex = max(abs(cp.x) * 0.866 + abs(cp.y) * 0.5, abs(cp.y));
        col = mix(col, vec3(0.10, 0.34, 0.26), smoothstep(0.145, 0.132, coreHex));
        col += vec3(0.26, 0.98, 0.68) * exp(-abs(coreHex - 0.14) * 65.0) * 1.35;
        col += vec3(0.32, 1.00, 0.72) * exp(-length(cp) * 18.0) * 0.75;

        // Three Radiant Golden Modular DLC / Major Update Expansion Hexagons snapping in on right!
        float h1 = max(abs(p.x - m1.x) * 0.866 + abs(p.y - m1.y) * 0.5, abs(p.y - m1.y));
        float h2 = max(abs(p.x - m2.x) * 0.866 + abs(p.y - m2.y) * 0.5, abs(p.y - m2.y));
        float h3 = max(abs(p.x - m3.x) * 0.866 + abs(p.y - m3.y) * 0.5, abs(p.y - m3.y));
        float hexFill = smoothstep(0.082, 0.070, h1) + smoothstep(0.082, 0.070, h2) + smoothstep(0.082, 0.070, h3);
        float hexRim  = exp(-abs(h1 - 0.078) * 72.0) + exp(-abs(h2 - 0.078) * 72.0) + exp(-abs(h3 - 0.078) * 72.0);
        col = mix(col, vec3(0.34, 0.24, 0.09), clamp(hexFill, 0.0, 1.0) * 0.90);
        col += vec3(1.16, 0.82, 0.28) * hexRim * 1.35;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 45. Inventory Systems, Storage, Hotbars & Resource Management (Modular 3x3 inventory grid, gold locked legendary slot, bottom hotbar & cyan quick-stack arcs to vault)
    term_design_inventory: `
      float sdBoxInv(vec2 p, vec2 b) {
        vec2 d = abs(p) - b;
        return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
      }
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.022, 0.032, 0.038), vec3(0.052, 0.074, 0.084), smoothstep(-0.5, 0.5, p.y));

        // Left 3x3 Player Inventory Grid
        for (int ix = 0; ix < 3; ix++) {
          for (int iy = 0; iy < 3; iy++) {
            vec2 c = vec2(-0.29 + float(ix) * 0.125, 0.23 - float(iy) * 0.125);
            float d = sdBoxInv(p - c, vec2(0.048, 0.048));
            float fill = smoothstep(0.004, -0.004, d);
            float rim  = exp(-abs(d) * 95.0);
            bool isGold = (ix == 0 && iy == 0);
            bool isEmer = (ix == 1 && iy == 0) || (ix == 2 && iy == 1) || (ix == 0 && iy == 2);
            bool isCyan = (ix == 1 && iy == 1) || (ix == 2 && iy == 0);
            vec3 slotBg = isGold ? vec3(0.28, 0.20, 0.07)
                        : isEmer ? vec3(0.08, 0.22, 0.16)
                        : isCyan ? vec3(0.08, 0.20, 0.26)
                                 : vec3(0.06, 0.09, 0.11);
            vec3 slotRim = isGold ? vec3(1.18, 0.84, 0.28)
                         : isEmer ? vec3(0.24, 0.94, 0.62)
                         : isCyan ? vec3(0.24, 0.86, 1.12)
                                  : vec3(0.22, 0.34, 0.38);
            col = mix(col, slotBg, fill * 0.92);
            col += slotRim * rim * (isGold ? 1.35 : 0.85);
            if (isGold) {
              // Glowing favorite/lock star core inside legendary slot!
              col += vec3(1.2, 0.9, 0.35) * exp(-length(p - c) * 34.0) * 1.15;
            }
          }
        }

        // Right Vertical Storage Vault Bank (3 stacked vault cells)
        for (int vy = 0; vy < 3; vy++) {
          vec2 vc = vec2(0.28, 0.23 - float(vy) * 0.125);
          float vd = sdBoxInv(p - vc, vec2(0.082, 0.048));
          col = mix(col, vec3(0.07, 0.14, 0.17), smoothstep(0.004, -0.004, vd) * 0.92);
          col += vec3(0.26, 0.88, 1.08) * exp(-abs(vd) * 88.0) * 0.95;
        }

        // Cyan Quick-Stack Transfer Arc streaming cleanly from Inventory to Vault!
        float tQ = clamp((p.x - 0.01) / 0.19, 0.0, 1.0);
        float arcY = 0.11 + 0.07 * sin(tQ * 3.14159);
        float inArc = step(0.01, p.x) * step(p.x, 0.20);
        col += vec3(0.26, 0.96, 1.16) * exp(-abs(p.y - arcY) * 68.0) * inArc * 1.3;

        // Bottom 5-Slot Quick Hotbar with active glowing emerald selection border
        for (int hx = 0; hx < 5; hx++) {
          vec2 hc = vec2(-0.24 + float(hx) * 0.12, -0.26);
          float hd = sdBoxInv(p - hc, vec2(0.046, 0.046));
          col = mix(col, vec3(0.06, 0.09, 0.11), smoothstep(0.004, -0.004, hd) * 0.94);
          vec3 hRim = (hx == 1) ? vec3(0.28, 1.02, 0.68) : vec3(0.24, 0.38, 0.42);
          col += hRim * exp(-abs(hd) * 90.0) * (hx == 1 ? 1.4 : 0.8);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `
  });
})();
