import { defineConfig } from 'vitepress'

// Portal (taisukey.github.io), built with VitePress (family migration, last).
// User site, so the base is '/' and every URL stays exactly as it was.
// The entrance page is a single Vue component (PortalPage.vue) generated
// from the former hand-written index.html; its body scripts run on mount.
export default defineConfig({
  base: '/',
  lang: 'ja',
  // Markdown under public/ is verbatim cargo (it preserves the /README.md
  // URL), never a page source.
  srcExclude: ['public/**/*.md'],
  title: 'Studio Tico — small open tools',
  description:
    'Taisuke Yanase (taisukey) — small open-source tools for engineering and making.',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    [
      'meta',
      {
        name: 'theme-color',
        media: '(prefers-color-scheme: light)',
        content: '#f7f7f8'
      }
    ],
    [
      'meta',
      {
        name: 'theme-color',
        media: '(prefers-color-scheme: dark)',
        content: '#151516'
      }
    ],
    // Saved-theme pre-paint hook, carried over from the hand-written page.
    [
      'script',
      {},
      'try{var t=localStorage.getItem("stico-theme");if(t==="light"||t==="dark")document.documentElement.style.colorScheme=t;}catch(e){}'
    ],
    // Cloudflare Web Analytics: the family shares one beacon
    // (same token as the hand-inserted pilot on this page).
    [
      'script',
      {
        type: 'module',
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': '{"token": "19c172fd8ada47ccb23fe0aa09e2aa4d"}'
      }
    ]
  ]
})
