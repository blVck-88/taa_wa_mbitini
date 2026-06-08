import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { useForm, Head } from '@inertiajs/react';
import TiptapEditor from '@/Components/CMS/TiptapEditor';

export default function Form({ auth, post }) {
    const isEditing = !!post.id;
    
    const { data, setData, post: submitPost, put, processing, errors } = useForm({
        title: post.title || '',
        content: post.content || '',
        status: post.status || 'draft',
        allow_comments: post.allow_comments ?? true,
        allow_reactions: post.allow_reactions ?? true,
        featured_image: null,
        _method: isEditing ? 'put' : 'post' // For handling file uploads with PUT requests in Laravel
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (isEditing) {
            // Must use POST with _method=put to send files in Laravel Inertia
            submitPost(route('admin.posts.update', post.id));
        } else {
            submitPost(route('admin.posts.store'));
        }
    };

    return (
        <AdminLayout user={auth.user} header={isEditing ? 'Edit Post' : 'Create Post'} title={isEditing ? 'Edit Post' : 'Create Post'}>
            <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-6">
                {/* Main Editor Column */}
                <div className="flex-1 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Post Title</label>
                            <input 
                                type="text" 
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-lg py-2"
                                placeholder="Enter an engaging title..."
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                            />
                            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                            <TiptapEditor 
                                content={data.content}
                                onChange={(html) => setData('content', html)}
                            />
                            {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content}</p>}
                        </div>
                    </div>
                </div>

                {/* Sidebar Configuration Column */}
                <div className="w-full lg:w-80 space-y-6 shrink-0">
                    <div className="bg-white p-6 rounded-lg shadow space-y-4">
                        <h3 className="font-semibold text-gray-800 border-b pb-2">Publishing</h3>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select 
                                className="w-full rounded-md border-gray-300 shadow-sm"
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                            >
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </div>

                        <button 
                            type="submit" 
                            disabled={processing}
                            className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isEditing ? 'Update Post' : 'Save Post'}
                        </button>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow space-y-4">
                        <h3 className="font-semibold text-gray-800 border-b pb-2">Engagement Settings</h3>
                        
                        <label className="flex items-center">
                            <input 
                                type="checkbox" 
                                className="rounded border-gray-300 text-indigo-600 shadow-sm"
                                checked={data.allow_comments}
                                onChange={e => setData('allow_comments', e.target.checked)}
                            />
                            <span className="ml-2 text-sm text-gray-600">Allow Comments</span>
                        </label>

                        <label className="flex items-center">
                            <input 
                                type="checkbox" 
                                className="rounded border-gray-300 text-indigo-600 shadow-sm"
                                checked={data.allow_reactions}
                                onChange={e => setData('allow_reactions', e.target.checked)}
                            />
                            <span className="ml-2 text-sm text-gray-600">Allow Reactions</span>
                        </label>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow space-y-4">
                        <h3 className="font-semibold text-gray-800 border-b pb-2">Featured Image</h3>
                        
                        {post.featured_image && !data.featured_image && (
                            <img src={`/storage/${post.featured_image}`} alt="Current featured" className="w-full rounded-md object-cover h-32 mb-2" />
                        )}

                        <input 
                            type="file" 
                            accept="image/*"
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            onChange={e => setData('featured_image', e.target.files[0])}
                        />
                        {errors.featured_image && <p className="text-red-500 text-sm">{errors.featured_image}</p>}
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}
