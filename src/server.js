require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));
  } catch (err) {
    console.error('Không thể kết nối MongoDB:', err.message);
    process.exit(1);
  }
}

start();
