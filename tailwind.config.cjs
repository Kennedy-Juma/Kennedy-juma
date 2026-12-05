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
        lime:  { DEFAULT: '#EFECE4', deep: '#7C2D12', soft: '#E8E3D8' },  // hero / contact bands = stone
        teal:  { DEFAULT: '#1E3A5F', soft: '#E8EDF3' },                   // Prussian blue
        orange:{ DEFAULT: '#7C2D12', soft: '#F5EBE6' },                   // oxblood
        sun:   { DEFAULT: '#DCD5C6', soft: '#EFECE4' },                   // sand
        wa:    { DEFAULT: '#18181B' },
        // Service colours: Translation = Prussian blue, Tours = oxblood
        slate: { 50: '#E8EDF3', 100: '#D2DCE7', DEFAULT: '#1E3A5F', 700: '#16304F', 800: '#10243C' },
        terra: { 50: '#F5EBE6', 100: '#E9D3CA', DEFAULT: '#7C2D12', 600: '#7C2D12', 700: '#5C210D' },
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
