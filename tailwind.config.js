/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                dark: {
                    DEFAULT: '#0a0a0a',
                    lighter: '#1a1a1a',
                },
                primary: {
                    DEFAULT: '#3B82F6', // Electric Blue
                    glow: '#3B82F680',
                },
                secondary: '#06B6D4', // Cyan
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
