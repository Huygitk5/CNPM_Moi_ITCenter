require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Course = require('../models/Course');
const courses = require('../data/courses');

async function seed() {
  try {
    await connectDB();
    await Course.deleteMany({});
    const inserted = await Course.insertMany(courses);
    console.log(`Seed thành công ${inserted.length} khóa học.`);
  } catch (err) {
    console.error('Seed thất bại:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
