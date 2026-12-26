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

export const EFFECTS_CSS = `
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
  font-family: "Anthropic Serif", "ClaudeStyle Serif", Georgia, "Noto Serif SC", serif;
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
  font-family: "Anthropic Sans", "ClaudeStyle Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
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
  font-family: "Anthropic Serif", "ClaudeStyle Serif", Georgia, "Noto Serif SC", serif;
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

export async function requestNotificationPermission() {
  if (typeof window === "undefined" || typeof Notification === "undefined") return "unsupported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  try {
    return await Notification.requestPermission();
  } catch {
    return "denied";
  }
}

export function sendSystemNotification({ title, body, enabled }) {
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

export function openBanScreen({ doc, locale = "en", dark = false, accent = "#D97757", onClose } = {}) {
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
  backdrop.style.setProperty("--cs-ban-bg", dark ? "#191919" : "#FFFFFF");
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

export function createEffectsEngine(opts) {
  const { doc, overlayRoot, getSettings, getPalette, isDark, getLocale, isEmptyHome, isBlocked } = opts;

  const ac = new AbortController();
  const { signal } = ac;
  let lastSidebarAttrSig = "";
  let lastPeekSig = "";
  let taggedRunningRows = new Set();
  let taggedHandles = new Set();
  let runningRowsInitialized = false;
  let handlesInitialized = false;
  let markedBrandHosts = new Set();
  let markedBrandSiblings = new Set();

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
    for (const el of markedBrandHosts) el.removeAttribute("data-cs-brand-host");
    for (const el of markedBrandSiblings) el.removeAttribute("data-cs-brand-hide");
    markedBrandHosts = new Set();
    markedBrandSiblings = new Set();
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
      for (const prev of markedBrandHosts) {
        if (!targets.includes(prev)) prev.removeAttribute("data-cs-brand-host");
      }
      for (const prev of markedBrandSiblings) {
        if (!hideSiblings.includes(prev)) prev.removeAttribute("data-cs-brand-hide");
      }
      for (const sib of hideSiblings) {
        if (sib.getAttribute("data-cs-brand-hide") !== "true") sib.setAttribute("data-cs-brand-hide", "true");
      }
      markedBrandHosts = new Set(targets);
      markedBrandSiblings = new Set(hideSiblings);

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
        // Ignore the plugin's own overlay layer (hidden mascot perch, dock, drawers):
        // those nodes must never masquerade as host content covering the sidebar brand.
        const ownOverlay = Boolean(
          topAtBrand?.closest?.(".cs-overlay-layer, .cs-claude-brand-overlay, .cs-brand-badge")
        );
        const isOccluded = Boolean(topAtBrand && !ownOverlay && !sidebarEl.contains(topAtBrand));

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

  function syncSidebarAndHandles(opts = {}) {
    const s = getSettings();
    const root = doc.documentElement;
    const attrSig = `${s.ongoingIndicator || "breathe"}|${s.ongoingIndicatorSide || "left"}`;
    if (root && attrSig !== lastSidebarAttrSig) {
      lastSidebarAttrSig = attrSig;
      const ongoing = s.ongoingIndicator || "breathe";
      const side = s.ongoingIndicatorSide || "left";
      if (root.getAttribute("data-cs-ongoing") !== ongoing) root.setAttribute("data-cs-ongoing", ongoing);
      if (root.getAttribute("data-cs-ongoing-side") !== side) root.setAttribute("data-cs-ongoing-side", side);
    }

    if (opts.layoutDirty || opts.effectsDirty || opts.force) {
      // Only arm peek edge sensor when sidebar is actually collapsed so it never intercepts left-edge clicks
      const sidebarEl = doc.querySelector('aside[data-cx-region="sidebar"], [data-cx-region="sidebar"], aside, nav[class*="sidebar"], [data-sidebar]');
      const sidebarCollapsed = Boolean(doc.querySelector('[data-sidebar-collapsed="true"]'));
      const sidebarExpanded = Boolean(sidebarEl && !sidebarCollapsed && sidebarEl.getBoundingClientRect().width >= 48);
      const peekHidden = s.sidebarPeek && !sidebarExpanded ? "false" : "true";
      const peekSig = `${peekHidden}|${s.sidebarPeek ? "1" : "0"}`;
      if (peekSig !== lastPeekSig) {
        lastPeekSig = peekSig;
        if (peekZone.getAttribute("data-hidden") !== peekHidden) peekZone.setAttribute("data-hidden", peekHidden);
      }
    }

    // Tag ongoing sidebar rows if host marks running state, and clear stale tags
    if (opts.workspaceDirty || opts.stateDirty || opts.effectsDirty || opts.force || !runningRowsInitialized) {
      runningRowsInitialized = true;
      const runningRows = new Set(
        doc.querySelectorAll(
          '[data-session-running="true"], [data-thread-running="true"], [class*="sidebar"] [data-running="true"]'
        )
      );
      for (const prev of taggedRunningRows) {
        if (!runningRows.has(prev)) prev.removeAttribute("data-cs-ongoing-item");
      }
      for (const row of runningRows) {
        if (row.getAttribute("data-cs-ongoing-item") !== "true") {
          row.setAttribute("data-cs-ongoing-item", "true");
        }
      }
      taggedRunningRows = runningRows;
    }

    // Width handle dwell guard (AbortSignal-scoped for clean teardown)
    if (opts.layoutDirty || opts.workspaceDirty || opts.effectsDirty || opts.force || !handlesInitialized) {
      handlesInitialized = true;
      const handles = doc.querySelectorAll('[class*="resize-handle"], [class*="width-handle"], [role="separator"][aria-orientation="vertical"]');
      for (const h of handles) {
        if (taggedHandles.has(h) || h.hasAttribute("data-cs-width-handle")) {
          taggedHandles.add(h);
          continue;
        }
        taggedHandles.add(h);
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
      syncSidebarAndHandles({
        force: true,
        layoutDirty: true,
        workspaceDirty: true,
        effectsDirty: true,
        stateDirty: true,
      });
      if (shouldRunRipple()) {
        if (rippleRaf === null) rippleRaf = requestAnimationFrame(drawRippleFrame);
      } else {
        canvas.setAttribute("data-active", "false");
      }
    },
    tick(frame, opts = {}) {
      syncRippleListeners();
      syncBrandBadge(frame?.blocked, Boolean(opts.forceRescan));
      syncSidebarAndHandles(opts);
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
      for (const el of taggedRunningRows) el.removeAttribute("data-cs-ongoing-item");
      for (const el of taggedHandles) {
        el.removeAttribute("data-cs-width-handle");
        el.removeAttribute("data-cs-dwell");
      }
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
