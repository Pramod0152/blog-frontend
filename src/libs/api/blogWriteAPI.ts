import apiClient from "./client";
import type { Post, CreatePostData, UpdatePostData } from "@/types/post";

/**
 * Blog Write Operations API
 * Contains all write operations that require authentication
 * Bearer tokens are automatically included via the API client interceptors
 */
export class BlogWriteAPI {
  // Map backend post shape (snake_case, stringified tags, numeric id) to frontend Post type
  private static normalizePost(raw: any): Post {
    const parseTags = (t: unknown): string[] => {
      if (Array.isArray(t)) return t as string[];
      if (typeof t === "string") {
        try {
          const parsed = JSON.parse(t);
          return Array.isArray(parsed) ? (parsed as string[]) : [t];
        } catch {
          return t
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        }
      }
      return [];
    };

    const statusRaw = (raw.status ?? "draft") as string;
    const status = statusRaw.toLowerCase() as Post["status"];

    return {
      id: String(raw.id ?? ""),
      title: String(raw.title ?? ""),
      slug: String(raw.slug ?? ""),
      cover_image: raw.cover_image ?? undefined,
      summary: String(raw.summary ?? ""),
      html: String(raw.html ?? ""),
      content: String(raw.html ?? ""),
      tags: parseTags(raw.tags),
      status,
      author: {
        id: String(raw.author?.id ?? ""),
        first_name: String(raw.author?.first_name ?? ""),
        last_name: String(raw.author?.last_name ?? ""),
        username: String(raw.author?.username ?? ""),
        avatar: raw.author?.avatar ?? undefined,
      },
      createdAt: String(raw.created_at ?? raw.createdAt ?? ""),
      updatedAt: String(raw.updated_at ?? raw.updatedAt ?? ""),
      publishedAt: raw.published_at ?? raw.publishedAt ?? undefined,
    };
  }
  /**
   * Create new blog post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async createBlog(postData: CreatePostData): Promise<Post> {
    const response = await apiClient.post("/blog", postData);
    const outer = response.data as any;
    const payload = (outer?.data ?? outer) as any;
    return BlogWriteAPI.normalizePost(payload);
  }

  /**
   * Update existing blog post (requires authentication)
   * Bearer token automatically included in headers
   */
  static async updateBlog(id: string, postData: UpdatePostData): Promise<Post> {
    const response = await apiClient.patch(`/blog/${id}`, postData);
    const outer = response.data as any;
    const payload = (outer?.data ?? outer) as any;
    return BlogWriteAPI.normalizePost(payload);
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
    const outer = response.data as any;
    const data = (outer?.data ?? outer) as any;
    const rows = data?.rows ?? data?.posts ?? [];
    const total = data?.count ?? data?.total ?? rows.length;
    const normalized = Array.isArray(rows)
      ? (rows as any[]).map(BlogWriteAPI.normalizePost)
      : [];
    return {
      posts: normalized,
      total,
      page: data?.page ?? page,
      totalPages: data?.totalPages ?? (limit ? Math.ceil(total / limit) : 1),
    };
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
