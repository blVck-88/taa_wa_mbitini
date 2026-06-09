import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';

export default function SortableBlock({ id, sectionType, children, onRemove }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 1,
        position: 'relative',
    };

    return (
        <div 
            ref={setNodeRef} 
            style={style} 
            className={`border rounded-md bg-white shadow-sm mb-4 transition-shadow ${isDragging ? 'shadow-lg border-indigo-500 opacity-80' : 'border-gray-200 hover:border-indigo-300'}`}
        >
            <div className="flex justify-between items-center bg-gray-50 px-4 py-2 border-b border-gray-200 rounded-t-md">
                <div className="flex items-center gap-2">
                    {/* Drag Handle */}
                    <button
                        type="button"
                        className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 focus:outline-none p-1 rounded"
                        {...attributes}
                        {...listeners}
                    >
                        <GripVertical size={18} />
                    </button>
                    <h3 className="font-bold text-gray-700 uppercase text-xs tracking-wider">
                        {sectionType} Block
                    </h3>
                </div>
                
                <button
                    type="button"
                    onClick={onRemove}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    title="Remove Block"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            <div className="p-4">
                {children}
            </div>
        </div>
    );
}
