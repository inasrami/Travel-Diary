import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// temporary fake login, real login with API comes in the next commit
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  function login() {
    setUser({ id: '1', name: 'Test User', email: 'test@test.com' });
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
