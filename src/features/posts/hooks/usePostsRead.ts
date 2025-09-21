import { useQuery } from "@tanstack/react-query";
import BlogReadAPI from "@/libs/api/blogReadAPI";
import { postsKeys } from "./keys";

export const usePostsRead = (page = 1, limit = 10) => {
  const postsQuery = useQuery({
    queryKey: postsKeys.list(page, limit),
    queryFn: () => BlogReadAPI.getAllBlogs(page, limit),
  });

  return {
    postsQuery,
    posts: postsQuery.data?.posts || [],
    page: postsQuery.data?.page ?? page,
    totalPages: postsQuery.data?.totalPages ?? 0,
    postsLoading: postsQuery.isLoading,
    postsError: postsQuery.error,
  };
};

export default usePostsRead;
