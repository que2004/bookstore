// Kiểm tra dữ liệu sách. Trả về chuỗi lỗi, hoặc null nếu hợp lệ.
function validateBook(b) {
  if (!b || typeof b.title !== "string" || !b.title.trim()) return "title là bắt buộc";
  if (typeof b.author !== "string" || !b.author.trim()) return "author là bắt buộc";
  if (typeof b.price !== "number" || b.price < 0) return "price phải là số >= 0";
  if (b.stock !== undefined && (!Number.isInteger(b.stock) || b.stock < 0)) return "stock phải là số nguyên >= 0";
  return null;
}
module.exports = { validateBook };
