/** Build: from the repo root run
 *    npx tailwindcss@3.4.17 -c tools/blog-tailwind/tailwind.config.js -i tools/blog-tailwind/input.css -o css/blog-tw.css --minify
 * Re-run after changing class names in blog.html or js/blog.js. */
module.exports = {
  content: ["./blog.html", "./js/blog.js"],
  theme: {
    extend: {
      colors: {
        // Luxe palette: roles live in css/luxe-tokens.css (rgb triplets so /alpha utilities keep working).
        "brand-bg": "rgb(var(--lx-brand-bg-rgb) / <alpha-value>)",
        "brand-dark": "rgb(var(--lx-brand-dark-rgb) / <alpha-value>)",
        "brand-accent": "rgb(var(--lx-brand-accent-rgb) / <alpha-value>)",
        "brand-sec": "rgb(var(--lx-brand-sec-rgb) / <alpha-value>)",
        "brand-text": "rgb(var(--lx-brand-text-rgb) / <alpha-value>)",
      },
      fontFamily: { sans: ["Outfit", "sans-serif"], serif: ["Playfair Display", "serif"] },
      animation: { ticker: "ticker 40s linear infinite", "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite" },
      keyframes: { ticker: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } } },
    },
  },
  plugins: [],
};
