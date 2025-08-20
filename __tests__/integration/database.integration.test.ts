import supertest from 'supertest';
import app from '../src/app';

const request = supertest(app);

describe('User API', () => {
  it('should create a new user', async () => {
    const response = await request.post('/api/users').send({ username: 'testuser', email: 'test@example.com', password: 'password123' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  it('should retrieve a user profile', async () => {
    const response = await request.get('/api/users/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('username', 'testuser');
  });

  it('should update a user profile', async () => {
    const response = await request.put('/api/users/1').send({ bio: 'Updated bio' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('bio', 'Updated bio');
  });

  it('should delete a user account', async () => {
    const response = await request.delete('/api/users/1');
    expect(response.status).toBe(204);
  });
});