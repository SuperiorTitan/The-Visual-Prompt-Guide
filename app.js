// The Visual Prompt Guide — Interactive Multi-Engine Web Book & Live Prompt Builder

(function () {
  const DATA = window.GUIDE_DATA;
  const STUDIO = window.VISUAL_STUDIO;
  const ENGINES = DATA.engines;

  const STORAGE_GUIDES_KEY = "vpg_saved_guides_v1";
  const STORAGE_DRAFT_KEY = "vpg_draft_v1";
  const STORAGE_STARRED_KEY = "vpg_starred_v1";
  const STORAGE_THEME_KEY = "vpg_theme_v1";

  function applyTheme(theme, persist) {
    const mode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.textContent = mode === "dark" ? "☀" : "☾";
      const label = mode === "dark" ? "Switch to Light mode" : "Switch to Dark mode";
      btn.title = label;
      btn.setAttribute("aria-label", label);
      btn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    }
    if (persist) {
      safeStorageSet(STORAGE_THEME_KEY, mode);
    }
  }

  function safeStorageGet(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  const state = {
    search: "",
    activeChapter: "all",
    globalPromptMode: "gamedev", // 'image' | 'gamedev' | 'try'
    activeEngine: "roblox", // 'roblox' | 'godot' | 'unreal' | 'unity' | 'blender' | 'threejs'
    shortlist: ["chiaroscuro", "volumetric-lighting", "audio-occlusion-reverb", "camera-shake-trauma"],
    builderMode: "gamedev", // 'image' | 'gamedev'
    builderEngine: "roblox",
    builderSubject: "a dimly lit 1990s corporate office horror hallway during a thunderstorm",
    builderNotes: "",
    builderGuardrails: true,
    guideName: "",
    activeGuideId: null,
    savedGuides: [],
    starred: [],
    splitPairs: {
      "comp-01": { left: 0, right: 3, pct: 50 },
      "comp-02": { left: 0, right: 2, pct: 50 },
      "comp-03": { left: 0, right: 2, pct: 50 }
    }
  };

  function sanitizeGuideEntry(raw, validIds) {
    if (!raw || typeof raw !== "object") return null;
    const mode = raw.mode === "image" || raw.mode === "agentspec" ? raw.mode : "gamedev";
    const engine = ENGINES.some((e) => e.id === raw.engine) ? raw.engine : "roblox";
    return {
      id: typeof raw.id === "string" ? raw.id.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40) : `guide-${Date.now()}`,
      name: String(raw.name || "Untitled Guide").slice(0, 80),
      updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt.slice(0, 40) : new Date().toISOString(),
      mode,
      engine,
      subject: String(raw.subject || "").slice(0, 400),
      notes: String(raw.notes || "").slice(0, 1200),
      guardrails: Boolean(raw.guardrails),
      terms: Array.isArray(raw.terms) ? raw.terms.filter((id) => validIds.has(id)).slice(0, 32) : []
    };
  }

  function hydrateStorageState() {
    const validIds = new Set(DATA.terms.map((t) => t.id));
    const guides = safeStorageGet(STORAGE_GUIDES_KEY, []);
    state.savedGuides = Array.isArray(guides)
      ? guides.map((g) => sanitizeGuideEntry(g, validIds)).filter(Boolean).slice(0, 40)
      : [];
    const stars = safeStorageGet(STORAGE_STARRED_KEY, []);
    state.starred = Array.isArray(stars)
      ? Array.from(new Set(stars.filter((id) => validIds.has(id)))).slice(0, Math.max(DATA.terms.length, 500))
      : [];

    const draft = safeStorageGet(STORAGE_DRAFT_KEY, null);
    if (draft && typeof draft === "object") {
      if (typeof draft.activeEngine === "string" && ENGINES.some((e) => e.id === draft.activeEngine)) {
        state.activeEngine = draft.activeEngine;
      }
      if (typeof draft.builderEngine === "string" && ENGINES.some((e) => e.id === draft.builderEngine)) {
        state.builderEngine = draft.builderEngine;
      }
      if (draft.builderMode === "image" || draft.builderMode === "gamedev" || draft.builderMode === "agentspec") {
        state.builderMode = draft.builderMode;
      }
      if (typeof draft.builderSubject === "string") {
        state.builderSubject = draft.builderSubject.slice(0, 400);
      }
      if (typeof draft.builderNotes === "string") {
        state.builderNotes = draft.builderNotes.slice(0, 1200);
      }
      if (typeof draft.builderGuardrails === "boolean") {
        state.builderGuardrails = draft.builderGuardrails;
      }
      if (typeof draft.guideName === "string") {
        state.guideName = draft.guideName.slice(0, 80);
      }
      if (typeof draft.activeGuideId === "string" && state.savedGuides.some((g) => g.id === draft.activeGuideId)) {
        state.activeGuideId = draft.activeGuideId;
      }
      if (Array.isArray(draft.shortlist)) {
        state.shortlist = draft.shortlist.filter((id) => validIds.has(id)).slice(0, 32);
      }
    }
  }

  function persistDraft() {
    safeStorageSet(STORAGE_DRAFT_KEY, {
      activeEngine: state.activeEngine,
      builderEngine: state.builderEngine,
      builderMode: state.builderMode,
      builderSubject: state.builderSubject,
      builderNotes: state.builderNotes,
      builderGuardrails: state.builderGuardrails,
      guideName: state.guideName,
      activeGuideId: state.activeGuideId,
      shortlist: state.shortlist
    });
  }

  function persistSavedGuides() {
    safeStorageSet(STORAGE_GUIDES_KEY, state.savedGuides);
  }

  const PRESETS = [
    {
      label: "Roblox Horror Office",
      subject: "a dimly lit 1990s corporate office horror corridor during a late-night thunderstorm",
      mode: "gamedev",
      engine: "roblox",
      terms: ["chiaroscuro", "volumetric-lighting", "audio-occlusion-reverb", "camera-shake-trauma"]
    },
    {
      label: "Godot 4 Action RPG",
      subject: "a stylized third-person fantasy arena fighter with crisp combat feel",
      mode: "gamedev",
      engine: "godot",
      terms: ["cel-shading", "hitstop-freeze-frames", "anticipation-followthrough", "adaptive-dynamic-music"]
    },
    {
      label: "Blender Hero Shot",
      subject: "a weathered sci-fi rover parked beside a coastal lighthouse cliff",
      mode: "gamedev",
      engine: "blender",
      terms: ["golden-hour", "pbr-roughness-wear", "shallow-dof-bokeh", "aces-color-grading"]
    },
    {
      label: "UE5 Next-Gen Vista",
      subject: "a weathered stone bridge leading toward a sunken obsidian fortress in the mountains",
      mode: "gamedev",
      engine: "unreal",
      terms: ["leading-lines-scale", "atmospheric-perspective", "dlss-fsr-upscaling", "global-illumination"]
    },
    {
      label: "Cyberpunk Rain Alley",
      subject: "a narrow futuristic Tokyo back alley with food stalls and neon signage at midnight",
      mode: "image",
      engine: "threejs",
      terms: ["emissive-neon", "wet-puddle-reflections", "bloom-halation", "anamorphic-flare"]
    },
    {
      label: "Cozy Isometric Shop",
      subject: "a cozy medieval alchemy workshop with glowing potions, timber shelves, and stone hearth",
      mode: "image",
      engine: "unity",
      terms: ["isometric-diorama", "painterly-pbr", "ambient-occlusion", "environmental-storytelling"]
    },
    {
      label: "60 FPS Open World Fix",
      subject: "a dense sprawling fantasy forest and village optimized for smooth 60 FPS",
      mode: "gamedev",
      engine: "godot",
      terms: ["gpu-instancing", "lod-impostors", "occlusion-culling", "texture-atlasing"]
    }
  ];

  // Safe HTML + inline markdown formatting (**bold**, *italic*, `code`)
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatProse(str) {
    // Protect inline `code` spans first so multiplication operators like `scale.y *= 0.82` stay untouched
    const codeTokens = [];
    const safe = esc(str).replace(/`([^`]+)`/g, (_, inner) => {
      const idx = codeTokens.length;
      codeTokens.push(`<code>${inner}</code>`);
      return `\u0000CODE${idx}\u0000`;
    });
    return safe
      .replace(/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[\s([{"'—–-]|&#39;|&quot;)\*([^\s*=](?:[^*]*[^\s*])?)\*(?=$|[\s.,;:!?)\]}"'—–-]|&#39;|&quot;)/g, "$1<em>$2</em>")
      .replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)]);
  }

  function getEngineObj(engineId) {
    return ENGINES.find((e) => e.id === engineId) || ENGINES[0];
  }

  function getEnginePrompt(key, engineId, fallback) {
    const map = window.ENGINE_PROMPTS && window.ENGINE_PROMPTS[key];
    if (map && map[engineId]) return map[engineId];
    return fallback || "";
  }

  // Copy to clipboard with resilient fallback
  async function copyText(text, btn) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = prev;
          btn.classList.remove("copied");
        }, 1400);
      }
      showToast("Copied prompt to clipboard");
    } catch {
      showToast("Select and copy the prompt manually");
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function renderMediaMarkup(item, width, height, altText) {
    const isComp = item.visualId && STUDIO.isComposite(item.visualId);
    const isShader = item.visualId && STUDIO.hasShader(item.visualId);
    let badge = "AI Example";
    if (isComp) badge = "Optical Composite";
    else if (isShader) badge = "Live Shader Render";

    let inner = "";
    if (isComp) {
      inner = `<canvas data-composite-id="${esc(item.visualId)}" aria-label="${esc(altText)}"></canvas>`;
    } else if (isShader) {
      inner = `<img data-shader-id="${esc(item.visualId)}" data-w="${width}" data-h="${height}" alt="${esc(altText)}" loading="lazy" />`;
    } else {
      inner = `<img src="${esc(item.image)}" alt="${esc(altText)}" loading="lazy" />`;
    }
    return `${inner}<span class="media-origin-badge">${badge}</span>`;
  }

  // Render compact engine switcher strip inside any card's Engine prompt panel
  function renderCardEngineStrip(promptKey, selectedEngineId) {
    const eng = getEngineObj(selectedEngineId);
    const btns = ENGINES.map(
      (e) =>
        `<button type="button" class="card-eng-btn ${e.id === selectedEngineId ? "active" : ""}" data-card-engine="${esc(e.id)}" data-prompt-key="${esc(promptKey)}">${esc(e.short)}</button>`
    ).join("");
    return `<div class="card-engine-strip">${btns}<span class="engine-lang-tag">${esc(eng.lang)}</span></div>`;
  }

  // 1. Render Table of Contents (Grouped by the 4 Real Game-Dev Production Stages!)
  function renderTOC() {
    const chList = document.getElementById("toc-chapters");
    const compList = document.getElementById("toc-comparisons");

    if (DATA.stages && DATA.stages.length) {
      chList.innerHTML = DATA.stages
        .map((st) => {
          const stChapters = DATA.chapters.filter((ch) => ch.stageId === st.id);
          const rows = stChapters
            .map(
              (ch) => `
            <li class="toc-item">
              <a href="#chapter-${esc(ch.id)}" data-jump-chapter="${esc(ch.id)}">
                <span class="toc-num">${esc(ch.num)}</span>
                <span>
                  <span class="toc-name">${esc(ch.title)}</span>
                  <span class="toc-desc">${esc(ch.summary)}</span>
                </span>
                <span class="toc-range">Terms ${esc(ch.range)}</span>
              </a>
            </li>`
            )
            .join("");
          return `
          <li class="toc-stage-divider">
            <span class="toc-stage-title">${esc(st.num)} — ${esc(st.title)}</span>
            <span class="toc-stage-when">${esc(st.when)}</span>
          </li>
          ${rows}`;
        })
        .join("");
    } else {
      chList.innerHTML = DATA.chapters
        .map(
          (ch) => `
        <li class="toc-item">
          <a href="#chapter-${esc(ch.id)}" data-jump-chapter="${esc(ch.id)}">
            <span class="toc-num">${esc(ch.num)}</span>
            <span>
              <span class="toc-name">${esc(ch.title)}</span>
              <span class="toc-desc">${esc(ch.summary)}</span>
            </span>
            <span class="toc-range">Terms ${esc(ch.range)}</span>
          </a>
        </li>`
        )
        .join("");
    }

    compList.innerHTML =
      `<li class="toc-item">
        <a href="#vibe-playbook">
          <span class="toc-num">VP</span>
          <span>
            <span class="toc-name">Vibe-Coder Meta-Prompts Playbook</span>
            <span class="toc-desc">${(DATA.vibePlaybook || []).length} anti-spaghetti, bug-fix &amp; security workflow templates</span>
          </span>
          <span class="toc-range">${(DATA.vibePlaybook || []).length} prompts</span>
        </a>
      </li>
      <li class="toc-item">
        <a href="#troubleshoot">
          <span class="toc-num">FX</span>
          <span>
            <span class="toc-name">Fix My Visuals, Feel, AI &amp; MP</span>
            <span class="toc-desc">${(DATA.troubleshooting || []).length} Symptom → Instant Fix diagnostics synced to your engine</span>
          </span>
          <span class="toc-range">${(DATA.troubleshooting || []).length} fixes</span>
        </a>
      </li>
      <li class="toc-item">
        <a href="#playground">
          <span class="toc-num">3D</span>
          <span>
            <span class="toc-name">Live Look-Dev Playground</span>
            <span class="toc-desc">Real-time WebGL PBR, Fog, Rim, Bokeh &amp; ACES sliders → live prompts</span>
          </span>
          <span class="toc-range">Interactive</span>
        </a>
      </li>
      <li class="toc-item">
        <a href="#rosetta">
          <span class="toc-num">6E</span>
          <span>
            <span class="toc-name">6-Engine Rosetta Stone</span>
            <span class="toc-desc">Side-by-side property &amp; API translator across all 6 engines</span>
          </span>
          <span class="toc-range">${(DATA.rosettaStone || []).length} rows</span>
        </a>
      </li>` +
      DATA.comparisons
      .map(
        (c, idx) => `
      <li class="toc-item">
        <a href="#${esc(c.id)}">
          <span class="toc-num">C${idx + 1}</span>
          <span>
            <span class="toc-name">${esc(c.title)}</span>
            <span class="toc-desc">${esc(c.eyebrow)} — ${c.steps.length} controlled variants</span>
          </span>
          <span class="toc-range">${c.steps.length} shots</span>
        </a>
      </li>`
      )
      .join("");
  }

  // 1a. Render Vibe-Coder Meta-Prompts Playbook (Synced to Active Engine!)
  function renderVibePlaybook() {
    const root = document.getElementById("vibe-playbook-root");
    const lbl = document.getElementById("vibe-engine-label");
    if (!root || !DATA.vibePlaybook) return;
    const eng = getEngineObj(state.activeEngine);
    if (lbl) lbl.textContent = `Workflow templates synced to: ${eng.name} (${eng.lang})`;

    root.innerHTML = DATA.vibePlaybook
      .map((item) => {
        const promptText = typeof item.template === "function" ? item.template(eng) : String(item.template || "");
        return `
        <article class="vibe-card">
          <div class="vibe-card-head">
            <span class="vibe-tag">${esc(item.tag)}</span>
            <button type="button" class="btn-copy" data-copy-vibe="${esc(item.id)}">Copy Template</button>
          </div>
          <h3 class="vibe-title">${esc(item.title)}</h3>
          <p class="vibe-when">${formatProse(item.when)}</p>
          <div class="vibe-prompt-box">
            <p class="prompt-code" data-vibe-code="${esc(item.id)}">${esc(promptText)}</p>
          </div>
        </article>`;
      })
      .join("");
  }

  // 1b. Render "Fix My Visuals & Game Feel" Troubleshooting Matrix
  function renderTroubleshooting() {
    const root = document.getElementById("troubleshoot-root");
    const lbl = document.getElementById("trouble-engine-label");
    if (!root || !DATA.troubleshooting) return;
    const eng = getEngineObj(state.activeEngine);
    if (lbl) lbl.textContent = `Copy-paste fixes synced to: ${eng.name} (${eng.lang})`;

    root.innerHTML = DATA.troubleshooting
      .map((item) => {
        const links = item.relatedTerms
          .map((tid) => {
            const t = DATA.terms.find((x) => x.id === tid);
            if (!t) return "";
            return `<a class="trouble-term-link" href="#term-${esc(t.id)}" data-jump-chapter="${esc(t.chapterId)}">${esc(t.num)} ${esc(t.title.split("(")[0].trim())}</a>`;
          })
          .join("");

        const engPrompt = (item.engineFix && item.engineFix[state.activeEngine]) || item.imageFix;
        return `
        <article class="trouble-card">
          <h3 class="trouble-symptom">“${esc(item.symptom)}”</h3>
          <p class="trouble-cause"><strong>Why it happens:</strong> ${formatProse(item.cause)}</p>
          <p class="trouble-fix"><strong>Instant Fix:</strong> ${formatProse(item.quickFix)}</p>
          <div class="trouble-links">${links}</div>
          <div class="prompt-workbench" style="margin-top:4px;">
            <div class="prompt-tabs">
              <div class="prompt-tab-group">
                <button class="prompt-tab active" data-tab="gamedev">${esc(eng.short)} Fix</button>
                <button class="prompt-tab" data-tab="image">AI Image Fix</button>
              </div>
              <button class="btn-copy" data-copy-workbench>Copy Fix</button>
            </div>
            <div class="prompt-panel active" data-panel="gamedev">
              <p class="prompt-code">${esc(engPrompt)}</p>
            </div>
            <div class="prompt-panel" data-panel="image">
              <p class="prompt-code">${esc(item.imageFix)}</p>
            </div>
          </div>
          <div class="trouble-actions">
            <span style="font-size:11px;color:#7a827c;">Adds ${item.relatedTerms.length} matching terms</span>
            <button type="button" class="btn-copy" data-load-fix="${esc(item.id)}">+ Load Fix in Builder</button>
          </div>
        </article>`;
      })
      .join("");
  }

  // 1c. Render 6-Engine Rosetta Stone Property Translator
  function renderRosettaStone() {
    const tbody = document.getElementById("rosetta-tbody");
    if (!tbody || !DATA.rosettaStone) return;
    const engKeys = ["roblox", "godot", "unreal", "unity", "blender", "threejs"];
    tbody.innerHTML = DATA.rosettaStone
      .map((row) => {
        const term = DATA.terms.find((t) => t.id === row.termId);
        const link = term
          ? `<a class="rosetta-concept-link" href="#term-${esc(term.id)}" data-jump-chapter="${esc(term.chapterId)}">${esc(row.concept)}</a>`
          : `<strong>${esc(row.concept)}</strong>`;
        const cells = engKeys
          .map(
            (ek) =>
              `<td class="${ek === state.activeEngine ? "rosetta-col-active" : ""}">${esc(row[ek] || "")}</td>`
          )
          .join("");
        return `<tr><td>${link}</td>${cells}</tr>`;
      })
      .join("");
  }

  // 2. Render All Synced Global Engine Bars + Sticky Footer Selector
  function renderGlobalEngineBar() {
    const pills = ENGINES.map(
      (e) =>
        `<button type="button" class="engine-pill ${state.activeEngine === e.id ? "active" : ""}" data-global-engine="${esc(e.id)}">${esc(e.name)}</button>`
    ).join("");
    const markup = `<span class="engine-bar-label">Target Engine:</span>${pills}`;
    document.querySelectorAll("[data-global-engine-bar]").forEach((bar) => {
      bar.innerHTML = markup;
    });
    const footerSel = document.getElementById("footer-engine-select");
    if (footerSel) footerSel.value = state.activeEngine;
  }

  function setGlobalEngine(engId) {
    if (!ENGINES.some((e) => e.id === engId)) return;
    state.activeEngine = engId;
    state.builderEngine = engId;
    state.globalPromptMode = "gamedev";
    document.querySelectorAll("[data-global-mode]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-global-mode") === "gamedev");
    });
    renderGlobalEngineBar();
    renderVibePlaybook();
    renderTroubleshooting();
    renderRosettaStone();
    renderComparisons();
    renderGlossary();
    renderBuilder();
    STUDIO.renderAll();
    if (window.LOOKDEV_PLAYGROUND) window.LOOKDEV_PLAYGROUND.refreshPrompt();
    showToast(`Switched all prompts to ${getEngineObj(engId).name}`);
  }

  function renderSplitMedia(item, width, height, altText) {
    const isComp = item.visualId && STUDIO.isComposite(item.visualId);
    const isShader = item.visualId && STUDIO.hasShader(item.visualId);
    if (isComp) {
      return `<canvas data-composite-id="${esc(item.visualId)}" aria-label="${esc(altText)}"></canvas>`;
    }
    if (isShader) {
      return `<img data-shader-id="${esc(item.visualId)}" data-w="${width}" data-h="${height}" alt="${esc(altText)}" loading="eager" />`;
    }
    return `<img src="${esc(item.image)}" alt="${esc(altText)}" loading="eager" />`;
  }

  function hydrateSplitMedia(container) {
    if (!container) return;
    container.querySelectorAll("img[data-shader-id]").forEach((imgEl) => {
      const id = imgEl.getAttribute("data-shader-id");
      const w = parseInt(imgEl.getAttribute("data-w") || "960", 10);
      const h = parseInt(imgEl.getAttribute("data-h") || "600", 10);
      const url = STUDIO.renderSingleShader(id, w, h);
      if (url) {
        imgEl.src = url;
        imgEl.dataset.ready = "true";
      }
    });
    container.querySelectorAll("canvas[data-composite-id]").forEach((cv) => {
      const mode = cv.getAttribute("data-composite-id");
      STUDIO.renderCompositeOnCanvas(cv, mode);
    });
  }

  function renderSplitCompareHtml(comp) {
    const pair = state.splitPairs[comp.id] || { left: 0, right: comp.steps.length - 1, pct: 50 };
    const leftIdx = Math.max(0, Math.min(comp.steps.length - 1, pair.left));
    const rightIdx = Math.max(0, Math.min(comp.steps.length - 1, pair.right));
    const pct = Math.max(0, Math.min(100, pair.pct));
    const leftStep = comp.steps[leftIdx];
    const rightStep = comp.steps[rightIdx];

    const makeOpts = (selectedIdx) =>
      comp.steps
        .map((s, idx) => `<option value="${idx}" ${idx === selectedIdx ? "selected" : ""}>${esc(s.stepNum)} ${esc(s.label)}</option>`)
        .join("");

    return `
      <div class="split-compare-box" data-split-comp="${esc(comp.id)}">
        <div class="split-compare-head">
          <div class="split-compare-title">
            <span class="split-compare-pill">Interactive Lab</span>
            <span>Drag Before / After Comparison</span>
          </div>
          <div class="split-selectors">
            <label class="split-select-group">
              <span>Before:</span>
              <select class="split-select" data-split-side="left" data-split-target="${esc(comp.id)}" aria-label="Before variant for ${esc(comp.title)}">
                ${makeOpts(leftIdx)}
              </select>
            </label>
            <label class="split-select-group">
              <span>After:</span>
              <select class="split-select" data-split-side="right" data-split-target="${esc(comp.id)}" aria-label="After variant for ${esc(comp.title)}">
                ${makeOpts(rightIdx)}
              </select>
            </label>
          </div>
        </div>

        <div class="split-stage" data-split-stage="${esc(comp.id)}" style="--split:${pct}%;" tabindex="0" role="slider" aria-label="Compare ${esc(leftStep.label)} and ${esc(rightStep.label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}">
          <div class="split-layer split-layer-after" data-split-after>
            ${renderSplitMedia(rightStep, 960, 720, comp.title + " after: " + rightStep.label)}
          </div>
          <div class="split-layer split-layer-before" data-split-before>
            ${renderSplitMedia(leftStep, 960, 720, comp.title + " before: " + leftStep.label)}
          </div>
          <span class="split-badge split-badge-left" data-split-badge-left>Before: ${esc(leftStep.stepNum)} ${esc(leftStep.label)}</span>
          <span class="split-badge split-badge-right" data-split-badge-right>After: ${esc(rightStep.stepNum)} ${esc(rightStep.label)}</span>
          <div class="split-divider" aria-hidden="true">
            <div class="split-knob">◄ ►</div>
          </div>
        </div>

        <div class="split-compare-foot">
          <div class="split-delta-summary" data-split-delta>
            <strong>Delta (${esc(leftStep.stepNum)} → ${esc(rightStep.stepNum)}):</strong> ${esc(rightStep.delta)}
          </div>
          <div class="split-foot-controls">
            <span class="split-pct-readout" data-split-pct>${Math.round(pct)}% / ${Math.round(100 - pct)}%</span>
            <button type="button" class="saved-guide-btn" data-split-reset="${esc(comp.id)}">Reset 50/50</button>
            <button type="button" class="saved-guide-btn" data-expand-split="${esc(comp.id)}">Full Screen</button>
          </div>
        </div>
      </div>`;
  }

  function updateSplitPosition(stageEl, compId, pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    if (!state.splitPairs[compId]) state.splitPairs[compId] = { left: 0, right: 1, pct: clamped };
    state.splitPairs[compId].pct = clamped;
    stageEl.style.setProperty("--split", `${clamped}%`);
    stageEl.setAttribute("aria-valuenow", String(Math.round(clamped)));
    if (compId === "fullscreen") {
      const fsReadout = document.getElementById("fs-split-pct");
      if (fsReadout) fsReadout.textContent = `${Math.round(clamped)}% / ${Math.round(100 - clamped)}%`;
      return;
    }
    const box = stageEl.closest(".split-compare-box");
    const readout = box && box.querySelector("[data-split-pct]");
    if (readout) readout.textContent = `${Math.round(clamped)}% / ${Math.round(100 - clamped)}%`;
  }

  function updateSplitVariant(compId, side, stepIdx) {
    const comp = DATA.comparisons.find((c) => c.id === compId);
    if (!comp) return;
    if (!state.splitPairs[compId]) state.splitPairs[compId] = { left: 0, right: comp.steps.length - 1, pct: 50 };
    state.splitPairs[compId][side] = stepIdx;
    const pair = state.splitPairs[compId];
    const leftStep = comp.steps[pair.left];
    const rightStep = comp.steps[pair.right];
    const box = document.querySelector(`[data-split-comp="${compId}"]`);
    if (!box) return;

    const targetLayer = box.querySelector(side === "left" ? "[data-split-before]" : "[data-split-after]");
    const step = side === "left" ? leftStep : rightStep;
    if (targetLayer) {
      targetLayer.innerHTML = renderSplitMedia(step, 960, 720, `${comp.title} ${side}: ${step.label}`);
      hydrateSplitMedia(targetLayer);
    }
    const leftBadge = box.querySelector("[data-split-badge-left]");
    const rightBadge = box.querySelector("[data-split-badge-right]");
    const deltaEl = box.querySelector("[data-split-delta]");
    const stageEl = box.querySelector("[data-split-stage]");
    if (leftBadge) leftBadge.textContent = `Before: ${leftStep.stepNum} ${leftStep.label}`;
    if (rightBadge) rightBadge.textContent = `After: ${rightStep.stepNum} ${rightStep.label}`;
    if (deltaEl) deltaEl.innerHTML = `<strong>Delta (${esc(leftStep.stepNum)} → ${esc(rightStep.stepNum)}):</strong> ${esc(rightStep.delta)}`;
    if (stageEl) stageEl.setAttribute("aria-label", `Compare ${leftStep.label} and ${rightStep.label}`);
  }

  // 3. Render Side-by-Side Comparison Spreads
  function renderComparisons() {
    const container = document.getElementById("comparisons-root");
    const eng = getEngineObj(state.activeEngine);

    container.innerHTML = DATA.comparisons
      .map((comp) => {
        const stepsHtml = comp.steps
          .map((s) => {
            const pKey = `${comp.id}:${s.stepNum}`;
            const engPrompt = getEnginePrompt(pKey, state.activeEngine, s.gameDevPrompt);
            const imgActive = state.globalPromptMode === "image" ? "active" : "";
            const gameActive = state.globalPromptMode !== "image" ? "active" : "";
            return `
            <article class="comp-card">
              <div class="comp-media" data-zoom-title="${esc(comp.title + ' — ' + s.stepNum + ' ' + s.label)}" data-zoom-caption="${esc(s.whatChanged)}">
                ${renderMediaMarkup(s, 960, 720, comp.title + " - " + s.label)}
              </div>
              <div class="comp-body">
                <div class="comp-step-head">
                  <span class="comp-step-num">${esc(s.stepNum)}</span>
                  <h3 class="comp-step-title">${esc(s.label)}</h3>
                </div>
                <div class="comp-delta">${esc(s.delta)}</div>
                <p class="comp-desc">${formatProse(s.whatChanged)}</p>
                <div class="prompt-workbench" style="margin-top:auto;">
                  <div class="prompt-tabs">
                    <div class="prompt-tab-group">
                      <button class="prompt-tab ${gameActive}" data-tab="gamedev">Engine Prompt</button>
                      <button class="prompt-tab ${imgActive}" data-tab="image">Image Prompt</button>
                    </div>
                    <button class="btn-copy" data-copy-workbench>Copy</button>
                  </div>
                  <div class="prompt-panel ${gameActive}" data-panel="gamedev">
                    ${renderCardEngineStrip(pKey, state.activeEngine)}
                    <div class="prompt-print-label">${esc(eng.name)} Copy-Paste Prompt</div>
                    <p class="prompt-code" data-engine-code="${esc(pKey)}">${esc(engPrompt)}</p>
                  </div>
                  <div class="prompt-panel ${imgActive}" data-panel="image">
                    <div class="prompt-print-label">Image / Concept Art Prompt</div>
                    <p class="prompt-code">${esc(s.imagePrompt)}</p>
                  </div>
                </div>
              </div>
            </article>`;
          })
          .join("");

        return `
        <section class="editorial-sheet" id="${esc(comp.id)}">
          <div class="section-header">
            <div>
              <p class="eyebrow">${esc(comp.num)} &nbsp;/&nbsp; ${esc(comp.eyebrow)}</p>
              <h2 class="section-title">${esc(comp.title)}</h2>
            </div>
          </div>
          <p class="section-intro">${formatProse(comp.intro)}</p>
          <div class="tldr-banner">
            <span class="tldr-label">TL;DR</span>${formatProse(comp.tldr)}
          </div>
          ${renderSplitCompareHtml(comp)}
          <div class="comparison-grid cols-${comp.gridCols}">
            ${stepsHtml}
          </div>
        </section>`;
      })
      .join("");
  }

  // 4. Render Chapter Filter Pills (+ ★ Starred Filter Pill!)
  function renderChapterPills() {
    const wrap = document.getElementById("chapter-pills");
    const pills = [
      `<button class="chapter-pill ${state.activeChapter === "all" ? "active" : ""}" data-chapter="all">All ${DATA.chapters.length} Chapters (${DATA.terms.length})</button>`,
      `<button class="chapter-pill starred-pill ${state.activeChapter === "starred" ? "active" : ""}" data-chapter="starred">★ Starred (${state.starred.length})</button>`
    ].concat(
      DATA.chapters.map(
        (ch) =>
          `<button class="chapter-pill ${state.activeChapter === ch.id ? "active" : ""}" data-chapter="${esc(ch.id)}">${esc(ch.num)} ${esc(ch.title)}</button>`
      )
    );
    wrap.innerHTML = pills.join("");
  }

  // 5. Render Glossary Chapters & All Term Cards
  function renderPairsRow(t) {
    const ids = (t.pairsWith || []).filter(Boolean);
    if (!ids.length) return "";
    const pills = ids
      .map((pid) => {
        const pt = DATA.terms.find((x) => x.id === pid);
        if (!pt) return "";
        const shortName = pt.title.split("(")[0].trim();
        return `<a class="pair-chip" href="#term-${esc(pt.id)}" data-jump-term="${esc(pt.id)}" title="Jump to #${esc(pt.num)} ${esc(pt.title)}"><span class="pair-chip-num">#${esc(pt.num)}</span>${esc(shortName)}</a>`;
      })
      .filter(Boolean)
      .join("");
    if (!pills) return "";
    const comboIds = [t.id, ...ids].join(",");
    return `
      <div class="pairs-well-row" aria-label="Pairs well with">
        <span class="pairs-label">Pairs Well With</span>
        <div class="pairs-chips">
          ${pills}
          <button type="button" class="pair-stack-btn" data-stack-combo="${esc(comboIds)}" title="Add this term and its paired companions to the Prompt Builder">+ Stack Combo</button>
        </div>
      </div>`;
  }

  function renderGlossary() {
    const root = document.getElementById("glossary-root");
    const q = state.search.trim().toLowerCase();
    const eng = getEngineObj(state.activeEngine);

    const matchedTerms = DATA.terms.filter((t) => {
      if (state.activeChapter === "starred") {
        if (!state.starred.includes(t.id)) return false;
      } else if (state.activeChapter !== "all" && t.chapterId !== state.activeChapter) {
        return false;
      }
      if (!q) return true;
      const allEngPrompts = window.ENGINE_PROMPTS && window.ENGINE_PROMPTS[t.id]
        ? Object.values(window.ENGINE_PROMPTS[t.id]).join(" ")
        : "";
      const hay = [
        t.title,
        t.categoryTag,
        t.tldr,
        t.inDepth,
        t.photoCue,
        t.trySnippet,
        t.imagePrompt,
        t.gameDevPrompt,
        allEngPrompts
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (matchedTerms.length === 0) {
      if (state.activeChapter === "starred" && !q) {
        root.innerHTML = `
          <div class="empty-state">
            <h3>No starred terms yet</h3>
            <p>Click <strong>☆ Star</strong> on any card to pin your go-to techniques here for instant access.</p>
          </div>`;
      } else {
        root.innerHTML = `
          <div class="empty-state">
            <h3>No visual terms match "${esc(state.search)}"</h3>
            <p>Try searching for <strong>Roblox</strong>, <strong>Godot</strong>, <strong>Blender</strong>, <strong>PvEvP</strong>, <strong>FSM</strong>, <strong>hitstop</strong>, or <strong>modding</strong>.</p>
          </div>`;
      }
      updateGlossaryFilterStatus(0);
      return;
    }

    const chaptersHtml = DATA.chapters
      .map((ch) => {
        const chTerms = matchedTerms.filter((t) => t.chapterId === ch.id);
        if (chTerms.length === 0) return "";

        const cardsHtml = chTerms
          .map((t) => {
            const inBuilder = state.shortlist.includes(t.id);
            const paras = t.inDepth
              .split("\n\n")
              .map((p) => {
                const lines = p.split("\n").map((l) => l.trim()).filter(Boolean);
                if (lines.length > 0 && lines.every((l) => l.startsWith("- "))) {
                  return `<ul class="term-bullets">${lines.map((l) => `<li>${formatProse(l.slice(2))}</li>`).join("")}</ul>`;
                }
                return `<p>${formatProse(p)}</p>`;
              })
              .join("");

            const engPrompt = getEnginePrompt(t.id, state.activeEngine, t.gameDevPrompt);
            const tabGame = state.globalPromptMode === "gamedev" ? "active" : "";
            const tabImg = state.globalPromptMode === "image" ? "active" : "";
            const tabTry = state.globalPromptMode === "try" ? "active" : "";

            return `
            <article class="term-card" id="term-${esc(t.id)}">
              <div class="term-visual-col">
                <div class="term-photo-wrap" data-zoom-title="${esc(t.num + ' — ' + t.title)}" data-zoom-caption="${esc(t.photoCue)}">
                  ${renderMediaMarkup(t, 720, 720, t.title)}
                </div>
                <div class="term-meta-row">
                  <span class="gpu-badge">Cost: ${esc(t.gpuCost)}</span>
                  <span>Click photo to zoom</span>
                </div>
                <button class="btn btn-builder-toggle ${inBuilder ? "in-builder" : ""}" data-toggle-builder="${esc(t.id)}">
                  ${inBuilder ? "✓ In Prompt Builder" : "+ Add to Prompt Builder"}
                </button>
              </div>

              <div class="term-content-col">
                <div class="term-head">
                  <div>
                    <p class="term-eyebrow">${esc(t.num)} &nbsp;/&nbsp; ${esc(t.categoryTag)}</p>
                    <h3 class="term-title">${esc(t.title)}</h3>
                  </div>
                  <button type="button" class="btn-star ${state.starred.includes(t.id) ? "starred" : ""}" data-toggle-star="${esc(t.id)}" aria-pressed="${state.starred.includes(t.id) ? "true" : "false"}" title="Bookmark this technique">
                    ${state.starred.includes(t.id) ? "★ Starred" : "☆ Star"}
                  </button>
                </div>

                <div class="term-tldr">
                  <span class="tldr-label">TL;DR</span>${formatProse(t.tldr)}
                </div>

                <div class="term-indepth">${paras}</div>

                <div class="term-callouts">
                  <div class="callout-mini">
                    <strong class="callout-mini-head">What to look for in the visual</strong>
                    ${formatProse(t.photoCue)}
                  </div>
                  <div class="callout-mini">
                    <strong class="callout-mini-head">Best-Results Rule</strong>
                    ${formatProse(t.proTip)}
                  </div>
                </div>

                ${renderPairsRow(t)}

                <div class="prompt-workbench">
                  <div class="prompt-tabs">
                    <div class="prompt-tab-group">
                      <button class="prompt-tab ${tabGame}" data-tab="gamedev">Engine Copy-Paste</button>
                      <button class="prompt-tab ${tabImg}" data-tab="image">Image / Art Prompt</button>
                      <button class="prompt-tab ${tabTry}" data-tab="try">Quick Snippet</button>
                    </div>
                    <button class="btn-copy" data-copy-workbench>Copy Prompt</button>
                  </div>
                  <div class="prompt-panel ${tabGame}" data-panel="gamedev">
                    ${renderCardEngineStrip(t.id, state.activeEngine)}
                    <div class="prompt-print-label">${esc(eng.name)} (${esc(eng.lang)}) Copy-Paste Prompt</div>
                    <p class="prompt-code" data-engine-code="${esc(t.id)}">${esc(engPrompt)}</p>
                  </div>
                  <div class="prompt-panel ${tabImg}" data-panel="image">
                    <div class="prompt-print-label">Image / Concept Art Copy-Paste Prompt</div>
                    <p class="prompt-code">${esc(t.imagePrompt)}</p>
                  </div>
                  <div class="prompt-panel ${tabTry}" data-panel="try">
                    <div class="prompt-print-label">Quick Try Phrase</div>
                    <p class="prompt-code">${esc(t.trySnippet)}</p>
                  </div>
                </div>
              </div>
            </article>`;
          })
          .join("");

        return `
        <section class="chapter-block" id="chapter-${esc(ch.id)}">
          <div class="chapter-banner">
            <div>
              ${ch.stageBadge ? `<span class="chapter-stage-pill">${esc(ch.stageBadge)}</span>` : ""}
              <h2><span class="chapter-banner-num">CH ${esc(ch.num)}</span>${esc(ch.title)}</h2>
              <p class="chapter-banner-sub">${esc(ch.summary)}</p>
            </div>
            <span class="toc-range">Terms ${esc(ch.range)}</span>
          </div>
          ${cardsHtml}
        </section>`;
      })
      .join("");

    root.innerHTML = chaptersHtml;
    updateGlossaryFilterStatus(matchedTerms.length);
    STUDIO.renderAll();
  }

  function updateGlossaryFilterStatus(matchedCount) {
    const eng = getEngineObj(state.activeEngine);
    const statusEl = document.getElementById("glossary-status-label");
    const clearBtn = document.getElementById("glossary-clear-filter-btn");
    const filterBadge = document.getElementById("footer-filter-badge");
    const isFiltered = state.activeChapter !== "all" || Boolean(state.search.trim());

    let detail = `Showing all ${matchedCount} terms · ${eng.name}`;
    if (state.activeChapter === "starred") {
      detail = `Showing ${matchedCount} starred term${matchedCount === 1 ? "" : "s"} · ${eng.name}`;
    } else if (state.activeChapter !== "all") {
      const ch = DATA.chapters.find((c) => c.id === state.activeChapter);
      detail = `Showing ${matchedCount} terms in CH ${ch ? ch.num + " " + ch.title : state.activeChapter} · ${eng.name}`;
    }
    if (state.search.trim()) {
      detail += ` · matching "${state.search.trim()}"`;
    }

    if (statusEl) statusEl.textContent = detail;
    if (clearBtn) clearBtn.style.display = isFiltered ? "inline-flex" : "none";
    if (filterBadge) {
      filterBadge.style.display = isFiltered ? "inline-block" : "none";
      filterBadge.textContent = isFiltered ? String(matchedCount) : "";
    }
  }

  // 6. Live Multi-Engine Prompt Builder + Saveable Project Style Guides + Markdown Export
  const ENGINE_GUARDRAILS = {
    roblox:
      "- Write clean modular Luau scripts cleanly split between ServerScriptService, ReplicatedStorage, and StarterPlayerScripts (strict typing `--!strict`).\n- Use Unified Lighting (`Lighting.LightingStyle = Enum.LightingStyle.Realistic`, `PrioritizeLightingQuality = true`), expose tunable config tables, and avoid per-frame memory leaks.",
    godot:
      "- Structure clean Godot 4 GDScript with typed signals/exports (`@export`) and Forward+ / `.gdshader` best practices.\n- Expose key lighting, feel, and audio thresholds as Inspector exports for fast iteration.",
    unreal:
      "- Keep Blueprints/C++ clean, data-driven (DataAssets / Material Parameter Collections), and profiled for 60fps with Lumen/VSM/Niagara scalability.",
    unity:
      "- Write clean modular C# MonoBehaviours with `[SerializeField]` tuning parameters, URP/HDRP Volume Profiles, and zero per-frame GC allocations.",
    blender:
      "- Provide clean reproducible node setups (or an executable Blender Python `bpy` script) using AgX Color Management, non-destructive modifiers, and organized Collections.",
    threejs:
      "- Keep WebGL draw calls low, enable ACESFilmicToneMapping + sRGB output, dispose GPU resources cleanly, and expose tuning sliders for live look-dev."
  };

  function getCurrentGuideConfig() {
    return {
      name: state.guideName.trim() || "Untitled Project Style Guide",
      mode: state.builderMode,
      engine: state.builderEngine,
      subject: state.builderSubject.trim(),
      notes: state.builderNotes.trim(),
      guardrails: state.builderGuardrails,
      terms: [...state.shortlist]
    };
  }

  function buildMasterPromptFor(cfg) {
    const selected = (cfg.terms || [])
      .map((id) => DATA.terms.find((t) => t.id === id))
      .filter(Boolean);

    const subj = (cfg.subject || "").trim() || "[YOUR SCENE OR GAME FEATURE]";

    if (cfg.mode === "image") {
      if (selected.length === 0) {
        return `Editorial cinematic visual of ${subj}.\n\n(Add 2–5 terms from any chapter to layer lighting, materials, camera optics, and atmosphere cleanly!)`;
      }
      const clauses = selected.map((t) => t.builderTokenImage).join(", ");
      const guard = cfg.guardrails
        ? "\n\nQuality & Negative Guardrails: natural optical coherence, grounded contact shadows, zero plastic CGI sheen, no oversaturated neon clipping, no watermarks or text."
        : "";
      return `Cinematic editorial visual of ${subj}, featuring ${clauses}.${guard}`;
    } else if (cfg.mode === "agentspec") {
      const eng = getEngineObj(cfg.engine);
      const hasModding = selected.some((t) => t.chapterId === "modding");
      const specs = selected.length
        ? selected
            .map((t, i) => {
              const nativeSpec = getEnginePrompt(t.id, cfg.engine, t.builderTokenGame);
              return `### Phase ${i + 1}: ${t.title} (${t.gpuCost})\n- Goal: ${t.tldr}\n- Native Implementation (${eng.name}): ${nativeSpec}\n- Rule: ${t.proTip}`;
            })
            .join("\n\n")
        : "### Phase 1\n- Add 2–6 terms from any chapter to assemble a phased engineering specification.";
      const notesBlock = cfg.notes ? `\n## Project Art & Tech Constraints\n${cfg.notes}\n` : "";
      const securityCheck = hasModding
        ? "\n- [ ] Verify community mod scripts execute strictly inside a zero-IO/zero-OS sandbox with manifest schema checks and SHA-256 integrity verification."
        : "";
      const guardBlock = cfg.guardrails
        ? `\n\n## Engine Guardrails (${eng.name})\n${ENGINE_GUARDRAILS[cfg.engine] || ""}\n\n## Verification Checklist\n- [ ] Zero console/runtime errors and zero per-frame allocations.\n- [ ] Visual check: grounded contact shadows, clean highlight roll-off, consistent art direction.\n- [ ] Performance check: stable target frame time with profiling verified.${securityCheck}`
        : "";
      return `# AI Coding Agent Spec — ${cfg.name || "Game Production Stack"}\nTarget Engine: ${eng.name} (${eng.lang})\nScene / Feature: ${subj}${notesBlock}\n## Phased Implementation Plan\n${specs}${guardBlock}`;
    } else {
      const eng = getEngineObj(cfg.engine);
      const specs = selected.length
        ? selected
            .map((t, i) => {
              const nativeSpec = getEnginePrompt(t.id, cfg.engine, t.builderTokenGame);
              return `${i + 1}. [${t.title}]\n   ${nativeSpec}`;
            })
            .join("\n\n")
        : "1. (Add terms from the book to generate native copy-paste specifications for your chosen engine.)";

      const guard = cfg.guardrails
        ? `\n\n${eng.name} Best-Results Guardrails:\n${ENGINE_GUARDRAILS[cfg.engine] || ""}`
        : "";

      return `Build and polish ${subj} in ${eng.name} (${eng.lang}).\n\nEngine-Native Visual, Feel & Audio Specifications:\n${specs}${guard}`;
    }
  }

  function buildMasterPrompt() {
    return buildMasterPromptFor(getCurrentGuideConfig());
  }

  function slugifyFilename(name) {
    const slug = String(name || "style-guide")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 56);
    return (slug || "project") + "-style-guide.md";
  }

  function buildMarkdownStyleGuide(cfg) {
    const eng = getEngineObj(cfg.engine);
    const selected = (cfg.terms || [])
      .map((id) => DATA.terms.find((t) => t.id === id))
      .filter(Boolean);
    const dateStr = new Date().toISOString().slice(0, 10);
    const modeLabel =
      cfg.mode === "image"
        ? "AI Image / Concept Art"
        : cfg.mode === "agentspec"
          ? `AI Coding Agent Spec (${eng.name})`
          : `AI Game Dev (${eng.name})`;
    const masterPrompt = buildMasterPromptFor(cfg);

    const lines = [
      `# ${cfg.name || "Project Style Guide"}`,
      "",
      `> Generated with **The Visual Prompt Guide** on ${dateStr}`,
      "",
      "| Setting | Value |",
      "| :--- | :--- |",
      `| **Output Mode** | ${modeLabel} |`,
      `| **Target Engine** | ${eng.name} (${eng.lang}) |`,
      `| **Stacked Techniques** | ${selected.length} terms |`,
      `| **Quality Guardrails** | ${cfg.guardrails ? "Enabled" : "Disabled"} |`,
      "",
      "## Scene / Project Vision",
      "",
      cfg.subject ? cfg.subject : "_No scene description specified yet._",
      ""
    ];

    if (cfg.notes) {
      lines.push("## Art & Technical Direction Notes", "", cfg.notes, "");
    }

    lines.push(
      "## Ready-to-Paste Master Prompt",
      "",
      "```text",
      masterPrompt,
      "```",
      "",
      "## Stacked Technique Specifications",
      ""
    );

    if (selected.length === 0) {
      lines.push("_No techniques selected yet._", "");
    } else {
      selected.forEach((t) => {
        const ch = DATA.chapters.find((c) => c.id === t.chapterId);
        const promptBody =
          cfg.mode === "image"
            ? t.imagePrompt
            : getEnginePrompt(t.id, cfg.engine, t.gameDevPrompt);
        lines.push(
          `### ${t.num}. ${t.title}`,
          `- **Chapter:** ${ch ? `CH ${ch.num} — ${ch.title}` : t.categoryTag}`,
          `- **Performance Cost:** ${t.gpuCost}`,
          `- **TL;DR:** ${t.tldr}`,
          `- **Best-Results Rule:** ${t.proTip}`,
          "",
          `**${cfg.mode === "image" ? "Image / Concept Art" : `${eng.name} (${eng.lang})`} Prompt:**`,
          "```text",
          promptBody,
          "```",
          ""
        );
      });
    }

    if (cfg.guardrails) {
      lines.push(
        "## Best-Results Guardrails",
        "",
        cfg.mode === "image"
          ? "- Maintain natural optical coherence, grounded contact shadows, zero plastic CGI sheen, no oversaturated neon clipping, and no watermarks or text."
          : ENGINE_GUARDRAILS[cfg.engine] || "",
        ""
      );
    }

    return lines.join("\n");
  }

  function downloadMarkdownStyleGuide(cfg) {
    const md = buildMarkdownStyleGuide(cfg);
    const filename = slugifyFilename(cfg.name);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Exported ${filename}`);
  }

  function formatRelativeDate(isoStr) {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    } catch {
      return "";
    }
  }

  function renderSavedGuides() {
    const listEl = document.getElementById("saved-guides-list");
    const countEl = document.getElementById("saved-guides-count");
    const saveBtn = document.getElementById("guide-save-btn");
    if (!listEl) return;

    if (countEl) countEl.textContent = `(${state.savedGuides.length})`;
    if (saveBtn) {
      saveBtn.textContent = state.activeGuideId ? "Update Guide" : "Save Guide";
    }

    if (state.savedGuides.length === 0) {
      listEl.innerHTML = `<div class="saved-guides-empty">No saved guides yet. Name your stack above and click <strong>Save Guide</strong> to store reusable project bibles locally in your browser &amp; export to Markdown (<code>.md</code>).</div>`;
      return;
    }

    listEl.innerHTML = state.savedGuides
      .map((g) => {
        const eng = getEngineObj(g.engine);
        const isActive = g.id === state.activeGuideId;
        const modeTag = g.mode === "image" ? "AI Image" : g.mode === "agentspec" ? `${eng.short} Spec` : eng.short;
        return `
        <div class="saved-guide-item ${isActive ? "active" : ""}">
          <div class="saved-guide-top">
            <span class="saved-guide-name">${esc(g.name)}</span>
            <span class="saved-guide-eng">${esc(modeTag)}</span>
          </div>
          <div class="saved-guide-meta">
            <span>${(g.terms || []).length} terms</span>
            <span>·</span>
            <span>Saved ${esc(formatRelativeDate(g.updatedAt))}</span>
            ${isActive ? "<span>· <strong>Active</strong></span>" : ""}
          </div>
          <div class="saved-guide-actions">
            <button type="button" class="saved-guide-btn" data-guide-load="${esc(g.id)}">Load</button>
            <button type="button" class="saved-guide-btn" data-guide-export="${esc(g.id)}">Export .md</button>
            <button type="button" class="saved-guide-btn danger" data-guide-delete="${esc(g.id)}">Delete</button>
          </div>
        </div>`;
      })
      .join("");
  }

  function saveCurrentGuide() {
    const rawName = state.guideName.trim();
    const fallbackName = state.builderSubject.trim()
      ? state.builderSubject.trim().slice(0, 42)
      : `Style Guide ${state.savedGuides.length + 1}`;
    const name = rawName || fallbackName;
    state.guideName = name;
    const nameInput = document.getElementById("builder-guide-name");
    if (nameInput) nameInput.value = name;

    const now = new Date().toISOString();
    const existingIdx = state.activeGuideId
      ? state.savedGuides.findIndex((g) => g.id === state.activeGuideId)
      : -1;

    const entry = {
      id: existingIdx >= 0 ? state.savedGuides[existingIdx].id : `guide-${Date.now()}`,
      name,
      updatedAt: now,
      mode: state.builderMode,
      engine: state.builderEngine,
      subject: state.builderSubject,
      notes: state.builderNotes,
      guardrails: state.builderGuardrails,
      terms: [...state.shortlist]
    };

    if (existingIdx >= 0) {
      state.savedGuides.splice(existingIdx, 1);
    }
    state.savedGuides.unshift(entry);
    state.activeGuideId = entry.id;
    persistSavedGuides();
    persistDraft();
    renderSavedGuides();
    showToast(existingIdx >= 0 ? `Updated "${name}"` : `Saved "${name}" to browser`);
  }

  function loadGuideById(id) {
    const g = state.savedGuides.find((x) => x.id === id);
    if (!g) return;
    state.activeGuideId = g.id;
    state.guideName = g.name;
    state.builderMode = g.mode === "image" || g.mode === "agentspec" ? g.mode : "gamedev";
    state.builderEngine = ENGINES.some((e) => e.id === g.engine) ? g.engine : "roblox";
    state.builderSubject = g.subject || "";
    state.builderNotes = g.notes || "";
    state.builderGuardrails = Boolean(g.guardrails);
    const validIds = new Set(DATA.terms.map((t) => t.id));
    state.shortlist = (g.terms || []).filter((tid) => validIds.has(tid));

    document.getElementById("builder-guide-name").value = state.guideName;
    document.getElementById("builder-subject").value = state.builderSubject;
    document.getElementById("builder-notes").value = state.builderNotes;
    document.getElementById("builder-guardrails").checked = state.builderGuardrails;

    persistDraft();
    renderGlossary();
    renderBuilder();
    showToast(`Loaded "${g.name}"`);
  }

  function deleteGuideById(id) {
    const idx = state.savedGuides.findIndex((x) => x.id === id);
    if (idx < 0) return;
    const removed = state.savedGuides.splice(idx, 1)[0];
    if (state.activeGuideId === id) {
      state.activeGuideId = null;
    }
    persistSavedGuides();
    persistDraft();
    renderSavedGuides();
    showToast(`Deleted "${removed.name}"`);
  }

  function renderBuilderAdvisor() {
    const wrap = document.getElementById("builder-advisor");
    if (!wrap || !DATA.builderRules) return;
    const set = new Set(state.shortlist);
    const activeAlerts = DATA.builderRules.filter((rule) => {
      const hasReq = (rule.requires || []).every((id) => set.has(id));
      if (!hasReq) return false;
      if (rule.missingAny && rule.missingAny.some((id) => set.has(id))) return false;
      return true;
    });

    if (activeAlerts.length === 0) {
      wrap.innerHTML = "";
      return;
    }

    const labels = {
      conflict: "Style Conflict Check",
      perf: "GPU Performance Tip",
      synergy: "Pro Synergy Boost"
    };

    wrap.innerHTML = activeAlerts
      .map((rule) => {
        const sugTerm = rule.suggestAdd ? DATA.terms.find((t) => t.id === rule.suggestAdd) : null;
        const actionBtn =
          sugTerm && !set.has(sugTerm.id)
            ? `<button type="button" class="saved-guide-btn" data-advisor-add="${esc(sugTerm.id)}">+ Add ${esc(sugTerm.title.split("(")[0].trim())}</button>`
            : "";
        return `
        <div class="advisor-card ${esc(rule.type)}">
          <div class="advisor-card-top">
            <span class="advisor-badge">${esc(labels[rule.type] || "Advisor")}</span>
            ${actionBtn}
          </div>
          <div>${esc(rule.message)}</div>
        </div>`;
      })
      .join("");
  }

  function renderBuilder() {
    const badge = document.getElementById("builder-count");
    if (badge) badge.textContent = String(state.shortlist.length);

    const chipsWrap = document.getElementById("builder-selected-chips");
    if (state.shortlist.length === 0) {
      chipsWrap.innerHTML = `<span style="font-size:12.5px;color:#7a827c;">No terms selected yet — click "+ Add to Prompt Builder" on any card or pick a preset above.</span>`;
    } else {
      chipsWrap.innerHTML = state.shortlist
        .map((id) => {
          const term = DATA.terms.find((t) => t.id === id);
          if (!term) return "";
          return `<span class="term-chip">${esc(term.num)} ${esc(term.title)} <button data-remove-chip="${esc(id)}" title="Remove">×</button></span>`;
        })
        .join("");
    }

    const engineRow = document.getElementById("builder-engine-row");
    engineRow.style.display = state.builderMode !== "image" ? "block" : "none";
    document.getElementById("builder-engine").value = state.builderEngine;

    document.querySelectorAll("[data-builder-mode]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-builder-mode") === state.builderMode);
    });

    document.getElementById("master-prompt-output").textContent = buildMasterPrompt();
    renderBuilderAdvisor();
    renderSavedGuides();
    persistDraft();
  }

  function toggleShortlist(id) {
    const idx = state.shortlist.indexOf(id);
    if (idx >= 0) {
      state.shortlist.splice(idx, 1);
      showToast("Removed from Prompt Builder");
    } else {
      state.shortlist.push(id);
      showToast("Added to Prompt Builder");
    }
    document.querySelectorAll(`[data-toggle-builder="${id}"]`).forEach((btn) => {
      const inB = state.shortlist.includes(id);
      btn.classList.toggle("in-builder", inB);
      btn.textContent = inB ? "✓ In Prompt Builder" : "+ Add to Prompt Builder";
    });
    renderBuilder();
  }

  function openDrawer(open) {
    document.getElementById("builder-drawer").classList.toggle("open", open);
    document.getElementById("drawer-backdrop").classList.toggle("open", open);
    if (open) {
      openFilters(false);
      renderBuilder();
    }
  }

  function openFilters(open) {
    const sheet = document.getElementById("filters-sheet");
    const backdrop = document.getElementById("filters-backdrop");
    const btn = document.getElementById("footer-filters-btn");
    if (!sheet || !backdrop) return;
    sheet.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    if (btn) {
      btn.classList.toggle("active", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    if (open) {
      const inp = document.getElementById("glossary-search");
      if (inp) setTimeout(() => inp.focus(), 40);
    }
  }

  // Lightbox Zoom
  function openLightboxFromMedia(mediaEl) {
    const lb = document.getElementById("lightbox");
    const stage = document.getElementById("lightbox-stage");
    const cap = document.getElementById("lightbox-caption");
    const title = mediaEl.getAttribute("data-zoom-title") || "";
    const text = mediaEl.getAttribute("data-zoom-caption") || "";

    stage.innerHTML = "";
    const img = mediaEl.querySelector("img");
    const cv = mediaEl.querySelector("canvas");
    if (img) {
      const clone = document.createElement("img");
      let src = img.getAttribute("src");
      if (!src && img.hasAttribute("data-shader-id")) {
        const id = img.getAttribute("data-shader-id");
        const w = parseInt(img.getAttribute("data-w") || "720", 10);
        const h = parseInt(img.getAttribute("data-h") || "720", 10);
        src = STUDIO.renderSingleShader(id, w, h);
        if (src) {
          img.src = src;
          img.dataset.ready = "true";
        }
      }
      clone.src = src || "";
      clone.alt = title;
      stage.appendChild(clone);
    } else if (cv) {
      const clone = document.createElement("canvas");
      clone.width = cv.width;
      clone.height = cv.height;
      clone.getContext("2d").drawImage(cv, 0, 0);
      stage.appendChild(clone);
    }
    cap.innerHTML = `<strong>${esc(title)}</strong>${text ? " — " + formatProse(text) : ""}`;
    lb.classList.add("open");
  }

  // Wire Events
  function bindEvents() {
    document.getElementById("glossary-search").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderGlossary();
    });

    const footerEngSel = document.getElementById("footer-engine-select");
    if (footerEngSel) {
      footerEngSel.addEventListener("change", (e) => {
        setGlobalEngine(e.target.value);
      });
    }

    // Global prompt mode switch
    document.querySelectorAll("[data-global-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.globalPromptMode = btn.getAttribute("data-global-mode");
        document.querySelectorAll("[data-global-mode]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderComparisons();
        renderGlossary();
        STUDIO.renderAll();
      });
    });

    // Delegated document clicks
    document.addEventListener("click", (e) => {
      // Light / Dark theme toggle
      const themeBtn = e.target.closest("[data-toggle-theme]");
      if (themeBtn) {
        const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = cur === "dark" ? "light" : "dark";
        applyTheme(next, true);
        showToast(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
        return;
      }

      // Cover artwork plate switcher
      const covBtn = e.target.closest("[data-cover-plate]");
      if (covBtn) {
        const plate = covBtn.getAttribute("data-cover-plate");
        const frame = document.getElementById("cover-hero-frame");
        document.querySelectorAll("[data-cover-plate]").forEach((b) => b.classList.toggle("active", b === covBtn));
        if (plate === "cinema") {
          const url = STUDIO.renderSingleShader("cover_cinema_hero", 1280, 800);
          if (url) {
            frame.innerHTML = `<img src="${url}" alt="Raymarched cinema portal & crystal cover" />`;
          } else {
            frame.innerHTML = `<img src="og-cover.jpg" alt="The Prompt Guide: Visuals & Game Dev cover" />`;
          }
        } else if (plate === "cathedral") {
          frame.innerHTML = `<img src="images/term_02_volumetric.jpg" alt="Cathedral volumetric sunlight beams" style="object-position:center 42%;" />`;
        } else if (plate === "alpine") {
          frame.innerHTML = `<img src="images/term_13_fresnel.jpg" alt="Alpine sunset Fresnel lake mirror" style="object-position:center 55%;" />`;
        } else if (plate === "coupe") {
          frame.innerHTML = `<canvas data-composite-id="comp01_04_bokeh" aria-label="Vintage coupe on wet floor with bokeh"></canvas>`;
          STUDIO.renderCompositeOnCanvas(frame.querySelector("canvas"), "comp01_04_bokeh");
        }
        return;
      }

      // Global Engine Bar switch (updates Fixes, Look-Dev, Rosetta, Comparisons, Glossary & Builder!)
      const globEng = e.target.closest("[data-global-engine]");
      if (globEng) {
        setGlobalEngine(globEng.getAttribute("data-global-engine"));
        return;
      }

      // Load troubleshooting fix directly into Prompt Builder
      const loadFix = e.target.closest("[data-load-fix]");
      if (loadFix) {
        const fid = loadFix.getAttribute("data-load-fix");
        const item = (DATA.troubleshooting || []).find((x) => x.id === fid);
        if (item) {
          state.activeGuideId = null;
          state.guideName = item.symptom.slice(0, 60);
          document.getElementById("builder-guide-name").value = state.guideName;
          state.shortlist = Array.from(new Set([...item.relatedTerms]));
          state.builderMode = "gamedev";
          state.builderEngine = state.activeEngine;
          renderGlossary();
          renderBuilder();
          openDrawer(true);
          showToast(`Loaded fix terms for "${item.symptom}"`);
        }
        return;
      }

      // Per-Card Engine pill switch (switches just that card's prompt live!)
      const cardEng = e.target.closest("[data-card-engine]");
      if (cardEng) {
        const engId = cardEng.getAttribute("data-card-engine");
        const pKey = cardEng.getAttribute("data-prompt-key");
        const panel = cardEng.closest(".prompt-panel");
        const eng = getEngineObj(engId);

        panel.querySelectorAll(".card-eng-btn").forEach((b) => {
          b.classList.toggle("active", b === cardEng);
        });
        const langTag = panel.querySelector(".engine-lang-tag");
        if (langTag) langTag.textContent = eng.lang;
        const printLbl = panel.querySelector(".prompt-print-label");
        if (printLbl) printLbl.textContent = `${eng.name} (${eng.lang}) Copy-Paste Prompt`;
        const codeEl = panel.querySelector(".prompt-code");
        if (codeEl) codeEl.textContent = getEnginePrompt(pKey, engId, codeEl.textContent);
        return;
      }

      // Collapsible Filters Sheet toggles & quick reset
      if (e.target.closest("[data-toggle-filters]")) {
        const sheet = document.getElementById("filters-sheet");
        openFilters(!(sheet && sheet.classList.contains("open")));
        return;
      }
      if (e.target.closest("[data-close-filters]") || e.target.id === "filters-backdrop") {
        openFilters(false);
        return;
      }
      if (e.target.closest("#glossary-clear-filter-btn")) {
        state.activeChapter = "all";
        state.search = "";
        document.getElementById("glossary-search").value = "";
        renderChapterPills();
        renderGlossary();
        return;
      }

      // Chapter filter pills
      const pill = e.target.closest("[data-chapter]");
      if (pill) {
        state.activeChapter = pill.getAttribute("data-chapter");
        renderChapterPills();
        renderGlossary();
        openFilters(false);
        const gloss = document.getElementById("glossary");
        if (gloss) gloss.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      // TOC chapter jump resets active filter so target is visible
      const tocJump = e.target.closest("[data-jump-chapter]");
      if (tocJump && (state.activeChapter !== "all" || state.search)) {
        state.activeChapter = "all";
        state.search = "";
        document.getElementById("glossary-search").value = "";
        renderChapterPills();
        renderGlossary();
      }

      // Prompt tab inside any card
      const tab = e.target.closest(".prompt-tab");
      if (tab) {
        const wb = tab.closest(".prompt-workbench");
        const target = tab.getAttribute("data-tab");
        wb.querySelectorAll(".prompt-tab").forEach((t) => t.classList.toggle("active", t === tab));
        wb.querySelectorAll(".prompt-panel").forEach((p) =>
          p.classList.toggle("active", p.getAttribute("data-panel") === target)
        );
        return;
      }

      // Copy Vibe-Coder Meta-Prompt template
      const copyVibe = e.target.closest("[data-copy-vibe]");
      if (copyVibe) {
        const vid = copyVibe.getAttribute("data-copy-vibe");
        const codeEl = document.querySelector(`[data-vibe-code="${vid}"]`);
        if (codeEl) copyText(codeEl.textContent, copyVibe);
        return;
      }

      // Copy button inside any card workbench
      const copyBtn = e.target.closest("[data-copy-workbench]");
      if (copyBtn) {
        const wb = copyBtn.closest(".prompt-workbench");
        const activeCode = wb.querySelector(".prompt-panel.active .prompt-code");
        if (activeCode) copyText(activeCode.textContent, copyBtn);
        return;
      }

      // Toggle Starred Favorite bookmark
      const starBtn = e.target.closest("[data-toggle-star]");
      if (starBtn) {
        const tid = starBtn.getAttribute("data-toggle-star");
        const idx = state.starred.indexOf(tid);
        if (idx >= 0) {
          state.starred.splice(idx, 1);
          showToast("Removed star bookmark");
        } else {
          state.starred.push(tid);
          showToast("Starred term for quick access");
        }
        safeStorageSet(STORAGE_STARRED_KEY, state.starred);
        renderChapterPills();
        if (state.activeChapter === "starred") {
          renderGlossary();
        } else {
          const isNow = state.starred.includes(tid);
          starBtn.classList.toggle("starred", isNow);
          starBtn.setAttribute("aria-pressed", isNow ? "true" : "false");
          starBtn.textContent = isNow ? "★ Starred" : "☆ Star";
        }
        return;
      }

      // Jump directly to a paired term (resetting active filter if needed) + highlight flash
      const pairJump = e.target.closest("[data-jump-term]");
      if (pairJump) {
        e.preventDefault();
        const tid = pairJump.getAttribute("data-jump-term");
        let targetEl = document.getElementById(`term-${tid}`);
        if (!targetEl) {
          state.activeChapter = "all";
          state.search = "";
          const searchEl = document.getElementById("glossary-search");
          if (searchEl) searchEl.value = "";
          renderChapterPills();
          renderGlossary();
          targetEl = document.getElementById(`term-${tid}`);
        }
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          targetEl.classList.remove("term-card-flash");
          void targetEl.offsetWidth;
          targetEl.classList.add("term-card-flash");
          setTimeout(() => targetEl.classList.remove("term-card-flash"), 1600);
        }
        return;
      }

      // Stack term + its paired companions into Prompt Builder in one click
      const stackBtn = e.target.closest("[data-stack-combo]");
      if (stackBtn) {
        const comboIds = (stackBtn.getAttribute("data-stack-combo") || "").split(",").filter(Boolean);
        let added = 0;
        comboIds.forEach((cid) => {
          if (!state.shortlist.includes(cid)) {
            state.shortlist.push(cid);
            added++;
            document.querySelectorAll(`[data-toggle-builder="${cid}"]`).forEach((btn) => {
              btn.classList.add("in-builder");
              btn.textContent = "✓ In Prompt Builder";
            });
          }
        });
        renderBuilder();
        showToast(added > 0 ? `Stacked ${added} paired term${added === 1 ? "" : "s"} into Prompt Builder` : "All paired terms are already in Prompt Builder");
        return;
      }

      // Toggle builder shortlist
      const toggleBtn = e.target.closest("[data-toggle-builder]");
      if (toggleBtn) {
        toggleShortlist(toggleBtn.getAttribute("data-toggle-builder"));
        return;
      }

      // Remove chip from builder
      const remChip = e.target.closest("[data-remove-chip]");
      if (remChip) {
        toggleShortlist(remChip.getAttribute("data-remove-chip"));
        return;
      }

      // Lightbox zoom trigger
      const media = e.target.closest(".comp-media, .term-photo-wrap");
      if (media) {
        openLightboxFromMedia(media);
        return;
      }

      // Open/close builder drawer
      if (e.target.closest("[data-open-builder]")) {
        openDrawer(true);
        return;
      }
      if (e.target.closest("[data-close-builder]") || e.target.id === "drawer-backdrop") {
        openDrawer(false);
        return;
      }

      // Real Client-Side Editorial PDF Export (works inside embedded webviews + desktop browsers!)
      if (e.target.closest("[data-print-pdf]")) {
        if (state.isExportingPdf) return;
        state.isExportingPdf = true;
        const prevChapter = state.activeChapter;
        const prevSearch = state.search;
        const hadFilter = prevChapter !== "all" || Boolean(prevSearch);
        if (hadFilter) {
          state.activeChapter = "all";
          state.search = "";
          document.getElementById("glossary-search").value = "";
          renderChapterPills();
          renderGlossary();
        }

        const runExport = async () => {
          try {
            if (hadFilter) {
              await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            }
            if (window.PDF_EXPORTER) {
              try {
                const res = await window.PDF_EXPORTER.exportCurrent(state.activeEngine, (msg) => showToast(msg));
                const banner = document.getElementById("pdf-ready-banner");
                const txt = document.getElementById("pdf-ready-text");
                const lnk = document.getElementById("pdf-ready-link");
                if (banner && txt && lnk) {
                  txt.textContent = `Saved ${res.filename} (${res.sizeKB} KB · ${res.engName})`;
                  if (res.savedServerUrl) {
                    lnk.href = res.savedServerUrl;
                    lnk.style.display = "inline-block";
                  } else {
                    lnk.style.display = "none";
                  }
                  banner.classList.add("show");
                }
                showToast(`Exported ${res.filename} (${res.sizeKB} KB)!`);
              } catch (err) {
                console.error("PDF export failed:", err);
                showToast("PDF export error — trying browser print fallback");
                window.print();
              } finally {
                if (hadFilter) {
                  state.activeChapter = prevChapter;
                  state.search = prevSearch;
                  document.getElementById("glossary-search").value = prevSearch;
                  renderChapterPills();
                  renderGlossary();
                }
              }
            } else {
              window.print();
            }
          } finally {
            state.isExportingPdf = false;
          }
        };
        runExport();
        return;
      }

      // Split-compare Reset 50/50 & Expand Full-Screen
      const resetSplit = e.target.closest("[data-split-reset]");
      if (resetSplit) {
        const compId = resetSplit.getAttribute("data-split-reset");
        const stage = document.querySelector(`[data-split-stage="${compId}"]`);
        if (stage) updateSplitPosition(stage, compId, 50);
        return;
      }

      const expandSplit = e.target.closest("[data-expand-split]");
      if (expandSplit) {
        const compId = expandSplit.getAttribute("data-expand-split");
        const pair = state.splitPairs[compId] || { left: 0, right: 1 };
        openFullscreenCompare(`comp:${compId}:${pair.left}`, `comp:${compId}:${pair.right}`);
        return;
      }

      if (e.target.closest("[data-open-fs-compare]")) {
        openFullscreenCompare("term:pbr-roughness-wear", "term:cel-shading");
        return;
      }
      if (e.target.closest("[data-close-fs-compare]") || e.target.id === "fullscreen-split-modal") {
        document.getElementById("fullscreen-split-modal").classList.remove("open");
        return;
      }

      // Command Palette & Security Modal
      if (e.target.closest("[data-open-palette]")) {
        openPalette(true);
        return;
      }
      if (e.target.closest("[data-close-palette]") || e.target.id === "cmd-palette") {
        openPalette(false);
        return;
      }
      if (e.target.closest("[data-open-security]")) {
        document.getElementById("security-modal").classList.add("open");
        return;
      }
      if (e.target.closest("[data-close-security]") || e.target.id === "security-modal") {
        document.getElementById("security-modal").classList.remove("open");
        return;
      }

      // Advisor 1-click "+ Add Suggested Term"
      const advAdd = e.target.closest("[data-advisor-add]");
      if (advAdd) {
        const tid = advAdd.getAttribute("data-advisor-add");
        if (!state.shortlist.includes(tid)) {
          toggleShortlist(tid);
        }
        return;
      }

      // Saved Project Style Guide actions (Load / Export .md / Delete)
      const guideLoad = e.target.closest("[data-guide-load]");
      if (guideLoad) {
        loadGuideById(guideLoad.getAttribute("data-guide-load"));
        return;
      }
      const guideExp = e.target.closest("[data-guide-export]");
      if (guideExp) {
        const g = state.savedGuides.find((x) => x.id === guideExp.getAttribute("data-guide-export"));
        if (g) downloadMarkdownStyleGuide(g);
        return;
      }
      const guideDel = e.target.closest("[data-guide-delete]");
      if (guideDel) {
        deleteGuideById(guideDel.getAttribute("data-guide-delete"));
        return;
      }

      if (e.target.closest("#pdf-ready-close")) {
        document.getElementById("pdf-ready-banner").classList.remove("show");
        return;
      }
    });

    // Interactive Before/After Split-Compare Sliders (Pointer Drag + Dropdowns + Keyboard)
    let activeDrag = null;

    function clientXToPct(stageEl, clientX) {
      const rect = stageEl.getBoundingClientRect();
      if (rect.width <= 0) return 50;
      return ((clientX - rect.left) / rect.width) * 100;
    }

    document.addEventListener("pointerdown", (e) => {
      const stage = e.target.closest(".split-stage");
      if (!stage) return;
      const compId = stage.getAttribute("data-split-stage");
      activeDrag = { stage, compId, pointerId: e.pointerId };
      stage.classList.add("dragging");
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {}
      updateSplitPosition(stage, compId, clientXToPct(stage, e.clientX));
    });

    document.addEventListener("pointermove", (e) => {
      if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;
      updateSplitPosition(activeDrag.stage, activeDrag.compId, clientXToPct(activeDrag.stage, e.clientX));
    });

    function endSplitDrag(e) {
      if (!activeDrag || (e && e.pointerId !== activeDrag.pointerId)) return;
      activeDrag.stage.classList.remove("dragging");
      try {
        activeDrag.stage.releasePointerCapture(activeDrag.pointerId);
      } catch {}
      activeDrag = null;
    }
    document.addEventListener("pointerup", endSplitDrag);
    document.addEventListener("pointercancel", endSplitDrag);

    document.addEventListener("change", (e) => {
      const sel = e.target.closest("[data-split-side]");
      if (!sel) return;
      const compId = sel.getAttribute("data-split-target");
      const side = sel.getAttribute("data-split-side");
      const idx = parseInt(sel.value, 10);
      if (!Number.isNaN(idx)) updateSplitVariant(compId, side, idx);
    });

    document.addEventListener("keydown", (e) => {
      const stage = e.target && e.target.closest && e.target.closest(".split-stage");
      if (!stage) return;
      const compId = stage.getAttribute("data-split-stage");
      const cur = (state.splitPairs[compId] && state.splitPairs[compId].pct) ?? 50;
      const step = e.shiftKey ? 1 : 5;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        updateSplitPosition(stage, compId, cur - step);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        updateSplitPosition(stage, compId, cur + step);
      } else if (e.key === "Home") {
        e.preventDefault();
        updateSplitPosition(stage, compId, 0);
      } else if (e.key === "End") {
        e.preventDefault();
        updateSplitPosition(stage, compId, 100);
      }
    });

    // Builder drawer controls
    document.querySelectorAll("[data-builder-mode]").forEach((b) => {
      b.addEventListener("click", () => {
        state.builderMode = b.getAttribute("data-builder-mode");
        renderBuilder();
      });
    });

    document.getElementById("builder-guide-name").addEventListener("input", (e) => {
      state.guideName = e.target.value;
      persistDraft();
      if (state.builderMode === "agentspec") {
        const out = document.getElementById("master-prompt-output");
        if (out) out.textContent = buildMasterPrompt();
      }
    });

    document.getElementById("guide-save-btn").addEventListener("click", () => {
      saveCurrentGuide();
    });

    document.getElementById("guide-new-btn").addEventListener("click", () => {
      state.activeGuideId = null;
      state.guideName = "";
      document.getElementById("builder-guide-name").value = "";
      renderSavedGuides();
      persistDraft();
      showToast("Started a fresh unsaved draft");
    });

    document.getElementById("builder-subject").addEventListener("input", (e) => {
      state.builderSubject = e.target.value;
      renderBuilder();
    });

    document.getElementById("builder-notes").addEventListener("input", (e) => {
      state.builderNotes = e.target.value;
      persistDraft();
      if (state.builderMode === "agentspec") {
        const out = document.getElementById("master-prompt-output");
        if (out) out.textContent = buildMasterPrompt();
      }
    });

    document.getElementById("builder-engine").addEventListener("change", (e) => {
      state.builderEngine = e.target.value;
      renderBuilder();
    });

    document.getElementById("builder-guardrails").addEventListener("change", (e) => {
      state.builderGuardrails = e.target.checked;
      renderBuilder();
    });

    document.getElementById("builder-copy-btn").addEventListener("click", (e) => {
      copyText(buildMasterPrompt(), e.currentTarget);
    });

    document.getElementById("builder-copy-md-btn").addEventListener("click", (e) => {
      copyText(buildMarkdownStyleGuide(getCurrentGuideConfig()), e.currentTarget);
    });

    document.getElementById("builder-export-md-btn").addEventListener("click", () => {
      downloadMarkdownStyleGuide(getCurrentGuideConfig());
    });

    document.getElementById("builder-clear-btn").addEventListener("click", () => {
      state.shortlist = [];
      renderGlossary();
      renderBuilder();
      showToast("Cleared Prompt Builder");
    });

    // Presets
    const presetWrap = document.getElementById("builder-presets");
    presetWrap.innerHTML = PRESETS.map(
      (pr, i) => `<button class="preset-chip" data-preset="${i}">${esc(pr.label)}</button>`
    ).join("");
    presetWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset]");
      if (!btn) return;
      const pr = PRESETS[parseInt(btn.getAttribute("data-preset"), 10)];
      state.activeGuideId = null;
      state.guideName = pr.label;
      state.builderSubject = pr.subject;
      state.builderMode = pr.mode;
      state.builderEngine = pr.engine;
      state.shortlist = [...pr.terms];
      document.getElementById("builder-guide-name").value = pr.label;
      document.getElementById("builder-subject").value = pr.subject;
      renderGlossary();
      renderBuilder();
      showToast(`Loaded "${pr.label}" preset`);
    });

    // One-Click Genre Art & Tech Bibles
    const bibleWrap = document.getElementById("builder-genre-bibles");
    if (bibleWrap && DATA.genreBibles) {
      bibleWrap.innerHTML = DATA.genreBibles
        .map((b, i) => `<button class="genre-bible-chip" data-genre-bible="${i}">${esc(b.label)}</button>`)
        .join("");
      bibleWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-genre-bible]");
        if (!btn) return;
        const b = DATA.genreBibles[parseInt(btn.getAttribute("data-genre-bible"), 10)];
        if (!b) return;
        loadCustomStack({
          name: b.label,
          subject: b.subject,
          notes: b.notes,
          mode: "agentspec",
          engine: b.engine,
          terms: b.terms
        });
      });
    }

    // Full-Screen Split Compare Modal dropdown wiring
    const fsLeftSel = document.getElementById("fs-select-left");
    const fsRightSel = document.getElementById("fs-select-right");
    if (fsLeftSel && fsRightSel) {
      const handleFsChange = () => renderFullscreenSplitLayers(fsLeftSel.value, fsRightSel.value);
      fsLeftSel.addEventListener("change", handleFsChange);
      fsRightSel.addEventListener("change", handleFsChange);
    }

    // Command Palette (Ctrl+K / / shortcut + keyboard navigation)
    const palInput = document.getElementById("palette-input");
    const palResults = document.getElementById("palette-results");
    if (palInput && palResults) {
      palInput.addEventListener("input", () => {
        paletteIdx = 0;
        renderPaletteResults(palInput.value);
      });
      palInput.addEventListener("keydown", (e) => {
        const items = palResults.querySelectorAll(".palette-item");
        if (e.key === "ArrowDown") {
          e.preventDefault();
          paletteIdx = Math.min(items.length - 1, paletteIdx + 1);
          highlightPaletteItem(items);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          paletteIdx = Math.max(0, paletteIdx - 1);
          highlightPaletteItem(items);
        } else if (e.key === "Enter" && items[paletteIdx]) {
          e.preventDefault();
          items[paletteIdx].click();
        }
      });
      palResults.addEventListener("click", (e) => {
        const btn = e.target.closest(".palette-item");
        if (!btn) return;
        executePaletteAction(btn.getAttribute("data-pal-kind"), btn.getAttribute("data-pal-id"));
      });
    }

    // Subtle top reading progress bar (throttled via passive scroll)
    const progFill = document.getElementById("reading-progress");
    if (progFill) {
      const updateProgress = () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        progFill.style.width = `${pct.toFixed(1)}%`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress, { passive: true });
      updateProgress();
    }

    // Lightbox close & Global Shortcuts (Ctrl+K, /, Escape)
    document.getElementById("lightbox").addEventListener("click", () => {
      document.getElementById("lightbox").classList.remove("open");
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openPalette(true);
        return;
      }
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        document.activeElement &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)
      ) {
        e.preventDefault();
        openPalette(true);
        return;
      }
      if (e.key === "Escape") {
        document.getElementById("lightbox").classList.remove("open");
        document.getElementById("fullscreen-split-modal").classList.remove("open");
        document.getElementById("security-modal").classList.remove("open");
        openFilters(false);
        openPalette(false);
        openDrawer(false);
      }
    });
  }

  // Full-Screen Split Compare helpers
  function resolveCompareItem(key) {
    if (!key) return null;
    if (key.startsWith("comp:")) {
      const [, compId, idxStr] = key.split(":");
      const comp = DATA.comparisons.find((c) => c.id === compId);
      const step = comp && comp.steps[parseInt(idxStr, 10)];
      if (!step) return null;
      return {
        label: `${comp.num} · ${step.stepNum} ${step.label}`,
        caption: step.whatChanged,
        item: step
      };
    }
    if (key.startsWith("term:")) {
      const tid = key.slice(5);
      const t = DATA.terms.find((x) => x.id === tid);
      if (!t) return null;
      return {
        label: `${t.num} ${t.title}`,
        caption: t.tldr,
        item: t
      };
    }
    return null;
  }

  function populateFullscreenSelects() {
    const leftSel = document.getElementById("fs-select-left");
    const rightSel = document.getElementById("fs-select-right");
    if (!leftSel || !rightSel || leftSel.options.length > 0) return;

    const compOpts = DATA.comparisons
      .map((c) =>
        c.steps
          .map((s, idx) => `<option value="comp:${esc(c.id)}:${idx}">${esc(c.num)} — ${esc(s.stepNum)} ${esc(s.label)}</option>`)
          .join("")
      )
      .join("");
    const termOpts = DATA.terms
      .map((t) => `<option value="term:${esc(t.id)}">${esc(t.num)} ${esc(t.title)}</option>`)
      .join("");
    const html = `<optgroup label="Controlled Comparisons">${compOpts}</optgroup><optgroup label="All ${DATA.terms.length} Illustrated Terms">${termOpts}</optgroup>`;
    leftSel.innerHTML = html;
    rightSel.innerHTML = html;
  }

  function renderFullscreenSplitLayers(leftKey, rightKey) {
    const L = resolveCompareItem(leftKey);
    const R = resolveCompareItem(rightKey);
    if (!L || !R) return;
    const beforeEl = document.getElementById("fs-layer-before");
    const afterEl = document.getElementById("fs-layer-after");
    beforeEl.innerHTML = renderSplitMedia(L.item, 960, 720, L.label);
    afterEl.innerHTML = renderSplitMedia(R.item, 960, 720, R.label);
    hydrateSplitMedia(beforeEl);
    hydrateSplitMedia(afterEl);
    document.getElementById("fs-badge-left").textContent = `Left: ${L.label}`;
    document.getElementById("fs-badge-right").textContent = `Right: ${R.label}`;
    document.getElementById("fs-split-caption").textContent = `${L.label} vs. ${R.label}`;
  }

  function openFullscreenCompare(leftKey, rightKey) {
    populateFullscreenSelects();
    const leftSel = document.getElementById("fs-select-left");
    const rightSel = document.getElementById("fs-select-right");
    leftSel.value = leftKey;
    rightSel.value = rightKey;
    renderFullscreenSplitLayers(leftSel.value, rightSel.value);
    const stage = document.getElementById("fs-split-stage");
    updateSplitPosition(stage, "fullscreen", 50);
    document.getElementById("fullscreen-split-modal").classList.add("open");
    stage.focus();
  }

  // Command Palette helpers
  let paletteIdx = 0;

  function openPalette(open) {
    const modal = document.getElementById("cmd-palette");
    if (!modal) return;
    modal.classList.toggle("open", open);
    if (open) {
      const inp = document.getElementById("palette-input");
      inp.value = "";
      paletteIdx = 0;
      renderPaletteResults("");
      setTimeout(() => inp.focus(), 20);
    }
  }

  function highlightPaletteItem(items) {
    items.forEach((el, i) => {
      el.classList.toggle("selected", i === paletteIdx);
      if (i === paletteIdx) el.scrollIntoView({ block: "nearest" });
    });
  }

  function renderPaletteResults(query) {
    const wrap = document.getElementById("palette-results");
    if (!wrap) return;
    const q = query.trim().toLowerCase();
    const entries = [];

    // Saved Style Guides first when present
    state.savedGuides.forEach((g) => {
      entries.push({
        kind: "guide",
        id: g.id,
        title: g.name,
        sub: `Saved Style Guide · ${getEngineObj(g.engine).short} · ${(g.terms || []).length} terms`,
        tag: "Saved Guide"
      });
    });

    // Quick Tools & Sections
    entries.push(
      { kind: "section", id: "vibe-playbook", title: "Vibe-Coder Meta-Prompts Playbook", sub: "6 anti-spaghetti, surgical bug-fix, debug HUD & security prompt templates", tag: "Playbook" },
      { kind: "section", id: "playground", title: "Live Look-Dev Playground", sub: "Interactive WebGL PBR, Rim, Fog, Bokeh & ACES sliders", tag: "Tool" },
      { kind: "section", id: "rosetta", title: "6-Engine Rosetta Stone", sub: "Side-by-side property translator across all 6 engines", tag: "Tool" },
      { kind: "fscompare", id: "open", title: "Full-Screen Split Compare (Any 2 Terms)", sub: "Drag-compare any two plates across the book at full width", tag: "Tool" }
    );

    // Genre Bibles
    (DATA.genreBibles || []).forEach((b) => {
      entries.push({
        kind: "bible",
        id: b.id,
        title: b.label,
        sub: `One-click ${getEngineObj(b.engine).name} Art & Tech Bible (${b.terms.length} terms)`,
        tag: "Genre Bible"
      });
    });

    // Chapters
    DATA.chapters.forEach((ch) => {
      entries.push({
        kind: "chapter",
        id: ch.id,
        title: `CH ${ch.num} — ${ch.title}`,
        sub: ch.summary,
        tag: "Chapter"
      });
    });

    // Troubleshooting Fixes
    (DATA.troubleshooting || []).forEach((f) => {
      entries.push({
        kind: "fix",
        id: f.id,
        title: f.symptom,
        sub: f.quickFix,
        tag: "Instant Fix"
      });
    });

    // All 52 Terms
    DATA.terms.forEach((t) => {
      entries.push({
        kind: "term",
        id: t.id,
        title: `${t.num} · ${t.title}`,
        sub: t.tldr,
        tag: t.categoryTag
      });
    });

    const filtered = q
      ? entries.filter((item) => (item.title + " " + item.sub + " " + item.tag).toLowerCase().includes(q)).slice(0, 18)
      : entries.slice(0, 14);

    if (filtered.length === 0) {
      wrap.innerHTML = `<div class="saved-guides-empty" style="padding:18px;text-align:center;">No matches for "${esc(query)}". Try "modding", "hitstop", "bokeh", "rosetta", or "roblox".</div>`;
      return;
    }

    wrap.innerHTML = filtered
      .map(
        (it, i) => `
      <button type="button" class="palette-item ${i === 0 ? "selected" : ""}" data-pal-kind="${esc(it.kind)}" data-pal-id="${esc(it.id)}">
        <span class="palette-item-main">
          <span class="palette-item-title">${esc(it.title)}</span>
          <span class="palette-item-sub">${esc(it.sub)}</span>
        </span>
        <span class="palette-type-tag">${esc(it.tag)}</span>
      </button>`
      )
      .join("");
  }

  function executePaletteAction(kind, id) {
    openPalette(false);
    if (kind === "term") {
      if (state.activeChapter !== "all" || state.search) {
        state.activeChapter = "all";
        state.search = "";
        document.getElementById("glossary-search").value = "";
        renderChapterPills();
        renderGlossary();
      }
      const el = document.getElementById(`term-${id}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (kind === "chapter") {
      state.activeChapter = "all";
      state.search = "";
      document.getElementById("glossary-search").value = "";
      renderChapterPills();
      renderGlossary();
      const el = document.getElementById(`chapter-${id}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (kind === "fix") {
      const el = document.getElementById("troubleshoot");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (kind === "section") {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (kind === "fscompare") {
      openFullscreenCompare("term:pbr-roughness-wear", "term:cel-shading");
    } else if (kind === "guide") {
      loadGuideById(id);
      openDrawer(true);
    } else if (kind === "bible") {
      const b = (DATA.genreBibles || []).find((x) => x.id === id);
      if (b) {
        loadCustomStack({
          name: b.label,
          subject: b.subject,
          notes: b.notes,
          mode: "agentspec",
          engine: b.engine,
          terms: b.terms
        });
      }
    }
  }

  function loadCustomStack(cfg) {
    state.activeGuideId = null;
    state.guideName = cfg.name || "Custom Stack";
    state.builderSubject = cfg.subject || state.builderSubject;
    state.builderNotes = cfg.notes !== undefined ? cfg.notes : state.builderNotes;
    state.builderMode = cfg.mode || "gamedev";
    if (cfg.engine && ENGINES.some((e) => e.id === cfg.engine)) {
      state.builderEngine = cfg.engine;
    }
    const validIds = new Set(DATA.terms.map((t) => t.id));
    state.shortlist = (cfg.terms || []).filter((id) => validIds.has(id));
    document.getElementById("builder-guide-name").value = state.guideName;
    document.getElementById("builder-subject").value = state.builderSubject;
    document.getElementById("builder-notes").value = state.builderNotes;
    renderGlossary();
    renderBuilder();
    openDrawer(true);
    showToast(`Loaded "${state.guideName}"`);
  }

  window.VPG_API = {
    copyText,
    loadCustomStack
  };

  // Boot
  function init() {
    hydrateStorageState();
    const savedTheme = safeStorageGet(STORAGE_THEME_KEY, "light");
    applyTheme(savedTheme, false);
    document.getElementById("builder-guide-name").value = state.guideName;
    document.getElementById("builder-subject").value = state.builderSubject;
    document.getElementById("builder-notes").value = state.builderNotes;
    document.getElementById("builder-guardrails").checked = state.builderGuardrails;
    renderTOC();
    renderGlobalEngineBar();
    renderVibePlaybook();
    renderTroubleshooting();
    renderRosettaStone();
    renderComparisons();
    renderChapterPills();
    renderGlossary();
    renderBuilder();
    bindEvents();
    STUDIO.renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
