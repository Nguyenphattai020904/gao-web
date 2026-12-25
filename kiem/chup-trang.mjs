// Chụp cả trang: node kiem/chup-trang.mjs [mức]. Mức off thì dây chuyền xếp lưới nên thấy hết trong một hình.
import fs from "node:fs";
import { mo } from "./phuc-vu.mjs";
const muc = process.argv[2] ?? "off", ra = import.meta.dirname + "/hinh/";
fs.mkdirSync(ra, { recursive: true });
const { trang, dong } = await mo();
await Promise.all([["/", "vi"], ["/en/", "en"]].map(async ([u, t]) => {
  for (const w of [390, 1440]) {
    const p = await trang(w, w === 390 ? 800 : 900, u, { muc });
    await p.screenshot({ path: `${ra}${t}-${w}-${muc}-dau.png` });
    // Chrome chỉ chụp được 16.384 px một lần nên cắt thành từng khúc
    const cao = await p.evaluate(() => document.documentElement.scrollHeight), k = w === 390 ? 1500 : 1300;
    for (const f of fs.readdirSync(ra)) if (f.startsWith(`${t}-${w}-${muc}-khuc`)) fs.unlinkSync(ra + f);
    for (let y = 0, i = 0; y < cao; y += k, i++) await p.screenshot({ path: `${ra}${t}-${w}-${muc}-khuc${String(i).padStart(2, "0")}.png`, fullPage: true, clip: { x: 0, y, width: w, height: Math.min(k, cao - y) } });
    if (p.loi.length) console.log(u, w, p.loi);
    await p.context().close();
  }
}));
await dong();
