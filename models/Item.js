const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Item = sequelize.define('Item', {
  name: DataTypes.STRING,

  description: DataTypes.TEXT,

  stock: DataTypes.INTEGER,

  price_per_day: DataTypes.INTEGER,

  status: {
    type: DataTypes.ENUM('available', 'rented'),
    defaultValue: 'available'
  }
});

module.exports = Item;