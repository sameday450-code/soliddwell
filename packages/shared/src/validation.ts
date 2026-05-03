import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  firstName: z.string().min(2, 'First name must be at least 2 characters').max(50),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').max(50),
  role: z.enum(['PROPERTY_OWNER', 'CUSTOMER']).optional().default('CUSTOMER'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const createPropertySchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(200),
  description: z.string().min(20, 'Description must be at least 20 characters').max(5000),
  propertyType: z.enum([
    'APARTMENT', 'HOUSE', 'CONDO', 'TOWNHOUSE', 'STUDIO',
    'VILLA', 'PENTHOUSE', 'DUPLEX', 'COMMERCIAL', 'LAND',
  ]),
  price: z.number().positive('Price must be a positive number'),
  currency: z.string().default('USD'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  country: z.string().min(2, 'Country is required'),
  zipCode: z.string().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  bedrooms: z.number().int().min(0).max(50),
  bathrooms: z.number().int().min(0).max(50),
  size: z.number().positive('Size must be a positive number'),
  sizeUnit: z.string().default('sqft'),
  yearBuilt: z.number().int().min(1800).max(new Date().getFullYear()).optional(),
  isFurnished: z.boolean().default(false),
  isPetFriendly: z.boolean().default(false),
  amenities: z.array(z.string()).optional(),
});

export const updatePropertySchema = createPropertySchema.partial().extend({
  status: z.enum(['AVAILABLE', 'RENTED', 'PENDING', 'HIDDEN']).optional(),
});

export const updateProfileSchema = z.object({
  firstName: z.string().min(2).max(50).optional(),
  lastName: z.string().min(2).max(50).optional(),
  phone: z.string().min(7).max(20).optional(),
  bio: z.string().max(500).optional(),
  address: z.string().max(200).optional(),
  city: z.string().max(100).optional(),
  state: z.string().max(100).optional(),
  country: z.string().max(100).optional(),
  companyName: z.string().max(200).optional(),
  licenseNumber: z.string().max(50).optional(),
});

export const createMessageSchema = z.object({
  conversationId: z.string().uuid(),
  content: z.string().min(1, 'Message cannot be empty').max(2000),
});

export const createConversationSchema = z.object({
  participantId: z.string().uuid(),
  propertyId: z.string().uuid().optional(),
  initialMessage: z.string().min(1).max(2000).optional(),
});

export const createReviewSchema = z.object({
  propertyId: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

export const initiatePaymentSchema = z.object({
  planId: z.string().uuid(),
  provider: z.enum(['PAYSTACK', 'STRIPE']).default('PAYSTACK'),
});

export const reportListingSchema = z.object({
  propertyId: z.string().uuid(),
  reason: z.string().min(5, 'Reason must be at least 5 characters').max(200),
  description: z.string().max(1000).optional(),
});

export const propertyFilterSchema = z.object({
  search: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  propertyType: z.string().optional(),
  minPrice: z.coerce.number().positive().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  bedrooms: z.coerce.number().int().min(0).optional(),
  bathrooms: z.coerce.number().int().min(0).optional(),
  minSize: z.coerce.number().positive().optional(),
  maxSize: z.coerce.number().positive().optional(),
  isFurnished: z.coerce.boolean().optional(),
  isPetFriendly: z.coerce.boolean().optional(),
  status: z.string().optional(),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
  radiusKm: z.coerce.number().positive().optional(),
  amenities: z.array(z.string()).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  sortBy: z.string().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreatePropertyInput = z.infer<typeof createPropertySchema>;
export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type PropertyFilterInput = z.infer<typeof propertyFilterSchema>;
