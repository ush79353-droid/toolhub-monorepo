import { Router } from 'express';
import { authenticateAdmin } from '../../middleware/auth.middleware';
import { contactRateLimiter } from '../../middleware/rate-limit.middleware';
import { getAdminContacts, patchAdminContact, postPublicContact } from './contact.controller';

export const publicContactRouter = Router();
publicContactRouter.post('/', contactRateLimiter, postPublicContact);

export const adminContactRouter = Router();
adminContactRouter.use(authenticateAdmin);
adminContactRouter.get('/', getAdminContacts);
adminContactRouter.patch('/:id', patchAdminContact);
