import { rest } from 'msw';

export const handlers = [
  rest.get('/api/users', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({ users: [{ id: 1, username: 'testuser' }, { id: 2, username: 'frienduser' }] })
    );
  }),
  rest.post('/api/users', (req, res, ctx) => {
    return res(ctx.status(201), ctx.json({ id: 3, username: req.body.username }));
  }),
];