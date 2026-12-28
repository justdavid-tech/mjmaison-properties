const pages=['','about','properties','services','insights','contact','privacy','terms',...['sales','advisory','land','residential','commercial','consultation'].map(s=>'services/'+s)]
export default async function handler(req,res){
const e=process.env,site=(e.VITE_SITE_URL||(e.VERCEL_PROJECT_PRODUCTION_URL?`https://${e.VERCEL_PROJECT_PRODUCTION_URL}`:'https://mjmaison-properties.vercel.app')).replace(/\/$/,'')
let extra=[]
try{const key=e.VITE_SUPABASE_ANON_KEY,r=await fetch(`${e.VITE_SUPABASE_URL}/rest/v1/content?select=kind,data&published=eq.true&kind=in.(listing,post)`,{headers:{apikey:key}})
extra=(await r.json()).map(x=>`${x.kind==='post'?'insights':'properties'}/${encodeURIComponent(x.data.slug)}`)}catch{}
res.setHeader('Content-Type','application/xml');res.setHeader('Cache-Control','s-maxage=600')
res.end(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages,...extra].map(p=>`<url><loc>${site}/${p}</loc></url>`).join('')}</urlset>`)}
