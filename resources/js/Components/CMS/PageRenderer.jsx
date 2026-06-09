import React from 'react';
import HeroBlock from './Blocks/HeroBlock';
import TextBlock from './Blocks/TextBlock';
import GalleryBlock from './Blocks/GalleryBlock';
import VideoBlock from './Blocks/VideoBlock';

const BlockMap = {
    'hero': HeroBlock,
    'text': TextBlock,
    'gallery': GalleryBlock,
    'video': VideoBlock,
};

export default function PageRenderer({ sections }) {
    if (!sections || sections.length === 0) {
        return <div className="p-8 text-center text-gray-500">No content available for this page.</div>;
    }

    return (
        <div className="flex flex-col w-full">
            {sections.sort((a, b) => a.sort_order - b.sort_order).map((section) => {
                const BlockComponent = BlockMap[section.section_type];
                
                if (!BlockComponent) {
                    return (
                        <div key={section.id} className="p-4 border border-red-500 text-red-500 bg-red-50">
                            Unknown block type: {section.section_type}
                        </div>
                    );
                }

                // settings_json will contain title, background color, etc.
                return <BlockComponent key={section.id} settings={section.settings_json} />;
            })}
        </div>
    );
}
