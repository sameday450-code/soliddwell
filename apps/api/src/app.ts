import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { env } from './config/env';
import { errorHandler } from './middleware/error-handler';
import { authRouter } from './modules/auth/auth.routes';
import { userRouter } from './modules/users/users.routes';
import { profileRouter } from './modules/profiles/profiles.routes';
import { propertyRouter } from './modules/properties/properties.routes';
import { favoriteRouter } from './modules/favorites/favorites.routes';
import { conversationRouter } from './modules/conversations/conversations.routes';
import { messageRouter } from './modules/messages/messages.routes';
import { reviewRouter } from './modules/reviews/reviews.routes';
import { notificationRouter } from './modules/notifications/notifications.routes';
import { subscriptionRouter } from './modules/subscriptions/subscriptions.routes';
import { paymentRouter } from './modules/payments/payments.routes';
import { adminRouter } from './modules/admin/admin.routes';
import { uploadRouter } from './modules/uploads/uploads.routes';

const app = express();

// Security
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN.split(','),
    credentials: true,
  }),
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, error: 'Too many requests, please try again later' },
});
app.use('/api/', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// Health check
app.get('/api/v1/health', (_req, res) => {
  res.json({ success: true, message: 'SolidDwell API is running', timestamp: new Date().toISOString() });
});

// API routes
const API_PREFIX = '/api/v1';
app.use(`${API_PREFIX}/auth`, authRouter);
app.use(`${API_PREFIX}/users`, userRouter);
app.use(`${API_PREFIX}/profiles`, profileRouter);
app.use(`${API_PREFIX}/properties`, propertyRouter);
app.use(`${API_PREFIX}/favorites`, favoriteRouter);
app.use(`${API_PREFIX}/conversations`, conversationRouter);
app.use(`${API_PREFIX}/messages`, messageRouter);
app.use(`${API_PREFIX}/reviews`, reviewRouter);
app.use(`${API_PREFIX}/notifications`, notificationRouter);
app.use(`${API_PREFIX}/subscriptions`, subscriptionRouter);
app.use(`${API_PREFIX}/payments`, paymentRouter);
app.use(`${API_PREFIX}/admin`, adminRouter);
app.use(`${API_PREFIX}/uploads`, uploadRouter);

// Error handler
app.use(errorHandler);

export { app };
