import React from 'react';

export default function HeroBlock({ settings }) {
    const { 
        title = 'Welcome to our Community', 
        subtitle = 'Join us today.', 
        background_color = 'var(--primary-color)', 
        background_image = null,
        text_color = '#ffffff',
        button_text = '',
        button_url = '#'
    } = settings || {};

    const bgStyle = background_image 
        ? { backgroundImage: `url(/storage/${background_image})`, backgroundSize: 'cover', backgroundPosition: 'center', color: text_color }
        : { backgroundColor: background_color, color: text_color };

    return (
        <section 
            className="relative py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center overflow-hidden"
            style={bgStyle}
        >
            {background_image && (
                <div className="absolute inset-0 bg-black bg-opacity-50 z-0"></div>
            )}
            <div className="relative z-10 w-full flex flex-col items-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{title}</h1>
            <p className="text-xl max-w-2xl mx-auto mb-8 opacity-90">{subtitle}</p>
            
            {button_text && (
                <a 
                    href={button_url} 
                    className="inline-block px-8 py-3 rounded-full font-semibold transition-transform hover:scale-105"
                    style={{ backgroundColor: 'var(--secondary-color)', color: '#ffffff' }}
                >
                    {button_text}
                </a>
            )}
            </div>
        </section>
    );
}
