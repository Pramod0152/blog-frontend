import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import BlogReadAPI from "@/libs/api/blogReadAPI";
import BlogWriteAPI from "@/libs/api/blogWriteAPI";
import type { CreatePostData, UpdatePostData } from "@/types/post";
import { useAuthStore } from "@/store/authStore";

export const usePosts = () => {
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Query for getting all posts
  const postsQuery = useQuery({
    queryKey: ["posts"],
    queryFn: () => BlogReadAPI.getAllBlogs(),
  });

  // Query for getting user's posts (automatically enabled when authenticated)
  const userPostsQuery = useQuery({
    queryKey: ["userPosts"],
    queryFn: () => BlogWriteAPI.getUserBlogs(),
    enabled: isAuthenticated, // Automatically fetch when user is authenticated
  });

  // Mutation for creating a post (requires authentication)
  const createPostMutation = useMutation({
    mutationFn: (postData: CreatePostData) => BlogWriteAPI.createBlog(postData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
  });

  // Mutation for updating a post (requires authentication)
  const updatePostMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePostData }) =>
      BlogWriteAPI.updateBlog(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
  });

  // Mutation for deleting a post (requires authentication)
  const deletePostMutation = useMutation({
    mutationFn: (id: string) => BlogWriteAPI.deleteBlog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
  });

  return {
    // Queries with full query objects for advanced usage
    postsQuery, // Full query object with loading states, error, refetch, etc.
    userPostsQuery, // Full query object for user posts

    // Queries - convenient data extraction
    posts: postsQuery.data?.posts || [],
    postsLoading: postsQuery.isLoading,
    postsError: postsQuery.error,

    userPosts: userPostsQuery.data?.posts || [],
    userPostsLoading: userPostsQuery.isLoading,
    fetchUserPosts: userPostsQuery.refetch,

    // Mutations
    createPost: createPostMutation.mutateAsync,
    updatePost: updatePostMutation.mutateAsync,
    deletePost: deletePostMutation.mutateAsync,

    // Loading states
    isCreating: createPostMutation.isPending,
    isUpdating: updatePostMutation.isPending,
    isDeleting: deletePostMutation.isPending,

    // Errors
    createError: createPostMutation.error,
    updateError: updatePostMutation.error,
    deleteError: deletePostMutation.error,
  };
};

// Hook for getting a single post by ID
export const usePost = (id: string) => {
  return useQuery({
    queryKey: ["post", id],
    queryFn: () => BlogReadAPI.getBlogById(id),
    enabled: !!id,
  });
};

// Hook for blog search operations
export const useBlogSearch = () => {
  const queryClient = useQueryClient();

  const searchBlogs = (query: string, page = 1, limit = 10) => {
    return queryClient.fetchQuery({
      queryKey: ["blogSearch", query, page, limit],
      queryFn: () => BlogReadAPI.searchBlogs(query, page, limit),
    });
  };

  const getBlogsByTag = (tag: string, page = 1, limit = 10) => {
    return queryClient.fetchQuery({
      queryKey: ["blogsByTag", tag, page, limit],
      queryFn: () => BlogReadAPI.getBlogsByTag(tag, page, limit),
    });
  };

  return {
    searchBlogs,
    getBlogsByTag,
  };
};
