// Chữ in trên bao, trên xe đổi theo tiếng của trang. Chữ trên bao than tiếng Anh dài hơn nên in nhỏ lại.
const DOI = [["CƠM DỪA SẤY", "DESICCATED"], ["THAN 25 KG", "CHARCOAL 25 KG"], ["NƯỚC CỐT 20 KG", "COCONUT MILK 20 KG"], ["DẦU 190 KG", "VCO 190 KG"], ["BẾN TRE - CÁT LÁI", "BEN TRE - CAT LAI"], ["CÁT LÁI", "CAT LAI"], [">25,0<", ">25.0<"]];
export const inTheo = (svg, lang) => (lang === "vi" ? svg : DOI.reduce((s, [a, b]) => s.replaceAll(a, b), svg.replace(/font-size="([\d.]+)"([^>]*)>THAN 25 KG/g, (_, co, con) => `font-size="${(co * 0.74).toFixed(2)}"${con}>THAN 25 KG`)));
