import apiClient from "./client";
import type { Post } from "@/types/post";

/**
 * Blog Read Operations API
 * Contains all read-only blog operations that don't require authentication
 */
export class BlogReadAPI {
  /**
   * Get all blogs with pagination (public endpoint)
   */
  static async getAllBlogs(
    page = 1,
    limit = 10
  ): Promise<{
    posts: Post[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const response = await apiClient.get("/blog", {
      params: { page, limit },
    });
    return response.data;
  }

  /**
   * Get blog by ID (public endpoint)
   */
  static async getBlogById(id: string): Promise<Post> {
    const response = await apiClient.get<Post>(`/blog/${id}`);
    return response.data;
  }

  /**
   * Search blogs by title, content, or tags (public endpoint)
   */
  static async searchBlogs(
    query: string,
    page = 1,
    limit = 10
  ): Promise<{
    posts: Post[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const response = await apiClient.get("/blog/search", {
      params: { q: query, page, limit },
    });
    return response.data;
  }

  /**
   * Get blogs by tag (public endpoint)
   */
  static async getBlogsByTag(
    tag: string,
    page = 1,
    limit = 10
  ): Promise<{
    posts: Post[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const response = await apiClient.get(`/blog/tag/${tag}`, {
      params: { page, limit },
    });
    return response.data;
  }

  /**
   * Get user's published blogs (public endpoint)
   * This endpoint allows anyone to view a user's published blogs
   */
  static async getUserPublishedBlogs(
    userId: string,
    page = 1,
    limit = 10
  ): Promise<{
    posts: Post[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const response = await apiClient.get(`/blog/author/${userId}`, {
      params: { page, limit },
    });
    return response.data;
  }
}

export default BlogReadAPI;
