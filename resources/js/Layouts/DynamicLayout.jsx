import React from 'react';
import { usePage, Link } from '@inertiajs/react';

export default function DynamicLayout({ children }) {
    const { global_theme } = usePage().props;

    // Use .env derived global theme
    const primaryColor = global_theme?.primary_color || '#0d6efd';
    const secondaryColor = global_theme?.secondary_color || '#198754';
    const fontFamily = global_theme?.font_family || 'Poppins, sans-serif';

    const dynamicStyles = {
        '--primary-color': primaryColor,
        '--secondary-color': secondaryColor,
        '--font-family': fontFamily,
        fontFamily: 'var(--font-family)',
    };

    return (
        <div style={dynamicStyles} className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="shrink-0 flex items-center">
                                <Link href="/" className="text-xl font-bold text-gray-800" style={{ color: 'var(--primary-color)' }}>
                                    Taa Wa Mbitini
                                </Link>
                            </div>
                            <div className="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8">
                                <Link href="/" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">Home</Link>
                                <Link href={route('blog.index')} className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">Blog</Link>
                                <Link href={route('events.index')} className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">Events</Link>
                                <Link href={route('documents.index')} className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">Documents</Link>
                            </div>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
                            {usePage().props.auth?.user ? (
                                <>
                                    <Link href={route('directory.index')} className="text-sm font-medium text-gray-500 hover:text-gray-700">Directory</Link>
                                    <Link href={route('dashboard')} className="text-sm font-medium text-gray-500 hover:text-gray-700">Dashboard</Link>
                                </>
                            ) : (
                                <>
                                    <Link href={route('login')} className="text-sm font-medium text-gray-500 hover:text-gray-700">Log in</Link>
                                    <Link href={route('register')} className="text-sm font-medium text-gray-500 hover:text-gray-700">Register</Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
            <main>
                {children}
            </main>
        </div>
    );
}
