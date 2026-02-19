const enrollmentRepository  = require('../repositories/EnrollmentRepository');
const courseRepository = require('../repositories/CourseRepository');
const userRepository = require('../repositories/UserRepository');
const dayjs = require("dayjs");
const UserDTO = require("../dtos/UserDTO");

class EnrollmentService {
    async getEnrollments() {
        return await enrollmentRepository.findAll();
    }

    async getEnrollmentsByCourseId(courseId) {
        return await enrollmentRepository.findAllByCourseId(courseId);
    }

    async create(studentId, data) {
        if(data.startDate === null) {
            return { success: false, message: 'Start date field is required.' };
        }

        const course = await courseRepository.findById(data.courseId);

        const startDate = dayjs(data.startDate);
        const courseStart = dayjs(course.startDate);
        const courseEnd = dayjs(course.endDate);
        const today = dayjs();

        const isWithinRange =
            (startDate.isAfter(courseStart) && startDate.isBefore(courseEnd)) ||
            startDate.isSame(courseStart, 'day') || startDate.isSame(courseEnd, 'day');

        if (!isWithinRange) {
            return {success: false, message: 'Start date must be within the period allocated to the course.'};
        }

        if (startDate.isBefore(today, 'day')) {
            return { success: false, message: 'Start date cannot be in the past.' };
        }

        const existingEnrollment = await enrollmentRepository.findByCourseIdAndStudentId(course.id, studentId);
        if(existingEnrollment) {
            return { success: false, message: 'You already have enrolled this course.' };
        }

        const updatedCourse = {
            title: course.title,
            description: course.description,
            domainOfInterest: course.domainOfInterest,
            startDate: course.startDate,
            endDate: course.endDate,
            sessionsNumber: course.sessionsNumber,
            price: course.price,
            availability: course.availability - 1,
            languages: course.languages
        }
        const updatedSuccessfully = await courseRepository.update(course.id, updatedCourse);
        if (!updatedSuccessfully){
            return { success: false, message: 'Error updating course when enrollment is creating.' };
        }

        await enrollmentRepository.create({ studentId, courseId: data.courseId, startDate: data.startDate });

        return { success: true, message: 'Enrollment created successfully.' };
    }

    async delete(enrollmentId) {
        const enrollment = await enrollmentRepository.findById(enrollmentId);
        const course = await courseRepository.findById(enrollment.courseId);
        const updatedCourse = {
            title: course.title,
            description: course.description,
            domainOfInterest: course.domainOfInterest,
            startDate: course.startDate,
            endDate: course.endDate,
            sessionsNumber: course.sessionsNumber,
            price: course.price,
            availability: course.availability + 1,
            languages: course.languages
        }
        const updatedSuccessfully = await courseRepository.update(course.id, updatedCourse);
        if (!updatedSuccessfully){
            return { success: false, message: 'Error updating course when enrollment is deleting.' };
        }

        const deletedSuccessfully = await enrollmentRepository.delete(enrollmentId);

        if(!deletedSuccessfully) {
            return { success: false, message: 'Failed deleting enrollment.' };
        }

        return { success: true, message: 'Enrollment deleted successfully.' };
    }

    async getEnrollmentsByCourseIdAndDate(data) {
        const { courseId, selectedDate } = data;

        const course = await courseRepository.findById(courseId);
        if (!course) return [];

        const allEnrollments = await enrollmentRepository.findAllByCourseId(courseId);
        const selected = [];

        const selectedDay = dayjs(selectedDate);

        for (const enrollment of allEnrollments) {
            const enrollmentStart = dayjs(enrollment.startDate);
            const courseEnd = dayjs(course.endDate);

            const isActive =
                (selectedDay.isSame(enrollmentStart, 'day') || selectedDay.isAfter(enrollmentStart, 'day')) &&
                (selectedDay.isSame(courseEnd, 'day') || selectedDay.isBefore(courseEnd, 'day'));

            if (isActive) {
                const student = await userRepository.findById(enrollment.studentId);
                if (student) {
                    selected.push(new UserDTO(student));
                }
            }
        }

        return selected;
    }

    async getEnrollmentsForCourseId(courseId) {
        const course = await courseRepository.findById(courseId);
        if (!course) return null;

        const enrollments = await enrollmentRepository.findAllByCourseId(courseId);
        if (!enrollments || enrollments.length === 0) {
            return {
                firstDate: null,
                lastDate: course.endDate
            };
        }

        // Găsește data cea mai devreme
        let earliest = dayjs(enrollments[0].startDate);

        for (const enrollment of enrollments) {
            const current = dayjs(enrollment.startDate);
            if (current.isBefore(earliest)) {
                earliest = current;
            }
        }

        return {
            firstDate: earliest.toDate(),
            lastDate: dayjs(course.endDate).toDate()
        };
    }

    async getEnrollmentsForCourseIdPerMonth(courseId) {
        const course = await courseRepository.findById(courseId);
        if (!course) return null;

        const enrollments = await enrollmentRepository.findAllByCourseId(courseId);
        const result = {
            January: 0,
            February: 0,
            March: 0,
            April: 0,
            May: 0,
            June: 0,
            July: 0,
            August: 0,
            September: 0,
            October: 0,
            November: 0,
            December: 0,
        };

        const currentYear = dayjs().year();

        for (const enrollment of enrollments) {
            const start = dayjs(enrollment.startDate);
            const end = dayjs(course.endDate);

            let cursor = start.startOf('month');

            while (cursor.isBefore(end) || cursor.isSame(end, 'month')) {
                if (cursor.year() === currentYear) {
                    const monthName = cursor.format('MMMM');
                    if (result[monthName] !== undefined) {
                        result[monthName]++;
                    }
                }

                cursor = cursor.add(1, 'month');
            }
        }

        return result;
    }
}

module.exports = new EnrollmentService();
