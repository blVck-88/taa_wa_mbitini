import React from 'react';
import { Head } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';
import PageRenderer from '@/Components/CMS/PageRenderer';

export default function Page({ page }) {
    return (
        <DynamicLayout>
            <Head title={page.title} />
            <PageRenderer sections={page.sections} />
        </DynamicLayout>
    );
}
