/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./src/app/**/*.{js,ts,jsx,tsx}",
      "./src/components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: "#3A7CA5",    // ocean blue
          secondary: "#F7FAFC",  // misty white
          accent: "#D6CFC4",     // driftwood beige
        },
      },
    },
    plugins: [],
  };
  