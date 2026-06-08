import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    const { global_theme } = usePage().props;

    // Use .env derived global theme
    const primaryColor = global_theme?.primary_color || '#3b82f6';
    const secondaryColor = global_theme?.secondary_color || '#10b981';
    const fontFamily = global_theme?.font_family || 'Inter, sans-serif';

    const dynamicStyles = {
        '--primary-color': primaryColor,
        '--secondary-color': secondaryColor,
        '--font-family': fontFamily,
        fontFamily: 'var(--font-family)',
    };

    return (
        <div style={dynamicStyles} className="flex min-h-screen flex-col items-center pt-6 sm:justify-center sm:pt-0 relative overflow-hidden bg-gray-900">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full opacity-20 blur-[100px]" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full opacity-20 blur-[100px]" style={{ backgroundColor: 'var(--secondary-color)' }}></div>
            </div>

            <div className="z-10 mb-8">
                <Link href="/">
                    <ApplicationLogo className="h-24 w-auto drop-shadow-lg" />
                </Link>
            </div>

            <div className="z-10 mt-6 w-full overflow-hidden px-8 py-10 shadow-2xl sm:max-w-md sm:rounded-2xl" 
                 style={{ 
                     background: 'rgba(255, 255, 255, 0.95)', 
                     backdropFilter: 'blur(10px)',
                     border: '1px solid rgba(255, 255, 255, 0.2)'
                 }}>
                {children}
            </div>
        </div>
    );
}
