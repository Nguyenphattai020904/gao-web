// Hai đầu dây chuyền: dừa về bãi, và xe chở hàng ra cảng. Cùng khung 440 x 600 như các khâu.
import { MAU as M, DUA, SAN, bang, g, matSan, ngau, net, o, oc, p, tranNha, tron, vet } from "./dung-cu.mjs";
import { baoCom, palet } from "./bao-bi.mjs";
const dat = (h, x, y, a = 0, c = 1) => g(h, `translate(${x} ${y}) rotate(${a})${c !== 1 ? ` scale(${c})` : ""}`);

// Sọt trái loại: trái lên mộng, trái nứt. Gốc tọa độ ở giữa đáy sọt.
const mong = () => vet("M-2-14C-4-26 0-34 4-40", "#6f9c3a", 5) + p("M3-38C-14-44-22-60-20-74C-6-68 4-56 3-38Z", "#8fbf4d", 1.75) + p("M3-38C6-56 18-64 32-66C32-52 20-40 3-38Z", "#a6d15f", 1.75);
const nut = () => vet("M-14-6L-5 1L2-7L10 2L17-3", M.muc, 2.500);
const sotLoai = () => g(dat(DUA.kho(), -30, -62, -80) + dat(mong(), -30, -72, -8) + dat(DUA.kho(), 28, -60, 12) + dat(nut(), 28, -60, 8) + dat(DUA.kho(), 0, -46, -10)) + p("M-66-56H66L58 0H-58Z", M.phan) + `<path d="M-63-38H63M-61-19H61" stroke="${M.muc}" stroke-width="2"/><path d="M-36-56L-32 0M0-56V0M36-56L32 0" stroke="${M.muc}" stroke-width="2"/>` + o(-70, -62, 140, 10, "#c4db2f", { rx: 3 });

export const nhap = (() => {
  const r = ngau(77), hang = [[0, 6], [1, 5], [2, 4], [3, 2]];
  let dongTrai = "";
  for (const [i, so] of hang) for (let k = 0; k < so; k++) dongTrai += dat(DUA.kho(), +(36 + i * 27 + k * 52 + r(-3, 3)).toFixed(0), 374 - i * 38, +r(-24, 24).toFixed(0));
  let phieu = "";
  for (let i = 0; i < 4; i++) for (let k = 0; k < 7 - i * 1.6; k++) phieu += dat(DUA.kho(), +(62 + k * 56 + (i % 2) * 24 + r(-4, 4)).toFixed(0), +(196 + i * 40).toFixed(0), +r(-30, 30).toFixed(0));
  return (
    tranNha() + matSan() +
    g(dongTrai + bang(296, 384, 410, 384, {}) + dat(DUA.kho(), 352, 357, -8) + dat(sotLoai(), 98, 588), "", "ngang") +
    g(p("M8 214H432L78 402H12Z", "url(#buong)") + phieu + p("M8 214L-2 200H442L432 214L78 402V412H12V402Z", "none", 5) + p("M68 408L420 222L438 222L78 414Z", "url(#kl)") + oc([[110, 390], [200, 342], [290, 294], [380, 246]]) + o(12, 402, 56, 200, "#cfdadb") + `<path d="M40 402V602" stroke="#f3f6f6" stroke-width="8"/>` + dat(sotLoai(), 348, 592), "", "doc")
  );
})();

export const xe = (() => {
  // công ten nơ 20 feet: cửa mở, thấy hàng xếp trong
  let song = "";
  for (let x = 128; x < 392; x += 11) song += vet(`M${x} 206V340`, x % 2 ? "#b9d02a" : "#c4db2f", 4);
  const banh = (x, y, r = 23) => tron(x, y, r, M.muc) + tron(x, y, r * 0.55, M.inox3) + oc([0, 1, 2, 3, 4].map((i) => [x + Math.cos(i * 1.257) * r * 0.36, y + Math.sin(i * 1.257) * r * 0.36]));
  return (
    tranNha(880) + `<rect y="414" width="880" height="188" fill="#38261a"/>` + matSan(880) +
    o(56, 350, 470, 14, M.inox5) + [104, 154, 420].map((x) => banh(x, 377)).join("") +
    // thùng: khoang mở bên trái, vách dập sóng bên phải
    o(60, 194, 60, 156, "url(#buong)") + [[90, 344], [90, 308], [90, 272]].map(([x, y]) => g(p(`M-24 0c-4-9-4-22 0-31h48c4 9 4 22 0 31z`, "#f7f5ee", 1.75) + `<path d="M-14-15h28" stroke="${M.phan}" stroke-width="7"/>`, `translate(${x} ${y})`)).join("") +
    o(120, 194, 280, 156, M.phan) + song + `<path d="M120 194H400V350H120Z" fill="none" ${net(2.500)}/>` + o(116, 188, 288, 10, "#c4db2f") + o(116, 344, 288, 10, "#c4db2f") + [[116, 188], [392, 188], [116, 342], [392, 342]].map(([x, y]) => o(x, y, 13, 13, M.muc, { rx: 2 })).join("") +
    p("M60 194L34 182V338L60 350Z", "#c4db2f") + vet("M42 200V330M50 204V334", M.inox5, 3) + o(54, 188, 8, 166, "#c4db2f") +
    `<text x="260" y="292" font-family="Saira Stencil One" font-size="64" fill="${M.muc}" text-anchor="middle">GÁO</text><text x="260" y="322" font-family="Saira Stencil One" font-size="17" fill="${M.muc}" text-anchor="middle">BẾN TRE - CÁT LÁI</text>` +
    // đầu xe
    p("M414 350V226Q414 214 426 214H480Q492 214 497 226L514 276L532 288Q538 292 538 300V356H414Z", "#fff") + p("M452 228H478Q486 228 489 236L502 274H452Z", "#46565a") + vet("M462 268L480 234", "#fff", 4) + o(424, 232, 18, 42, "#46565a", { rx: 3 }) + vet("M446 228V346M414 300H538", M.inox3, 2) + o(452, 292, 16, 5, M.muc, { sw: 0 }) + o(524, 314, 15, 14, M.loSang, { rx: 3 }) + o(414, 346, 128, 14, M.inox5, { rx: 3 }) + banh(496, 377) + p("M464 356A32 32 0 0 1 528 356", "none", 5) + o(404, 226, 8, 96, M.inox4) +
    // bảng chỉ đường
    o(690, 236, 10, 164, "url(#tru)") + o(604, 150, 182, 92, M.bang, { rx: 6 }) + `<rect x="610" y="156" width="170" height="80" rx="3" fill="none" stroke="#fff" stroke-width="2.500"/><text x="695" y="190" font-family="Saira Stencil One" font-size="25" fill="#fff" text-anchor="middle">CÁT LÁI</text><text x="686" y="222" font-family="Saira Stencil One" font-size="22" fill="#fff" text-anchor="middle">110 KM</text>` + p("M744 206h14v-7l14 13-14 13v-7h-14z", "#fff", 0)
  );
})();
export const KHO_XE = 880;
