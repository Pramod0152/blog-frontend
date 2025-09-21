// API Client Exports
export { default as apiClient } from "./client";

// Authentication APIs
export { default as AuthAPI } from "./authAPI";

// Blog Read Operations (Public)
export { default as BlogReadAPI } from "./blogReadAPI";

// Blog Write Operations (Authenticated)
export { default as BlogWriteAPI } from "./blogWriteAPI";

// Legacy Export (for backward compatibility)
export { default as PostsAPI } from "./postsAPI";

// Import for re-export convenience
import BlogReadAPI from "./blogReadAPI";
import BlogWriteAPI from "./blogWriteAPI";

// Re-export all blog operations for convenience
export const BlogAPI = {
  // Read operations
  getAllBlogs: BlogReadAPI.getAllBlogs,
  getBlogById: BlogReadAPI.getBlogById,
  searchBlogs: BlogReadAPI.searchBlogs,
  getBlogsByTag: BlogReadAPI.getBlogsByTag,
  getUserPublishedBlogs: BlogReadAPI.getUserPublishedBlogs,

  // Write operations
  createBlog: BlogWriteAPI.createBlog,
  updateBlog: BlogWriteAPI.updateBlog,
  deleteBlog: BlogWriteAPI.deleteBlog,
  getUserBlogs: BlogWriteAPI.getUserBlogs,
  publishBlog: BlogWriteAPI.publishBlog,
  unpublishBlog: BlogWriteAPI.unpublishBlog,
  likeBlog: BlogWriteAPI.likeBlog,
  unlikeBlog: BlogWriteAPI.unlikeBlog,
};
