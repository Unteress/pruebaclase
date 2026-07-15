// src/models/Product.js
const { DataTypes } = require('sequelize');
const sequelize = require('../database');

// Definición del modelo Product.
// Sequelize creará la tabla 'products' automáticamente (en plural).
const Product = sequelize.define('Product', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(8, 2),
    allowNull: false
  }
}, {
  // Laravel por defecto espera los campos created_at y updated_at,
  // así que configuramos Sequelize para que use esos mismos nombres
  // en lugar de createdAt y updatedAt.
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  tableName: 'products'
});

module.exports = Product;
