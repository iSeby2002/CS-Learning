const Enrollment = require('../entities/Enrollment');


class EnrollmentRepository {
    async findAll() {
        return await Enrollment.findAll();
    }

    async findById(id) {
        return await Enrollment.findByPk(id);
    }

    async findByCourseIdAndStudentId(courseId, studentId) {
        return await Enrollment.findOne({ where: { courseId: courseId, studentId: studentId } });
    }

    async findAllByCourseId(courseId) {
        return await Enrollment.findAll({ where: { courseId } });
    }

    async findAllByCourseIdAndDate(courseId, startDate) {
        return await Enrollment.findAll({ where: { courseId: courseId, startDate: startDate } });
    }

    async create(data) {
        return await Enrollment.create(data);
    }

    async update(id, data) {
        const enrollment = await Enrollment.findByPk(id);
        if (!enrollment) return null;

        await enrollment.update(data);
        return enrollment;
    }

    async delete(id) {
        const enrollment = await Enrollment.findByPk(id);
        if (!enrollment) return false;

        await enrollment.destroy();
        return true;
    }
}

module.exports = new EnrollmentRepository();
