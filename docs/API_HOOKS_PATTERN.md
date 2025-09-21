# API Hooks Pattern and Structure

This project uses a simple, scalable pattern for API access and React Query hooks. Use it to add new domains (e.g., cards, bookings) consistently.

## Layers at a glance

- API client: `src/libs/api/client.ts` (Axios + auth interceptors)
- Service modules (pure async functions):
  - Public (read): `src/libs/api/<domain>ReadAPI.ts`
  - Auth (write): `src/libs/api/<domain>WriteAPI.ts`
- Hooks per domain (React Query):
  - Read queries: `src/features/<domain>/hooks/use<Domain>Read.ts`
  - Write queries/mutations: `src/features/<domain>/hooks/use<Domain>Write.ts`
  - Single item/search: `src/features/<domain>/hooks/use<Domain>Read.ts` (exports use<DomainItem>, search helpers)
  - Query key factory: `src/features/<domain>/hooks/keys.ts`
- Optional aggregator (legacy/back-compat): `src/hooks/use<Domain>.ts`

## Query key factory

Create one file per domain to centralize keys:

```ts
// src/features/posts/hooks/keys.ts
export const postsKeys = {
  all: ["posts"] as const,
  list: (page?: number, limit?: number) =>
    ["posts", "list", page ?? 1, limit ?? 10] as const,
  detail: (id: string) => ["post", id] as const,
  search: (q: string, page = 1, limit = 10) =>
    ["blogSearch", q, page, limit] as const,
  byTag: (tag: string, page = 1, limit = 10) =>
    ["blogsByTag", tag, page, limit] as const,
  userAll: (page?: number, limit?: number) =>
    ["userPosts", page ?? 1, limit ?? 10] as const,
};
```

## Service modules

- Read API returns normalized paginated shape: `{ posts, total, page, totalPages }`.
- Write API returns normalized shapes for user-scoped lists too.

Example (posts): see `src/libs/api/blogReadAPI.ts` and `src/libs/api/blogWriteAPI.ts`.

For another domain (e.g., bookings):

```ts
// src/libs/api/bookingReadAPI.ts
import { apiClient } from "@/libs/api";

export class BookingReadAPI {
  static async getAllBookings(page = 1, limit = 10) {
    const res = await apiClient.get("/bookings", { params: { page, limit } });
    const d = res.data as any;
    if (Array.isArray(d?.rows))
      return {
        bookings: d.rows,
        total: d.total ?? d.count ?? d.rows.length,
        page: d.page ?? page,
        totalPages:
          d.totalPages ??
          Math.ceil((d.total ?? d.count ?? d.rows.length) / limit),
      };
    if (Array.isArray(d?.bookings)) return d;
    return { bookings: [], total: 0, page, totalPages: 0 };
  }
}
```

## Hooks

- Read list:

```ts
// src/features/posts/hooks/usePostsRead.ts
const postsQuery = useQuery({
  queryKey: postsKeys.list(page, limit),
  queryFn: () => BlogReadAPI.getAllBlogs(page, limit),
});
```

- Single item:

```ts
// src/features/posts/hooks/usePostRead.ts
useQuery({
  queryKey: postsKeys.detail(id),
  queryFn: () => BlogReadAPI.getBlogById(id),
  enabled: !!id,
});
```

- Write + invalidation:

```ts
// src/features/posts/hooks/usePostsWrite.ts
const createPost = useMutation({
  mutationFn: BlogWriteAPI.createBlog,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: postsKeys.all });
    queryClient.invalidateQueries({ queryKey: [postsKeys.userAll()[0]] });
  },
});
```

Tip: invalidate by the root key (e.g., `postsKeys.all`) and targeted user key to refresh lists without over-fetching.

## Usage in components

```tsx
import { usePostsRead } from "@/features/posts/hooks/usePostsRead";
import { usePostsWrite } from "@/features/posts/hooks/usePostsWrite";
import { usePost } from "@/features/posts/hooks/usePostRead";

const { posts, postsLoading } = usePostsRead();
const { createPost, isCreating } = usePostsWrite();
const { data: post } = usePost(id);
```

## Adding a new domain (e.g., taas-cards/user and bookings)

- Create service modules: `<domain>ReadAPI.ts`, `<domain>WriteAPI.ts`.
- Create hooks: `use<Domain>Read.ts`, `use<Domain>Write.ts`, plus `keys.ts`.
- Normalize list responses to `{ items, total, page, totalPages }` or domain-specific (`{ cards, ... }`). Be consistent per-domain.
- Keep mutations returning the created/updated entity for optimistic updates if needed.

## Error handling

- Prefer handling errors via React Query `onError` per mutation/query.
- For global auth errors, the Axios client refreshes tokens and retries automatically.

## Backward compatibility

- If replacing a monolithic hook, keep a thin aggregator in `src/hooks/` that delegates to the new domain hooks until all consumers are migrated.

---

This doc mirrors our Posts domain; follow the same structure for cards/bookings.
