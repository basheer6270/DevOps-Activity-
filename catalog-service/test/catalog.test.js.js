const request = require('supertest');
const appUrl = 'http://localhost:8080';

describe('Catalog basic', () => {
  test('health', async () => {
    const res = await request(appUrl).get('/health');
    expect(res.status).toBe(200);
  });
});
