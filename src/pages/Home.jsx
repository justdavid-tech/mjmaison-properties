import {useCallback,useState} from 'react'
import {Link} from 'react-router-dom'
import {motion} from 'framer-motion'
import {Award,BadgeCheck,ShieldCheck,TrendingUp} from 'lucide-react'
import {images} from '../data/company'
import {properties,categories} from '../data/properties'
import {AboutTeaser,FeaturedInsights,WhyUs,ShortletSpotlight,ServiceGrid,Destinations,Testimonials} from '../components/HomeSections'
import Loader from '../components/Loader'
import PropertyCard from '../components/PropertyCard'
import {usePage,SectionHeading as H,WhatsAppButton,Img} from '../components/ui'
const trust=[[Award,'Award-winning Realtor'],[BadgeCheck,'Licensed: LASERA BOS/10007'],[ShieldCheck,'Verified property focus'],[TrendingUp,'Investment advisory']]
let hasShownLoader=false
export default function Home(){usePage('Verified property investment & Lagos shortlets','Discover verified property opportunities and shortlet apartments in Lagos with MJMaison Properties.')
const [loading,setLoading]=useState(()=>!hasShownLoader)
const [cat,setCat]=useState('All')
const finishLoader=useCallback(()=>{hasShownLoader=true;setLoading(false)},[])
const shown=properties.filter(p=>p.featured&&(cat==='All'||p.categories.includes(cat)))
return <>
<Loader show={loading} onComplete={finishLoader}/>
<section className="relative flex min-h-[75vh] items-start bg-navy lg:min-h-[80vh] lg:items-end"><Img eager src={images.villa} alt="Modern luxury home with a pool" className="absolute inset-0 size-full"/><div className="absolute inset-0 bg-navy/65"/>
<motion.div initial={{opacity:0,y:16}} animate={loading?{opacity:0,y:16}:{opacity:1,y:0}} transition={{duration:0.6}} className="wrap relative w-full pt-12 pb-16 text-ivory sm:pt-24 md:pt-36 lg:py-20"><div className="max-w-3xl border-l border-gold pl-6">
<h1 className="text-ivory">Your Trusted Partner in Real Estate Investment.</h1><p className="my-6 max-w-xl text-lg">Discover verified property opportunities, luxury shortlet apartments in Lagos, and make confident real estate investment decisions with MJMaison Properties.</p>
<div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Link className="btn w-full sm:w-auto" to="/properties">Explore Properties</Link><WhatsAppButton className="btn-line w-full sm:w-auto">Speak With an Advisor</WhatsAppButton></div></div></motion.div></section>
<ul className="wrap grid gap-5 border-b border-gold py-8 sm:grid-cols-2 lg:grid-cols-4">{trust.map(([I,t])=><li key={t} className="flex gap-3 font-bold"><I className="text-bronze"/>{t}</li>)}</ul>
<section className="wrap section"><H title="Featured properties" text="Demo content: these are sample listings, not real offers."/>
<div className="mb-6 flex flex-wrap gap-2">{['All',...categories].map(c=><button key={c} onClick={()=>setCat(c)} aria-pressed={cat===c} className={`border px-4 py-2 ${cat===c?'bg-navy text-white':''}`}>{c}</button>)}</div>
<div className="grid gap-6 md:grid-cols-3">{shown.map(p=><PropertyCard key={p.slug} p={p}/>)}</div>{!shown.length&&<p>No listings in this category yet.</p>}<div className="mt-10 text-center"><Link className="btn" to="/properties">Explore more properties</Link></div></section>
<ShortletSpotlight/><WhyUs/><AboutTeaser/><ServiceGrid/><Destinations/><Testimonials/><FeaturedInsights/>
<section className="section bg-navy text-ivory"><div className="wrap"><h2 className="text-ivory">Ready to Make Your Next Property Investment?</h2><p className="my-5">Let's help you explore property opportunities and make informed investment decisions.</p><div className="flex flex-wrap gap-3"><WhatsAppButton>Speak With an Advisor</WhatsAppButton><Link className="btn-line" to="/properties">Explore Properties</Link></div></div></section></>}
