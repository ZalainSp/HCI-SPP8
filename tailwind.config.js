/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        card: 'var(--card)',
        ink: 'var(--ink)',
        mute: 'var(--mute)',
        line: 'var(--line)',
        acc: 'var(--acc)',
        acc2: 'var(--acc2)',
        ok: 'var(--g)',
        okl: 'var(--gl)',
        warn: 'var(--y)',
        warnl: 'var(--yl)',
        danger: 'var(--r)',
        dangerl: 'var(--rl)',
        info: 'var(--b)',
        infol: 'var(--bl)',
        wire: 'var(--wire)',
      },
      boxShadow: {
        card: 'var(--sh)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        shell: '430px',
      },
    },
  },
  plugins: [],
}
