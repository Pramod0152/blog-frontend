import React, { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { usePosts } from '@/hooks/usePosts'
import type { RegisterCredentials, CreatePostData, Post } from '@/types'

/**
 * Demo component showing how to use the updated API structure
 * This demonstrates the new backend API integration with:
 * - /api/v1/auth/register and /api/v1/auth/login
 * - /api/v1/blog endpoints for blog management
 */
const APIDemo: React.FC = () => {
    const { register, login, logout, user, isAuthenticated } = useAuth()
    const { posts, postsQuery, postsLoading, createPost, userPostsQuery } = usePosts()

    // Helper function to get current token info
    const getCurrentTokenInfo = () => {
        const accessToken = localStorage.getItem('accessToken')
        const refreshToken = localStorage.getItem('refreshToken')
        return {
            accessToken: accessToken ? `${accessToken.substring(0, 20)}...` : 'None',
            refreshToken: refreshToken ? `${refreshToken.substring(0, 20)}...` : 'None',
            fullAccessToken: accessToken
        }
    }

    const [registerForm, setRegisterForm] = useState<RegisterCredentials>({
        first_name: '',
        last_name: '',
        username: '',
        email: '',
        password: '',
        bio: ''
    })

    const [postForm, setPostForm] = useState<CreatePostData>({
        title: '',
        slug: '',
        cover_image: '',
        summary: '',
        html: '',
        tags: [],
        status: 'draft'
    })

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            // Calls POST /api/v1/auth/register with CreateUserDto
            await register(registerForm)
            console.log('Registration successful!')
        } catch (error) {
            console.error('Registration failed:', error)
        }
    }

    const handleLogin = async () => {
        try {
            const oldTokenInfo = getCurrentTokenInfo()
            console.log('🔄 Login attempt starting...')
            console.log('Old Access Token:', oldTokenInfo.fullAccessToken ? `${oldTokenInfo.fullAccessToken.substring(0, 50)}...` : 'None')

            // Calls POST /api/v1/auth/login with UserLoginDto  
            await login({
                email: registerForm.email,
                password: registerForm.password
            })

            const newTokenInfo = getCurrentTokenInfo()
            console.log('✅ Login successful!')
            console.log('New Access Token:', newTokenInfo.fullAccessToken ? `${newTokenInfo.fullAccessToken.substring(0, 50)}...` : 'None')
            console.log('Token Replaced:', oldTokenInfo.fullAccessToken !== newTokenInfo.fullAccessToken ? '✅ Yes' : '❌ No')
        } catch (error) {
            console.error('❌ Login failed:', error)
        }
    }

    const handleCreatePost = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            // Calls POST /api/v1/blog with CreateBlogDto (requires authentication)
            await createPost(postForm)
            console.log('Blog post created successfully!')
        } catch (error) {
            console.error('Failed to create post:', error)
        }
    }

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">
            <h1 className="text-3xl font-bold">API Demo - Updated Backend Integration</h1>

            {/* Debug Information */}
            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                <h3 className="font-medium text-yellow-800 mb-2">🔍 Debug Information</h3>
                <div className="text-sm text-yellow-700 space-y-1">
                    <p>• Authentication Status: {isAuthenticated ? '✅ Authenticated' : '❌ Not Authenticated'}</p>
                    <p>• User: {user ? `${user.first_name} ${user.last_name} (${user.email})` : 'None'}</p>
                    <p>• Current Access Token: {getCurrentTokenInfo().accessToken}</p>
                    <p>• Current Refresh Token: {getCurrentTokenInfo().refreshToken}</p>
                    <p>• Posts Query Status: {postsLoading ? '🔄 Loading' : postsQuery.error ? '❌ Error' : '✅ Ready'}</p>
                    <p>• Posts Count: {posts.length}</p>
                    <p>• User Posts Query Status: {userPostsQuery.isLoading ? '🔄 Loading' : userPostsQuery.error ? '❌ Error' : userPostsQuery.data ? '✅ Ready' : '⏸️ Disabled'}</p>
                    <p>• User Posts Count: {userPostsQuery.data?.posts?.length || 0}</p>
                </div>
            </div>

            {/* Authentication Section */}
            <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold mb-4">Authentication Demo</h2>

                {!isAuthenticated ? (
                    <form onSubmit={handleRegister} className="space-y-4">
                        <h3 className="text-lg font-medium">Register (CreateUserDto)</h3>

                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="First Name"
                                value={registerForm.first_name}
                                onChange={(e) => setRegisterForm({ ...registerForm, first_name: e.target.value })}
                                className="p-2 border rounded"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Last Name"
                                value={registerForm.last_name}
                                onChange={(e) => setRegisterForm({ ...registerForm, last_name: e.target.value })}
                                className="p-2 border rounded"
                                required
                            />
                        </div>

                        <input
                            type="text"
                            placeholder="Username"
                            value={registerForm.username}
                            onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            value={registerForm.email}
                            onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={registerForm.password}
                            onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                            className="w-full p-2 border rounded"
                            required
                        />

                        <textarea
                            placeholder="Bio (optional)"
                            value={registerForm.bio}
                            onChange={(e) => setRegisterForm({ ...registerForm, bio: e.target.value })}
                            className="w-full p-2 border rounded"
                            rows={3}
                        />

                        <div className="flex space-x-4">
                            <button
                                type="submit"
                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                            >
                                Register (POST /api/v1/auth/register)
                            </button>

                            <button
                                type="button"
                                onClick={handleLogin}
                                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                            >
                                Login (POST /api/v1/auth/login)
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="space-y-4">
                        <div className="text-green-600">
                            <p>✅ Authenticated as: {user?.first_name} {user?.last_name} (@{user?.username})</p>
                            <p>Email: {user?.email}</p>
                            {user?.bio && <p>Bio: {user.bio}</p>}
                        </div>

                        <div className="flex space-x-4">
                            <button
                                onClick={handleLogin}
                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                            >
                                Login Again (Test Token Replacement)
                            </button>

                            <button
                                onClick={() => logout()}
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Blog Posts Section */}
            <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold mb-4">Blog API Demo</h2>

                <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-medium">All Blog Posts (GET /api/v1/blog)</h3>
                        <button
                            onClick={() => postsQuery.refetch()}
                            disabled={postsLoading}
                            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 disabled:opacity-50"
                        >
                            {postsLoading ? 'Loading...' : 'Refresh'}
                        </button>
                    </div>

                    <div className="flex items-center gap-4 mb-2">
                        <p className="text-sm text-gray-600">Total posts: {posts.length}</p>
                        {postsLoading && <span className="text-sm text-blue-600">🔄 Loading posts...</span>}
                        {postsQuery.error && <span className="text-sm text-red-600">❌ Error loading posts</span>}
                        {postsQuery.isSuccess && !postsLoading && <span className="text-sm text-green-600">✅ Posts loaded</span>}
                    </div>

                    <div className="grid gap-2 max-h-40 overflow-y-auto">
                        {posts.map((post: Post) => (
                            <div key={post.id} className="bg-white p-3 rounded border">
                                <h4 className="font-medium">{post.title}</h4>
                                <p className="text-sm text-gray-600">{post.summary}</p>
                                <p className="text-xs text-gray-500">
                                    by {post.author?.first_name} {post.author?.last_name} (@{post.author?.username})
                                </p>
                            </div>
                        ))}
                        {posts.length === 0 && !postsLoading && (
                            <div className="text-center text-gray-500 py-4">
                                No posts available. Try creating one!
                            </div>
                        )}
                    </div>
                </div>

                {isAuthenticated && (
                    <>
                        {/* Create Post Form */}
                        <form onSubmit={handleCreatePost} className="space-y-4 mb-6">
                            <h3 className="text-lg font-medium">Create Blog Post (CreateBlogDto)</h3>

                            <input
                                type="text"
                                placeholder="Title"
                                value={postForm.title}
                                onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                                className="w-full p-2 border rounded"
                                required
                            />

                            <input
                                type="text"
                                placeholder="Slug"
                                value={postForm.slug}
                                onChange={(e) => setPostForm({ ...postForm, slug: e.target.value })}
                                className="w-full p-2 border rounded"
                                required
                            />

                            <input
                                type="url"
                                placeholder="Cover Image URL (optional)"
                                value={postForm.cover_image}
                                onChange={(e) => setPostForm({ ...postForm, cover_image: e.target.value })}
                                className="w-full p-2 border rounded"
                            />

                            <textarea
                                placeholder="Summary"
                                value={postForm.summary}
                                onChange={(e) => setPostForm({ ...postForm, summary: e.target.value })}
                                className="w-full p-2 border rounded"
                                rows={3}
                                required
                            />

                            <textarea
                                placeholder="HTML Content"
                                value={postForm.html}
                                onChange={(e) => setPostForm({ ...postForm, html: e.target.value })}
                                className="w-full p-2 border rounded"
                                rows={6}
                                required
                            />

                            <input
                                type="text"
                                placeholder="Tags (comma-separated)"
                                value={postForm.tags.join(', ')}
                                onChange={(e) => setPostForm({ ...postForm, tags: e.target.value.split(',').map(tag => tag.trim()) })}
                                className="w-full p-2 border rounded"
                            />

                            <select
                                value={postForm.status}
                                onChange={(e) => setPostForm({ ...postForm, status: e.target.value as 'draft' | 'published' })}
                                className="w-full p-2 border rounded"
                            >
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>

                            <button
                                type="submit"
                                className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
                            >
                                Create Post (POST /api/v1/blog)
                            </button>
                        </form>

                        {/* User Posts */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-medium">
                                    My Blog Posts
                                    {userPostsQuery.isLoading && <span className="text-sm text-gray-500 ml-2">(Loading...)</span>}
                                </h3>
                                <button
                                    onClick={() => userPostsQuery.refetch()}
                                    disabled={userPostsQuery.isLoading}
                                    className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 disabled:opacity-50"
                                >
                                    Refresh (GET /api/v1/blog/user)
                                </button>
                            </div>

                            <div className="grid gap-2 max-h-40 overflow-y-auto">
                                {userPostsQuery.data?.posts?.map((post: Post) => (
                                    <div key={post.id} className="bg-white p-3 rounded border">
                                        <h4 className="font-medium">{post.title}</h4>
                                        <p className="text-sm text-gray-600">{post.summary}</p>
                                        <p className="text-xs text-gray-500">Status: {post.status}</p>
                                    </div>
                                )) || []}
                                {(!userPostsQuery.data?.posts || userPostsQuery.data.posts.length === 0) && !userPostsQuery.isLoading && (
                                    <p className="text-gray-500 text-sm">No posts yet. Create your first post above!</p>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* API Information */}
            <div className="bg-blue-50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold mb-4">API Endpoints Overview</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-lg font-medium mb-2">Authentication</h3>
                        <ul className="space-y-1 text-sm">
                            <li><code className="bg-green-100 px-2 py-1 rounded">POST /api/v1/auth/register</code></li>
                            <li><code className="bg-green-100 px-2 py-1 rounded">POST /api/v1/auth/login</code></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-medium mb-2">Blog Management</h3>
                        <ul className="space-y-1 text-sm">
                            <li><code className="bg-blue-100 px-2 py-1 rounded">GET /api/v1/blog</code> - All posts</li>
                            <li><code className="bg-blue-100 px-2 py-1 rounded">GET /api/v1/blog/user</code> - User posts 🔒</li>
                            <li><code className="bg-blue-100 px-2 py-1 rounded">GET /api/v1/blog/{'{id}'}</code> - Single post</li>
                            <li><code className="bg-green-100 px-2 py-1 rounded">POST /api/v1/blog</code> - Create post 🔒</li>
                            <li><code className="bg-yellow-100 px-2 py-1 rounded">PATCH /api/v1/blog/{'{id}'}</code> - Update post 🔒</li>
                            <li><code className="bg-red-100 px-2 py-1 rounded">DELETE /api/v1/blog/{'{id}'}</code> - Delete post 🔒</li>
                        </ul>
                    </div>
                </div>

                <p className="text-sm text-gray-600 mt-4">
                    🔒 = Requires authentication (Bearer token automatically included)
                </p>
            </div>
        </div>
    )
}

export default APIDemo