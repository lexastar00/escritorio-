require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db/pool');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas de prueba
app.get('/api/health', async (req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is running'
  });
});

// Auth routes placeholder
app.post('/api/auth/login', (req, res) => {
  res.json({ message: 'Login endpoint - coming soon' });
});

app.post('/api/auth/register', (req, res) => {
  res.json({ message: 'Register endpoint - coming soon' });
});

// Students routes placeholder
app.get('/api/students', async (req, res) => {
  res.json([
    { id: 1, nombre: 'Juan Pérez', email: 'juan@test.com' },
    { id: 2, nombre: 'María García', email: 'maria@test.com' }
  ]);
});

// Companies routes placeholder
app.get('/api/companies', async (req, res) => {
  res.json([
    { id: 1, nombre: 'Empresa A', ciudad: 'México' },
    { id: 2, nombre: 'Empresa B', ciudad: 'Monterrey' }
  ]);
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  🎓 Backend Educación Dual            ║
║  Puerto: ${PORT}                         ║
║  API: http://localhost:${PORT}/api     ║
║  Health: http://localhost:${PORT}/api/health ║
╚════════════════════════════════════════╝
  `);
});
