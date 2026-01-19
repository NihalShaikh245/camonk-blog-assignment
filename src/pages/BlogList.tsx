import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { blogService } from '../services/api'
import { useNavigate } from 'react-router-dom'

const BlogList: React.FC = () => {
  const navigate = useNavigate()
  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: blogService.getAllBlogs,
  })

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded">
        Error loading blogs
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Latest Blogs</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs?.map((blog) => (
          <div
            key={blog.id}
            onClick={() => navigate(`/blog/${blog.id}`)}
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
          >
            {blog.coverImage && (
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                {blog.category.map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
              <p className="text-gray-600 mb-4">{blog.description}</p>
              <div className="flex justify-between text-sm text-gray-500">
                <span>{new Date(blog.date).toLocaleDateString()}</span>
                <span>{blog.readTime || '5 min read'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BlogList