import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        sf: {
          navy:         '#032D60',
          blue:         '#0176D3',
          'blue-light': '#1B96FF',
          'blue-dark':  '#014486',
          gray:         '#F3F2F2',
          'gray-mid':   '#E5E5E5',
          'gray-border':'#DDDBDA',
          'gray-dark':  '#706E6B',
          text:         '#181818',
          'text-mid':   '#3E3E3C',
          success:      '#2E844A',
          'success-bg': '#EEF6EE',
          warning:      '#DD7A01',
          'warning-bg': '#FEF6E0',
          danger:       '#BA0517',
          'danger-bg':  '#FEEFED',
          neutral:      '#514F4D',
        },
      },
      boxShadow: {
        card: '0 2px 2px 0 rgba(0,0,0,.10)',
        'card-hover': '0 4px 8px 0 rgba(0,0,0,.16)',
      },
    },
  },
  plugins: [],
};

export default config;
