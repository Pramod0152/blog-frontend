import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";

/**
 * Hook that ensures authentication state is always in sync with localStorage
 * This hook runs on every render to check if the auth state needs updating
 */
export const useAuthStateSync = () => {
  const { accessToken, isAuthenticated, setAccessToken, initializeAuth } =
    useAuthStore();

  useEffect(() => {
    const storedToken = localStorage.getItem("accessToken");

    // If localStorage has a token but store doesn't, update store
    if (storedToken && !accessToken) {
      setAccessToken(storedToken);
    }

    // If store has a token but localStorage doesn't, clear store
    if (accessToken && !storedToken) {
      setAccessToken(null);
    }

    // If stored token differs from store token, update store
    if (storedToken && accessToken && storedToken !== accessToken) {
      setAccessToken(storedToken);
    }

    // If we have a token but not authenticated, fix the state
    if (storedToken && !isAuthenticated) {
      initializeAuth();
    }
  }, [accessToken, isAuthenticated, setAccessToken, initializeAuth]);

  // Also check on window focus in case token was changed in another tab
  useEffect(() => {
    const handleFocus = () => {
      const storedToken = localStorage.getItem("accessToken");
      if (storedToken !== accessToken) {
        setAccessToken(storedToken);
      }
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [accessToken, setAccessToken]);

  // Run initial sync on mount
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return { isAuthenticated, accessToken };
};
