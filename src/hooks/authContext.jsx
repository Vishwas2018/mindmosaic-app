import { createContext, useCallback, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children, initialUser = null, initialIsLoggedIn = false }) {
  const [user, setUser] = useState(initialUser);
  const [isLoggedIn, setIsLoggedIn] = useState(initialIsLoggedIn);

  const login = useCallback((email, _password) => {
    setUser({ email, name: email.split("@")[0], grade: 5 });
    setIsLoggedIn(true);
  }, []);

  const signup = useCallback((name, email, _password, grade) => {
    setUser({ email, name, grade });
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsLoggedIn(false);
  }, []);

  return <AuthContext.Provider value={{ user, isLoggedIn, login, signup, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
