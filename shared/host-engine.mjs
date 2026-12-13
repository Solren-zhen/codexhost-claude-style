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
