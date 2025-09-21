import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import type { CreatePostData, UpdatePostData, Post } from '@/types/post'

const postSchema = z.object({
    title: z.string().min(3, 'Title is too short'),
    slug: z.string().min(3, 'Slug is too short'),
    summary: z.string().min(10, 'Summary is too short'),
    html: z.string().min(10, 'Content is too short'),
    cover_image: z.string().url('Cover image must be a valid URL').optional().or(z.literal('')),
    tags: z.string().optional(), // comma separated in UI; transformed on submit
    status: z.enum(['draft', 'published']),
})

export type PostFormValues = z.infer<typeof postSchema>

export interface PostFormProps {
    initialPost?: Partial<Post>
    mode: 'create' | 'edit'
    onSubmit: (data: CreatePostData | UpdatePostData) => Promise<void>
    submitting?: boolean
}

const PostForm = ({ initialPost, mode, onSubmit, submitting }: PostFormProps) => {
    const defaultValues: PostFormValues = useMemo(
        () => ({
            title: initialPost?.title ?? '',
            slug: initialPost?.slug ?? '',
            summary: initialPost?.summary ?? '',
            html: (initialPost as any)?.html ?? (initialPost as any)?.content ?? '',
            cover_image: initialPost?.cover_image ?? '',
            tags: (initialPost?.tags ?? []).join(', '),
            status: (initialPost?.status as 'draft' | 'published') ?? 'draft',
        }),
        [initialPost]
    )

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<PostFormValues>({
        resolver: zodResolver(postSchema),
        defaultValues,
    })

    useEffect(() => {
        reset(defaultValues)
    }, [defaultValues, reset])

    const submit = async (values: PostFormValues) => {
        const tagsArray = values.tags
            ? values.tags
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean)
            : []

        const payload: CreatePostData | UpdatePostData = {
            title: values.title,
            slug: values.slug,
            cover_image: values.cover_image || undefined,
            summary: values.summary,
            html: values.html,
            tags: tagsArray,
            status: values.status,
        }

        await onSubmit(payload)
    }

    return (
        <form onSubmit={handleSubmit(submit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input {...register('title')} className="mt-1 block w-full border rounded px-3 py-2" />
                    {errors.title && <p className="text-sm text-red-600">{errors.title.message}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Slug</label>
                    <input {...register('slug')} className="mt-1 block w-full border rounded px-3 py-2" />
                    {errors.slug && <p className="text-sm text-red-600">{errors.slug.message}</p>}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Summary</label>
                <textarea {...register('summary')} rows={3} className="mt-1 block w-full border rounded px-3 py-2" />
                {errors.summary && <p className="text-sm text-red-600">{errors.summary.message}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Content (HTML)</label>
                <textarea {...register('html')} rows={8} className="mt-1 block w-full border rounded px-3 py-2 font-mono" />
                {errors.html && <p className="text-sm text-red-600">{errors.html.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Cover Image URL</label>
                    <input {...register('cover_image')} className="mt-1 block w-full border rounded px-3 py-2" />
                    {errors.cover_image && (
                        <p className="text-sm text-red-600">{errors.cover_image.message as string}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Tags (comma separated)</label>
                    <input {...register('tags')} className="mt-1 block w-full border rounded px-3 py-2" />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select {...register('status')} className="mt-1 block w-full border rounded px-3 py-2">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>
                {errors.status && <p className="text-sm text-red-600">{errors.status.message}</p>}
            </div>

            <div className="flex gap-2">
                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md disabled:opacity-50"
                >
                    {mode === 'create' ? (submitting ? 'Creating…' : 'Create Post') : submitting ? 'Saving…' : 'Save Changes'}
                </button>
            </div>
        </form>
    )
}

export default PostForm
