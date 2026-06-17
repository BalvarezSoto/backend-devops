const request = require('supertest');
const app = require('./app');

describe('Pruebas del Backend API', () => {
  
  test('GET / debe responder con texto de bienvenida', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toContain('Backend funcionando');
  });

  test('GET /api/health debe responder con status OK', async () => {
    const response = await request(app).get('/api/health');
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('status', 'OK');
  });

  test('GET /api/data debe devolver la lista de datos', async () => {
    const response = await request(app).get('/api/data');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });
});
