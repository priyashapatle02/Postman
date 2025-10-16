const request = require('supertest');
const app = require('../index');

describe('Auth Routes', () => {
  test('should return 400 if signup fields are missing', async () => {
    const res = await request(app)
      .post('/auth/signup')
      .send({});
    expect(res.statusCode).toBe(400);
  });
});
