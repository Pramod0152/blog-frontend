import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import BlogWriteAPI from "@/libs/api/blogWriteAPI";
import type { CreatePostData, UpdatePostData } from "@/types/post";
import { useAuthStore } from "@/store/authStore";
import { postsKeys } from "./keys";

export const usePostsWrite = (page = 1, limit = 10) => {
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const userPostsQuery = useQuery({
    queryKey: postsKeys.userAll(page, limit),
    queryFn: () => BlogWriteAPI.getUserBlogs(page, limit),
    enabled: isAuthenticated,
  });

  const createPost = useMutation({
    mutationFn: (data: CreatePostData) => BlogWriteAPI.createBlog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postsKeys.all });
      queryClient.invalidateQueries({ queryKey: [postsKeys.userAll()[0]] });
    },
  });

  const updatePost = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePostData }) =>
      BlogWriteAPI.updateBlog(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postsKeys.all });
      queryClient.invalidateQueries({ queryKey: [postsKeys.userAll()[0]] });
    },
  });

  const deletePost = useMutation({
    mutationFn: (id: string) => BlogWriteAPI.deleteBlog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postsKeys.all });
      queryClient.invalidateQueries({ queryKey: [postsKeys.userAll()[0]] });
    },
  });

  return {
    userPostsQuery,

    createPost: createPost.mutateAsync,
    updatePost: updatePost.mutateAsync,
    deletePost: deletePost.mutateAsync,

    isCreating: createPost.isPending,
    isUpdating: updatePost.isPending,
    isDeleting: deletePost.isPending,

    createError: createPost.error,
    updateError: updatePost.error,
    deleteError: deletePost.error,
  };
};

export default usePostsWrite;
