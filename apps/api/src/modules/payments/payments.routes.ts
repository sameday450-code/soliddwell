import { Router } from 'express';
import { initiatePayment, verifyPayment, getPaymentHistory } from './payments.controller';
import { authenticate } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { initiatePaymentSchema } from '@soliddwell/shared';

export const paymentRouter = Router();

paymentRouter.post('/initiate', authenticate, validate(initiatePaymentSchema), initiatePayment);
paymentRouter.post('/verify', authenticate, verifyPayment);
paymentRouter.get('/history', authenticate, getPaymentHistory);
