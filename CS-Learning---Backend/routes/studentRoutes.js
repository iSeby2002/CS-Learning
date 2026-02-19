const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/authMiddleware');
const courseController = require("../controllers/CourseController");
const offerController = require("../controllers/OfferController");
const enrollmentController = require("../controllers/EnrollmentController");


router.get('/GetCourses/:studentId', authenticateToken, courseController.getAllCoursesForStudent);

router.get('/GetDomainsOfInterest', authenticateToken, courseController.getAllDomainsOfInterest);

router.post('/FilterCourses/:studentId', authenticateToken, courseController.filterCoursesForStudent);

router.post('/Enroll/:studentId', authenticateToken, enrollmentController.createEnrollment);

router.get('/GetOffers/:studentId', authenticateToken, offerController.getAllOffersForStudent);

router.get('/GetOffersDomainsOfInterest', authenticateToken, offerController.getAllDomainsOfInterest);

router.post('/FilterOffers/:studentId', authenticateToken, offerController.filterOffersForStudent);

module.exports = router;