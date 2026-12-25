// Trái dừa khô bổ dọc: vỏ xơ, gáo, vỏ lụa, cơm dừa, nước. Khung 640 x 560.
import { MAU as M, net, ngau, vet } from "./dung-cu.mjs";
const f = (x) => x.toFixed(1);
export function latCat() {
  const r = ngau(2027), cx = 318, cy = 284;
  // viền ngoài hơi ba cạnh, thắt lại ở cuống
  const vien = (k) => {
    let d = "";
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2, bop = 1 + 0.022 * Math.cos(3 * a + 0.4);
      d += `${i ? "L" : "M"}${f(cx + Math.cos(a) * 262 * k * bop)} ${f(cy + Math.sin(a) * 224 * k * bop)}`;
    }
    return d + "Z";
  };
  const gx = cx + 26, gy = cy + 2;
  const soi = [[], [], []];
  for (let i = 0; i < 620; i++) {
    // sợi xơ chạy dọc theo vỏ, ôm lấy gáo
    const t = r(0.02, 0.96), a = r(0, Math.PI * 2), dai = r(0.05, 0.2), c = (q, b) => {
      const R1 = 166, R2 = 150, k = 0.955;
      const bop = 1 + 0.022 * Math.cos(3 * b + 0.4);
      return [gx + Math.cos(b) * R1 + (cx + Math.cos(b) * 262 * k * bop - gx - Math.cos(b) * R1) * q, gy + Math.sin(b) * R2 + (cy + Math.sin(b) * 224 * k * bop - gy - Math.sin(b) * R2) * q];
    };
    const [x1, y1] = c(t, a), [x2, y2] = c(t + r(-0.05, 0.05), a + dai), [xm, ym] = c(t + r(-0.03, 0.05), a + dai / 2);
    soi[i % 3].push(`M${f(x1)} ${f(y1)}Q${f(xm)} ${f(ym)} ${f(x2)} ${f(y2)}`);
  }
  const vanGao = [];
  for (let i = 0; i < 46; i++) { const a = r(0, 6.28), k = r(0.9, 0.985); vanGao.push(`M${f(gx + Math.cos(a) * 160 * k)} ${f(gy + Math.sin(a) * 145 * k)}L${f(gx + Math.cos(a + 0.1) * 160 * k)} ${f(gy + Math.sin(a + 0.1) * 145 * k)}`); }
  const vanCom = [];
  for (let i = 0; i < 60; i++) { const a = r(0, 6.28), k = r(0.8, 0.95), q = r(0.03, 0.06); vanCom.push(`M${f(gx + Math.cos(a) * 138 * k)} ${f(gy + Math.sin(a) * 123 * k)}L${f(gx + Math.cos(a) * 138 * (k + q))} ${f(gy + Math.sin(a) * 123 * (k + q))}`); }
  return (
    `<path d="M84 262C60 260 40 246 20 250 26 272 22 298 28 320 48 320 62 312 86 310Z" fill="${M.luaToi}" ${net(3)}/>` +
    `<path class="l-vo" d="${vien(1)}" fill="${M.xoToi}" ${net(4)}/><path class="l-vo" d="${vien(0.955)}" fill="${M.xo}"/>` +
    `<path d="${soi[0].join("")}" fill="none" stroke="${M.xoToi}" stroke-width="2.200" stroke-linecap="round"/><path d="${soi[1].join("")}" fill="none" stroke="${M.xoSang}" stroke-width="2" stroke-linecap="round"/><path d="${soi[2].join("")}" fill="none" stroke="#a5723c" stroke-width="2.600" stroke-linecap="round"/>` +
    `<ellipse cx="${gx}" cy="${gy}" rx="161" ry="146" fill="${M.gao}" ${net(4)}/><path d="${vanGao.join("")}" fill="none" stroke="${M.gaoSang}" stroke-width="2.500" stroke-linecap="round"/>` +
    `<path d="M${gx - 163} ${gy - 16}l12 4v22l-12 4z" fill="${M.xoSang}" ${net(2)}/>` +
    `<ellipse cx="${gx}" cy="${gy}" rx="140" ry="125" fill="${M.lua}"/><ellipse cx="${gx}" cy="${gy}" rx="135" ry="120" fill="${M.com}"/><path d="${vanCom.join("")}" fill="none" stroke="${M.comToi}" stroke-width="2" stroke-linecap="round"/>` +
    `<ellipse cx="${gx}" cy="${gy}" rx="98" ry="84" fill="#dfe8e4" ${net(2)}/><path d="M${gx - 97} ${gy + 14}C${gx - 60} ${gy + 6} ${gx - 30} ${gy + 22} ${gx} ${gy + 14}C${gx + 30} ${gy + 6} ${gx + 60} ${gy + 20} ${gx + 97} ${gy + 12}A98 84 0 0 1 ${gx - 97} ${gy + 14}Z" fill="${M.nuoc}"/>` +
    vet(`M${gx - 92} ${gy + 14}C${gx - 60} ${gy + 6} ${gx - 30} ${gy + 22} ${gx} ${gy + 14}C${gx + 30} ${gy + 6} ${gx + 60} ${gy + 20} ${gx + 92} ${gy + 12}`, "#fff", 4) + vet(`M${gx - 40} ${gy + 48}h34M${gx + 14} ${gy + 58}h22`, "#d5f0f1", 4) +
    `<ellipse cx="${gx}" cy="${gy}" rx="98" ry="84" fill="none" ${net(2)}/>`
  );
}
