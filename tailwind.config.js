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
        map: 'var(--map)',
      },
      boxShadow: {
        card: 'var(--sh)',
        shell: '0 24px 70px -28px rgba(27, 31, 38, 0.45)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        shell: '390px',
      },
      borderRadius: {
        frame: '28px',
      },
    },
  },
  plugins: [],
}
