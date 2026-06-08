import React from 'react';

export default function HeroBlock({ settings }) {
    const { 
        title = 'Welcome to our Community', 
        subtitle = 'Join us today.', 
        background_color = 'var(--primary-color)', 
        text_color = '#ffffff',
        button_text = '',
        button_url = '#'
    } = settings || {};

    return (
        <section 
            className="py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center"
            style={{ backgroundColor: background_color, color: text_color }}
        >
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
        </section>
    );
}
