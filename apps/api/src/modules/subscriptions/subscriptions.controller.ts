import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess } from '../../utils/response';
import { NotFoundError } from '../../middleware/error-handler';

export async function getPlans(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const plans = await prisma.subscriptionPlan.findMany({
      where: { isActive: true },
      orderBy: { price: 'asc' },
    });

    sendSuccess(res, plans);
  } catch (error) {
    next(error);
  }
}

export async function getMySubscription(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const subscription = await prisma.subscription.findFirst({
      where: { userId: req.user!.userId, status: 'ACTIVE' },
      include: { plan: true },
      orderBy: { createdAt: 'desc' },
    });

    sendSuccess(res, subscription);
  } catch (error) {
    next(error);
  }
}

export async function getSubscriptionById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const subscription = await prisma.subscription.findUnique({
      where: { id: req.params.id },
      include: { plan: true },
    });

    if (!subscription) throw new NotFoundError('Subscription');

    sendSuccess(res, subscription);
  } catch (error) {
    next(error);
  }
}
