// GENERATED FROM shared/*.mjs via scripts/build-desktop.mjs
// Codex Desktop classic script bundle (define({ activate }))

(function () {
"use strict";

// Shared editorial palettes (aligned with dsh-claude-style tokens.json),
// mascot definitions, settings normalization, and dynamic host CSS synthesis.

const PRESETS = [
  {
    id: "claude",
    name: { en: "Claude", "zh-CN": "Claude 编辑白/墨黑" },
    tagline: {
      en: "Claude Desktop alabaster & carbon ink with warm terracotta",
      "zh-CN": "还原 Claude Desktop 纯净画布、石墨深灰与暖陶土橙",
    },
    accent: "#D97757",
    accentHover: { light: "#C46343", dark: "#EB9170" },
    accentActive: { light: "rgba(246, 136, 98, 0.26)", dark: "rgba(217, 119, 87, 0.30)" },
    accentTint: { light: "#F6DED7", dark: "#48261B" },
    light: {
      bg: "#FFFFFF",
      surface: "#FAFAFA",
      elevated: "#FFFFFF",
      surface3: "#FFFFFF",
      overlay: "#FFFFFF",
      sidebar: "#FAFAFA",
      codeBg: "#FFFFFF",
      inlineCodeBg: "rgba(6, 6, 6, 0.05)",
      codeFg: "#161616",
      userBubble: "#F4F2F3",
      hoverWash: "rgba(6, 6, 6, 0.08)",
      hoverSolid: "#F4F4F4",
      text: "#161616",
      secondary: "#70696B",
      muted: "#91888B",
      caption: "#B2ACAE",
      border: "#E9E9E9",
      border2: "#DEDEDE",
      border3: "#CFCFCF",
      link: "#BF6446",
      proseLink: "#184F95",
      proseLinkHover: "#A35035",
      logoInk: "#161616",
    },
    dark: {
      bg: "#191919",
      surface: "#212121",
      elevated: "#282828",
      surface3: "#323232",
      overlay: "#282828",
      sidebar: "#1F1F1F",
      codeBg: "#212121",
      inlineCodeBg: "rgba(255, 255, 255, 0.05)",
      codeFg: "#FDFDFD",
      userBubble: "rgba(255, 255, 255, 0.06)",
      hoverWash: "rgba(255, 255, 255, 0.08)",
      hoverSolid: "#323232",
      text: "#FDFDFD",
      secondary: "#BEB6B8",
      muted: "#9C9395",
      caption: "#776F71",
      border: "rgba(255, 255, 255, 0.09)",
      border2: "rgba(255, 255, 255, 0.18)",
      border3: "rgba(255, 255, 255, 0.30)",
      link: "#EAA088",
      proseLink: "#8AB4F8",
      proseLinkHover: "#FFBEA6",
      logoInk: "#FDFDFD",
    },
  },
  {
    id: "deepseek",
    name: { en: "DeepSeek Cobalt", "zh-CN": "DeepSeek 钴蓝" },
    tagline: {
      en: "Cool studio cobalt with crisp glacier canvas & flat slate dark",
      "zh-CN": "清澈冰川浅蓝配深岩暗色与钴蓝强调",
    },
    accent: "#4D6BFE",
    accentHover: { light: "#3D56E9", dark: "#6A84FF" },
    accentActive: { light: "rgba(95, 124, 255, 0.26)", dark: "rgba(77, 107, 254, 0.30)" },
    accentTint: { light: "#DCE4F7", dark: "#252F4C" },
    light: {
      bg: "#FBFCFF",
      surface: "#FBFCFF",
      elevated: "#FFFFFF",
      surface3: "#FCFDFF",
      overlay: "#FFFFFF",
      sidebar: "#F7F9FF",
      codeBg: "#FFFFFF",
      inlineCodeBg: "rgba(4, 4, 6, 0.05)",
      codeFg: "#0F1115",
      userBubble: "#ECF0FF",
      hoverWash: "rgba(4, 4, 6, 0.08)",
      hoverSolid: "#F0F1F4",
      text: "#131416",
      secondary: "#646871",
      muted: "#848892",
      caption: "#A7ABB3",
      border: "#E1E5F0",
      border2: "#D5DAE8",
      border3: "#C5CCDE",
      link: "#3E57E0",
      proseLink: "#3B56D9",
      proseLinkHover: "#2E41C0",
      logoInk: "#4D6BFE",
    },
    dark: {
      bg: "#13161D",
      surface: "#1B1E26",
      elevated: "#22252D",
      surface3: "#2B2F37",
      overlay: "#22252D",
      sidebar: "#13161D",
      codeBg: "#1B1E26",
      inlineCodeBg: "rgba(251, 255, 255, 0.05)",
      codeFg: "#EEF1F8",
      userBubble: "#262B36",
      hoverWash: "rgba(251, 255, 255, 0.08)",
      hoverSolid: "#2B2F37",
      text: "#F4F9FF",
      secondary: "#ACB5C0",
      muted: "#88929F",
      caption: "#656E79",
      border: "#23262E",
      border2: "#2C3038",
      border3: "#3A3D46",
      link: "#7594FD",
      proseLink: "#8FA4FF",
      proseLinkHover: "#91B1FF",
      logoInk: "#4D6BFE",
    },
  },
  {
    id: "parchment",
    name: { en: "Parchment", "zh-CN": "复古羊皮纸" },
    tagline: {
      en: "Warm archival paper with antique terracotta ochre ink",
      "zh-CN": "温润馆藏羊皮米纸配复古焦糖赭石",
    },
    accent: "#B5673A",
    accentHover: { light: "#A15425", dark: "#C78055" },
    accentActive: { light: "rgba(208, 121, 68, 0.26)", dark: "rgba(181, 103, 58, 0.30)" },
    accentTint: { light: "#F4DFD4", dark: "#462716" },
    light: {
      bg: "#F7F1E3",
      surface: "#F7F1E3",
      elevated: "#F5F5F5",
      surface3: "#F8F2E4",
      overlay: "#F5F5F5",
      sidebar: "#F7F0E1",
      codeBg: "#F5F5F5",
      inlineCodeBg: "rgba(3, 1, 0, 0.05)",
      codeFg: "#2A241C",
      userBubble: "#EBE5D5",
      hoverWash: "rgba(3, 1, 0, 0.08)",
      hoverSolid: "#ECE6D8",
      text: "#100C04",
      secondary: "#665E4C",
      muted: "#867D6A",
      caption: "#A7A08E",
      border: "#E1DBCD",
      border2: "#D7D1C3",
      border3: "#C8C2B5",
      link: "#9C542A",
      proseLink: "#8F4A1C",
      proseLinkHover: "#824117",
      logoInk: "#100C04",
    },
    dark: {
      bg: "#1D1A16",
      surface: "#26221E",
      elevated: "#2D2925",
      surface3: "#36332F",
      overlay: "#2D2925",
      sidebar: "#1D1A16",
      codeBg: "#26221E",
      inlineCodeBg: "rgba(255, 255, 250, 0.05)",
      codeFg: "#F3ECDF",
      userBubble: "rgba(255, 255, 250, 0.06)",
      hoverWash: "rgba(255, 255, 250, 0.08)",
      hoverSolid: "#36332F",
      text: "#FFFEF9",
      secondary: "#BCBAAE",
      muted: "#99978A",
      caption: "#747267",
      border: "rgba(255, 255, 250, 0.09)",
      border2: "rgba(255, 255, 250, 0.18)",
      border3: "rgba(255, 255, 250, 0.30)",
      link: "#C78D6E",
      proseLink: "#E3A676",
      proseLinkHover: "#E4A98A",
      logoInk: "#FFFEF9",
    },
  },
  {
    id: "forest",
    name: { en: "Forest", "zh-CN": "苔原森林" },
    tagline: {
      en: "Calm botanical sage on misty pine slate",
      "zh-CN": "静谧松林薄雾绿配深苔原暗底",
    },
    accent: "#3F8F6F",
    accentHover: { light: "#287C5D", dark: "#5BA487" },
    accentActive: { light: "rgba(74, 166, 131, 0.26)", dark: "rgba(63, 143, 111, 0.30)" },
    accentTint: { light: "#D4EADF", dark: "#0F3929" },
    light: {
      bg: "#F7FBF7",
      surface: "#F7FBF7",
      elevated: "#FDFDFD",
      surface3: "#F8FCF8",
      overlay: "#FDFDFD",
      sidebar: "#F6FBF6",
      codeBg: "#FDFDFD",
      inlineCodeBg: "rgba(3, 4, 3, 0.05)",
      codeFg: "#14201A",
      userBubble: "#EAEFEA",
      hoverWash: "rgba(3, 4, 3, 0.08)",
      hoverSolid: "#ECF0EC",
      text: "#101310",
      secondary: "#606960",
      muted: "#7F897F",
      caption: "#A3ABA3",
      border: "#DDE5DD",
      border2: "#CFD9CF",
      border3: "#BFCBC0",
      link: "#2D795C",
      proseLink: "#256B50",
      proseLinkHover: "#196348",
      logoInk: "#101310",
    },
    dark: {
      bg: "#151A17",
      surface: "#1D221F",
      elevated: "#242926",
      surface3: "#2E3330",
      overlay: "#242926",
      sidebar: "#151A17",
      codeBg: "#1D221F",
      inlineCodeBg: "rgba(249, 255, 252, 0.05)",
      codeFg: "#E9F2EC",
      userBubble: "#27302B",
      hoverWash: "rgba(249, 255, 252, 0.08)",
      hoverSolid: "#2E3330",
      text: "#F7FFFA",
      secondary: "#AEBCB4",
      muted: "#8A9A90",
      caption: "#67756C",
      border: "#252A27",
      border2: "#2F3431",
      border3: "#3C423E",
      link: "#74A991",
      proseLink: "#7FCFAE",
      proseLinkHover: "#90C5AD",
      logoInk: "#F7FFFA",
    },
  },
  {
    id: "dusk",
    name: { en: "Dusk", "zh-CN": "暮色星澜" },
    tagline: {
      en: "Editorial iris violet tuned for relaxed evening sessions",
      "zh-CN": "柔润鸢尾暮紫配深夜星澜对比度",
    },
    accent: "#8A6AE6",
    accentHover: { light: "#7856D1", dark: "#A183F4" },
    accentActive: { light: "rgba(161, 123, 255, 0.26)", dark: "rgba(138, 106, 230, 0.30)" },
    accentTint: { light: "#E4E1F6", dark: "#312B4A" },
    light: {
      bg: "#FAF8FF",
      surface: "#FAF8FF",
      elevated: "#FDFDFD",
      surface3: "#FBF9FF",
      overlay: "#FDFDFD",
      sidebar: "#FAF7FF",
      codeBg: "#FDFDFD",
      inlineCodeBg: "rgba(3, 3, 6, 0.05)",
      codeFg: "#17132A",
      userBubble: "#EEEBF4",
      hoverWash: "rgba(3, 3, 6, 0.08)",
      hoverSolid: "#EFEDF4",
      text: "#121116",
      secondary: "#666370",
      muted: "#868391",
      caption: "#A8A6B2",
      border: "#E3DFF0",
      border2: "#D6D1E6",
      border3: "#C7C0DA",
      link: "#7657CA",
      proseLink: "#5B3FC4",
      proseLinkHover: "#6142AD",
      logoInk: "#121116",
    },
    dark: {
      bg: "#18161F",
      surface: "#201E28",
      elevated: "#27252F",
      surface3: "#312F39",
      overlay: "#27252F",
      sidebar: "#18161F",
      codeBg: "#201E28",
      inlineCodeBg: "rgba(255, 254, 255, 0.05)",
      codeFg: "#EFECFA",
      userBubble: "#2D2A37",
      hoverWash: "rgba(255, 254, 255, 0.08)",
      hoverSolid: "#312F39",
      text: "#FCF9FF",
      secondary: "#B9B3BF",
      muted: "#97909D",
      caption: "#726C77",
      border: "#282630",
      border2: "#32303A",
      border3: "#403D48",
      link: "#A593ED",
      proseLink: "#B3A1FF",
      proseLinkHover: "#C1B0FF",
      logoInk: "#FCF9FF",
    },
  },
  {
    id: "rose",
    name: { en: "Rose", "zh-CN": "玫瑰编辑" },
    tagline: {
      en: "Soft rose quartz paper with deep garnet accent",
      "zh-CN": "轻柔玫瑰晶纸配深石榴红重点色",
    },
    accent: "#D4577C",
    accentHover: { light: "#BF426A", dark: "#E8738F" },
    accentActive: { light: "rgba(243, 101, 141, 0.26)", dark: "rgba(212, 87, 124, 0.30)" },
    accentTint: { light: "#F5DDE1", dark: "#47242D" },
    light: {
      bg: "#FDF1F2",
      surface: "#FDF1F2",
      elevated: "#F8F8F8",
      surface3: "#FEF2F3",
      overlay: "#F8F8F8",
      sidebar: "#FEF0F1",
      codeBg: "#F8F8F8",
      inlineCodeBg: "rgba(4, 1, 2, 0.05)",
      codeFg: "#24141A",
      userBubble: "#F2E4E5",
      hoverWash: "rgba(4, 1, 2, 0.08)",
      hoverSolid: "#F2E6E7",
      text: "#140C0D",
      secondary: "#6E5C5E",
      muted: "#8F7B7D",
      caption: "#B09EA0",
      border: "#E7DBDC",
      border2: "#DCD1D2",
      border3: "#CEC2C3",
      link: "#B94569",
      proseLink: "#A8325A",
      proseLinkHover: "#9D3254",
      logoInk: "#140C0D",
    },
    dark: {
      bg: "#1D1618",
      surface: "#261E20",
      elevated: "#2D2527",
      surface3: "#372F31",
      overlay: "#2D2527",
      sidebar: "#1D1618",
      codeBg: "#261E20",
      inlineCodeBg: "rgba(255, 253, 255, 0.05)",
      codeFg: "#F8ECEF",
      userBubble: "rgba(255, 253, 255, 0.06)",
      hoverWash: "rgba(255, 253, 255, 0.08)",
      hoverSolid: "#372F31",
      text: "#FFF9FC",
      secondary: "#BFB3B9",
      muted: "#9D8F96",
      caption: "#776B72",
      border: "rgba(255, 253, 255, 0.09)",
      border2: "rgba(255, 253, 255, 0.18)",
      border3: "rgba(255, 253, 255, 0.30)",
      link: "#E3879E",
      proseLink: "#F29BB4",
      proseLinkHover: "#FFA4BA",
      logoInk: "#FFF9FC",
    },
  },
  {
    id: "off",
    name: { en: "Host Native", "zh-CN": "宿主原生" },
    tagline: {
      en: "Keep host colors while using pet, outline rail & sound cues",
      "zh-CN": "保留宿主原生色板，仅启用小宠物、大纲栏与提示音",
    },
    accent: "#D97757",
    accentHover: { light: "#C46343", dark: "#EB9170" },
    accentActive: { light: "rgba(246, 136, 98, 0.26)", dark: "rgba(217, 119, 87, 0.30)" },
    accentTint: { light: "#F6DED7", dark: "#48261B" },
    light: {
      bg: "#FFFFFF",
      surface: "#F4F4F5",
      elevated: "#FFFFFF",
      surface3: "#F9FAFB",
      overlay: "#FFFFFF",
      sidebar: "#F9FAFB",
      codeBg: "#F4F4F5",
      inlineCodeBg: "rgba(0, 0, 0, 0.05)",
      codeFg: "#18181B",
      userBubble: "#F1F5F9",
      hoverWash: "rgba(0, 0, 0, 0.06)",
      hoverSolid: "#F4F4F5",
      text: "#18181B",
      secondary: "#52525B",
      muted: "#71717A",
      caption: "#A1A1AA",
      border: "#E4E4E7",
      border2: "#D4D4D8",
      border3: "#A1A1AA",
      link: "#2563EB",
      proseLink: "#2563EB",
      proseLinkHover: "#1D4ED8",
      logoInk: "#18181B",
    },
    dark: {
      bg: "#18181B",
      surface: "#232327",
      elevated: "#2E2E34",
      surface3: "#383840",
      overlay: "#2E2E34",
      sidebar: "#141417",
      codeBg: "#202024",
      inlineCodeBg: "rgba(255, 255, 255, 0.06)",
      codeFg: "#F4F4F5",
      userBubble: "#27272A",
      hoverWash: "rgba(255, 255, 255, 0.08)",
      hoverSolid: "#383840",
      text: "#F4F4F5",
      secondary: "#D4D4D8",
      muted: "#A1A1AA",
      caption: "#71717A",
      border: "#3F3F46",
      border2: "#52525B",
      border3: "#71717A",
      link: "#93C5FD",
      proseLink: "#93C5FD",
      proseLinkHover: "#BFDBFE",
      logoInk: "#F4F4F5",
    },
  },
];

const MASCOTS = [
  { id: "crab", name: { en: "Clawd Crab", "zh-CN": "Clawd 像素蟹" }, tagline: { en: "Original dsh-claude-style pixel crab (19 animations)", "zh-CN": "原版 dsh-claude-style 像素蟹（19 组动画 + 互动戳一戳）" } },
  { id: "deepy", name: { en: "Deepy Whale", "zh-CN": "Deepy 小鲸鱼" }, tagline: { en: "Original pixel whale with animated water spout", "zh-CN": "原版 Deepy 像素小鲸鱼（喷水、思考与打盹动画）" } },
  { id: "whalegirl", name: { en: "Whale Girl", "zh-CN": "鲸娘" }, tagline: { en: "Original pixel whale-hoodie companion", "zh-CN": "原版像素鲸娘（独立帧节奏与互动动画）" } },
  { id: "spark", name: { en: "Claude Spark", "zh-CN": "星芒火花" }, tagline: { en: "Editorial 8-ray sunburst emblem", "zh-CN": "极简编辑风八角星芒徽记" } },
  { id: "off", name: { en: "Hidden", "zh-CN": "关闭小宠物" }, tagline: { en: "Disable floating pet overlay", "zh-CN": "不在主界面展示桌面小宠物" } },
];

const PET_STATES = [
  { id: "idle", label: { en: "Idle", "zh-CN": "待机陪伴" }, bubble: { en: "Ready when you are", "zh-CN": "随时待命" } },
  { id: "thinking", label: { en: "Thinking", "zh-CN": "深度思考" }, bubble: { en: "Reasoning deeply...", "zh-CN": "正在认真推演…" } },
  { id: "typing", label: { en: "Typing", "zh-CN": "输入陪伴" }, bubble: { en: "Clean prompt!", "zh-CN": "这个思路很清晰~" } },
  { id: "conducting", label: { en: "Working", "zh-CN": "并发工具" }, bubble: { en: "Tools & agents busy", "zh-CN": "工具与子任务运行中" } },
  { id: "building", label: { en: "Building", "zh-CN": "构建中" }, bubble: { en: "Compiling & testing...", "zh-CN": "构建与检查中…" } },
  { id: "notification", label: { en: "Approval", "zh-CN": "等待确认" }, bubble: { en: "Waiting for your OK!", "zh-CN": "需要你确认一下！" } },
  { id: "error", label: { en: "Error", "zh-CN": "遇到异常" }, bubble: { en: "Hit a small snag", "zh-CN": "遇到了一点状况" } },
  { id: "happy", label: { en: "Done!", "zh-CN": "完成庆祝" }, bubble: { en: "Turn complete!", "zh-CN": "本轮已完成！" } },
  { id: "sleeping", label: { en: "Sleep", "zh-CN": "打盹小憩" }, bubble: { en: "Zzz… resting", "zh-CN": "Zzz… 休息片刻" } },
];

const DEFAULT_SETTINGS = Object.freeze({
  themePreset: "claude",
  customAccent: "",
  customLightBg: "",
  customDarkBg: "",
  customCodeBg: "",
  typography: "editorial",
  mascot: "crab",
  mascotStyle: "pixel",
  mascotPlacement: "composer",
  mascotChatter: true,
  conversationWidth: "1",
  composerGap: "theme",
  sidebarDensity: "relaxed",
  pageZoom: "100",
  navigatorRail: true,
  turnStats: true,
  soundCue: "soft",
  welcomeTagline: "",
  widgetPosition: "hidden",
  reduceMotion: false,
});

const PRESET_IDS = new Set(PRESETS.map((p) => p.id));
const MASCOT_IDS = new Set(MASCOTS.map((m) => m.id));
const MASCOT_STYLES = new Set(["pixel", "vector"]);
const PLACEMENTS = new Set(["composer", "corner"]);
const TYPOGRAPHY_IDS = new Set(["editorial", "serif", "mono", "system"]);
const WIDTH_IDS = new Set(["1", "0.85", "0.7", "0.6"]);
const GAP_IDS = new Set(["compact", "theme", "roomy"]);
const DENSITY_IDS = new Set(["relaxed", "compact"]);
const ZOOM_IDS = new Set(["90", "95", "100", "105", "110"]);
const SOUND_IDS = new Set(["off", "soft", "clear"]);
const WIDGET_POSITIONS = new Set(["bottom-right", "bottom-left", "top-right", "hidden"]);

function sanitizeHex(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed.toUpperCase() : "";
}

function normalizeSettings(raw) {
  const input = raw && typeof raw === "object" ? raw : {};
  let mascot = input.mascot === "clawd" ? "crab" : input.mascot;
  if (!MASCOT_IDS.has(mascot)) mascot = DEFAULT_SETTINGS.mascot;
  return {
    themePreset: PRESET_IDS.has(input.themePreset) ? input.themePreset : DEFAULT_SETTINGS.themePreset,
    customAccent: sanitizeHex(input.customAccent),
    customLightBg: sanitizeHex(input.customLightBg),
    customDarkBg: sanitizeHex(input.customDarkBg),
    customCodeBg: sanitizeHex(input.customCodeBg),
    typography: TYPOGRAPHY_IDS.has(input.typography) ? input.typography : DEFAULT_SETTINGS.typography,
    mascot,
    mascotStyle: MASCOT_STYLES.has(input.mascotStyle) ? input.mascotStyle : DEFAULT_SETTINGS.mascotStyle,
    mascotPlacement: "composer",
    mascotChatter: typeof input.mascotChatter === "boolean" ? input.mascotChatter : DEFAULT_SETTINGS.mascotChatter,
    conversationWidth: WIDTH_IDS.has(String(input.conversationWidth)) ? String(input.conversationWidth) : DEFAULT_SETTINGS.conversationWidth,
    composerGap: GAP_IDS.has(input.composerGap) ? input.composerGap : DEFAULT_SETTINGS.composerGap,
    sidebarDensity: DENSITY_IDS.has(input.sidebarDensity) ? input.sidebarDensity : DEFAULT_SETTINGS.sidebarDensity,
    pageZoom: ZOOM_IDS.has(String(input.pageZoom)) ? String(input.pageZoom) : DEFAULT_SETTINGS.pageZoom,
    navigatorRail: typeof input.navigatorRail === "boolean" ? input.navigatorRail : DEFAULT_SETTINGS.navigatorRail,
    turnStats: typeof input.turnStats === "boolean" ? input.turnStats : DEFAULT_SETTINGS.turnStats,
    soundCue: SOUND_IDS.has(input.soundCue) ? input.soundCue : DEFAULT_SETTINGS.soundCue,
    welcomeTagline: typeof input.welcomeTagline === "string" ? input.welcomeTagline.trim().slice(0, 60) : "",
    widgetPosition: WIDGET_POSITIONS.has(input.widgetPosition) ? input.widgetPosition : DEFAULT_SETTINGS.widgetPosition,
    reduceMotion: typeof input.reduceMotion === "boolean" ? input.reduceMotion : DEFAULT_SETTINGS.reduceMotion,
  };
}

function getPreset(id) {
  return PRESETS.find((p) => p.id === id) || PRESETS[0];
}

function resolvePalette(settings) {
  const s = normalizeSettings(settings);
  const base = getPreset(s.themePreset);
  const accent = s.customAccent || base.accent;
  const hoverLight = s.customAccent || base.accentHover.light;
  const hoverDark = s.customAccent || base.accentHover.dark;
  return {
    ...base,
    accent,
    accentHover: { light: hoverLight, dark: hoverDark },
    light: {
      ...base.light,
      bg: s.customLightBg || base.light.bg,
      surface: s.customLightBg || base.light.surface,
      codeBg: s.customCodeBg || base.light.codeBg,
      link: s.customAccent || base.light.link,
    },
    dark: {
      ...base.dark,
      bg: s.customDarkBg || base.dark.bg,
      codeBg: s.customCodeBg || base.dark.codeBg,
      link: s.customAccent || base.dark.link,
    },
  };
}

function pickText(value, locale) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  const isZh = typeof locale === "string" && locale.toLowerCase().startsWith("zh");
  return (isZh ? value["zh-CN"] : value.en) || value.en || value["zh-CN"] || "";
}

function buildBundledFontsCssFromMap(urls) {
  if (!urls || typeof urls !== "object") return "";
  const rules = [];
  if (urls.inter) {
    rules.push(`@font-face { font-family: "ClaudeStyle Inter"; src: url("${urls.inter}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; }`);
  }
  if (urls.serif) {
    rules.push(`@font-face { font-family: "ClaudeStyle Serif"; src: url("${urls.serif}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; }`);
  }
  if (urls.mono) {
    rules.push(`@font-face { font-family: "ClaudeStyle Mono"; src: url("${urls.mono}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; }`);
  }
  if (urls.monoItalic) {
    rules.push(`@font-face { font-family: "ClaudeStyle Mono"; src: url("${urls.monoItalic}") format("woff2"); font-weight: 100 900; font-style: italic; font-display: swap; }`);
  }
  if (urls.pixel) {
    rules.push(`@font-face { font-family: "ClaudeStyle Pixel"; src: url("${urls.pixel}") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }`);
  }
  return rules.join("\n");
}

async function loadBundledFontsCss(resolveAssetUrl) {
  if (typeof resolveAssetUrl !== "function") return "";
  const safe = async (rel) => {
    try {
      const val = await Promise.resolve(resolveAssetUrl(rel));
      return typeof val === "string" && val.length > 0 ? val : null;
    } catch {
      return null;
    }
  };
  const [inter, serif, mono, monoItalic, pixel] = await Promise.all([
    safe("assets/fonts/InterVariable.woff2"),
    safe("assets/fonts/NotoSerifVariable.woff2"),
    safe("assets/fonts/JetBrainsMonoVariable.woff2"),
    safe("assets/fonts/JetBrainsMonoItalicVariable.woff2"),
    safe("assets/fonts/ClaudeStylePixel.woff2"),
  ]);
  return buildBundledFontsCssFromMap({ inter, serif, mono, monoItalic, pixel });
}

function buildDynamicHostCss(settings, target, fontsCss = "") {
  const s = normalizeSettings(settings);
  const p = resolvePalette(s);
  const lines = [];
  if (typeof fontsCss === "string" && fontsCss.length > 0) lines.push(fontsCss);
  const widthPx = s.conversationWidth === "0.6" ? "560px" : s.conversationWidth === "0.7" ? "640px" : s.conversationWidth === "0.85" ? "780px" : "";
  const zoomNum = Number(s.pageZoom) / 100;

  if (target === "desktop") {
    if (s.themePreset !== "off" && (s.customAccent || s.customLightBg || s.customDarkBg || s.customCodeBg)) {
      lines.push(`
        html[data-cx-claude-style-active],
        html[data-cx-claude-style-active] [data-theme] {
          --app-color-background-accent: ${p.accent} !important;
          --app-color-background-accent-hover: light-dark(${p.accentHover.light}, ${p.accentHover.dark}) !important;
          --app-color-background-button-primary: ${p.accent} !important;
          --app-color-background-button-primary-hover: light-dark(${p.accentHover.light}, ${p.accentHover.dark}) !important;
          --app-color-icon-accent: ${p.accent} !important;
          --app-color-text-accent: light-dark(${p.light.link}, ${p.dark.link}) !important;
          --app-color-border-focus: ${p.accent} !important;
          --app-color-background-surface: light-dark(${p.light.bg}, ${p.dark.bg}) !important;
          --app-color-background-surface-under: transparent !important;
          --app-color-background-shell: transparent !important;
          --app-color-background-card: light-dark(${p.light.codeBg}, ${p.dark.codeBg}) !important;
          --bg-primary: light-dark(${p.light.bg}, ${p.dark.bg}) !important;
          --bg-secondary: transparent !important;
          --color-background-default: light-dark(${p.light.bg}, ${p.dark.bg}) !important;
          --color-background-surface: light-dark(${p.light.surface}, ${p.dark.surface}) !important;
          --color-text-info: light-dark(${p.light.link}, ${p.dark.link}) !important;
        }
      `);
    }
    if (widthPx) {
      lines.push(`
        html[data-cx-claude-style-active] {
          --thread-content-max-width: ${widthPx};
          --thread-content-responsive-max-width: ${widthPx};
          --chat-max-width: ${widthPx};
        }
      `);
    }
    if (s.composerGap === "compact" || s.composerGap === "roomy") {
      const mb = s.composerGap === "compact" ? "4px" : "24px";
      lines.push(`
        html[data-cx-claude-style-active] [data-codex-composer-root],
        html[data-cx-claude-style-active] [data-codex-composer] {
          margin-bottom: ${mb};
        }
      `);
    }
    if (s.pageZoom !== "100" && Number.isFinite(zoomNum)) {
      lines.push(`html[data-cx-claude-style-active] body { zoom: ${zoomNum}; }`);
    }
  } else {
    if (s.themePreset !== "off" && (s.customAccent || s.customLightBg || s.customDarkBg || s.customCodeBg)) {
      lines.push(`
        html[data-cx-ext-claude-style-active] body {
          --dsw-alias-brand-primary: ${p.accent};
          --dsw-alias-brand-text: #FFFFFF;
          --dsw-alias-state-business-primary: ${p.accent};
          --dsw-alias-state-business-tertiary: ${p.accentTint.light};
          --dsw-alias-button-primary-fill: ${p.accent};
          --dsw-alias-button-primary-hover: ${p.accentHover.light};
          --dsw-alias-label-primary-foreground: #FFFFFF;
          --dsw-alias-link: ${p.light.link};
          --dsw-alias-bg-base: ${p.light.bg};
          --dsw-alias-bg-module-platform: ${p.light.bg};
          --dsw-specific-sidebar-fill: transparent;
          --dsw-alias-bg-layer-1: ${p.light.codeBg};
          --dsw-alias-markdown-code-block: ${p.light.codeBg};
          --dsw-specific-input-major: ${p.light.elevated};
          --dsw-specific-bubble: ${p.light.userBubble};
        }
        html[data-cx-ext-claude-style-active] body[data-ds-dark-theme],
        html[data-cx-ext-claude-style-active] body.ds-dark-theme {
          --dsw-alias-brand-text: #FBFBFB;
          --dsw-alias-state-business-tertiary: ${p.accentTint.dark};
          --dsw-alias-button-primary-hover: ${p.accentHover.dark};
          --dsw-alias-label-primary-foreground: #FBFBFB;
          --dsw-alias-link: ${p.dark.link};
          --dsw-alias-bg-base: ${p.dark.bg};
          --dsw-alias-bg-module-platform: ${p.dark.bg};
          --dsw-specific-sidebar-fill: transparent;
          --dsw-alias-bg-layer-1: ${p.dark.codeBg};
          --dsw-alias-markdown-code-block: ${p.dark.codeBg};
          --dsw-specific-input-major: ${p.dark.surface};
          --dsw-specific-bubble: ${p.dark.userBubble};
        }
      `);
    }
    if (widthPx) {
      lines.push(`
        @media (min-width: 769px) {
          html[data-cx-ext-claude-style-active] {
            --dsh-chat-user-width: min(100%, ${widthPx});
            --dsh-conversation-column-width: min(100%, ${widthPx});
          }
        }
      `);
    }
    if (s.composerGap === "compact" || s.composerGap === "roomy") {
      const mb = s.composerGap === "compact" ? "0px" : "20px";
      lines.push(`
        @media (min-width: 769px) {
          html[data-cx-ext-claude-style-active] [data-composer-card] {
            margin-bottom: ${mb};
          }
        }
      `);
    }
    if (s.pageZoom !== "100" && Number.isFinite(zoomNum)) {
      lines.push(`@media (min-width: 769px) { html[data-cx-ext-claude-style-active] body { zoom: ${zoomNum}; margin: 0; } }`);
    }
  }
  return lines.join("\n");
}

// Pure Web Audio API chime synthesizer — zero external media files or network fetches.

let sharedAudioCtx = null;
let lastPlayedAt = 0;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(ctx, freq, startOffset, duration, gainPeak, type = "sine") {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/**
 * Play a gentle synthesized studio chime.
 * @param {"off"|"soft"|"clear"} mode
 * @param {"complete"|"attention"|"error"|"pet"} kind
 * @param {boolean} [force]
 */
function playCue(mode, kind = "complete", force = false) {
  if (!force && (mode === "off" || !mode)) return;
  const nowMs = Date.now();
  if (!force && nowMs - lastPlayedAt < 1200) return;
  lastPlayedAt = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  const vol = mode === "clear" ? 0.095 : 0.045;
  const wave = mode === "clear" ? "triangle" : "sine";

  if (kind === "attention") {
    playTone(ctx, 587.33, 0, 0.16, vol, wave); // D5
    playTone(ctx, 880.0, 0.12, 0.24, vol * 1.1, wave); // A5
    return;
  }
  if (kind === "error") {
    playTone(ctx, 329.63, 0, 0.15, vol, "triangle"); // E4
    playTone(ctx, 246.94, 0.14, 0.24, vol, "triangle"); // B3
    return;
  }
  if (kind === "pet") {
    playTone(ctx, 659.25, 0, 0.09, vol * 0.7, "sine");
    playTone(ctx, 987.77, 0.06, 0.12, vol * 0.65, "sine");
    return;
  }
  // complete: warm rising major chord arpeggio
  playTone(ctx, 523.25, 0, 0.18, vol, wave); // C5
  playTone(ctx, 659.25, 0.09, 0.2, vol, wave); // E5
  playTone(ctx, 783.99, 0.18, 0.34, vol * 0.9, wave); // G5
}

// Animated companion pets: original dsh-claude-style 0.22.1 WAAPI pixel-art sprite player
// (Clawd Crab, Deepy Whale, Whale Girl) with graceful vector SVG fallback + Claude Spark.
// Light DOM & Shadow DOM safe.
const SVG_NS = "http://www.w3.org/2000/svg";

const CRAB_FRAME_MS = 80;
const CRAB_GUTTER = 1;
const CRAB_SHEETS = {
  idle: { frames: 24, box: [24, 20, 24, 16], still: 0 },
  "idle-look": { frames: 31, box: [24, 20, 24, 16], still: 0 },
  "idle-wave": { frames: 12, box: [24, 15, 24, 21], still: 0 },
  "idle-laptop": { frames: 43, box: [14, 13, 34, 23], still: 0 },
  thinking: { frames: 48, box: [20, 0, 30, 36], still: 24 },
  typing: { frames: 6, box: [15, 22, 28, 14], still: 0 },
  music: { frames: 16, box: [19, 9, 31, 27], still: 0 },
  conducting: { frames: 24, box: [20, 12, 29, 24], still: 0 },
  building: { frames: 6, box: [15, 19, 28, 17], still: 0 },
  error: { frames: 24, box: [23, 11, 26, 25], still: 4 },
  happy: { frames: 32, box: [18, 6, 34, 30], still: 3 },
  notification: { frames: 16, box: [24, 8, 24, 28], still: 0 },
  compacting: { frames: 20, box: [21, 20, 30, 16], still: 3 },
  sleeping: { frames: 32, box: [18, 1, 31, 35], still: 0 },
  waking: { frames: 12, box: [24, 4, 24, 32], still: 11 },
  "poke-left": { frames: 10, box: [24, 20, 27, 16], still: 0 },
  "poke-right": { frames: 10, box: [21, 20, 27, 16], still: 0 },
  tickle: { frames: 16, box: [23, 18, 26, 18], still: 0 },
  drag: { frames: 8, box: [23, 12, 26, 22], still: 0 },
};

const DEEPY_FRAME_MS = 50;
const DEEPY_GUTTER = 1;
const DEEPY_SHEETS = {
  idle: { frames: 48, box: [12, 26, 36, 24], still: 0 },
  "idle-look": { frames: 68, box: [11, 11, 37, 39], still: 0 },
  "idle-spout": { frames: 64, box: [8, 17, 39, 33], still: 0 },
  thinking: { frames: 48, box: [0, 6, 47, 44], still: 20 },
  typing: { frames: 48, box: [0, 17, 52, 33], still: 16 },
  music: { frames: 32, box: [2, 10, 48, 40], still: 0 },
  conducting: { frames: 48, box: [1, 0, 51, 50], still: 6 },
  building: { frames: 48, box: [2, 0, 50, 50], still: 0 },
  error: { frames: 48, box: [4, 17, 45, 33], still: 24 },
  happy: { frames: 52, box: [0, 5, 52, 45], still: 44 },
  notification: { frames: 32, box: [3, 7, 47, 43], still: 12 },
  compacting: { frames: 56, box: [2, 14, 46, 36], still: 20 },
  sleeping: { frames: 64, box: [2, 2, 44, 48], still: 10 },
  waking: { frames: 30, box: [8, 4, 44, 46], still: 29 },
  "poke-left": { frames: 40, box: [1, 16, 50, 34], still: 0 },
  "poke-right": { frames: 40, box: [8, 16, 44, 34], still: 0 },
  tickle: { frames: 48, box: [9, 17, 43, 33], still: 0 },
  drag: { frames: 24, box: [10, 4, 41, 46], still: 0 },
};

const WHALE_GIRL_FRAME_MS = 100;
const WHALE_GIRL_SHEETS = {
  idle: { frames: 21, box: [0, 0, 69, 66], still: 0, columns: 21, durs: [700, 280, 280, 240, 360, 60, 90, 60, 650, 280, 280, 240, 420, 60, 80, 60, 140, 60, 80, 60, 800] },
  "idle-look": { frames: 13, box: [0, 0, 69, 66], still: 0, columns: 13, durs: [500, 420, 70, 80, 70, 380, 420, 110, 420, 140, 140, 140, 400] },
  "idle-spout": { frames: 11, box: [0, 0, 69, 66], still: 0, columns: 11, durs: [450, 260, 110, 110, 130, 150, 170, 170, 170, 350, 400] },
  thinking: { frames: 17, box: [0, 0, 69, 66], still: 0, columns: 17, durs: [220, 220, 260, 260, 260, 300, 170, 170, 170, 170, 170, 170, 90, 110, 200, 200, 260] },
  typing: { frames: 14, box: [0, 0, 69, 66], still: 0, columns: 14, durs: [150, 170, 150, 170, 150, 170, 210, 150, 170, 150, 170, 150, 170, 210] },
  music: { frames: 8, box: [0, 0, 69, 66], still: 0, columns: 8, durs: [150, 150, 150, 150, 150, 150, 150, 150] },
  conducting: { frames: 12, box: [0, 0, 69, 66], still: 0, columns: 12, durs: [150, 150, 150, 150, 150, 150, 150, 150, 150, 150, 150, 150] },
  building: { frames: 24, box: [0, 0, 69, 66], still: 0, columns: 24, durs: [130, 100, 80, 90, 100, 120, 90, 130, 130, 100, 80, 90, 100, 120, 90, 130, 130, 100, 80, 90, 100, 120, 90, 130] },
  error: { frames: 10, box: [0, 0, 69, 66], still: 0, columns: 10, durs: [90, 80, 80, 80, 90, 200, 200, 160, 200, 300] },
  happy: { frames: 11, box: [0, 0, 69, 66], still: 0, columns: 11, durs: [200, 90, 90, 100, 100, 100, 100, 110, 110, 120, 400] },
  notification: { frames: 8, box: [0, 0, 69, 66], still: 0, columns: 8, durs: [110, 110, 110, 110, 110, 110, 110, 110] },
  compacting: { frames: 10, box: [0, 0, 69, 66], still: 0, columns: 10, durs: [300, 130, 130, 130, 130, 200, 100, 160, 220, 240] },
  sleeping: { frames: 6, box: [0, 0, 69, 66], still: 0, columns: 6, durs: [330, 330, 330, 330, 330, 330] },
  waking: { frames: 11, box: [0, 0, 69, 66], still: 0, columns: 11, durs: [420, 110, 120, 100, 100, 110, 200, 70, 80, 70, 500] },
  "poke-left": { frames: 11, box: [0, 0, 69, 66], still: 0, columns: 11, durs: [300, 110, 90, 90, 200, 140, 140, 240, 200, 200, 400] },
  "poke-right": { frames: 11, box: [0, 0, 69, 66], still: 0, columns: 11, durs: [300, 110, 90, 90, 200, 140, 140, 240, 200, 200, 400] },
  tickle: { frames: 14, box: [0, 0, 69, 66], still: 0, columns: 14, durs: [90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 200, 400] },
  drag: { frames: 10, box: [0, 0, 69, 66], still: 0, columns: 10, durs: [90, 90, 90, 90, 90, 90, 90, 90, 90, 90] },
};

const SPRITE_SPECS = {
  crab: {
    canvasW: 104,
    canvasH: 72,
    frameMs: CRAB_FRAME_MS,
    gutter: CRAB_GUTTER,
    pixelated: true,
    hasInk: true,
    sheets: CRAB_SHEETS,
    extras: ["idle-look", "idle-wave", "idle-laptop"],
  },
  deepy: {
    canvasW: 104,
    canvasH: 104,
    frameMs: DEEPY_FRAME_MS,
    gutter: DEEPY_GUTTER,
    pixelated: false,
    hasInk: false,
    sheets: DEEPY_SHEETS,
    extras: ["idle-look", "idle-spout"],
  },
  whalegirl: {
    canvasW: 138,
    canvasH: 132,
    frameMs: WHALE_GIRL_FRAME_MS,
    gutter: 0,
    pixelated: true,
    hasInk: false,
    sheets: WHALE_GIRL_SHEETS,
    extras: ["idle-look", "idle-spout"],
  },
};

const imageStatusCache = new Map();

function preloadImage(url) {
  if (!url) return Promise.resolve(false);
  const cached = imageStatusCache.get(url);
  if (cached === "ok") return Promise.resolve(true);
  if (cached === "fail") return Promise.resolve(false);
  if (cached && typeof cached.then === "function") return cached;
  const p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      imageStatusCache.set(url, "ok");
      resolve(true);
    };
    img.onerror = () => {
      imageStatusCache.set(url, "fail");
      resolve(false);
    };
    img.src = url;
  });
  imageStatusCache.set(url, p);
  return p;
}

const PET_CSS = `
.cs-pet-root {
  --cs-pet-accent: #D97757;
  --cs-pet-ink: #161616;
  --cs-pet-ink-mask: #91888B;
  --cs-pet-surface: #FFFFFF;
  --cs-pet-border: rgba(22, 22, 22, 0.14);
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  -webkit-user-select: none;
  pointer-events: none;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
.cs-pet-btn {
  position: relative;
  pointer-events: auto;
  display: inline-flex;
  align-items: flex-end;
  justify-content: center;
  width: 52px;
  height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  color: var(--cs-pet-accent);
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.14));
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  outline: none;
}
.cs-pet-root[data-size="sm"] .cs-pet-btn { width: 38px; height: 32px; }
.cs-pet-root[data-size="lg"] .cs-pet-btn { width: 108px; height: 92px; }

/* Pixel-art sprite sizing */
.cs-pet-root[data-render="sprite"] .cs-pet-btn {
  width: 96px;
  height: 76px;
  filter: none;
}
.cs-pet-root[data-render="sprite"][data-mascot="deepy"] .cs-pet-btn {
  width: 92px;
  height: 88px;
}
.cs-pet-root[data-render="sprite"][data-mascot="whalegirl"] .cs-pet-btn {
  width: 108px;
  height: 102px;
}
.cs-pet-root[data-render="sprite"][data-size="sm"] .cs-pet-btn {
  width: 48px;
  height: 38px;
}
.cs-pet-root[data-render="sprite"][data-size="sm"][data-mascot="deepy"] .cs-pet-btn {
  width: 46px;
  height: 44px;
}
.cs-pet-root[data-render="sprite"][data-size="sm"][data-mascot="whalegirl"] .cs-pet-btn {
  width: 52px;
  height: 48px;
}
.cs-pet-root[data-render="sprite"][data-size="lg"] .cs-pet-btn {
  width: 132px;
  height: 112px;
}
.cs-pet-root[data-render="sprite"][data-size="lg"][data-mascot="whalegirl"] .cs-pet-btn {
  width: 146px;
  height: 136px;
}

.cs-pet-btn:hover { transform: translateY(-2px) scale(1.04); }
.cs-pet-btn:active { transform: translateY(1px) scale(0.96); }
.cs-pet-btn:focus-visible { outline: 2px solid var(--cs-pet-accent); border-radius: 10px; }

.cs-pet-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
  display: block;
}

/* Pixel-art sprite viewport & strip (exact dsh-claude-style 2px/cell math) */
.cs-pet-sprite-wrap {
  position: relative;
  display: none;
  pointer-events: none;
  transform-origin: center bottom;
  flex: 0 0 auto;
}
.cs-pet-root[data-render="sprite"] .cs-pet-sprite-wrap { display: block; }
.cs-pet-root[data-render="sprite"] .cs-pet-svg { display: none; }

.cs-pet-sprite-window {
  position: absolute;
  left: calc(var(--cs-ms-x, 0) * 2px);
  top: calc(var(--cs-ms-y, 0) * 2px);
  width: calc(var(--cs-ms-w, 0) * 2px);
  height: calc(var(--cs-ms-h, 0) * 2px);
  overflow: hidden;
}
.cs-pet-sprite-strip {
  position: relative;
  display: block;
  width: calc(var(--cs-ms-cell-w, 0) * var(--cs-ms-cols, 8) * 2px);
  height: calc(var(--cs-ms-strip-h, 0) * 2px);
  background-image: var(--cs-ms-sheet, none);
  background-repeat: no-repeat;
  background-size: calc(var(--cs-ms-cell-w, 0) * var(--cs-ms-cols, 8) * 2px) auto;
  will-change: transform;
}
.cs-pet-sprite-strip[data-pixelated="true"] {
  image-rendering: pixelated;
}
.cs-pet-sprite-strip[data-has-ink="true"]::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--cs-pet-ink-mask, #91888B);
  -webkit-mask: var(--cs-ms-ink, none) no-repeat 0 0 / 100% 100%;
  mask: var(--cs-ms-ink, none) no-repeat 0 0 / 100% 100%;
  image-rendering: pixelated;
}

.cs-pet-badge {
  position: absolute;
  top: -4px;
  right: -2px;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  line-height: 17px;
  text-align: center;
  background: var(--cs-pet-accent);
  color: #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.22);
  opacity: 0;
  transform: scale(0.6);
  transition: opacity 0.18s ease, transform 0.2s ease;
  pointer-events: none;
  z-index: 3;
}
.cs-pet-root[data-state="notification"] .cs-pet-badge,
.cs-pet-root[data-state="error"] .cs-pet-badge,
.cs-pet-root[data-state="sleeping"] .cs-pet-badge {
  opacity: 1;
  transform: scale(1);
}
.cs-pet-root[data-render="sprite"][data-state="sleeping"] .cs-pet-badge {
  opacity: 0;
}
.cs-pet-root[data-state="error"] .cs-pet-badge { background: #dc2626; }
.cs-pet-root[data-state="sleeping"] .cs-pet-badge {
  background: rgba(30, 41, 59, 0.88);
  color: #e2e8f0;
  font-size: 9px;
}

.cs-pet-bubble {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  white-space: nowrap;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  color: var(--cs-pet-ink);
  background: var(--cs-pet-surface);
  border: 1px solid var(--cs-pet-border);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
  z-index: 5;
}
.cs-pet-root[data-bubble-visible="true"] .cs-pet-bubble,
.cs-pet-btn:hover + .cs-pet-bubble {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

@keyframes cs-pet-breathe {
  0%, 100% { transform: translateY(0) scaleY(1); }
  50% { transform: translateY(-2px) scaleY(1.03); }
}
@keyframes cs-pet-think {
  0%, 100% { transform: translateY(0) rotate(-3deg); }
  50% { transform: translateY(-4px) rotate(3deg); }
}
@keyframes cs-pet-type {
  0%, 100% { transform: translateY(0) scale(1); }
  25% { transform: translateY(-2px) rotate(-2deg); }
  75% { transform: translateY(-1px) rotate(2deg); }
}
@keyframes cs-pet-conduct {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-5px) scale(1.06); }
}
@keyframes cs-pet-notify {
  0%, 100% { transform: translateY(0); }
  20% { transform: translateY(-7px); }
  40% { transform: translateY(0); }
  60% { transform: translateY(-4px); }
}
@keyframes cs-pet-error {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-3px); }
  40% { transform: translateX(3px); }
  60% { transform: translateX(-2px); }
  80% { transform: translateX(2px); }
}
@keyframes cs-pet-happy {
  0% { transform: translateY(0) scale(1); }
  30% { transform: translateY(-9px) scale(1.1); }
  60% { transform: translateY(-2px) scale(0.97); }
  80% { transform: translateY(-6px) scale(1.05); }
  100% { transform: translateY(0) scale(1); }
}
@keyframes cs-pet-sleep {
  0%, 100% { transform: translateY(2px) scale(0.97, 0.94); opacity: 0.86; }
  50% { transform: translateY(3px) scale(1, 0.91); opacity: 0.96; }
}
@keyframes cs-claw-snip {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-12deg); }
}
@keyframes cs-blink {
  0%, 92%, 100% { transform: scaleY(1); }
  96% { transform: scaleY(0.12); }
}
@keyframes cs-orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes cs-spout {
  0%, 100% { transform: translateY(0) scaleY(0.92); opacity: 0.75; }
  50% { transform: translateY(-2px) scaleY(1.12); opacity: 1; }
}
@keyframes cs-poke-jump {
  0% { transform: translateY(0) scale(1); }
  35% { transform: translateY(-12px) scale(1.14) rotate(-6deg); }
  70% { transform: translateY(1px) scale(0.94) rotate(4deg); }
  100% { transform: translateY(0) scale(1); }
}

.cs-pet-body { transform-origin: center 75%; }
.cs-pet-eyes { transform-origin: center; animation: cs-blink 4.6s infinite; }
.cs-pet-arm-l { transform-origin: 26% 62%; }
.cs-pet-arm-r { transform-origin: 74% 62%; }
.cs-pet-orbit { transform-origin: 50% 50%; }
.cs-pet-spout { transform-origin: 50% 100%; animation: cs-spout 1.2s ease-in-out infinite; }

.cs-pet-root[data-state="idle"] .cs-pet-body { animation: cs-pet-breathe 3s ease-in-out infinite; }
.cs-pet-root[data-state="thinking"] .cs-pet-body { animation: cs-pet-think 1.3s ease-in-out infinite; }
.cs-pet-root[data-state="typing"] .cs-pet-body { animation: cs-pet-type 0.45s ease-in-out infinite; }
.cs-pet-root[data-state="typing"] .cs-pet-arm-l { animation: cs-claw-snip 0.35s ease-in-out infinite; }
.cs-pet-root[data-state="typing"] .cs-pet-arm-r { animation: cs-claw-snip 0.35s ease-in-out infinite reverse; }
.cs-pet-root[data-state="conducting"] .cs-pet-body { animation: cs-pet-conduct 0.9s ease-in-out infinite; }
.cs-pet-root[data-state="conducting"] .cs-pet-orbit { animation: cs-orbit 2.8s linear infinite; }
.cs-pet-root[data-state="conducting"] .cs-pet-arm-l { animation: cs-claw-snip 0.6s ease-in-out infinite; }
.cs-pet-root[data-state="conducting"] .cs-pet-arm-r { animation: cs-claw-snip 0.6s ease-in-out infinite reverse; }
.cs-pet-root[data-state="notification"] .cs-pet-body { animation: cs-pet-notify 1.4s ease-in-out infinite; }
.cs-pet-root[data-state="error"] .cs-pet-body { animation: cs-pet-error 0.45s ease-in-out 2; }
.cs-pet-root[data-state="happy"] .cs-pet-body { animation: cs-pet-happy 0.9s ease-in-out 2; }
.cs-pet-root[data-state="sleeping"] .cs-pet-body { animation: cs-pet-sleep 2.8s ease-in-out infinite; }
.cs-pet-root[data-state="sleeping"] .cs-pet-eyes { transform: scaleY(0.14); animation: none; }
.cs-pet-root[data-render="vector"][data-poked="true"] .cs-pet-btn { animation: cs-poke-jump 0.55s cubic-bezier(0.34, 1.56, 0.64, 1); }

.cs-pet-root[data-reduce-motion="true"] * {
  animation: none !important;
  transition: none !important;
}
`;

function el(tag, attrs = {}, children = []) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  for (const c of children) node.appendChild(c);
  return node;
}

function addStateFX(body, state) {
  if (state === "happy") {
    body.appendChild(el("path", { d: "M12 7 L14 3 L16 7 L14 11 Z", fill: "#FBBF24" }));
    body.appendChild(el("path", { d: "M48 7 L50 3 L52 7 L50 11 Z", fill: "#FBBF24" }));
  } else if (state === "error") {
    body.appendChild(el("path", { d: "M47 10 Q51 14 48 18 Q44 15 47 10 Z", fill: "#60A5FA" }));
  } else if (state === "notification") {
    body.appendChild(el("circle", { cx: 32, cy: 4, r: 2.2, fill: "#F59E0B" }));
  }
}

function buildCrabSvg(state) {
  const coral = "#D97757";
  const coralDark = "#B55638";
  const coralLight = "#F09B7E";
  const body = el("g", { class: "cs-pet-body" }, [
    el("rect", { x: 19, y: 12, width: 26, height: 18, rx: 4, fill: coral }),
    el("rect", { x: 22, y: 12, width: 20, height: 4, rx: 2, fill: coralLight, opacity: "0.75" }),
    el("g", { class: "cs-pet-arm-l" }, [
      el("rect", { x: 10, y: 16, width: 8, height: 10, rx: 2, fill: coral }),
      el("rect", { x: 8, y: 11.5, width: 5, height: 6.5, rx: 1.5, fill: coralDark }),
      el("rect", { x: 14, y: 11.5, width: 5, height: 6.5, rx: 1.5, fill: coral }),
    ]),
    el("g", { class: "cs-pet-arm-r" }, [
      el("rect", { x: 46, y: 16, width: 8, height: 10, rx: 2, fill: coral }),
      el("rect", { x: 45, y: 11.5, width: 5, height: 6.5, rx: 1.5, fill: coral }),
      el("rect", { x: 51, y: 11.5, width: 5, height: 6.5, rx: 1.5, fill: coralDark }),
    ]),
    el("rect", { x: 21, y: 30, width: 4, height: 8, rx: 1.5, fill: coralDark }),
    el("rect", { x: 27, y: 30, width: 4, height: 9, rx: 1.5, fill: coralDark }),
    el("rect", { x: 33, y: 30, width: 4, height: 9, rx: 1.5, fill: coralDark }),
    el("rect", { x: 39, y: 30, width: 4, height: 8, rx: 1.5, fill: coralDark }),
    el("g", { class: "cs-pet-eyes" }, [
      el("rect", { x: 24.5, y: 18, width: 4.2, height: 5, rx: 1, fill: "#181412" }),
      el("rect", { x: 35.3, y: 18, width: 4.2, height: 5, rx: 1, fill: "#181412" }),
      el("rect", { x: 25.5, y: 18.6, width: 1.6, height: 1.6, rx: 0.7, fill: "#FFFFFF" }),
      el("rect", { x: 36.3, y: 18.6, width: 1.6, height: 1.6, rx: 0.7, fill: "#FFFFFF" }),
    ]),
    el("rect", { x: 21, y: 23.5, width: 3.5, height: 2, rx: 1, fill: "#FCA5A5", opacity: "0.8" }),
    el("rect", { x: 39.5, y: 23.5, width: 3.5, height: 2, rx: 1, fill: "#FCA5A5", opacity: "0.8" }),
  ]);

  if (state === "typing" || state === "conducting") {
    body.appendChild(el("rect", { x: 22, y: 28.5, width: 20, height: 10.5, rx: 2, fill: "#1E293B", stroke: "#E2E8F0", "stroke-width": 1.2 }));
    body.appendChild(el("circle", { cx: 32, cy: 33.8, r: 1.7, fill: "#F8FAFC" }));
  }
  if (state === "happy") {
    body.appendChild(el("path", { d: "M29 25.5 Q32 28.5 35 25.5", fill: "none", stroke: "#181412", "stroke-width": 1.6, "stroke-linecap": "round" }));
  }
  addStateFX(body, state);
  if (state === "thinking" || state === "conducting") {
    const orbit = el("g", { class: "cs-pet-orbit" }, [
      el("circle", { cx: 32, cy: 4.5, r: 2.2, fill: "#FBBF24" }),
      el("circle", { cx: 56, cy: 22, r: 1.8, fill: "#60A5FA" }),
    ]);
    return [orbit, body];
  }
  return [body];
}

function buildDeepySvg(state) {
  const sky = "#4D6BFE";
  const skyDark = "#344EC8";
  const skyHi = "#7A94FF";
  const belly = "#DCE6FF";
  const body = el("g", { class: "cs-pet-body" }, [
    el("g", { class: "cs-pet-arm-r" }, [
      el("path", { d: "M47 22 Q56 14 58 18 Q54 24 58 30 Q54 33 47 26 Z", fill: skyDark }),
    ]),
    el("path", { d: "M12 24 C12 13 22 10 34 10 C45 10 50 17 50 25 C50 32 42 36 31 36 C19 36 12 32 12 24 Z", fill: sky }),
    el("path", { d: "M18 14 Q31 10 43 15", fill: "none", stroke: skyHi, "stroke-width": 2, "stroke-linecap": "round", opacity: "0.7" }),
    el("path", { d: "M14 27 C17 34 26 35.5 34 35 C40 34.5 45 31 46 28 C37 29.5 23 29.5 14 27 Z", fill: belly }),
    el("g", { class: "cs-pet-arm-l" }, [
      el("path", { d: "M27 28 Q22 36 29 36 Q33 34 32 28 Z", fill: skyDark }),
    ]),
    el("g", { class: "cs-pet-eyes" }, [
      el("circle", { cx: 21, cy: 21, r: 2.4, fill: "#0F172A" }),
      el("circle", { cx: 20.2, cy: 20.1, r: 0.9, fill: "#FFFFFF" }),
    ]),
    el("ellipse", { cx: 25.5, cy: 24, rx: 2.2, ry: 1.2, fill: "#FDA4AF", opacity: "0.8" }),
  ]);

  if (state === "thinking" || state === "happy" || state === "conducting" || state === "typing") {
    const spout = el("g", { class: "cs-pet-spout" }, [
      el("path", { d: "M29 10 Q25 4 21 6", fill: "none", stroke: "#93C5FD", "stroke-width": 2, "stroke-linecap": "round" }),
      el("path", { d: "M31 10 Q35 3 39 6", fill: "none", stroke: "#93C5FD", "stroke-width": 2, "stroke-linecap": "round" }),
    ]);
    body.appendChild(spout);
  }
  addStateFX(body, state);
  return [body];
}

function buildWhaleGirlSvg(state) {
  const hood = "#4F6DF5";
  const hoodShade = "#3952C9";
  const face = "#FFE8DA";
  const hair = "#1E293B";
  const body = el("g", { class: "cs-pet-body" }, [
    el("circle", { cx: 32, cy: 22, r: 14, fill: hood }),
    el("path", { d: "M17 16 Q13 10 20 12 Z", fill: hoodShade }),
    el("path", { d: "M47 16 Q51 10 44 12 Z", fill: hoodShade }),
    el("g", { class: "cs-pet-arm-l" }, [
      el("rect", { x: 14, y: 27, width: 6, height: 10, rx: 3, fill: hoodShade }),
    ]),
    el("g", { class: "cs-pet-arm-r" }, [
      el("rect", { x: 44, y: 27, width: 6, height: 10, rx: 3, fill: hoodShade }),
    ]),
    el("rect", { x: 20, y: 29, width: 24, height: 11, rx: 5, fill: hood }),
    el("circle", { cx: 32, cy: 23, r: 10.5, fill: face }),
    el("path", { d: "M21.5 21 C23 13 41 13 42.5 21 C38 18 35 20 32 18.5 C29 20 26 18 21.5 21 Z", fill: hair }),
    el("g", { class: "cs-pet-eyes" }, [
      el("circle", { cx: 28, cy: 23.5, r: 1.8, fill: "#1E293B" }),
      el("circle", { cx: 36, cy: 23.5, r: 1.8, fill: "#1E293B" }),
      el("circle", { cx: 27.5, cy: 22.9, r: 0.65, fill: "#FFFFFF" }),
      el("circle", { cx: 35.5, cy: 22.9, r: 0.65, fill: "#FFFFFF" }),
    ]),
    el("circle", { cx: 24.5, cy: 26, r: 1.6, fill: "#FDA4AF", opacity: "0.85" }),
    el("circle", { cx: 39.5, cy: 26, r: 1.6, fill: "#FDA4AF", opacity: "0.85" }),
    el("path", { d: "M29.5 27 Q32 29.2 34.5 27", fill: "none", stroke: "#9A5B50", "stroke-width": 1.3, "stroke-linecap": "round" }),
  ]);
  if (state === "typing" || state === "conducting") {
    body.appendChild(el("rect", { x: 23, y: 31, width: 18, height: 8, rx: 2, fill: "#1E293B", stroke: "#E2E8F0", "stroke-width": 1 }));
  }
  addStateFX(body, state);
  return [body];
}

function buildSparkSvg(state) {
  const spinClass = state === "thinking" || state === "conducting" ? "cs-pet-body cs-pet-orbit" : "cs-pet-body";
  const g = el("g", { class: spinClass });
  for (let i = 0; i < 8; i += 1) {
    g.appendChild(el("rect", {
      x: 30,
      y: 7,
      width: 4,
      height: 12,
      rx: 2,
      fill: "currentColor",
      transform: `rotate(${i * 45} 32 23)`,
    }));
  }
  g.appendChild(el("circle", { cx: 32, cy: 23, r: 5.5, fill: "currentColor" }));
  g.appendChild(el("circle", { cx: 32, cy: 23, r: 2.3, fill: "#FFF8F1" }));
  addStateFX(g, state);
  return [g];
}

function stateBadgeText(state) {
  if (state === "notification") return "!";
  if (state === "error") return "×";
  if (state === "sleeping") return "Zz";
  return "";
}

function computeSpriteScale(mascot, size) {
  if (size === "sm") {
    if (mascot === "whalegirl") return 0.36;
    if (mascot === "deepy") return 0.42;
    return 0.46;
  }
  if (size === "lg") {
    if (mascot === "whalegirl") return 1.02;
    if (mascot === "deepy") return 1.06;
    return 1.24;
  }
  if (mascot === "whalegirl") return 0.76;
  if (mascot === "deepy") return 0.84;
  return 0.92;
}

/**
 * Create a self-contained animated pet component usable in Light DOM or Shadow DOM.
 * Automatically plays original pixel-art sprite sheets when `resolveAssetUrl` is provided
 * and `mascotStyle === "pixel"`, with seamless vector SVG fallback.
 */
function createAnimatedPet(options = {}) {
  const root = document.createElement("div");
  root.className = "cs-pet-root";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "cs-pet-btn";

  const spriteWrap = document.createElement("span");
  spriteWrap.className = "cs-pet-sprite-wrap";
  spriteWrap.setAttribute("aria-hidden", "true");
  const spriteWindow = document.createElement("span");
  spriteWindow.className = "cs-pet-sprite-window";
  const spriteStrip = document.createElement("span");
  spriteStrip.className = "cs-pet-sprite-strip";
  spriteWindow.appendChild(spriteStrip);
  spriteWrap.appendChild(spriteWindow);

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 64 42");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("cs-pet-svg");

  const badge = document.createElement("span");
  badge.className = "cs-pet-badge";

  const bubble = document.createElement("div");
  bubble.className = "cs-pet-bubble";

  btn.appendChild(spriteWrap);
  btn.appendChild(svg);
  btn.appendChild(badge);
  root.appendChild(btn);
  root.appendChild(bubble);

  const resolveAssetUrl = typeof options.resolveAssetUrl === "function" ? options.resolveAssetUrl : null;
  let currentMascot = options.mascot || "crab";
  let currentStyle = options.mascotStyle === "vector" ? "vector" : "pixel";
  let currentState = options.state || "idle";
  let currentSize = options.size || "md";
  let currentLocale = options.locale || "en";
  let showChatter = options.chatter !== false;
  let reduceMotion = Boolean(options.reduceMotion);
  let customBubble = "";
  let pokeTimer = null;
  let bubbleTimer = null;
  let idleExtraTimer = null;
  let reactionKey = null;
  let extraKey = null;
  let activeAnim = null;
  let activeSheetKey = null;
  let activeSpriteMascot = null;
  let renderSeq = 0;
  let destroyed = false;
  let recentClickTimes = [];

  function cancelSpriteAnim() {
    if (activeAnim) {
      try {
        activeAnim.cancel();
      } catch {
        // Ignore already-finished animation cancellation errors.
      }
      activeAnim = null;
    }
  }

  function clearIdleExtraTimer() {
    if (idleExtraTimer) {
      clearTimeout(idleExtraTimer);
      idleExtraTimer = null;
    }
  }

  function renderSvg() {
    svg.replaceChildren();
    if (currentMascot === "off") return;
    let nodes;
    if (currentMascot === "deepy") nodes = buildDeepySvg(currentState);
    else if (currentMascot === "whalegirl") nodes = buildWhaleGirlSvg(currentState);
    else if (currentMascot === "spark") nodes = buildSparkSvg(currentState);
    else nodes = buildCrabSvg(currentState);
    for (const n of nodes) svg.appendChild(n);
  }

  const resolvedUrlCache = new Map();

  async function resolveUrl(relPath) {
    if (!resolveAssetUrl) return null;
    if (resolvedUrlCache.has(relPath)) return resolvedUrlCache.get(relPath);
    try {
      const val = await Promise.resolve(resolveAssetUrl(relPath));
      const str = typeof val === "string" && val.length > 0 ? val : null;
      resolvedUrlCache.set(relPath, str);
      return str;
    } catch {
      resolvedUrlCache.set(relPath, null);
      return null;
    }
  }

  async function getSheetUrls(mascot, key) {
    if (!resolveAssetUrl) return null;
    const body = await resolveUrl(`assets/mascot/${mascot}/${key}.png`);
    if (!body) return null;
    const spec = SPRITE_SPECS[mascot];
    const ink = spec?.hasInk ? await resolveUrl(`assets/mascot/${mascot}/${key}-ink.png`) : null;
    return { body, ink };
  }

  function frameTransform(spec, sheet, frame) {
    const gutter = spec.gutter || 0;
    const cellW = sheet.box[2] + gutter * 2;
    const cellH = sheet.box[3] + gutter * 2;
    const cols = sheet.columns || 8;
    const x = -((frame % cols) * cellW + gutter) * 2;
    const y = -(Math.floor(frame / cols) * cellH + gutter) * 2;
    return `translate(${x}px, ${y}px)`;
  }

  function scheduleIdleExtra() {
    clearIdleExtraTimer();
    const spec = SPRITE_SPECS[currentMascot];
    if (destroyed || !spec || currentStyle !== "pixel" || reduceMotion || currentState !== "idle" || reactionKey) return;
    const delay = 7500 + Math.floor(Math.random() * 8500);
    idleExtraTimer = setTimeout(() => {
      idleExtraTimer = null;
      if (destroyed || currentState !== "idle" || reactionKey || reduceMotion || document.hidden) return;
      const extras = spec.extras || [];
      if (extras.length === 0) return;
      extraKey = extras[Math.floor(Math.random() * extras.length)];
      syncSprite(true);
    }, delay);
  }

  function applySpriteKey(mascot, key, mode, urls) {
    const spec = SPRITE_SPECS[mascot];
    const sheet = spec?.sheets?.[key];
    if (!spec || !sheet) return false;

    const gutter = spec.gutter || 0;
    const cellW = sheet.box[2] + gutter * 2;
    const cellH = sheet.box[3] + gutter * 2;
    const cols = sheet.columns || 8;
    const rows = Math.ceil(sheet.frames / cols);
    const scale = computeSpriteScale(mascot, currentSize);

    spriteWrap.style.width = `${spec.canvasW}px`;
    spriteWrap.style.height = `${spec.canvasH}px`;
    spriteWrap.style.transform = `scale(${scale})`;
    spriteWindow.style.setProperty("--cs-ms-x", String(sheet.box[0]));
    spriteWindow.style.setProperty("--cs-ms-y", String(sheet.box[1]));
    spriteWindow.style.setProperty("--cs-ms-w", String(sheet.box[2]));
    spriteWindow.style.setProperty("--cs-ms-h", String(sheet.box[3]));
    spriteStrip.style.setProperty("--cs-ms-cell-w", String(cellW));
    spriteStrip.style.setProperty("--cs-ms-cols", String(cols));
    spriteStrip.style.setProperty("--cs-ms-strip-h", String(cellH * rows));
    spriteStrip.style.setProperty("--cs-ms-sheet", `url("${urls.body}")`);
    if (spec.hasInk && urls.ink) {
      spriteStrip.style.setProperty("--cs-ms-ink", `url("${urls.ink}")`);
      spriteStrip.setAttribute("data-has-ink", "true");
    } else {
      spriteStrip.style.removeProperty("--cs-ms-ink");
      spriteStrip.removeAttribute("data-has-ink");
    }
    spriteStrip.setAttribute("data-pixelated", String(Boolean(spec.pixelated)));

    root.setAttribute("data-render", "sprite");
    activeSheetKey = key;
    activeSpriteMascot = mascot;

    cancelSpriteAnim();
    if (reduceMotion && mode !== "once") {
      spriteStrip.style.transform = frameTransform(spec, sheet, sheet.still || 0);
      return true;
    }

    spriteStrip.style.transform = "";
    const keyframes = [];
    let duration = 0;
    if (Array.isArray(sheet.durs)) {
      duration = sheet.durs.reduce((acc, ms) => acc + ms, 0);
      let at = 0;
      for (let f = 0; f < sheet.frames; f += 1) {
        keyframes.push({ offset: at / duration, transform: frameTransform(spec, sheet, f), easing: "steps(1)" });
        at += sheet.durs[f];
      }
    } else {
      duration = sheet.frames * spec.frameMs;
      for (let f = 0; f < sheet.frames; f += 1) {
        keyframes.push({ offset: f / sheet.frames, transform: frameTransform(spec, sheet, f), easing: "steps(1)" });
      }
    }
    keyframes.push({ offset: 1, transform: frameTransform(spec, sheet, mode === "loop" ? 0 : sheet.frames - 1) });

    if (typeof spriteStrip.animate === "function") {
      const anim = spriteStrip.animate(keyframes, {
        duration: Math.max(120, duration),
        iterations: mode === "loop" ? Infinity : 1,
        fill: "forwards",
      });
      activeAnim = anim;
      if (mode === "once") {
        anim.finished.then(
          () => {
            if (destroyed || activeAnim !== anim) return;
            if (reactionKey === key) reactionKey = null;
            if (extraKey === key) extraKey = null;
            syncSprite(true);
          },
          () => {}
        );
      }
    } else {
      spriteStrip.style.transform = frameTransform(spec, sheet, sheet.still || 0);
    }
    return true;
  }

  function syncSprite(force = false) {
    const spec = SPRITE_SPECS[currentMascot];
    const wantsSprite = Boolean(spec && currentStyle === "pixel" && resolveAssetUrl && currentMascot !== "off");
    if (!wantsSprite) {
      clearIdleExtraTimer();
      cancelSpriteAnim();
      activeSheetKey = null;
      activeSpriteMascot = null;
      root.setAttribute("data-render", "vector");
      renderSvg();
      return;
    }

    const desiredKey = reactionKey || (currentState === "idle" && extraKey ? extraKey : currentState);
    const key = spec.sheets[desiredKey] ? desiredKey : "idle";
    const mode = reactionKey || (currentState === "idle" && extraKey) ? "once" : "loop";

    if (!force && activeSpriteMascot === currentMascot && activeSheetKey === key) {
      const scale = computeSpriteScale(currentMascot, currentSize);
      spriteWrap.style.transform = `scale(${scale})`;
      if (currentState === "idle" && !reactionKey && !extraKey) scheduleIdleExtra();
      return;
    }

    const seq = ++renderSeq;
    getSheetUrls(currentMascot, key)
      .then((urls) => {
        if (destroyed || seq !== renderSeq) return;
        if (!urls) {
          root.setAttribute("data-render", "vector");
          renderSvg();
          return;
        }
        const jobs = [preloadImage(urls.body)];
        if (urls.ink) jobs.push(preloadImage(urls.ink));
        return Promise.all(jobs).then((results) => {
          if (destroyed || seq !== renderSeq) return;
          if (results.every(Boolean)) {
            applySpriteKey(currentMascot, key, mode, urls);
            if (currentState === "idle" && !reactionKey && !extraKey) scheduleIdleExtra();
          } else {
            if (reactionKey === key) reactionKey = null;
            if (extraKey === key) extraKey = null;
            cancelSpriteAnim();
            activeSheetKey = null;
            activeSpriteMascot = null;
            root.setAttribute("data-render", "vector");
            renderSvg();
          }
        });
      })
      .catch(() => {
        if (destroyed || seq !== renderSeq) return;
        root.setAttribute("data-render", "vector");
        renderSvg();
      });
  }

  function updateLabels() {
    const info = PET_STATES.find((s) => s.id === currentState) || PET_STATES[0];
    const titleText = customBubble || pickText(info.bubble, currentLocale);
    bubble.textContent = titleText;
    btn.title = titleText;
    btn.setAttribute("aria-label", titleText);
    badge.textContent = stateBadgeText(currentState);
  }

  function update(next = {}) {
    let spriteDirty = false;
    let svgDirty = false;
    const prevState = currentState;

    if (next.mascot !== undefined && next.mascot !== currentMascot) {
      currentMascot = next.mascot;
      reactionKey = null;
      extraKey = null;
      spriteDirty = true;
      svgDirty = true;
    }
    if (next.mascotStyle !== undefined) {
      const norm = next.mascotStyle === "vector" ? "vector" : "pixel";
      if (norm !== currentStyle) {
        currentStyle = norm;
        reactionKey = null;
        extraKey = null;
        spriteDirty = true;
        svgDirty = true;
      }
    }
    if (next.state !== undefined && next.state !== currentState) {
      currentState = next.state;
      extraKey = null;
      if (prevState === "sleeping" && next.state !== "sleeping" && !reduceMotion && SPRITE_SPECS[currentMascot]?.sheets?.waking) {
        reactionKey = "waking";
      } else if (next.state !== "idle") {
        reactionKey = null;
      }
      spriteDirty = true;
      svgDirty = true;
    }
    if (next.size !== undefined && next.size !== currentSize) {
      currentSize = next.size;
      root.setAttribute("data-size", currentSize);
      spriteDirty = true;
    }
    if (next.reduceMotion !== undefined) {
      const rm = Boolean(next.reduceMotion);
      if (rm !== reduceMotion) {
        reduceMotion = rm;
        spriteDirty = true;
      }
      root.setAttribute("data-reduce-motion", String(rm));
    }
    if (next.locale !== undefined) currentLocale = next.locale;
    if (next.chatter !== undefined) showChatter = Boolean(next.chatter);
    if (next.accent) root.style.setProperty("--cs-pet-accent", next.accent);
    if (next.ink) root.style.setProperty("--cs-pet-ink", next.ink);
    if (next.muted) root.style.setProperty("--cs-pet-ink-mask", next.muted);
    if (next.surface) root.style.setProperty("--cs-pet-surface", next.surface);
    if (next.border) root.style.setProperty("--cs-pet-border", next.border);

    root.setAttribute("data-mascot", currentMascot);
    root.setAttribute("data-state", currentState);
    root.style.display = currentMascot === "off" ? "none" : "inline-flex";
    if (next.bubbleText !== undefined) customBubble = next.bubbleText;

    if (svgDirty || svg.childNodes.length === 0) renderSvg();
    if (spriteDirty || !root.hasAttribute("data-render")) syncSprite(spriteDirty);
    updateLabels();
  }

  function flashBubble(text, ms = 2400) {
    if (!showChatter || currentMascot === "off") return;
    if (text) customBubble = text;
    updateLabels();
    root.setAttribute("data-bubble-visible", "true");
    if (bubbleTimer) clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
      customBubble = "";
      root.removeAttribute("data-bubble-visible");
      updateLabels();
    }, ms);
  }

  function poke(quipText, side = "left") {
    const now = Date.now();
    recentClickTimes = recentClickTimes.filter((t) => now - t < 480);
    recentClickTimes.push(now);

    if (root.getAttribute("data-render") === "sprite" && SPRITE_SPECS[currentMascot]) {
      reactionKey = recentClickTimes.length >= 4 ? "tickle" : (side === "right" ? "poke-right" : "poke-left");
      if (recentClickTimes.length >= 4) recentClickTimes = [];
      syncSprite(true);
    } else {
      root.setAttribute("data-poked", "true");
      if (pokeTimer) clearTimeout(pokeTimer);
      pokeTimer = setTimeout(() => root.removeAttribute("data-poked"), 580);
    }
    if (quipText) flashBubble(quipText, 2200);
  }

  if (typeof options.onClick === "function") {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const rect = btn.getBoundingClientRect();
      const side = ev.clientX > rect.left + rect.width / 2 ? "right" : "left";
      options.onClick(ev, side);
    });
  }

  const onVisibilityChange = () => {
    if (!activeAnim) return;
    try {
      if (document.hidden) activeAnim.pause();
      else activeAnim.play();
    } catch {
      // Ignore animations that cannot pause/resume.
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  update(options);

  return {
    el: root,
    button: btn,
    update,
    flashBubble,
    poke,
    getState: () => currentState,
    destroy: () => {
      destroyed = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      clearIdleExtraTimer();
      cancelSpriteAnim();
      if (pokeTimer) clearTimeout(pokeTimer);
      if (bubbleTimer) clearTimeout(bubbleTimer);
    },
  };
}

// Shared live companion engine for Desktop (`desktop`) and Web (`web`).
// Fixes dark-theme attribute detection, user-turn outline filtering, scroll diffing,
// keyboard turn jumping (Alt+ArrowUp / Alt+ArrowDown), and clean AbortSignal teardown.

const OVERLAY_CSS = `
${PET_CSS}

.cs-overlay-layer {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

@keyframes cs-drawer-in {
  from {
    opacity: 0;
    transform: translate3d(6px, -50%, 0) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translate3d(0, -50%, 0) scale(1);
  }
}

.cs-pet-perch {
  position: fixed;
  top: 0;
  left: 0;
  display: inline-flex;
  align-items: flex-end;
  gap: 8px;
  pointer-events: none;
  transform: translate3d(var(--cs-perch-x, 0px), var(--cs-perch-y, 0px), 0);
  transition:
    transform 240ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 180ms cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 2;
}
.cs-pet-perch[data-hidden="true"] {
  opacity: 0;
  transform: translate3d(var(--cs-perch-x, 0px), calc(var(--cs-perch-y, 0px) + 5px), 0) scale(0.95);
  transition:
    transform 140ms cubic-bezier(0.4, 0, 1, 1),
    opacity 140ms cubic-bezier(0.4, 0, 1, 1);
  pointer-events: none !important;
}
.cs-pet-perch[data-state="thinking"] .cs-pet-btn,
.cs-pet-perch[data-state="conducting"] .cs-pet-btn {
  filter:
    drop-shadow(0 4px 12px color-mix(in srgb, var(--cs-ov-accent, #D97757) 42%, transparent))
    drop-shadow(0 2px 6px rgba(0, 0, 0, 0.14));
}
.cs-pet-mini-btn {
  border: 0;
  background: transparent;
  color: inherit;
  opacity: 0.72;
  cursor: pointer;
  padding: 2px 5px;
  border-radius: 999px;
  font-size: 11px;
  line-height: 1.2;
}
.cs-pet-mini-btn:hover {
  opacity: 1;
  background: rgba(128, 128, 128, 0.14);
}

/* Message Navigator Rail (translucent frosted glass to follow background image) */
.cs-nav-rail {
  position: fixed;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  pointer-events: none;
  z-index: 1;
}
.cs-nav-ticks {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  padding: 8px 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--cs-ov-surface, rgba(255, 255, 255, 0.78)) 48%, transparent);
  border: 1px solid color-mix(in srgb, var(--cs-ov-border, rgba(0, 0, 0, 0.1)) 65%, transparent);
  backdrop-filter: blur(14px) saturate(1.35);
  -webkit-backdrop-filter: blur(14px) saturate(1.35);
  pointer-events: auto;
  cursor: pointer;
}
.cs-nav-tick {
  width: 12px;
  height: 3px;
  border-radius: 999px;
  border: 0;
  padding: 0;
  background: var(--cs-ov-muted, #8c887e);
  opacity: 0.45;
  cursor: pointer;
  transition: width 0.15s ease, opacity 0.15s ease, background-color 0.15s ease;
}
.cs-nav-tick:hover,
.cs-nav-tick[data-active="true"] {
  width: 20px;
  opacity: 1;
  background: var(--cs-ov-accent, #D97757);
}
.cs-nav-drawer {
  position: absolute;
  right: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
  width: 254px;
  max-height: 340px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--cs-ov-surface, rgba(255, 255, 255, 0.92)) 72%, transparent);
  border: 1px solid color-mix(in srgb, var(--cs-ov-border, rgba(0, 0, 0, 0.14)) 75%, transparent);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  color: var(--cs-ov-ink, #161616);
  display: none;
  flex-direction: column;
  gap: 4px;
  pointer-events: auto;
}
.cs-nav-rail:hover .cs-nav-drawer,
.cs-nav-rail:focus-within .cs-nav-drawer,
.cs-nav-rail[data-pinned="true"] .cs-nav-drawer {
  display: flex;
  animation: cs-drawer-in 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.cs-nav-drawer-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 6px 6px;
  font-size: 11px;
  font-weight: 700;
  opacity: 0.72;
}
.cs-nav-item {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  text-align: left;
  border: 0;
  border-radius: 8px;
  padding: 6px 8px;
  background: transparent;
  color: inherit;
  font-size: 12px;
  line-height: 1.35;
  cursor: pointer;
}
.cs-nav-item:hover {
  background: rgba(128, 128, 128, 0.12);
}
.cs-nav-item[data-active="true"] {
  background: color-mix(in srgb, var(--cs-ov-accent, #D97757) 14%, transparent);
  font-weight: 600;
}
.cs-nav-num {
  flex: 0 0 auto;
  font-size: 10px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  opacity: 0.65;
  min-width: 18px;
}
.cs-nav-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cs-welcome-ribbon {
  position: fixed;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  max-width: calc(100vw - 32px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: var(--cs-ov-ink, #161616);
  background: color-mix(in srgb, var(--cs-ov-surface, rgba(255, 255, 255, 0.88)) 80%, transparent);
  backdrop-filter: blur(12px) saturate(1.3);
  -webkit-backdrop-filter: blur(12px) saturate(1.3);
  border: 1px solid var(--cs-ov-border, rgba(0, 0, 0, 0.1));
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  pointer-events: none;
  z-index: 1;
}

@media (max-width: 768px) {
  .cs-nav-rail {
    display: none !important;
  }
  .cs-welcome-ribbon {
    top: calc(env(safe-area-inset-top, 0px) + 52px);
    font-size: 11px;
    padding: 4px 12px;
  }
}
`;

const QUIPS = [
  { en: "Keep shipping!", "zh-CN": "继续稳步推进！" },
  { en: "Looking clean~", "zh-CN": "这版质感很耐看~" },
  { en: "Editorial calm", "zh-CN": "平静、清晰、有序" },
  { en: "One prompt at a time", "zh-CN": "一次一个好想法" },
];

function isWebDarkDocument(doc) {
  const body = doc?.body;
  if (!body) return false;
  if (body.hasAttribute("data-ds-dark-theme")) {
    return body.getAttribute("data-ds-dark-theme") !== "false";
  }
  return Boolean(body.classList?.contains("ds-dark-theme"));
}

function collectConversationTurns(doc, hostType) {
  const nodes = hostType === "desktop"
    ? [...doc.querySelectorAll('[data-message-author-role="user"]')]
    : [...doc.querySelectorAll('[data-chat-turn][data-chat-flow-kind="user"], [data-chat-turn][data-chat-flow-kind="steering"]')];

  const out = [];
  for (const node of nodes) {
    if (typeof node.closest === "function" && node.closest("[hidden]")) continue;
    const text = (node.textContent || "").replace(/\s+/g, " ").trim();
    if (!text) continue;
    out.push({ el: node, preview: text.slice(0, 72) });
  }
  return out;
}

function startHostCompanion(config) {
  const {
    hostType,
    api,
    mountStyleNode,
    mountOverlayNode,
    markPrefix = "",
    detectState,
    resolveAssetUrl: customResolveAssetUrl,
  } = config;

  const resolveAssetUrl =
    typeof customResolveAssetUrl === "function"
      ? customResolveAssetUrl
      : (typeof api?.assets?.url === "function"
        ? (rel) => api.assets.url(rel)
        : (typeof api?.assets?.readDataUrl === "function"
          ? (rel) => api.assets.readDataUrl(rel)
          : null));

  let cachedFontsCss = "";
  if (resolveAssetUrl) {
    loadBundledFontsCss(resolveAssetUrl)
      .then((css) => {
        if (api.signal.aborted || !css) return;
        cachedFontsCss = css;
        syncDynamicCss();
      })
      .catch(() => {});
  }

  const doc = document;
  let settings = normalizeSettings(DEFAULT_SETTINGS);
  let activeMarks = new Set();
  let quipIdx = 0;
  let typingUntil = 0;
  let lastActivityAt = Date.now();
  let prevRunning = false;
  let happyUntil = 0;
  let lastApprovalNotifyAt = 0;
  let activeTurnIndex = 0;
  let cachedTurns = [];
  let lastTurnsSignature = "";
  let lastPaletteSignature = "";
  let rafId = null;
  let lastLocale = doc.documentElement?.lang || navigator.language || "en";

  const styleEl = doc.createElement("style");
  styleEl.setAttribute("data-claude-style-dynamic", "true");
  mountStyleNode(styleEl);

  const overlayRoot = doc.createElement("div");
  overlayRoot.className = "cs-overlay-layer";
  mountOverlayNode(overlayRoot);

  const perch = doc.createElement("div");
  perch.className = "cs-pet-perch";
  perch.setAttribute("data-hidden", "true");

  const pet = createAnimatedPet({
    mascot: settings.mascot,
    mascotStyle: settings.mascotStyle,
    resolveAssetUrl,
    state: "idle",
    locale: lastLocale,
    chatter: settings.mascotChatter,
    reduceMotion: settings.reduceMotion,
    onClick: (_ev, side) => {
      lastActivityAt = Date.now();
      const quip = pickText(QUIPS[quipIdx % QUIPS.length], lastLocale);
      quipIdx += 1;
      pet.poke(quip, side);
      playCue(settings.soundCue, "pet");
    },
  });

  perch.appendChild(pet.el);
  overlayRoot.appendChild(perch);

  const navRail = doc.createElement("aside");
  navRail.className = "cs-nav-rail";
  navRail.style.display = "none";
  const navTicks = doc.createElement("div");
  navTicks.className = "cs-nav-ticks";
  const navDrawer = doc.createElement("div");
  navDrawer.className = "cs-nav-drawer";
  navRail.appendChild(navTicks);
  navRail.appendChild(navDrawer);
  overlayRoot.appendChild(navRail);

  const welcomeEl = doc.createElement("div");
  welcomeEl.className = "cs-welcome-ribbon";
  welcomeEl.style.display = "none";
  overlayRoot.appendChild(welcomeEl);

  function isDarkScheme() {
    if (hostType === "web") return isWebDarkDocument(doc);
    const themeEl = doc.documentElement?.getAttribute("data-theme") || doc.body?.getAttribute("data-theme");
    if (themeEl === "dark") return true;
    if (themeEl === "light") return false;
    return Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
  }

  function syncDomMarks() {
    const target = doc.documentElement;
    if (!target) return;
    const desired = new Set([
      `${markPrefix}active`,
      `${markPrefix}preset-${settings.themePreset}`,
      `${markPrefix}type-${settings.typography}`,
      `${markPrefix}density-${settings.sidebarDensity}`,
    ]);
    if (settings.reduceMotion) desired.add(`${markPrefix}reduced-motion`);

    for (const prev of activeMarks) {
      if (!desired.has(prev)) api.dom.unmark(target, prev);
    }
    for (const next of desired) {
      if (!activeMarks.has(next)) api.dom.mark(target, next);
    }
    activeMarks = desired;
  }

  function syncDynamicCss() {
    const dynamicCss = buildDynamicHostCss(settings, hostType, cachedFontsCss);
    styleEl.textContent = `${OVERLAY_CSS}\n${dynamicCss}`;
  }

  function applyPaletteVars() {
    const dark = isDarkScheme();
    const palette = resolvePalette(settings);
    const scheme = dark ? palette.dark : palette.light;
    const sig = `${dark ? "d" : "l"}|${palette.accent}|${scheme.text}|${scheme.muted}|${scheme.elevated}|${scheme.border}|${settings.mascot}|${settings.mascotStyle}|${settings.mascotChatter}|${settings.reduceMotion}|${lastLocale}`;
    if (sig === lastPaletteSignature) return;
    lastPaletteSignature = sig;

    overlayRoot.style.setProperty("--cs-ov-accent", palette.accent);
    overlayRoot.style.setProperty("--cs-ov-ink", scheme.text);
    overlayRoot.style.setProperty("--cs-ov-muted", scheme.muted);
    overlayRoot.style.setProperty("--cs-ov-surface", dark ? "rgba(33, 33, 33, 0.92)" : "rgba(255, 255, 255, 0.94)");
    overlayRoot.style.setProperty("--cs-ov-border", scheme.border);
    // Keep iOS/mobile safe-area status bar background aligned with active theme canvas
    if (hostType === "web" && doc.documentElement) {
      if (settings.themePreset === "off") doc.documentElement.style.removeProperty("background-color");
      else doc.documentElement.style.backgroundColor = scheme.bg;
    }
    pet.update({
      mascot: settings.mascot,
      mascotStyle: settings.mascotStyle,
      chatter: settings.mascotChatter,
      reduceMotion: settings.reduceMotion,
      accent: palette.accent,
      ink: scheme.text,
      muted: scheme.muted,
      surface: scheme.elevated,
      border: scheme.border,
      locale: lastLocale,
    });
  }

  function isOverlayBlockingChat() {
    const loc = `${window.location?.pathname || ""} ${window.location?.hash || ""}`.toLowerCase();
    if (/\/(?:settings|extensions|plugins)(?:\/|$|\?|#)/.test(loc)) return true;

    const modalSelectors = [
      '[role="dialog"][aria-modal="true"]',
      '[data-settings-dialog]',
      '[data-settings-page]',
      '[data-cx-region="settings"]',
      '[data-cx-region="extensions"]',
      '[data-cx-extension-page]',
      '[data-extension-page]',
    ];
    for (const sel of modalSelectors) {
      const nodes = doc.querySelectorAll(sel);
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.width >= 200 && rect.height >= 160 && rect.bottom > 0 && rect.top < window.innerHeight) {
          const cs = window.getComputedStyle(node);
          if (cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05) {
            return true;
          }
        }
      }
    }
    return false;
  }

  function findVisibleComposer() {
    if (isOverlayBlockingChat()) return null;
    const selectors = hostType === "desktop"
      ? ["[data-codex-composer]", "[data-codex-composer-root]", "[data-composer-body]", "[data-chatgpt-composer]"]
      : ["[data-composer-card]", "[data-composer-dock]", "[data-composer-input]"];
    for (const sel of selectors) {
      const nodes = doc.querySelectorAll(sel);
      for (const el of nodes) {
        if (el.closest("[hidden], [aria-hidden='true']")) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width < 180 || rect.height < 28 || rect.bottom <= 0 || rect.top >= window.innerHeight) continue;
        const cs = window.getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity || "1") <= 0.05) continue;

        // Hit-test the composer surface so Settings / modals covering it hide the mascot immediately.
        const probeX = Math.min(Math.max(rect.left + rect.width * 0.5, 4), window.innerWidth - 4);
        const probeY = Math.min(Math.max(rect.top + Math.min(rect.height * 0.5, 24), 4), window.innerHeight - 4);
        const hit = typeof doc.elementFromPoint === "function" ? doc.elementFromPoint(probeX, probeY) : el;
        if (hit && hit !== el && !el.contains(hit) && !hit.contains(el)) {
          const parent = el.parentElement;
          if (!parent || !parent.contains(hit)) continue;
        }
        return { el, rect };
      }
    }
    return null;
  }

  function scrollToTurn(index) {
    if (cachedTurns.length === 0) return;
    const clamped = Math.max(0, Math.min(cachedTurns.length - 1, index));
    activeTurnIndex = clamped;
    updateTurnHighlights();
    cachedTurns[clamped].el.scrollIntoView({
      behavior: settings.reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  function updateTurnHighlights() {
    for (let i = 0; i < navTicks.children.length; i += 1) {
      const tick = navTicks.children[i];
      if (i === activeTurnIndex) tick.setAttribute("data-active", "true");
      else tick.removeAttribute("data-active");
    }
    // Offset 1 for drawer header element
    for (let i = 1; i < navDrawer.children.length; i += 1) {
      const item = navDrawer.children[i];
      if (i - 1 === activeTurnIndex) item.setAttribute("data-active", "true");
      else item.removeAttribute("data-active");
    }
  }

  function syncNavigatorRail() {
    if (!settings.navigatorRail || isOverlayBlockingChat()) {
      navRail.style.display = "none";
      cachedTurns = [];
      lastTurnsSignature = "";
      return;
    }
    const turns = collectConversationTurns(doc, hostType);
    cachedTurns = turns;
    if (turns.length === 0) {
      navRail.style.display = "none";
      lastTurnsSignature = "";
      return;
    }
    navRail.style.display = "flex";

    const midY = window.innerHeight * 0.38;
    let bestIdx = turns.length - 1;
    for (let i = 0; i < turns.length; i += 1) {
      const r = turns[i].el.getBoundingClientRect();
      if (r.top <= midY && r.bottom >= 0) bestIdx = i;
    }
    activeTurnIndex = bestIdx;

    const isZh = lastLocale.toLowerCase().startsWith("zh");
    const sig = `${isZh ? "zh" : "en"}|${turns.map((t) => t.preview).join("\0")}`;
    if (sig === lastTurnsSignature) {
      updateTurnHighlights();
      return;
    }
    lastTurnsSignature = sig;

    navTicks.replaceChildren();
    navDrawer.replaceChildren();

    const hd = doc.createElement("div");
    hd.className = "cs-nav-drawer-hd";
    const hdTitle = doc.createElement("span");
    hdTitle.textContent = isZh ? `对话大纲 (${turns.length})` : `Outline (${turns.length})`;
    const bottomBtn = doc.createElement("button");
    bottomBtn.type = "button";
    bottomBtn.className = "cs-pet-mini-btn";
    bottomBtn.textContent = isZh ? "↓ 底部" : "↓ Bottom";
    bottomBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const target = cachedTurns[cachedTurns.length - 1]?.el;
      target?.scrollIntoView({ behavior: settings.reduceMotion ? "auto" : "smooth", block: "end" });
    });
    hd.appendChild(hdTitle);
    hd.appendChild(bottomBtn);
    navDrawer.appendChild(hd);

    turns.forEach((turn, i) => {
      const tick = doc.createElement("button");
      tick.type = "button";
      tick.className = "cs-nav-tick";
      tick.title = `#${i + 1} ${turn.preview}`;
      if (i === activeTurnIndex) tick.setAttribute("data-active", "true");
      tick.addEventListener("click", (e) => {
        e.stopPropagation();
        scrollToTurn(i);
      });
      navTicks.appendChild(tick);

      const item = doc.createElement("button");
      item.type = "button";
      item.className = "cs-nav-item";
      if (i === activeTurnIndex) item.setAttribute("data-active", "true");
      const num = doc.createElement("span");
      num.className = "cs-nav-num";
      num.textContent = `#${i + 1}`;
      const txt = doc.createElement("span");
      txt.className = "cs-nav-text";
      txt.textContent = turn.preview;
      item.appendChild(num);
      item.appendChild(txt);
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        scrollToTurn(i);
      });
      navDrawer.appendChild(item);
    });
  }

  function updatePetPlacementAndState() {
    lastLocale = doc.documentElement?.lang || navigator.language || "en";
    const info = typeof detectState === "function" ? detectState(doc) : { running: false, conducting: false, approval: false, error: false };
    const now = Date.now();

    if (info.approval && now - lastApprovalNotifyAt > 12000) {
      lastApprovalNotifyAt = now;
      playCue(settings.soundCue, "attention");
    }

    if (info.running && !prevRunning) {
      lastActivityAt = now;
    } else if (!info.running && prevRunning) {
      happyUntil = now + 3800;
      lastActivityAt = now;
      playCue(settings.soundCue, info.error ? "error" : "complete");
    }
    prevRunning = Boolean(info.running);

    let nextState = "idle";
    if (info.error) nextState = "error";
    else if (info.approval) nextState = "notification";
    else if (info.conducting) nextState = "conducting";
    else if (info.running) nextState = "thinking";
    else if (now < happyUntil) nextState = "happy";
    else if (now < typingUntil) nextState = "typing";
    else if (now - lastActivityAt > 75000) nextState = "sleeping";

    const viewportW = window.visualViewport?.width || window.innerWidth;
    const viewportH = window.visualViewport?.height || window.innerHeight;
    const isCompactMobile = viewportW <= 768;
    const keyboardCramped = isCompactMobile && viewportH < 360;

    pet.update({
      state: nextState,
      locale: lastLocale,
      size: isCompactMobile ? "sm" : "md",
    });
    perch.setAttribute("data-state", nextState);

    const shouldShowComposerPet = settings.mascot !== "off" && !keyboardCramped;
    const composer = shouldShowComposerPet ? findVisibleComposer() : null;
    if (!shouldShowComposerPet || !composer) {
      perch.setAttribute("data-hidden", "true");
    } else {
      const r = composer.rect;
      const perchW = perch.offsetWidth || (isCompactMobile ? 48 : 96);
      const perchH = perch.offsetHeight || (isCompactMobile ? 38 : 44);
      const rightPad = isCompactMobile ? 6 : 10;
      let anchorTop = r.top;
      // On mobile/Hero view, if a workspace bar sits directly above the composer card,
      // lift the mascot above it so it never overlaps workspace labels.
      if (isCompactMobile) {
        const stack = composer.el.closest("[data-composer-seat], [class*='composerHero'], [class*='composerStack']");
        const wsRow = stack?.querySelector("[class*='heroWorkspaceRow']");
        if (wsRow) {
          const wr = wsRow.getBoundingClientRect();
          if (wr.height > 0 && wr.bottom <= r.top + 12 && wr.top > 0) {
            anchorTop = wr.top;
          }
        }
      }
      perch.setAttribute("data-hidden", "false");
      const feetLift = pet.el.getAttribute("data-render") === "sprite" ? (isCompactMobile ? 2 : 4) : 6;
      const top = Math.max(8, anchorTop - perchH + feetLift);
      let rightEdge = r.right - rightPad;
      if (hostType === "web" && !isCompactMobile && !composer.el.closest("[data-phone]")) {
        const seat = composer.el.closest("[data-composer-seat]");
        const queue = seat?.querySelector("[data-queue-dock]");
        if (queue) {
          // The queue header spans the row; only its right-side action buttons need clearance.
          const rowMiddle = (r.left + r.right) / 2;
          let actionsLeft = Infinity;
          let actionsRight = -Infinity;
          for (const button of queue.querySelectorAll("button")) {
            const bounds = button.getBoundingClientRect();
            if (bounds.left < rowMiddle || bounds.left >= r.right || bounds.width === 0 ||
                bounds.height === 0 || bounds.bottom <= top || bounds.top >= top + perchH) continue;
            actionsLeft = Math.min(actionsLeft, bounds.left);
            actionsRight = Math.max(actionsRight, bounds.right);
          }
          if (actionsLeft < rightEdge && actionsRight > rightEdge - perchW) {
            rightEdge = actionsLeft - 8;
          }
        }
      }
      const left = Math.min(Math.max(8, rightEdge - perchW), viewportW - perchW - 8);
      perch.style.setProperty("--cs-perch-x", `${Math.round(left)}px`);
      perch.style.setProperty("--cs-perch-y", `${Math.round(top)}px`);
    }

    if (settings.welcomeTagline && cachedTurns.length === 0 && (composer || findVisibleComposer())) {
      welcomeEl.textContent = settings.welcomeTagline;
      welcomeEl.style.display = "block";
    } else {
      welcomeEl.style.display = "none";
    }
  }

  function applyVisuals() {
    syncDomMarks();
    syncDynamicCss();
    applyPaletteVars();
    syncNavigatorRail();
    updatePetPlacementAndState();
  }

  function scheduleRefresh() {
    if (rafId !== null || api.signal.aborted) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      if (api.signal.aborted) return;
      applyPaletteVars();
      syncNavigatorRail();
      updatePetPlacementAndState();
    });
  }

  const onInputOrKey = (ev) => {
    lastActivityAt = Date.now();
    // Alt+ArrowUp / Alt+ArrowDown jumps between user turns cleanly
    if (ev.type === "keydown" && ev.altKey && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && cachedTurns.length > 0 && settings.navigatorRail) {
      if (ev.key === "ArrowUp") {
        ev.preventDefault();
        scrollToTurn(activeTurnIndex - 1);
        return;
      }
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        scrollToTurn(activeTurnIndex + 1);
        return;
      }
    }
    const target = ev.target;
    if (
      target instanceof Element &&
      (target.matches("textarea, input, [contenteditable='true']") || target.closest("[data-codex-composer], [data-composer-input], [data-composer-card]"))
    ) {
      typingUntil = Date.now() + 1800;
      scheduleRefresh();
    }
  };

  const onVisibilityOrRoute = () => {
    if (!doc.hidden) scheduleRefresh();
  };

  doc.addEventListener("input", onInputOrKey, true);
  doc.addEventListener("keydown", onInputOrKey, true);
  doc.addEventListener("visibilitychange", onVisibilityOrRoute);
  window.addEventListener("popstate", onVisibilityOrRoute);
  window.addEventListener("hashchange", onVisibilityOrRoute);
  window.addEventListener("resize", scheduleRefresh, { passive: true });
  window.visualViewport?.addEventListener("resize", scheduleRefresh, { passive: true });
  window.visualViewport?.addEventListener("scroll", scheduleRefresh, { passive: true });
  doc.addEventListener("scroll", scheduleRefresh, { capture: true, passive: true });

  const observer = new MutationObserver((records) => {
    if (doc.hidden) return;
    // Ignore mutations inside our own overlay/style nodes to prevent self-triggering loops.
    const external = records.some(
      (rec) => rec.target !== overlayRoot && rec.target !== styleEl && !overlayRoot.contains(rec.target)
    );
    if (external) scheduleRefresh();
  });
  if (doc.body) {
    observer.observe(doc.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-theme", "data-ds-dark-theme", "class", "data-chat-running", "data-approval-key", "data-question-key"],
    });
  }
  const tickInterval = setInterval(() => {
    if (!api.signal.aborted && !doc.hidden) updatePetPlacementAndState();
  }, 600);

  api.track(() => {
    doc.removeEventListener("input", onInputOrKey, true);
    doc.removeEventListener("keydown", onInputOrKey, true);
    doc.removeEventListener("visibilitychange", onVisibilityOrRoute);
    window.removeEventListener("popstate", onVisibilityOrRoute);
    window.removeEventListener("hashchange", onVisibilityOrRoute);
    window.removeEventListener("resize", scheduleRefresh);
    window.visualViewport?.removeEventListener("resize", scheduleRefresh);
    window.visualViewport?.removeEventListener("scroll", scheduleRefresh);
    doc.removeEventListener("scroll", scheduleRefresh, { capture: true });
    observer.disconnect();
    clearInterval(tickInterval);
    if (rafId !== null) cancelAnimationFrame(rafId);
    if (hostType === "web" && doc.documentElement) {
      doc.documentElement.style.removeProperty("background-color");
    }
    pet.destroy();
    activeMarks.clear();
  });

  if (typeof api.storage?.get === "function") {
    api.storage.get().then((stored) => {
      if (api.signal.aborted) return;
      settings = normalizeSettings(stored);
      applyVisuals();
    }).catch(() => applyVisuals());
  } else {
    applyVisuals();
  }

  if (typeof api.storage?.onChange === "function") {
    const unsub = api.storage.onChange((next) => {
      if (api.signal.aborted) return;
      settings = normalizeSettings(next);
      applyVisuals();
    });
    if (typeof unsub === "function") api.track(unsub);
  }

  return {
    refresh: scheduleRefresh,
    setExternalState(patch) {
      if (patch?.typing) typingUntil = Date.now() + 1800;
      scheduleRefresh();
    },
  };
}

define({
  activate(api) {
    const doc = document;
    let treeRunning = false;
    let treeConducting = false;
    let treeApproval = false;
    let treeError = false;

    function scanTreeSnapshot(node) {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) {
        for (const item of node) scanTreeSnapshot(item);
        return;
      }
      const status = String(node.status || node.state || node.runState || "").toLowerCase();
      if (/running|streaming|in_progress|working|busy|active_turn/.test(status)) treeRunning = true;
      if (/subagent|delegat|parallel/.test(status)) treeConducting = true;
      if (/waiting|approval|permission|pending_input|question/.test(status)) treeApproval = true;
      if (/failed|error/.test(status)) treeError = true;
      if (Array.isArray(node.children)) scanTreeSnapshot(node.children);
      if (Array.isArray(node.threads)) scanTreeSnapshot(node.threads);
      if (Array.isArray(node.items)) scanTreeSnapshot(node.items);
      if (Array.isArray(node.workspaces)) scanTreeSnapshot(node.workspaces);
    }

    const resolveAssetUrl = typeof api?.assets?.readDataUrl === "function"
      ? (rel) => {
          try {
            return api.assets.readDataUrl(rel);
          } catch {
            return null;
          }
        }
      : (typeof api?.assets?.url === "function"
        ? (rel) => {
            try {
              return api.assets.url(rel);
            } catch {
              return null;
            }
          }
        : null);

    const companion = startHostCompanion({
      hostType: "desktop",
      api,
      markPrefix: "",
      resolveAssetUrl,
      mountStyleNode: (el) => {
        if (doc.head) api.dom.mount(el, doc.head);
      },
      mountOverlayNode: (el) => {
        if (doc.body) api.dom.mount(el, doc.body);
      },
      detectState: (d) => {
        const domApproval = Boolean(d.querySelector("[data-codex-approval-surface], [data-question-key]"));
        const domStop = Boolean(
          d.querySelector('[data-codex-composer] button[aria-label*="Stop"], [data-codex-composer] button[aria-label*="停止"]')
        );
        return {
          running: treeRunning || domStop,
          conducting: treeConducting,
          approval: treeApproval || domApproval,
          error: treeError,
        };
      },
    });

    if (api.threads && typeof api.threads.watchTree === "function") {
      try {
        const stopTree = api.threads.watchTree((snapshot) => {
          treeRunning = false;
          treeConducting = false;
          treeApproval = false;
          treeError = false;
          scanTreeSnapshot(snapshot);
          companion.refresh();
        });
        if (typeof stopTree === "function") api.track(stopTree);
      } catch {
        // Ignore if thread tree snapshot is temporarily unavailable.
      }
    }
  },
});

})();
