import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Index({ auth, setting }) {
    const { data, setData, post, processing, errors } = useForm({
        site_name: setting?.site_name || '',
        tagline: setting?.tagline || '',
        allow_user_posts: setting?.allow_user_posts || false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.settings.update'));
    };

    return (
        <AdminLayout user={auth.user} header="Global Settings">
            <Head title="Global Settings" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <form onSubmit={submit} className="space-y-6 max-w-2xl">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Site Name</label>
                                    <input
                                        type="text"
                                        value={data.site_name}
                                        onChange={e => setData('site_name', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    />
                                    {errors.site_name && <div className="text-red-500 text-xs mt-1">{errors.site_name}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Tagline</label>
                                    <input
                                        type="text"
                                        value={data.tagline}
                                        onChange={e => setData('tagline', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    />
                                    {errors.tagline && <div className="text-red-500 text-xs mt-1">{errors.tagline}</div>}
                                </div>

                                <div className="flex items-center">
                                    <input
                                        id="allow_user_posts"
                                        type="checkbox"
                                        checked={data.allow_user_posts}
                                        onChange={e => setData('allow_user_posts', e.target.checked)}
                                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="allow_user_posts" className="ml-2 block text-sm text-gray-900">
                                        Allow Logged-In Users to Create Blog Posts
                                    </label>
                                </div>
                                {errors.allow_user_posts && <div className="text-red-500 text-xs mt-1">{errors.allow_user_posts}</div>}

                                <div className="flex items-center gap-4">
                                    <button
                                        disabled={processing}
                                        type="submit"
                                        className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700 focus:bg-indigo-700 active:bg-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                    >
                                        Save Settings
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
