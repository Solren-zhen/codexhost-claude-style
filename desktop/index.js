// GENERATED FROM shared/*.mjs via scripts/build-desktop.mjs
// Codex Desktop classic script bundle (define({ activate }))

(function () {
"use strict";

// --- shared/presets.mjs ---
// Shared editorial palettes (aligned with dsh-claude-style tokens.json),
// mascot definitions, settings normalization, and dynamic host CSS synthesis.

const PRESETS = [
  {
    id: "claude",
    name: { en: "Claude", "zh-CN": "Claude 暖白/墨黑" },
    tagline: {
      en: "Genuine Claude Desktop warm ivory paper & carbon ink with terracotta",
      "zh-CN": "还原原版 Claude Desktop 暖象牙纸白、石墨深灰与暖陶土橙",
    },
    accent: "#D97757",
    accentHover: { light: "#C46343", dark: "#EB9170" },
    accentActive: { light: "rgba(246, 136, 98, 0.26)", dark: "rgba(217, 119, 87, 0.30)" },
    accentTint: { light: "#F6DED7", dark: "#48261B" },
    light: {
      bg: "#FAF9F5",
      surface: "#F5F4EF",
      elevated: "#FFFFFF",
      surface3: "#F5F4EF",
      overlay: "#FFFFFF",
      sidebar: "#F5F4EF",
      codeBg: "#FFFFFF",
      inlineCodeBg: "rgba(20, 20, 19, 0.05)",
      codeFg: "#141413",
      userBubble: "#F0EEE6",
      hoverWash: "rgba(20, 20, 19, 0.06)",
      hoverSolid: "#EAE8E1",
      text: "#141413",
      secondary: "#6E6B63",
      muted: "#8F8B82",
      caption: "#B0ACA2",
      border: "#E8E6DF",
      border2: "#DDDAD0",
      border3: "#CCC8BC",
      link: "#BF6446",
      proseLink: "#184F95",
      proseLinkHover: "#A35035",
      logoInk: "#141413",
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
  { id: "compacting", label: { en: "Compacting", "zh-CN": "压缩上下文" }, bubble: { en: "Tidying context...", "zh-CN": "正在整理上下文…" } },
  { id: "music", label: { en: "Vibing", "zh-CN": "听歌放松" }, bubble: { en: "Lo-fi coding beats~", "zh-CN": "跟着节拍写代码~" } },
  { id: "notification", label: { en: "Approval", "zh-CN": "等待确认" }, bubble: { en: "Waiting for your OK!", "zh-CN": "需要你确认一下！" } },
  { id: "error", label: { en: "Error", "zh-CN": "遇到异常" }, bubble: { en: "Hit a small snag", "zh-CN": "遇到了一点状况" } },
  { id: "happy", label: { en: "Done!", "zh-CN": "完成庆祝" }, bubble: { en: "Turn complete!", "zh-CN": "本轮已完成！" } },
  { id: "sleeping", label: { en: "Sleep", "zh-CN": "打盹小憩" }, bubble: { en: "Zzz… resting", "zh-CN": "Zzz… 休息片刻" } },
];

const RECOMMENDED_FONTS = Object.freeze({
  prose: [
    "ClaudeStyle Serif",
    "Anthropic Serif",
    "LXGW WenKai",
    "Noto Serif SC",
    "Source Han Serif SC",
    "Songti SC",
    "Kaiti SC",
    "New York",
    "Charter",
    "Iowan Old Style",
    "Georgia",
    "HarmonyOS Sans SC",
    "MiSans",
    "ClaudeStyle Inter",
    "PingFang SC",
  ],
  ui: [
    "ClaudeStyle Inter",
    "Anthropic Sans",
    "SF Pro Text",
    "SF Pro Display",
    "HarmonyOS Sans SC",
    "MiSans",
    "Source Han Sans SC",
    "Noto Sans SC",
    "Geist",
    "Plus Jakarta Sans",
    "Inter",
    "PingFang SC",
    "Microsoft YaHei",
    "Segoe UI",
    "system-ui",
  ],
  code: [
    "ClaudeStyle Mono",
    "Anthropic Mono",
    "JetBrains Mono",
    "Maple Mono",
    "Maple Mono NF CN",
    "Sarasa Mono SC",
    "Commit Mono",
    "Monaspace Neon",
    "Geist Mono",
    "IBM Plex Mono",
    "SF Mono",
    "Fira Code",
    "Cascadia Code",
    "Iosevka",
    "Menlo",
    "Consolas",
  ],
});

const DEFAULT_SETTINGS = Object.freeze({
  themePreset: "claude",
  paletteSchemes: [],
  customAccent: "",
  customLightBg: "",
  customDarkBg: "",
  customCodeBg: "",
  typography: "editorial",
  fontWeight: "theme",
  fontProse: [],
  fontUi: [],
  fontCode: [],
  interfaceFontSize: "100",
  backgroundOpacity: "100",
  themeBackground: "none",
  customBgDataUrl: "",
  backgroundBlur: "0",
  brandName: "",
  brandMarkDataUrl: "",
  brandInk: "original",
  replaceBrand: true,
  autoPopover: "off",
  mascot: "crab",
  mascotStyle: "pixel",
  mascotScope: "all",
  mascotPlacement: "composer",
  mascotChatter: true,
  conversationWidth: "1",
  composerGap: "theme",
  sidebarDensity: "relaxed",
  sidebarGlassEnabled: false,
  sidebarGlassStyle: "frosted",
  sidebarGlassBlur: "22",
  frostedMenus: true,
  highContrast: false,
  cornerStyle: "default",
  sidebarPeek: true,
  ongoingIndicator: "breathe",
  ongoingIndicatorSide: "left",
  pageZoom: "100",
  navigatorRail: true,
  turnNavPosition: "right-center",
  turnStats: true,
  soundCue: "soft",
  systemNotifications: false,
  welcomeTagline: "",
  homeRipple: false,
  banLocale: "en",
  chatReveal: true,
  chatSend: "off",
  reasoningDisplay: "stepped",
  processRows: "flat",
  chatFilesMerge: true,
  chatWait: false,
  statusMotion: "sweep",
  caretMotion: "off",
  composerMarkdown: true,
  effortPicker: true,
  effortPickerMagnetic: true,
  effortPickerMotion: true,
  answerAnchor: false,
  rowSkip: false,
  sodiumMode: true,
  peakrate: false,
  peakrateSchedule: "deepseek",
  statsPosition: "off",
  contextDisplay: "ring",
  contextRampMode: "default",
  contextWindowK: "200",
  statsTokenFormat: "units",
  billingCurrency: "off",
  billingInputRate: "2",
  billingOutputRate: "8",
  homeLayout: "off",
  activeShelf: true,
  activeFirst: true,
  quickSearch: true,
  workspaceDockOffset: { x: 0, y: 0 },
  effortAccent: true,
  questionCard: true,
  usageLedger: null,
  widgetPosition: "hidden",
  reduceMotion: false,
});

const PRESET_IDS = new Set(PRESETS.map((p) => p.id));
const MASCOT_IDS = new Set(MASCOTS.map((m) => m.id));
const MASCOT_STYLES = new Set(["pixel", "vector"]);
const MASCOT_SCOPES = new Set(["all", "home"]);
const TYPOGRAPHY_IDS = new Set(["editorial", "serif", "humanist", "cjk-song", "cjk-kai", "rounded", "mono", "system"]);
const FONT_WEIGHT_IDS = new Set(["theme", "300", "400", "500", "600"]);
const THEME_BG_IDS = new Set(["none", "warm-aurora", "prism-mist", "forest-glass", "midnight-silk", "custom"]);
const WIDTH_IDS = new Set(["1", "0.85", "0.7", "0.6"]);
const GAP_IDS = new Set(["compact", "theme", "roomy"]);
const DENSITY_IDS = new Set(["relaxed", "compact"]);
const SIDEBAR_GLASS_STYLES = new Set(["frosted", "liquid"]);
const CORNER_STYLES = new Set(["sharp", "default", "soft"]);
const ZOOM_IDS = new Set(["80", "90", "95", "100", "105", "110", "125"]);
const SOUND_IDS = new Set(["off", "soft", "clear"]);
const TURN_NAV_POSITIONS = new Set(["right-center", "left-center", "left-top"]);
const BRAND_INKS = new Set(["original", "accent", "text"]);
const AUTO_POPOVERS = new Set(["off", "account", "all"]);
const ONGOING_INDICATORS = new Set(["breathe", "ring", "shimmer"]);
const ONGOING_SIDES = new Set(["left", "right"]);
const BAN_LOCALES = new Set(["en", "zh", "off"]);
const CHAT_SEND_MODES = new Set(["grow", "off"]);
const REASONING_MODES = new Set(["continuous", "stepped", "collapsed"]);
const PROCESS_ROW_MODES = new Set(["flat", "column"]);
const STATUS_MOTIONS = new Set(["sweep", "wash"]);
const CARET_MOTIONS = new Set(["typing", "off"]);
const PEAKRATE_SCHEDULES = new Set(["deepseek", "custom-night"]);
const STATS_POSITIONS = new Set(["off", "footer", "inline"]);
const CONTEXT_DISPLAYS = new Set(["pie", "ring"]);
const CONTEXT_RAMPS = new Set(["default", "classic"]);
const CONTEXT_WINDOWS = new Set(["64", "128", "200", "1000"]);
const TOKEN_FORMATS = new Set(["units", "digits"]);
const BILLING_CURRENCIES = new Set(["off", "CNY", "USD"]);
const HOME_LAYOUTS = new Set(["off", "classic", "studio"]);
const WIDGET_POSITIONS = new Set(["bottom-right", "bottom-left", "top-right", "hidden"]);

function sanitizeHex(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed.toUpperCase() : "";
}

function hexToRgb(hex) {
  const clean = sanitizeHex(hex);
  if (!clean) return null;
  const n = parseInt(clean.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function relativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const ch = [rgb.r, rgb.g, rgb.b].map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function mixHex(hexA, hexB, weightB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return hexA;
  const t = Math.max(0, Math.min(1, weightB));
  const r = Math.round(a.r + (b.r - a.r) * t);
  const g = Math.round(a.g + (b.g - a.g) * t);
  const bl = Math.round(a.b + (b.b - a.b) * t);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}

function hexToRgba(hex, alpha) {
  const rgb = hexToRgb(hex);
  if (!rgb) return "";
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return Math.round(((bright + 0.05) / (dark + 0.05)) * 100) / 100;
}

function clampNumericString(raw, min, max, fallback) {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n)) return String(fallback);
  return String(Math.min(max, Math.max(min, n)));
}

function sanitizeFontStack(raw) {
  const arr = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(",")
      : [];
  const out = [];
  for (const item of arr) {
    if (typeof item !== "string") continue;
    const clean = item.replace(/["'`;{}<>\\]/g, "").trim().slice(0, 48);
    if (!clean || out.includes(clean)) continue;
    out.push(clean);
    if (out.length >= 6) break;
  }
  return out;
}

function sanitizeBrandDataUrl(raw) {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2_800_000) return "";
  if (/^data:image\/(png|webp|svg\+xml|jpeg);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed;
  }
  return "";
}

function normalizePaletteSchemes(raw) {
  let list = raw;
  if (typeof raw === "string") {
    try {
      list = JSON.parse(raw);
    } catch {
      list = [];
    }
  }
  if (!Array.isArray(list)) return [];
  const out = [];
  const seen = new Set();
  for (const item of list) {
    let obj = item;
    if (typeof item === "string") {
      try {
        obj = JSON.parse(item);
      } catch {
        continue;
      }
    }
    if (!obj || typeof obj !== "object") continue;
    const id = typeof obj.id === "string" ? obj.id.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32) : "";
    if (!id || PRESET_IDS.has(id) || seen.has(id)) continue;
    seen.add(id);
    const base = PRESET_IDS.has(obj.base) && obj.base !== "off" ? obj.base : "claude";
    out.push({
      id,
      name: typeof obj.name === "string" && obj.name.trim() ? obj.name.trim().slice(0, 32) : "Custom Scheme",
      base,
      accent: sanitizeHex(obj.accent),
      lightBg: sanitizeHex(obj.lightBg),
      darkBg: sanitizeHex(obj.darkBg),
      codeBg: sanitizeHex(obj.codeBg),
      darkEdges: obj.darkEdges === "flat" ? "flat" : "highlight",
    });
    if (out.length >= 16) break;
  }
  return out;
}

function createCustomScheme(baseId = "claude", name = "New Scheme") {
  const base = getPreset(baseId === "off" ? "claude" : baseId);
  return {
    id: `scheme-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name: String(name || "New Scheme").trim().slice(0, 32) || "New Scheme",
    base: base.id,
    accent: base.accent,
    lightBg: base.light.bg,
    darkBg: base.dark.bg,
    codeBg: base.light.codeBg,
    darkEdges: "highlight",
  };
}

function clampRateString(raw, fallback) {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0 || n > 10000) return String(fallback);
  return String(Math.round(n * 1000) / 1000);
}

function sanitizeUsageLedger(raw) {
  if (!raw || typeof raw !== "object") return null;
  const days = {};
  if (raw.days && typeof raw.days === "object") {
    const keys = Object.keys(raw.days).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().slice(-150);
    for (const k of keys) {
      const d = raw.days[k];
      if (!d || typeof d !== "object") continue;
      days[k] = {
        tokens: Math.max(0, Math.round(Number(d.tokens) || 0)),
        turns: Math.max(0, Math.round(Number(d.turns) || 0)),
        sessions: Math.max(0, Math.round(Number(d.sessions) || 0)),
      };
    }
  }
  const hours = Array.isArray(raw.hours) && raw.hours.length === 24
    ? raw.hours.map((v) => Math.max(0, Math.round(Number(v) || 0)))
    : Array(24).fill(0);
  const models = {};
  if (raw.models && typeof raw.models === "object") {
    for (const [k, v] of Object.entries(raw.models).slice(0, 24)) {
      const clean = String(k).trim().slice(0, 48);
      const tok = Math.max(0, Math.round(Number(v) || 0));
      if (clean && tok > 0) models[clean] = tok;
    }
  }
  return { days, hours, models };
}

function normalizeSettings(raw) {
  const input = raw && typeof raw === "object" ? raw : {};
  let mascot = input.mascot === "clawd" ? "crab" : input.mascot;
  if (!MASCOT_IDS.has(mascot)) mascot = DEFAULT_SETTINGS.mascot;
  const paletteSchemes = normalizePaletteSchemes(input.paletteSchemes);
  const schemeIds = new Set(paletteSchemes.map((s) => s.id));
  const rawPreset = typeof input.themePreset === "string" ? input.themePreset : DEFAULT_SETTINGS.themePreset;
  const themePreset = PRESET_IDS.has(rawPreset) || schemeIds.has(rawPreset) ? rawPreset : DEFAULT_SETTINGS.themePreset;

  return {
    themePreset,
    paletteSchemes,
    customAccent: sanitizeHex(input.customAccent),
    customLightBg: sanitizeHex(input.customLightBg),
    customDarkBg: sanitizeHex(input.customDarkBg),
    customCodeBg: sanitizeHex(input.customCodeBg),
    typography: TYPOGRAPHY_IDS.has(input.typography) ? input.typography : DEFAULT_SETTINGS.typography,
    fontWeight: FONT_WEIGHT_IDS.has(String(input.fontWeight)) ? String(input.fontWeight) : DEFAULT_SETTINGS.fontWeight,
    fontProse: sanitizeFontStack(input.fontProse),
    fontUi: sanitizeFontStack(input.fontUi),
    fontCode: sanitizeFontStack(input.fontCode),
    interfaceFontSize: clampNumericString(input.interfaceFontSize, 80, 160, 100),
    backgroundOpacity: clampNumericString(input.backgroundOpacity, 0, 100, 100),
    themeBackground: THEME_BG_IDS.has(input.themeBackground) ? input.themeBackground : DEFAULT_SETTINGS.themeBackground,
    customBgDataUrl: sanitizeBrandDataUrl(input.customBgDataUrl),
    backgroundBlur: clampNumericString(input.backgroundBlur, 0, 24, 0),
    brandName: typeof input.brandName === "string" ? input.brandName.trim().slice(0, 40) : "",
    brandMarkDataUrl: sanitizeBrandDataUrl(input.brandMarkDataUrl),
    brandInk: BRAND_INKS.has(input.brandInk) ? input.brandInk : DEFAULT_SETTINGS.brandInk,
    replaceBrand: typeof input.replaceBrand === "boolean" ? input.replaceBrand : DEFAULT_SETTINGS.replaceBrand,
    autoPopover: AUTO_POPOVERS.has(input.autoPopover) ? input.autoPopover : DEFAULT_SETTINGS.autoPopover,
    mascot,
    mascotStyle: MASCOT_STYLES.has(input.mascotStyle) ? input.mascotStyle : DEFAULT_SETTINGS.mascotStyle,
    mascotScope: MASCOT_SCOPES.has(input.mascotScope) ? input.mascotScope : DEFAULT_SETTINGS.mascotScope,
    mascotPlacement: "composer",
    mascotChatter: typeof input.mascotChatter === "boolean" ? input.mascotChatter : DEFAULT_SETTINGS.mascotChatter,
    conversationWidth: WIDTH_IDS.has(String(input.conversationWidth)) ? String(input.conversationWidth) : DEFAULT_SETTINGS.conversationWidth,
    composerGap: GAP_IDS.has(input.composerGap) ? input.composerGap : DEFAULT_SETTINGS.composerGap,
    sidebarDensity: DENSITY_IDS.has(input.sidebarDensity) ? input.sidebarDensity : DEFAULT_SETTINGS.sidebarDensity,
    sidebarGlassEnabled: typeof input.sidebarGlassEnabled === "boolean" ? input.sidebarGlassEnabled : DEFAULT_SETTINGS.sidebarGlassEnabled,
    sidebarGlassStyle: SIDEBAR_GLASS_STYLES.has(input.sidebarGlassStyle) ? input.sidebarGlassStyle : DEFAULT_SETTINGS.sidebarGlassStyle,
    sidebarGlassBlur: clampNumericString(input.sidebarGlassBlur, 8, 36, 22),
    frostedMenus: typeof input.frostedMenus === "boolean" ? input.frostedMenus : DEFAULT_SETTINGS.frostedMenus,
    highContrast: typeof input.highContrast === "boolean" ? input.highContrast : DEFAULT_SETTINGS.highContrast,
    cornerStyle: CORNER_STYLES.has(input.cornerStyle) ? input.cornerStyle : DEFAULT_SETTINGS.cornerStyle,
    sidebarPeek: typeof input.sidebarPeek === "boolean" ? input.sidebarPeek : DEFAULT_SETTINGS.sidebarPeek,
    ongoingIndicator: ONGOING_INDICATORS.has(input.ongoingIndicator) ? input.ongoingIndicator : DEFAULT_SETTINGS.ongoingIndicator,
    ongoingIndicatorSide: ONGOING_SIDES.has(input.ongoingIndicatorSide) ? input.ongoingIndicatorSide : DEFAULT_SETTINGS.ongoingIndicatorSide,
    pageZoom: ZOOM_IDS.has(String(input.pageZoom)) ? String(input.pageZoom) : DEFAULT_SETTINGS.pageZoom,
    navigatorRail: typeof input.navigatorRail === "boolean" ? input.navigatorRail : DEFAULT_SETTINGS.navigatorRail,
    turnNavPosition: TURN_NAV_POSITIONS.has(input.turnNavPosition) ? input.turnNavPosition : DEFAULT_SETTINGS.turnNavPosition,
    turnStats: typeof input.turnStats === "boolean" ? input.turnStats : DEFAULT_SETTINGS.turnStats,
    soundCue: SOUND_IDS.has(input.soundCue) ? input.soundCue : DEFAULT_SETTINGS.soundCue,
    systemNotifications: typeof input.systemNotifications === "boolean" ? input.systemNotifications : DEFAULT_SETTINGS.systemNotifications,
    welcomeTagline: typeof input.welcomeTagline === "string" ? input.welcomeTagline.trim().slice(0, 60) : "",
    homeRipple: typeof input.homeRipple === "boolean" ? input.homeRipple : DEFAULT_SETTINGS.homeRipple,
    banLocale: BAN_LOCALES.has(input.banLocale) ? input.banLocale : DEFAULT_SETTINGS.banLocale,
    chatReveal: typeof input.chatReveal === "boolean" ? input.chatReveal : DEFAULT_SETTINGS.chatReveal,
    chatSend: CHAT_SEND_MODES.has(input.chatSend) ? input.chatSend : DEFAULT_SETTINGS.chatSend,
    reasoningDisplay: REASONING_MODES.has(input.reasoningDisplay) ? input.reasoningDisplay : DEFAULT_SETTINGS.reasoningDisplay,
    processRows: PROCESS_ROW_MODES.has(input.processRows) ? input.processRows : DEFAULT_SETTINGS.processRows,
    chatFilesMerge: typeof input.chatFilesMerge === "boolean" ? input.chatFilesMerge : DEFAULT_SETTINGS.chatFilesMerge,
    chatWait: typeof input.chatWait === "boolean" ? input.chatWait : DEFAULT_SETTINGS.chatWait,
    statusMotion: STATUS_MOTIONS.has(input.statusMotion) ? input.statusMotion : DEFAULT_SETTINGS.statusMotion,
    caretMotion: CARET_MOTIONS.has(input.caretMotion) ? input.caretMotion : DEFAULT_SETTINGS.caretMotion,
    composerMarkdown: typeof input.composerMarkdown === "boolean" ? input.composerMarkdown : DEFAULT_SETTINGS.composerMarkdown,
    effortPicker: typeof input.effortPicker === "boolean" ? input.effortPicker : DEFAULT_SETTINGS.effortPicker,
    effortPickerMagnetic: typeof input.effortPickerMagnetic === "boolean" ? input.effortPickerMagnetic : DEFAULT_SETTINGS.effortPickerMagnetic,
    effortPickerMotion: typeof input.effortPickerMotion === "boolean" ? input.effortPickerMotion : DEFAULT_SETTINGS.effortPickerMotion,
    answerAnchor: typeof input.answerAnchor === "boolean" ? input.answerAnchor : DEFAULT_SETTINGS.answerAnchor,
    rowSkip: typeof input.rowSkip === "boolean" ? input.rowSkip : DEFAULT_SETTINGS.rowSkip,
    sodiumMode: typeof input.sodiumMode === "boolean" ? input.sodiumMode : DEFAULT_SETTINGS.sodiumMode,
    peakrate: typeof input.peakrate === "boolean" ? input.peakrate : DEFAULT_SETTINGS.peakrate,
    peakrateSchedule: PEAKRATE_SCHEDULES.has(input.peakrateSchedule) ? input.peakrateSchedule : DEFAULT_SETTINGS.peakrateSchedule,
    statsPosition: STATS_POSITIONS.has(input.statsPosition) ? input.statsPosition : DEFAULT_SETTINGS.statsPosition,
    contextDisplay: CONTEXT_DISPLAYS.has(input.contextDisplay) ? input.contextDisplay : DEFAULT_SETTINGS.contextDisplay,
    contextRampMode: CONTEXT_RAMPS.has(input.contextRampMode) ? input.contextRampMode : DEFAULT_SETTINGS.contextRampMode,
    contextWindowK: CONTEXT_WINDOWS.has(String(input.contextWindowK)) ? String(input.contextWindowK) : DEFAULT_SETTINGS.contextWindowK,
    statsTokenFormat: TOKEN_FORMATS.has(input.statsTokenFormat) ? input.statsTokenFormat : DEFAULT_SETTINGS.statsTokenFormat,
    billingCurrency: BILLING_CURRENCIES.has(input.billingCurrency) ? input.billingCurrency : DEFAULT_SETTINGS.billingCurrency,
    billingInputRate: clampRateString(input.billingInputRate, DEFAULT_SETTINGS.billingInputRate),
    billingOutputRate: clampRateString(input.billingOutputRate, DEFAULT_SETTINGS.billingOutputRate),
    homeLayout: HOME_LAYOUTS.has(input.homeLayout) ? input.homeLayout : DEFAULT_SETTINGS.homeLayout,
    activeShelf: typeof input.activeShelf === "boolean" ? input.activeShelf : DEFAULT_SETTINGS.activeShelf,
    activeFirst: typeof input.activeFirst === "boolean" ? input.activeFirst : DEFAULT_SETTINGS.activeFirst,
    quickSearch: typeof input.quickSearch === "boolean" ? input.quickSearch : DEFAULT_SETTINGS.quickSearch,
    workspaceDockOffset: {
      x: Number.isFinite(input.workspaceDockOffset?.x) && Math.abs(input.workspaceDockOffset.x) <= 1 ? input.workspaceDockOffset.x || 0 : 0,
      y: Number.isFinite(input.workspaceDockOffset?.y) && Math.abs(input.workspaceDockOffset.y) <= 1 ? input.workspaceDockOffset.y || 0 : 0,
    },
    effortAccent: typeof input.effortAccent === "boolean" ? input.effortAccent : DEFAULT_SETTINGS.effortAccent,
    questionCard: typeof input.questionCard === "boolean" ? input.questionCard : DEFAULT_SETTINGS.questionCard,
    usageLedger: sanitizeUsageLedger(input.usageLedger),
    widgetPosition: WIDGET_POSITIONS.has(input.widgetPosition) ? input.widgetPosition : DEFAULT_SETTINGS.widgetPosition,
    reduceMotion: typeof input.reduceMotion === "boolean" ? input.reduceMotion : DEFAULT_SETTINGS.reduceMotion,
  };
}

function getPreset(id) {
  return PRESETS.find((p) => p.id === id) || PRESETS[0];
}

function resolvePalette(settings) {
  const s = normalizeSettings(settings);
  const customScheme = s.paletteSchemes.find((item) => item.id === s.themePreset) || null;
  const base = getPreset(customScheme ? customScheme.base : s.themePreset);
  const customAccent = s.customAccent || customScheme?.accent || "";
  const accent = customAccent || base.accent;
  const hoverLight = customAccent ? mixHex(customAccent, "#000000", 0.14) : base.accentHover.light;
  const hoverDark = customAccent ? mixHex(customAccent, "#FFFFFF", 0.16) : base.accentHover.dark;
  const accentTint = customAccent
    ? { light: mixHex(customAccent, "#FFFFFF", 0.84), dark: mixHex(customAccent, "#000000", 0.72) }
    : base.accentTint;
  const accentActive = customAccent
    ? { light: hexToRgba(customAccent, 0.24), dark: hexToRgba(customAccent, 0.3) }
    : base.accentActive;
  const lightBg = s.customLightBg || customScheme?.lightBg || base.light.bg;
  const darkBg = s.customDarkBg || customScheme?.darkBg || base.dark.bg;
  const lightCodeBg = s.customCodeBg || customScheme?.codeBg || base.light.codeBg;
  const darkCodeBg = s.customCodeBg || customScheme?.codeBg || base.dark.codeBg;
  const darkBorder = customScheme?.darkEdges === "flat" ? "#2E2E2E" : base.dark.border;
  const darkBorder2 = customScheme?.darkEdges === "flat" ? "#3B3B3B" : base.dark.border2;

  return {
    ...base,
    id: customScheme ? customScheme.id : base.id,
    baseId: base.id,
    isCustomScheme: Boolean(customScheme),
    darkEdges: customScheme?.darkEdges || "highlight",
    accent,
    accentHover: { light: hoverLight, dark: hoverDark },
    accentTint,
    accentActive,
    light: {
      ...base.light,
      bg: lightBg,
      surface: s.customLightBg || customScheme?.lightBg ? lightBg : base.light.surface,
      codeBg: lightCodeBg,
      link: s.customAccent || customScheme?.accent || base.light.link,
    },
    dark: {
      ...base.dark,
      bg: darkBg,
      codeBg: darkCodeBg,
      border: darkBorder,
      border2: darkBorder2,
      link: s.customAccent || customScheme?.accent || base.dark.link,
    },
  };
}

function pickText(value, locale) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  const isZh = typeof locale === "string" && locale.toLowerCase().startsWith("zh");
  return (isZh ? value["zh-CN"] : value.en) || value.en || value["zh-CN"] || "";
}

const INTER_LATIN_UNICODE_RANGE =
  "U+000D, U+0020-007E, U+00A0-017F, U+0192, U+01CD-01D4, U+01E2-01EB, U+01F4-01FF, U+0218-021B, U+0227, U+022F-0237, U+0245, U+0259, U+028C, U+02B0-02BC, U+02C6-02C7, U+02CD, U+02D8-02DD, U+02E1-02E3, U+0300-0304, U+0306-0313, U+0323-0328, U+0331, U+03A9, U+03C0, U+1D37-1D39, U+1D43-1D5B, U+1D9C-1DA0, U+1DBB, U+1E02-1EF3, U+2002-200B, U+2012-2015, U+2018-2022, U+2026, U+2030-2034, U+2039-203D, U+2044, U+2070-208E, U+20AC, U+2122, U+2153-215F, U+2190-2193, U+2196-2199, U+2202, U+2206, U+220F, U+2211-2212, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+2329-232A, U+25CA, U+25E6, U+2E18, U+2E3A-2E3B, U+FB01-FB02";
const SERIF_LATIN_UNICODE_RANGE =
  "U+0020-007E, U+00A0-00B4, U+00B6-017F, U+01CD-01D4, U+01E2-01EB, U+01F4-01FF, U+0218-021B, U+0227, U+022F-0237, U+0245, U+0259, U+028C, U+02B0-02BC, U+02C6-02C7, U+02CD, U+02D8-02DD, U+02E1-02E3, U+0300-0304, U+0306-0313, U+0323-0328, U+0331, U+1D37-1D39, U+1D43-1D5B, U+1D9C-1DA0, U+1DBB, U+1E02-1EF3, U+2002-200B, U+2012-2015, U+2018-2022, U+2026, U+2030-2034, U+2039-203D, U+2044, U+2070-208E, U+20AC, U+2122, U+2153-215F, U+2212, U+2329-232A, U+25E6, U+2E18, U+2E3A-2E3B, U+E101-E116, U+FB00-FB04";

function buildBundledFontsCssFromMap(urls) {
  if (!urls || typeof urls !== "object") return "";
  const rules = [];
  if (urls.inter) {
    rules.push(`@font-face { font-family: "ClaudeStyle Inter"; src: url("${urls.inter}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: ${INTER_LATIN_UNICODE_RANGE}; }`);
  }
  if (urls.serif) {
    rules.push(`@font-face { font-family: "ClaudeStyle Serif"; src: url("${urls.serif}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: ${SERIF_LATIN_UNICODE_RANGE}; }`);
  }
  if (urls.mono) {
    rules.push(`@font-face { font-family: "ClaudeStyle Mono"; src: url("${urls.mono}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; }`);
    rules.push(`@font-face { font-family: "ClaudeStyle Symbols"; src: url("${urls.mono}") format("woff2"); font-weight: 100 800; font-style: normal; font-display: swap; unicode-range: U+00A7, U+2190-21FF, U+2200-22FF; }`);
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

function formatCssFontList(stack, fallback) {
  if (!Array.isArray(stack) || stack.length === 0) return "";
  const quoted = stack.map((f) => (/^[a-zA-Z-]+$/.test(f) ? f : `"${f}"`)).join(", ");
  return `${quoted}, ${fallback}`;
}

function buildDynamicHostCss(settings, target, fontsCss = "") {
  const s = normalizeSettings(settings);
  const p = resolvePalette(s);
  const lines = [];
  if (typeof fontsCss === "string" && fontsCss.length > 0) lines.push(fontsCss);
  const widthPx = s.conversationWidth === "0.6" ? "560px" : s.conversationWidth === "0.7" ? "640px" : s.conversationWidth === "0.85" ? "780px" : "";
  const zoomNum = Number(s.pageZoom) / 100;
  const bgOpacity = Number(s.backgroundOpacity);
  const uiScale = Number(s.interfaceFontSize) / 100;
  const glassBlurPx = Number(s.sidebarGlassBlur) || 22;
  const bgBlurPx = Number(s.backgroundBlur) || 0;
  const rootSel = target === "desktop" ? "html[data-cx-claude-style-active]" : "html[data-cx-ext-claude-style-active]";
  lines.push(`${rootSel} { --cs-sidebar-blur: ${glassBlurPx}px; --cs-bg-blur: ${bgBlurPx}px; }`);

  // Built-in Ambient Theme Backgrounds (when enabled, renders on fixed non-scrolling backdrop plate)
  const hasThemeBg = s.themePreset !== "off" && s.themeBackground !== "none" && (s.themeBackground !== "custom" || Boolean(s.customBgDataUrl));
  if (hasThemeBg) {
    const bgGradients = {
      "warm-aurora": {
        light: "radial-gradient(circle at 14% 18%, rgba(217, 119, 87, 0.24), transparent 46%), radial-gradient(circle at 86% 22%, rgba(238, 179, 134, 0.28), transparent 50%), radial-gradient(circle at 48% 88%, rgba(212, 163, 115, 0.22), transparent 54%), linear-gradient(135deg, #FAF9F5 0%, #F4EFE6 100%)",
        dark: "radial-gradient(circle at 14% 18%, rgba(217, 119, 87, 0.24), transparent 46%), radial-gradient(circle at 84% 24%, rgba(168, 85, 58, 0.20), transparent 50%), radial-gradient(circle at 46% 88%, rgba(120, 74, 52, 0.18), transparent 54%), linear-gradient(135deg, #171615 0%, #1F1B18 100%)",
      },
      "prism-mist": {
        light: "radial-gradient(circle at 12% 20%, rgba(66, 133, 244, 0.18), transparent 45%), radial-gradient(circle at 82% 16%, rgba(155, 114, 203, 0.18), transparent 48%), radial-gradient(circle at 30% 84%, rgba(234, 67, 53, 0.14), transparent 48%), radial-gradient(circle at 84% 82%, rgba(251, 188, 4, 0.16), transparent 48%), linear-gradient(140deg, #F6F7FB 0%, #F3F0F8 100%)",
        dark: "radial-gradient(circle at 12% 20%, rgba(66, 133, 244, 0.24), transparent 46%), radial-gradient(circle at 82% 16%, rgba(155, 114, 203, 0.24), transparent 48%), radial-gradient(circle at 28% 84%, rgba(234, 67, 53, 0.16), transparent 48%), radial-gradient(circle at 86% 82%, rgba(251, 188, 4, 0.14), transparent 48%), linear-gradient(140deg, #101218 0%, #171520 100%)",
      },
      "forest-glass": {
        light: "radial-gradient(circle at 16% 24%, rgba(63, 143, 111, 0.22), transparent 48%), radial-gradient(circle at 82% 76%, rgba(110, 178, 152, 0.22), transparent 52%), linear-gradient(145deg, #F4FAF6 0%, #EAF3EE 100%)",
        dark: "radial-gradient(circle at 16% 24%, rgba(45, 121, 92, 0.26), transparent 48%), radial-gradient(circle at 82% 76%, rgba(36, 98, 92, 0.22), transparent 52%), linear-gradient(145deg, #101815 0%, #15201C 100%)",
      },
      "midnight-silk": {
        light: "radial-gradient(circle at 18% 20%, rgba(99, 102, 241, 0.18), transparent 46%), radial-gradient(circle at 84% 72%, rgba(236, 72, 153, 0.15), transparent 50%), linear-gradient(140deg, #F5F6FC 0%, #EFEBF8 100%)",
        dark: "radial-gradient(circle at 18% 20%, rgba(99, 102, 241, 0.28), transparent 48%), radial-gradient(circle at 84% 72%, rgba(217, 70, 139, 0.22), transparent 52%), radial-gradient(circle at 50% 50%, rgba(30, 41, 59, 0.45), transparent 70%), linear-gradient(140deg, #0D101B 0%, #171326 100%)",
      },
    };
    const isCustomImg = s.themeBackground === "custom" && s.customBgDataUrl;
    const bgLight = isCustomImg ? `url("${s.customBgDataUrl}") center / cover no-repeat` : (bgGradients[s.themeBackground]?.light || "");
    const bgDark = isCustomImg ? `url("${s.customBgDataUrl}") center / cover no-repeat` : (bgGradients[s.themeBackground]?.dark || "");
    const filterRule = bgBlurPx > 0 ? `filter: blur(${bgBlurPx}px) scale(1.04);` : "";
    lines.push(`
      ${rootSel} body::before {
        content: "";
        position: fixed;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background: ${bgLight};
        ${filterRule}
        transform: translateZ(0);
      }
      ${rootSel} body[data-ds-dark-theme]::before,
      ${rootSel} body.ds-dark-theme::before {
        background: ${bgDark};
      }
      ${rootSel} body {
        --dsw-alias-bg-base: transparent !important;
        --dsw-alias-bg-module-platform: transparent !important;
      }
    `);
  }
  const hasPaletteOverride = s.themePreset !== "off" && (p.isCustomScheme || s.customAccent || s.customLightBg || s.customDarkBg || s.customCodeBg);
  const lightCanvas = bgOpacity < 100 ? `color-mix(in srgb, ${p.light.bg} ${bgOpacity}%, transparent)` : p.light.bg;
  const darkCanvas = bgOpacity < 100 ? `color-mix(in srgb, ${p.dark.bg} ${bgOpacity}%, transparent)` : p.dark.bg;

  if (target === "desktop") {
    if (hasPaletteOverride || (s.themePreset !== "off" && bgOpacity < 100)) {
      lines.push(`
        ${rootSel},
        ${rootSel} [data-theme] {
          --app-color-background-accent: ${p.accent} !important;
          --app-color-background-accent-hover: light-dark(${p.accentHover.light}, ${p.accentHover.dark}) !important;
          --app-color-background-button-primary: ${p.accent} !important;
          --app-color-background-button-primary-hover: light-dark(${p.accentHover.light}, ${p.accentHover.dark}) !important;
          --app-color-icon-accent: ${p.accent} !important;
          --app-color-text-accent: light-dark(${p.light.link}, ${p.dark.link}) !important;
          --app-color-border-focus: ${p.accent} !important;
          --app-color-background-surface: light-dark(${lightCanvas}, ${darkCanvas}) !important;
          --app-color-background-surface-under: transparent !important;
          --app-color-background-shell: transparent !important;
          --app-color-background-card: light-dark(${p.light.codeBg}, ${p.dark.codeBg}) !important;
          --bg-primary: light-dark(${lightCanvas}, ${darkCanvas}) !important;
          --bg-secondary: transparent !important;
          --color-background-default: light-dark(${lightCanvas}, ${darkCanvas}) !important;
          --color-background-surface: light-dark(${lightCanvas}, ${darkCanvas}) !important;
          --color-text-info: light-dark(${p.light.link}, ${p.dark.link}) !important;
        }
      `);
    }
    if (widthPx) {
      lines.push(`
        ${rootSel} {
          --thread-content-max-width: ${widthPx};
          --thread-content-responsive-max-width: ${widthPx};
          --chat-max-width: ${widthPx};
        }
      `);
    }
    if (s.composerGap === "compact" || s.composerGap === "roomy") {
      const mb = s.composerGap === "compact" ? "4px" : "24px";
      lines.push(`
        ${rootSel} [data-codex-composer-root],
        ${rootSel} [data-codex-composer] {
          margin-bottom: ${mb};
        }
      `);
    }
    if (s.pageZoom !== "100" && Number.isFinite(zoomNum)) {
      lines.push(`${rootSel} body { zoom: ${zoomNum}; }`);
    }
  } else {
    if (hasPaletteOverride || (s.themePreset !== "off" && bgOpacity < 100)) {
      lines.push(`
        ${rootSel} body {
          --dsw-alias-brand-primary: ${p.accent};
          --dsw-alias-brand-text: #FFFFFF;
          --dsw-alias-state-business-primary: ${p.accent};
          --dsw-alias-state-business-tertiary: ${p.accentTint.light};
          --dsw-alias-button-primary-fill: ${p.accent};
          --dsw-alias-button-primary-hover: ${p.accentHover.light};
          --dsw-alias-label-primary-foreground: #FFFFFF;
          --dsw-alias-link: ${p.light.link};
          --dsw-alias-bg-base: ${lightCanvas};
          --dsw-alias-bg-module-platform: ${lightCanvas};
          --dsw-specific-sidebar-fill: transparent;
          --dsw-alias-bg-layer-1: ${p.light.codeBg};
          --dsw-alias-markdown-code-block: ${p.light.codeBg};
          --dsw-specific-input-major: ${p.light.elevated};
          --dsw-specific-bubble: ${p.light.userBubble};
        }
        ${rootSel} body[data-ds-dark-theme],
        ${rootSel} body.ds-dark-theme {
          --dsw-alias-brand-text: #FBFBFB;
          --dsw-alias-state-business-tertiary: ${p.accentTint.dark};
          --dsw-alias-button-primary-hover: ${p.accentHover.dark};
          --dsw-alias-label-primary-foreground: #FBFBFB;
          --dsw-alias-link: ${p.dark.link};
          --dsw-alias-bg-base: ${darkCanvas};
          --dsw-alias-bg-module-platform: ${darkCanvas};
          --dsw-specific-sidebar-fill: transparent;
          --dsw-alias-bg-layer-1: ${p.dark.codeBg};
          --dsw-alias-markdown-code-block: ${p.dark.codeBg};
          --dsw-alias-border-l1: ${p.dark.border};
          --dsw-alias-border-l2: ${p.dark.border2};
          --dsw-specific-input-major: ${p.dark.surface};
          --dsw-specific-bubble: ${p.dark.userBubble};
        }
      `);
    }
    if (widthPx) {
      lines.push(`
        @media (min-width: 769px) {
          ${rootSel} {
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
          ${rootSel} [data-composer-card] {
            margin-bottom: ${mb};
          }
        }
      `);
    }
    if (s.pageZoom !== "100" && Number.isFinite(zoomNum)) {
      lines.push(`@media (min-width: 769px) { ${rootSel} body { zoom: ${zoomNum}; margin: 0; } }`);
    }
  }

  // Independent interface font size (80% - 160%)
  if (s.interfaceFontSize !== "100" && Number.isFinite(uiScale)) {
    const pct = Math.round(uiScale * 100);
    lines.push(`
      ${rootSel} {
        --cs-ui-font-scale: ${uiScale};
      }
      ${rootSel} nav,
      ${rootSel} aside,
      ${rootSel} [data-composer-card],
      ${rootSel} [data-codex-composer],
      ${rootSel} [data-codex-composer-root],
      ${rootSel} [data-sidebar],
      ${rootSel} [class*="sidebar"] {
        font-size: ${pct}%;
      }
    `);
  }

  // Three-role custom font stacks (Prose / UI / Code)
  const uiFonts = formatCssFontList(s.fontUi, '"Anthropic Sans", "ClaudeStyle Inter", "ClaudeStyle Symbols", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif');
  const proseFonts = formatCssFontList(s.fontProse, '"Anthropic Serif", "ClaudeStyle Serif", "ClaudeStyle Symbols", Georgia, -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif');
  const codeFonts = formatCssFontList(s.fontCode, '"Anthropic Mono", "ClaudeStyle Mono", "JetBrains Mono", ui-monospace, Menlo, monospace');
  if (uiFonts) {
    lines.push(`${rootSel} body, ${rootSel} button, ${rootSel} input, ${rootSel} select { font-family: ${uiFonts} !important; }`);
  }
  if (proseFonts) {
    lines.push(`
      ${rootSel} [data-message-author-role="assistant"] p,
      ${rootSel} [data-message-author-role="assistant"] li,
      ${rootSel} [data-chat-turn] .markdown-body,
      ${rootSel} [data-chat-turn] [class*="markdown"],
      ${rootSel} article {
        font-family: ${proseFonts} !important;
      }
    `);
  }
  if (codeFonts) {
    lines.push(`${rootSel} pre, ${rootSel} code, ${rootSel} kbd, ${rootSel} samp { font-family: ${codeFonts} !important; }`);
  }

  // Custom prose & UI font weight (300 / 400 / 500 / 600)
  if (s.fontWeight !== "theme") {
    const w = Number(s.fontWeight);
    const strongW = Math.min(700, w + 150);
    lines.push(`
      ${rootSel} [data-conversation-content] :is(p, li, blockquote, td),
      ${rootSel} [data-chat-flow] :is(p, li, blockquote, td),
      ${rootSel} [data-message-author-role] :is(p, li, blockquote, td),
      ${rootSel} [data-cx-region="sidebar"] [role="treeitem"] {
        font-weight: ${w} !important;
      }
      ${rootSel} :is([data-conversation-content], [data-chat-flow], [data-message-author-role]) :is(strong, b, h1, h2, h3, h4) {
        font-weight: ${strongW} !important;
      }
    `);
  }

  return lines.join("\n");
}

// --- shared/sound.mjs ---
// Pure Web Audio API chime synthesizer — zero external media files or network fetches.

let sharedAudioCtx = null;
let lastPlayedAt = 0;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
    try {
      sharedAudioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  return sharedAudioCtx;
}

function closeAudioContext() {
  if (!sharedAudioCtx) return;
  const ctx = sharedAudioCtx;
  sharedAudioCtx = null;
  try {
    if (ctx.state !== "closed") ctx.close().catch(() => {});
  } catch {
    // Ignore close errors.
  }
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

function scheduleCue(ctx, mode, kind) {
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

  if (ctx.state === "suspended") {
    ctx.resume().then(() => {
      if (ctx.state === "running") scheduleCue(ctx, mode, kind);
    }).catch(() => {});
    return;
  }
  scheduleCue(ctx, mode, kind);
}

// --- shared/pet.mjs ---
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
      imageStatusCache.delete(url);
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
    if (reduceMotion) {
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

    if (spriteDirty || !root.hasAttribute("data-render")) syncSprite(spriteDirty);
    if ((svgDirty || svg.childNodes.length === 0) && root.getAttribute("data-render") !== "sprite") {
      renderSvg();
    }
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

  let dragging = false;
  let suppressNextClick = false;
  let dragStartX = 0;
  let dragStartY = 0;

  const onPointerMove = (ev) => {
    const dx = ev.clientX - dragStartX;
    const dy = ev.clientY - dragStartY;
    if (!dragging && Math.hypot(dx, dy) > 6) {
      dragging = true;
      suppressNextClick = true;
      root.setAttribute("data-dragging", "true");
      if (root.getAttribute("data-render") === "sprite" && SPRITE_SPECS[currentMascot]?.sheets?.drag) {
        reactionKey = "drag";
        syncSprite(true);
      }
      if (typeof options.onDragStart === "function") options.onDragStart();
    }
    if (dragging && typeof options.onDragMove === "function") {
      options.onDragMove(dx, dy);
    }
  };

  const onPointerUp = () => {
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);
    if (dragging) {
      dragging = false;
      root.removeAttribute("data-dragging");
      if (reactionKey === "drag") {
        reactionKey = null;
        syncSprite(true);
      }
      if (typeof options.onDragEnd === "function") options.onDragEnd();
      setTimeout(() => {
        suppressNextClick = false;
      }, 60);
    }
  };

  if (typeof options.onDragMove === "function") {
    btn.style.touchAction = "none";
    btn.addEventListener("pointerdown", (ev) => {
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      dragStartX = ev.clientX;
      dragStartY = ev.clientY;
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
    });
  }

  if (typeof options.onClick === "function") {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (suppressNextClick) return;
      const rect = btn.getBoundingClientRect();
      const side = ev.clientX > rect.left + rect.width / 2 ? "right" : "left";
      options.onClick(ev, side);
    });
  }

  if (typeof options.onDoubleClick === "function") {
    btn.addEventListener("dblclick", (ev) => {
      ev.stopPropagation();
      options.onDoubleClick(ev);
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
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      clearIdleExtraTimer();
      cancelSpriteAnim();
      if (pokeTimer) clearTimeout(pokeTimer);
      if (bubbleTimer) clearTimeout(bubbleTimer);
    },
  };
}

// --- shared/chat-ux.mjs ---
// Chat UX, smooth caret, composer Markdown+Math preview, reasoning/process/file folding,
// waiting timer/shimmer, answer anchor, row-skip & Sodium performance optimizations.
// Zero runtime dependencies; Light DOM & Shadow DOM safe; Desktop & Web dual-host.

const CHAT_UX_CSS = `
/* 1. Streaming Reveal (CSS Custom Highlight API + fallback) */
::highlight(cs-stream-fade-0) { color: color-mix(in srgb, currentColor 22%, transparent); }
::highlight(cs-stream-fade-1) { color: color-mix(in srgb, currentColor 58%, transparent); }
::highlight(cs-stream-fade-2) { color: color-mix(in srgb, currentColor 86%, transparent); }

@keyframes cs-grow-enter {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}
[data-cs-enter="grow"] {
  animation: cs-grow-enter 260ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

/* 2. Reasoning display modes */
html[data-cs-reasoning="stepped"] [data-chat-flow-kind*="reason"] [class*="content"],
html[data-cs-reasoning="stepped"] [data-chat-flow-kind*="think"] [class*="content"],
html[data-cs-reasoning="stepped"] [class*="reasoning"] [class*="body"],
html[data-cs-reasoning="stepped"] details[data-cs-reasoning-node][open] > :not(summary) {
  max-height: 3.1em;
  overflow: hidden;
  mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
  transition: max-height 220ms cubic-bezier(0.16, 1, 0.3, 1);
}
html[data-cs-reasoning="stepped"] [data-cs-reasoning-node]:hover > :not(summary),
html[data-cs-reasoning="stepped"] [data-cs-reasoning-node][data-cs-user-expanded="true"] > :not(summary) {
  max-height: 480px;
  mask-image: none;
  -webkit-mask-image: none;
  overflow-y: auto;
}
html[data-cs-reasoning="collapsed"] [data-cs-reasoning-node]:not([data-cs-user-expanded="true"]) > :not(summary) {
  display: none !important;
}

/* 3. Process rows column layout */
html[data-cs-process-rows="column"] [data-cs-process-group="true"] {
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.18));
  border-radius: 12px;
  padding: 6px 10px;
  background: color-mix(in srgb, var(--cs-ov-surface, #fff) 45%, transparent);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
html[data-cs-process-rows="column"] [data-cs-process-row="true"] {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 4px;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 4. Merged consecutive file tool rows */
.cs-file-merge-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 4px 0;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.2));
  background: color-mix(in srgb, var(--cs-ov-surface, #fff) 72%, transparent);
  color: var(--cs-ov-muted, #70696b);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.cs-file-merge-badge:hover {
  color: var(--cs-ov-ink, #161616);
  border-color: var(--cs-ov-accent, #D97757);
}
[data-cs-file-hidden="true"] {
  display: none !important;
}

/* 5. Smooth Caret */
@keyframes cs-caret-blink {
  0%, 45% { opacity: 1; }
  55%, 100% { opacity: 0.15; }
}
.cs-smooth-caret {
  position: fixed;
  top: 0;
  left: 0;
  width: 2px;
  height: 18px;
  border-radius: 2px;
  background: var(--cs-ov-accent, #D97757);
  pointer-events: none;
  z-index: 2147483003;
  transform: translate3d(var(--cs-cx, -9999px), var(--cs-cy, -9999px), 0);
  transition: transform 85ms cubic-bezier(0.22, 1, 0.36, 1), height 90ms ease, opacity 120ms ease;
  opacity: 0;
  box-shadow: 0 0 6px color-mix(in srgb, var(--cs-ov-accent, #D97757) 45%, transparent);
}
.cs-smooth-caret[data-visible="true"] {
  opacity: 1;
  animation: cs-caret-blink 1.05s ease-in-out infinite;
}
.cs-smooth-caret[data-typing="true"] {
  animation: none;
  opacity: 1;
}

/* 7. Composer Live Markdown & Math Preview */
.cs-md-preview {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2147483001;
  pointer-events: auto;
  max-height: 180px;
  overflow-y: auto;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.2));
  background: color-mix(in srgb, var(--cs-ov-surface, #fff) 92%, transparent);
  backdrop-filter: blur(16px) saturate(1.35);
  -webkit-backdrop-filter: blur(16px) saturate(1.35);
  color: var(--cs-ov-ink, #161616);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  font-size: 13px;
  line-height: 1.55;
  display: none;
}
.cs-md-preview[data-visible="true"] {
  display: block;
}
.cs-md-preview-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--cs-ov-muted, #70696b);
  margin-bottom: 6px;
}
.cs-md-preview h1, .cs-md-preview h2, .cs-md-preview h3, .cs-md-preview h4 {
  margin: 4px 0;
  line-height: 1.3;
  font-family: "ClaudeStyle Serif", Georgia, serif;
}
.cs-md-preview h1 { font-size: 16px; }
.cs-md-preview h2 { font-size: 14.5px; }
.cs-md-preview h3 { font-size: 13.5px; }
.cs-md-preview p { margin: 4px 0; }
.cs-md-preview code {
  font-family: "ClaudeStyle Mono", ui-monospace, Menlo, monospace;
  font-size: 12px;
  padding: 1px 5px;
  border-radius: 5px;
  background: rgba(128, 128, 128, 0.14);
}
.cs-md-preview pre {
  margin: 6px 0;
  padding: 8px 10px;
  border-radius: 8px;
  overflow-x: auto;
  background: rgba(128, 128, 128, 0.1);
}
.cs-md-preview pre code {
  padding: 0;
  background: transparent;
}
.cs-md-preview blockquote {
  margin: 5px 0;
  padding: 2px 10px;
  border-left: 3px solid var(--cs-ov-accent, #D97757);
  color: var(--cs-ov-muted, #70696b);
}
.cs-md-preview ul, .cs-md-preview ol {
  margin: 4px 0;
  padding-left: 18px;
}
.cs-md-preview table {
  border-collapse: collapse;
  width: 100%;
  margin: 6px 0;
  font-size: 12px;
}
.cs-md-preview th, .cs-md-preview td {
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.22));
  padding: 4px 8px;
  text-align: left;
}
.cs-md-preview a {
  color: var(--cs-ov-accent, #D97757);
  text-decoration: underline;
}
.cs-md-math-block {
  margin: 6px 0;
  padding: 6px 10px;
  border-radius: 8px;
  text-align: center;
  font-family: "ClaudeStyle Serif", "Times New Roman", Georgia, serif;
  font-style: italic;
  background: rgba(128, 128, 128, 0.08);
}
.cs-md-math-inline {
  font-family: "ClaudeStyle Serif", "Times New Roman", Georgia, serif;
  font-style: italic;
  padding: 0 2px;
}
.cs-md-frac {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  vertical-align: middle;
  font-size: 0.85em;
  line-height: 1.05;
  margin: 0 2px;
}
.cs-md-frac > span:first-child {
  border-bottom: 1px solid currentColor;
  padding: 0 3px;
}

/* 8. Row-skip & Sodium long-conversation performance */
html[data-cs-row-skip="true"] [data-cs-skip-row="true"] {
  content-visibility: auto;
  contain-intrinsic-size: auto var(--cs-row-h, 120px);
}
html[data-cs-sodium="true"] [data-chat-turn],
html[data-cs-sodium="true"] [data-message-author-role] {
  contain: layout style;
}

@media (prefers-reduced-motion: reduce) {
  [data-cs-enter="grow"],
  .cs-wait-dot,
  .cs-wait-text,
  .cs-smooth-caret {
    animation: none !important;
    transition: none !important;
  }
}
`;

const LATEX_SYMBOLS = {
  "\\alpha": "α", "\\beta": "β", "\\gamma": "γ", "\\delta": "δ", "\\epsilon": "ε",
  "\\theta": "θ", "\\lambda": "λ", "\\mu": "μ", "\\pi": "π", "\\sigma": "σ",
  "\\phi": "φ", "\\omega": "ω", "\\Delta": "Δ", "\\Sigma": "Σ", "\\Omega": "Ω",
  "\\Pi": "Π", "\\infty": "∞", "\\pm": "±", "\\times": "×", "\\cdot": "·",
  "\\div": "÷", "\\le": "≤", "\\leq": "≤", "\\ge": "≥", "\\geq": "≥",
  "\\neq": "≠", "\\approx": "≈", "\\equiv": "≡", "\\to": "→", "\\rightarrow": "→",
  "\\leftarrow": "←", "\\Rightarrow": "⇒", "\\sum": "∑", "\\prod": "∏",
  "\\int": "∫", "\\partial": "∂", "\\nabla": "∇", "\\in": "∈", "\\notin": "∉",
  "\\subset": "⊂", "\\cup": "∪", "\\cap": "∩", "\\forall": "∀", "\\exists": "∃",
};

function hasRichMarkdownSyntax(text) {
  if (typeof text !== "string" || text.trim().length < 2) return false;
  return /(^#{1,4}\s|```|\$\$|\$[^$\n]+\$|\*\*[^*]+\*\*|`[^`]+`|^>\s|^[-*+]\s|^\d+\.\s|\|.+\|\[?)/m.test(text);
}

const MIRROR_STYLE_PROPS = [
  "boxSizing", "width", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
  "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth",
  "fontFamily", "fontSize", "fontWeight", "fontStyle", "letterSpacing", "lineHeight",
  "textTransform", "wordSpacing", "whiteSpace", "wordBreak", "overflowWrap",
];

function createCaretMeasurer(doc) {
  let mirror = null;
  let lastStyledEl = null;
  let lastStyledWidth = 0;

  function ensureMirror() {
    if (mirror && mirror.isConnected) return mirror;
    mirror = doc.createElement("div");
    mirror.style.position = "fixed";
    mirror.style.visibility = "hidden";
    mirror.style.pointerEvents = "none";
    mirror.style.top = "-9999px";
    mirror.style.left = "-9999px";
    doc.body?.appendChild(mirror);
    return mirror;
  }

  return {
    measure(el) {
      if (!el || typeof window === "undefined") return null;
      if (el.tagName !== "TEXTAREA" && el.tagName !== "INPUT") {
        const sel = window.getSelection?.();
        if (!sel || sel.rangeCount === 0) return null;
        const range = sel.getRangeAt(0).cloneRange();
        range.collapse(true);
        const rects = range.getClientRects();
        const r = rects[0] || range.getBoundingClientRect();
        if (!r || (r.left === 0 && r.top === 0 && r.height === 0)) return null;
        return { x: r.left, y: r.top, h: Math.max(14, r.height || 18) };
      }

      const elRect = el.getBoundingClientRect();
      const m = ensureMirror();
      if (lastStyledEl !== el || Math.abs(elRect.width - lastStyledWidth) > 1) {
        const cs = window.getComputedStyle(el);
        m.style.whiteSpace = el.tagName === "TEXTAREA" ? "pre-wrap" : "pre";
        for (const prop of MIRROR_STYLE_PROPS) m.style[prop] = cs[prop];
        lastStyledEl = el;
        lastStyledWidth = elRect.width;
      }

      const pos = el.selectionStart ?? 0;
      m.replaceChildren();
      m.appendChild(doc.createTextNode(el.value.slice(0, pos)));
      const marker = doc.createElement("span");
      marker.textContent = el.value.slice(pos, pos + 1) || "\u200b";
      m.appendChild(marker);

      const x = elRect.left + marker.offsetLeft - el.scrollLeft;
      const y = elRect.top + marker.offsetTop - el.scrollTop;
      const h = Math.max(14, marker.offsetHeight || 18);
      if (x < elRect.left - 4 || x > elRect.right + 4 || y < elRect.top - 4 || y > elRect.bottom + 4) {
        return null;
      }
      return { x, y, h };
    },
    destroy() {
      if (mirror) {
        mirror.remove();
        mirror = null;
      }
      lastStyledEl = null;
    },
  };
}

function appendInlineDom(doc, parent, text) {
  const tokenRe = /(`[^`\n]+`|\$[^$\n]+\$|\*\*[^*]+\*\*|~~[^~]+~~|\*[^*\n]+\*|\[[^\]]+\]\([^)\s]+\))/g;
  let lastIdx = 0;
  let match;
  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parent.appendChild(doc.createTextNode(text.slice(lastIdx, match.index)));
    }
    const tok = match[0];
    if (tok.startsWith("`")) {
      const code = doc.createElement("code");
      code.textContent = tok.slice(1, -1);
      parent.appendChild(code);
    } else if (tok.startsWith("$")) {
      const math = doc.createElement("span");
      math.className = "cs-md-math-inline";
      let expr = tok.slice(1, -1).trim();
      for (const [cmd, glyph] of Object.entries(LATEX_SYMBOLS)) expr = expr.split(cmd).join(glyph);
      math.textContent = expr;
      parent.appendChild(math);
    } else if (tok.startsWith("**")) {
      const strong = doc.createElement("strong");
      strong.textContent = tok.slice(2, -2);
      parent.appendChild(strong);
    } else if (tok.startsWith("~~")) {
      const del = doc.createElement("del");
      del.textContent = tok.slice(2, -2);
      parent.appendChild(del);
    } else if (tok.startsWith("*")) {
      const em = doc.createElement("em");
      em.textContent = tok.slice(1, -1);
      parent.appendChild(em);
    } else if (tok.startsWith("[")) {
      const m = tok.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (m) {
        const a = doc.createElement("a");
        a.textContent = m[1];
        a.href = /^https?:\/\//i.test(m[2]) ? m[2] : "#";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        parent.appendChild(a);
      }
    }
    lastIdx = match.index + tok.length;
  }
  if (lastIdx < text.length) {
    parent.appendChild(doc.createTextNode(text.slice(lastIdx)));
  }
}

function renderSafeMarkdownToDom(doc, container, source) {
  container.replaceChildren();
  if (typeof source !== "string" || !source.trim()) return;
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !/^\s*```/.test(lines[i])) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      const pre = doc.createElement("pre");
      const code = doc.createElement("code");
      code.textContent = codeLines.join("\n");
      pre.appendChild(code);
      container.appendChild(pre);
      continue;
    }
    if (/^\s*\$\$/.test(line)) {
      const single = line.trim().match(/^\$\$(.+)\$\$$/);
      let rawMath = "";
      if (single) {
        rawMath = single[1];
        i += 1;
      } else {
        const mathLines = [];
        i += 1;
        while (i < lines.length && !/^\s*\$\$/.test(lines[i])) {
          mathLines.push(lines[i]);
          i += 1;
        }
        if (i < lines.length) i += 1;
        rawMath = mathLines.join(" ");
      }
      let expr = rawMath.trim();
      for (const [cmd, glyph] of Object.entries(LATEX_SYMBOLS)) expr = expr.split(cmd).join(glyph);
      const div = doc.createElement("div");
      div.className = "cs-md-math-block";
      div.textContent = expr;
      container.appendChild(div);
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const h = doc.createElement(`h${heading[1].length}`);
      appendInlineDom(doc, h, heading[2]);
      container.appendChild(h);
      i += 1;
      continue;
    }
    if (/^\s*>\s?/.test(line)) {
      const bq = doc.createElement("blockquote");
      let first = true;
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        if (!first) bq.appendChild(doc.createElement("br"));
        first = false;
        appendInlineDom(doc, bq, lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      container.appendChild(bq);
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const parseRow = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const table = doc.createElement("table");
      const thead = doc.createElement("thead");
      const htr = doc.createElement("tr");
      for (const h of headers) {
        const th = doc.createElement("th");
        appendInlineDom(doc, th, h);
        htr.appendChild(th);
      }
      thead.appendChild(htr);
      const tbody = doc.createElement("tbody");
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        const tr = doc.createElement("tr");
        for (const c of parseRow(lines[i])) {
          const td = doc.createElement("td");
          appendInlineDom(doc, td, c);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
        i += 1;
      }
      table.append(thead, tbody);
      container.appendChild(table);
      continue;
    }
    if (/^\s*[-*+]\s+/.test(line)) {
      const ul = doc.createElement("ul");
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        const li = doc.createElement("li");
        appendInlineDom(doc, li, lines[i].replace(/^\s*[-*+]\s+/, ""));
        ul.appendChild(li);
        i += 1;
      }
      container.appendChild(ul);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const ol = doc.createElement("ol");
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const li = doc.createElement("li");
        appendInlineDom(doc, li, lines[i].replace(/^\s*\d+\.\s+/, ""));
        ol.appendChild(li);
        i += 1;
      }
      container.appendChild(ol);
      continue;
    }
    if (!line.trim()) {
      i += 1;
      continue;
    }
    const p = doc.createElement("p");
    appendInlineDom(doc, p, line);
    container.appendChild(p);
    i += 1;
  }
}

function createChatUxEngine(opts) {
  const { doc, hostType, overlayRoot, getSettings, getLocale, getComposer } = opts;
  const ac = new AbortController();
  const { signal } = ac;
  const caretMeasurer = createCaretMeasurer(doc);
  let wasRunning = false;
  let isCurrentlyRunning = false;
  let lastRevealScanAt = 0;
  let knownUserTurnCount = 0;
  let lastDraftText = "";
  let typingTimer = null;
  let caretRaf = null;
  let highlightSupported = typeof CSS !== "undefined" && typeof CSS.highlights !== "undefined" && typeof Highlight !== "undefined";
  const textLenCache = new WeakMap();
  const observedSkipRows = new WeakSet();
  const activeFades = [];
  let fadeRaf = null;

  // Offscreen row-skip via IntersectionObserver + ResizeObserver (zero polling reflow)
  const skipResizeObserver = typeof ResizeObserver === "function"
    ? new ResizeObserver((entries) => {
        for (const entry of entries) {
          const h = entry.contentRect?.height || 0;
          if (h > 20) entry.target.style.setProperty("--cs-row-h", `${Math.round(h)}px`);
        }
      })
    : null;

  const skipIntersectObserver = typeof IntersectionObserver === "function"
    ? new IntersectionObserver(
        (entries) => {
          const s = getSettings();
          for (const entry of entries) {
            if (!s.rowSkip || entry.isIntersecting) {
              entry.target.removeAttribute("data-cs-skip-row");
            } else if (entry.target.style.getPropertyValue("--cs-row-h")) {
              // Only skip rows whose real height has already been measured, preventing scroll-anchor upward jumps
              entry.target.setAttribute("data-cs-skip-row", "true");
            }
          }
        },
        { rootMargin: "100% 0px 100% 0px" }
      )
    : null;

  // Smooth caret element
  const caretEl = doc.createElement("div");
  caretEl.className = "cs-smooth-caret";
  overlayRoot.appendChild(caretEl);

  // Composer live Markdown preview floating card
  const mdPreview = doc.createElement("div");
  mdPreview.className = "cs-md-preview";
  const mdPreviewHd = doc.createElement("div");
  mdPreviewHd.className = "cs-md-preview-hd";
  const mdPreviewBody = doc.createElement("div");
  mdPreview.append(mdPreviewHd, mdPreviewBody);
  overlayRoot.appendChild(mdPreview);

  function syncHtmlFlags() {
    const s = getSettings();
    const root = doc.documentElement;
    if (!root) return;
    root.setAttribute("data-cs-reasoning", s.reasoningDisplay || "stepped");
    root.setAttribute("data-cs-process-rows", s.processRows || "flat");
    root.setAttribute("data-cs-row-skip", s.rowSkip ? "true" : "false");
    root.setAttribute("data-cs-sodium", s.sodiumMode ? "true" : "false");
  }

  // 1. Streaming Reveal via CSS Custom Highlight API
  function pumpFades() {
    fadeRaf = null;
    if (!highlightSupported) return;
    const now = performance.now();
    const buckets = [[], [], []];
    for (let i = activeFades.length - 1; i >= 0; i -= 1) {
      const f = activeFades[i];
      const elapsed = now - f.start;
      if (elapsed >= 320 || !f.node.isConnected) {
        activeFades.splice(i, 1);
        continue;
      }
      const bucketIdx = elapsed < 100 ? 0 : elapsed < 210 ? 1 : 2;
      try {
        const range = doc.createRange();
        const maxLen = f.node.nodeValue ? f.node.nodeValue.length : 0;
        const start = Math.min(f.from, maxLen);
        const end = Math.min(f.to, maxLen);
        if (end > start) {
          range.setStart(f.node, start);
          range.setEnd(f.node, end);
          buckets[bucketIdx].push(range);
        }
      } catch {
        activeFades.splice(i, 1);
      }
    }
    for (let b = 0; b < 3; b += 1) {
      const key = `cs-stream-fade-${b}`;
      if (buckets[b].length > 0) CSS.highlights.set(key, new Highlight(...buckets[b]));
      else CSS.highlights.delete(key);
    }
    if (activeFades.length > 0) {
      fadeRaf = requestAnimationFrame(pumpFades);
    }
  }

  function scanStreamingReveal() {
    const s = getSettings();
    if (!s.chatReveal || s.reduceMotion || !highlightSupported) return;
    const nowMs = performance.now();
    if (nowMs - lastRevealScanAt < 80) return;
    lastRevealScanAt = nowMs;
    const assistantNodes = doc.querySelectorAll(
      hostType === "desktop"
        ? '[data-message-author-role="assistant"]'
        : '[data-chat-turn][data-chat-flow-kind="assistant"], [data-chat-turn][data-chat-flow-kind="response"]'
    );
    const latest = assistantNodes[assistantNodes.length - 1];
    if (!latest) return;
    const walker = doc.createTreeWalker(latest, NodeFilter.SHOW_TEXT);
    let node;
    const now = performance.now();
    let added = false;
    while ((node = walker.nextNode())) {
      const len = node.nodeValue ? node.nodeValue.length : 0;
      if (len === 0) continue;
      const prev = textLenCache.get(node);
      if (prev !== undefined && len > prev) {
        activeFades.push({ node, from: prev, to: len, start: now });
        added = true;
      }
      textLenCache.set(node, len);
    }
    if (added && fadeRaf === null) {
      fadeRaf = requestAnimationFrame(pumpFades);
    }
  }

  // 3. Reasoning / Process rows / File rows merge / Row-skip
  function scanChatStructure(isRunning) {
    const s = getSettings();
    const userSel = hostType === "desktop"
      ? '[data-message-author-role="user"]'
      : '[data-chat-turn][data-chat-flow-kind="user"], [data-chat-turn][data-chat-flow-kind="steering"]';
    const userTurns = doc.querySelectorAll(userSel);

    if (userTurns.length > knownUserTurnCount && knownUserTurnCount > 0 && s.chatSend === "grow" && !s.reduceMotion) {
      const lastUser = userTurns[userTurns.length - 1];
      if (lastUser && !lastUser.hasAttribute("data-cs-enter")) {
        lastUser.setAttribute("data-cs-enter", "grow");
      }
    }
    knownUserTurnCount = userTurns.length;

    // Answer anchor when generation starts
    if (isRunning && !wasRunning && s.answerAnchor && userTurns.length > 0) {
      const lastUser = userTurns[userTurns.length - 1];
      lastUser?.scrollIntoView({ behavior: s.reduceMotion ? "auto" : "smooth", block: "start" });
    }

    // Tag reasoning blocks for stepped / collapsed modes (AbortSignal-scoped)
    const reasoningNodes = doc.querySelectorAll(
      'details[class*="reason"], details[class*="think"], [data-chat-flow-kind*="reason"], [data-chat-flow-kind*="think"]'
    );
    for (const node of reasoningNodes) {
      if (!node.hasAttribute("data-cs-reasoning-node")) {
        node.setAttribute("data-cs-reasoning-node", "true");
        node.addEventListener("click", () => {
          const cur = node.getAttribute("data-cs-user-expanded") === "true";
          node.setAttribute("data-cs-user-expanded", cur ? "false" : "true");
        }, { signal });
      }
      if (s.reasoningDisplay === "collapsed" && node.tagName === "DETAILS" && node.open && node.getAttribute("data-cs-user-expanded") !== "true") {
        node.open = false;
      }
    }

    // Tag process groups / rows & merge consecutive file tool rows
    if (!s.chatFilesMerge) {
      for (const b of doc.querySelectorAll(".cs-file-merge-badge")) b.remove();
      for (const el of doc.querySelectorAll("[data-cs-file-hidden]")) el.removeAttribute("data-cs-file-hidden");
    }
    const toolRows = [...doc.querySelectorAll('[data-chat-flow-kind*="tool"], [data-tool-call], [class*="toolCall"]')];
    let fileRun = [];
    const flushFileRun = () => {
      if (fileRun.length >= 3 && s.chatFilesMerge) {
        const first = fileRun[0];
        if (!first.previousElementSibling?.classList?.contains("cs-file-merge-badge")) {
          const isZh = getLocale().toLowerCase().startsWith("zh");
          const badge = doc.createElement("button");
          badge.type = "button";
          badge.className = "cs-file-merge-badge";
          badge.textContent = isZh ? `已合并 ${fileRun.length} 条文件操作（点击展开）` : `Merged ${fileRun.length} file operations (click to expand)`;
          const group = [...fileRun];
          let expanded = false;
          for (const item of group) item.setAttribute("data-cs-file-hidden", "true");
          badge.addEventListener("click", () => {
            expanded = !expanded;
            for (const item of group) {
              if (expanded) item.removeAttribute("data-cs-file-hidden");
              else item.setAttribute("data-cs-file-hidden", "true");
            }
            badge.textContent = expanded
              ? (isZh ? `收起 ${group.length} 条文件操作` : `Collapse ${group.length} file operations`)
              : (isZh ? `已合并 ${group.length} 条文件操作（点击展开）` : `Merged ${group.length} file operations (click to expand)`);
          });
          first.parentElement?.insertBefore(badge, first);
        }
      }
      fileRun = [];
    };

    for (const row of toolRows) {
      if (row.getAttribute("data-cs-process-row") !== "true") {
        row.setAttribute("data-cs-process-row", "true");
      }
      if (row.parentElement && row.parentElement.getAttribute("data-cs-process-group") !== "true") {
        row.parentElement.setAttribute("data-cs-process-group", "true");
      }
      const txt = (row.textContent || "").toLowerCase();
      const isFileOp = /(?:\b(?:read|write|edit|grep|glob|search|view|file)\b|读取|编辑|搜索)/.test(txt);
      if (isFileOp && (fileRun.length === 0 || fileRun[fileRun.length - 1].nextElementSibling === row)) {
        fileRun.push(row);
      } else {
        flushFileRun();
        if (isFileOp) fileRun.push(row);
      }
    }
    flushFileRun();

    // Register turns with IntersectionObserver + ResizeObserver for offscreen row-skip
    if (s.rowSkip && skipIntersectObserver) {
      const allTurns = doc.querySelectorAll('[data-chat-turn], [data-message-author-role]');
      for (let i = 0; i < allTurns.length - 4; i += 1) {
        const el = allTurns[i];
        if (!observedSkipRows.has(el)) {
          observedSkipRows.add(el);
          skipIntersectObserver.observe(el);
          skipResizeObserver?.observe(el);
        }
      }
    } else if (!s.rowSkip) {
      for (const el of doc.querySelectorAll("[data-cs-skip-row]")) el.removeAttribute("data-cs-skip-row");
    }
  }

  // 3b. CommonMark CJK punctuation **bold** fallback fixer (e.g. **样本：**46)
  // Runs only when not actively streaming so React reconciliation is never disturbed.
  let lastBoldFixAt = 0;
  function fixResidualCjkBold(isRunning) {
    if (isRunning) return;
    const now = Date.now();
    if (now - lastBoldFixAt < 450) return;
    lastBoldFixAt = now;

    const turns = doc.querySelectorAll(
      '[data-chat-turn]:not([data-chat-flow-kind="user"]), [data-message-author-role="assistant"]'
    );
    const SKIP_SEL = 'code, pre, textarea, input, script, style, kbd, samp, [contenteditable="true"], .cs-overlay-layer';
    const BOLD_RE = /\*\*([^\s*\n][^*\n]*?)\*\*/g;

    for (const turn of turns) {
      if (!turn.textContent || !turn.textContent.includes("**")) continue;
      const walker = doc.createTreeWalker(turn, NodeFilter.SHOW_TEXT);
      const targets = [];
      let tn;
      while ((tn = walker.nextNode())) {
        const v = tn.nodeValue;
        if (!v || !v.includes("**")) continue;
        const p = tn.parentElement;
        if (!p || p.closest(SKIP_SEL)) continue;
        BOLD_RE.lastIndex = 0;
        if (BOLD_RE.test(v)) targets.push(tn);
      }
      for (const node of targets) {
        const text = node.nodeValue || "";
        const frag = doc.createDocumentFragment();
        let lastIdx = 0;
        BOLD_RE.lastIndex = 0;
        let m;
        while ((m = BOLD_RE.exec(text)) !== null) {
          if (m.index > lastIdx) {
            frag.appendChild(doc.createTextNode(text.slice(lastIdx, m.index)));
          }
          const strong = doc.createElement("strong");
          strong.className = "cs-cjk-bold-fix";
          strong.textContent = m[1];
          frag.appendChild(strong);
          lastIdx = m.index + m[0].length;
        }
        if (lastIdx < text.length) {
          frag.appendChild(doc.createTextNode(text.slice(lastIdx)));
        }
        node.parentNode?.replaceChild(frag, node);
      }
    }
  }

  // 4. Waiting indicator removed (CodexHost provides native status)
  function syncWaitPill() {}

  // 5. Smooth Caret (strictly guarded against jumps during streaming/scroll) & Composer Markdown Preview
  function updateCaretAndPreview(activeEl) {
    const s = getSettings();
    const isFocused = activeEl instanceof Element && activeEl === doc.activeElement;
    const isComposerField =
      isFocused &&
      activeEl.matches("textarea, [contenteditable='true']") &&
      Boolean(activeEl.closest("[data-codex-composer], [data-codex-composer-root], [data-composer-card], [data-composer-input]"));

    if (!isComposerField) {
      caretEl.setAttribute("data-visible", "false");
      mdPreview.setAttribute("data-visible", "false");
      return;
    }

    const text = activeEl.tagName === "TEXTAREA" ? activeEl.value : (activeEl.textContent || "");
    lastDraftText = text;

    // Never show floating smooth caret while assistant is actively streaming or when selection is non-collapsed
    const isCollapsed = activeEl.tagName === "TEXTAREA"
      ? activeEl.selectionStart === activeEl.selectionEnd
      : Boolean(window.getSelection?.()?.isCollapsed);

    if (s.caretMotion === "typing" && !s.reduceMotion && !isCurrentlyRunning && isCollapsed) {
      const pos = caretMeasurer.measure(activeEl);
      if (pos && pos.x > 0 && pos.y > 0) {
        caretEl.style.setProperty("--cs-cx", `${Math.round(pos.x)}px`);
        caretEl.style.setProperty("--cs-cy", `${Math.round(pos.y)}px`);
        caretEl.style.height = `${Math.round(pos.h)}px`;
        caretEl.setAttribute("data-visible", "true");
        caretEl.setAttribute("data-typing", "true");
        clearTimeout(typingTimer);
        typingTimer = setTimeout(() => caretEl.setAttribute("data-typing", "false"), 380);
      } else {
        caretEl.setAttribute("data-visible", "false");
      }
    } else {
      caretEl.setAttribute("data-visible", "false");
    }

    if (s.composerMarkdown && hasRichMarkdownSyntax(text)) {
      const comp = getComposer();
      if (comp && comp.rect.width > 220) {
        const isZh = getLocale().toLowerCase().startsWith("zh");
        mdPreviewHd.textContent = isZh ? "Markdown / 公式实时预览" : "Live Markdown & Math Preview";
        renderSafeMarkdownToDom(doc, mdPreviewBody, text);
        const w = Math.min(comp.rect.width, window.innerWidth - 24);
        mdPreview.style.width = `${Math.round(w)}px`;
        mdPreview.style.left = `${Math.max(12, Math.round(comp.rect.left))}px`;
        mdPreview.setAttribute("data-visible", "true");
        const measuredH = Math.min(188, mdPreview.offsetHeight || 120);
        mdPreview.style.top = `${Math.max(12, Math.round(comp.rect.top - measuredH - 10))}px`;
      } else {
        mdPreview.setAttribute("data-visible", "false");
      }
    } else {
      mdPreview.setAttribute("data-visible", "false");
    }
  }

  function scheduleCaretUpdate(target) {
    if (caretRaf !== null) return;
    caretRaf = requestAnimationFrame(() => {
      caretRaf = null;
      updateCaretAndPreview(target instanceof Element ? target : doc.activeElement);
    });
  }

  const onInputOrSelect = (ev) => {
    scheduleCaretUpdate(ev.target);
  };

  const onKeyDown = (ev) => {
    if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing && lastDraftText.trim()) {
      const target = ev.target instanceof Element ? ev.target : null;
      if (target && target.closest("[data-codex-composer], [data-composer-card], [data-composer-input]")) {
        lastDraftText = "";
        caretEl.setAttribute("data-visible", "false");
        mdPreview.setAttribute("data-visible", "false");
      }
    }
    scheduleCaretUpdate(doc.activeElement);
  };

  const onBlurOrScroll = () => {
    caretEl.setAttribute("data-visible", "false");
    mdPreview.setAttribute("data-visible", "false");
  };

  doc.addEventListener("input", onInputOrSelect, { capture: true, signal });
  doc.addEventListener("keyup", onInputOrSelect, { capture: true, signal });
  doc.addEventListener("click", onInputOrSelect, { capture: true, signal });
  doc.addEventListener("keydown", onKeyDown, { capture: true, signal });
  doc.addEventListener("blur", onBlurOrScroll, { capture: true, signal });
  doc.addEventListener("scroll", () => caretEl.setAttribute("data-visible", "false"), { capture: true, passive: true, signal });
  syncHtmlFlags();

  return {
    update() {
      syncHtmlFlags();
      scheduleCaretUpdate(doc.activeElement);
    },
    tick(state) {
      const isRunning = Boolean(state?.running);
      isCurrentlyRunning = isRunning;
      if (isRunning) caretEl.setAttribute("data-visible", "false");
      syncHtmlFlags();
      scanChatStructure(isRunning);
      fixResidualCjkBold(isRunning);
      if (isRunning) scanStreamingReveal();
      wasRunning = isRunning;
    },
    destroy() {
      ac.abort();
      caretMeasurer.destroy();
      skipIntersectObserver?.disconnect();
      skipResizeObserver?.disconnect();
      clearTimeout(typingTimer);
      if (caretRaf !== null) cancelAnimationFrame(caretRaf);
      if (fadeRaf !== null) cancelAnimationFrame(fadeRaf);
      if (highlightSupported) {
        CSS.highlights.delete("cs-stream-fade-0");
        CSS.highlights.delete("cs-stream-fade-1");
        CSS.highlights.delete("cs-stream-fade-2");
      }
      const root = doc.documentElement;
      if (root) {
        root.removeAttribute("data-cs-reasoning");
        root.removeAttribute("data-cs-process-rows");
        root.removeAttribute("data-cs-row-skip");
        root.removeAttribute("data-cs-sodium");
      }
      for (const b of doc.querySelectorAll(".cs-file-merge-badge")) b.remove();
      for (const el of doc.querySelectorAll("[data-cs-file-hidden]")) el.removeAttribute("data-cs-file-hidden");
      for (const el of doc.querySelectorAll("[data-cs-skip-row]")) el.removeAttribute("data-cs-skip-row");
      for (const el of doc.querySelectorAll("[data-cs-process-row]")) el.removeAttribute("data-cs-process-row");
      for (const el of doc.querySelectorAll("[data-cs-process-group]")) el.removeAttribute("data-cs-process-group");
      for (const el of doc.querySelectorAll("[data-cs-reasoning-node]")) {
        el.removeAttribute("data-cs-reasoning-node");
        el.removeAttribute("data-cs-user-expanded");
      }
      caretEl.remove();
      mdPreview.remove();
    },
  };
}

// --- shared/effects.mjs ---
// Home glyph ripple background, background system notifications, Claude account-hold easter egg,
// custom brand lockup, sidebar hover-peek, ongoing indicators, width-handle dwell & auto-popover.
// Zero runtime dependencies; Desktop & Web dual-host safe.

const CLAUDE_MARK_PATH = "m 105.01,322.07 29.14,-16.35 0.49,-1.42 -0.49,-0.79 h -1.42 l -4.87,-0.3 -16.65,-0.45 -14.44,-0.6 -13.99,-0.75 -3.52,-0.75 -3.3,-4.35 0.34,-2.17 2.96,-1.99 4.24,0.37 9.37,0.64 14.06,0.97 10.2,0.6 15.11,1.57 h 2.4 l 0.34,-0.97 -0.82,-0.6 -0.64,-0.6 -14.55,-9.86 -15.75,-10.42 -8.25,-6 -4.46,-3.04 -2.25,-2.85 -0.97,-6.22 4.05,-4.46 5.44,0.37 1.39,0.37 5.51,4.24 11.77,9.11 15.37,11.32 2.25,1.87 0.9,-0.64 0.11,-0.45 -1.01,-1.69 -8.36,-15.11 -8.92,-15.37 -3.97,-6.37 -1.05,-3.82 c -0.37,-1.57 -0.64,-2.89 -0.64,-4.5 l 4.61,-6.26 2.55,-0.82 6.15,0.82 2.59,2.25 3.82,8.74 6.19,13.76 9.6,18.71 2.81,5.55 1.5,5.14 0.56,1.57 h 0.97 v -0.9 l 0.79,-10.54 1.46,-12.94 1.42,-16.65 0.49,-4.69 2.32,-5.62 4.61,-3.04 3.6,1.72 2.96,4.24 -0.41,2.74 -1.76,11.44 -3.45,17.92 -2.25,12 h 1.31 l 1.5,-1.5 6.07,-8.06 10.2,-12.75 4.5,-5.06 5.25,-5.59 3.37,-2.66 h 6.37 l 4.69,6.97 -2.1,7.2 -6.56,8.32 -5.44,7.05 -7.8,10.5 -4.87,8.4 0.45,0.67 1.16,-0.11 17.62,-3.75 9.52,-1.72 11.36,-1.95 5.14,2.4 0.56,2.44 -2.02,4.99 -12.15,3 -14.25,2.85 -21.22,5.02 -0.26,0.19 0.3,0.37 9.56,0.9 4.09,0.22 h 10.01 l 18.64,1.39 4.87,3.22 2.92,3.94 -0.49,3 -7.5,3.82 -10.12,-2.4 -23.62,-5.62 -8.1,-2.02 h -1.12 v 0.67 l 6.75,6.6 12.37,11.17 15.49,14.4 0.79,3.56 -1.99,2.81 -2.1,-0.3 -13.61,-10.24 -5.25,-4.61 -11.89,-10.01 h -0.79 v 1.05 l 2.74,4.01 14.47,21.75 0.75,6.67 -1.05,2.17 -3.75,1.31 -4.12,-0.75 -8.47,-11.89 -8.74,-13.39 -7.05,-12 -0.86,0.49 -4.16,44.81 -1.95,2.29 -4.5,1.72 -3.75,-2.85 -1.99,-4.61 1.99,-9.11 2.4,-11.89 1.95,-9.45 1.76,-11.74 1.05,-3.9 -0.07,-0.26 -0.86,0.11 -8.85,12.15 -13.46,18.19 -10.65,11.4 -2.55,1.01 -4.42,-2.29 0.41,-4.09 2.47,-3.64 14.74,-18.75 8.89,-11.62 5.74,-6.71 -0.04,-0.97 h -0.34 l -39.15,25.42 -6.97,0.9 -3,-2.81 0.37,-4.61 1.42,-1.5 11.77,-8.1 -0.04,0.04 z";

const CLAUDE_WORD_PATH = "m 317.73,349.33 c -18.82,0 -31.69,-10.5 -37.76,-26.66 -3.17,-8.42 -4.74,-17.36 -4.61,-26.36 0,-27.11 12.15,-45.94 39,-45.94 18.04,0 29.17,7.87 35.51,26.66 h 7.72 l -1.05,-25.91 c -10.8,-6.97 -24.3,-10.5 -40.72,-10.5 -23.14,0 -42.82,10.35 -53.77,29.02 -5.66,9.86 -8.53,21.07 -8.32,32.44 0,20.74 9.79,39.11 28.16,49.31 10.06,5.37 21.34,8.04 32.74,7.72 17.92,0 32.14,-3.41 44.74,-9.37 l 3.26,-28.57 h -7.87 c -4.72,13.05 -10.35,20.89 -19.69,25.05 -4.57,2.06 -10.35,3.11 -17.32,3.11 z m 81.18,-98.96 0.75,-12.75 h -5.32 l -23.7,7.12 v 3.86 l 10.5,4.87 v 89.17 c 0,6.07 -3.11,7.42 -11.25,8.44 v 6.52 h 40.31 v -6.52 c -8.17,-1.01 -11.25,-2.36 -11.25,-8.44 V 250.4 l -0.04,-0.04 z m 160.31,108.75 h 3.11 l 27.26,-5.17 v -6.67 l -3.82,-0.3 c -6.37,-0.6 -8.02,-1.91 -8.02,-7.12 v -47.55 l 0.75,-15.26 h -4.31 l -25.76,3.71 v 6.52 l 2.51,0.45 c 6.97,1.01 9.04,2.96 9.04,7.84 v 42.37 c -6.67,5.17 -13.05,8.44 -20.62,8.44 -8.4,0 -13.61,-4.27 -13.61,-14.25 v -39.79 l 0.75,-15.26 h -4.42 l -25.8,3.71 v 6.52 l 2.66,0.45 c 6.97,1.01 9.04,2.96 9.04,7.84 v 39.11 c 0,16.57 9.37,24.45 24.3,24.45 11.4,0 20.74,-6.07 27.75,-14.51 l -0.75,14.51 -0.04,-0.04 z M 484.3,306.36 c 0,-21.19 -11.25,-29.32 -31.57,-29.32 -17.92,0 -30.94,7.42 -30.94,19.72 0,3.67 1.31,6.49 3.97,8.44 l 13.65,-1.8 c -0.6,-4.12 -0.9,-6.64 -0.9,-7.69 0,-6.97 3.71,-10.5 11.25,-10.5 11.14,0 16.76,7.84 16.76,20.44 v 4.12 l -28.12,8.44 c -9.37,2.55 -14.7,4.76 -18.26,9.94 -1.89,3.17 -2.8,6.82 -2.62,10.5 0,12 8.25,20.47 22.35,20.47 10.2,0 19.24,-4.61 27.11,-13.35 2.81,8.74 7.12,13.35 14.81,13.35 6.22,0 11.85,-2.51 16.87,-7.42 l -1.5,-5.17 c -2.17,0.6 -4.27,0.9 -6.49,0.9 -4.31,0 -6.37,-3.41 -6.37,-10.09 v -30.97 z m -36,40.76 c -7.69,0 -12.45,-4.46 -12.45,-12.3 0,-5.32 2.51,-8.44 7.87,-10.24 l 22.8,-7.24 v 21.9 c -7.27,5.51 -11.55,7.87 -18.22,7.87 z m 237.36,6.82 v -6.67 l -3.86,-0.3 c -6.37,-0.6 -7.99,-1.91 -7.99,-7.12 v -89.47 l 0.75,-12.75 h -5.36 l -23.7,7.12 v 3.86 l 10.5,4.87 v 29.32 c -5.91,-4.05 -12.98,-6.08 -20.14,-5.77 -23.55,0 -41.92,17.92 -41.92,44.74 0,22.09 13.2,37.35 34.95,37.35 11.25,0 21.04,-5.47 27.11,-13.95 l -0.75,13.95 h 3.15 l 27.26,-5.17 v 0 z m -49.35,-68.02 c 11.25,0 19.69,6.52 19.69,18.52 v 33.75 c -5.18,5.16 -12.23,8 -19.54,7.87 -16.12,0 -24.3,-12.75 -24.3,-29.77 0,-19.12 9.34,-30.37 24.15,-30.37 z M 743.3,302.8 c -2.1,-9.9 -8.17,-15.52 -16.61,-15.52 -12.6,0 -21.34,9.49 -21.34,23.1 0,20.14 10.65,33.19 27.86,33.19 11.48,-0.12 22.04,-6.33 27.71,-16.31 l 5.02,1.35 c -2.25,17.47 -18.07,30.52 -37.5,30.52 -22.8,0 -38.51,-16.87 -38.51,-40.87 0,-24 17.06,-41.21 39.86,-41.21 17.02,0 29.02,10.24 32.89,28.01 l -59.4,18.22 v -8.02 l 40.01,-12.41 v -0.04 z";

const BRAND_SVG_NS = "http://www.w3.org/2000/svg";

function createClaudeSvgNode(doc, viewBox, pathD, fill, width, height) {
  const svg = doc.createElementNS(BRAND_SVG_NS, "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.setAttribute("aria-hidden", "true");
  svg.style.display = "block";
  svg.style.flex = "0 0 auto";
  const g = doc.createElementNS(BRAND_SVG_NS, "g");
  g.setAttribute("transform", "translate(-75.96,-223.53)");
  const path = doc.createElementNS(BRAND_SVG_NS, "path");
  path.setAttribute("d", pathD);
  path.setAttribute("fill", fill);
  g.appendChild(path);
  svg.appendChild(g);
  return svg;
}

const EFFECTS_CSS = `
/* 0. In-place Top-Left CodexHost -> Claude Brand Replacement (inline SVG overlay + invisible host) */
[data-cs-brand-host="true"],
[data-cs-brand-host="true"] *,
[data-cs-brand-hide="true"],
[data-cs-brand-hide="true"] * {
  opacity: 0 !important;
  color: transparent !important;
  fill: transparent !important;
  stroke: transparent !important;
}
.cs-claude-brand-overlay {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 15;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  pointer-events: none;
  transform: translate3d(var(--cs-bo-x, 16px), var(--cs-bo-y, 12px), 0);
  white-space: nowrap;
}
.cs-claude-brand-overlay[data-hidden="true"] {
  display: none;
}
.cs-claude-brand-custom-text {
  font-family: "ClaudeStyle Serif", Georgia, "Noto Serif SC", serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
/* 1. Home Glyph Ripple Canvas */
.cs-ripple-canvas {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  transition: opacity 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.cs-ripple-canvas[data-active="true"] {
  opacity: 1;
}

/* 2. Custom Brand Lockup Pill */
.cs-brand-badge {
  position: fixed;
  top: 12px;
  left: 56px;
  z-index: 2147483001;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.18));
  background: color-mix(in srgb, var(--cs-ov-surface, #fff) 78%, transparent);
  backdrop-filter: blur(12px) saturate(1.3);
  -webkit-backdrop-filter: blur(12px) saturate(1.3);
  color: var(--cs-ov-ink, #161616);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.01em;
  pointer-events: none;
}
.cs-brand-badge[data-hidden="true"] {
  display: none;
}
.cs-brand-mark-img {
  width: 18px;
  height: 18px;
  object-fit: contain;
  border-radius: 4px;
}
.cs-brand-mark-masked {
  width: 18px;
  height: 18px;
  display: inline-block;
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
}

/* 3. Sidebar Ongoing Conversation Indicators */
@keyframes cs-ongoing-breathe {
  0%, 100% { opacity: 0.35; transform: scale(0.82); }
  50% { opacity: 1; transform: scale(1.18); }
}
@keyframes cs-ongoing-spin {
  to { transform: rotate(360deg); }
}
@keyframes cs-ongoing-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -100% 0; }
}
html[data-cs-ongoing="breathe"] [data-cs-ongoing-item="true"]::before,
html[data-cs-ongoing="breathe"] [data-cs-ongoing-item="true"]::after {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--cs-ov-muted, #8c887e);
  animation: cs-ongoing-breathe 1.6s ease-in-out infinite;
}
html[data-cs-ongoing="ring"] [data-cs-ongoing-item="true"]::before,
html[data-cs-ongoing="ring"] [data-cs-ongoing-item="true"]::after {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  border: 1.5px solid color-mix(in srgb, var(--cs-ov-accent, #D97757) 26%, transparent);
  border-top-color: var(--cs-ov-accent, #D97757);
  animation: cs-ongoing-spin 0.85s linear infinite;
}
html[data-cs-ongoing-side="left"] [data-cs-ongoing-item="true"]::before {
  content: "";
  display: inline-block;
  flex: 0 0 auto;
  margin-right: 6px;
}
html[data-cs-ongoing-side="right"] [data-cs-ongoing-item="true"]::after {
  content: "";
  display: inline-block;
  flex: 0 0 auto;
  margin-left: auto;
}
html[data-cs-ongoing="shimmer"] [data-cs-ongoing-item="true"] {
  background-image: linear-gradient(
    105deg,
    currentColor 30%,
    var(--cs-ov-accent, #D97757) 50%,
    currentColor 70%
  );
  background-size: 240% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  animation: cs-ongoing-shimmer 2.1s linear infinite;
}

/* 4. Sidebar Peek Edge Sensor */
.cs-peek-zone {
  position: fixed;
  top: 72px;
  left: 0;
  width: 10px;
  height: calc(100vh - 144px);
  z-index: 2147482999;
  pointer-events: auto;
  background: transparent;
}
.cs-peek-zone[data-hidden="true"] {
  display: none;
}
@media (max-width: 768px), (pointer: coarse) {
  .cs-peek-zone {
    display: none !important;
  }
}

/* 5. Width Handle Dwell Highlight */
[data-cs-width-handle="true"] {
  transition: background-color 180ms ease, opacity 180ms ease !important;
}
[data-cs-width-handle="true"]:not([data-cs-dwell="true"]):not(:active) {
  opacity: 0.15;
}
[data-cs-width-handle="true"][data-cs-dwell="true"],
[data-cs-width-handle="true"]:active {
  opacity: 1;
  background-color: var(--cs-ov-accent, #D97757) !important;
}

/* 6. Account-Hold Easter Egg Overlay (Claude Ban Screen) */
.cs-ban-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2147483640;
  background: var(--cs-ban-bg, #F9F8F4);
  color: var(--cs-ban-ink, #161616);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  overflow-y: auto;
  pointer-events: auto;
  font-family: "ClaudeStyle Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
.cs-ban-topbar {
  position: fixed;
  top: 18px;
  right: 22px;
  display: flex;
  gap: 8px;
}
.cs-ban-card {
  max-width: 560px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.cs-ban-title {
  margin: 0;
  font-family: "ClaudeStyle Serif", Georgia, "Noto Serif SC", serif;
  font-size: 30px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.cs-ban-lead {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  opacity: 0.85;
}
.cs-ban-steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid rgba(128, 128, 128, 0.22);
  background: rgba(128, 128, 128, 0.06);
}
.cs-ban-step {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-size: 13px;
  line-height: 1.5;
}
.cs-ban-num {
  width: 20px;
  height: 20px;
  border-radius: 999px;
  background: var(--cs-ov-accent, #D97757);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  margin-top: 1px;
}
.cs-ban-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
}
.cs-ban-btn {
  border: 1px solid rgba(128, 128, 128, 0.28);
  background: transparent;
  color: inherit;
  border-radius: 9px;
  padding: 8px 15px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.cs-ban-btn-primary {
  background: var(--cs-ov-accent, #D97757);
  border-color: transparent;
  color: #fff;
}
.cs-ban-toast {
  font-size: 12px;
  opacity: 0.72;
  min-height: 18px;
}
`;

async function requestNotificationPermission() {
  if (typeof window === "undefined" || typeof Notification === "undefined") return "unsupported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  try {
    return await Notification.requestPermission();
  } catch {
    return "denied";
  }
}

function sendSystemNotification({ title, body, enabled }) {
  if (!enabled || typeof window === "undefined" || typeof Notification === "undefined") return false;
  if (typeof document !== "undefined" && !document.hidden) return false;
  if (Notification.permission !== "granted") return false;
  try {
    const n = new Notification(title, { body, silent: false });
    n.onclick = () => {
      try {
        window.focus();
      } catch {
        // Ignore focus restriction
      }
      n.close();
    };
    return true;
  } catch {
    return false;
  }
}

function openBanScreen({ doc, locale = "en", dark = false, accent = "#D97757", onClose } = {}) {
  const targetDoc = doc || (typeof document !== "undefined" ? document : null);
  if (!targetDoc || !targetDoc.body) return () => {};
  const existing = targetDoc.querySelector(".cs-ban-backdrop");
  if (existing) existing.remove();

  const isZh = locale === "zh" || String(locale).toLowerCase().startsWith("zh");
  const nowStr = new Date().toLocaleString(isZh ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const backdrop = targetDoc.createElement("div");
  backdrop.className = "cs-ban-backdrop";
  backdrop.style.setProperty("--cs-ban-bg", dark ? "#191919" : "#FAF9F5");
  backdrop.style.setProperty("--cs-ban-ink", dark ? "#F7F6F2" : "#161616");
  backdrop.style.setProperty("--cs-ov-accent", accent);

  const topbar = targetDoc.createElement("div");
  topbar.className = "cs-ban-topbar";
  const signOutBtn = targetDoc.createElement("button");
  signOutBtn.type = "button";
  signOutBtn.className = "cs-ban-btn";
  signOutBtn.textContent = isZh ? "退出登录 (ESC 关闭彩蛋)" : "Sign out (ESC to close)";
  topbar.appendChild(signOutBtn);

  const card = targetDoc.createElement("div");
  card.className = "cs-ban-card";

  const h1 = targetDoc.createElement("h1");
  h1.className = "cs-ban-title";
  h1.textContent = isZh ? "你的账户已被暂停" : "Your account is on hold";

  const lead = targetDoc.createElement("p");
  lead.className = "cs-ban-lead";
  lead.textContent = isZh
    ? `由于检测到异常活动，我们已于 ${nowStr} 暂停你的账户。你的对话与数据都还在。`
    : `We put your account on hold on ${nowStr} because of unusual activity. Your chats and data are safe.`;

  const steps = targetDoc.createElement("div");
  steps.className = "cs-ban-steps";
  const stepList = isZh
    ? [
        ["提交复核申请", "告诉我们当时发生了什么。"],
        ["我们会复核你的账户", "团队成员会把你的申请与账户活动放在一起复核。"],
        ["我们会把结果邮件给你", "复核大约需要 10 天。"],
      ]
    : [
        ["Request a review", "Tell us more about what happened."],
        ["We’ll review your account", "A team member will review your request and account activity together."],
        ["We’ll email you the outcome", "Reviews take about 10 days."],
      ];
  stepList.forEach(([title, desc], idx) => {
    const row = targetDoc.createElement("div");
    row.className = "cs-ban-step";
    const num = targetDoc.createElement("span");
    num.className = "cs-ban-num";
    num.textContent = String(idx + 1);
    const body = targetDoc.createElement("div");
    const strong = targetDoc.createElement("strong");
    strong.textContent = title;
    const br = targetDoc.createElement("br");
    const sub = targetDoc.createElement("span");
    sub.style.opacity = "0.78";
    sub.textContent = desc;
    body.append(strong, br, sub);
    row.append(num, body);
    steps.appendChild(row);
  });

  const toast = targetDoc.createElement("div");
  toast.className = "cs-ban-toast";

  const actions = targetDoc.createElement("div");
  actions.className = "cs-ban-actions";
  const reviewBtn = targetDoc.createElement("button");
  reviewBtn.type = "button";
  reviewBtn.className = "cs-ban-btn cs-ban-btn-primary";
  reviewBtn.textContent = isZh ? "申请复核" : "Request a review";
  reviewBtn.addEventListener("click", () => {
    toast.textContent = isZh ? "哈哈，这只是 Claude Style 封号彩蛋页面 — 你的账号完全安全！" : "Just an easter egg from Claude Style — your account is completely safe!";
  });

  const exportBtn = targetDoc.createElement("button");
  exportBtn.type = "button";
  exportBtn.className = "cs-ban-btn";
  exportBtn.textContent = isZh ? "导出你的数据" : "Export your data";
  exportBtn.addEventListener("click", () => {
    toast.textContent = isZh ? "彩蛋提示：按 ESC 或右上角按钮即可返回正常工作区。" : "Tip: Press ESC or the top-right button to return to your workspace.";
  });

  actions.append(reviewBtn, exportBtn);
  card.append(h1, lead, steps, actions, toast);
  backdrop.append(topbar, card);
  targetDoc.body.appendChild(backdrop);

  const close = () => {
    targetDoc.removeEventListener("keydown", onKey, true);
    backdrop.remove();
    if (typeof onClose === "function") onClose();
  };
  const onKey = (ev) => {
    if (ev.key === "Escape") {
      ev.preventDefault();
      close();
    }
  };
  signOutBtn.addEventListener("click", close);
  targetDoc.addEventListener("keydown", onKey, true);
  return close;
}

function createEffectsEngine(opts) {
  const { doc, overlayRoot, getSettings, getPalette, isDark, getLocale, isEmptyHome, isBlocked } = opts;

  const ac = new AbortController();
  const { signal } = ac;

  // 1. Home Glyph Ripple Canvas
  const canvas = doc.createElement("canvas");
  canvas.className = "cs-ripple-canvas";
  overlayRoot.appendChild(canvas);
  const ctx = canvas.getContext ? canvas.getContext("2d") : null;
  const ripples = [];
  const glyphs = "0123456789ABCDEFclaude*+·";
  let rippleRaf = null;
  let lastRippleMove = 0;
  let rippleListenersAttached = false;

  function resizeCanvas() {
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth || 1024;
    const h = window.innerHeight || 768;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function shouldRunRipple() {
    const s = getSettings();
    return Boolean(s.homeRipple && !s.reduceMotion && !doc.hidden && isEmptyHome());
  }

  function drawRippleFrame(now) {
    rippleRaf = null;
    if (!ctx || !shouldRunRipple()) {
      canvas.setAttribute("data-active", "false");
      return;
    }
    canvas.setAttribute("data-active", "true");
    resizeCanvas();
    const w = window.innerWidth || 1024;
    const h = window.innerHeight || 768;
    ctx.clearRect(0, 0, w, h);

    // Prune expired ripples
    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      if (now - ripples[i].t > 1600) ripples.splice(i, 1);
    }

    const pal = getPalette();
    const dark = isDark();
    const cell = 34;
    const baseAlpha = dark ? 0.045 : 0.055;
    const baseFill = dark ? "#FFFFFF" : "#161616";
    ctx.font = '11px "ClaudeStyle Mono", ui-monospace, Menlo, monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Precompute per-ripple kinematics once per frame
    const activeRipples = ripples.map((r) => {
      const age = (now - r.t) / 1000;
      const radius = age * 260;
      return {
        x: r.x,
        y: r.y,
        radius,
        maxDist: radius + 140,
        decay: Math.max(0, 1 - age / 1.6) * r.strength,
      };
    });

    for (let y = cell / 2; y < h; y += cell) {
      for (let x = cell / 2; x < w; x += cell) {
        let energy = 0;
        for (let i = 0; i < activeRipples.length; i += 1) {
          const r = activeRipples[i];
          const dx = x - r.x;
          const dy = y - r.y;
          if (Math.abs(dx) > r.maxDist || Math.abs(dy) > r.maxDist) continue;
          const dist = Math.hypot(dx, dy);
          const diff = (dist - r.radius) / 42;
          if (diff * diff > 9) continue;
          energy += Math.exp(-(diff * diff)) * r.decay;
        }
        const alpha = Math.min(0.55, baseAlpha + energy * 0.42);
        const idx = Math.abs(Math.floor(x * 7 + y * 13 + energy * 19)) % glyphs.length;
        ctx.fillStyle = energy > 0.14 ? pal.accent : baseFill;
        ctx.globalAlpha = alpha;
        ctx.fillText(glyphs[idx], x, y);
      }
    }
    ctx.globalAlpha = 1;

    if (ripples.length > 0) {
      rippleRaf = requestAnimationFrame(drawRippleFrame);
    }
  }

  function triggerRipple(x, y, strength = 1) {
    if (!shouldRunRipple()) return;
    ripples.push({ x, y, t: performance.now(), strength });
    if (ripples.length > 10) ripples.shift();
    if (rippleRaf === null) rippleRaf = requestAnimationFrame(drawRippleFrame);
  }

  // 2. Inline SVG Brand Overlay (renders real <svg> over top-left CodexHost; 100% CSP & React safe)
  const brandOverlay = doc.createElement("div");
  brandOverlay.className = "cs-claude-brand-overlay";
  brandOverlay.setAttribute("data-hidden", "true");
  (doc.body || overlayRoot).appendChild(brandOverlay);
  let lastBrandSvgSig = "";
  let cachedBrandTargets = [];
  let cachedBrandSiblings = [];
  let lastBrandScanAt = 0;

  // Custom Brand Fallback Pill (only when user set custom brand & no host brand slot found)
  const brandBadge = doc.createElement("div");
  brandBadge.className = "cs-brand-badge";
  brandBadge.setAttribute("data-hidden", "true");
  overlayRoot.appendChild(brandBadge);

  function clearHostBrandMarks() {
    for (const el of doc.querySelectorAll("[data-cs-brand-host]")) {
      el.removeAttribute("data-cs-brand-host");
    }
    for (const el of doc.querySelectorAll("[data-cs-brand-hide]")) {
      el.removeAttribute("data-cs-brand-hide");
    }
    cachedBrandTargets = [];
    cachedBrandSiblings = [];
    brandOverlay.setAttribute("data-hidden", "true");
  }

  function findHostBrandTargets(sidebarEl, sidebarRect) {
    const found = [];
    const hideSiblings = [];
    const seen = new Set();
    if (!doc.body || !sidebarEl || !sidebarRect) return { found, hideSiblings };

    const EXCLUDE_ANCESTOR =
      '.cs-overlay-layer, main, [role="main"], [role="dialog"], [role="tree"], [role="treeitem"], [role="list"], [role="listitem"], [role="option"], [role="menuitem"], [data-row-key], [data-group-room-id], [data-thread-id], [data-thread-row], [data-thread-branch], [data-group-id], [data-chat-turn], [data-message-author-role], input, textarea, [contenteditable="true"], pre, code';

    const isValidBrandRect = (el) => {
      if (!sidebarEl.contains(el)) return false;
      if (el.closest(EXCLUDE_ANCESTOR)) return false;
      if (el.matches('aside, nav, main, [role="dialog"], [role="navigation"], [data-cx-region="sidebar"]')) return false;
      if (el.querySelector('[role="treeitem"], [role="listitem"], [data-chat-turn], [data-thread-id], [data-row-key], [data-group-room-id]')) return false;
      const cs = window.getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return (
        r.width > 0 &&
        r.width <= 260 &&
        r.height > 0 &&
        r.height <= 64 &&
        r.top >= sidebarRect.top - 4 &&
        r.top <= sidebarRect.top + 64 &&
        r.bottom > 0 &&
        r.left >= sidebarRect.left - 4 &&
        r.right <= sidebarRect.right + 4
      );
    };

    const collect = (selector) => {
      for (const el of sidebarEl.querySelectorAll(selector)) {
        if (seen.has(el) || !isValidBrandRect(el)) continue;
        seen.add(el);
        found.push(el);
      }
    };

    // 0. Exact CodexHost official brand markers (ui-brand-official Brand.tsx); a hit ends the scan immediately.
    collect("[data-codexhost-mark], [data-codexhost-wordmark]");
    if (found.length > 0) return { found, hideSiblings };

    // 1. Explicit sidebar brand selectors (scoped strictly to sidebar); a hit ends the scan immediately.
    collect('[data-sidebar-brand], [data-cx-brand], [class*="sidebarBrand" i], [class*="brandLockup" i]');
    if (found.length > 0) return { found, hideSiblings };

    // 2. TreeWalker over text nodes strictly inside sidebar header (never main pane, group names, or thread rows)
    if (found.length === 0) {
      const walker = doc.createTreeWalker(sidebarEl, NodeFilter.SHOW_TEXT);
      let textNode;
      while ((textNode = walker.nextNode())) {
        const raw = (textNode.nodeValue || "").replace(/\s+/g, " ").trim();
        if (!raw || raw.length > 28) continue;
        if (!/^codex\s*host(\s*(web|desktop|app))?$/i.test(raw)) continue;
        const el = textNode.parentElement;
        if (!el || !isValidBrandRect(el)) continue;

        let target = el;
        const parent = el.parentElement;
        if (parent && parent !== sidebarEl && parent !== doc.body && isValidBrandRect(parent)) {
          const pText = (parent.textContent || "").replace(/\s+/g, " ").trim();
          if (parent.childElementCount <= 4 && pText.toLowerCase() === raw.toLowerCase() && parent.querySelector("svg, img")) {
            target = parent;
          } else {
            const prev = el.previousElementSibling;
            if (prev && isValidBrandRect(prev)) {
              const sr = prev.getBoundingClientRect();
              if (sr.width <= 40 && sr.height <= 40 && (prev.matches("svg, img") || prev.querySelector("svg, img"))) {
                hideSiblings.push(prev);
              }
            }
          }
        }
        if (!seen.has(target)) {
          seen.add(target);
          found.push(target);
          break;
        }
      }
    }

    // 3. Fallback: top-left sidebar brand element with aria-label/alt/title = CodexHost
    if (found.length === 0) {
      const labelled = sidebarEl.querySelectorAll('[aria-label*="codexhost" i], [title*="codexhost" i], img[alt*="codexhost" i]');
      for (const el of labelled) {
        if (seen.has(el) || !isValidBrandRect(el)) continue;
        seen.add(el);
        found.push(el);
        break;
      }
    }

    return { found, hideSiblings };
  }

  function syncBrandBadge(_blockedOverride, forceRescan = false) {
    const s = getSettings();
    const pal = getPalette();
    const dark = isDark();
    const wordColor = dark ? pal.dark.text : pal.light.text;
    const markColor = s.brandInk === "text" ? wordColor : (s.brandInk === "accent" ? pal.accent : (pal.baseId === "deepseek" ? pal.accent : "#D97757"));

    let replacedInPlace = false;
    const isMobileViewport = typeof window !== "undefined" && window.innerWidth <= 768;
    const sidebarEl = doc.querySelector('aside[data-cx-region="sidebar"], [data-cx-region="sidebar"], aside, nav[class*="sidebar"], [data-sidebar]');
    const sidebarRect = sidebarEl ? sidebarEl.getBoundingClientRect() : null;
    const sidebarOpen = Boolean(sidebarRect && sidebarRect.width >= 140 && sidebarRect.right >= 120 && sidebarRect.left >= -8);

    // Keep top-left Claude brand active even when Settings opens (brandOverlay sits at z-index: 15 below modal dialogs),
    // and hide cleanly when sidebar collapses or on compact mobile viewports.
    if (s.replaceBrand && s.themePreset !== "off" && !isMobileViewport && sidebarOpen) {
      const now = Date.now();
      let targets = [];
      let hideSiblings = [];

      // Reuse cached targets if still connected & visible inside sidebar header
      if (!forceRescan && cachedBrandTargets.length > 0 && now - lastBrandScanAt <= 1200) {
        const liveTargets = cachedBrandTargets.filter((el) => {
          if (!el.isConnected || !sidebarEl.contains(el)) return false;
          const cs = window.getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return cs.display !== "none" && cs.visibility !== "hidden" && r.width > 0 && r.width <= 260 && r.height > 0 && r.height <= 64 && r.top >= sidebarRect.top - 4 && r.top <= sidebarRect.top + 64 && r.bottom > 0 && r.left >= sidebarRect.left - 4 && r.right <= sidebarRect.right + 4;
        });
        if (liveTargets.length > 0) {
          targets = liveTargets;
          hideSiblings = cachedBrandSiblings.filter((sib) => sib.isConnected && sidebarEl.contains(sib));
        }
      }

      if (targets.length === 0 || forceRescan || now - lastBrandScanAt > 1200) {
        lastBrandScanAt = now;
        const scanned = findHostBrandTargets(sidebarEl, sidebarRect);
        targets = scanned.found;
        hideSiblings = scanned.hideSiblings;
        cachedBrandTargets = targets;
        cachedBrandSiblings = hideSiblings;
      }
      for (const prev of doc.querySelectorAll("[data-cs-brand-host]")) {
        if (!targets.includes(prev)) prev.removeAttribute("data-cs-brand-host");
      }
      for (const prev of doc.querySelectorAll("[data-cs-brand-hide]")) {
        if (!hideSiblings.includes(prev)) prev.removeAttribute("data-cs-brand-hide");
      }
      for (const sib of hideSiblings) {
        sib.setAttribute("data-cs-brand-hide", "true");
      }

      if (targets.length > 0) {
        const anchor = targets[0];
        const ar = anchor.getBoundingClientRect();
        let leftX = ar.left;
        let centerY = ar.top + ar.height / 2;
        if (hideSiblings.length > 0) {
          const sr = hideSiblings[0].getBoundingClientRect();
          if (sr.width > 0 && sr.left < leftX) leftX = sr.left;
        }

        // Hit-test occlusion check: if ANY full-screen view (Files, Plugins, Settings, Modal, Drawer)
        // covers the sidebar brand coordinates, hide brandOverlay immediately so it never bleeds through.
        const probeX = Math.max(4, Math.min(window.innerWidth - 4, Math.round(leftX + 16)));
        const probeY = Math.max(4, Math.min(window.innerHeight - 4, Math.round(centerY)));
        const topAtBrand = typeof doc.elementFromPoint === "function" ? doc.elementFromPoint(probeX, probeY) : null;
        const isOccluded = Boolean(topAtBrand && !sidebarEl.contains(topAtBrand));

        if (isOccluded) {
          brandOverlay.setAttribute("data-hidden", "true");
        } else {
          replacedInPlace = true;
          for (const el of targets) el.setAttribute("data-cs-brand-host", "true");

          const svgSig = `${markColor}|${wordColor}|${s.brandName}|${s.brandMarkDataUrl}`;
          if (svgSig !== lastBrandSvgSig) {
            lastBrandSvgSig = svgSig;
            brandOverlay.replaceChildren();
            if (s.brandMarkDataUrl) {
              const img = doc.createElement("img");
              img.className = "cs-brand-mark-img";
              img.src = s.brandMarkDataUrl;
              img.alt = s.brandName || "Claude";
              brandOverlay.appendChild(img);
            } else {
              brandOverlay.appendChild(createClaudeSvgNode(doc, "0 0 148.09 148.18", CLAUDE_MARK_PATH, markColor, 20, 20));
            }
            if (s.brandName) {
              const txt = doc.createElement("span");
              txt.className = "cs-claude-brand-custom-text";
              txt.style.color = wordColor;
              txt.textContent = s.brandName;
              brandOverlay.appendChild(txt);
            } else {
              brandOverlay.appendChild(createClaudeSvgNode(doc, "177.76 14.09 512.22 121.54", CLAUDE_WORD_PATH, wordColor, 74, 18));
            }
          }

          brandOverlay.setAttribute("data-hidden", "false");
          const ovH = brandOverlay.offsetHeight || 20;
          const bx = `${Math.max(8, Math.round(leftX))}px`;
          const by = `${Math.max(6, Math.round(centerY - ovH / 2))}px`;
          if (brandOverlay.style.getPropertyValue("--cs-bo-x") !== bx) brandOverlay.style.setProperty("--cs-bo-x", bx);
          if (brandOverlay.style.getPropertyValue("--cs-bo-y") !== by) brandOverlay.style.setProperty("--cs-bo-y", by);
        }
      } else {
        brandOverlay.setAttribute("data-hidden", "true");
      }
    } else {
      clearHostBrandMarks();
    }

    // Fallback floating pill only if user set custom brand & host brand wasn't replaced in place
    const blocked = _blockedOverride !== undefined ? Boolean(_blockedOverride) : (typeof isBlocked === "function" && isBlocked());
    if (blocked || replacedInPlace || (!s.brandName && !s.brandMarkDataUrl)) {
      brandBadge.setAttribute("data-hidden", "true");
      return;
    }
    brandBadge.setAttribute("data-hidden", "false");
    brandBadge.replaceChildren();

    if (s.brandMarkDataUrl) {
      if (s.brandInk === "original") {
        const img = doc.createElement("img");
        img.className = "cs-brand-mark-img";
        img.src = s.brandMarkDataUrl;
        img.alt = s.brandName || "Brand";
        brandBadge.appendChild(img);
      } else {
        const mask = doc.createElement("span");
        mask.className = "cs-brand-mark-masked";
        mask.style.webkitMaskImage = `url("${s.brandMarkDataUrl}")`;
        mask.style.maskImage = `url("${s.brandMarkDataUrl}")`;
        mask.style.backgroundColor = s.brandInk === "accent" ? pal.accent : wordColor;
        brandBadge.appendChild(mask);
      }
    }
    if (s.brandName) {
      const span = doc.createElement("span");
      span.textContent = s.brandName;
      brandBadge.appendChild(span);
    }
  }

  // 3. Sidebar Peek Edge Sensor
  const peekZone = doc.createElement("div");
  peekZone.className = "cs-peek-zone";
  peekZone.setAttribute("data-hidden", "true");
  overlayRoot.appendChild(peekZone);
  let peekTimer = null;

  peekZone.addEventListener("mouseenter", () => {
    const s = getSettings();
    if (!s.sidebarPeek) return;
    // Avoid overlapping top-left turn navigator rail
    if (s.navigatorRail && (s.turnNavPosition === "left-top" || s.turnNavPosition === "left-center")) {
      return;
    }
    clearTimeout(peekTimer);
    peekTimer = setTimeout(() => {
      const toggle = doc.querySelector(
        'button[aria-label*="sidebar" i], button[aria-label*="侧栏"], button[data-sidebar-toggle]'
      );
      const sidebar = doc.querySelector('aside, nav[class*="sidebar"], [data-sidebar]');
      if (toggle && (!sidebar || sidebar.getBoundingClientRect().width < 32)) {
        toggle.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
      }
    }, 160);
  });
  peekZone.addEventListener("mouseleave", () => clearTimeout(peekTimer));

  // 4. Ongoing Sidebar Indicator & Width Handle Dwell & Auto-Popover
  const dwellTimers = new WeakMap();
  const hoverPopoverTimers = new WeakMap();
  const pendingTimers = new Set();

  function trackTimeout(fn, delay) {
    const id = setTimeout(() => {
      pendingTimers.delete(id);
      fn();
    }, delay);
    pendingTimers.add(id);
    return id;
  }

  function cancelTrackedTimeout(id) {
    if (!id) return;
    clearTimeout(id);
    pendingTimers.delete(id);
  }

  function syncSidebarAndHandles() {
    const s = getSettings();
    const root = doc.documentElement;
    if (root) {
      root.setAttribute("data-cs-ongoing", s.ongoingIndicator || "breathe");
      root.setAttribute("data-cs-ongoing-side", s.ongoingIndicatorSide || "left");
    }
    // Only arm peek edge sensor when sidebar is actually collapsed so it never intercepts left-edge clicks
    const sidebarEl = doc.querySelector('aside[data-cx-region="sidebar"], [data-cx-region="sidebar"], aside, nav[class*="sidebar"], [data-sidebar]');
    const sidebarExpanded = Boolean(sidebarEl && sidebarEl.getBoundingClientRect().width >= 48);
    peekZone.setAttribute("data-hidden", s.sidebarPeek && !sidebarExpanded ? "false" : "true");

    // Tag ongoing sidebar rows if host marks running state, and clear stale tags
    const runningRows = new Set(
      doc.querySelectorAll(
        '[data-session-running="true"], [data-thread-running="true"], [class*="sidebar"] [data-running="true"]'
      )
    );
    for (const prev of doc.querySelectorAll("[data-cs-ongoing-item]")) {
      if (!runningRows.has(prev)) prev.removeAttribute("data-cs-ongoing-item");
    }
    for (const row of runningRows) {
      if (row.getAttribute("data-cs-ongoing-item") !== "true") {
        row.setAttribute("data-cs-ongoing-item", "true");
      }
    }

    // Width handle dwell guard (AbortSignal-scoped for clean teardown)
    const handles = doc.querySelectorAll('[class*="resize-handle"], [class*="width-handle"], [role="separator"][aria-orientation="vertical"]');
    for (const h of handles) {
      if (h.hasAttribute("data-cs-width-handle")) continue;
      h.setAttribute("data-cs-width-handle", "true");
      h.addEventListener("mouseenter", () => {
        cancelTrackedTimeout(dwellTimers.get(h));
        dwellTimers.set(h, trackTimeout(() => h.setAttribute("data-cs-dwell", "true"), 180));
      }, { signal });
      h.addEventListener("mouseleave", () => {
        cancelTrackedTimeout(dwellTimers.get(h));
        h.removeAttribute("data-cs-dwell");
      }, { signal });
    }
  }

  const onPointerMove = (ev) => {
    const now = performance.now();
    if (now - lastRippleMove > 90) {
      lastRippleMove = now;
      triggerRipple(ev.clientX, ev.clientY, 0.55);
    }
  };
  const onPointerDown = (ev) => {
    triggerRipple(ev.clientX, ev.clientY, 1.25);
  };

  function syncRippleListeners() {
    const want = Boolean(getSettings().homeRipple && !getSettings().reduceMotion);
    if (want && !rippleListenersAttached) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      rippleListenersAttached = true;
    } else if (!want && rippleListenersAttached) {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      rippleListenersAttached = false;
    }
  }

  // Auto-popover on hover (menu/listbox popovers only; never auto-clicks dialogs/settings)
  const onMouseOver = (ev) => {
    const s = getSettings();
    if (s.autoPopover === "off") return;
    const target = ev.target instanceof Element ? ev.target.closest('button[aria-haspopup="menu"], button[aria-haspopup="listbox"], [data-popover-trigger]') : null;
    if (!target || target.getAttribute("aria-expanded") === "true") return;
    const label = `${target.getAttribute("aria-label") || ""} ${target.textContent || ""} ${target.className || ""}`.toLowerCase();
    if (/(setting|extension|plugin|modal|dialog|设置|插件|扩展)/.test(label)) return;
    if (s.autoPopover === "account") {
      if (!/(account|profile|user|账号|账户)/.test(label)) return;
    }
    cancelTrackedTimeout(hoverPopoverTimers.get(target));
    hoverPopoverTimers.set(
      target,
      trackTimeout(() => {
        if (target.isConnected && target.matches(":hover") && target.getAttribute("aria-expanded") !== "true") {
          target.click();
        }
      }, 260)
    );
  };

  const onMouseOut = (ev) => {
    const target = ev.target instanceof Element ? ev.target.closest('button[aria-haspopup="menu"], button[aria-haspopup="listbox"], [data-popover-trigger]') : null;
    if (!target) return;
    if (ev.relatedTarget instanceof Node && target.contains(ev.relatedTarget)) return;
    cancelTrackedTimeout(hoverPopoverTimers.get(target));
  };

  // Shortcut Ctrl+Alt+B / Cmd+Alt+B triggers Ban Screen Easter Egg
  let closeBan = null;
  function showBanScreen(localeOverride) {
    if (closeBan) closeBan();
    const s = getSettings();
    const pal = getPalette();
    closeBan = openBanScreen({
      doc,
      locale: localeOverride || s.banLocale,
      dark: isDark(),
      accent: pal.accent,
      onClose: () => {
        closeBan = null;
      },
    });
  }
  const onKeyDown = (ev) => {
    const s = getSettings();
    if (s.banLocale === "off") return;
    if ((ev.ctrlKey || ev.metaKey) && ev.altKey && ev.key.toLowerCase() === "b") {
      ev.preventDefault();
      showBanScreen(s.banLocale);
    }
  };

  doc.addEventListener("mouseover", onMouseOver, { capture: true, signal });
  doc.addEventListener("mouseout", onMouseOut, { capture: true, signal });
  doc.addEventListener("keydown", onKeyDown, { capture: true, signal });
  syncRippleListeners();

  return {
    update(frame) {
      syncRippleListeners();
      syncBrandBadge(frame?.blocked, true);
      syncSidebarAndHandles();
      if (shouldRunRipple()) {
        if (rippleRaf === null) rippleRaf = requestAnimationFrame(drawRippleFrame);
      } else {
        canvas.setAttribute("data-active", "false");
      }
    },
    tick(frame) {
      syncRippleListeners();
      syncBrandBadge(frame?.blocked, false);
      syncSidebarAndHandles();
      if (shouldRunRipple() && canvas.getAttribute("data-active") !== "true") {
        if (rippleRaf === null) rippleRaf = requestAnimationFrame(drawRippleFrame);
      } else if (!shouldRunRipple() && canvas.getAttribute("data-active") === "true") {
        canvas.setAttribute("data-active", "false");
      }
    },
    triggerBanScreen() {
      const s = getSettings();
      showBanScreen(s.banLocale === "off" ? (getLocale().startsWith("zh") ? "zh" : "en") : s.banLocale);
    },
    destroy() {
      ac.abort();
      for (const id of pendingTimers) clearTimeout(id);
      pendingTimers.clear();
      if (rippleListenersAttached) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerDown);
        rippleListenersAttached = false;
      }
      clearTimeout(peekTimer);
      if (rippleRaf !== null) cancelAnimationFrame(rippleRaf);
      if (closeBan) closeBan();
      const root = doc.documentElement;
      if (root) {
        root.removeAttribute("data-cs-ongoing");
        root.removeAttribute("data-cs-ongoing-side");
      }
      clearHostBrandMarks();
      for (const el of doc.querySelectorAll("[data-cs-ongoing-item]")) el.removeAttribute("data-cs-ongoing-item");
      for (const el of doc.querySelectorAll("[data-cs-width-handle]")) {
        el.removeAttribute("data-cs-width-handle");
        el.removeAttribute("data-cs-dwell");
      }
      canvas.remove();
      brandOverlay.remove();
      brandBadge.remove();
      peekZone.remove();
    },
  };
}

// --- shared/effort-picker.mjs ---
// Native CodexHost model/effort controls, restyled without replacing host behavior.
// The host remains responsible for catalog state, favorites, refresh, selection, and speed modes.

const MODEL_MENU_WORDS = ["model and reasoning effort", "model and thinking", "model and reasoning strength", "模型和推理力度", "模型与推理力度", "模型和推理强度", "模型与推理强度", "模型和思考", "模型与思考", "模型思考强度"];
const SPEED_LABEL = /response speed|speed|响应速度|速度/i;
const SPEED_MENU_WORDS = ["response speed", "speed", "响应速度", "速度"];
const TIER_COLORS = ["#5A9B72", "#C39A42", "#D97757", "#C95461", "#8A63B5"];

const EFFORT_PICKER_CSS = `
[data-cs-model-effort-menu] {
  --cs-picker-accent: var(--dsw-alias-brand-primary, #D97757);
  color: var(--dsw-alias-label-primary, #24231f) !important;
  background: var(--dsw-specific-menu, var(--app-color-background-surface, #fff)) !important;
  border: 1px solid var(--dsw-alias-border-l2, rgba(80,72,60,.16)) !important;
  border-radius: 18px !important;
  box-shadow: 0 18px 48px -16px rgba(20,18,15,.28), 0 3px 12px rgba(20,18,15,.10) !important;
  overflow: hidden;
  color-scheme: light;
  min-width: min(320px, calc(100vw - 16px));
  max-width: calc(100vw - 16px);
  max-height: min(72vh, 620px);
}
[data-cs-speed-menu], [data-cs-picker-speed-control] {
  --cs-picker-accent: var(--dsw-alias-brand-primary, #D97757);
}
body[data-ds-dark-theme] [data-cs-model-effort-menu],
body.ds-dark-theme [data-cs-model-effort-menu] {
  color: var(--dsw-alias-label-primary, #f2f0ec) !important;
  box-shadow: 0 20px 54px -14px rgba(0,0,0,.62), 0 2px 10px rgba(0,0,0,.35) !important;
  color-scheme: dark;
}
[data-cs-model-effort-menu] [role="group"][data-cs-picker-section] {
  padding: 8px !important;
}
[data-cs-model-effort-menu] [data-cs-picker-section="model"] button[role="menuitem"],
[data-cs-model-effort-menu] [data-cs-picker-section="model"] [role="option"] { min-height:36px; }
[data-cs-model-effort-menu] [data-cs-picker-section="model"] [role="search"] { margin:6px 8px; }
[data-cs-model-effort-menu] [data-cs-picker-section="effort"] {
  border-top: 1px solid var(--dsw-alias-border-l1, rgba(100,90,70,.12));
}
[data-cs-model-effort-menu] [role="option"],
[data-cs-model-effort-menu] [role="menuitem"] {
  border-radius: 10px !important;
  transition: background-color 140ms ease, color 140ms ease, transform 140ms ease;
}
[data-cs-model-effort-menu] [role="option"]:hover,
[data-cs-model-effort-menu] [role="menuitem"]:hover {
  background: color-mix(in srgb, var(--cs-picker-accent) 9%, transparent) !important;
}
[data-cs-model-effort-menu] [aria-selected="true"],
[data-cs-model-effort-menu] [aria-checked="true"] {
  color: var(--cs-picker-accent) !important;
}
[data-cs-speed-menu] [aria-checked="true"],
[data-cs-speed-menu] [aria-pressed="true"] {
  color: var(--cs-picker-accent) !important;
  background: color-mix(in srgb, var(--cs-picker-accent) 9%, transparent) !important;
}
[data-cs-speed-shortcuts] { display:flex; gap:6px; margin:4px 12px 8px; }
[data-cs-speed-shortcut] {
  flex:1; min-height:28px; border:1px solid var(--dsw-alias-border-l1, rgba(100,90,70,.14));
  border-radius:9px; background:transparent; color:var(--dsw-alias-label-secondary, #6f6b63);
  font:inherit; font-size:11px; font-weight:600; cursor:pointer;
  transition:background-color 140ms ease, border-color 140ms ease, color 140ms ease;
}
[data-cs-speed-shortcut]:hover, [data-cs-speed-shortcut][aria-pressed="true"] {
  color:var(--cs-picker-accent); border-color:color-mix(in srgb, var(--cs-picker-accent) 42%, transparent);
  background:color-mix(in srgb, var(--cs-picker-accent) 9%, transparent);
}
[data-cs-model-effort-menu] input:not([type="range"]),
[data-cs-model-effort-menu] input[type="search"] {
  min-height: 34px;
  border-radius: 10px !important;
  background: color-mix(in srgb, var(--dsw-specific-menu, #fff) 88%, var(--cs-picker-accent) 12%) !important;
  border-color: var(--dsw-alias-border-l2, rgba(80,72,60,.18)) !important;
}
[data-cs-model-effort-menu] [data-cs-effort-input] {
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  --cs-effort-color: var(--cs-picker-accent);
  accent-color: var(--cs-effort-color);
  min-height: 30px;
  cursor: grab;
  touch-action: pan-y;
}
[data-cs-model-effort-menu] [data-cs-effort-input]:active { cursor: grabbing; }
[data-cs-model-effort-menu] [data-cs-effort-input]::-webkit-slider-runnable-track {
  height: 5px;
  border-radius: 999px;
  background: linear-gradient(to right, var(--cs-effort-color) 0 var(--cs-range-progress, 0%), color-mix(in srgb, var(--cs-picker-accent) 18%, transparent) var(--cs-range-progress, 0%) 100%);
}
[data-cs-model-effort-menu] [data-cs-effort-input]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px; height: 16px; margin-top: -5.5px;
  border: 2px solid var(--cs-effort-color); border-radius: 50%;
  background: var(--dsw-specific-menu, #fff);
  box-shadow: 0 1px 4px rgba(0,0,0,.18), 0 0 0 3px color-mix(in srgb, var(--cs-effort-color) 14%, transparent);
  transition: transform 130ms ease, box-shadow 130ms ease;
}
[data-cs-model-effort-menu] [data-cs-effort-input]::-moz-range-track { height: 5px; border-radius: 999px; background: color-mix(in srgb, var(--cs-picker-accent) 18%, transparent); }
[data-cs-model-effort-menu] [data-cs-effort-input]::-moz-range-progress { height: 5px; border-radius: 999px; background: var(--cs-effort-color); }
[data-cs-model-effort-menu] [data-cs-effort-input]::-moz-range-thumb {
  width: 12px; height: 12px; border: 2px solid var(--cs-effort-color); border-radius: 50%;
  background: var(--dsw-specific-menu, #fff); box-shadow: 0 1px 4px rgba(0,0,0,.18);
}
[data-cs-model-effort-menu] [data-cs-effort-input]:focus-visible { outline: 2px solid var(--cs-effort-color); outline-offset: 4px; }
[data-cs-model-effort-menu] [data-cs-effort-input]::-webkit-slider-runnable-track {
  background-image: repeating-linear-gradient(90deg, transparent 0 24px, color-mix(in srgb, var(--dsw-alias-label-primary, #333) 24%, transparent) 24px 25px), linear-gradient(to right, var(--cs-effort-color) 0 var(--cs-range-progress, 0%), color-mix(in srgb, var(--cs-picker-accent) 18%, transparent) var(--cs-range-progress, 0%) 100%);
  background-blend-mode: normal;
}
[data-cs-picker-speed-control] { border-radius: 999px !important; }
[data-cs-picker-speed-control]:hover { color: var(--cs-picker-accent) !important; }
[data-cs-model-effort-menu] [data-cs-picker-search] { border-radius: 10px; }
[data-cs-effort-range-card] {
  margin: 8px 12px 12px;
  padding: 12px 13px 10px;
  border: 1px solid color-mix(in srgb, var(--cs-picker-accent) 20%, transparent);
  border-radius: 15px;
  background: color-mix(in srgb, var(--cs-picker-accent) 5%, var(--dsw-specific-menu, #fff));
}
[data-cs-effort-range-heading] { display:flex; justify-content:space-between; align-items:baseline; gap:10px; margin-bottom:10px; font-size:12px; font-weight:650; }
[data-cs-effort-range-value] { color:var(--cs-effort-color, var(--cs-picker-accent)); font-weight:700; }
[data-cs-effort-range-card] [data-cs-effort-input] { width:100%; margin:0; padding:4px 0; }
[data-cs-effort-stops] { display:flex; justify-content:space-between; gap:3px; margin-top:5px; }
[data-cs-effort-stop] { min-width:0; padding:3px 2px; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-tertiary, #817d75); font:inherit; font-size:9px; cursor:pointer; }
[data-cs-effort-stop][aria-current="step"] { color:var(--cs-effort-color, var(--cs-picker-accent)); font-weight:700; }
[data-cs-effort-stop]:hover { background:color-mix(in srgb, var(--cs-picker-accent) 10%, transparent); }
[data-cs-model-effort-menu] [role="menuitemradio"] { min-height:34px; }
[data-cs-speed-menu] { border-radius:14px !important; overflow:hidden; }
[data-cs-speed-menu] [role="menuitem"], [data-cs-speed-menu] button { border-radius:9px !important; }
html[data-cs-effort-picker-magnetic="off"] [data-cs-effort-stops] { display:none; }
html[data-cs-effort-picker-magnetic="off"] [data-cs-model-effort-menu] [data-cs-effort-input]::-webkit-slider-runnable-track { background-image:none; }
html[data-cs-effort-picker-motion="off"] [data-cs-model-effort-menu] *,
html[data-cs-effort-picker-motion="off"] [data-cs-picker-speed-control],
html[data-cs-effort-picker-motion="off"] [data-cs-effort-range-card] * { transition: none !important; animation: none !important; }
@media (prefers-reduced-motion: reduce) {
  [data-cs-model-effort-menu] *, [data-cs-picker-speed-control] { transition: none !important; animation: none !important; }
}
`;

function normalizedText(value) { return String(value || "").replace(/\s+/g, " ").trim().toLowerCase(); }
function isModelEffortMenuLabel(value) {
  const label = normalizedText(value);
  return MODEL_MENU_WORDS.some((word) => label.includes(normalizedText(word)));
}
function effortTierColor(percent) {
  const normalized = Math.max(0, Math.min(100, Number(percent) || 0));
  return TIER_COLORS[Math.min(TIER_COLORS.length - 1, Math.floor(normalized / 21))];
}
function createEffortPickerPolish({ doc = document, getSettings = () => ({}), signal } = {}) {
  let frame = 0;
  const zh = () => /^zh/i.test(doc.documentElement?.lang || doc.defaultView?.navigator?.language || "");
  function readTierButtons(panel) {
    return [...panel.querySelectorAll('button[role="menuitemradio"]')].filter((button) => !button.disabled && button.getAttribute("aria-disabled") !== "true" && button.textContent.trim());
  }
  function updateEffortCard(card, buttons, index) {
    const value = Math.max(0, Math.min(buttons.length - 1, Number(index) || 0));
    const pct = buttons.length > 1 ? (value / (buttons.length - 1)) * 100 : 0;
    const input = card.querySelector("[data-cs-effort-input]");
    const label = card.querySelector("[data-cs-effort-range-value]");
    const stops = card.querySelectorAll("[data-cs-effort-stop]");
    if (input) {
      input.value = String(value);
      input.style.setProperty("--cs-range-progress", `${pct}%`);
      input.style.setProperty("--cs-effort-color", effortTierColor(pct));
    }
    if (label) label.textContent = buttons[value]?.textContent.trim() || "";
    stops.forEach((stop, i) => stop.setAttribute("aria-current", i === value ? "step" : "false"));
    card.style.setProperty("--cs-effort-color", effortTierColor(pct));
  }
  function ensureEffortCard(panel) {
    const buttons = readTierButtons(panel);
    let card = panel.querySelector("[data-cs-effort-range-card]");
    if (getSettings().effortPicker === false || buttons.length < 2) {
      card?.remove();
      return;
    }
    const signature = buttons.map((button) => button.textContent.trim()).join("|");
    if (!card || card.dataset.csSignature !== signature) {
      card?.remove();
      card = doc.createElement("div");
      card.setAttribute("data-cs-effort-range-card", "true");
      card.dataset.csSignature = signature;
      const heading = doc.createElement("div");
      heading.setAttribute("data-cs-effort-range-heading", "true");
      const title = doc.createElement("span");
      title.textContent = zh() ? "思考强度" : "Thinking effort";
      const value = doc.createElement("span");
      value.setAttribute("data-cs-effort-range-value", "true");
      heading.append(title, value);
      const input = doc.createElement("input");
      input.type = "range";
      input.min = "0";
      input.max = String(buttons.length - 1);
      input.step = "1";
      input.setAttribute("aria-label", zh() ? "思考强度" : "Thinking effort");
      input.setAttribute("data-cs-effort-input", "true");
      const stops = doc.createElement("div");
      stops.setAttribute("data-cs-effort-stops", "true");
      buttons.forEach((button, index) => {
        const stop = doc.createElement("button");
        stop.type = "button";
        stop.setAttribute("data-cs-effort-stop", String(index));
        stop.textContent = button.textContent.trim();
        stop.title = stop.textContent;
        stop.setAttribute("aria-label", stop.textContent);
        stops.appendChild(stop);
      });
      card.append(heading, input, stops);
      const header = panel.querySelector(":scope > *");
      if (header?.nextSibling) panel.insertBefore(card, header.nextSibling);
      else panel.prepend(card);
    }
    const current = Math.max(0, buttons.findIndex((button) => button.getAttribute("aria-checked") === "true"));
    updateEffortCard(card, buttons, current);
  }
  function findSpeedTrigger() {
    return [...doc.querySelectorAll('button[aria-haspopup="menu"], [role="button"][aria-haspopup="menu"]')]
      .find((button) => button.closest('[data-codex-composer], [data-codex-composer-root], [data-composer-card]') && SPEED_LABEL.test(normalizedText(`${button.getAttribute("aria-label")} ${button.title}`)));
  }
  function currentSpeedMode(trigger) {
    const text = normalizedText(`${trigger?.textContent} ${trigger?.getAttribute("aria-label")} ${trigger?.title}`);
    if (/ultrafast|ultra fast/.test(text)) return "ultrafast";
    if (trigger?.getAttribute("aria-pressed") === "true" || /(^|\s)fast(\s|$)/.test(text) || trigger?.getAttribute("data-enabled") === "true") return "fast";
    return "standard";
  }
  function ensureSpeedShortcuts(panel) {
    const source = findSpeedTrigger();
    let row = panel.querySelector("[data-cs-speed-shortcuts]");
    if (!source || getSettings().effortPicker === false) { row?.remove(); return; }
    if (!row) {
      row = doc.createElement("div");
      row.setAttribute("data-cs-speed-shortcuts", "true");
      for (const [mode, label] of [["fast", "⚡ Fast"], ["ultrafast", "⚡⚡ Ultrafast"]]) {
        const button = doc.createElement("button");
        button.type = "button";
        button.setAttribute("data-cs-speed-shortcut", mode);
        button.setAttribute("aria-pressed", "false");
        button.textContent = label;
        row.appendChild(button);
      }
      const header = panel.querySelector(":scope > *");
      if (header?.nextSibling) panel.insertBefore(row, header.nextSibling);
      else panel.prepend(row);
    }
    const active = currentSpeedMode(source);
    row.querySelectorAll("[data-cs-speed-shortcut]").forEach((button) => {
      button.setAttribute("aria-pressed", button.getAttribute("data-cs-speed-shortcut") === active ? "true" : "false");
    });
  }
  function findNativeSpeedOption(mode) {
    const menus = [...doc.querySelectorAll('[role="menu"][aria-label], [id$="-menu"][aria-label]')]
      .filter((menu) => !isModelEffortMenuLabel(menu.getAttribute("aria-label")));
    const menu = menus.find((item) => SPEED_MENU_WORDS.some((word) => normalizedText(item.getAttribute("aria-label")).includes(word)))
      || menus.find((item) => /fast|ultrafast|standard|normal/i.test(item.textContent || ""));
    if (!menu) return null;
    return [...menu.querySelectorAll('[role="menuitemradio"], [role="menuitem"], [role="option"], button')].find((option) => {
      const label = normalizedText(option.textContent);
      if (mode === "ultrafast") return /ultrafast|ultra fast/.test(label);
      if (mode === "fast") return /(^|\s)fast(\s|$)/.test(label) && !/ultrafast|ultra fast/.test(label);
      return /standard|normal|default|balanced|标准|普通|默认/.test(label);
    }) || null;
  }
  async function chooseSpeed(mode) {
    const source = findSpeedTrigger();
    const modelTrigger = [...doc.querySelectorAll('button[aria-haspopup="menu"], [role="button"][aria-haspopup="menu"]')]
      .find((button) => /select model|choose model|模型/i.test(`${button.getAttribute("aria-label")} ${button.title}`));
    if (!source) return;
    const next = currentSpeedMode(source) === mode ? "standard" : mode;
    source.click();
    const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    await nextFrame();
    await nextFrame();
    const option = findNativeSpeedOption(next);
    if (option) option.click();
    if (modelTrigger?.isConnected) {
      await nextFrame();
      modelTrigger.click();
    }
    schedule();
  }
  function selectEffortFromCard(target) {
    const card = target.closest?.("[data-cs-effort-range-card]");
    if (!card) return;
    const panel = card.closest('[role="menu"][aria-label]');
    const buttons = panel && readTierButtons(panel);
    if (!buttons?.length) return;
    const index = target.matches?.("[data-cs-effort-stop]")
      ? Number(target.getAttribute("data-cs-effort-stop"))
      : Number(target.value);
    if (!Number.isInteger(index) || index < 0 || index >= buttons.length) return;
    updateEffortCard(card, buttons, index);
    if (target.matches?.("[data-cs-effort-stop]")) buttons[index].click();
  }
  const changed = (event) => {
    const input = event.target;
    if (input?.matches?.('[data-cs-effort-input]')) selectEffortFromCard(input);
  };
  const rangeKeydown = (event) => {
    if (event.target?.matches?.('[data-cs-effort-input]') && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(event.key)) {
      event.stopPropagation();
    }
  };
  const commitEffort = (event) => {
    const input = event.target;
    if (!input?.matches?.('[data-cs-effort-input]')) return;
    const card = input.closest("[data-cs-effort-range-card]");
    const panel = card?.closest('[role="menu"][aria-label]');
    const buttons = panel && readTierButtons(panel);
    const button = buttons?.[Number(input.value)];
    if (button && button.getAttribute("aria-checked") !== "true") button.click();
  };
  const clickStop = (event) => {
    const stop = event.target?.closest?.("[data-cs-effort-stop]");
    if (stop) selectEffortFromCard(stop);
    const speed = event.target?.closest?.("[data-cs-speed-shortcut]");
    if (speed) {
      event.preventDefault();
      event.stopPropagation();
      void chooseSpeed(speed.getAttribute("data-cs-speed-shortcut"));
    }
  };

  function sync() {
    frame = 0;
    const enabled = getSettings().effortPicker !== false;
    doc.documentElement?.setAttribute("data-cs-effort-picker-motion", getSettings().effortPickerMotion === false || getSettings().reduceMotion ? "off" : "on");
    doc.documentElement?.setAttribute("data-cs-effort-picker-magnetic", getSettings().effortPickerMagnetic === false ? "off" : "on");
    const menus = [...doc.querySelectorAll('[role="menu"][aria-label], [role="dialog"][aria-label], [id$="-menu"][aria-label]')];
    for (const menu of menus) {
      const isModelMenu = isModelEffortMenuLabel(menu.getAttribute("aria-label"));
      const isSpeedMenu = SPEED_MENU_WORDS.some((word) => normalizedText(menu.getAttribute("aria-label")).includes(word));
      menu.toggleAttribute("data-cs-speed-menu", enabled && isSpeedMenu);
      if (!enabled || !isModelMenu) {
        menu.removeAttribute("data-cs-model-effort-menu");
        menu.querySelectorAll("[data-cs-effort-range-card], [data-cs-speed-shortcuts]").forEach((card) => card.remove());
        menu.querySelectorAll("[data-cs-picker-section], [data-cs-picker-search]").forEach((el) => {
          el.removeAttribute("data-cs-picker-section");
          el.removeAttribute("data-cs-picker-search");
        });
        continue;
      }
      menu.setAttribute("data-cs-model-effort-menu", "true");
      for (const group of menu.querySelectorAll('[role="group"][aria-label]')) {
        const groupLabel = normalizedText(group.getAttribute("aria-label"));
        if (/model|模型/.test(groupLabel)) group.setAttribute("data-cs-picker-section", "model");
        else if (/think|effort|推理|思考/.test(groupLabel)) group.setAttribute("data-cs-picker-section", "effort");
      }
      const thinkingPanel = [...menu.querySelectorAll('[role="menu"][aria-label], [role="group"][aria-label]')]
        .find((node) => /think|effort|推理|思考/i.test(node.getAttribute("aria-label") || ""));
      if (thinkingPanel) {
        ensureSpeedShortcuts(thinkingPanel);
        ensureEffortCard(thinkingPanel);
      }
      for (const input of menu.querySelectorAll('input[type="search"], input:not([type])')) input.setAttribute("data-cs-picker-search", "true");
    }

    for (const button of doc.querySelectorAll('button[aria-haspopup="menu"], [role="button"][aria-haspopup="menu"]')) {
      const label = normalizedText(`${button.getAttribute("aria-label")} ${button.title}`);
      const inComposer = button.closest('[data-codex-composer], [data-codex-composer-root], [data-composer-card]');
      if (enabled && inComposer && SPEED_LABEL.test(label)) button.setAttribute("data-cs-picker-speed-control", "true");
      else button.removeAttribute("data-cs-picker-speed-control");
    }

  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(sync); };
  const observer = new MutationObserver(schedule);
  observer.observe(doc.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-label", "aria-expanded", "aria-checked", "aria-selected", "aria-disabled", "disabled", "hidden", "role"] });
  doc.addEventListener("input", changed, true);
  doc.addEventListener("change", commitEffort, true);
  doc.addEventListener("click", clickStop, true);
  doc.addEventListener("keydown", rangeKeydown, true);
  sync();
  signal?.addEventListener("abort", destroy, { once: true });
  function destroy() {
    observer.disconnect();
    if (frame) cancelAnimationFrame(frame);
    doc.removeEventListener("input", changed, true);
    doc.removeEventListener("change", commitEffort, true);
    doc.removeEventListener("click", clickStop, true);
    doc.removeEventListener("keydown", rangeKeydown, true);
    doc.documentElement?.removeAttribute("data-cs-effort-picker-motion");
    doc.documentElement?.removeAttribute("data-cs-effort-picker-magnetic");
    for (const el of doc.querySelectorAll('[data-cs-model-effort-menu], [data-cs-picker-speed-control], [data-cs-speed-menu]')) {
      el.removeAttribute("data-cs-model-effort-menu");
      el.removeAttribute("data-cs-picker-speed-control");
      el.removeAttribute("data-cs-speed-menu");
    }
    for (const el of doc.querySelectorAll('[data-cs-picker-section], [data-cs-picker-search]')) {
      for (const attr of ["data-cs-picker-section", "data-cs-picker-search"]) el.removeAttribute(attr);
      el.style.removeProperty("--cs-range-progress");
      el.style.removeProperty("--cs-effort-color");
    }
    for (const card of doc.querySelectorAll("[data-cs-effort-range-card], [data-cs-speed-shortcuts]")) card.remove();
  }
  return { refresh: schedule, destroy };
}

// --- shared/workspace-ux.mjs ---
// Active sessions bell shelf, active-first CSS pinning, Cmd/Ctrl+K local quick search modal,
// reasoning effort accent coloring & editorial question/approval card visual polish.
// Zero runtime dependencies; Desktop & Web dual-host safe.

function normalizeViewportDelta(delta, span) {
  const divisor = Number.isFinite(span) ? Math.max(1, span) : 1;
  return Math.max(-1, Math.min(1, (Number.isFinite(delta) ? delta : 0) / divisor));
}

function calculateDockPlacement({ viewportWidth, viewportHeight, dockWidth, dockHeight, drawerWidth, drawerHeight, offset = { x: 0, y: 0 } }) {
  const vw = Math.max(1, viewportWidth || 1), vh = Math.max(1, viewportHeight || 1), margin = 8;
  const dw = Math.min(Math.max(0, dockWidth || 0), Math.max(0, vw - margin * 2));
  const dh = Math.min(Math.max(0, dockHeight || 0), Math.max(0, vh - margin * 2));
  const rw = Math.min(Math.max(0, drawerWidth || 0), Math.max(0, vw - margin * 2));
  const rh = Math.min(Math.max(0, drawerHeight || 0), Math.max(0, vh - margin * 2));
  const left = Math.round(Math.max(margin, Math.min(vw - dw - margin, vw - 72 - dw + (offset.x || 0) * Math.max(1, vw - dw - 16))));
  const top = Math.round(Math.max(margin, Math.min(vh - dh - margin, 64 + (offset.y || 0) * Math.max(1, vh - dh - 16))));
  const drawerLeft = Math.round(Math.max(margin, Math.min(vw - rw - margin, left + dw - rw)));
  const below = top + dh + 6;
  const drawerTop = Math.round(below + rh <= vh - margin ? below : Math.max(margin, top - rh - 8));
  return { left, top, drawerLeft, drawerTop };
}

function isLikelyModelControl(label) {
  const text = String(label || "").trim();
  if (!text || /send|submit|message|发送|提交|停止|stop/i.test(text)) return false;
  return /\bmodel\b|\bselect\s+model\b|\bchoose\s+model\b|\bchange\s+model\b|模型(?:选择器|选择|切换)?/i.test(text);
}

function isModelControlCandidate(el) {
  if (!el || typeof el.closest !== "function") return false;
  if (el.closest('[role="menu"], [role="listbox"], [role="option"], [role="menuitem"], [role="dialog"], [data-radix-popper-content-wrapper]')) return false;
  const text = `${el.textContent || ""} ${el.getAttribute?.("aria-label") || ""} ${el.getAttribute?.("title") || ""}`;
  if (/send|submit|message|发送|提交|停止|stop/i.test(text)) return false;
  return isLikelyModelControl(text) || /model/i.test(el.getAttribute?.("data-testid") || "");
}

function isReasoningSliderLabel(label) {
  return /\b(?:reasoning|effort|thinking\s*(?:strength|level|effort))\b|思考强度|推理强度/i.test(String(label || ""));
}

function rangeProgressPercent(value, min, max) {
  const low = Number.isFinite(Number(min)) ? Number(min) : 0;
  const high = Number.isFinite(Number(max)) ? Number(max) : 100;
  if (high <= low) return 0;
  const current = Number.isFinite(Number(value)) ? Number(value) : low;
  return Math.max(0, Math.min(100, ((current - low) / (high - low)) * 100));
}

const MODEL_CONTROL_SELECTOR = '[data-codex-composer] button, [data-codex-composer] [role="button"], [data-codex-composer] [role="combobox"], [data-codex-composer-root] button, [data-codex-composer-root] [role="button"], [data-codex-composer-root] [role="combobox"], [data-composer-card] button, [data-composer-card] [role="button"], [data-composer-card] [role="combobox"], [data-testid*="model" i][role="button"]';
const REASONING_RANGE_SELECTOR = '[data-codex-composer] input[type="range"], [data-codex-composer-root] input[type="range"], [data-composer-card] input[type="range"]';

const WORKSPACE_UX_CSS = `
/* 1. Active-first sidebar pinning (pure CSS order, safe for React DOM) */
html[data-cs-active-first="true"] [data-cs-ongoing-item="true"] {
  order: -1 !important;
}

/* 2. Active Sessions Bell & Quick Search Trigger (offset left of right-sidebar toggle) */
.cs-ws-dock {
  position: fixed;
  top: 64px;
  right: 72px;
  z-index: 2147483002;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  pointer-events: none;
}
.cs-ws-dock[data-dragging="true"] {
  cursor: grabbing;
}
.cs-ws-dock[data-dragging="true"] .cs-ws-btn {
  cursor: grabbing;
  -webkit-user-select: none;
  user-select: none;
}
.cs-ws-dock[data-hidden="true"] {
  display: none;
}
.cs-ws-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.22));
  background: color-mix(in srgb, var(--cs-ov-surface, #fff) 82%, transparent);
  backdrop-filter: blur(14px) saturate(1.35);
  -webkit-backdrop-filter: blur(14px) saturate(1.35);
  color: var(--cs-ov-ink, #161616);
  font-size: 11.5px;
  line-height: 1;
  font-weight: 600;
  cursor: pointer;
  pointer-events: auto;
  touch-action: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: border-color 160ms ease, transform 140ms ease;
}
.cs-ws-btn:hover {
  border-color: var(--cs-ov-accent, #D97757);
}
.cs-ws-bell-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  line-height: 1;
  flex: 0 0 16px;
}
.cs-ws-btn:active {
  transform: scale(0.96);
}
.cs-ws-badge {
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--cs-ov-accent, #D97757);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.cs-ws-drawer {
  position: fixed;
  top: 46px;
  right: 72px;
  z-index: 2147483003;
  width: 268px;
  max-height: 320px;
  overflow-y: auto;
  padding: 10px;
  border-radius: 14px;
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.22));
  background: color-mix(in srgb, var(--cs-ov-surface, #fff) 92%, transparent);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  color: var(--cs-ov-ink, #161616);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.16);
  display: none;
  flex-direction: column;
  gap: 6px;
  pointer-events: auto;
}
.cs-ws-drawer[data-open="true"] {
  display: flex;
}
.cs-ws-drawer-hd {
  font-size: 11px;
  font-weight: 700;
  color: var(--cs-ov-muted, #70696b);
  padding: 2px 4px;
}
.cs-ws-row {
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  padding: 7px 9px;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}
.cs-ws-row:hover {
  background: rgba(128, 128, 128, 0.12);
}
.cs-ws-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--cs-ov-accent, #D97757);
  flex: 0 0 auto;
}

/* 3. Cmd/Ctrl+K Quick Search Modal */
.cs-search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2147483600;
  background: rgba(0, 0, 0, 0.34);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: none;
  align-items: flex-start;
  justify-content: center;
  padding-top: 12vh;
  pointer-events: auto;
}
.cs-search-backdrop[data-open="true"] {
  display: flex;
}
.cs-search-modal {
  width: min(560px, calc(100vw - 28px));
  max-height: 70vh;
  border-radius: 16px;
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.24));
  background: color-mix(in srgb, var(--cs-ov-surface, #fff) 95%, transparent);
  backdrop-filter: blur(22px) saturate(1.4);
  -webkit-backdrop-filter: blur(22px) saturate(1.4);
  color: var(--cs-ov-ink, #161616);
  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.24);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.cs-search-input-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.18));
}
.cs-search-input {
  flex: 1;
  border: 0;
  outline: none;
  background: transparent;
  color: inherit;
  font-size: 14px;
}
.cs-search-kbd {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--cs-ov-border, rgba(128, 128, 128, 0.24));
  color: var(--cs-ov-muted, #70696b);
}
.cs-search-results {
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.cs-search-item {
  border: 0;
  background: transparent;
  color: inherit;
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border-radius: 9px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
}
.cs-search-item:hover,
.cs-search-item[data-selected="true"] {
  background: color-mix(in srgb, var(--cs-ov-accent, #D97757) 14%, transparent);
}
.cs-search-kind {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 999px;
  background: rgba(128, 128, 128, 0.14);
  color: var(--cs-ov-muted, #70696b);
  flex: 0 0 auto;
}
.cs-search-snippet {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cs-search-empty {
  padding: 20px;
  text-align: center;
  font-size: 12.5px;
  color: var(--cs-ov-muted, #70696b);
}
@keyframes cs-search-flash {
  0% { box-shadow: 0 0 0 2px var(--cs-ov-accent, #D97757); }
  100% { box-shadow: 0 0 0 0 transparent; }
}
[data-cs-search-flash="true"] {
  border-radius: 10px;
  animation: cs-search-flash 1.4s ease-out;
}

/* 4. Reasoning Effort Accent Coloring */
html[data-cs-effort-accent="true"] [data-cs-effort-rung="low"] {
  color: #10b981 !important;
  border-color: rgba(16, 185, 129, 0.36) !important;
}
html[data-cs-effort-accent="true"] [data-cs-effort-rung="medium"] {
  color: #f59e0b !important;
  border-color: rgba(245, 158, 11, 0.38) !important;
}
html[data-cs-effort-accent="true"] [data-cs-effort-rung="high"] {
  color: var(--cs-ov-accent, #D97757) !important;
  border-color: color-mix(in srgb, var(--cs-ov-accent, #D97757) 44%, transparent) !important;
}
html[data-cs-effort-accent="true"] [data-cs-effort-rung="max"] {
  color: #a855f7 !important;
  border-color: rgba(168, 85, 247, 0.42) !important;
}

/* Model and reasoning controls keep host behavior; only their presentation is enhanced. */
[data-cs-model-control] {
  --cs-model-surface: var(--dsw-alias-button-elevated-fill, transparent);
  min-height: 34px;
  border: 1px solid color-mix(in srgb, var(--cs-ov-border, rgba(128,128,128,.24)) 82%, transparent) !important;
  border-radius: 11px !important;
  background: color-mix(in srgb, var(--cs-model-surface) 88%, transparent) !important;
  color: var(--dsw-alias-label-primary, inherit) !important;
  box-shadow: 0 1px 2px rgba(0,0,0,.04), inset 0 1px rgba(255,255,255,.22);
  transition: background-color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
}
[data-cs-model-control]:hover {
  border-color: color-mix(in srgb, var(--cs-ov-accent, #D97757) 42%, var(--cs-ov-border, #888)) !important;
  background: color-mix(in srgb, var(--cs-ov-accent, #D97757) 7%, var(--cs-model-surface)) !important;
}
[data-cs-model-control][aria-expanded="true"] {
  border-color: color-mix(in srgb, var(--cs-ov-accent, #D97757) 58%, transparent) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cs-ov-accent, #D97757) 13%, transparent);
}
[data-cs-reasoning-slider] {
  -webkit-appearance: none;
  appearance: none;
  min-height: 28px;
  background: transparent;
  accent-color: var(--cs-ov-accent, #D97757);
  cursor: pointer;
  touch-action: pan-y;
}
[data-cs-reasoning-slider]::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(to right,
    var(--cs-ov-accent, #D97757) 0 var(--cs-range-progress, 0%),
    color-mix(in srgb, var(--cs-ov-border, #aaa) 62%, transparent) var(--cs-range-progress, 0%) 100%);
}
[data-cs-reasoning-slider]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border: 2px solid var(--cs-ov-accent, #D97757);
  border-radius: 50%;
  background: var(--cs-ov-surface, #fff);
  box-shadow: 0 1px 4px rgba(0,0,0,.18);
  transition: transform 120ms ease, box-shadow 120ms ease;
}
[data-cs-reasoning-slider]::-moz-range-track {
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--cs-ov-border, #aaa) 62%, transparent);
}
[data-cs-reasoning-slider]::-moz-range-progress {
  height: 4px;
  border-radius: 999px;
  background: var(--cs-ov-accent, #D97757);
}
[data-cs-reasoning-slider]::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border: 2px solid var(--cs-ov-accent, #D97757);
  border-radius: 50%;
  background: var(--cs-ov-surface, #fff);
  box-shadow: 0 1px 4px rgba(0,0,0,.18);
  transition: transform 120ms ease, box-shadow 120ms ease;
}
[data-cs-reasoning-slider]:hover::-webkit-slider-thumb,
[data-cs-reasoning-slider]:active::-webkit-slider-thumb,
[data-cs-reasoning-slider]:hover::-moz-range-thumb,
[data-cs-reasoning-slider]:active::-moz-range-thumb {
  transform: scale(1.12);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--cs-ov-accent, #D97757) 14%, transparent);
}
[data-cs-model-control]:focus-visible,
[data-cs-reasoning-slider]:focus-visible {
  outline: 2px solid var(--cs-ov-accent, #D97757) !important;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cs-model-control],
  [data-cs-reasoning-slider]::-webkit-slider-thumb,
  [data-cs-reasoning-slider]::-moz-range-thumb { transition: none; }
}

/* 5. Editorial Question / Approval Card Polish */
html[data-cs-question-card="true"] [data-approval-key],
html[data-cs-question-card="true"] [data-question-key],
html[data-cs-question-card="true"] [data-codex-approval-surface] {
  border-radius: 16px !important;
  border: 1px solid color-mix(in srgb, var(--cs-ov-accent, #D97757) 34%, var(--cs-ov-border, rgba(128, 128, 128, 0.22))) !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1) !important;
  backdrop-filter: blur(14px) !important;
  -webkit-backdrop-filter: blur(14px) !important;
}

@media (max-width: 768px) {
  .cs-ws-dock { display: none !important; }
}
`;

function filterSearchEntries(entries, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return entries.slice(0, 14);
  const terms = q.split(/\s+/).filter(Boolean);
  const scored = [];
  for (const item of entries) {
    const hay = String(item.text || "").toLowerCase();
    if (!terms.every((t) => hay.includes(t))) continue;
    const idx = hay.indexOf(terms[0]);
    const score = (idx === 0 ? 100 : Math.max(10, 60 - idx)) + (item.kind === "session" ? 15 : 0);
    scored.push({ item, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 16).map((x) => x.item);
}

function createWorkspaceUxEngine(opts) {
  const { doc, hostType, overlayRoot, getSettings, getLocale, getActiveSessions, isBlocked, onDockOffsetChange } = opts;

  let drawerOpen = false;
  let searchOpen = false;
  let selectedIdx = 0;
  let currentResults = [];
  let cachedCorpus = null;

  // Top-right quick dock (Bell + Cmd+K)
  const dock = doc.createElement("div");
  dock.className = "cs-ws-dock";
  dock.setAttribute("data-hidden", "true");

  const searchBtn = doc.createElement("button");
  searchBtn.type = "button";
  searchBtn.className = "cs-ws-btn";
  searchBtn.title = "Quick Search (Cmd/Ctrl+K)";
  searchBtn.textContent = "⌘K";

  const bellBtn = doc.createElement("button");
  bellBtn.type = "button";
  bellBtn.className = "cs-ws-btn";
  const bellIcon = doc.createElement("span");
  bellIcon.className = "cs-ws-bell-icon";
  bellIcon.textContent = "🔔";
  const bellCount = doc.createElement("span");
  bellCount.className = "cs-ws-badge";
  bellCount.textContent = "0";
  bellBtn.append(bellIcon, bellCount);

  dock.append(searchBtn, bellBtn);
  overlayRoot.appendChild(dock);

  // Active sessions drawer
  const drawer = doc.createElement("div");
  drawer.className = "cs-ws-drawer";
  overlayRoot.appendChild(drawer);

  // Quick search modal
  const backdrop = doc.createElement("div");
  backdrop.className = "cs-search-backdrop";
  const modal = doc.createElement("div");
  modal.className = "cs-search-modal";
  const inWrap = doc.createElement("div");
  inWrap.className = "cs-search-input-wrap";
  const searchInput = doc.createElement("input");
  searchInput.type = "text";
  searchInput.className = "cs-search-input";
  const escHint = doc.createElement("span");
  escHint.className = "cs-search-kbd";
  escHint.textContent = "ESC";
  inWrap.append(searchInput, escHint);
  const resultsEl = doc.createElement("div");
  resultsEl.className = "cs-search-results";
  modal.append(inWrap, resultsEl);
  backdrop.appendChild(modal);
  overlayRoot.appendChild(backdrop);

  let dockOffset = { ...(getSettings().workspaceDockOffset || { x: 0, y: 0 }) };
  let dockPointer = null;
  let suppressDockClick = false;
  let suppressDockClickTimer = null;

  function positionDock() {
    if (dock.getAttribute("data-hidden") === "true") return;
    const rect = dock.getBoundingClientRect();
    const width = rect.width || dock.offsetWidth || 100;
    const height = rect.height || dock.offsetHeight || 28;
    const drawerRect = drawer.getBoundingClientRect();
    const drawerWidth = drawerRect.width || drawer.offsetWidth || Math.min(268, window.innerWidth - 16);
    const drawerHeight = drawerRect.height || drawer.offsetHeight || Math.min(320, window.innerHeight - 16);
    const placement = calculateDockPlacement({ viewportWidth: window.innerWidth, viewportHeight: window.innerHeight, dockWidth: width, dockHeight: height, drawerWidth, drawerHeight, offset: dockOffset });
    dock.style.left = `${placement.left}px`;
    dock.style.right = "auto";
    dock.style.top = `${placement.top}px`;
    drawer.style.maxWidth = "calc(100vw - 16px)";
    drawer.style.maxHeight = "calc(100vh - 16px)";
    drawer.style.left = `${placement.drawerLeft}px`;
    drawer.style.right = "auto";
    drawer.style.top = `${placement.drawerTop}px`;
  }

  function stopDockPointer(ev) {
    if (!dockPointer || (ev?.pointerId !== undefined && ev.pointerId !== dockPointer.id)) return;
    window.removeEventListener("pointermove", moveDockPointer);
    window.removeEventListener("pointerup", stopDockPointer);
    window.removeEventListener("pointercancel", stopDockPointer);
    if (dockPointer.dragging) {
      dock.removeAttribute("data-dragging");
      if (ev?.type === "pointerup") {
        if (typeof onDockOffsetChange === "function") onDockOffsetChange({ ...dockOffset });
        suppressDockClick = true;
        if (suppressDockClickTimer) clearTimeout(suppressDockClickTimer);
        suppressDockClickTimer = setTimeout(() => {
          suppressDockClick = false;
          suppressDockClickTimer = null;
        }, 350);
      }
    }
    dockPointer = null;
  }

  function moveDockPointer(ev) {
    if (!dockPointer || ev.pointerId !== dockPointer.id) return;
    const dx = ev.clientX - dockPointer.x;
    const dy = ev.clientY - dockPointer.y;
    if (!dockPointer.dragging && Math.hypot(dx, dy) > 5) {
      dockPointer.dragging = true;
      dock.setAttribute("data-dragging", "true");
    }
    if (!dockPointer.dragging) return;
    ev.preventDefault();
    dockOffset = {
      x: Math.max(-1, Math.min(1, dockPointer.offsetX + normalizeViewportDelta(dx, dockPointer.travelX))),
      y: Math.max(-1, Math.min(1, dockPointer.offsetY + normalizeViewportDelta(dy, dockPointer.travelY))),
    };
    positionDock();
  }

  dock.addEventListener("pointerdown", (ev) => {
    if (ev.button !== 0) return;
    const rect = dock.getBoundingClientRect();
    dockPointer = {
      id: ev.pointerId,
      x: ev.clientX,
      y: ev.clientY,
      offsetX: dockOffset.x,
      offsetY: dockOffset.y,
      travelX: Math.max(1, window.innerWidth - rect.width - 16),
      travelY: Math.max(1, window.innerHeight - rect.height - 16),
      dragging: false,
    };
    window.addEventListener("pointermove", moveDockPointer, { passive: false });
    window.addEventListener("pointerup", stopDockPointer);
    window.addEventListener("pointercancel", stopDockPointer);
  });

  dock.addEventListener("dblclick", (ev) => {
    ev.preventDefault();
    dockOffset = { x: 0, y: 0 };
    positionDock();
    if (typeof onDockOffsetChange === "function") onDockOffsetChange({ ...dockOffset });
  });

  window.addEventListener("resize", positionDock);

  function updateRangeProgress(input) {
    const progress = `${rangeProgressPercent(input.value, input.min, input.max)}%`;
    if (input.style.getPropertyValue("--cs-range-progress") !== progress) {
      input.style.setProperty("--cs-range-progress", progress);
    }
  }

  function onReasoningSliderInput(ev) {
    if (ev.target?.matches?.("[data-cs-reasoning-slider]")) updateRangeProgress(ev.target);
  }

  doc.addEventListener("input", onReasoningSliderInput, true);

  function collectActiveRows() {
    const external = typeof getActiveSessions === "function" ? getActiveSessions() : [];
    if (Array.isArray(external) && external.length > 0) return external;
    const domNodes = doc.querySelectorAll(
      '[data-session-running="true"], [data-thread-running="true"], [class*="sidebar"] [data-running="true"]'
    );
    const out = [];
    for (const el of domNodes) {
      const title = (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 64);
      if (title) out.push({ title, el });
    }
    return out;
  }

  function collectSearchCorpus() {
    const out = [];
    const seen = new Set();
    // 1. Loaded sidebar session titles
    const sideItems = doc.querySelectorAll(
      'nav a, nav button, aside a, aside button, [data-sidebar] a, [data-sidebar] button, [class*="sidebar"] [role="listitem"]'
    );
    for (const el of sideItems) {
      if (el.closest(".cs-overlay-layer")) continue;
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (text.length < 2 || text.length > 100 || seen.has(`s:${text}`)) continue;
      seen.add(`s:${text}`);
      out.push({ kind: "session", text, el });
    }
    // 2. Current conversation messages
    const msgSel = hostType === "desktop"
      ? "[data-message-author-role]"
      : "[data-chat-turn]";
    const msgs = doc.querySelectorAll(msgSel);
    msgs.forEach((el, idx) => {
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (text.length < 2) return;
      out.push({ kind: "message", text: text.slice(0, 180), turnIdx: idx + 1, el });
    });
    return out;
  }

  function renderSearchResults() {
    const isZh = getLocale().toLowerCase().startsWith("zh");
    const corpus = cachedCorpus || collectSearchCorpus();
    currentResults = filterSearchEntries(corpus, searchInput.value);
    if (selectedIdx >= currentResults.length) selectedIdx = Math.max(0, currentResults.length - 1);
    resultsEl.replaceChildren();

    if (currentResults.length === 0) {
      const empty = doc.createElement("div");
      empty.className = "cs-search-empty";
      empty.textContent = isZh ? "没有匹配的会话或当前对话内容" : "No matching sessions or messages";
      resultsEl.appendChild(empty);
      return;
    }

    currentResults.forEach((entry, i) => {
      const btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "cs-search-item";
      if (i === selectedIdx) btn.setAttribute("data-selected", "true");
      const badge = doc.createElement("span");
      badge.className = "cs-search-kind";
      badge.textContent = entry.kind === "session"
        ? (isZh ? "会话" : "Chat")
        : (isZh ? `消息 #${entry.turnIdx}` : `Msg #${entry.turnIdx}`);
      const txt = doc.createElement("span");
      txt.className = "cs-search-snippet";
      txt.textContent = entry.text;
      btn.append(badge, txt);
      btn.addEventListener("click", () => activateResult(entry));
      resultsEl.appendChild(btn);
    });
  }

  let searchFlashTimer = null;
  let searchFocusRaf = null;

  function activateResult(entry) {
    closeSearch();
    if (!entry?.el || !entry.el.isConnected) return;
    if (entry.kind === "session") {
      entry.el.click();
    } else {
      const s = getSettings();
      entry.el.scrollIntoView({ behavior: s.reduceMotion ? "auto" : "smooth", block: "center" });
      entry.el.setAttribute("data-cs-search-flash", "true");
      if (searchFlashTimer) clearTimeout(searchFlashTimer);
      searchFlashTimer = setTimeout(() => {
        searchFlashTimer = null;
        entry.el.removeAttribute("data-cs-search-flash");
      }, 1450);
    }
  }

  function openSearch() {
    const isZh = getLocale().toLowerCase().startsWith("zh");
    searchOpen = true;
    drawerOpen = false;
    drawer.setAttribute("data-open", "false");
    selectedIdx = 0;
    cachedCorpus = collectSearchCorpus();
    searchInput.placeholder = isZh ? "搜索侧栏会话或当前对话内容…" : "Search loaded sessions or current conversation…";
    searchInput.value = "";
    backdrop.setAttribute("data-open", "true");
    renderSearchResults();
    if (searchFocusRaf !== null) cancelAnimationFrame(searchFocusRaf);
    searchFocusRaf = requestAnimationFrame(() => {
      searchFocusRaf = null;
      searchInput.focus();
    });
  }

  function closeSearch() {
    searchOpen = false;
    cachedCorpus = null;
    backdrop.setAttribute("data-open", "false");
  }

  function findSidebarNodeByTitle(title) {
    if (!title) return null;
    const norm = title.replace(/\s+/g, " ").trim().toLowerCase();
    const candidates = doc.querySelectorAll(
      '[data-cx-region="sidebar"] a, [data-cx-region="sidebar"] button, [data-cx-region="sidebar"] [role="treeitem"], nav a, nav button, aside a, aside button, [data-sidebar] a, [data-sidebar] button'
    );
    let partial = null;
    for (const el of candidates) {
      if (el.closest(".cs-overlay-layer")) continue;
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (!txt) continue;
      if (txt === norm) return el;
      if (!partial && (txt.includes(norm) || norm.includes(txt)) && txt.length >= 2) partial = el;
    }
    return partial;
  }

  let lastDrawerSignature = "";

  function renderActiveDrawer(force = false) {
    const isZh = getLocale().toLowerCase().startsWith("zh");
    const active = collectActiveRows();
    bellCount.textContent = String(active.length);
    bellCount.style.display = active.length > 0 ? "inline-flex" : "none";
    if (!drawerOpen) {
      lastDrawerSignature = "";
      return;
    }

    const sig = `${isZh ? "zh" : "en"}|${active.map((a) => a.title || "").join("\u001f")}`;
    if (!force && sig === lastDrawerSignature) return;
    lastDrawerSignature = sig;

    drawer.replaceChildren();
    const hd = doc.createElement("div");
    hd.className = "cs-ws-drawer-hd";
    hd.textContent = isZh ? `正在运行的会话 (${active.length})` : `Running Sessions (${active.length})`;
    drawer.appendChild(hd);

    if (active.length === 0) {
      const empty = doc.createElement("div");
      empty.className = "cs-search-empty";
      empty.textContent = isZh ? "当前没有后台运行中的会话" : "No sessions currently running";
      drawer.appendChild(empty);
      return;
    }

    for (const item of active) {
      const row = doc.createElement("button");
      row.type = "button";
      row.className = "cs-ws-row";
      const dot = doc.createElement("span");
      dot.className = "cs-ws-dot";
      const lbl = doc.createElement("span");
      lbl.className = "cs-search-snippet";
      lbl.textContent = item.title || (isZh ? "运行中任务" : "Active Session");
      row.append(dot, lbl);
      row.addEventListener("click", () => {
        drawerOpen = false;
        drawer.setAttribute("data-open", "false");
        if (item.el && item.el.isConnected) {
          item.el.click();
        } else {
          const matched = findSidebarNodeByTitle(item.title);
          if (matched) matched.click();
        }
      });
      drawer.appendChild(row);
    }
  }

  function syncFlagsAndEffort(blockedOverride) {
    const s = getSettings();
    const blocked = blockedOverride !== undefined ? Boolean(blockedOverride) : (typeof isBlocked === "function" && isBlocked());
    const root = doc.documentElement;
    if (root) {
      root.setAttribute("data-cs-active-first", s.activeFirst ? "true" : "false");
      root.setAttribute("data-cs-effort-accent", s.effortAccent ? "true" : "false");
      root.setAttribute("data-cs-question-card", s.questionCard ? "true" : "false");
    }

    const showDock = !blocked && Boolean(s.activeShelf || s.quickSearch);
    dock.setAttribute("data-hidden", showDock ? "false" : "true");
    if (!showDock && drawerOpen) {
      drawerOpen = false;
      drawer.setAttribute("data-open", "false");
    }
    bellBtn.style.display = s.activeShelf ? "inline-flex" : "none";
    searchBtn.style.display = s.quickSearch ? "inline-flex" : "none";
    if (!dockPointer?.dragging) dockOffset = { ...(s.workspaceDockOffset || { x: 0, y: 0 }) };
    positionDock();

    // Effort button coloring (non-invasive attribute tag only)
    if (s.effortAccent) {
      const btns = doc.querySelectorAll(
        '[data-codex-composer] button, [data-composer-card] button, [aria-label*="effort" i], [aria-label*="reasoning" i], [aria-label*="推理"]'
      );
      for (const b of btns) {
        const txt = `${b.textContent || ""} ${b.getAttribute("aria-label") || ""}`.toLowerCase();
        if (!/(effort|reasoning|think|推理|思考)/.test(txt)) continue;
        if (/(?:\b(?:xhigh|max)\b|最高|极高)/.test(txt)) b.setAttribute("data-cs-effort-rung", "max");
        else if (/(?:\bhigh\b|高)/.test(txt)) b.setAttribute("data-cs-effort-rung", "high");
        else if (/(?:\b(?:medium|med)\b|中)/.test(txt)) b.setAttribute("data-cs-effort-rung", "medium");
        else if (/(?:\blow\b|低)/.test(txt)) b.setAttribute("data-cs-effort-rung", "low");
      }
    } else {
      for (const el of doc.querySelectorAll("[data-cs-effort-rung]")) {
        el.removeAttribute("data-cs-effort-rung");
      }
    }

    const modelControls = new Set(doc.querySelectorAll(MODEL_CONTROL_SELECTOR));
    for (const el of doc.querySelectorAll("[data-cs-model-control]")) {
      if (!modelControls.has(el) || !isModelControlCandidate(el)) el.removeAttribute("data-cs-model-control");
    }
    for (const el of modelControls) {
      if (isModelControlCandidate(el) && el.getAttribute("data-cs-model-control") !== "true") el.setAttribute("data-cs-model-control", "true");
    }

    const ranges = new Set(doc.querySelectorAll(REASONING_RANGE_SELECTOR));
    for (const input of ranges) {
      const labels = [input.getAttribute("aria-label"), input.getAttribute("title"), input.getAttribute("data-testid")];
      for (const label of input.labels || []) labels.push(label.textContent);
      const labelledBy = input.getAttribute("aria-labelledby");
      if (labelledBy) {
        for (const id of labelledBy.split(/\s+/)) labels.push(doc.getElementById(id)?.textContent);
      }
      let parent = input.parentElement;
      for (let depth = 0; parent && depth < 3; depth += 1, parent = parent.parentElement) {
        if (parent.matches?.("[data-codex-composer], [data-codex-composer-root], [data-composer-card]")) break;
        labels.push(parent.getAttribute?.("aria-label"), parent.getAttribute?.("data-testid"), parent.textContent);
      }
      const isReasoningSlider = isReasoningSliderLabel(labels.filter(Boolean).join(" "));
      if (isReasoningSlider && input.getAttribute("data-cs-reasoning-slider") !== "true") input.setAttribute("data-cs-reasoning-slider", "true");
      else if (!isReasoningSlider) {
        input.removeAttribute("data-cs-reasoning-slider");
        input.style.removeProperty("--cs-range-progress");
      }
      if (isReasoningSlider) updateRangeProgress(input);
    }
    for (const input of doc.querySelectorAll("[data-cs-reasoning-slider]")) {
      if (!ranges.has(input)) {
        input.removeAttribute("data-cs-reasoning-slider");
        input.style.removeProperty("--cs-range-progress");
      }
    }
  }

  searchBtn.addEventListener("click", (e) => {
    if (suppressDockClick) { e.preventDefault(); e.stopImmediatePropagation(); suppressDockClick = false; return; }
    e.stopPropagation();
    openSearch();
  });
  bellBtn.addEventListener("click", (e) => {
    if (suppressDockClick) { e.preventDefault(); e.stopImmediatePropagation(); suppressDockClick = false; return; }
    e.stopPropagation();
    drawerOpen = !drawerOpen;
    drawer.setAttribute("data-open", drawerOpen ? "true" : "false");
    if (drawerOpen) renderActiveDrawer();
  });
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeSearch();
  });
  searchInput.addEventListener("input", () => {
    selectedIdx = 0;
    renderSearchResults();
  });
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIdx = Math.min(currentResults.length - 1, selectedIdx + 1);
      renderSearchResults();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIdx = Math.max(0, selectedIdx - 1);
      renderSearchResults();
    } else if (e.key === "Enter" && currentResults[selectedIdx]) {
      e.preventDefault();
      activateResult(currentResults[selectedIdx]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeSearch();
    }
  });

  const onDocKeyDown = (ev) => {
    const s = getSettings();
    if (s.quickSearch && (ev.metaKey || ev.ctrlKey) && !ev.altKey && !ev.shiftKey && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if (searchOpen) closeSearch();
      else openSearch();
    } else if (ev.key === "Escape" && (searchOpen || drawerOpen)) {
      closeSearch();
      drawerOpen = false;
      drawer.setAttribute("data-open", "false");
    }
  };
  const onDocClick = (ev) => {
    if (drawerOpen && !drawer.contains(ev.target) && !bellBtn.contains(ev.target)) {
      drawerOpen = false;
      drawer.setAttribute("data-open", "false");
    }
  };

  doc.addEventListener("keydown", onDocKeyDown, true);
  doc.addEventListener("click", onDocClick);

  return {
    update(frame) {
      syncFlagsAndEffort(frame?.blocked);
      renderActiveDrawer();
    },
    tick(frame) {
      syncFlagsAndEffort(frame?.blocked);
      renderActiveDrawer();
    },
    destroy() {
      window.removeEventListener("pointermove", moveDockPointer);
      window.removeEventListener("pointerup", stopDockPointer);
      window.removeEventListener("pointercancel", stopDockPointer);
      window.removeEventListener("resize", positionDock);
      if (suppressDockClickTimer) clearTimeout(suppressDockClickTimer);
      doc.removeEventListener("input", onReasoningSliderInput, true);
      if (searchFlashTimer) clearTimeout(searchFlashTimer);
      if (searchFocusRaf !== null) cancelAnimationFrame(searchFocusRaf);
      doc.removeEventListener("keydown", onDocKeyDown, true);
      doc.removeEventListener("click", onDocClick);
      const root = doc.documentElement;
      if (root) {
        root.removeAttribute("data-cs-active-first");
        root.removeAttribute("data-cs-effort-accent");
        root.removeAttribute("data-cs-question-card");
      }
      for (const el of doc.querySelectorAll("[data-cs-effort-rung]")) el.removeAttribute("data-cs-effort-rung");
      for (const el of doc.querySelectorAll("[data-cs-model-control]")) el.removeAttribute("data-cs-model-control");
      for (const el of doc.querySelectorAll("[data-cs-reasoning-slider]")) {
        el.removeAttribute("data-cs-reasoning-slider");
        el.style.removeProperty("--cs-range-progress");
      }
      dock.remove();
      drawer.remove();
      backdrop.remove();
    },
  };
}

// --- shared/host-engine.mjs ---
// Shared live companion engine for Desktop (`desktop`) and Web (`web`).
// Fixes dark-theme attribute detection, user-turn outline filtering, scroll diffing,
// keyboard turn jumping (Alt+ArrowUp / Alt+ArrowDown), and clean AbortSignal teardown.








const OVERLAY_CSS = `
${PET_CSS}
${CHAT_UX_CSS}
${EFFECTS_CSS}
${EFFORT_PICKER_CSS}
${WORKSPACE_UX_CSS}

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
  z-index: 2;
}
.cs-nav-rail[data-pos="left-center"] {
  right: auto;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  align-items: flex-start;
}
.cs-nav-rail[data-pos="left-top"] {
  right: auto;
  left: 12px;
  top: 64px;
  transform: none;
  align-items: flex-start;
}
.cs-nav-rail[data-pos="left-center"] .cs-nav-ticks,
.cs-nav-rail[data-pos="left-top"] .cs-nav-ticks {
  align-items: flex-start;
}
.cs-nav-rail[data-pos="left-center"] .cs-nav-drawer,
.cs-nav-rail[data-pos="left-top"] .cs-nav-drawer {
  right: auto;
  left: calc(100% + 8px);
}
.cs-nav-rail[data-pos="left-top"] .cs-nav-drawer {
  top: 0;
  transform: none;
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
    getActiveSessions,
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
  let lastDynamicCss = "";
  if (resolveAssetUrl) {
    loadBundledFontsCss(resolveAssetUrl)
      .then((css) => {
        if (api.signal.aborted || !css) return;
        cachedFontsCss = css;
        fontsStyleEl.textContent = cachedFontsCss;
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
  let scrollRafId = null;
  let lastLocale = doc.documentElement?.lang || navigator.language || "en";
  let lastFrameBlocked = false;
  let lastFrameComposer = null;

  const overlayStyleEl = doc.createElement("style");
  overlayStyleEl.setAttribute("data-claude-style-overlay", "true");
  overlayStyleEl.textContent = OVERLAY_CSS;
  mountStyleNode(overlayStyleEl);

  const fontsStyleEl = doc.createElement("style");
  fontsStyleEl.setAttribute("data-claude-style-fonts", "true");
  mountStyleNode(fontsStyleEl);

  const styleEl = doc.createElement("style");
  styleEl.setAttribute("data-claude-style-dynamic", "true");
  mountStyleNode(styleEl);

  const overlayRoot = doc.createElement("div");
  overlayRoot.className = "cs-overlay-layer";
  mountOverlayNode(overlayRoot);

  // Zero-cost hidden SVG optical refraction filter for Apple-style Liquid Glass sidebar
  if (typeof doc.createElementNS === "function") {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const filterSvg = doc.createElementNS(SVG_NS, "svg");
    filterSvg.setAttribute("width", "0");
    filterSvg.setAttribute("height", "0");
    filterSvg.setAttribute("aria-hidden", "true");
    filterSvg.style.position = "absolute";
    filterSvg.style.pointerEvents = "none";
    const defs = doc.createElementNS(SVG_NS, "defs");
    const flt = doc.createElementNS(SVG_NS, "filter");
    flt.setAttribute("id", "cs-liquid-glass-refract");
    flt.setAttribute("x", "-15%");
    flt.setAttribute("y", "-15%");
    flt.setAttribute("width", "130%");
    flt.setAttribute("height", "130%");
    flt.setAttribute("color-interpolation-filters", "sRGB");
    const turb = doc.createElementNS(SVG_NS, "feTurbulence");
    turb.setAttribute("type", "fractalNoise");
    turb.setAttribute("baseFrequency", "0.008 0.014");
    turb.setAttribute("numOctaves", "2");
    turb.setAttribute("seed", "11");
    turb.setAttribute("result", "noise");
    const blur = doc.createElementNS(SVG_NS, "feGaussianBlur");
    blur.setAttribute("in", "noise");
    blur.setAttribute("stdDeviation", "5");
    blur.setAttribute("result", "softMap");
    const disp = doc.createElementNS(SVG_NS, "feDisplacementMap");
    disp.setAttribute("in", "SourceGraphic");
    disp.setAttribute("in2", "softMap");
    disp.setAttribute("scale", "16");
    disp.setAttribute("xChannelSelector", "R");
    disp.setAttribute("yChannelSelector", "G");
    flt.append(turb, blur, disp);
    defs.appendChild(flt);
    filterSvg.appendChild(defs);
    overlayRoot.appendChild(filterSvg);
  }

  const perch = doc.createElement("div");
  perch.className = "cs-pet-perch";
  perch.setAttribute("data-hidden", "true");

  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let dragBaseX = 0;
  let dragBaseY = 0;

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
    onDragStart: () => {
      dragBaseX = dragOffsetX;
      dragBaseY = dragOffsetY;
      perch.style.transition = "none";
    },
    onDragMove: (dx, dy) => {
      dragOffsetX = Math.max(-480, Math.min(480, dragBaseX + dx));
      dragOffsetY = Math.max(-420, Math.min(260, dragBaseY + dy));
      updatePetPlacementAndState(undefined, { dragOnly: true });
    },
    onDragEnd: () => {
      perch.style.transition = "";
    },
    onDoubleClick: () => {
      if (dragOffsetX !== 0 || dragOffsetY !== 0) {
        dragOffsetX = 0;
        dragOffsetY = 0;
        updatePetPlacementAndState();
        pet.flashBubble(lastLocale.toLowerCase().startsWith("zh") ? "已归位~" : "Back to perch!", 1800);
      }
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
    const resolved = resolvePalette(settings);
    const presetMarkId = resolved.baseId || settings.themePreset;
    const desired = new Set([
      `${markPrefix}active`,
      `${markPrefix}preset-${presetMarkId}`,
      `${markPrefix}type-${settings.typography}`,
      `${markPrefix}density-${settings.sidebarDensity}`,
      `${markPrefix}sidebar-glass-${settings.sidebarGlassEnabled ? settings.sidebarGlassStyle : "off"}`,
      `${markPrefix}corner-${settings.cornerStyle}`,
    ]);
    if (settings.frostedMenus) desired.add(`${markPrefix}frosted-menus`);
    if (settings.highContrast) desired.add(`${markPrefix}high-contrast`);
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
    const dynamicCss = buildDynamicHostCss(settings, hostType, "");
    if (dynamicCss === lastDynamicCss) return;
    lastDynamicCss = dynamicCss;
    styleEl.textContent = dynamicCss;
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

  function findVisibleComposer(blockedOverride) {
    const blocked = blockedOverride !== undefined ? Boolean(blockedOverride) : isOverlayBlockingChat();
    if (blocked) return null;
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

  function syncNavigatorRail(blockedOverride) {
    const blocked = blockedOverride !== undefined ? Boolean(blockedOverride) : isOverlayBlockingChat();
    if (!settings.navigatorRail || blocked) {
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
    navRail.setAttribute("data-pos", settings.turnNavPosition || "right-center");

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

  const chatUx = createChatUxEngine({
    doc,
    hostType,
    overlayRoot,
    getSettings: () => settings,
    getLocale: () => lastLocale,
    getComposer: () => lastFrameComposer || findVisibleComposer(lastFrameBlocked),
  });

  const effects = createEffectsEngine({
    doc,
    overlayRoot,
    getSettings: () => settings,
    getPalette: () => resolvePalette(settings),
    isDark: () => isDarkScheme(),
    getLocale: () => lastLocale,
    isEmptyHome: () => cachedTurns.length === 0 && !lastFrameBlocked,
    isBlocked: () => lastFrameBlocked,
  });

  const workspaceUx = createWorkspaceUxEngine({
    doc,
    hostType,
    overlayRoot,
    getSettings: () => settings,
    getLocale: () => lastLocale,
    getActiveSessions,
    isBlocked: () => lastFrameBlocked,
    onDockOffsetChange: (workspaceDockOffset) => {
      settings = normalizeSettings({ ...settings, workspaceDockOffset });
      if (typeof api.storage?.get === "function" && typeof api.storage?.set === "function") {
        api.storage.get()
          .then((stored) => api.storage.set({ ...(stored || {}), workspaceDockOffset }))
          .catch(() => {});
      }
    },
  });

  const effortPicker = createEffortPickerPolish({ doc, getSettings: () => settings, signal: api.signal });

  function updatePetPlacementAndState(blockedOverride, opts) {
    lastLocale = doc.documentElement?.lang || navigator.language || "en";
    const blocked = blockedOverride !== undefined ? Boolean(blockedOverride) : isOverlayBlockingChat();
    lastFrameBlocked = blocked;
    const composer = blocked ? null : findVisibleComposer(false);
    lastFrameComposer = composer;
    const info = typeof detectState === "function" ? detectState(doc) : { running: false, conducting: false, approval: false, error: false };
    const now = Date.now();
    const isZh = lastLocale.toLowerCase().startsWith("zh");

    if (info.approval && now - lastApprovalNotifyAt > 12000) {
      lastApprovalNotifyAt = now;
      playCue(settings.soundCue, "attention");
      sendSystemNotification({
        enabled: settings.systemNotifications,
        title: isZh ? "Claude Style · 等待确认" : "Claude Style · Approval Needed",
        body: isZh ? "当前对话有待确认的操作或问题。" : "A conversation turn is waiting for your approval.",
      });
    }

    if (info.running && !prevRunning) {
      lastActivityAt = now;
    } else if (!info.running && prevRunning) {
      happyUntil = now + 3800;
      lastActivityAt = now;
      playCue(settings.soundCue, info.error ? "error" : "complete");
      sendSystemNotification({
        enabled: settings.systemNotifications,
        title: info.error
          ? (isZh ? "Claude Style · 任务异常" : "Claude Style · Turn Error")
          : (isZh ? "Claude Style · 回复已完成" : "Claude Style · Turn Complete"),
        body: info.error
          ? (isZh ? "刚才的对话执行遇到了问题，请返回查看。" : "The conversation hit an error. Click to inspect.")
          : (isZh ? "本轮生成已完成，点击返回查看结果。" : "Generation finished. Click to view the result."),
      });
    }
    prevRunning = Boolean(info.running);

    const compacting = Boolean(info.compacting || doc.querySelector('[data-compacting="true"], [class*="compacting"]'));
    const building = Boolean(info.building || (info.running && doc.querySelector('[data-tool-name*="bash" i], [data-tool-name*="terminal" i], [data-tool-name*="run" i]')));

    let nextState = "idle";
    if (info.error) nextState = "error";
    else if (info.approval) nextState = "notification";
    else if (compacting) nextState = "compacting";
    else if (building) nextState = "building";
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

    const scopeAllowed = settings.mascotScope !== "home" || cachedTurns.length === 0;
    const shouldShowComposerPet = settings.mascot !== "off" && scopeAllowed && !keyboardCramped;
    if (!shouldShowComposerPet || !composer) {
      perch.setAttribute("data-hidden", "true");
    } else {
      const r = composer.rect;
      const perchW = perch.offsetWidth || (isCompactMobile ? 48 : 96);
      const perchH = perch.offsetHeight || (isCompactMobile ? 38 : 44);
      const rightPad = isCompactMobile ? 6 : 10;
      let anchorTop = r.top;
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
      const baseLeft = Math.min(Math.max(8, r.right - perchW - rightPad), viewportW - perchW - 8);
      const feetLift = pet.el.getAttribute("data-render") === "sprite" ? (isCompactMobile ? 2 : 4) : 6;
      const baseTop = Math.max(8, anchorTop - perchH + feetLift);
      const left = Math.min(Math.max(8, baseLeft + dragOffsetX), viewportW - perchW - 8);
      const top = Math.min(Math.max(8, baseTop + dragOffsetY), viewportH - perchH - 8);
      perch.style.setProperty("--cs-perch-x", `${Math.round(left)}px`);
      perch.style.setProperty("--cs-perch-y", `${Math.round(top)}px`);
    }

    if (cachedTurns.length === 0 && composer && !blocked && (settings.welcomeTagline || settings.replaceBrand)) {
      const isZh = lastLocale.toLowerCase().startsWith("zh");
      const hr = new Date().getHours();
      const autoGreeting = isZh
        ? (hr < 12 ? "早上好" : hr < 18 ? "下午好" : "晚上好")
        : (hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening");
      const greetingText = settings.welcomeTagline || `✦ ${autoGreeting}`;
      if (welcomeEl.textContent !== greetingText) welcomeEl.textContent = greetingText;
      welcomeEl.style.fontFamily = '"Anthropic Serif", "ClaudeStyle Serif", "Noto Serif SC", "Songti SC", Georgia, serif';
      welcomeEl.style.fontSize = settings.welcomeTagline ? "" : "24px";
      welcomeEl.style.fontWeight = "400";
      welcomeEl.style.letterSpacing = isZh ? "0.01em" : "-0.02em";
      welcomeEl.style.display = "block";
    } else {
      welcomeEl.style.display = "none";
    }

    if (opts?.dragOnly) return;
    const frame = { blocked, composer };
    chatUx.tick(info);
    effects.tick(frame);
    workspaceUx.tick(frame);
  }

  function applyVisuals() {
    syncDomMarks();
    syncDynamicCss();
    applyPaletteVars();
    const blocked = isOverlayBlockingChat();
    lastFrameBlocked = blocked;
    syncNavigatorRail(blocked);
    chatUx.update();
    effects.update({ blocked });
    workspaceUx.update({ blocked });
    effortPicker.refresh();
    updatePetPlacementAndState(blocked);
  }

  let lastRefreshAt = 0;
  let refreshThrottleTimer = null;

  function runRefreshPass() {
    lastRefreshAt = Date.now();
    if (api.signal.aborted) return;
    applyPaletteVars();
    const blocked = isOverlayBlockingChat();
    syncNavigatorRail(blocked);
    updatePetPlacementAndState(blocked);
  }

  function scheduleRefresh() {
    if (api.signal.aborted) return;
    const elapsed = Date.now() - lastRefreshAt;
    if (elapsed < 120) {
      if (refreshThrottleTimer === null) {
        refreshThrottleTimer = setTimeout(() => {
          refreshThrottleTimer = null;
          if (rafId === null && !api.signal.aborted) {
            rafId = requestAnimationFrame(() => {
              rafId = null;
              runRefreshPass();
            });
          }
        }, 120 - elapsed);
      }
      return;
    }
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      runRefreshPass();
    });
  }

  function scheduleScrollRefresh() {
    if (scrollRafId !== null || api.signal.aborted) return;
    scrollRafId = requestAnimationFrame(() => {
      scrollRafId = null;
      if (api.signal.aborted) return;
      syncNavigatorRail(lastFrameBlocked);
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
  window.visualViewport?.addEventListener("scroll", scheduleScrollRefresh, { passive: true });
  doc.addEventListener("scroll", scheduleScrollRefresh, { capture: true, passive: true });

  const observer = new MutationObserver((records) => {
    if (doc.hidden) return;
    // Ignore mutations inside our own overlay/style nodes to prevent self-triggering loops.
    const external = records.some(
      (rec) =>
        rec.target !== overlayRoot &&
        rec.target !== styleEl &&
        rec.target !== overlayStyleEl &&
        rec.target !== fontsStyleEl &&
        !overlayRoot.contains(rec.target)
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
  }, 1000);

  api.track(() => {
    doc.removeEventListener("input", onInputOrKey, true);
    doc.removeEventListener("keydown", onInputOrKey, true);
    doc.removeEventListener("visibilitychange", onVisibilityOrRoute);
    window.removeEventListener("popstate", onVisibilityOrRoute);
    window.removeEventListener("hashchange", onVisibilityOrRoute);
    window.removeEventListener("resize", scheduleRefresh);
    window.visualViewport?.removeEventListener("resize", scheduleRefresh);
    window.visualViewport?.removeEventListener("scroll", scheduleScrollRefresh);
    doc.removeEventListener("scroll", scheduleScrollRefresh, { capture: true });
    observer.disconnect();
    clearInterval(tickInterval);
    if (refreshThrottleTimer !== null) clearTimeout(refreshThrottleTimer);
    if (rafId !== null) cancelAnimationFrame(rafId);
    if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
    if (hostType === "web" && doc.documentElement) {
      doc.documentElement.style.removeProperty("background-color");
    }
    pet.destroy();
    chatUx.destroy();
    effects.destroy();
    workspaceUx.destroy();
    effortPicker.destroy();
    closeAudioContext();
    if (typeof api.dom?.unmark === "function") {
      for (const [key] of activeMarks) {
        try {
          api.dom.unmark(doc.documentElement, key);
        } catch {
          // Ignore unmark errors on teardown.
        }
      }
    }
    activeMarks.clear();
    if (styleEl.isConnected) styleEl.remove();
    if (overlayStyleEl.isConnected) overlayStyleEl.remove();
    if (fontsStyleEl.isConnected) fontsStyleEl.remove();
    if (overlayRoot.isConnected) overlayRoot.remove();
  });

  // Apply default marks synchronously before async storage resolves to prevent startup FOUC flash
  syncDomMarks();
  syncDynamicCss();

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
    let activeSessions = [];
    let activeSessionTitles = new Set();

    function scanTreeSnapshot(node) {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) {
        for (const item of node) scanTreeSnapshot(item);
        return;
      }
      const status = String(node.status || node.state || node.runState || "").toLowerCase();
      if (/running|streaming|in_progress|working|busy|active_turn/.test(status)) {
        treeRunning = true;
        const title = String(node.title || node.name || node.label || node.id || "").trim().slice(0, 64);
        if (title && !activeSessionTitles.has(title)) {
          activeSessionTitles.add(title);
          activeSessions.push({ title });
        }
      }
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
      getActiveSessions: () => activeSessions,
    });

    if (api.threads && typeof api.threads.watchTree === "function") {
      try {
        const stopTree = api.threads.watchTree((snapshot) => {
          treeRunning = false;
          treeConducting = false;
          treeApproval = false;
          treeError = false;
          activeSessions = [];
          activeSessionTitles = new Set();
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
