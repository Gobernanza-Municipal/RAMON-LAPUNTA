import helmet from 'helmet';
import cors from 'cors';
import { ENV } from '../config/env.js';

export function applySecurityMiddlewares(app) {
  app.disable('x-powered-by');
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' }
    })
  );
  app.use((_req, res, next) => {
    res.removeHeader('Server');
    next();
  });
  app.use(
    cors({
      origin: ENV.CORS_ORIGIN.split(',').map((origin) => origin.trim()),
      methods: ['GET', 'POST', 'OPTIONS']
    })
  );
}
