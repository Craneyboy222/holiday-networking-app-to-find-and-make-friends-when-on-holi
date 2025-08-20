import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  test('should create a new user', async () => {
    const response = await request(app).post('/api/users').send({
      username: 'newuser',
      password: 'password',
      email: 'newuser@example.com',
    });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('should retrieve a list of users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
});