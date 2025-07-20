import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import { Blog } from '../data/mockBlogs';

interface SimilarBlogsSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  similarBlogs: Blog[];
  currentBlogId: string;
}

export const SimilarBlogsSidebar: React.FC<SimilarBlogsSidebarProps> = ({
  isOpen,
  onClose,
  similarBlogs,
  currentBlogId
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Similar Blogs</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 space-y-4 overflow-y-auto h-full pb-20">
          {similarBlogs
            .filter(blog => blog.id !== currentBlogId)
            .length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <p>No similar blogs found.</p>
            </div>
          ) : (
            similarBlogs
            .filter(blog => blog.id !== currentBlogId)
            .map((blog) => (
              <div key={blog.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <h4 className="font-medium text-gray-900 mb-2">
                  <Link 
                    to={`/blog/${blog.id}`}
                    className="hover:text-blue-600 transition-colors"
                    onClick={onClose}
                  >
                    {blog.title}
                  </Link>
                </h4>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {blog.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {blog.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/blog/${blog.id}`}
                    className="text-blue-600 hover:text-blue-800 transition-colors"
                    onClick={onClose}
                  >
                    <ExternalLink size={14} />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};