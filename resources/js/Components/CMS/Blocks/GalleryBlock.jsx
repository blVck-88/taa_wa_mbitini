import React from 'react';

export default function GalleryBlock({ settings }) {
    const images = settings?.images || [];

    if (images.length === 0) {
        return null;
    }

    return (
        <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {images.map((img, index) => {
                        const src = typeof img === 'string' ? `/storage/${img}` : URL.createObjectURL(img);
                        return (
                            <div key={index} className="overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                                <img 
                                    src={src} 
                                    alt={`Gallery image ${index + 1}`}
                                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
