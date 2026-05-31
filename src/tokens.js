/**
 * KAS design tokens — Tailwind theme extension.
 *
 * Both kas-tickets and kas-education import this in their tailwind.config.js:
 *
 *   import { theme } from '@kas/ui/tokens';
 *   export default {
 *     theme: { extend: theme.extend },
 *     ...
 *   };
 */

export const theme = {
  extend: {
    colors: {
      // Grounding: warm near-black + white
      ink: '#1A1714',
      'ink-soft': '#4A443D',
      // Canvas + surfaces: warm cream / grey
      canvas: '#F4F1EB',
      surface: '#FBFAF7',
      'surface-2': '#EFEBE3',
      line: '#E5DFD5',
      // Feature accent: teal
      teal: '#1C8C7D',
      'teal-dark': '#15695E',
      'teal-light': '#42AEA0',
      'teal-tint': '#E6F2F0',
      // Text
      'text-col': '#1A1714',
      muted: '#7C756B',
      // Sidebar (light, AgentOS-style)
      sidebar: '#FBFAF7',
      'sidebar-border': '#E5DFD5',
      'sidebar-active': '#1A1714',
      'sidebar-active-text': '#FBFAF7',
      'sidebar-text': '#1A1714',
      'sidebar-muted': '#7C756B',
      // Module accent pastels (per AgentOS-style category coloring)
      'pastel-amber': '#FBEACB',
      'pastel-mint': '#D7EFD4',
      'pastel-blue': '#CFE0F0',
      'pastel-pink': '#F2D3D7',
      'pastel-lilac': '#DDD0EC',
      'pastel-peach': '#F5DAC5',
      'pastel-rose': '#F1C3CA',
      'pastel-sage': '#DEEAD8',
      // Legacy aliases (so existing kas-tickets admin pages don't break)
      'kas-red': '#CC2229',
      'kas-red-dark': '#a81c22',
      'kas-red-light': '#e8535a',
      'kas-charcoal': '#1A1714',
      'kas-charcoal-dark': '#000000',
      'border-col': '#E5DFD5',
    },
    fontFamily: {
      sans: ['Satoshi', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      serif: ['Fraunces', 'Georgia', '"Times New Roman"', 'serif'],
    },
    borderRadius: {
      xl: '1rem',
      '2xl': '1.25rem',
      '3xl': '1.75rem',
    },
    boxShadow: {
      soft: '0 1px 2px rgba(26,23,20,0.04), 0 4px 16px rgba(26,23,20,0.05)',
      'soft-lg': '0 2px 4px rgba(26,23,20,0.04), 0 12px 32px rgba(26,23,20,0.08)',
    },
    letterSpacing: {
      'caps': '0.12em',
    },
  },
};

export default theme;
