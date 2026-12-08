/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // Light mode is a class on <html>, set before paint by the inline script.
  darkMode: ['class'],
  theme: {
    extend: {
      // Tokens only. No raw hex in components: colour decisions live in tokens.css.
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        'muted-strong': 'var(--muted-strong)',
        line: 'var(--line)',
        'line-soft': 'var(--line-soft)',
        surface: 'var(--surface)',
        signal: 'var(--signal-red)',
        bone: 'var(--bone-white)',
        void: 'var(--void-black)',
        ash: 'var(--ash)',
      },
      fontFamily: {
        display: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'step--1': 'var(--step--1)',
        'step-0': 'var(--step-0)',
        'step-1': 'var(--step-1)',
        'step-2': 'var(--step-2)',
        display: 'var(--display)',
        h2: 'var(--h2)',
      },
      maxWidth: {
        page: '1240px',
        measure: 'var(--measure)',
      },
      spacing: {
        gutter: 'var(--gutter)',
        section: 'var(--section-y)',
      },
      borderRadius: {
        brand: 'var(--radius)',
      },
    },
  },
  plugins: [],
}
