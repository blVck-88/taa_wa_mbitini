import React, { useState } from 'react';
import { Head, router, Link } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';
import { Search, MapPin, Briefcase, Phone, Users } from 'lucide-react';

export default function Index({ users, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('directory.index'), { search }, { preserveState: true, replace: true });
    };

    return (
        <DynamicLayout>
            <Head title="Member Directory" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'var(--font-family)' }}>
                        Member Directory
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Connect with fellow community members. This directory is secure and only visible to registered welfare members.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto mb-16">
                    <form onSubmit={handleSearch} className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="block w-full pl-11 pr-4 py-4 border-gray-300 rounded-full leading-5 bg-white shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow sm:text-lg"
                            placeholder="Search by name, location, or skills..."
                        />
                        <button
                            type="submit"
                            className="absolute inset-y-2 right-2 px-6 py-2 border border-transparent text-sm font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 focus:outline-none transition-colors"
                            style={{ backgroundColor: 'var(--primary-color)' }}
                        >
                            Search
                        </button>
                    </form>
                </div>

                {/* Directory Grid */}
                {users.data.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <Users size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-medium text-gray-900 mb-2">No members found</h3>
                        <p className="text-gray-500">Try adjusting your search terms.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {users.data.map(user => (
                            <div key={user.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="h-24" style={{ backgroundColor: 'var(--secondary-color)' }}></div>
                                <div className="px-6 pb-6 relative">
                                    {/* Avatar */}
                                    <div className="w-20 h-20 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-3xl uppercase absolute -top-10 shadow-sm">
                                        {user.name.charAt(0)}
                                    </div>
                                    
                                    <div className="mt-12">
                                        <h3 className="text-xl font-bold text-gray-900">{user.name}</h3>
                                        
                                        <div className="mt-4 space-y-3">
                                            {user.village_or_location && (
                                                <div className="flex items-start gap-3 text-gray-600">
                                                    <MapPin size={18} className="text-gray-400 mt-0.5 shrink-0" />
                                                    <span className="text-sm">{user.village_or_location}</span>
                                                </div>
                                            )}
                                            
                                            {user.occupation_or_skills && (
                                                <div className="flex items-start gap-3 text-gray-600">
                                                    <Briefcase size={18} className="text-gray-400 mt-0.5 shrink-0" />
                                                    <span className="text-sm">{user.occupation_or_skills}</span>
                                                </div>
                                            )}

                                            {user.phone_number && (
                                                <div className="flex items-center gap-3 text-gray-600">
                                                    <Phone size={18} className="text-gray-400 shrink-0" />
                                                    <a href={`tel:${user.phone_number}`} className="text-sm text-blue-600 hover:underline">
                                                        {user.phone_number}
                                                    </a>
                                                </div>
                                            )}
                                        </div>

                                        {user.bio && (
                                            <div className="mt-4 pt-4 border-t border-gray-100">
                                                <p className="text-sm text-gray-500 italic line-clamp-3">"{user.bio}"</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {users.links && users.links.length > 3 && (
                    <div className="mt-12 flex justify-center flex-wrap gap-2">
                        {users.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`px-4 py-2 border rounded-md transition-colors ${
                                    link.active 
                                        ? 'text-white border-transparent' 
                                        : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'
                                } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                style={link.active ? { backgroundColor: 'var(--primary-color)' } : {}}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </DynamicLayout>
    );
}
