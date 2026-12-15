// Verification suite for Claude Style v1.7.0 (manifest, ESM modules, Desktop bundle, pure logic & DOM renderer).
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

import {
  DEFAULT_SETTINGS,
  buildDynamicHostCss,
  contrastRatio,
  createCustomScheme,
  normalizeSettings,
  resolvePalette,
} from "../shared/presets.mjs";
import { hasRichMarkdownSyntax, renderSafeMarkdownToDom } from "../shared/chat-ux.mjs";
import { EFFORT_PICKER_CSS, effortTierColor, isModelEffortMenuLabel } from "../shared/effort-picker.mjs";
import {
  filterSearchEntries,
  calculateDockPlacement,
  isModelControlCandidate,
  isLikelyModelControl,
  isReasoningSliderLabel,
  rangeProgressPercent,
  normalizeViewportDelta,
  WORKSPACE_UX_CSS,
} from "../shared/workspace-ux.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

// 1. Validate manifest.json (Web-only: no desktop entry, omit settingsSchema for freeform Studio storage)
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, "manifest.json"), "utf8"));
assert.equal(manifest.manifestVersion, 2);
assert.equal(manifest.version, "1.9.11");
assert.equal(manifest.settingsSchema, undefined, "manifest.settingsSchema should be omitted for freeform Studio storage");
assert.equal(manifest.desktop, undefined, "manifest.desktop should be omitted (CodexHost Web only)");
assert.equal(manifest.slots, undefined, "manifest.slots should be omitted when desktop entry is removed");
assert.equal(manifest.web?.entry, "web/index.mjs");
assert.equal(manifest.page?.entry, "page/index.mjs");
assert.match(manifest.details.en, /Native Model & Effort Picker/i);
assert.match(manifest.details["zh-CN"], /模型与思考强度菜单美化/);
assert.ok(manifest.description.en.length <= 200, "description.en should stay <= 200 chars");
assert.ok(manifest.description["zh-CN"].length <= 120, "description.zh-CN should stay <= 120 chars");

// 2. Validate web/index.mjs security
const webCode = fs.readFileSync(path.join(rootDir, "web/index.mjs"), "utf8");
assert.ok(!/\binnerHTML\b|\bouterHTML\b|\blocalStorage\b|\beval\s*\(/.test(webCode), "web/index.mjs must avoid restricted DOM/storage APIs");

// 3. Validate WCAG contrast & multi-scheme palette resolution
const ratioBW = contrastRatio("#161616", "#FFFFFF");
assert.ok(ratioBW > 15, `Expected high contrast for dark ink on white, got ${ratioBW}`);
const scheme = createCustomScheme("forest", "Emerald Study");
scheme.accent = "#226644";
scheme.darkEdges = "flat";
const normalized = normalizeSettings({
  themePreset: scheme.id,
  paletteSchemes: [scheme],
  backgroundOpacity: "85",
  interfaceFontSize: "115",
  fontProse: ["Georgia", "Noto Serif SC"],
  turnNavPosition: "left-top",
  reasoningDisplay: "collapsed",
});
assert.equal(normalized.themePreset, scheme.id);
assert.equal(normalized.backgroundOpacity, "85");
assert.equal(normalized.interfaceFontSize, "115");
assert.equal(normalized.turnNavPosition, "left-top");
assert.equal(normalized.reasoningDisplay, "collapsed");
assert.deepEqual(normalizeSettings({ workspaceDockOffset: { x: 0.5, y: -0.25 } }).workspaceDockOffset, { x: 0.5, y: -0.25 });
assert.deepEqual(normalizeSettings({ workspaceDockOffset: { x: 2, y: -3 } }).workspaceDockOffset, { x: 0, y: 0 }, "dock offsets must stay normalized and viewport-clamped");
assert.equal(isLikelyModelControl("Select model"), true);
assert.equal(isLikelyModelControl("Model: Claude Opus"), true);
assert.equal(isLikelyModelControl("停止生成"), false, "send/stop controls must not be restyled as model selectors");
assert.equal(isModelControlCandidate({
  textContent: "Claude Opus",
  closest: () => null,
  getAttribute: (name) => name === "data-testid" ? "model-picker" : "",
}), true, "semantic model picker hooks should be recognized even when labels only show the selected model");
assert.equal(isModelControlCandidate({
  textContent: "Claude Opus",
  closest: (selector) => selector.includes('[role="option"]') ? {} : null,
  getAttribute: (name) => name === "data-testid" ? "model-option" : "",
}), false, "menu options must not be styled as the model selector trigger");
assert.equal(isReasoningSliderLabel("Reasoning effort"), true);
assert.equal(isReasoningSliderLabel("思考强度"), true);
assert.equal(isReasoningSliderLabel("Temperature"), false, "unrelated sliders must retain host styling");
assert.equal(rangeProgressPercent(50, 0, 100), 50);
assert.equal(rangeProgressPercent(150, 0, 100), 100, "range progress must clamp to the native bounds");
assert.match(WORKSPACE_UX_CSS, /data-cs-reasoning-slider[^]*::-webkit-slider-thumb/);
assert.match(WORKSPACE_UX_CSS, /data-cs-reasoning-slider[^]*::-moz-range-thumb/);
assert.equal(normalizeViewportDelta(100, 50), 1);
assert.deepEqual(calculateDockPlacement({
  viewportWidth: 1280, viewportHeight: 720, dockWidth: 120, dockHeight: 32,
  drawerWidth: 268, drawerHeight: 320, offset: { x: 0, y: 0 },
}), { left: 1088, top: 64, drawerLeft: 940, drawerTop: 102 });
const clampedDock = calculateDockPlacement({
  viewportWidth: 640, viewportHeight: 480, dockWidth: 120, dockHeight: 32,
  drawerWidth: 268, drawerHeight: 320, offset: { x: -1, y: 1 },
});
assert.ok(clampedDock.left >= 8 && clampedDock.left + 120 <= 632);
assert.ok(clampedDock.top >= 8 && clampedDock.top + 32 <= 472);
assert.match(WORKSPACE_UX_CSS, /\.cs-ws-dock\s*\{[^}]*pointer-events:\s*none/s);
assert.match(WORKSPACE_UX_CSS, /\.cs-ws-btn\s*\{[^}]*pointer-events:\s*auto/s);
assert.match(WORKSPACE_UX_CSS, /\[data-cs-model-control\] \{[^}]*--cs-model-surface: var\(--dsw-alias-button-elevated-fill, transparent\)[^}]*background:[^;]*var\(--cs-model-surface\)/);
assert.match(WORKSPACE_UX_CSS, /\[data-cs-model-control\]:hover \{[^}]*background:[^;]*var\(--cs-model-surface\)/);
assert.match(WORKSPACE_UX_CSS, /\[data-cs-model-control\]\[aria-expanded="true"\]/);
assert.match(WORKSPACE_UX_CSS, /prefers-reduced-motion:\s*reduce/);
const hostEngineSource = fs.readFileSync(path.join(rootDir, "shared/host-engine.mjs"), "utf8");
assert.match(hostEngineSource, /onDockOffsetChange:[\s\S]*?workspaceDockOffset[\s\S]*?api\.storage\.get\(\)[\s\S]*?api\.storage\.set\(\{ \.\.\.\(stored \|\| \{\}\), workspaceDockOffset \}\)/,
  "dock position must persist without replacing other extension settings");
assert.equal(DEFAULT_SETTINGS.autoPopover, "off");
assert.equal(DEFAULT_SETTINGS.effortPicker, true);
assert.equal(DEFAULT_SETTINGS.effortPickerMagnetic, true);
assert.equal(normalizeSettings({ effortPicker: false }).effortPicker, false);
assert.equal(isModelEffortMenuLabel("Model and reasoning effort"), true);
assert.equal(isModelEffortMenuLabel("模型和推理强度"), true);
assert.equal(isModelEffortMenuLabel("Other menu"), false);
assert.equal(effortTierColor(0), "#5A9B72");
assert.equal(effortTierColor(99), "#8A63B5");
assert.match(EFFORT_PICKER_CSS, /data-cs-effort-range-card/);
assert.match(EFFORT_PICKER_CSS, /aria-checked="true"/);
assert.equal(DEFAULT_SETTINGS.chatSend, "off");
assert.equal(DEFAULT_SETTINGS.caretMotion, "off");
const resolved = resolvePalette(normalized);
assert.equal(resolved.accent, "#226644");
assert.equal(resolved.darkEdges, "flat");
const cssWeb = buildDynamicHostCss(normalized, "web");
assert.ok(cssWeb.includes("color-mix(in srgb,"), "backgroundOpacity < 100 should emit color-mix canvas rule");
assert.ok(cssWeb.includes("font-size: 115%"), "interfaceFontSize should emit UI font scaling");
assert.ok(cssWeb.includes('Georgia, "Noto Serif SC"'), "custom fontProse should be emitted");

// 4. Validate pure-DOM Markdown + Table + Math renderer (and XSS neutralization)
assert.equal(hasRichMarkdownSyntax("plain hello"), false);
assert.equal(hasRichMarkdownSyntax("# Title\n$E = mc^2$"), true);

function createMockDoc() {
  const makeNode = (tag) => ({
    tag,
    className: "",
    textContent: "",
    href: "",
    children: [],
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    append(...items) {
      this.children.push(...items);
    },
    replaceChildren() {
      this.children = [];
    },
  });
  return {
    createElement: makeNode,
    createTextNode: (text) => ({ tag: "#text", textContent: text }),
  };
}
const mockDoc = createMockDoc();
const container = mockDoc.createElement("div");
renderSafeMarkdownToDom(
  mockDoc,
  container,
  "# Heading\n**bold** and `code` and $\\alpha$\n| ColA | ColB |\n| --- | --- |\n| 1 | 2 |\n[bad](javascript:alert(1))\n<script>alert(1)</script>"
);
const flatten = (node) => [node, ...(node.children || []).flatMap(flatten)];
const allNodes = flatten(container);
assert.ok(allNodes.some((n) => n.tag === "h1"), "h1 should be created");
assert.ok(allNodes.some((n) => n.tag === "strong" && n.textContent === "bold"), "strong should be created");
assert.ok(allNodes.some((n) => n.tag === "code" && n.textContent === "code"), "code should be created");
assert.ok(allNodes.some((n) => n.className === "cs-md-math-inline" && n.textContent === "α"), "math symbol should render");
assert.ok(allNodes.some((n) => n.tag === "table"), "table should be created");
assert.ok(allNodes.some((n) => n.tag === "a" && n.href === "#"), "javascript: URL must be neutralized to #");
assert.ok(!allNodes.some((n) => n.tag === "script"), "raw <script> must never become a script element");

// 5. Validate workspace quick search ranking
const hits = filterSearchEntries(
  [
    { kind: "session", text: "Fix Vite build error" },
    { kind: "message", text: "Check build script output" },
    { kind: "session", text: "Unrelated chat" },
  ],
  "build"
);
assert.equal(hits.length, 2);
assert.equal(hits[0].kind, "session");

// 6. Validate all ESM files load cleanly
await import("../shared/sound.mjs");
await import("../shared/pet.mjs");
await import("../shared/effects.mjs");
await import("../shared/workspace-ux.mjs");
await import("../shared/host-engine.mjs");
await import("../web/index.mjs");
await import("../page/index.mjs");

const webCss = fs.readFileSync(path.join(rootDir, "web/style.css"), "utf8");
const desktopCss = fs.readFileSync(path.join(rootDir, "desktop/style.css"), "utf8");
assert.ok(webCss.includes("sidebar-glass-frosted") && webCss.includes("sidebar-glass-liquid"), "web/style.css must define frosted & liquid sidebar glass modes");
assert.match(webCss, /html\[data-cx-ext-claude-style-active\]\s+\[data-step-process-body\]\s*\{[^}]*mask-image:\s*none\s*!important;[^}]*-webkit-mask-image:\s*none\s*!important;/, "work-process scroll-edge masks must be disabled while the web extension is active");
assert.ok(desktopCss.includes("sidebar-glass-frosted") && desktopCss.includes("sidebar-glass-liquid"), "desktop/style.css must define frosted & liquid sidebar glass modes");
assert.ok(!webCss.includes("animation: cs-web-turn-in"), "blanket opacity:0 turn-in animation should be removed to prevent flicker");
assert.ok(!desktopCss.includes("animation: cs-desk-turn-in"), "blanket opacity:0 turn-in animation should be removed to prevent flicker");

const glassNorm = normalizeSettings({ sidebarGlassEnabled: true, sidebarGlassStyle: "liquid", sidebarGlassBlur: "28", themeBackground: "prism-mist", typography: "cjk-kai", fontWeight: "500", frostedMenus: true, highContrast: true, cornerStyle: "soft" });
assert.equal(glassNorm.fontWeight, "500");
assert.equal(glassNorm.rowSkip, false);
assert.equal(glassNorm.frostedMenus, true);
assert.equal(glassNorm.highContrast, true);
assert.equal(glassNorm.cornerStyle, "soft");
assert.equal(glassNorm.sidebarGlassEnabled, true);
assert.equal(glassNorm.sidebarGlassStyle, "liquid");
assert.equal(glassNorm.sidebarGlassBlur, "28");
assert.equal(glassNorm.themeBackground, "prism-mist");
assert.equal(glassNorm.typography, "cjk-kai");
const glassCss = buildDynamicHostCss(glassNorm, "web");
assert.ok(glassCss.includes("--cs-sidebar-blur: 28px;"), "dynamic CSS must emit --cs-sidebar-blur");
assert.ok(glassCss.includes("radial-gradient"), "themeBackground prism-mist must emit ambient gradient CSS");
assert.ok(webCss.includes("cs-liquid-glass-refract") && desktopCss.includes("cs-liquid-glass-refract"), "Liquid Glass must reference SVG optical refraction filter");
assert.ok(webCss.includes("type-cjk-kai") && webCss.includes("type-humanist") && webCss.includes("type-cjk-song") && webCss.includes("type-rounded"), "expanded typography presets must exist in web/style.css");

console.log(`ALL VERIFICATION CHECKS PASSED (v${manifest.version})`);
