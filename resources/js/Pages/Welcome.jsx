import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';
import { Users, Calendar, FileText, Megaphone, HeartHandshake } from 'lucide-react';

export default function Welcome({ auth }) {
    return (
        <DynamicLayout>
            <Head title="Welcome to Taa wa Mbitini" />
            
            <div style={{ fontFamily: "'Outfit', sans-serif" }}>
                {/* Hero Section */}
                <div className="relative overflow-hidden bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-16 px-4 sm:px-6 lg:px-8">
                            <main className="mx-auto max-w-7xl">
                                <div className="sm:text-center lg:text-left">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-6">
                                        <HeartHandshake size={18} />
                                        <span>Community First</span>
                                    </div>
                                    <h1 className="text-5xl tracking-tight font-extrabold text-gray-900 sm:text-6xl md:text-7xl mb-4">
                                        <span className="block xl:inline">Welcome to</span>{' '}
                                        <span className="block text-blue-600 xl:inline" style={{ color: 'var(--primary-color)' }}>Taa wa Mbitini</span>
                                    </h1>
                                    <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 font-light">
                                        A dedicated space for our community to connect, grow, and support one another. Stay informed, get involved, and discover what makes Mbitini special.
                                    </p>
                                    <div className="mt-8 sm:flex sm:justify-center lg:justify-start gap-4">
                                        <Link
                                            href={route('directory.index')}
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-all shadow-md hover:shadow-lg"
                                            style={{ backgroundColor: 'var(--primary-color)' }}
                                        >
                                            Member Directory
                                        </Link>
                                        <Link
                                            href={route('blog.index')}
                                            className="mt-3 sm:mt-0 w-full flex items-center justify-center px-8 py-3 border border-blue-200 text-base font-medium rounded-full text-blue-700 bg-blue-50 hover:bg-blue-100 md:py-4 md:text-lg md:px-10 transition-all"
                                        >
                                            Latest News
                                        </Link>
                                    </div>
                                </div>
                            </main>
                        </div>
                    </div>
                    <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-gray-50 hidden lg:flex items-center justify-center border-l border-gray-100">
                        <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-12 text-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>
                            <Users size={140} className="text-blue-600 mb-8 opacity-40 transform hover:scale-110 transition-transform duration-700" style={{ color: 'var(--primary-color)' }} />
                            <h2 className="text-5xl font-extrabold text-gray-800 tracking-tight z-10">Stronger Together</h2>
                        </div>
                    </div>
                </div>

                {/* Quick Links Section */}
                <div className="bg-gray-50 py-20 border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Explore Our Platform</h2>
                            <div className="mt-2 w-24 h-1 bg-blue-500 mx-auto rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            
                            <Link href={route('events.index')} className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-1">
                                <div className="p-5 bg-green-50 text-green-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Calendar size={36} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Events</h3>
                                <p className="text-gray-500 font-light">Upcoming community gatherings and meetings.</p>
                            </Link>

                            <Link href={route('committees.index')} className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-1">
                                <div className="p-5 bg-purple-50 text-purple-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Users size={36} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Leadership</h3>
                                <p className="text-gray-500 font-light">Meet the committees driving our community forward.</p>
                            </Link>

                            <Link href={route('documents.index')} className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-1">
                                <div className="p-5 bg-orange-50 text-orange-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <FileText size={36} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Documents</h3>
                                <p className="text-gray-500 font-light">Public reports, minutes, and forms.</p>
                            </Link>

                            <Link href={route('announcements.index')} className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center hover:-translate-y-1">
                                <div className="p-5 bg-red-50 text-red-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Megaphone size={36} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">Notices</h3>
                                <p className="text-gray-500 font-light">Important alerts for all residents.</p>
                            </Link>

                        </div>
                    </div>
                </div>
            </div>
        </DynamicLayout>
    );
}
