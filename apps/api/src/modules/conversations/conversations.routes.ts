import { Router } from 'express';
import { getConversations, createConversation, getConversationById } from './conversations.controller';
import { authenticate } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { createConversationSchema } from '@soliddwell/shared';

export const conversationRouter = Router();

conversationRouter.get('/', authenticate, getConversations);
conversationRouter.post('/', authenticate, validate(createConversationSchema), createConversation);
conversationRouter.get('/:id', authenticate, getConversationById);
