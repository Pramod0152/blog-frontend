import apiClient from "./client";
import type { Post, CreatePostData, UpdatePostData } from "@/types/post";

export class PostsAPI {
  /**
   * Get all posts (public endpoint)
   */
  static async getAllPosts(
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
   * Get post by ID (public endpoint)
   */
  static async getPostById(id: string): Promise<Post> {
    const response = await apiClient.get<Post>(`/blog/${id}`);
    return response.data;
  }

  /**
   * Create new post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async createPost(postData: CreatePostData): Promise<Post> {
    const response = await apiClient.post<Post>("/blog", postData);
    return response.data;
  }

  /**
   * Update post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async updatePost(id: string, postData: UpdatePostData): Promise<Post> {
    const response = await apiClient.patch<Post>(`/blog/${id}`, postData);
    return response.data;
  }

  /**
   * Delete post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async deletePost(id: string): Promise<void> {
    await apiClient.delete(`/blog/${id}`);
  }

  /**
   * Get user's posts (requires authentication)
   * Bearer token automatically included in headers
   */
  static async getUserPosts(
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
}
export default PostsAPI;
