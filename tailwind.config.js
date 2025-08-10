/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}", // Adjust this path according to your project structure
    "./public/index.html", // If you have an index.html in the public directory
  ],
  theme: {
    extend: {
      fontFamily: {
        shantell: ['"ShantellSans"', "sans-serif"],
        Inter: ['"Inter"', "serif"],
        Bai_Jamjuree: ['"Bai_Jamjuree"', "serif"],
        Poppins: ['"Poppins"', "serif"],
        roboto: ['"Roboto"', "sans-serif"],
        Plus_Jakarta: ['"Plus_Jakarta_Sans"', "serif"],

      },
      boxShadow: {
        Skills: "0px 4px 4px 0px rgba(0, 0, 0, 0.25), 0px 4px 8.1px 0px rgba(0, 0, 0, 0.08) inset", // Existing custom shadow
        Portfolio: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)", // Your new custom shadow
      },
    },
  },
  plugins: [],
};
