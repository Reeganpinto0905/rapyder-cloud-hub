export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#0b1120',
        surface2: '#111827',
        border: '#1f2937',
        muted: '#6b7280',
        accent: '#2563eb',
        aws: '#f90',
        azure: '#0078d4',
        gcp: '#4285f4',
        oracle: '#ff0000',
      },
      boxShadow: {
        card: '0 20px 60px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
}
