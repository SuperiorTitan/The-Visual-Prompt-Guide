// The Visual Prompt Guide — Real-Time WebGL GLSL Raymarching & Optical Studio Renderer
// Renders high-resolution, physically based 3D visuals on a shared offscreen WebGL canvas
// plus pixel-locked optical composites for Comparison 01 (rim light, wet reflections, f/1.4 bokeh).

(function () {
  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const COMMON_GLSL = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
    #else
      precision mediump float;
    #endif
    varying vec2 vUv;
    uniform vec2 uRes;

    const float PI = 3.14159265359;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    vec2 hash22(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.xx + p3.yz) * p3.zy);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash12(i);
      float b = hash12(i + vec2(1.0, 0.0));
      float c = hash12(i + vec2(0.0, 1.0));
      float d = hash12(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 5; i++) {
        v += a * noise(p);
        p = rot * p * 2.03 + vec2(17.1, 31.7);
        a *= 0.5;
      }
      return v;
    }

    vec3 aces(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    vec3 finish(vec3 col, vec2 uv) {
      col = aces(col);
      float vig = 1.0 - 0.24 * dot(uv - 0.5, uv - 0.5) * 2.2;
      col *= vig;
      // Subtle film grain
      col += (hash12(uv * uRes) - 0.5) * 0.015;
      return pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
    }

    float sdSphere(vec3 p, float r) { return length(p) - r; }
    float sdBox(vec3 p, vec3 b) {
      vec3 q = abs(p) - b;
      return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
    }
    float sdRoundBox(vec3 p, vec3 b, float r) {
      vec3 q = abs(p) - b;
      return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
    }
    mat2 rot2(float a) {
      float s = sin(a), c = cos(a);
      return mat2(c, -s, s, c);
    }
  `;

  // 23+ Bespoke Physically-Inspired Fragment Shaders
  const SHADERS = {
    // ------------------------------------------------------------------
    // COVER HERO: "The Visual Prompt Guide" — Iconic Raymarched Cinema Cover
    // Showcases Volumetric Light, Mirror Water, Fresnel, Iridescence, Bokeh,
    // Anamorphic Flare & ACES Filmic Tone Mapping in ONE breathtaking frame!
    // ------------------------------------------------------------------
    cover_cinema_hero: `
      float sdTorus(vec3 p, vec2 t) {
        vec2 q = vec2(length(p.xy) - t.x, p.z);
        return length(q) - t.y;
      }

      float sdOctahedron(vec3 p, float s) {
        p = abs(p);
        return (p.x + p.y + p.z - s) * 0.57735027;
      }

      vec3 coverSky(vec3 rd) {
        vec3 sunDir = normalize(vec3(0.0, 0.14, -1.0));
        float sy = clamp(rd.y, 0.0, 1.0);
        // Deep rich twilight-indigo zenith -> moody slate-teal -> fiery sunset amber horizon
        vec3 zenith = vec3(0.012, 0.032, 0.068);
        vec3 mid = vec3(0.045, 0.095, 0.165);
        vec3 hor = vec3(0.95, 0.36, 0.11);
        vec3 sky = mix(hor, mix(mid, zenith, smoothstep(0.14, 0.72, sy)), pow(sy, 0.38));

        // Focused warm sunset glow behind horizon
        float sd = max(dot(rd, sunDir), 0.0);
        sky += vec3(1.65, 0.68, 0.20) * pow(sd, 22.0) * 0.55;
        sky += vec3(0.45, 0.16, 0.08) * pow(sd, 4.0) * 0.25;

        // Dramatic sculpted twilight clouds catching fiery rim light
        if (rd.y > 0.02) {
          vec2 cuv = rd.xz / (rd.y + 0.18);
          float cl = smoothstep(0.46, 0.80, fbm(cuv * 1.15 + vec2(2.3, 0.8)));
          vec3 clCol = mix(vec3(0.02, 0.04, 0.08), vec3(1.25, 0.52, 0.18), pow(sd, 3.5) * 0.75 + 0.08);
          sky = mix(sky, clCol, cl * smoothstep(0.02, 0.24, rd.y) * 0.72);
        }

        // Distant atmospheric mountain silhouettes
        float mH = 0.05 + 0.14 * smoothstep(0.16, 0.72, abs(rd.x)) + 0.045 * (fbm(vec2(rd.x * 5.5, 1.4)) - 0.5);
        if (rd.y < mH && rd.y > -0.02) {
          vec3 mCol = mix(vec3(0.018, 0.032, 0.052), hor * 0.28, exp(-abs(rd.x) * 2.4) * 0.55);
          sky = mix(sky, mCol, smoothstep(mH, mH - 0.015, rd.y));
        }
        return sky;
      }

      float mapCover(vec3 p, out int mat) {
        // 1. Monumental floating obsidian monolith ring (beveled torus)
        vec3 rp = p - vec3(0.0, 0.92, -3.4);
        float outerRing = sdTorus(rp, vec2(0.88, 0.11));
        // Inner luminous golden energy halo nestled inside the ring!
        float innerHalo = sdTorus(rp, vec2(0.76, 0.028));

        // 2. Floating faceted iridescent crystal prism hovering at the exact heart!
        vec3 cp = p - vec3(0.0, 0.92, -3.4);
        cp.xz = rot2(0.55) * cp.xz;
        cp.xy = rot2(0.28) * cp.xy;
        float crystal = sdOctahedron(cp, 0.34);

        // 3. Symmetrical receding basalt temple monolith pillars flanking the water basin
        vec3 pp = p;
        pp.x = abs(pp.x) - 1.95;
        float zCell = clamp(floor((-pp.z + 1.0) / 1.8), 0.0, 4.0);
        pp.z = pp.z + 1.0 + zCell * 1.8 - 0.9;
        float pillar = sdRoundBox(pp - vec3(0.0, 1.15, 0.0), vec3(0.20, 1.55, 0.20), 0.03);

        // 4. Stepped obsidian plinth emerging just above the waterline beneath the portal
        float plinth = sdRoundBox(p - vec3(0.0, 0.03, -3.4), vec3(1.15, 0.06, 0.65), 0.02);

        float d = outerRing; mat = 1; // obsidian ring
        if (innerHalo < d) { d = innerHalo; mat = 2; } // glowing amber halo
        if (crystal < d) { d = crystal; mat = 3; }     // iridescent chrome crystal
        if (pillar < d) { d = pillar; mat = 4; }       // dark basalt pillars
        if (plinth < d) { d = plinth; mat = 1; }
        return d;
      }

      vec3 calcCoverN(vec3 p) {
        int m;
        vec2 e = vec2(0.0025, 0.0);
        return normalize(vec3(
          mapCover(p + e.xyy, m) - mapCover(p - e.xyy, m),
          mapCover(p + e.yxy, m) - mapCover(p - e.yxy, m),
          mapCover(p + e.yyx, m) - mapCover(p - e.yyx, m)
        ));
      }

      vec3 shadeCoverRay(vec3 ro, vec3 rd, out float hitDist) {
        float t = 0.0;
        int mat = 0;
        bool hit = false;
        float haloGlow = 0.0;

        for (int i = 0; i < 84; i++) {
          vec3 pos = ro + rd * t;
          float d = mapCover(pos, mat);
          // Tight localized volumetric halo glow strictly near the golden portal ring!
          float dHalo = sdTorus(pos - vec3(0.0, 0.92, -3.4), vec2(0.76, 0.028));
          haloGlow += exp(-dHalo * 12.0) * 0.028;
          if (d < 0.0025) { hit = true; break; }
          if (t > 16.0) break;
          t += d * 0.9;
        }
        hitDist = t;

        vec3 col = coverSky(rd);
        vec3 sunDir = normalize(vec3(0.25, 0.35, -0.9));

        if (hit) {
          vec3 pos = ro + rd * t;
          vec3 n = calcCoverN(pos);
          vec3 v = -rd;
          vec3 r = reflect(rd, n);
          float fres = 0.05 + 0.95 * pow(1.0 - max(dot(n, v), 0.0), 4.5);

          if (mat == 2) {
            // Blazing warm gold-white emissive inner halo
            col = vec3(4.5, 2.25, 0.65);
          } else if (mat == 3) {
            // Dark faceted obsidian-chrome + electric thin-film iridescent crystal!
            vec3 irid = 0.5 + 0.5 * cos(6.28318 * (fres * 2.1 + dot(n, vec3(0.4, 0.7, 0.2)) * 0.6 + vec3(0.0, 0.33, 0.67)));
            vec3 envR = coverSky(r);
            float coreRim = pow(1.0 - max(dot(n, v), 0.0), 2.0);
            float spec = pow(max(dot(n, normalize(vec3(-0.4, 0.6, 0.7))), 0.0), 36.0);
            col = vec3(0.03, 0.04, 0.08) + envR * 0.65 + irid * (0.28 + 1.55 * coreRim) + vec3(2.8, 2.2, 1.4) * spec;
          } else {
            // Sleek dark obsidian / basalt monoliths catching dramatic fiery rim light!
            vec3 toPortal = normalize(vec3(0.0, 0.92, -3.4) - pos);
            float pDist = length(vec3(0.0, 0.92, -3.4) - pos);
            float pDiff = max(dot(n, toPortal), 0.0) / (0.35 + 0.25 * pDist * pDist);
            float skyDiff = 0.5 + 0.5 * n.y;
            vec3 alb = (mat == 1) ? vec3(0.022, 0.028, 0.038) : vec3(0.028, 0.038, 0.052);
            alb *= 0.75 + 0.4 * fbm(pos.xy * 6.0 + pos.z);
            col = alb * (vec3(0.18, 0.38, 0.62) * skyDiff * 0.65 + vec3(2.8, 1.25, 0.32) * pDiff * 1.85);
            col += coverSky(r) * fres * (mat == 1 ? 0.62 : 0.32);
            col += vec3(2.4, 1.15, 0.32) * fres * pDiff * 1.1;
          }
          // Subtle moody aerial fog blending distant pillars cleanly into twilight
          float fog = 1.0 - exp(-t * 0.075);
          col = mix(col, vec3(0.11, 0.10, 0.14), fog * 0.48);
        }

        // Add tight lush golden portal bloom without washing out sky
        col += vec3(1.85, 0.85, 0.22) * min(haloGlow, 1.35) * 0.55;
        return col;
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Low heroic cinematic camera skimming just above the mirror water basin!
        vec3 ro = vec3(0.0, 0.54, 1.55);
        vec3 ta = vec3(0.0, 0.78, -3.4);
        vec3 ww = normalize(ta - ro);
        vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
        vec3 vv = cross(uu, ww);
        vec3 rd = normalize(p.x * uu + p.y * vv + 1.68 * ww);

        float tHit;
        vec3 col;

        // Check mirror water basin at y = 0.0
        float tWater = (rd.y < -0.001) ? (-ro.y / rd.y) : 1e5;
        vec3 sceneCol = shadeCoverRay(ro, rd, tHit);

        if (tWater < tHit && tWater < 28.0) {
          vec3 wPos = ro + rd * tWater;
          // Delicate concentric water ripples radiating gently around the plinth
          float rPlinth = length(wPos.xz - vec2(0.0, -3.4));
          float rip = sin(rPlinth * 24.0) * exp(-rPlinth * 0.45) * 0.012;
          vec2 wn = vec2(fbm(wPos.xz * 3.8) - 0.5, fbm(wPos.xz * 3.8 + 7.4) - 0.5) * 0.028 + rip;
          vec3 nW = normalize(vec3(wn.x, 1.0, wn.y));

          vec3 rDir = reflect(rd, nW);
          float rHit;
          vec3 reflCol = shadeCoverRay(wPos + vec3(0.0, 0.01, 0.0), rDir, rHit);

          // Physical water Fresnel: deep teal water at steep foreground -> blazing mirror near horizon!
          float fres = 0.06 + 0.94 * pow(1.0 - max(dot(nW, -rd), 0.0), 3.6);
          vec3 deepTeal = vec3(0.015, 0.065, 0.092);
          col = mix(deepTeal, reflCol * 0.92, clamp(fres * 1.15, 0.22, 0.96));
          // Vertical shimmering golden light path across rippled water
          float shimmer = exp(-abs(wPos.x) * 1.45) * (0.45 + 0.55 * fbm(vec2(wPos.x * 12.0, wPos.z * 28.0)));
          col += vec3(1.85, 0.92, 0.28) * shimmer * 0.26 * exp(-tWater * 0.1);
        } else {
          col = sceneCol;
        }

        // Diagonal volumetric golden god rays slicing across upper pillars!
        float ray1 = smoothstep(0.45, 0.95, sin((p.x * 0.85 - p.y * 0.55) * 12.0) * 0.5 + 0.5);
        float rayMask = exp(-length(p - vec2(0.0, 0.12)) * 2.2) * smoothstep(-0.22, 0.35, p.y);
        col += vec3(1.35, 0.82, 0.34) * ray1 * rayMask * 0.22;

        // Crisp subtle horizontal cobalt-blue ANAMORPHIC LENS FLARE kissing the floating crystal!
        vec2 cPos = vec2(0.0, 0.065);
        float anam = exp(-abs(p.y - cPos.y) * 95.0) * exp(-abs(p.x) * 1.65);
        float anamSoft = exp(-abs(p.y - cPos.y) * 26.0) * exp(-abs(p.x) * 1.2) * 0.25;
        col += vec3(0.22, 0.68, 2.2) * (anam * 0.95 + anamSoft);
        col += vec3(2.2, 1.9, 1.4) * exp(-abs(p.y - cPos.y) * 180.0) * exp(-abs(p.x) * 4.5) * 0.7;

        // Luminous floating golden dust motes & soft foreground f/1.4 bokeh orbs!
        for (int i = 0; i < 16; i++) {
          float fi = float(i);
          vec2 h = hash22(vec2(fi * 5.17, fi * 3.71 + 1.9));
          vec2 bp = (h - 0.5) * vec2(1.45, 0.88);
          float d = length(p - bp);
          if (i < 6) {
            // Soft outer peripheral bokeh orbs
            float rad = 0.032 + 0.035 * hash12(vec2(fi, 8.1));
            float disc = smoothstep(rad + 0.01, rad - 0.008, d) * smoothstep(0.18, 0.52, length(bp));
            col += vec3(1.85, 1.15, 0.42) * disc * 0.20;
          } else {
            // Crisp drifting glowing sparks
            col += mix(vec3(2.6, 1.6, 0.55), vec3(0.45, 1.9, 2.2), step(0.65, hash12(vec2(fi, 2.2)))) * exp(-d * 95.0);
          }
        }

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Comparison 02 Step 3: Soft Area Light on Glossy Burgundy Sphere
    // Carefully matched to comp02_01_point.jpg & comp02_02_spot.jpg!
    // ------------------------------------------------------------------
    comp02_03_area: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Calibrated to match comp02_01_point.jpg framing & sphere scale inside the drag slider!
        vec3 ro = vec3(0.0, 0.72, 3.05);
        vec3 ta = vec3(0.0, 0.48, 0.0);
        vec3 ww = normalize(ta - ro);
        vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
        vec3 vv = cross(uu, ww);
        vec3 rd = normalize(p.x * uu + p.y * vv + 1.72 * ww);

        vec3 spC = vec3(0.0, 0.34, 0.0);
        float spR = 0.34;
        // Ray-sphere intersection
        vec3 oc = ro - spC;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - spR * spR;
        float h = b * b - c;
        float tS = (h > 0.0) ? (-b - sqrt(h)) : 1e5;
        // Ray-plane floor y = 0
        float tP = (rd.y < -0.0005) ? (-ro.y / rd.y) : 1e5;

        // Softbox area light above & slightly left
        vec3 lbC = vec3(-0.45, 2.1, 0.55);
        vec3 lbN = normalize(vec3(0.22, -0.94, -0.24));
        vec3 lbU = normalize(cross(lbN, vec3(0.0, 0.0, 1.0)));
        vec3 lbV = cross(lbU, lbN);
        vec2 lbHalf = vec2(0.85, 0.52);

        vec3 col = vec3(0.018, 0.019, 0.021) * smoothstep(-0.2, 0.6, -p.y + 0.25);

        if (tS < tP && tS < 1e4) {
          vec3 pos = ro + rd * tS;
          vec3 n = normalize(pos - spC);
          vec3 v = -rd;
          vec3 r = reflect(rd, n);

          // Approximate broad area light diffuse via multi-tap sampling across softbox
          float diff = 0.0;
          for (int ix = -1; ix <= 1; ix++) {
            for (int iy = -1; iy <= 1; iy++) {
              vec3 lp = lbC + lbU * (float(ix) * lbHalf.x * 0.72) + lbV * (float(iy) * lbHalf.y * 0.72);
              vec3 l = normalize(lp - pos);
              diff += max(dot(n, l), 0.0);
            }
          }
          diff /= 9.0;

          // Analytical rectangular softbox reflection!
          float denom = dot(r, lbN);
          float specRect = 0.0;
          if (denom < -0.001) {
            float tL = dot(lbC - pos, lbN) / denom;
            if (tL > 0.0) {
              vec3 hit = pos + r * tL - lbC;
              vec2 q = vec2(dot(hit, lbU), dot(hit, lbV));
              vec2 d = abs(q) - lbHalf;
              float dist = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
              specRect = smoothstep(0.11, -0.04, dist) * 1.65;
              // Soft diffuser glow halo around softbox
              specRect += exp(-max(dist, 0.0) * 3.8) * 0.35;
            }
          }

          float fres = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
          vec3 burgundy = vec3(0.28, 0.026, 0.055);
          // Subtle soft floor bounce under sphere
          float bounce = smoothstep(0.3, -0.9, n.y) * 0.08;
          col = burgundy * (0.14 + diff * 1.15 + bounce);
          col += vec3(1.0, 0.97, 0.94) * specRect * (0.28 + 0.72 * fres);
          // Subtle studio rim
          col += vec3(0.08, 0.09, 0.11) * fres * smoothstep(-0.3, 0.8, n.y);
        } else if (tP < 1e4) {
          vec3 pos = ro + rd * tP;
          float dR = length(pos.xz);
          float grain = (fbm(pos.xz * 26.0) - 0.5) * 0.018;
          vec3 floorAlb = vec3(0.125, 0.13, 0.14) + grain;

          // Broad soft area-light pool & buttery feathered shadow (9-tap softbox shadow!)
          float lit = 0.0;
          for (int ix = -2; ix <= 2; ix++) {
            for (int iy = -2; iy <= 2; iy++) {
              vec3 lp = lbC + lbU * (float(ix) * lbHalf.x * 0.48) + lbV * (float(iy) * lbHalf.y * 0.48);
              vec3 toL = lp - pos;
              float distL = length(toL);
              vec3 ld = toL / distL;
              // Ray-sphere shadow test
              vec3 oc2 = pos - spC;
              float b2 = dot(oc2, ld);
              float c2 = dot(oc2, oc2) - spR * spR;
              float h2 = b2 * b2 - c2;
              float sh = (h2 > 0.0 && b2 < 0.0) ? 0.0 : 1.0;
              float att = 1.0 / (1.0 + 0.16 * distL * distL);
              lit += sh * max(ld.y, 0.0) * att;
            }
          }
          lit /= 25.0;
          // Ambient occlusion directly under sphere contact
          float ao = smoothstep(0.0, 0.42, length(pos.xz) - 0.06);
          float falloff = exp(-dR * 0.42);
          col = floorAlb * (0.04 + lit * 2.55 * falloff) * (0.35 + 0.65 * ao);
          // Faint burgundy bounce light onto floor near sphere
          col += vec3(0.14, 0.02, 0.03) * exp(-dR * 3.0) * 0.35;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 03: Image-Based Lighting (IBL) & HDRI — Chrome Sphere in Forest
    // ------------------------------------------------------------------
    term_03_ibl: `
      vec3 forestEnv(vec3 d) {
        float y = d.y;
        // Sky dome with bright sunlit forest canopy gaps
        vec3 sky = mix(vec3(0.32, 0.56, 0.85), vec3(1.4, 1.32, 1.05), pow(max(dot(d, normalize(vec3(0.4, 0.7, 0.3))), 0.0), 6.0));
        float ang = atan(d.z, d.x);
        float canopy = fbm(vec2(ang * 3.5, y * 5.0 + 1.2));
        float leaves = smoothstep(0.36, 0.62, canopy) * smoothstep(-0.1, 0.35, y) * smoothstep(0.92, 0.45, y);
        vec3 foliage = mix(vec3(0.05, 0.16, 0.04), vec3(0.32, 0.52, 0.12), fbm(vec2(ang * 9.0, y * 12.0)));
        // Tree trunks
        float trunks = smoothstep(0.76, 0.88, sin(ang * 11.0 + sin(ang * 3.0)) * 0.5 + 0.5) * smoothstep(0.45, 0.0, y) * smoothstep(-0.25, 0.02, y);
        vec3 upper = mix(sky * 1.45, foliage, leaves * 0.86);
        upper = mix(upper, vec3(0.12, 0.08, 0.05), trunks * 0.85);
        // Woodland moss floor
        vec3 ground = mix(vec3(0.06, 0.12, 0.04), vec3(0.18, 0.24, 0.07), fbm(d.xz / max(-y, 0.15) * 1.8));
        ground *= 0.45 + 0.55 * smoothstep(-0.9, -0.05, y);
        return mix(ground, upper, smoothstep(-0.04, 0.06, y));
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 ro = vec3(0.0, 0.28, 2.3);
        vec3 rd = normalize(vec3(p.x, p.y - 0.07, -1.55));
        // Soft blurred forest background
        vec3 bg = forestEnv(normalize(vec3(p.x * 0.8, p.y * 0.7 + 0.08, -1.0))) * 0.55;
        // Bokeh sun spots in forest background
        bg += vec3(1.2, 1.1, 0.7) * pow(smoothstep(0.55, 0.95, fbm(p * 3.4 + 2.0)), 3.0) * 0.65;

        // Chrome kettle-like sphere on mossy pedestal
        vec3 spC = vec3(0.0, 0.12, 0.0);
        float spR = 0.54;
        vec3 oc = ro - spC;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - spR * spR;
        float h = b * b - c;
        float tS = (h > 0.0) ? (-b - sqrt(h)) : 1e5;
        float tG = (rd.y < -0.001) ? ((-0.42 - ro.y) / rd.y) : 1e5;

        vec3 col = bg;
        if (tG < tS && tG < 1e4) {
          vec3 pos = ro + rd * tG;
          float moss = fbm(pos.xz * 7.5);
          vec3 mCol = mix(vec3(0.07, 0.14, 0.04), vec3(0.24, 0.34, 0.09), moss);
          float ao = smoothstep(0.18, 0.85, length(pos.xz));
          col = mix(bg, mCol * (0.28 + 0.72 * ao), exp(-tG * 0.18));
        }
        if (tS < tG && tS < 1e4) {
          vec3 pos = ro + rd * tS;
          vec3 n = normalize(pos - spC);
          // Subtle brushed steel micro-normal
          n = normalize(n + vec3(0.0, (noise(pos.xy * 120.0) - 0.5) * 0.015, 0.0));
          vec3 r = reflect(rd, n);
          vec3 env = forestEnv(r);
          float fres = 0.72 + 0.28 * pow(1.0 - max(dot(n, -rd), 0.0), 4.0);
          col = env * vec3(0.92, 0.95, 0.93) * fres;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 04: Emissive & Practical Neon Lighting (Cyberpunk Rain Alley)
    // ------------------------------------------------------------------
    term_04_emissive: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Perspective alley corridor
        vec3 ro = vec3(0.0, 0.15, 0.0);
        vec3 rd = normalize(vec3(p.x, p.y - 0.04, -1.15));

        float tWallL = (-1.15 - ro.x) / min(rd.x, -0.0001);
        float tWallR = (1.15 - ro.x) / max(rd.x, 0.0001);
        float tFloor = (-0.75 - ro.y) / min(rd.y, -0.0001);
        float tBack = -9.0 / min(rd.z, -0.0001);

        float t = tBack;
        int mat = 0; // 0 back, 1 left wall, 2 right wall, 3 floor
        if (rd.x < -0.001 && tWallL > 0.0 && tWallL < t) { t = tWallL; mat = 1; }
        if (rd.x > 0.001 && tWallR > 0.0 && tWallR < t) { t = tWallR; mat = 2; }
        if (rd.y < -0.001 && tFloor > 0.0 && tFloor < t) { t = tFloor; mat = 3; }

        vec3 pos = ro + rd * t;
        // Two strong practical neon emitters: Magenta on Left, Cyan on Right
        vec3 lMag = vec3(-1.05, 0.38, -3.2);
        vec3 lCya = vec3(1.05, 0.18, -4.6);
        vec3 cMag = vec3(2.4, 0.16, 1.35);
        vec3 cCya = vec3(0.12, 1.85, 2.35);

        vec3 col = vec3(0.015, 0.02, 0.035);

        if (mat == 1 || mat == 2) {
          vec3 n = (mat == 1) ? vec3(1.0, 0.0, 0.0) : vec3(-1.0, 0.0, 0.0);
          vec2 buv = vec2(pos.z * 3.0, pos.y * 6.0);
          float brick = smoothstep(0.08, 0.15, fract(buv.y)) * smoothstep(0.05, 0.1, fract(buv.x + 0.5 * floor(buv.y)));
          float damp = fbm(pos.zy * 2.5);
          vec3 alb = mix(vec3(0.04, 0.045, 0.055), vec3(0.11, 0.11, 0.13), brick * (0.5 + 0.5 * damp));

          vec3 toM = lMag - pos; float dM = length(toM);
          vec3 toC = lCya - pos; float dC = length(toC);
          col = alb * 0.15;
          col += alb * cMag * (max(dot(n, toM / dM), 0.15) / (0.35 + 0.45 * dM * dM));
          col += alb * cCya * (max(dot(n, toC / dC), 0.15) / (0.35 + 0.45 * dC * dC));

          // Neon sign boxes mounted on walls
          if (mat == 1) {
            vec2 q = abs(pos.zy - vec2(-3.2, 0.38)) - vec2(0.55, 0.24);
            float d = length(max(q, 0.0));
            col += cMag * (smoothstep(0.05, 0.0, d) * 2.2 + exp(-d * 5.0) * 0.9);
            // Glowing neon bars inside sign
            float bars = smoothstep(0.04, 0.01, abs(pos.y - 0.44)) + smoothstep(0.04, 0.01, abs(pos.y - 0.31));
            col += vec3(3.0, 1.4, 2.2) * bars * step(abs(pos.z + 3.2), 0.45);
          } else {
            vec2 q = abs(pos.zy - vec2(-4.6, 0.18)) - vec2(0.45, 0.48);
            float d = length(max(q, 0.0));
            col += cCya * (smoothstep(0.05, 0.0, d) * 2.0 + exp(-d * 4.5) * 0.85);
            float bar = smoothstep(0.04, 0.01, abs(pos.z + 4.6));
            col += vec3(1.5, 2.8, 3.0) * bar * step(abs(pos.y - 0.18), 0.38);
          }
        } else if (mat == 3) {
          // Wet dark asphalt reflecting both practical neon pools
          float puddle = smoothstep(0.35, 0.68, fbm(pos.xz * 1.4));
          vec3 n = normalize(vec3((fbm(pos.xz * 14.0) - 0.5) * (0.28 - 0.22 * puddle), 1.0, (fbm(pos.xz * 14.0 + 9.0) - 0.5) * (0.28 - 0.22 * puddle)));
          vec3 alb = vec3(0.035, 0.038, 0.046);
          vec3 toM = lMag - pos; float dM = length(toM);
          vec3 toC = lCya - pos; float dC = length(toC);
          vec3 hM = normalize(toM / dM - rd);
          vec3 hC = normalize(toC / dC - rd);
          float shine = mix(18.0, 140.0, puddle);
          col = alb * (cMag / (0.5 + 0.35 * dM * dM) + cCya / (0.5 + 0.35 * dC * dC));
          col += cMag * pow(max(dot(n, hM), 0.0), shine) * (0.6 + 1.8 * puddle) / (0.6 + 0.25 * dM);
          col += cCya * pow(max(dot(n, hC), 0.0), shine) * (0.6 + 1.8 * puddle) / (0.6 + 0.25 * dC);
        } else {
          // Misty distant alley exit with faint backlight
          col = mix(vec3(0.02, 0.03, 0.06), vec3(0.18, 0.38, 0.55), exp(-length(p - vec2(0.0, 0.02)) * 4.5));
        }

        // Atmospheric mist glow around practical lights
        float fog = 1.0 - exp(-t * 0.14);
        col = mix(col, vec3(0.05, 0.03, 0.08), fog * 0.65);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 07: Chiaroscuro / Hard Dramatic Key (Film Noir Venetian Blinds)
    // ------------------------------------------------------------------
    term_07_chiaroscuro: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Noir monochrome plaster wall with diagonal venetian blind shadow slats
        float plaster = fbm(p * 11.0) * 0.12 + fbm(p * 34.0) * 0.05;
        // Diagonal light slats from upper-left window
        float diag = p.y * 1.15 + p.x * 0.55;
        float slats = smoothstep(-0.08, 0.06, sin(diag * 34.0));
        // Window frame mask so 65%+ of frame sits in velvet noir shadow!
        float winX = smoothstep(-0.52, -0.44, p.x) * smoothstep(0.46, 0.34, p.x);
        float winY = smoothstep(-0.36, -0.26, p.y) * smoothstep(0.48, 0.38, p.y);
        float mullion = 1.0 - smoothstep(0.035, 0.015, abs(p.x + 0.04));
        float keyMask = slats * winX * winY * mullion;
        float wallLight = 0.028 + keyMask * (1.28 + plaster * 1.8) * smoothstep(0.75, -0.35, p.x);

        // Foreground dramatic silhouette of a classic noir desk lamp + fedora figure profile
        float head = length((p - vec2(-0.18, 0.02)) * vec2(1.15, 0.92)) - 0.135;
        float shoulders = length((p - vec2(-0.22, -0.44)) * vec2(0.72, 1.05)) - 0.34;
        float hatCrown = sdRoundBox(vec3(p - vec2(-0.18, 0.16), 0.0), vec3(0.11, 0.055, 0.1), 0.02);
        float hatBrim = sdRoundBox(vec3((rot2(-0.14) * (p - vec2(-0.17, 0.10))), 0.0), vec3(0.22, 0.015, 0.1), 0.01);
        float fig = min(min(head, shoulders), min(hatCrown, hatBrim));

        float rim = smoothstep(0.02, -0.01, fig) * smoothstep(-0.022, -0.002, fig) * smoothstep(-0.25, -0.05, p.x + 0.15);
        float figMask = smoothstep(0.008, -0.004, fig);

        // Subtle volumetric cigarette smoke drifting through the bright slats
        float smoke = fbm(vec2(p.x * 4.5, p.y * 3.0 - 0.6)) * fbm(vec2(p.x * 9.0 + 3.0, p.y * 6.0));
        float smokeBeam = smoke * keyMask * 0.42;

        float lum = wallLight + smokeBeam;
        lum = mix(lum, 0.012 + rim * 1.15 + smoothstep(-0.06, 0.12, p.x) * keyMask * 0.14, figMask);

        vec3 col = vec3(lum) * vec3(0.98, 0.97, 0.95);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 08: Caustics (Dual-Voronoi Refracted Swimming Pool Web)
    // ------------------------------------------------------------------
    term_08_caustics: `
      float voronoiEdge(vec2 x) {
        vec2 n = floor(x);
        vec2 f = fract(x);
        float md1 = 8.0, md2 = 8.0;
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 g = vec2(float(i), float(j));
            vec2 o = hash22(n + g);
            vec2 r = g + o - f;
            float d = dot(r, r);
            if (d < md1) { md2 = md1; md1 = d; }
            else if (d < md2) { md2 = d; }
          }
        }
        return sqrt(md2) - sqrt(md1);
      }

      float causticPattern(vec2 uv) {
        vec2 w = uv + 0.14 * vec2(sin(uv.y * 2.1), cos(uv.x * 2.3));
        float c1 = 1.0 - smoothstep(0.0, 0.24, voronoiEdge(w * 4.5));
        float c2 = 1.0 - smoothstep(0.0, 0.26, voronoiEdge(w * 6.2 + vec2(3.7, 1.9)));
        return pow(clamp(c1 * 0.72 + c2 * 0.65, 0.0, 1.3), 2.2);
      }

      void main() {
        vec2 uv = vUv;
        // Slight perspective tilt onto submerged turquoise pool tiles
        vec2 p = (uv - 0.5) * vec2(1.0, 1.15);
        vec2 tileUv = p * (1.0 + 0.35 * uv.y);
        // Subtle water refraction warp on tiles
        vec2 warp = 0.018 * vec2(sin(tileUv.y * 24.0 + fbm(tileUv * 8.0) * 4.0), cos(tileUv.x * 22.0));
        vec2 tUv = (tileUv + warp) * 7.5;
        vec2 f = fract(tUv);
        float grout = smoothstep(0.04, 0.075, f.x) * smoothstep(0.04, 0.075, f.y) *
                      smoothstep(0.04, 0.075, 1.0 - f.x) * smoothstep(0.04, 0.075, 1.0 - f.y);
        float tileVar = 0.9 + 0.14 * hash12(floor(tUv));
        vec3 tileCol = mix(vec3(0.04, 0.32, 0.44), vec3(0.08, 0.52, 0.68) * tileVar, grout);

        // Chromatic RGB-split Voronoi caustics!
        float cR = causticPattern(tileUv + vec2(0.008, 0.003));
        float cG = causticPattern(tileUv);
        float cB = causticPattern(tileUv - vec2(0.008, 0.004));
        vec3 caust = vec3(cR * 1.18, cG * 1.35, cB * 1.45) * 1.45;

        // Depth water tint + bright sunlight gradient
        vec3 col = tileCol * (0.72 + 0.45 * (1.0 - uv.y)) + caust;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 10: PBR Roughness & Microsurface Wear (Weathered Mech Armor Plate)
    // ------------------------------------------------------------------
    term_10_pbr: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Beveled armor plate geometry with panel seam + 4 recessed bolts
        float plate = sdRoundBox(vec3(p, 0.0), vec3(0.36, 0.34, 0.05), 0.045);
        float seam = abs(p.y - 0.04 * sin(p.x * 3.0) + 0.04) - 0.007;

        // Procedural curvature edge-wear mask
        float edgeWear = smoothstep(0.055, 0.0, abs(plate + 0.02)) + smoothstep(0.032, 0.0, abs(seam));
        float chipNoise = fbm(p * 26.0);
        float scratches = pow(smoothstep(0.68, 0.95, fbm(vec2(p.x * 38.0 + p.y * 12.0, p.y * 6.0))), 2.0);
        float metalMask = clamp(edgeWear * smoothstep(0.36, 0.62, chipNoise) + scratches * 0.72, 0.0, 1.0);

        // Recessed hex bolts
        float boltMask = 0.0;
        float boltShadow = 1.0;
        for (int ix = -1; ix <= 1; ix += 2) {
          for (int iy = -1; iy <= 1; iy += 2) {
            vec2 bc = vec2(float(ix) * 0.25, float(iy) * 0.22);
            float d = length(p - bc);
            boltMask = max(boltMask, smoothstep(0.044, 0.036, d));
            boltShadow *= smoothstep(0.036, 0.085, d) * 0.55 + 0.45;
          }
        }
        metalMask = max(metalMask, boltMask * 0.95);

        // Dust settled inside crevices and around bolts
        float dust = smoothstep(0.06, 0.0, abs(seam)) * 0.65 + (1.0 - boltShadow) * 0.75 + fbm(p * 14.0) * 0.25;
        dust = clamp(dust * (1.0 - metalMask * 0.8), 0.0, 1.0);

        // Surface normal from micro-paint texture, bevels, and scratches
        float h0 = fbm(p * 22.0) * 0.06 - smoothstep(0.015, 0.0, abs(seam)) * 0.14 + boltMask * 0.08;
        float hx = fbm((p + vec2(0.003, 0.0)) * 22.0) * 0.06 - smoothstep(0.015, 0.0, abs(seam + 0.002)) * 0.14;
        float hy = fbm((p + vec2(0.0, 0.003)) * 22.0) * 0.06;
        vec3 n = normalize(vec3((h0 - hx) * 16.0, (h0 - hy) * 16.0, 1.0));
        // Bevel tilt near outer plate edge
        if (abs(plate) < 0.05) n = normalize(n + vec3(p * 2.5, 0.0));

        vec3 lDir = normalize(vec3(-0.62, 0.68, 0.75));
        vec3 vDir = vec3(0.0, 0.0, 1.0);
        vec3 hDir = normalize(lDir + vDir);

        vec3 olivePaint = vec3(0.16, 0.20, 0.12) * (0.86 + 0.28 * fbm(p * 18.0));
        vec3 bareSteel = vec3(0.74, 0.78, 0.82);
        vec3 dustCol = vec3(0.28, 0.25, 0.20);

        vec3 albedo = mix(olivePaint, dustCol, dust * 0.6);
        albedo = mix(albedo, bareSteel, metalMask);

        float rough = mix(0.76, 0.95, dust);
        rough = mix(rough, 0.20, metalMask);
        float specPow = mix(12.0, 160.0, 1.0 - rough);
        float diff = max(dot(n, lDir), 0.0);
        float spec = pow(max(dot(n, hDir), 0.0), specPow) * mix(0.12, 2.2, metalMask);

        float creviceAO = smoothstep(0.0, 0.025, abs(seam)) * 0.65 + 0.35;
        vec3 col = albedo * (0.14 + diff * 1.15) * creviceAO * boltShadow;
        col += mix(vec3(0.95), bareSteel * 1.35, metalMask) * spec;
        // Darker metallic frame outside beveled plate
        col = mix(col, col * 0.38, smoothstep(-0.005, 0.015, plate));

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 11: Anisotropic Specular Reflections (Brushed Aluminum Platter)
    // ------------------------------------------------------------------
    term_11_anisotropic: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        float r = length(p);
        float ang = atan(p.y, p.x);

        // Dark charcoal studio surface surrounding machined circular aluminum platter
        vec3 col = vec3(0.035, 0.038, 0.044) * (1.0 - 0.5 * r);

        if (r < 0.44) {
          // Concentric lathe micro-grooves
          float grooves = 0.92 + 0.08 * sin(r * 460.0) + 0.05 * (noise(vec2(r * 240.0, ang * 4.0)) - 0.5);
          // Tangent along concentric circles; radial normal perturbation
          vec2 tangent = vec2(-sin(ang), cos(ang));
          vec2 bitangent = vec2(cos(ang), sin(ang));

          // Two angled studio softboxes creating the iconic bow-tie / hourglass anisotropic reflection!
          vec3 l1 = normalize(vec3(-0.65, 0.58, 0.72));
          vec3 l2 = normalize(vec3(0.65, -0.52, 0.65));
          vec3 v = normalize(vec3(-p * 0.35, 1.0));
          vec3 n = vec3(0.0, 0.0, 1.0);
          vec3 t3 = vec3(tangent, 0.0);
          vec3 b3 = vec3(bitangent, 0.0);

          // Ward Anisotropic BRDF (very tight along radial bitangent, wide along tangent!)
          vec3 h1 = normalize(l1 + v);
          float ht1 = dot(h1, t3), hb1 = dot(h1, b3), hn1 = max(dot(h1, n), 0.001);
          float aniso1 = exp(-2.0 * (pow(ht1 / 0.55, 2.0) + pow(hb1 / 0.085, 2.0)) / (1.0 + hn1));

          vec3 h2 = normalize(l2 + v);
          float ht2 = dot(h2, t3), hb2 = dot(h2, b3), hn2 = max(dot(h2, n), 0.001);
          float aniso2 = exp(-2.0 * (pow(ht2 / 0.55, 2.0) + pow(hb2 / 0.095, 2.0)) / (1.0 + hn2));

          // Classic conical brushed-metal sheen modulation
          float bowtie = pow(abs(cos(ang - 0.72)), 4.5) * 0.95 + pow(abs(cos(ang - 0.72)), 18.0) * 1.1;
          vec3 metal = vec3(0.42, 0.45, 0.50) * grooves;
          col = metal * (0.28 + 0.95 * bowtie) + vec3(1.15, 1.12, 1.08) * (aniso1 * 1.35 + aniso2 * 0.85) * grooves;

          // Precision outer chamfered bevel & inner spindle hub
          float bevel = smoothstep(0.41, 0.435, r) * (0.6 + 0.6 * cos(ang + 0.8));
          col += vec3(0.45) * bevel;
          if (r < 0.068) {
            float hubR = r / 0.068;
            col = vec3(0.16, 0.18, 0.21) + vec3(0.7) * pow(max(0.0, 1.0 - abs(hubR - 0.82) * 8.0), 2.0);
            if (r < 0.022) col = vec3(0.04);
          }
        } else {
          // Soft studio shadow around platter edge
          float sh = smoothstep(0.44, 0.52, length(p - vec2(0.02, -0.025)));
          col *= (0.25 + 0.75 * sh);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 12: Iridescence & Thin-Film Interference (Soap Bubble)
    // ------------------------------------------------------------------
    term_12_iridescence: `
      // Physically-inspired spectral thin-film interference cosine palette
      vec3 thinFilm(float opd) {
        return 0.5 + 0.5 * cos(6.28318 * (opd * vec3(1.0, 1.0, 1.0) + vec3(0.0, 0.33, 0.67)));
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        // Pure deep charcoal studio backdrop
        vec3 col = vec3(0.014, 0.016, 0.022) * (1.2 - length(p));

        float r = length(p);
        float rad = 0.38;
        if (r < rad) {
          float z = sqrt(max(rad * rad - r * r, 0.0));
          vec3 n = normalize(vec3(p, z));
          vec3 v = vec3(0.0, 0.0, 1.0);
          float ndv = max(dot(n, v), 0.0);
          float fres = pow(1.0 - ndv, 2.6);

          // Swirling liquid soap film thickness variation
          vec2 swirlUv = n.xy * 2.4 + 0.45 * vec2(fbm(n.xy * 3.0 + 1.2), fbm(n.xy * 3.0 + 5.7));
          float thickness = 1.15 + 1.45 * fbm(swirlUv * 1.9) + (1.0 - ndv) * 1.65;
          vec3 irid = thinFilm(thickness);

          // Dark pearlescent soap interior + electric grazing iridescence
          vec3 bubble = irid * (0.24 + 1.55 * fres);
          // Two crisp curved softbox studio window highlights
          vec3 l1 = normalize(vec3(-0.55, 0.58, 0.6));
          vec3 l2 = normalize(vec3(0.62, -0.45, 0.64));
          float s1 = pow(max(dot(n, normalize(l1 + v)), 0.0), 90.0);
          float s2 = pow(max(dot(n, normalize(l2 + v)), 0.0), 40.0);
          bubble += vec3(1.4, 1.45, 1.55) * s1 + irid * s2 * 0.9;

          // Subtle anti-aliased edge
          float aa = smoothstep(rad, rad - 0.005, r);
          col = mix(col, bubble, aa);
        }
        // Subtle second smaller floating bubble for editorial depth
        vec2 p2 = p - vec2(0.31, -0.26);
        float r2 = length(p2);
        if (r2 < 0.11) {
          vec3 n2 = normalize(vec3(p2, sqrt(max(0.0121 - r2 * r2, 0.0))));
          float f2 = pow(1.0 - n2.z, 2.2);
          vec3 b2 = thinFilm(1.8 + f2 * 1.8 + fbm(n2.xy * 4.0)) * (0.2 + 1.4 * f2);
          b2 += pow(max(dot(n2, normalize(vec3(-0.5, 0.6, 1.0))), 0.0), 60.0) * 1.2;
          col = mix(col, b2, smoothstep(0.11, 0.105, r2));
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 14: Ray-Traced Specular Reflections (Glossy Black Lacquer in Grand Hall)
    // ------------------------------------------------------------------
    term_14_raytraced: `
      vec3 hallEnv(vec3 d) {
        // Grand dark concert hall with tall arched glowing windows + crystal chandelier!
        vec3 col = vec3(0.02, 0.022, 0.032);
        float az = atan(d.x, -d.z);
        // Repeating tall arched windows along hall walls
        float winCell = fract(az * 1.8 + 0.5) - 0.5;
        float inArch = step(abs(winCell), 0.20) * step(0.02, d.y) * step(d.y, 0.52);
        float archTop = smoothstep(0.20, 0.17, length(vec2(winCell, max(d.y - 0.36, 0.0))));
        float mullion = smoothstep(0.014, 0.022, abs(winCell)) * smoothstep(0.014, 0.022, abs(d.y - 0.25));
        float win = max(inArch * step(d.y, 0.36), archTop * step(0.36, d.y)) * mullion;
        col += vec3(0.65, 0.82, 1.15) * win * 1.6;

        // Warm glowing crystal chandelier directly overhead
        vec3 chandDir = normalize(vec3(0.12, 0.85, -0.45));
        float cd = length(d - chandDir);
        float bulbs = 0.0;
        for (int i = 0; i < 6; i++) {
          float a = float(i) * 1.047;
          vec3 bp = normalize(chandDir + vec3(cos(a) * 0.14, -0.05, sin(a) * 0.14));
          bulbs += exp(-length(d - bp) * 32.0);
        }
        col += vec3(2.2, 1.55, 0.72) * (bulbs * 1.4 + exp(-cd * 6.0) * 0.45);
        return col;
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 ro = vec3(0.0, 0.72, 2.35);
        vec3 rd = normalize(vec3(p.x, p.y - 0.22, -1.6));

        vec3 col = hallEnv(rd) * 0.52;

        // Curved glossy jet-black grand piano lid (sculpted elliptical dome + flat ebony deck)
        float tDeck = (0.0 - ro.y) / min(rd.y, -0.0001);
        vec3 spC = vec3(0.0, -0.58, -0.2);
        float spR = 1.08;
        vec3 oc = ro - spC;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - spR * spR;
        float h = b * b - c;
        float tS = (h > 0.0) ? (-b - sqrt(h)) : 1e5;

        if (tS < tDeck && tS > 0.0 && tS < 1e4) {
          vec3 pos = ro + rd * tS;
          vec3 n = normalize(pos - spC);
          vec3 r = reflect(rd, n);
          float fres = 0.08 + 0.92 * pow(1.0 - max(dot(n, -rd), 0.0), 4.0);
          // Jet-black obsidian piano lacquer reflecting sharp undistorted hall architecture
          col = vec3(0.008, 0.009, 0.012) + hallEnv(r) * (0.45 + 0.85 * fres);
        } else if (rd.y < -0.001 && tDeck > 0.0 && tDeck < 1e4) {
          vec3 pos = ro + rd * tDeck;
          vec3 n = normalize(vec3(0.0, 1.0, 0.0));
          vec3 r = reflect(rd, n);
          float fres = 0.1 + 0.9 * pow(1.0 - max(dot(n, -rd), 0.0), 4.2);
          float plank = 0.92 + 0.08 * sin(pos.x * 28.0);
          col = vec3(0.012, 0.011, 0.014) * plank + hallEnv(r) * fres * 0.65;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 15: Planar Wet Puddle Reflections (Rainy Tokyo Night Street)
    // ------------------------------------------------------------------
    term_15_puddles: `
      vec3 streetLights(vec2 sp) {
        // Warm paper lanterns + glowing cyan/amber storefronts
        vec3 c = vec3(0.018, 0.024, 0.042);
        c += vec3(2.4, 0.72, 0.18) * exp(-length((sp - vec2(-0.24, 0.28)) * vec2(1.6, 1.0)) * 7.5);
        c += vec3(2.5, 0.58, 0.15) * exp(-length((sp - vec2(-0.14, 0.21)) * vec2(2.2, 1.3)) * 10.0);
        c += vec3(0.15, 1.75, 2.2) * exp(-length((sp - vec2(0.24, 0.25)) * vec2(1.4, 1.0)) * 6.8);
        c += vec3(2.2, 0.25, 0.55) * exp(-length((sp - vec2(0.06, 0.34)) * vec2(2.0, 1.4)) * 9.0);
        // Crisp glowing rectangular signs
        float s1 = smoothstep(0.015, 0.0, length(max(abs(sp - vec2(0.24, 0.26)) - vec2(0.06, 0.11), 0.0)));
        float s2 = smoothstep(0.012, 0.0, length(max(abs(sp - vec2(-0.24, 0.28)) - vec2(0.045, 0.075), 0.0)));
        c += vec3(0.6, 2.2, 2.6) * s1 + vec3(2.8, 1.35, 0.45) * s2;
        return c;
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        float hor = 0.08;
        vec3 col;

        if (p.y > hor) {
          // Upper night street buildings & glowing signs
          col = streetLights(p);
          // Dark building silhouettes framing left & right
          float alley = smoothstep(0.11, 0.14, abs(p.x));
          col *= (0.65 + 0.35 * (1.0 - alley));
          float win = step(0.65, fract(p.x * 22.0)) * step(0.65, fract(p.y * 20.0)) * alley;
          col += vec3(0.45, 0.38, 0.25) * win * 0.25;
        } else {
          // Ground perspective coordinates
          float z = 0.32 / max(hor - p.y, 0.015);
          vec2 gUv = vec2(p.x * z, z);

          // Irregular organic puddle mask on dark gritty asphalt
          float pNoise = fbm(gUv * 0.65 + vec2(1.4, 0.2));
          float puddle = smoothstep(0.41, 0.51, pNoise);
          float dampRing = smoothstep(0.30, 0.42, pNoise) * (1.0 - puddle);

          // Concentric raindrop ripples inside puddles!
          float r1 = sin(length(gUv - vec2(-0.15, 1.6)) * 42.0) * exp(-length(gUv - vec2(-0.15, 1.6)) * 4.5);
          float r2 = sin(length(gUv - vec2(0.35, 2.3)) * 36.0) * exp(-length(gUv - vec2(0.35, 2.3)) * 3.8);
          float ripple = (r1 + r2) * 0.014 * puddle;

          // Planar inverted reflection sampled across horizon!
          vec2 reflP = vec2(p.x + ripple * 1.4, hor + (hor - p.y) * 0.85 + ripple);
          vec3 refl = streetLights(reflP) * 1.25;
          // Subtle ripple glint
          refl += vec3(0.25, 0.32, 0.4) * max(r1 + r2, 0.0) * 0.35;

          // Rough gritty asphalt outside puddles (darkened around damp borders!)
          float grit = fbm(gUv * 26.0);
          vec3 asphalt = vec3(0.055, 0.058, 0.068) * (0.65 + 0.7 * grit) * (1.0 - 0.38 * dampRing);
          vec3 blurredGlow = streetLights(vec2(p.x * 0.85, hor + 0.24)) * 0.24;
          asphalt += blurredGlow * (0.45 + 0.55 * grit);

          col = mix(asphalt, refl * 0.88 + vec3(0.01, 0.015, 0.025), puddle);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 16: Refraction & Shoreline Foam (Crystal Tropical Cove)
    // ------------------------------------------------------------------
    term_16_refraction: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Curved sandy rocky beach bottom-left -> deep turquoise sea top-right
        float coastLine = p.x * 0.72 + p.y * 0.68 + 0.14 * sin(p.y * 5.0) + 0.09 * (fbm(p * 4.5) - 0.5);
        float depth = max(coastLine + 0.18, 0.0);

        // Water surface waves for Snell refraction warp
        vec2 wave = vec2(fbm(p * 12.0 + 1.2) - 0.5, fbm(p * 12.0 + 5.1) - 0.5);
        vec2 refrP = p + wave * clamp(depth * 0.12, 0.0, 0.045);

        // Submerged seabed sand + smooth boulders
        float sandGrain = fbm(refrP * 28.0);
        vec3 sand = mix(vec3(0.76, 0.66, 0.48), vec3(0.88, 0.80, 0.62), sandGrain);
        // Smooth underwater rocks bent optically by refraction
        float rocks = smoothstep(0.56, 0.68, fbm(refrP * 7.5 + 2.3));
        vec3 seabed = mix(sand, vec3(0.28, 0.27, 0.24) * (0.7 + 0.6 * fbm(refrP * 22.0)), rocks * 0.78);

        if (coastLine < -0.18) {
          // Dry / wet sunlit sandy shore
          float wetEdge = smoothstep(-0.28, -0.18, coastLine);
          vec3 col = seabed * mix(1.0, 0.68, wetEdge);
          gl_FragColor = vec4(finish(col, uv), 1.0);
          return;
        }

        // Beer-Lambert exponential depth absorption (clear shallows -> bright turquoise -> deep teal)
        vec3 absorb = exp(-depth * vec3(4.2, 1.35, 0.85));
        vec3 deepWater = vec3(0.015, 0.22, 0.34);
        vec3 waterCol = mix(deepWater, seabed, absorb);

        // Bright sunlit caustics shimmering in shallow water
        float shCaust = pow(fbm(refrP * 18.0 + wave * 3.0), 3.0) * exp(-depth * 3.2) * 1.4;
        waterCol += vec3(0.45, 0.95, 1.0) * shCaust;

        // Crisp lacy white shoreline intersection foam!
        float foamNoise = fbm(p * 26.0 + wave * 2.5);
        float foamEdge = smoothstep(0.11, 0.0, depth) * smoothstep(0.32, 0.62, foamNoise + (1.0 - depth * 9.0) * 0.45);
        float foamWave2 = smoothstep(0.035, 0.0, abs(depth - 0.16 + 0.025 * sin(p.y * 12.0))) * smoothstep(0.42, 0.72, foamNoise);
        float foam = clamp(foamEdge + foamWave2 * 0.7, 0.0, 1.0);

        // Sky specular sparkle on ripples
        float sparkle = pow(max(0.0, fbm(p * 22.0) * 1.15 - 0.25), 5.0) * 0.85;
        vec3 col = mix(waterCol + vec3(0.95, 1.0, 1.0) * sparkle * 0.35, vec3(0.96, 0.98, 1.0), foam);

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 17: Atmospheric Perspective (6 Layered Misty Mountain Ridges)
    // ------------------------------------------------------------------
    term_17_aerial: `
      void main() {
        vec2 uv = vUv;
        // Pale cool dawn sky transitioning warm near horizon
        vec3 skyTop = vec3(0.36, 0.50, 0.74);
        vec3 skyHor = vec3(0.84, 0.82, 0.88);
        vec3 col = mix(skyHor, skyTop, pow(clamp((uv.y - 0.25) / 0.75, 0.0, 1.0), 0.75));
        // Soft morning sun glow behind farthest ridges
        col += vec3(0.35, 0.26, 0.18) * exp(-length(uv - vec2(0.66, 0.66)) * 3.8);

        // 6 distinct receding mountain ridges demonstrating textbook aerial depth!
        for (int i = 0; i < 6; i++) {
          float fi = float(i);
          float depth01 = 1.0 - fi / 5.0; // 1 = farthest, 0 = nearest foreground
          float baseH = 0.62 - fi * 0.095;
          float freq = 2.1 + fi * 0.75;
          float ridge = baseH + 0.13 * (fbm(vec2(uv.x * freq + fi * 4.3, fi * 1.7)) - 0.45);
          // Jagged pine silhouette on nearest 2 ridges
          if (i >= 4) {
            ridge += 0.022 * abs(sin(uv.x * (65.0 + fi * 28.0) + fbm(vec2(uv.x * 18.0, fi)) * 6.0));
          }
          if (uv.y < ridge) {
            // Color shifts from dark crisp pine-slate up front to pale cool lavender-blue in distance
            vec3 nearCol = vec3(0.025, 0.048, 0.058);
            vec3 farCol = vec3(0.62, 0.67, 0.80);
            vec3 ridgeCol = mix(nearCol, farCol, pow(depth01, 0.85));
            // Subtle sunlit mist band pooling in valleys between layers
            float valleyMist = smoothstep(ridge - 0.12, ridge, uv.y);
            ridgeCol = mix(mix(ridgeCol, skyHor, 0.38 * depth01), ridgeCol, valleyMist);
            col = ridgeCol;
          }
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 18: Golden Hour Lighting (Amber Raking Light + Cool Slate Shadows)
    // ------------------------------------------------------------------
    term_18_goldenhour: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec2 sunPos = vec2(-0.34, 0.16);

        // Golden hour gradient sky: deep slate-blue zenith -> rich warm amber horizon
        vec3 zenith = vec3(0.11, 0.21, 0.42);
        vec3 midSky = vec3(0.55, 0.42, 0.48);
        vec3 horizon = vec3(1.55, 0.72, 0.24);
        float sy = clamp((p.y + 0.05) / 0.55, 0.0, 1.0);
        vec3 sky = mix(horizon, mix(midSky, zenith, smoothstep(0.25, 1.0, sy)), pow(sy, 0.62));
        // Glowing low setting sun disk + warm atmospheric halo
        float sunD = length(p - sunPos);
        sky += vec3(2.8, 1.55, 0.55) * (smoothstep(0.055, 0.035, sunD) + exp(-sunD * 5.2) * 0.72);
        // Wispy golden-rimmed clouds
        float cl = smoothstep(0.45, 0.78, fbm(vec2(p.x * 3.8, p.y * 9.0 + 1.5)));
        sky = mix(sky, mix(vec3(0.28, 0.30, 0.44), vec3(1.5, 0.78, 0.32), exp(-sunD * 2.5)), cl * smoothstep(0.05, 0.25, p.y) * 0.65);

        vec3 col = sky;

        // Calm glowing ocean below horizon
        if (p.y < 0.02) {
          vec3 sea = mix(vec3(0.06, 0.14, 0.26), vec3(0.32, 0.26, 0.28), smoothstep(-0.45, 0.02, p.y));
          float glitter = exp(-abs(p.x - sunPos.x) * 6.5) * (0.4 + 0.6 * fbm(vec2(p.x * 24.0, p.y * 90.0)));
          col = sea + vec3(2.0, 0.92, 0.28) * glitter * 0.95;
        }

        // Dramatic coastal cliff headland on right catching warm amber raking sunlight + long cool slate-blue shadows!
        float cliffH = -0.02 + 0.28 * smoothstep(-0.22, 0.38, p.x) + 0.065 * (fbm(vec2(p.x * 6.0, 1.2)) - 0.5);
        if (p.y < cliffH) {
          // Heightmap normal of rugged cliff terrain
          float h0 = fbm(p * 11.0);
          float hx = fbm(p * 11.0 + vec2(0.015, 0.0));
          float hy = fbm(p * 11.0 + vec2(0.0, 0.015));
          vec3 n = normalize(vec3((h0 - hx) * 7.5 - 0.35, 0.55, (h0 - hy) * 7.5));
          vec3 lSun = normalize(vec3(-0.92, 0.24, 0.30));
          float lit = smoothstep(-0.08, 0.32, dot(n, lSun)) * smoothstep(0.45, -0.15, p.x - (cliffH - p.y) * 0.6);

          vec3 warmLit = vec3(0.75, 0.44, 0.16) * (0.7 + 0.6 * h0);
          vec3 coolShadow = vec3(0.06, 0.11, 0.21) * (0.65 + 0.5 * h0);
          col = mix(coolShadow, warmLit * 1.45, lit);
        }

        // Iconic coastal lighthouse perched on the cliff catching a crisp warm golden rim!
        vec2 lp = p - vec2(0.24, 0.25);
        float tower = step(abs(lp.x), mix(0.028, 0.018, clamp((lp.y + 0.08) / 0.24, 0.0, 1.0))) * step(-0.08, lp.y) * step(lp.y, 0.15);
        if (tower > 0.5) {
          float side = smoothstep(0.012, -0.022, lp.x);
          col = mix(vec3(0.09, 0.14, 0.26), vec3(1.55, 0.98, 0.52), side);
        }
        // Glowing warm beacon top
        col += vec3(2.4, 1.6, 0.6) * exp(-length(lp - vec2(0.0, 0.16)) * 34.0);

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 19: Environmental Storytelling (Warm Lamp Inventor's Workbench)
    // ------------------------------------------------------------------
    term_19_storytelling: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Warm dark wooden workbench desk in lower half + moody dark workshop wall in upper half
        float deskY = -0.06;
        vec2 lampPos = vec2(-0.18, 0.22);

        vec3 col;
        if (p.y > deskY) {
          // Pegboard workshop wall + pinned blueprints & Polaroids in calm negative space
          float wallTex = fbm(p * 14.0);
          vec3 wallAlb = vec3(0.08, 0.075, 0.07) * (0.75 + 0.4 * wallTex);
          // Pinned blueprint sheet on right
          float bp = smoothstep(0.005, 0.0, length(max(abs(p - vec2(0.18, 0.18)) - vec2(0.17, 0.12), 0.0)));
          vec2 bpGrid = abs(fract((p - vec2(0.18, 0.18)) * 28.0) - 0.5);
          float bpLine = 1.0 - smoothstep(0.03, 0.06, min(bpGrid.x, bpGrid.y));
          float bpCirc = smoothstep(0.008, 0.002, abs(length(p - vec2(0.18, 0.18)) - 0.065));
          vec3 bpCol = mix(vec3(0.09, 0.22, 0.44), vec3(0.68, 0.85, 1.0), max(bpLine * 0.35, bpCirc * 0.9));
          wallAlb = mix(wallAlb, bpCol, bp);

          // Taped Polaroid note next to blueprint
          float pol = smoothstep(0.004, 0.0, length(max(abs(rot2(0.12) * (p - vec2(-0.04, 0.20))) - vec2(0.055, 0.065), 0.0)));
          wallAlb = mix(wallAlb, vec3(0.62, 0.58, 0.50), pol);

          float dL = length(p - lampPos);
          float cone = smoothstep(0.68, 0.06, dL);
          col = wallAlb * (0.14 + vec3(1.85, 1.15, 0.52) * cone * 1.15);
        } else {
          // Aged oak workbench surface receding in perspective
          float z = 0.26 / max(deskY - p.y + 0.08, 0.06);
          vec2 dUv = vec2(p.x * z, z);
          float grain = fbm(vec2(dUv.x * 2.5, dUv.y * 18.0));
          vec3 wood = mix(vec3(0.16, 0.09, 0.045), vec3(0.32, 0.19, 0.095), grain);

          // Unrolled blueprint lying on the desk
          float matBp = smoothstep(0.01, 0.0, length(max(abs(p - vec2(-0.02, -0.26)) - vec2(0.24, 0.11), 0.0)));
          wood = mix(wood, vec3(0.12, 0.26, 0.48), matBp * 0.92);

          // Coffee mug + ring stain storytelling props!
          float ring = smoothstep(0.009, 0.002, abs(length((p - vec2(0.14, -0.20)) * vec2(1.0, 1.5)) - 0.055));
          wood = mix(wood, vec3(0.07, 0.035, 0.018), ring * 0.7);
          float mugBody = smoothstep(0.004, 0.0, length(max(abs(p - vec2(0.28, -0.21)) - vec2(0.042, 0.052), 0.0)));
          wood = mix(wood, vec3(0.76, 0.72, 0.64), mugBody);

          // Brass gears clustered near warm focal pool
          float g1 = smoothstep(0.038, 0.032, length(p - vec2(-0.24, -0.24)));
          float g1h = smoothstep(0.012, 0.016, length(p - vec2(-0.24, -0.24)));
          wood = mix(wood, vec3(0.82, 0.58, 0.22), g1 * g1h);

          // Warm practical brass architect lamp pool focused on desk center-left
          float pool = exp(-length((p - vec2(-0.12, -0.22)) * vec2(1.0, 1.55)) * 3.1);
          col = wood * (0.09 + vec3(2.1, 1.28, 0.52) * pool * 1.45);
          // Cool moonlight ambient edge on far right
          col += wood * vec3(0.15, 0.26, 0.46) * smoothstep(0.05, 0.48, p.x) * 0.45;
        }

        // Architect lamp brass shade silhouette + bright glowing bulb underside
        vec2 lp = p - lampPos;
        float shade = smoothstep(0.006, 0.0, length(max(abs(rot2(-0.25) * lp) - vec2(0.09, 0.038), 0.0)));
        col = mix(col, vec3(0.24, 0.16, 0.06) + vec3(0.5, 0.35, 0.14) * smoothstep(0.0, 0.06, lp.y + 0.03), shade);
        col += vec3(3.0, 2.0, 0.95) * exp(-length(lp - vec2(0.01, -0.045)) * 22.0);
        // Gentle steam wisps curling from coffee mug
        float steam = smoothstep(0.55, 0.85, fbm(vec2(p.x * 16.0, p.y * 8.0))) * exp(-length((p - vec2(0.28, -0.09)) * vec2(3.5, 1.3)) * 4.0);
        col += vec3(0.65, 0.62, 0.58) * steam * 0.45;

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 20: Leading Lines & Monumental Scale Contrast (Bridge -> Citadel)
    // ------------------------------------------------------------------
    term_20_scale: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Epic cool misty sky opening around a colossal horizon citadel
        vec3 col = mix(vec3(0.66, 0.74, 0.80), vec3(0.18, 0.28, 0.42), smoothstep(-0.08, 0.55, p.y));
        col += vec3(0.85, 0.72, 0.52) * exp(-length(p - vec2(0.0, 0.16)) * 3.2) * 0.55;

        // Colossal monolithic ruined citadel towering into clouds in upper center!
        float spire1 = step(abs(p.x), mix(0.18, 0.045, clamp((p.y + 0.1) / 0.55, 0.0, 1.0))) * step(-0.1, p.y) * step(p.y, 0.41);
        float spire2 = step(abs(p.x + 0.12), 0.055) * step(-0.1, p.y) * step(p.y, 0.28);
        float spire3 = step(abs(p.x - 0.13), 0.050) * step(-0.1, p.y) * step(p.y, 0.31);
        float citadel = max(spire1, max(spire2, spire3));
        if (citadel > 0.5) {
          float archDetail = 0.82 + 0.18 * step(0.3, fract(p.x * 42.0)) * step(0.25, fract(p.y * 30.0));
          float mist = smoothstep(0.42, -0.08, p.y);
          vec3 citCol = mix(vec3(0.16, 0.21, 0.29), vec3(0.58, 0.65, 0.72), mist * 0.72) * archDetail;
          // Tiny glowing beacon window slit high in citadel
          citCol += vec3(2.4, 1.6, 0.7) * exp(-length((p - vec2(0.0, 0.28)) * vec2(12.0, 4.0)) * 8.0);
          col = citCol;
        }

        // Flanking canyon cliffs creating strong diagonal leading lines framing center
        float cliffL = -0.10 + max(0.0, -p.x - 0.08) * 1.15 + 0.04 * fbm(p * 9.0);
        float cliffR = -0.10 + max(0.0, p.x - 0.08) * 1.15 + 0.04 * fbm(p * 9.0 + 3.0);
        if (p.y < max(cliffL, cliffR)) {
          col = vec3(0.055, 0.07, 0.095) * (0.75 + 0.45 * fbm(p * 18.0));
        }

        // Strong converging stone bridge leading lines straight from bottom edge to citadel gate!
        if (p.y < -0.04) {
          float t = clamp((-0.04 - p.y) / 0.48, 0.0, 1.0);
          float halfW = mix(0.018, 0.24, t);
          if (abs(p.x) < halfW) {
            float stone = 0.7 + 0.3 * fbm(vec2(p.x / max(halfW, 0.01) * 6.0, t * 24.0));
            float edge = smoothstep(halfW - 0.014, halfW, abs(p.x));
            col = mix(vec3(0.18, 0.19, 0.21) * stone, vec3(0.05, 0.06, 0.07), edge);
            // Warm torchlight pool near traveler
            col += vec3(0.85, 0.48, 0.16) * exp(-length(p - vec2(0.0, -0.34)) * 11.0) * 0.4;
          }
        }

        // Tiny lone cloaked human traveler standing on bridge — establishing breathtaking scale!
        vec2 hp = p - vec2(0.0, -0.32);
        float cloak = step(abs(hp.x), mix(0.016, 0.005, clamp((hp.y + 0.042) / 0.062, 0.0, 1.0))) * step(-0.042, hp.y) * step(hp.y, 0.02);
        float hood = step(length(hp - vec2(0.0, 0.026)), 0.009);
        if (max(cloak, hood) > 0.5) {
          col = vec3(0.02, 0.02, 0.03) + vec3(0.55, 0.32, 0.18) * smoothstep(0.0, 0.012, abs(hp.x));
        }
        // Subtle tiny lantern glow in traveler's hand
        col += vec3(2.8, 1.65, 0.55) * exp(-length(hp - vec2(0.018, -0.004)) * 65.0);

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 21: Shallow Depth of Field & Bokeh (Sharp Knight Visor + f/1.4 Orbs)
    // ------------------------------------------------------------------
    term_21_bokeh: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Deep moody twilight courtyard backdrop
        vec3 col = mix(vec3(0.02, 0.028, 0.048), vec3(0.05, 0.045, 0.065), uv.y);

        // 18 Creamy layered f/1.4 circular golden & amber bokeh orbs!
        for (int i = 0; i < 18; i++) {
          float fi = float(i);
          vec2 h = hash22(vec2(fi * 3.17, fi * 7.41 + 1.3));
          vec2 bp = (h - 0.5) * vec2(0.95, 0.88);
          float rad = 0.045 + 0.085 * hash12(vec2(fi, 4.2));
          float d = length(p - bp);
          // True photographic bokeh disc has a slightly brighter outer optical ring!
          float disc = smoothstep(rad + 0.012, rad - 0.008, d);
          float ring = smoothstep(rad * 0.65, rad * 0.94, d) * disc;
          vec3 orbCol = mix(vec3(1.65, 0.82, 0.22), vec3(1.95, 1.42, 0.58), hash12(vec2(fi, 9.1)));
          col += orbCol * (disc * 0.24 + ring * 0.28);
        }

        // Tack-sharp foreground steel knight's engraved helmet dome + visor slit
        vec2 kp = p - vec2(-0.04, -0.04);
        float helm = length(kp * vec2(1.08, 0.86)) - 0.265;
        float jaw = sdRoundBox(vec3(kp - vec2(0.0, -0.17), 0.0), vec3(0.18, 0.14, 0.05), 0.04);
        float mask = smoothstep(0.004, -0.002, min(helm, jaw));

        if (mask > 0.01) {
          float z = sqrt(max(0.11 - dot(kp, kp), 0.01));
          vec3 n = normalize(vec3(kp.x * 2.1, kp.y * 1.4, z * 2.2));
          // Engraved steel scratches & brushed specular texture (razor sharp!)
          float engrave = smoothstep(0.008, 0.002, abs(kp.x)) * 0.35 + (fbm(kp * 65.0) - 0.5) * 0.12;
          vec3 lKey = normalize(vec3(-0.65, 0.55, 0.75));
          vec3 lRim = normalize(vec3(0.85, 0.35, -0.25));
          vec3 hKey = normalize(lKey + vec3(0.0, 0.0, 1.0));
          float diff = max(dot(n, lKey), 0.0);
          float spec = pow(max(dot(n, hKey), 0.0), 95.0);
          float rim = pow(1.0 - max(n.z, 0.0), 3.0) * max(dot(n, lRim), 0.0);

          vec3 steel = vec3(0.18, 0.21, 0.26) * (0.35 + diff * 1.15) * (1.0 - engrave * 0.4);
          steel += vec3(1.2, 1.15, 1.05) * spec * 1.4;
          steel += vec3(2.2, 1.25, 0.38) * rim * 1.85; // warm torch rim light!

          // Dark eye visor slit & breathing vents
          float slit = smoothstep(0.014, 0.004, abs(kp.y - 0.015 + 0.08 * abs(kp.x))) * step(abs(kp.x), 0.17);
          steel = mix(steel, vec3(0.012, 0.012, 0.016), slit);

          col = mix(col, steel, mask);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 22: Anamorphic Lens Flare (Sci-Fi Hangar + Cobalt Horizontal Streaks)
    // ------------------------------------------------------------------
    term_22_anamorphic: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Dark misty sci-fi hangar bay with letterbox cinema framing vibe
        vec3 col = vec3(0.015, 0.022, 0.036);
        // Perspective hangar ceiling ribs & floor sheen
        float floorMask = smoothstep(-0.02, -0.06, p.y);
        float mist = fbm(vec2(p.x * 3.5, p.y * 4.5)) * exp(-abs(p.y + 0.02) * 3.2);
        col += vec3(0.07, 0.13, 0.22) * mist;

        // Hangar rover silhouette in midground
        float rover = smoothstep(0.008, 0.0, sdRoundBox(vec3(p - vec2(0.0, -0.04), 0.0), vec3(0.22, 0.075, 0.05), 0.02));
        col = mix(col, vec3(0.012, 0.016, 0.024), rover);

        // Twin intense rover headlights
        vec2 hL = vec2(-0.13, -0.03);
        vec2 hR = vec2(0.13, -0.03);
        float dL = length(p - hL);
        float dR = length(p - hR);
        col += vec3(2.8, 3.0, 3.2) * (exp(-dL * 34.0) + exp(-dR * 34.0));
        // Soft volumetric headlight cones
        col += vec3(0.32, 0.58, 0.95) * (exp(-dL * 5.2) + exp(-dR * 5.2)) * 0.45;

        // Iconic razor-thin horizontal cobalt-blue ANAMORPHIC LENS FLARE streaks stretching edge-to-edge!
        float streakY = exp(-abs(p.y - (-0.03)) * 88.0);
        float streakWide = exp(-abs(p.y - (-0.03)) * 22.0) * 0.28;
        float streakFade = exp(-abs(p.x) * 1.15);
        vec3 cobalt = vec3(0.18, 0.56, 2.2);
        col += cobalt * (streakY * 1.55 + streakWide) * streakFade;
        // White-hot center core of horizontal streak
        col += vec3(1.5, 1.85, 2.5) * exp(-abs(p.y - (-0.03)) * 165.0) * exp(-abs(p.x) * 2.6);

        // Subtle secondary anamorphic ghost oval reflections
        float g1 = exp(-length((p - vec2(-0.28, -0.03)) * vec2(1.0, 2.4)) * 14.0);
        float g2 = exp(-length((p - vec2(0.30, -0.03)) * vec2(1.0, 2.4)) * 12.0);
        col += vec3(0.2, 0.55, 1.4) * (g1 + g2) * 0.35;

        // Glossy wet hangar floor reflecting the headlights & blue streaks
        if (floorMask > 0.01) {
          float fRefl = exp(-abs(p.x - (-0.13)) * 11.0) + exp(-abs(p.x - 0.13) * 11.0);
          float ripple = 0.75 + 0.25 * fbm(vec2(p.x * 16.0, p.y * 55.0));
          col += vec3(0.28, 0.55, 1.15) * fRefl * floorMask * exp(-(-0.04 - p.y) * 4.5) * ripple * 0.65;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 23: Bloom & Film Halation (Retro Neon Diner Sign at Twilight)
    // ------------------------------------------------------------------
    term_23_bloom: `
      float sdSegment(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h);
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Deep 1980s twilight indigo-navy sky
        vec3 col = mix(vec3(0.04, 0.06, 0.16), vec3(0.012, 0.018, 0.055), smoothstep(-0.35, 0.45, p.y));

        // Retro metal diner sign housing silhouette
        float box = sdRoundBox(vec3(p, 0.0), vec3(0.34, 0.18, 0.05), 0.04);
        col = mix(col, vec3(0.022, 0.024, 0.032), smoothstep(0.005, -0.002, box));

        // Outer neon border tube + retro arrow + glowing diamond center emblem
        float borderD = abs(sdRoundBox(vec3(p, 0.0), vec3(0.30, 0.145, 0.05), 0.032));
        // Clean geometric glowing neon motif ("STAR / DINER" diamond + chevron bars)
        float d1 = sdSegment(p, vec2(-0.18, 0.0), vec2(0.0, 0.095));
        float d2 = sdSegment(p, vec2(0.0, 0.095), vec2(0.18, 0.0));
        float d3 = sdSegment(p, vec2(0.18, 0.0), vec2(0.0, -0.095));
        float d4 = sdSegment(p, vec2(0.0, -0.095), vec2(-0.18, 0.0));
        float innerD = min(min(d1, d2), min(d3, d4));
        float centerBar = sdSegment(p, vec2(-0.085, 0.0), vec2(0.085, 0.0));
        float neonInner = min(innerD, centerBar);

        // 1. White-hot glass tube core
        vec3 core = vec3(3.4, 3.2, 2.8) * (exp(-borderD * 120.0) + exp(-neonInner * 125.0));
        // 2. Crisp warm crimson-orange 35mm FILM HALATION tight ring around glass edges!
        vec3 halation = vec3(2.3, 0.22, 0.06) * (exp(-borderD * 26.0) + exp(-neonInner * 28.0)) * 0.92;
        // 3. Wide luminous HDR BLOOM radiating softly into twilight air!
        vec3 bloomBorder = vec3(0.18, 1.15, 1.55) * exp(-borderD * 6.5) * 0.72;
        vec3 bloomInner = vec3(1.85, 0.42, 0.18) * exp(-neonInner * 5.8) * 0.85;

        col += bloomBorder + bloomInner + halation + core;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 24: Color Grading & Filmic Tone Mapping (ACES Desert Canyon Sunset)
    // ------------------------------------------------------------------
    term_24_aces: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Blazing HDR sunset sky that rolls off silkily under ACES (zero ugly white clipping!)
        vec2 sunP = vec2(0.02, 0.20);
        float sd = length(p - sunP);
        vec3 skyTop = vec3(0.07, 0.24, 0.34); // Graded cinema teal zenith
        vec3 skyMid = vec3(0.95, 0.56, 0.26); // Warm amber mid-sky
        vec3 sky = mix(skyMid, skyTop, smoothstep(-0.02, 0.48, p.y));
        // Extreme HDR sun radiance (6.5!) proving ACES smooth highlight roll-off
        sky += vec3(6.5, 3.8, 1.5) * exp(-sd * 7.5) + vec3(1.4, 0.72, 0.25) * exp(-sd * 2.2);

        vec3 col = sky;

        // Dramatic Monument-Valley-style sandstone mesas + canyon floor
        float mesaL = 0.08 + 0.18 * smoothstep(-0.08, -0.22, p.x) * smoothstep(-0.48, -0.35, p.x);
        float mesaR = 0.06 + 0.21 * smoothstep(0.10, 0.24, p.x) * smoothstep(0.49, 0.34, p.x);
        float canyonH = max(mesaL, mesaR) + 0.022 * (fbm(vec2(p.x * 16.0, 2.0)) - 0.5);

        if (p.y < canyonH) {
          float strata = sin(p.y * 85.0 + fbm(p * 12.0) * 4.0) * 0.5 + 0.5;
          // Sunlit sandstone rim vs. rich cinema teal shadows!
          float rim = smoothstep(0.05, 0.0, canyonH - p.y) * smoothstep(0.35, 0.08, abs(p.x));
          vec3 shadowTeal = vec3(0.03, 0.095, 0.135) * (0.75 + 0.35 * strata);
          vec3 warmSand = vec3(1.15, 0.46, 0.15) * (0.75 + 0.4 * strata);
          col = mix(shadowTeal, warmSand, rim * 0.85 + smoothstep(0.08, -0.05, p.y) * 0.22);
        }

        // Sunlit desert road receding into the glowing canyon gap
        if (p.y < -0.02) {
          float t = (-0.02 - p.y) / 0.48;
          float roadW = mix(0.015, 0.16, t);
          if (abs(p.x) < roadW) {
            vec3 asphalt = mix(vec3(0.04, 0.09, 0.12), vec3(0.65, 0.34, 0.14), exp(-t * 3.5));
            float dash = smoothstep(0.008 * t + 0.002, 0.0, abs(p.x)) * step(0.4, fract(t * 9.0));
            col = mix(asphalt, vec3(1.1, 0.78, 0.32), dash * 0.8);
          }
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 25: Cel Shading & Toon Outlines (3-Band Stepped Stylized Bust/Orb)
    // ------------------------------------------------------------------
    term_25_cel: `
      float mapCel(vec3 p) {
        // Stylized sci-fi pilot helmet + sleek shoulder collar + floating toon ring
        float head = sdSphere(p - vec3(0.0, 0.12, 0.0), 0.42);
        // Pilot goggles band
        float goggle = sdRoundBox(p - vec3(0.0, 0.18, 0.24), vec3(0.30, 0.11, 0.16), 0.06);
        // Collar / shoulders
        float body = sdRoundBox(p - vec3(0.0, -0.44, 0.0), vec3(0.46, 0.22, 0.26), 0.16);
        return min(min(head, goggle), body);
      }

      vec3 calcN(vec3 p) {
        vec2 e = vec2(0.002, 0.0);
        return normalize(vec3(
          mapCel(p + e.xyy) - mapCel(p - e.xyy),
          mapCel(p + e.yxy) - mapCel(p - e.yxy),
          mapCel(p + e.yyx) - mapCel(p - e.yyx)
        ));
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Crisp stylized graphic sky with halftone-like clean diagonal band
        vec3 col = mix(vec3(0.76, 0.90, 0.98), vec3(0.34, 0.66, 0.94), smoothstep(-0.3, 0.5, p.y));
        float cloud = smoothstep(0.02, 0.0, length((p - vec2(0.28, 0.26)) * vec2(0.65, 1.4)) - 0.14);
        col = mix(col, vec3(0.98, 0.99, 1.0), cloud * 0.9);

        vec3 ro = vec3(0.0, 0.02, 2.15);
        vec3 rd = normalize(vec3(p, -1.75));

        float t = 0.0;
        float minD = 1e5;
        bool hit = false;
        for (int i = 0; i < 80; i++) {
          float d = mapCel(ro + rd * t);
          minD = min(minD, d);
          if (d < 0.002) { hit = true; break; }
          if (t > 6.0) break;
          t += d;
        }

        if (hit) {
          vec3 pos = ro + rd * t;
          vec3 n = calcN(pos);
          vec3 l = normalize(vec3(-0.62, 0.68, 0.55));
          float ndl = dot(n, l);
          float fres = 1.0 - max(dot(n, -rd), 0.0);

          // Base colors: coral-orange flight helmet, cobalt visor goggles, crisp white collar
          vec3 base = vec3(0.95, 0.42, 0.18);
          bool isGoggle = (pos.y > 0.05 && pos.y < 0.31 && pos.z > 0.22 && abs(pos.x) < 0.35);
          bool isBody = (pos.y < -0.22);
          if (isGoggle) base = vec3(0.14, 0.56, 0.88);
          if (isBody) base = vec3(0.94, 0.93, 0.90);

          // CRISP 3-BAND QUANTIZED CEL SHADING with hue-shifted indigo shadows!
          vec3 shadowBand = base * vec3(0.42, 0.44, 0.72);
          vec3 midBand = base * 0.95;
          vec3 litBand = base * 1.18 + vec3(0.08, 0.07, 0.04);

          vec3 cel = shadowBand;
          cel = mix(cel, midBand, smoothstep(0.08, 0.11, ndl));
          cel = mix(cel, litBand, smoothstep(0.54, 0.57, ndl));
          // Sharp anime rim highlight band!
          float rimBand = smoothstep(0.66, 0.70, fres) * smoothstep(-0.1, 0.2, ndl);
          cel = mix(cel, vec3(1.0, 0.97, 0.88), rimBand * 0.85);
          // Crisp graphic specular pill on goggles
          if (isGoggle) {
            float gSpec = smoothstep(0.90, 0.92, dot(n, normalize(l - rd)));
            cel = mix(cel, vec3(1.0), gSpec);
          }

          // Crisp dark ink silhouette & internal contour outline!
          float ink = smoothstep(0.75, 0.80, fres);
          col = mix(cel, vec3(0.08, 0.07, 0.14), ink);
        } else if (minD < 0.022) {
          // Outer inverted-hull ink contour line!
          col = vec3(0.08, 0.07, 0.14);
        }

        // Intentional clean sRGB without dark vignette muddy shift for vibrant toon look
        col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
        gl_FragColor = vec4(col, 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 26: Painterly Stylized PBR (Arcane-Style Brushstrokes + Rim Light)
    // ------------------------------------------------------------------
    term_26_painterly: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Quantize coordinates slightly along directional paint strokes (impasto brush feel!)
        vec2 strokeDir = vec2(fbm(p * 4.0) - 0.5, fbm(p * 4.0 + 7.1) - 0.5);
        vec2 sp = floor((p + strokeDir * 0.03) * 42.0) / 42.0;
        float brushGrain = fbm(vec2(p.x * 28.0 + p.y * 14.0, p.y * 6.0));

        // Stylized moody apothecary/tavern alcove in rich Arcane teal-and-amber palette
        vec3 wall = mix(vec3(0.06, 0.13, 0.17), vec3(0.14, 0.26, 0.30), fbm(sp * 6.5));
        wall *= 0.8 + 0.38 * brushGrain;

        // Chunky stylized wooden arch beam on left
        float beam = smoothstep(0.02, 0.0, p.x + 0.24 - 0.04 * sin(p.y * 5.0));
        vec3 wood = mix(vec3(0.18, 0.10, 0.06), vec3(0.42, 0.24, 0.12), brushGrain);
        vec3 col = mix(wall, wood, beam);

        // Glowing stylized elixir flask silhouette resting on chunky table
        float table = smoothstep(0.008, -0.004, p.y + 0.22);
        col = mix(col, wood * 0.72, table);

        vec2 fp = p - vec2(0.04, -0.08);
        float bulb = length(fp) - 0.145;
        float neck = sdRoundBox(vec3(fp - vec2(0.0, 0.17), 0.0), vec3(0.042, 0.075, 0.05), 0.01);
        float flask = min(bulb, neck);
        if (flask < 0.0) {
          float z = sqrt(max(0.025 - dot(fp, fp), 0.002));
          vec3 n = normalize(vec3(fp * 4.5, z * 6.0));
          // Painterly quantized liquid glow inside glass
          float liquid = smoothstep(0.04, 0.01, fp.y);
          vec3 glassCol = mix(vec3(0.14, 0.26, 0.32), vec3(0.12, 0.85, 0.72), liquid);
          glassCol *= (0.78 + 0.35 * fbm(sp * 18.0));
          // Physically accurate warm volumetric rim highlight wrapping the painterly glass!
          float rimL = pow(1.0 - max(n.z, 0.0), 2.5) * smoothstep(-0.3, 0.7, -n.x);
          float rimR = pow(1.0 - max(n.z, 0.0), 3.0) * smoothstep(-0.2, 0.8, n.x);
          col = glassCol + vec3(2.2, 1.35, 0.42) * rimL * 1.4 + vec3(0.4, 1.5, 1.6) * rimR * 0.9;
        }

        // Warm golden window shaft + floating painterly dust motes
        float shaft = smoothstep(0.32, -0.15, p.x - p.y * 0.65 + 0.15) * smoothstep(-0.45, 0.35, p.y);
        col += vec3(0.85, 0.48, 0.16) * shaft * 0.32;
        for (int i = 0; i < 14; i++) {
          vec2 mp = (hash22(vec2(float(i) * 4.3, 2.1)) - 0.5) * 0.82;
          col += vec3(2.0, 1.4, 0.65) * exp(-length(p - mp) * 85.0);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 27: Isometric Diorama & Tilt-Shift Miniature (Floating Cutaway Island)
    // ------------------------------------------------------------------
    term_27_isometric: `
      float mapIso(vec3 p, out int mat) {
        // Cutaway floating square island slab: stone base + mossy grass top
        float stone = sdRoundBox(p - vec3(0.0, -0.34, 0.0), vec3(0.72, 0.18, 0.72), 0.04);
        float grass = sdRoundBox(p - vec3(0.0, -0.14, 0.0), vec3(0.75, 0.055, 0.75), 0.03);
        // Cozy miniature medieval alchemy cottage
        float walls = sdRoundBox(p - vec3(-0.08, 0.14, -0.06), vec3(0.34, 0.24, 0.30), 0.02);
        // Pitched tiled roof (rotated prism approximation)
        vec3 rp = p - vec3(-0.08, 0.46, -0.06);
        float roof = max(abs(rp.z) - 0.35, max(rp.y + abs(rp.x) * 0.78 - 0.18, -rp.y - 0.10));
        // Little stone chimney + glowing potion tree orb
        float chim = sdBox(p - vec3(0.12, 0.52, -0.22), vec3(0.075, 0.18, 0.075));
        float tree = sdSphere(p - vec3(0.44, 0.12, 0.28), 0.19);
        float trunk = sdBox(p - vec3(0.44, -0.04, 0.28), vec3(0.045, 0.12, 0.045));

        float d = stone; mat = 1;
        if (grass < d) { d = grass; mat = 2; }
        if (walls < d) { d = walls; mat = 3; }
        if (roof < d) { d = roof; mat = 4; }
        if (chim < d) { d = chim; mat = 1; }
        if (trunk < d) { d = trunk; mat = 5; }
        if (tree < d) { d = tree; mat = 6; }
        return d;
      }

      vec3 calcIsoN(vec3 p) {
        int m;
        vec2 e = vec2(0.003, 0.0);
        return normalize(vec3(
          mapIso(p + e.xyy, m) - mapIso(p - e.xyy, m),
          mapIso(p + e.yxy, m) - mapIso(p - e.yxy, m),
          mapIso(p + e.yyx, m) - mapIso(p - e.yyx, m)
        ));
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Clean warm editorial studio gray backdrop
        vec3 col = mix(vec3(0.84, 0.83, 0.80), vec3(0.93, 0.92, 0.89), smoothstep(-0.4, 0.45, p.y));

        // TRUE ORTHOGRAPHIC ISOMETRIC CAMERA (45 deg yaw, 35.26 deg pitch!)
        vec3 fwd = normalize(vec3(-1.0, -0.82, -1.0));
        vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
        vec3 up = cross(right, fwd);
        vec3 ro = -fwd * 4.5 + right * (p.x * 2.55) + up * (p.y * 2.55 - 0.05);
        vec3 rd = fwd;

        float t = 0.0;
        int mat = 0;
        bool hit = false;
        for (int i = 0; i < 96; i++) {
          float d = mapIso(ro + rd * t, mat);
          if (d < 0.002) { hit = true; break; }
          if (t > 9.0) break;
          t += d;
        }

        if (hit) {
          vec3 pos = ro + rd * t;
          vec3 n = calcIsoN(pos);
          vec3 l = normalize(vec3(0.55, 0.85, 0.35));
          float diff = max(dot(n, l), 0.0);
          // Soft shadow ray
          float sh = 1.0;
          int dm;
          for (float st = 0.03; st < 1.8; st += 0.05) {
            float sd = mapIso(pos + l * st, dm);
            sh = min(sh, clamp(sd * 9.0, 0.0, 1.0));
          }
          vec3 alb = vec3(0.5);
          if (mat == 1) alb = vec3(0.40, 0.38, 0.37); // cutaway stone slab
          if (mat == 2) alb = vec3(0.28, 0.56, 0.24); // mossy grass top
          if (mat == 3) alb = vec3(0.86, 0.78, 0.65); // warm stucco cottage
          if (mat == 4) alb = vec3(0.68, 0.24, 0.16); // terracotta tiled roof
          if (mat == 5) alb = vec3(0.32, 0.20, 0.12); // tree trunk
          if (mat == 6) alb = vec3(0.22, 0.52, 0.28); // miniature canopy

          // Cozy glowing amber cottage window emitting warm light onto lawn!
          float win = step(abs(pos.x + 0.08), 0.10) * step(abs(pos.y - 0.14), 0.085) * step(0.22, pos.z);
          float win2 = step(abs(pos.z + 0.06), 0.09) * step(abs(pos.y - 0.14), 0.085) * step(0.24, pos.x);
          float glow = max(win, win2);

          vec3 skyFill = vec3(0.45, 0.56, 0.72) * (0.35 + 0.65 * max(n.y, 0.0));
          col = alb * (skyFill * 0.55 + vec3(1.25, 1.15, 0.98) * diff * (0.28 + 0.72 * sh));
          // Warm window glow spilling across foreground lawn
          float winSpill = exp(-length(pos - vec3(0.08, 0.02, 0.28)) * 3.8);
          col += vec3(1.1, 0.62, 0.18) * winSpill * 0.45;
          col = mix(col, vec3(2.4, 1.48, 0.42), glow);
        } else {
          // Soft floating drop shadow beneath miniature island slab
          float shDrop = exp(-length((p - vec2(0.0, -0.34)) * vec2(1.4, 3.8)) * 4.5);
          col *= (1.0 - 0.22 * shDrop);
        }

        // Subtle miniature tilt-shift blur softness cue near top/bottom edges
        col = mix(col, vec3(0.89, 0.88, 0.85), smoothstep(0.34, 0.52, abs(p.y)) * 0.28);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 28: VFX Particle Systems & Emissive Trails (Arcane Fire Impact)
    // ------------------------------------------------------------------
    term_28_vfx: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Dark obsidian combat arena floor with perspective glow
        vec3 col = vec3(0.014, 0.012, 0.022);
        vec2 c = vec2(0.0, -0.04);
        vec2 q = p - c;
        float r = length(q);
        float ang = atan(q.y, q.x);

        // Layer 4: Dark smoky framing halo + translucent ground SHOCKWAVE DISTORTION RING!
        float ringD = abs(length(q * vec2(1.0, 2.25)) - 0.34);
        float shockwave = exp(-ringD * 45.0) * (0.65 + 0.35 * sin(ang * 12.0));
        col += vec3(0.95, 0.38, 0.08) * shockwave * 1.15;
        col += vec3(0.28, 0.45, 0.85) * exp(-abs(length(q * vec2(1.0, 2.25)) - 0.37) * 55.0) * 0.75;

        // Layer 2: Swirling curved emissive MOTION RIBBON TRAILS!
        float swirl = sin(ang * 3.0 - r * 14.0 + fbm(q * 6.0) * 2.2);
        float ribbon = smoothstep(0.68, 0.98, swirl) * exp(-abs(r - 0.20) * 9.5);
        float ribbon2 = smoothstep(0.76, 0.99, sin(ang * 2.0 + r * 11.0 + 1.5)) * exp(-abs(r - 0.28) * 11.0);
        col += vec3(2.4, 0.72, 0.12) * ribbon * 1.35 + vec3(2.6, 1.35, 0.25) * ribbon2 * 1.1;

        // Layer 1: White-hot blinding emissive CORE FLASH -> saturated orange-gold -> crimson edge!
        float coreNoise = fbm(vec2(ang * 2.5, r * 10.0));
        float burst = exp(-(r - 0.05 * coreNoise) * 8.5);
        col += vec3(1.8, 0.22, 0.04) * exp(-r * 3.4) * 0.85;
        col += vec3(2.8, 1.05, 0.16) * burst * 1.35;
        col += vec3(4.5, 4.2, 3.5) * exp(-r * 22.0);

        // Layer 3: Hundreds of crisp flying EMBER SPARK particles streaking outward!
        for (int i = 0; i < 42; i++) {
          float fi = float(i);
          float a = hash12(vec2(fi, 1.7)) * 6.28318;
          float dist = 0.09 + 0.38 * hash12(vec2(fi, 3.9));
          vec2 dir = vec2(cos(a), sin(a));
          vec2 perp = vec2(-dir.y, dir.x);
          vec2 sp = c + dir * dist + vec2(0.0, 0.04 * dist);
          vec2 d = p - sp;
          // Velocity-stretched spark streak!
          float streak = length(vec2(dot(d, dir) * 0.35, dot(d, perp) * 3.8));
          vec3 sCol = mix(vec3(3.2, 1.9, 0.45), vec3(2.6, 0.65, 0.12), hash12(vec2(fi, 8.2)));
          col += sCol * exp(-streak * 115.0);
        }

        // Arena floor reflection of blast energy
        if (p.y < -0.14) {
          float floorGlow = exp(-abs(p.x) * 3.5) * exp(-(-0.14 - p.y) * 5.0);
          float tiles = 0.75 + 0.25 * fbm(vec2(p.x * 16.0, p.y * 42.0));
          col += vec3(1.1, 0.36, 0.08) * floorGlow * tiles * 0.65;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 29: TAA & Ghosting Control (Split Jagged Raw vs. Silky TAA)
    // ------------------------------------------------------------------
    term_29_taa: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        float split = 0.0;

        // Left half: quantized blocky pixelated diagonal metallic edge (Raw No-AA)
        // Right half: silky smooth sub-pixel anti-aliased diagonal metallic edge (TAA)
        vec2 q = (p.x < split) ? (floor(p * 34.0) / 34.0) : p;
        float diag = q.y - q.x * 0.62 - 0.05;
        float diag2 = q.y - q.x * 0.62 + 0.14;

        vec3 sky = mix(vec3(0.08, 0.14, 0.22), vec3(0.24, 0.36, 0.48), uv.y);
        vec3 metal = mix(vec3(0.92, 0.62, 0.18), vec3(1.15, 0.88, 0.42), smoothstep(-0.3, 0.35, q.x));
        vec3 wire = vec3(0.14, 0.88, 0.78);

        float edgeW = (p.x < split) ? 0.001 : 0.0055;
        vec3 col = mix(metal, sky, smoothstep(-edgeW, edgeW, diag));
        // Thin powerline cable across sky (notorious aliasing test!)
        float cable = smoothstep(edgeW + 0.009, 0.003, abs(diag2 - 0.34));
        col = mix(col, wire, cable);
        // Subtle specular sheen along edge
        col += vec3(0.9, 0.95, 1.0) * smoothstep(0.014, 0.0, abs(diag)) * (p.x < split ? 0.4 : 0.7);

        // Crisp vertical split divider line
        float div = smoothstep(0.005, 0.001, abs(p.x - split));
        col = mix(col, vec3(1.0, 0.98, 0.94), div * 0.92);
        // Magnifier grid hint on left side to reinforce pixel-step concept
        if (p.x < split) {
          vec2 g = abs(fract(p * 34.0) - 0.5);
          float grid = smoothstep(0.45, 0.5, max(g.x, g.y));
          col = mix(col, vec3(0.0), grid * 0.18);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 30: MSAA & FXAA (Spatial Edge Coverage Zoom)
    // ------------------------------------------------------------------
    term_30_msaa: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Clean technical studio dark backdrop with subtle blueprint grid
        vec3 col = vec3(0.04, 0.06, 0.085);
        vec2 gridUv = abs(fract(p * 18.0) - 0.5);
        col += vec3(0.04, 0.09, 0.12) * smoothstep(0.46, 0.5, max(gridUv.x, gridUv.y));

        // High-contrast crisp isometric geometric prism (top-left raw 1x, bottom-right 4x MSAA!)
        float splitDiag = p.x + p.y * 0.35;
        vec2 q = (splitDiag < 0.0) ? (floor(p * 28.0) / 28.0) : p;

        // Crisp geometric hexagon silhouette
        vec2 a = abs(rot2(0.32) * q);
        float hex = max(a.x * 0.866025 + a.y * 0.5, a.y) - 0.29;
        float innerHex = max(a.x * 0.866025 + a.y * 0.5, a.y) - 0.17;
        float aa = (splitDiag < 0.0) ? 0.0005 : 0.004;

        vec3 prismCol = mix(vec3(0.16, 0.78, 0.58), vec3(0.95, 0.96, 0.92), smoothstep(-0.2, 0.25, q.y - q.x * 0.4));
        col = mix(col, prismCol, smoothstep(aa, -aa, hex));
        col = mix(col, vec3(0.07, 0.16, 0.24), smoothstep(aa, -aa, innerHex));

        // Sub-pixel 4x MSAA sample dots illustrated subtly on bottom-right quadrant
        if (splitDiag > 0.0 && abs(hex) < 0.05) {
          vec2 cell = fract(p * 28.0) - 0.5;
          float d1 = length(cell - vec2(-0.22, -0.14));
          float d2 = length(cell - vec2(0.18, -0.22));
          float d3 = length(cell - vec2(-0.16, 0.22));
          float d4 = length(cell - vec2(0.22, 0.14));
          float dots = smoothstep(0.09, 0.05, min(min(d1, d2), min(d3, d4)));
          col = mix(col, vec3(1.0, 0.82, 0.32), dots * 0.72);
        }

        // Clean diagonal divider
        col = mix(col, vec3(1.0), smoothstep(0.005, 0.001, abs(splitDiag)) * 0.9);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 31: DLSS / FSR / XeSS (Low-Res Input -> 4K Reconstruction Loupe)
    // ------------------------------------------------------------------
    term_31_upscaling: `
      vec3 sceneSample(vec2 p, bool sharp) {
        vec2 q = sharp ? p : (floor(p * 26.0) / 26.0);
        // Detailed architectural sci-fi tower with fine glowing windows & sky
        vec3 sky = mix(vec3(0.12, 0.20, 0.34), vec3(0.55, 0.46, 0.52), smoothstep(0.35, -0.35, q.y));
        float tower = step(abs(q.x), 0.22) * step(-0.5, q.y) * step(q.y, 0.28);
        float spire = step(abs(q.x), mix(0.10, 0.01, clamp((q.y - 0.28) / 0.18, 0.0, 1.0))) * step(0.28, q.y) * step(q.y, 0.44);
        vec3 col = sky;
        if (max(tower, spire) > 0.5) {
          float ribs = 0.65 + 0.35 * sin(q.x * 95.0);
          float win = step(0.45, fract(q.x * 26.0)) * step(0.52, fract(q.y * 34.0)) * tower;
          col = vec3(0.09, 0.12, 0.17) * ribs + vec3(1.85, 1.25, 0.52) * win * (0.6 + 0.4 * hash12(floor(q * vec2(26.0, 34.0))));
        }
        return col;
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Circular AI Super-Resolution Reconstruction Loupe in center!
        float dLoupe = length(p - vec2(0.04, 0.02)) - 0.29;
        bool inside = dLoupe < 0.0;
        vec3 col = sceneSample(p, inside);

        // Subtle pixel grid overlay outside the loupe
        if (!inside) {
          vec2 g = abs(fract(p * 26.0) - 0.5);
          col *= 1.0 - 0.15 * smoothstep(0.44, 0.5, max(g.x, g.y));
        }

        // Sleek glowing emerald-cyan super-resolution lens ring
        float ring = smoothstep(0.014, 0.004, abs(dLoupe));
        col = mix(col, vec3(0.25, 1.45, 0.92), ring);
        col += vec3(0.12, 0.85, 0.58) * exp(-abs(dLoupe) * 32.0) * 0.45;

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 32: Mipmapping & 16x Anisotropic Filtering (Blurry vs Crisp Corridor)
    // ------------------------------------------------------------------
    term_32_aniso_tex: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        float hor = 0.16;

        vec3 col = mix(vec3(0.55, 0.62, 0.72), vec3(0.14, 0.22, 0.34), smoothstep(hor, 0.55, p.y));
        if (p.y < hor) {
          float z = 0.42 / max(hor - p.y, 0.008);
          vec2 fUv = vec2(p.x * z * 1.4, z * 1.6);

          // Crisp stone checkerboard + inlaid brass corridor lines
          vec2 cell = fract(fUv);
          float checker = mod(floor(fUv.x) + floor(fUv.y), 2.0);
          float grout = smoothstep(0.04, 0.08, cell.x) * smoothstep(0.04, 0.08, cell.y) *
                        smoothstep(0.04, 0.08, 1.0 - cell.x) * smoothstep(0.04, 0.08, 1.0 - cell.y);
          vec3 sharpTile = mix(vec3(0.14, 0.16, 0.20), vec3(0.76, 0.73, 0.66), checker) * (0.55 + 0.45 * grout);
          // Warm architectural border stripe
          float stripe = smoothstep(0.06, 0.02, abs(abs(p.x * z) - 0.95));
          sharpTile = mix(sharpTile, vec3(0.88, 0.62, 0.22), stripe * 0.85);

          // Left side: standard blurry Trilinear mipmap wash-out with distance!
          // Right side: razor-sharp 16x Anisotropic Filtering all the way to the horizon!
          float blurAmt = (p.x < 0.0) ? smoothstep(1.6, 8.5, z) : smoothstep(18.0, 42.0, z);
          vec3 avgFloor = vec3(0.42, 0.41, 0.39);
          col = mix(sharpTile, avgFloor, blurAmt * 0.94);

          // Subtle atmospheric distance fade right at the horizon
          col = mix(col, vec3(0.55, 0.62, 0.72), smoothstep(14.0, 48.0, z) * 0.75);
        }

        // Crisp vertical split divider
        col = mix(col, vec3(1.0, 0.98, 0.94), smoothstep(0.005, 0.001, abs(p.x)) * 0.92);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 33: Anticipation, Follow-Through & Overlapping Action (Motion Arc)
    // ------------------------------------------------------------------
    term_33_anticipation: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Sleek dark animation studio backdrop with subtle timing ticks
        vec3 col = mix(vec3(0.03, 0.04, 0.06), vec3(0.06, 0.08, 0.11), uv.y);
        float floorLine = smoothstep(0.004, 0.001, abs(p.y + 0.30));
        col += vec3(0.25, 0.32, 0.38) * floorLine * 0.5;

        // Sweeping luminous golden action smear arc (Anticipation left -> Strike top -> Follow-through right)
        vec2 arcC = vec2(0.02, -0.14);
        float r = length(p - arcC);
        float a = atan(p.y - arcC.y, p.x - arcC.x);
        float inArc = smoothstep(0.15, 0.45, a) * smoothstep(2.85, 2.35, a);
        float ribbon = exp(-abs(r - 0.36) * 28.0) * inArc;
        float ribbonWide = exp(-abs(r - 0.36) * 8.0) * inArc;
        col += vec3(1.9, 1.15, 0.25) * ribbon * 1.45 + vec3(0.95, 0.42, 0.12) * ribbonWide * 0.45;

        // Onion-skin keyframe poses along the arc (1: Coiled Anticipation teal, 2: Impact gold, 3: Follow-Through ember)
        vec2 pos1 = vec2(-0.30, -0.14);
        vec2 pos2 = vec2(0.02, 0.22);
        vec2 pos3 = vec2(0.32, -0.02);

        float k1 = smoothstep(0.075, 0.065, length((p - pos1) * vec2(1.1, 0.85)));
        float k2 = smoothstep(0.092, 0.082, length((p - pos2) * vec2(0.75, 1.3))); // stretched mid-strike!
        float k3 = smoothstep(0.078, 0.068, length((p - pos3) * vec2(1.0, 0.95)));

        // Subtle overlapping cape/ribbon trails lagging behind each pose
        float trail = exp(-length((p - vec2(-0.14, 0.16)) * vec2(2.2, 4.5)) * 7.0);
        col += vec3(0.18, 0.82, 0.72) * (k1 * 0.65 + exp(-length(p - pos1) * 9.0) * 0.3);
        col += vec3(2.4, 1.85, 0.65) * (k2 * 1.15 + exp(-length(p - pos2) * 8.5) * 0.55);
        col += vec3(1.65, 0.42, 0.24) * (k3 * 0.85 + trail * 0.5);

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 34: Inverse Kinematics (IK) & Foot Locking on Uneven Stairs
    // ------------------------------------------------------------------
    term_34_ik: `
      float sdSeg(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h);
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        vec3 col = mix(vec3(0.035, 0.048, 0.062), vec3(0.07, 0.095, 0.12), uv.y);

        // Stepped stone stairs (lower left step, higher right step!)
        float stepL = step(p.x, 0.02) * step(p.y, -0.26);
        float stepR = step(0.02, p.x) * step(p.y, -0.06);
        float stairs = max(stepL, stepR);
        if (stairs > 0.5) {
          float stone = 0.75 + 0.25 * fbm(p * 24.0);
          col = vec3(0.16, 0.18, 0.21) * stone;
          // Crisp lit stair top edge
          float topEdge = max(smoothstep(0.015, 0.0, abs(p.y + 0.26)) * step(p.x, 0.02),
                              smoothstep(0.015, 0.0, abs(p.y + 0.06)) * step(0.02, p.x));
          col += vec3(0.45, 0.52, 0.58) * topEdge;
        }

        // Articulated 2-Bone IK Rig planted cleanly on both stair levels!
        vec2 pelvis = vec2(-0.02, 0.24);
        vec2 kneeL  = vec2(-0.18, 0.01);
        vec2 footL  = vec2(-0.16, -0.255);
        vec2 kneeR  = vec2(0.22, 0.16);
        vec2 footR  = vec2(0.18, -0.055);
        vec2 spine  = vec2(-0.02, 0.42);

        // Downward terrain raycast laser lines from hips to feet
        float rayL = smoothstep(0.004, 0.001, abs(p.x - footL.x)) * step(footL.y, p.y) * step(p.y, pelvis.y) * step(0.45, fract(p.y * 28.0));
        float rayR = smoothstep(0.004, 0.001, abs(p.x - footR.x)) * step(footR.y, p.y) * step(p.y, pelvis.y) * step(0.45, fract(p.y * 28.0));
        col += vec3(0.18, 0.92, 0.65) * (rayL + rayR) * 0.55;

        // Glowing bone segments
        float bones = min(min(sdSeg(p, pelvis, kneeL), sdSeg(p, kneeL, footL)),
                          min(min(sdSeg(p, pelvis, kneeR), sdSeg(p, kneeR, footR)), sdSeg(p, pelvis, spine)));
        float footFlatL = sdSeg(p, footL, footL + vec2(0.09, 0.0));
        float footFlatR = sdSeg(p, footR, footR + vec2(0.09, 0.0));
        bones = min(bones, min(footFlatL, footFlatR));

        col = mix(col, vec3(0.92, 0.95, 0.98), smoothstep(0.014, 0.008, bones));
        col += vec3(0.32, 0.78, 1.0) * exp(-bones * 42.0) * 0.55;

        // Glowing IK Control Nodes (Pelvis gold, Knees cyan, Foot IK Lock Targets bright emerald)
        col += vec3(2.4, 1.6, 0.4) * exp(-length(p - pelvis) * 34.0);
        col += vec3(0.4, 1.8, 2.4) * (exp(-length(p - kneeL) * 40.0) + exp(-length(p - kneeR) * 40.0));
        col += vec3(0.3, 2.4, 1.2) * (exp(-length(p - footL) * 34.0) + exp(-length(p - footR) * 34.0));

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 35: Blend Trees, Animation Layering & Root Motion (2D Radar)
    // ------------------------------------------------------------------
    term_35_blendtree: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        vec3 col = mix(vec3(0.025, 0.042, 0.052), vec3(0.05, 0.08, 0.095), 1.0 - length(p));
        float r = length(p);

        // 2D Locomotion BlendSpace Radar rings (Idle center -> Walk mid -> Sprint outer)
        float rings = smoothstep(0.005, 0.001, abs(r - 0.14)) +
                      smoothstep(0.005, 0.001, abs(r - 0.28)) +
                      smoothstep(0.006, 0.001, abs(r - 0.40));
        float axes = smoothstep(0.003, 0.001, abs(p.x)) * step(r, 0.41) +
                     smoothstep(0.003, 0.001, abs(p.y)) * step(r, 0.41);
        col += vec3(0.18, 0.58, 0.48) * (rings * 0.55 + axes * 0.35);

        // 8-Way Locomotion Blend Nodes around outer & mid rings
        for (int i = 0; i < 8; i++) {
          float a = float(i) * 0.785398;
          vec2 n1 = vec2(cos(a), sin(a)) * 0.28;
          vec2 n2 = vec2(cos(a), sin(a)) * 0.40;
          col += vec3(0.32, 1.15, 0.88) * (exp(-length(p - n1) * 55.0) * 0.75 + exp(-length(p - n2) * 48.0) * 0.9);
        }

        // Active velocity blend weight highlight (Upper-Right Diagonal Sprint Strafe!)
        vec2 activeV = vec2(0.21, 0.27);
        float blendCone = exp(-length(p - activeV) * 6.5);
        col += vec3(1.85, 1.25, 0.32) * blendCone * 0.85;
        // Glowing active velocity vector arrow from Idle center -> activeV
        vec2 pa = p, ba = activeV;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        float vecLine = length(pa - ba * h);
        col += vec3(2.6, 1.9, 0.55) * (smoothstep(0.009, 0.003, vecLine) + exp(-length(p - activeV) * 32.0));

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 36: Secondary Motion, Cloth & Hair Physics (Wind-Swept Scarf)
    // ------------------------------------------------------------------
    term_36_secondary: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Dramatic wind-swept twilight backdrop with subtle wind speedlines
        vec3 col = mix(vec3(0.025, 0.035, 0.058), vec3(0.08, 0.12, 0.19), uv.y);
        float windStreaks = smoothstep(0.72, 0.96, fbm(vec2(p.x * 4.5, p.y * 38.0))) * 0.22;
        col += vec3(0.35, 0.55, 0.78) * windStreaks;

        // Flowing luminous crimson silk scarf trailing in an S-curve across wind!
        float sx = p.x + 0.18;
        float curveY = 0.04 + 0.11 * sin(sx * 7.8) * smoothstep(0.0, 0.35, sx) + 0.03 * cos(sx * 14.0);
        float scarfHalfW = mix(0.032, 0.075, clamp(sx / 0.62, 0.0, 1.0));
        float inLen = smoothstep(-0.02, 0.02, sx) * smoothstep(0.64, 0.56, sx);
        float dy = abs(p.y - curveY);
        float scarf = smoothstep(scarfHalfW + 0.006, scarfHalfW - 0.006, dy) * inLen;

        if (scarf > 0.01) {
          float fold = 0.5 + 0.5 * sin(sx * 15.0 + (p.y - curveY) * 28.0);
          float rimEdge = smoothstep(scarfHalfW * 0.55, scarfHalfW, dy);
          vec3 crimson = mix(vec3(0.45, 0.05, 0.08), vec3(1.15, 0.18, 0.16), fold);
          crimson += vec3(2.2, 1.35, 0.65) * rimEdge * 0.85;
          col = mix(col, crimson, scarf);
        }

        // Glowing spring-bone articulation chain dots along scarf spine
        for (int i = 0; i < 6; i++) {
          float bx = float(i) * 0.105;
          float by = 0.04 + 0.11 * sin(bx * 7.8) * smoothstep(0.0, 0.35, bx) + 0.03 * cos(bx * 14.0);
          vec2 bp = vec2(bx - 0.18, by);
          col += vec3(2.4, 2.0, 1.1) * exp(-length(p - bp) * 62.0) * 0.85;
        }

        // Crisp dark cloaked shoulder & head silhouette on left with bright rim
        float head = length(p - vec2(-0.22, 0.16)) - 0.095;
        float torso = length((p - vec2(-0.24, -0.18)) * vec2(0.85, 0.68)) - 0.22;
        float sil = min(head, torso);
        float silMask = smoothstep(0.005, -0.003, sil);
        float silRim = smoothstep(0.018, 0.0, abs(sil)) * smoothstep(-0.26, -0.14, p.x);
        col = mix(col, vec3(0.02, 0.025, 0.04), silMask);
        col += vec3(1.5, 1.8, 2.2) * silRim * 0.9;

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 37: Hitstop (Freeze Frames) & Impact Punch (Frozen Slash Cross)
    // ------------------------------------------------------------------
    term_37_hitstop: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        float r = length(p);
        float ang = atan(p.y, p.x);

        // Deep dramatic comic-action charcoal impact frame
        vec3 col = vec3(0.02, 0.018, 0.035);

        // Radial high-speed action lines converging straight onto the frozen contact point!
        float lines = pow(abs(sin(ang * 24.0 + hash12(vec2(floor(ang * 24.0), 1.0)) * 3.0)), 10.0);
        col += vec3(0.45, 0.58, 0.95) * lines * smoothstep(0.14, 0.46, r) * 0.55;

        // Crisp electric expanding hitstop freeze ring
        float ring = exp(-abs(r - 0.24) * 52.0);
        col += vec3(1.8, 1.9, 2.2) * ring * 0.9;

        // Razor-sharp diagonal WHITE-GOLD SLASH CROSS frozen on contact!
        vec2 r1 = rot2(0.58) * p;
        vec2 r2 = rot2(-0.88) * p;
        float slash1 = exp(-abs(r1.y) * 95.0) * exp(-abs(r1.x) * 2.4);
        float slash2 = exp(-abs(r2.y) * 115.0) * exp(-abs(r2.x) * 4.2);
        col += vec3(2.8, 1.65, 0.35) * (exp(-abs(r1.y) * 24.0) * exp(-abs(r1.x) * 2.0) + exp(-abs(r2.y) * 28.0) * exp(-abs(r2.x) * 3.2)) * 0.85;
        col += vec3(4.5, 4.3, 3.9) * (slash1 + slash2) + vec3(4.5, 4.0, 3.2) * exp(-r * 16.0);

        // Suspended frozen impact sparks radiating outward
        for (int i = 0; i < 24; i++) {
          float fi = float(i);
          float a = hash12(vec2(fi, 2.3)) * 6.28318;
          float d = 0.12 + 0.32 * hash12(vec2(fi, 5.7));
          vec2 dir = vec2(cos(a), sin(a));
          vec2 perp = vec2(-dir.y, dir.x);
          vec2 q = p - dir * d;
          float sp = length(vec2(dot(q, dir) * 0.28, dot(q, perp) * 3.8));
          col += vec3(3.2, 2.2, 0.75) * exp(-sp * 110.0);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 38: Camera Shake, Recoil & Trauma Curves (Blast + Trauma² Graph)
    // ------------------------------------------------------------------
    term_38_camerashake: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // High-energy action frame with subtle RGB peripheral chromatic aberration punch!
        vec2 c = vec2(0.0, 0.08);
        float rR = length(p - c - vec2(0.012, 0.005));
        float rG = length(p - c);
        float rB = length(p - c + vec2(0.012, -0.005));

        vec3 col = vec3(0.025, 0.028, 0.042);
        // Chromatic-split shockwave rings proving rotational recoil energy
        col.r += exp(-abs(rR - 0.22) * 34.0) * 1.4 + exp(-rR * 5.2) * 1.6;
        col.g += exp(-abs(rG - 0.22) * 34.0) * 1.1 + exp(-rG * 5.6) * 1.1;
        col.b += exp(-abs(rB - 0.22) * 34.0) * 1.3 + exp(-rB * 6.4) * 0.6;
        // Rotational curved motion arcs near frame corners
        float ang = atan(p.y - c.y, p.x - c.x);
        float arc = exp(-abs(rG - 0.34) * 44.0) * smoothstep(0.55, 0.85, abs(sin(ang * 2.0)));
        col += vec3(1.5, 0.85, 0.35) * arc * 0.75;

        // Clean technical Trauma² decay waveform overlaid along bottom strip!
        if (p.y < -0.18) {
          col = mix(col, vec3(0.02, 0.03, 0.045), 0.85);
          float tx = clamp((p.x + 0.42) / 0.84, 0.0, 1.0);
          float trauma = 1.0 - tx;
          float shakeSq = trauma * trauma;
          float waveY = -0.32 + sin(tx * 58.0) * shakeSq * 0.11;
          float envY = -0.32 + shakeSq * 0.11;
          col += vec3(0.25, 0.55, 0.65) * smoothstep(0.006, 0.001, abs(p.y - envY)) * 0.65;
          col += vec3(2.4, 1.25, 0.32) * smoothstep(0.009, 0.002, abs(p.y - waveY));
          col += vec3(0.22, 0.28, 0.34) * smoothstep(0.004, 0.001, abs(p.y + 0.32)) * 0.5;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 39: Coyote Time, Input Buffering & Snappy Jump Curves
    // ------------------------------------------------------------------
    term_39_coyote: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Crisp stylized midnight precision-platformer sky
        vec3 col = mix(vec3(0.04, 0.06, 0.12), vec3(0.09, 0.14, 0.24), uv.y);

        // Left takeoff cliff & right landing platform across a deep chasm
        float cliffL = step(p.x, -0.14) * step(p.y, -0.14);
        float cliffR = step(0.24, p.x) * step(p.y, -0.10);
        if (max(cliffL, cliffR) > 0.5) {
          col = vec3(0.08, 0.11, 0.16) * (0.85 + 0.25 * fbm(p * 26.0));
          float grass = max(smoothstep(0.025, 0.0, abs(p.y + 0.14)) * step(p.x, -0.14),
                            smoothstep(0.025, 0.0, abs(p.y + 0.10)) * step(0.24, p.x));
          col = mix(col, vec3(0.20, 0.85, 0.65), grass);
        }

        // Glowing Teal COYOTE-TIME GRACE ZONE extending cleanly past the left ledge!
        float coyoteZone = step(-0.14, p.x) * step(p.x, -0.02) * step(-0.16, p.y) * step(p.y, -0.11);
        col += vec3(0.18, 1.45, 1.15) * coyoteZone * 0.55;
        col += vec3(0.22, 1.8, 1.35) * smoothstep(0.008, 0.002, abs(p.y + 0.135)) * step(-0.14, p.x) * step(p.x, -0.02);

        // Snappy ASYMMETRIC PARABOLIC JUMP ARC launching from the Coyote edge -> landing!
        float jt = clamp((p.x + 0.05) / 0.34, 0.0, 1.0);
        // Asymmetric gravity curve: faster sharp rise, slightly steeper decisive fall
        float arcH = sin(pow(jt, 0.82) * PI) * 0.32 - 0.12 + jt * 0.04;
        float inJump = step(-0.05, p.x) * step(p.x, 0.29);
        float dash = step(0.38, fract(jt * 14.0));
        col += vec3(2.4, 1.65, 0.42) * smoothstep(0.011, 0.003, abs(p.y - arcH)) * inJump * dash;

        // Luminous hero silhouette mid-leap at the snappy apex!
        vec2 hero = vec2(0.09, 0.21);
        float body = smoothstep(0.036, 0.030, length(p - hero));
        col = mix(col, vec3(1.0, 0.96, 0.88), body);
        col += vec3(2.2, 1.35, 0.42) * exp(-length(p - hero) * 14.0) * 0.65;

        // Input-buffer pre-land highlight ring right above right platform!
        col += vec3(0.35, 1.35, 2.4) * exp(-abs(length(p - vec2(0.29, -0.08)) - 0.04) * 55.0);

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 40: Diegetic UI, Telegraphing & Squash-and-Stretch (Armor Spine Gauge)
    // ------------------------------------------------------------------
    term_40_diegetic: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Dark weathered sci-fi armor backplate silhouette
        float armorTex = fbm(p * 18.0);
        vec3 col = vec3(0.055, 0.065, 0.08) * (0.75 + 0.45 * armorTex);
        // Sculpted armor shoulder seam bevels
        float seam = abs(abs(p.x) - 0.14 - 0.06 * sin(p.y * 4.0));
        col *= 0.65 + 0.35 * smoothstep(0.004, 0.02, seam);

        // Recessed spine rig housing channel down the center
        float channel = sdRoundBox(vec3(p, 0.0), vec3(0.062, 0.34, 0.05), 0.02);
        col = mix(col, vec3(0.018, 0.022, 0.028), smoothstep(0.005, -0.005, channel));

        // 8 Segmented Diegetic Spine Health Cells (Dead-Space style: glowing cyan -> amber!)
        for (int i = 0; i < 8; i++) {
          float fi = float(i);
          float cy = -0.26 + fi * 0.074;
          float dCell = sdRoundBox(vec3(p - vec2(0.0, cy), 0.0), vec3(0.042, 0.022, 0.05), 0.008);
          bool filled = (i < 6); // 75% health!
          vec3 cellCol = filled ? mix(vec3(0.18, 2.2, 2.4), vec3(2.4, 1.35, 0.22), smoothstep(3.0, 5.5, fi)) : vec3(0.06, 0.08, 0.10);
          col = mix(col, cellCol, smoothstep(0.004, -0.002, dCell));
          if (filled) {
            col += cellCol * exp(-max(dCell, 0.0) * 26.0) * 0.38;
          }
        }

        // Crisp 4-point Luminous Combat Attack Telegraph Star-Glint on upper-right shoulder!
        vec2 gp = p - vec2(0.24, 0.20);
        float star = exp(-abs(gp.y) * 90.0) * exp(-abs(gp.x) * 8.0) +
                     exp(-abs(gp.x) * 90.0) * exp(-abs(gp.y) * 8.0) +
                     exp(-length(gp) * 18.0);
        col += vec3(2.8, 1.9, 0.65) * star;

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 41: 3D Spatial Audio & HRTF Attenuation (360° Soundfield Radar)
    // ------------------------------------------------------------------
    term_41_spatial: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        vec3 col = mix(vec3(0.022, 0.036, 0.052), vec3(0.045, 0.072, 0.095), 1.0 - length(p));
        // Subtle 360° HRTF listener range rings
        float r0 = length(p);
        col += vec3(0.14, 0.34, 0.42) * (smoothstep(0.004, 0.001, abs(r0 - 0.16)) + smoothstep(0.004, 0.001, abs(r0 - 0.34))) * 0.5;

        // Off-axis 3D sound emitter beacon upper-right radiating inverse-distance wave rings!
        vec2 src = vec2(0.24, 0.21);
        float ds = length(p - src);
        float waves = pow(0.5 + 0.5 * sin(ds * 64.0), 8.0) * exp(-ds * 3.1);
        col += vec3(0.25, 1.65, 2.2) * waves * 1.25;
        col += vec3(2.8, 1.85, 0.55) * exp(-ds * 24.0);

        // Secondary far sound source lower-left (softer, deeper low-pass attenuated)
        vec2 src2 = vec2(-0.28, -0.22);
        float ds2 = length(p - src2);
        float waves2 = pow(0.5 + 0.5 * sin(ds2 * 44.0), 6.0) * exp(-ds2 * 4.2);
        col += vec3(0.95, 0.45, 0.22) * waves2 * 0.85 + vec3(2.2, 0.9, 0.35) * exp(-ds2 * 28.0);

        // Centered Listener Head + Forward Hearing Cone
        float head = smoothstep(0.048, 0.042, r0);
        float nose = smoothstep(0.02, 0.014, length(p - vec2(0.0, 0.052)));
        col = mix(col, vec3(0.94, 0.96, 0.98), max(head, nose));
        float cone = smoothstep(0.35, 0.85, dot(normalize(p + 0.0001), vec2(0.0, 1.0))) * exp(-r0 * 4.5);
        col += vec3(0.22, 0.85, 0.68) * cone * 0.32;

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 42: Audio Occlusion, Obstruction & Reverb Zones (Wall Low-Pass)
    // ------------------------------------------------------------------
    term_42_occlusion: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Left room (bright direct acoustic energy) vs. Right room (muffled occluded low-pass!)
        vec3 col = mix(vec3(0.05, 0.042, 0.032), vec3(0.02, 0.032, 0.062), smoothstep(-0.02, 0.06, p.x));

        vec2 src = vec2(-0.27, 0.02);
        vec2 ear = vec2(0.28, 0.02);
        float d = length(p - src);

        if (p.x < -0.02) {
          // Crisp high-frequency golden direct waves bouncing inside Room A
          float directW = pow(0.5 + 0.5 * sin(d * 88.0), 6.0) * exp(-d * 2.2);
          col += vec3(2.3, 1.45, 0.38) * directW * 1.15 + vec3(3.0, 2.2, 1.1) * exp(-d * 22.0);
        } else if (p.x > 0.04) {
          // Muffled, wider-wavelength deep indigo low-pass occluded waves in Room B!
          float occW = pow(0.5 + 0.5 * sin(d * 28.0), 3.0) * exp(-d * 3.8);
          col += vec3(0.28, 0.55, 1.65) * occW * 0.95;
          // Listener icon in Room B
          col += vec3(0.9, 0.95, 1.0) * smoothstep(0.042, 0.036, length(p - ear));
        }

        // Dotted raycast line blocked right at the thick concrete wall!
        float ray = smoothstep(0.005, 0.001, abs(p.y - 0.02)) * step(src.x, p.x) * step(p.x, ear.x) * step(0.45, fract(p.x * 26.0));
        col += mix(vec3(1.0, 0.85, 0.4), vec3(0.95, 0.25, 0.25), step(-0.02, p.x)) * ray * 0.7;

        // Thick concrete acoustic barrier wall in center
        float wall = step(-0.02, p.x) * step(p.x, 0.04) * step(abs(p.y), 0.38);
        if (wall > 0.5) {
          col = vec3(0.22, 0.23, 0.26) * (0.8 + 0.35 * fbm(p * 30.0));
          col += vec3(1.4, 0.9, 0.3) * smoothstep(0.015, 0.0, abs(p.x + 0.02)) * exp(-abs(p.y) * 5.0);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 43: Adaptive Dynamic Music (4 Synchronized Vertical Stems)
    // ------------------------------------------------------------------
    term_43_adaptive: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Sleek DAW / Interactive Music Stem Matrix backdrop
        vec3 col = vec3(0.024, 0.032, 0.044);
        // Subtle vertical BPM bar quantization lines!
        float bars = smoothstep(0.008, 0.002, abs(fract(uv.x * 8.0) - 0.5));
        col += vec3(0.08, 0.12, 0.16) * bars * 0.65;

        // 4 Horizontal Synchronized Music Stems escalating left (Calm) -> right (Combat Climax)!
        for (int i = 0; i < 4; i++) {
          float fi = float(i);
          float rowY = 0.27 - fi * 0.18;
          float inLane = smoothstep(0.068, 0.062, abs(p.y - rowY));
          col = mix(col, vec3(0.042, 0.055, 0.072), inLane);

          // Stem activation threshold shifts right as intensity escalates!
          float thresh = fi * 0.22;
          float intensity = smoothstep(thresh, thresh + 0.22, uv.x);
          float freq = 18.0 + fi * 24.0;
          float amp = (0.012 + 0.044 * intensity) * (0.45 + 0.55 * abs(sin(uv.x * freq + fi * 1.7 + fbm(vec2(uv.x * 12.0, fi)) * 3.0)));
          float wave = smoothstep(amp + 0.004, amp - 0.003, abs(p.y - rowY));

          vec3 stemCol = vec3(0.18, 0.85, 0.78); // 0: Calm Ambient Pad (Teal)
          if (i == 1) stemCol = vec3(0.32, 0.72, 1.35); // 1: Exploration Pulse (Blue)
          if (i == 2) stemCol = vec3(2.0, 1.25, 0.25);  // 2: Combat Drums (Amber)
          if (i == 3) stemCol = vec3(2.2, 0.28, 0.35);  // 3: Boss Brass Lead (Crimson)

          col += stemCol * wave * (0.28 + 0.85 * intensity);
          col += stemCol * exp(-abs(p.y - rowY) * 32.0) * intensity * 0.22;
        }

        // Crisp glowing playhead sweeping across the synchronized stems
        col += vec3(1.0, 0.98, 0.92) * smoothstep(0.006, 0.001, abs(p.x - 0.16)) * 0.9;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 44: Layered Foley, Pitch Randomization & Sidechain Ducking
    // ------------------------------------------------------------------
    term_44_foley: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        vec3 col = vec3(0.022, 0.028, 0.038);
        // Subtle dB horizontal metering lines
        col += vec3(0.06, 0.09, 0.12) * smoothstep(0.004, 0.001, abs(fract(uv.y * 6.0) - 0.5));

        float t = clamp((uv.x - 0.10) / 0.84, 0.0, 1.0);
        float active = step(0.10, uv.x);

        // Layer 1: Razor-sharp white TRANSIENT crack (0..0.14s)
        float envT = exp(-t * 22.0) * active;
        float wT = sin(t * 260.0) * envT * 0.26;
        // Layer 2: Punchy warm amber BODY thump (0.02..0.45s)
        float envB = smoothstep(0.0, 0.04, t) * exp(-t * 5.8) * active;
        float wB = sin(t * 68.0) * envB * 0.22;
        // Layer 3: Lush deep teal environmental TAIL reverb decay (0.05..1.0s)
        float envR = smoothstep(0.02, 0.16, t) * exp(-t * 2.1) * active;
        float wR = (fbm(vec2(t * 36.0, 2.0)) - 0.5) * 2.0 * envR * 0.18;

        // Render clean stacked impact layers!
        col += vec3(0.18, 1.35, 1.45) * smoothstep(abs(wR) + 0.012, 0.0, abs(p.y + 0.06)) * envR * 1.15;
        col += vec3(2.15, 1.15, 0.22) * smoothstep(abs(wB) + 0.010, 0.0, abs(p.y - 0.02)) * envB * 1.25;
        col += vec3(3.2, 3.1, 2.95) * smoothstep(abs(wT) + 0.008, 0.0, abs(p.y - 0.04)) * envT * 1.45;

        // Subtle sidechain music ducking envelope dipping cleanly under the impact peak!
        float duckY = -0.32 + 0.085 * (1.0 - 0.72 * exp(-t * 6.5) * active);
        col += vec3(0.85, 0.35, 0.65) * smoothstep(0.008, 0.002, abs(p.y - duckY));

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 45: GPU Instancing & Draw-Call Batching (Sea of Varied Monoliths)
    // ------------------------------------------------------------------
    term_45_instancing: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Atmospheric moody twilight horizon over an infinite instanced field!
        vec3 col = mix(vec3(0.08, 0.14, 0.22), vec3(0.02, 0.03, 0.06), smoothstep(-0.05, 0.48, p.y));
        col += vec3(0.18, 0.62, 0.55) * exp(-abs(p.y - 0.06) * 8.0) * 0.42;

        // Render 7 receding rows of GPU-instanced pillars with per-instance height & color tint!
        for (int row = 0; row < 7; row++) {
          float fr = float(row);
          float depth = 1.0 - fr / 6.0; // 1 = far, 0 = near
          float baseLine = 0.06 - fr * 0.085;
          float freq = 26.0 - fr * 2.8;
          float cellId = floor(p.x * freq + fr * 1.37);
          float cellF = fract(p.x * freq + fr * 1.37) - 0.5;

          float hRand = 0.055 + 0.14 * hash12(vec2(cellId, fr * 5.3 + 1.1));
          float wHalf = mix(0.24, 0.34, hash12(vec2(cellId, fr * 3.1 + 7.2)));
          float inPillar = step(abs(cellF), wHalf) * step(p.y, baseLine + hRand) * step(baseLine - 0.15, p.y);
          if (inPillar > 0.5) {
            float tintR = hash12(vec2(cellId, fr * 9.7));
            vec3 instCol = mix(vec3(0.08, 0.26, 0.30), vec3(0.22, 0.58, 0.46), tintR);
            // Crisp side highlight proving 3D volume across instances
            float bevel = smoothstep(wHalf, -wHalf, cellF);
            instCol *= (0.45 + 0.85 * bevel);
            // Subtle glowing top cap showing shared instanced shader
            float cap = smoothstep(0.015, 0.0, abs(p.y - (baseLine + hRand)));
            instCol += mix(vec3(0.25, 1.4, 1.1), vec3(1.8, 1.2, 0.4), tintR) * cap * 0.9;
            // Aerial haze fade on distant rows
            col = mix(instCol, vec3(0.07, 0.13, 0.20), depth * 0.72);
          }
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 46: LODs (Level of Detail) & Impostors (3 Stepped Poly Columns)
    // ------------------------------------------------------------------
    term_46_lod: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        vec3 col = mix(vec3(0.032, 0.044, 0.058), vec3(0.06, 0.085, 0.105), uv.y);
        // Subtle stage floor line
        col += vec3(0.18, 0.25, 0.32) * smoothstep(0.004, 0.001, abs(p.y + 0.26)) * 0.6;

        // 3 Side-by-side spheres demonstrating LOD0 (dense wireframe) -> LOD1 (mid facets) -> LOD2 (low-poly silhouette)
        for (int i = 0; i < 3; i++) {
          float fi = float(i);
          vec2 c = vec2(-0.30 + fi * 0.30, 0.02);
          float rad = mix(0.135, 0.095, fi * 0.5);
          vec2 q = p - c;
          float r = length(q);
          if (r < rad) {
            float z = sqrt(max(rad * rad - r * r, 0.0));
            vec3 n = normalize(vec3(q, z));
            // Quantize surface normals for LOD1 & LOD2 to show authentic lower polygon facets!
            float steps = (i == 0) ? 28.0 : ((i == 1) ? 7.5 : 3.2);
            vec3 qn = (i == 0) ? n : normalize(floor(n * steps + 0.5) / steps);
            vec3 l = normalize(vec3(-0.6, 0.7, 0.6));
            float diff = max(dot(qn, l), 0.0);
            float fres = pow(1.0 - max(n.z, 0.0), 3.0);

            vec3 base = (i == 0) ? vec3(0.18, 0.82, 0.62) : ((i == 1) ? vec3(0.24, 0.68, 0.95) : vec3(0.95, 0.68, 0.24));
            vec3 shaded = base * (0.22 + diff * 1.05) + base * fres * 0.8;

            // Crisp wireframe density overlay showing triangle count dropping left -> right!
            float wfFreq = (i == 0) ? 18.0 : ((i == 1) ? 7.5 : 3.5);
            vec2 sphUv = vec2(atan(n.x, n.z) / PI, asin(clamp(n.y, -1.0, 1.0)) / PI);
            vec2 g = abs(fract(sphUv * wfFreq) - 0.5);
            float wire = smoothstep(0.42, 0.49, max(g.x, g.y));
            shaded = mix(shaded, vec3(1.0, 0.98, 0.94), wire * 0.62);

            col = mix(col, shaded, smoothstep(rad, rad - 0.004, r));
          }
          // Soft contact shadow under each LOD tier
          col *= 1.0 - 0.45 * exp(-length((p - vec2(c.x, -0.26)) * vec2(1.0, 4.5)) * 12.0);
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 47: Frustum & Occlusion Culling (Top-Down Visibility Cone)
    // ------------------------------------------------------------------
    term_47_culling: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Top-down tactical visibility blueprint
        vec3 col = vec3(0.024, 0.034, 0.048);
        vec2 grid = abs(fract(p * 12.0) - 0.5);
        col += vec3(0.04, 0.07, 0.10) * smoothstep(0.46, 0.5, max(grid.x, grid.y));

        // Camera origin at bottom-center looking straight UP (+Y)
        vec2 cam = vec2(0.0, -0.36);
        vec2 dCam = p - cam;
        float ang = atan(dCam.x, dCam.y);
        float inFrustum = smoothstep(0.62, 0.59, abs(ang)) * step(0.02, dCam.y);

        // Solid Occluder Wall sitting in the upper-right of the frustum casting an occluded shadow zone!
        float wall = step(0.02, p.x) * step(p.x, 0.24) * step(-0.04, p.y) * step(p.y, 0.01);
        // Compute whether pixel is occluded behind that wall from camera origin!
        float angWallL = atan(0.02 - cam.x, -0.04 - cam.y);
        float angWallR = atan(0.24 - cam.x, -0.04 - cam.y);
        float occluded = step(angWallL, ang) * step(ang, angWallR) * step(0.01, p.y);
        float visibleZone = inFrustum * (1.0 - occluded);

        // Soft glowing emerald active render frustum vs. dark shadowed occluded zone
        col += vec3(0.10, 0.52, 0.38) * visibleZone * 0.45 * exp(-length(dCam) * 0.8);
        col += vec3(0.24, 0.10, 0.12) * (inFrustum * occluded) * 0.45;
        // Crisp frustum boundary rays
        float rayEdge = smoothstep(0.014, 0.003, abs(abs(ang) - 0.60)) * step(0.02, dCam.y);
        col += vec3(0.32, 1.35, 0.95) * rayEdge * 0.7;

        // Scatter 14 scene prop nodes: bright emerald if visible, dim dark slate if culled (outside or occluded)!
        for (int i = 0; i < 14; i++) {
          float fi = float(i);
          vec2 obj = (hash22(vec2(fi * 4.13, fi * 7.21 + 2.3)) - 0.5) * vec2(0.78, 0.64) + vec2(0.0, 0.08);
          vec2 od = obj - cam;
          float oa = atan(od.x, od.y);
          bool isVis = (abs(oa) < 0.58) && (od.y > 0.05) && !(oa > angWallL && oa < angWallR && obj.y > 0.01);
          float dObj = length(p - obj);
          vec3 oCol = isVis ? vec3(0.35, 2.2, 1.35) : vec3(0.24, 0.28, 0.36);
          col = mix(col, oCol, smoothstep(0.032, 0.026, dObj));
          if (isVis) col += vec3(0.2, 1.4, 0.85) * exp(-dObj * 28.0) * 0.5;
        }

        // Solid white-gold Occluder Wall & Camera icon
        if (wall > 0.5) col = vec3(0.92, 0.72, 0.28);
        col = mix(col, vec3(0.98, 0.98, 1.0), smoothstep(0.038, 0.032, length(p - cam)));

        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // Term 48: Texture Atlasing, Trim Sheets & ORM Channel Packing
    // ------------------------------------------------------------------
    term_48_atlasing: `
      void main() {
        vec2 uv = vUv;
        vec2 p = uv;

        // Crisp 4-strip modular sci-fi Architectural Trim Sheet!
        vec3 col = vec3(0.05, 0.06, 0.075);

        // Strip 1 (Top 0.75..1.0): Riveted armor steel trim strip
        if (p.y > 0.76) {
          float metal = 0.24 + 0.08 * fbm(p * 32.0);
          float bevel = smoothstep(0.76, 0.79, p.y) * smoothstep(1.0, 0.97, p.y);
          vec2 rUv = vec2(fract(p.x * 8.0) - 0.5, (p.y - 0.88) * 6.0);
          float rivet = smoothstep(0.18, 0.12, length(rUv));
          col = vec3(metal * 0.95, metal, metal * 1.08) * (0.55 + 0.55 * bevel) + vec3(0.45) * rivet;
        }
        // Strip 2 (0.52..0.74): Industrial slatted intake vents
        else if (p.y > 0.52 && p.y < 0.74) {
          float louver = sin((p.y - 0.52) * 145.0) * 0.5 + 0.5;
          float frame = smoothstep(0.02, 0.04, abs(fract(p.x * 3.0) - 0.5));
          col = mix(vec3(0.14, 0.16, 0.19), vec3(0.04, 0.05, 0.07) + vec3(0.28, 0.31, 0.34) * louver, frame);
        }
        // Strip 3 (0.28..0.50): Hazard-chevron painted trim + brushed seam
        else if (p.y > 0.28 && p.y < 0.50) {
          float chev = step(0.5, fract((p.x * 10.0 + p.y * 5.0)));
          float wear = fbm(p * 26.0);
          vec3 haz = mix(vec3(0.08, 0.09, 0.10), vec3(0.88, 0.58, 0.10), chev) * (0.8 + 0.3 * wear);
          col = mix(haz, vec3(0.42, 0.45, 0.48), smoothstep(0.66, 0.82, wear) * 0.45);
        }
        // Strip 4 (0.02..0.25): R = AO | G = Roughness | B = Metalness ORM Channel Packing showcase!
        else if (p.y > 0.02 && p.y < 0.25) {
          float pat = fbm(p * 22.0);
          if (p.x < 0.33) col = vec3(0.85, 0.14, 0.14) * (0.45 + 0.75 * pat);      // Red channel = AO
          else if (p.x < 0.66) col = vec3(0.14, 0.85, 0.35) * (0.45 + 0.75 * pat); // Green channel = Roughness
          else col = vec3(0.18, 0.48, 0.95) * (0.45 + 0.75 * step(0.45, pat));     // Blue channel = Metalness
        }

        // Crisp dark atlas UV gutter dividers between trim strips
        float gutY = smoothstep(0.012, 0.004, abs(p.y - 0.75)) +
                     smoothstep(0.012, 0.004, abs(p.y - 0.51)) +
                     smoothstep(0.012, 0.004, abs(p.y - 0.265));
        col = mix(col, vec3(0.02, 0.025, 0.03), clamp(gutY, 0.0, 1.0));
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // ------------------------------------------------------------------
    // CHAPTER 13: MODDING, UGC & SAFE EXTENSIBILITY (Terms 49–52)
    // ------------------------------------------------------------------
    // 49. Data-Driven Configs & Load-Order Overrides (Layered glowing manifest stack)
    term_49_data_driven: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.025, 0.042, 0.058), vec3(0.06, 0.11, 0.14), smoothstep(-0.5, 0.5, p.y));

        // Isometric stacked config layers (Base Game -> Mod A -> Mod B Override -> Final Resolved State)
        for (int i = 0; i < 4; i++) {
          float fi = float(i);
          float yOff = -0.24 + fi * 0.16;
          vec2 q = p - vec2(0.0, yOff);
          // Isometric diamond slab projection
          vec2 iso = vec2(q.x * 1.15 + q.y * 2.1, -q.x * 1.15 + q.y * 2.1);
          vec2 d = abs(iso) - vec2(0.32, 0.32);
          float slab = max(d.x, d.y);
          float border = smoothstep(0.022, 0.0, abs(slab));
          float fill = smoothstep(0.012, -0.012, slab);

          vec3 layerTint = (i == 0) ? vec3(0.18, 0.34, 0.44)
                         : (i == 1) ? vec3(0.16, 0.62, 0.52)
                         : (i == 2) ? vec3(0.95, 0.68, 0.22)
                                    : vec3(0.45, 0.92, 0.72);

          // Structured JSON key/value grid lines etched onto each slab
          float grid = smoothstep(0.05, 0.0, abs(fract(iso.x * 8.0) - 0.5)) * 0.28 +
                       smoothstep(0.05, 0.0, abs(fract(iso.y * 8.0) - 0.5)) * 0.28;
          // Highlight patched keys on upper override layers
          float patchCell = smoothstep(0.58, 0.72, hash12(floor(iso * 5.0) + fi * 13.7));
          vec3 slabCol = mix(layerTint * 0.26, layerTint * 0.85, grid + patchCell * 0.55);

          // Drop shadow under slab
          vec2 isoSh = vec2((q.x) * 1.15 + (q.y + 0.04) * 2.1, -(q.x) * 1.15 + (q.y + 0.04) * 2.1);
          float sh = smoothstep(0.06, -0.02, max(abs(isoSh.x) - 0.32, abs(isoSh.y) - 0.32));
          col *= (1.0 - sh * 0.45);

          col = mix(col, slabCol, fill * 0.88);
          col += layerTint * border * 1.15;
        }

        // Vertical golden load-order resolution beam connecting all 4 layers
        float beam = exp(-abs(p.x) * 42.0) * smoothstep(-0.38, 0.38, p.y);
        col += vec3(0.95, 0.78, 0.32) * beam * 0.42;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 50. Runtime Asset Injection & Hot-Swapping (3D wireframe-to-textured swap orb)
    term_50_asset_injection: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 ro = vec3(0.0, 0.45, 2.35);
        vec3 rd = normalize(vec3(p.x, p.y - 0.14, -1.55));
        vec3 col = mix(vec3(0.03, 0.04, 0.06), vec3(0.08, 0.12, 0.17), smoothstep(-0.4, 0.5, p.y));

        vec3 spC = vec3(0.0, 0.12, 0.0);
        float spR = 0.56;
        vec3 oc = ro - spC;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - spR * spR;
        float h = b * b - c;

        // Ground grid
        float tP = (rd.y < -0.001) ? ((-0.46 - ro.y) / rd.y) : 1e5;
        if (tP > 0.0 && tP < 12.0) {
          vec3 fp = ro + rd * tP;
          float g = smoothstep(0.035, 0.0, abs(fract(fp.x * 2.5) - 0.5)) +
                    smoothstep(0.035, 0.0, abs(fract(fp.z * 2.5) - 0.5));
          col += vec3(0.14, 0.42, 0.48) * g * exp(-length(fp.xz) * 0.45) * 0.38;
        }

        if (h > 0.0) {
          float tS = -b - sqrt(h);
          vec3 pos = ro + rd * tS;
          vec3 n = normalize(pos - spC);
          vec3 l = normalize(vec3(0.65, 0.85, 0.55));
          float diff = max(dot(n, l), 0.0);
          float fres = pow(1.0 - max(dot(n, -rd), 0.0), 3.2);

          // Left half: base greybox wireframe mesh | Right half: hot-swapped modded gold-emerald PBR asset!
          float scan = pos.x + 0.06 * sin(pos.y * 10.0);
          float swapMask = smoothstep(-0.02, 0.02, scan);

          // Base wireframe UV mesh
          float lon = atan(n.z, n.x) * 4.0;
          float lat = asin(n.y) * 6.0;
          float wire = smoothstep(0.08, 0.01, abs(fract(lon) - 0.5)) +
                       smoothstep(0.08, 0.01, abs(fract(lat) - 0.5));
          vec3 baseMesh = vec3(0.14, 0.18, 0.22) * (0.25 + diff * 0.85) + vec3(0.32, 0.82, 0.96) * wire * 0.55;

          // Hot-swapped detailed PBR modded asset (brushed emerald/gold trim)
          float pat = fbm(vec2(lon, lat) * 1.4);
          vec3 modMat = mix(vec3(0.10, 0.46, 0.34), vec3(0.95, 0.72, 0.24), smoothstep(0.45, 0.65, pat));
          float spec = pow(max(dot(reflect(-l, n), -rd), 0.0), 42.0);
          vec3 modMesh = modMat * (0.22 + diff * 1.15) + vec3(1.4, 1.25, 0.9) * spec + vec3(0.35, 0.95, 0.75) * fres * 0.75;

          col = mix(baseMesh, modMesh, swapMask);
          // Hot-swap luminous plasma scan seam!
          float seam = exp(-abs(scan) * 42.0);
          col += vec3(0.45, 1.85, 1.55) * seam * 1.35;
        }
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 51. Sandboxed Mod Scripting & Safe Hook APIs (Protected hexagonal vault barrier)
    term_51_mod_sandbox: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 col = mix(vec3(0.02, 0.04, 0.045), vec3(0.04, 0.09, 0.085), smoothstep(-0.5, 0.5, p.y));

        // Subtle outer danger zone (OS / Filesystem / Network blocked outside the sandbox!)
        float r = length(p);
        float hexAngle = atan(p.y, p.x);
        float hexDist = max(abs(p.x) * 0.866025 + abs(p.y) * 0.5, abs(p.y));

        // Red blocked perimeter ticks outside the sandbox shield
        float outerRing = smoothstep(0.02, 0.0, abs(hexDist - 0.36));
        float dangerRays = smoothstep(0.88, 0.98, sin(hexAngle * 12.0)) * smoothstep(0.37, 0.52, hexDist) * exp(-hexDist * 2.2);
        col += vec3(1.1, 0.24, 0.20) * dangerRays * 0.55;

        // Luminous emerald/gold hexagonal sandbox containment barrier
        float shield = exp(-abs(hexDist - 0.29) * 38.0);
        float shieldFill = smoothstep(0.295, 0.27, hexDist);
        col = mix(col, vec3(0.05, 0.16, 0.13), shieldFill * 0.85);
        col += vec3(0.28, 0.96, 0.68) * shield * 1.55;
        col += vec3(0.95, 0.78, 0.32) * outerRing * 0.45;

        // Inner whitelisted Event Hook core nodes (onInit / onTick / onHit)
        for (int i = 0; i < 3; i++) {
          float ang = float(i) * 2.09439 + 0.5236;
          vec2 np = vec2(cos(ang), sin(ang)) * 0.125;
          float nd = length(p - np);
          col += vec3(0.95, 0.82, 0.36) * smoothstep(0.036, 0.022, nd) * 1.3;
          col += vec3(0.35, 1.0, 0.75) * exp(-nd * 26.0) * 0.55;
        }
        // Central trusted engine bus
        col += vec3(0.42, 0.98, 0.82) * exp(-r * 22.0) * 1.1;
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `,

    // 52. Workshop Packaging, Mod Kits & Cryptographic Verification (Sealed golden-teal vault crate)
    term_52_workshop_pack: `
      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
        vec3 ro = vec3(1.55, 1.25, 1.85);
        vec3 ta = vec3(0.0, 0.02, 0.0);
        vec3 ww = normalize(ta - ro);
        vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
        vec3 vv = cross(uu, ww);
        vec3 rd = normalize(p.x * uu + p.y * vv + 1.75 * ww);

        vec3 col = mix(vec3(0.03, 0.045, 0.05), vec3(0.08, 0.13, 0.12), smoothstep(-0.4, 0.5, p.y));

        // Raymarch beveled modular Workshop package cube + glowing SHA-256 verification ring
        float t = 0.0;
        bool hit = false;
        vec3 pos = ro;
        for (int i = 0; i < 64; i++) {
          pos = ro + rd * t;
          float dBox = sdRoundBox(pos, vec3(0.46, 0.46, 0.46), 0.05);
          if (dBox < 0.0015) { hit = true; break; }
          t += dBox;
          if (t > 8.0) break;
        }

        if (hit) {
          vec2 e = vec2(0.002, 0.0);
          vec3 n = normalize(vec3(
            sdRoundBox(pos + e.xyy, vec3(0.46), 0.05) - sdRoundBox(pos - e.xyy, vec3(0.46), 0.05),
            sdRoundBox(pos + e.yxy, vec3(0.46), 0.05) - sdRoundBox(pos - e.yxy, vec3(0.46), 0.05),
            sdRoundBox(pos + e.yyx, vec3(0.46), 0.05) - sdRoundBox(pos - e.yyx, vec3(0.46), 0.05)
          ));
          vec3 l = normalize(vec3(0.6, 0.9, 0.5));
          float diff = max(dot(n, l), 0.0);
          float fres = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);

          // Panel seams + golden seal bands wrapping the mod crate
          float bandX = smoothstep(0.075, 0.055, abs(pos.x));
          float bandY = smoothstep(0.075, 0.055, abs(pos.y));
          float band = max(bandX, bandY);
          vec3 crateBase = vec3(0.09, 0.22, 0.17) * (0.3 + diff * 1.05);
          vec3 goldBand = vec3(0.92, 0.68, 0.24) * (0.35 + diff * 1.2);
          col = mix(crateBase, goldBand, band * 0.9);
          // Verified teal checksum glyph glow at face centers
          float glyph = exp(-length(pos.xy) * 9.0) + exp(-length(pos.yz) * 9.0) + exp(-length(pos.xz) * 9.0);
          col += vec3(0.32, 0.96, 0.78) * glyph * 0.65 + vec3(0.85, 0.95, 0.88) * fres * 0.35;
        }

        // Orbiting verified checksum ring halo behind crate
        float ring = exp(-abs(length(p * vec2(1.0, 1.35)) - 0.36) * 48.0);
        col += vec3(0.34, 0.92, 0.72) * ring * (hit ? 0.18 : 0.65);
        gl_FragColor = vec4(finish(col, uv), 1.0);
      }
    `
  };

  // Shared Offscreen WebGL Renderer (zero WebGL context exhaustion!)
  const cache = new Map();
  let glCanvas = null;
  let gl = null;
  let quadBuf = null;

  function initGL(w, h) {
    if (!glCanvas) {
      glCanvas = document.createElement("canvas");
      gl = glCanvas.getContext("webgl", { preserveDrawingBuffer: true, antialias: true });
      if (!gl) return null;
      quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    }
    glCanvas.width = w;
    glCanvas.height = h;
    gl.viewport(0, 0, w, h);
    return gl;
  }

  function compileShader(glCtx, type, src) {
    const sh = glCtx.createShader(type);
    glCtx.shaderSource(sh, src);
    glCtx.compileShader(sh);
    if (!glCtx.getShaderParameter(sh, glCtx.COMPILE_STATUS)) {
      console.error("Shader compile error:", glCtx.getShaderInfoLog(sh));
      glCtx.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function renderGLSL(visualId, w, h) {
    const key = `${visualId}_${w}x${h}`;
    if (cache.has(key)) return cache.get(key);
    const body = SHADERS[visualId];
    if (!body) return null;

    const ctx = initGL(w, h);
    if (!ctx) return null;

    const vs = compileShader(ctx, ctx.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(ctx, ctx.FRAGMENT_SHADER, COMMON_GLSL + body);
    if (!vs || !fs) {
      if (vs) ctx.deleteShader(vs);
      if (fs) ctx.deleteShader(fs);
      return null;
    }

    const prog = ctx.createProgram();
    ctx.attachShader(prog, vs);
    ctx.attachShader(prog, fs);
    ctx.linkProgram(prog);
    if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
      console.error("Program link error:", ctx.getProgramInfoLog(prog));
      ctx.deleteProgram(prog);
      ctx.deleteShader(vs);
      ctx.deleteShader(fs);
      return null;
    }

    ctx.useProgram(prog);
    ctx.bindBuffer(ctx.ARRAY_BUFFER, quadBuf);
    const loc = ctx.getAttribLocation(prog, "aPos");
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
    ctx.uniform2f(ctx.getUniformLocation(prog, "uRes"), w, h);
    ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);

    const url = glCanvas.toDataURL("image/jpeg", 0.93);
    ctx.deleteProgram(prog);
    ctx.deleteShader(vs);
    ctx.deleteShader(fs);
    cache.set(key, url);
    return url;
  }

  // Optical Comparison 01 Compositor (works cleanly on both file:// and http:// with zero tainting!)
  // Builds Step 02 (Rim boost), Step 03 (Wet Reflective Floor), and Step 04 (+ Shallow f/1.4 Bokeh)
  // directly from our real Nano Banana vintage coupe photo!
  function drawComparison01Composite(canvas, img, mode) {
    const W = 960;
    const H = 720;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    // 1. Background layer (optionally blurred for Step 04 Shallow Bokeh!)
    if (mode === "comp01_04_bokeh") {
      // Softly blur background tiles & lamps
      ctx.save();
      ctx.filter = "blur(9px) brightness(0.86) contrast(1.06)";
      ctx.drawImage(img, -18, -14, W + 36, H + 28);
      ctx.restore();

      // Add large creamy f/1.4 golden circular bokeh orbs where the warm workshop lights sit!
      const orbs = [
        { x: 0.66, y: 0.31, r: 44, a: 0.72 },
        { x: 0.755, y: 0.34, r: 52, a: 0.76 },
        { x: 0.895, y: 0.335, r: 46, a: 0.70 },
        { x: 0.56, y: 0.23, r: 34, a: 0.28 },
        { x: 0.83, y: 0.25, r: 38, a: 0.32 },
        { x: 0.44, y: 0.28, r: 30, a: 0.22 },
        { x: 0.14, y: 0.34, r: 36, a: 0.18 },
        { x: 0.94, y: 0.22, r: 32, a: 0.24 }
      ];
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      orbs.forEach((o) => {
        const cx = o.x * W;
        const cy = o.y * H;
        const g = ctx.createRadialGradient(cx, cy, o.r * 0.15, cx, cy, o.r);
        g.addColorStop(0.0, `rgba(255, 224, 150, ${o.a * 0.72})`);
        g.addColorStop(0.76, `rgba(255, 182, 76, ${o.a * 0.86})`);
        g.addColorStop(0.92, `rgba(255, 198, 102, ${o.a * 0.95})`);
        g.addColorStop(1.0, "rgba(255, 165, 50, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, o.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Composite the tack-sharp coupe + foreground floor cleanly back over the bokeh backdrop!
      ctx.save();
      ctx.beginPath();
      // Contoured car silhouette + lower foreground floor mask
      ctx.moveTo(0, H);
      ctx.lineTo(0, H * 0.69);
      ctx.lineTo(W * 0.17, H * 0.66);
      ctx.quadraticCurveTo(W * 0.17, H * 0.52, W * 0.25, H * 0.50);
      ctx.lineTo(W * 0.40, H * 0.475);
      ctx.quadraticCurveTo(W * 0.46, H * 0.37, W * 0.58, H * 0.365);
      ctx.quadraticCurveTo(W * 0.72, H * 0.365, W * 0.79, H * 0.49);
      ctx.quadraticCurveTo(W * 0.86, H * 0.52, W * 0.855, H * 0.62);
      ctx.lineTo(W, H * 0.67);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img, 0, 0, W, H);
      ctx.restore();
    } else {
      ctx.drawImage(img, 0, 0, W, H);
    }

    // 2. Crisp Golden-White Rim Light along roofline, hood & upper contour (Steps 02, 03, 04)
    if (mode === "comp01_02_rim" || mode === "comp01_03_wet" || mode === "comp01_04_bokeh") {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      // Soft atmospheric backlight aura behind roof & rear glass
      const aura = ctx.createRadialGradient(W * 0.59, H * 0.38, 12, W * 0.59, H * 0.38, W * 0.24);
      aura.addColorStop(0, "rgba(255, 232, 175, 0.34)");
      aura.addColorStop(0.55, "rgba(255, 198, 115, 0.14)");
      aura.addColorStop(1, "rgba(255, 175, 80, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H * 0.7);

      // Razor-crisp bright rim highlight stroke tracing roof, A-pillar, rear slope, and fender crest
      const drawRimPath = () => {
        ctx.beginPath();
        ctx.moveTo(W * 0.195, H * 0.535);
        ctx.quadraticCurveTo(W * 0.27, H * 0.492, W * 0.415, H * 0.482);
        ctx.lineTo(W * 0.478, H * 0.388);
        ctx.quadraticCurveTo(W * 0.585, H * 0.362, W * 0.695, H * 0.398);
        ctx.quadraticCurveTo(W * 0.768, H * 0.455, W * 0.835, H * 0.532);
      };
      ctx.lineCap = "round";
      ctx.filter = "blur(6px)";
      ctx.strokeStyle = "rgba(255, 220, 140, 0.75)";
      ctx.lineWidth = 10;
      drawRimPath();
      ctx.stroke();

      ctx.filter = "blur(1.5px)";
      ctx.strokeStyle = "rgba(255, 248, 224, 0.92)";
      ctx.lineWidth = 3.2;
      drawRimPath();
      ctx.stroke();
      ctx.restore();
    }

    // 3. Rain-Slicked Wet Reflective Floor + Inverted Yellow Coupe & Lamp Reflections (Steps 03 & 04)
    if (mode === "comp01_03_wet" || mode === "comp01_04_bokeh") {
      const floorY = Math.round(H * 0.735);
      // Darken wet concrete pores for authentic high-contrast rain-slicked slate
      ctx.save();
      const darkGrad = ctx.createLinearGradient(0, floorY - 36, 0, H);
      darkGrad.addColorStop(0, "rgba(10, 13, 18, 0.0)");
      darkGrad.addColorStop(0.24, "rgba(10, 14, 19, 0.58)");
      darkGrad.addColorStop(1, "rgba(6, 9, 13, 0.78)");
      ctx.fillStyle = darkGrad;
      ctx.fillRect(0, floorY - 36, W, H - floorY + 36);
      ctx.restore();

      // Vertically flipped glossy reflection of the yellow coupe + warm workshop lights!
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, floorY - 12, W, H - floorY + 12);
      ctx.clip();

      // Render flipped reflection in rippled horizontal micro-bands for realistic wet water sheen
      const bands = 54;
      const bandH = (H - (floorY - 12)) / bands;
      for (let i = 0; i < bands; i++) {
        const dy = floorY - 12 + i * bandH;
        const frac = i / bands;
        const sy = Math.max(0, floorY - 12 - i * bandH * 1.05);
        const rippleX = Math.sin(i * 1.15) * (1.8 + frac * 5.2);
        ctx.globalAlpha = 0.56 * (1.0 - frac * 0.52);
        ctx.globalCompositeOperation = "lighter";
        ctx.drawImage(
          img,
          0,
          sy,
          img.naturalWidth,
          Math.max(4, (bandH * 1.15 * img.naturalHeight) / H),
          rippleX,
          dy,
          W,
          bandH + 1.5
        );
      }

      // Vertical glowing golden lamp reflection streaks on wet puddles
      ctx.globalCompositeOperation = "screen";
      const streaks = [
        { x: 0.66, w: 32, a: 0.42 },
        { x: 0.755, w: 38, a: 0.48 },
        { x: 0.895, w: 30, a: 0.38 },
        { x: 0.36, w: 72, a: 0.22 }
      ];
      streaks.forEach((s) => {
        const gx = ctx.createLinearGradient(0, floorY, 0, H);
        gx.addColorStop(0, `rgba(255, 196, 92, ${s.a})`);
        gx.addColorStop(0.55, `rgba(255, 172, 68, ${s.a * 0.55})`);
        gx.addColorStop(1, "rgba(255, 150, 50, 0)");
        ctx.fillStyle = gx;
        ctx.filter = "blur(8px)";
        ctx.fillRect(s.x * W - s.w * 0.5, floorY, s.w, H - floorY);
      });
      ctx.restore();

      // Re-anchor crisp dark contact shadow right under the tires so car never floats!
      ctx.save();
      ctx.filter = "blur(10px)";
      ctx.fillStyle = "rgba(4, 5, 7, 0.82)";
      ctx.beginPath();
      ctx.ellipse(W * 0.51, H * 0.745, W * 0.32, H * 0.036, -0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  let customPhotoSetPromise = null;
  function getCustomPhotoSet() {
    if (customPhotoSetPromise) return customPhotoSetPromise;
    if (!window.location.protocol.startsWith("http")) {
      customPhotoSetPromise = Promise.resolve(new Set());
      return customPhotoSetPromise;
    }
    const host = window.location.hostname;
    const isLocalServer = host === "localhost" || host === "127.0.0.1";
    const manifestUrl = isLocalServer ? "/api/custom-photos" : "images/manifest.json";
    customPhotoSetPromise = fetch(manifestUrl)
      .then((r) => (r.ok ? r.json() : { files: [] }))
      .then((d) => new Set((d && d.files) || []))
      .catch(() => new Set());
    return customPhotoSetPromise;
  }

  let lazyObserver = null;
  const pendingQueue = new Set();
  let queueScheduled = false;
  let compBaseImgPromise = null;

  function getCompBaseImage() {
    if (compBaseImgPromise) return compBaseImgPromise;
    compBaseImgPromise = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = "images/comp01_02_rim.jpg";
    });
    return compBaseImgPromise;
  }

  function renderShaderElement(imgEl) {
    if (!imgEl || imgEl.dataset.ready === "true" || !document.contains(imgEl)) return;
    const id = imgEl.getAttribute("data-shader-id");
    const w = parseInt(imgEl.getAttribute("data-w") || "720", 10);
    const h = parseInt(imgEl.getAttribute("data-h") || "720", 10);
    const url = renderGLSL(id, w, h);
    if (url) {
      imgEl.src = url;
      imgEl.dataset.ready = "true";
    }
  }

  function renderCompositeElement(cv) {
    if (!cv || cv.dataset.ready === "true" || !document.contains(cv)) return Promise.resolve();
    return getCompBaseImage().then((baseImg) => {
      if (!baseImg || cv.dataset.ready === "true" || !document.contains(cv)) return;
      const mode = cv.getAttribute("data-composite-id");
      drawComparison01Composite(cv, baseImg, mode);
      cv.dataset.ready = "true";
    });
  }

  function scheduleQueueDrain() {
    if (queueScheduled) return;
    queueScheduled = true;
    const step = () => {
      queueScheduled = false;
      const iter = pendingQueue.values().next();
      if (iter.done) return;
      const el = iter.value;
      pendingQueue.delete(el);
      if (el.tagName === "CANVAS" && el.hasAttribute("data-composite-id")) {
        renderCompositeElement(el);
      } else {
        renderShaderElement(el);
      }
      if (pendingQueue.size > 0) scheduleQueueDrain();
    };
    window.requestAnimationFrame(step);
  }

  function enqueueElement(el) {
    if (!el || el.dataset.ready === "true") return;
    pendingQueue.add(el);
    scheduleQueueDrain();
  }

  window.VISUAL_STUDIO = {
    registerShaders(extraMap) {
      if (!extraMap || typeof extraMap !== "object") return;
      Object.keys(extraMap).forEach((k) => {
        SHADERS[k] = extraMap[k];
      });
    },
    hasShader(id) {
      return Boolean(SHADERS[id]);
    },
    isComposite(id) {
      return id === "comp01_02_rim" || id === "comp01_03_wet" || id === "comp01_04_bokeh";
    },
    renderSingleShader(id, w, h) {
      return renderGLSL(id, w, h);
    },
    renderCompositeOnCanvas(cv, mode) {
      getCompBaseImage().then((baseImg) => {
        if (!baseImg) return;
        drawComparison01Composite(cv, baseImg, mode);
        cv.dataset.ready = "true";
      });
    },
    renderAll() {
      if (lazyObserver) {
        lazyObserver.disconnect();
        lazyObserver = null;
      }
      pendingQueue.clear();

      // Always render the above-the-fold cover hero immediately so the cover appears crisp right away
      const coverImg = document.getElementById("cover-hero-img");
      if (coverImg && coverImg.hasAttribute("data-shader-id") && coverImg.dataset.ready !== "true") {
        renderShaderElement(coverImg);
      }

      const supportsIO = typeof window.IntersectionObserver === "function";
      if (supportsIO) {
        lazyObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                lazyObserver.unobserve(entry.target);
                enqueueElement(entry.target);
              }
            });
          },
          { rootMargin: "450px 0px" }
        );
      }

      const shaderImgs = Array.from(document.querySelectorAll("img[data-shader-id]")).filter(
        (el) => el.dataset.ready !== "true"
      );
      const composites = Array.from(document.querySelectorAll("canvas[data-composite-id]")).filter(
        (el) => el.dataset.ready !== "true"
      );

      // Query manifest ONCE: AI example plates skip WebGL completely; shader plates render lazily on scroll
      getCustomPhotoSet().then((fileSet) => {
        shaderImgs.forEach((imgEl) => {
          if (!document.contains(imgEl) || imgEl.dataset.ready === "true") return;
          const id = imgEl.getAttribute("data-shader-id");
          const candidate = fileSet.size > 0
            ? [`${id}.jpg`, `${id}.png`, `${id}.webp`].find((f) => fileSet.has(f))
            : null;
          if (candidate) {
            imgEl.loading = imgEl.id === "cover-hero-img" ? "eager" : "lazy";
            imgEl.src = `images/${candidate}`;
            imgEl.dataset.ready = "true";
            const badge = imgEl.parentElement && imgEl.parentElement.querySelector(".media-origin-badge");
            if (badge) badge.textContent = "AI Example";
          } else if (lazyObserver) {
            lazyObserver.observe(imgEl);
          } else {
            enqueueElement(imgEl);
          }
        });

        composites.forEach((cv) => {
          if (!document.contains(cv) || cv.dataset.ready === "true") return;
          if (lazyObserver) {
            lazyObserver.observe(cv);
          } else {
            enqueueElement(cv);
          }
        });
      });
    },
    async ensureAllRendered(onProgress) {
      const fileSet = await getCustomPhotoSet();
      const shaderImgs = Array.from(document.querySelectorAll("img[data-shader-id]")).filter(
        (el) => el.dataset.ready !== "true"
      );
      let done = 0;
      const total = shaderImgs.length;
      for (let i = 0; i < shaderImgs.length; i++) {
        const imgEl = shaderImgs[i];
        const id = imgEl.getAttribute("data-shader-id");
        const candidate = fileSet.size > 0
          ? [`${id}.jpg`, `${id}.png`, `${id}.webp`].find((f) => fileSet.has(f))
          : null;
        if (candidate) {
          imgEl.loading = "eager";
          imgEl.src = `images/${candidate}`;
          imgEl.dataset.ready = "true";
          const badge = imgEl.parentElement && imgEl.parentElement.querySelector(".media-origin-badge");
          if (badge) badge.textContent = "AI Example";
        } else {
          renderShaderElement(imgEl);
        }
        done++;
        if (done % 4 === 0) {
          if (onProgress) onProgress(done, total);
          await new Promise((r) => setTimeout(r, 0));
        }
      }
      const composites = Array.from(document.querySelectorAll("canvas[data-composite-id]")).filter(
        (el) => el.dataset.ready !== "true"
      );
      for (const cv of composites) {
        await renderCompositeElement(cv);
      }
    }
  };
})();
