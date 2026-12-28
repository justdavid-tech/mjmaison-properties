import {defineConfig,loadEnv} from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig(({mode})=>{
const env=loadEnv(mode,process.cwd(),'')
// your own domain (VITE_SITE_URL) wins, otherwise the address Vercel provides
const host=env.VERCEL_PROJECT_PRODUCTION_URL
const site=(env.VITE_SITE_URL||(host?`https://${host}`:'https://mjmaison-properties.vercel.app')).replace(/\/$/,'')
const demo=site.endsWith('.vercel.app') // keep the client preview out of search results
const seo={name:'seo',
transformIndexHtml:html=>html.replace('</head>',env.VITE_GOOGLE_VERIFICATION?`<meta name="google-site-verification" content="${env.VITE_GOOGLE_VERIFICATION}"></head>`:'</head>').replaceAll('__SITE_URL__',site).replace('__ROBOTS__',demo?'noindex, nofollow':'index, follow, max-image-preview:large'),
generateBundle(){const emit=(fileName,source)=>this.emitFile({type:'asset',fileName,source})
emit('robots.txt',`User-agent: *\nAllow: /\nDisallow: /dashboard\nSitemap: ${site}/sitemap.xml\n`)}}
return {plugins:[react(),tailwind(),seo]}})
