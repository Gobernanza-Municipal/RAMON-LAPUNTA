import { Router } from 'express';
import { getPortalData } from './portal.controller.js';

export const portalRouter = Router();

portalRouter.get('/', getPortalData);
