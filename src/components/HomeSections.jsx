import {Link} from 'react-router-dom'
import {ShieldCheck,TrendingUp,Users,FileText,KeyRound,ArrowRight,Check,Quote} from 'lucide-react'
import {images} from '../data/company'
import {posts} from '../data/blogPosts'
import {services} from '../data/services'
import {testimonials} from '../data/testimonials'
import {Img,WhatsAppButton} from './ui'

const why=[[ShieldCheck,'Verified opportunities','A focus on property whose documents can be checked before money changes hands.'],[TrendingUp,'Investment guidance','Advice shaped around your budget, timeline and appetite for risk.'],[Users,'Client-focused service','Your questions come first, and you move at your own pace.'],[FileText,'Transparent information','Price, terms and known limitations set out before you decide.'],[KeyRound,'Access to opportunities','Options matched to your interests, at home and abroad.']]

export function WhyUs(){return <section className="section bg-navy text-ivory"><div className="wrap grid gap-14 lg:grid-cols-2">
<div className="self-start lg:sticky lg:top-28"><h2 className="text-ivory md:text-5xl">Why choose MJMaison Properties?</h2><p className="my-6 max-w-md text-lg text-ivory/80">A property decision is often one of the largest you will make. It deserves patience, evidence and straight answers.</p>
<div className="border border-gold p-3"><Img src={images.house} alt="Contemporary home exterior" className="h-72 w-full"/></div><div className="mt-8"><WhatsAppButton/></div></div>
<ul>{why.map(([I,t,d])=><li key={t} className="flex gap-6 border-b border-ivory/15 py-8 first:pt-0"><span className="grid size-14 shrink-0 place-items-center border border-gold text-gold"><I strokeWidth={1.4}/></span><div><h3 className="text-ivory">{t}</h3><p className="mt-2 text-ivory/75">{d}</p></div></li>)}</ul></div></section>}

export function ServiceGrid(){return <section className="wrap section"><div className="mb-12 flex flex-wrap items-end justify-between gap-4"><div><h2 className="md:text-5xl">Our services</h2><p className="mt-3 max-w-xl">Support for buying, investing and making sense of your options.</p></div><Link className="btn-line" to="/services">View all services</Link></div>
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{services.map(s=><article key={s.title} className="group flex flex-col border border-navy/10 bg-white">
<div className="overflow-hidden"><Img src={s.image} alt={s.title} className="h-56 w-full transition duration-500 group-hover:scale-105"/></div>
<div className="flex grow flex-col border-t-2 border-gold p-6"><h3>{s.title}</h3><p className="mt-3 mb-6 grow line-clamp-5">{s.about}</p><Link className="btn-line self-start text-navy" to={`/services/${s.id}`}>Explore service<ArrowRight size={18}/></Link></div></article>)}</div></section>}

// Ownership rules checked December 2026. Recheck before relying on them.
const places=[
{name:'Ghana',image:images.villa,lead:'A West African market close to home for Nigerian investors.',reasons:['Short flight from Lagos to Accra','English is the official language','Non-citizens can hold renewable leases of up to 50 years'],know:'Foreigners cannot own freehold land. Renewal has to be negotiated.'},
{name:'Kenya',image:images.pool,lead:'Nairobi is a major commercial centre for East Africa.',reasons:['Regional base for businesses and international bodies','English is widely used in business and law','Non-citizens can hold leases of up to 99 years'],know:'Foreigners cannot own freehold and generally cannot buy agricultural land.'},
{name:'Qatar',image:images.tower,lead:'A Gulf market with defined zones for international buyers.',reasons:['Freehold ownership in designated areas','Purchases from QAR 730,000 may qualify for residency','The riyal is pegged to the US dollar'],know:'Residency needs separate approval, and only certain areas qualify.'}]

export function Destinations(){return <section className="section bg-mist"><div className="wrap"><h2 className="md:text-5xl">Why consider investing abroad?</h2><p className="mt-3 mb-12 max-w-2xl">Three destinations we take an interest in, and what to weigh for each. This is general information, not a promise of returns or of available listings.</p>
<div className="grid gap-6 lg:grid-cols-3">{places.map(p=><article key={p.name} className="flex flex-col bg-white">
<div className="relative"><Img src={p.image} alt={`Illustrative property, not a photo of ${p.name}`} className="h-64 w-full"/><h3 className="absolute inset-x-0 bottom-0 bg-navy/85 px-6 py-3 text-3xl text-ivory">{p.name}</h3></div>
<div className="flex grow flex-col p-6"><p className="font-serif text-xl text-navy">{p.lead}</p><ul className="my-5">{p.reasons.map(r=><li key={r} className="flex gap-3 py-2 text-sm"><Check size={18} className="shrink-0 text-bronze"/>{r}</li>)}</ul>
<p className="mb-6 grow border-l-2 border-gold pl-4 text-sm"><b className="block">Know before you buy</b>{p.know}</p><Link className="btn" to="/contact?service=Property%20Investment%20Advisory">Ask about {p.name}</Link></div></article>)}</div>
<p className="mt-5 text-sm">Photos are illustrative. Take independent legal advice before buying in any country.</p></div></section>}

export function Testimonials(){return <section className="wrap section"><h2 className="md:text-5xl">What clients say</h2>{testimonials.some(t=>t.sample)&&<p className="mt-3">These are sample testimonials showing the layout, not real client reviews.</p>}
<div className="mt-12 grid gap-6 md:grid-cols-2">{testimonials.map((t,i)=>{const dark=i===0||i===3
return <figure key={t.name} className={`flex flex-col p-8 md:p-10 ${dark?'bg-navy text-ivory':'bg-mist'}`}><Quote className="text-gold" size={36}/><blockquote className="my-6 grow font-serif text-2xl">“{t.quote}”</blockquote>
<figcaption className="flex items-center gap-4 border-t border-gold pt-5">{t.photo?<Img src={t.photo} alt={t.name} className="size-14 rounded-full"/>:<span className="grid size-14 shrink-0 place-items-center rounded-full bg-gold font-serif text-xl text-navy">{t.name.split(' ').map(w=>w[0]).join('')}</span>}
<div className="text-sm"><b className="block">{t.name}</b>{t.detail}<span className="block">{t.service}</span>{t.sample&&<span className="mt-1 inline-block border border-gold px-2">Sample</span>}</div></figcaption></figure>})}</div></section>}

export function ShortletSpotlight(){const perks=['Fully furnished and serviced apartments','Prime neighbourhoods across Lagos','Flexible stays for business or leisure','Direct booking support via WhatsApp']
return <section className="section bg-mist"><div className="wrap grid items-center gap-12 md:grid-cols-2"><div><p className="mb-2 text-sm font-bold tracking-[0.15em] text-bronze uppercase">Lagos Stays</p><h2 className="md:text-5xl">Shortlet apartments in Lagos</h2><p className="my-5 text-lg">Alongside property sales and investment advisory, MJMaison Properties specializes in curated shortlet apartments in Lagos — giving guests, business travellers and returning visitors comfortable, well-located stays without the hassle.</p>
<ul className="mb-7 grid gap-3 sm:grid-cols-2">{perks.map(p=><li key={p} className="flex gap-3 text-sm font-medium"><Check size={18} className="mt-0.5 shrink-0 text-bronze"/>{p}</li>)}</ul>
<div className="flex flex-wrap gap-3"><WhatsAppButton subject="Shortlet Apartments in Lagos">Enquire about shortlets</WhatsAppButton><Link className="btn-line text-navy" to="/contact">Contact our team</Link></div></div>
<div className="border border-gold p-3"><Img src={images.house} alt="Serviced shortlet apartment in Lagos" className="h-96 w-full"/></div></div></section>}
export function AboutTeaser(){return <section className="wrap section grid items-center gap-12 md:grid-cols-2"><div className="border border-gold p-3"><Img src={images.pool} alt="Luxury home with a swimming pool" className="h-96 w-full"/></div><div><h2 className="md:text-5xl">Advice before you invest</h2><p className="my-6 text-lg">MJMaison Properties helps buyers, guests and investors secure verified property, book shortlet apartments in Lagos, and understand their options.</p><Link className="btn-line text-navy" to="/about">About our company</Link></div></section>}
export function FeaturedInsights(){return <section className="section bg-mist"><div className="wrap"><div className="mb-10 flex flex-wrap items-end justify-between gap-4"><h2 className="md:text-5xl">Featured insights</h2><Link className="btn-line text-navy" to="/insights">All insights</Link></div><div className="grid gap-6 md:grid-cols-3">{posts.slice(0,3).map(p=><article key={p.slug} className="flex h-full flex-col overflow-hidden rounded-3xl bg-white"><Img src={p.image} alt={p.title} className="h-56 w-full"/><div className="flex grow flex-col p-6"><p className="text-sm text-bronze">{p.category}</p><h3 className="my-3 line-clamp-2 min-h-16">{p.title}</h3><p className="mb-4 grow line-clamp-4">{p.excerpt}</p><Link className="font-bold underline decoration-gold" to={`/insights/${p.slug}`}>Read article</Link></div></article>)}</div></div></section>}
