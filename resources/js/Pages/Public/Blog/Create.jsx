import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        excerpt: '',
        content: '',
    });

    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: 'Write your story here...',
            }),
        ],
        content: '',
        onUpdate: ({ editor }) => {
            setData('content', editor.getHTML());
        },
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('blog.store'));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Create Blog Post</h2>}>
            <Head title="Create Post" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-4">
                        <Link href={route('blog.index')} className="text-blue-600 hover:underline flex items-center gap-2">
                            &larr; Back to Blog
                        </Link>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Title</label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    placeholder="A catchy title..."
                                    required
                                />
                                {errors.title && <div className="text-red-500 text-xs mt-1">{errors.title}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Short Excerpt (Optional)</label>
                                <textarea
                                    value={data.excerpt}
                                    onChange={e => setData('excerpt', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    placeholder="A brief summary of your post"
                                    rows="2"
                                />
                                {errors.excerpt && <div className="text-red-500 text-xs mt-1">{errors.excerpt}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                                
                                {editor && (
                                    <div className="border border-gray-300 rounded-md shadow-sm mb-2 p-2 flex gap-2 flex-wrap bg-gray-50">
                                        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={`px-2 py-1 border rounded ${editor.isActive('bold') ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}>Bold</button>
                                        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={`px-2 py-1 border rounded ${editor.isActive('italic') ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}>Italic</button>
                                        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`px-2 py-1 border rounded ${editor.isActive('heading', { level: 2 }) ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}>H2</button>
                                        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={`px-2 py-1 border rounded ${editor.isActive('heading', { level: 3 }) ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}>H3</button>
                                        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={`px-2 py-1 border rounded ${editor.isActive('bulletList') ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}>Bullet List</button>
                                    </div>
                                )}

                                <div className="border border-gray-300 rounded-md shadow-sm min-h-[300px] prose max-w-none p-4">
                                    <EditorContent editor={editor} />
                                </div>
                                {errors.content && <div className="text-red-500 text-xs mt-1">{errors.content}</div>}
                            </div>

                            <div className="flex items-center gap-4 pt-4">
                                <button
                                    disabled={processing || !data.title || !data.content || data.content === '<p></p>'}
                                    type="submit"
                                    className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700 focus:bg-indigo-700 active:bg-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150 disabled:opacity-50"
                                >
                                    Publish Post
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
