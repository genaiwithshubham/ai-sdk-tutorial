import React from 'react';
import { mockBlogs } from '../data/mockBlogs';
import { BlogCard } from '../components/BlogCard';

export const BlogList: React.FC = () => {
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
          {mockBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </div>
  );
};