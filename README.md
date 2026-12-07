# Hiệu sách nhỏ (project thực hành DevOps)

Ứng dụng 3 tầng: frontend tĩnh, API Node.js/Express, database MongoDB.

## Cấu trúc
- `frontend/`: `index.html` + `config.js` (sửa `API_URL` khi deploy)
- `backend/`: API Express + Mongoose

## API
| Method | Đường dẫn | Mô tả |
|---|---|---|
| GET | `/health` | 200 nếu app và DB sống, 503 nếu DB mất |
| GET | `/api/books` | Danh sách sách |
| GET | `/api/books/:id` | Một cuốn sách |
| POST | `/api/books` | Thêm sách (title, author, price, stock) |
| PUT | `/api/books/:id` | Sửa sách |
| DELETE | `/api/books/:id` | Xóa sách |

## Biến môi trường (backend)
Sao chép `backend/.env.example` thành `backend/.env`:
- `PORT`: cổng API (mặc định 3000)
- `MONGO_URI`: địa chỉ MongoDB
- `CORS_ORIGIN`: nguồn được phép gọi API (mặc định `*`)

## Chạy thử
Cần Node.js 18+ và MongoDB đang chạy.

```bash
cd backend
npm install
cp .env.example .env
npm run seed     # thêm 5 cuốn sách mẫu
npm start        # API chạy ở http://localhost:3000
npm test         # chạy test
```

Frontend (terminal khác):

```bash
cd frontend
python3 -m http.server 8080   # mở http://localhost:8080
```

Kiểm tra nhanh: `curl http://localhost:3000/health`
Nguoi thuc hanh: que2004
