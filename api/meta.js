// Gives each listing and article its own link preview
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
export default async function handler(req,res){
const e=process.env,{type,slug=''}=req.query
const site=(e.VITE_SITE_URL||(e.VERCEL_PROJECT_PRODUCTION_URL?`https://${e.VERCEL_PROJECT_PRODUCTION_URL}`:'https://mjmaison-properties.vercel.app')).replace(/\/$/,'')
let html=await (await fetch(site+'/index.html')).text()
try{if(/^[a-z0-9-]+$/.test(slug)&&['listing','post'].includes(type)){
const r=await fetch(`${e.VITE_SUPABASE_URL}/rest/v1/content?select=data&published=eq.true&kind=eq.${type}&data->>slug=eq.${slug}`,{headers:{apikey:e.VITE_SUPABASE_ANON_KEY}})
const d=(await r.json())[0]?.data
if(d){const title=esc(`${d.title} | MJMaison Properties`),desc=esc(d.summary||d.excerpt||d.title),image=esc(d.image),url=`${site}/${type==='post'?'insights':'properties'}/${slug}`
html=html.replace(/<title>.*?<\/title>/,()=>`<title>${title}</title>`).replace(/<meta property="og:image:(type|width|height)"[^>]*>/g,'')
for(const [n,v] of [['description',desc],['og:title',title],['og:description',desc],['og:url',url],['og:image',image],['og:image:alt',title],['twitter:title',title],['twitter:description',desc],['twitter:image',image],['twitter:image:alt',title]])html=html.replace(new RegExp(`((?:name|property)="${n}" content=")[^"]*`),(_,a)=>a+v)}}}catch{}
res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','s-maxage=300');res.end(html)}
