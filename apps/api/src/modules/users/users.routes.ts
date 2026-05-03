import { Router } from 'express';
import { getUsers, getUserById, updateUser } from './users.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const userRouter = Router();

userRouter.get('/', authenticate, authorize('SUPER_ADMIN'), getUsers);
userRouter.get('/:id', authenticate, getUserById);
userRouter.patch('/:id', authenticate, updateUser);
