// Active sessions bell shelf, active-first CSS pinning, Cmd/Ctrl+K local quick search modal,
// reasoning effort accent coloring & editorial question/approval card visual polish.
// Zero runtime dependencies; Desktop & Web dual-host safe.

export const WORKSPACE_UX_CSS = `
/* 1. Active-first sidebar pinning (pure CSS order, safe for React DOM) */
html[data-cs-active-first="true"] [data-cs-ongoing-item="true"] {
  order: -1 !important;
}

/* 2. Active Sessions Bell & Quick Search Trigger (offset left of right-sidebar toggle) */
.cs-ws-dock {
  position: fixed;
  top: 12px;
  right: 72px;
  z-index: 2147483002;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  pointer-events: auto;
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
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: border-color 160ms ease, transform 140ms ease;
}
.cs-ws-btn:hover {
  border-color: var(--cs-ov-accent, #D97757);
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
  const { doc, hostType, overlayRoot, getSettings, getLocale, getActiveSessions, isBlocked } = opts;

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
  }

  searchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openSearch();
  });
  bellBtn.addEventListener("click", (e) => {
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
      dock.remove();
      drawer.remove();
      backdrop.remove();
    },
  };
}
