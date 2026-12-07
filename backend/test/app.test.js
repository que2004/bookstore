const test = require("node:test");
const assert = require("node:assert");
const { validateBook } = require("../validate");
const { app } = require("../app");

test("validateBook chấp nhận sách hợp lệ", () => {
  assert.strictEqual(validateBook({ title: "A", author: "B", price: 1000, stock: 3 }), null);
});

test("validateBook từ chối sách thiếu tiêu đề hoặc giá âm", () => {
  assert.ok(validateBook({ author: "B", price: 1000 }));
  assert.ok(validateBook({ title: "A", author: "B", price: -1 }));
});

test("/health trả về JSON có trường db", async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const res = await fetch(`http://localhost:${port}/health`);
  const body = await res.json();
  server.close();
  // Không có database trong lúc test => 503; có database => 200
  assert.ok([200, 503].includes(res.status));
  assert.ok("db" in body);
});
