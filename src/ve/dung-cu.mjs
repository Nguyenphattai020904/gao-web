// Đồ nghề vẽ: mọi hình trong trang ghép từ mấy hàm này. Đơn vị là đơn vị của khung vẽ, không phải px.
export const MAU = {
  muc: "#2a1c14", // vỏ gáo, dùng làm nét và chữ
  gao: "#5b3a25", gaoToi: "#3f281a", gaoSang: "#7d5538",
  xo: "#b9854c", xoToi: "#8f6031", xoSang: "#d6a970",
  lua: "#8a5634", luaToi: "#6b3f25",
  com: "#ffffff", comToi: "#dbe2d9", comVua: "#eef2ec",
  inox1: "#f3f6f6", inox2: "#dbe3e3", inox3: "#b4c1c2", inox4: "#8a999b", inox5: "#526062", toi: "#33403f",
  bang: "#2f8e88", bangToi: "#1f6763",
  phan: "#d9f23b",
  nuoc: "#a9dcdf", dau: "#f1df8e", than: "#2b2b2e", thanSang: "#4c4c52", lo: "#f0793a", loSang: "#ffc760",
};
const M = MAU;

// Số ngẫu nhiên có hạt giống: dựng lại lần nào cũng ra đúng hình đó.
export function ngau(seed) {
  let s = seed;
  return (a = 0, b = 1) => {
    s = (s * 16807) % 2147483647;
    return a + ((s - 1) / 2147483646) * (b - a);
  };
}
const n = (x) => +x.toFixed(1);

export const net = (w = 2) => `stroke="${M.muc}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const g = (inner, at = "", cls = "") => `<g${at ? ` transform="${at}"` : ""}${cls ? ` class="${cls}"` : ""}>${inner}</g>`;
export const o = (x, y, w, h, fill, { rx = 0, sw = 2 } = {}) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${fill}" ${sw ? net(sw) : ""}/>`;
export const tron = (x, y, r, fill, sw = 2) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" ${sw ? net(sw) : ""}/>`;
export const p = (d, fill = "none", sw = 2) => `<path d="${d}" fill="${fill}" ${sw ? net(sw) : ""}/>`;
export const vet = (d, mau = M.inox4, w = 1.5) => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round"/>`;

export const oc = (list) => list.map(([x, y]) => `<circle cx="${n(x)}" cy="${n(y)}" r="2.2" fill="${M.inox3}" stroke="${M.muc}" stroke-width="1"/>`).join("");
export const ocGoc = (x, y, w, h, d = 7) => oc([[x + d, y + d], [x + w - d, y + d], [x + d, y + h - d], [x + w - d, y + h - d]]);

// Chân máy đứng trên sàn y=400
export const SAN = 400;
export const chan = (x, y, w = 10) => o(x - w / 2, y, w, SAN - y - 5, "url(#tru)") + o(x - w, SAN - 6, w * 2, 6, M.inox5, { sw: 1.5 });

export const dongCo = (x, y, w = 46, h = 32) =>
  o(x, y, w, h, M.bang, { rx: 4 }) + Array.from({ length: 5 }, (_, i) => vet(`M${x + 10 + i * 6} ${y + 5}v${h - 10}`, M.bangToi, 2)).join("") + o(x + w, y + h / 2 - 4, 8, 8, M.inox3) + o(x + 8, y - 6, 16, 7, M.bangToi, { sw: 1.5 });

export const dongHo = (x, y, r = 9, goc = 40) => tron(x, y, r, "#fff", 1.75) + `<path d="M${x} ${y}l${n(Math.cos((goc * Math.PI) / 180) * (r - 3))} ${n(-Math.sin((goc * Math.PI) / 180) * (r - 3))}" stroke="${M.lo}" stroke-width="2" stroke-linecap="round"/>`;

export const tuDien = (x, y) =>
  o(x, y, 34, 50, M.inox2, { rx: 2 }) + o(x + 6, y + 6, 22, 13, M.toi, { sw: 1 }) + vet(`M${x + 9} ${y + 12}h8`, M.phan, 2) +
  tron(x + 10, y + 29, 3.4, "#4fae5a", 1) + tron(x + 23, y + 29, 3.4, "#d6402f", 1) + vet(`M${x + 8} ${y + 40}h18`, M.inox4, 1.5);

// Băng tải thẳng, có thể dốc. gan: có gân giữ hàng, chan: mảng hoành độ đặt chân
export function bang(x1, y1, x2, y2, { gan = false, chanO = [], day = 13 } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  let s = chanO.map((x) => { const y = y1 + ((x - x1) / (x2 - x1)) * (y2 - y1); return chan(x, y + day / 2, 8); }).join("");
  let b = o(-day / 2, 0, L + day, day, M.bang, { rx: day / 2 });
  b += `<rect x="4" y="${day / 2 - 1.5}" width="${n(L - 8)}" height="3" fill="${M.bangToi}"/>`;
  for (let i = 0; i <= L; i += Math.max(28, L / Math.round(L / 34))) b += tron(n(i), day / 2, day / 2 - 3, M.inox2, 1.25);
  if (gan) for (let i = 14; i < L - 6; i += 30) b += `<path d="M${n(i)} 0v-10" stroke="${M.bangToi}" stroke-width="4" stroke-linecap="round"/>`;
  return s + g(b, `translate(${n(x1)} ${n(y1)}) rotate(${n(a)})`);
}

// Ống đứng hoặc ngang có mặt bích
export function ong(points, w = 16, fill = "url(#ongInox)", vien = 2) {
  const d = "M" + points.map((q) => q.join(" ")).join("L");
  return `<path d="${d}" fill="none" stroke="${M.muc}" stroke-width="${w + vien * 2}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill === "url(#ongInox)" ? M.inox2 : fill}" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="${w / 4}" stroke-linejoin="round"/>`;
}
export const bich = (x, y, w = 28, ngang = true) => (ngang ? o(x - w / 2, y - 4, w, 8, M.inox3, { sw: 1.5 }) : o(x - 4, y - w / 2, 8, w, M.inox3, { sw: 1.5 }));

// Đường ống và máng cáp chạy suốt trên cao, nối liền từ khâu này sang khâu khác
export const tranNha = (w = 440) =>
  vet(`M0 14H${w}`, M.inox3, 9) + vet(`M0 12H${w}`, "#fff", 2) + vet(`M0 30H${w}`, M.inox4, 4) +
  [60, 220, 380].map((x) => vet(`M${x} -4V34`, M.inox4, 3) + vet(`M${x - 7} 34h14`, M.inox4, 3)).join("");

// Sàn: mặt sàn và vạch lối đi bằng sơn phản quang
export const matSan = (w = 440) =>
  `<rect x="-1" y="${SAN}" width="${w + 2}" height="16" fill="${M.inox5}"/><rect x="-1" y="${SAN}" width="${w + 2}" height="4" fill="${M.phan}"/><path d="M-1 ${SAN}H${w + 1}" stroke="${M.muc}" stroke-width="2"/>`;

/* ---------- Trái dừa qua từng khâu ---------- */
export const DUA = {
  // nguyên trái khô, còn vỏ
  kho: () =>
    p("M-33 1C-33-16-16-26 3-26 22-26 34-13 34 1 34 15 21 25 3 25-16 25-33 17-33 1Z", M.xo) +
    `<path d="M-30 8C-20 24 18 30 33 5 32 16 20 25 3 25-14 25-27 19-30 8Z" fill="${M.xoToi}"/>` +
    vet("M-31-3C-12-13 14-13 32-6", M.xoToi, 2) + vet("M-31 5C-10 8 14 8 33 4", M.xoToi, 1.5) + vet("M-18-17C-4-21 10-21 20-17", M.xoSang, 3) +
    p("M-31-4c-6-3-10-2-13 0 2 5 2 7 0 11 5 1 9 0 13-2z", M.luaToi, 1.75),
  // đã lột vỏ: gáo nâu còn sợi xơ, thấy ba mắt
  gao: (r = ngau(7)) =>
    tron(0, 0, 21, M.gao) + `<path d="M-19 8A21 21 0 0 0 20 6 26 26 0 0 1-19 8Z" fill="${M.gaoToi}"/>` +
    vet("M-20-4C-8-10 10-10 20-5", M.gaoToi, 1.5) + vet("M-19-8C-6-17 8-17 18-10", M.gaoSang, 1.5) +
    Array.from({ length: 12 }, () => { const a = r(0, 6.28), q = r(6, 17); return vet(`M${n(Math.cos(a) * q)} ${n(Math.sin(a) * q)}l${n(r(-5, 5))} ${n(r(-3, 3))}`, M.xo, 1.25); }).join("") +
    [[12, -4], [16, 3], [9, 4]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="2.2" fill="${M.muc}"/>`).join("") + vet("M-20-2l-6-4M-21 1l-7 0M-20 4l-6 4", M.xo, 2),
  // đã đập gáo: cơm dừa nguyên trái, còn lớp vỏ lụa nâu
  nau: () =>
    tron(0, 0, 18.5, M.lua) + `<path d="M-17 6A18.500 18.500 0 0 0 18 5 23 23 0 0 1-17 6Z" fill="${M.luaToi}"/>` + vet("M-12-9C-7-14 2-15 8-13", "#b98058", 3) + vet("M-15 1C-6 5 6 4 15-2M-3-17C-6-6-5 6-1 17", M.luaToi, 1),
  // đã gọt vỏ lụa
  trang: () => tron(0, 0, 17.5, M.com) + `<path d="M-16 6A17.500 17.500 0 0 0 17 4 22 22 0 0 1-16 6Z" fill="${M.comToi}"/>` + vet("M-11-8C-7-12 0-13 5-12", M.comVua, 3) + vet("M-9 9l6 3M4 11l7-3", M.comToi, 1.5),
  // bổ đôi cho ráo nước
  nua: () => p("M-19-3A19 19 0 0 0 19-3Z", M.com) + `<path d="M-14 6A19 19 0 0 0 15 6 26 26 0 0 1-14 6Z" fill="${M.comToi}"/><ellipse cx="0" cy="-3" rx="19" ry="6" fill="${M.com}" ${net(2)}/><ellipse cx="0" cy="-2.500" rx="13" ry="3.600" fill="${M.inox3}"/>`,
};

// Đống cơm dừa: đáy phẳng ở y=0, rộng w, cao h
export function dong(w, h, seed = 3, { mau = M.com, vienVun = M.comToi, so = 0, sw = 2 } = {}) {
  const r = ngau(seed), k = 7;
  let d = `M${n(-w / 2)} 0`;
  for (let i = 1; i <= k; i++) {
    const t = i / k, x = -w / 2 + w * t, y = -h * Math.sin(Math.PI * t) ** 0.8 * r(0.86, 1.08);
    d += `Q${n(x - w / k / 2 + r(-1, 1))} ${n(y - h * 0.16)} ${n(x)} ${n(i === k ? 0 : y)}`;
  }
  let s = p(d + "Z", mau, sw);
  for (let i = 0; i < (so || Math.round((w * h) / 70)); i++) {
    const t = r(0.12, 0.88), top = h * Math.sin(Math.PI * t) ** 0.8;
    s += `<path d="M${n(-w / 2 + w * t)} ${n(-r(0.12, 0.82) * top)}l${n(r(-4, 4))} ${n(r(-2.5, 2.5))}" stroke="${vienVun}" stroke-width="1.75" stroke-linecap="round"/>`;
  }
  return s;
}
// Mảnh vỏ xơ, mảnh gáo, mảnh vỏ lụa bay ra khỏi máy
export const MANH = {
  xo: () => p("M-13 4C-9-9 6-11 14-3 8-2 4 3 2 8-4 5-9 4-13 4Z", M.xo, 1.75) + vet("M-7 1C-2-5 4-6 9-4M-13 4l-4 3M2 8l1 5M-4 6l-2 5", M.xoToi, 1.5),
  gao: () => p("M-11 3C-8-8 6-10 12-2L6 5 2 1-4 6Z", M.gao, 1.75) + vet("M-6-1C-2-5 3-5 7-3", M.gaoSang, 1.5),
  lua: () => vet("M-8 3C-4-5 2 5 8-3", M.muc, 5) + vet("M-8 3C-4-5 2 5 8-3", M.lua, 3),
  cot: () => p("M0-9C5-2 6 1 6 4A6 6 0 0 1-6 4C-6 1-5-2 0-9Z", M.com, 1.75),
  dau: () => p("M0-9C5-2 6 1 6 4A6 6 0 0 1-6 4C-6 1-5-2 0-9Z", M.dau, 1.75),
};

/* ---------- Người trong xưởng: áo trắng, trùm tóc, khẩu trang, găng ---------- */
// Gốc toạ độ là bàn chân. tay: điểm hai bàn tay so với gốc.
export function nguoi({ tay = [[38, -104], [30, -96]], ao = "#fff", aoToi = M.inox2, mu = "#fff", tap = null } = {}) {
  const vai = [[-13, -140], [15, -140]];
  const canh = (v, t) => {
    const mx = (v[0] + t[0]) / 2 + (t[0] > v[0] ? -5 : 5), my = Math.max(v[1], t[1]) - 2;
    return `<path d="M${v[0]} ${v[1]}Q${n(mx)} ${n(my + 10)} ${t[0]} ${t[1]}" fill="none" stroke="${M.muc}" stroke-width="17" stroke-linecap="round"/><path d="M${v[0]} ${v[1]}Q${n(mx)} ${n(my + 10)} ${t[0]} ${t[1]}" fill="none" stroke="${ao}" stroke-width="13" stroke-linecap="round"/>` + tron(t[0], t[1], 6.5, M.bang, 1.75);
  };
  return (
    p("M-15-70L-13-4H-1L1-62 4-4H16L17-70Z", M.inox4) + p("M-16-6h16v6h-19c0-4 1-6 3-6zM3-6h16c3 1 4 3 5 6H3z", "#fff") +
    canh(vai[0], tay[1]) +
    p("M-22-138C-20-152-8-155 1-155 12-155 22-151 23-137L22-58H-21Z", ao) + `<path d="M8-154C18-152 22-147 23-137L22-58H12C14-92 14-128 8-154Z" fill="${aoToi}"/>` + vet("M1-150V-62", M.inox3, 1.5) +
    (tap ? p("M-17-128H18L20-52H-19Z", tap) : "") +
    o(-6, -164, 13, 12, "#c98d63", { sw: 1.75 }) + `<ellipse cx="2" cy="-176" rx="14" ry="16" fill="#d79c70" ${net(2)}/>` + p("M-4-172C4-174 12-174 16.500-173 17-166 13-160 6-160-1-160-4-165-4-172Z", "#fff", 1.5) +
    p("M-13-177C-16-196 0-201 8-197 16-194 18-186 16-180 6-183-4-183-13-177Z", mu, 1.75) + tron(9, -177.5, 1.6, M.muc, 0) +
    canh(vai[1], tay[0])
  );
}

export const DINH_NGHIA = `<svg class="kho-hinh" width="0" height="0" aria-hidden="true" focusable="false"><defs>
<linearGradient id="kl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7fafa"/><stop offset=".45" stop-color="#dde5e5"/><stop offset="1" stop-color="#b3c0c1"/></linearGradient>
<linearGradient id="tru" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a999b"/><stop offset=".35" stop-color="#f3f6f6"/><stop offset="1" stop-color="#8a999b"/></linearGradient>
<linearGradient id="truNgang" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5b3b4"/><stop offset=".3" stop-color="#f7fafa"/><stop offset="1" stop-color="#8a999b"/></linearGradient>
<linearGradient id="buong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46565a"/><stop offset="1" stop-color="#2c3839"/></linearGradient>
<linearGradient id="lua-do" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f0793a"/><stop offset="1" stop-color="#ffc760"/></linearGradient>
<linearGradient id="phuy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#276f6b"/><stop offset=".3" stop-color="#4fb0a9"/><stop offset="1" stop-color="#22615e"/></linearGradient>
</defs></svg>`;
