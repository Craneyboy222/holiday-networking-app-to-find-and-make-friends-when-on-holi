import express from 'express';
import { createServer } from 'http';
import next from 'next';
import routes from './app';

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();

  server.use('/api', routes);

  server.all('*', (req, res) => {
    return handle(req, res);
  });

  const httpServer = createServer(server);

  httpServer.listen(3000, () => {
    console.log('> Ready on http://localhost:3000');
  });
});
