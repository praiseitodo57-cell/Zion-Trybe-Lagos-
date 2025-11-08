
import React from 'react';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="animate-fadeIn">
      {children}
    </div>
  );
};

// Add fade-in animation to tailwind.css if you have a custom CSS file,
// or add it to a <style> tag in index.html.
// For this project, let's assume it's implicitly handled by adding a custom animation in a real setup.
// Here's the CSS for reference:
/*
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn {
  animation: fadeIn 0.5s ease-out forwards;
}
*/
// We will simulate this with a simple style block or rely on Tailwind's config for simplicity.
// For now, let's assume a global style setup for `animate-fadeIn`
// Let's add the keyframes to tailwind config in index.html for this setup.

const tailwindConfigExtension = `
    <script>
      tailwind.config = {
        theme: {
          extend: {
            keyframes: {
              fadeIn: {
                '0%': { opacity: '0', transform: 'translateY(10px)' },
                '100%': { opacity: '1', transform: 'translateY(0)' },
              },
            },
            animation: {
              fadeIn: 'fadeIn 0.5s ease-out forwards',
            },
            colors: {
              'zion-maroon': '#6a040f',
              'zion-gold': '#ffba08',
              'zion-off-white': '#f8f7f4',
              'zion-dark': '#1e1b18',
            },
            fontFamily: {
              'serif': ['"Playfair Display"', 'serif'],
              'sans': ['Lato', 'sans-serif'],
            }
          }
        }
      }
    </script>
`;
// Note: This comment block shows how one would extend tailwind.
// The actual config is placed in `index.html`.

export default PageWrapper;
