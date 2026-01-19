import axios from 'axios'

const API_BASE_URL = 'http://localhost:3001'

export const api = axios.create({
  baseURL: API_BASE_URL,
})

export interface Blog {
  id: number
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
  readTime?: string
}

export const blogService = {
  getAllBlogs: async (): Promise<Blog[]> => {
    const response = await api.get('/blogs')
    return response.data
  },
  
  getBlogById: async (id: number): Promise<Blog> => {
    const response = await api.get(`/blogs/${id}`)
    return response.data
  },
  
  createBlog: async (blogData: Omit<Blog, 'id'>): Promise<Blog> => {
    const response = await api.post('/blogs', blogData)
    return response.data
  },
}