import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';

export default function Index({ posts, allowUserPosts }) {
    const { auth } = usePage().props;

    return (
        <DynamicLayout>
            <Head title="Community Blog" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12 relative">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'var(--font-family)' }}>Community Blog</h1>
                    <p className="text-xl text-gray-600">Stay updated with the latest news and announcements.</p>
                    {allowUserPosts && auth?.user && (
                        <div className="mt-6 md:absolute md:top-0 md:right-0 md:mt-0">
                            <Link 
                                href={route('blog.create')} 
                                className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700 transition"
                            >
                                + Create Post
                            </Link>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.data.map(post => (
                        <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                            {post.featured_image ? (
                                <img 
                                    src={`/storage/${post.featured_image}`} 
                                    alt={post.title} 
                                    className="w-full h-48 object-cover"
                                />
                            ) : (
                                <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                                    <span className="text-gray-400">No Image</span>
                                </div>
                            )}
                            
                            <div className="p-6">
                                <div className="text-sm text-gray-500 mb-2">
                                    {new Date(post.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                                </div>
                                <h2 className="text-xl font-semibold mb-3 text-gray-900 line-clamp-2">
                                    <Link href={route('blog.show', post.slug)} className="hover:text-blue-600">
                                        {post.title}
                                    </Link>
                                </h2>
                                <Link 
                                    href={route('blog.show', post.slug)} 
                                    className="text-blue-600 font-medium hover:underline inline-flex items-center"
                                >
                                    Read Article &rarr;
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                {posts.data.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No blog posts available at the moment.
                    </div>
                )}

                {/* Pagination */}
                {posts.links && posts.links.length > 3 && (
                    <div className="mt-12 flex justify-center flex-wrap gap-2">
                        {posts.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`px-4 py-2 border rounded-md ${link.active ? 'text-white' : 'bg-white text-gray-700 hover:bg-gray-50'} ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                style={link.active ? { backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' } : {}}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </DynamicLayout>
    );
}
