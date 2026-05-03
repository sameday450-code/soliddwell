import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess, sendPaginated } from '../../utils/response';
import { NotFoundError, ForbiddenError } from '../../middleware/error-handler';

export async function getUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const role = req.query.role as string | undefined;
    const search = req.query.search as string | undefined;

    const where: Record<string, unknown> = {};
    if (role) where.role = role;
    if (search) {
      where.OR = [
        { email: { contains: search, mode: 'insensitive' } },
        { profile: { firstName: { contains: search, mode: 'insensitive' } } },
        { profile: { lastName: { contains: search, mode: 'insensitive' } } },
      ];
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: { profile: true },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    const sanitized = users.map((user) => {
      const { passwordHash: _ph, refreshToken: _rt, ...rest } = user;
      return rest;
    });
    sendPaginated(res, sanitized, total, page, limit);
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      include: { profile: true },
    });

    if (!user) throw new NotFoundError('User');

    const { passwordHash: _ph, refreshToken: _rt, ...sanitized } = user;
    sendSuccess(res, sanitized);
  } catch (error) {
    next(error);
  }
}

export async function updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (req.user!.userId !== req.params.id && req.user!.role !== 'SUPER_ADMIN') {
      throw new ForbiddenError('Cannot update another user');
    }

    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: req.body,
      include: { profile: true },
    });

    const { passwordHash: _ph, refreshToken: _rt, ...sanitized } = user;
    sendSuccess(res, sanitized);
  } catch (error) {
    next(error);
  }
}
