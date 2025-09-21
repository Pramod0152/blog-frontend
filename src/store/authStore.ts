import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, AuthState } from "@/types/auth";

interface AuthStore extends AuthState {
  login: (user: User, accessToken: string, refreshToken: string) => void;
  logout: () => void;
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,

      login: (user: User, accessToken: string, refreshToken: string) => {
        // Clear any existing tokens first to ensure clean state
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        // Set new tokens
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);

        set({
          user,
          accessToken,
          isAuthenticated: true,
        });
      },

      logout: () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
        });
      },

      setUser: (user: User | null) => {
        set({
          user,
          // Don't change isAuthenticated based on user presence
          // Authentication is based on token existence
        });
      },

      setAccessToken: (accessToken: string | null) => {
        if (accessToken) {
          localStorage.setItem("accessToken", accessToken);
        } else {
          localStorage.removeItem("accessToken");
        }

        set({
          accessToken,
          // If we have a token, consider the user authenticated
          // If no token, set to false
          isAuthenticated: !!accessToken,
        });
      },

      initializeAuth: () => {
        const storedAccessToken = localStorage.getItem("accessToken");

        if (storedAccessToken) {
          set({
            accessToken: storedAccessToken,
            // Set isAuthenticated to true if we have a token
            isAuthenticated: true,
          });
        } else {
          // No token found, ensure user is not authenticated
          set({
            accessToken: null,
            isAuthenticated: false,
          });
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        // Don't persist isAuthenticated, it will be set based on token presence
        // Don't persist accessToken, it's stored in localStorage separately
      }),
    }
  )
);
