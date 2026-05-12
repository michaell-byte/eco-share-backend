const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Rental = sequelize.define('Rental', {
  start_date: DataTypes.DATE,

  end_date: DataTypes.DATE,

  total_price: DataTypes.INTEGER,

  status: {
    type: DataTypes.ENUM('active', 'returned'),
    defaultValue: 'active'
  }
});

module.exports = Rental;