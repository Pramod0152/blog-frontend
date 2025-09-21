// Aggregated backward-compatible hook that composes read + write modules
import { usePostsRead } from "@/features/posts/hooks/usePostsRead";
import { usePostsWrite } from "@/features/posts/hooks/usePostsWrite";
import { useBlogSearch } from "@/features/posts/hooks/usePostRead";

export const usePosts = () => {
  const read = usePostsRead();
  const write = usePostsWrite();

  return {
    // read side
    postsQuery: read.postsQuery,
    posts: read.posts,
    postsLoading: read.postsLoading,
    postsError: read.postsError,

    // write side
    userPostsQuery: write.userPostsQuery,
    createPost: write.createPost,
    updatePost: write.updatePost,
    deletePost: write.deletePost,

    isCreating: write.isCreating,
    isUpdating: write.isUpdating,
    isDeleting: write.isDeleting,

    createError: write.createError,
    updateError: write.updateError,
    deleteError: write.deleteError,
  };
};

export { useBlogSearch };
export { usePost } from "@/features/posts/hooks/usePostRead";
