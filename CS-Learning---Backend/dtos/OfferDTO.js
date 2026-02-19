class OfferDTO {
    constructor(course, offer) {
        this.id = offer.id;
        this.courseId = offer.courseId;
        this.discount = offer.discount;
        this.course = course;
        this.newPrice = Math.floor(course.price * (100 - offer.discount) / 100);
    }
}

module.exports = OfferDTO;
