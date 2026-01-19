import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { blogService } from '../services/api'

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const { data: blog, isLoading, error } = useQuery({
    queryKey: ['blog', id],
    queryFn: () => blogService.getBlogById(Number(id)),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded">
        Blog not found
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="text-blue-600 hover:text-blue-800 mb-6"
      >
        ← Back to Blogs
      </button>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {blog.coverImage && (
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-64 object-cover"
          />
        )}
        
        <div className="p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.category.map((cat) => (
              <span
                key={cat}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
              >
                {cat}
              </span>
            ))}
          </div>
          
          <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
          
          <div className="flex items-center gap-4 text-gray-600 mb-6">
            <span>{new Date(blog.date).toLocaleDateString()}</span>
            <span>•</span>
            <span>{blog.readTime || '5 min read'}</span>
          </div>
          
          <p className="text-gray-700 text-lg mb-6">{blog.description}</p>
          
          <div className="prose max-w-none">
            <p className="text-gray-800 whitespace-pre-line">{blog.content}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogDetail