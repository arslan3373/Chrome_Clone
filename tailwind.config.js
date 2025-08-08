/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'roboto': ['Roboto', 'sans-serif'], 
        fredoka: ['Fredoka', 'sans-serif'],
        logo: ['Impact', 'sans-serif'], 

      },
      colors: {
        
        primary: '#3490dc',
        secondary: '#212121',
        background: '#F5F5F3',
        'soft-orange': '#ffc478', // Adding new color for the gradient
        'light-orange': '#ffe5b4',  // Adding new color for the gradient
        'healthcare-bg': '#e0f7fa', // Light blue for Health Care
        'education-bg': '#e3f2fd',  // Lighter blue for Education
        'logistics-bg': '#ffebee',  // Light red for Logistics
        'ecommerce-bg': '#e8f5e9',  // Light green for E-Commerce
        'fintech-bg': '#fff3e0',    // Light yellow for FinTech
        'ondemand-bg': '#f3e5f5', 
      },

      boxShadow: {
        'soft-glow': '0 4px 8px rgba(0, 0, 0, 0.1)' // Adding a soft glow shadow
      },
    },
  },
  plugins: [],
}
