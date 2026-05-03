import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess, sendPaginated } from '../../utils/response';
import { NotFoundError, AppError } from '../../middleware/error-handler';
import { v4 as uuidv4 } from 'uuid';

export async function initiatePayment(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { planId, provider } = req.body;
    const userId = req.user!.userId;

    const plan = await prisma.subscriptionPlan.findUnique({ where: { id: planId } });
    if (!plan) throw new NotFoundError('Subscription Plan');

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true },
    });

    const reference = `SD-${uuidv4().substring(0, 8).toUpperCase()}`;

    const payment = await prisma.payment.create({
      data: {
        userId,
        amount: plan.price,
        currency: plan.currency,
        provider: provider || 'PAYSTACK',
        providerReference: reference,
        status: 'PENDING',
      },
    });

    // In production, this would integrate with Paystack/Stripe API
    // For now, return the payment reference for the client to use
    sendSuccess(res, {
      payment,
      reference,
      amount: plan.price,
      currency: plan.currency,
      email: user?.email,
      planName: plan.name,
    }, 201, 'Payment initiated');
  } catch (error) {
    next(error);
  }
}

export async function verifyPayment(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { reference } = req.body;
    if (!reference) throw new AppError('Payment reference required', 400);

    const payment = await prisma.payment.findUnique({
      where: { providerReference: reference },
    });

    if (!payment) throw new NotFoundError('Payment');

    // In production, verify with Paystack/Stripe API
    // For now, mark as successful and create subscription
    const updatedPayment = await prisma.payment.update({
      where: { id: payment.id },
      data: { status: 'SUCCESS' },
    });

    sendSuccess(res, updatedPayment, 200, 'Payment verified');
  } catch (error) {
    next(error);
  }
}

export async function getPaymentHistory(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const [payments, total] = await Promise.all([
      prisma.payment.findMany({
        where: { userId: req.user!.userId },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.payment.count({ where: { userId: req.user!.userId } }),
    ]);

    sendPaginated(res, payments, total, page, limit);
  } catch (error) {
    next(error);
  }
}
