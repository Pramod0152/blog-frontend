import { useAuthStore } from "@/store/authStore";

// Auth integration utility for API client
export const getAuthToken = (): string | null => {
  return localStorage.getItem("accessToken");
};

export const clearAuthTokens = (): void => {
  // Clear tokens from localStorage
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");

  // Update auth store state
  const authStore = useAuthStore.getState();
  authStore.logout();
};

export const updateAuthToken = (accessToken: string): void => {
  localStorage.setItem("accessToken", accessToken);

  // Update auth store state
  const authStore = useAuthStore.getState();
  authStore.setAccessToken(accessToken);
};

// Force clear and update tokens (used during login)
export const replaceAuthTokens = (
  accessToken: string,
  refreshToken: string
): void => {
  // Clear existing tokens
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");

  // Set new tokens
  localStorage.setItem("accessToken", accessToken);
  localStorage.setItem("refreshToken", refreshToken);

  // Update auth store
  const authStore = useAuthStore.getState();
  authStore.setAccessToken(accessToken);
};
