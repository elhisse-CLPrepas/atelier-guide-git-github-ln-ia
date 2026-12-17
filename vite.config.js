import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: process.env.LN_IA_BASE || './',
  plugins: [VitePWA({
    registerType: 'prompt',
    includeAssets: ['icons/*.png'],
    manifest: {
      id: './', name: 'LN-IA — Le livre vivant de l’atelier', short_name: 'LN-IA Livre',
      description: 'Produire, documenter et apprendre : la bibliothèque vivante de l’atelier LN-IA.',
      lang: 'fr', start_url: './', scope: './', display: 'standalone',
      theme_color: '#102c32', background_color: '#f4f7f5',
      icons: [
        { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,json,png,svg,md,webmanifest}'],
      maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
      navigateFallback: 'index.html',
      navigateFallbackDenylist: [/\/guide\//],
      cleanupOutdatedCaches: true
    }
  })],
  build: { target: 'es2022', sourcemap: false }
});
