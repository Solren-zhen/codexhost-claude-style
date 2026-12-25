// Native CodexHost model/effort controls, restyled without replacing host behavior.
// The host remains responsible for catalog state, favorites, refresh, selection, and speed modes.

const MODEL_MENU_WORDS = ["model and reasoning effort", "model and thinking", "model and reasoning strength", "模型和推理力度", "模型与推理力度", "模型和推理强度", "模型与推理强度", "模型和思考", "模型与思考", "模型思考强度"];
const SPEED_LABEL = /response speed|speed|响应速度|速度/i;
const SPEED_MENU_WORDS = ["response speed", "speed", "响应速度", "速度"];
const TIER_COLORS = ["#5A9B72", "#C39A42", "#D97757", "#C95461", "#8A63B5"];

export const EFFORT_PICKER_CSS = `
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
export function isModelEffortMenuLabel(value) {
  const label = normalizedText(value);
  return MODEL_MENU_WORDS.some((word) => label.includes(normalizedText(word)));
}
export function effortTierColor(percent) {
  const normalized = Math.max(0, Math.min(100, Number(percent) || 0));
  return TIER_COLORS[Math.min(TIER_COLORS.length - 1, Math.floor(normalized / 21))];
}
export function createEffortPickerPolish({ doc = document, getSettings = () => ({}), signal, observe = false } = {}) {
  let frame = 0;
  let lastMotionFlag = "";
  let lastMagneticFlag = "";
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
      if (input.value !== String(value)) input.value = String(value);
      input.style.setProperty("--cs-range-progress", `${pct}%`);
      input.style.setProperty("--cs-effort-color", effortTierColor(pct));
    }
    if (label) {
      const nextLabel = buttons[value]?.textContent.trim() || "";
      if (label.textContent !== nextLabel) label.textContent = nextLabel;
    }
    stops.forEach((stop, i) => {
      const nextCurrent = i === value ? "step" : "false";
      if (stop.getAttribute("aria-current") !== nextCurrent) stop.setAttribute("aria-current", nextCurrent);
    });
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
    const index = Number(input.value);
    if (card && buttons) updateEffortCard(card, buttons, index);
    const button = buttons?.[index];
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
    const motionFlag = getSettings().effortPickerMotion === false || getSettings().reduceMotion ? "off" : "on";
    const magneticFlag = getSettings().effortPickerMagnetic === false ? "off" : "on";
    if (doc.documentElement && motionFlag !== lastMotionFlag) {
      lastMotionFlag = motionFlag;
      doc.documentElement.setAttribute("data-cs-effort-picker-motion", motionFlag);
    }
    if (doc.documentElement && magneticFlag !== lastMagneticFlag) {
      lastMagneticFlag = magneticFlag;
      doc.documentElement.setAttribute("data-cs-effort-picker-magnetic", magneticFlag);
    }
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
  const refresh = () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    sync();
  };
  const observer = observe && typeof MutationObserver === "function"
    ? new MutationObserver(schedule)
    : null;
  if (observer && doc.body) {
    observer.observe(doc.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-label", "aria-expanded", "aria-checked", "aria-selected", "aria-disabled", "disabled", "hidden", "role"],
    });
  }
  doc.addEventListener("input", changed, true);
  doc.addEventListener("change", commitEffort, true);
  doc.addEventListener("click", clickStop, true);
  doc.addEventListener("keydown", rangeKeydown, true);
  sync();
  signal?.addEventListener("abort", destroy, { once: true });
  function destroy() {
    observer?.disconnect();
    if (frame) cancelAnimationFrame(frame);
    doc.removeEventListener("input", changed, true);
    doc.removeEventListener("change", commitEffort, true);
    doc.removeEventListener("click", clickStop, true);
    doc.removeEventListener("keydown", rangeKeydown, true);
    doc.documentElement?.removeAttribute("data-cs-effort-picker-motion");
    doc.documentElement?.removeAttribute("data-cs-effort-picker-magnetic");
    lastMotionFlag = "";
    lastMagneticFlag = "";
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
  return { refresh, schedule, destroy };
}
