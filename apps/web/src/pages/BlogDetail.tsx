import React from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Blog } from '../types';
import Markdown from 'react-markdown';
import { BlogSummary } from '../components/BlogSummary';
export const BlogDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();

    const { data, isLoading, isError } = useQuery({
        queryKey: ['blogs', id], queryFn: async () => {
            const response = await fetch(`http://localhost:3001/api/blogs/${id}`)
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.json()
        },
    })

    if (isLoading) return <p>Loading...</p>

    if (isError) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog not found</h1>
                    <Link
                        to="/"
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                        Return to blog list
                    </Link>
                </div>
            </div>
        );
    }

    const blog: Blog = data.data

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                <div className="mb-8">
                    <Link
                        to="/"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-6"
                    >
                        <ArrowLeft size={20} className="mr-2" />
                        Back to all blogs
                    </Link>

                    <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                        <header className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                                {blog.title}
                            </h1>

                            <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                                <div className="flex items-center space-x-1">
                                    <User size={16} />
                                    <span>{blog.author}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <Calendar size={16} />
                                    <span>{new Date(blog.publishedAt).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <Clock size={16} />
                                    <span>{blog.readTime} min read</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {blog.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <BlogSummary id={id} />
                        </header>

                        <div className='prose'><Markdown>{blog.content}</Markdown></div>
                    </article>
                </div>
            </div>
        </div>
    );
};