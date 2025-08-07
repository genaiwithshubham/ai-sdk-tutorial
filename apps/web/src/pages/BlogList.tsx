import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Blog } from '../types';
import { BlogCard } from '../components/BlogCard';

export const BlogList: React.FC = () => {
  const blogs = useQuery({
    queryKey: ['blogs'], queryFn: async () => {
      const response = await fetch('http://localhost:3001/api/blogs/')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    },
  })

  if(blogs.isError) return <p>Something went wrong!! Try Again</p>
  if(blogs.isLoading) return <p>Loading...</p>

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-lg text-gray-600">
            Insights, tutorials, and thoughts on modern web development
          </p>
        </header>

        <div className="space-y-8">
          {blogs?.data?.data.map((blog: Blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </div>
  );
};