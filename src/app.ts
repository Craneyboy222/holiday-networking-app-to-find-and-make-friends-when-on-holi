import express from 'express';
import bodyParser from 'body-parser';
import jwt from 'jsonwebtoken';

const app = express();
app.use(bodyParser.json());

// Middleware for checking JWT
app.use((req, res, next) => {
  const token = req.headers['authorization'];
  if (token) {
    jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded) => {
      if (err) {
        return res.status(401).send('Invalid Token');
      } else {
        req.user = decoded;
        next();
      }
    });
  } else {
    res.status(401).send('No Token Provided');
  }
});

export default app;
