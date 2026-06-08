import React from 'react';
import { usePage } from '@inertiajs/react';

export default function DynamicLayout({ children }) {
    const { global_theme } = usePage().props;

    // Use .env derived global theme
    const primaryColor = global_theme?.primary_color || '#0d6efd';
    const secondaryColor = global_theme?.secondary_color || '#198754';
    const fontFamily = global_theme?.font_family || 'Poppins, sans-serif';

    const dynamicStyles = {
        '--primary-color': primaryColor,
        '--secondary-color': secondaryColor,
        '--font-family': fontFamily,
        fontFamily: 'var(--font-family)',
    };

    return (
        <div style={dynamicStyles} className="min-h-screen bg-gray-50 text-gray-900">
            {/* Header/Nav would go here */}
            <main>
                {children}
            </main>
        </div>
    );
}
