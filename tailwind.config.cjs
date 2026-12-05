module.exports = {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        // Paper & ink (editorial theme)
        paper: { DEFAULT: '#F7F4EE', band: '#EFECE4', ivory: '#FCFBF8' },
        cream: { DEFAULT: '#EFECE4', 100: '#E8E3D8', 200: '#DCD5C6' },
        ink:   { DEFAULT: '#18181B', soft: '#57534E', mute: '#6B6560' },
        navy:  { DEFAULT: '#18181B', 700: '#27272A', 800: '#09090B' },   // headings & dark surfaces = ink
        // Layout accents, remapped to the original palette
        lime:  { DEFAULT: '#CFE3DE', deep: '#0F3D5E', soft: '#E3EFEC' },  // sea glass: contact band, badges, soft highlights
        teal:  { DEFAULT: '#0F3D5E', soft: '#E6EEF3' },                   // Riviera blue
        orange:{ DEFAULT: '#E8A33D', soft: '#FBF0DC' },                   // saffron
        sun:   { DEFAULT: '#CFE3DE', soft: '#E3EFEC' },                   // sea glass
        wa:    { DEFAULT: '#18181B' },
        // Riviera palette: Translation = Mediterranean blue, Tours = saffron
        slate: { 50: '#E6EEF3', 100: '#CCDCE7', DEFAULT: '#0F3D5E', 700: '#0C3350', 800: '#0A2C45' },
        terra: { 50: '#FBF0DC', 100: '#F6DDB0', DEFAULT: '#9A5B0C', 600: '#E8A33D', 700: '#D4902B' }, // DEFAULT = deep saffron for text; 600/700 = saffron fills
      },
      fontFamily: {
        display: ['Newsreader', 'Georgia', 'serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: { card: 'none', lift: 'none' },
    },
  },
};
