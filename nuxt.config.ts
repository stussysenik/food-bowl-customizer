import { defineNuxtConfig } from 'nuxt/config'

// Fulala 3D Menu Customizer — kiosk / iPad / iPhone Safari / desktop.
// SPA-rendered client (3D is client-only) but real slug routing so every
// item is a shareable URL (Instagram / social target).
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: false, // kiosk + heavy client 3D; routes still resolve by slug

  modules: [
    '@tresjs/nuxt',
    '@unocss/nuxt',
    '@pinia/nuxt',
    '@vite-pwa/nuxt',
  ],

  css: ['~/assets/styles/base.css'],

  app: {
    head: {
      title: 'FULALA · 3D Menu',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        // Kiosk / mobile: fill the screen, no pinch-zoom, respect notches.
        {
          name: 'viewport',
          content:
            'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover',
        },
        { name: 'theme-color', content: '#FFF8F0' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        {
          property: 'og:title',
          content: 'FULALA · Build your bowl in 3D',
        },
        {
          property: 'og:description',
          content: 'Fresh noodles, dumplings & bao — customized in 3D.',
        },
      ],
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,800&display=swap',
        },
      ],
    },
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'FULALA 3D Menu',
      short_name: 'FULALA',
      description: 'Fresh noodles, dumplings & bao — customized in 3D.',
      theme_color: '#FFF8F0',
      background_color: '#FFF8F0',
      display: 'standalone',
      orientation: 'any',
      icons: [
        { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      ],
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
    },
    client: { installPrompt: true },
  },

  typescript: { strict: true, shim: false },
  devtools: { enabled: false },
})
