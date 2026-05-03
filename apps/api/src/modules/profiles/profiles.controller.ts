import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess } from '../../utils/response';
import { NotFoundError } from '../../middleware/error-handler';

export async function getMyProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: req.user!.userId },
    });

    if (!profile) throw new NotFoundError('Profile');

    sendSuccess(res, profile);
  } catch (error) {
    next(error);
  }
}

export async function updateMyProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const profile = await prisma.profile.update({
      where: { userId: req.user!.userId },
      data: req.body,
    });

    sendSuccess(res, profile, 200, 'Profile updated successfully');
  } catch (error) {
    next(error);
  }
}
