import { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import * as authApi from '../api/authApi';

const SESSION_KEY = 'travel_diary_session';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // when the app starts we check if there is a saved session (auto-login)
  useEffect(() => {
    async function loadSession() {
      try {
        const saved = await SecureStore.getItemAsync(SESSION_KEY);
        if (saved) {
          const session = JSON.parse(saved);
          setUser(session.user);
          setToken(session.token);
        }
      } catch (err) {
        console.log('Could not load session', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadSession();
  }, []);

  async function saveSession(session) {
    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
    setUser(session.user);
    setToken(session.token);
  }

  async function login(email, password) {
    const session = await authApi.login(email, password);
    await saveSession(session);
  }

  async function register(name, email, password) {
    const session = await authApi.register(name, email, password);
    await saveSession(session);
  }

  async function logout() {
    await SecureStore.deleteItemAsync(SESSION_KEY);
    setUser(null);
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
