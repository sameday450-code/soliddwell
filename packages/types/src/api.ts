export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PropertyFilterQuery extends PaginationQuery {
  search?: string;
  city?: string;
  state?: string;
  country?: string;
  propertyType?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  minSize?: number;
  maxSize?: number;
  isFurnished?: boolean;
  isPetFriendly?: boolean;
  status?: string;
  latitude?: number;
  longitude?: number;
  radiusKm?: number;
  amenities?: string[];
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface SocketEvents {
  NEW_MESSAGE: 'new_message';
  MESSAGE_READ: 'message_read';
  USER_ONLINE: 'user_online';
  USER_OFFLINE: 'user_offline';
  NEW_NOTIFICATION: 'new_notification';
  TYPING: 'typing';
  STOP_TYPING: 'stop_typing';
}
