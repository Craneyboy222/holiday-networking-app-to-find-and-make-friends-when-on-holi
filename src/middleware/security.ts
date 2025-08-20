import helmet from 'helmet';
import xss from 'xss-clean';
import express from 'express';

const securityMiddleware = express.Router();

securityMiddleware.use(helmet());
securityMiddleware.use(xss());

export default securityMiddleware;