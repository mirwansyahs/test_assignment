/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        primary: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        body: [
          '14px',
          {
            lineHeight: '130%',
            letterSpacing: '0',
          },
        ],
      },
      colors: {
        textPrimary: '#1F2128',
      },
      boxShadow: {
        card: `
          0 8px 15px rgba(20,20,20,0.12),
          0 0 4px rgba(20,20,20,0.10)
        `,
      },
    },
  },
  plugins: [],
}

