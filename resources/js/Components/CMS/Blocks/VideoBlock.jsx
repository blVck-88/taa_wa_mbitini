import React, { useState, useRef, useEffect } from 'react';

export default function VideoBlock({ settings }) {
    const { video_url = '' } = settings || {};
    const [isHovering, setIsHovering] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const hoverTimer = useRef(null);

    // Extract Video ID if it's a standard youtube link
    const getEmbedUrl = (url) => {
        if (!url) return '';
        let videoId = '';
        if (url.includes('youtube.com/watch?v=')) {
            videoId = url.split('v=')[1];
            const ampersandPosition = videoId.indexOf('&');
            if (ampersandPosition !== -1) {
                videoId = videoId.substring(0, ampersandPosition);
            }
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1];
        } else if (url.includes('youtube.com/embed/')) {
            return url; // Already an embed
        }
        
        if (videoId) {
            return `https://www.youtube.com/embed/${videoId}?autoplay=${isPlaying ? '1' : '0'}&mute=1&controls=1`;
        }
        return url;
    };

    const embedUrl = getEmbedUrl(video_url);

    const handleMouseEnter = () => {
        if (isPlaying || !embedUrl) return;
        setIsHovering(true);
        hoverTimer.current = setTimeout(() => {
            setIsPlaying(true);
            setIsHovering(false);
        }, 4000); // 4 seconds
    };

    const handleMouseLeave = () => {
        if (hoverTimer.current) {
            clearTimeout(hoverTimer.current);
        }
        setIsHovering(false);
    };

    if (!embedUrl) {
        return null;
    }

    return (
        <section className="py-12 bg-gray-50 flex justify-center px-4 sm:px-6 lg:px-8">
            <div 
                className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-lg bg-black"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {/* Visual Progress Bar overlay */}
                {isHovering && !isPlaying && (
                    <div className="absolute inset-0 z-20 pointer-events-none flex items-end">
                        <div 
                            className="h-1.5 bg-indigo-500 transition-all ease-linear"
                            style={{ 
                                width: '100%', 
                                transitionDuration: '4000ms', 
                                transform: 'scaleX(0)', 
                                transformOrigin: 'left',
                                animation: 'progress-bar 4s linear forwards'
                            }}
                        />
                        <style>{`
                            @keyframes progress-bar {
                                0% { transform: scaleX(0); }
                                100% { transform: scaleX(1); }
                            }
                        `}</style>
                    </div>
                )}
                
                {/* The actual video */}
                <iframe 
                    src={embedUrl} 
                    title="Video Player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="absolute inset-0 w-full h-full z-10"
                ></iframe>
                
                {/* Protective overlay to capture hover before playing starts */}
                {!isPlaying && (
                    <div className="absolute inset-0 z-10 cursor-pointer bg-transparent"></div>
                )}
            </div>
        </section>
    );
}
