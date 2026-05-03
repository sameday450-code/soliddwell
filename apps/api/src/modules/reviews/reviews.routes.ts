import { Router } from 'express';
import { getPropertyReviews, createReview, deleteReview } from './reviews.controller';
import { authenticate, optionalAuth } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { createReviewSchema } from '@soliddwell/shared';

export const reviewRouter = Router();

reviewRouter.get('/property/:propertyId', optionalAuth, getPropertyReviews);
reviewRouter.post('/', authenticate, validate(createReviewSchema), createReview);
reviewRouter.delete('/:id', authenticate, deleteReview);
