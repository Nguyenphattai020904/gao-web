// Năm kiểu đóng gói. Gốc toạ độ: giữa đáy. Chữ trên bao là chữ in khuôn nên dùng font khuôn.
import { MAU as M, ngau, net, o, p, vet, tron, g } from "./dung-cu.mjs";
const chu = (t, x, y, cỡ, mau = M.muc, giua = true) => `<text x="${x}" y="${y}" font-family="Saira Stencil One" font-size="${cỡ}" fill="${mau}"${giua ? ' text-anchor="middle"' : ""}>${t}</text>`;

// Kiện xơ ép 100 kg, bốn đai thép
export function kienXo(w = 150, h = 96) {
  const r = ngau(11);
  let s = p(`M${-w / 2 + 4} 0C${-w / 2 - 4} ${-h * 0.3} ${-w / 2 - 3} ${-h * 0.7} ${-w / 2 + 5} ${-h}C${-w / 4} ${-h - 5} ${w / 4} ${-h - 4} ${w / 2 - 5} ${-h}C${w / 2 + 4} ${-h * 0.7} ${w / 2 + 3} ${-h * 0.3} ${w / 2 - 4} 0Z`, M.xo);
  for (let i = 0; i < 110; i++) {
    const x = r(-w / 2 + 8, w / 2 - 14), y = -r(5, h - 5);
    s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${r(2, 9).toFixed(1)} ${r(-6, 6).toFixed(1)} ${r(8, 18).toFixed(1)} ${r(-4, 4).toFixed(1)}" fill="none" stroke="${i % 3 ? M.xoToi : M.xoSang}" stroke-width="1.4" stroke-linecap="round"/>`;
  }
  for (let i = 0; i < 16; i++) { const x = r(-w / 2 + 8, w / 2 - 8); s += vet(`M${x.toFixed(1)} ${-h}l${r(-4, 4).toFixed(1)} ${r(-8, -3).toFixed(1)}`, M.xoToi, 1.4); }
  for (const t of [-0.34, -0.12, 0.12, 0.34]) s += `<path d="M${(w * t).toFixed(1)} ${-h - 3}V1" stroke="${M.muc}" stroke-width="5"/><path d="M${(w * t).toFixed(1)} ${-h - 3}V1" stroke="${M.inox3}" stroke-width="2.500"/>`;
  return s + g(o(-w * 0.21, -h * 0.68, w * 0.42, h * 0.38, "#fff", { sw: 1.5 }) + chu("GÁO", 0, -h * 0.47, h * 0.17) + chu("100 KG", 0, -h * 0.345, h * 0.1));
}
const khauBao = (w, h) => vet(`M${-w / 2 + 6} ${-h + 9}H${w / 2 - 6}`, M.muc, 1.5).replace("/>", ' stroke-dasharray="4 4"/>');

// Bao than gáo 25 kg: bao dệt màu đen, vuông vức vì than cục
export function baoThan(w = 92, h = 118) {
  const a = w / 2;
  let s = p(`M${-a + 5} 0C${-a - 6} ${-h * 0.3} ${-a - 5} ${-h * 0.72} ${-a + 3} ${-h}L${a - 3} ${-h}C${a + 5} ${-h * 0.72} ${a + 6} ${-h * 0.3} ${a - 5} 0Z`, M.than);
  for (let y = 16; y < h - 6; y += 7) s += vet(`M${-a + 5} ${-y}H${a - 5}`, "#37373b", 1);
  s += `<path d="M${a - 16} ${-h + 2}C${a - 6} ${-h * 0.6} ${a - 8} ${-h * 0.3} ${a - 16} -3" fill="none" stroke="#5a5a61" stroke-width="3" stroke-linecap="round"/>`;
  return s + vet(`M${-a + 6} ${-h + 9}H${a - 6}`, "#fff", 1.5).replace("/>", ' stroke-dasharray="4 4"/>') + chu("GÁO", 0, -h * 0.53, w * 0.27, "#fff") + chu("THAN 25 KG", 0, -h * 0.4, w * 0.125, "#fff") + vet(`M${-w * 0.3} ${-h * 0.34}H${w * 0.3}`, M.phan, 3);
}
// Bao giấy kraft ba lớp, trong lót PE: cơm dừa sấy
export function baoCom(w = 112, h = 160, { cỡ = "" } = {}) {
  const a = w / 2;
  return (
    p(`M${-a + 6} 0C${-a - 5} ${-h * 0.25} ${-a - 4} ${-h * 0.75} ${-a + 2} ${-h}L${a - 2} ${-h}C${a + 4} ${-h * 0.75} ${a + 5} ${-h * 0.25} ${a - 6} 0Z`, "#f7f5ee") +
    `<path d="M${a - 20} ${-h + 2}C${a - 6} ${-h * 0.7} ${a - 8} ${-h * 0.3} ${a - 18} -2L${a - 7} -2C${a + 3} ${-h * 0.25} ${a + 2} ${-h * 0.75} ${a - 3} ${-h + 2}Z" fill="#dcd9cd"/>` +
    vet(`M${-a + 12} -10C${-a + 20} -5 ${-a + 34} -7 ${-a + 42} -3M${a - 14} -14C${a - 24} -8 ${a - 30} -9 ${a - 40} -4`, "#c2beae", 1.5) +
    o(-a + 1, -h - 1, w - 2, 13, M.bang, { sw: 1.75 }) + khauBao(w, h + 3) +
    chu("GÁO", 0, -h * 0.59, w * 0.31) + `<rect x="${-w * 0.36}" y="${-h * 0.53}" width="${w * 0.72}" height="${h * 0.12}" fill="${M.phan}"/>` + chu(cỡ || "CƠM DỪA SẤY", 0, -h * 0.445, w * 0.098) + chu("25 KG", 0, -h * 0.25, w * 0.19)
  );
}
// Thùng giấy 20 kg nước cốt đông lạnh
export function thungCot(w = 120, h = 84) {
  const a = w / 2, k = w * 0.2;
  return (
    p(`M${-a} ${-h}L${-a + k} ${-h - k * 0.62}H${a + k}L${a} ${-h}Z`, "#e6eef0") + p(`M${a} ${-h}L${a + k} ${-h - k * 0.62}V${-k * 0.62}L${a} 0Z`, "#b9cdd1") + o(-a, -h, w, h, "#f7fbfb") +
    `<rect x="${-w * 0.09}" y="${-h}" width="${w * 0.18}" height="${h}" fill="#dfeaec"/><path d="M${-a} ${-h * 0.16}H${a}" stroke="${M.bang}" stroke-width="${h * 0.12}"/>` + `<rect x="${-a}" y="${-h}" width="${w}" height="${h}" fill="none" ${net(2)}/>` +
    chu("GÁO", 0, -h * 0.55, w * 0.24) + chu("NƯỚC CỐT 20 KG", 0, -h * 0.37, w * 0.085) + g(vet("M0-8V8M-7-4L7 4M-7 4L7-4", M.bang, 2), `translate(${-a + 14} ${-h + 14})`)
  );
}
// Phuy thép 190 kg dầu dừa
export function phuyDau(w = 92, h = 132) {
  const a = w / 2, e = w * 0.13;
  return (
    p(`M${-a} ${-h}V${-e}C${-a} ${e * 0.5} ${a} ${e * 0.5} ${a} ${-e}V${-h}Z`, "url(#phuy)") +
    [0.34, 0.68].map((t) => p(`M${-a - 2} ${-h * t}C${-a - 2} ${-h * t + e * 1.4} ${a + 2} ${-h * t + e * 1.4} ${a + 2} ${-h * t}V${-h * t - 6}C${a + 2} ${-h * t + e * 1.4 - 6} ${-a - 2} ${-h * t + e * 1.4 - 6} ${-a - 2} ${-h * t - 6}Z`, "url(#phuy)", 1.5)).join("") +
    `<ellipse cx="0" cy="${-h}" rx="${a}" ry="${e}" fill="#5fbdb6" ${net(2)}/><ellipse cx="0" cy="${-h}" rx="${a - 6}" ry="${e - 3.5}" fill="${M.bang}" stroke="${M.bangToi}" stroke-width="1.5"/>` + tron(-a * 0.45, -h + 1, 5, M.inox2, 1.5) + tron(a * 0.5, -h - 1, 3.500, M.inox2, 1.5) +
    chu("GÁO", 0, -h * 0.5, w * 0.27, "#fff") + chu("DẦU 190 KG", 0, -h * 0.17, w * 0.125, "#fff")
  );
}
export function palet(w = 130) {
  return o(-w / 2, -8, w, 5, "#c79a63", { sw: 1.5 }) + [-0.42, 0, 0.42].map((t) => o(w * t - 7, -3, 14, 9, "#a97b47", { sw: 1.5 })).join("") + o(-w / 2, 6, w, 5, "#c79a63", { sw: 1.5 });
}

/* ---------- Hình cho phần quy cách, xem mẫu ---------- */
// Bao bì đứng trên sàn, có thước ngang và dọc
export function coDo(ma, [ngang, doc]) {
  const [hinh, w, h] = { com: [baoCom(196, 292), 196, 292], cot: [thungCot(250, 164), 250, 180], dau: [phuyDau(196, 282), 200, 300], xo: [kienXo(296, 150), 296, 152], than: [baoThan(184, 268), 188, 268] }[ma];
  const x = 206, day = 340, mui = (a, b) => `<path d="M${a}M${b}" ${net(2)}/>`;
  const mt = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${M.muc}" stroke-width="2"/>` + (y1 === y2 ? `<path d="M${x1} ${y1}l9-5v10zM${x2} ${y2}l-9-5v10z" fill="${M.muc}"/><path d="M${x1} ${y1 - 8}v16M${x2} ${y2 - 8}v16" stroke="${M.muc}" stroke-width="2"/>` : `<path d="M${x1} ${y1}l-5 9h10zM${x2} ${y2}l-5-9h10z" fill="${M.muc}"/><path d="M${x1 - 8} ${y1}h16M${x2 - 8} ${y2}h16" stroke="${M.muc}" stroke-width="2"/>`);
  const so = (t, tx, ty, neo = "middle") => `<text x="${tx}" y="${ty}" font-family="Barlow Condensed" font-weight="700" font-size="22" fill="${M.muc}" text-anchor="${neo}">${t}</text>`;
  const px = x + w / 2 + (ma === "cot" ? 66 : 24);
  return `<ellipse cx="${x}" cy="${day + 3}" rx="${w * 0.62}" ry="9" fill="${M.muc}" opacity=".16"/>` + g(hinh, `translate(${x} ${day})`) + mt(x - w / 2, day + 26, x + w / 2, day + 26) + so(ngang, x, day + 54) + mt(px, day - h, px, day) + so(doc, px + 12, day - h / 2 + 7, "start");
}

// Hạt cơm dừa đúng tỉ lệ: 1 mm thật = 5 mm trên màn (5 x 3,78 px)
export function hat(tu, den, seed) {
  const r = ngau(seed), mm = 18.9, R = 54;
  let s = tron(56, 56, R, M.gao, 2);
  const co = [];
  for (let thu = 0; thu < 900 && co.length < 90; thu++) {
    const L = r(tu, den) * mm, a = r(0, 6.28), q = Math.sqrt(r(0, 1)) * (R - L / 2 - 3), x = 56 + Math.cos(a) * q, y = 56 + Math.sin(a) * q;
    if (co.some(([u, v, l]) => Math.hypot(u - x, v - y) < (l + L) * 0.4)) continue;
    co.push([x, y, L]);
    const b = L * r(0.4, 0.62);
    s += `<path d="M${(-L / 2).toFixed(1)} ${(b * 0.2).toFixed(1)}L${(-L * 0.2).toFixed(1)} ${(-b / 2).toFixed(1)}L${(L * 0.4).toFixed(1)} ${(-b * 0.36).toFixed(1)}L${(L / 2).toFixed(1)} ${(b * 0.24).toFixed(1)}L${(-L * 0.1).toFixed(1)} ${(b / 2).toFixed(1)}Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r(0, 360).toFixed(0)})" fill="${co.length % 3 ? "#fff" : M.comVua}" stroke="${M.gaoSang}" stroke-width=".8"/>`;
  }
  return s;
}

// Khay năm món mẫu
export function khayMau() {
  const khay = (x, ruot) => g(`<ellipse cx="0" cy="4" rx="52" ry="8" fill="${M.muc}" opacity=".18"/>` + ruot + p("M-48-24H48L40 2H-40Z", M.inox1) + vet("M-42-18H42", "#fff", 3) + p("M-52-28H52V-22H-52Z", M.inox2), `translate(${x} 108)`);
  const r = ngau(8);
  let xoa = "", than = "", com = "";
  for (let i = 0; i < 70; i++) { const x = r(-36, 36), y = -26 - r(0, 1) * 34 * Math.cos((x / 40) * 1.4); xoa += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${r(-10, 10).toFixed(1)} ${r(-12, 6).toFixed(1)} ${r(-16, 16).toFixed(1)} ${r(-6, 6).toFixed(1)}" fill="none" stroke="${i % 3 ? M.xoToi : M.xoSang}" stroke-width="2" stroke-linecap="round"/>`; }
  for (const [x, y, a] of [[-26, -30, 10], [0, -30, 60], [26, -31, -20], [-14, -44, 30], [13, -45, -40], [0, -57, 12]]) than += g(p("M-15 7L-12-7 2-11 15-4 11 8Z", M.than, 1.75) + vet("M-8-3L2-7 9-3", M.thanSang, 2), `translate(${x} ${y}) rotate(${a})`);
  for (let i = 0; i < 46; i++) { const x = r(-34, 34), y = -28 - r(0.05, 0.9) * 32 * Math.cos((x / 40) * 1.45); com += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${r(-6, 6).toFixed(1)} ${r(-4, 4).toFixed(1)}" stroke="${M.inox3}" stroke-width="2.200" stroke-linecap="round"/>`; }
  return (
    khay(56, p("M-42-24C-36-50-14-66 2-64 20-64 38-48 42-24Z", "#fff") + com) + khay(388, p("M-42-24C-40-46-18-60 0-60 20-60 40-44 42-24Z", M.xo) + xoa) + khay(500, than) +
    g(`<ellipse cx="0" cy="4" rx="40" ry="7" fill="${M.muc}" opacity=".18"/>` + p("M-30 2C-34-26-32-58-27-88H27C32-58 34-26 30 2Z", "#fff") + p("M-27-88H27L25-78H-25Z", M.bang) + vet("M-19-68C-23-44-23-24-20-10", M.comToi, 5) + `<text x="0" y="-38" font-family="Saira Stencil One" font-size="19" fill="${M.muc}" text-anchor="middle">GÁO</text>` + vet("M-14-28H14", M.phan, 5), "translate(170 108)") +
    g(`<ellipse cx="0" cy="4" rx="34" ry="7" fill="${M.muc}" opacity=".18"/>` + p("M-10-92H10V-74C10-66 24-62 24-50V-4C24 1 21 3 16 3H-16C-21 3-24 1-24-4V-50C-24-62-10-66-10-74Z", "#eef6f4") + p("M-22-46C-10-50 10-42 22-46V-4C22-1 20 1 16 1H-16C-20 1-22-1-22-4Z", M.dau, 0) + p("M-10-92H10V-74C10-66 24-62 24-50V-4C24 1 21 3 16 3H-16C-21 3-24 1-24-4V-50C-24-62-10-66-10-74Z") + o(-13, -104, 26, 15, M.bang, { rx: 2 }) + vet("M-15-40V-12", "#fff", 4), "translate(280 108)")
  );
}

// Hàng xếp trong công ten nơ, nhìn từ hông. 20 feet dài bằng nửa 40 feet.
export function xepCont(ma, loai) {
  const dai = loai.startsWith("20") ? 188 : 372, cao = loai.includes("cao") ? 92 : 82, x0 = (400 - dai) / 2, y0 = 104 - cao, lanh = loai.includes("lạnh");
  const [cot, hang, w, h] = { com: [9, 6, 18, 11], cot: [23, 6, 14, 10.5], dau: [11, 2, 14, 27], xo: [13, 4, 26, 18], than: [9, 6, 18, 11] }[ma];
  const mauHang = { com: ["#f7f5ee", M.phan], cot: ["#fff", M.bang], dau: [M.bang, "#5fbdb6"], xo: [M.xo, M.inox2], than: [M.than, "#6a6a70"] }[ma];
  const lui = lanh ? 26 : 0, bx = (dai - 12 - lui) / cot;
  let s = o(x0, y0, dai, cao, "url(#buong)", { sw: 3 });
  for (let j = 0; j < hang; j++) for (let i = 0; i < cot; i++) {
    const x = x0 + 6 + i * bx + (bx - w) / 2, y = 98 - (j + 1) * (h + 1);
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="${ma === "com" || ma === "than" ? 4 : 1}" fill="${mauHang[0]}" stroke="${M.muc}" stroke-width="1"/><path d="M${(x + w * 0.25).toFixed(1)} ${(y + h / 2).toFixed(1)}h${(w * 0.5).toFixed(1)}" stroke="${mauHang[1]}" stroke-width="2.200"/>`;
  }
  if (lanh) s += o(x0 + dai - 24, y0 + 5, 19, cao - 11, "#dcebf0", { sw: 1.5 }) + tron(x0 + dai - 14.5, y0 + 22, 6.5, "#fff", 1.5) + vet(`M${x0 + dai - 19} ${y0 + 22}h9M${x0 + dai - 14.5} ${y0 + 17.5}v9`, M.bang, 1.5) + vet(`M${x0 + dai - 20} ${y0 + 42}h11M${x0 + dai - 20} ${y0 + 49}h11M${x0 + dai - 20} ${y0 + 56}h11`, M.inox4, 1.5);
  s += `<path d="M${x0 - 2} ${y0}H${x0 + dai + 2}M${x0 - 2} 102H${x0 + dai + 2}" stroke="${M.muc}" stroke-width="8"/><path d="M${x0} ${y0}H${x0 + dai}M${x0} 102H${x0 + dai}" stroke="${M.phan}" stroke-width="4"/>`;
  return s + [[x0, y0], [x0 + dai, y0], [x0, 102], [x0 + dai, 102]].map(([x, y]) => o(x - 5, y - 5, 10, 10, M.muc, { rx: 2 })).join("") + vet("M8 111H392", M.muc, 2);
}
