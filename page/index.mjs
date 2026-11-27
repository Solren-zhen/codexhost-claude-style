// Cross-platform Claude Style Studio (`page` capability: runs in Desktop and Web via mount(root, api)).
import {
  DEFAULT_SETTINGS,
  MASCOTS,
  PET_STATES,
  PRESETS,
  normalizeSettings,
  pickText,
  resolvePalette,
  sanitizeHex,
} from "../shared/presets.mjs";
import { PET_CSS, createAnimatedPet } from "../shared/pet.mjs";
import { playCue } from "../shared/sound.mjs";

const UI_TEXT = {
  title: { en: "Claude Style Studio", "zh-CN": "Claude 风格工作台" },
  subtitle: {
    en: "Editorial palettes aligned with dsh-claude-style, animated vector companion pet, turn outline rail, sound chimes & reading comfort for Desktop and Web.",
    "zh-CN": "深度对齐 dsh-claude-style 编辑风配色与字阶，搭配矢量动态小宠物、右侧对话大纲栏、完成提示音与双端排版调校。",
  },
  reset: { en: "Reset defaults", "zh-CN": "恢复默认" },
  testSound: { en: "Test Chime", "zh-CN": "试听提示音" },
  saved: { en: "Synced to host", "zh-CN": "已双端同步" },
  saving: { en: "Saving...", "zh-CN": "保存中…" },
  petSection: { en: "1. Animated Companion Pet", "zh-CN": "1. 动态桌面小宠物" },
  petHint: { en: "Click any state to preview animations live, or poke left/right on the pet (4 fast clicks = tickle)!", "zh-CN": "点击下方状态即时预览动作与气泡，或点击宠物左/右侧戳一戳（连点 4 次触发挠痒痒）：" },
  mascotStyleLabel: { en: "Pet Art Style", "zh-CN": "宠物画风" },
  mascotStylePixel: { en: "Original Pixel Art (dsh-claude-style)", "zh-CN": "原版像素帧动画（推荐）" },
  mascotStyleVector: { en: "Lightweight Vector SVG", "zh-CN": "轻量矢量 SVG" },
  placementLabel: { en: "Pet Placement", "zh-CN": "停靠位置" },
  placementComposer: { en: "Perch on Composer (Recommended)", "zh-CN": "蹲守输入框右上沿（推荐）" },
  placementCorner: { en: "Corner Widget Dock", "zh-CN": "随角落快捷挂件显示" },
  chatterLabel: { en: "Thought bubbles & click quips", "zh-CN": "悬停与点击状态气泡" },
  taglineLabel: { en: "Empty-thread welcome ribbon (optional)", "zh-CN": "新对话顶部欢迎语横幅（可选）" },
  taglinePlaceholder: { en: "e.g. Focused calm — craft clean code", "zh-CN": "例如：专注当下，写点耐看的代码" },
  presetSection: { en: "2. Theme Presets & Custom Palette", "zh-CN": "2. 编辑风预设与自定义色彩" },
  customAccent: { en: "Custom Accent", "zh-CN": "自定义强调色" },
  customLight: { en: "Light Canvas", "zh-CN": "浅色主画布" },
  customDark: { en: "Dark Canvas", "zh-CN": "深色主画布" },
  customCode: { en: "Code Tint", "zh-CN": "代码块底色" },
  clearColors: { en: "Clear custom colors", "zh-CN": "清除自定义色彩" },
  layoutSection: { en: "3. Typography, Layout & Shortcuts", "zh-CN": "3. 字体排版、阅读布局与开关" },
  typographyLabel: { en: "Typography", "zh-CN": "字体排版" },
  widthLabel: { en: "Conversation Width", "zh-CN": "对话阅读宽度" },
  gapLabel: { en: "Composer Bottom Spacing", "zh-CN": "输入框底部留白" },
  sidebarLabel: { en: "Sidebar Density", "zh-CN": "侧边栏列表密度" },
  zoomLabel: { en: "Page Zoom", "zh-CN": "界面整体缩放" },
  soundLabel: { en: "Completion Sound Cue", "zh-CN": "完成 / 待确认提示音" },
  widgetLabel: { en: "Corner Widget Dock", "zh-CN": "角落悬浮挂件" },
  navRailLabel: { en: "Outline Navigator Rail (Alt+↑ / Alt+↓)", "zh-CN": "右侧对话大纲导览栏（支持 Alt+↑ / Alt+↓ 跳转）" },
  turnStatsLabel: { en: "Live Turn Elapsed Timer & Count", "zh-CN": "实时耗时计时与轮次状态胶囊" },
  reduceMotionLabel: { en: "Reduce motion & animations", "zh-CN": "减弱界面与宠物动画" },
  previewSection: { en: "4. Live Conversation & Token Preview", "zh-CN": "4. 实时对话视觉与配色 Token 预览" },
};

const TYPO_OPTIONS = [
  { id: "editorial", label: { en: "Editorial Serif Headings", "zh-CN": "编辑风衬线标题 + 清晰正文" } },
  { id: "serif", label: { en: "Full Editorial Serif", "zh-CN": "全衬线沉浸阅读" } },
  { id: "mono", label: { en: "Technical Mono", "zh-CN": "等宽极客风" } },
  { id: "system", label: { en: "Host Default", "zh-CN": "跟随宿主默认" } },
];

const WIDTH_OPTIONS = [
  { id: "1", label: { en: "100% Full", "zh-CN": "100% 全宽" } },
  { id: "0.85", label: { en: "85% Balanced", "zh-CN": "85% 均衡（780px）" } },
  { id: "0.7", label: { en: "70% Focused", "zh-CN": "70% 聚焦（640px）" } },
  { id: "0.6", label: { en: "60% Narrow Editorial", "zh-CN": "60% 窄栏精读（560px）" } },
];

const GAP_OPTIONS = [
  { id: "compact", label: { en: "Compact", "zh-CN": "紧凑" } },
  { id: "theme", label: { en: "Balanced", "zh-CN": "均衡" } },
  { id: "roomy", label: { en: "Roomy", "zh-CN": "宽松" } },
];

const DENSITY_OPTIONS = [
  { id: "relaxed", label: { en: "Relaxed", "zh-CN": "舒展" } },
  { id: "compact", label: { en: "Compact", "zh-CN": "紧凑" } },
];

const SOUND_OPTIONS = [
  { id: "off", label: { en: "Off", "zh-CN": "关闭" } },
  { id: "soft", label: { en: "Soft Chime", "zh-CN": "轻柔风铃" } },
  { id: "clear", label: { en: "Clear Ping", "zh-CN": "清脆提示" } },
];

const WIDGET_OPTIONS = [
  { id: "bottom-right", label: { en: "Bottom Right", "zh-CN": "右下角" } },
  { id: "bottom-left", label: { en: "Bottom Left", "zh-CN": "左下角" } },
  { id: "top-right", label: { en: "Top Right", "zh-CN": "右上角" } },
  { id: "hidden", label: { en: "Hidden", "zh-CN": "隐藏挂件" } },
];

export function mount(root, api) {
  let settings = normalizeSettings(DEFAULT_SETTINGS);
  let locale = api.locale || "en";
  let colorScheme = api.colorScheme || "light";
  let previewState = "idle";
  let saveState = "saved";
  let savingChain = Promise.resolve();

  const resolveAssetUrl = (relPath) => {
    if (typeof api?.assets?.url === "function") {
      try {
        return api.assets.url(relPath);
      } catch {
        // Fallback to module-relative URL below.
      }
    }
    try {
      return new URL(`../${relPath}`, import.meta.url).href;
    } catch {
      return null;
    }
  };

  const styleInject = document.createElement("style");
  styleInject.textContent = PET_CSS;
  root.appendChild(styleInject);

  const shell = document.createElement("div");
  shell.className = "cs-studio";
  root.appendChild(shell);

  let showcasePet = null;
  let previewPet = null;

  function t(key) {
    return pickText(UI_TEXT[key], locale);
  }

  function queueSave(patch) {
    settings = normalizeSettings({ ...settings, ...patch });
    saveState = "saving";
    render();
    savingChain = savingChain
      .then(() => api.storage.set(settings))
      .then((persisted) => {
        if (api.signal.aborted) return;
        settings = normalizeSettings(persisted || settings);
        saveState = "saved";
        render();
      })
      .catch(() => {
        if (api.signal.aborted) return;
        saveState = "saved";
        render();
      });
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
    label.appendChild(span);
    label.appendChild(input);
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
    wrap.appendChild(lbl);
    wrap.appendChild(sel);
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
    picker.value = sanitizeHex(value) || (sanitizeHex(fallbackHex) || "#D97757");
    picker.addEventListener("change", () => onChange(picker.value));
    const text = document.createElement("input");
    text.type = "text";
    text.className = "cs-input cs-hex-input";
    text.placeholder = fallbackHex;
    text.value = value || "";
    text.addEventListener("change", () => onChange(sanitizeHex(text.value)));
    row.appendChild(picker);
    row.appendChild(text);
    wrap.appendChild(lbl);
    wrap.appendChild(row);
    return wrap;
  }

  function render() {
    if (api.signal.aborted) return;
    if (showcasePet) showcasePet.destroy();
    if (previewPet) previewPet.destroy();
    showcasePet = null;
    previewPet = null;
    shell.replaceChildren();

    const isZh = typeof locale === "string" && locale.toLowerCase().startsWith("zh");
    const palette = resolvePalette(settings);
    const scheme = colorScheme === "dark" ? palette.dark : palette.light;
    shell.style.setProperty("--cs-preview-accent", palette.accent);

    // Header
    const header = document.createElement("header");
    header.className = "cs-header";
    const titleBox = document.createElement("div");
    const h1 = document.createElement("h1");
    h1.textContent = t("title");
    const sub = document.createElement("p");
    sub.className = "cs-subtitle";
    sub.textContent = t("subtitle");
    titleBox.appendChild(h1);
    titleBox.appendChild(sub);

    const headerActions = document.createElement("div");
    headerActions.className = "cs-header-actions";
    const syncPill = document.createElement("span");
    syncPill.className = "cs-pill";
    syncPill.textContent = `${api.hostTarget === "desktop" ? "Desktop" : "Web"} · ${colorScheme} · ${saveState === "saving" ? t("saving") : t("saved")}`;
    const soundBtn = document.createElement("button");
    soundBtn.type = "button";
    soundBtn.className = "cs-btn";
    soundBtn.textContent = t("testSound");
    soundBtn.addEventListener("click", () => {
      playCue(settings.soundCue === "off" ? "soft" : settings.soundCue, "complete", true);
    });
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "cs-btn cs-btn-ghost";
    resetBtn.textContent = t("reset");
    resetBtn.addEventListener("click", () => {
      previewState = "idle";
      queueSave({ ...DEFAULT_SETTINGS });
    });
    headerActions.appendChild(syncPill);
    headerActions.appendChild(soundBtn);
    headerActions.appendChild(resetBtn);
    header.appendChild(titleBox);
    header.appendChild(headerActions);
    shell.appendChild(header);

    // Section 1: Animated Companion Pet Lab
    const petSec = document.createElement("section");
    petSec.className = "cs-card";
    const petH2 = document.createElement("h2");
    petH2.textContent = t("petSection");
    petSec.appendChild(petH2);

    const petLab = document.createElement("div");
    petLab.className = "cs-pet-lab";

    const stage = document.createElement("div");
    stage.className = "cs-pet-stage";
    stage.style.background = scheme.surface;
    stage.style.borderColor = scheme.border;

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
        showcasePet.poke(isZh ? "干劲满满！" : "Ready to ship!", side);
        playCue(settings.soundCue, "pet");
      },
    });

    const stageHint = document.createElement("div");
    stageHint.className = "cs-stage-caption";
    const activeMascotMeta = MASCOTS.find((m) => m.id === settings.mascot) || MASCOTS[0];
    stageHint.textContent = pickText(activeMascotMeta.name, locale);
    const stageSub = document.createElement("div");
    stageSub.className = "cs-muted cs-small";
    stageSub.textContent = pickText(activeMascotMeta.tagline, locale);
    stage.appendChild(showcasePet.el);
    stage.appendChild(stageHint);
    stage.appendChild(stageSub);

    const petControls = document.createElement("div");
    petControls.className = "cs-pet-controls";

    const mascotGrid = document.createElement("div");
    mascotGrid.className = "cs-chip-group";
    for (const m of MASCOTS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cs-chip";
      if (m.id === settings.mascot) btn.setAttribute("data-active", "true");
      btn.textContent = pickText(m.name, locale);
      btn.addEventListener("click", () => queueSave({ mascot: m.id }));
      mascotGrid.appendChild(btn);
    }
    petControls.appendChild(mascotGrid);

    const stateHint = document.createElement("p");
    stateHint.className = "cs-muted cs-small";
    stateHint.textContent = t("petHint");
    petControls.appendChild(stateHint);

    const stateGrid = document.createElement("div");
    stateGrid.className = "cs-chip-group";
    for (const st of PET_STATES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cs-chip cs-chip-sm";
      if (st.id === previewState) btn.setAttribute("data-active", "true");
      btn.textContent = pickText(st.label, locale);
      btn.addEventListener("click", () => {
        previewState = st.id;
        showcasePet.update({ state: st.id });
        if (previewPet) previewPet.update({ state: st.id });
        showcasePet.flashBubble(pickText(st.bubble, locale), 2400);
        for (const el of stateGrid.children) el.removeAttribute("data-active");
        btn.setAttribute("data-active", "true");
      });
      stateGrid.appendChild(btn);
    }
    petControls.appendChild(stateGrid);

    const petMetaRow = document.createElement("div");
    petMetaRow.className = "cs-form-grid";
    petMetaRow.appendChild(
      makeSelectField(
        t("mascotStyleLabel"),
        settings.mascotStyle,
        [
          { id: "pixel", label: UI_TEXT.mascotStylePixel },
          { id: "vector", label: UI_TEXT.mascotStyleVector },
        ],
        (val) => queueSave({ mascotStyle: val })
      )
    );
    const tagField = document.createElement("div");
    tagField.className = "cs-field";
    const tagLbl = document.createElement("label");
    tagLbl.className = "cs-field-label";
    tagLbl.textContent = t("taglineLabel");
    const tagInput = document.createElement("input");
    tagInput.type = "text";
    tagInput.className = "cs-input";
    tagInput.placeholder = t("taglinePlaceholder");
    tagInput.value = settings.welcomeTagline;
    tagInput.addEventListener("change", () => queueSave({ welcomeTagline: tagInput.value }));
    tagField.appendChild(tagLbl);
    tagField.appendChild(tagInput);
    petMetaRow.appendChild(tagField);
    petControls.appendChild(petMetaRow);
    petControls.appendChild(makeToggle(t("chatterLabel"), settings.mascotChatter, (v) => queueSave({ mascotChatter: v })));

    petLab.appendChild(stage);
    petLab.appendChild(petControls);
    petSec.appendChild(petLab);
    shell.appendChild(petSec);

    // Section 2: Presets & Custom Colors
    const presetSec = document.createElement("section");
    presetSec.className = "cs-card";
    const presetH2 = document.createElement("h2");
    presetH2.textContent = t("presetSection");
    presetSec.appendChild(presetH2);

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
      card.appendChild(swatches);
      card.appendChild(nameEl);
      card.appendChild(tagEl);
      card.addEventListener("click", () => queueSave({ themePreset: p.id }));
      presetGrid.appendChild(card);
    }
    presetSec.appendChild(presetGrid);

    const colorGrid = document.createElement("div");
    colorGrid.className = "cs-color-grid";
    colorGrid.appendChild(makeColorField(t("customAccent"), settings.customAccent, palette.accent, (v) => queueSave({ customAccent: v })));
    colorGrid.appendChild(makeColorField(t("customLight"), settings.customLightBg, palette.light.bg, (v) => queueSave({ customLightBg: v })));
    colorGrid.appendChild(makeColorField(t("customDark"), settings.customDarkBg, palette.dark.bg, (v) => queueSave({ customDarkBg: v })));
    colorGrid.appendChild(makeColorField(t("customCode"), settings.customCodeBg, palette.light.codeBg, (v) => queueSave({ customCodeBg: v })));
    presetSec.appendChild(colorGrid);

    if (settings.customAccent || settings.customLightBg || settings.customDarkBg || settings.customCodeBg) {
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "cs-btn cs-btn-ghost cs-clear-colors";
      clearBtn.textContent = t("clearColors");
      clearBtn.addEventListener("click", () => queueSave({ customAccent: "", customLightBg: "", customDarkBg: "", customCodeBg: "" }));
      presetSec.appendChild(clearBtn);
    }
    shell.appendChild(presetSec);

    // Section 3: Layout, Typography & Tools
    const layoutSec = document.createElement("section");
    layoutSec.className = "cs-card";
    const layoutH2 = document.createElement("h2");
    layoutH2.textContent = t("layoutSection");
    layoutSec.appendChild(layoutH2);

    const formGrid = document.createElement("div");
    formGrid.className = "cs-form-grid";
    formGrid.appendChild(makeSelectField(t("typographyLabel"), settings.typography, TYPO_OPTIONS, (v) => queueSave({ typography: v })));
    formGrid.appendChild(makeSelectField(t("widthLabel"), settings.conversationWidth, WIDTH_OPTIONS, (v) => queueSave({ conversationWidth: v })));
    formGrid.appendChild(makeSelectField(t("gapLabel"), settings.composerGap, GAP_OPTIONS, (v) => queueSave({ composerGap: v })));
    formGrid.appendChild(makeSelectField(t("sidebarLabel"), settings.sidebarDensity, DENSITY_OPTIONS, (v) => queueSave({ sidebarDensity: v })));
    formGrid.appendChild(
      makeSelectField(
        t("zoomLabel"),
        settings.pageZoom,
        ["90", "95", "100", "105", "110"].map((z) => ({ id: z, text: `${z}%` })),
        (v) => queueSave({ pageZoom: v })
      )
    );
    formGrid.appendChild(makeSelectField(t("soundLabel"), settings.soundCue, SOUND_OPTIONS, (v) => queueSave({ soundCue: v })));
    layoutSec.appendChild(formGrid);

    const toggles = document.createElement("div");
    toggles.className = "cs-toggle-grid";
    toggles.appendChild(makeToggle(t("navRailLabel"), settings.navigatorRail, (v) => queueSave({ navigatorRail: v })));
    toggles.appendChild(makeToggle(t("turnStatsLabel"), settings.turnStats, (v) => queueSave({ turnStats: v })));
    toggles.appendChild(makeToggle(t("reduceMotionLabel"), settings.reduceMotion, (v) => queueSave({ reduceMotion: v })));
    layoutSec.appendChild(toggles);
    shell.appendChild(layoutSec);

    // Section 4: Live Conversation Preview & Token Readout
    const prevSec = document.createElement("section");
    prevSec.className = "cs-card";
    const prevH2 = document.createElement("h2");
    prevH2.textContent = t("previewSection");
    prevSec.appendChild(prevH2);

    const canvas = document.createElement("div");
    canvas.className = "cs-mock-canvas";
    canvas.style.background = scheme.bg;
    canvas.style.color = scheme.text;
    canvas.style.borderColor = scheme.border;
    if (settings.typography === "mono") canvas.style.fontFamily = '"JetBrains Mono", ui-monospace, Menlo, monospace';
    else if (settings.typography === "serif") canvas.style.fontFamily = '"New York", Georgia, "Noto Serif SC", serif';

    const mockShell = document.createElement("div");
    mockShell.className = "cs-mock-shell";

    const mockSidebar = document.createElement("div");
    mockSidebar.className = "cs-mock-sidebar";
    mockSidebar.style.background = scheme.sidebar;
    mockSidebar.style.borderColor = scheme.border;
    for (const [idx, title] of [
      isZh ? "Claude 主题架构设计" : "Claude Style Architecture",
      isZh ? "排查 Web 暗色属性选择器" : "Fix Web Dark Theme Attr",
      isZh ? "梳理大纲跳转快捷键" : "Turn Navigator Shortcuts",
    ].entries()) {
      const row = document.createElement("div");
      row.className = "cs-mock-side-row";
      row.style.padding = settings.sidebarDensity === "compact" ? "4px 7px" : "7px 8px";
      if (idx === 0) {
        row.style.background = scheme.hoverSolid;
        row.style.color = scheme.text;
      } else {
        row.style.color = scheme.secondary;
      }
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
    userBubble.textContent = isZh ? "请帮我把对话区域调校成 Claude 编辑风格，并在输入框上方安排一个小宠物。" : "Apply warm Claude editorial polish and perch a companion pet above the composer.";

    const assistantMsg = document.createElement("div");
    assistantMsg.className = "cs-mock-assistant";
    const heading = document.createElement("strong");
    heading.textContent = isZh ? "已完成双端编辑风配色与挂件同步" : "Editorial Theme & Companion Active";
    if (settings.typography === "editorial" || settings.typography === "serif") {
      heading.style.fontFamily = '"New York", Georgia, "Noto Serif SC", serif';
    }
    const linkSample = document.createElement("span");
    linkSample.className = "cs-mock-link";
    linkSample.style.color = scheme.proseLink;
    linkSample.textContent = isZh ? "示例链接文字 (#prose-link) · 正文对比度良好" : "Sample prose link · High-contrast editorial ink";

    const codeChip = document.createElement("pre");
    codeChip.className = "cs-mock-code";
    codeChip.style.background = scheme.codeBg;
    codeChip.style.color = scheme.codeFg;
    codeChip.style.borderColor = scheme.border;
    codeChip.textContent = `preset=${palette.id} | canvas=${scheme.bg} | sidebar=${scheme.sidebar} | accent=${palette.accent} | width=${Math.round(Number(settings.conversationWidth) * 100)}%`;

    assistantMsg.appendChild(heading);
    assistantMsg.appendChild(linkSample);
    assistantMsg.appendChild(codeChip);

    const mockComposerWrap = document.createElement("div");
    mockComposerWrap.className = "cs-mock-composer-wrap";
    if (settings.mascot !== "off" && settings.mascotPlacement === "composer") {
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
      previewPet.el.classList.add("cs-mock-pet-perch");
      mockComposerWrap.appendChild(previewPet.el);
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
    promptTxt.textContent = settings.welcomeTagline || (isZh ? "继续对话，小宠物会随状态思考、输入或庆祝…" : "Ask anything — companion reacts live as turns run...");
    mockComposer.appendChild(promptTxt);
    mockComposer.appendChild(sendDot);
    mockComposerWrap.appendChild(mockComposer);

    inner.appendChild(userBubble);
    inner.appendChild(assistantMsg);
    inner.appendChild(mockComposerWrap);
    mockShell.appendChild(mockSidebar);
    mockShell.appendChild(inner);
    canvas.appendChild(mockShell);

    if (settings.navigatorRail) {
      const mockRail = document.createElement("div");
      mockRail.className = "cs-mock-rail";
      for (let i = 0; i < 4; i += 1) {
        const bar = document.createElement("span");
        bar.style.background = i === 3 ? palette.accent : scheme.muted;
        bar.style.width = i === 3 ? "18px" : "10px";
        mockRail.appendChild(bar);
      }
      canvas.appendChild(mockRail);
    }

    prevSec.appendChild(canvas);
    shell.appendChild(prevSec);
  }

  const unsubLocale = api.onLocaleChange((nextLocale) => {
    locale = nextLocale || "en";
    render();
  });
  const unsubColor = api.onColorSchemeChange((nextScheme) => {
    colorScheme = nextScheme || "light";
    render();
  });
  const unsubStorage = api.storage.onChange((next) => {
    settings = normalizeSettings(next);
    saveState = "saved";
    render();
  });

  api.storage.get().then((stored) => {
    if (api.signal.aborted) return;
    settings = normalizeSettings(stored);
    render();
  }).catch(() => render());

  return () => {
    if (showcasePet) showcasePet.destroy();
    if (previewPet) previewPet.destroy();
    if (typeof unsubLocale === "function") unsubLocale();
    if (typeof unsubColor === "function") unsubColor();
    if (typeof unsubStorage === "function") unsubStorage();
  };
}
