/**
 * Vertex theme: a dark, editorial look for the Vertex Web Agency site.
 * Olive-black surfaces from the brand colour #1c2410, ivory text, a lime
 * accent, a serif display face and pill-shaped controls.
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {themePalette} from '@astryxdesign/core/palette';
import {neutralTheme} from '@astryxdesign/theme-neutral';

export const colorModes = ['dark'];

export const vertexTheme = defineTheme({
  name: 'vertex',
  extends: neutralTheme,
  palette: themePalette({
    accent: '#C8F169',
    neutral: '#1c2410',
    recipe: 'astryx-oklch-v2',
  }),
  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {
      family: 'Inter Variable',
      fallbacks: '-apple-system, system-ui, sans-serif',
    },
    heading: {
      family: 'Instrument Serif',
      fallbacks: 'Georgia, "Times New Roman", serif',
      weight: 'normal',
    },
  },
  radius: {base: 6, multiplier: 1.5},
  motion: {tempo: 1.1, character: 'expressive'},
  tokens: {
    '--text-display-1-size': 'clamp(3rem, 2rem + 4.6vw, 6.25rem)',
    '--text-display-1-leading': '1',
    '--text-display-2-size': 'clamp(2.25rem, 1.6rem + 2.6vw, 4rem)',
    '--text-display-2-leading': '1.05',
    '--text-display-3-size': 'clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)',
    '--text-display-3-leading': '1.1',
    '--text-heading-3-size': '1.625rem',
    '--text-heading-3-leading': '1.15',
    '--color-background-body': '#0A0D07',
    '--color-background-surface': '#0F130B',
    '--color-background-card': '#141A0F',
    '--color-background-muted': '#1A2113',
    '--color-background-popover': '#171D11',
    '--color-border': '#232B1B',
    '--color-border-emphasized': '#3A4530',
    '--color-text-primary': '#F2F0E6',
    '--color-text-secondary': '#A4AA94',
    '--color-icon-primary': '#F2F0E6',
    '--color-icon-secondary': '#A4AA94',
    '--color-accent': '#C8F169',
    '--color-on-accent': '#0A0D07',
    '--color-text-accent': '#D3F58A',
    '--color-icon-accent': '#D3F58A',
  },
  components: {
    button: {
      base: {borderRadius: '9999px'},
    },
  },
});
