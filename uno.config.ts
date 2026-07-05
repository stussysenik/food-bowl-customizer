import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetWind3,
  transformerAttributifyJsx,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

// Light-theme, game-HUD design tokens. Tachyons-style atomic + attributify.
// All brand colors / radii / shadows live here so the whole app re-skins
// from one file.
export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
    presetTypography(),
    presetIcons({
      scale: 1.2,
      extraProperties: { display: 'inline-block', 'vertical-align': 'middle' },
    }),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
    transformerAttributifyJsx(),
  ],
  theme: {
    fontFamily: {
      sans: 'Inter, system-ui, -apple-system, sans-serif',
      display: 'Fraunces, Georgia, serif',
    },
    colors: {
      // Warm light kiosk palette
      cream: '#FFF8F0',
      paper: '#FFFFFF',
      ink: '#241B16',
      muted: '#8A7A6E',
      line: '#EFE3D6',
      // Brand — Fulala chili-red + soy + scallion
      chili: { DEFAULT: '#E8462E', soft: '#FCE7E1', deep: '#B5301D' },
      soy: { DEFAULT: '#5B3A22', soft: '#F3E8DD' },
      scallion: { DEFAULT: '#5FA855', soft: '#E6F2E2' },
      gold: { DEFAULT: '#E7A53B', soft: '#FBEFD6' },
      broth: '#E9C46A',
    },
    boxShadow: {
      hud: '0 1px 0 rgba(255,255,255,0.8) inset, 0 8px 24px -8px rgba(90,58,34,0.25)',
      pop: '0 12px 40px -12px rgba(232,70,46,0.45)',
      chip: '0 2px 8px -2px rgba(90,58,34,0.22)',
    },
    borderRadius: {
      hud: '1.25rem',
      chip: '999px',
    },
    animation: {
      keyframes: {
        'pulse-ring':
          '{0%{transform:scale(.95);opacity:.7}70%{transform:scale(1.25);opacity:0}100%{opacity:0}}',
        'rise': '{0%{transform:translateY(8px);opacity:0}100%{transform:translateY(0);opacity:1}}',
      },
      durations: { 'pulse-ring': '1.6s', rise: '.45s' },
      timingFns: {
        'pulse-ring': 'cubic-bezier(.22,1,.36,1)',
        rise: 'cubic-bezier(.22,1,.36,1)',
      },
    },
  },
  shortcuts: {
    'hud-panel': 'bg-paper/85 backdrop-blur-md b b-line rounded-hud shadow-hud',
    'chip-base':
      'inline-flex items-center gap-1 px-3 py-1.5 rounded-chip text-sm font-600 select-none',
    'btn-primary':
      'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-chip bg-chili text-white font-700 shadow-pop active:scale-96 transition-transform',
    'btn-ghost':
      'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-chip bg-paper text-ink b b-line font-600 active:scale-96 transition-transform',
    'tap-target': 'min-h-12 min-w-12 touch-manipulation',
  },
  safelist: ['i-ph-fire-fill', 'i-ph-leaf-fill', 'i-ph-warning-fill'],
})
