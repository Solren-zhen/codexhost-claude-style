// Shared live companion engine for Desktop (`desktop`) and Web (`web`).
// Fixes dark-theme attribute detection, user-turn outline filtering, scroll diffing,
// keyboard turn jumping (Alt+ArrowUp / Alt+ArrowDown), and clean AbortSignal teardown.

import {
  DEFAULT_SETTINGS,
  buildDynamicHostCss,
  loadBundledFontsCss,
  normalizeSettings,
  pickText,
  resolvePalette,
} from "./presets.mjs";
import { PET_CSS, createAnimatedPet } from "./pet.mjs";
import { closeAudioContext, playCue } from "./sound.mjs";
import { CHAT_UX_CSS, createChatUxEngine } from "./chat-ux.mjs";
import { EFFECTS_CSS, createEffectsEngine, sendSystemNotification } from "./effects.mjs";
import { EFFORT_PICKER_CSS, createEffortPickerPolish } from "./effort-picker.mjs";
import { WORKSPACE_UX_CSS, createWorkspaceUxEngine } from "./workspace-ux.mjs";

export const OVERLAY_CSS = `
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
.cs-pet-perch[data-hidden="true"] * {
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

const MODAL_SELECTOR = [
  '[role="dialog"][aria-modal="true"]',
  "[data-settings-dialog]",
  "[data-settings-page]",
  '[data-cx-region="settings"]',
  '[data-cx-region="extensions"]',
  "[data-cx-extension-page]",
  "[data-extension-page]",
  "[data-host-extension-page]",
  "[data-plugins-section]",
  "[data-roles-page]",
  "[data-schedules-page]",
  "[data-session-import-page]",
].join(", ");

const WEB_COMPOSER_SELECTOR = "[data-composer-card], [data-composer-dock], [data-composer-input]";
const DESKTOP_COMPOSER_SELECTOR =
  "[data-codex-composer], [data-codex-composer-root], [data-composer-body], [data-chatgpt-composer]";
const USER_TURN_SELECTOR_WEB =
  '[data-chat-turn][data-chat-flow-kind="user"], [data-chat-turn][data-chat-flow-kind="steering"]';
const USER_TURN_SELECTOR_DESKTOP = '[data-message-author-role="user"]';
const CHAT_NODE_SELECTOR = [
  "[data-chat-turn]",
  "[data-message-author-role]",
  "[data-chat-flow-kind]",
  "[data-chat-group-part]",
  '[data-variant="think"]',
  "[data-step-process]",
  "[data-turn-process]",
  "[data-tool-call]",
  "[data-tool-name]",
].join(", ");
const COMPOSER_OR_MENU_SELECTOR = [
  "[data-codex-composer]",
  "[data-codex-composer-root]",
  "[data-composer-card]",
  "[data-composer-dock]",
  "[data-composer-input]",
  '[role="menu"]',
  '[role="listbox"]',
  '[role="dialog"]',
  '[aria-haspopup="menu"]',
  '[data-testid*="model" i]',
].join(", ");
const SIDEBAR_SELECTOR =
  'aside[data-cx-region="sidebar"], [data-cx-region="sidebar"], aside, nav[class*="sidebar"], [data-sidebar]';
const LAYOUT_NODE_SELECTOR = [
  MODAL_SELECTOR,
  '[data-layout-center-col]',
  '[data-cx-region="conversation"]',
  '[data-sidebar-collapsed]',
  '[class*="resize-handle"]',
  '[class*="width-handle"]',
  '[role="separator"][aria-orientation="vertical"]',
].join(", ");
const MENU_NODE_SELECTOR = '[role="menu"], [role="listbox"], [role="dialog"], [aria-haspopup="menu"], [data-testid*="model" i]';
const HOST_NAV_MARK_SELECTOR = [
  'button[data-index][aria-label*="用户消息"]',
  'button[data-index][aria-label*="user message" i]',
  '[role="button"][data-index][aria-label*="用户消息"]',
  '[role="button"][data-index][aria-label*="user message" i]',
].join(", ");
const ROOT_OBSERVED_ATTRIBUTES = [
  "data-windows-titlebar",
  "data-codexhost-shell",
  "data-tauri-shell",
  "data-platform",
  "data-dsh-os",
  "data-fullscreen",
];
const SUBTREE_OBSERVED_ATTRIBUTES = [
  "data-theme",
  "data-ds-dark-theme",
  "data-chat-running",
  "data-conversation-session",
  "data-approval-key",
  "data-question-key",
  "data-codexhost-wallpaper",
  "data-sidebar-collapsed",
  "data-session-running",
  "data-thread-running",
  "data-running",
  "data-chat-flow-kind",
  "data-chat-turn",
  "data-chat-group-part",
  "data-variant",
  "data-tool-call",
  "data-tool-name",
  "data-compacting",
  "data-error-state",
  "data-subagent",
  "data-subagent-group",
  "data-step-process",
  "data-turn-process",
  "aria-label",
  "aria-current",
  "aria-expanded",
  "aria-checked",
  "aria-selected",
  "aria-disabled",
  "disabled",
  "hidden",
  "role",
];

export function isWebDarkDocument(doc) {
  const body = doc?.body;
  if (!body) return false;
  if (body.hasAttribute("data-ds-dark-theme")) {
    return body.getAttribute("data-ds-dark-theme") !== "false";
  }
  return Boolean(body.classList?.contains("ds-dark-theme"));
}

export function collectConversationTurns(doc, hostType) {
  const nodes = hostType === "desktop"
    ? [...doc.querySelectorAll(USER_TURN_SELECTOR_DESKTOP)]
    : [...doc.querySelectorAll(USER_TURN_SELECTOR_WEB)];

  const out = [];
  for (const node of nodes) {
    if (typeof node.closest === "function" && node.closest("[hidden]")) continue;
    const text = (node.textContent || "").replace(/\s+/g, " ").trim();
    if (!text) continue;
    out.push({ el: node, preview: text.slice(0, 72) });
  }
  return out;
}

export function startHostCompanion(config) {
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
  let navBuilt = false;
  let navObserver = null;
  let navObservedTurns = [];
  let navIndexByEl = new WeakMap();
  let lastHighlightedTurnIndex = -1;
  let lastNavLocale = "";
  let lastNavPosition = "";
  let navFallbackRaf = null;
  let hostNavMode = false;
  let hostMarksDirty = true;
  let lastHostMarkSignature = "";
  let lastConversationSessionKey = "";
  let pendingHostNavActiveIndex = null;
  let maxSeenTurnId = 0;
  const hostTurnOrdinal = new Map();
  const hostPreviewByOrdinal = new Map();
  let lastPaletteSignature = "";
  let lastLocale = doc.documentElement?.lang || navigator.language || "en";
  let lastFrameBlocked = false;
  let lastFrameComposer = null;
  let lastInfo = { running: false, conducting: false, approval: false, error: false };
  let lastPetStateSig = "";
  let lastPetPlacementSig = "";
  let lastWelcomeSig = "";
  let petTransitionTimer = null;
  let flushRafId = null;
  let flushTimer = null;
  let virtualChatTimer = null;
  let virtualChatPending = false;
  const lastSubsystemRun = Object.create(null);
  const dirty = {
    palette: false,
    layout: false,
    overlay: false,
    composer: false,
    nav: false,
    chat: false,
    effects: false,
    workspace: false,
    effort: false,
    state: false,
    pet: false,
  };
  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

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

  const onNavClick = (event) => {
    const target = event.target instanceof Element ? event.target.closest("[data-turn-index], [data-cs-nav-bottom]") : null;
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    if (target.hasAttribute("data-cs-nav-bottom")) {
      const last = cachedTurns.length - 1;
      if (last >= 0) scrollToTurn(last);
      return;
    }
    const index = Number(target.getAttribute("data-turn-index"));
    if (Number.isInteger(index)) scrollToTurn(index);
  };
  navTicks.addEventListener("click", onNavClick);
  navDrawer.addEventListener("click", onNavClick);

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
    if (settings.useHostWallpaper) desired.add(`${markPrefix}host-wallpaper`);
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

    const overlayVars = {
      "--cs-ov-accent": palette.accent,
      "--cs-ov-ink": scheme.text,
      "--cs-ov-muted": scheme.muted,
      "--cs-ov-surface": dark ? "rgba(33, 33, 33, 0.92)" : "rgba(255, 255, 255, 0.94)",
      "--cs-ov-border": scheme.border,
    };
    // Publish the overlay palette on <html> as well, so host composer controls
    // (model trigger, effort accents) that live outside .cs-overlay-layer inherit
    // the correct light/dark surface instead of falling back to white.
    for (const [key, value] of Object.entries(overlayVars)) {
      overlayRoot.style.setProperty(key, value);
      doc.documentElement?.style.setProperty(key, value);
    }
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
    for (const node of doc.querySelectorAll(MODAL_SELECTOR)) {
      const rect = node.getBoundingClientRect();
      if (rect.width >= 200 && rect.height >= 160 && rect.bottom > 0 && rect.top < window.innerHeight) {
        const cs = window.getComputedStyle(node);
        if (cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05) {
          return true;
        }
      }
    }
    return false;
  }

  function findVisibleComposer(blockedOverride) {
    const blocked = blockedOverride !== undefined ? Boolean(blockedOverride) : isOverlayBlockingChat();
    if (blocked) return null;
    const selector = hostType === "desktop" ? DESKTOP_COMPOSER_SELECTOR : WEB_COMPOSER_SELECTOR;
    for (const el of doc.querySelectorAll(selector)) {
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
    return null;
  }

  function setNavDisplay(visible) {
    const next = visible ? "flex" : "none";
    if (navRail.style.display !== next) navRail.style.display = next;
  }

  function setActiveTurn(index, opts = {}) {
    if (cachedTurns.length === 0) {
      activeTurnIndex = 0;
      lastHighlightedTurnIndex = -1;
      return;
    }
    const clamped = Math.max(0, Math.min(cachedTurns.length - 1, index));
    const prev = lastHighlightedTurnIndex;
    activeTurnIndex = clamped;
    if (!opts.force && !opts.initial && prev === clamped) return;
    const setActive = (el, active) => {
      if (!el) return;
      if (active) {
        if (el.getAttribute("data-active") !== "true") el.setAttribute("data-active", "true");
      } else if (el.hasAttribute("data-active")) {
        el.removeAttribute("data-active");
      }
    };
    if (opts.initial || opts.force || prev < 0) {
      for (let i = 0; i < navTicks.children.length; i += 1) setActive(navTicks.children[i], i === clamped);
      for (let i = 1; i < navDrawer.children.length; i += 1) setActive(navDrawer.children[i], i - 1 === clamped);
    } else {
      setActive(navTicks.children[prev], false);
      setActive(navTicks.children[clamped], true);
      setActive(navDrawer.children[prev + 1], false);
      setActive(navDrawer.children[clamped + 1], true);
    }
    lastHighlightedTurnIndex = clamped;
  }

  function parseTurnId(el) {
    const raw = el?.getAttribute?.("data-chat-turn") || el?.getAttribute?.("data-chat-seq") || "";
    const id = Number(raw);
    return Number.isFinite(id) && id > 0 ? id : 0;
  }

  function noteTurnId(el) {
    const id = parseTurnId(el);
    if (id > maxSeenTurnId) maxSeenTurnId = id;
    return id;
  }

  function parseHostMarkIndex(mark) {
    const index = Number(mark?.getAttribute?.("data-index"));
    return Number.isFinite(index) && index >= 0 ? index : -1;
  }

  function hostMarkPreview(mark, index, isZh) {
    const raw = String(mark?.getAttribute?.("aria-label") || "").replace(/^\s*(?:跳转到|jump to)\s*/i, "").trim();
    if (raw) return raw;
    return isZh ? `用户消息 ${index + 1}` : `User message ${index + 1}`;
  }

  function refreshHostPreviews(hostMarks) {
    const visible = collectConversationTurns(doc, hostType)
      .map((turn) => ({ ...turn, turnId: parseTurnId(turn.el) }))
      .filter((turn) => turn.turnId > 0);
    if (visible.length === 0) return;
    const total = hostMarks.length;
    if (visible.length === total) {
      visible.sort((a, b) => a.turnId - b.turnId).forEach((turn, index) => {
        hostTurnOrdinal.set(turn.turnId, index);
        hostPreviewByOrdinal.set(index, turn.preview);
      });
      return;
    }
    const used = new Set();
    for (const turn of visible) {
      const ordinal = hostTurnOrdinal.get(turn.turnId);
      if (Number.isInteger(ordinal) && ordinal >= 0 && ordinal < total) {
        used.add(ordinal);
        hostPreviewByOrdinal.set(ordinal, turn.preview);
      }
    }
    const unmapped = visible
      .filter((turn) => !hostTurnOrdinal.has(turn.turnId))
      .sort((a, b) => a.turnId - b.turnId);
    if (unmapped.length === 0) return;
    const free = [];
    for (let i = 0; i < total; i += 1) {
      if (!used.has(i)) free.push(i);
    }
    if (free.length === 0) return;
    const scroller = doc.querySelector("[data-conversation-scroll]");
    const nearBottom = scroller ? scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop < 100 : false;
    const nearTop = scroller ? scroller.scrollTop < 100 : false;
    const candidates = nearBottom
      ? free.slice(Math.max(0, free.length - unmapped.length))
      : nearTop
        ? free.slice(0, unmapped.length)
        : free;
    unmapped.forEach((turn, index) => {
      const ordinal = candidates[index] ?? free[index];
      if (ordinal === undefined) return;
      hostTurnOrdinal.set(turn.turnId, ordinal);
      hostPreviewByOrdinal.set(ordinal, turn.preview);
    });
  }

  function scrollToTurn(index) {
    if (cachedTurns.length === 0) return;
    const clamped = Math.max(0, Math.min(cachedTurns.length - 1, index));
    setActiveTurn(clamped);
    const turn = cachedTurns[clamped];
    if (turn.hostMark) {
      turn.el.click();
      return;
    }
    turn.el.scrollIntoView({
      behavior: settings.reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  function ensureNavObserver() {
    if (navObserver || typeof IntersectionObserver !== "function") return navObserver;
    navObserver = new IntersectionObserver((entries) => {
      if (!settings.navigatorRail || lastFrameBlocked || cachedTurns.length === 0) return;
      let intersecting = -1;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const index = navIndexByEl.get(entry.target);
        if (index !== undefined) intersecting = Math.max(intersecting, index);
      }
      if (intersecting >= 0) setActiveTurn(intersecting);
    }, {
      root: null,
      rootMargin: "-38% 0px -62% 0px",
      threshold: 0,
    });
    return navObserver;
  }

  function disconnectNavObserver() {
    navObserver?.disconnect();
    navObservedTurns = [];
    navIndexByEl = new WeakMap();
  }

  function observeNavTurns(turns) {
    const observer = ensureNavObserver();
    if (!observer) return;
    observer.disconnect();
    navObservedTurns = turns;
    navIndexByEl = new WeakMap();
    for (let i = 0; i < turns.length; i += 1) {
      navIndexByEl.set(turns[i].el, i);
      observer.observe(turns[i].el);
    }
  }

  function updateNavActiveFallback() {
    navFallbackRaf = null;
    if (!settings.navigatorRail || lastFrameBlocked || hostNavMode || cachedTurns.length === 0) return;
    const midY = window.innerHeight * 0.38;
    let bestIdx = activeTurnIndex;
    for (let i = 0; i < cachedTurns.length; i += 1) {
      const r = cachedTurns[i].el.getBoundingClientRect();
      if (r.top <= midY && r.bottom >= 0) bestIdx = i;
    }
    setActiveTurn(bestIdx);
  }

  function scheduleNavFallback() {
    if (navObserver || hostNavMode || navFallbackRaf !== null || api.signal.aborted) return;
    navFallbackRaf = requestAnimationFrame(updateNavActiveFallback);
  }

  function rebuildNavigator(turns, isZh, nextActive) {
    cachedTurns = turns;
    activeTurnIndex = Math.max(0, Math.min(turns.length - 1, nextActive));
    navTicks.replaceChildren();
    navDrawer.replaceChildren();

    const hd = doc.createElement("div");
    hd.className = "cs-nav-drawer-hd";
    const hdTitle = doc.createElement("span");
    hdTitle.textContent = isZh ? `对话大纲 (${turns.length})` : `Outline (${turns.length})`;
    const bottomBtn = doc.createElement("button");
    bottomBtn.type = "button";
    bottomBtn.className = "cs-pet-mini-btn";
    bottomBtn.setAttribute("data-cs-nav-bottom", "true");
    bottomBtn.textContent = isZh ? "↓ 底部" : "↓ Bottom";
    hd.appendChild(hdTitle);
    hd.appendChild(bottomBtn);
    navDrawer.appendChild(hd);

    turns.forEach((turn, i) => {
      const tick = doc.createElement("button");
      tick.type = "button";
      tick.className = "cs-nav-tick";
      tick.setAttribute("data-turn-index", String(i));
      tick.title = `#${i + 1} ${turn.preview}`;
      navTicks.appendChild(tick);

      const item = doc.createElement("button");
      item.type = "button";
      item.className = "cs-nav-item";
      item.setAttribute("data-turn-index", String(i));
      const num = doc.createElement("span");
      num.className = "cs-nav-num";
      num.textContent = `#${i + 1}`;
      const txt = doc.createElement("span");
      txt.className = "cs-nav-text";
      txt.textContent = turn.preview;
      item.appendChild(num);
      item.appendChild(txt);
      navDrawer.appendChild(item);
    });

    navBuilt = true;
    lastHighlightedTurnIndex = -1;
    setActiveTurn(activeTurnIndex, { initial: true });
  }

  function syncNavigatorRail(blockedOverride) {
    const blocked = blockedOverride !== undefined ? Boolean(blockedOverride) : lastFrameBlocked;
    if (!settings.navigatorRail || blocked) {
      setNavDisplay(false);
      disconnectNavObserver();
      cachedTurns = [];
      navBuilt = false;
      lastHighlightedTurnIndex = -1;
      lastNavLocale = "";
      lastNavPosition = "";
      return;
    }

    const isZh = lastLocale.toLowerCase().startsWith("zh");
    const localeKey = isZh ? "zh" : "en";
    const position = settings.turnNavPosition || "right-center";

    if (
      hostNavMode &&
      !hostMarksDirty &&
      Number.isInteger(pendingHostNavActiveIndex) &&
      cachedTurns.length > 0 &&
      cachedTurns[0]?.hostMark
    ) {
      const active = pendingHostNavActiveIndex;
      pendingHostNavActiveIndex = null;
      setNavDisplay(true);
      setActiveTurn(active);
      return;
    }

    const sessionKey = doc.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session") || "";
    if (sessionKey !== lastConversationSessionKey) {
      lastConversationSessionKey = sessionKey;
      maxSeenTurnId = 0;
      hostTurnOrdinal.clear();
      hostPreviewByOrdinal.clear();
      lastHostMarkSignature = "";
      pendingHostNavActiveIndex = null;
      hostMarksDirty = true;
      for (const el of doc.querySelectorAll("[data-chat-turn]")) noteTurnId(el);
    }

    const hostMarks = [...doc.querySelectorAll(HOST_NAV_MARK_SELECTOR)]
      .filter((mark) => !isPluginNode(mark))
      .sort((a, b) => parseHostMarkIndex(a) - parseHostMarkIndex(b));
    if (hostMarks.length > 0) {
      const markSignature = hostMarks
        .map((mark, index) => `${parseHostMarkIndex(mark)}:${mark.getAttribute("aria-label") || ""}:${index}`)
        .join("|");
      const sameHostMarkSet =
        hostNavMode &&
        localeKey === lastNavLocale &&
        markSignature === lastHostMarkSignature &&
        cachedTurns.length === hostMarks.length &&
        cachedTurns.every((turn) => turn.hostMark);
      if (navObservedTurns.length > 0) disconnectNavObserver();
      hostNavMode = true;
      const previewsComplete = hostMarks.every((_, index) => hostPreviewByOrdinal.has(index));
      if (!sameHostMarkSet || !previewsComplete) refreshHostPreviews(hostMarks);
      if (sameHostMarkSet) {
        for (let i = 0; i < hostMarks.length; i += 1) {
          cachedTurns[i].el = hostMarks[i];
          const preview = hostPreviewByOrdinal.get(i) || hostMarkPreview(hostMarks[i], i, isZh);
          if (cachedTurns[i].preview !== preview) {
            cachedTurns[i].preview = preview;
            if (navTicks.children[i]) navTicks.children[i].title = `#${i + 1} ${preview}`;
            const item = navDrawer.children[i + 1];
            const text = item?.querySelector?.(".cs-nav-text");
            if (text) text.textContent = preview;
          }
        }
        let active = pendingHostNavActiveIndex;
        if (!Number.isInteger(active)) {
          active = hostMarks.findIndex((mark) => mark.getAttribute("aria-current") === "true");
        }
        if (Number.isInteger(active) && active >= 0) setActiveTurn(active);
        pendingHostNavActiveIndex = null;
        hostMarksDirty = false;
        setNavDisplay(true);
        if (lastNavPosition !== position) {
          lastNavPosition = position;
          navRail.setAttribute("data-pos", position);
        }
        lastNavLocale = localeKey;
        return;
      }
      lastHostMarkSignature = markSignature;
      hostMarksDirty = false;
      const turns = hostMarks.map((mark, index) => ({
        el: mark,
        preview: hostPreviewByOrdinal.get(index) || hostMarkPreview(mark, index, isZh),
        hostMark: true,
      }));
      let nextActive = pendingHostNavActiveIndex;
      if (!Number.isInteger(nextActive)) {
        nextActive = hostMarks.findIndex((mark) => mark.getAttribute("aria-current") === "true");
      }
      if (nextActive < 0) nextActive = 0;
      rebuildNavigator(turns, isZh, nextActive);
      pendingHostNavActiveIndex = null;
      setNavDisplay(true);
      if (lastNavPosition !== position) {
        lastNavPosition = position;
        navRail.setAttribute("data-pos", position);
      }
      lastNavLocale = localeKey;
      return;
    }

    hostNavMode = false;
    lastHostMarkSignature = "";
    pendingHostNavActiveIndex = null;
    const turns = collectConversationTurns(doc, hostType);
    const sameTurns =
      navBuilt &&
      !cachedTurns.some((turn) => turn.hostMark) &&
      localeKey === lastNavLocale &&
      turns.length === cachedTurns.length &&
      turns.every((turn, index) => turn.el === cachedTurns[index]?.el && turn.preview === cachedTurns[index]?.preview);

    if (turns.length === 0) {
      setNavDisplay(false);
      disconnectNavObserver();
      cachedTurns = [];
      navBuilt = false;
      lastHighlightedTurnIndex = -1;
      lastNavLocale = localeKey;
      lastNavPosition = position;
      return;
    }

    if (!sameTurns) {
      const previousActiveEl = cachedTurns[activeTurnIndex]?.el;
      let nextActive = previousActiveEl ? turns.findIndex((turn) => turn.el === previousActiveEl) : -1;
      if (nextActive < 0) {
        const midY = window.innerHeight * 0.38;
        nextActive = turns.length - 1;
        for (let i = 0; i < turns.length; i += 1) {
          const r = turns[i].el.getBoundingClientRect();
          if (r.top <= midY && r.bottom >= 0) nextActive = i;
        }
      }
      rebuildNavigator(turns, isZh, nextActive);
      observeNavTurns(turns);
    } else if (navObservedTurns.length === 0) {
      observeNavTurns(turns);
    }

    setNavDisplay(true);
    if (lastNavPosition !== position) {
      lastNavPosition = position;
      navRail.setAttribute("data-pos", position);
    }
    lastNavLocale = localeKey;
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

  const effortPicker = createEffortPickerPolish({
    doc,
    getSettings: () => settings,
    signal: api.signal,
    observe: false,
  });

  function schedulePetTransition(now, nextState, info) {
    if (petTransitionTimer) {
      clearTimeout(petTransitionTimer);
      petTransitionTimer = null;
    }
    if (api.signal.aborted || doc.hidden) return;
    let transitionAt = 0;
    if (nextState === "happy") transitionAt = happyUntil;
    else if (nextState === "typing") transitionAt = typingUntil;
    else if (!info.running && nextState !== "sleeping") transitionAt = lastActivityAt + 75000;
    if (!transitionAt || transitionAt <= now) return;
    petTransitionTimer = setTimeout(() => {
      petTransitionTimer = null;
      if (!api.signal.aborted) markDirty({ state: true, pet: true });
    }, Math.max(50, transitionAt - now + 40));
  }

  function updatePetPlacementAndState(blockedOverride, opts = {}) {
    lastLocale = doc.documentElement?.lang || navigator.language || "en";
    const blocked = blockedOverride !== undefined ? Boolean(blockedOverride) : lastFrameBlocked;
    lastFrameBlocked = blocked;
    const composer = opts.composer !== undefined ? opts.composer : lastFrameComposer;
    lastFrameComposer = composer;
    const info = opts.info || lastInfo || (typeof detectState === "function"
      ? detectState(doc)
      : { running: false, conducting: false, approval: false, error: false });
    lastInfo = info;
    const now = Date.now();
    const isZh = lastLocale.toLowerCase().startsWith("zh");

    let nextState = "idle";
    if (!opts.dragOnly) {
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
          title: isZh ? "Claude Style · 任务异常" : "Claude Style · Turn Error",
          body: isZh
            ? "刚才的对话执行遇到了问题，请返回查看。"
            : "The conversation hit an error. Click to inspect.",
        });
      }
      prevRunning = Boolean(info.running);

      const compacting = Boolean(info.compacting || doc.querySelector('[data-compacting="true"], [class*="compacting"]'));
      const building = Boolean(
        info.building ||
        (info.running && doc.querySelector('[data-tool-name*="bash" i], [data-tool-name*="terminal" i], [data-tool-name*="run" i]'))
      );

      if (info.error) nextState = "error";
      else if (info.approval) nextState = "notification";
      else if (compacting) nextState = "compacting";
      else if (building) nextState = "building";
      else if (info.conducting) nextState = "conducting";
      else if (info.running) nextState = "thinking";
      else if (now < happyUntil) nextState = "happy";
      else if (now < typingUntil) nextState = "typing";
      else if (now - lastActivityAt > 75000) nextState = "sleeping";

      const petSig = [
        nextState,
        lastLocale,
        settings.mascot,
        settings.mascotStyle,
        settings.mascotChatter,
        settings.reduceMotion,
      ].join("|");
      if (petSig !== lastPetStateSig) {
        lastPetStateSig = petSig;
        pet.update({
          state: nextState,
          locale: lastLocale,
          size: window.innerWidth <= 768 ? "sm" : "md",
        });
      }
      if (perch.getAttribute("data-state") !== nextState) perch.setAttribute("data-state", nextState);
      schedulePetTransition(now, nextState, info);
    }

    const viewportW = window.visualViewport?.width || window.innerWidth;
    const viewportH = window.visualViewport?.height || window.innerHeight;
    const isCompactMobile = viewportW <= 768;
    const keyboardCramped = isCompactMobile && viewportH < 360;
    const scopeAllowed = settings.mascotScope !== "home" || cachedTurns.length === 0;
    const shouldShowComposerPet = settings.mascot !== "off" && scopeAllowed && !keyboardCramped;

    if (!shouldShowComposerPet || !composer) {
      if (perch.getAttribute("data-hidden") !== "true") perch.setAttribute("data-hidden", "true");
      lastPetPlacementSig = "";
    } else {
      const r = composer.rect;
      const placementSig = [
        Math.round(r.left),
        Math.round(r.top),
        Math.round(r.right),
        Math.round(r.bottom),
        Math.round(viewportW),
        Math.round(viewportH),
        dragOffsetX,
        dragOffsetY,
        isCompactMobile ? "sm" : "md",
        settings.mascot,
        settings.mascotStyle,
      ].join("|");
      if (opts.forcePlacement || placementSig !== lastPetPlacementSig) {
        lastPetPlacementSig = placementSig;
        const perchW = perch.offsetWidth || (isCompactMobile ? 48 : 96);
        const perchH = perch.offsetHeight || (isCompactMobile ? 38 : 44);
        const rightPad = isCompactMobile ? 6 : 10;
        let anchorTop = r.top;
        if (isCompactMobile) {
          const stack = composer.el.closest("[data-composer-seat], [class*='composerHero'], [class*='composerStack']");
          const wsRow = stack?.querySelector("[class*='heroWorkspaceRow']");
          if (wsRow) {
            const wr = wsRow.getBoundingClientRect();
            if (wr.height > 0 && wr.bottom <= r.top + 12 && wr.top > 0) anchorTop = wr.top;
          }
        }
        const baseLeft = Math.min(Math.max(8, r.right - perchW - rightPad), viewportW - perchW - 8);
        const feetLift = pet.el.getAttribute("data-render") === "sprite" ? (isCompactMobile ? 2 : 4) : 6;
        const baseTop = Math.max(8, anchorTop - perchH + feetLift);
        const left = Math.min(Math.max(8, baseLeft + dragOffsetX), viewportW - perchW - 8);
        const top = Math.min(Math.max(8, baseTop + dragOffsetY), viewportH - perchH - 8);
        const x = `${Math.round(left)}px`;
        const y = `${Math.round(top)}px`;
        if (perch.style.getPropertyValue("--cs-perch-x") !== x) perch.style.setProperty("--cs-perch-x", x);
        if (perch.style.getPropertyValue("--cs-perch-y") !== y) perch.style.setProperty("--cs-perch-y", y);
      }
      if (perch.getAttribute("data-hidden") !== "false") perch.setAttribute("data-hidden", "false");
    }

    const showWelcome = cachedTurns.length === 0 && composer && !blocked && (settings.welcomeTagline || settings.replaceBrand);
    if (showWelcome) {
      const hr = new Date().getHours();
      const autoGreeting = isZh
        ? (hr < 12 ? "早上好" : hr < 18 ? "下午好" : "晚上好")
        : (hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening");
      const greetingText = settings.welcomeTagline || `✦ ${autoGreeting}`;
      const welcomeSig = `${greetingText}|${isZh ? "zh" : "en"}|${settings.welcomeTagline ? "custom" : "auto"}`;
      if (welcomeSig !== lastWelcomeSig) {
        lastWelcomeSig = welcomeSig;
        if (welcomeEl.textContent !== greetingText) welcomeEl.textContent = greetingText;
        welcomeEl.style.fontFamily = '"Anthropic Serif", "ClaudeStyle Serif", "Noto Serif SC", "Songti SC", Georgia, serif';
        welcomeEl.style.fontSize = settings.welcomeTagline ? "" : "24px";
        welcomeEl.style.fontWeight = "400";
        welcomeEl.style.letterSpacing = isZh ? "0.01em" : "-0.02em";
      }
      if (welcomeEl.style.display !== "block") welcomeEl.style.display = "block";
    } else {
      if (welcomeEl.style.display !== "none") welcomeEl.style.display = "none";
      lastWelcomeSig = "";
    }
  }

  function resetDirty() {
    for (const key of Object.keys(dirty)) dirty[key] = false;
  }

  function hasDirty() {
    for (const key of Object.keys(dirty)) {
      if (dirty[key]) return true;
    }
    return false;
  }

  function markDirty(patch) {
    if (api.signal.aborted) return;
    for (const [key, value] of Object.entries(patch || {})) {
      if (value && hasOwn(dirty, key)) dirty[key] = true;
    }
    scheduleFlush();
  }

  function scheduleFlush(delay = 0) {
    if (api.signal.aborted) return;
    if (flushRafId !== null || flushTimer !== null) return;
    if (delay > 0) {
      flushTimer = setTimeout(() => {
        flushTimer = null;
        if (!api.signal.aborted) scheduleFlush();
      }, delay);
      return;
    }
    flushRafId = requestAnimationFrame(() => {
      flushRafId = null;
      runFlush();
    });
  }

  // Virtualized history mounts/unmounts turns while scrolling. Processing them on every
  // scroll frame causes full-document scan storms, so defer one catch-up scan until
  // scrolling settles. New turns (id > watermark) still refresh immediately.
  function scheduleVirtualChatCatchup() {
    if (api.signal.aborted) return;
    virtualChatPending = true;
  }

  function commitVirtualChatCatchup() {
    if (!virtualChatPending || api.signal.aborted) return;
    virtualChatPending = false;
    if (virtualChatTimer !== null) clearTimeout(virtualChatTimer);
    virtualChatTimer = setTimeout(() => {
      virtualChatTimer = null;
      if (api.signal.aborted) return;
      markDirty({ chat: true, nav: !hostNavMode });
    }, 160);
  }

  function sameComposer(a, b) {
    if (a === b) return true;
    if (!a || !b || a.el !== b.el) return false;
    const ar = a.rect;
    const br = b.rect;
    return ar.left === br.left && ar.top === br.top && ar.right === br.right && ar.bottom === br.bottom;
  }

  function applyVisuals() {
    if (api.signal.aborted) return;
    syncDomMarks();
    syncDynamicCss();
    applyPaletteVars();
    const blocked = isOverlayBlockingChat();
    lastFrameBlocked = blocked;
    const composer = blocked ? null : findVisibleComposer(false);
    lastFrameComposer = composer;
    const info = typeof detectState === "function"
      ? detectState(doc)
      : { running: false, conducting: false, approval: false, error: false };
    lastInfo = info;
    for (const el of doc.querySelectorAll("[data-chat-turn]")) noteTurnId(el);
    hostMarksDirty = true;
    pendingHostNavActiveIndex = null;
    syncNavigatorRail(blocked);
    chatUx.update();
    chatUx.tick(info, { structure: true, reveal: true, bold: true, state: true });
    effects.update({ blocked });
    workspaceUx.update({ blocked });
    effortPicker.refresh();
    updatePetPlacementAndState(blocked, { composer, info, forcePlacement: true });
    resetDirty();
    const now = performance.now();
    for (const key of ["state", "nav", "chat", "effects", "workspace", "effort"]) {
      lastSubsystemRun[key] = now;
    }
  }

  function runFlush() {
    if (api.signal.aborted || doc.hidden || !hasDirty()) return;
    const now = performance.now();
    let deferred = Infinity;
    const tryRun = (key, minInterval, fn) => {
      const elapsed = now - (lastSubsystemRun[key] || 0);
      if (elapsed < minInterval) {
        deferred = Math.min(deferred, minInterval - elapsed);
        return false;
      }
      lastSubsystemRun[key] = now;
      fn();
      return true;
    };

    if (dirty.palette) {
      applyPaletteVars();
      dirty.palette = false;
    }

    const previousBlocked = lastFrameBlocked;
    const previousComposer = lastFrameComposer;
    const overlayDirty = dirty.layout || dirty.overlay;
    if (overlayDirty) {
      lastFrameBlocked = isOverlayBlockingChat();
      dirty.layout = false;
      dirty.overlay = false;
    }
    const blockedChanged = lastFrameBlocked !== previousBlocked;
    const composerDirty = overlayDirty || dirty.composer;
    if (composerDirty) {
      lastFrameComposer = lastFrameBlocked ? null : findVisibleComposer(false);
      dirty.composer = false;
    }
    const composerChanged = !sameComposer(previousComposer, lastFrameComposer);
    const blocked = lastFrameBlocked;
    const composer = lastFrameComposer;

    let stateRan = false;
    if (dirty.state || dirty.chat) {
      stateRan = tryRun("state", 80, () => {
        lastInfo = typeof detectState === "function"
          ? detectState(doc)
          : { running: false, conducting: false, approval: false, error: false };
        dirty.state = false;
      });
    }
    const info = lastInfo;

    if (dirty.nav || blockedChanged) {
      tryRun("nav", 120, () => {
        syncNavigatorRail(blocked);
        dirty.nav = false;
      });
    }
    if (dirty.chat) {
      tryRun("chat", 100, () => {
        chatUx.tick(info, {
          structure: true,
          reveal: true,
          bold: true,
          state: stateRan,
        });
        dirty.chat = false;
      });
    }
    if (dirty.effects || overlayDirty || composerChanged) {
      tryRun("effects", 100, () => {
        effects.tick({ blocked, composer }, {
          forceRescan: dirty.effects || overlayDirty || composerChanged,
          layoutDirty: overlayDirty || composerChanged,
          workspaceDirty: dirty.workspace,
          effectsDirty: dirty.effects,
          stateDirty: stateRan,
        });
        dirty.effects = false;
      });
    }
    if (dirty.workspace || overlayDirty || composerDirty || composerChanged || stateRan) {
      tryRun("workspace", 100, () => {
        workspaceUx.tick({ blocked, composer }, {
          dirty: dirty.workspace || overlayDirty || composerDirty || composerChanged || stateRan,
          layoutDirty: overlayDirty || composerDirty || composerChanged,
          workspaceDirty: dirty.workspace,
          effortDirty: dirty.workspace || dirty.effort,
          stateDirty: stateRan,
        });
        dirty.workspace = false;
      });
    }
    if (dirty.effort || composerDirty || composerChanged || overlayDirty) {
      tryRun("effort", 80, () => {
        effortPicker.refresh();
        dirty.effort = false;
      });
    }
    if (dirty.pet || blockedChanged || composerChanged || composerDirty || stateRan) {
      updatePetPlacementAndState(blocked, {
        composer,
        info,
        forcePlacement: dirty.pet || overlayDirty || composerDirty || composerChanged,
      });
      dirty.pet = false;
    }

    if (deferred !== Infinity) scheduleFlush(deferred + 1);
    else if (hasDirty()) scheduleFlush();
  }

  function scheduleRefresh() {
    markDirty({
      palette: true,
      layout: true,
      overlay: true,
      composer: true,
      nav: true,
      chat: true,
      effects: true,
      workspace: true,
      effort: true,
      state: true,
      pet: true,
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
      // Typing only changes the companion's typing state; host run/approval state is attribute-driven.
      markDirty({ pet: true });
    }
  };

  const markAllDirty = () => markDirty({
    palette: true,
    layout: true,
    overlay: true,
    composer: true,
    nav: true,
    chat: true,
    effects: true,
    workspace: true,
    effort: true,
    state: true,
    pet: true,
  });

  const onVisibilityOrRoute = () => {
    if (!doc.hidden) markAllDirty();
  };

  const onRouteChange = () => {
    maxSeenTurnId = 0;
    hostNavMode = false;
    hostMarksDirty = true;
    pendingHostNavActiveIndex = null;
    hostTurnOrdinal.clear();
    hostPreviewByOrdinal.clear();
    if (!doc.hidden) markAllDirty();
  };

  const onResize = () => {
    markDirty({
      layout: true,
      overlay: true,
      composer: true,
      nav: true,
      effects: true,
      workspace: true,
      effort: true,
      pet: true,
    });
  };

  doc.addEventListener("input", onInputOrKey, true);
  doc.addEventListener("keydown", onInputOrKey, true);
  doc.addEventListener("visibilitychange", onVisibilityOrRoute);
  window.addEventListener("popstate", onRouteChange);
  window.addEventListener("hashchange", onRouteChange);
  window.addEventListener("resize", onResize, { passive: true });
  window.visualViewport?.addEventListener("resize", onResize, { passive: true });

  const supportsNavObserver = typeof IntersectionObserver === "function";
  const onScrollFallback = () => scheduleNavFallback();
  if (!supportsNavObserver) {
    doc.addEventListener("scroll", onScrollFallback, { capture: true, passive: true });
  }

  function elementFor(node) {
    if (!node) return null;
    return node.nodeType === 1 ? node : node.parentElement || null;
  }

  function isPluginNode(node) {
    if (!node) return false;
    if (node === overlayRoot || node === styleEl || node === overlayStyleEl || node === fontsStyleEl) return true;
    const el = elementFor(node);
    if (!el) return false;
    return Boolean(el.closest?.(
      ".cs-overlay-layer, .cs-claude-brand-overlay, .cs-brand-badge, .cs-file-merge-badge, [data-cs-effort-range-card], [data-cs-speed-shortcuts]"
    ));
  }

  function matchesOrAncestor(el, selector) {
    if (!el) return false;
    return Boolean(el.matches?.(selector) || el.closest?.(selector));
  }

  function matchesOrDescendant(el, selector) {
    if (!el) return false;
    return Boolean(el.matches?.(selector) || el.querySelector?.(selector));
  }

  function isChatNode(node, includeDescendants = false) {
    const el = elementFor(node);
    if (!el) return false;
    if (matchesOrAncestor(el, CHAT_NODE_SELECTOR)) return true;
    return includeDescendants && matchesOrDescendant(el, CHAT_NODE_SELECTOR);
  }

  function isComposerNode(node, includeDescendants = false) {
    const el = elementFor(node);
    if (!el) return false;
    if (matchesOrAncestor(el, COMPOSER_OR_MENU_SELECTOR)) return true;
    return includeDescendants && matchesOrDescendant(el, COMPOSER_OR_MENU_SELECTOR);
  }

  function isMenuNode(node, includeDescendants = false) {
    const el = elementFor(node);
    if (!el) return false;
    if (matchesOrAncestor(el, MENU_NODE_SELECTOR)) return true;
    return includeDescendants && matchesOrDescendant(el, MENU_NODE_SELECTOR);
  }

  function isSidebarNode(node, includeDescendants = false) {
    const el = elementFor(node);
    if (!el) return false;
    if (matchesOrAncestor(el, SIDEBAR_SELECTOR)) return true;
    return includeDescendants && matchesOrDescendant(el, SIDEBAR_SELECTOR);
  }

  function isLayoutNode(node, includeDescendants = false) {
    const el = elementFor(node);
    if (!el) return false;
    if (matchesOrAncestor(el, LAYOUT_NODE_SELECTOR)) return true;
    return includeDescendants && matchesOrDescendant(el, LAYOUT_NODE_SELECTOR);
  }

  function isHostNavMark(node, includeDescendants = false) {
    const el = elementFor(node);
    if (!el) return false;
    if (el.matches?.(HOST_NAV_MARK_SELECTOR)) return true;
    return includeDescendants && Boolean(el.querySelector?.(HOST_NAV_MARK_SELECTOR));
  }

  function virtualizedNewTurnId(record, nodes) {
    const targetEl = elementFor(record.target);
    if (!targetEl?.closest?.("[data-chat-virtualized]")) return null;
    if (targetEl.matches?.("[data-chat-turn]") || targetEl.closest?.("[data-chat-turn]")) return null;
    let newest = 0;
    for (const node of nodes) {
      const el = elementFor(node);
      if (!el) continue;
      let turn = el.matches?.("[data-chat-turn]") ? el : null;
      if (!turn) {
        const first = el.firstElementChild;
        if (first?.matches?.("[data-chat-turn]")) turn = first;
        else if (el.childElementCount > 0 && el.childElementCount <= 4) turn = el.querySelector?.("[data-chat-turn]");
      }
      if (!turn) continue;
      const id = parseTurnId(turn);
      if (id > maxSeenTurnId && id > newest) newest = id;
    }
    if (newest > maxSeenTurnId) {
      maxSeenTurnId = newest;
      return newest;
    }
    return 0;
  }

  function classifyChildList(record) {
    const target = record.target;
    if (isPluginNode(target)) return;
    const targetEl = elementFor(target);
    const flags = {};
    if (targetEl === doc.body || targetEl === doc.documentElement) {
      flags.layout = true;
      flags.overlay = true;
      flags.effects = true;
      flags.workspace = true;
      flags.nav = true;
      flags.pet = true;
      flags.state = true;
    }
    const nodes = [];
    for (const node of record.addedNodes) nodes.push(node);
    for (const node of record.removedNodes) nodes.push(node);
    let hostNavChanged = isHostNavMark(targetEl);
    for (const node of nodes) {
      if (isPluginNode(node)) continue;
      if (isHostNavMark(node)) hostNavChanged = true;
    }
    if (hostNavChanged) {
      hostMarksDirty = true;
      flags.nav = true;
    }
    const virtualNewTurn = virtualizedNewTurnId(record, [...record.addedNodes]);
    if (virtualNewTurn !== null) {
      if (virtualNewTurn > 0) {
        flags.chat = true;
        flags.nav = true;
        flags.state = true;
      } else if (nodes.some((node) => !isPluginNode(node) && (isChatNode(node, true) || isChatNode(targetEl)))) {
        scheduleVirtualChatCatchup();
      }
      if (Object.keys(flags).length > 0) markDirty(flags);
      return;
    }
    for (const node of nodes) {
      if (isPluginNode(node)) continue;
      const el = elementFor(node);
      if (!el) continue;
      if (isChatNode(el, true) || isChatNode(targetEl)) {
        flags.chat = true;
        if (!hostNavMode) flags.nav = true;
        flags.state = true;
      }
      if (isComposerNode(el, true) || isComposerNode(targetEl)) {
        flags.composer = true;
        flags.workspace = true;
        flags.effort = true;
        flags.pet = true;
        flags.state = true;
      }
      if (isMenuNode(el, true) || isMenuNode(targetEl)) {
        flags.effort = true;
        flags.workspace = true;
      }
      if (isSidebarNode(el, true) || isSidebarNode(targetEl)) {
        flags.effects = true;
        flags.workspace = true;
        flags.layout = true;
        flags.pet = true;
      }
      if (isLayoutNode(el, true) || isLayoutNode(targetEl)) {
        flags.layout = true;
        flags.overlay = true;
        flags.effects = true;
        flags.workspace = true;
        flags.nav = true;
        flags.pet = true;
      }
      if (
        el.matches?.('[data-session-running="true"], [data-thread-running="true"], [data-running="true"]') ||
        el.querySelector?.('[data-session-running="true"], [data-thread-running="true"], [data-running="true"]')
      ) {
        flags.workspace = true;
        flags.effects = true;
        flags.state = true;
      }
    }
    if (Object.keys(flags).length === 0) flags.state = true;
    markDirty(flags);
  }

  function classifyAttribute(record) {
    const target = record.target;
    if (isPluginNode(target)) return;
    const attr = record.attributeName;
    if (!attr) return;
    const targetEl = elementFor(target);

    if (attr === "aria-current") {
      if (targetEl?.matches?.(HOST_NAV_MARK_SELECTOR)) {
        pendingHostNavActiveIndex = parseHostMarkIndex(targetEl);
        markDirty({ nav: true });
      }
      return;
    }
    if (attr === "aria-label") {
      if (targetEl?.matches?.(HOST_NAV_MARK_SELECTOR)) {
        hostMarksDirty = true;
        markDirty({ nav: true });
        return;
      }
      if (isComposerNode(target)) {
        markDirty({ effort: true, workspace: true, composer: true, pet: true, state: true });
        return;
      }
      if (isMenuNode(target)) {
        markDirty({ effort: true });
      }
      return;
    }
    if (attr === "data-chat-turn") {
      const id = parseTurnId(targetEl);
      if (id > maxSeenTurnId) {
        maxSeenTurnId = id;
        markDirty({ chat: true, nav: true, state: true });
      }
      return;
    }
    if (attr === "class") {
      markDirty({ palette: true, layout: true, effects: true, workspace: true, pet: true });
      return;
    }
    if (attr === "data-theme" || attr === "data-ds-dark-theme") {
      markDirty({ palette: true });
      return;
    }
    if (attr === "data-conversation-session") {
      hostMarksDirty = true;
      markDirty({ chat: true, nav: true, state: true });
      return;
    }
    if (attr === "data-codexhost-wallpaper" || attr === "data-sidebar-collapsed") {
      markDirty({ layout: true, overlay: true, effects: true, workspace: true, nav: true, pet: true });
      return;
    }
    if (ROOT_OBSERVED_ATTRIBUTES.includes(attr)) {
      markDirty({ layout: true, overlay: true, effects: true, workspace: true, pet: true });
      return;
    }
    if (attr === "data-session-running" || attr === "data-thread-running" || attr === "data-running") {
      markDirty({ workspace: true, effects: true, state: true });
      return;
    }
    if (
      attr === "data-chat-running" ||
      attr === "data-approval-key" ||
      attr === "data-question-key" ||
      attr === "data-compacting" ||
      attr === "data-error-state" ||
      attr === "data-subagent" ||
      attr === "data-subagent-group" ||
      attr === "data-step-process" ||
      attr === "data-turn-process" ||
      attr === "data-tool-name"
    ) {
      markDirty({ state: true, chat: true, workspace: true });
      return;
    }
    if (
      attr === "data-chat-flow-kind" ||
      attr === "data-chat-group-part" ||
      attr === "data-variant" ||
      attr === "data-tool-call"
    ) {
      if (
        targetEl?.matches?.("[data-chat-turn]") &&
        targetEl.closest?.("[data-chat-virtualized]") &&
        parseTurnId(targetEl) > 0 &&
        parseTurnId(targetEl) <= maxSeenTurnId
      ) {
        scheduleVirtualChatCatchup();
        return;
      }
      markDirty({ chat: true, nav: true, state: true });
      return;
    }
    if (attr.startsWith("aria-") || attr === "role" || attr === "disabled" || attr === "hidden") {
      if (isComposerNode(target)) {
        markDirty({ effort: true, workspace: true, composer: true, pet: true, state: true });
        return;
      }
      if (isMenuNode(target)) {
        markDirty({ effort: true });
        return;
      }
      if (attr === "hidden" && isLayoutNode(target)) {
        markDirty({ layout: true, overlay: true, effects: true, workspace: true, nav: true, pet: true });
        return;
      }
      if (target === doc.body || target === doc.documentElement) {
        markDirty({ layout: true, overlay: true, effects: true, workspace: true, nav: true, pet: true });
      }
      return;
    }
  }

  const onMutations = (records) => {
    if (doc.hidden) return;
    for (const record of records) {
      if (record.type === "childList") classifyChildList(record);
      else if (record.type === "attributes") classifyAttribute(record);
    }
    commitVirtualChatCatchup();
  };

  const subtreeObserver = new MutationObserver(onMutations);
  const bodyClassObserver = new MutationObserver(onMutations);
  const rootObserver = new MutationObserver(onMutations);
  if (doc.body) {
    subtreeObserver.observe(doc.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: SUBTREE_OBSERVED_ATTRIBUTES,
    });
    bodyClassObserver.observe(doc.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
  if (doc.documentElement) {
    rootObserver.observe(doc.documentElement, {
      attributes: true,
      attributeFilter: [
        ...ROOT_OBSERVED_ATTRIBUTES,
        "data-theme",
        "data-ds-dark-theme",
        "data-sidebar-collapsed",
        "data-codexhost-wallpaper",
        "class",
      ],
    });
  }

  api.track(() => {
    doc.removeEventListener("input", onInputOrKey, true);
    doc.removeEventListener("keydown", onInputOrKey, true);
    doc.removeEventListener("visibilitychange", onVisibilityOrRoute);
    window.removeEventListener("popstate", onRouteChange);
    window.removeEventListener("hashchange", onRouteChange);
    window.removeEventListener("resize", onResize);
    window.visualViewport?.removeEventListener("resize", onResize);
    if (!supportsNavObserver) doc.removeEventListener("scroll", onScrollFallback, { capture: true });
    subtreeObserver.disconnect();
    bodyClassObserver.disconnect();
    rootObserver.disconnect();
    disconnectNavObserver();
    navTicks.removeEventListener("click", onNavClick);
    navDrawer.removeEventListener("click", onNavClick);
    if (flushRafId !== null) cancelAnimationFrame(flushRafId);
    if (flushTimer !== null) clearTimeout(flushTimer);
    if (virtualChatTimer !== null) clearTimeout(virtualChatTimer);
    if (navFallbackRaf !== null) cancelAnimationFrame(navFallbackRaf);
    if (petTransitionTimer !== null) clearTimeout(petTransitionTimer);
    if (doc.documentElement) {
      if (hostType === "web") doc.documentElement.style.removeProperty("background-color");
      for (const key of ["--cs-ov-accent", "--cs-ov-ink", "--cs-ov-muted", "--cs-ov-surface", "--cs-ov-border"]) {
        doc.documentElement.style.removeProperty(key);
      }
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
      if (patch?.typing) {
        typingUntil = Date.now() + 1800;
        markDirty({ pet: true });
      } else {
        scheduleRefresh();
      }
    },
  };
}
