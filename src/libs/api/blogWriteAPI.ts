import apiClient from "./client";
import type { Post, CreatePostData, UpdatePostData } from "@/types/post";

/**
 * Blog Write Operations API
 * Contains all write operations that require authentication
 * Bearer tokens are automatically included via the API client interceptors
 */
export class BlogWriteAPI {
  /**
   * Create new blog post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async createBlog(postData: CreatePostData): Promise<Post> {
    const response = await apiClient.post<Post>("/blog", postData);
    return response.data;
  }

  /**
   * Update existing blog post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async updateBlog(id: string, postData: UpdatePostData): Promise<Post> {
    const response = await apiClient.patch<Post>(`/blog/${id}`, postData);
    return response.data;
  }

  /**
   * Delete blog post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async deleteBlog(id: string): Promise<void> {
    await apiClient.delete(`/blog/${id}`);
  }

  /**
   * Get current user's blogs (all statuses - published, draft, etc.)
   * Requires authentication - Bearer token automatically included
   */
  static async getUserBlogs(
    page = 1,
    limit = 10
  ): Promise<{
    posts: Post[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const response = await apiClient.get("/blog/user", {
      params: { page, limit },
    });
    return response.data;
  }

  /**
   * Publish a draft blog post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async publishBlog(id: string): Promise<Post> {
    const response = await apiClient.patch<Post>(`/blog/${id}/publish`);
    return response.data;
  }

  /**
   * Unpublish a blog post (set to draft) (requires authentication)
   * Bearer token automatically included in headers
   */
  static async unpublishBlog(id: string): Promise<Post> {
    const response = await apiClient.patch<Post>(`/blog/${id}/unpublish`);
    return response.data;
  }

  /**
   * Like a blog post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async likeBlog(
    id: string
  ): Promise<{ liked: boolean; likeCount: number }> {
    const response = await apiClient.post(`/blog/${id}/like`);
    return response.data;
  }

  /**
   * Unlike a blog post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async unlikeBlog(
    id: string
  ): Promise<{ liked: boolean; likeCount: number }> {
    const response = await apiClient.delete(`/blog/${id}/like`);
    return response.data;
  }
}

export default BlogWriteAPI;
