import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess, sendPaginated } from '../../utils/response';
import { NotFoundError, ConflictError } from '../../middleware/error-handler';

export async function getFavorites(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const [favorites, total] = await Promise.all([
      prisma.favorite.findMany({
        where: { userId: req.user!.userId },
        include: {
          property: {
            include: {
              images: { where: { isPrimary: true }, take: 1 },
              _count: { select: { favorites: true } },
            },
          },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.favorite.count({ where: { userId: req.user!.userId } }),
    ]);

    sendPaginated(res, favorites, total, page, limit);
  } catch (error) {
    next(error);
  }
}

export async function addFavorite(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const property = await prisma.property.findUnique({ where: { id: req.params.propertyId } });
    if (!property) throw new NotFoundError('Property');

    const existing = await prisma.favorite.findUnique({
      where: {
        userId_propertyId: {
          userId: req.user!.userId,
          propertyId: req.params.propertyId,
        },
      },
    });

    if (existing) throw new ConflictError('Property already in favorites');

    const favorite = await prisma.favorite.create({
      data: {
        userId: req.user!.userId,
        propertyId: req.params.propertyId,
      },
    });

    sendSuccess(res, favorite, 201, 'Added to favorites');
  } catch (error) {
    next(error);
  }
}

export async function removeFavorite(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await prisma.favorite.delete({
      where: {
        userId_propertyId: {
          userId: req.user!.userId,
          propertyId: req.params.propertyId,
        },
      },
    });

    sendSuccess(res, null, 200, 'Removed from favorites');
  } catch (error) {
    next(error);
  }
}
