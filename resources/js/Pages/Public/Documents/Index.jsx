import React from 'react';
import { Head } from '@inertiajs/react';
import DynamicLayout from '@/Layouts/DynamicLayout';
import { FileText, Download } from 'lucide-react';

export default function Index({ documents }) {
    return (
        <DynamicLayout>
            <Head title="Document Center" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'var(--font-family)' }}>Document Center</h1>
                    <p className="text-xl text-gray-600">Download meeting minutes, constitutions, and other public resources.</p>
                </div>

                <div className="bg-white rounded-lg shadow-sm overflow-hidden max-w-4xl mx-auto border border-gray-200">
                    <ul className="divide-y divide-gray-200">
                        {documents.data.map(doc => (
                            <li key={doc.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                                        <FileText size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900">{doc.title}</h3>
                                        <p className="text-sm text-gray-500">
                                            Added on {new Date(doc.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <a 
                                    href={`/storage/${doc.file_path}`} 
                                    download 
                                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md font-medium transition-colors"
                                >
                                    <Download size={18} />
                                    <span>Download</span>
                                </a>
                            </li>
                        ))}
                    </ul>

                    {documents.data.length === 0 && (
                        <div className="p-8 text-center text-gray-500">
                            No documents have been uploaded yet.
                        </div>
                    )}
                </div>
            </div>
        </DynamicLayout>
    );
}
