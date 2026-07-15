// src/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./database');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
// Habilitar CORS para que el frontend de Angular pueda hacer peticiones
app.use(cors());
// Parsear el body de las peticiones a JSON
app.use(express.json());

// Rutas
app.use('/api/products', productRoutes);

// Sincronizar base de datos y arrancar el servidor
// .sync() creará la tabla si no existe en la base de datos compartida SQLite
sequelize.sync().then(() => {
  console.log('Base de datos SQLite conectada y sincronizada.');
  app.listen(PORT, () => {
    console.log(`Backend Node ejecutándose en http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Error al conectar a la base de datos:', err);
});
