const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Course = sequelize.define('Course', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    title: DataTypes.STRING,
    description: DataTypes.STRING,
    domainOfInterest: DataTypes.STRING,
    startDate: DataTypes.DATE,
    endDate: DataTypes.DATE,
    sessionsNumber: DataTypes.INTEGER,
    price: DataTypes.INTEGER,
    availability: DataTypes.INTEGER,
    languages: DataTypes.STRING,
    professorId: {
        type: DataTypes.UUID,
        allowNull: false, // cheie străină către utilizator
    }
}, {
    tableName: 'curs',
    timestamps: false,
});

module.exports = Course;
