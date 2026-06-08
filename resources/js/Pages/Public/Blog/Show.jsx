import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';
import ReactionButtons from '@/Components/CMS/ReactionButtons';
import CommentsSection from '@/Components/CMS/CommentsSection';

export default function Show({ post, userReactions = [] }) {
    return (
        <DynamicLayout>
            <Head title={post.title} />
            
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Link href={route('blog.index')} className="text-blue-600 hover:underline mb-8 inline-block">
                    &larr; Back to Blog
                </Link>

                <header className="mb-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{post.title}</h1>
                    <div className="text-gray-500 flex flex-col items-center justify-center gap-4">
                        <span>Published on {new Date(post.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        
                        {/* Top Reactions */}
                        {post.allow_reactions && (
                            <div className="mt-2 inline-block bg-white p-2 rounded-full shadow-sm border border-gray-100">
                                <ReactionButtons 
                                    modelId={post.id} 
                                    modelType="App\Models\Post" 
                                    reactions={post.reactions || []} 
                                    userReactions={userReactions}
                                />
                            </div>
                        )}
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

                {/* Engagement Section */}
                <section className="max-w-3xl mx-auto space-y-8">
                    {post.allow_comments && (
                        <CommentsSection 
                            modelId={post.id} 
                            modelType="App\Models\Post" 
                            comments={post.comments || []} 
                        />
                    )}
                </section>
            </article>
        </DynamicLayout>
    );
}
