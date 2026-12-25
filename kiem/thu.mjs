// Bài thử riêng của Gáo. Chạy trên bản đã build: node kiem/thu.mjs [chữ để lọc tên bài]
// 1. Trái dừa đi đủ tám khâu ở ba mức chuyển động. 2. Mỗi món một link. 3. Form soạn đúng tin ở hai tiếng.
import { mo } from "./phuc-vu.mjs";
import { HANG } from "../src/hang.mjs";
import { CHU, MOC } from "../src/chu.mjs";

const loc = process.argv[2] ?? "";
const { U, trang, dong } = await mo();
let dat = 0;
const hong = [];
const xet = (dung, ten, them = "") => (dung ? dat++ : hong.push(`${ten}  ${typeof them === "string" ? them : JSON.stringify(them)}`.slice(0, 600)));
const bang = (a, b, ten) => xet(a === b, ten, `có "${a}", đợi "${b}"`);
const MAY = [1440, 900], DT = [390, 844];
const DUONG = { vi: "/", en: "/en/" };
const viec = [];
const bai = (ten, lam) => ten.includes(loc) && viec.push([ten, lam]);
const cho = (p, ms) => p.waitForTimeout(ms);
// chữ như người đọc thấy: gộp khoảng trắng, kể cả khoảng trắng không ngắt
const gon = (s) => s.replace(/[\s\u00a0]+/g, " ").trim();
const chu = async (p, s) => gon(await p.locator(s).first().innerText());

// Bộ nhớ tạm dùng chung cho cả trình duyệt, nên từng bài phải chờ nhau lúc chép và đọc
let khoa = Promise.resolve();
const chepDoc = (p, nut) => (khoa = khoa.catch(() => {}).then(async () => { await p.locator(nut).click(); await cho(p, 80); return p.evaluate(() => navigator.clipboard.readText()); }));

// Trạng thái dây chuyền lúc này: khâu đang đứng, chỗ trái dừa trên màn, hình dạng, món nào đã ra
const TRANG_THAI = () => {
  const day = document.querySelector("[data-day]"), t = day.querySelector("[data-trai]"), r = t.getBoundingClientRect(), c = day.querySelector(".cua-so").getBoundingClientRect();
  const g = day.querySelector("[data-truot]").getBoundingClientRect(), k = day.querySelector(".khau.dang");
  const chuK = k?.querySelector("[data-chu]"), rc = chuK?.getBoundingClientRect();
  return {
    khau: k ? +k.dataset.khau : -1, dang: t.querySelector(".hien")?.dataset.ten ?? "", x: r.left, y: r.top, dx: r.left - g.left, dy: r.top - g.top,
    trong: r.left >= c.left && r.left <= c.right && r.top >= Math.max(0, c.top) && r.top <= Math.min(innerHeight, c.bottom),
    hang: [...day.querySelectorAll(".khau.co-hang")].map((e) => +e.dataset.khau).filter((i) => [1, 2, 6, 8].includes(i)).join(),
    dem: day.querySelectorAll("[data-dem].co").length, ngang: day.classList.contains("ngang-chay"),
    chuRo: !!chuK && getComputedStyle(chuK).opacity === "1" && rc.left > -2 && rc.right < innerWidth + 2,
  };
};
const yen = async (p) => { // chờ phần đuổi theo tay cuộn ở mức Nhiều dừng hẳn
  await p.evaluate(async () => {
    const t = document.querySelector("[data-trai]"), nghi = () => new Promise((r) => requestAnimationFrame(r));
    for (let truoc = "", im = 0, i = 0; im < 3 && i < 240; i++) { await nghi(); im = t.style.transform === truoc ? im + 1 : 0; truoc = t.style.transform; }
  });
};

for (const muc of ["some", "full"]) for (const [w, h] of [MAY, DT]) for (const lang of muc === "full" && w === 390 ? ["en"] : ["vi"])
  bai(`dây chuyền ${muc} ${w} ${lang}`, async (ten) => {
    const p = await trang(w, h, DUONG[lang], { muc });
    const [tu, den] = await p.evaluate(() => { const r = document.querySelector("[data-day]").getBoundingClientRect(); return [scrollY + r.top - innerHeight * 0.3, scrollY + r.bottom - innerHeight * 0.7]; });
    const thay = [], N = 64;
    for (let i = 0; i <= N; i++) { await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), tu + ((den - tu) * i) / N); await yen(p); thay.push(await p.evaluate(TRANG_THAI)); }
    const ks = thay.map((t) => t.khau), rieng = ks.filter((k, i) => k !== ks[i - 1]);
    xet(thay.every((t) => t.ngang === (w > 900)), `${ten}: đúng kiểu xếp`);
    bang(rieng.join(), w > 900 ? "0,1,2,3,4,5,6,7,8,9" : "0,1,2,3,4,5,6,7,8", `${ten}: qua đủ khâu, đúng thứ tự`);
    const dangs = thay.map((t) => t.dang).filter((d, i, a) => d !== a[i - 1]);
    xet(dangs[0] === "kho" && dangs.at(-1) === "bao" && new Set(dangs).size === dangs.length && dangs.length >= 6, `${ten}: trái dừa đổi hình theo khâu, không quay lui`, dangs);
    // tính tới lúc trái dừa đi hết đường; trên điện thoại sau đó trang cuộn tiếp xuống xe
    const het = w > 900 ? thay.length : thay.findIndex((t) => t.dy === thay.at(-1).dy);
    const giua = thay.filter((t, i) => i <= het && t.khau >= 1 && t.khau <= 8);
    xet(giua.length > 40, `${ten}: đo đủ dày`, String(giua.length));
    xet(giua.every((t) => t.trong), `${ten}: trái dừa luôn ở trong khung nhìn`, giua.filter((t) => !t.trong).slice(0, 3));
    xet(giua.every((t) => t.chuRo), `${ten}: lời của khâu đang đứng đọc được`, giua.filter((t) => !t.chuRo).map((t) => t.khau));
    const hangs = thay.map((t) => t.hang).filter((d, i, a) => d !== a[i - 1]);
    bang(hangs.join(" > "), " > 1 > 1,2 > 1,2,6 > 1,2,6,8", `${ten}: món tách ra đúng khâu`);
    bang(thay.at(-1).dem, 5, `${ten}: cuối dây đủ năm món`);
    // cuộn ngược về đầu thì trở lại trái khô
    await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), tu); await yen(p);
    const ve = await p.evaluate(TRANG_THAI);
    xet(ve.dang === "kho" && ve.dem === 0, `${ten}: cuộn ngược thì về lại từ đầu`, ve);
    await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), (tu + den) / 2); await yen(p); await cho(p, 200);
    const chay = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect.getComputedTiming().iterations === Infinity).length);
    xet(muc === "full" ? chay > 0 : chay === 0, `${ten}: ${muc === "full" ? "máy tự chạy" : "buông tay thì máy đứng"}`, String(chay));
    xet(!p.loi.length, `${ten}: console sạch`, p.loi);
    await p.context().close();
  });

for (const [w, h] of [MAY, DT])
  bai(`dây chuyền off ${w}`, async (ten) => {
    const p = await trang(w, h, "/", { muc: "off" });
    const s = await p.evaluate(() => {
      const day = document.querySelector("[data-day]"), ro = (e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.opacity === "1" && c.visibility === "visible" && r.left >= -1 && r.right <= innerWidth + 1; };
      return { trai: getComputedStyle(day.querySelector("[data-trai]")).display, chay: day.className, chu: [...day.querySelectorAll("[data-chu]")].filter(ro).length, hang: [...day.querySelectorAll(".hang-ra")].filter((g) => getComputedStyle(g).opacity === "1").length, link: [...day.querySelectorAll(".nhan a")].filter(ro).length };
    });
    xet(s.trai === "none" && s.chay.trim() === "day" && s.chu === 10 && s.hang === 8 && s.link === 5, `${ten}: đứng yên mà đủ mười đoạn, đủ món`, s);
    const kieu = () => p.evaluate(() => [...document.querySelectorAll("[data-day] [style]")].map((e) => e.getAttribute("style")).join("|"));
    const a = await kieu();
    await p.evaluate(() => document.querySelector("#khau-5").scrollIntoView()); await cho(p, 250);
    bang(await kieu(), a, `${ten}: cuộn không làm gì nhúc nhích`);
    bang(await p.evaluate(() => document.getAnimations().filter((x) => x.playState === "running").length), 0, `${ten}: không có hoạt cảnh`);
    await p.context().close();
  });

bai("đổi mức giữa chừng", async (ten) => {
  const p = await trang(...MAY, "/", { muc: "some" });
  await p.evaluate(() => localStorage.removeItem("gao-chuyen-dong")); // để nút tự ghi
  for (const [muc, lop] of [["full", true], ["off", false], ["some", true]]) {
    await p.evaluate(() => scrollTo(0, 0));
    await p.locator(`[name="motion"][value="${muc}"]`).check({ force: true }); await cho(p, 200);
    const s = await p.evaluate(() => [document.documentElement.dataset.motion, document.querySelector("[data-day]").classList.contains("ngang-chay"), document.querySelector("[data-trai]").hidden, localStorage.getItem("gao-chuyen-dong")]);
    bang(s.join(), [muc, lop, !lop, muc].join(), `${ten}: bấm ${muc}`);
  }
  await p.context().close();
});

bai("bấm khâu và phím Tab", async (ten) => {
  const p = await trang(...MAY, "/", { muc: "some" });
  await p.evaluate(() => scrollTo(0, document.querySelector("[data-day]").offsetTop + 10)); await yen(p);
  for (let i = 8; i >= 1; i--) {
    await p.locator(`[data-toi="${i}"]`).click(); await yen(p);
    const s = await p.evaluate(TRANG_THAI);
    xet(s.khau === i && s.trong && (await p.evaluate(() => location.hash)) === `#khau-${i}` && (await p.locator(`[data-toi="${i}"]`).getAttribute("aria-current")) === "step", `${ten}: bấm khâu ${i}`, s);
  }
  for (const [mon, i] of [["dau-dua", 6], ["com-dua-say", 8], ["xo-dua", 1]]) {
    await p.locator(`.nhan a[href="#${mon}"]`).focus(); await yen(p); await cho(p, 60);
    const s = await p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(), c = document.querySelector(".khau.dang [data-chu]").getBoundingClientRect(); return { k: +document.querySelector(".khau.dang").dataset.khau, trong: r.left >= c.right - 1 && r.right <= innerWidth && r.top > 0 && r.bottom < innerHeight, r: [r.left, r.right] }; });
    xet(s.k === i && s.trong, `${ten}: Tab tới link ${mon} thì khâu ${i} vào khung`, s);
  }
  const cuon = await p.evaluate(() => [document.querySelector(".cua-so").scrollLeft, document.querySelector("[data-san]").scrollLeft]);
  bang(cuon.join(), "0,0", `${ten}: khung không bị phím Tab kéo lệch`);
  await p.context().close();
});

// Link riêng của từng món, mở mới tinh như người nhận link
for (const lang of ["vi", "en"]) for (const [w, h] of [MAY, DT])
  bai(`link món ${lang} ${w}`, async (ten) => {
    const p = await trang(w, h, DUONG[lang], { muc: "some" });
    await p.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: U });
    for (const m of HANG) {
      const id = m.id[lang];
      const u = await chepDoc(p, `[data-chep-link="${id}"]`);
      bang(u, `${U}${DUONG[lang]}#${id}`, `${ten}: chép link ${id}`);
      bang(await chu(p, `#${id} .bao`), CHU[lang].quy.daChep, `${ten}: báo đã chép ${id}`);
      const q = await p.context().newPage();
      await q.goto(u); await cho(q, 450);
      const s = await q.evaluate((id) => { const e = document.getElementById(id), r = e.getBoundingClientRect(), d = document.querySelector("header").getBoundingClientRect().bottom; return { lech: Math.round(r.top - d), ten: e.querySelector("h3").innerText.trim() }; }, id);
      xet(s.ten === m[lang].ten && s.lech >= -4 && s.lech <= 40, `${ten}: mở link ${id} thấy đúng món ngay dưới đầu trang`, s);
      await q.close();
    }
    // link "Ra từ khâu" dẫn ngược về dây chuyền
    for (const m of HANG) {
      await p.locator(`#${m.id[lang]} a[href="#${MOC[lang].khau}-${m.khau}"]`).click(); await cho(p, 120); await yen(p);
      const s = await p.evaluate((i) => ({ khau: +(document.querySelector(".khau.dang")?.dataset.khau ?? -1), tren: Math.round(document.querySelector(`[data-khau="${i}"] h3`).getBoundingClientRect().top), cao: innerHeight }), m.khau);
      xet((w < 900 || s.khau === m.khau) && s.tren > 0 && s.tren < s.cao * 0.6, `${ten}: link từ ${m.id[lang]} về khâu ${m.khau}`, s);
    }
    // bấm hai lần liền cùng một link khâu
    if (w > 900) {
      const a = p.locator(`#${HANG[1].id[lang]} a[href="#${MOC[lang].khau}-6"]`);
      for (const lan of [1, 2]) { await a.click(); await yen(p); bang(await p.evaluate(() => +document.querySelector(".khau.dang").dataset.khau), 6, `${ten}: bấm link khâu 6 lần ${lan}`); }
      bang(await p.evaluate(() => document.activeElement.closest("[data-khau]")?.dataset.khau), "6", `${ten}: phím Tab đi tiếp từ khâu 6`);
    }
    xet(!p.loi.length, `${ten}: console sạch`, p.loi);
    await p.context().close();
  });

// Form. Câu đợi viết tay, không lấy từ mã nguồn, để mã sai thì bài này báo.
const TIN = {
  vi: [
    // [món, loại, số gõ vào, nơi giao, dòng món, dòng giao, tiền]
    ["com", "Hạt vừa, béo nguyên", "25", 0, "• Cơm dừa sấy, hạt vừa, béo nguyên: 25 tấn (1.000 bao, 2 công ten nơ 20 feet)", "• Giao: Lấy tại xưởng", "1.950.000.000 đ"],
    ["com", "Hạt mịn, béo thấp", "0.5", 0, "• Cơm dừa sấy, hạt mịn, béo thấp: 0,5 tấn (20 bao)", "• Giao: Lấy tại xưởng", "39.000.000 đ"],
    ["cot", null, "25", 1, "25 tấn (1.250 thùng, 1 công ten nơ 40 feet lạnh)", "• Giao: Cảng Cát Lái (FOB)", "1.550.000.000 đ"],
    ["dau", null, "0,19", 0, "0,19 tấn (1 phuy)", "• Giao: Lấy tại xưởng", "31.350.000 đ"],
    ["xo", null, "20", 1, "20 tấn (200 kiện, phải chia 2 công ten nơ 40 feet cao)", "• Giao: Cảng Cát Lái (FOB)", "150.000.000 đ"],
    ["than", null, "1.200", 2, "1.200 tấn (48.000 bao, 100 công ten nơ 20 feet)", "• Giao: Cảng của người mua (CIF), Osaka", "17.400.000.000 đ"],
  ],
  en: [
    ["com", "Medium, high fat", "25", 1, "• Desiccated coconut, medium, high fat: 25 MT (1,000 bags, 2 x 20' full)", "• Term: FOB Cat Lai", "USD 75,000"],
    ["cot", null, "25", 0, "25 MT (1,250 cartons, 1 x 40' reefer full)", "• Term: EXW Ben Tre", "USD 60,000"],
    ["dau", null, "15.2", 1, "15.2 MT (80 drums, 1 x 20' full)", "• Term: FOB Cat Lai", "USD 95,760"],
    ["xo", null, "20", 1, "20 MT (200 bales, 2 x 40' HC, last one part full)", "• Term: FOB Cat Lai", "USD 5,800"],
    ["than", null, "1,200", 2, "1,200 MT (48,000 bags, 100 x 20' full)", "• Term: CIF your port, Osaka", "USD 672,000"],
  ],
};
for (const lang of ["vi", "en"]) for (const [w, h] of [MAY, DT])
  bai(`form ${lang} ${w}`, async (ten) => {
    const p = await trang(w, h, DUONG[lang], { muc: "off" }), f = CHU[lang].form;
    await p.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: U });
    const ra = []; p.on("request", (r) => ra.push(r.url()));
    const tin = () => chu(p, "[data-tin]"), loiO = (t) => p.locator(`#l-${t}`).innerText();
    for (const [mon, loai, go, noi, dongMon, dongGiao, tien] of TIN[lang]) {
      await p.selectOption('[name="mon"]', mon);
      bang(await p.locator("[data-o-loai]").isVisible(), !!HANG.find((x) => x.hinh === mon)[lang].loai, `${ten}: ô loại của ${mon}`);
      if (loai) await p.selectOption('[name="loai"]', loai);
      await p.locator(`[name="noi"][value="${noi}"]`).check({ force: true });
      await p.fill('[name="tan"]', go);
      if (noi === 2) await p.fill('[name="cang"]', "Osaka");
      const t = await tin();
      xet(t.includes(dongMon) && t.includes(dongGiao), `${ten}: tin ${mon} ${go}`, t);
      xet((await chu(p, "[data-tam]")).includes(tien), `${ten}: tiền ${mon} ${go}`, await chu(p, "[data-tam]"));
    }
    // bấm gửi khi còn trống
    await p.reload(); await cho(p, 300);
    await p.locator("[data-gui]").click();
    bang(await loiO("ten"), f.loi.ten, `${ten}: thiếu tên thì nhắc`);
    bang(await loiO("lien"), f.loi.lien, `${ten}: thiếu liên lạc thì nhắc`);
    bang(await p.evaluate(() => document.activeElement.name), "ten", `${ten}: con trỏ nhảy vào ô sai đầu tiên`);
    bang(await chu(p, "[data-xong]"), "", `${ten}: chưa đủ thì chưa báo xong`);
    // số lượng
    await p.fill('[name="tan"]', "abc"); bang(await loiO("tan"), f.loi.tan, `${ten}: chữ không phải số`);
    await p.fill('[name="tan"]', lang === "vi" ? "0,4" : "5");
    xet((await loiO("tan")).includes(lang === "vi" ? "0,5 tấn" : "12.5 MT"), `${ten}: dưới mức ít nhất thì nhắc đúng số`, await loiO("tan"));
    if (lang === "vi") {
      await p.fill('[name="tan"]', "5"); bang(await loiO("tan"), "", `${ten}: 5 tấn lấy tại xưởng thì được`);
      await p.locator('[name="noi"][value="1"]').check({ force: true });
      bang(await p.inputValue('[name="tan"]'), "12,5", `${ten}: đổi sang giao cảng thì lên một công ten nơ`);
      await p.locator('[name="noi"][value="0"]').check({ force: true });
    }
    await p.fill('[name="tan"]', lang === "vi" ? "12,5" : "12.5");
    // ngày ghé
    await p.locator('[data-tick="xem"]').click(); await cho(p, 80);
    xet(await p.locator('[name="xem"]').isChecked() && await p.locator('[name="ngay"]').isVisible(), `${ten}: nút hẹn xem xưởng bật sẵn ô ngày`);
    const ngay = (thu) => { const d = new Date(); d.setDate(d.getDate() + 7); while (d.getDay() !== thu) d.setDate(d.getDate() + 1); return d; };
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    await p.fill('[name="ngay"]', iso(ngay(6))); await p.locator("[data-gui]").click(); bang(await loiO("ngay"), f.loi.ngay, `${ten}: thứ bảy thì không nhận`);
    await p.fill('[name="ngay"]', iso(new Date())); bang(await loiO("ngay"), f.loi.ngay, `${ten}: hôm nay thì gấp quá`);
    const t4 = ngay(3); await p.fill('[name="ngay"]', iso(t4)); bang(await loiO("ngay"), "", `${ten}: thứ tư thì được`);
    await p.selectOption('[name="gio"]', { index: 1 });
    xet((await tin()).includes(lang === "vi" ? `Ghé xem xưởng: Thứ Tư, ${t4.getDate()}/${t4.getMonth() + 1}/${t4.getFullYear()}, 14 giờ` : "Plant visit: Wednesday") && (lang === "vi" || /14:00/.test(await tin())), `${ten}: tin có ngày giờ ghé`, await tin());
    await p.locator('[data-tick="mau"]').click(); xet((await tin()).includes(lang === "vi" ? "Gửi mẫu thử trước" : "send samples first"), `${ten}: nút xin mẫu vô tin`);
    // liên lạc
    await p.fill('[name="ten"]', lang === "vi" ? "Bánh kẹo Thử" : "Test Foods");
    await p.fill('[name="lien"]', lang === "vi" ? "090000" : "a@b"); bang(await loiO("lien"), f.loi.lien, `${ten}: liên lạc thiếu`);
    await p.fill('[name="lien"]', lang === "vi" ? "0900 000 000" : "buyer@example.com"); bang(await loiO("lien"), "", `${ten}: liên lạc đủ`);
    await p.locator("[data-gui]").click();
    bang(await chu(p, "[data-xong]"), f.xong, `${ten}: báo rõ bản mẫu, không gửi`);
    xet(await p.locator("[data-xong]").evaluate((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }), `${ten}: lời báo nằm trong màn`);
    const chep = await chepDoc(p, "[data-chep]");
    bang(gon(chep), await tin(), `${ten}: chép đúng tin đang thấy`);
    xet(!/\u00a0/.test(chep) && chep.split("\n").length >= 5, `${ten}: tin chép ra là chữ thường, có xuống dòng`, chep);
    bang(await chu(p, "[data-xong]"), f.daChep, `${ten}: báo đã chép tin`);
    // hỏi giá từ một món
    await p.locator('[data-chon="xo"]').click(); await cho(p, 80);
    bang(await p.inputValue('[name="mon"]'), "xo", `${ten}: "hỏi giá món này" chọn sẵn món`);
    const y = await p.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, MOC[lang].form);
    xet(y >= -5 && y < 300, `${ten}: nhảy xuống form`, String(y));
    xet(ra.every((u) => u.startsWith(U)), `${ten}: không gọi ra ngoài`, ra.filter((u) => !u.startsWith(U)));
    xet(!p.loi.length, `${ten}: console sạch`, p.loi);
    await p.context().close();
  });

bai("tắt JavaScript", async (ten) => {
  for (const lang of ["vi", "en"]) {
    const p = await trang(...DT, `${DUONG[lang]}#${HANG[4].id[lang]}`, { javaScriptEnabled: false });
    xet(await p.locator(`#${HANG[4].id[lang]} h3`).isVisible() && !(await p.locator("[data-form]").isVisible()) && (await p.locator('a[href^="tel:"]:visible').count()) > 0, `${ten} ${lang}: đọc được, gọi được, form ẩn đi`);
    xet(await p.getByText(CHU[lang].form.tatJs).isVisible(), `${ten} ${lang}: chỉ cách gọi`);
    bang(await p.locator("[data-chu] h3:visible").count(), 9, `${ten} ${lang}: đủ khâu`);
    await p.context().close();
  }
});

// Số trong bảng phải khớp nhau
bai("số liệu khớp", async (ten) => {
  for (const m of HANG) {
    xet(Math.abs(m.cong.so * m.kien - m.cong.tan * 1000) < 1, `${ten}: ${m.hinh} số kiện nhân số ký ra số tấn`);
    xet(Math.abs(m.me * 0.12 - m.ngay) < 0.11, `${ten}: ${m.hinh} ký từ 1.000 trái khớp tấn mỗi ngày`, `${m.me * 0.12} ${m.ngay}`);
    bang(m.buoc.reduce((a, b) => a + b, 0), m.giao[1], `${ten}: ${m.hinh} các chặng cộng lại ra số ngày giao`);
    xet(m.vi.bang.length === m.en.bang.length || m.hinh === "than", `${ten}: ${m.hinh} hai tiếng đủ dòng như nhau`, `${m.vi.bang.length} ${m.en.bang.length}`);
  }
});

// Ba trang một lúc, máy còn chạy việc khác
const bd = Date.now();
await Promise.all(Array.from({ length: 3 }, async () => { for (let v; (v = viec.shift()); ) await v[1](v[0]).catch((e) => hong.push(`ĐỨT GIỮA CHỪNG ${v[0]}  ${e.message.slice(0, 400)}`)); }));
await dong();
for (const h of hong) console.log("HỎNG  " + h);
console.log(`${dat} đạt, ${hong.length} hỏng, ${Math.round((Date.now() - bd) / 1000)} giây`);
process.exitCode = hong.length ? 1 : 0;
