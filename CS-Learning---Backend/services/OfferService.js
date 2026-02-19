const offerRepository  = require('../repositories/OfferRepository');
const courseRepository = require('../repositories/CourseRepository');
const userRepository  = require('../repositories/UserRepository');
const OfferDTO = require('../dtos/OfferDTO');
const dayjs = require("dayjs");

class OfferService {
    async getOffers() {
        const offers = await offerRepository.findAll();
        const dtos = [];

        const today = dayjs().startOf('day');

        for (const offer of offers) {
            const course = await courseRepository.findById(offer.courseId);
            if (course && course.availability > 0 && (dayjs(course.endDate).isAfter(today, 'day') || dayjs(course.endDate).isSame(today, 'day'))) {
                dtos.push(new OfferDTO(course, offer));
            }
        }

        return dtos;
    }

    async getOffersByProfessorId(professorId) {
        const courses = await courseRepository.findAllByProfessorId(professorId);
        if (!courses || courses.length === 0) {
            return [];
        }

        const dtos = [];

        for (const course of courses) {
            const offer = await offerRepository.findByCourseId(course.id);
            if (offer) {
                dtos.push(new OfferDTO(course, offer));
            }
        }

        return dtos;
    }

    async create(courseId, offer) {
        if (!courseId) {
            return { success: false, message: 'No course chosen.' };
        }

        if (!offer.discount) {
            return { success: false, message: 'Discount field is required.' };
        }

        const existingOffer = await offerRepository.findByCourseId(courseId)
        if(existingOffer) {
            return { success: false, message: 'This course already have an offer.' };
        }

        const data = {courseId: courseId, discount: offer.discount};
        await offerRepository.create(data);

        return { success: true, message: 'Offer created successfully.' };
    }

    async update(offerId, offer) {
        if (!offerId) {
            return { success: false, message: 'No offer chosen.' };
        }

        if (!offer.newDiscount) {
            return { success: false, message: 'New discount field is required.' };
        }

        const existingOffer = await offerRepository.findById(offerId);
        if(existingOffer == null){
            return { success: false, message: 'No existing offer with this id.' };
        }

        const updatedOffer = await offerRepository.update(offerId, {discount: offer.newDiscount});
        if (updatedOffer == null){
            return { success: false, message: 'Failed updating offer.' };
        }

        return { success: true, message: 'Offer updated successfully.' };
    }

    async delete(offerId) {
        const deletedSuccessfully = await offerRepository.delete(offerId);

        if(!deletedSuccessfully) {
            return { success: false, message: 'Failed deleting course.' };
        }

        return { success: true, message: 'Course deleted successfully.' };
    }

    async getDomainsOfInterest() {
        const offers = await offerRepository.findAll();
        const allDomains = new Set();

        const today = dayjs().startOf('day');

        for (const offer of offers) {
            const course = await courseRepository.findById(offer.courseId);
            if (course && course.availability > 0 && (dayjs(course.endDate).isAfter(today, 'day') || dayjs(course.endDate).isSame(today, 'day'))) {
                allDomains.add(course.domainOfInterest);
            }
        }

        return [...allDomains];
    }

    async filterOffers(filterOptions) {
        const { startDate, endDate, domainOfInterest } = filterOptions;

        const offers = await offerRepository.findAll();
        const filtered = [];

        const today = dayjs().startOf('day');

        for (const offer of offers) {
            const course = await courseRepository.findById(offer.courseId);
            if (!course) continue;

            const start = dayjs(startDate);
            const end = dayjs(endDate);
            const courseStart = dayjs(course.startDate);
            const courseEnd = dayjs(course.endDate);

            let matches = true;

            if (startDate && start.isValid() && courseStart.isBefore(start, 'day')) {
                matches = false;
            }

            if (endDate && end.isValid() && courseEnd.isAfter(end, 'day')) {
                matches = false;
            }

            if (domainOfInterest && domainOfInterest.trim() !== "" && course.domainOfInterest !== domainOfInterest) {
                matches = false;
            }

            if (matches && course.availability > 0 && (dayjs(course.endDate).isAfter(today, 'day') || dayjs(course.endDate).isSame(today, 'day'))) {
                filtered.push(new OfferDTO(course, offer));
            }
        }

        return filtered;
    }

    async getOffersByStudentId(studentId) {
        const student = await userRepository.findById(studentId);
        const studentLanguage = student.language.trim().toLowerCase();
        const offers = await offerRepository.findAll();

        const dtos = [];

        const today = dayjs().startOf('day');

        for (const offer of offers) {
            const course = await courseRepository.findById(offer.courseId);
            if (course && course.availability > 0 && (dayjs(course.endDate).isAfter(today, 'day') || dayjs(course.endDate).isSame(today, 'day'))) {
                dtos.push(new OfferDTO(course, offer));
            }
        }

        const sortedOffers = dtos.sort((a, b) => {
            const aMatch = a.course.languages.toLowerCase().includes(studentLanguage) ? 1 : 0;
            const bMatch = b.course.languages.toLowerCase().includes(studentLanguage) ? 1 : 0;

            return bMatch - aMatch;
        });

        return sortedOffers;
    }

    async filterOffersByStudentId(studentId, filterOptions) {
        const { startDate, endDate, domainOfInterest } = filterOptions;

        const offers = await offerRepository.findAll();
        const filtered = [];

        const student = await userRepository.findById(studentId);
        const studentLanguage = student.language.trim().toLowerCase();

        const today = dayjs().startOf('day');

        for (const offer of offers) {
            const course = await courseRepository.findById(offer.courseId);
            if (!course) continue;

            const start = dayjs(startDate);
            const end = dayjs(endDate);
            const courseStart = dayjs(course.startDate);
            const courseEnd = dayjs(course.endDate);

            let matches = true;

            if (startDate && start.isValid() && courseStart.isBefore(start, 'day')) {
                matches = false;
            }

            if (endDate && end.isValid() && courseEnd.isAfter(end, 'day')) {
                matches = false;
            }

            if (domainOfInterest && domainOfInterest.trim() !== "" && course.domainOfInterest !== domainOfInterest) {
                matches = false;
            }

            if (matches && course.availability > 0 && (dayjs(course.endDate).isAfter(today, 'day') || dayjs(course.endDate).isSame(today, 'day'))) {
                filtered.push(new OfferDTO(course, offer));
            }
        }

        const sortedOffers = filtered.sort((a, b) => {
            const aMatch = a.course.languages.toLowerCase().includes(studentLanguage) ? 1 : 0;
            const bMatch = b.course.languages.toLowerCase().includes(studentLanguage) ? 1 : 0;

            return bMatch - aMatch;
        });

        return sortedOffers;
    }
}

module.exports = new OfferService();
