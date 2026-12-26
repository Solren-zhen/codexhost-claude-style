// Cross-platform Claude Style Studio (`page` capability: runs in Desktop and Web via mount(root, api)).
import {
  DEFAULT_SETTINGS,
  MASCOTS,
  PET_STATES,
  PRESETS,
  RECOMMENDED_FONTS,
  contrastRatio,
  createCustomScheme,
  loadBundledFontsCss,
  normalizeSettings,
  pickText,
  resolvePalette,
  sanitizeHex,
} from "../shared/presets.mjs";
import { PET_CSS, createAnimatedPet } from "../shared/pet.mjs";
import { playCue } from "../shared/sound.mjs";
import { EFFECTS_CSS, openBanScreen, requestNotificationPermission } from "../shared/effects.mjs";

const TABS = [
  { id: "appearance", label: { en: "Appearance & Fonts", "zh-CN": "外观与字体" } },
  { id: "companion", label: { en: "Pet & Easter Eggs", "zh-CN": "宠物与彩蛋" } },
  { id: "chat", label: { en: "Chat & Composer", "zh-CN": "对话与输入" } },
  { id: "workspace", label: { en: "Sidebar, Nav & Perf", "zh-CN": "侧栏、导览与性能" } },
];

export function mount(root, api) {
  let settings = normalizeSettings(DEFAULT_SETTINGS);
  let locale = api.locale || "en";
  let colorScheme = api.colorScheme || "light";
  let activeTab = "appearance";
  let previewState = "idle";
  let saveState = "saved";
  let lastSaveError = "";
  let savingChain = Promise.resolve();
  let saveTimer = null;
  let saveRevision = 0;
  let renderRaf = null;
  let showcasePetConfig = "";
  let previewPetConfig = "";
  let closeBanOverlay = null;

  const resolveAssetUrl = (relPath) => {
    if (typeof api?.assets?.url === "function") {
      try {
        return api.assets.url(relPath);
      } catch {
        // Fallback below
      }
    }
    try {
      return new URL(`../${relPath}`, import.meta.url).href;
    } catch {
      return null;
    }
  };

  const styleInject = document.createElement("style");
  styleInject.textContent = `${PET_CSS}\n${EFFECTS_CSS}`;
  root.appendChild(styleInject);

  loadBundledFontsCss(resolveAssetUrl)
    .then((fontsCss) => {
      if (api.signal.aborted || !fontsCss) return;
      styleInject.textContent = `${fontsCss}\n${PET_CSS}\n${EFFECTS_CSS}`;
    })
    .catch(() => {});

  const shell = document.createElement("div");
  shell.className = "cs-studio";
  root.appendChild(shell);

  let showcasePet = null;
  let previewPet = null;
  let syncPillEl = null;

  const zh = () => typeof locale === "string" && locale.toLowerCase().startsWith("zh");
  const tr = (en, cn) => (zh() ? cn : en);

  function updateSyncPillText() {
    if (!syncPillEl) return;
    const shortErr = lastSaveError.length > 140 ? `…${lastSaveError.slice(-140)}` : lastSaveError;
    const statusText = saveState === "saving"
      ? tr("Saving...", "保存中…")
      : saveState === "error"
        ? (shortErr ? `${tr("Save failed", "保存失败")}: ${shortErr}` : tr("Save failed", "保存失败"))
        : tr("Synced", "已双端同步");
    syncPillEl.textContent = `${api.hostTarget === "desktop" ? "Desktop" : "Web"} · ${colorScheme} · ${statusText}`;
    syncPillEl.title = lastSaveError || "";
  }

  function buildStoragePayload(s) {
    // Only persist keys that differ from DEFAULT_SETTINGS (plus themePreset) to stay well under host storage key/size limits.
    const out = { themePreset: s.themePreset };
    for (const [k, v] of Object.entries(s)) {
      if (k === "themePreset" || k === "usageLedger" || v === null || v === undefined) continue;
      const def = DEFAULT_SETTINGS[k];
      const same = Array.isArray(v) || typeof v === "object"
        ? JSON.stringify(v) === JSON.stringify(def)
        : v === def;
      if (!same) out[k] = v;
    }
    return out;
  }

  function scheduleRender() {
    if (api.signal.aborted || renderRaf !== null) return;
    renderRaf = requestAnimationFrame(() => {
      renderRaf = null;
      render();
    });
  }

  function queueSave(patch) {
    settings = normalizeSettings({ ...settings, ...patch });
    saveState = "saving";
    lastSaveError = "";
    updateSyncPillText();
    scheduleRender();
    const revision = ++saveRevision;
    if (saveTimer !== null) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      const snapshot = buildStoragePayload(settings);
      savingChain = savingChain
        .then(() => api.storage.set(snapshot))
        .then((persisted) => {
          if (api.signal.aborted || revision !== saveRevision) return;
          const nextNorm = normalizeSettings(persisted || settings);
          const changed = JSON.stringify(nextNorm) !== JSON.stringify(settings);
          settings = nextNorm;
          saveState = "saved";
          lastSaveError = "";
          if (changed) scheduleRender();
          else updateSyncPillText();
        })
        .catch((err) => {
          if (api.signal.aborted || revision !== saveRevision) return;
          saveState = "error";
          lastSaveError = err?.message ? String(err.message) : String(err || "");
          updateSyncPillText();
          // Roll back local state to the latest persisted snapshot so a failed write never poisons later saves.
          return api.storage.get()
            .then((stored) => {
              if (api.signal.aborted || revision !== saveRevision || !stored) return;
              settings = normalizeSettings(stored);
              scheduleRender();
              updateSyncPillText();
            })
            .catch(() => {});
        });
    }, 120);
  }

  function makeToggle(labelText, checked, onChange) {
    const label = document.createElement("label");
    label.className = "cs-toggle-row";
    const span = document.createElement("span");
    span.textContent = labelText;
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = Boolean(checked);
    input.addEventListener("change", () => onChange(input.checked));
    label.append(span, input);
    return label;
  }

  function makeSelectField(labelText, value, options, onChange) {
    const wrap = document.createElement("div");
    wrap.className = "cs-field";
    const lbl = document.createElement("label");
    lbl.className = "cs-field-label";
    lbl.textContent = labelText;
    const sel = document.createElement("select");
    sel.className = "cs-select";
    for (const opt of options) {
      const o = document.createElement("option");
      o.value = opt.id;
      o.textContent = opt.label ? pickText(opt.label, locale) : opt.text;
      if (opt.id === value) o.selected = true;
      sel.appendChild(o);
    }
    sel.addEventListener("change", () => onChange(sel.value));
    wrap.append(lbl, sel);
    return wrap;
  }

  function makeRangeField(labelText, value, min, max, step, unit, onChange) {
    const wrap = document.createElement("div");
    wrap.className = "cs-field";
    const hd = document.createElement("div");
    hd.className = "cs-range-hd";
    const lbl = document.createElement("span");
    lbl.className = "cs-field-label";
    lbl.textContent = labelText;
    const valEl = document.createElement("span");
    valEl.className = "cs-range-val";
    valEl.textContent = `${value}${unit}`;
    hd.append(lbl, valEl);
    const range = document.createElement("input");
    range.type = "range";
    range.className = "cs-range";
    range.min = String(min);
    range.max = String(max);
    range.step = String(step);
    range.value = String(value);
    range.addEventListener("input", () => {
      valEl.textContent = `${range.value}${unit}`;
    });
    range.addEventListener("change", () => onChange(range.value));
    wrap.append(hd, range);
    return wrap;
  }

  function makeColorField(labelText, value, fallbackHex, onChange) {
    const wrap = document.createElement("div");
    wrap.className = "cs-color-field";
    const lbl = document.createElement("span");
    lbl.className = "cs-field-label";
    lbl.textContent = labelText;
    const row = document.createElement("div");
    row.className = "cs-color-row";
    const picker = document.createElement("input");
    picker.type = "color";
    picker.value = sanitizeHex(value) || sanitizeHex(fallbackHex) || "#D97757";
    picker.addEventListener("change", () => onChange(picker.value));
    const text = document.createElement("input");
    text.type = "text";
    text.className = "cs-input cs-hex-input";
    text.placeholder = fallbackHex;
    text.value = value || "";
    const hint = document.createElement("span");
    hint.className = "cs-muted cs-small";
    hint.style.display = "none";
    hint.style.color = "#C94A38";
    text.addEventListener("change", () => {
      const raw = text.value.trim();
      if (!raw) {
        text.removeAttribute("aria-invalid");
        hint.style.display = "none";
        onChange("");
        return;
      }
      const clean = sanitizeHex(raw);
      if (!clean) {
        text.setAttribute("aria-invalid", "true");
        hint.textContent = tr("Use 6-digit hex, e.g. #D97757", "请输入 6 位十六进制色值，如 #D97757");
        hint.style.display = "block";
        return;
      }
      text.removeAttribute("aria-invalid");
      hint.style.display = "none";
      onChange(clean);
    });
    row.append(picker, text);
    wrap.append(lbl, row, hint);
    return wrap;
  }

  function renderFontRoleCard(roleKey, titleText, stack, recommended) {
    const card = document.createElement("div");
    card.className = "cs-subcard";
    const hd = document.createElement("div");
    hd.className = "cs-subcard-hd";
    const title = document.createElement("strong");
    title.textContent = titleText;
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "cs-mini-btn";
    resetBtn.textContent = tr("Reset", "恢复默认");
    resetBtn.disabled = stack.length === 0;
    resetBtn.addEventListener("click", () => queueSave({ [roleKey]: [] }));
    hd.append(title, resetBtn);
    card.appendChild(hd);

    const list = document.createElement("div");
    list.className = "cs-font-stack";
    if (stack.length === 0) {
      const empty = document.createElement("span");
      empty.className = "cs-muted cs-small";
      empty.textContent = tr("Following theme default", "跟随主题默认字体");
      list.appendChild(empty);
    } else {
      stack.forEach((fontName, idx) => {
        const pill = document.createElement("div");
        pill.className = "cs-font-pill";
        const name = document.createElement("span");
        name.textContent = fontName;
        name.style.fontFamily = `"${fontName}", sans-serif`;
        const ops = document.createElement("span");
        ops.className = "cs-font-ops";
        if (idx > 0) {
          const up = document.createElement("button");
          up.type = "button";
          up.className = "cs-mini-btn";
          up.textContent = "↑";
          up.setAttribute("aria-label", tr(`Move ${fontName} up`, `上移字体 ${fontName}`));
          up.addEventListener("click", () => {
            const next = [...stack];
            [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
            queueSave({ [roleKey]: next });
          });
          ops.appendChild(up);
        }
        if (idx < stack.length - 1) {
          const dn = document.createElement("button");
          dn.type = "button";
          dn.className = "cs-mini-btn";
          dn.textContent = "↓";
          dn.setAttribute("aria-label", tr(`Move ${fontName} down`, `下移字体 ${fontName}`));
          dn.addEventListener("click", () => {
            const next = [...stack];
            [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
            queueSave({ [roleKey]: next });
          });
          ops.appendChild(dn);
        }
        const rm = document.createElement("button");
        rm.type = "button";
        rm.className = "cs-mini-btn";
        rm.textContent = "×";
        rm.setAttribute("aria-label", tr(`Remove ${fontName}`, `移除字体 ${fontName}`));
        rm.addEventListener("click", () => {
          queueSave({ [roleKey]: stack.filter((_, i) => i !== idx) });
        });
        ops.appendChild(rm);
        pill.append(name, ops);
        list.appendChild(pill);
      });
    }
    card.appendChild(list);

    const addRow = document.createElement("div");
    addRow.className = "cs-inline-row";
    const input = document.createElement("input");
    input.type = "text";
    input.className = "cs-input";
    input.placeholder = tr("Add system font family...", "输入本机字体名回车添加…");
    const addFont = (name) => {
      const clean = String(name || "").trim();
      if (!clean || stack.includes(clean)) return;
      queueSave({ [roleKey]: [...stack, clean] });
    };
    input.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        addFont(input.value);
      }
    });
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "cs-btn cs-btn-ghost";
    addBtn.textContent = "+";
    addBtn.setAttribute("aria-label", tr(`Add font to ${titleText}`, `添加字体到${titleText}`));
    addBtn.addEventListener("click", () => addFont(input.value));
    addRow.append(input, addBtn);
    card.appendChild(addRow);

    const recRow = document.createElement("div");
    recRow.className = "cs-chip-group";
    for (const f of recommended) {
      if (stack.includes(f)) continue;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "cs-chip cs-chip-sm";
      chip.textContent = f;
      chip.addEventListener("click", () => addFont(f));
      recRow.appendChild(chip);
    }
    card.appendChild(recRow);
    return card;
  }

  function render() {
    if (api.signal.aborted) return;
    const prevScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const prevRootScroll = root.scrollTop || 0;
    shell.replaceChildren();

    const palette = resolvePalette(settings);
    const scheme = colorScheme === "dark" ? palette.dark : palette.light;
    shell.style.setProperty("--cs-preview-accent", palette.accent);

    // Header
    const header = document.createElement("header");
    header.className = "cs-header";
    const titleBox = document.createElement("div");
    const h1 = document.createElement("h1");
    h1.textContent = tr("Claude Style Studio", "Claude 风格工作台");
    const sub = document.createElement("p");
    sub.className = "cs-subtitle";
    sub.textContent = tr(
      "Visual tokens aligned with dsh-claude-style 0.23.5, adapted for CodexHost Web: pure white Claude canvas, blue prose links, neutral markdown surfaces, 18px composer, plus CodexHost-native palettes, fonts, mascots and motion controls.",
      "视觉令牌对齐 dsh-claude-style 0.23.5 并适配 CodexHost Web：Claude 纯白画布、蓝色正文链接、中性 Markdown 表面、18px 输入框，并保留 CodexHost 原生配色、字体、宠物与动效控制。"
    );
    titleBox.append(h1, sub);

    const headerActions = document.createElement("div");
    headerActions.className = "cs-header-actions";
    const syncPill = document.createElement("span");
    syncPill.className = "cs-pill";
    syncPillEl = syncPill;
    updateSyncPillText();
    const soundBtn = document.createElement("button");
    soundBtn.type = "button";
    soundBtn.className = "cs-btn";
    soundBtn.textContent = tr("Test Chime", "试听提示音");
    soundBtn.addEventListener("click", () => playCue(settings.soundCue === "off" ? "soft" : settings.soundCue, "complete", true));
    const exportBtn = document.createElement("button");
    exportBtn.type = "button";
    exportBtn.className = "cs-btn cs-btn-ghost";
    exportBtn.textContent = tr("Export JSON", "导出配置");
    exportBtn.addEventListener("click", () => {
      const payload = JSON.stringify(buildStoragePayload(settings), null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "claude-style-config.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    const importBtn = document.createElement("button");
    importBtn.type = "button";
    importBtn.className = "cs-btn cs-btn-ghost";
    importBtn.textContent = tr("Import JSON", "导入配置");
    importBtn.addEventListener("click", () => {
      const fi = document.createElement("input");
      fi.type = "file";
      fi.accept = "application/json,.json";
      fi.addEventListener("change", () => {
        const f = fi.files?.[0];
        if (!f || f.size > 512 * 1024) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
              queueSave(normalizeSettings(parsed));
            }
          } catch {
            lastSaveError = tr("Invalid JSON file", "JSON 格式无效");
            saveState = "error";
            updateSyncPillText();
          }
        };
        reader.readAsText(f);
      });
      fi.click();
    });
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "cs-btn cs-btn-ghost";
    resetBtn.textContent = tr("Reset", "恢复默认");
    resetBtn.addEventListener("click", () => {
      previewState = "idle";
      queueSave({ ...DEFAULT_SETTINGS });
    });
    headerActions.append(syncPill, soundBtn, exportBtn, importBtn, resetBtn);
    header.append(titleBox, headerActions);
    shell.appendChild(header);

    // Tabs
    const tabBar = document.createElement("nav");
    tabBar.className = "cs-tabs";
    tabBar.setAttribute("role", "tablist");
    TABS.forEach((tab, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cs-tab";
      btn.setAttribute("role", "tab");
      const isSelected = tab.id === activeTab;
      btn.setAttribute("aria-selected", isSelected ? "true" : "false");
      if (isSelected) btn.setAttribute("data-active", "true");
      btn.textContent = pickText(tab.label, locale);
      btn.addEventListener("click", () => {
        activeTab = tab.id;
        render();
      });
      btn.addEventListener("keydown", (ev) => {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
        ev.preventDefault();
        const nextIdx = (idx + (ev.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
        activeTab = TABS[nextIdx].id;
        render();
        tabBar.children[nextIdx]?.focus?.();
      });
      tabBar.appendChild(btn);
    });
    shell.appendChild(tabBar);

    // TAB 1: Appearance, Multi-Scheme Palettes, Fonts, Brand
    if (activeTab === "appearance") {
      const sec = document.createElement("section");
      sec.className = "cs-card";
      const hdRow = document.createElement("div");
      hdRow.className = "cs-subcard-hd";
      const h2 = document.createElement("h2");
      h2.textContent = tr("Editorial Palettes & Custom Schemes", "编辑风配色与自定义方案管理");
      const newSchemeBtn = document.createElement("button");
      newSchemeBtn.type = "button";
      newSchemeBtn.className = "cs-btn";
      newSchemeBtn.textContent = tr("+ New Scheme", "+ 新建配色方案");
      newSchemeBtn.addEventListener("click", () => {
        const created = createCustomScheme(
          palette.baseId || "claude",
          tr(`Scheme ${settings.paletteSchemes.length + 1}`, `自定义方案 ${settings.paletteSchemes.length + 1}`)
        );
        queueSave({
          paletteSchemes: [...settings.paletteSchemes, created],
          themePreset: created.id,
        });
      });
      hdRow.append(h2, newSchemeBtn);
      sec.appendChild(hdRow);

      // WCAG Contrast Readout
      const textRatio = contrastRatio(scheme.text, scheme.bg);
      const accentRatio = contrastRatio(palette.accent, scheme.bg);
      const wcagRow = document.createElement("div");
      wcagRow.className = "cs-wcag-row";
      const mkBadge = (label, ratio, min) => {
        const b = document.createElement("span");
        b.className = "cs-wcag-badge";
        b.setAttribute("data-ok", ratio >= min ? "true" : "false");
        b.textContent = `${label}: ${ratio.toFixed(2)}:1 ${ratio >= min ? "✓ AA" : "⚠ < " + min + ":1"}`;
        return b;
      };
      wcagRow.append(
        mkBadge(tr("Text / Canvas", "正文 / 背景"), textRatio, 4.5),
        mkBadge(tr("Accent / Canvas", "强调色 / 背景"), accentRatio, 3.0)
      );
      sec.appendChild(wcagRow);

      // Built-in presets + Custom schemes grid
      const presetGrid = document.createElement("div");
      presetGrid.className = "cs-preset-grid";
      for (const p of PRESETS) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "cs-preset-card";
        if (p.id === settings.themePreset) card.setAttribute("data-active", "true");
        const swatches = document.createElement("div");
        swatches.className = "cs-swatches";
        for (const hex of [p.light.bg, p.light.sidebar, p.accent, p.dark.bg]) {
          const dot = document.createElement("span");
          dot.className = "cs-swatch-dot";
          dot.style.background = hex;
          swatches.appendChild(dot);
        }
        const nameEl = document.createElement("div");
        nameEl.className = "cs-preset-name";
        nameEl.textContent = pickText(p.name, locale);
        const tagEl = document.createElement("div");
        tagEl.className = "cs-preset-tag";
        tagEl.textContent = pickText(p.tagline, locale);
        card.append(swatches, nameEl, tagEl);
        card.addEventListener("click", () => queueSave({ themePreset: p.id }));
        presetGrid.appendChild(card);
      }

      for (const cs of settings.paletteSchemes) {
        const base = PRESETS.find((p) => p.id === cs.base) || PRESETS[0];
        const card = document.createElement("div");
        card.className = "cs-preset-card";
        card.setAttribute("role", "button");
        card.tabIndex = 0;
        if (cs.id === settings.themePreset) card.setAttribute("data-active", "true");
        card.addEventListener("click", () => queueSave({ themePreset: cs.id }));
        card.addEventListener("keydown", (e) => {
          if (e.target === card && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            queueSave({ themePreset: cs.id });
          }
        });
        const swatches = document.createElement("div");
        swatches.className = "cs-swatches";
        for (const hex of [cs.lightBg || base.light.bg, cs.accent || base.accent, cs.darkBg || base.dark.bg, cs.codeBg || base.light.codeBg]) {
          const dot = document.createElement("span");
          dot.className = "cs-swatch-dot";
          dot.style.background = hex;
          swatches.appendChild(dot);
        }
        const nameEl = document.createElement("div");
        nameEl.className = "cs-preset-name";
        nameEl.textContent = cs.name;
        const ops = document.createElement("div");
        ops.className = "cs-scheme-ops";
        const dupBtn = document.createElement("button");
        dupBtn.type = "button";
        dupBtn.className = "cs-mini-btn";
        dupBtn.textContent = tr("Copy", "复制");
        dupBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const copy = { ...cs, id: `scheme-${Date.now().toString(36)}`, name: `${cs.name} ${tr("Copy", "副本")}` };
          queueSave({ paletteSchemes: [...settings.paletteSchemes, copy], themePreset: copy.id });
        });
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "cs-mini-btn";
        delBtn.textContent = tr("Delete", "删除");
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const remaining = settings.paletteSchemes.filter((x) => x.id !== cs.id);
          queueSave({
            paletteSchemes: remaining,
            themePreset: settings.themePreset === cs.id ? "claude" : settings.themePreset,
          });
        });
        ops.append(dupBtn, delBtn);
        card.append(swatches, nameEl, ops);
        presetGrid.appendChild(card);
      }
      sec.appendChild(presetGrid);

      // Active Custom Scheme Editor
      const activeCustom = settings.paletteSchemes.find((x) => x.id === settings.themePreset);
      if (activeCustom) {
        const editor = document.createElement("div");
        editor.className = "cs-subcard";
        const updateScheme = (patch) => {
          const nextList = settings.paletteSchemes.map((x) => (x.id === activeCustom.id ? { ...x, ...patch } : x));
          queueSave({ paletteSchemes: nextList });
        };
        const edGrid = document.createElement("div");
        edGrid.className = "cs-form-grid";
        const nameField = document.createElement("div");
        nameField.className = "cs-field";
        const nLbl = document.createElement("label");
        nLbl.className = "cs-field-label";
        nLbl.textContent = tr("Scheme Name", "方案名称");
        const nInput = document.createElement("input");
        nInput.type = "text";
        nInput.className = "cs-input";
        nInput.value = activeCustom.name;
        nInput.addEventListener("change", () => updateScheme({ name: nInput.value.trim() || activeCustom.name }));
        nameField.append(nLbl, nInput);
        edGrid.append(
          nameField,
          makeSelectField(
            tr("Base Preset", "基准预设"),
            activeCustom.base,
            PRESETS.filter((p) => p.id !== "off").map((p) => ({ id: p.id, label: p.name })),
            (v) => updateScheme({ base: v })
          ),
          makeSelectField(
            tr("Dark Mode Borders", "深色描边风格"),
            activeCustom.darkEdges,
            [
              { id: "highlight", text: tr("Highlight Border", "高光描边") },
              { id: "flat", text: tr("Flat Border", "平色描边") },
            ],
            (v) => updateScheme({ darkEdges: v })
          )
        );
        const edColors = document.createElement("div");
        edColors.className = "cs-color-grid";
        edColors.append(
          makeColorField(tr("Scheme Accent", "方案强调色"), activeCustom.accent, palette.accent, (v) => updateScheme({ accent: v })),
          makeColorField(tr("Scheme Light Canvas", "方案浅色背景"), activeCustom.lightBg, palette.light.bg, (v) => updateScheme({ lightBg: v })),
          makeColorField(tr("Scheme Dark Canvas", "方案深色背景"), activeCustom.darkBg, palette.dark.bg, (v) => updateScheme({ darkBg: v })),
          makeColorField(tr("Scheme Code Tint", "方案代码块底色"), activeCustom.codeBg, palette.light.codeBg, (v) => updateScheme({ codeBg: v }))
        );
        editor.append(edGrid, edColors);
        sec.appendChild(editor);
      }

      // Quick color overrides + Opacity & UI Font Size sliders
      const colorGrid = document.createElement("div");
      colorGrid.className = "cs-color-grid";
      colorGrid.append(
        makeColorField(tr("Quick Accent Override", "快捷强调色覆盖"), settings.customAccent, palette.accent, (v) => queueSave({ customAccent: v })),
        makeColorField(tr("Light Canvas", "浅色画布"), settings.customLightBg, palette.light.bg, (v) => queueSave({ customLightBg: v })),
        makeColorField(tr("Dark Canvas", "深色画布"), settings.customDarkBg, palette.dark.bg, (v) => queueSave({ customDarkBg: v })),
        makeColorField(tr("Code Tint", "代码块底色"), settings.customCodeBg, palette.light.codeBg, (v) => queueSave({ customCodeBg: v }))
      );
      sec.appendChild(colorGrid);

      const sliderGrid = document.createElement("div");
      sliderGrid.className = "cs-form-grid";
      sliderGrid.append(
        makeToggle(
          tr("Use CodexHost wallpaper (off to configure Theme Background)", "使用 CodexHost 原生壁纸（关闭后可配置主题背景）"),
          settings.useHostWallpaper,
          (v) => queueSave({ useHostWallpaper: v })
        ),
        makeRangeField(tr("Interface Font Size", "独立界面字号"), settings.interfaceFontSize, 80, 160, 5, "%", (v) => queueSave({ interfaceFontSize: v }))
      );
      sliderGrid.append(
        makeSelectField(
          tr("Typography Preset", "字体预设"),
          settings.typography,
          [
            { id: "editorial", text: tr("Claude Editorial (Latin Serif + CJK Sans)", "Claude 原版混排（英衬线 + 中无衬线）") },
            { id: "serif", text: tr("Full Editorial Serif", "全衬线书卷阅读") },
            { id: "humanist", text: tr("Modern Humanist Sans", "现代人文无衬线（苹方 / 鸿蒙 / MiSans）") },
            { id: "cjk-song", text: tr("Classic Songti Serif", "典雅宋体精读（思源宋体 / 宋体）") },
            { id: "cjk-kai", text: tr("Calligraphic WenKai", "温润楷体笔记（霞鹜文楷 / 楷体）") },
            { id: "rounded", text: tr("Soft Rounded Sans", "轻盈圆体（SF Rounded / 幼圆）") },
            { id: "mono", text: tr("Technical Mono", "等宽极客风（JetBrains / Maple Mono）") },
            { id: "system", text: tr("Host Default", "跟随宿主默认") },
          ],
          (v) => queueSave({ typography: v })
        ),
        makeSelectField(
          tr("Font Weight", "字体粗细"),
          settings.fontWeight,
          [
            { id: "theme", text: tr("Theme Default", "跟随主题默认") },
            { id: "300", text: tr("300 Light", "300 纤细") },
            { id: "400", text: tr("400 Regular", "400 标准") },
            { id: "500", text: tr("500 Medium", "500 适中") },
            { id: "600", text: tr("600 SemiBold", "600 偏粗") },
          ],
          (v) => queueSave({ fontWeight: v })
        ),
      );
      sec.appendChild(sliderGrid);

      // Theme Background entry stays visible even while CodexHost's own wallpaper is active,
      // so users can always find it and understand how to enable it.
      const bgCard = document.createElement("div");
      bgCard.className = "cs-subcard cs-bg-card";
      if (settings.useHostWallpaper) bgCard.setAttribute("data-disabled", "true");
      const bgHead = document.createElement("div");
      bgHead.className = "cs-subcard-hd";
      const bgTitle = document.createElement("strong");
      bgTitle.textContent = tr("Theme Background", "主题背景");
      const bgBadge = document.createElement("span");
      bgBadge.className = "cs-wcag-badge";
      bgBadge.setAttribute("data-ok", settings.useHostWallpaper ? "true" : "false");
      bgBadge.textContent = settings.useHostWallpaper
        ? tr("CodexHost wallpaper active", "沿用 CodexHost 原生壁纸")
        : tr("Plugin background active", "插件背景已启用");
      bgHead.append(bgTitle, bgBadge);
      const bgHint = document.createElement("p");
      bgHint.className = "cs-muted cs-small";
      bgHint.textContent = settings.useHostWallpaper
        ? tr(
            "CodexHost's own wallpaper is kept untouched. Turn off “Use CodexHost wallpaper” above to pick a built-in ambient background, upload a custom local wallpaper, or tune opacity and blur.",
            "CodexHost 原生壁纸保持原样、不会被替换。关闭上方「使用 CodexHost 原生壁纸」后，即可选择内置主题背景、上传自定义本地壁纸，并调整不透明度与模糊度。"
          )
        : tr(
            "Choose a built-in ambient background or upload a custom local wallpaper below.",
            "可选择内置氛围背景，或在下方上传自定义本地壁纸。"
          );
      const bgGrid = document.createElement("div");
      bgGrid.className = "cs-form-grid";
      const bgOpacityField = makeRangeField(tr("Background Opacity (for wallpapers)", "背景不透明度（透出壁纸）"), settings.backgroundOpacity, 0, 100, 5, "%", (v) => queueSave({ backgroundOpacity: v }));
      const bgSelectField = makeSelectField(
        tr("Ambient Theme Background", "内置主题背景"),
        settings.themeBackground,
        [
          { id: "none", text: tr("None", "无") },
          { id: "warm-aurora", text: tr("Warm Terracotta Aurora", "暖陶土极光") },
          { id: "prism-mist", text: tr("Obsidian Prism Mist", "黑曜棱光微雾") },
          { id: "forest-glass", text: tr("Forest Bokeh Glass", "森屿柔焦") },
          { id: "midnight-silk", text: tr("Midnight Silk Glow", "午夜绸光") },
          { id: "custom", text: tr("Custom Local Wallpaper", "自定义本地壁纸") },
        ],
        (v) => queueSave({ themeBackground: v })
      );
      const bgBlurField = makeRangeField(tr("Theme Background Blur", "主题背景模糊度"), settings.backgroundBlur, 0, 24, 2, "px", (v) => queueSave({ backgroundBlur: v }));
      if (settings.useHostWallpaper) {
        for (const field of [bgOpacityField, bgSelectField, bgBlurField]) {
          for (const input of field.querySelectorAll("input, select")) input.disabled = true;
        }
      }
      bgGrid.append(bgOpacityField, bgSelectField, bgBlurField);
      bgCard.append(bgHead, bgHint, bgGrid);
      sec.appendChild(bgCard);

      if (!settings.useHostWallpaper && (settings.themeBackground === "custom" || settings.customBgDataUrl)) {
        const bgRow = document.createElement("div");
        bgRow.className = "cs-inline-row";
        bgRow.style.marginTop = "10px";
        const bgFile = document.createElement("input");
        bgFile.type = "file";
        bgFile.accept = "image/png,image/jpeg,image/webp";
        bgFile.className = "cs-input";
        bgFile.addEventListener("change", async () => {
          const f = bgFile.files?.[0];
          if (!f) return;
          if (f.size > 20 * 1024 * 1024) {
            lastSaveError = tr("Wallpaper file must be <= 20MB", "壁纸原图不能超过 20MB");
            saveState = "error";
            updateSyncPillText();
            bgFile.value = "";
            return;
          }
          try {
            const readRaw = () =>
              new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => (typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("read failed")));
                reader.onerror = () => reject(new Error("read failed"));
                reader.readAsDataURL(f);
              });

            const rawUrl = await readRaw();
            // Small files (<= 360KB) can be stored directly without re-encoding
            if (rawUrl.length <= 490_000) {
              queueSave({ themeBackground: "custom", customBgDataUrl: rawUrl });
              return;
            }

            // Auto-downscale & compress large wallpapers in-browser so any photo uploads smoothly
            const img = await new Promise((resolve, reject) => {
              const el = new Image();
              el.onload = () => resolve(el);
              el.onerror = () => reject(new Error("image decode failed"));
              el.src = rawUrl;
            });

            const maxTargetChars = 480_000;
            const attempts = [
              { maxDim: 1920, q: 0.84 },
              { maxDim: 1920, q: 0.70 },
              { maxDim: 1440, q: 0.72 },
              { maxDim: 1280, q: 0.62 },
              { maxDim: 1080, q: 0.56 },
            ];
            let compressed = "";
            for (const { maxDim, q } of attempts) {
              const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
              const w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
              const h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
              const canvas = document.createElement("canvas");
              canvas.width = w;
              canvas.height = h;
              const ctx = canvas.getContext("2d");
              if (!ctx) break;
              ctx.drawImage(img, 0, 0, w, h);
              let out = canvas.toDataURL("image/webp", q);
              if (!out.startsWith("data:image/webp")) out = canvas.toDataURL("image/jpeg", q);
              compressed = out;
              if (out.length <= maxTargetChars) break;
            }
            if (compressed && compressed.length <= 1_800_000) {
              queueSave({ themeBackground: "custom", customBgDataUrl: compressed });
            } else {
              lastSaveError = tr("Wallpaper compression failed", "壁纸压缩失败，请换一张图片重试");
              saveState = "error";
              updateSyncPillText();
            }
          } catch {
            lastSaveError = tr("Failed to read wallpaper image", "读取壁纸图片失败");
            saveState = "error";
            updateSyncPillText();
          } finally {
            bgFile.value = "";
          }
        });
        bgRow.appendChild(bgFile);
        if (settings.customBgDataUrl) {
          const clrBg = document.createElement("button");
          clrBg.type = "button";
          clrBg.className = "cs-btn cs-btn-ghost";
          clrBg.textContent = tr("Clear Wallpaper", "清除壁纸");
          clrBg.addEventListener("click", () => queueSave({ customBgDataUrl: "", themeBackground: "none" }));
          bgRow.appendChild(clrBg);
        }
        sec.appendChild(bgRow);
      }
      shell.appendChild(sec);

      // 3-Role Font Stack Cards
      const fontSec = document.createElement("section");
      fontSec.className = "cs-card";
      const fontH2 = document.createElement("h2");
      fontH2.textContent = tr("Three-Role Font Stacks (Prose / UI / Code)", "三栏自定义字体栈（正文 / 界面 / 代码）");
      fontSec.appendChild(fontH2);
      const fontGrid = document.createElement("div");
      fontGrid.className = "cs-three-col";
      fontGrid.append(
        renderFontRoleCard("fontProse", tr("Prose Font", "正文字体"), settings.fontProse, RECOMMENDED_FONTS.prose),
        renderFontRoleCard("fontUi", tr("Interface Font", "界面字体"), settings.fontUi, RECOMMENDED_FONTS.ui),
        renderFontRoleCard("fontCode", tr("Code Font", "代码字体"), settings.fontCode, RECOMMENDED_FONTS.code)
      );
      fontSec.appendChild(fontGrid);
      shell.appendChild(fontSec);

      // Custom Brand Lockup
      const brandSec = document.createElement("section");
      brandSec.className = "cs-card";
      const brandH2 = document.createElement("h2");
      brandH2.textContent = tr("Custom Brand Name & Logo Mark", "自定义品牌名称与 Logo 标志");
      brandSec.appendChild(brandH2);
      const brandGrid = document.createElement("div");
      brandGrid.className = "cs-form-grid";
      const bnField = document.createElement("div");
      bnField.className = "cs-field";
      const bnLbl = document.createElement("label");
      bnLbl.className = "cs-field-label";
      bnLbl.textContent = tr("Brand Name", "品牌名称");
      const bnIn = document.createElement("input");
      bnIn.type = "text";
      bnIn.className = "cs-input";
      bnIn.placeholder = tr("e.g. Claude Code Studio", "例如：Claude Code Studio");
      bnIn.value = settings.brandName;
      bnIn.addEventListener("change", () => queueSave({ brandName: bnIn.value }));
      bnField.append(bnLbl, bnIn);

      const uploadField = document.createElement("div");
      uploadField.className = "cs-field";
      const upLbl = document.createElement("label");
      upLbl.className = "cs-field-label";
      upLbl.textContent = tr("Logo Image (PNG/SVG/WebP ≤ 2MB)", "上传标志图片（PNG/SVG/WebP ≤ 2MB）");
      const upRow = document.createElement("div");
      upRow.className = "cs-inline-row";
      const fileIn = document.createElement("input");
      fileIn.type = "file";
      fileIn.accept = "image/png,image/svg+xml,image/webp";
      fileIn.className = "cs-input";
      const uploadHint = document.createElement("span");
      uploadHint.className = "cs-muted cs-small";
      uploadHint.style.display = "none";
      uploadHint.style.color = "#C94A38";
      fileIn.addEventListener("change", () => {
        const f = fileIn.files?.[0];
        if (!f) return;
        if (f.size > 2 * 1024 * 1024) {
          uploadHint.textContent = tr("File exceeds 2MB limit.", "图片超过 2MB 大小限制。");
          uploadHint.style.display = "block";
          fileIn.value = "";
          return;
        }
        uploadHint.style.display = "none";
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") queueSave({ brandMarkDataUrl: reader.result });
        };
        reader.readAsDataURL(f);
      });
      uploadField.appendChild(uploadHint);
      upRow.appendChild(fileIn);
      if (settings.brandMarkDataUrl) {
        const clr = document.createElement("button");
        clr.type = "button";
        clr.className = "cs-btn cs-btn-ghost";
        clr.textContent = tr("Clear", "移除");
        clr.addEventListener("click", () => queueSave({ brandMarkDataUrl: "" }));
        upRow.appendChild(clr);
      }
      uploadField.append(upLbl, upRow);

      brandGrid.append(
        bnField,
        uploadField,
        makeSelectField(
          tr("Logo Color Mode", "标志颜色模式"),
          settings.brandInk,
          [
            { id: "original", text: tr("Original", "标志原色") },
            { id: "accent", text: tr("Accent Color", "跟随强调色") },
            { id: "text", text: tr("Text Color", "跟随文字色") },
          ],
          (v) => queueSave({ brandInk: v })
        )
      );
      brandSec.appendChild(brandGrid);
      brandSec.appendChild(
        makeToggle(
          tr("Replace top-left CodexHost logo with Claude mark & wordmark", "将左上角 CodexHost 替换为原版 Claude 图标与文字标志"),
          settings.replaceBrand,
          (v) => queueSave({ replaceBrand: v })
        )
      );
      shell.appendChild(brandSec);
    }

    // TAB 2: Pet Lab & Easter Eggs
    if (activeTab === "companion") {
      const petSec = document.createElement("section");
      petSec.className = "cs-card";
      const petH2 = document.createElement("h2");
      petH2.textContent = tr("Interactive Companion Pet Lab", "动态桌面小宠物实验室");
      petSec.appendChild(petH2);

      const petLab = document.createElement("div");
      petLab.className = "cs-pet-lab";
      const stage = document.createElement("div");
      stage.className = "cs-pet-stage";
      stage.style.background = scheme.surface;
      stage.style.borderColor = scheme.border;

      const showcaseConfig = [
        settings.mascot,
        settings.mascotStyle,
        previewState,
        locale,
        settings.mascotChatter,
        settings.reduceMotion,
        palette.accent,
        scheme.text,
        scheme.muted,
        scheme.elevated,
        scheme.border,
      ].join("|");
      if (showcasePet && showcasePetConfig !== showcaseConfig) {
        showcasePet.destroy();
        showcasePet = null;
      }
      if (!showcasePet) {
        showcasePet = createAnimatedPet({
          mascot: settings.mascot,
          mascotStyle: settings.mascotStyle,
          resolveAssetUrl,
          state: previewState,
          locale,
          chatter: settings.mascotChatter,
          reduceMotion: settings.reduceMotion,
          size: "lg",
          accent: palette.accent,
          ink: scheme.text,
          muted: scheme.muted,
          surface: scheme.elevated,
          border: scheme.border,
          onClick: (_ev, side) => {
            showcasePet.poke(tr("Ready to ship!", "干劲满满！"), side);
            playCue(settings.soundCue, "pet");
          },
          onDragMove: () => {},
        });
        showcasePetConfig = showcaseConfig;
      }

      const activeMeta = MASCOTS.find((m) => m.id === settings.mascot) || MASCOTS[0];
      const cap = document.createElement("div");
      cap.className = "cs-stage-caption";
      cap.textContent = pickText(activeMeta.name, locale);
      const subCap = document.createElement("div");
      subCap.className = "cs-muted cs-small";
      subCap.textContent = tr("Click to poke · 4× click to tickle · Drag to play drag animation · Double-click to reset", "点击戳一戳 · 连点 4 次挠痒痒 · 按住拖动播放拖拽帧 · 双击归位");
      stage.append(showcasePet.el, cap, subCap);

      const controls = document.createElement("div");
      controls.className = "cs-pet-controls";
      const mascotGrid = document.createElement("div");
      mascotGrid.className = "cs-chip-group";
      for (const m of MASCOTS) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cs-chip";
        if (m.id === settings.mascot) b.setAttribute("data-active", "true");
        b.textContent = pickText(m.name, locale);
        b.addEventListener("click", () => queueSave({ mascot: m.id }));
        mascotGrid.appendChild(b);
      }

      const stateGrid = document.createElement("div");
      stateGrid.className = "cs-chip-group";
      for (const st of PET_STATES) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cs-chip cs-chip-sm";
        if (st.id === previewState) b.setAttribute("data-active", "true");
        b.textContent = pickText(st.label, locale);
        b.addEventListener("click", () => {
          previewState = st.id;
          showcasePet.update({ state: st.id });
          if (previewPet) previewPet.update({ state: st.id });
          showcasePet.flashBubble(pickText(st.bubble, locale), 2400);
          for (const el of stateGrid.children) el.removeAttribute("data-active");
          b.setAttribute("data-active", "true");
        });
        stateGrid.appendChild(b);
      }

      const petGrid = document.createElement("div");
      petGrid.className = "cs-form-grid";
      petGrid.append(
        makeSelectField(
          tr("Pet Art Style", "宠物画风"),
          settings.mascotStyle,
          [
            { id: "pixel", text: tr("Original Pixel Art", "原版像素帧动画") },
            { id: "vector", text: tr("Vector SVG", "轻量矢量 SVG") },
          ],
          (v) => queueSave({ mascotStyle: v })
        ),
        makeSelectField(
          tr("Pet Display Scope", "小宠物显示范围"),
          settings.mascotScope,
          [
            { id: "all", text: tr("Home & Conversations", "首页与对话页") },
            { id: "home", text: tr("New Conversation Home Only", "仅空对话首页") },
          ],
          (v) => queueSave({ mascotScope: v })
        )
      );

      const tagField = document.createElement("div");
      tagField.className = "cs-field";
      const tagLbl = document.createElement("label");
      tagLbl.className = "cs-field-label";
      tagLbl.textContent = tr("Empty-thread Welcome Ribbon", "新对话顶部欢迎语");
      const tagIn = document.createElement("input");
      tagIn.type = "text";
      tagIn.className = "cs-input";
      tagIn.placeholder = tr("Optional hero banner text", "可选：例如 专注当下，写点耐看的代码");
      tagIn.value = settings.welcomeTagline;
      tagIn.addEventListener("change", () => queueSave({ welcomeTagline: tagIn.value }));
      tagField.append(tagLbl, tagIn);

      controls.append(
        mascotGrid,
        stateGrid,
        petGrid,
        tagField,
        makeToggle(tr("Thought bubbles & click quips", "小宠物悬停与点击状态气泡"), settings.mascotChatter, (v) => queueSave({ mascotChatter: v }))
      );
      petLab.append(stage, controls);
      petSec.appendChild(petLab);
      shell.appendChild(petSec);

      // Home Ripple & Account-Hold Easter Egg
      const funSec = document.createElement("section");
      funSec.className = "cs-card";
      const funH2 = document.createElement("h2");
      funH2.textContent = tr("Home Ripple & Account-Hold Easter Egg", "首页水波纹背景与封号彩蛋");
      funSec.appendChild(funH2);
      const funGrid = document.createElement("div");
      funGrid.className = "cs-form-grid";
      funGrid.append(
        makeSelectField(
          tr("Account-Hold Easter Egg (Ctrl/Cmd+Alt+B)", "封号彩蛋语言（Ctrl/Cmd+Alt+B 触发）"),
          settings.banLocale,
          [
            { id: "en", text: tr("English (Original Claude)", "英文原版") },
            { id: "zh", text: tr("Chinese", "简体中文") },
            { id: "off", text: tr("Disabled", "关闭") },
          ],
          (v) => queueSave({ banLocale: v })
        )
      );
      const funToggles = document.createElement("div");
      funToggles.className = "cs-toggle-grid";
      funToggles.appendChild(
        makeToggle(tr("Home glyph ripple background (interactive ASCII canvas)", "首页水波纹字符背景（点击与移动荡开水波）"), settings.homeRipple, (v) => queueSave({ homeRipple: v }))
      );
      const banBtn = document.createElement("button");
      banBtn.type = "button";
      banBtn.className = "cs-btn cs-btn-ghost cs-clear-colors";
      banBtn.textContent = tr("Preview Account-Hold Easter Egg Screen", "立即预览封号彩蛋页面");
      banBtn.addEventListener("click", () => {
        if (closeBanOverlay) closeBanOverlay();
        closeBanOverlay = openBanScreen({
          doc: document,
          locale: settings.banLocale === "off" ? (zh() ? "zh" : "en") : settings.banLocale,
          dark: colorScheme === "dark",
          accent: palette.accent,
          onClose: () => {
            closeBanOverlay = null;
          },
        });
      });
      funSec.append(funGrid, funToggles, banBtn);
      shell.appendChild(funSec);
    }

    // TAB 3: Chat UX & Composer
    if (activeTab === "chat") {
      const chatSec = document.createElement("section");
      chatSec.className = "cs-card";
      const chatH2 = document.createElement("h2");
      chatH2.textContent = tr("Conversation Flow & Composer Enhancements", "对话流交互与输入框增强");
      chatSec.appendChild(chatH2);

      const grid = document.createElement("div");
      grid.className = "cs-form-grid";
      grid.append(
        makeSelectField(
          tr("Conversation Reading Width", "对话阅读宽度"),
          settings.conversationWidth,
          [
            { id: "1", text: tr("100% Full", "100% 全宽") },
            { id: "0.85", text: tr("85% Balanced", "85% 均衡") },
            { id: "0.7", text: tr("70% Focused", "70% 聚焦") },
            { id: "0.6", text: tr("60% Narrow Editorial", "60% 窄栏精读") },
          ],
          (v) => queueSave({ conversationWidth: v })
        ),
        makeSelectField(
          tr("Composer Bottom Spacing", "输入框底部留白"),
          settings.composerGap,
          [
            { id: "compact", text: tr("Compact", "紧凑") },
            { id: "theme", text: tr("Balanced", "均衡") },
            { id: "roomy", text: tr("Roomy", "宽松") },
          ],
          (v) => queueSave({ composerGap: v })
        ),
        makeSelectField(
          tr("Message Send Animation", "消息发送动效"),
          settings.chatSend,
          [
            { id: "off", text: tr("Off (Recommended)", "关闭（推荐）") },
            { id: "grow", text: tr("Subtle Grow in Place", "轻柔原地淡入") },
          ],
          (v) => queueSave({ chatSend: v })
        ),
        makeSelectField(
          tr("Reasoning Display Mode", "思考内容显示模式"),
          settings.reasoningDisplay,
          [
            { id: "stepped", text: tr("2-Line Stepped Window", "两行步进窗口") },
            { id: "continuous", text: tr("Continuous Stream", "连续展开") },
            { id: "collapsed", text: tr("Keep Collapsed", "保持折叠") },
          ],
          (v) => queueSave({ reasoningDisplay: v })
        ),
        makeSelectField(
          tr("Process Rows Layout", "过程行布局"),
          settings.processRows,
          [
            { id: "flat", text: tr("Flat (Host Default)", "默认平铺") },
            { id: "column", text: tr("Compact Bordered Card", "紧凑边框卡片列") },
          ],
          (v) => queueSave({ processRows: v })
        ),
        makeSelectField(
          tr("Smooth Composer Caret", "输入框丝滑光标"),
          settings.caretMotion,
          [
            { id: "typing", text: tr("Smooth Gliding Caret", "平滑滑动光标") },
            { id: "off", text: tr("Browser Native", "浏览器原生光标") },
          ],
          (v) => queueSave({ caretMotion: v })
        )
      );

      const toggles = document.createElement("div");
      toggles.className = "cs-toggle-grid";
      toggles.append(
        makeToggle(tr("Claude-style native model & effort picker", "Claude 风格模型与思考强度菜单"), settings.effortPicker, (v) => queueSave({ effortPicker: v })),
        makeToggle(tr("Magnetic effort detent markers", "显示思考强度磁吸刻度"), settings.effortPickerMagnetic, (v) => queueSave({ effortPickerMagnetic: v })),
        makeToggle(tr("Picker transitions and motion", "启用菜单过渡动效"), settings.effortPickerMotion, (v) => queueSave({ effortPickerMotion: v })),
        makeToggle(tr("Streaming character fade-in (Highlight API)", "流式回复逐字淡入（Highlight API）"), settings.chatReveal, (v) => queueSave({ chatReveal: v })),
        makeToggle(tr("Composer live Markdown & Math preview", "输入框草稿 Markdown 与数学公式实时预览"), settings.composerMarkdown, (v) => queueSave({ composerMarkdown: v })),
        makeToggle(tr("Merge consecutive file tool rows", "自动合并连续的文件读写/搜索工具行"), settings.chatFilesMerge, (v) => queueSave({ chatFilesMerge: v })),
        makeToggle(tr("Auto-anchor viewport when answer starts", "回答开始时自动锚定当前提问位置"), settings.answerAnchor, (v) => queueSave({ answerAnchor: v }))
      );

      chatSec.append(grid, toggles);
      shell.appendChild(chatSec);

      // Card Polish
      const teleSec = document.createElement("section");
      teleSec.className = "cs-card";
      const teleH2 = document.createElement("h2");
      teleH2.textContent = tr("Card & Effort Visual Polish", "推理力度与审批卡片美化");
      teleSec.appendChild(teleH2);

      const teleToggles = document.createElement("div");
      teleToggles.className = "cs-toggle-grid";
      teleToggles.append(
        makeToggle(tr("Reasoning effort color accent", "推理力度按钮按档位着色"), settings.effortAccent, (v) => queueSave({ effortAccent: v })),
        makeToggle(tr("Editorial approval & question card polish", "审批与问题卡片 Claude 风格美化"), settings.questionCard, (v) => queueSave({ questionCard: v }))
      );

      teleSec.appendChild(teleToggles);
      shell.appendChild(teleSec);
    }

    // TAB 4: Sidebar, Nav, Notifications & Perf
    if (activeTab === "workspace") {
      const wsSec = document.createElement("section");
      wsSec.className = "cs-card";
      const wsH2 = document.createElement("h2");
      wsH2.textContent = tr("Sidebar, Turn Navigator, Notifications & Performance", "侧栏交互、对话导览、通知与性能优化");
      wsSec.appendChild(wsH2);

      const grid = document.createElement("div");
      grid.className = "cs-form-grid";
      grid.append(
        makeSelectField(
          tr("Turn Navigator Position", "消息导航栏位置"),
          settings.turnNavPosition,
          [
            { id: "right-center", text: tr("Right Center", "右侧居中") },
            { id: "left-center", text: tr("Left Center", "左侧居中") },
            { id: "left-top", text: tr("Top Left", "左上角") },
          ],
          (v) => queueSave({ turnNavPosition: v })
        ),
        makeSelectField(
          tr("Sidebar Density", "侧边栏列表密度"),
          settings.sidebarDensity,
          [
            { id: "relaxed", text: tr("Relaxed", "舒展") },
            { id: "compact", text: tr("Compact", "紧凑") },
          ],
          (v) => queueSave({ sidebarDensity: v })
        ),
        makeSelectField(
          tr("Corner Style", "界面圆角风格"),
          settings.cornerStyle,
          [
            { id: "sharp", text: tr("Sharp", "锐利紧凑") },
            { id: "default", text: tr("Default (Editorial)", "默认均衡") },
            { id: "soft", text: tr("Soft Rounded", "柔和圆润") },
          ],
          (v) => queueSave({ cornerStyle: v })
        ),
        makeSelectField(
          tr("Sidebar Glass Material", "侧边栏玻璃材质（切换即自动启用）"),
          settings.sidebarGlassStyle,
          [
            { id: "frosted", text: tr("Frosted Matte Glass", "模糊玻璃（雾面漫反射）") },
            { id: "liquid", text: tr("Liquid Glass (Refractive Island)", "液态玻璃（水晶折射悬浮岛）") },
          ],
          (v) => queueSave({ sidebarGlassEnabled: true, sidebarGlassStyle: v })
        ),
        makeRangeField(
          tr("Sidebar Glass Blur", "侧边栏玻璃模糊强度"),
          settings.sidebarGlassBlur,
          8,
          36,
          2,
          "px",
          (v) => queueSave({ sidebarGlassBlur: v })
        ),
        makeSelectField(
          tr("Ongoing Session Indicator", "进行中会话动效"),
          settings.ongoingIndicator,
          [
            { id: "breathe", text: tr("Breathing Dot", "呼吸点") },
            { id: "ring", text: tr("Spinning Ring", "转圈") },
            { id: "shimmer", text: tr("Title Shimmer", "标题扫光") },
          ],
          (v) => queueSave({ ongoingIndicator: v })
        ),
        makeSelectField(
          tr("Ongoing Indicator Side", "进行中动效位置"),
          settings.ongoingIndicatorSide,
          [
            { id: "left", text: tr("Left (Leading)", "左侧行首") },
            { id: "right", text: tr("Right (Trailing)", "右侧行尾") },
          ],
          (v) => queueSave({ ongoingIndicatorSide: v })
        ),
        makeSelectField(
          tr("Open Popovers on Hover", "悬停自动展开弹层"),
          settings.autoPopover,
          [
            { id: "all", text: tr("All Popovers", "全部弹层") },
            { id: "account", text: tr("Account Only", "仅账号区") },
            { id: "off", text: tr("Click Only", "关闭（仅点击）") },
          ],
          (v) => queueSave({ autoPopover: v })
        ),
        makeSelectField(
          tr("Completion Sound Cue", "完成 / 待确认提示音"),
          settings.soundCue,
          [
            { id: "off", text: tr("Off", "关闭") },
            { id: "soft", text: tr("Soft Chime", "轻柔风铃") },
            { id: "clear", text: tr("Clear Ping", "清脆提示") },
          ],
          (v) => queueSave({ soundCue: v })
        )
      );

      const notifPerm = typeof Notification !== "undefined" ? Notification.permission : "unsupported";
      const toggles = document.createElement("div");
      toggles.className = "cs-toggle-grid";
      toggles.append(
        makeToggle(tr("Outline Navigator Rail (Alt+↑ / Alt+↓)", "对话大纲导览栏（支持 Alt+↑ / Alt+↓）"), settings.navigatorRail, (v) => queueSave({ navigatorRail: v })),
        makeToggle(tr("Active sessions bell drawer", "顶部活跃会话铃铛抽屉"), settings.activeShelf, (v) => queueSave({ activeShelf: v })),
        makeToggle(tr("Pin running sessions to top of sidebar", "进行中会话临时置顶"), settings.activeFirst, (v) => queueSave({ activeFirst: v })),
        makeToggle(tr("Quick search modal (Cmd/Ctrl+K)", "本地快捷搜索弹层（Cmd/Ctrl+K）"), settings.quickSearch, (v) => queueSave({ quickSearch: v })),
        makeToggle(tr("Enable sidebar glass effects (Frosted / Liquid)", "启用侧边栏玻璃效果（模糊玻璃 / 液态玻璃）"), settings.sidebarGlassEnabled, (v) => queueSave({ sidebarGlassEnabled: v })),
        makeToggle(tr("Frosted menus & popovers", "右键菜单与下拉浮层毛玻璃"), settings.frostedMenus, (v) => queueSave({ frostedMenus: v })),
        makeToggle(tr("High-contrast borders & text", "高对比度边框与辅助文字"), settings.highContrast, (v) => queueSave({ highContrast: v })),
        makeToggle(tr("Hover left edge to peek collapsed sidebar", "悬停左边缘自动展开已收起侧栏"), settings.sidebarPeek, (v) => queueSave({ sidebarPeek: v })),
        makeToggle(
          `${tr("Background System Desktop Notifications", "后台系统桌面通知")} (${notifPerm})`,
          settings.systemNotifications,
          async (v) => {
            if (v) await requestNotificationPermission();
            queueSave({ systemNotifications: v });
          }
        ),
        makeToggle(tr("Offscreen Row-Skip height caching", "长对话离屏行高度缓存跳过排版"), settings.rowSkip, (v) => queueSave({ rowSkip: v })),
        makeToggle(tr("Sodium style-containment optimization", "钠（Sodium）长对话样式性能隔离"), settings.sodiumMode, (v) => queueSave({ sodiumMode: v })),
        makeToggle(tr("Reduce motion & animations", "减弱全部界面与宠物动画"), settings.reduceMotion, (v) => queueSave({ reduceMotion: v }))
      );

      wsSec.append(grid, toggles);
      shell.appendChild(wsSec);
    }

    // Live Preview Canvas (always visible at bottom)
    const prevSec = document.createElement("section");
    prevSec.className = "cs-card";
    const prevH2 = document.createElement("h2");
    prevH2.textContent = tr("Live Conversation & Token Preview", "实时对话视觉与配色 Token 预览");
    prevSec.appendChild(prevH2);

    const canvas = document.createElement("div");
    canvas.className = "cs-mock-canvas";
    canvas.style.background = scheme.bg;
    canvas.style.color = scheme.text;
    canvas.style.borderColor = scheme.border;
    if (settings.fontProse.length > 0) canvas.style.fontFamily = settings.fontProse.map((f) => `"${f}"`).join(", ");
    else if (settings.typography === "mono") canvas.style.fontFamily = '"Anthropic Mono", "ClaudeStyle Mono", ui-monospace, Menlo, monospace';
    else if (settings.typography === "serif") canvas.style.fontFamily = '"Anthropic Serif", "ClaudeStyle Serif", Georgia, "Noto Serif SC", serif';

    const mockShell = document.createElement("div");
    mockShell.className = "cs-mock-shell";
    const mockSidebar = document.createElement("div");
    mockSidebar.className = "cs-mock-sidebar";
    const blurPx = Number(settings.sidebarGlassBlur) || 20;
    if (!settings.sidebarGlassEnabled) {
      mockSidebar.style.background = "transparent";
      mockSidebar.style.borderColor = scheme.border;
    } else if (settings.sidebarGlassStyle === "liquid") {
      mockSidebar.style.background = colorScheme === "dark"
        ? "linear-gradient(155deg, rgba(255,255,255,0.11), rgba(255,255,255,0.02) 60%, rgba(255,255,255,0.06)), rgba(27,27,29,0.48)"
        : "linear-gradient(155deg, rgba(255,255,255,0.42), rgba(255,255,255,0.05) 60%, rgba(255,255,255,0.22)), rgba(250,249,245,0.46)";
      mockSidebar.style.backdropFilter = `blur(${Math.round(blurPx * 1.15)}px) saturate(1.85)`;
      mockSidebar.style.borderColor = colorScheme === "dark" ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.58)";
      mockSidebar.style.boxShadow = colorScheme === "dark"
        ? "inset 0 1px 0 rgba(255,255,255,0.16), 4px 0 18px -6px rgba(0,0,0,0.35)"
        : "inset 0 1px 0 rgba(255,255,255,0.72), 4px 0 18px -6px rgba(20,20,19,0.10)";
    } else {
      mockSidebar.style.background = colorScheme === "dark" ? "rgba(31,31,31,0.72)" : "rgba(245,244,239,0.68)";
      mockSidebar.style.backdropFilter = `blur(${blurPx}px) saturate(1.45)`;
      mockSidebar.style.borderColor = scheme.border;
    }
    if (settings.brandName || settings.brandMarkDataUrl) {
      const bRow = document.createElement("div");
      bRow.className = "cs-mock-brand";
      if (settings.brandMarkDataUrl) {
        const img = document.createElement("img");
        img.src = settings.brandMarkDataUrl;
        img.className = "cs-brand-mark-img";
        bRow.appendChild(img);
      }
      if (settings.brandName) {
        const bTxt = document.createElement("span");
        bTxt.textContent = settings.brandName;
        bRow.appendChild(bTxt);
      }
      mockSidebar.appendChild(bRow);
    }
    for (const [idx, title] of [
      tr("Claude Style 1.5 Architecture", "Claude 风格 1.5 架构"),
      tr("Streaming Reveal & Caret", "流式逐字淡入与丝滑光标"),
      tr("WCAG Contrast Checker", "多方案对比度校验"),
    ].entries()) {
      const row = document.createElement("div");
      row.className = "cs-mock-side-row";
      row.style.padding = settings.sidebarDensity === "compact" ? "4px 7px" : "7px 8px";
      row.style.background = idx === 0 ? scheme.hoverSolid : "transparent";
      row.style.color = idx === 0 ? scheme.text : scheme.secondary;
      row.textContent = title;
      mockSidebar.appendChild(row);
    }

    const inner = document.createElement("div");
    inner.className = "cs-mock-thread";
    inner.style.maxWidth = settings.conversationWidth === "0.6" ? "370px" : settings.conversationWidth === "0.7" ? "430px" : settings.conversationWidth === "0.85" ? "540px" : "100%";
    const userBubble = document.createElement("div");
    userBubble.className = "cs-mock-user";
    userBubble.style.background = scheme.userBubble;
    userBubble.style.color = scheme.text;
    userBubble.textContent = tr("Apply warm Claude editorial polish with live Markdown preview & custom schemes.", "应用 Claude 编辑风配色、自定义方案与输入框实时 Markdown 预览。");

    const assistantMsg = document.createElement("div");
    assistantMsg.className = "cs-mock-assistant";
    assistantMsg.style.fontFamily =
      settings.fontProse.length > 0
        ? settings.fontProse.map((f) => `"${f}"`).join(", ") + ', -apple-system, "PingFang SC", sans-serif'
        : settings.typography === "editorial"
          ? '"Anthropic Serif", "ClaudeStyle Serif", "ClaudeStyle Symbols", Georgia, -apple-system, "PingFang SC", sans-serif'
          : settings.typography === "mono"
            ? '"Anthropic Mono", "ClaudeStyle Mono", "JetBrains Mono", ui-monospace, Menlo, monospace'
            : "";
    assistantMsg.style.lineHeight = "1.65";
    const heading = document.createElement("strong");
    heading.style.fontWeight = "500";
    heading.textContent = tr("Claude Desktop Pure White & Editorial Prose", "Claude 原版纯白画布与混排正文已就绪");
    const proseSample = document.createElement("p");
    proseSample.style.margin = "6px 0 8px";
    proseSample.style.fontSize = "13px";
    proseSample.style.color = scheme.text;
    proseSample.textContent = tr(
      "English & numbers use Anthropic/Noto Serif while CJK falls back cleanly to system sans.",
      "英文与数字采用 Claude 衬线字体，中文自然回落至苹方/系统无衬线，还原原版 Claude Desktop 观感。"
    );
    const codeChip = document.createElement("pre");
    codeChip.className = "cs-mock-code";
    codeChip.style.background = scheme.codeBg;
    codeChip.style.color = scheme.codeFg;
    codeChip.style.borderColor = scheme.border;
    if (settings.fontCode.length > 0) codeChip.style.fontFamily = settings.fontCode.map((f) => `"${f}"`).join(", ");
    codeChip.textContent = `preset=${palette.id} | bg=${scheme.bg} | opacity=${settings.backgroundOpacity}% | uiFont=${settings.interfaceFontSize}%`;
    assistantMsg.append(heading, proseSample, codeChip);

    const mockComposerWrap = document.createElement("div");
    mockComposerWrap.className = "cs-mock-composer-wrap";
    if (settings.mascot !== "off") {
      const previewConfig = [
        settings.mascot,
        settings.mascotStyle,
        previewState,
        locale,
        settings.mascotChatter,
        settings.reduceMotion,
        palette.accent,
        scheme.text,
        scheme.muted,
        scheme.elevated,
        scheme.border,
      ].join("|");
      if (previewPet && previewPetConfig !== previewConfig) {
        previewPet.destroy();
        previewPet = null;
      }
      if (!previewPet) {
        previewPet = createAnimatedPet({
          mascot: settings.mascot,
          mascotStyle: settings.mascotStyle,
          resolveAssetUrl,
          state: previewState,
          locale,
          chatter: settings.mascotChatter,
          reduceMotion: settings.reduceMotion,
          size: "sm",
          accent: palette.accent,
          ink: scheme.text,
          muted: scheme.muted,
          surface: scheme.elevated,
          border: scheme.border,
        });
        previewPetConfig = previewConfig;
        previewPet.el.classList.add("cs-mock-pet-perch");
      }
      mockComposerWrap.appendChild(previewPet.el);
    } else if (previewPet) {
      previewPet.destroy();
      previewPet = null;
      previewPetConfig = "";
    }
    const mockComposer = document.createElement("div");
    mockComposer.className = "cs-mock-composer";
    mockComposer.style.background = scheme.elevated;
    mockComposer.style.borderColor = scheme.border2;
    const sendDot = document.createElement("span");
    sendDot.className = "cs-mock-send";
    sendDot.style.background = palette.accent;
    sendDot.textContent = "↑";
    const promptTxt = document.createElement("span");
    promptTxt.style.color = scheme.muted;
    promptTxt.textContent = settings.welcomeTagline || tr("Ask anything — companion reacts live...", "继续对话，小宠物会随状态思考、输入或庆祝…");
    mockComposer.append(promptTxt, sendDot);
    mockComposerWrap.appendChild(mockComposer);

    inner.append(userBubble, assistantMsg, mockComposerWrap);
    mockShell.append(mockSidebar, inner);
    canvas.appendChild(mockShell);
    prevSec.appendChild(canvas);
    shell.appendChild(prevSec);
    if (prevRootScroll > 0) root.scrollTop = prevRootScroll;
    if (prevScrollY > 0 && typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo(0, prevScrollY);
    }
  }

  const unsubLocale = api.onLocaleChange((nextLocale) => {
    locale = nextLocale || "en";
    scheduleRender();
  });
  const unsubColor = api.onColorSchemeChange((nextScheme) => {
    colorScheme = nextScheme || "light";
    scheduleRender();
  });
  const unsubStorage = api.storage.onChange((next) => {
    const nextNorm = normalizeSettings(next);
    const changed = JSON.stringify(nextNorm) !== JSON.stringify(settings);
    settings = nextNorm;
    saveState = "saved";
    if (changed) scheduleRender();
    else updateSyncPillText();
  });

  api.storage.get().then((stored) => {
    if (api.signal.aborted) return;
    settings = normalizeSettings(stored);
    render();
  }).catch(() => render());

  return () => {
    if (saveTimer !== null) clearTimeout(saveTimer);
    if (renderRaf !== null) cancelAnimationFrame(renderRaf);
    if (showcasePet) showcasePet.destroy();
    if (previewPet) previewPet.destroy();
    if (closeBanOverlay) closeBanOverlay();
    if (typeof unsubLocale === "function") unsubLocale();
    if (typeof unsubColor === "function") unsubColor();
    if (typeof unsubStorage === "function") unsubStorage();
  };
}
