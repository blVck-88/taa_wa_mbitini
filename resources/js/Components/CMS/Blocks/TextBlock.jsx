import React from 'react';

export default function TextBlock({ settings }) {
    const { 
        content = '<p>Write your content here...</p>', 
        background_color = 'transparent', 
        text_color = 'inherit',
        padding = 'py-12'
    } = settings || {};

    return (
        <section 
            className={`${padding} px-4 sm:px-6 lg:px-8`}
            style={{ backgroundColor: background_color, color: text_color }}
        >
            {/* Using dangerouslySetInnerHTML to render Tiptap output */}
            <div 
                className="max-w-4xl mx-auto prose prose-lg" 
                dangerouslySetInnerHTML={{ __html: content }} 
            />
        </section>
    );
}
