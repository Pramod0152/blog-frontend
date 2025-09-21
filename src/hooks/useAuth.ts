import { useAuthStore } from "@/store/authStore";
import AuthAPI from "@/libs/api/authAPI";
import type {
  LoginCredentials,
  RegisterCredentials,
  AuthResponse,
} from "@/types/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAuth = () => {
  const { user, isAuthenticated, login, logout, setUser } = useAuthStore();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: async (
      credentials: LoginCredentials
    ): Promise<AuthResponse> => {
      const response = await AuthAPI.login(credentials);
      return response;
    },
    onSuccess: (data: AuthResponse | { data: AuthResponse }) => {
      // Extract the actual auth data from the nested response
      const authData =
        (data as { data: AuthResponse }).data || (data as AuthResponse);

      // Clear any cached queries that might have old auth state
      queryClient.clear();

      // Update auth state with new tokens
      login(authData.user, authData.accessToken, authData.refreshToken);

      // Invalidate and refetch all queries with new auth state
      queryClient.invalidateQueries();
    },
    onError: (error) => {
      console.error("Login failed", error);
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (
      credentials: RegisterCredentials
    ): Promise<AuthResponse> => {
      return await AuthAPI.register(credentials);
    },
    onSuccess: (data: AuthResponse | { data: AuthResponse }) => {
      // Extract the actual auth data from the nested response
      const authData =
        (data as { data: AuthResponse }).data || (data as AuthResponse);
      login(authData.user, authData.accessToken, authData.refreshToken);
      queryClient.invalidateQueries();
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      try {
        await AuthAPI.logout();
      } catch (error) {
        // Even if logout fails on server, we should clear local state
        console.warn("Logout request failed:", error);
      }
    },
    onSettled: () => {
      logout();
      queryClient.clear();
    },
  });

  return {
    user,
    isAuthenticated,
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout: logoutMutation.mutate,
    setUser,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    loginError: loginMutation.error,
    registerError: registerMutation.error,
  };
};
