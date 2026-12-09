import { api } from '../../../lib/axios';
import type { ApiResponse } from '../../../types/api.types';
import type {
  RegisterInfluencerRequest,
  InfluencerAuthResponseData,
} from '../../../types/auth.types';

/**
 * Register a new influencer account.
 * POST /api/influencer/auth/register
 */
export async function registerInfluencer(
  payload: RegisterInfluencerRequest,
): Promise<ApiResponse<InfluencerAuthResponseData>> {
  const response = await api.post<ApiResponse<InfluencerAuthResponseData>>(
    '/influencer/auth/register',
    payload,
  );
  return response.data;
}
