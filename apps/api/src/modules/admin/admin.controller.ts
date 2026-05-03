import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess, sendPaginated } from '../../utils/response';
import { NotFoundError } from '../../middleware/error-handler';

export async function getDashboardStats(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const [
      totalUsers,
      totalProperties,
      totalOwners,
      totalCustomers,
      activeListings,
      totalRevenue,
      recentUsers,
      pendingReports,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.property.count(),
      prisma.user.count({ where: { role: 'PROPERTY_OWNER' } }),
      prisma.user.count({ where: { role: 'CUSTOMER' } }),
      prisma.property.count({ where: { status: 'AVAILABLE' } }),
      prisma.payment.aggregate({ where: { status: 'SUCCESS' }, _sum: { amount: true } }),
      prisma.user.findMany({
        include: { profile: true },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
      prisma.reportedListing.count({ where: { status: 'PENDING' } }),
    ]);

    sendSuccess(res, {
      totalUsers,
      totalProperties,
      totalOwners,
      totalCustomers,
      activeListings,
      totalRevenue: recentUsers ? (totalRevenue._sum.amount || 0) : 0,
      pendingReports,
      recentUsers: recentUsers.map((user) => {
        const { passwordHash: _ph, refreshToken: _rt, ...rest } = user;
        return rest;
      }),
    });
  } catch (error) {
    next(error);
  }
}

export async function getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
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
        include: { profile: true, _count: { select: { properties: true } } },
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

export async function suspendUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { isActive: false },
      include: { profile: true },
    });

    await prisma.auditLog.create({
      data: {
        userId: req.user!.userId,
        action: 'USER_SUSPENDED',
        entityType: 'User',
        entityId: req.params.id,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      },
    });

    const { passwordHash: _ph, refreshToken: _rt, ...sanitized } = user;
    sendSuccess(res, sanitized, 200, 'User suspended');
  } catch (error) {
    next(error);
  }
}

export async function activateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { isActive: true },
      include: { profile: true },
    });

    await prisma.auditLog.create({
      data: {
        userId: req.user!.userId,
        action: 'USER_ACTIVATED',
        entityType: 'User',
        entityId: req.params.id,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      },
    });

    const { passwordHash: _ph, refreshToken: _rt, ...sanitized } = user;
    sendSuccess(res, sanitized, 200, 'User activated');
  } catch (error) {
    next(error);
  }
}

export async function getAllProperties(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const status = req.query.status as string | undefined;

    const where: Record<string, unknown> = {};
    if (status) where.status = status;

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        include: {
          images: { where: { isPrimary: true }, take: 1 },
          owner: { include: { profile: { select: { firstName: true, lastName: true } } } },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.property.count({ where }),
    ]);

    sendPaginated(res, properties, total, page, limit);
  } catch (error) {
    next(error);
  }
}

export async function approveProperty(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const property = await prisma.property.update({
      where: { id: req.params.id },
      data: { isVerified: true },
    });

    await prisma.auditLog.create({
      data: {
        userId: req.user!.userId,
        action: 'PROPERTY_APPROVED',
        entityType: 'Property',
        entityId: req.params.id,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      },
    });

    sendSuccess(res, property, 200, 'Property approved');
  } catch (error) {
    next(error);
  }
}

export async function getAuditLogs(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 50;

    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        include: { user: { include: { profile: { select: { firstName: true, lastName: true } } } } },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.auditLog.count(),
    ]);

    sendPaginated(res, logs, total, page, limit);
  } catch (error) {
    next(error);
  }
}

export async function getReportedListings(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const status = req.query.status as string | undefined;

    const where: Record<string, unknown> = {};
    if (status) where.status = status;

    const [reports, total] = await Promise.all([
      prisma.reportedListing.findMany({
        where,
        include: {
          property: { select: { id: true, title: true } },
          reporter: { include: { profile: { select: { firstName: true, lastName: true } } } },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.reportedListing.count({ where }),
    ]);

    sendPaginated(res, reports, total, page, limit);
  } catch (error) {
    next(error);
  }
}

export async function resolveReport(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { status } = req.body;
    const report = await prisma.reportedListing.update({
      where: { id: req.params.id },
      data: {
        status: status || 'RESOLVED',
        resolvedById: req.user!.userId,
        resolvedAt: new Date(),
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: req.user!.userId,
        action: 'REPORT_RESOLVED',
        entityType: 'ReportedListing',
        entityId: req.params.id,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      },
    });

    sendSuccess(res, report, 200, 'Report resolved');
  } catch (error) {
    next(error);
  }
}
