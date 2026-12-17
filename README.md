# Bài tập triển khai web – Backend trung tâm tin học

Node.js + Express + MongoDB (Mongoose).

## Chạy dự án

```bash
npm install
cp .env.example .env      # chỉnh MONGODB_URI nếu cần
npm run seed              # nạp 10 khóa học mẫu vào MongoDB
npm run dev               # hoặc: npm start  -> http://localhost:3000
```

> Cần MongoDB đang chạy (Windows: mở `services.msc` -> start **MongoDB Server**, hoặc dùng MongoDB Atlas và đặt vào `MONGODB_URI`).

## API

| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/health` | Kiểm tra trạng thái server |
| GET | `/api/center` | Thông tin trung tâm |
| GET | `/api/courses` | Danh sách khóa học; `?status=true` chỉ lấy khóa đang mở |
| GET | `/api/courses/:id` | Chi tiết khóa học (404 nếu không tồn tại, 400 nếu id không phải số) |
| GET | `/api/courses/search?name=React` | Tìm theo tên, không phân biệt hoa/thường |

## Postman

Import `postman/trung-tam-tin-hoc.postman_collection.json`. Biến `baseUrl` mặc định `http://localhost:3000`; đổi sang URL Render khi test trên Internet.
