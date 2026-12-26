// Shared editorial palettes (aligned with dsh-claude-style tokens.json),
// mascot definitions, settings normalization, and dynamic host CSS synthesis.

export const PRESETS = [
  {
    id: "claude",
    name: { en: "Claude", "zh-CN": "Claude 纯白/墨黑" },
    tagline: {
      en: "Claude Desktop's clean white canvas, carbon ink & terracotta",
      "zh-CN": "还原原版 Claude Desktop 纯白画布、石墨墨色与暖陶土橙",
    },
    accent: "#D97757",
    accentHover: { light: "#C46343", dark: "#EB9170" },
    accentActive: { light: "rgba(246, 136, 98, 0.26)", dark: "rgba(217, 119, 87, 0.30)" },
    accentTint: { light: "#F6DED7", dark: "#48261B" },
    brandText: { light: "#FFFFFF", dark: "#FBFBFB" },
    light: {
      bg: "#FFFFFF",
      surface: "#FFFFFF",
      elevated: "#FFFFFF",
      surface3: "#FFFFFF",
      overlay: "#FFFFFF",
      sidebar: "#FAFAFA",
      inputSurface: "#FFFFFF",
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
      inputSurface: "#141414",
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
    brandText: { light: "#FBFCFF", dark: "#F2F7FF" },
    light: {
      bg: "#FBFCFF",
      surface: "#FBFCFF",
      elevated: "#FBFCFF",
      surface3: "#FCFDFF",
      overlay: "#FFFFFF",
      sidebar: "#F7F9FF",
      inputSurface: "#FFFFFF",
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
      border: "#E5E6E9",
      border2: "#DBDCDE",
      border3: "#CCCDCF",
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
      inputSurface: "#0E1117",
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
    brandText: { light: "#F7F1E3", dark: "#FFFDF7" },
    light: {
      bg: "#F7F1E3",
      surface: "#F7F1E3",
      elevated: "#F7F1E3",
      surface3: "#F8F2E4",
      overlay: "#F5F5F5",
      sidebar: "#F7F0E1",
      inputSurface: "#F5F5F5",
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
      inputSurface: "#171511",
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
    brandText: { light: "#F7FBF7", dark: "#F5FDF8" },
    light: {
      bg: "#F7FBF7",
      surface: "#F7FBF7",
      elevated: "#F7FBF7",
      surface3: "#F8FCF8",
      overlay: "#FDFDFD",
      sidebar: "#F6FBF6",
      inputSurface: "#FDFDFD",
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
      border: "#E1E5E1",
      border2: "#D7DBD7",
      border3: "#C8CCC8",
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
      inputSurface: "#101512",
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
    brandText: { light: "#FAF8FF", dark: "#FAF7FF" },
    light: {
      bg: "#FAF8FF",
      surface: "#FAF8FF",
      elevated: "#FAF8FF",
      surface3: "#FBF9FF",
      overlay: "#FDFDFD",
      sidebar: "#FAF7FF",
      inputSurface: "#FDFDFD",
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
      border: "#E4E2E9",
      border2: "#DAD8DE",
      border3: "#CBC9CF",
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
      inputSurface: "#131119",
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
    brandText: { light: "#FDF1F2", dark: "#FFF7FA" },
    light: {
      bg: "#FDF1F2",
      surface: "#FDF1F2",
      elevated: "#FDF1F2",
      surface3: "#FEF2F3",
      overlay: "#F8F8F8",
      sidebar: "#FEF0F1",
      inputSurface: "#F8F8F8",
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
      inputSurface: "#171113",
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

export const MASCOTS = [
  { id: "crab", name: { en: "Clawd Crab", "zh-CN": "Clawd 像素蟹" }, tagline: { en: "Original dsh-claude-style pixel crab (19 animations)", "zh-CN": "原版 dsh-claude-style 像素蟹（19 组动画 + 互动戳一戳）" } },
  { id: "deepy", name: { en: "Deepy Whale", "zh-CN": "Deepy 小鲸鱼" }, tagline: { en: "Original pixel whale with animated water spout", "zh-CN": "原版 Deepy 像素小鲸鱼（喷水、思考与打盹动画）" } },
  { id: "whalegirl", name: { en: "Whale Girl", "zh-CN": "鲸娘" }, tagline: { en: "Original pixel whale-hoodie companion", "zh-CN": "原版像素鲸娘（独立帧节奏与互动动画）" } },
  { id: "spark", name: { en: "Claude Spark", "zh-CN": "星芒火花" }, tagline: { en: "Editorial 8-ray sunburst emblem", "zh-CN": "极简编辑风八角星芒徽记" } },
  { id: "off", name: { en: "Hidden", "zh-CN": "关闭小宠物" }, tagline: { en: "Disable floating pet overlay", "zh-CN": "不在主界面展示桌面小宠物" } },
];

export const PET_STATES = [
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

export const RECOMMENDED_FONTS = Object.freeze({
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

export const DEFAULT_SETTINGS = Object.freeze({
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
  useHostWallpaper: true,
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
  frostedMenus: false,
  highContrast: false,
  cornerStyle: "default",
  sidebarPeek: true,
  ongoingIndicator: "breathe",
  ongoingIndicatorSide: "left",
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

export function sanitizeHex(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed.toUpperCase() : "";
}

export function hexToRgb(hex) {
  const clean = sanitizeHex(hex);
  if (!clean) return null;
  const n = parseInt(clean.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function relativeLuminance(hex) {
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

export function contrastRatio(hexA, hexB) {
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

export function sanitizeFontStack(raw) {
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

export function sanitizeBrandDataUrl(raw) {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2_800_000) return "";
  if (/^data:image\/(png|webp|svg\+xml|jpeg);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed;
  }
  return "";
}

export function normalizePaletteSchemes(raw) {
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

export function createCustomScheme(baseId = "claude", name = "New Scheme") {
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

export function normalizeSettings(raw) {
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
    useHostWallpaper: typeof input.useHostWallpaper === "boolean" ? input.useHostWallpaper : DEFAULT_SETTINGS.useHostWallpaper,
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

export function getPreset(id) {
  return PRESETS.find((p) => p.id === id) || PRESETS[0];
}

export function resolvePalette(settings) {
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

export function pickText(value, locale) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  const isZh = typeof locale === "string" && locale.toLowerCase().startsWith("zh");
  return (isZh ? value["zh-CN"] : value.en) || value.en || value["zh-CN"] || "";
}

const INTER_LATIN_UNICODE_RANGE =
  "U+000D, U+0020-007E, U+00A0-017F, U+0192, U+01CD-01D4, U+01E2-01EB, U+01F4-01FF, U+0218-021B, U+0227, U+022F-0237, U+0245, U+0259, U+028C, U+02B0-02BC, U+02C6-02C7, U+02CD, U+02D8-02DD, U+02E1-02E3, U+0300-0304, U+0306-0313, U+0323-0328, U+0331, U+03A9, U+03C0, U+1D37-1D39, U+1D43-1D5B, U+1D9C-1DA0, U+1DBB, U+1E02-1EF3, U+2002-200B, U+2012-2015, U+2018-2022, U+2026, U+2030-2034, U+2039-203D, U+2044, U+2070-208E, U+20AC, U+2122, U+2153-215F, U+2190-2193, U+2196-2199, U+2202, U+2206, U+220F, U+2211-2212, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+2329-232A, U+25CA, U+25E6, U+2E18, U+2E3A-2E3B, U+FB01-FB02";
const SERIF_LATIN_UNICODE_RANGE =
  "U+0020-007E, U+00A0-00B4, U+00B6-017F, U+01CD-01D4, U+01E2-01EB, U+01F4-01FF, U+0218-021B, U+0227, U+022F-0237, U+0245, U+0259, U+028C, U+02B0-02BC, U+02C6-02C7, U+02CD, U+02D8-02DD, U+02E1-02E3, U+0300-0304, U+0306-0313, U+0323-0328, U+0331, U+1D37-1D39, U+1D43-1D5B, U+1D9C-1DA0, U+1DBB, U+1E02-1EF3, U+2002-200B, U+2012-2015, U+2018-2022, U+2026, U+2030-2034, U+2039-203D, U+2044, U+2070-208E, U+20AC, U+2122, U+2153-215F, U+2212, U+2329-232A, U+25E6, U+2E18, U+2E3A-2E3B, U+E101-E116, U+FB00-FB04";
const INTER_CYRILLIC_UNICODE_RANGE =
  "U+0301, U+0400-0479, U+0480-049D, U+04A0-04FF, U+052F, U+20B4, U+2116, U+2DFF, U+A69F";
const SERIF_CYRILLIC_UNICODE_RANGE =
  "U+0301, U+0400-052F, U+1C80-1C88, U+20B4, U+2116, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F";

export function buildBundledFontsCssFromMap(urls) {
  if (!urls || typeof urls !== "object") return "";
  const rules = [];
  if (urls.inter) {
    rules.push(`@font-face { font-family: "ClaudeStyle Inter"; src: url("${urls.inter}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: ${INTER_LATIN_UNICODE_RANGE}; }`);
  }
  if (urls.interCyrillic) {
    rules.push(`@font-face { font-family: "ClaudeStyle Inter"; src: url("${urls.interCyrillic}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: ${INTER_CYRILLIC_UNICODE_RANGE}; }`);
  }
  if (urls.serif) {
    rules.push(`@font-face { font-family: "ClaudeStyle Serif"; src: url("${urls.serif}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: ${SERIF_LATIN_UNICODE_RANGE}; }`);
  }
  if (urls.serifCyrillic) {
    rules.push(`@font-face { font-family: "ClaudeStyle Serif"; src: url("${urls.serifCyrillic}") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: ${SERIF_CYRILLIC_UNICODE_RANGE}; }`);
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
  if (urls.anthropicSans) {
    rules.push(`@font-face { font-family: "Anthropic Sans"; src: url("${urls.anthropicSans}") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }`);
  }
  if (urls.anthropicSerif) {
    rules.push(`@font-face { font-family: "Anthropic Serif"; src: url("${urls.anthropicSerif}") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }`);
  }
  if (urls.anthropicMono) {
    rules.push(`@font-face { font-family: "Anthropic Mono"; src: url("${urls.anthropicMono}") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }`);
  }
  return rules.join("\n");
}

export async function loadBundledFontsCss(resolveAssetUrl) {
  if (typeof resolveAssetUrl !== "function") return "";
  const safe = async (rel) => {
    try {
      const val = await Promise.resolve(resolveAssetUrl(rel));
      return typeof val === "string" && val.length > 0 ? val : null;
    } catch {
      return null;
    }
  };
  const [inter, interCyrillic, serif, serifCyrillic, mono, monoItalic, pixel, anthropicSans, anthropicSerif, anthropicMono] = await Promise.all([
    safe("assets/fonts/InterVariable.woff2"),
    safe("assets/fonts/InterCyrillicVariable.woff2"),
    safe("assets/fonts/NotoSerifVariable.woff2"),
    safe("assets/fonts/NotoSerifCyrillicVariable.woff2"),
    safe("assets/fonts/JetBrainsMonoVariable.woff2"),
    safe("assets/fonts/JetBrainsMonoItalicVariable.woff2"),
    safe("assets/fonts/ClaudeStylePixel.woff2"),
    safe("assets/fonts/AnthropicSansWebText.woff2"),
    safe("assets/fonts/AnthropicSerifWebText.woff2"),
    safe("assets/fonts/AnthropicMonoWeb.woff2"),
  ]);
  return buildBundledFontsCssFromMap({
    inter,
    interCyrillic,
    serif,
    serifCyrillic,
    mono,
    monoItalic,
    pixel,
    anthropicSans,
    anthropicSerif,
    anthropicMono,
  });
}

function formatCssFontList(stack, fallback) {
  if (!Array.isArray(stack) || stack.length === 0) return "";
  const quoted = stack.map((f) => (/^[a-zA-Z-]+$/.test(f) ? f : `"${f}"`)).join(", ");
  return `${quoted}, ${fallback}`;
}

export function buildDynamicHostCss(settings, target, fontsCss = "") {
  const s = normalizeSettings(settings);
  const p = resolvePalette(s);
  const lines = [];
  if (typeof fontsCss === "string" && fontsCss.length > 0) lines.push(fontsCss);
  const widthPx = s.conversationWidth === "0.6" ? "560px" : s.conversationWidth === "0.7" ? "640px" : s.conversationWidth === "0.85" ? "780px" : "";
  const bgOpacity = Number(s.backgroundOpacity);
  const uiScale = Number(s.interfaceFontSize) / 100;
  const glassBlurPx = Number(s.sidebarGlassBlur) || 22;
  const bgBlurPx = Number(s.backgroundBlur) || 0;
  const rootSel = target === "desktop" ? "html[data-cx-claude-style-active]" : "html[data-cx-ext-claude-style-active]";
  lines.push(`${rootSel} { --cs-sidebar-blur: ${glassBlurPx}px; --cs-bg-blur: ${bgBlurPx}px; }`);

  // Built-in Ambient Theme Backgrounds (when enabled, renders on fixed non-scrolling backdrop plate)
  const hasThemeBg = !s.useHostWallpaper && s.themePreset !== "off" && s.themeBackground !== "none" && (s.themeBackground !== "custom" || Boolean(s.customBgDataUrl));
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
  const lightCanvas = s.useHostWallpaper ? "transparent" : bgOpacity < 100 ? `color-mix(in srgb, ${p.light.bg} ${bgOpacity}%, transparent)` : p.light.bg;
  const darkCanvas = s.useHostWallpaper ? "transparent" : bgOpacity < 100 ? `color-mix(in srgb, ${p.dark.bg} ${bgOpacity}%, transparent)` : p.dark.bg;

  if (target === "desktop") {
    if (s.useHostWallpaper || hasPaletteOverride || (s.themePreset !== "off" && bgOpacity < 100)) {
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
  } else {
    if (s.useHostWallpaper || hasPaletteOverride || (s.themePreset !== "off" && bgOpacity < 100)) {
      lines.push(`
        ${rootSel} body {
          --dsw-alias-brand-primary: ${p.accent};
          --dsw-alias-brand-text: ${p.brandText.light};
          --dsw-alias-state-business-primary: ${p.accent};
          --dsw-alias-state-business-tertiary: ${p.accentTint.light};
          --dsw-alias-button-primary-fill: ${p.accent};
          --dsw-alias-button-primary-hover: ${p.accentHover.light};
          --dsw-alias-label-primary-foreground: #FFFFFF;
          --dsw-alias-link: ${p.light.link};
          --cs-prose-link: ${p.light.proseLink};
          --dsw-alias-bg-base: ${lightCanvas};
          --dsw-alias-bg-module-platform: ${lightCanvas};
          --dsw-specific-sidebar-fill: transparent;
          --dsw-alias-bg-layer-1: ${p.light.codeBg};
          --dsw-alias-markdown-code-block: ${p.light.codeBg};
          --dsw-specific-input-major: ${p.light.inputSurface};
          --dsw-specific-bubble: ${p.light.userBubble};
        }
        ${rootSel} body[data-ds-dark-theme],
        ${rootSel} body.ds-dark-theme {
          --dsw-alias-brand-text: ${p.brandText.dark};
          --dsw-alias-state-business-tertiary: ${p.accentTint.dark};
          --dsw-alias-button-primary-hover: ${p.accentHover.dark};
          --dsw-alias-label-primary-foreground: #FBFBFB;
          --dsw-alias-link: ${p.dark.link};
          --cs-prose-link: ${p.dark.proseLink};
          --dsw-alias-bg-base: ${darkCanvas};
          --dsw-alias-bg-module-platform: ${darkCanvas};
          --dsw-specific-sidebar-fill: transparent;
          --dsw-alias-bg-layer-1: ${p.dark.codeBg};
          --dsw-alias-markdown-code-block: ${p.dark.codeBg};
          --dsw-alias-border-l1: ${p.dark.border};
          --dsw-alias-border-l2: ${p.dark.border2};
          --dsw-specific-input-major: ${p.dark.inputSurface};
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
