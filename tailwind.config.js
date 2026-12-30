/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        wordmark: ['var(--font-wordmark)', 'ui-monospace', 'monospace'],
        display: ['var(--font-newsreader)', 'Georgia', 'serif'],
        heading: ['var(--font-plex-sans)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-plex-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'monospace'],
      },
      screens: {
        xs: '375px',
      },
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-recessed': 'var(--color-surface-recessed)',
        ink: 'var(--color-ink)',
        'ink-secondary': 'var(--color-ink-secondary)',
        'ink-muted': 'var(--color-ink-muted)',
        line: 'var(--color-border)',
        'line-strong': 'var(--color-border-strong)',
        accent: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        'accent-ink': 'var(--color-accent-ink)',
        'accent-subtle': 'var(--color-accent-subtle)',
      },
      transitionTimingFunction: {
        ledger: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
