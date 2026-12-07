const mongoose = require("mongoose");
const { Book } = require("./app");
try { process.loadEnvFile(); } catch (e) {}

const books = [
  { title: "Dế Mèn phiêu lưu ký", author: "Tô Hoài", price: 55000, stock: 20 },
  { title: "Số đỏ", author: "Vũ Trọng Phụng", price: 62000, stock: 15 },
  { title: "Tắt đèn", author: "Ngô Tất Tố", price: 48000, stock: 12 },
  { title: "Nhà giả kim", author: "Paulo Coelho", price: 79000, stock: 30 },
  { title: "Đắc nhân tâm", author: "Dale Carnegie", price: 86000, stock: 25 },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/bookstore");
  if ((await Book.countDocuments()) === 0) {
    await Book.insertMany(books);
    console.log(`Đã thêm ${books.length} cuốn sách mẫu`);
  } else {
    console.log("Database đã có dữ liệu, bỏ qua seed");
  }
  await mongoose.disconnect();
})();
