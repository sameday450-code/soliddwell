import { Router } from 'express';
import { getNotifications, markNotificationRead, markAllRead } from './notifications.controller';
import { authenticate } from '../../middleware/auth';

export const notificationRouter = Router();

notificationRouter.get('/', authenticate, getNotifications);
notificationRouter.patch('/:id/read', authenticate, markNotificationRead);
notificationRouter.patch('/read-all', authenticate, markAllRead);
