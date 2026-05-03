import { PropertyType, UserRole } from './enums';

export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: UserRole;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface CreatePropertyDto {
  title: string;
  description: string;
  propertyType: PropertyType;
  price: number;
  currency?: string;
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
  sizeUnit?: string;
  yearBuilt?: number;
  isFurnished?: boolean;
  isPetFriendly?: boolean;
  amenities?: string[];
}

export interface UpdatePropertyDto extends Partial<CreatePropertyDto> {
  status?: string;
}

export interface UpdateProfileDto {
  firstName?: string;
  lastName?: string;
  phone?: string;
  bio?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  companyName?: string;
  licenseNumber?: string;
}

export interface CreateMessageDto {
  conversationId: string;
  content: string;
}

export interface CreateConversationDto {
  participantId: string;
  propertyId?: string;
  initialMessage?: string;
}

export interface CreateReviewDto {
  propertyId: string;
  rating: number;
  comment?: string;
}

export interface InitiatePaymentDto {
  planId: string;
  provider?: string;
}

export interface ReportListingDto {
  propertyId: string;
  reason: string;
  description?: string;
}
