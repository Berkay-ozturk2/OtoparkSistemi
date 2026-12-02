import { api } from './client';
import type { LoginResponse, RegisterRequest, UserDto } from '../types/domain';

/** Kayıt formu: onay kutuları boş bırakılabilir (false gönderilir) */
export type RegisterInput = Omit<RegisterRequest, 'kvkkAccepted' | 'marketingConsent'> & {
  kvkkAccepted?: boolean | null;
  marketingConsent?: boolean | null;
};

/** POST /api/auth/login → { token, user } */
export function login(email: string, password: string): Promise<LoginResponse> {
  return api.post<LoginResponse>('/api/auth/login', { email, password }, { auth: false });
}

/** POST /api/auth/register → { token, user } (rol Driver) */
export function register({
  fullName,
  email,
  phone,
  password,
  kvkkAccepted,
  marketingConsent,
}: RegisterInput): Promise<LoginResponse> {
  const body: RegisterRequest = {
    fullName,
    email,
    phone,
    password,
    kvkkAccepted: !!kvkkAccepted,
    marketingConsent: !!marketingConsent,
  };
  return api.post<LoginResponse>('/api/auth/register', body, { auth: false });
}

/** GET /api/auth/me → user */
export function getMe(): Promise<UserDto> {
  return api.get<UserDto>('/api/auth/me');
}
