import { useState, useMemo } from "react";
import { AuthContext } from "./AuthContextValue";

// Initialize user state from localStorage
const initializeUser = () => {
  const savedUser = localStorage.getItem("user");
  if (savedUser) {
    try {
      return JSON.parse(savedUser);
    } catch (error) {
      console.error("Failed to parse saved user data:", error);
      localStorage.removeItem("user");
    }
  }
  return null;
};

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(initializeUser);
  const [islogin, setIsLogin] = useState(() => initializeUser() !== null);

  const login = (username) => {
    const userData = { name: username };
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    setIsLogin(true);
  };

  const logout = () => {
    setUser(null);
    setIsLogin(false);
    localStorage.removeItem("user");
  };

  const value = useMemo(() => ({ user, login, logout, islogin }), [user, islogin]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
