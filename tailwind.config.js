export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f2eee6', navy: '#1d4e7e', navy2: '#143a61', ink: '#16243b',
        mute: '#6f7f93', sun: '#f2b84b', sky: '#cfe0f2',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        head: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
}
