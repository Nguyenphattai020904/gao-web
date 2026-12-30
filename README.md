# Gáo, xưởng chế biến dừa

**Xem demo: https://xuongdua.nguyenphattai.id.vn**

[![Gáo, xưởng chế biến dừa](public/chia-se.jpg)](https://xuongdua.nguyenphattai.id.vn)

Trái dừa đi qua tám khâu máy theo tay cuộn, có form báo giá, tiếng Việt và tiếng Anh.

- **Công nghệ:** Astro, CSS thuần, JavaScript, SVG, Cloudflare Workers
- **Người làm:** Nguyễn Phát Tài, https://nguyenphattai.id.vn
- **Bản mẫu:** thương hiệu, giá và thông tin cửa hàng là giả định, không bán hàng thật
- **Bản quyền:** mã để xem và tham khảo. Muốn dùng lại thì hỏi tôi trước. Phông, ảnh, mẫu 3D của người khác theo giấy phép riêng của họ

**Dùng agent (Claude Code, Codex…) để sửa web này:** mở thư mục này rồi giao việc. Claude Code tự đọc `CLAUDE.md`; agent khác thì bảo nó "đọc README.md và AGENTS.md rồi làm".

---

Trang mẫu do Nguyễn Phát Tài làm. Thương hiệu, giá, quy cách, năng suất, số điện thoại và địa chỉ đều là giả định.
Tiếng Việt ở `/`, tiếng Anh viết cho người mua nước ngoài ở `/en/`.

## Chạy

```
npm install
npm run dev       # xem lúc đang sửa
npm run build     # ra thư mục dist/
npm run preview   # xem bản đã build
```

## Thiết kế theo ý nào

- **Khách của trang:** nhân viên thu mua trong và ngoài nước. Họ cần quy cách, mức mua ít nhất, năng suất, đóng gói, ngày giao, xin mẫu.
- **Điểm nhấn:** cuộn trang thì một trái dừa đi dọc tám khâu máy, khâu nào tách ra phần gì thì phần đó thành món bán.
- **Nhìn:** chỗ sản xuất thật: nền trắng lạnh, nâu gáo dừa, vàng chanh của vạch sơn trong xưởng, chữ khuôn đục lỗ như in trên thùng hàng. Chữ Saira Stencil One và Barlow.
- **Giữ nguyên khi sửa:** bảng quy cách nằm ngay màn đầu. Mỗi món một link riêng. Hai tiếng phải đủ ý như nhau.

## Sửa ở đâu

| Muốn sửa | Mở file |
| --- | --- |
| Giá, mức mua ít nhất, số ngày giao, quy cách, số bao một công ten nơ | `src/hang.mjs` |
| Mọi câu chữ khác, cả hai tiếng | `src/chu.mjs` |
| Số điện thoại, email | `XUONG` ở đầu `src/hang.mjs`, và hai câu `tatJs` trong `src/chu.mjs` |
| Hình tám khâu máy | `src/ve/khau.mjs` |
| Hình đầu dây, xe tải | `src/ve/dau-cuoi.mjs` |
| Hình bao, thùng, phuy, công ten nơ | `src/ve/bao-bi.mjs` |
| Màu | đầu `src/styles.css` và `MAU` trong `src/ve/dung-cu.mjs` |
| Cách trái dừa đi theo tay cuộn | `src/scripts/day-chuyen.js` |
| Cách soạn tin báo giá | `src/scripts/bao-gia.js` |

Đổi tựa hoặc hình thì chạy `node cong-cu/chia-se.mjs` để làm lại hai hình hiện ra khi dán link.

Mỗi món có link riêng, ví dụ `/#than-gao` và `/en/#shell-charcoal`. Đổi `id` trong `src/hang.mjs` là link cũ hỏng.

## Kiểm

```
npm run build
node kiem/thu.mjs                                      # bài thử riêng, chừng 40 giây
node kiem/thu.mjs form                                 # chỉ chạy bài có chữ "form" trong tên
node kiem/chung.mjs /en/        # bộ kiểm chung
node kiem/chup-day.mjs some 1440 900 / 0,3,6           # chụp dây chuyền ở vài khâu
node kiem/chup-trang.mjs off                           # chụp cả trang, hai tiếng, hai cỡ màn
```

Git Bash đổi `/en/` thành đường dẫn Windows. Gõ thêm `MSYS_NO_PATHCONV=1` ở đầu lệnh, hoặc chạy bằng PowerShell.
Cần Google Chrome cài sẵn trên máy. `npm run kiem` chạy hết các bài kiểm.

## Số liệu lấy từ đâu

Giá, năng suất, mức mua ít nhất và số ngày giao là tự đặt cho hợp lý. Thứ tự khâu và mốc quy cách dựa theo các nguồn dưới đây.

Đã mở ra đọc:

- Tetra Pak, Coconut Handbook, chương Coconut food production: <https://coconuthandbook.tetrapak.com/chapter/coconut-food-production>. Thứ tự khâu, hấp 80 °C trong 5 phút, độ ẩm sau sấy, ép trục vít, tách dầu, cơm dừa béo thấp làm từ bã ép. Chương này cũng dẫn lại Codex 177 và Codex 240.
- CBI, Entering the European market for desiccated coconut: <https://www.cbi.eu/node/7818>. Ba cỡ hạt, độ ẩm 3%, bao 25 kg, 500 bao một công ten nơ 20 feet, hạn dùng, mã HS 0801.11, mức sulfite.
- SPC, sổ tay làm dầu dừa tinh khiết của D. Bawalan: <https://www.service-public.pf/dag/wp-content/uploads/sites/28/2021/08/Processing-Manual-for-Virgin-Coconut-Oil.pdf>. Đập gáo, gọt vỏ lụa, nhiệt độ sấy.
- scp.gov.vn, dây chuyền sấy cơm dừa tầng sôi: <https://scp.gov.vn/tin-tuc/t225/xuat-khau-day-chuyen-say-com-dua-theo-cong-nghe-tang-soi.html>. Nghiền, hấp, sấy tầng sôi ba vùng, dưới 3% ẩm, sàng.
- Lương Quới, sản xuất sạch hơn: <https://www.luongquoi.vn/cong-ty-tnhh-mtv-che-bien-dua-luong-quoi-tien-phong-ap-dung-mo-hinh-san-xuat-sach-hon>. Lò hơi đốt gáo.
- Wikipedia, Coir và Coconut milk: <https://en.wikipedia.org/wiki/Coir>, <https://en.wikipedia.org/wiki/Coconut_milk>.

Chỉ thấy qua kết quả tìm kiếm, chưa mở được bản gốc. Làm cho khách thật thì phải tra lại:

- Mốc than gáo và dầu dừa của APCC.
- Tỉ lệ vỏ, cơm, gáo, nước trong một trái (35, 28, 12, 25%): bảng 9-10 trong tài liệu Tropical Palms của FAO, ghi nguồn Cơ quan Dừa Philippines 1979.
- Quy định chở than bằng đường biển từ 1/1/2026: UN 1361, loại 4.2, để nguội 14 ngày, dưới 40 °C.
- Trọng lượng kiện xơ và số kiện một công ten nơ 40 feet cao.

Chưa xác nhận được: mã HS của nước cốt dừa, nên trang ghi "chốt theo tờ khai từng lô". Mã 4402.20 của than gáo cũng chưa đọc được câu chữ gốc.

## Phông chữ

Saira Stencil One, Barlow, Barlow Condensed. Cả ba theo giấy phép OFL, kèm trong `src/fonts/`.
