// Tám khâu, mỗi khâu một khung 440 x 600. Sàn ở y=400; dưới sàn là chỗ phần tách ra thành món hàng.
// sau/truoc: lớp nằm sau và nằm trước trái dừa đang chạy. duong: lối trái dừa đi khi dây chuyền nằm ngang,
// doc: khi dây chuyền đứng (điện thoại). doi: đi tới bao nhiêu phần đường thì trái dừa đổi dạng.
import { MAU as M, DUA, MANH, SAN, bang, bich, chan, dong, dongCo, dongHo, g, matSan, ngau, o, oc, ocGoc, ong, p, tranNha, tron, tuDien, vet, net, nguoi } from "./dung-cu.mjs";
import { baoCom, baoThan, kienXo, palet, phuyDau, thungCot } from "./bao-bi.mjs";

const dat = (hinh, x, y, xoay = 0, co = 1) => g(hinh, `translate(${x} ${y})${xoay ? ` rotate(${xoay})` : ""}${co !== 1 ? ` scale(${co})` : ""}`);
const thuan = (hinh, x, y) => g(g(hinh, "", "thuan"), `translate(${x} ${y})`);
const hang = (hinh, xs, y, xoay = []) => xs.map((x, i) => dat(typeof hinh === "function" ? hinh() : hinh, x, y, xoay[i] ?? i * 47)).join("");
const ngangThoi = (s) => g(s, "", "ngang"), docThoi = (s) => g(s, "", "doc");
// Ống thả thẳng đứng, chỉ hiện khi dây chuyền chạy dọc
const VAO = 40, RA = 400;
const ongTha = (x, y1, y2, phieu) => {
  const w = 56;
  return `<rect x="${x - w / 2}" y="${y1}" width="${w}" height="${y2 - y1}" fill="#cfdadb"/><path d="M${x - w / 2} ${y1}V${y2}M${x + w / 2} ${y1}V${y2}" ${net(2)}/>` + (phieu ? p(`M${x - w / 2 - 12} ${y1 - 16}H${x + w / 2 + 12}L${x + w / 2} ${y1 + 2}H${x - w / 2}Z`, M.inox3) : "");
};
// khúc cuối ống gập vào miệng phễu
const ongVao = (y, toi) => (toi ? p(`M${VAO - 28} -4V${y - 30}L${toi[0] - 22} ${toi[1] + 18}L${toi[0] + 22} ${toi[1] - 18}L${VAO + 28} ${y - 46}V-4`, "#cfdadb") + vet(`M${VAO} -4V${y - 38}L${toi[0]} ${toi[1]}`, "#f3f6f6", 8) : ongTha(VAO, -2, y));
const kinhOng = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" stroke="#f3f6f6" stroke-width="8"/>`;

/* 1. Lột vỏ: hai trục gai quay ngược chiều kéo vỏ xuống, trái còn gáo lăn ra */
const trucGai = (x, y, r, chieu) => {
  let s = "";
  for (let i = 0; i < 14; i++) s += `<path d="M-4 ${-r + 2}L0 ${-r - 9}L4 ${-r + 2}Z" transform="rotate(${(i * 360) / 14})" fill="${M.inox2}" ${net(1.5)}/>`;
  return g(g(s + tron(0, 0, r, "url(#kl)") + tron(0, 0, r - 9, M.inox3, 1.5) + oc([0, 72, 144, 216, 288].map((a) => [Math.cos((a * Math.PI) / 180) * (r - 16), Math.sin((a * Math.PI) / 180) * (r - 16)])) + tron(0, 0, 5, M.muc, 0), "", `quay ${chieu}`), `translate(${x} ${y})`);
};
const lotVo = {
  sau:
    tranNha() + matSan() +
    ngangThoi(bang(-40, 372, 118, 128, { gan: true, chanO: [20, 78] }) + dat(DUA.kho(), -2, 284, -57) + dat(DUA.kho(), 54, 197, -57)) +
    ngangThoi(bang(322, 252, 446, 252, { chanO: [352, 424] }) + hang(DUA.gao, [414], 231, [20])) + docThoi(bang(322, 252, 376, 252, { chanO: [346] })) +
    o(122, 104, 186, 236, "url(#kl)", { rx: 5 }) + chan(140, 340, 12) + chan(290, 340, 12) +
    o(136, 122, 158, 158, "url(#buong)", { rx: 4 }) +
    trucGai(176, 218, 27, "xuoi") + trucGai(248, 218, 27, "nguoc") +
    dat(MANH.xo(), 206, 254, 60) + dat(MANH.xo(), 222, 272, 150) + dat(MANH.xo(), 200, 284, 20) +
    p("M176 280H252L228 330H198Z", M.inox3) + ong([[213, 326], [213, 372], [112, 424], [112, 446]], 26) + bich(213, 340, 42) +
    // dưới sàn: máy đánh tơi rồi tới kiện
    o(66, 440, 92, 46, "url(#kl)", { rx: 4 }) + g(g(tron(0, 0, 15, M.inox3) + [0, 45, 90, 135].map((a) => `<path d="M-14 0H14" transform="rotate(${a})" ${net(2)}/>`).join(""), "", "quay xuoi"), "translate(94 463)") + dongCo(120, 454, 26, 20) + ocGoc(66, 440, 92, 46, 5),
  hangRa: dat(kienXo(158, 96), 108, 594),
  truoc:
    p("M96 76H196L178 122H132Z", "url(#kl)") + vet("M104 84H188", "#fff", 2) + oc([[116, 98], [174, 98]]) +
    `<path d="M136 122H294V280H136Z" fill="#fff" opacity=".07"/><path d="M146 268L190 130" stroke="#fff" stroke-width="7" opacity=".12"/>` +
    p("M294 166L340 214V250H308V340H294Z", "url(#kl)") + ocGoc(122, 104, 186, 236) + dongCo(144, 294, 38, 28) + tuDien(262, 288) + dongHo(292, 112, 8, 60),
  duong: "M-24 326L98 138Q116 108 138 112Q152 118 176 158L200 176Q212 188 236 178L282 186Q318 222 344 231H440",
  doc: "M40 0V74Q42 86 120 86Q150 92 176 158L200 176Q212 188 236 178L282 186Q318 222 344 231H376Q400 232 400 262V600",
  vaoDoc: 78, phieu: [142, 100], raDoc: 262, doi: 0.52, dang: ["kho", "gao"],
  nhanh: [{ d: "M212 214V330L212 372L112 426V470L112 560", manh: "xo", so: 4 }],
};

/* 2. Đập gáo: thợ tì trái lên bánh răng, gáo nứt rơi xuống, cơm dừa còn nguyên trái */
const banhDap = () => {
  let s = "";
  for (let i = 0; i < 10; i++) s += `<path d="M-7-36L2-48L8-36Z" transform="rotate(${i * 36})" fill="${M.inox2}" ${net(1.5)}/>`;
  return g(s + tron(0, 0, 38, "url(#kl)") + tron(0, 0, 12, M.inox3) + oc([[0, -24], [23, -8], [14, 20], [-14, 20], [-23, -8]]), "", "quay xuoi");
};
const loThan = (x) =>
  o(x - 40, 462, 80, 128, "#6c6f70", { rx: 5 }) + [488, 520, 552].map((y) => vet(`M${x - 40} ${y}h80`, "#4b4e4f", 3)).join("") + p(`M${x - 44} 462H${x + 44}L${x + 26} 446H${x - 26}Z`, "#85898a") + o(x - 7, 424, 14, 24, "#85898a") +
  [0, 1, 2, 3].map((i) => `<rect x="${x - 29 + i * 16}" y="570" width="9" height="9" rx="2" fill="${M.loSang}" stroke="${M.lo}" stroke-width="2" class="than-hong"/>`).join("");
const dapGao = {
  sau:
    tranNha() + matSan() + o(206, 358, 76, 42, M.inox4) + vet("M206 372H282M206 386H282", M.inox5, 2) + dat(nguoi({ tay: [[-40, -146], [-34, -132]] }), 240, 358) +
    bang(-6, 252, 122, 252, { chanO: [24, 96] }) + hang(DUA.gao, [30, 86], 231, [120, 30]) +
    ngangThoi(bang(276, 268, 446, 268, { chanO: [312, 420] }) + hang(DUA.nau, [410], 249, [80])) + docThoi(bang(276, 268, 376, 268, { chanO: [312] })) + hang(DUA.nau, [344], 249, [0]) +
    p("M120 276H270L236 332H168Z", M.inox3) + ong([[202, 326], [202, 372], [70, 418], [70, 446]], 26) + bich(202, 340, 42) + g(banhDap(), "translate(176 262)") + dat(DUA.gao(), 178, 196, 70) + tron(196, 208, 7, M.bang, 1.75) + tron(168, 214, 6.5, M.bang, 1.75) +
    dat(MANH.gao(), 142, 300, 40) + dat(MANH.gao(), 206, 312, 160) + dat(MANH.gao(), 172, 318, 80) + loThan(66),
  hangRa: thuan(baoThan(88, 116), 156, 594),
  truoc:
    p("M112 262H138V286L176 306L218 286V262H284V286H270L238 334H166L128 286H112Z", "url(#kl)") + oc([[122, 274], [274, 274], [184, 322], [220, 322]]) + chan(130, 288, 11) + chan(268, 288, 11) + dongCo(232, 344, 40, 26) + o(120, 366, 152, 8, M.inox3) + tuDien(136, 308),
  duong: "M0 231H98Q140 232 164 214Q178 200 196 206Q230 214 262 238Q280 249 300 249H440",
  doc: "M40 0V200Q40 231 70 231H98Q140 232 164 214Q178 200 196 206Q230 214 262 238Q280 249 300 249H372Q400 250 400 280V600",
  vaoDoc: 206, raDoc: 280, doi: 0.44, dang: ["gao", "nau"],
  nhanh: [{ d: "M184 236L200 330V372L70 420V500", manh: "gao", so: 4 }],
};

/* 3. Gọt vỏ lụa rồi bổ đôi cho ráo nước dừa */
const conLan = (x, y) => g(g(tron(0, 0, 15, "url(#kl)") + [0, 60, 120].map((a) => `<path d="M-13 0H13" transform="rotate(${a})" stroke="${M.inox4}" stroke-width="2"/>`).join("") + tron(0, 0, 4, M.muc, 0), "", "quay xuoi"), `translate(${x} ${y})`);
const gotVo = {
  sau:
    tranNha() + matSan() +
    bang(-6, 268, 84, 268, { chanO: [20, 66] }) + hang(DUA.nau, [30], 249, [40]) +
    o(92, 120, 182, 218, "url(#kl)", { rx: 5 }) + chan(110, 338, 12) + chan(256, 338, 12) + o(104, 158, 158, 130, "url(#buong)", { rx: 4 }) +
    [122, 153, 184, 215, 246].map((x, i) => conLan(x, 252 + i * 1.5)).join("") + dat(DUA.nau(), 138, 220) + dat(DUA.trang(), 200, 222, 20) +
    `<path d="M150 208C158 204 168 206 172 212" stroke="${M.lua}" stroke-width="4" fill="none"/>` + dat(MANH.lua(), 140, 280, 20) + dat(MANH.lua(), 176, 282, 100) + dat(MANH.lua(), 214, 280, 60) +
    p("M108 288H258L200 330H160Z", M.inox3) + ong([[180, 326], [180, 372], [66, 420], [66, 470]], 24) + bich(180, 340, 40) +
    ngangThoi(bang(276, 284, 446, 284, { chanO: [424] })) + docThoi(bang(276, 284, 376, 284)) + p("M286 304H378L348 336H316Z", M.inox3) + ong([[332, 332], [332, 380], [152, 432], [152, 456]], 12) +
    ngangThoi(hang(DUA.nua, [416], 279, [-6])) +
    // dưới sàn: sọt vỏ lụa và bồn nước dừa
    p("M28 494H104L98 590H34Z", M.inox3) + vet("M38 512H95M40 534H93M42 556H91", M.inox4, 2) + g(dong(72, 26, 5, { mau: M.lua, vienVun: M.luaToi, so: 26 }), "translate(66 496)") +
    o(118, 462, 72, 116, "url(#tru)", { rx: 12 }) + p("M118 476C118 456 190 456 190 476", "url(#kl)") + o(126, 578, 8, 14, M.inox5) + o(174, 578, 8, 14, M.inox5) + o(142, 494, 14, 66, "#fff", { rx: 7, sw: 1.75 }) + `<rect x="144" y="516" width="10" height="42" rx="5" fill="${M.nuoc}"/>`,
  hangRa: "",
  truoc:
    p("M82 120H284L272 96H94Z", "url(#kl)") + `<path d="M116 278L156 164" stroke="#fff" stroke-width="7" opacity=".12"/>` + ocGoc(92, 120, 182, 218) + dongHo(116, 140, 9, 20) + dongHo(142, 140, 9, 80) +
    // lưỡi bổ đôi
    o(270, 128, 64, 14, "url(#truNgang)") + oc([[282, 135], [296, 135]]) + o(322, 142, 20, 86, "url(#tru)") + dongCo(310, 116, 44, 28) + g(g(tron(0, 0, 25, "url(#kl)") + Array.from({ length: 12 }, (_, i) => `<path d="M-3-24L2-30L5-24Z" transform="rotate(${i * 30})" fill="${M.inox2}" ${net(1.25)}/>`).join("") + tron(0, 0, 6, M.inox4, 1.5), "", "quay gap"), "translate(332 248)") +
    dat(MANH.cot().replaceAll(M.com, M.nuoc), 322, 318, 0, 0.8) + dat(MANH.cot().replaceAll(M.com, M.nuoc), 342, 306, 0, 0.8),
  duong: "M0 249H78Q104 246 120 222Q190 220 246 224Q270 230 288 265H332L440 279",
  doc: "M40 0V218Q40 249 60 249H78Q104 246 120 222Q190 220 246 224Q270 230 288 265H332L372 276Q400 278 400 300V600",
  vaoDoc: 222, raDoc: 300, doi: 0.4, dang: ["nau", "trang", "nua"], doi2: 0.76,
  nhanh: [{ d: "M184 240L180 330V372L66 422V486", manh: "lua", so: 5 }],
};

/* 4. Rửa trong bể sục, băng lưới vớt lên buồng hấp */
const songNuoc = (x1, x2, y) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 20) d += `q5-5 10 0t10 0`; return d; };
const rua = {
  sau:
    tranNha() + matSan() +
    ngangThoi(bang(-6, 284, 40, 284, {})) +
    o(26, 262, 196, 96, "url(#kl)", { rx: 6 }) + `<path d="${songNuoc(32, 210, 280)}V346Q212 352 206 352H42Q34 352 34 346Z" fill="${M.nuoc}"/>` + vet(songNuoc(32, 210, 280), "#fff", 2.5) +
    dat(DUA.nua(), 78, 288, 12) + dat(DUA.nua(), 124, 316, -24) + dat(DUA.nua(), 62, 326, 30) +
    [[54, 336], [92, 340], [108, 300], [146, 336], [160, 310], [72, 304]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="#fff" fill-opacity=".6" stroke="#fff" stroke-width="1.25" class="bot"/>`).join("") +
    bang(158, 336, 268, 198, { gan: true }) + dat(DUA.nua(), 206, 256, -50) +
    o(262, 132, 156, 104, "url(#kl)", { rx: 5 }) + chan(282, 236, 11) + chan(398, 236, 11) + o(276, 150, 128, 66, "url(#buong)", { rx: 4 }) + ngangThoi(bang(268, 206, 446, 206, {})) + docThoi(bang(268, 206, 376, 206)) +
    hang(DUA.nua, [306, 356], 199, [-4, 6]) + ong([[340, 132], [340, 54]], 18) + bich(340, 128, 34) +
    ong([[92, 356], [92, 436], [52, 452], [52, 482]], 14) + bich(92, 366, 28) +
    // dưới sàn: ba ngăn lắng nước
    o(24, 470, 172, 116, M.inox3, { rx: 3 }) + [[30, 486, "#8fb9a9"], [87, 498, "#9cc9c4"], [144, 510, M.nuoc]].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="46" height="${580 - y}" fill="${c}"/><path d="M${x} ${y}h46" stroke="#fff" stroke-width="2"/>`).join("") + o(76, 480, 11, 102, M.inox2, { sw: 1.75 }) + o(133, 492, 11, 90, M.inox2, { sw: 1.75 }) + vet("M36 560q8 6 16 0t16 0M36 570q8 6 16 0t16 0", "#6f978a", 3),
  hangRa: "",
  truoc:
    `<path d="M34 284H210V346Q208 352 202 352H42Q34 352 34 346Z" fill="${M.nuoc}" opacity=".42"/>` + p("M26 262H34V350H26ZM214 262H222V350H214Z", M.inox3, 1.5) + p("M20 256H40V266H20ZM208 256H228V266H208Z", M.inox2, 1.75) + chan(44, 358, 11) + chan(204, 358, 11) + dongCo(120, 362, 40, 24) +
    [[296, 176], [330, 168], [364, 178], [390, 166]].map(([x, y]) => `<path d="M${x} ${y}c-8-8 8-12 0-20" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round" class="hoi"/>`).join("") + `<path d="M284 210L312 154" stroke="#fff" stroke-width="7" opacity=".14"/>` +
    p("M262 132H418L408 112H272Z", "url(#kl)") + dongHo(292, 122, 0, 0) + dongHo(378, 142, 10, 55) + ocGoc(262, 132, 156, 104) +
    `<path d="M340 48c-12-10 12-14 2-26M352 52c-8-8 10-10 6-20" stroke="#fff" stroke-width="6" opacity=".8" fill="none" stroke-linecap="round" class="hoi"/>`,
  duong: "M0 279H36Q56 280 74 292Q110 326 158 312L250 200Q266 196 290 199H440",
  doc: "M40 0V262Q42 284 74 296Q110 326 158 312L250 200Q266 196 290 199H372Q400 200 400 250V600",
  vaoDoc: 256, raDoc: 256, doi: 1.1, dang: ["nua", "nua"],
  nhanh: [],
};

/* 5. Nghiền: dao quay đập cơm dừa lọt qua lưới. Đổi lưới là đổi cỡ hạt */
const luoi = (x, y, r, lo, buoc) => {
  let s = tron(0, 0, r, "url(#kl)");
  const R = r - 7;
  for (let j = -R; j <= R; j += buoc) for (let i = -R; i <= R; i += buoc) if (Math.hypot(i, j) < R - lo) s += `<circle cx="${+i.toFixed(1)}" cy="${+j.toFixed(1)}" r="${lo}" fill="${M.muc}"/>`;
  return g(s, `translate(${x} ${y})`);
};
const nghien = {
  sau:
    tranNha() + matSan() +
    ngangThoi(bang(-6, 206, 26, 206, {}) + bang(26, 206, 118, 92, { gan: true, chanO: [58] }) + dat(DUA.nua(), 66, 142, -52)) +
    o(112, 156, 150, 148, "url(#kl)", { rx: 8 }) + chan(130, 304, 12) + chan(244, 304, 12) + tron(187, 222, 60, "url(#buong)") +
    `<path d="M133 244A58 58 0 0 0 241 244" fill="none" stroke="${M.inox2}" stroke-width="7"/><path d="M133 244A58 58 0 0 0 241 244" fill="none" stroke="${M.muc}" stroke-width="7" stroke-dasharray="3 5"/>` +
    g(g([0, 60, 120, 180, 240, 300].map((a) => `<path d="M-6-12L-9-46H7L6-12Z" transform="rotate(${a})" fill="${M.inox1}" ${net(1.75)}/>`).join("") + tron(0, 0, 17, "url(#kl)") + tron(0, 0, 5, M.muc, 0), "", "quay gap"), "translate(187 222)") +
    (() => { const r = ngau(21); return Array.from({ length: 26 }, () => `<path d="M${r(146, 228).toFixed(1)} ${r(250, 318).toFixed(1)}l${r(-4, 4).toFixed(1)} ${r(2, 6).toFixed(1)}" stroke="#fff" stroke-width="2.500" stroke-linecap="round" class="roi"/>`).join(""); })() +
    bang(120, 334, 318, 334, { chanO: [148, 290] }) + g(dong(84, 26, 9), "translate(190 334)") + g(dong(50, 17, 4), "translate(272 334)") +
    ngangThoi(bang(330, 332, 506, 104, { gan: true, chanO: [372, 418] }) + g(dong(38, 14, 6), "translate(388 246) rotate(-52)")) +
    // gàu đứng đưa phần béo nguyên lên máng trên cao, vượt qua máy ép
    ngangThoi(o(300, 66, 32, 250, "url(#tru)") + o(292, 50, 48, 26, "url(#kl)") + `<rect x="308" y="96" width="16" height="190" fill="#2c3839"/>` + [106, 138, 170, 202, 234, 266].map((y) => p(`M308 ${y}h16l-3 9h-10z`, "#fff", 1.25)).join("") + o(336, 60, 112, 14, M.inox3) + g(dong(40, 12, 2), "translate(368 61)") + g(dong(40, 12, 8), "translate(420 61)")) +
    // dưới sàn: ba tấm lưới thay được
    o(14, 578, 186, 8, M.inox3) + luoi(50, 540, 34, 1.5, 5) + luoi(104, 546, 30, 2.5, 8.5) + luoi(160, 542, 34, 4.4, 14) + vet("M20 466H194", M.inox4, 5) + [50, 104, 160].map((x) => vet(`M${x} 466V508`, M.inox4, 3)).join(""),
  hangRa: "",
  truoc:
    p("M98 88H226L206 160H168V156H150Z", "url(#kl)") + vet("M108 97H218", "#fff", 2) + oc([[124, 110], [204, 110]]) + p("M94 80H230V90H94Z", M.inox3) + p("M112 304H262L242 322H132Z", M.inox2) + ocGoc(112, 156, 150, 148) + dongCo(268, 212, 28, 34) + tuDien(70, 236),
  duong: "M0 199H20L104 96Q132 70 156 92L186 160V300L194 324H318Q328 322 340 304L440 176",
  doc: "M40 0V50Q42 84 110 84Q150 84 160 100L186 160V300L194 324H360Q400 324 400 360V600",
  vaoDoc: 62, phieu: [150, 104], raDoc: 356, doi: 0.5, dang: ["nua", "vun"],
  nhanh: [],
};

/* 6. Ép trục vít: nước cốt chảy xuống, bã đi tiếp. Cốt vào bồn lạnh hoặc máy ly tâm ra dầu */
const trucVit = () => {
  let sau = "", canh = "";
  for (let i = -1; i < 9; i++) {
    const x = 88 + i * 30;
    sau += p(`M${x + 15} 180C${x + 8} 194 ${x + 4} 212 ${x} 228H${x + 6}C${x + 12} 212 ${x + 16} 194 ${x + 21} 180Z`, M.inox4, 1.25);
    canh += p(`M${x} 178C${x + 8} 184 ${x + 10} 222 ${x + 18} 230H${x + 27}C${x + 19} 222 ${x + 17} 184 ${x + 9} 178Z`, M.inox1, 1.5);
  }
  return `<svg x="87" y="163" width="254" height="80" viewBox="87 163 254 80">${g(sau, "", "vit")}${o(80, 193, 270, 20, "url(#truNgang)", { sw: 1.75 })}${g(canh, "", "vit")}</svg>`;
};
const ep = {
  sau:
    tranNha() + matSan() +
    ngangThoi(o(-8, 60, 456, 14, M.inox3) + [26, 98, 170, 242, 314, 386].map((x, i) => g(dong(42, 12, i + 2), `translate(${x} 61)`)).join("") + [60, 220, 380].map((x) => vet(`M${x} 34V60`, M.inox4, 3)).join("")) +
    o(22, 168, 66, 72, M.bang, { rx: 5 }) + vet("M32 180H78M32 192H78M32 204H78", M.bangToi, 3) + chan(38, 240, 12) + chan(76, 240, 12) +
    o(86, 162, 256, 82, "url(#buong)", { rx: 4 }) + trucVit() + (() => { const r = ngau(5); return Array.from({ length: 34 }, () => `<path d="M${r(98, 320).toFixed(1)} ${r(170, 234).toFixed(1)}l${r(-3, 3).toFixed(1)} ${r(-3, 3).toFixed(1)}" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`).join(""); })() +
    `${[112, 148, 184, 220, 256, 292].map((x, i) => `<g class="giot">${dat(MANH.cot(), x, 264 + (i % 3) * 5, 0, 0.8)}</g>`).join("")}` +
    p("M92 280H330L238 318H184Z", M.inox2) + `<path d="M112 286H310L252 308H172Z" fill="#fff"/>` + chan(104, 296, 9) + chan(318, 292, 9) +
    ong([[210, 316], [210, 372], [120, 424], [120, 436]], 16, "#fff") + bich(210, 330, 30) +
    bang(346, 318, 400, 318, { chanO: [364] }) + g(dong(40, 16, 12), "translate(376 318)") + ngangThoi(bang(408, 322, 528, 116, { gan: true, chanO: [430] })) +
    // dưới sàn: bồn lạnh bên trái, máy ly tâm bên phải
    ong([[54, 440], [176, 440]], 12, "#fff") + o(20, 446, 70, 52, "url(#tru)", { rx: 10 }) + dongHo(55, 470, 10, 200) + ong([[54, 498], [54, 516]], 8, "#fff") +
    p("M140 456H196L204 476L188 498H148L132 476Z", "url(#kl)") + vet("M138 476H198", M.muc, 2) + g(g(vet("M-12 0H12", M.muc, 2) + tron(0, 0, 7, M.inox3, 1.5), "", "quay gap"), "translate(168 466)") + ong([[168, 498], [168, 512]], 8, M.dau),
  hangRa: thuan(thungCot(84, 62), 56, 594) + thuan(phuyDau(60, 76), 170, 592),
  truoc:
    p("M56 96H152L132 162H92L76 96Z", "url(#kl)") + p("M52 88H156V98H52Z", M.inox3) + oc([[78, 108], [134, 108]]) +
    `<path d="M86 162H342V244H86Z" fill="none" ${net(2)}/>` + Array.from({ length: 12 }, (_, i) => vet(`M${104 + i * 20} 164V242`, M.inox4, 2.5)).join("") + p("M82 156H346V166H82ZM82 240H346V250H82Z", "url(#kl)") +
    p("M342 172L372 186V262L388 296H350L342 244Z", "url(#kl)") + oc([[356, 200], [356, 226]]) + dongHo(300, 146, 10, 100) + vet("M300 156V160", M.muc, 3) + tuDien(24, 296),
  duong: "M0 176L56 104Q74 84 100 104L112 150Q118 204 150 204H330Q358 206 366 262L380 306H440",
  doc: "M40 0V62Q42 88 74 92Q100 96 112 150Q118 204 150 204H330Q358 206 366 262L380 306Q400 312 400 340V600",
  vaoDoc: 70, phieu: [106, 116], raDoc: 336, doi: 0.72, dang: ["vun", "ba"],
  nhanh: [{ d: "M170 240V300L210 316V372L120 424V440H54V520", manh: "cot", so: 5 }, { d: "M250 240V300L210 316V372L120 424V440H168V470", manh: "cot", so: 5 }, { d: "M168 496V530", manh: "dau", so: 2, tre: 0.35 }],
};

/* 7. Sấy tầng sôi: gió nóng thổi từ dưới lưới lên, hạt nhảy trên lưới tới khi khô */
const say = {
  sau:
    tranNha() + matSan() +
    ngangThoi(o(-8, 60, 100, 14, M.inox3) + g(dong(42, 12, 3), "translate(20 61)") + g(dong(34, 11, 5), "translate(70 61)")) +
    o(70, 142, 330, 168, "url(#kl)", { rx: 6 }) + o(84, 158, 302, 92, "url(#buong)", { rx: 4 }) +
    [185, 286].map((x) => vet(`M${x} 158V212`, M.inox4, 3)).join("") +
    (() => { const r = ngau(31); let s = ""; for (let i = 0; i < 130; i++) { const x = r(92, 378), y = 246 - r(0, 1) ** 1.7 * 54; s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${r(-4, 4).toFixed(1)} ${r(-3, 3).toFixed(1)}" stroke="${i % 4 ? "#fff" : M.comToi}" stroke-width="2.750" stroke-linecap="round"${i % 3 ? "" : ` class="soi"`}/>`; } return s; })() +
    `<path d="M84 250H386" stroke="${M.inox1}" stroke-width="5" stroke-dasharray="7 4"/>` + o(84, 256, 302, 42, "#5d4a35", { rx: 2 }) +
    [116, 150, 218, 252, 320, 354].map((x) => `<path d="M${x} 294c-7-8 7-14 0-26" stroke="${M.loSang}" stroke-width="4" fill="none" stroke-linecap="round" class="hoi"/>`).join("") +
    chan(88, 310, 12) + chan(382, 310, 12) + chan(330, 310, 12) +
    ong([[118, 450], [118, 352], [235, 352], [235, 312]], 26, M.lo) + bich(235, 322, 42) + bich(118, 420, 42) +
    ngangThoi(bang(396, 330, 440, 330, { chanO: [418] })) +
    // dưới sàn: lò hơi đốt gáo
    o(28, 456, 160, 112, "#7b4a3a", { rx: 10 }) + o(20, 450, 16, 124, M.inox4, { rx: 4 }) + [66, 104, 142, 176].map((x) => vet(`M${x} 458V566`, "#5f3529", 3)).join("") + o(48, 566, 18, 24, M.inox5) + o(150, 566, 18, 24, M.inox5) +
    o(70, 490, 54, 46, M.toi, { rx: 6 }) + `<path d="M76 532C74 514 86 516 86 502 94 508 94 516 96 518 100 510 98 504 104 498 104 512 118 514 116 532Z" fill="url(#lua-do)" class="lua"/>` + dat(MANH.gao(), 142, 586, 10) + dat(MANH.gao(), 164, 588, 70) + dat(MANH.gao(), 184, 586, 200) + dongHo(148, 482, 11, 70),
  hangRa: "",
  truoc:
    p("M70 142H142L126 96H86Z", "url(#kl)") + p("M78 88H134V98H78Z", M.inox3) + p("M170 142H388L362 112H196Z", "url(#kl)") + ong([[278, 114], [278, 88], [350, 88], [350, 44]], 24) + bich(350, 58, 38) +
    `<path d="M84 158H386V250H84Z" fill="#fff" opacity=".05"/><path d="M98 244L134 164M202 244L238 164M304 244L340 164" stroke="#fff" stroke-width="6" opacity=".13"/>` +
    p("M386 214L416 236V316H398L386 300Z", "url(#kl)") + ocGoc(70, 142, 330, 168) + [[133, "I"], [235, "II"], [337, "III"]].map(([x]) => dongHo(x, 304, 9, 50 + x / 6)).join("") + tuDien(276, 336),
  duong: "M0 290L82 130Q92 96 108 106L114 158Q120 224 152 226Q180 206 210 228Q240 204 270 228Q310 206 346 228H390L406 316H440",
  doc: "M40 0V60Q42 88 80 90Q104 94 114 158Q120 224 152 226Q180 206 210 228Q240 204 270 228Q310 206 346 228H384L396 300Q400 310 400 330V600",
  vaoDoc: 70, phieu: [106, 116], raDoc: 338, doi: 0.6, dang: ["ba", "kho2"],
  nhanh: [],
};

/* 8. Sàng ba tầng, cân, may miệng bao, lên pa lét */
const sang = {
  sau:
    tranNha() + matSan() +
    ngangThoi(o(-4, 74, 36, 280, "url(#tru)") + o(4, 96, 20, 226, "#2c3839", { sw: 1.5 }) + [112, 146, 180, 214, 248, 282].map((y) => p(`M5 ${y}h18l-3 10h-12z`, "#fff", 1.25)).join("") + p("M-10 78V62Q-10 50 2 50H30L74 84V98H60L32 82Z", "url(#kl)") + dongCo(-6, 354, 32, 22) + chan(14, 376, 12)) +
    p("M60 126L236 158V234L60 202Z", "url(#kl)") + p("M72 138L226 166V222L72 194Z", "url(#buong)", 1.75) +
    [0, 18, 36].map((y, i) => `<path d="M74 ${148 + y}L224 ${175 + y}" stroke="${M.inox1}" stroke-width="3" stroke-dasharray="${[9, 6, 3][i]} 4"/>` + (() => { const r = ngau(40 + i); return Array.from({ length: 16 - i * 3 }, () => { const t = r(0.05, 0.95); return `<path d="M${(74 + 150 * t).toFixed(1)} ${(144 + y + 27 * t).toFixed(1)}l${r(-3, 3).toFixed(1)}-2" stroke="#fff" stroke-width="${3 - i * 0.6}" stroke-linecap="round" class="soi"/>`; }).join(""); })()).join("") +
    [[84, 206], [212, 230]].map(([x, y]) => `<path d="M${x - 8} ${y}l16 7-16 7 16 7-16 7 16 7" fill="none" stroke="${M.muc}" stroke-width="3"/>`).join("") + o(70, 240, 160, 10, M.inox3) + chan(84, 250, 12) + chan(216, 264, 12) + o(70, 250, 160, 12, M.inox4) +
    dat(nguoi({ tay: [[-26, -92], [-20, -76]] }), 336, 398) + thuan(baoCom(66, 84), 282, 372) + o(238, 372, 88, 12, "url(#kl)", { rx: 2 }) + o(246, 384, 72, 12, M.inox4) +
    dat(palet(92), 392, 388) + [[370, 380], [414, 380], [370, 356], [414, 356], [392, 332]].map(([x, y]) => p(`M${x - 21} ${y}c-3-8-3-16 0-23h42c3 7 3 15 0 23z`, "#f7f5ee", 1.75) + `<path d="M${x - 12} ${y - 12}h24" stroke="${M.phan}" stroke-width="5"/>`).join(""),
  hangRa: thuan(baoCom(116, 158), 104, 594),
  truoc:
    p("M50 100H112L100 134L72 129Z", "url(#kl)") + p("M46 92H116V102H46Z", M.inox3) + p("M236 172L300 190V214L294 276H268L262 226L236 214Z", "url(#kl)") + o(262, 274, 38, 10, M.inox4) + oc([[252, 188], [252, 206], [282, 204]]) + o(238, 316, 0.1, 0.1, "none", { sw: 0 }) + g(g(o(-20, -11, 40, 22, M.toi, { rx: 2 }) + `<text x="0" y="6" font-family="Saira Stencil One" font-size="14" fill="${M.phan}" text-anchor="middle">25,0</text>`, "", "thuan"), "translate(214 356)") + vet("M234 362L244 376", M.muc, 3),
  duong: "M0 316L14 304V86Q18 64 40 72L82 104L96 146L226 176L272 206L282 268V332L304 344L372 318L392 306H440",
  doc: "M40 0V66Q42 92 66 96Q84 104 96 146L226 176L272 206L282 268V332L304 344L372 322L392 306",
  vaoDoc: 74, phieu: [80, 112], raDoc: 0, doi: 0.7, dang: ["kho2", "bao"],
  nhanh: [{ d: "M282 332V400L104 440V520", manh: "cot", so: 0 }],
};

export const KHAU = [lotVo, dapGao, gotVo, rua, nghien, ep, say, sang].map((k) => ({
  ...k,
  sau: k.sau + docThoi(ongVao(k.vaoDoc, k.phieu) + (k.raDoc ? ongTha(RA, k.raDoc, 602, true) : "")),
  truoc: k.truoc + docThoi((k.phieu ? "" : kinhOng(VAO, -4, k.vaoDoc - 2)) + (k.raDoc ? kinhOng(RA, k.raDoc, 600) : "")),
}));

// Các dạng của trái dừa đang chạy
export const DANG = {
  kho: DUA.kho(), gao: DUA.gao(), nau: DUA.nau(), trang: DUA.trang(), nua: DUA.nua(),
  vun: g(dong(46, 24, 17), "translate(0 11)"), ba: g(dong(44, 18, 23), "translate(0 11)"), kho2: g(dong(44, 20, 29, { vienVun: "#c9d0c4" }), "translate(0 11)"),
  bao: g(baoCom(40, 52), "translate(0 24)"),
};
export { MANH };
