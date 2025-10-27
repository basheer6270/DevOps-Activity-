// tests/user.test.js
const request = require('supertest');
const app = require('../test-app'); // we will create a small wrapper below

// Before running tests ensure DB env points to a test DB or use sqlite in-memory for tests.
// For simplicity this test just checks basic server responses.

describe('User Service basic', () => {
  test('health endpoint', async () => {
    const res = await request('http://localhost:3000').get('/health');
    expect(res.status).toBe(200);
    expect(res.text).toMatch(/User Service OK|User Service/);
  });
});
