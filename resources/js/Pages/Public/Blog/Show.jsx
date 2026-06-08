import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';

export default function Show({ post }) {
    return (
        <DynamicLayout>
            <Head title={post.title} />
            
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Link href={route('blog.index')} className="text-blue-600 hover:underline mb-8 inline-block">
                    &larr; Back to Blog
                </Link>

                <header className="mb-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{post.title}</h1>
                    <div className="text-gray-500">
                        Published on {new Date(post.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </header>

                {post.featured_image && (
                    <img 
                        src={`/storage/${post.featured_image}`} 
                        alt={post.title} 
                        className="w-full h-auto rounded-xl shadow-md mb-10 object-cover max-h-[500px]"
                    />
                )}

                <div 
                    className="prose prose-lg md:prose-xl mx-auto max-w-none text-gray-800"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                <hr className="my-12 border-gray-200" />

                {/* Engagement Section Placeholder */}
                <section className="max-w-3xl mx-auto">
                    {post.allow_reactions && (
                        <div className="mb-8 p-4 bg-gray-50 rounded-lg text-center">
                            <span className="text-gray-500 italic">Reactions module coming soon...</span>
                        </div>
                    )}

                    {post.allow_comments && (
                        <div className="p-6 bg-white shadow-sm rounded-lg border border-gray-100">
                            <h3 className="text-2xl font-bold mb-4">Comments</h3>
                            <p className="text-gray-500 italic text-center py-8">Comments module coming soon...</p>
                        </div>
                    )}
                </section>
            </article>
        </DynamicLayout>
    );
}
