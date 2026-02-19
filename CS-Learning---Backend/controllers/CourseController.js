const courseService = require('../services/CourseService');


class CourseController {
    async getAllCourses(req, res) {
        try {
            const courses = await courseService.getCourses();
            return res.json(courses);
        } catch (error) {
            console.error('Error fetching courses:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getAllCoursesByProfessorId(req, res) {
        try {
            const professorId = req.params.professorId;
            const courses = await courseService.getCoursesByProfessorId(professorId, req.body);

            return res.status(201).json(courses);
        } catch (error) {
            console.error('Error fetching courses:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async createCourse(req, res) {
        try {
            const professorId = req.params.professorId;
            const result = await courseService.create(req.body, professorId);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json({ message: result.message });
        } catch (error) {
            console.error('Error creating course:', error);
            return res.status(500).json({ message: 'Internal server error.' });
        }
    }

    async updateCourse(req, res) {
        try {
            const courseId = req.params.courseId;
            const result = await courseService.update(courseId, req.body);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json({ message: result.message });
        } catch (error) {
            console.error('Error updating course:', error);
            return res.status(500).json({ message: 'Internal server error.' });
        }
    }

    async deleteCourse(req, res) {
        try {
            const courseId = req.params.courseId;
            const result = await courseService.delete(courseId);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json({ message: result.message });
        } catch (error) {
            console.error('Error deleting course:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getAllDomainsOfInterest(req, res) {
        try {
            const domainsOfInterest = await courseService.getDomainsOfInterest();
            return res.json(domainsOfInterest);
        } catch (error) {
            console.error('Error fetching domains of interest:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async filterCourses(req, res) {
        try {
            const courses = await courseService.filterCourses(req.body);
            return res.json(courses);
        } catch (error) {
            console.error('Error filtering courses:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getAllCoursesForStudent(req, res) {
        try {
            const studentId = req.params.studentId;
            const courses = await courseService.getCoursesByStudentId(studentId);
            return res.json(courses);
        } catch (error) {
            console.error('Error fetching courses:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async filterCoursesForStudent(req, res) {
        try {
            const studentId = req.params.studentId;
            const courses = await courseService.filterCoursesByStudentId(studentId, req.body);
            return res.json(courses);
        } catch (error) {
            console.error('Error filtering courses:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }
}

module.exports = new CourseController();
