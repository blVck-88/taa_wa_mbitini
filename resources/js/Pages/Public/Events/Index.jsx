import React from 'react';
import { Head } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';
import { Calendar, MapPin, Clock } from 'lucide-react';

export default function Index({ events }) {
    return (
        <DynamicLayout>
            <Head title="Community Events" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'var(--font-family)' }}>Community Events</h1>
                    <p className="text-xl text-gray-600">Join us for upcoming community gatherings and meetings.</p>
                </div>

                <div className="space-y-6 max-w-4xl mx-auto">
                    {events.data.map(event => {
                        const eventDate = new Date(event.event_date);
                        const isPast = eventDate < new Date();
                        
                        return (
                            <div 
                                key={event.id} 
                                className={`bg-white p-6 rounded-lg shadow-sm border-l-4 transition-transform hover:translate-x-1 ${isPast ? 'border-gray-400 opacity-75' : 'border-blue-500'}`}
                                style={!isPast ? { borderLeftColor: 'var(--primary-color)' } : {}}
                            >
                                <div className="flex flex-col md:flex-row gap-6">
                                    {/* Date Badge */}
                                    <div className="shrink-0 flex flex-col items-center justify-center bg-gray-50 rounded-md w-24 h-24 border border-gray-100">
                                        <span className="text-sm font-bold text-red-500 uppercase">{eventDate.toLocaleString('default', { month: 'short' })}</span>
                                        <span className="text-3xl font-bold text-gray-900">{eventDate.getDate()}</span>
                                    </div>
                                    
                                    {/* Event Details */}
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <h2 className="text-2xl font-bold text-gray-900">{event.title}</h2>
                                            {event.status === 'completed' && <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Completed</span>}
                                        </div>
                                        
                                        <p className="text-gray-600 mb-4">{event.description}</p>
                                        
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                            <div className="flex items-center gap-1">
                                                <Clock size={16} />
                                                <span>{eventDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                            {event.location && (
                                                <div className="flex items-center gap-1">
                                                    <MapPin size={16} />
                                                    <span>{event.location}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {events.data.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No upcoming events scheduled.
                    </div>
                )}
            </div>
        </DynamicLayout>
    );
}
