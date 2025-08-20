import { useState, useEffect } from 'react';
import { useApi } from './useApi';

interface User {
  id: number;
  username: string;
  email: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const api = useApi();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/api/users/me');
        setUser(response.data);
      } catch (err) {
        setError('Failed to fetch user');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [api]);

  const login = async (username: string, password: string) => {
    try {
      setLoading(true);
      const response = await api.post('/api/auth/login', { username, password });
      setUser(response.data.user);
    } catch (err) {
      setError('Login failed');
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
      setUser(null);
    } catch (err) {
      setError('Logout failed');
    }
  };

  return { user, loading, error, login, logout };
};