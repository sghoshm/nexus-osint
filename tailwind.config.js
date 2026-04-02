/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0f172a',    
        darker: '#020617',  
        accent: '#3b82f6',  
        accentDark: '#2563eb', 
        success: '#22c55e', 
        warning: '#eab308', 
        danger: '#ef4444',  
      },
    },
  },
  plugins: [],
}
