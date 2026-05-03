export const APP_CONFIG = {
  name: 'SolidDwell',
  description: 'Real Estate Rental SaaS Platform',
  version: '1.0.0',
  api: {
    prefix: '/api/v1',
    defaultPageSize: 20,
    maxPageSize: 100,
    rateLimitWindow: 15 * 60 * 1000,
    rateLimitMax: 100,
  },
  auth: {
    accessTokenExpiry: '15m',
    refreshTokenExpiry: '7d',
    bcryptSaltRounds: 12,
  },
  upload: {
    maxFileSize: 5 * 1024 * 1024,
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxImagesPerProperty: 10,
  },
  subscription: {
    freeTrialDays: 14,
    maxFreeProperties: 3,
  },
} as const;

export const THEME = {
  colors: {
    background: '#070707',
    backgroundAlt: '#0B0B0F',
    card: '#141414',
    cardAlt: '#18181B',
    accent: '#DFFF00',
    accentHover: '#C8E600',
    textPrimary: '#FFFFFF',
    textSecondary: '#A1A1AA',
    border: '#27272A',
    borderLight: '#3F3F46',
    success: '#22C55E',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    full: '9999px',
  },
} as const;

export const SOCKET_EVENTS = {
  NEW_MESSAGE: 'new_message',
  MESSAGE_READ: 'message_read',
  USER_ONLINE: 'user_online',
  USER_OFFLINE: 'user_offline',
  NEW_NOTIFICATION: 'new_notification',
  TYPING: 'typing',
  STOP_TYPING: 'stop_typing',
  JOIN_CONVERSATION: 'join_conversation',
  LEAVE_CONVERSATION: 'leave_conversation',
} as const;
