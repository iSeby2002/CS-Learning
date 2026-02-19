const offerService = require('../services/OfferService');


class OfferController {
    async getAllOffers(req, res) {
        try {
            const offers = await offerService.getOffers();
            return res.json(offers);
        } catch (error) {
            console.error('Error fetching offers:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getAllOffersByProfessorId(req, res) {
        try {
            const professorId = req.params.professorId;
            const offers = await offerService.getOffersByProfessorId(professorId);

            return res.status(201).json(offers);
        } catch (error) {
            console.error('Error fetching offers:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async createOffer(req, res) {
        try {
            const courseId = req.params.courseId;
            const result = await offerService.create(courseId, req.body);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json({ message: result.message });
        } catch (error) {
            console.error('Error creating offer:', error);
            return res.status(500).json({ message: 'Internal server error.' });
        }
    }

    async updateOffer(req, res) {
        try {
            const offerId = req.params.offerId;
            const result = await offerService.update(offerId, req.body);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json({ message: result.message });
        } catch (error) {
            console.error('Error updating offer:', error);
            return res.status(500).json({ message: 'Internal server error.' });
        }
    }

    async deleteOffer(req, res) {
        try {
            const offerId = req.params.offerId;
            const result = await offerService.delete(offerId);

            if (!result.success) {
                return res.status(400).json({ message: result.message });
            }

            return res.status(201).json({ message: result.message });
        } catch (error) {
            console.error('Error deleting offer:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getAllDomainsOfInterest(req, res) {
        try {
            const domainsOfInterest = await offerService.getDomainsOfInterest();
            return res.json(domainsOfInterest);
        } catch (error) {
            console.error('Error fetching domains of interest:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async filterOffers(req, res) {
        try {
            const offers = await offerService.filterOffers(req.body);
            return res.json(offers);
        } catch (error) {
            console.error('Error filtering offers:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async getAllOffersForStudent(req, res) {
        try {
            const studentId = req.params.studentId;
            const offers = await offerService.getOffersByStudentId(studentId);
            return res.json(offers);
        } catch (error) {
            console.error('Error fetching courses:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }

    async filterOffersForStudent(req, res) {
        try {
            const studentId = req.params.studentId;
            const offers = await offerService.filterOffersByStudentId(studentId, req.body);
            return res.json(offers);
        } catch (error) {
            console.error('Error filtering offers:', error);
            return res.status(500).json({ error: 'Internal server error.' });
        }
    }
}

module.exports = new OfferController();
