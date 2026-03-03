require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'educacion_dual_edomex',
});

pool.on('error', (err) => {
  console.error('Error en el pool de conexiones:', err);
});

module.exports = pool;
