import apiClient from "./client";
import type { Post } from "@/types/post";

/**
 * Blog Read Operations API
 * Contains all read-only blog operations that don't require authentication
 */
export class BlogReadAPI {
  // Map backend post shape (snake_case, stringified tags, numeric id) to frontend Post type
  private static normalizePost(raw: any): Post {
    const parseTags = (t: unknown): string[] => {
      if (Array.isArray(t)) return t as string[];
      if (typeof t === "string") {
        try {
          const parsed = JSON.parse(t);
          return Array.isArray(parsed) ? (parsed as string[]) : [t];
        } catch {
          // Fallback: comma separated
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
    // Normalize envelope: { message, data: { rows, count, ... } } or flat
    const outer = response.data as any;
    const data = (outer?.data ?? outer) as any;
    const rows = data?.rows ?? data?.posts ?? [];
    const total = data?.count ?? data?.total ?? rows.length;
    const normalized = Array.isArray(rows)
      ? (rows as any[]).map(BlogReadAPI.normalizePost)
      : [];
    return {
      posts: normalized,
      total,
      page: data?.page ?? page,
      totalPages: data?.totalPages ?? (limit ? Math.ceil(total / limit) : 1),
    };
  }

  /**
   * Get blog by ID (public endpoint)
   */
  static async getBlogById(id: string): Promise<Post> {
    const response = await apiClient.get(`/blog/${id}`);
    const outer = response.data as any;
    const payload = (outer?.data ?? outer) as any;
    return BlogReadAPI.normalizePost(payload);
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
    // Note: not primary for now; attempt same normalization
    const outer = response.data as any;
    const data = (outer?.data ?? outer) as any;
    const rows = data?.rows ?? data?.posts ?? [];
    const total = data?.count ?? data?.total ?? rows.length;
    const normalized = Array.isArray(rows)
      ? (rows as any[]).map(BlogReadAPI.normalizePost)
      : [];
    return {
      posts: normalized,
      total,
      page: data?.page ?? page,
      totalPages: data?.totalPages ?? (limit ? Math.ceil(total / limit) : 1),
    };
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
    const outer = response.data as any;
    const data = (outer?.data ?? outer) as any;
    const rows = data?.rows ?? data?.posts ?? [];
    const total = data?.count ?? data?.total ?? rows.length;
    const normalized = Array.isArray(rows)
      ? (rows as any[]).map(BlogReadAPI.normalizePost)
      : [];
    return {
      posts: normalized,
      total,
      page: data?.page ?? page,
      totalPages: data?.totalPages ?? (limit ? Math.ceil(total / limit) : 1),
    };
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
    const outer = response.data as any;
    const data = (outer?.data ?? outer) as any;
    const rows = data?.rows ?? data?.posts ?? [];
    const total = data?.count ?? data?.total ?? rows.length;
    const normalized = Array.isArray(rows)
      ? (rows as any[]).map(BlogReadAPI.normalizePost)
      : [];
    return {
      posts: normalized,
      total,
      page: data?.page ?? page,
      totalPages: data?.totalPages ?? (limit ? Math.ceil(total / limit) : 1),
    };
  }
}

export default BlogReadAPI;
