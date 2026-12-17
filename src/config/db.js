const mongoose = require('mongoose');

const LOCAL_URI = 'mongodb://127.0.0.1:27017/trung-tam-tin-hoc';

async function connectDB() {
  const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.RENDER);
  const uri = process.env.MONGODB_URI || (isProduction ? '' : LOCAL_URI);

  if (!uri) {
    throw new Error('Thiếu biến môi trường MONGODB_URI (hãy đặt trong Environment của Render)');
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
  console.log(`Đã kết nối MongoDB: ${mongoose.connection.host}/${mongoose.connection.name}`);
}

module.exports = connectDB;
