import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess, sendPaginated } from '../../utils/response';
import { NotFoundError, ForbiddenError, ConflictError } from '../../middleware/error-handler';

export async function getPropertyReviews(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where: { propertyId: req.params.propertyId },
        include: {
          user: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.review.count({ where: { propertyId: req.params.propertyId } }),
    ]);

    sendPaginated(res, reviews, total, page, limit);
  } catch (error) {
    next(error);
  }
}

export async function createReview(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { propertyId, rating, comment } = req.body;

    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property) throw new NotFoundError('Property');

    const existing = await prisma.review.findUnique({
      where: { propertyId_userId: { propertyId, userId: req.user!.userId } },
    });
    if (existing) throw new ConflictError('You have already reviewed this property');

    const review = await prisma.review.create({
      data: { propertyId, userId: req.user!.userId, rating, comment },
      include: {
        user: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
      },
    });

    sendSuccess(res, review, 201, 'Review submitted');
  } catch (error) {
    next(error);
  }
}

export async function deleteReview(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const review = await prisma.review.findUnique({ where: { id: req.params.id } });
    if (!review) throw new NotFoundError('Review');
    if (review.userId !== req.user!.userId && req.user!.role !== 'SUPER_ADMIN') {
      throw new ForbiddenError('Cannot delete this review');
    }

    await prisma.review.delete({ where: { id: req.params.id } });
    sendSuccess(res, null, 200, 'Review deleted');
  } catch (error) {
    next(error);
  }
}
