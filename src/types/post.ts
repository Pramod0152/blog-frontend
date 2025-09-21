export interface Post {
  id: string;
  title: string;
  slug: string;
  cover_image?: string;
  summary: string;
  html: string;
  content: string;
  tags: string[];
  status: "draft" | "published" | "archived";
  author: {
    id: string;
    first_name: string;
    last_name: string;
    username: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface CreatePostData {
  title: string;
  slug: string;
  cover_image?: string;
  summary: string;
  html: string;
  tags: string[];
  status: "draft" | "published";
}

export interface UpdatePostData {
  title?: string;
  slug?: string;
  cover_image?: string;
  summary?: string;
  html?: string;
  tags?: string[];
  status?: "draft" | "published" | "archived";
}

export interface PostsQuery {
  page?: number;
  limit?: number;
  search?: string;
  tags?: string[];
  status?: "draft" | "published" | "archived";
  authorId?: string;
}

export interface PostsResponse {
  posts: Post[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}
