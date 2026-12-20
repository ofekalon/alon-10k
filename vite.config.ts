import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/alon-10k/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'favicon-32.png', 'icons/*.png'],
      manifest: {
        name: 'אלון 10K — ריצה וקליסטניקס',
        short_name: 'אלון 10K',
        description: 'תכנית 24 שבועות לריצת 10 ק״מ וקליסטניקס לאלון',
        lang: 'he',
        dir: 'rtl',
        start_url: '/alon-10k/',
        scope: '/alon-10k/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0b0f14',
        theme_color: '#0b0f14',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        navigateFallback: '/alon-10k/index.html',
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest,json,woff2}'],
      },
    }),
  ],
})
