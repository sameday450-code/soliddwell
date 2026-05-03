import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess, sendPaginated } from '../../utils/response';
import { NotFoundError, ForbiddenError } from '../../middleware/error-handler';
import { v4 as uuidv4 } from 'uuid';

export async function getConversations(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const userId = req.user!.userId;

    const where = {
      OR: [
        { participantOneId: userId },
        { participantTwoId: userId },
      ],
    };

    const [conversations, total] = await Promise.all([
      prisma.conversationParticipant.findMany({
        where,
        include: {
          participantOne: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
          participantTwo: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
          property: { select: { id: true, title: true, slug: true } },
          messages: { orderBy: { createdAt: 'desc' }, take: 1 },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { lastMessageAt: { sort: 'desc', nulls: 'last' } },
      }),
      prisma.conversationParticipant.count({ where }),
    ]);

    sendPaginated(res, conversations, total, page, limit);
  } catch (error) {
    next(error);
  }
}

export async function createConversation(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { participantId, propertyId, initialMessage } = req.body;
    const userId = req.user!.userId;

    const existing = await prisma.conversationParticipant.findFirst({
      where: {
        OR: [
          { participantOneId: userId, participantTwoId: participantId, propertyId },
          { participantOneId: participantId, participantTwoId: userId, propertyId },
        ],
      },
    });

    if (existing) {
      sendSuccess(res, existing, 200, 'Conversation already exists');
      return;
    }

    const conversationId = uuidv4();
    const conversation = await prisma.conversationParticipant.create({
      data: {
        id: conversationId,
        conversationId,
        participantOneId: userId,
        participantTwoId: participantId,
        propertyId,
        messages: initialMessage
          ? { create: { senderId: userId, content: initialMessage } }
          : undefined,
        lastMessageAt: initialMessage ? new Date() : undefined,
      },
      include: {
        participantOne: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
        participantTwo: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
        messages: true,
      },
    });

    sendSuccess(res, conversation, 201, 'Conversation created');
  } catch (error) {
    next(error);
  }
}

export async function getConversationById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.user!.userId;

    const conversation = await prisma.conversationParticipant.findUnique({
      where: { id: req.params.id },
      include: {
        participantOne: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
        participantTwo: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
        property: { select: { id: true, title: true, slug: true } },
        messages: {
          include: { sender: { include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } } } },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!conversation) throw new NotFoundError('Conversation');
    if (conversation.participantOneId !== userId && conversation.participantTwoId !== userId) {
      throw new ForbiddenError('Access denied');
    }

    sendSuccess(res, conversation);
  } catch (error) {
    next(error);
  }
}
