// src/database.js
const { Sequelize } = require('sequelize');

// Configuración de Sequelize para usar MySQL
// Parámetros: nombre_base_datos, usuario, contraseña
const sequelize = new Sequelize('crud_multibackend', 'root', '1314799832Ms.', {
  host: 'localhost', // o 127.0.0.1
  dialect: 'mysql',
  logging: false // Cambiar a console.log para ver las consultas SQL en consola
});

module.exports = sequelize;
