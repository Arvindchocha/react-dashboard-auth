import { useContext } from "react";
import { AuthContext } from "../context/AuthContextValue";

/**
 * Custom hook to use authentication context
 * @returns {Object} Authentication context with user, login, and logout
 */
export function useAuth() {
  return useContext(AuthContext);
}
