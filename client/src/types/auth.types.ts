import type { ApiResponse, ApiErrorResponse } from './api.types';

// ==========================================
// Roles & Status Unions
// ==========================================

export type Role = 'admin' | 'brand' | 'influencer';

export type InfluencerStatus = 'active' | 'blocked' | 'pending' | 'suspended';

export type BrandStatus = 'pending' | 'active' | 'blocked' | 'suspended';

export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';

// ==========================================
// Influencer DTOs (Verified from server/src/dto/influencer/influencer-auth.dto.ts)
// ==========================================

export interface InfluencerPublicResponseDTO {
  id: string;
  name: string;
  email: string;
  niche?: string;
  profilePictureUrl?: string;
  verified: boolean;
  status: InfluencerStatus;
  ratingAverage: number;
  ratingCount: number;
  totalCampaignsCompleted: number;
  profileCompletionPercentage: number;
  createdAt: string;
  updatedAt?: string;
}

export interface InfluencerSecureResponseDTO extends InfluencerPublicResponseDTO {
  phone?: string;
  city?: string;
  country: string;
  totalEarnings: number;
  responseRate: number;
  completionRate: number;
}

/**
 * Influencer registration payload.
 * Matches backend RegisterInfluencerSchema: { name, email, password }
 * Note: Does not accept country or profile metadata during initial registration.
 */
export interface RegisterInfluencerRequest {
  name: string;
  email: string;
  password: string;
}

/**
 * Influencer login payload.
 * Matches backend LoginInfluencerSchema: { email, password }
 */
export interface LoginInfluencerRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordInfluencerRequest {
  email: string;
}

/**
 * Influencer reset password payload.
 * Matches backend ResetPasswordSchema: uses field 'password'
 */
export interface ResetPasswordInfluencerRequest {
  token: string;
  password: string;
  confirmPassword: string;
}

/**
 * Payload returned in data envelope upon successful influencer registration/login.
 */
export interface InfluencerAuthResponseData {
  influencer: InfluencerSecureResponseDTO;
  accessToken: string;
  refreshToken: string;
}

// ==========================================
// Brand DTOs (Verified from server/src/dto/brand/brand-auth.dto.ts)
// ==========================================

export interface BrandPublicResponseDTO {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  website?: string | null;
  industry?: string | null;
  companySize?: string | null;
  status: BrandStatus;
  verified: boolean;
  verificationStatus: VerificationStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface BrandSecureResponseDTO extends BrandPublicResponseDTO {}

/**
 * Brand registration payload.
 * Matches backend RegisterBrandSchema: { name, email, password, phone?, website?, industry?, companySize? }
 */
export interface RegisterBrandRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
  website?: string;
  industry?: string;
  companySize?: string;
}

/**
 * Brand login payload.
 * Matches backend LoginBrandSchema: { email, password }
 */
export interface LoginBrandRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordBrandRequest {
  email: string;
}

/**
 * Brand reset password payload.
 * Matches backend ResetPasswordSchema: uses field 'newPassword' (NOT 'password')
 */
export interface ResetPasswordBrandRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

/**
 * Payload returned in data envelope upon successful brand registration/login.
 */
export interface BrandAuthResponseData {
  brand: BrandSecureResponseDTO;
  accessToken: string;
  refreshToken: string;
}

// ==========================================
// Generic Message Response (e.g. forgot-password, reset-password)
// ==========================================

export interface MessageResponseDTO {
  message: string;
}

// ==========================================
// Authenticated User Session (Clean Discriminated Union)
// Safe client-side session state; contains NO passwords or raw tokens.
// ==========================================

export interface AuthenticatedInfluencer {
  role: 'influencer';
  profile: InfluencerSecureResponseDTO;
}

export interface AuthenticatedBrand {
  role: 'brand';
  profile: BrandSecureResponseDTO;
}

export type AuthenticatedUser = AuthenticatedInfluencer | AuthenticatedBrand;

// Re-export standard API envelopes for convenient cross-layer imports
export type { ApiResponse, ApiErrorResponse };
