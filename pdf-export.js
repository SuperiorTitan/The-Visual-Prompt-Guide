// The Prompt Guide: Visuals & Game Dev (Vol. 01) — Zero-Dependency Real PDF 1.4 Editorial Book Exporter
// Builds a real multi-page vector + embedded-JPEG PDF with selectable copy-paste text
// customized to the user's currently selected engine (Roblox, Godot 4, Unreal 5, Unity, Blender, Three.js).
// Works 100% offline AND inside embedded webviews where window.print() is suppressed!

(function () {
  // Sanitize Unicode punctuation cleanly into WinAnsi PDF string bytes
  // Preserves math/code operators (*, *=) cleanly while stripping prose markdown!
  function toWinAnsi(str, stripMarkdown) {
    let s = String(str || "");
    if (stripMarkdown) {
      s = s
        .replace(/`([^`]+)`/g, "$1")
        .replace(/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*/g, "$1")
        .replace(/(^|[\s([{"'—–-])\*([^\s*=](?:[^*]*[^\s*])?)\*(?=$|[\s.,;:!?)\]}"'—–-])/g, "$1$2");
    } else {
      s = s.replace(/`/g, "");
    }
    return s
      .replace(/[éèêë]/g, "e")
      .replace(/[—–]/g, "-")
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/…/g, "...")
      .replace(/→/g, "->")
      .replace(/↔/g, "<->")
      .replace(/×/g, "x")
      .replace(/•|·/g, "-")
      .replace(/°/g, " deg")
      .replace(/±/g, "+/-")
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/≥/g, ">=")
      .replace(/≤/g, "<=")
      .replace(/[^\x20-\x7E\n]/g, " ");
  }

  // Ensure every lazy WebGL plate & <img> (including offscreen plates) is rendered and decoded before PDF capture
  async function preloadAllBookImages(onStatus) {
    if (window.VISUAL_STUDIO && typeof window.VISUAL_STUDIO.ensureAllRendered === "function") {
      await window.VISUAL_STUDIO.ensureAllRendered((done, total) => {
        if (onStatus && total > 0) onStatus(`Rendering diagrams for PDF (${done}/${total})...`);
      });
    }
    const imgs = Array.from(document.querySelectorAll(".comp-media img, .term-photo-wrap img, .cover-hero-frame img"));
    await Promise.all(
      imgs.map((img) => {
        if (img.loading === "lazy") img.loading = "eager";
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((resolve) => {
          const done = () => resolve();
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
          // Force reload if lazy image had not started fetching
          if (!img.naturalWidth && img.getAttribute("src")) {
            const s = img.getAttribute("src");
            img.src = s;
          }
          setTimeout(resolve, 2000);
        });
      })
    );
  }

  function pdfEsc(str, stripMarkdown) {
    return toWinAnsi(str, stripMarkdown)
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }

  // Approximate character width factor for clean text wrapping
  function wrapLines(text, maxWidthPt, fontSize, isMono) {
    const clean = toWinAnsi(text, !isMono).replace(/\r/g, "");
    const charW = fontSize * (isMono ? 0.60 : 0.49);
    const maxChars = Math.max(18, Math.floor(maxWidthPt / charW));
    const out = [];

    clean.split("\n").forEach((para) => {
      const words = para.trim().split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        out.push("");
        return;
      }
      let line = "";
      words.forEach((w) => {
        if (!line) {
          line = w;
        } else if (line.length + 1 + w.length <= maxChars) {
          line += " " + w;
        } else {
          out.push(line);
          line = w;
        }
      });
      if (line) out.push(line);
    });
    return out;
  }

  // Convert any rendered <img> or <canvas> into raw JPEG Uint8Array bytes for PDF /DCTDecode
  function captureElementJPEG(el, targetW, targetH, quality) {
    try {
      const c = document.createElement("canvas");
      c.width = targetW;
      c.height = targetH;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#111417";
      ctx.fillRect(0, 0, targetW, targetH);

      if (el) {
        const sw = el.naturalWidth || el.width || targetW;
        const sh = el.naturalHeight || el.height || targetH;
        if (sw > 0 && sh > 0) {
          // Object-fit cover crop
          const scale = Math.max(targetW / sw, targetH / sh);
          const dw = sw * scale;
          const dh = sh * scale;
          ctx.drawImage(el, (targetW - dw) * 0.5, (targetH - dh) * 0.5, dw, dh);
        }
      }
      const dataUrl = c.toDataURL("image/jpeg", quality || 0.85);
      const b64 = dataUrl.split(",")[1];
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return { bytes, w: targetW, h: targetH };
    } catch (err) {
      console.warn("PDF image capture fallback:", err);
      return null;
    }
  }

  // Minimal Binary PDF 1.4 Writer
  class SimplePDF {
    constructor() {
      this.W = 612; // US Letter width (8.5in * 72pt)
      this.H = 792; // US Letter height (11in * 72pt)
      this.objects = []; // index 0 = obj 1
      this.pages = [];
      this.imageMap = new Map(); // name -> { objNum, w, h }

      // Reserve standard objects: 1=Catalog, 2=Pages, 3..7=Base14 Fonts
      this.addObject(""); // 1: Catalog
      this.addObject(""); // 2: Pages
      // Print editorial font pairing (Times headings + Helvetica body + Courier prompt code)
      this.fonts = {
        serif: this.addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>"),
        serifBold: this.addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>"),
        sans: this.addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),
        sansBold: this.addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),
        mono: this.addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>")
      };
    }

    addObject(content) {
      this.objects.push(content);
      return this.objects.length; // 1-based object number
    }

    addJPEG(name, jpeg) {
      if (!jpeg || !jpeg.bytes) return null;
      const objNum = this.addObject({
        dict: `<< /Type /XObject /Subtype /Image /Width ${jpeg.w} /Height ${jpeg.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.bytes.length} >>`,
        stream: jpeg.bytes
      });
      this.imageMap.set(name, { objNum, w: jpeg.w, h: jpeg.h });
      return name;
    }

    newPage() {
      const page = { ops: [], images: new Set() };
      this.pages.push(page);
      return page;
    }

    // Helpers use top-down Y coordinates (y=0 at top of page) for sanity!
    rect(page, x, yTop, w, h, fillRgb, strokeRgb, lineW) {
      const y = this.H - yTop - h;
      let s = "q ";
      if (fillRgb) s += `${fillRgb[0]} ${fillRgb[1]} ${fillRgb[2]} rg `;
      if (strokeRgb) s += `${strokeRgb[0]} ${strokeRgb[1]} ${strokeRgb[2]} RG ${lineW || 0.7} w `;
      s += `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re `;
      if (fillRgb && strokeRgb) s += "B";
      else if (fillRgb) s += "f";
      else s += "S";
      s += " Q";
      page.ops.push(s);
    }

    line(page, x1, y1Top, x2, y2Top, rgb, w) {
      const y1 = this.H - y1Top;
      const y2 = this.H - y2Top;
      page.ops.push(`q ${rgb[0]} ${rgb[1]} ${rgb[2]} RG ${(w || 0.7).toFixed(2)} w ${x1.toFixed(1)} ${y1.toFixed(1)} m ${x2.toFixed(1)} ${y2.toFixed(1)} l S Q`);
    }

    image(page, name, x, yTop, w, h) {
      if (!this.imageMap.has(name)) return;
      page.images.add(name);
      const y = this.H - yTop - h;
      page.ops.push(`q ${w.toFixed(1)} 0 0 ${h.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} cm /${name} Do Q`);
    }

    text(page, str, x, yTop, size, fontKey, rgb, align, boxW) {
      const fKey = {
        serif: "F1",
        serifBold: "F2",
        sans: "F3",
        sansBold: "F4",
        mono: "F5"
      }[fontKey || "sans"];
      const isMono = fontKey === "mono";
      const safe = pdfEsc(str, !isMono);
      let tx = x;
      if (align === "center" && boxW) {
        const approxW = toWinAnsi(str, !isMono).length * size * (isMono ? 0.6 : 0.47);
        tx = x + Math.max(0, (boxW - approxW) * 0.5);
      } else if (align === "right" && boxW) {
        const approxW = toWinAnsi(str, !isMono).length * size * (isMono ? 0.6 : 0.47);
        tx = x + Math.max(0, boxW - approxW);
      }
      const y = this.H - yTop - size * 0.82;
      const c = rgb || [0.1, 0.11, 0.1];
      page.ops.push(`BT /${fKey} ${size.toFixed(1)} Tf ${c[0]} ${c[1]} ${c[2]} rg 1 0 0 1 ${tx.toFixed(1)} ${y.toFixed(1)} Tm (${safe}) Tj ET`);
    }

    textBlock(page, str, x, yTop, maxW, size, leading, fontKey, rgb, maxLines) {
      const lines = wrapLines(str, maxW, size, fontKey === "mono");
      const capped = maxLines ? lines.slice(0, maxLines) : lines;
      if (maxLines && lines.length > maxLines && capped.length > 0) {
        capped[capped.length - 1] = capped[capped.length - 1].replace(/.{0,3}$/, "...");
      }
      let curY = yTop;
      capped.forEach((ln) => {
        if (ln) this.text(page, ln, x, curY, size, fontKey, rgb);
        curY += leading;
      });
      return curY;
    }

    buildBlob() {
      const pageObjNums = [];
      this.pages.forEach((p) => {
        const streamStr = p.ops.join("\n");
        const streamBytes = new TextEncoder().encode(streamStr);
        const contentObjNum = this.addObject({
          dict: `<< /Length ${streamBytes.length} >>`,
          stream: streamBytes
        });
        let xObjStr = "";
        if (p.images.size > 0) {
          const entries = Array.from(p.images)
            .map((nm) => `/${nm} ${this.imageMap.get(nm).objNum} 0 R`)
            .join(" ");
          xObjStr = `/XObject << ${entries} >>`;
        }
        const fontDict = `/Font << /F1 ${this.fonts.serif} 0 R /F2 ${this.fonts.serifBold} 0 R /F3 ${this.fonts.sans} 0 R /F4 ${this.fonts.sansBold} 0 R /F5 ${this.fonts.mono} 0 R >>`;
        const pageObjNum = this.addObject(
          `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${this.W} ${this.H}] /Resources << ${fontDict} ${xObjStr} >> /Contents ${contentObjNum} 0 R >>`
        );
        pageObjNums.push(pageObjNum);
      });

      this.objects[0] = `<< /Type /Catalog /Pages 2 0 R >>`;
      this.objects[1] = `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pageObjNums.length} >>`;

      // Assemble exact byte chunks with precise xref offsets
      const enc = new TextEncoder();
      const chunks = [];
      let offset = 0;
      const pushStr = (s) => {
        const b = enc.encode(s);
        chunks.push(b);
        offset += b.length;
      };
      const pushBytes = (b) => {
        chunks.push(b);
        offset += b.length;
      };

      pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
      const offsets = [0];
      for (let i = 0; i < this.objects.length; i++) {
        offsets.push(offset);
        const obj = this.objects[i];
        pushStr(`${i + 1} 0 obj\n`);
        if (typeof obj === "string") {
          pushStr(obj + "\nendobj\n");
        } else {
          pushStr(obj.dict + "\nstream\n");
          pushBytes(obj.stream);
          pushStr("\nendstream\nendobj\n");
        }
      }

      const xrefPos = offset;
      pushStr(`xref\n0 ${this.objects.length + 1}\n`);
      pushStr("0000000000 65535 f \n");
      for (let i = 1; i <= this.objects.length; i++) {
        pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
      }
      pushStr(`trailer\n<< /Size ${this.objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
      return new Blob(chunks, { type: "application/pdf" });
    }
  }

  // Palette RGB tuples [0..1]
  const C = {
    forest: [0.078, 0.212, 0.153],
    forestMid: [0.114, 0.302, 0.220],
    forestTint: [0.933, 0.957, 0.941],
    gold: [0.659, 0.420, 0.094],
    goldTint: [0.984, 0.961, 0.914],
    ink: [0.09, 0.102, 0.094],
    muted: [0.33, 0.36, 0.34],
    soft: [0.50, 0.53, 0.51],
    rule: [0.85, 0.83, 0.78],
    codeBg: [0.955, 0.945, 0.92],
    white: [1, 1, 1],
    cream: [0.94, 0.95, 0.93]
  };

  function addFooter(pdf, page, pageNum, totalLabel, engineName) {
    pdf.line(page, 42, 756, 570, 756, C.rule, 0.6);
    pdf.text(page, "THE PROMPT GUIDE: VISUALS & GAME DEV  -  " + engineName.toUpperCase() + " EDITION", 42, 763, 7.5, "sansBold", C.soft);
    pdf.text(page, `Page ${pageNum}${totalLabel ? "  |  " + totalLabel : ""}`, 380, 763, 7.5, "sans", C.soft, "right", 190);
  }

  async function generateBookPDF(engineId, onStatus) {
    await preloadAllBookImages(onStatus);
    const DATA = window.GUIDE_DATA;
    const eng = DATA.engines.find((e) => e.id === engineId) || DATA.engines[0];
    const pdf = new SimplePDF();

    // Helper to look up engine-specific prompt
    const getEngPrompt = (key, fallback) => {
      const m = window.ENGINE_PROMPTS && window.ENGINE_PROMPTS[key];
      return (m && m[eng.id]) || fallback || "";
    };

    // ------------------------------------------------------------------
    // PAGE 1: DEEP FOREST GREEN EDITORIAL COVER
    // ------------------------------------------------------------------
    const cover = pdf.newPage();
    pdf.rect(cover, 0, 0, pdf.W, pdf.H, C.forest);
    pdf.rect(cover, 24, 24, pdf.W - 48, pdf.H - 48, null, [0.22, 0.38, 0.30], 0.9);

    const chCount = DATA.chapters.length;
    const termCount = DATA.terms.length;
    pdf.text(cover, `VOL. 01  -  THE PROMPT GUIDE SERIES  -  6-ENGINE + MP & MODDING EDITION`, 42, 68, 9, "sansBold", [0.72, 0.84, 0.77], "center", 528);
    pdf.text(cover, "The Prompt Guide: Visuals & Game Dev", 42, 92, 26, "serifBold", C.white, "center", 528);

    // Embed Cover Hero canvas
    const coverEl = document.querySelector(".cover-hero-frame canvas, .cover-hero-frame img");
    const coverJpg = captureElementJPEG(coverEl, 720, 540, 0.88);
    if (coverJpg) {
      pdf.addJPEG("ImCover", coverJpg);
      pdf.rect(cover, 64, 154, 484, 364, [0.05, 0.06, 0.07], [0.35, 0.50, 0.42], 1.2);
      pdf.image(cover, "ImCover", 66, 156, 480, 360);
    }

    pdf.text(cover, `${termCount} game-dev, visual & multiplayer prompts across 6 engines.`, 42, 542, 14.2, "serif", C.cream, "center", 528);
    pdf.textBlock(
      cover,
      "A practical reference for visuals, game feel, clean architecture, multiplayer modes, and safe modding. Pick your engine and copy prompts mapped to real properties and APIs.",
      86,
      574,
      440,
      10.5,
      15.0,
      "serif",
      [0.78, 0.86, 0.81]
    );

    // Selected Engine Edition Pill
    pdf.rect(cover, 146, 636, 320, 30, [0.95, 0.94, 0.90]);
    pdf.text(cover, `ENGINE EDITION:  ${eng.name.toUpperCase()} (${eng.lang})`, 146, 646, 9.5, "sansBold", C.forest, "center", 320);

    pdf.line(cover, 72, 706, 540, 706, [0.22, 0.38, 0.30], 0.7);
    pdf.text(cover, `5 ACTS   -   ${chCount} CHAPTERS   -   ${termCount} ILLUSTRATED TERMS   -   MP & SAFE MODDING`, 42, 718, 8, "sansBold", [0.68, 0.81, 0.74], "center", 528);
    pdf.text(cover, "Example photos are AI-generated examples; diagrams are procedural WebGL shaders.  |  CC BY-NC-ND 4.0 & MIT", 42, 736, 7.2, "sans", [0.58, 0.73, 0.65], "center", 528);

    // ------------------------------------------------------------------
    // PAGE 2: TABLE OF CONTENTS & 5-PART FORMULA (2-Column 20-Chapter Fit)
    // ------------------------------------------------------------------
    let pageNum = 2;
    const troubleList = DATA.troubleshooting || [];
    const troublePages = Math.max(1, Math.ceil(troubleList.length / 5));
    const firstChapterPage = 3 + troublePages + DATA.comparisons.length;

    // Precompute exact cumulative start pages for every chapter (2 terms per page)
    const chapterStartPages = [];
    let runningPage = firstChapterPage;
    DATA.chapters.forEach((ch) => {
      chapterStartPages.push(runningPage);
      const count = DATA.terms.filter((t) => t.chapterId === ch.id).length;
      runningPage += Math.max(1, Math.ceil(count / 2));
    });

    const toc = pdf.newPage();
    pdf.text(toc, "NAVIGATION & OVERVIEW", 42, 34, 8, "sansBold", C.forest);
    pdf.text(toc, "Contents", 42, 48, 22, "serifBold", C.ink);
    pdf.line(toc, 42, 76, 570, 76, C.ink, 1.2);

    pdf.text(toc, "5-ACT GAME-DEV PRODUCTION ORDER (ARCHITECTURE -> ASSETS -> IMMERSION -> MULTIPLAYER -> SHIP)", 42, 86, 7.5, "sansBold", C.soft);
    const halfCount = Math.ceil(DATA.chapters.length / 2);
    const colW = 256;
    const colGap = 16;
    const rowStep = 45.5;
    DATA.chapters.forEach((ch, idx) => {
      const colIdx = idx < halfCount ? 0 : 1;
      const rowIdx = idx < halfCount ? idx : idx - halfCount;
      const cx = 42 + colIdx * (colW + colGap);
      const ty = 102 + rowIdx * rowStep;
      const startPage = chapterStartPages[idx];
      const stageShort = ch.stageBadge ? ch.stageBadge.split("·")[0].trim() : "";

      pdf.text(toc, ch.num, cx, ty, 8.2, "mono", C.forest);
      pdf.textBlock(toc, ch.title, cx + 18, ty, colW - 68, 7.8, 9.4, "sansBold", C.ink, 2);
      pdf.text(toc, `p. ${startPage}`, cx + colW - 46, ty, 7.4, "mono", C.forest, "right", 46);
      pdf.text(toc, `${stageShort ? stageShort + " | " : ""}#${ch.range}`, cx + colW - 76, ty + 10.5, 6.4, "mono", C.soft, "right", 76);
      pdf.textBlock(toc, ch.summary, cx + 18, ty + 21, colW - 18, 6.4, 8.2, "sans", C.muted, 2);
      pdf.line(toc, cx, ty + 41.5, cx + colW, ty + 41.5, [0.92, 0.91, 0.88], 0.45);
    });

    // 5-Part Formula Callout Box cleanly anchored below the 2-column TOC (ends at y=724, well above footer y=756)
    const fy = 576;
    pdf.rect(toc, 42, fy, 528, 146, C.forestTint, [0.75, 0.84, 0.79], 0.8);
    pdf.text(toc, "THE 5-PART BEST-RESULTS PROMPT FORMULA", 58, fy + 12, 8.4, "sansBold", C.forest);
    pdf.textBlock(
      toc,
      "Stack every visual, gameplay, or multiplayer prompt in this exact order so details reinforce rather than fight each other:",
      58,
      fy + 26,
      496,
      8.3,
      11.5,
      "sans",
      C.ink
    );
    const steps = [
      "1. Architecture & Loop  -  Lock modular FSM states, core gameplay feel, and server authority first.",
      "2. Subject & Action  -  Lock hero geometry, silhouette, metrics, and camera framing.",
      "3. Light, Materials & Audio  -  Name emitters, bounce light, roughness contrast, and 3D spatial sound.",
      "4. UI, Controls & Modes  -  Specify safe-margin HUDs, unified input, and PvP/Co-Op/PvEvP rules.",
      "5. Polish, 60 FPS & Modding  -  Add ACES/AgX grade, instancing/LODs, and sandboxed mod hooks."
    ];
    let sy = fy + 52;
    steps.forEach((st) => {
      pdf.text(toc, st, 64, sy, 8.1, "sans", C.ink);
      sy += 16;
    });
    addFooter(pdf, toc, pageNum++, "Contents", eng.name);

    // ------------------------------------------------------------------
    // PAGES 3..: "FIX MY VISUALS, GAME FEEL & MODDING" TROUBLESHOOTING MATRIX (5 per page)
    // ------------------------------------------------------------------
    for (let ti = 0; ti < troubleList.length; ti += 5) {
      const trPage = pdf.newPage();
      const slice = troubleList.slice(ti, ti + 5);
      const partSuffix = troublePages > 1 ? ` (${Math.floor(ti / 5) + 1}/${troublePages})` : "";
      pdf.text(trPage, "DIAGNOSTIC CHEAT SHEET", 42, 42, 8, "sansBold", C.gold);
      pdf.text(trPage, `Fix My Visuals, Feel & Modding${partSuffix}`, 42, 56, 21, "serifBold", C.ink);
      pdf.line(trPage, 42, 86, 570, 86, C.ink, 1.2);

      let ry = 102;
      slice.forEach((row) => {
        const boxH = 114;
        pdf.rect(trPage, 42, ry, 528, boxH, C.white, C.rule, 0.6);
        pdf.rect(trPage, 42, ry, 4, boxH, C.gold);
        pdf.text(trPage, "SYMPTOM:  " + row.symptom, 54, ry + 10, 10, "sansBold", C.ink);
        pdf.textBlock(trPage, "FIX: " + row.quickFix, 54, ry + 27, 504, 8.3, 11.2, "sans", C.muted, 2);
        const eFix = (row.engineFix && row.engineFix[eng.id]) || row.imageFix;
        pdf.textBlock(trPage, `${eng.short.toUpperCase()} PROMPT: ` + eFix, 54, ry + 56, 504, 7.6, 10.2, "mono", C.forest, 5);
        ry += boxH + 12;
      });
      addFooter(pdf, trPage, pageNum++, "Troubleshooting", eng.name);
    }

    // ------------------------------------------------------------------
    // PAGES 4-6: 3 SIDE-BY-SIDE COMPARISON SPREADS
    // ------------------------------------------------------------------
    DATA.comparisons.forEach((comp, cIdx) => {
      const cp = pdf.newPage();
      pdf.text(cp, `${comp.num}  /  ${comp.eyebrow}`, 42, 42, 8, "sansBold", C.forest);
      pdf.text(cp, comp.title, 42, 56, 22, "serifBold", C.ink);
      pdf.line(cp, 42, 86, 570, 86, C.ink, 1.2);
      pdf.rect(cp, 42, 94, 528, 28, C.goldTint, [0.85, 0.72, 0.48], 0.6);
      pdf.textBlock(cp, "TL;DR:  " + comp.tldr, 52, 102, 508, 8.5, 11.5, "sansBold", [0.35, 0.23, 0.06], 2);

      const cols = comp.steps.length === 4 ? 2 : 3;
      const gap = 12;
      const cardW = (528 - gap * (cols - 1)) / cols;
      const imgH = cols === 2 ? 126 : 122;
      const cardH = cols === 2 ? 298 : 560;

      comp.steps.forEach((step, sIdx) => {
        const colI = sIdx % cols;
        const rowI = Math.floor(sIdx / cols);
        const cx = 42 + colI * (cardW + gap);
        const cy = 134 + rowI * (cardH + 14);

        pdf.rect(cp, cx, cy, cardW, cardH, C.white, C.rule, 0.7);
        // Locate live DOM image or canvas inside this comparison card
        const domCards = document.querySelectorAll(`#${comp.id} .comp-card`);
        const mediaEl = domCards[sIdx] ? domCards[sIdx].querySelector("canvas, img") : null;
        const jpg = captureElementJPEG(mediaEl, 480, 360, 0.84);
        const imgName = `ImC${cIdx}_${sIdx}`;
        if (jpg) {
          pdf.addJPEG(imgName, jpg);
          pdf.image(cp, imgName, cx + 1, cy + 1, cardW - 2, imgH);
        }

        let ty2 = cy + imgH + 9;
        pdf.text(cp, `${step.stepNum}  ${step.label}`, cx + 10, ty2, 10.5, "serifBold", C.ink);
        ty2 += 14;
        ty2 = pdf.textBlock(cp, step.whatChanged, cx + 10, ty2, cardW - 20, 7.6, 10.0, "sans", C.muted, cols === 2 ? 3 : 6);
        ty2 += 4;
        const pKey = `${comp.id}:${step.stepNum}`;
        const engP = getEngPrompt(pKey, step.gameDevPrompt);
        pdf.rect(cp, cx + 8, ty2, cardW - 16, Math.max(52, cy + cardH - ty2 - 8), C.codeBg, C.rule, 0.5);
        pdf.text(cp, `${eng.short.toUpperCase()} PROMPT`, cx + 14, ty2 + 5, 6.6, "sansBold", C.forest);
        pdf.textBlock(cp, engP, cx + 14, ty2 + 15, cardW - 28, 6.3, 8.5, "mono", C.ink, cols === 2 ? 10 : 18);
      });

      addFooter(pdf, cp, pageNum++, comp.title, eng.name);
    });

    // ------------------------------------------------------------------
    // CHAPTER SPREADS: ALL 20 CHAPTERS / 109 ILLUSTRATED TERM CARDS (2 per page)
    // ------------------------------------------------------------------
    DATA.chapters.forEach((ch) => {
      const chTerms = DATA.terms.filter((t) => t.chapterId === ch.id);
      for (let i = 0; i < chTerms.length; i += 2) {
        const pg = pdf.newPage();
        // Compact chapter header banner on each spread (cleanly bounded within 528pt width)
        const stageShort = ch.stageBadge ? `  |  ${ch.stageBadge.split("·")[0].trim().toUpperCase()}` : "";
        pdf.textBlock(pg, `CHAPTER ${ch.num}  -  ${ch.title.toUpperCase()}${stageShort}`, 42, 30, 528, 8.0, 9.6, "sansBold", C.forest, 1);
        pdf.textBlock(pg, ch.summary, 42, 42, 528, 7.4, 9.4, "sans", C.muted, 2);
        pdf.line(pg, 42, 64, 570, 64, C.forest, 1.2);

        for (let slot = 0; slot < 2; slot++) {
          const term = chTerms[i + slot];
          if (!term) break;
          const topY = 74 + slot * 336;
          const cardH = 322;

          pdf.rect(pg, 42, topY, 528, cardH, C.white, C.rule, 0.7);

          // Left column: Square 164×164 reference photo + GPU Cost badge + Photo Cue
          const domCard = document.getElementById(`term-${term.id}`);
          const mediaEl = domCard ? domCard.querySelector(".term-photo-wrap img, .term-photo-wrap canvas") : null;
          const jpg = captureElementJPEG(mediaEl, 380, 380, 0.84);
          const imName = `ImT${term.num}`;
          if (jpg) {
            pdf.addJPEG(imName, jpg);
            pdf.image(pg, imName, 54, topY + 14, 156, 156);
            pdf.rect(pg, 54, topY + 14, 156, 156, null, C.rule, 0.6);
            const badgeEl = domCard ? domCard.querySelector(".media-origin-badge") : null;
            if (badgeEl && /ai example/i.test(badgeEl.textContent || "")) {
              pdf.rect(pg, 154, topY + 19, 51, 12, [0.08, 0.11, 0.09]);
              pdf.text(pg, "AI EXAMPLE", 154, topY + 22, 5.8, "sansBold", [0.95, 0.96, 0.94], "center", 51);
            }
          }

          pdf.rect(pg, 54, topY + 176, 156, 22, C.codeBg, C.rule, 0.5);
          pdf.textBlock(pg, "COST: " + term.gpuCost, 59, topY + 179, 146, 6.2, 8.2, "mono", C.ink, 2);

          pdf.text(pg, "WHAT TO LOOK FOR", 54, topY + 206, 7, "sansBold", C.forest);
          pdf.textBlock(pg, term.photoCue, 54, topY + 217, 156, 7.4, 9.8, "sans", C.muted, 5);

          pdf.text(pg, "BEST-RESULTS RULE", 54, topY + 272, 7, "sansBold", C.gold);
          pdf.textBlock(pg, term.proTip, 54, topY + 283, 156, 7.2, 9.5, "sans", C.muted, 4);

          // Right column: Eyebrow, Title, TL;DR, In-Depth, Engine Prompt + Image Prompt
          const rx = 224;
          const rw = 334;
          pdf.text(pg, `${term.num}  /  ${term.categoryTag}`, rx, topY + 14, 7.5, "mono", C.forest);
          pdf.textBlock(pg, term.title, rx, topY + 25, rw, 13, 15, "serifBold", C.ink, 2);

          // TL;DR Gold Callout
          pdf.rect(pg, rx, topY + 56, rw, 34, C.goldTint);
          pdf.rect(pg, rx, topY + 56, 3, 34, C.gold);
          pdf.textBlock(pg, "TL;DR: " + term.tldr, rx + 9, topY + 62, rw - 14, 7.8, 10.2, "sansBold", [0.32, 0.21, 0.05], 3);

          // In-Depth Explanation
          const compactInDepth = term.inDepth.replace(/\n\n/g, " ");
          pdf.textBlock(pg, compactInDepth, rx, topY + 97, rw, 7.6, 10.2, "sans", C.ink, 7);

          // Native Engine Prompt Box
          const engP = getEngPrompt(term.id, term.gameDevPrompt);
          pdf.rect(pg, rx, topY + 174, rw, 72, C.codeBg, C.rule, 0.5);
          pdf.text(pg, `${eng.name.toUpperCase()} (${eng.lang}) COPY-PASTE PROMPT`, rx + 7, topY + 180, 6.8, "sansBold", C.forest);
          pdf.textBlock(pg, engP, rx + 7, topY + 191, rw - 14, 6.7, 9.0, "mono", C.ink, 6);

          // Image Prompt Box
          pdf.rect(pg, rx, topY + 252, rw, 58, [0.975, 0.97, 0.955], C.rule, 0.5);
          pdf.text(pg, "IMAGE / CONCEPT ART PROMPT", rx + 7, topY + 258, 6.8, "sansBold", C.gold);
          pdf.textBlock(pg, term.imagePrompt, rx + 7, topY + 269, rw - 14, 6.6, 8.8, "mono", C.muted, 4);
        }

        addFooter(pdf, pg, pageNum++, `Ch ${ch.num}: ${ch.title}`, eng.name);
      }
    });

    const blob = pdf.buildBlob();
    const safeEng = eng.id.replace(/[^a-z0-9]/gi, "");
    const filename = `The-Prompt-Guide-Visuals-${safeEng}.pdf`;
    return { blob, filename, engName: eng.name };
  }

  window.PDF_EXPORTER = {
    async exportCurrent(engineId, onStatus) {
      if (onStatus) onStatus(`Building editorial PDF with all ${window.GUIDE_DATA.terms.length} illustrated terms...`);
      // Yield one frame so status toast paints immediately
      await new Promise((r) => setTimeout(r, 60));

      const { blob, filename, engName } = await generateBookPDF(engineId, onStatus);

      // 1. Save directly to project folder ONLY if running on local serve.ps1
      let savedServerUrl = null;
      const host = window.location.hostname;
      const isLocalServer = window.location.protocol.startsWith("http") && (host === "localhost" || host === "127.0.0.1");
      if (isLocalServer) {
        try {
          const resp = await fetch(`/save-pdf?name=${encodeURIComponent(filename)}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/pdf",
              "X-VPG-Local": "1"
            },
            body: blob
          });
          if (resp.ok) {
            const json = await resp.json();
            savedServerUrl = json.url || `/${filename}`;
          }
        } catch (err) {
          console.warn("Local server save skipped:", err);
        }
      }

      // 2. Trigger standard browser download
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);

      return { filename, engName, savedServerUrl, sizeKB: Math.round(blob.size / 1024) };
    }
  };
})();
