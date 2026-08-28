import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: [
                    '"Century Gothic"',
                    'CenturyGothic',
                    'AppleGothic',
                    '"Didact Gothic"',
                    ...defaultTheme.fontFamily.sans,
                ],
                display: [
                    '"Century Gothic"',
                    'CenturyGothic',
                    'AppleGothic',
                    '"Didact Gothic"',
                    ...defaultTheme.fontFamily.sans,
                ],
            },
            colors: {
                crict: {
                    blue: '#1E5FC8',
                    'blue-dark': '#1347A0',
                    'blue-soft': '#F3F7FD',
                    'blue-mid': '#4A8DE0',
                    'blue-glow': '#EAF1FB',
                    black: '#0A0F1A',
                    ink: '#1E293B',
                    muted: '#334155',
                    border: '#E2E8F0',
                    surface: '#FFFFFF',
                },
            },
            boxShadow: {
                soft: '0 10px 28px -14px rgba(30, 95, 200, 0.35)',
                card: '0 8px 24px -16px rgba(15, 23, 42, 0.1)',
                lift: '0 18px 36px -20px rgba(15, 23, 42, 0.16)',
            },
            backgroundImage: {
                'mesh-light':
                    'radial-gradient(ellipse 70% 50% at 85% 0%, rgba(30,95,200,0.06), transparent 55%)',
            },
        },
    },

    plugins: [forms],
};
