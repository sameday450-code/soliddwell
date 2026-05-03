import { Router } from 'express';
import { getPlans, getMySubscription, getSubscriptionById } from './subscriptions.controller';
import { authenticate } from '../../middleware/auth';

export const subscriptionRouter = Router();

subscriptionRouter.get('/plans', getPlans);
subscriptionRouter.get('/me', authenticate, getMySubscription);
subscriptionRouter.get('/:id', authenticate, getSubscriptionById);
