import React, { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Calendar, Clock, User, Sparkles, Search } from 'lucide-react';
import { mockBlogs } from '../data/mockBlogs';
import { Loader } from '../components/Loader';
import { SimilarBlogsSidebar } from '../components/SideBar';
import { ChatBot } from '../components/ChatBox';

export const BlogDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [summary, setSummary] = useState<string>('');
    const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const blog = mockBlogs.find(b => b.id === id);

    if (!blog) {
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

    const generateSummary = async () => {
        setIsGeneratingSummary(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setSummary(`This article explores ${blog.title.toLowerCase()}, covering key concepts and practical applications. The author, ${blog.author}, provides insights into modern development practices and shares valuable techniques that can be immediately applied to real-world projects.`);
        setIsGeneratingSummary(false);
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
                                    disabled={isGeneratingSummary}
                                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Sparkles size={16} className="mr-2" />
                                    {isGeneratingSummary ? 'Generating...' : 'Generate Summary'}
                                </button>

                                <button
                                    onClick={findSimilarBlogs}
                                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                >
                                    <Search size={16} className="mr-2" />
                                    Find Similar
                                </button>
                            </div>

                            {isGeneratingSummary && <Loader />}

                            {summary && !isGeneratingSummary && (
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                                    <h3 className="font-semibold text-blue-900 mb-2">Summary</h3>
                                    <p className="text-blue-800">{summary}</p>
                                </div>
                            )}
                        </header>

                        <div
                            className="prose prose-lg max-w-none text-gray-900"
                            dangerouslySetInnerHTML={{ __html: blog.content }}
                        />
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