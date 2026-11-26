import { Router } from 'express';
import { contactRateLimiter } from '../../core/middlewares/rateLimit.middleware.js';
import { registrarContacto } from './contacto.controller.js';

export const contactoRouter = Router();

contactoRouter.post('/', contactRateLimiter, registrarContacto);
