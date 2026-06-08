import React, { useState } from 'react';
import { useForm, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Plus, Trash2 } from 'lucide-react';

export default function Form({ committee = null, availableUsers = [] }) {
    const isEditing = !!committee;

    const { data, setData, post, put, processing, errors } = useForm({
        name: committee?.name || '',
        description: committee?.description || '',
        icon: committee?.icon || '',
        contact_email: committee?.contact_email || '',
        members: committee?.members || []
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('admin.committees.update', committee.id));
        } else {
            post(route('admin.committees.store'));
        }
    };

    const addMember = () => {
        setData('members', [...data.members, { user_id: '', role: 'Member' }]);
    };

    const removeMember = (index) => {
        const newMembers = [...data.members];
        newMembers.splice(index, 1);
        setData('members', newMembers);
    };

    const updateMember = (index, field, value) => {
        const newMembers = [...data.members];
        newMembers[index][field] = value;
        setData('members', newMembers);
    };

    return (
        <AdminLayout header={isEditing ? 'Edit Committee' : 'Create Committee'} title={isEditing ? 'Edit Committee' : 'New Committee'}>
            <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
                
                {/* Basic Details */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Committee Details</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows="3"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Contact Email</label>
                                <input
                                    type="email"
                                    value={data.contact_email}
                                    onChange={(e) => setData('contact_email', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                                {errors.contact_email && <p className="text-red-500 text-sm mt-1">{errors.contact_email}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Icon (optional)</label>
                                <input
                                    type="text"
                                    placeholder="e.g. ShieldAlert"
                                    value={data.icon}
                                    onChange={(e) => setData('icon', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Member Management - Only show on Edit for simplicity, or allow on create if wanted */}
                {isEditing && (
                    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                        <div className="flex justify-between items-center mb-4 border-b pb-2">
                            <h3 className="text-lg font-bold text-gray-800">Committee Members</h3>
                            <button
                                type="button"
                                onClick={addMember}
                                className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium"
                            >
                                <Plus size={16} /> Add Member
                            </button>
                        </div>

                        <div className="space-y-3">
                            {data.members.length === 0 ? (
                                <p className="text-gray-500 italic text-sm">No members assigned yet.</p>
                            ) : (
                                data.members.map((member, index) => (
                                    <div key={index} className="flex items-center gap-3 bg-gray-50 p-3 rounded border border-gray-200">
                                        <div className="flex-1">
                                            <select
                                                value={member.user_id}
                                                onChange={(e) => updateMember(index, 'user_id', e.target.value)}
                                                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                                                required
                                            >
                                                <option value="" disabled>Select User</option>
                                                {availableUsers.map(user => (
                                                    <option key={user.id} value={user.id}>{user.name} ({user.email})</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="w-48">
                                            <input
                                                type="text"
                                                placeholder="Role (e.g. Chairman)"
                                                value={member.role}
                                                onChange={(e) => updateMember(index, 'role', e.target.value)}
                                                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                                                required
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeMember(index)}
                                            className="text-red-500 hover:text-red-700 p-1"
                                            title="Remove Member"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))
                            )}
                            {errors.members && <p className="text-red-500 text-sm mt-1">{errors.members}</p>}
                        </div>
                    </div>
                )}

                <div className="flex justify-end gap-3">
                    <Link
                        href={route('admin.committees.index')}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                        {isEditing ? 'Save Changes' : 'Create Committee'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
