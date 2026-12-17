const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/trung-tam-tin-hoc';
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log(`Đã kết nối MongoDB: ${mongoose.connection.host}/${mongoose.connection.name}`);
}

module.exports = connectDB;
