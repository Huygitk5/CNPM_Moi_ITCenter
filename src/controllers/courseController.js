const Course = require('../models/Course');

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/courses  (?status=true|false để lọc theo trạng thái mở lớp)
exports.getCourses = async (req, res, next) => {
  try {
    const filter = {};
    const { status } = req.query;

    if (status !== undefined) {
      if (status !== 'true' && status !== 'false') {
        return res.status(400).json({
          success: false,
          message: 'Tham số status không hợp lệ, chỉ nhận true hoặc false',
        });
      }
      filter.status = status === 'true';
    }

    const courses = await Course.find(filter).sort({ id: 1 });
    res.json({ success: true, count: courses.length, data: courses });
  } catch (err) {
    next(err);
  }
};

// GET /api/courses/search?name=React
exports.searchCourses = async (req, res, next) => {
  try {
    const name = (req.query.name || '').trim();
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập tên khóa học cần tìm, ví dụ: /api/courses/search?name=React',
      });
    }

    const courses = await Course.find({
      courseName: { $regex: escapeRegex(name), $options: 'i' }, // không phân biệt hoa/thường
    }).sort({ id: 1 });

    res.json({ success: true, keyword: name, count: courses.length, data: courses });
  } catch (err) {
    next(err);
  }
};

// GET /api/courses/:id
exports.getCourseById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({
        success: false,
        message: `Mã khóa học "${req.params.id}" không hợp lệ, mã phải là số nguyên`,
      });
    }

    const course = await Course.findOne({ id });
    if (!course) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy khóa học có mã ${id}`,
      });
    }

    res.json({ success: true, data: course });
  } catch (err) {
    next(err);
  }
};
