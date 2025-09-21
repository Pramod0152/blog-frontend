// Query key factories for Posts domain
// Keeps keys consistent across hooks and enables targeted invalidation

export const postsKeys = {
  all: ["posts"] as const,
  list: (page?: number, limit?: number) =>
    ["posts", "list", page ?? 1, limit ?? 10] as const,
  detail: (id: string) => ["post", id] as const,
  search: (query: string, page = 1, limit = 10) =>
    ["blogSearch", query, page, limit] as const,
  byTag: (tag: string, page = 1, limit = 10) =>
    ["blogsByTag", tag, page, limit] as const,
  userAll: (page?: number, limit?: number) =>
    ["userPosts", page ?? 1, limit ?? 10] as const,
};

export type PostsKey = ReturnType<
  | typeof postsKeys.list
  | typeof postsKeys.detail
  | typeof postsKeys.search
  | typeof postsKeys.byTag
  | typeof postsKeys.userAll
>;
