# Token Management & Bearer Authentication System

This document explains how authentication tokens are managed and automatically sent with API requests in the blog application.

## Overview

The authentication system automatically handles:

- ✅ Storing access tokens in localStorage
- ✅ Including Bearer tokens in API request headers
- ✅ Automatic token refresh when expired
- ✅ Logout when refresh token is invalid
- ✅ Request queuing during token refresh

## Key Components

### 1. Auth Store (`src/store/authStore.ts`)

- Manages authentication state using Zustand
- Automatically saves/retrieves tokens from localStorage
- Provides `initializeAuth()` method for app startup

```typescript
// Store access token and user data
login(user, accessToken, refreshToken);

// Initialize auth state from localStorage on app start
initializeAuth();

// Clear tokens and user data
logout();
```

### 2. API Client (`src/libs/api/client.ts`)

- Axios instance with automatic token injection
- Request interceptor adds `Authorization: Bearer {token}` header
- Response interceptor handles 401 errors and token refresh
- Request queuing during token refresh to prevent race conditions

### 3. Auth Integration (`src/libs/api/authIntegration.ts`)

- Utility functions for token management
- Bridges API client and auth store
- Provides clean separation of concerns

## How It Works

### Login Flow

1. User submits login credentials
2. `AuthAPI.login()` sends request to `/auth/login`
3. Server returns `{ user, accessToken, refreshToken }`
4. `authStore.login()` saves tokens to localStorage and updates state
5. All subsequent API requests automatically include Bearer token

### API Request Flow

1. User calls any API (e.g., `PostsAPI.createPost()`)
2. Request interceptor automatically adds `Authorization: Bearer {token}`
3. API call proceeds normally with authentication

### Token Refresh Flow

1. API request receives 401 Unauthorized response
2. Response interceptor detects expired token
3. Automatic refresh token request to `/auth/refresh`
4. New access token stored in localStorage and auth store
5. Original request retried with new token
6. Queued requests processed with new token

### Logout Flow

1. `AuthAPI.logout()` sends request to `/auth/logout`
2. `clearAuthTokens()` removes tokens from localStorage
3. `authStore.logout()` clears user state
4. User redirected to login page

## Usage Examples

### Using Auth APIs

```typescript
import { useAuth } from "@/hooks/useAuth";

const LoginForm = () => {
  const { login, isLoggingIn } = useAuth();

  const handleSubmit = async (credentials) => {
    try {
      // Automatically saves tokens and updates auth state
      await login(credentials);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };
};
```

### Using Protected APIs

```typescript
import { usePosts } from "@/hooks/usePosts";

const CreatePost = () => {
  const { createPost, isCreating } = usePosts();

  const handleSubmit = async (postData) => {
    try {
      // Bearer token automatically included in request headers
      await createPost(postData);
    } catch (error) {
      console.error("Create post failed:", error);
    }
  };
};
```

### Manual API Calls

```typescript
import apiClient from "@/libs/api/client";

// Bearer token automatically included
const response = await apiClient.get("/protected-endpoint");

// For custom requests
const customRequest = async () => {
  // No need to manually add Authorization header
  return await apiClient.post("/custom-endpoint", data);
};
```

## API Services

### AuthAPI (`src/libs/api/authAPI.ts`)

- `login(credentials)` - Login with email/password → `/api/v1/auth/login`
- `register(credentials)` - Register with first_name, last_name, username, email, password, bio → `/api/v1/auth/register`
- `getProfile()` - Get current user profile (protected)
- `updateProfile(data)` - Update user profile (protected)
- `logout()` - Logout user (protected)

### PostsAPI (`src/libs/api/postsAPI.ts`)

- `getAllPosts()` - Get all blog posts → `GET /api/v1/blog`
- `getPostById(id)` - Get single blog post → `GET /api/v1/blog/{id}`
- `createPost(data)` - Create new blog post → `POST /api/v1/blog` (protected)
- `updatePost(id, data)` - Update blog post → `PATCH /api/v1/blog/{id}` (protected)
- `deletePost(id)` - Delete blog post → `DELETE /api/v1/blog/{id}` (protected)
- `getUserPosts()` - Get user's blog posts → `GET /api/v1/blog/user` (protected)

## Error Handling

### Automatic Token Refresh

- 401 responses trigger automatic token refresh
- Original request retried with new token
- Failed refresh results in automatic logout

### Network Errors

- Connection timeouts and network errors are passed through
- Retry logic for specific error codes (408, 429)
- No retry for 4xx client errors (except 408, 429)

## Security Features

### Token Storage

- Access tokens stored in localStorage
- Refresh tokens stored in localStorage
- Tokens cleared on logout and failed refresh

### Request Queuing

- Multiple requests during token refresh are queued
- Prevents race conditions and duplicate refresh requests
- All queued requests processed with new token

### Automatic Cleanup

- Expired tokens automatically refreshed
- Invalid refresh tokens trigger logout
- App state synchronized with token state

## Testing Token Management

### Login Test

```typescript
// 1. Login with credentials
await login({ email: "test@example.com", password: "password" });

// 2. Check localStorage
console.log(localStorage.getItem("accessToken")); // Should have token

// 3. Make API call
const posts = await PostsAPI.getUserPosts(); // Should work with token
```

### Token Refresh Test

```typescript
// 1. Set expired token in localStorage
localStorage.setItem("accessToken", "expired-token");

// 2. Make API call
const posts = await PostsAPI.getUserPosts();
// Should automatically refresh token and succeed
```

### Logout Test

```typescript
// 1. Logout
await logout();

// 2. Check localStorage
console.log(localStorage.getItem("accessToken")); // Should be null

// 3. Try protected API call
try {
  await PostsAPI.getUserPosts(); // Should fail or redirect to login
} catch (error) {
  console.log("Expected authentication error");
}
```

## Environment Variables

```env
# API base URL
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

## Next Steps

1. **User Profile Management**: Use `AuthAPI.getProfile()` to fetch user data on app init
2. **Persistent Login**: Token refresh ensures users stay logged in across browser sessions
3. **API Integration**: All protected endpoints automatically receive Bearer tokens
4. **Error Boundaries**: Add error boundaries to handle authentication failures gracefully
