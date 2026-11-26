module.exports = {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#F7F4EE', band: '#EFECE4', ivory: '#FCFBF8' },
        cream: { DEFAULT: '#EFECE4', 100: '#E8E3D8', 200: '#DCD5C6' },
        ink:   { DEFAULT: '#18181B', soft: '#57534E', mute: '#6B6560' },
        // Guided Tours — Bordeaux / oxblood
        terra: { 50: '#F5EBE6', 100: '#E9D3CA', DEFAULT: '#7C2D12', 600: '#7C2D12', 700: '#5C210D' },
        // Translation — Prussian / ink blue
        slate: { 50: '#E8EDF3', 100: '#D2DCE7', DEFAULT: '#1E3A5F', 700: '#16304F', 800: '#10243C' },
      },
      fontFamily: {
        serif: ['Newsreader', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
};
