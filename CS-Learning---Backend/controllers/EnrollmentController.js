const enrollmentService = require('../services/EnrollmentService');


class EnrollmentController {
    async getAllEnrollments(req, res) {
        try {
            const enrollments = await enrollmentService.getEnrollments();
            return res.json(enrollments);
        } catch (error) {
            console.error('Error fetching enrollments:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getAllEnrollmentsByCourseId(req, res) {
        try {
            const courseId = req.params.courseId;
            const enrollments = await enrollmentService.getEnrollmentsByCourseId(courseId);

            return res.status(201).json(enrollments);
        } catch (error) {
            console.error('Error fetching enrollments:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async createEnrollment(req, res) {
        try {
            const studentId = req.params.studentId;
            const result = await enrollmentService.create(studentId, req.body);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json({ message: result.message });
        } catch (error) {
            console.error('Error creating enrollment:', error);
            return res.status(500).json({ message: 'Internal server error.' });
        }
    }

    async getStudentsByCourseIdAndDate(req, res) {
        try {
            const students = await enrollmentService.getEnrollmentsByCourseIdAndDate(req.body);

            return res.status(201).json(students);
        } catch (error) {
            console.error('Error fetching students by course id and date:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getEnrollmentsForCourseId(req, res) {
        try {
            const courseId = req.params.courseId;
            const dates = await enrollmentService.getEnrollmentsForCourseId(courseId);

            return res.status(201).json(dates);
        } catch (error) {
            console.error('Error getting enrollments for course id:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getEnrollmentsForCourseIdPerMonth(req, res) {
        try {
            const courseId = req.params.courseId;
            const result = await enrollmentService.getEnrollmentsForCourseIdPerMonth(courseId);

            return res.status(201).json(result);
        } catch (error) {
            console.error('Error getting enrollments for course id per month:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }
}

module.exports = new EnrollmentController();
