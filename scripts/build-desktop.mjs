// Builds desktop/index.js classic script bundle from shared/*.mjs in topological order.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const SHARED_ORDER = [
  "shared/presets.mjs",
  "shared/sound.mjs",
  "shared/pet.mjs",
  "shared/chat-ux.mjs",
  "shared/effects.mjs",
  "shared/effort-picker.mjs",
  "shared/workspace-ux.mjs",
  "shared/host-engine.mjs",
];

function stripEsmSyntax(code) {
  return code
    // Strip single-line and multi-line import statements
    .replace(/^import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
    // Convert `export const/let/var/function/async function/class` to local declarations
    .replace(/^export\s+(async\s+function|function|const|let|var|class)\s+/gm, "$1 ")
    .trim();
}

const DESKTOP_ENTRY = `
define({
  activate(api) {
    const doc = document;
    let treeRunning = false;
    let treeConducting = false;
    let treeApproval = false;
    let treeError = false;
    let activeSessions = [];
    let activeSessionTitles = new Set();

    function scanTreeSnapshot(node) {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) {
        for (const item of node) scanTreeSnapshot(item);
        return;
      }
      const status = String(node.status || node.state || node.runState || "").toLowerCase();
      if (/running|streaming|in_progress|working|busy|active_turn/.test(status)) {
        treeRunning = true;
        const title = String(node.title || node.name || node.label || node.id || "").trim().slice(0, 64);
        if (title && !activeSessionTitles.has(title)) {
          activeSessionTitles.add(title);
          activeSessions.push({ title });
        }
      }
      if (/subagent|delegat|parallel/.test(status)) treeConducting = true;
      if (/waiting|approval|permission|pending_input|question/.test(status)) treeApproval = true;
      if (/failed|error/.test(status)) treeError = true;
      if (Array.isArray(node.children)) scanTreeSnapshot(node.children);
      if (Array.isArray(node.threads)) scanTreeSnapshot(node.threads);
      if (Array.isArray(node.items)) scanTreeSnapshot(node.items);
      if (Array.isArray(node.workspaces)) scanTreeSnapshot(node.workspaces);
    }

    const resolveAssetUrl = typeof api?.assets?.readDataUrl === "function"
      ? (rel) => {
          try {
            return api.assets.readDataUrl(rel);
          } catch {
            return null;
          }
        }
      : (typeof api?.assets?.url === "function"
        ? (rel) => {
            try {
              return api.assets.url(rel);
            } catch {
              return null;
            }
          }
        : null);

    const companion = startHostCompanion({
      hostType: "desktop",
      api,
      markPrefix: "",
      resolveAssetUrl,
      mountStyleNode: (el) => {
        if (doc.head) api.dom.mount(el, doc.head);
      },
      mountOverlayNode: (el) => {
        if (doc.body) api.dom.mount(el, doc.body);
      },
      detectState: (d) => {
        const domApproval = Boolean(d.querySelector("[data-codex-approval-surface], [data-question-key]"));
        const domStop = Boolean(
          d.querySelector('[data-codex-composer] button[aria-label*="Stop"], [data-codex-composer] button[aria-label*="停止"]')
        );
        return {
          running: treeRunning || domStop,
          conducting: treeConducting,
          approval: treeApproval || domApproval,
          error: treeError,
        };
      },
      getActiveSessions: () => activeSessions,
    });

    if (api.threads && typeof api.threads.watchTree === "function") {
      try {
        const stopTree = api.threads.watchTree((snapshot) => {
          treeRunning = false;
          treeConducting = false;
          treeApproval = false;
          treeError = false;
          activeSessions = [];
          activeSessionTitles = new Set();
          scanTreeSnapshot(snapshot);
          companion.refresh();
        });
        if (typeof stopTree === "function") api.track(stopTree);
      } catch {
        // Ignore if thread tree snapshot is temporarily unavailable.
      }
    }
  },
});
`.trim();

const chunks = SHARED_ORDER.map((rel) => {
  const full = path.join(rootDir, rel);
  const raw = fs.readFileSync(full, "utf8");
  return `// --- ${rel} ---\n${stripEsmSyntax(raw)}`;
});

const output = [
  "// GENERATED FROM shared/*.mjs via scripts/build-desktop.mjs",
  "// Codex Desktop classic script bundle (define({ activate }))",
  "",
  "(function () {",
  '"use strict";',
  "",
  chunks.join("\n\n"),
  "",
  DESKTOP_ENTRY,
  "",
  "})();",
  "",
].join("\n");

const outPath = path.join(rootDir, "desktop/index.js");
fs.writeFileSync(outPath, output, "utf8");
console.log(`Built ${path.relative(rootDir, outPath)} (${output.split("\n").length} lines, ${Buffer.byteLength(output)} bytes)`);
