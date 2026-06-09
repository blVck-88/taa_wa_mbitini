import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, FileText, Image as ImageIcon, Calendar, File, Settings, Megaphone, Users } from 'lucide-react';

export default function AdminSidebar() {
    const { url } = usePage();

    const isActive = (path) => url.startsWith(path);

    const navItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Members', path: '/admin/users', icon: <Users size={20} /> },
        { name: 'Committees', path: '/admin/committees', icon: <Users size={20} /> },
        { name: 'Pages', path: '/admin/pages', icon: <File size={20} /> },
        { name: 'Blog Posts', path: '/admin/posts', icon: <FileText size={20} /> },
        { name: 'Events', path: '/admin/events', icon: <Calendar size={20} /> },
        { name: 'Documents', path: '/admin/documents', icon: <File size={20} /> },
        { name: 'Announcements', path: '/admin/announcements', icon: <Megaphone size={20} /> },
        { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
    ];

    return (
        <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col shadow-lg">
            <div className="p-4 flex items-center justify-center border-b border-gray-800">
                <span className="text-xl font-bold tracking-wider">CMS Admin</span>
            </div>
            
            <nav className="flex-1 mt-6 px-4 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                            isActive(item.path) 
                                ? 'bg-blue-600 text-white' 
                                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                        }`}
                    >
                        {item.icon}
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <Link 
                    href="/" 
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                    &larr; Back to Website
                </Link>
            </div>
        </aside>
    );
}
