import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import TiptapEditor from '@/Components/CMS/TiptapEditor';
import PageRenderer from '@/Components/CMS/PageRenderer';
import SortableBlock from '@/Components/CMS/SortableBlock';

import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';

export default function PageBuilder({ auth, page = { title: 'New Page', sections: [] } }) {
    // Ensure all sections have an ID for dnd-kit
    const initialSections = page.sections.map(s => ({ ...s, id: s.id || Date.now() + Math.random() }));

    const [sections, setSections] = useState(initialSections);
    const { data, setData, post, put, processing, errors } = useForm({
        title: page.title || 'New Page',
        is_published: page.is_published || false,
        sections: initialSections,
    });

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const addSection = (type) => {
        const newSection = {
            id: Date.now().toString(), // Must be string or number for dnd-kit
            section_type: type,
            sort_order: sections.length,
            settings_json: type === 'text'
                ? { content: '<p>New text section</p>' }
                : (type === 'gallery'
                    ? { images: [] }
                    : (type === 'video'
                        ? { video_url: '' }
                        : { title: 'New Hero', subtitle: 'Welcome', background_color: '#4f46e5', text_color: '#ffffff' }))
        };
        const updated = [...sections, newSection];
        setSections(updated);
        setData('sections', updated);
    };

    const applyTemplate = (templateName) => {
        let templateSections = [];
        if (templateName === 'landing') {
            templateSections = [
                { id: Date.now().toString() + '1', section_type: 'hero', sort_order: 0, settings_json: { title: 'Welcome to Our Community', subtitle: 'Join us in worship and fellowship.', background_color: '#4f46e5', text_color: '#ffffff' } },
                { id: Date.now().toString() + '2', section_type: 'text', sort_order: 1, settings_json: { content: '<h2 style="text-align: center;">Our Mission</h2><p style="text-align: center;">To spread love and hope to our community through service and faith.</p>' } },
                { id: Date.now().toString() + '3', section_type: 'video', sort_order: 2, settings_json: { video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' } }
            ];
        } else if (templateName === 'about') {
            templateSections = [
                { id: Date.now().toString() + '1', section_type: 'hero', sort_order: 0, settings_json: { title: 'About Us', subtitle: 'Learn about our history and leadership.', background_color: '#1f2937', text_color: '#ffffff' } },
                { id: Date.now().toString() + '2', section_type: 'text', sort_order: 1, settings_json: { content: '<h3>Our History</h3><p>We started in a small room in 2010...</p>' } },
                { id: Date.now().toString() + '3', section_type: 'gallery', sort_order: 2, settings_json: { images: [] } }
            ];
        }

        if (templateSections.length > 0) {
            setSections(templateSections);
            setData('sections', templateSections);
        }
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

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            setSections((items) => {
                const oldIndex = items.findIndex(i => i.id === active.id);
                const newIndex = items.findIndex(i => i.id === over.id);

                const newItems = arrayMove(items, oldIndex, newIndex);

                // Update sort_order for backend
                const updatedItems = newItems.map((item, idx) => ({ ...item, sort_order: idx }));
                setData('sections', updatedItems);
                return updatedItems;
            });
        }
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (page.id) {
            put(route('admin.pages.update', page.id));
        } else {
            post(route('admin.pages.store'));
        }
    };

    return (
        <AdminLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Page Builder: {data.title}</h2>}
            title="Page Builder"
        >

            <div className="py-6">
                {/* 2 Column Layout for Desktop */}
                <div className="max-w-[1600px] mx-auto sm:px-6 lg:px-8 grid grid-cols-1 xl:grid-cols-2 gap-6 h-[calc(100vh-160px)]">

                    {/* Left Panel: Editor */}
                    <div className="flex flex-col space-y-6 h-full overflow-hidden">
                        <div className="bg-white p-6 shadow-sm sm:rounded-lg shrink-0 flex items-center justify-between">
                            <div className="flex gap-4 items-center flex-1 mr-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700">Page Title</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.title}
                                        onChange={e => setData('title', e.target.value)}
                                    />
                                </div>
                                <div className="mt-5 flex items-center">
                                    <input
                                        type="checkbox"
                                        id="is_published"
                                        checked={data.is_published}
                                        onChange={e => setData('is_published', e.target.checked)}
                                        className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                                    />
                                    <label htmlFor="is_published" className="ml-2 block text-sm text-gray-900">
                                        Publish Page
                                    </label>
                                </div>
                            </div>

                            <button
                                onClick={handleSave}
                                disabled={processing}
                                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 mt-5"
                            >
                                Save Page
                            </button>
                        </div>

                        <div className="flex flex-1 gap-4 overflow-hidden">
                            {/* Block Palette Sidebar */}
                            <div className="w-48 shrink-0 space-y-4 overflow-y-auto pr-2 pb-10">
                                <div>
                                    <h3 className="font-bold text-gray-800 mb-3 text-xs uppercase tracking-wide">Templates</h3>
                                    <div className="space-y-2">
                                        <button
                                            onClick={() => {
                                                if (confirm('This will replace all current blocks. Continue?')) applyTemplate('landing');
                                            }}
                                            className="w-full text-left px-3 py-2 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-700 rounded-md shadow-sm transition-colors text-xs font-medium"
                                        >
                                            📄 Landing Page
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (confirm('This will replace all current blocks. Continue?')) applyTemplate('about');
                                            }}
                                            className="w-full text-left px-3 py-2 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-700 rounded-md shadow-sm transition-colors text-xs font-medium"
                                        >
                                            📄 About Us
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-bold text-gray-800 mb-3 text-xs uppercase tracking-wide">Add Blocks</h3>
                                    <div className="space-y-2">
                                        <button
                                            onClick={() => addSection('hero')}
                                            className="w-full text-left px-3 py-2 bg-white border border-gray-200 hover:border-indigo-500 hover:text-indigo-600 rounded-md shadow-sm transition-colors text-sm font-medium"
                                        >
                                            + Hero Banner
                                        </button>
                                        <button
                                            onClick={() => addSection('text')}
                                            className="w-full text-left px-3 py-2 bg-white border border-gray-200 hover:border-indigo-500 hover:text-indigo-600 rounded-md shadow-sm transition-colors text-sm font-medium"
                                        >
                                            + Text Content
                                        </button>
                                        <button
                                            onClick={() => addSection('gallery')}
                                            className="w-full text-left px-3 py-2 bg-white border border-gray-200 hover:border-indigo-500 hover:text-indigo-600 rounded-md shadow-sm transition-colors text-sm font-medium"
                                        >
                                            + Image Gallery
                                        </button>
                                        <button
                                            onClick={() => addSection('video')}
                                            className="w-full text-left px-3 py-2 bg-white border border-gray-200 hover:border-indigo-500 hover:text-indigo-600 rounded-md shadow-sm transition-colors text-sm font-medium"
                                        >
                                            + Video Player
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Canvas / Drag & Drop List */}
                            <div className="flex-1 overflow-y-auto pr-2 pb-10">
                                <DndContext
                                    sensors={sensors}
                                    collisionDetection={closestCenter}
                                    onDragEnd={handleDragEnd}
                                >
                                    <SortableContext
                                        items={sections.map(s => s.id)}
                                        strategy={verticalListSortingStrategy}
                                    >
                                        {sections.map((section, index) => (
                                            <SortableBlock
                                                key={section.id}
                                                id={section.id}
                                                sectionType={section.section_type}
                                                onRemove={() => removeSection(index)}
                                            >
                                                {/* Dynamic Settings Fields based on section type */}
                                                {section.section_type === 'hero' && (
                                                    <div className="space-y-3">
                                                        <input
                                                            type="text"
                                                            placeholder="Hero Title"
                                                            className="block w-full rounded-md border-gray-300 shadow-sm text-sm"
                                                            value={section.settings_json?.title || ''}
                                                            onChange={(e) => updateSectionSetting(index, 'title', e.target.value)}
                                                        />
                                                        <input
                                                            type="text"
                                                            placeholder="Hero Subtitle"
                                                            className="block w-full rounded-md border-gray-300 shadow-sm text-sm"
                                                            value={section.settings_json?.subtitle || ''}
                                                            onChange={(e) => updateSectionSetting(index, 'subtitle', e.target.value)}
                                                        />
                                                        <div>
                                                            <label className="block text-xs font-medium text-gray-500 mb-1">Background Image</label>
                                                            <input
                                                                type="file"
                                                                accept="image/*"
                                                                onChange={(e) => {
                                                                    if (e.target.files && e.target.files[0]) {
                                                                        updateSectionSetting(index, 'background_image', e.target.files[0]);
                                                                    }
                                                                }}
                                                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                                            />
                                                            {section.settings_json?.background_image && (
                                                                <div className="mt-2 text-xs text-green-600 font-semibold">Image selected for background</div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}

                                                {section.section_type === 'text' && (
                                                    <div className="mt-1">
                                                        <label className="block text-xs font-medium text-gray-500 mb-1">Rich Text Content</label>
                                                        <TiptapEditor
                                                            content={section.settings_json?.content || ''}
                                                            onChange={(html) => updateSectionSetting(index, 'content', html)}
                                                        />
                                                    </div>
                                                )}

                                                {section.section_type === 'video' && (
                                                    <div className="mt-1">
                                                        <label className="block text-xs font-medium text-gray-500 mb-1">YouTube URL</label>
                                                        <input
                                                            type="url"
                                                            placeholder="https://www.youtube.com/watch?v=..."
                                                            className="block w-full rounded-md border-gray-300 shadow-sm text-sm"
                                                            value={section.settings_json?.video_url || ''}
                                                            onChange={(e) => updateSectionSetting(index, 'video_url', e.target.value)}
                                                        />
                                                        <p className="text-[10px] text-gray-400 mt-1">Paste a standard YouTube link or embed URL.</p>
                                                    </div>
                                                )}

                                                {section.section_type === 'gallery' && (
                                                    <div className="space-y-4 mt-1">
                                                        <label className="block text-xs font-medium text-gray-500">Upload Images</label>
                                                        <input
                                                            type="file"
                                                            multiple
                                                            accept="image/*"
                                                            onChange={(e) => {
                                                                const newImages = Array.from(e.target.files);
                                                                const currentImages = section.settings_json?.images || [];
                                                                updateSectionSetting(index, 'images', [...currentImages, ...newImages]);
                                                            }}
                                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                                        />

                                                        {section.settings_json?.images && section.settings_json.images.length > 0 && (
                                                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
                                                                {section.settings_json.images.map((img, imgIndex) => {
                                                                    const src = typeof img === 'string' ? `/storage/${img}` : URL.createObjectURL(img);
                                                                    return (
                                                                        <div key={imgIndex} className="relative group rounded-md overflow-hidden border border-gray-200 aspect-square">
                                                                            <img src={src} className="w-full h-full object-cover" alt={`Preview ${imgIndex}`} />
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => {
                                                                                    const newImages = [...section.settings_json.images];
                                                                                    newImages.splice(imgIndex, 1);
                                                                                    updateSectionSetting(index, 'images', newImages);
                                                                                }}
                                                                                className="absolute top-1 right-1 bg-red-500 text-white rounded w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow"
                                                                                title="Remove image"
                                                                            >
                                                                                &times;
                                                                            </button>
                                                                        </div>
                                                                    );
                                                                })}
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </SortableBlock>
                                        ))}
                                    </SortableContext>
                                </DndContext>
                                {sections.length === 0 && (
                                    <div className="text-center p-12 border-2 border-dashed border-gray-300 rounded-lg text-gray-400">
                                        No blocks added yet. Click a block on the left to start building!
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: Live Preview (Hidden on mobile/tablet) */}
                    <div className="hidden xl:flex flex-col bg-gray-100 rounded-lg shadow-inner overflow-hidden border border-gray-200 h-full relative">
                        <div className="bg-gray-800 text-gray-300 text-xs px-4 py-2 flex justify-between items-center shrink-0">
                            <span className="font-mono">Live Preview</span>
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto bg-white pointer-events-none">
                            {/* We set pointer-events-none so links/buttons in preview aren't accidentally clicked */}
                            <PageRenderer sections={sections} />
                        </div>
                    </div>

                </div>
            </div>
        </AdminLayout>
    );
}
