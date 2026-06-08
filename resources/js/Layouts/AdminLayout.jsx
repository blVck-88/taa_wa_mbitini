import React from 'react';
import AdminSidebar from '@/Components/AdminSidebar';
import { Head, Link } from '@inertiajs/react';

export default function AdminLayout({ user, header, children, title }) {
    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden">
            {title && <Head title={title} />}
            
            {/* Sidebar Navigation */}
            <AdminSidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Header */}
                <header className="bg-white shadow-sm z-10 py-4 px-6 flex justify-between items-center">
                    <div>
                        {header && <h2 className="font-semibold text-xl text-gray-800 leading-tight">{header}</h2>}
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600 text-sm">Welcome, {user?.name}</span>
                        <Link 
                            href={route('logout')} 
                            method="post" 
                            as="button"
                            className="text-sm text-red-600 hover:underline"
                        >
                            Log Out
                        </Link>
                    </div>
                </header>

                {/* Scrollable Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
