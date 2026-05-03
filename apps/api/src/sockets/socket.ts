import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { JwtPayload } from '../middleware/auth';
import { SOCKET_EVENTS } from '@soliddwell/config';

let io: Server;

export function initializeSocketServer(httpServer: HttpServer): Server {
  io = new Server(httpServer, {
    cors: {
      origin: env.CORS_ORIGIN.split(','),
      credentials: true,
    },
    pingTimeout: 60000,
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication required'));
    }

    try {
      const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
      (socket as Socket & { user: JwtPayload }).user = decoded;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    const user = (socket as Socket & { user: JwtPayload }).user;
    console.log(`User connected: ${user.userId}`);

    socket.join(`user:${user.userId}`);

    socket.broadcast.emit(SOCKET_EVENTS.USER_ONLINE, { userId: user.userId });

    socket.on(SOCKET_EVENTS.JOIN_CONVERSATION, (conversationId: string) => {
      socket.join(`conversation:${conversationId}`);
    });

    socket.on(SOCKET_EVENTS.LEAVE_CONVERSATION, (conversationId: string) => {
      socket.leave(`conversation:${conversationId}`);
    });

    socket.on(SOCKET_EVENTS.TYPING, (data: { conversationId: string }) => {
      socket.to(`conversation:${data.conversationId}`).emit(SOCKET_EVENTS.TYPING, {
        userId: user.userId,
        conversationId: data.conversationId,
      });
    });

    socket.on(SOCKET_EVENTS.STOP_TYPING, (data: { conversationId: string }) => {
      socket.to(`conversation:${data.conversationId}`).emit(SOCKET_EVENTS.STOP_TYPING, {
        userId: user.userId,
        conversationId: data.conversationId,
      });
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${user.userId}`);
      socket.broadcast.emit(SOCKET_EVENTS.USER_OFFLINE, { userId: user.userId });
    });
  });

  console.log('Socket.IO server initialized');
  return io;
}

export function getIO(): Server {
  if (!io) {
    throw new Error('Socket.IO not initialized');
  }
  return io;
}
