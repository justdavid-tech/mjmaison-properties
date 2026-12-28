import {useEffect} from 'react'
import {Link} from 'react-router-dom'
import {motion} from 'framer-motion'
import {Home,TrendingUp,MapPinned,BedDouble,Building2,MessagesSquare,Check,Plus,Phone} from 'lucide-react'
import {WhatsAppButton} from '../components/ui'

const PHONE='08121950269'
const photo=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`

// Titles also fill the contact form, so keep them in step with src/data/services.js
const services=[
{title:'Property Sales',id:'sales',Icon:Home,image:photo('1600596542815-ffad4c1539a9'),
text:'From first shortlist to final paperwork, we help you buy with a clear view of what you are paying for.',
ideal:'Buyers ready to purchase a home or investment property.',
benefits:['Shortlist matched to your budget','Inspection arrangements','Price and payment terms explained','Documents to request before paying']},
{title:'Property Investment Advisory',id:'advisory',Icon:TrendingUp,image:photo('1486406146926-c627a92ad1ab'),
text:'Decide what your money should do, then compare opportunities against that goal, including the risks.',
ideal:'First-time and growing investors.',
benefits:['Goal and timeline review','Income versus appreciation','Plain discussion of risks','Costs beyond the purchase price']},
{title:'Land Acquisition',id:'land',Icon:MapPinned,image:photo('1500382017468-9049fed747ef'),
text:'Land rewards careful checking. We help you ask the right questions about title, access and permitted use.',
ideal:'Buyers planning to build or hold land.',
benefits:['Location comparison','Title and survey checklist','Site visit guidance','Questions on government acquisition']},
{title:'Residential Property',id:'residential',Icon:BedDouble,image:photo('1600585154340-be6161a56a0c'),
text:'Find a home that suits the way you live, or one that suits the tenants you hope to attract.',
ideal:'Families, professionals and landlords.',
benefits:['Needs-based search','Neighbourhood considerations','Side-by-side comparison','Handover checklist']},
{title:'Commercial Real Estate',id:'commercial',Icon:Building2,image:photo('1497366216548-37526070297c'),
text:'Assess offices, retail units and business premises on how well they will work, not only how they look.',
ideal:'Business owners and commercial investors.',
benefits:['Use and footfall review','Parking and access checks','Running cost considerations','Lease or purchase discussion']},
{title:'Real Estate Consultation',id:'consultation',Icon:MessagesSquare,image:photo('1512917774080-9991f1c4c750'),
text:'Bring an offer, a document or an idea. Leave with a clearer picture and a list of next steps.',
ideal:'Anyone who wants a second view before committing.',
benefits:['Focused one-to-one discussion','Review of your options','Red flags to investigate','Practical next steps']}]

const steps=[['Tell us your goal','Share your budget, preferred location and timeline.'],['Review options','We discuss suitable opportunities and their trade-offs.'],['Inspect and verify','View the property and have a lawyer check the documents.'],['Complete with clarity','Confirm terms and costs in writing before you pay.']]
const faqs=[['Do I need a budget before we talk?','A rough range helps, but you can start with your goal and refine the budget together.'],['Should I still use a lawyer?','Yes. Have an independent property lawyer verify title and review agreements before you pay.'],['Are investment returns guaranteed?','No. Property values and rental income can rise or fall.'],['Can I enquire about Ghana, Kenya or Qatar?','Yes, ask us what is currently available. We do not assume an active listing in any destination.']]

const WhatsApp=({className='btn'})=><WhatsAppButton className={className}/>

export default function Services(){
useEffect(()=>{document.title='Services | MJMaison Properties';document.querySelector('meta[name="description"]')?.setAttribute('content','Property sales, investment advisory, land acquisition, shortlet apartments in Lagos and consultation from MJMaison Properties.')},[])
return <>
<section className="relative overflow-hidden bg-navy text-ivory">
<div className="wrap grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
<motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}>
<h1 className="text-ivory">Real estate services for considered decisions</h1>
<p className="my-6 max-w-lg text-lg text-ivory/85">Whether you are buying a home, securing land or building a portfolio, start with advice shaped around your goal.</p>
<div className="flex flex-wrap gap-3"><WhatsApp/><a href="#sales" className="btn-line">See our services</a></div></motion.div>
<div className="border border-gold p-3"><img src={photo('1600607687939-ce8a6c25118c')} alt="Bright, elegant living room interior" className="h-80 w-full object-cover md:h-[28rem]"/></div></div></section>

<nav aria-label="Services" className="border-b border-gold bg-white"><ul className="wrap grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
{services.map(({title,id,Icon})=><li key={id}><a href={'#'+id} className="flex h-full flex-col items-center gap-3 px-2 py-6 text-center text-sm font-bold transition hover:bg-mist"><Icon className="text-bronze" size={30} strokeWidth={1.4}/>{title}</a></li>)}</ul></nav>

{services.map(({title,id,Icon,image,text,ideal,benefits},i)=><section key={id} id={id} className={`section scroll-mt-16 ${i%2?'bg-mist':''}`}>
<div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
<div className={`relative mb-4 mr-4 ${i%2?'lg:order-2':''}`}><div className="absolute inset-0 translate-x-4 translate-y-4 border border-gold"/>
<img src={image} alt={title} loading="lazy" className="relative h-72 w-full bg-navy/20 object-cover md:h-[30rem]"/>
<span className="absolute bottom-0 left-0 bg-navy p-5 text-gold"><Icon size={32} strokeWidth={1.4}/></span></div>
<div><h2>{title}</h2><p className="mt-4 text-lg">{text}</p>
<p className="my-6 border-l-2 border-gold pl-4"><b className="block text-navy">Best suited to</b>{ideal}</p>
<ul className="grid gap-x-6 sm:grid-cols-2">{benefits.map(b=><li key={b} className="flex gap-3 border-t border-navy/15 py-4 text-sm font-medium"><Check size={18} className="mt-0.5 shrink-0 text-bronze"/>{b}</li>)}</ul>
<Link className="btn mt-6" to={`/services/${id}`}>Read full details</Link></div></div></section>)}

<section className="section bg-navy text-ivory"><div className="wrap"><h2 className="text-ivory">How we work with you</h2>
<ol className="mt-12 grid gap-8 md:grid-cols-4">{steps.map(([t,d],i)=><li key={t} className="border-t border-gold pt-5"><span className="font-serif text-5xl text-gold">{i+1}</span><h3 className="my-3 text-ivory">{t}</h3><p className="text-ivory/80">{d}</p></li>)}</ol></div></section>

<section className="wrap section grid gap-10 lg:grid-cols-[1fr_2fr]"><h2>Questions clients ask</h2>
<div>{faqs.map(([q,a])=><details key={q} className="group border-b border-navy/20"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold text-navy">{q}<Plus className="shrink-0 text-bronze transition group-open:rotate-45"/></summary><p className="pb-5">{a}</p></details>)}</div></section>

<section className="wrap pb-20"><div className="border border-gold bg-mist p-8 text-center md:p-16"><h2>Not sure which service you need?</h2><p className="mx-auto my-5 max-w-xl">Tell us what you want to achieve and we will help you choose a starting point.</p>
<div className="flex flex-wrap justify-center gap-3"><WhatsApp/><a className="btn-line text-navy" href={'tel:'+PHONE}><Phone size={18}/>Call {PHONE}</a></div></div></section></>}
