// Chụp dây chuyền ở từng khâu: node kiem/chup-day.mjs [mức] [rộng] [cao] [đường] [khâu,khâu]
import fs from "node:fs";
import { mo } from "./phuc-vu.mjs";
const [muc = "some", w = "1440", h = "900", duong = "/", chon = "0,1,2,3,4,5,6,7,8,9"] = process.argv.slice(2);
const ra = import.meta.dirname + "/hinh/";
fs.mkdirSync(ra, { recursive: true });
const { trang, dong } = await mo();
const p = await trang(+w, +h, duong, { muc });
for (const i of chon.split(",").map(Number)) {
  await p.evaluate(([i, h]) => {
    const day = document.querySelector("[data-day]"), r = day.getBoundingClientRect();
    if (day.classList.contains("ngang-chay")) scrollTo(0, scrollY + r.top - 60 + (i === 0 ? 0 : i === 9 ? 1 : 0.05 + ((10 + (i - 1) * 71 + 48) / 578) * 0.88) * (r.height - (h - 60)));
    else { const e = day.querySelector(`[data-khau="${i}"]`).getBoundingClientRect(); scrollTo(0, scrollY + e.top - 60); }
  }, [i, +h]);
  await p.waitForTimeout(muc === "full" ? 1500 : 250);
  await p.screenshot({ path: `${ra}day-${muc}-${w}-${i}.png` });
}
console.log(p.loi.join("\n") || "console sạch");
await dong();
