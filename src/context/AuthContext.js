import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const STORAGE_KEY = "auth_user";

const DEFAULT_USER = {
  email: "admin@gmail.com",
  password: "admin123",
};

export const AuthProvider = ({ children }) => {
  const storedUser = JSON.parse(localStorage.getItem(STORAGE_KEY));

  const [user, setUser] = useState(storedUser || DEFAULT_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const login = (email, password) => {
    if (email === user.email && password === user.password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const resetPassword = (email, newPassword) => {
    if (email === user.email) {
      const updatedUser = { ...user, password: newPassword };
      setUser(updatedUser);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ login, logout, resetPassword, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);


