import { useParams } from 'react-router-dom'

const PostDetailPage = () => {
  const { slug } = useParams<{ slug: string }>()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="h-64 bg-gray-200"></div>
        
        <div className="p-8">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Sample Post Title for {slug}
            </h1>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>By John Doe</span>
              <span>•</span>
              <span>Published on March 15, 2024</span>
              <span>•</span>
              <span>5 min read</span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
            <p>
              This is a sample post content. In a real application, this would be rendered
              from markdown or rich text content fetched from your API.
            </p>
            
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud exercitation ullamco laboris.
            </p>

            <h2>Section Title</h2>
            
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
              eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>

          <footer className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Web Development'].map((tag) => (
                <span
                  key={tag}
                  className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </footer>
        </div>
      </article>
    </div>
  )
}

export default PostDetailPage