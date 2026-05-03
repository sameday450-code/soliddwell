import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../database/prisma';
import { sendSuccess } from '../../utils/response';
import { NotFoundError, ForbiddenError } from '../../middleware/error-handler';
import { getIO } from '../../sockets/socket';
import { SOCKET_EVENTS } from '@soliddwell/config';

export async function sendMessage(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { conversationId, content } = req.body;
    const userId = req.user!.userId;

    const conversation = await prisma.conversationParticipant.findUnique({
      where: { id: conversationId },
    });

    if (!conversation) throw new NotFoundError('Conversation');
    if (conversation.participantOneId !== userId && conversation.participantTwoId !== userId) {
      throw new ForbiddenError('Not a participant');
    }

    const message = await prisma.message.create({
      data: {
        conversationId,
        senderId: userId,
        content,
      },
      include: {
        sender: {
          include: { profile: { select: { firstName: true, lastName: true, avatarUrl: true } } },
        },
      },
    });

    await prisma.conversationParticipant.update({
      where: { id: conversationId },
      data: { lastMessageAt: new Date() },
    });

    const recipientId =
      conversation.participantOneId === userId
        ? conversation.participantTwoId
        : conversation.participantOneId;

    const io = getIO();
    io.to(`conversation:${conversationId}`).emit(SOCKET_EVENTS.NEW_MESSAGE, message);
    io.to(`user:${recipientId}`).emit(SOCKET_EVENTS.NEW_NOTIFICATION, {
      type: 'NEW_MESSAGE',
      conversationId,
      message,
    });

    sendSuccess(res, message, 201, 'Message sent');
  } catch (error) {
    next(error);
  }
}

export async function markAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const message = await prisma.message.findUnique({
      where: { id: req.params.id },
      include: { conversation: true },
    });

    if (!message) throw new NotFoundError('Message');

    const conv = message.conversation;
    if (conv.participantOneId !== req.user!.userId && conv.participantTwoId !== req.user!.userId) {
      throw new ForbiddenError('Access denied');
    }

    const updated = await prisma.message.update({
      where: { id: req.params.id },
      data: { status: 'READ' },
    });

    const io = getIO();
    io.to(`conversation:${message.conversationId}`).emit(SOCKET_EVENTS.MESSAGE_READ, {
      messageId: updated.id,
      readBy: req.user!.userId,
    });

    sendSuccess(res, updated);
  } catch (error) {
    next(error);
  }
}
