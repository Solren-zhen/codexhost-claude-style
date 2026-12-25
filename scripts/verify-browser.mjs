import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const server = http.createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const rel = pathname.replace(/^\/+/, "");
    const file = path.resolve(root, rel);
    if (!file.startsWith(root + path.sep) && file !== root) {
      res.writeHead(403).end("forbidden");
      return;
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end("not found");
      return;
    }
    res.writeHead(200, { "content-type": mime[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  } catch (error) {
    res.writeHead(500).end(String(error));
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "claude-style-browser-test-"));
const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "google-chrome",
  "chromium",
  "chromium-browser",
].filter(Boolean);
const chrome = candidates.find((candidate) => candidate.includes(path.sep) ? fs.existsSync(candidate) : true);
if (!chrome) {
  server.close();
  throw new Error("No Chrome/Chromium executable found. Set CHROME_PATH to run browser verification.");
}

const args = [
  "--headless=new",
  "--disable-gpu",
  "--disable-background-timer-throttling",
  "--disable-renderer-backgrounding",
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-extensions",
  "--window-size=1280,900",
  "--user-data-dir=" + profile,
  "--virtual-time-budget=8000",
  "--dump-dom",
  `http://127.0.0.1:${port}/scripts/browser-tests.html`,
];
const child = spawn(chrome, args, { stdio: ["ignore", "pipe", "pipe"] });
let stdout = "";
let stderr = "";
child.stdout.on("data", (chunk) => { stdout += chunk; });
child.stderr.on("data", (chunk) => { stderr += chunk; });
const code = await new Promise((resolve) => child.on("close", resolve));
server.close();
fs.rmSync(profile, { recursive: true, force: true });

const match = stdout.match(/RESULT:(\[.*?\])\s*<\/body>/s);
if (code !== 0 || !match) {
  if (process.env.VERIFY_BROWSER_DEBUG === "1") {
    fs.writeFileSync("/tmp/claude-style-browser-test.html", stdout);
    fs.writeFileSync("/tmp/claude-style-browser-test.stderr", stderr);
  }
  console.error(stderr.slice(-4000));
  console.error(stdout.slice(-4000));
  throw new Error(`Browser test page failed to produce results (exit ${code})`);
}
const results = JSON.parse(match[1]);
const failed = results.filter((result) => !result.ok);
for (const result of results) {
  console.log(`${result.ok ? "PASS" : "FAIL"} ${result.name}${result.error ? `\n${result.error}` : ""}`);
}
if (failed.length > 0) {
  throw new Error(`${failed.length} browser test(s) failed`);
}
console.log(`BROWSER TESTS PASSED (${results.length} checks)`);
