const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Enrollment = sequelize.define('Enrollment', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    studentId: {
        type: DataTypes.UUID,
        allowNull: false, // cheie străină către utilizator
    },
    courseId: {
        type: DataTypes.UUID,
        allowNull: false, // cheie străină către curs
    },
    startDate: DataTypes.DATE,
}, {
    tableName: 'inrolare',
    timestamps: false,
});

module.exports = Enrollment;
