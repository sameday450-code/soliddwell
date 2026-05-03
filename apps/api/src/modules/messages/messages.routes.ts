import { Router } from 'express';
import { sendMessage, markAsRead } from './messages.controller';
import { authenticate } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { createMessageSchema } from '@soliddwell/shared';

export const messageRouter = Router();

messageRouter.post('/', authenticate, validate(createMessageSchema), sendMessage);
messageRouter.patch('/:id/read', authenticate, markAsRead);
