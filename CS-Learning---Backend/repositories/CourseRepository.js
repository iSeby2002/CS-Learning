const Course = require('../entities/Course');
const { Op } = require('sequelize');
const dayjs = require('dayjs');


class CourseRepository {
    async findAll() {
        return await Course.findAll({
            where: {
                availability: {
                    [Op.gt]: 0
                },
                endDate: {
                    [Op.gte]: dayjs().startOf('day').toDate()
                }
            }
        });
    }

    async findById(id) {
        return await Course.findByPk(id);
    }

    async findAllByProfessorId(professorId) {
        return await Course.findAll({ where: { professorId } });
    }

    async findByDomainOfInterest(domainOfInterest) {
        return await Course.findAll({ where: { domainOfInterest } });
    }

    async create(data) {
        return await Course.create(data);
    }

    async update(id, data) {
        const course = await Course.findByPk(id);
        if (!course) return null;

        await course.update(data);
        return course;
    }

    async delete(id) {
        const course = await Course.findByPk(id);
        if (!course) return false;

        await course.destroy();
        return true;
    }

    async findAllByFilter(whereClause) {
        return await Course.findAll({ where: whereClause });
    }

}

module.exports = new CourseRepository();
