const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true }, // Mã khóa học
    courseName: { type: String, required: true, trim: true }, // Tên khóa học
    duration: { type: Number, required: true, min: 0 }, // Thời lượng (giờ)
    tuition: { type: Number, required: true, min: 0 }, // Học phí
    description: { type: String, default: '' }, // Mô tả khóa học
    status: { type: Boolean, default: true }, // Trạng thái mở lớp
  },
  {
    versionKey: false,
    toJSON: {
      transform(_doc, ret) {
        delete ret._id; // dùng trường `id` tự định nghĩa thay cho _id
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Course', courseSchema);
