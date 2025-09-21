import PostForm from '@/features/posts/components/PostForm'
import { usePosts } from '@/hooks/usePosts'
import { useNavigate } from 'react-router-dom'

const DashboardPostCreatePage = () => {
    const { createPost, isCreating } = usePosts()
    const navigate = useNavigate()

    const handleSubmit = async (data: any) => {
        await createPost(data)
        navigate('/dashboard/posts')
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Create New Post</h1>
            <PostForm mode="create" onSubmit={handleSubmit} submitting={isCreating} />
        </div>
    )
}

export default DashboardPostCreatePage
