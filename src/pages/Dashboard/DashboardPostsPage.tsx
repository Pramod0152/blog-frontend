import { usePosts } from '@/hooks/usePosts'
import type { Post } from '@/types/post'
import { Link } from 'react-router-dom'

const DashboardPostsPage = () => {
    const { userPostsQuery, deletePost } = usePosts()

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">
                    My Posts
                    {userPostsQuery.isLoading && <span className="text-sm text-gray-500 ml-2">(Loading...)</span>}
                </h1>
                <Link
                    to="/dashboard/posts/new"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                    Create New Post
                </Link>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {userPostsQuery.data?.posts?.map((post: Post) => (
                        <li key={post.id}>
                            <div className="px-4 py-4 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <h3 className="text-lg font-medium text-gray-900">
                                            {post.title}
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-600">
                                            {post.summary}
                                        </p>
                                        <div className="mt-2 flex items-center text-sm text-gray-500">
                                            <span className={`px-2 py-1 text-xs rounded-full ${post.status === 'published'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {post.status}
                                            </span>
                                            <span className="ml-4">
                                                {new Date(post.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2">
                                        <Link
                                            to={`/dashboard/posts/edit/${post.id}`}
                                            className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => deletePost(post.id)}
                                            className="text-red-600 hover:text-red-900 text-sm font-medium"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
                {(!userPostsQuery.data?.posts || userPostsQuery.data.posts.length === 0) && !userPostsQuery.isLoading && (
                    <div className="px-4 py-6 text-center text-gray-500">
                        No posts yet. Create your first post to get started!
                    </div>
                )}
            </div>
        </div>
    )
}

export default DashboardPostsPage