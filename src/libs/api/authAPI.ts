import apiClient from "./client";
import type {
  User,
  LoginCredentials,
  RegisterCredentials,
  AuthResponse,
} from "@/types/auth";

const normalizeAuthResponse = (raw: unknown): AuthResponse => {
  // Some APIs wrap payload under `data`, and may use snake_case keys
  const maybeRaw = raw as { data?: unknown } | undefined;
  const payload =
    (maybeRaw && "data" in (maybeRaw as object) ? maybeRaw?.data : undefined) ??
    raw;
  if (!payload) throw new Error("Invalid auth response: empty payload");

  const p = payload as Record<string, unknown>;
  const accessToken = (p.accessToken ??
    p.access_token ??
    p.token ??
    p.access) as string | undefined;
  const refreshToken = (p.refreshToken ?? p.refresh_token ?? p.refresh) as
    | string
    | undefined;
  const user = p.user as User | undefined;

  if (!accessToken)
    throw new Error("Invalid auth response: missing access token");
  if (!refreshToken)
    throw new Error("Invalid auth response: missing refresh token");
  if (!user) throw new Error("Invalid auth response: missing user");

  return { user, accessToken, refreshToken };
};

export class AuthAPI {
  /**
   * Login user and return auth response
   */
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post("/auth/login", credentials);
    return normalizeAuthResponse(response.data);
  }

  /**
   * Register new user
   */
  static async register(
    credentials: RegisterCredentials
  ): Promise<AuthResponse> {
    const response = await apiClient.post("/auth/register", credentials);
    return normalizeAuthResponse(response.data);
  }

  /**
   * Get current user profile (requires authentication)
   * This automatically includes the Bearer token in headers
   */
  static async getProfile(): Promise<User> {
    const response = await apiClient.get<User>("/auth/profile");
    return response.data;
  }

  /**
   * Update user profile (requires authentication)
   */
  static async updateProfile(userData: Partial<User>): Promise<User> {
    const response = await apiClient.put<User>("/auth/profile", userData);
    return response.data;
  }

  /**
   * Logout user (requires authentication)
   */
  static async logout(): Promise<void> {
    await apiClient.post("/auth/logout");
  }

  /**
   * Refresh access token
   */
  static async refreshToken(refreshToken: string): Promise<AuthResponse> {
    const response = await apiClient.post("/auth/refresh", {
      refreshToken,
    });
    return normalizeAuthResponse(response.data);
  }
}

export default AuthAPI;
