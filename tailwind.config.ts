import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          400: '#60A5FA',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E3A5F',
        },
        surface: {
          page:  '#F9FAFB',
          card:  '#FFFFFF',
          muted: '#F3F4F6',
          input: '#FFFFFF',
        },
        border: {
          DEFAULT: '#E5E7EB',
          focus:   '#2563EB',
        },
        text: {
          primary:   '#111827',
          secondary: '#6B7280',
          muted:     '#9CA3AF',
          blue:      '#1E40AF',
        },
        status: {
          'active-bg':   '#DCFCE7',
          'active-text': '#15803D',
          'paused-bg':   '#FEF9C3',
          'paused-text': '#A16207',
          'draft-bg':    '#F3F4F6',
          'draft-text':  '#6B7280',
          'error-bg':    '#FEE2E2',
          'error-text':  '#DC2626',
        },
      },
      borderRadius: {
        sm:   '4px',
        md:   '6px',
        lg:   '8px',
        xl:   '12px',
        full: '9999px',
      },
      fontSize: {
        xs:   ['11px', { lineHeight: '16px' }],
        sm:   ['12px', { lineHeight: '18px' }],
        base: ['13px', { lineHeight: '20px' }],
        md:   ['14px', { lineHeight: '22px' }],
        lg:   ['15px', { lineHeight: '24px' }],
        xl:   ['18px', { lineHeight: '28px' }],
        '2xl':['22px', { lineHeight: '32px' }],
        stat: ['24px', { lineHeight: '32px', fontWeight: '600' }],
      },
    },
  },
  plugins: [],
};
export default config;
