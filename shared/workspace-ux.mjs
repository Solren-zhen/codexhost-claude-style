// Active sessions bell shelf, active-first CSS pinning, Cmd/Ctrl+K local quick search modal,
// reasoning effort accent coloring & editorial question/approval card visual polish.
// Zero runtime dependencies; Desktop & Web dual-host safe.

export function normalizeViewportDelta(delta, span) {
  const divisor = Number.isFinite(span) ? Math.max(1, span) : 1;
  return Math.max(-1, Math.min(1, (Number.isFinite(delta) ? delta : 0) / divisor));
}

export function isLikelyModelControl(label) {
  const text = String(label || "").trim();
  if (!text || /send|submit|message|发送|提交|停止|stop/i.test(text)) return false;
  if (/(?:select|choose|change)\s+model|model\s*(?:selector|picker|selection|menu|control)|model\s+and\s+(?:reasoning|thinking)|loading\s+models?/i.test(text)) return true;
  return /(?:选择|切换|更改)模型|模型(?:选择器|选择|切换|菜单|控件)|模型(?:与|和|、)?(?:推理|思考)(?:等级|强度|力度)?|(?:正在)?加载模型/.test(text);
}

export function isModelControlCandidate(el) {
  if (!el || typeof el.closest !== "function") return false;
  if (el.closest('[role="menu"], [role="listbox"], [role="option"], [role="menuitem"], [role="dialog"], [data-radix-popper-content-wrapper]')) return false;
  const label = `${el.textContent || ""} ${el.getAttribute?.("aria-label") || ""} ${el.getAttribute?.("title") || ""} ${el.getAttribute?.("data-testid") || ""}`;
  return isLikelyModelControl(label);
}

export function classifyEffortLabel(label) {
  const text = String(label || "").toLowerCase();
  if (!/(effort|reasoning|think|思考|推理|思考强度)/i.test(text)) return null;
  if (/\b(?:xhigh|max|最高|极高)\b/i.test(text)) return "max";
  if (/\bhigh\b|高/.test(text)) return "high";
  if (/\b(?:medium|med)\b|中/.test(text)) return "medium";
  if (/\blow\b|低/.test(text)) return "low";
  return null;
}

export function calculateDockPlacement({
  viewportWidth,
  viewportHeight,
  dockWidth,
  dockHeight,
  drawerWidth,
  drawerHeight,
  offset = { x: 0, y: 0 },
  topInset = 0,
  headerBottom = 0,
}) {
  const vw = Math.max(1, viewportWidth || 1), vh = Math.max(1, viewportHeight || 1), margin = 8;
  const dw = Math.min(Math.max(0, dockWidth || 0), Math.max(0, vw - margin * 2));
  const dh = Math.min(Math.max(0, dockHeight || 0), Math.max(0, vh - margin * 2));
  const rw = Math.min(Math.max(0, drawerWidth || 0), Math.max(0, vw - margin * 2));
  const rh = Math.min(Math.max(0, drawerHeight || 0), Math.max(0, vh - margin * 2));
  const inset = Number.isFinite(topInset) ? Math.max(0, topInset) : 0;
  const headerFloor = Number.isFinite(headerBottom) ? Math.max(0, headerBottom) : 0;
  const maxTop = Math.max(margin, vh - dh - margin);
  const minTop = Math.min(Math.max(margin, margin + inset, headerFloor), maxTop);
  const baseTop = Math.min(maxTop, Math.max(minTop, 64 + inset, minTop + 8));
  const left = Math.round(Math.max(margin, Math.min(vw - dw - margin, vw - 72 - dw + (offset.x || 0) * Math.max(1, vw - dw - 16))));
  const top = Math.round(Math.max(minTop, Math.min(maxTop, baseTop + (offset.y || 0) * Math.max(1, maxTop - minTop))));
  const drawerLeft = Math.round(Math.max(margin, Math.min(vw - rw - margin, left + dw - rw)));
  const below = top + dh + 6;
  const drawerTop = Math.round(below + rh <= vh - margin ? below : Math.max(minTop, Math.min(vh - rh - margin, top - rh - 8)));
  return { left, top, drawerLeft, drawerTop };
}

export const WORKSPACE_UX_CSS = `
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

/* 4a. Claude-inspired model and native effort controls. Styling only; host owns behavior. */
[data-cs-model-control] {
  min-height: 34px;
  border: 1px solid color-mix(in srgb, var(--cs-ov-border, rgba(128,128,128,.24)) 82%, transparent) !important;
  border-radius: 11px !important;
  background: color-mix(in srgb, var(--cs-ov-surface, #fff) 88%, transparent) !important;
  color: var(--cs-ov-ink, inherit) !important;
  box-shadow: 0 1px 2px rgba(0,0,0,.04), inset 0 1px rgba(255,255,255,.22);
  transition: background-color 140ms ease, border-color 140ms ease, box-shadow 140ms ease, transform 140ms ease;
}
[data-cs-model-control]:hover {
  border-color: color-mix(in srgb, var(--cs-ov-accent, #D97757) 42%, var(--cs-ov-border, #888)) !important;
  background: color-mix(in srgb, var(--cs-ov-accent, #D97757) 7%, var(--cs-ov-surface, #fff)) !important;
}
[data-cs-model-control][aria-expanded="true"] {
  border-color: color-mix(in srgb, var(--cs-ov-accent, #D97757) 58%, transparent) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cs-ov-accent, #D97757) 13%, transparent);
}
[data-cs-model-control]:focus-visible,
[data-codex-composer] input[type="range"]:focus-visible,
[data-composer-card] input[type="range"]:focus-visible {
  outline: 2px solid var(--cs-ov-accent, #D97757) !important;
  outline-offset: 2px;
}
[data-codex-composer] input[type="range"],
[data-codex-composer-root] input[type="range"],
[data-composer-card] input[type="range"] {
  accent-color: var(--cs-ov-accent, #D97757);
  min-width: 96px;
  min-height: 28px;
  cursor: pointer;
  touch-action: pan-y;
}
@media (prefers-reduced-motion: reduce) {
  [data-cs-model-control] { transition: none; }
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

export function filterSearchEntries(entries, query) {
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

export function createWorkspaceUxEngine(opts) {
  const { doc, hostType, overlayRoot, getSettings, getLocale, getActiveSessions, isBlocked, onDockOffsetChange } = opts;

  let drawerOpen = false;
  let searchOpen = false;
  let selectedIdx = 0;
  let currentResults = [];
  let cachedCorpus = null;
  let lastFlagsSig = "";
  let lastDockPlacementSig = "";
  let taggedModelControls = new Set();
  let taggedEffortRungs = new Map();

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

  function resolveDockTopInset() {
    const root = doc.documentElement;
    if (!root?.hasAttribute?.("data-windows-titlebar")) return 0;
    const raw = Number.parseFloat(window.getComputedStyle(root).getPropertyValue("--dsh-windows-titlebar-height"));
    return Number.isFinite(raw) && raw > 0 ? raw : 36;
  }

  function resolveDockHeaderBottom() {
    const center = doc.querySelector('[data-layout-center-col], [data-cx-region="conversation"]');
    if (!center) return 0;
    let bottom = 0;
    for (const header of center.querySelectorAll("header")) {
      const r = header.getBoundingClientRect();
      if (r.width < 200 || r.height <= 0 || r.height > 220) continue;
      if (r.bottom <= 0 || r.top > 200) continue;
      bottom = Math.max(bottom, r.bottom);
    }
    return bottom > 0 ? Math.ceil(bottom) + 4 : 0;
  }

  function positionDock() {
    if (dock.getAttribute("data-hidden") === "true") return;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const width = dock.offsetWidth || Math.round(dock.getBoundingClientRect().width || 100);
    const height = dock.offsetHeight || Math.round(dock.getBoundingClientRect().height || 28);
    const drawerWidth = drawer.offsetWidth || Math.min(268, viewportWidth - 16);
    const drawerHeight = drawer.offsetHeight || Math.min(320, viewportHeight - 16);
    const placement = calculateDockPlacement({
      viewportWidth,
      viewportHeight,
      dockWidth: width,
      dockHeight: height,
      drawerWidth,
      drawerHeight,
      offset: dockOffset,
      topInset: resolveDockTopInset(),
      headerBottom: resolveDockHeaderBottom(),
    });
    const maxW = Math.max(160, Math.round(viewportWidth - 16));
    const maxH = Math.max(160, Math.round(viewportHeight - 16));
    const sig = `${placement.left}|${placement.top}|${placement.drawerLeft}|${placement.drawerTop}|${maxW}|${maxH}`;
    if (sig === lastDockPlacementSig) return;
    lastDockPlacementSig = sig;
    dock.style.left = `${placement.left}px`;
    dock.style.right = "auto";
    dock.style.top = `${placement.top}px`;
    drawer.style.maxWidth = `${maxW}px`;
    drawer.style.maxHeight = `${maxH}px`;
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
      travelY: Math.max(1, window.innerHeight - rect.height - 16 - resolveDockTopInset()),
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

  function renderActiveDrawer(force = false, opts = {}) {
    if (!force && !opts.dirty && !drawerOpen) return;
    const isZh = getLocale().toLowerCase().startsWith("zh");
    const active = collectActiveRows();
    const countText = String(active.length);
    if (bellCount.textContent !== countText) bellCount.textContent = countText;
    const countDisplay = active.length > 0 ? "inline-flex" : "none";
    if (bellCount.style.display !== countDisplay) bellCount.style.display = countDisplay;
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

  function syncFlagsAndEffort(blockedOverride, opts = {}) {
    const s = getSettings();
    const blocked = blockedOverride !== undefined ? Boolean(blockedOverride) : (typeof isBlocked === "function" && isBlocked());
    const root = doc.documentElement;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const flagsSig = [
      blocked ? "1" : "0",
      s.activeFirst ? "1" : "0",
      s.effortAccent ? "1" : "0",
      s.questionCard ? "1" : "0",
      s.activeShelf ? "1" : "0",
      s.quickSearch ? "1" : "0",
      s.workspaceDockOffset?.x || 0,
      s.workspaceDockOffset?.y || 0,
      viewportWidth,
      viewportHeight,
    ].join("|");
    const flagsChanged = flagsSig !== lastFlagsSig;

    if (flagsChanged) {
      lastFlagsSig = flagsSig;
      if (root) {
        const setRootFlag = (name, value) => {
          if (root.getAttribute(name) !== value) root.setAttribute(name, value);
        };
        setRootFlag("data-cs-active-first", s.activeFirst ? "true" : "false");
        setRootFlag("data-cs-effort-accent", s.effortAccent ? "true" : "false");
        setRootFlag("data-cs-question-card", s.questionCard ? "true" : "false");
      }

      const showDock = !blocked && Boolean(s.activeShelf || s.quickSearch);
      const hiddenValue = showDock ? "false" : "true";
      if (dock.getAttribute("data-hidden") !== hiddenValue) dock.setAttribute("data-hidden", hiddenValue);
      if (!showDock && drawerOpen) {
        drawerOpen = false;
        drawer.setAttribute("data-open", "false");
      }
      const bellDisplay = s.activeShelf ? "inline-flex" : "none";
      const searchDisplay = s.quickSearch ? "inline-flex" : "none";
      if (bellBtn.style.display !== bellDisplay) bellBtn.style.display = bellDisplay;
      if (searchBtn.style.display !== searchDisplay) searchBtn.style.display = searchDisplay;
      if (!dockPointer?.dragging) dockOffset = { ...(s.workspaceDockOffset || { x: 0, y: 0 }) };
    }

    if (flagsChanged || opts.layoutDirty || opts.workspaceDirty || dockPointer?.dragging) {
      positionDock();
    }

    if (flagsChanged || opts.effortDirty || opts.workspaceDirty || opts.stateDirty) {
      const nextRungs = new Map();
      if (s.effortAccent) {
        const btns = doc.querySelectorAll(
          '[data-codex-composer] button, [data-composer-card] button, [aria-label*="effort" i], [aria-label*="reasoning" i], [aria-label*="推理"]'
        );
        for (const b of btns) {
          const txt = `${b.textContent || ""} ${b.getAttribute("aria-label") || ""}`.toLowerCase();
          const rung = classifyEffortLabel(txt);
          if (rung) nextRungs.set(b, rung);
        }
      }
      for (const [el, rung] of taggedEffortRungs) {
        if (!nextRungs.has(el)) el.removeAttribute("data-cs-effort-rung");
        else if (nextRungs.get(el) !== rung) el.setAttribute("data-cs-effort-rung", rung);
      }
      for (const [el, rung] of nextRungs) {
        if (el.getAttribute("data-cs-effort-rung") !== rung) el.setAttribute("data-cs-effort-rung", rung);
      }
      taggedEffortRungs = nextRungs;

      const nextModels = new Set();
      for (const el of doc.querySelectorAll('[data-codex-composer] button, [data-codex-composer-root] button, [data-composer-card] button, [data-testid*="model" i][role="button"]')) {
        if (isModelControlCandidate(el)) nextModels.add(el);
      }
      for (const el of taggedModelControls) {
        if (!nextModels.has(el)) el.removeAttribute("data-cs-model-control");
      }
      for (const el of nextModels) {
        if (el.getAttribute("data-cs-model-control") !== "true") el.setAttribute("data-cs-model-control", "true");
      }
      taggedModelControls = nextModels;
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
      syncFlagsAndEffort(frame?.blocked, {
        layoutDirty: true,
        workspaceDirty: true,
        effortDirty: true,
        stateDirty: true,
      });
      renderActiveDrawer(true, { dirty: true });
    },
    tick(frame, opts = {}) {
      syncFlagsAndEffort(frame?.blocked, opts);
      renderActiveDrawer(false, { dirty: Boolean(opts.dirty || opts.workspaceDirty || opts.stateDirty) });
    },
    destroy() {
      window.removeEventListener("pointermove", moveDockPointer);
      window.removeEventListener("pointerup", stopDockPointer);
      window.removeEventListener("pointercancel", stopDockPointer);
      if (suppressDockClickTimer) clearTimeout(suppressDockClickTimer);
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
      for (const el of taggedEffortRungs.keys()) el.removeAttribute("data-cs-effort-rung");
      for (const el of taggedModelControls) el.removeAttribute("data-cs-model-control");
      for (const el of doc.querySelectorAll("[data-cs-effort-rung]")) el.removeAttribute("data-cs-effort-rung");
      for (const el of doc.querySelectorAll("[data-cs-model-control]")) el.removeAttribute("data-cs-model-control");
      dock.remove();
      drawer.remove();
      backdrop.remove();
    },
  };
}
