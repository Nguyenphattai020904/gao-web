// Form báo giá, chép link từng món. Bản mẫu: không gửi gì đi đâu.
import { CHU } from "../chu.mjs";
import { HANG, congTenNo, dinh, so, tinhLo } from "../hang.mjs";
const lang = document.documentElement.lang, vi = lang === "vi";
const f = CHU[lang].form, q = CHU[lang].quy;
const form = document.querySelector("[data-form]"), e = form.elements;
const $ = (s) => document.querySelector(s);
const xong = $("[data-xong]");

// "12,5" hay "12.5" đều hiểu; "1.200" tiếng Việt và "1,200" tiếng Anh là một ngàn hai
export function docSo(chu) {
  const s = chu.trim().replace(/\s/g, "");
  if (!/^\d+([.,]\d+)*$/.test(s)) return NaN;
  const nghin = vi ? /^\d{1,3}(\.\d{3})+(,\d+)?$/ : /^\d{1,3}(,\d{3})+(\.\d+)?$/;
  if (nghin.test(s)) return parseFloat(vi ? s.replaceAll(".", "").replace(",", ".") : s.replaceAll(",", ""));
  return /^\d+([.,]\d+)?$/.test(s) ? parseFloat(s.replace(",", ".")) : NaN;
}
const mon = () => HANG.find((h) => h.hinh === e.mon.value);
const xuat = () => !vi || +e.noi.value > 0;
const itNhat = (h) => (xuat() ? h.cong.tan : h.itNhat);
const tan = (n) => (vi ? `${so(n, lang, 2)} tấn` : `${so(n, lang, 2)} MT`);
const ngayChu = () => {
  const d = new Date(e.ngay.value + "T00:00");
  return isNaN(d) ? "" : d.toLocaleDateString(vi ? "vi-VN" : "en-GB", { weekday: "long", day: "numeric", month: vi ? "numeric" : "long", year: "numeric" });
};

function lo(h, t) {
  const l = tinhLo(h, t), n = l.cong, tron = Math.abs(n - Math.round(n)) < 0.001;
  const kien = `${so(l.kien, lang)} ${!vi && l.kien === 1 ? h[lang].dvKien.replace(/s$/, "") : h[lang].dvKien}`;
  if (n < 0.999) return kien;
  const c = tron ? Math.round(n) : Math.ceil(n), co = congTenNo(h, lang);
  return vi ? `${kien}, ${tron ? "" : "phải chia "}${c} công ten nơ ${co}` : `${kien}, ${c} x ${co}${tron ? " full" : ", last one part full"}`;
}

function soan() {
  const h = mon(), t = docSo(e.tan.value), noi = +e.noi.value, dong = [];
  dong.push(vi ? "Chào xưởng Gáo, cho mình xin báo giá:" : "Hello Gáo, please quote:");
  const loai = h[lang].loai ? `, ${e.loai.value.charAt(0).toLowerCase() + e.loai.value.slice(1)}` : "";
  dong.push(`• ${h[lang].ten}${loai}: ${t > 0 ? `${tan(t)} (${lo(h, t)})` : "…"}`);
  dong.push(`• ${vi ? "Giao" : "Term"}: ${f.noiDs[noi]}${noi === 2 && e.cang.value.trim() ? ", " + e.cang.value.trim() : ""}`);
  if (e.mau.checked) dong.push(`• ${vi ? "Gửi mẫu thử trước" : "Please send samples first"}`);
  if (e.xem.checked) dong.push(`• ${vi ? "Ghé xem xưởng" : "Plant visit"}: ${ngayChu() ? `${ngayChu()}, ${e.gio.value}` : "…"}`);
  const ten = e.ten.value.trim(), lien = e.lien.value.trim();
  if (ten || lien) dong.push([ten, lien].filter(Boolean).join(", "));
  return dong.join("\n");
}

function ve() {
  const h = mon(), t = docSo(e.tan.value), l = t > 0 && tinhLo(h, t);
  $("[data-tin]").textContent = dinh(soan());
  $("[data-tam]").textContent = !l ? "" : vi ? `Tạm tính theo giá từ: ${so(l.tienViet, lang, 0)} đ, giá tại xưởng, chưa thuế.` : `Indicative, at our "from" price FOB: USD ${so(l.tienUsd, lang, 0)}.`;
  $("[data-cang]").hidden = e.noi.value !== "2";
  for (const o of form.querySelectorAll("[data-ngay]")) o.hidden = !e.xem.checked;
  xong.textContent = "";
}
function doiMon(ghiTan) {
  const h = mon(), ds = h[lang].loai;
  $("[data-o-loai]").hidden = !ds;
  e.loai.replaceChildren(...(ds ?? []).map((x) => new Option(x)));
  if (ghiTan) e.tan.value = so(xuat() ? h.cong.tan : Math.max(h.itNhat, h.hinh === "dau" ? 0.19 : 1), lang, 2);
}

const loi = {
  tan() {
    const h = mon(), t = docSo(e.tan.value);
    if (!(t > 0)) return f.loi.tan;
    return t + 1e-9 < itNhat(h) ? f.loi.itTan(xuat() && vi ? `${tan(itNhat(h))} khi giao ra cảng` : tan(itNhat(h))) : "";
  },
  ngay() {
    if (!e.xem.checked) return "";
    const d = new Date(e.ngay.value + "T00:00");
    return isNaN(d) || e.ngay.value < e.ngay.min || [0, 6].includes(d.getDay()) ? f.loi.ngay : "";
  },
  ten: () => (e.ten.value.trim().length > 1 ? "" : f.loi.ten),
  lien: () => ((vi ? /^(0|\+?84)\d{9}$/.test(e.lien.value.replace(/[\s.]/g, "")) : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.lien.value.trim())) ? "" : f.loi.lien),
};
function xet(ten) {
  const cau = loi[ten]();
  $(`#l-${ten}`).textContent = cau;
  if (cau) e[ten].setAttribute("aria-invalid", "true");
  else e[ten].removeAttribute("aria-invalid");
  return !cau;
}
const daSai = new Set();
form.addEventListener("input", (x) => {
  if (x.target === e.mon) doiMon(true);
  if (x.target.name === "noi" && xuat() && docSo(e.tan.value) < itNhat(mon())) e.tan.value = so(mon().cong.tan, lang, 2);
  ve();
  for (const t of daSai) xet(t);
});
form.addEventListener("focusout", (x) => {
  if (!loi[x.target.name] || !x.target.value) return;
  daSai.add(x.target.name);
  xet(x.target.name);
});
form.addEventListener("submit", (x) => { x.preventDefault(); gui(); });
function gui() {
  const sai = Object.keys(loi).filter((t) => (daSai.add(t), !xet(t)));
  if (sai.length) return e[["tan", "ngay", "ten", "lien"].find((t) => sai.includes(t))].focus();
  xong.textContent = f.xong;
}
$("[data-gui]").addEventListener("click", gui);

async function chep(chu) {
  try { await navigator.clipboard.writeText(chu); return true; } catch {}
  const o = Object.assign(document.createElement("textarea"), { value: chu });
  document.body.append(o);
  o.select();
  const duoc = document.execCommand("copy");
  o.remove();
  return duoc;
}
$("[data-chep]").addEventListener("click", async () => { if (await chep(soan())) xong.textContent = f.daChep; });

// Nút ở các phần trên đưa món hoặc lựa chọn xuống form
document.addEventListener("click", async (x) => {
  const chon = x.target.closest("[data-chon]"), tick = x.target.closest("[data-tick]"), link = x.target.closest("[data-chep-link]");
  if (chon) { e.mon.value = chon.dataset.chon; doiMon(true); ve(); }
  if (tick) { e[tick.dataset.tick].checked = true; ve(); }
  if (link) {
    const u = new URL("#" + link.dataset.chepLink, location.href).href;
    const bao = link.parentElement.querySelector(".bao");
    bao.textContent = (await chep(u)) ? q.daChep : u;
    setTimeout(() => (bao.textContent = ""), 6000);
  }
});

// Danh sách món bên trái sáng theo món đang đọc
const muc = [...document.querySelectorAll("[data-muc]")];
const mat = new IntersectionObserver((es) => {
  for (const x of es) if (x.isIntersecting) for (const a of muc) a.hash === "#" + x.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
}, { rootMargin: "-30% 0px -60% 0px" });
for (const m of document.querySelectorAll("[data-mon]")) mat.observe(m);

// Ngày ghé sớm nhất: mốt, theo giờ máy
const mot = new Date();
mot.setDate(mot.getDate() + 2);
e.ngay.min = `${mot.getFullYear()}-${String(mot.getMonth() + 1).padStart(2, "0")}-${String(mot.getDate()).padStart(2, "0")}`;
doiMon(false);
ve();
