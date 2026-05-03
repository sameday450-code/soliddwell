import {
  UserRole,
  PropertyStatus,
  PropertyType,
  SubscriptionPlanType,
  SubscriptionStatus,
  PaymentStatus,
  PaymentProvider,
  NotificationType,
  AuditAction,
  ReportStatus,
  MessageStatus,
} from './enums';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  profile?: Profile;
}

export interface Profile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
  bio?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  companyName?: string;
  licenseNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Property {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  propertyType: PropertyType;
  status: PropertyStatus;
  price: number;
  currency: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode?: string;
  latitude?: number;
  longitude?: number;
  bedrooms: number;
  bathrooms: number;
  size: number;
  sizeUnit: string;
  yearBuilt?: number;
  isFurnished: boolean;
  isPetFriendly: boolean;
  isVerified: boolean;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
  images?: PropertyImage[];
  amenities?: PropertyAmenity[];
  owner?: User;
}

export interface PropertyImage {
  id: string;
  propertyId: string;
  url: string;
  altText?: string;
  isPrimary: boolean;
  order: number;
  createdAt: Date;
}

export interface PropertyAmenity {
  id: string;
  propertyId: string;
  name: string;
  icon?: string;
}

export interface Favorite {
  id: string;
  userId: string;
  propertyId: string;
  createdAt: Date;
  property?: Property;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  userId: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
  property?: Property;
  user?: User;
}

export interface Conversation {
  id: string;
  participantOneId: string;
  participantTwoId: string;
  propertyId?: string;
  lastMessageAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  participantOne?: User;
  participantTwo?: User;
  property?: Property;
  messages?: Message[];
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  status: MessageStatus;
  createdAt: Date;
  updatedAt: Date;
  sender?: User;
}

export interface Review {
  id: string;
  propertyId: string;
  userId: string;
  rating: number;
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  property?: Property;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  type: SubscriptionPlanType;
  price: number;
  currency: string;
  durationDays: number;
  maxProperties: number;
  features: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  status: SubscriptionStatus;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
  plan?: SubscriptionPlan;
  user?: User;
}

export interface Payment {
  id: string;
  userId: string;
  subscriptionId?: string;
  amount: number;
  currency: string;
  provider: PaymentProvider;
  providerReference: string;
  status: PaymentStatus;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: AuditAction;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

export interface ReportedListing {
  id: string;
  propertyId: string;
  reporterId: string;
  reason: string;
  description?: string;
  status: ReportStatus;
  resolvedById?: string;
  resolvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
