import type { UserRole } from '../types/domain';

export type { UserRole };

export const ROLES = {
  Admin: 'Admin',
  Operator: 'Operator',
  Driver: 'Driver',
} as const satisfies Record<UserRole, UserRole>;

/** Rolü olmayan (giriş yapmamış) kullanıcı için null/undefined da kabul edilir */
type MaybeRole = UserRole | string | null | undefined;

/** Giriş sonrası varsayılan sayfa */
export function homePathForRole(role: MaybeRole, desktop = false): string {
  switch (role) {
    case ROLES.Admin:
      return '/yonetim';
    case ROLES.Operator:
      return desktop ? '/operator/canli-operasyon' : '/operator';
    case ROLES.Driver:
      return '/surucu';
    default:
      return '/';
  }
}

/** Belirli bir yola hangi roller girebilir? (giriş sonrası "from" yönlendirmesi için) */
export function canAccessPath(role: MaybeRole, path: string | null | undefined): boolean {
  if (!path) return false;
  if (path.startsWith('/yonetim')) return role === ROLES.Admin;
  if (path.startsWith('/operator')) return role === ROLES.Operator || role === ROLES.Admin;
  if (path.startsWith('/surucu')) return role === ROLES.Driver;
  return true;
}
