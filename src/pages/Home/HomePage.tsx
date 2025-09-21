const HomePage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to BlogApp
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Discover amazing stories and share your own
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Write Stories</h3>
            <p className="text-gray-600">Share your thoughts and experiences with the world</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Read & Discover</h3>
            <p className="text-gray-600">Explore content from amazing writers</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Connect</h3>
            <p className="text-gray-600">Join a community of passionate writers</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage