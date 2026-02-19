const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/authMiddleware');
const courseController = require('../controllers/CourseController');
const offerController = require('../controllers/OfferController');
const enrollmentController = require('../controllers/EnrollmentController');

router.get('/GetCourses', authenticateToken, courseController.getAllCourses);

router.post('/GetCoursesByProfessorId/:professorId', authenticateToken, courseController.getAllCoursesByProfessorId);

router.post('/CreateCourse/:professorId', authenticateToken, courseController.createCourse);

router.put('/UpdateCourse/:courseId', authenticateToken, courseController.updateCourse);

router.delete('/DeleteCourse/:courseId', authenticateToken, courseController.deleteCourse);

router.get('/GetOffers', authenticateToken, offerController.getAllOffers);

router.get('/GetOffersByProfessorId/:professorId', authenticateToken, offerController.getAllOffersByProfessorId);

router.post('/CreateOffer/:courseId', authenticateToken, offerController.createOffer);

router.put('/UpdateOffer/:offerId', authenticateToken, offerController.updateOffer);

router.delete('/DeleteOffer/:offerId', authenticateToken, offerController.deleteOffer);

router.post('/GetStudentsByCourseIdAndDate', authenticateToken, enrollmentController.getStudentsByCourseIdAndDate);

router.get('/GetEnrollmentsForCourseId/:courseId', authenticateToken, enrollmentController.getEnrollmentsForCourseId);

router.get('/GetEnrollmentsForCourseIdPerMonth/:courseId', authenticateToken, enrollmentController.getEnrollmentsForCourseIdPerMonth);

module.exports = router;