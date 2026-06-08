import React from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';

export default function Index({ users }) {
    const { flash } = usePage().props;

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this member?')) {
            router.delete(route('admin.users.destroy', id));
        }
    };

    return (
        <AdminLayout header="Members" title="Manage Members">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">Community Members</h3>
                    <Link 
                        href={route('admin.users.create')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
                    >
                        <Plus size={18} />
                        <span>Add Member</span>
                    </Link>
                </div>

                {flash?.success && (
                    <div className="bg-green-50 text-green-800 p-4 border-b border-green-100">
                        {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="bg-red-50 text-red-800 p-4 border-b border-red-100">
                        {flash.error}
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                                <th className="p-4 font-semibold border-b">Name</th>
                                <th className="p-4 font-semibold border-b">Contact Info</th>
                                <th className="p-4 font-semibold border-b">Location & Skills</th>
                                <th className="p-4 font-semibold border-b text-center">Directory</th>
                                <th className="p-4 font-semibold border-b text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.data.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-gray-500">
                                        No members found.
                                    </td>
                                </tr>
                            ) : (
                                users.data.map(user => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900 flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs uppercase">
                                                    {user.name.charAt(0)}
                                                </div>
                                                {user.name}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-gray-600">{user.email}</div>
                                            {user.phone_number && <div className="text-sm text-gray-500">{user.phone_number}</div>}
                                        </td>
                                        <td className="p-4">
                                            {user.village_or_location && <div className="text-gray-700">{user.village_or_location}</div>}
                                            {user.occupation_or_skills && <div className="text-sm text-gray-500">{user.occupation_or_skills}</div>}
                                        </td>
                                        <td className="p-4 text-center">
                                            {user.is_public ? (
                                                <span className="inline-flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-medium">
                                                    <Eye size={14} /> Public
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-gray-500 bg-gray-100 px-2 py-1 rounded text-xs font-medium">
                                                    <EyeOff size={14} /> Hidden
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 text-right space-x-3">
                                            <Link 
                                                href={route('admin.users.edit', user.id)}
                                                className="text-blue-600 hover:text-blue-800 transition-colors p-1"
                                                title="Edit"
                                            >
                                                <Edit size={18} className="inline" />
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(user.id)}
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
                {users.links && users.links.length > 3 && (
                    <div className="p-4 border-t border-gray-100 flex justify-center flex-wrap gap-2">
                        {users.links.map((link, index) => (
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
