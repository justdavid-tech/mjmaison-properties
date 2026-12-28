import {useEffect,useState} from 'react'
import {supabase} from '../lib/content'
import {categories} from '../data/properties'
import {usePage} from '../components/ui'
const F={
listing:[['title','Title'],['price','Price in naira','number'],['location','Location'],['type','Property type',['House','Apartment','Land','Office']],['categories','Categories (hold Ctrl or Cmd for several)','multi',categories],['featured','Show on home page','check'],['status','Status',['Available','Reserved','Sold']],['titleType','Title type'],['survey','Survey status'],['checked','Date documents last checked','date'],['paymentPlan','Payment plan details (leave months empty if none)','area'],['minDeposit','Minimum deposit in naira','number'],['maxMonths','Maximum months to pay','number'],['summary','Short summary'],['description','Full description','area'],['features','Features, one per line','lines'],['amenities','Amenities, one per line','lines'],['specs','Specifications, one per line, e.g. Bedrooms: 4','specs'],['gallery','Photos','images'],['video','Property video (YouTube or Vimeo link, or upload an MP4 up to 50MB)','video']],
post:[['title','Title'],['category','Category',['Property Investment','Real Estate Tips','Buying Property','Property Ownership','Investment Opportunities','Market Insights']],['date','Publication date','date'],['excerpt','Short description'],['body','Article, one paragraph per line','lines'],['image','Cover photo','images']],
testimonial:[['name','Client name'],['detail','About the client'],['service','Service or property'],['quote','Their words','area'],['photo','Photo (optional)','images']]}
const names={listing:'Listings',post:'Blog posts',testimonial:'Testimonials',enquiry:'Enquiries'}
// shrink photos in the browser before upload
async function upload(file){const b=await createImageBitmap(file),k=Math.min(1,1600/b.width),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height)
const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.78)),path=crypto.randomUUID()+'.jpg'
const {error}=await supabase.storage.from('media').upload(path,blob,{contentType:'image/jpeg'});if(error)throw error
return supabase.storage.from('media').getPublicUrl(path).data.publicUrl}
async function uploadVideo(file){if(file.size>50*1024*1024)throw Error('Video must be 50MB or smaller')
const path=crypto.randomUUID()+(file.type==='video/webm'?'.webm':'.mp4'),{error}=await supabase.storage.from('media').upload(path,file,{contentType:file.type});if(error)throw error
return supabase.storage.from('media').getPublicUrl(path).data.publicUrl}
function Leads(){const [rows,set]=useState([]),[msg,setMsg]=useState('Loading…'),[sure,setSure]=useState('')
const load=()=>supabase.from('enquiries').select('*').order('created_at',{ascending:false}).limit(200).then(({data,error})=>{set(data||[]);setMsg(error?error.message:data.length?'':'No enquiries yet.')})
useEffect(()=>{load()},[])
return <><p role="status">{msg}</p><ul className="grid gap-3">{rows.map(r=><li key={r.id} className="border border-navy/15 bg-white p-4"><b>{new Date(r.created_at).toLocaleString()}</b>{Object.entries(r.data).map(([k,v])=>v&&<p key={k}><span className="capitalize">{k}</span>: {String(v)}</p>)}<button className="text-red-700 underline" onClick={async()=>{if(sure!==r.id)return setSure(r.id);const {error}=await supabase.from('enquiries').delete().eq('id',r.id);error?setMsg(error.message):load()}}>{sure===r.id?'Confirm delete':'Delete'}</button></li>)}</ul></>}
function Editor({kind,row,done}){const [d,set]=useState(row.data||{}),[pub,setPub]=useState(row.published??true),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false)
const put=(k,v)=>set(o=>({...o,[k]:v}))
async function photos(k,files){setBusy(true);setMsg('Uploading…');try{const urls=[];for(const f of files)urls.push(await upload(f));put(k,k==='gallery'?[...(d.gallery||[]),...urls]:urls[0]);setMsg('Uploaded')}catch(e){setMsg('Upload failed: '+e.message)}setBusy(false)}
async function video(f){if(!f)return;setBusy(true);setMsg('Uploading video…');try{put('video',await uploadVideo(f));setMsg('Video uploaded. Press Save.')}catch(e){setMsg('Upload failed: '+e.message)}setBusy(false)}
async function save(e){e.preventDefault();const x={...d}
for(const [k,,t] of F[kind]){if(t==='lines')x[k]=(x[k]||[]).map(s=>s.trim()).filter(Boolean)}
if(kind!=='testimonial')x.slug=x.slug||x.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
if(kind==='listing'){if(!x.gallery?.length)return setMsg('Add at least one photo');x.image=x.gallery[0];x.price=Number(x.price);x.categories=x.categories?.length?x.categories:['Residential'];x.type=x.type||'House';x.specs=x.specs||{}}
if(kind==='post'){if(!x.image)return setMsg('Add a cover photo');x.category=x.category||'Buying Property';x.date=x.date||new Date().toISOString().slice(0,10)}
const {error}=await supabase.from('content').upsert({...(row.id&&{id:row.id}),kind,data:x,published:pub})
error?setMsg('Not saved: '+error.message):done()}
return <form onSubmit={save} className="grid gap-4 border border-navy/15 bg-white p-6">{F[kind].map(([k,l,t='text',opts])=>{const c={className:'field',value:d[k]??'',onChange:e=>put(k,e.target.value)}
return <label key={k} className="text-sm font-bold text-navy">{l}
{Array.isArray(t)?<select {...c}><option value="">Select</option>{t.map(o=><option key={o}>{o}</option>)}</select>
:t==='multi'?<select multiple className="field h-36" value={d[k]||[]} onChange={e=>put(k,[...e.target.selectedOptions].map(o=>o.value))}>{opts.map(o=><option key={o}>{o}</option>)}</select>
:t==='check'?<input type="checkbox" className="ml-3 size-5" checked={!!d[k]} onChange={e=>put(k,e.target.checked)}/>
:t==='area'?<textarea rows="4" {...c}/>
:t==='lines'?<textarea rows="5" className="field" value={(d[k]||[]).join('\n')} onChange={e=>put(k,e.target.value.split('\n'))}/>
:t==='specs'?<textarea rows="4" className="field" defaultValue={Object.entries(d[k]||{}).map(a=>a.join(': ')).join('\n')} onChange={e=>put(k,Object.fromEntries(e.target.value.split('\n').filter(s=>s.includes(':')).map(s=>[s.split(':')[0].trim(),s.slice(s.indexOf(':')+1).trim()])))}/>
:t==='images'?<><input type="file" accept="image/*" multiple={k==='gallery'} className="field" onChange={e=>photos(k,[...e.target.files])}/><span className="mt-2 flex flex-wrap gap-2">{[d[k]].flat().filter(Boolean).map(u=><span key={u}><img src={u} alt="Uploaded preview" className="h-20 w-28 object-cover"/><button type="button" className="underline" onClick={()=>put(k,k==='gallery'?d[k].filter(v=>v!==u):'')}>Remove</button></span>)}</span></>
:t==='video'?<><input type="url" placeholder="Paste a link" {...c}/><input type="file" accept="video/mp4,video/webm" className="field" onChange={e=>video(e.target.files[0])}/></>
:<input type={t} required={['title','name','price'].includes(k)} {...c}/>}</label>})}
<label><input type="checkbox" checked={pub} onChange={e=>setPub(e.target.checked)}/> Published (visible on the website)</label>
<div className="flex gap-3"><button className="btn" disabled={busy}>Save</button><button type="button" className="btn-line" onClick={done}>Cancel</button></div><p role="status">{msg}</p></form>}
export default function Dashboard(){usePage('Dashboard','Private MJMaison Properties content manager.')
const [session,setSession]=useState(null),[kind,setKind]=useState('listing'),[rows,setRows]=useState([]),[edit,setEdit]=useState(null),[msg,setMsg]=useState('')
useEffect(()=>{const m=Object.assign(document.createElement('meta'),{name:'robots',content:'noindex'});document.head.append(m)
const sub=supabase?.auth.onAuthStateChange((_,s)=>setSession(s)).data.subscription;return()=>{m.remove();sub?.unsubscribe()}},[])
const load=()=>supabase.from('content').select('*').eq('kind',kind).order('created_at',{ascending:false}).then(({data,error})=>{setRows(data||[]);setMsg(error?error.message:'')})
useEffect(()=>{if(session){setEdit(null);load()}},[session,kind])
async function login(e){e.preventDefault();const f=new FormData(e.target);const {error}=await supabase.auth.signInWithPassword({email:f.get('email'),password:f.get('password')});setMsg(error?error.message:'')}
async function remove(r){if(edit!==r.id)return setEdit(r.id);const {error}=await supabase.from('content').delete().eq('id',r.id);setEdit(null);error?setMsg(error.message):load()}
if(!supabase)return <div className="wrap section"><h1>Dashboard not connected</h1><p>Follow “Set up the dashboard” in README.md.</p></div>
if(!session)return <form onSubmit={login} className="wrap section grid max-w-md gap-4"><h1>Staff sign in</h1><input className="field" name="email" type="email" placeholder="Email" aria-label="Email" required/><input className="field" name="password" type="password" placeholder="Password" aria-label="Password" required/><button className="btn">Sign in</button><p role="alert">{msg}</p></form>
return <div className="wrap section"><div className="flex flex-wrap items-center justify-between gap-3"><h1>Dashboard</h1><div className="flex gap-4"><a className="underline" href="/">View website</a><button className="underline" onClick={()=>supabase.auth.signOut()}>Sign out</button></div></div>
<div className="my-8 flex flex-wrap gap-2">{Object.entries(names).map(([k,l])=><button key={k} onClick={()=>setKind(k)} className={k===kind?'btn':'btn-line'}>{l}</button>)}</div><p role="alert">{msg}</p>
{kind==='enquiry'?<Leads/>:edit&&typeof edit==='object'?<Editor kind={kind} row={edit} done={()=>{setEdit(null);load()}}/>:<><button className="btn mb-6" onClick={()=>setEdit({})}>Add new</button>
<ul className="bg-white">{rows.map(r=><li key={r.id} className="flex flex-wrap items-center justify-between gap-3 border-b p-4"><span><b>{r.data.title||r.data.name}</b> {r.data.price&&'₦'+r.data.price.toLocaleString()} {!r.published&&'(draft)'}</span><span className="flex gap-4"><button className="underline" onClick={()=>setEdit(r)}>Edit</button><button className="text-red-700 underline" onClick={()=>remove(r)}>{edit===r.id?'Confirm delete':'Delete'}</button></span></li>)}</ul>{!rows.length&&<p>Nothing saved yet. The website shows demo content until you add your first item.</p>}</>}</div>}
