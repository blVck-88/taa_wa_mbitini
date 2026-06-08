import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import TiptapEditor from '@/Components/CMS/TiptapEditor';

export default function PageBuilder({ auth, page = { title: 'New Page', sections: [] } }) {
    const [sections, setSections] = useState(page.sections);
    const { data, setData, post, processing, errors } = useForm({
        title: page.title,
        sections: sections,
    });

    const addSection = (type) => {
        const newSection = {
            id: Date.now(), // temp id
            section_type: type,
            sort_order: sections.length,
            settings_json: type === 'text' ? { content: '<p>New text section</p>' } : { title: 'New Hero' }
        };
        const updated = [...sections, newSection];
        setSections(updated);
        setData('sections', updated);
    };

    const removeSection = (index) => {
        const updated = sections.filter((_, i) => i !== index);
        setSections(updated);
        setData('sections', updated);
    };

    const updateSectionSetting = (index, key, value) => {
        const updated = [...sections];
        if (!updated[index].settings_json) updated[index].settings_json = {};
        updated[index].settings_json[key] = value;
        setSections(updated);
        setData('sections', updated);
    };

    const handleSave = (e) => {
        e.preventDefault();
        // In a real app, this posts to a specific route
        // post(route('admin.pages.store'));
        alert('Page sections ready to save to database!');
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Page Builder: {data.title}</h2>}
        >
            <Head title="Page Builder" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 flex gap-6">
                    
                    {/* Main Canvas */}
                    <div className="flex-1 space-y-6">
                        <div className="bg-white p-6 shadow-sm sm:rounded-lg">
                            <form onSubmit={handleSave}>
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700">Page Title</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.title}
                                        onChange={e => setData('title', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-4">
                                    {sections.map((section, index) => (
                                        <div key={section.id} className="border border-gray-200 rounded-md p-4 bg-gray-50 relative">
                                            <div className="flex justify-between items-center mb-4">
                                                <h3 className="font-bold text-gray-700 uppercase text-sm tracking-wider">
                                                    {section.section_type} Block
                                                </h3>
                                                <button 
                                                    type="button" 
                                                    onClick={() => removeSection(index)}
                                                    className="text-red-500 text-sm hover:underline"
                                                >
                                                    Remove
                                                </button>
                                            </div>

                                            {/* Dynamic Settings Fields based on section type */}
                                            {section.section_type === 'hero' && (
                                                <div className="space-y-3">
                                                    <input 
                                                        type="text" 
                                                        placeholder="Hero Title"
                                                        className="block w-full rounded-md border-gray-300 shadow-sm"
                                                        value={section.settings_json?.title || ''}
                                                        onChange={(e) => updateSectionSetting(index, 'title', e.target.value)}
                                                    />
                                                    <input 
                                                        type="text" 
                                                        placeholder="Hero Subtitle"
                                                        className="block w-full rounded-md border-gray-300 shadow-sm"
                                                        value={section.settings_json?.subtitle || ''}
                                                        onChange={(e) => updateSectionSetting(index, 'subtitle', e.target.value)}
                                                    />
                                                </div>
                                            )}

                                            {section.section_type === 'text' && (
                                                <div className="mt-2">
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Rich Text Content</label>
                                                    <TiptapEditor 
                                                        content={section.settings_json?.content || ''} 
                                                        onChange={(html) => updateSectionSetting(index, 'content', html)}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 flex justify-end">
                                    <button 
                                        type="submit" 
                                        className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
                                    >
                                        Save Page
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar / Block Pallete */}
                    <div className="w-64 shrink-0 space-y-4">
                        <div className="bg-white p-4 shadow-sm sm:rounded-lg">
                            <h3 className="font-bold text-gray-800 mb-4">Add Blocks</h3>
                            <button 
                                onClick={() => addSection('hero')}
                                className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md mb-2 transition-colors"
                            >
                                + Hero Banner
                            </button>
                            <button 
                                onClick={() => addSection('text')}
                                className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md mb-2 transition-colors"
                            >
                                + Text Content
                            </button>
                            <button 
                                onClick={() => alert('Coming soon!')}
                                className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors opacity-50"
                            >
                                + Image Gallery
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
