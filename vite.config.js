import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Preload the Latin Geist font so the hero text paints in its final font straight
 * away (avoids a late font swap becoming the Largest Contentful Paint).
 */
const preloadHeroFont = () => ({
    name: 'jt-preload-hero-font',
    transformIndexHtml: {
        order: 'post',
        handler(_html, ctx) {
            if (!ctx.bundle) return []
            return Object.keys(ctx.bundle)
                .filter((file) => /geist-latin-wght-normal-[\w-]+\.woff2$/.test(file))
                .map((file) => ({
                    tag: 'link',
                    attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' },
                    injectTo: 'head-prepend',
                }))
        },
    },
})

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react({
            babel: {
                plugins: [['babel-plugin-react-compiler']],
            },
        }),
        preloadHeroFont(),
    ],
    css: {
        postcss: './postcss.config.js',
    },
})
