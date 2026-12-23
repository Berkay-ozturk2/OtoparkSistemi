import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { USER_KEY, setUnauthorizedHandler } from '../api/client';
import * as authApi from '../api/auth';
import { isDesktop, secureStorage } from '../platform/bridge';
import { ROLES } from './roles';
import { queryClient } from '../queryClient';
import { queryKeys } from '../hooks/queries/keys';

const PRIVATE_QUERY_ROOTS = [queryKeys.operator.all, queryKeys.admin.all, queryKeys.driver.all, queryKeys.subscriptions.all];

const AuthContext = createContext(null);

const DESKTOP_ROLE_ERROR = 'Masaüstü uygulamasına yalnızca Görevli ve Yönetici hesaplarıyla giriş yapılabilir.';

function canUseSession(user) {
  return !isDesktop() || user?.role === ROLES.Operator || user?.role === ROLES.Admin;
}

/** JWT'nin exp alanını okur (imza doğrulaması yapılmaz; yalnızca süre kontrolü) */
function isTokenExpired(token) {
  try {
    const payload = token.split('.')[1];
    if (!payload) return false;
    const json = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    if (!json.exp) return false;
    return json.exp * 1000 < Date.now();
  } catch {
    return false;
  }
}

function loadStored() {
  try {
    const token = secureStorage.getToken();
    const userRaw = localStorage.getItem(USER_KEY);
    const user = userRaw ? JSON.parse(userRaw) : null;
    if (!token || !user || isTokenExpired(token) || !canUseSession(user)) {
      secureStorage.clearToken();
      localStorage.removeItem(USER_KEY);
      return { token: null, user: null };
    }
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }) {
  const [state, setState] = useState(loadStored);
  const [sessionExpired, setSessionExpired] = useState(false);

  const persist = useCallback((token, user) => {
    if (!canUseSession(user)) throw new Error(DESKTOP_ROLE_ERROR);
    secureStorage.setToken(token);
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {
      // depolama kapalı olabilir
    }
    setState({ token, user });
    setSessionExpired(false);
  }, []);

  const logout = useCallback(() => {
    secureStorage.clearToken();
    try {
      localStorage.removeItem(USER_KEY);
    } catch {
      // yok say
    }
    // Kullanıcıya özel önbellek bir sonraki oturuma taşınmasın (herkese açık otopark verisi kalır)
    PRIVATE_QUERY_ROOTS.forEach((queryKey) => queryClient.removeQueries({ queryKey }));
    setState({ token: null, user: null });
  }, []);

  // 401 → oturumu kapat
  useEffect(() => {
    setUnauthorizedHandler(() => {
      logout();
      setSessionExpired(true);
    });
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  // Açılışta kullanıcı bilgisini tazele (rol değişmiş olabilir)
  useEffect(() => {
    if (!state.token) return;
    let cancelled = false;
    authApi
      .getMe()
      .then((user) => {
        if (!cancelled && user && user.role) {
          if (!canUseSession(user)) {
            logout();
            return;
          }
          try {
            localStorage.setItem(USER_KEY, JSON.stringify(user));
          } catch {
            // yok say
          }
          setState((s) => (s.token ? { ...s, user } : s));
        }
      })
      .catch(() => {
        // Ağ hatasında saklanan kullanıcıyla devam edilir; 401 ise handler çıkış yapar.
      });
    return () => {
      cancelled = true;
    };
    // Yalnızca ilk yüklemede / token değiştiğinde
  }, [state.token, logout]);

  const login = useCallback(
    async (email, password) => {
      const res = await authApi.login(email.trim(), password);
      persist(res.token, res.user);
      return res.user;
    },
    [persist],
  );

  /**
   * Başka bir kanaldan alınmış giriş yanıtını ({ token, user }) oturum olarak kullanır.
   * Masaüstündeki kayıtlı hızlı giriş bunu kullanır: istek Rust tarafından atılır, parola WebView'e dönmez.
   */
  const adoptSession = useCallback(
    (res) => {
      if (!res || typeof res.token !== 'string' || !res.token || !res.user || !res.user.role) {
        throw new Error('Sunucu yanıtı beklenmedik biçimde.');
      }
      persist(res.token, res.user);
      return res.user;
    },
    [persist],
  );

  const register = useCallback(
    async (data) => {
      if (isDesktop()) throw new Error(DESKTOP_ROLE_ERROR);
      const res = await authApi.register(data);
      persist(res.token, res.user);
      return res.user;
    },
    [persist],
  );

  const value = useMemo(
    () => ({
      token: state.token,
      user: state.user,
      role: state.user?.role || null,
      isAuthenticated: !!state.token,
      sessionExpired,
      clearSessionExpired: () => setSessionExpired(false),
      hasRole: (...roles) => !!state.user && roles.includes(state.user.role),
      login,
      adoptSession,
      register,
      logout,
    }),
    [state, sessionExpired, login, adoptSession, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth, AuthProvider içinde kullanılmalıdır.');
  return ctx;
}
