// NĂM MÓN HÀNG VÀ MỌI CON SỐ. Sửa giá, quy cách, số lượng ở đây, cả hai tiếng đổi theo.
// Tất cả là số giả định cho bản mẫu. Mốc quy cách dựa theo Codex, APCC, CBI (xem README.md).
export const XUONG = {
  sdt: "0900000428",
  sdtChu: "0900 000 428",
  sdtQuocTe: "+84 900 000 428",
  email: "banhang@gao.example",
  traiMoiNgay: 120_000,
};

// me: kg làm ra từ 1.000 trái. ngay: tấn mỗi ngày. giao: [bán trong nước, xuất khẩu], số ngày từ lúc đặt cọc.
// cong: loại công ten nơ hay dùng, số kiện, số tấn. kien: kg một bao / thùng / phuy / kiện.
export const HANG = [
  {
    id: { vi: "com-dua-say", en: "desiccated-coconut" }, khau: 8, hinh: "com",
    me: 98, ngay: 11.7, kien: 25, gia: 78_000, usd: 3000, itNhat: 0.5, giao: [5, 14], cong: { loai: "20", so: 500, tan: 12.5 },
    buoc: [8, 4, 2],
    vi: {
      ten: "Cơm dừa sấy", ngan: "Cơm dừa sấy", itNhat: "500 kg", dvKien: "bao",
      loai: ["Hạt mịn, béo nguyên", "Hạt siêu mịn, béo nguyên", "Hạt vừa, béo nguyên", "Hạt mịn, béo thấp"],
      loi: "Cơm dừa trắng, gọt sạch vỏ lụa, sấy khô rồi sàng ra ba cỡ hạt. Làm nhân bánh, kẹo, rắc mặt, trộn ngũ cốc.",
      bang: [
        ["Cỡ hạt", "Siêu mịn dưới 0,85 mm. Mịn 0,85 đến 1,4 mm. Vừa 1,4 đến 2,8 mm"],
        ["Độ ẩm", "Tối đa 3%"],
        ["Chất béo", "Béo nguyên: từ 60%. Béo thấp: 40 đến 50%"],
        ["Axit béo tự do", "Tối đa 0,3% (tính theo axit lauric)"],
        ["Sulfite", "Không dùng. Cần giữ trắng lâu thì đặt riêng, dưới 50 mg/kg"],
        ["Vi sinh", "Không có Salmonella trong 25 g, thử từng lô"],
        ["Đóng gói", "Bao giấy ba lớp lót PE, 25 kg, may miệng"],
        ["Công ten nơ", "20 feet: 500 bao, 12,5 tấn. 40 feet: 1.000 bao, 25 tấn"],
        ["Để được", "9 tháng, có sulfite thì 12 tháng. Chỗ khô, dưới 26 °C"],
        ["Mã HS", "0801.11"],
      ],
      kho: ["42 cm", "64 cm"],
    },
    en: {
      ten: "Desiccated coconut", ngan: "Desiccated coconut", itNhat: "1 x 20' FCL", dvKien: "bags",
      loai: ["Fine, high fat", "Extra fine, high fat", "Medium, high fat", "Fine, low fat"],
      loi: "White kernel, fully pared, dried and screened into three cuts. For bakery fillings, confectionery, toppings and cereal mixes.",
      bang: [
        ["Cut", "Extra fine under 0.85 mm. Fine 0.85 to 1.4 mm. Medium 1.4 to 2.8 mm"],
        ["Moisture", "3% max"],
        ["Fat", "High fat: 60% min. Low fat: 40 to 50%"],
        ["Free fatty acid", "0.3% max, as lauric acid"],
        ["Sulphite", "None added. On request, under 50 mg/kg SO2"],
        ["Microbiology", "Salmonella absent in 25 g, tested per lot"],
        ["Packing", "25 kg net, 3-ply kraft paper bag with PE liner, stitched"],
        ["Loading", "20' FCL: 500 bags, 12.5 MT. 40' FCL: 1,000 bags, 25 MT"],
        ["Shelf life", "9 months, or 12 months with sulphite. Keep dry, below 26 °C"],
        ["HS code", "0801.11"],
      ],
      kho: ["42 cm", "64 cm"],
    },
  },
  {
    id: { vi: "nuoc-cot-dua", en: "coconut-milk" }, khau: 6, hinh: "cot",
    me: 38, ngay: 4.6, kien: 20, gia: 62_000, usd: 2400, itNhat: 0.5, giao: [5, 12], cong: { loai: "40 lạnh", so: 1250, tan: 25 },
    buoc: [6, 4, 2],
    vi: {
      ten: "Nước cốt dừa đông lạnh", ngan: "Nước cốt dừa", itNhat: "500 kg", dvKien: "thùng",
      loai: ["Béo 22 đến 24%", "Béo 17 đến 19%"],
      loi: "Ép từ cơm dừa tươi trong ngày, thanh trùng rồi cấp đông. Không pha thêm nước, bột hay chất làm trắng.",
      bang: [
        ["Chất béo", "17 đến 19%, hoặc 22 đến 24%"],
        ["Độ pH", "Từ 5,9 trở lên"],
        ["Phụ gia", "Không"],
        ["Vi sinh", "Không có Salmonella trong 25 g, thử từng lô"],
        ["Đóng gói", "Thùng giấy 20 kg, trong có 10 túi 2 kg"],
        ["Công ten nơ", "40 feet lạnh: 1.250 thùng, 25 tấn"],
        ["Để được", "18 tháng ở âm 18 °C. Rã đông rồi thì dùng trong 2 ngày, giữ lạnh"],
        ["Mã HS", "Chốt theo tờ khai từng lô, tùy nước nhập"],
      ],
      kho: ["40 cm", "26 cm"],
    },
    en: {
      ten: "Frozen coconut milk", ngan: "Coconut milk", itNhat: "1 x 40' reefer", dvKien: "cartons",
      loai: ["22 to 24% fat", "17 to 19% fat"],
      loi: "Pressed from kernel opened the same day, pasteurised and frozen. No added water, starch or whitener.",
      bang: [
        ["Fat", "17 to 19%, or 22 to 24%"],
        ["pH", "5.9 min"],
        ["Additives", "None"],
        ["Microbiology", "Salmonella absent in 25 g, tested per lot"],
        ["Packing", "20 kg carton, 10 pouches of 2 kg"],
        ["Loading", "40' reefer: 1,250 cartons, 25 MT"],
        ["Shelf life", "18 months at minus 18 °C. Once thawed, keep chilled and use within 2 days"],
        ["HS code", "Confirmed per shipment, it varies by country"],
      ],
      kho: ["40 cm", "26 cm"],
    },
  },
  {
    id: { vi: "dau-dua", en: "virgin-coconut-oil" }, khau: 6, hinh: "dau",
    me: 6.5, ngay: 0.8, kien: 190, gia: 165_000, usd: 6300, itNhat: 0.19, giao: [5, 14], cong: { loai: "20", so: 80, tan: 15.2 },
    buoc: [9, 3, 2],
    vi: {
      ten: "Dầu dừa tinh khiết", ngan: "Dầu dừa", itNhat: "1 phuy, 190 kg", dvKien: "phuy",
      loi: "Quay ly tâm từ nước cốt, không qua nhiệt cao nên còn mùi dừa. Dùng nấu ăn hoặc làm mỹ phẩm.",
      bang: [
        ["Độ ẩm", "Tối đa 0,1%"],
        ["Axit béo tự do", "Tối đa 0,2% (tính theo axit lauric)"],
        ["Peroxide", "Tối đa 3 meq/kg"],
        ["Màu, mùi", "Trong như nước khi trên 25 °C, đặc trắng khi lạnh hơn. Mùi dừa nhẹ"],
        ["Đóng gói", "Phuy thép tráng trong 190 kg. Can nhựa 20 kg cho khách trong nước"],
        ["Công ten nơ", "20 feet: 80 phuy, 15,2 tấn"],
        ["Để được", "24 tháng, đậy kín, tránh nắng"],
        ["Mã HS", "1513.11"],
      ],
      kho: ["58 cm", "88 cm"],
    },
    en: {
      ten: "Virgin coconut oil", ngan: "Virgin coconut oil", itNhat: "1 x 20' FCL", dvKien: "drums",
      loi: "Spun out of fresh coconut milk by centrifuge without high heat, so it keeps its coconut smell. Food and cosmetic use.",
      bang: [
        ["Moisture", "0.1% max"],
        ["Free fatty acid", "0.2% max, as lauric acid"],
        ["Peroxide value", "3 meq/kg max"],
        ["Appearance", "Water-clear above 25 °C, solid white below. Mild coconut odour"],
        ["Packing", "190 kg net, lined steel drum"],
        ["Loading", "20' FCL: 80 drums, 15.2 MT"],
        ["Shelf life", "24 months, sealed, away from sunlight"],
        ["HS code", "1513.11"],
      ],
      kho: ["58 cm", "88 cm"],
    },
  },
  {
    id: { vi: "xo-dua", en: "coir-fibre" }, khau: 1, hinh: "xo",
    me: 80, ngay: 9.6, kien: 100, gia: 7_500, usd: 290, itNhat: 2, giao: [3, 10], cong: { loai: "40 cao", so: 180, tan: 18 },
    buoc: [6, 2, 2],
    vi: {
      ten: "Xơ dừa ép kiện", ngan: "Xơ dừa", itNhat: "2 tấn", dvKien: "kiện",
      loi: "Xơ rối màu vàng nâu, đánh tơi, sàng bụi, phơi khô rồi ép kiện. Làm nệm, lưới chống xói, giá thể trồng cây.",
      bang: [
        ["Sợi dài", "10 đến 25 cm"],
        ["Độ ẩm", "Tối đa 18%"],
        ["Bụi, tạp chất", "Tối đa 3%"],
        ["Đóng gói", "Kiện ép 100 kg, bốn đai thép"],
        ["Công ten nơ", "40 feet cao: 180 kiện, 18 tấn"],
        ["Bảo quản", "Kê cao khỏi sàn, tránh mưa, tránh lửa"],
        ["Mã HS", "5305.00"],
      ],
      kho: ["110 cm", "52 cm"],
    },
    en: {
      ten: "Coir fibre", ngan: "Coir fibre", itNhat: "1 x 40' HC", dvKien: "bales",
      loi: "Golden brown mixed fibre, decorticated, screened, sun dried and pressed. For mattresses, erosion nets and growing media.",
      bang: [
        ["Fibre length", "10 to 25 cm"],
        ["Moisture", "18% max"],
        ["Dust and impurities", "3% max"],
        ["Packing", "100 kg pressed bale, four steel straps"],
        ["Loading", "40' HC: 180 bales, 18 MT"],
        ["Storage", "Off the floor, away from rain and open flame"],
        ["HS code", "5305.00"],
      ],
      kho: ["110 cm", "52 cm"],
    },
  },
  {
    id: { vi: "than-gao", en: "shell-charcoal" }, khau: 2, hinh: "than",
    me: 22, ngay: 2.6, kien: 25, gia: 14_500, usd: 560, itNhat: 1, giao: [7, 24], cong: { loai: "20", so: 480, tan: 12 },
    buoc: [19, 3, 2],
    vi: {
      ten: "Than gáo dừa", ngan: "Than gáo", itNhat: "1 tấn", dvKien: "bao",
      loi: "Gáo dừa đốt yếm khí trong hầm kín, sàng bỏ vụn. Bán cho xưởng than hoạt tính và xưởng ép than nướng.",
      bang: [
        ["Các bon cố định", "Tối thiểu 75%"],
        ["Chất bốc", "Tối đa 15%"],
        ["Tro", "Tối đa 2%"],
        ["Độ ẩm", "Tối đa 10%"],
        ["Tạp chất", "Tối đa 0,5%"],
        ["Cỡ mảnh", "2 đến 5 cm"],
        ["Đóng gói", "Bao PP 25 kg, loại có dấu UN cho hàng xuất"],
        ["Công ten nơ", "20 feet: 480 bao, 12 tấn"],
        ["Đi tàu", "Từ 2026 phải khai hàng nguy hiểm UN 1361, loại 4.2. Than để nguội đủ 14 ngày, dưới 40 °C mới đóng bao, nên giao lâu hơn"],
        ["Mã HS", "4402.20"],
      ],
      kho: ["45 cm", "70 cm"],
    },
    en: {
      ten: "Coconut shell charcoal", ngan: "Shell charcoal", itNhat: "1 x 20' FCL", dvKien: "bags",
      loi: "Shell carbonised in closed kilns and screened free of fines. For activated carbon plants and briquette makers.",
      bang: [
        ["Fixed carbon", "75% min"],
        ["Volatile matter", "15% max"],
        ["Ash", "2% max"],
        ["Moisture", "10% max"],
        ["Foreign matter", "0.5% max"],
        ["Size", "2 to 5 cm pieces"],
        ["Packing", "25 kg PP bag, UN-marked for export"],
        ["Loading", "20' FCL: 480 bags, 12 MT"],
        ["Sea freight", "Declared as dangerous goods, UN 1361, class 4.2 under the IMDG Code. We weather it 14 days and pack below 40 °C, hence the longer lead time"],
        ["HS code", "4402.20"],
      ],
      kho: ["45 cm", "70 cm"],
    },
  },
];

const so = (n, lang, le = 1) => new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: le }).format(n);
export { so };
// Số và đơn vị không rời nhau khi xuống hàng
export const dinh = (s) => s.replace(/(\d) (?=(?:mm|cm|mg|kg|g|meq|km|°C|MT|tấn|ngày|feet|bao|thùng|phuy|kiện|bags|cartons|drums|bales|days|min|max|phút|giờ|trái)(?![\p{L}]))/gu, "$1\u00a0").replace(/(\d\') (?=FCL|HC|reefer)/g, "$1\u00a0");
export const congTenNo = (h, lang) => {
  const [co, them] = h.cong.loai.split(" ");
  return lang === "vi" ? `${co} feet${them ? " " + them : ""}` : `${co}'${them === "lạnh" ? " reefer" : them === "cao" ? " HC" : ""}`;
};

// Từ số tấn khách hỏi, ra số bao, số công ten nơ và tiền hàng tạm tính. Dùng chung cho form và bài thử.
export function tinhLo(h, tan) {
  const kien = Math.ceil(+((tan * 1000) / h.kien).toFixed(6)), thuc = (kien * h.kien) / 1000;
  return { kien, tan: thuc, cong: thuc / h.cong.tan, tienViet: thuc * 1000 * h.gia, tienUsd: thuc * h.usd };
}
