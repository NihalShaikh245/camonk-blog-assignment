import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              CA Monk Blog
            </Link>
            <div className="flex gap-4">
              <Link
                to="/"
                className={`px-4 py-2 rounded ${location.pathname === '/' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'}`}
              >
                Home
              </Link>
              <Link
                to="/create"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                New Blog
              </Link>
            </div>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-white border-t py-6 text-center text-gray-600">
        <p>© 2024 CA Monk Blog</p>
      </footer>
    </div>
  )
}

export default Layout