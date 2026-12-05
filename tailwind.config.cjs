module.exports = {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        // Surfaces
        paper: { DEFAULT: '#FBF8F1', band: '#F3EEE2', ivory: '#FFFFFF' },
        cream: { DEFAULT: '#F3EEE2', 100: '#EDE6D6', 200: '#E2D9C5' },
        // Text
        ink:   { DEFAULT: '#2E2C28', soft: '#57534B', mute: '#6E6A61' },
        navy:  { DEFAULT: '#212B45', 700: '#1B2338', 800: '#161D30' },
        // Brand accents
        lime:  { DEFAULT: '#AACB3E', deep: '#8FB52E', soft: '#EEF4D6' },
        teal:  { DEFAULT: '#38B7A6', soft: '#E1F4F1' },
        orange:{ DEFAULT: '#EF7D4C', soft: '#FDEBE2' },
        sun:   { DEFAULT: '#F4BF5C', soft: '#FDF2DC' },
        wa:    { DEFAULT: '#25D366' },
        // Service colours used by the script: Translation = navy, Tours = deep orange
        slate: { 50: '#E9ECF3', 100: '#D5DAE6', DEFAULT: '#212B45', 700: '#1B2338', 800: '#161D30' },
        terra: { 50: '#FDEBE2', 100: '#FAD5C3', DEFAULT: '#C75A2C', 600: '#B4501F', 700: '#8F3F18' },
      },
      fontFamily: {
        display: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        serif: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(33,43,69,.05), 0 10px 30px -14px rgba(33,43,69,.22)',
        lift: '0 2px 4px rgba(33,43,69,.06), 0 22px 44px -18px rgba(33,43,69,.32)',
      },
    },
  },
};
