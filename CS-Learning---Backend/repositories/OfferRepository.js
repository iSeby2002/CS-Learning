const Offer = require('../entities/Offer');


class OfferRepository {
    async findAll() {
        return await Offer.findAll();
    }

    async findById(id) {
        return await Offer.findByPk(id);
    }

    async findByCourseId(courseId) {
        return await Offer.findOne({ where: { courseId } });
    }

    async create(data) {
        return await Offer.create(data);
    }

    async update(id, data) {
        const offer = await Offer.findByPk(id);
        if (!offer) return null;

        await offer.update(data);
        return offer;
    }

    async delete(id) {
        const offer = await Offer.findByPk(id);
        if (!offer) return false;

        await offer.destroy();
        return true;
    }

    async deleteByCourseId(courseId) {
        const offer = await Offer.findOne({ where: { courseId } });
        if (!offer) return false;

        await offer.destroy();
        return true;
    }
}

module.exports = new OfferRepository();
