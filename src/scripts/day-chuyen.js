// Trái dừa đi theo tay cuộn. Mức Tắt và khi không có JavaScript thì mọi thứ đứng yên, đủ hình đủ chữ.
// Máy tính: khung dính lại, dây chuyền trượt ngang. Màn hẹp: trang cuộn bình thường, trái dừa rơi dọc.
const goc = document.documentElement;
const day = document.querySelector("[data-day]");
const san = day.querySelector("[data-san]");
const truot = day.querySelector("[data-truot]");
const trai = day.querySelector("[data-trai]");
const lan = Object.fromEntries([...trai.children].map((s) => [s.dataset.ten, s]));
const khau = [...day.querySelectorAll("[data-khau]")].map((el) => ({
  el,
  i: +el.dataset.khau,
  chu: el.querySelector("[data-chu]"),
  hinh: el.querySelector(".hinh"),
  loi: el.querySelector(".sau > .loi"),
  doi: +(el.dataset.doi ?? 2),
  doi2: +(el.dataset.doi2 ?? 2),
  dang: (el.dataset.dang ?? "kho").split(" "),
  nhanh: [...el.querySelectorAll(".nhanh")].map((g) => ({ loi: g.querySelector(".loi"), manh: [...g.querySelectorAll(".manh")], tre: +g.dataset.tre })),
}));
const dem = [...day.querySelectorAll("[data-dem]")].map((el) => ({ el, i: +el.dataset.dem }));
const ray = [...day.querySelectorAll("[data-toi]")];
const nam = matchMedia("(min-width: 900px) and (min-height: 540px)");
const CHO = 0.05, CUOI = 0.93; // phần đầu để đọc lời dẫn, phần cuối để xe hiện ra
const soMau = (k) => (k.i ? 70 : 10);

let mau = [], bangKhau = [], ngang = false, chay = false, hien = -1, dangTruoc = "", W = 0, dai = 0, tam = 0, nua = 0, co = 1;
let toi = 0, luc = 0, hen = 0;

const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

function do_() {
  // màn rộng mà lùn quá thì cũng xếp thành lưới đứng yên
  chay = goc.dataset.motion !== "off" && (nam.matches || innerWidth < 900);
  ngang = chay && nam.matches;
  day.classList.toggle("ngang-chay", ngang);
  day.classList.toggle("chay", chay);
  trai.hidden = !chay;
  hien = -1;
  if (!chay) {
    truot.style.transform = "";
    for (const k of khau) {
      k.chu.style.transform = "";
      k.el.classList.remove("dang", "co-hang");
      k.el.style.removeProperty("--p");
    }
    for (const a of ray) a.removeAttribute("aria-current");
    return;
  }
  const g = truot.getBoundingClientRect();
  mau = [];
  bangKhau = [];
  for (const k of khau) {
    if (!k.loi) continue;
    const r = k.hinh.getBoundingClientRect(), s = r.height / 600, lat = !ngang && k.el.classList.contains("le");
    k.loi.setAttribute("d", ngang ? k.loi.dataset.ngang : k.loi.dataset.doc);
    const L = k.loi.getTotalLength(), dau = mau.length, N = soMau(k);
    for (let j = 0; j <= N; j++) {
      const q = k.loi.getPointAtLength((L * j) / N);
      mau.push({ k, f: j / N, x: r.left - g.left + (lat ? 440 - q.x : q.x) * s, y: r.top - g.top + q.y * s });
    }
    bangKhau.push({ k, dau, cuoi: mau.length - 1 });
    k.trai = r.left - g.left;
    co = s;
    for (const b of k.nhanh) b.dai = b.loi.getTotalLength();
  }
  const cuoi = khau.at(-1);
  cuoi.trai = cuoi.hinh.getBoundingClientRect().left - g.left;
  trai.style.setProperty("--co", co);
  W = truot.parentElement.clientWidth;
  dai = truot.scrollWidth;
  tam = khau[0].trai; // bề ngang tấm chữ bên trái
  nua = tam + (W - tam) * 0.44;
  tinh(true);
}

// Vị trí trong bảng mẫu, có phần lẻ
function lay(v) {
  const a = Math.floor(v), t = v - a, m = mau[a], n = mau[Math.min(a + 1, mau.length - 1)];
  return { k: m.k, f: m.f + (n.k === m.k ? (n.f - m.f) * t : 0), x: m.x + (n.x - m.x) * t, y: m.y + (n.y - m.y) * t };
}

function tinh(ngay) {
  if (!chay) return;
  const r = day.getBoundingClientRect();
  if (ngang) {
    toi = kep((dinh() - r.top) / (r.height - san.offsetHeight));
  } else {
    // trái dừa giữ ở khoảng giữa màn; trong từng khâu thì chia theo quãng đường
    const y = innerHeight * 0.5 - truot.getBoundingClientRect().top;
    let v = 0;
    for (const b of bangKhau) {
      const y1 = mau[b.dau].y, y2 = b.cuoi + 1 < mau.length ? mau[b.cuoi + 1].y : mau[b.cuoi].y + 10;
      if (y >= y1) v = b.dau + kep((y - y1) / (y2 - y1)) * (b.cuoi + 1 - b.dau);
    }
    toi = kep(v, 0, mau.length - 1);
  }
  if (ngay || goc.dataset.motion !== "full") luc = toi;
  hen ||= requestAnimationFrame(ve);
}
const dinh = () => parseFloat(getComputedStyle(san).top) || 0;

function ve() {
  hen = 0;
  if (!chay) return;
  if (luc !== toi) {
    luc += (toi - luc) * 0.2;
    if (Math.abs(toi - luc) < (ngang ? 0.0002 : 0.05)) luc = toi;
    else hen = requestAnimationFrame(ve);
  }
  const v = ngang ? kep((luc - CHO) / (CUOI - CHO)) * (mau.length - 1) : luc;
  const m = lay(v);
  const so = ngang && luc >= (1 + CUOI) / 2 ? 9 : m.k.i;
  if (ngang) {
    let x = kep(nua - m.x, W - dai, 0);
    if (luc > CUOI) x += (W - dai - x) * kep((luc - CUOI) / (1 - CUOI));
    truot.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    const k = khau[so];
    k.chu.style.transform = `translate3d(${(-x - k.trai).toFixed(1)}px,0,0)`;
  }
  trai.style.transform = `translate3d(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px,0)`;
  const { k, f } = m, ten = f < k.doi ? k.dang[0] : f < k.doi2 ? k.dang[1] : k.dang[2] ?? k.dang[1];
  if (ten !== dangTruoc) {
    for (const [t, s] of Object.entries(lan)) s.classList.toggle("hien", t === ten);
    dangTruoc = ten;
  }
  const tron = ten === "gao" || ten === "nau" || ten === "trang";
  lan[ten].firstElementChild.setAttribute("transform", tron ? `rotate(${((((m.x + m.y) / co / 19) * 57.3) % 360).toFixed(1)})` : "");
  k.el.style.setProperty("--p", f.toFixed(4));

  // phần tách ra chạy theo ống xuống dưới sàn
  for (const { k: q } of bangKhau) {
    if (Math.abs(q.i - k.i) > 1 && q.ve === k.i) continue;
    q.ve = k.i;
    const p = q.i < k.i ? 1.2 : q.i > k.i ? 0 : kep((f - Math.min(q.doi, 0.6)) / (0.98 - Math.min(q.doi, 0.6)), 0, 1.2);
    for (const b of q.nhanh)
      b.manh.forEach((el, j) => {
        const t = p * 1.5 - b.tre - j * 0.12, thay = t > 0 && t < 1;
        el.classList.toggle("bay", thay);
        if (thay) { const d = b.loi.getPointAtLength(b.dai * t); el.setAttribute("transform", `translate(${d.x.toFixed(1)} ${d.y.toFixed(1)}) rotate(${(t * 300 + j * 70).toFixed(0) % 360})`); }
      });
    q.el.classList.toggle("co-hang", p > 0.66);
  }
  for (const d of dem) d.el.classList.toggle("co", khau[d.i].el.classList.contains("co-hang"));
  if (so === hien) return;
  hien = so;
  for (const q of khau) q.el.classList.toggle("dang", q.i === so);
  for (const a of ray) {
    a.classList.toggle("qua", +a.dataset.toi < so);
    if (+a.dataset.toi === so) a.setAttribute("aria-current", "step");
    else a.removeAttribute("aria-current");
  }
}

// Tới thẳng một khâu: cuộn trang tới chỗ trái dừa nằm giữa khâu đó
export function toiKhau(i, em = true) {
  const r = day.getBoundingClientRect(), muot = em && goc.dataset.motion === "full" ? "smooth" : "auto";
  if (!ngang) return khau[i].el.scrollIntoView({ behavior: muot, block: "start" });
  const b = bangKhau[Math.min(i, 8)];
  const v = i === 0 ? 0 : i === 9 ? 1 : CHO + ((b.dau + (b.cuoi - b.dau) * 0.5) / (mau.length - 1)) * (CUOI - CHO);
  scrollTo({ top: scrollY + r.top - dinh() + v * (r.height - san.offsetHeight), behavior: muot });
}
// Link nào trỏ tới một khâu cũng đi qua đây, kể cả link ở phần quy cách. Để trình duyệt tự cuộn thì sai chỗ, vì khâu nằm ngang.
let tuDua = false;
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]'), li = ngang && a && document.getElementById(a.hash.slice(1));
  if (!li || !li.matches("[data-khau]") || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  toiKhau(+li.dataset.khau);
  if (a.matches("[data-toi]")) return history.replaceState(null, "", a.hash);
  history.pushState(null, "", a.hash);
  // phím Tab đi tiếp từ khâu này, không quay lại chỗ vừa bấm
  const ten = li.querySelector("h3");
  ten.tabIndex = -1;
  tuDua = true;
  ten.focus({ preventScroll: true });
  tuDua = false;
});
// Đi bằng phím Tab vào một khâu đang nằm ngoài khung thì kéo khâu đó vào
day.addEventListener("focusin", (e) => {
  const li = e.target.closest("[data-khau]");
  if (tuDua || !ngang || !li || +li.dataset.khau === hien) return;
  toiKhau(+li.dataset.khau, false);
});
const theoLink = () => {
  const li = ngang && location.hash && document.getElementById(location.hash.slice(1));
  if (li && li.matches?.("[data-khau]")) toiKhau(+li.dataset.khau, false);
};

// Máy chỉ chạy khi khâu đó đang ở trong khung nhìn
const mat = new IntersectionObserver((es) => { for (const e of es) e.target.classList.toggle("trong", e.isIntersecting); });
for (const k of khau) mat.observe(k.el);
addEventListener("scroll", () => tinh(), { passive: true });
addEventListener("motion", do_);
addEventListener("hashchange", theoLink);
let henDo = 0;
new ResizeObserver(() => { cancelAnimationFrame(henDo); henDo = requestAnimationFrame(do_); }).observe(truot.firstElementChild);
addEventListener("resize", () => { cancelAnimationFrame(henDo); henDo = requestAnimationFrame(do_); });
document.fonts?.ready.then(do_);
do_();
theoLink();
