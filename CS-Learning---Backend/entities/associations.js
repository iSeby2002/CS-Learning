const User = require('./User');
const Course = require('./Course');
const Enrollment = require('./Enrollment');
const Offer = require('./Offer');

// Relation between Course - User (Professor)
Course.belongsTo(User, { foreignKey: 'professorId' });
User.hasMany(Course, { foreignKey: 'professorId' });

// Relation between Enrollment - User (Student)
Enrollment.belongsTo(User, { foreignKey: 'studentId' });
User.hasMany(Enrollment, { foreignKey: 'studentId' });

// Relation between Enrollment - Course
Enrollment.belongsTo(Course, { foreignKey: 'courseId' });
Course.hasMany(Enrollment, { foreignKey: 'courseId' });

// Relation between Offer - Course
Offer.belongsTo(Course, { foreignKey: 'courseId' });
Course.hasOne(Offer, { foreignKey: 'courseId' });

module.exports = {
    User,
    Course,
    Enrollment,
    Offer,
};
