const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');
const courseController = require("../controllers/CourseController");
const offerController = require("../controllers/OfferController");


router.post('/SignUp', userController.signUp);

router.post('/SignIn', userController.signIn);

router.get('/GetCourses', courseController.getAllCourses);

router.get('/GetDomainsOfInterest', courseController.getAllDomainsOfInterest);

router.post('/FilterCourses', courseController.filterCourses);

router.get('/GetOffers', offerController.getAllOffers);

router.get('/GetOffersDomainsOfInterest', offerController.getAllDomainsOfInterest);

router.post('/FilterOffers', offerController.filterOffers);

module.exports = router;
