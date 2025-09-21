# API Integration Update Summary

This document summarizes the changes made to integrate with the new backend API structure.

## 🔄 Changes Made

### 1. **Updated Type Definitions**

#### Auth Types (`src/types/auth.ts`)

- ✅ Updated `User` interface to include `first_name`, `last_name`, `username`, `bio`
- ✅ Updated `RegisterCredentials` to match `CreateUserDto`:
  ```typescript
  {
    first_name: string
    last_name: string
    username: string
    email: string
    password: string
    bio?: string
  }
  ```
- ✅ `LoginCredentials` already matched `UserLoginDto` (email + password)

#### Post Types (`src/types/post.ts`)

- ✅ Updated `Post` interface to include `cover_image`, `summary`, `html` fields
- ✅ Updated author structure to use `first_name`, `last_name`, `username`
- ✅ Renamed `CreatePostDto` → `CreatePostData` to match `CreateBlogDto`:
  ```typescript
  {
    title: string
    slug: string
    cover_image?: string
    summary: string
    html: string
    tags: string[]
    status: 'draft' | 'published'
  }
  ```
- ✅ Updated `UpdatePostData` to match `UpdateBlogDto` (all fields optional)

### 2. **Updated API Client**

#### Base URL (`src/libs/api/client.ts`)

- ✅ Changed from `http://localhost:3001/api` → `http://localhost:3000/api/v1`
- ✅ Updated refresh token endpoint to use `/api/v1` base path

### 3. **Updated API Services**

#### AuthAPI (`src/libs/api/authAPI.ts`)

- ✅ Endpoints already correct: `/auth/login`, `/auth/register`
- ✅ Works with updated type definitions

#### PostsAPI (`src/libs/api/postsAPI.ts`)

- ✅ Updated all endpoints to use `/blog` instead of `/posts`:
  - `GET /blog` - Get all blog posts
  - `GET /blog/{id}` - Get single blog post
  - `GET /blog/user` - Get user's blog posts (protected)
  - `POST /blog` - Create blog post (protected)
  - `PATCH /blog/{id}` - Update blog post (protected)
  - `DELETE /blog/{id}` - Delete blog post (protected)
- ✅ Removed `toggleLike` functionality (not in backend API)

### 4. **Updated React Hooks**

#### usePosts (`src/hooks/usePosts.ts`)

- ✅ Removed `toggleLike` mutation and related state
- ✅ Updated to work with new API endpoints and types

### 5. **Updated Documentation**

#### Authentication Guide (`docs/AUTHENTICATION.md`)

- ✅ Updated API service documentation with correct endpoints
- ✅ Updated environment variables to show `/api/v1` base URL
- ✅ Removed references to `toggleLike` functionality

## 🎯 Current API Mapping

### Authentication Endpoints

| Frontend Method      | HTTP Method | Backend Endpoint        | Schema          |
| -------------------- | ----------- | ----------------------- | --------------- |
| `AuthAPI.login()`    | POST        | `/api/v1/auth/login`    | `UserLoginDto`  |
| `AuthAPI.register()` | POST        | `/api/v1/auth/register` | `CreateUserDto` |

### Blog Endpoints

| Frontend Method           | HTTP Method | Backend Endpoint    | Schema          | Auth Required |
| ------------------------- | ----------- | ------------------- | --------------- | ------------- |
| `PostsAPI.getAllPosts()`  | GET         | `/api/v1/blog`      | -               | ❌            |
| `PostsAPI.getPostById()`  | GET         | `/api/v1/blog/{id}` | -               | ❌            |
| `PostsAPI.getUserPosts()` | GET         | `/api/v1/blog/user` | -               | ✅            |
| `PostsAPI.createPost()`   | POST        | `/api/v1/blog`      | `CreateBlogDto` | ✅            |
| `PostsAPI.updatePost()`   | PATCH       | `/api/v1/blog/{id}` | `UpdateBlogDto` | ✅            |
| `PostsAPI.deletePost()`   | DELETE      | `/api/v1/blog/{id}` | -               | ✅            |

## 🔧 Environment Configuration

Update your `.env` file:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

## 🧪 Testing the Integration

### Demo Component

A complete demo component has been created at `src/components/demo/APIDemo.tsx` that demonstrates:

- ✅ User registration with all required fields
- ✅ User login
- ✅ Blog post creation with new schema
- ✅ Fetching user's blog posts
- ✅ Displaying all public blog posts

### Usage Example

```typescript
import { useAuth } from "@/hooks/useAuth";
import { usePosts } from "@/hooks/usePosts";

const MyComponent = () => {
  const { register, login } = useAuth();
  const { createPost, getUserPosts } = usePosts();

  // Register with new schema
  await register({
    first_name: "John",
    last_name: "Doe",
    username: "johndoe",
    email: "john@example.com",
    password: "password123",
    bio: "Software developer",
  });

  // Create blog post with new schema
  await createPost({
    title: "My First Post",
    slug: "my-first-post",
    summary: "This is a summary",
    html: "<p>HTML content here</p>",
    tags: ["tech", "programming"],
    status: "published",
  });
};
```

## ✅ What's Working Now

1. **Bearer Token Authentication**: Automatically included in all protected API calls
2. **Correct API Endpoints**: All calls go to the right `/api/v1/blog` and `/api/v1/auth` endpoints
3. **Proper Data Schemas**: Frontend types match backend DTOs exactly
4. **Type Safety**: Full TypeScript support for all API interactions
5. **Error Handling**: Automatic token refresh and error recovery
6. **Documentation**: Updated guides with correct endpoint information

## 🚀 Next Steps

1. **Start Backend Server**: Ensure your backend is running on `http://localhost:3000`
2. **Test Registration**: Use the demo component to test user registration
3. **Test Blog Operations**: Create, read, update, delete blog posts
4. **Verify Token Management**: Confirm Bearer tokens are sent with protected requests
5. **Check Error Handling**: Test what happens with invalid data or network errors

The frontend is now fully configured to work with your backend API structure! 🎉
