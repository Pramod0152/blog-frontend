const PostListPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Latest Posts</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder post cards */}
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-2">Sample Post Title {i}</h3>
              <p className="text-gray-600 mb-4">
                This is a sample excerpt for post {i}. It gives a brief overview of what the post contains...
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">John Doe</span>
                <span className="text-sm text-gray-500">2 days ago</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PostListPage