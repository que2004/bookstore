const mongoose = require("mongoose");
const { app } = require("./app");

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/bookstore";

// Node 18+ có sẵn process.loadEnvFile: đọc .env nếu có
try { process.loadEnvFile(); } catch (e) { /* không có .env thì dùng biến môi trường hệ thống */ }

mongoose
  .connect(process.env.MONGO_URI || MONGO_URI)
  .then(() => console.log("Đã kết nối MongoDB"))
  .catch((e) => console.error("Lỗi kết nối MongoDB:", e.message));

app.listen(process.env.PORT || PORT, () => console.log(`API chạy ở cổng ${process.env.PORT || PORT}`));
