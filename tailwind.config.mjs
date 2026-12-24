export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cinema: {
          950: '#0a0a0f',
          900: '#12121a',
          800: '#1c1c28',
          700: '#2a2a3d',
          600: '#3d3d5c',
          accent: '#e50914',
          'accent-hover': '#ff0f1f',
          gold: '#f5c518',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};