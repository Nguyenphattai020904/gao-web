// Phục vụ dist/ kèm đúng _headers (CSP thật), và mở Chrome. Dùng chung cho các bài thử trong thư mục này.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire("D:/TAI/de-web/mau-3d/package.json")("playwright-core");
const root = path.resolve(import.meta.dirname, "../dist");
const LOAI = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".txt": "text/plain" };
const headers = Object.fromEntries(fs.readFileSync(root + "/_headers", "utf8").split(/\r?\n/).slice(1).filter((l) => /^\s+[\w-]+:/.test(l)).map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
export async function mo() {
  const may = http.createServer((q, s) => {
    let f = path.join(root, decodeURIComponent(q.url.split("?")[0]));
    if (q.url.split("?")[0].endsWith("/")) f = path.join(f, "index.html");
    const co = f.startsWith(root) && fs.existsSync(f) && !fs.statSync(f).isDirectory();
    if (!co) f = path.join(root, "404.html");
    s.writeHead(co ? 200 : 404, { ...headers, "Content-Type": LOAI[path.extname(f)] ?? "application/octet-stream" }).end(fs.existsSync(f) ? fs.readFileSync(f) : "404");
  });
  await new Promise((r) => may.listen(0, r));
  const chrome = await chromium.launch({ channel: "chrome" });
  const U = `http://localhost:${may.address().port}`;
  const trang = async (w, h, duong = "/", { muc, ...o } = {}) => {
    const c = await chrome.newContext({ viewport: { width: w, height: h }, locale: "vi-VN", hasTouch: w < 700, isMobile: w < 700, ...o });
    if (muc) await c.addInitScript((m) => { try { localStorage.setItem("gao-chuyen-dong", m); } catch {} }, muc);
    const p = await c.newPage();
    p.loi = [];
    p.on("pageerror", (e) => p.loi.push(e.message));
    p.on("console", (m) => m.type() === "error" && p.loi.push(m.text()));
    await p.goto(U + duong);
    await p.waitForTimeout(500);
    return p;
  };
  return { U, chrome, trang, dong: async () => { await chrome.close(); may.close(); } };
}
