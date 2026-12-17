const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const center = require('./config/center');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Trang gốc: giới thiệu nhanh các đường dẫn chính
app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'API Trung tâm tin học',
    endpoints: ['/health', '/api/center', '/api/courses'],
  });
});

// Chức năng 1: kiểm tra trạng thái server
app.get('/health', (_req, res) => {
  res.json({
    success: true,
    status: 'OK',
    message: 'Server đang hoạt động',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// Chức năng 2: thông tin trung tâm
app.get('/api/center', (_req, res) => {
  res.json({ success: true, data: center });
});

// Chức năng 3, 4, 5: khóa học
app.use('/api/courses', courseRoutes);

// 404 cho đường dẫn không tồn tại
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Không tìm thấy đường dẫn ${req.method} ${req.originalUrl}`,
  });
});

// Xử lý lỗi chung
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Lỗi server', error: err.message });
});

module.exports = app;
