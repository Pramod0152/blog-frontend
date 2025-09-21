export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile',
  },
  POSTS: {
    LIST: '/posts',
    CREATE: '/posts',
    GET: (id: string) => `/posts/${id}`,
    UPDATE: (id: string) => `/posts/${id}`,
    DELETE: (id: string) => `/posts/${id}`,
    BY_SLUG: (slug: string) => `/posts/slug/${slug}`,
  },
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
  },
} as const

export const APP_CONFIG = {
  NAME: 'BlogApp',
  DESCRIPTION: 'A modern blog application',
  VERSION: '1.0.0',
} as const

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
  THEME: 'theme',
} as const

export const QUERY_KEYS = {
  AUTH: ['auth'],
  POSTS: ['posts'],
  POST: (id: string) => ['posts', id],
  USER_POSTS: (userId: string) => ['posts', 'user', userId],
  PROFILE: ['profile'],
} as const