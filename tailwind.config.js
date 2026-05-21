/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: '#2E7D32', // Deep green for primary clinic branding
        accent: '#D4EE79', // Light green for highlight elements
        priorityHigh: '#EF4444', // Red for high priority
        priorityMedium: '#F59E0B', // Orange for medium priority
        priorityLow: '#10B981', // Green for low priority
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}