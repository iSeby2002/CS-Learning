const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Offer = sequelize.define('Offer', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    courseId: {
        type: DataTypes.UUID,
        allowNull: false, // cheie străină către curs
    },
    discount: DataTypes.INTEGER,
}, {
    tableName: 'oferta',
    timestamps: false,
});

module.exports = Offer;
