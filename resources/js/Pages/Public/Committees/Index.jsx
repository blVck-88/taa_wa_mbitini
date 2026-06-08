import React from 'react';
import { Head } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';
import { Users, Mail } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export default function Index({ committees }) {
    
    // Dynamic Icon Component
    const DynamicIcon = ({ name, size = 24, className = '' }) => {
        const IconComponent = LucideIcons[name];
        if (!IconComponent) return <Users size={size} className={className} />;
        return <IconComponent size={size} className={className} />;
    };

    return (
        <DynamicLayout>
            <Head title="Community Leadership" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'var(--font-family)' }}>
                        Community Leadership
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Meet the dedicated committees working to support and manage our community welfare initiatives.
                    </p>
                </div>

                <div className="space-y-12">
                    {committees.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-sm border border-gray-100">
                            No committees have been established yet.
                        </div>
                    ) : (
                        committees.map(committee => (
                            <section key={committee.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                                {/* Committee Header */}
                                <div className="p-8 border-b border-gray-100 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-5">
                                        <DynamicIcon name={committee.icon} size={120} />
                                    </div>
                                    
                                    <div className="relative z-10 flex items-start gap-4">
                                        <div className="p-4 rounded-xl text-white shadow-sm shrink-0" style={{ backgroundColor: 'var(--primary-color)' }}>
                                            <DynamicIcon name={committee.icon} size={32} />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-bold text-gray-900 mb-2">{committee.name}</h2>
                                            {committee.description && (
                                                <p className="text-gray-600 max-w-3xl text-lg">{committee.description}</p>
                                            )}
                                            {committee.contact_email && (
                                                <div className="mt-4 flex items-center gap-2 text-blue-600 font-medium">
                                                    <Mail size={18} />
                                                    <a href={`mailto:${committee.contact_email}`} className="hover:underline">
                                                        {committee.contact_email}
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Committee Members */}
                                <div className="p-8 bg-gray-50">
                                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                        <Users size={20} className="text-gray-500" />
                                        Committee Members
                                    </h3>
                                    
                                    {committee.members.length === 0 ? (
                                        <p className="text-gray-500 italic">Members have not been assigned yet.</p>
                                    ) : (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {committee.members.map(member => (
                                                <div key={member.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
                                                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner shrink-0" style={{ backgroundColor: 'var(--secondary-color)' }}>
                                                        {member.user?.name ? member.user.name.charAt(0).toUpperCase() : '?'}
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-gray-900 text-lg">{member.user?.name || 'Unknown User'}</div>
                                                        <div className="text-sm font-medium text-blue-600 mb-1">{member.role}</div>
                                                        {(member.user?.village_or_location || member.user?.occupation_or_skills) && (
                                                            <div className="text-xs text-gray-500 line-clamp-1">
                                                                {[member.user?.village_or_location, member.user?.occupation_or_skills].filter(Boolean).join(' • ')}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </section>
                        ))
                    )}
                </div>
            </div>
        </DynamicLayout>
    );
}
