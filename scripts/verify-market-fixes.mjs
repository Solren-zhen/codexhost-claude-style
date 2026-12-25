import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildDynamicHostCss, DEFAULT_SETTINGS, normalizeSettings } from "../shared/presets.mjs";
import * as workspace from "../shared/workspace-ux.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
const webCss = fs.readFileSync(path.join(root, "web/style.css"), "utf8");
const webEntry = fs.readFileSync(path.join(root, "web/index.mjs"), "utf8");
const pageEntry = fs.readFileSync(path.join(root, "page/index.mjs"), "utf8");
const hostEngine = fs.readFileSync(path.join(root, "shared/host-engine.mjs"), "utf8");
const chatUx = fs.readFileSync(path.join(root, "shared/chat-ux.mjs"), "utf8");
const effects = fs.readFileSync(path.join(root, "shared/effects.mjs"), "utf8");
const workspaceUx = fs.readFileSync(path.join(root, "shared/workspace-ux.mjs"), "utf8");

assert.equal(manifest.version, "1.9.16");
assert.equal(DEFAULT_SETTINGS.useHostWallpaper, true, "market upgrade defaults to CodexHost's existing wallpaper");
assert.equal(Object.prototype.hasOwnProperty.call(DEFAULT_SETTINGS, "pageZoom"), false, "plugin-internal page zoom must be removed");
assert.equal("pageZoom" in normalizeSettings({ pageZoom: "90" }), false, "legacy stored pageZoom values must be ignored");
assert.doesNotMatch(pageEntry, /pageZoom|界面整体缩放|Page Zoom|不随页面缩放/, "Studio must not expose or reference internal page zoom");
assert.deepEqual(normalizeSettings({ workspaceDockOffset: { x: 0.5, y: -0.25 } }).workspaceDockOffset, { x: 0.5, y: -0.25 });
assert.match(hostEngine, /desired\.add\(`\$\{markPrefix\}host-wallpaper`\)/, "host wallpaper state must be marked through CodexHost DOM API");
assert.match(hostEngine, /typeof api\.storage\?\.get === "function" && typeof api\.storage\?\.set === "function"/, "dock persistence must tolerate hosts without the optional storage API");
assert.match(hostEngine, /api\.storage\.get\(\)[\s\S]*?api\.storage\.set\(\{ \.{3}\(stored \|\| \{\}\), workspaceDockOffset \}\)/, "dock persistence must merge settings instead of replacing them");
assert.match(webCss, /data-cx-ext-claude-style-host-wallpaper\][^{]*\{[^}]*--dsw-alias-bg-base:\s*transparent\s*!important/s, "empty CodexHost marker must be matched by presence, never by value=\"true\"");
assert.doesNotMatch(webCss, /data-cx-ext-claude-style-host-wallpaper="true"/);
for (const target of ["web", "desktop"]) {
  const hostWallpaperCss = buildDynamicHostCss(normalizeSettings({ themeBackground: "prism-mist" }), target);
  assert.doesNotMatch(hostWallpaperCss, /body::before/, `${target}: host wallpaper mode must not create an extension-owned backdrop`);
  const extensionWallpaperCss = buildDynamicHostCss(normalizeSettings({ useHostWallpaper: false, themeBackground: "prism-mist" }), target);
  assert.match(extensionWallpaperCss, /body::before/, `${target}: disabling host wallpaper restores the extension background`);
  const legacyZoomCss = buildDynamicHostCss(normalizeSettings({ pageZoom: "90" }), target);
  assert.doesNotMatch(legacyZoomCss, /\bzoom\s*:/, `${target}: legacy pageZoom must never emit a body zoom rule`);
}
assert.equal(normalizeSettings({ useHostWallpaper: false }).useHostWallpaper, false, "explicit wallpaper opt-out must survive normalization");
assert.equal(normalizeSettings({ themeBackground: "prism-mist" }).themeBackground, "prism-mist", "legacy wallpaper settings remain stored and recoverable");
assert.match(webCss, /--dsw-specific-input-major:\s*#141414/, "Claude dark composer surface matches dsh-claude-style");
assert.match(webCss, /\[data-cx-ext-claude-style-type-editorial\][^{]*h2[\s\S]*?font-weight:\s*700/, "Claude h2 typography stays aligned with upstream");
assert.match(webCss, /\.md-code-block[\s\S]*?border:\s*1px solid var\(--dsw-alias-border-l1/, "code block frame remains on the host wrapper");
assert.match(webCss, /\[class\*="linkIcon"\][\s\S]*?display:\s*none/, "markdown link icons stay hidden");

// CodexHost 0.61 desktop-shell / wallpaper / chat DOM compatibility
assert.match(hostEngine, /\.cs-pet-perch\[data-hidden="true"\] \*[\s\S]*?pointer-events:\s*none\s*!important/, "hidden mascot descendants must never intercept pointer hit-testing");
assert.match(effects, /topAtBrand\?\.closest\?\.\("\.cs-overlay-layer, \.cs-claude-brand-overlay, \.cs-brand-badge"\)/, "brand occlusion probe must ignore the extension's own overlay layer");
assert.match(hostEngine, /doc\.documentElement\?\.style\.setProperty\(key, value\)/, "overlay palette vars must also be published on <html> so host composer controls inherit dark/light surfaces");
assert.match(hostEngine, /\[data-host-extension-page\]/, "host extension pages must hide chat overlays");
assert.match(hostEngine, /\[data-plugins-section\]/, "plugins marketplace must hide chat overlays");
assert.match(hostEngine, /data-codexhost-wallpaper/, "host wallpaper attribute changes must trigger refresh");
assert.match(hostEngine, /data-windows-titlebar/, "desktop-shell root attributes must be observed");
assert.match(webEntry, /data-chat-flow-kind="turn-error"/, "turn-error seats must count as errors");
assert.match(webEntry, /data-subagent-group|data-step-process/, "0.61 process/subagent markers must drive conducting state");
assert.match(chatUx, /data-chat-flow-kind="assistant-step"/, "streaming reveal must target 0.61 assistant-step rows");
assert.match(chatUx, /\[data-variant="think"\]/, "reasoning rows must be recognized by their 0.61 marker");
assert.match(webCss, /data-chat-flow-kind="assistant-step"\]/, "editorial typography must apply to 0.61 assistant-step rows");
assert.match(webCss, /\[data-layout-center-col\], \[data-plugins-section\]/, "sticky search backdrop must not depend on a <main> element");
assert.doesNotMatch(webCss, /\)\s+main\s+:is\(/, "legacy main-only sticky search selector must be removed");
assert.match(workspaceUx, /data-windows-titlebar/, "dock placement must detect the Windows caption bar");
assert.match(workspaceUx, /--dsh-windows-titlebar-height/, "dock placement must read the host titlebar height variable");
assert.match(workspaceUx, /headerBottom/, "dock placement must clear the active chat/group header");
assert.doesNotMatch(workspaceUx, /getBodyZoom|getComputedStyle\(doc\.body\)\.zoom/, "dock logic must not compensate for a plugin-internal body zoom");

assert.equal(workspace.isLikelyModelControl("Select model"), true);
assert.equal(workspace.isLikelyModelControl("选择模型，当前 GPT-6.3 Astra，推理等级 高"), true, "Chinese model trigger aria-label must match");
assert.equal(workspace.isLikelyModelControl("正在加载模型…"), true, "Chinese loading model trigger must match");
assert.equal(workspace.isLikelyModelControl("模型与推理等级"), true);
assert.equal(workspace.isLikelyModelControl("Claude Opus 4"), false, "model menu item names are not triggers");
const trigger = { textContent: "Select model", closest: () => null, getAttribute: () => "" };
const option = { textContent: "Claude Opus 4", closest: () => ({}), getAttribute: () => "" };
const zhTrigger = { textContent: "GPT-6.3 Astra 高", closest: () => null, getAttribute: (name) => (name === "aria-label" ? "选择模型，当前 GPT-6.3 Astra，推理等级 高" : "") };
assert.equal(workspace.isModelControlCandidate(trigger), true);
assert.equal(workspace.isModelControlCandidate(zhTrigger), true, "Chinese host model trigger must receive styling");
assert.equal(workspace.isModelControlCandidate(option), false, "menu/listbox options must not be styled as trigger controls");
assert.deepEqual(workspace.calculateDockPlacement({
  viewportWidth: 1280, viewportHeight: 720, dockWidth: 120, dockHeight: 32,
  drawerWidth: 268, drawerHeight: 320, offset: { x: 0, y: 0 },
}), { left: 1088, top: 64, drawerLeft: 940, drawerTop: 102 }, "dock and drawer positions must stay paired and on-screen at 1280x720");
assert.deepEqual(workspace.calculateDockPlacement({
  viewportWidth: 1600, viewportHeight: 841, dockWidth: 81, dockHeight: 28,
  drawerWidth: 268, drawerHeight: 320, offset: { x: 0, y: 0 }, topInset: 40, headerBottom: 97,
}), { left: 1447, top: 105, drawerLeft: 1260, drawerTop: 139 }, "Windows caption bar + chat header must push the dock below both");
assert.equal(workspace.calculateDockPlacement({
  viewportWidth: 1600, viewportHeight: 841, dockWidth: 81, dockHeight: 28,
  drawerWidth: 268, drawerHeight: 320, offset: { x: 0, y: -1 }, topInset: 40, headerBottom: 97,
}).top, 97, "dragging up must clamp to the header/titlebar floor instead of overlapping host controls");
assert.equal(workspace.calculateDockPlacement({
  viewportWidth: 1600, viewportHeight: 841, dockWidth: 81, dockHeight: 28,
  drawerWidth: 268, drawerHeight: 320, offset: { x: 0, y: 1 }, topInset: 40, headerBottom: 97,
}).top, 805, "dragging down must clamp to the viewport bottom");
assert.match(workspace.WORKSPACE_UX_CSS, /input\[type="range"\]/, "native effort slider remains native but receives visual polish");
assert.match(workspace.WORKSPACE_UX_CSS, /\.cs-ws-dock\s*\{[\s\S]*?top:\s*64px/, "dock CSS fallback must start below the chat header");
console.log("MARKET BASELINE + CODEXHOST 0.61 COMPAT CHECKS PASSED");
