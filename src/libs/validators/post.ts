import { z } from 'zod'

export const createPostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  content: z.string().min(1, 'Content is required'),
  excerpt: z.string().max(500, 'Excerpt must be less than 500 characters').optional(),
  tags: z.array(z.string()).max(10, 'Maximum 10 tags allowed').default([]),
  status: z.enum(['draft', 'published']).default('draft'),
  featuredImage: z.string().url('Please enter a valid image URL').optional(),
})

export const updatePostSchema = createPostSchema.extend({
  id: z.string(),
}).partial().extend({
  id: z.string(),
})

export type CreatePostFormData = z.infer<typeof createPostSchema>
export type UpdatePostFormData = z.infer<typeof updatePostSchema>