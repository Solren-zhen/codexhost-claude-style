// Chat UX, smooth caret, composer Markdown+Math preview, reasoning/process/file folding,
// waiting timer/shimmer, answer anchor, row-skip & Sodium performance optimizations.
// Zero runtime dependencies; Light DOM & Shadow DOM safe; Desktop & Web dual-host.

export const CHAT_UX_CSS = `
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
html[data-cs-reasoning="stepped"] [data-chat-group-part="reasoning"] [data-phase] > div,
html[data-cs-reasoning="stepped"] [data-variant="think"] [data-phase] > div,
html[data-cs-reasoning="stepped"] [class*="reasoning"] [class*="body"],
html[data-cs-reasoning="stepped"] details[data-cs-reasoning-node][open] > :not(summary) {
  max-height: 3.1em;
  overflow: hidden;
  mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%);
  transition: max-height 220ms cubic-bezier(0.16, 1, 0.3, 1);
}
html[data-cs-reasoning="stepped"] [data-variant="think"]:hover [data-phase] > div,
html[data-cs-reasoning="stepped"] [data-variant="think"][data-expanded] [data-phase] > div,
html[data-cs-reasoning="stepped"] details[data-cs-reasoning-node]:hover > :not(summary),
html[data-cs-reasoning="stepped"] details[data-cs-reasoning-node][data-cs-user-expanded="true"] > :not(summary) {
  max-height: 480px;
  mask-image: none;
  -webkit-mask-image: none;
  overflow-y: auto;
}
html[data-cs-reasoning="collapsed"] details[data-cs-reasoning-node]:not([data-cs-user-expanded="true"]) > :not(summary) {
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
  font-family: "Anthropic Serif", "ClaudeStyle Serif", Georgia, serif;
}
.cs-md-preview h1 { font-size: 16px; }
.cs-md-preview h2 { font-size: 14.5px; }
.cs-md-preview h3 { font-size: 13.5px; }
.cs-md-preview p { margin: 4px 0; }
.cs-md-preview code {
  font-family: "Anthropic Mono", "ClaudeStyle Mono", ui-monospace, Menlo, monospace;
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
  font-family: "Anthropic Serif", "ClaudeStyle Serif", "Times New Roman", Georgia, serif;
  font-style: italic;
  background: rgba(128, 128, 128, 0.08);
}
.cs-md-math-inline {
  font-family: "Anthropic Serif", "ClaudeStyle Serif", "Times New Roman", Georgia, serif;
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

export function hasRichMarkdownSyntax(text) {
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

export function renderSafeMarkdownToDom(doc, container, source) {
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

export function createChatUxEngine(opts) {
  const { doc, hostType, overlayRoot, getSettings, getLocale, getComposer } = opts;
  const ac = new AbortController();
  const { signal } = ac;
  const caretMeasurer = createCaretMeasurer(doc);
  let wasRunning = false;
  let isCurrentlyRunning = false;
  let lastRevealScanAt = 0;
  let lastHtmlFlagsSig = "";
  let knownUserTurnCount = 0;
  let lastDraftText = "";
  let typingTimer = null;
  let caretRaf = null;
  let highlightSupported = typeof CSS !== "undefined" && typeof CSS.highlights !== "undefined" && typeof Highlight !== "undefined";
  const textLenCache = new WeakMap();
  const observedSkipRows = new WeakSet();
  const processedBoldTurns = new WeakMap();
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
    const reasoning = s.reasoningDisplay || "stepped";
    const processRows = s.processRows || "flat";
    const rowSkip = s.rowSkip ? "true" : "false";
    const sodium = s.sodiumMode ? "true" : "false";
    const sig = `${reasoning}|${processRows}|${rowSkip}|${sodium}`;
    if (sig === lastHtmlFlagsSig) return;
    lastHtmlFlagsSig = sig;
    if (root.getAttribute("data-cs-reasoning") !== reasoning) root.setAttribute("data-cs-reasoning", reasoning);
    if (root.getAttribute("data-cs-process-rows") !== processRows) root.setAttribute("data-cs-process-rows", processRows);
    if (root.getAttribute("data-cs-row-skip") !== rowSkip) root.setAttribute("data-cs-row-skip", rowSkip);
    if (root.getAttribute("data-cs-sodium") !== sodium) root.setAttribute("data-cs-sodium", sodium);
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
        : '[data-chat-turn][data-chat-flow-kind="assistant"], [data-chat-turn][data-chat-flow-kind="response"], [data-chat-turn][data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"])'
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
      'details[class*="reason"], details[class*="think"], [data-chat-flow-kind*="reason"], [data-chat-flow-kind*="think"], [data-variant="think"], [data-chat-group-part="reasoning"]'
    );
    for (const node of reasoningNodes) {
      if (!node.hasAttribute("data-cs-reasoning-node")) {
        node.setAttribute("data-cs-reasoning-node", "true");
        if (node.tagName === "DETAILS") {
          node.addEventListener("click", () => {
            const cur = node.getAttribute("data-cs-user-expanded") === "true";
            node.setAttribute("data-cs-user-expanded", cur ? "false" : "true");
          }, { signal });
        }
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
  function fixResidualCjkBold(isRunning) {
    if (isRunning) return;

    const turns = doc.querySelectorAll(
      '[data-chat-turn]:not([data-chat-flow-kind="user"]), [data-message-author-role="assistant"]'
    );
    const SKIP_SEL = 'code, pre, textarea, input, script, style, kbd, samp, [contenteditable="true"], .cs-overlay-layer';
    const BOLD_RE = /\*\*([^\s*\n][^*\n]*?)\*\*/g;

    for (const turn of turns) {
      const previous = processedBoldTurns.get(turn);
      if (previous === true) continue;
      if (Array.isArray(previous) && previous.length > 0 && previous.every((el) => el.isConnected && turn.contains(el))) continue;
      if (turn.closest?.('[data-chat-group-part="reasoning"], [data-step-process], [data-variant="think"]')) {
        processedBoldTurns.set(turn, true);
        continue;
      }
      const rawText = turn.textContent || "";
      if (typeof previous === "number" && previous === rawText.length) continue;
      if (!rawText.includes("**")) {
        processedBoldTurns.set(turn, rawText.length);
        continue;
      }
      const inserted = [];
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
          inserted.push(strong);
          lastIdx = m.index + m[0].length;
        }
        if (lastIdx < text.length) {
          frag.appendChild(doc.createTextNode(text.slice(lastIdx)));
        }
        node.parentNode?.replaceChild(frag, node);
      }
      processedBoldTurns.set(turn, inserted.length > 0 ? inserted : rawText.length);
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
    tick(state, opts = {}) {
      const isRunning = Boolean(state?.running);
      isCurrentlyRunning = isRunning;
      if (isRunning) caretEl.setAttribute("data-visible", "false");
      syncHtmlFlags();
      const structure = opts.structure !== false;
      if (structure) scanChatStructure(isRunning);
      if (structure || opts.bold) fixResidualCjkBold(isRunning);
      if (isRunning && (structure || opts.reveal)) scanStreamingReveal();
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
      lastHtmlFlagsSig = "";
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
