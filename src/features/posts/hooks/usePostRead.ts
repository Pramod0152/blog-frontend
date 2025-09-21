import { useQuery, useQueryClient } from "@tanstack/react-query";
import BlogReadAPI from "@/libs/api/blogReadAPI";
import { postsKeys } from "./keys";

export const usePost = (id: string) => {
  return useQuery({
    queryKey: postsKeys.detail(id),
    queryFn: () => BlogReadAPI.getBlogById(id),
    enabled: !!id,
  });
};

export const useBlogSearch = () => {
  const queryClient = useQueryClient();

  const searchBlogs = (query: string, page = 1, limit = 10) =>
    queryClient.fetchQuery({
      queryKey: postsKeys.search(query, page, limit),
      queryFn: () => BlogReadAPI.searchBlogs(query, page, limit),
    });

  const getBlogsByTag = (tag: string, page = 1, limit = 10) =>
    queryClient.fetchQuery({
      queryKey: postsKeys.byTag(tag, page, limit),
      queryFn: () => BlogReadAPI.getBlogsByTag(tag, page, limit),
    });

  return { searchBlogs, getBlogsByTag };
};

export default usePost;
