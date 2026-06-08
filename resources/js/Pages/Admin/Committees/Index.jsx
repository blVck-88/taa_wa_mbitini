import React from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Plus, Edit, Trash2, Users } from 'lucide-react';

export default function Index({ committees }) {
    const { flash } = usePage().props;

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this committee?')) {
            router.delete(route('admin.committees.destroy', id));
        }
    };

    return (
        <AdminLayout header="Committees" title="Manage Committees">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">Community Committees</h3>
                    <Link 
                        href={route('admin.committees.create')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
                    >
                        <Plus size={18} />
                        <span>Add Committee</span>
                    </Link>
                </div>

                {flash?.success && (
                    <div className="bg-green-50 text-green-800 p-4 border-b border-green-100">
                        {flash.success}
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                                <th className="p-4 font-semibold border-b">Committee Name</th>
                                <th className="p-4 font-semibold border-b">Contact</th>
                                <th className="p-4 font-semibold border-b">Members</th>
                                <th className="p-4 font-semibold border-b text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {committees.data.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="p-8 text-center text-gray-500">
                                        No committees found. Create one to get started!
                                    </td>
                                </tr>
                            ) : (
                                committees.data.map(committee => (
                                    <tr key={committee.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900">{committee.name}</div>
                                            <div className="text-sm text-gray-500 truncate max-w-xs">{committee.description}</div>
                                        </td>
                                        <td className="p-4 text-gray-600">{committee.contact_email || 'N/A'}</td>
                                        <td className="p-4 text-gray-600">
                                            <div className="flex items-center gap-1">
                                                <Users size={16} className="text-blue-500" />
                                                <span>{committee.members_count}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right space-x-3">
                                            <Link 
                                                href={route('admin.committees.edit', committee.id)}
                                                className="text-blue-600 hover:text-blue-800 transition-colors p-1"
                                                title="Edit"
                                            >
                                                <Edit size={18} className="inline" />
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(committee.id)}
                                                className="text-red-500 hover:text-red-700 transition-colors p-1"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} className="inline" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {committees.links && committees.links.length > 3 && (
                    <div className="p-4 border-t border-gray-100 flex justify-center flex-wrap gap-2">
                        {committees.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`px-3 py-1 border rounded ${link.active ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 hover:bg-gray-50'} ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
