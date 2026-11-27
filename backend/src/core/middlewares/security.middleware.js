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
  const allowedOrigins = ENV.CORS_ORIGIN.split(',').map((origin) => origin.trim());
  app.use(
    cors({
      origin(origin, callback) {
        if (
          !origin ||
          allowedOrigins.includes(origin) ||
          origin.endsWith('.trycloudflare.com') ||
          origin.endsWith('.loca.lt')
        ) {
          return callback(null, true);
        }
        return callback(null, false);
      },
      methods: ['GET', 'POST', 'OPTIONS']
    })
  );
}
