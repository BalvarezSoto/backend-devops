const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Ruta básica de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', uptime: process.uptime(), timestamp: Date.now() });
});

// Ruta con datos de ejemplo para el frontend
app.get('/api/data', (req, res) => {
  res.json([
    { id: 1, name: 'Elemento A', description: 'Descripción del elemento A desde el backend.' },
    { id: 2, name: 'Elemento B', description: 'Descripción del elemento B desde el backend.' },
    { id: 3, name: 'Elemento C', description: 'Descripción del elemento C desde el backend.' }
  ]);
});

// Ruta raíz
app.get('/', (req, res) => {
  res.send('¡Backend funcionando para SonarQube y Jenkins!');
});

module.exports = app;
