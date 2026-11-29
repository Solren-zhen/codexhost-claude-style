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
import { filterSearchEntries } from "../shared/workspace-ux.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

// 1. Validate manifest.json & settingsSchema alignment
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, "manifest.json"), "utf8"));
assert.equal(manifest.manifestVersion, 2);
assert.equal(manifest.version, "1.7.5");
assert.ok(Array.isArray(manifest.settingsSchema) && manifest.settingsSchema.length >= 15 && manifest.settingsSchema.length <= 24);
assert.ok(manifest.description.en.length <= 200, "description.en should stay <= 200 chars");
assert.ok(manifest.description["zh-CN"].length <= 120, "description.zh-CN should stay <= 120 chars");
for (const field of manifest.settingsSchema) {
  assert.ok(
    Object.prototype.hasOwnProperty.call(DEFAULT_SETTINGS, field.key),
    `manifest.settingsSchema key "${field.key}" missing from DEFAULT_SETTINGS`
  );
}

// 2. Validate desktop/index.js syntax, security & define() registration
const desktopCode = fs.readFileSync(path.join(rootDir, "desktop/index.js"), "utf8");
assert.ok(!/\bimport\s+.*from\s+["']/.test(desktopCode), "desktop/index.js must not contain raw ESM imports");
assert.ok(!/^export\s+/m.test(desktopCode), "desktop/index.js must not contain raw ESM exports");
assert.ok(!/\binnerHTML\b|\bouterHTML\b|\blocalStorage\b|\beval\s*\(/.test(desktopCode), "desktop/index.js must avoid restricted DOM/storage APIs");
const topDecls = [...desktopCode.matchAll(/^(?:const|let|var|function|async function)\s+([A-Za-z0-9_$]+)/gm)].map((m) => m[1]);
const declCounts = {};
for (const d of topDecls) declCounts[d] = (declCounts[d] || 0) + 1;
const dups = Object.entries(declCounts).filter(([, c]) => c > 1);
assert.deepEqual(dups, [], `Duplicate top-level declarations in desktop/index.js: ${JSON.stringify(dups)}`);

let definedPlugin = null;
vm.runInNewContext(desktopCode, {
  define(obj) {
    definedPlugin = obj;
  },
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  Math,
  Date,
  Map,
  Set,
  WeakMap,
  WeakSet,
  Promise,
  RegExp,
  Object,
  Array,
  Number,
  String,
  Boolean,
  JSON,
});
assert.ok(definedPlugin && typeof definedPlugin.activate === "function", "desktop/index.js must call define({ activate })");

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
assert.equal(DEFAULT_SETTINGS.autoPopover, "off");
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

console.log(`ALL VERIFICATION CHECKS PASSED (v${manifest.version})`);
