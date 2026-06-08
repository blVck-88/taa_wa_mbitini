import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { useForm } from '@inertiajs/react';

export default function Form({ auth, event }) {
    const isEditing = !!event.id;
    
    // Format dates for HTML5 datetime-local input
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const d = new Date(dateString);
        return d.toISOString().slice(0, 16); // "YYYY-MM-DDThh:mm"
    };

    const { data, setData, post, put, processing, errors } = useForm({
        title: event.title || '',
        description: event.description || '',
        event_date: formatDate(event.event_date),
        end_date: formatDate(event.end_date),
        location: event.location || '',
        status: event.status || 'scheduled',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('admin.events.update', event.id));
        } else {
            post(route('admin.events.store'));
        }
    };

    return (
        <AdminLayout user={auth.user} header={isEditing ? 'Edit Event' : 'Create Event'} title={isEditing ? 'Edit Event' : 'Create Event'}>
            <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                            <input 
                                type="text" 
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                            />
                            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea 
                                rows={5}
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                            />
                            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-80 space-y-6 shrink-0">
                    <div className="bg-white p-6 rounded-lg shadow space-y-4">
                        <h3 className="font-semibold text-gray-800 border-b pb-2">Scheduling</h3>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date & Time</label>
                            <input 
                                type="datetime-local" 
                                className="w-full rounded-md border-gray-300 shadow-sm"
                                value={data.event_date}
                                onChange={e => setData('event_date', e.target.value)}
                            />
                            {errors.event_date && <p className="text-red-500 text-sm mt-1">{errors.event_date}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">End Date & Time (Optional)</label>
                            <input 
                                type="datetime-local" 
                                className="w-full rounded-md border-gray-300 shadow-sm"
                                value={data.end_date}
                                onChange={e => setData('end_date', e.target.value)}
                            />
                            {errors.end_date && <p className="text-red-500 text-sm mt-1">{errors.end_date}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input 
                                type="text" 
                                className="w-full rounded-md border-gray-300 shadow-sm"
                                value={data.location}
                                onChange={e => setData('location', e.target.value)}
                            />
                            {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select 
                                className="w-full rounded-md border-gray-300 shadow-sm"
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                            >
                                <option value="scheduled">Scheduled</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>

                        <button 
                            type="submit" 
                            disabled={processing}
                            className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700 mt-4"
                        >
                            {isEditing ? 'Update Event' : 'Save Event'}
                        </button>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}
