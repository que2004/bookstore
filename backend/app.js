const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { validateBook } = require("./validate");

const Book = mongoose.model(
  "Book",
  new mongoose.Schema(
    {
      title: { type: String, required: true },
      author: { type: String, required: true },
      price: { type: Number, required: true, min: 0 },
      stock: { type: Number, default: 0, min: 0 },
    },
    { timestamps: true }
  )
);

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

// Log ra console (stdout) để dùng với `docker logs`
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
});

// 200 khi app và database đều sống, 503 khi database mất kết nối
app.get("/health", (req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ status: dbUp ? "ok" : "error", db: dbUp ? "up" : "down" });
});

app.get("/api/books", async (req, res) => {
  res.json(await Book.find().sort({ createdAt: -1 }));
});

app.get("/api/books/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: "id không hợp lệ" });
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Không tìm thấy sách" });
  res.json(book);
});

app.post("/api/books", async (req, res) => {
  const err = validateBook(req.body);
  if (err) return res.status(400).json({ error: err });
  const { title, author, price, stock } = req.body;
  res.status(201).json(await Book.create({ title, author, price, stock }));
});

app.put("/api/books/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: "id không hợp lệ" });
  const err = validateBook(req.body);
  if (err) return res.status(400).json({ error: err });
  const { title, author, price, stock } = req.body;
  const book = await Book.findByIdAndUpdate(req.params.id, { title, author, price, stock }, { new: true });
  if (!book) return res.status(404).json({ error: "Không tìm thấy sách" });
  res.json(book);
});

app.delete("/api/books/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: "id không hợp lệ" });
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ error: "Không tìm thấy sách" });
  res.status(204).end();
});

// Bắt lỗi bất ngờ (ví dụ database sập giữa chừng)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Lỗi máy chủ" });
});

module.exports = { app, Book };
