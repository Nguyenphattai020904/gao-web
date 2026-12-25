// Làm hình hiện ra khi dán link (public/chia-se.jpg và chia-se-en.jpg, 1200 x 630).
// Chạy lại sau khi đổi tên, đổi tựa hoặc đổi hình vẽ: node cong-cu/chia-se.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { DINH_NGHIA, DUA } from "../src/ve/dung-cu.mjs";
import { KHAU } from "../src/ve/khau.mjs";
import { nhap } from "../src/ve/dau-cuoi.mjs";
import { inTheo } from "../src/ve/tieng.mjs";
const { chromium } = createRequire("D:/TAI/de-web/mau-3d/package.json")("playwright-core");
const goc = path.resolve(import.meta.dirname, "..");
const phong = (f) => `url(data:font/woff2;base64,${fs.readFileSync(`${goc}/src/fonts/${f}`).toString("base64")}) format("woff2")`;
const CHU = {
  vi: { tua: "Dừa khô vô xưởng, ra năm món bán sỉ", phu: "Cơm dừa sấy, nước cốt, dầu, xơ, than gáo" },
  en: { tua: "Whole coconuts in, five bulk products out", phu: "Desiccated coconut, milk, oil, coir, charcoal" },
};
const VI = "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB";
const trang = (lang) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:"Saira Stencil One";src:${phong("saira-stencil-vietnamese.woff2")};unicode-range:${VI}}
@font-face{font-family:"Saira Stencil One";src:${phong("saira-stencil-latin.woff2")};unicode-range:U+0000-00FF}
@font-face{font-family:B;font-weight:500;src:${phong("barlow-500-vietnamese.woff2")};unicode-range:${VI}}
@font-face{font-family:B;font-weight:500;src:${phong("barlow-500-latin.woff2")};unicode-range:U+0000-00FF}
body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#e3e9e9;color:#2a1c14}
.day{position:absolute;left:408px;bottom:0;display:flex}.day svg{width:396px;height:540px;overflow:visible;display:block}
.nen{position:absolute;inset:463px 0 0;background:#38261a}
.chu{position:absolute;inset:0 auto 0 0;width:446px;box-sizing:border-box;padding:46px 40px;background:#d9f23b;border-right:4px solid #2a1c14;z-index:2}
b{font:400 124px/1 "Saira Stencil One";display:block}h1{font:400 52px/1.12 "Saira Stencil One";margin:34px 0 22px}p{font:500 26px/1.4 B;margin:0}
.dua{position:absolute;right:36px;top:52px;width:116px}
</style><div class="nen"></div><div class="day">${[nhap, KHAU[0], KHAU[1]].map((k) => `<svg viewBox="0 0 440 600">${k.sau ? inTheo(k.sau + k.hangRa + k.truoc, lang) : k}</svg>`).join("")}</div>
<div class="chu"><svg class="dua" viewBox="-36 -36 72 72">${DUA.nua()}</svg><b>GÁO</b><h1>${CHU[lang].tua}</h1><p>${CHU[lang].phu}</p></div><style>.doc{display:none}</style>${DINH_NGHIA}`;
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, ten] of [["vi", "chia-se"], ["en", "chia-se-en"]]) {
  await p.setContent(trang(lang));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(200);
  await p.screenshot({ path: `${goc}/public/${ten}.jpg`, type: "jpeg", quality: 86 });
  console.log(ten, Math.round(fs.statSync(`${goc}/public/${ten}.jpg`).size / 1024), "KB");
}
await b.close();
