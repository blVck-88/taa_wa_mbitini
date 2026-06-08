import React from 'react';
import { useForm, usePage, Link, router } from '@inertiajs/react';
import { MessageSquare, Trash2 } from 'lucide-react';

export default function CommentsSection({ modelId, modelType, comments = [] }) {
    const { auth } = usePage().props;
    const isLoggedIn = auth.user !== null;
    
    const { data, setData, post, processing, reset, errors } = useForm({
        body: '',
        commentable_id: modelId,
        commentable_type: modelType,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('comments.store'), {
            preserveScroll: true,
            onSuccess: () => reset('body')
        });
    };

    const handleDelete = (commentId) => {
        if (confirm('Are you sure you want to delete this comment?')) {
            router.delete(route('comments.destroy', commentId), {
                preserveScroll: true
            });
        }
    };

    return (
        <div className="bg-white shadow-sm rounded-lg border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                <MessageSquare size={20} className="text-gray-500" />
                <h3 className="text-xl font-bold text-gray-800">Comments ({comments.length})</h3>
            </div>

            <div className="p-6">
                {/* Comment Form */}
                <div className="mb-8">
                    {isLoggedIn ? (
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <textarea
                                rows="3"
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                placeholder="Add to the discussion..."
                                value={data.body}
                                onChange={(e) => setData('body', e.target.value)}
                                required
                            />
                            {errors.body && <p className="text-red-500 text-sm">{errors.body}</p>}
                            <div className="flex justify-end">
                                <button 
                                    type="submit" 
                                    disabled={processing || !data.body.trim()}
                                    className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 font-medium transition-colors"
                                    style={{ backgroundColor: 'var(--primary-color)' }}
                                >
                                    Post Comment
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="bg-blue-50 text-blue-800 p-4 rounded-md text-center">
                            Please <Link href={route('login')} className="font-bold underline">log in</Link> to leave a comment.
                        </div>
                    )}
                </div>

                {/* Comments List */}
                <div className="space-y-6">
                    {comments.length === 0 ? (
                        <p className="text-gray-500 italic text-center py-4">No comments yet. Be the first to share your thoughts!</p>
                    ) : (
                        comments.map((comment) => {
                            const isOwner = isLoggedIn && auth.user.id === comment.user_id;
                            const isContentManager = isLoggedIn && (auth.user.roles?.includes('Content Manager') || auth.user.roles?.includes('Super Admin'));
                            const canDelete = isOwner || isContentManager;

                            return (
                                <div key={comment.id} className="flex gap-4">
                                    <div className="shrink-0">
                                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold uppercase">
                                            {comment.user?.name ? comment.user.name.charAt(0) : '?'}
                                        </div>
                                    </div>
                                    <div className="flex-1 bg-gray-50 p-4 rounded-lg">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <span className="font-bold text-gray-900">{comment.user?.name || 'Unknown User'}</span>
                                                <span className="text-gray-500 text-sm ml-2">
                                                    {new Date(comment.created_at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                                                </span>
                                            </div>
                                            {canDelete && (
                                                <button 
                                                    onClick={() => handleDelete(comment.id)}
                                                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                                    title="Delete comment"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                        <p className="text-gray-800 whitespace-pre-wrap">{comment.body}</p>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}
