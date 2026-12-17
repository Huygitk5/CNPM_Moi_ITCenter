const express = require('express');
const { getCourses, searchCourses, getCourseById } = require('../controllers/courseController');

const router = express.Router();

router.get('/', getCourses);
router.get('/search', searchCourses); // phải khai báo trước '/:id'
router.get('/:id', getCourseById);

module.exports = router;
