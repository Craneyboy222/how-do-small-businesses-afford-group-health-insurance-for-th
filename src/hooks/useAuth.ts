import { useState, useEffect } from 'react';
import { useApi } from './useApi';
import jwt_decode from 'jwt-decode';

interface AuthState {
  user: { id: number; name: string; email: string; role: 'employee' | 'admin' } | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>({ user: null, token: null, loading: false, error: null });
  const api = useApi();

  const login = async (email: string, password: string) => {
    setAuth({ ...auth, loading: true });
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token } = response.data;
      const decoded: any = jwt_decode(token);
      setAuth({
        user: { id: decoded.id, name: decoded.name, email: decoded.email, role: decoded.role },
        token,
        loading: false,
        error: null
      });
      localStorage.setItem('authToken', token);
    } catch (error) {
      setAuth({ ...auth, loading: false, error: 'Login failed' });
    }
  };

  const logout = () => {
    setAuth({ user: null, token: null, loading: false, error: null });
    localStorage.removeItem('authToken');
  };

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      const decoded: any = jwt_decode(token);
      setAuth({
        user: { id: decoded.id, name: decoded.name, email: decoded.email, role: decoded.role },
        token,
        loading: false,
        error: null
      });
    }
  }, []);

  return { auth, login, logout };
}