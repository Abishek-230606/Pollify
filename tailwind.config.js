/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary-purple)',
        charcoal: 'var(--dark-charcoal)',
        muted: 'var(--muted-grey)',
        lightBg: 'var(--light-bg)',
        success: 'var(--success-green)',
        danger: 'var(--danger-red)',
        orange: 'var(--chart-orange)',
      }
    },
  },
  plugins: [],
}
