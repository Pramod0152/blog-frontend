import PostForm from '@/features/posts/components/PostForm'
import { usePosts, usePost } from '@/hooks/usePosts'
import { useNavigate, useParams } from 'react-router-dom'

const DashboardPostEditPage = () => {
    const { id } = useParams<{ id: string }>()
    const { updatePost, isUpdating } = usePosts()
    const { data, isLoading } = usePost(id || '')
    const navigate = useNavigate()

    const handleSubmit = async (payload: any) => {
        if (!id) return
        await updatePost({ id, data: payload })
        navigate('/dashboard/posts')
    }

    if (isLoading) {
        return <div>Loading…</div>
    }

    // data may be Post or envelope; try data?.post || data
    const initialPost = (data as any)?.post ?? data

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Edit Post</h1>
            <PostForm
                initialPost={initialPost}
                mode="edit"
                onSubmit={handleSubmit}
                submitting={isUpdating}
            />
        </div>
    )
}

export default DashboardPostEditPage
