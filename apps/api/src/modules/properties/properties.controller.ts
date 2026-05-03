import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess, sendPaginated } from '../../utils/response';
import { NotFoundError, ForbiddenError } from '../../middleware/error-handler';
import { slugify } from '@soliddwell/shared';

export async function getProperties(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const {
      search, city, state, country, propertyType,
      minPrice, maxPrice, bedrooms, bathrooms,
      minSize, maxSize, isFurnished, isPetFriendly,
      status, page, limit, sortBy, sortOrder,
    } = req.query as Record<string, string | undefined>;

    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 20;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: Record<string, any> = {
      status: status || 'AVAILABLE',
    };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { address: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (city) where.city = { contains: city, mode: 'insensitive' };
    if (state) where.state = { contains: state, mode: 'insensitive' };
    if (country) where.country = { contains: country, mode: 'insensitive' };
    if (propertyType) where.propertyType = propertyType;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = Number(minPrice);
      if (maxPrice) where.price.lte = Number(maxPrice);
    }
    if (bedrooms) where.bedrooms = { gte: Number(bedrooms) };
    if (bathrooms) where.bathrooms = { gte: Number(bathrooms) };
    if (minSize || maxSize) {
      where.size = {};
      if (minSize) where.size.gte = Number(minSize);
      if (maxSize) where.size.lte = Number(maxSize);
    }
    if (isFurnished !== undefined) where.isFurnished = isFurnished === 'true';
    if (isPetFriendly !== undefined) where.isPetFriendly = isPetFriendly === 'true';

    const sortField = sortBy || 'createdAt';
    const sortDir = sortOrder || 'desc';
    const orderBy = { [sortField]: sortDir };

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        include: {
          images: { orderBy: { order: 'asc' }, take: 5 },
          amenities: true,
          owner: {
            include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } },
          },
          _count: { select: { favorites: true, reviews: true } },
        },
        skip: (pageNum - 1) * limitNum,
        take: limitNum,
        orderBy,
      }),
      prisma.property.count({ where }),
    ]);

    sendPaginated(res, properties, total, pageNum, limitNum);
  } catch (error) {
    next(error);
  }
}

export async function getPropertyById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const property = await prisma.property.findUnique({
      where: { id: req.params.id },
      include: {
        images: { orderBy: { order: 'asc' } },
        amenities: true,
        owner: {
          include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true, phone: true, companyName: true } } },
        },
        reviews: {
          include: { user: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } } },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        _count: { select: { favorites: true, reviews: true } },
      },
    });

    if (!property) throw new NotFoundError('Property');

    await prisma.property.update({
      where: { id: req.params.id },
      data: { viewCount: { increment: 1 } },
    });

    sendSuccess(res, property);
  } catch (error) {
    next(error);
  }
}

export async function createProperty(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { amenities, ...data } = req.body;
    const slug = `${slugify(data.title)}-${Date.now().toString(36)}`;

    const property = await prisma.property.create({
      data: {
        ...data,
        slug,
        ownerId: req.user!.userId,
        amenities: amenities
          ? {
              create: amenities.map((name: string) => ({ name })),
            }
          : undefined,
      },
      include: {
        images: true,
        amenities: true,
      },
    });

    sendSuccess(res, property, 201, 'Property created successfully');
  } catch (error) {
    next(error);
  }
}

export async function updateProperty(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const existing = await prisma.property.findUnique({
      where: { id: req.params.id },
    });

    if (!existing) throw new NotFoundError('Property');
    if (existing.ownerId !== req.user!.userId && req.user!.role !== 'SUPER_ADMIN') {
      throw new ForbiddenError('Cannot update this property');
    }

    const { amenities, ...data } = req.body;

    const property = await prisma.property.update({
      where: { id: req.params.id },
      data,
      include: {
        images: true,
        amenities: true,
      },
    });

    if (amenities) {
      await prisma.propertyAmenity.deleteMany({ where: { propertyId: property.id } });
      await prisma.propertyAmenity.createMany({
        data: amenities.map((name: string) => ({ propertyId: property.id, name })),
      });
    }

    sendSuccess(res, property, 200, 'Property updated successfully');
  } catch (error) {
    next(error);
  }
}

export async function deleteProperty(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const existing = await prisma.property.findUnique({
      where: { id: req.params.id },
    });

    if (!existing) throw new NotFoundError('Property');
    if (existing.ownerId !== req.user!.userId && req.user!.role !== 'SUPER_ADMIN') {
      throw new ForbiddenError('Cannot delete this property');
    }

    await prisma.property.delete({ where: { id: req.params.id } });

    sendSuccess(res, null, 200, 'Property deleted successfully');
  } catch (error) {
    next(error);
  }
}
