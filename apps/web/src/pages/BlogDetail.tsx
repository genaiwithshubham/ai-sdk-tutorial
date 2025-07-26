import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Calendar, Clock, User, Sparkles, Search } from 'lucide-react';
import { mockBlogs } from '../data/mockBlogs';
import { Loader } from '../components/Loader';
import { SimilarBlogsSidebar } from '../components/SideBar';
import { ChatBot } from '../components/ChatBox';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Blog } from '../types';
import Markdown from 'react-markdown';

export const BlogDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [chunks, setChunks] = useState<string[]>([]);

    const { data, isLoading, isError } = useQuery({
        queryKey: ['blogs', id], queryFn: async () => {
            const response = await fetch(`http://localhost:3001/api/blogs/${id}`)
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.json()
        },
    })

    const summarizeMutation = useMutation({
        mutationFn: async (id: string) => {
            const response = await fetch(`http://localhost:3001/api/blogs/summarize`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id })
            })
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.body
        },
    })

    useEffect(() => {
        const execute = async () => {
            //@ts-expect-error
            const reader = summarizeMutation.data.getReader();
            const decoder = new TextDecoder();
            while (true) {
                const { done, value } = await reader.read();

                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                setChunks(prev => [...prev, chunk]);
            } 
        }
        if(summarizeMutation.data){

            execute()
        }
    }, [summarizeMutation.data])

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

    const generateSummary = async () => {
        summarizeMutation.mutate(id || "")
    };

    const findSimilarBlogs = () => {
        setIsSidebarOpen(true);
    };

    // Find similar blogs based on tags
    const similarBlogs = mockBlogs.filter(b =>
        b.id !== blog.id &&
        b.tags.some(tag => blog.tags.includes(tag))
    ).slice(0, 4); // Limit to 4 similar blogs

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

                            <div className="flex gap-3 mb-6">
                                <button
                                    onClick={generateSummary}
                                    disabled={summarizeMutation.isPending}
                                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Sparkles size={16} className="mr-2" />
                                    {summarizeMutation.isPending ? 'Generating...' : 'Generate Summary'}
                                </button>

                                <button
                                    onClick={findSimilarBlogs}
                                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                >
                                    <Search size={16} className="mr-2" />
                                    Find Similar
                                </button>
                            </div>

                            {summarizeMutation.status == "pending" && <Loader />}

                            {summarizeMutation.status == "success" && (
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                                    <h3 className="font-semibold text-blue-900 mb-2">Summary</h3>
                                    <div>
                                        {chunks.map((chunk, index) => (
                                            <span key={index}>{chunk}</span>
                                        ))}
                                    </div>
                                </div>
                             )}
                        </header>

                        <div className='prose'><Markdown>{blog.content}</Markdown></div>
                    </article>
                </div>
            </div>

            <SimilarBlogsSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                similarBlogs={similarBlogs}
                currentBlogId={blog.id}
            />

            <ChatBot authorName={blog.author} />
        </div>
    );
};