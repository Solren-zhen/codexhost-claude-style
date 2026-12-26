import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  DEFAULT_SETTINGS,
  PRESETS,
  buildBundledFontsCssFromMap,
  buildDynamicHostCss,
  normalizeSettings,
} from "../shared/presets.mjs";
import {
  EFFORT_PICKER_CSS,
  effortTierColor,
  isModelEffortMenuLabel,
} from "../shared/effort-picker.mjs";
import * as workspace from "../shared/workspace-ux.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const manifest = JSON.parse(read("manifest.json"));
const webCss = read("web/style.css");
const webEntry = read("web/index.mjs");
const pageEntry = read("page/index.mjs");
const hostEngine = read("shared/host-engine.mjs");
const chatUx = read("shared/chat-ux.mjs");
const effects = read("shared/effects.mjs");
const workspaceUx = read("shared/workspace-ux.mjs");

let checks = 0;
function check(fn, label) {
  checks += 1;
  fn();
  void label;
}

// Release identity and single source of truth
check(() => assert.equal(manifest.version, "2.0.0"), "manifest version");
check(() => assert.equal(manifest.web?.entry, "web/index.mjs"), "web entry");
check(() => assert.equal("desktop" in manifest, false, "manifest must remain Web-only"), "web only");
check(() => assert.equal(fs.existsSync(path.join(root, "desktop")), false, "dead desktop build output must not ship"), "no desktop");
check(() => assert.equal(fs.existsSync(path.join(root, "shared/effort-picker.mjs")), true), "effort picker module");
check(() => assert.doesNotMatch(read("web/style.css"), /silhouette/i), "no local silhouette override");

// Settings and migrations
check(() => assert.equal(DEFAULT_SETTINGS.useHostWallpaper, true), "host wallpaper default");
check(() => assert.equal(DEFAULT_SETTINGS.effortPicker, true), "effort picker default");
check(() => assert.equal(DEFAULT_SETTINGS.effortPickerMagnetic, true), "effort magnetic default");
check(() => assert.equal(DEFAULT_SETTINGS.effortPickerMotion, true), "effort motion default");
check(() => assert.equal(DEFAULT_SETTINGS.frostedMenus, false), "menus stay flat by default like dsh-claude-style");
check(() => assert.equal(Object.hasOwn(DEFAULT_SETTINGS, "pageZoom"), false), "page zoom removed");
check(() => assert.equal("pageZoom" in normalizeSettings({ pageZoom: "90" }), false), "legacy page zoom ignored");
check(() => assert.deepEqual(
  normalizeSettings({
    effortPicker: false,
    effortPickerMagnetic: false,
    effortPickerMotion: false,
  }),
  {
    ...normalizeSettings(DEFAULT_SETTINGS),
    effortPicker: false,
    effortPickerMagnetic: false,
    effortPickerMotion: false,
  }
), "effort settings round-trip");
check(() => assert.equal(normalizeSettings({ useHostWallpaper: false }).useHostWallpaper, false), "wallpaper opt-out");
check(() => assert.equal(normalizeSettings({ effortPicker: "no" }).effortPicker, true), "invalid effort value falls back");

// dsh-claude-style 0.23.5 visual-token parity
const claudePreset = PRESETS.find((preset) => preset.id === "claude");
check(() => assert.equal(claudePreset.light.bg, "#FFFFFF"), "Claude light canvas is pure white");
check(() => assert.equal(claudePreset.light.sidebar, "#FAFAFA"), "Claude light sidebar matches upstream");
check(() => assert.equal(claudePreset.dark.inputSurface, "#141414"), "Claude dark composer surface matches upstream");
check(() => assert.equal(claudePreset.brandText.dark, "#FBFBFB"), "Claude dark on-accent ink matches upstream");
check(() => assert.match(webCss, /#3366D0/i), "Claude selection blue is present");
check(() => assert.match(webCss, /--cs-prose-link/), "prose links use a dedicated blue token");
check(() => assert.match(webCss, /\[data-cx-ext-claude-style-type-editorial\][^{]*h2[\s\S]*?font-weight:\s*700/), "Claude h2 weight matches upstream");
check(() => assert.match(webCss, /\.md-code-block[\s\S]*?border:\s*1px solid var\(--dsw-alias-border-l1/), "code frame lives on the .md-code-block wrapper");
check(() => assert.match(webCss, /--dsh-thread-row-height:\s*28px/), "relaxed sidebar rows use 28px");
check(() => assert.match(webCss, /border-radius:\s*7px !important/), "composer send button uses the Claude 7px corner");
check(() => assert.match(webCss, /\[class\*="linkIcon"\][\s\S]*?display:\s*none/), "host link-category glyphs are hidden in prose");
check(() => assert.match(webCss, /\[class\*="fileMention"\]/), "file mentions keep the Claude link treatment");
check(() => assert.match(webCss, /\[data-workspace-drag-row\][\s\S]*?height:\s*28px/), "project rows match Claude height");
check(() => assert.match(webCss, /\[data-thread-sortable\][\s\S]*?--dsh-row-surface:\s*var\(--dsw-alias-interactive-bg-hover/), "selected session rows paint the neutral hover wash");
check(() => assert.match(webCss, /tr > :last-child/), "table header and body trailing cells share the 16px inset");
check(() => assert.match(webCss, /div:has\(> table\)[\s\S]*?border:\s*0\.5px solid/), "table frame uses the upstream 0.5px hairline");
check(() => assert.match(pageEntry, /0\.23\.5/), "Studio documents the aligned upstream version");
check(() => assert.doesNotMatch(pageEntry, /0\.22\.5/), "no stale 0.22.5 copy remains");

const cyrillicCss = buildBundledFontsCssFromMap({
  inter: "inter.woff2",
  interCyrillic: "inter-cyrillic.woff2",
  serif: "serif.woff2",
  serifCyrillic: "serif-cyrillic.woff2",
});
check(() => assert.match(cyrillicCss, /inter-cyrillic\.woff2/), "Cyrillic Inter font is registered");
check(() => assert.match(cyrillicCss, /serif-cyrillic\.woff2/), "Cyrillic Serif font is registered");
check(() => assert.equal(fs.existsSync(path.join(root, "assets/fonts/InterCyrillicVariable.woff2")), true), "Cyrillic Inter asset ships");
check(() => assert.equal(fs.existsSync(path.join(root, "assets/fonts/NotoSerifCyrillicVariable.woff2")), true), "Cyrillic Serif asset ships");
const anthropicCss = buildBundledFontsCssFromMap({
  anthropicSans: "anthropic-sans.woff2",
  anthropicSerif: "anthropic-serif.woff2",
  anthropicMono: "anthropic-mono.woff2",
});
check(() => assert.match(anthropicCss, /font-family: "Anthropic Sans"; src: url\("anthropic-sans\.woff2"\) format\("woff2"\)/), "bundled Anthropic Sans font-face is registered");
check(() => assert.match(anthropicCss, /font-family: "Anthropic Serif"; src: url\("anthropic-serif\.woff2"\) format\("woff2"\)/), "bundled Anthropic Serif font-face is registered");
check(() => assert.match(anthropicCss, /font-family: "Anthropic Mono"; src: url\("anthropic-mono\.woff2"\) format\("woff2"\)/), "bundled Anthropic Mono font-face is registered");
check(() => assert.equal(fs.existsSync(path.join(root, "assets/fonts/AnthropicSansWebText.woff2")), true), "Anthropic Sans asset ships");
check(() => assert.equal(fs.existsSync(path.join(root, "assets/fonts/AnthropicSerifWebText.woff2")), true), "Anthropic Serif asset ships");
check(() => assert.equal(fs.existsSync(path.join(root, "assets/fonts/AnthropicMonoWeb.woff2")), true), "Anthropic Mono asset ships");
check(() => assert.equal(fs.readFileSync(path.join(root, "assets/fonts/AnthropicSansWebText.woff2")).subarray(0, 4).toString("hex"), "774f4632"), "Anthropic Sans is a WOFF2 font");
check(() => assert.match(read("shared/presets.mjs"), /AnthropicSansWebText\.woff2[\s\S]*AnthropicSerifWebText\.woff2[\s\S]*AnthropicMonoWeb\.woff2/), "bundled font loader resolves the Anthropic files");
check(() => assert.match(webCss, /"Anthropic Sans", "ClaudeStyle Inter"/), "default UI stack leads with the bundled Anthropic Sans");
check(() => assert.match(webCss, /"Anthropic Serif", "ClaudeStyle Serif"/), "default prose stack leads with the bundled Anthropic Serif");
check(() => assert.match(webCss, /"Anthropic Mono", "ClaudeStyle Mono"/), "default code stack leads with the bundled Anthropic Mono");
check(() => assert.match(webCss, /html\[data-cx-ext-claude-style-type-editorial\]\s*\{[^}]*--dsw-font-family:\s*"Anthropic Sans"/), "editorial mode sets the host --dsw-font-family token to Anthropic Sans");
check(() => assert.match(webCss, /--dsh-claude-font-prose:\s*"Anthropic Serif"/), "editorial mode publishes the Claude prose token");
check(() => assert.match(webCss, /--dsh-claude-font-code:\s*"Anthropic Mono"/), "editorial mode publishes the Claude code token");
check(() => assert.match(webCss, /--dsw-font-markdown-h2:\s*700[^;]*var\(--dsh-claude-font-prose\)/), "markdown h2 token carries the Claude 700 weight and serif family");
check(() => assert.match(webCss, /--dsw-font-markdown-h3:\s*700[^;]*var\(--dsh-claude-font-prose\)/), "markdown h3 token carries the Claude 700 weight and serif family");
check(() => assert.match(buildDynamicHostCss(normalizeSettings({ themePreset: "claude" }), "web"), /--dsw-specific-input-major:\s*#141414/), "dynamic dark composer surface matches upstream");

for (const target of ["web", "desktop"]) {
  check(() => {
    const hostWallpaperCss = buildDynamicHostCss(normalizeSettings({ themeBackground: "prism-mist" }), target);
    assert.doesNotMatch(hostWallpaperCss, /body::before/, `${target}: host wallpaper mode must not own the backdrop`);
    const extensionWallpaperCss = buildDynamicHostCss(normalizeSettings({ useHostWallpaper: false, themeBackground: "prism-mist" }), target);
    assert.match(extensionWallpaperCss, /body::before/, `${target}: opt-out restores extension backdrop`);
    const legacyZoomCss = buildDynamicHostCss(normalizeSettings({ pageZoom: "90" }), target);
    assert.doesNotMatch(legacyZoomCss, /\bzoom\s*:/, `${target}: legacy pageZoom never emits zoom`);
  }, `${target}: host wallpaper contract`);
}

// Effort picker module
check(() => assert.equal(isModelEffortMenuLabel("Model and reasoning effort"), true), "English effort menu label");
check(() => assert.equal(isModelEffortMenuLabel("模型与思考强度"), true), "Chinese effort menu label");
check(() => assert.equal(isModelEffortMenuLabel("Response speed"), false), "speed menu is not effort menu");
check(() => assert.match(EFFORT_PICKER_CSS, /data-cs-effort-input/), "effort range CSS");
check(() => assert.equal(effortTierColor(0), "#5A9B72"), "effort tier low");
check(() => assert.equal(effortTierColor(100), "#8A63B5"), "effort tier high");

// Studio and host integration
check(() => assert.match(pageEntry, /settings\.effortPicker/), "Studio effort picker toggle");
check(() => assert.match(pageEntry, /settings\.effortPickerMagnetic/), "Studio magnetic toggle");
check(() => assert.match(pageEntry, /settings\.effortPickerMotion/), "Studio motion toggle");
check(() => assert.match(pageEntry, /cs-bg-card/), "Theme Background entry is always rendered");
check(() => assert.match(pageEntry, /关闭后可配置主题背景|off to configure Theme Background/), "host wallpaper toggle explains Theme Background");
check(() => assert.doesNotMatch(pageEntry, /pageZoom|界面整体缩放|Page Zoom|不随页面缩放/), "Studio no zoom");
check(() => assert.match(hostEngine, /EFFORT_PICKER_CSS/), "host engine injects effort CSS");
check(() => assert.match(hostEngine, /createEffortPickerPolish/), "host engine creates effort picker");
check(() => assert.match(hostEngine, /effortPicker\.destroy\(\)/), "host engine disposes effort picker");

// CodexHost compatibility contracts retained from the market baseline
check(() => assert.match(hostEngine, /desired\.add\(`\$\{markPrefix\}host-wallpaper`\)/), "host wallpaper marker");
check(() => assert.match(hostEngine, /api\.storage\.get\(\)[\s\S]*?api\.storage\.set\(\{ \.{3}\(stored \|\| \{\}\), workspaceDockOffset \}\)/) , "dock persistence merge");
check(() => assert.match(webCss, /data-cx-ext-claude-style-host-wallpaper\][^{]*\{[^}]*--dsw-alias-bg-base:\s*transparent\s*!important/s), "wallpaper marker selector");
check(() => assert.match(hostEngine, /\[data-host-extension-page\]/), "host extension page detection");
check(() => assert.match(hostEngine, /\[data-plugins-section\]/), "plugins page detection");
check(() => assert.match(hostEngine, /data-codexhost-wallpaper/), "wallpaper mutation observation");
check(() => assert.match(hostEngine, /data-windows-titlebar/), "windows titlebar observation");
check(() => assert.match(webEntry, /data-chat-flow-kind="turn-error"/), "turn error detection");
check(() => assert.match(webEntry, /data-subagent-group|data-step-process/), "process detection");
check(() => assert.match(chatUx, /data-chat-flow-kind="assistant-step"/), "assistant-step support");
check(() => assert.match(chatUx, /\[data-variant="think"\]/), "think row support");
check(() => assert.match(webCss, /data-chat-flow-kind="assistant-step"\]/), "assistant-step typography");
check(() => assert.match(workspaceUx, /data-windows-titlebar/), "dock titlebar support");
check(() => assert.match(workspaceUx, /--dsh-windows-titlebar-height/), "dock titlebar variable");
check(() => assert.match(workspaceUx, /headerBottom/), "dock header clearance");
check(() => assert.doesNotMatch(workspaceUx, /getBodyZoom|getComputedStyle\(doc\.body\)\.zoom/), "no body zoom compensation");

// Pure workspace logic retained
check(() => assert.equal(workspace.isLikelyModelControl("Select model"), true), "model control");
check(() => assert.equal(workspace.isLikelyModelControl("选择模型，当前 GPT-6.3 Astra，推理等级 高"), true), "Chinese model control");
check(() => assert.equal(workspace.isLikelyModelControl("正在加载模型…"), true), "loading model control");
check(() => assert.equal(workspace.isLikelyModelControl("模型与推理等级"), true), "Chinese reasoning control");
check(() => assert.equal(workspace.isLikelyModelControl("Claude Opus 4"), false), "model option is not trigger");
const trigger = { textContent: "Select model", closest: () => null, getAttribute: () => "" };
const option = { textContent: "Claude Opus 4", closest: () => ({}), getAttribute: () => "" };
const zhTrigger = { textContent: "GPT-6.3 Astra 高", closest: () => null, getAttribute: (name) => (name === "aria-label" ? "选择模型，当前 GPT-6.3 Astra，推理等级 高" : "") };
check(() => assert.equal(workspace.isModelControlCandidate(trigger), true), "model candidate");
check(() => assert.equal(workspace.isModelControlCandidate(zhTrigger), true), "Chinese model candidate");
check(() => assert.equal(workspace.isModelControlCandidate(option), false), "model option rejected");
check(() => assert.deepEqual(workspace.calculateDockPlacement({
  viewportWidth: 1280,
  viewportHeight: 720,
  dockWidth: 120,
  dockHeight: 32,
  drawerWidth: 268,
  drawerHeight: 320,
  offset: { x: 0, y: 0 },
}), { left: 1088, top: 64, drawerLeft: 940, drawerTop: 102 }), "dock placement");
check(() => assert.deepEqual(workspace.calculateDockPlacement({
  viewportWidth: 1600,
  viewportHeight: 841,
  dockWidth: 81,
  dockHeight: 28,
  drawerWidth: 268,
  drawerHeight: 320,
  offset: { x: 0, y: 0 },
  topInset: 40,
  headerBottom: 97,
}), { left: 1447, top: 105, drawerLeft: 1260, drawerTop: 139 }), "windows dock placement");
check(() => assert.equal(workspace.calculateDockPlacement({
  viewportWidth: 1600,
  viewportHeight: 841,
  dockWidth: 81,
  dockHeight: 28,
  drawerWidth: 268,
  drawerHeight: 320,
  offset: { x: 0, y: -1 },
  topInset: 40,
  headerBottom: 97,
}).top, 97), "dock clamp top");
check(() => assert.equal(workspace.calculateDockPlacement({
  viewportWidth: 1600,
  viewportHeight: 841,
  dockWidth: 81,
  dockHeight: 28,
  drawerWidth: 268,
  drawerHeight: 320,
  offset: { x: 0, y: 1 },
  topInset: 40,
  headerBottom: 97,
}).top, 805), "dock clamp bottom");
check(() => assert.match(workspace.WORKSPACE_UX_CSS, /input\[type="range"\]/), "native effort slider polish");
check(() => assert.match(workspace.WORKSPACE_UX_CSS, /\.cs-ws-dock\s*\{[\s\S]*?top:\s*64px/), "dock fallback");

// Host compatibility static checks
check(() => assert.match(hostEngine, /\.cs-pet-perch\[data-hidden="true"\] \*[\s\S]*?pointer-events:\s*none\s*!important/), "hidden mascot pointer events");
check(() => assert.match(effects, /topAtBrand\?\.closest\?\.\("\.cs-overlay-layer, \.cs-claude-brand-overlay, \.cs-brand-badge"\)/), "brand occlusion ignores overlay");
check(() => assert.match(hostEngine, /doc\.documentElement\?\.style\.setProperty\(key, value\)/), "overlay vars published on html");
check(() => assert.match(webCss, /\[data-layout-center-col\], \[data-plugins-section\]/), "sticky search backdrop selector");
check(() => assert.doesNotMatch(webCss, /\)\s+main\s+:is\(/), "legacy main-only sticky selector");

// Performance architecture guards (expected after the refactor)
check(() => assert.match(hostEngine, /IntersectionObserver/), "navigator uses IntersectionObserver");
check(() => assert.doesNotMatch(hostEngine, /setInterval\(/, "no 1s full refresh interval"), "no polling interval");
check(() => assert.match(hostEngine, /markDirty|dirty/), "dirty flag pipeline");
check(() => assert.match(chatUx, /WeakSet|WeakMap/), "chat incremental caches");
check(() => assert.match(workspaceUx, /WeakSet|WeakMap|lastFlags|signature/), "workspace incremental cache");
check(() => assert.match(effects, /WeakSet|WeakMap|lastBrand|lastSidebar/), "effects incremental cache");

console.log(`ALL VERIFICATION CHECKS PASSED (v${manifest.version}, ${checks} checks)`);
