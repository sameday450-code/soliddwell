import { Router } from 'express';
import { getMyProfile, updateMyProfile } from './profiles.controller';
import { authenticate } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { updateProfileSchema } from '@soliddwell/shared';

export const profileRouter = Router();

profileRouter.get('/me', authenticate, getMyProfile);
profileRouter.patch('/me', authenticate, validate(updateProfileSchema), updateMyProfile);
