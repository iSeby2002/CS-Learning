const courseRepository  = require('../repositories/CourseRepository');
const offerRepository  = require('../repositories/OfferRepository');
const userRepository  = require('../repositories/UserRepository');
const enrollmentRepository = require('../repositories/EnrollmentRepository');
const enrollmentService = require('../services/enrollmentService');
const dayjs = require('dayjs');
const { Op } = require('sequelize');

class CourseService {
    async getCourses() {
         return await courseRepository.findAll();
    }

    async getCoursesByProfessorId(professorId , filterOptions) {
        const { searchValue } = filterOptions;

        const courses= await courseRepository.findAllByProfessorId(professorId);

        if (searchValue && searchValue.trim() !== "") {
            const normalizedSearch = searchValue.trim().toLowerCase();
            return courses.filter(course =>
                course.title.toLowerCase().includes(normalizedSearch)
            );
        }

        return courses;
    }

    async create(courseData, professorId) {
        const { title, description, domainOfInterest, startDate, endDate, sessionsNumber,
            price, availability, languages } = courseData;

        if (!title || !description || !domainOfInterest || !startDate || !endDate || !sessionsNumber
            || !price || !availability || !languages) {
            return { success: false, message: 'All fields are required.' };
        }

        const start = dayjs(startDate);
        const end = dayjs(endDate);

        if (!start.isBefore(end)) {
            return { success: false, message: 'Start date must be before end date.' };
        }

        if (start.isBefore(dayjs(), 'day')) {
            return { success: false, message: 'Start date cannot be in the past.' };
        }

        await courseRepository.create({
            title,
            description,
            domainOfInterest,
            startDate,
            endDate,
            sessionsNumber,
            price,
            availability,
            languages,
            professorId
        });

        return { success: true, message: 'Course created successfully.' };
    }

    async update(courseId, courseData) {
        const { title, description, domainOfInterest, startDate, endDate, sessionsNumber,
            price, availability, languages } = courseData;

        if (!title || !description || !domainOfInterest || !startDate || !endDate || !sessionsNumber
            || !price || !availability || !languages) {
            return { success: false, message: 'All fields are required.' };
        }

        const start = dayjs(startDate);
        const end = dayjs(endDate);

        if (!start.isBefore(end)) {
            return { success: false, message: 'Start date must be before end date.' };
        }

        if (start.isBefore(dayjs(), 'day')) {
            return { success: false, message: 'Start date cannot be in the past.' };
        }

        const existingCourse = await courseRepository.findById(courseId);
        if(existingCourse == null){
            return { success: false, message: 'No existing course with this id.' };
        }

        const updatedCourse = await courseRepository.update(courseId, courseData);
        if (updatedCourse == null){
            return { success: false, message: 'Failed updating course.' };
        }

        return { success: true, message: 'Course updated successfully.' };
    }

    async delete(courseId) {
        const enrollments = await enrollmentRepository.findAllByCourseId(courseId);

        for (const enrollment of enrollments) {
            const result = await enrollmentService.delete(enrollment.id);
            if (!result.success) {
                return {success: false, message: `Failed deleting enrollment while deleting this course.`};
            }
        }

        const offerDeleted = await offerRepository.deleteByCourseId(courseId);
        if (!offerDeleted) {
            return {success: false, message: `Failed deleting offer while deleting this course.`};
        }

        const deletedSuccessfully = await courseRepository.delete(courseId);

        if(!deletedSuccessfully) {
            return { success: false, message: 'Failed deleting course.' };
        }

        return { success: true, message: 'Course deleted successfully.' };
    }

    async getDomainsOfInterest() {
        const courses = await courseRepository.findAll();

        const allDomains = courses.map(course => course.domainOfInterest);

        return [...new Set(allDomains)];
    }

    async filterCourses(filterOptions) {
        const { startDate, endDate, domainOfInterest, searchValue } = filterOptions;

        const whereClause = {};

        whereClause.availability = { [Op.gt]: 0 };
        whereClause.endDate = {
            [Op.gte]: dayjs().startOf('day').toDate()
        };

        if (startDate) {
            const start = dayjs(startDate);
            if (start.isValid()) {
                whereClause.startDate = { [Op.gte]: start.toDate() };
            }
        }

        if (endDate) {
            const end = dayjs(endDate);
            if (end.isValid()) {
                whereClause.endDate = {
                    [Op.and]: [
                        { [Op.gte]: dayjs().startOf('day').toDate() },
                        { [Op.lte]: end.toDate() }
                    ]
                };
            }
        }

        if (domainOfInterest && domainOfInterest.trim() !== "") {
            whereClause.domainOfInterest = domainOfInterest;
        }

        const courses = await courseRepository.findAllByFilter(whereClause);

        if (searchValue && searchValue.trim() !== "") {
            const normalizedSearch = searchValue.trim().toLowerCase();
            return courses.filter(course =>
                course.title.toLowerCase().includes(normalizedSearch)
            );
        }

        return courses;
    }

    async getCoursesByStudentId(studentId) {
        const student = await userRepository.findById(studentId);
        const studentLanguage = student.language.trim().toLowerCase();
        const courses = await courseRepository.findAll();

        const sortedCourses = courses.sort((a, b) => {
            const aMatch = a.languages.toLowerCase().includes(studentLanguage) ? 1 : 0;
            const bMatch = b.languages.toLowerCase().includes(studentLanguage) ? 1 : 0;

            return bMatch - aMatch;
        });

        return sortedCourses;
    }

    async filterCoursesByStudentId(studentId, filterOptions) {
        const { startDate, endDate, domainOfInterest, searchValue } = filterOptions;

        const whereClause = {};

        whereClause.availability = { [Op.gt]: 0 };
        whereClause.endDate = {
            [Op.gte]: dayjs().startOf('day').toDate()
        };

        if (startDate) {
            const start = dayjs(startDate);
            if (start.isValid()) {
                whereClause.startDate = { [Op.gte]: start.toDate() };
            }
        }

        if (endDate) {
            const end = dayjs(endDate);
            if (end.isValid()) {
                whereClause.endDate = {
                    [Op.and]: [
                        { [Op.gte]: dayjs().startOf('day').toDate() },
                        { [Op.lte]: end.toDate() }
                    ]
                };
            }
        }

        if (domainOfInterest && domainOfInterest.trim() !== "") {
            whereClause.domainOfInterest = domainOfInterest;
        }

        const student = await userRepository.findById(studentId);
        const studentLanguage = student.language.trim().toLowerCase();
        const courses = await courseRepository.findAllByFilter(whereClause);

        if (searchValue && searchValue.trim() !== "") {
            const normalizedSearch = searchValue.trim().toLowerCase();
            return courses.filter(course =>
                course.title.toLowerCase().includes(normalizedSearch)
            );
        }

        const sortedCourses = courses.sort((a, b) => {
            const aMatch = a.languages.toLowerCase().includes(studentLanguage) ? 1 : 0;
            const bMatch = b.languages.toLowerCase().includes(studentLanguage) ? 1 : 0;

            return bMatch - aMatch;
        });

        return sortedCourses;
    }
}

module.exports = new CourseService();
