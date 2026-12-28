import {useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {motion} from 'framer-motion'
import {Menu,X} from 'lucide-react'
import {properties} from '../data/properties'
const links=[['/','Home'],['/properties','Properties'],['/services','Services'],['/insights','Insights'],['/about','About'],['/contact','Contact']]
export default function Navbar(){const [open,set]=useState(false),{pathname}=useLocation()
return <header className="sticky top-0 z-20 px-3 py-3"><nav aria-label="Main" className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between bg-white p-2 shadow-lg shadow-navy/10 ${open?'rounded-3xl':'rounded-full'}`}>
<Link to="/" onClick={()=>set(false)} className="pl-4 font-serif text-xl text-navy">MJMaison Properties</Link>
<button className="p-3 text-navy lg:hidden" onClick={()=>set(!open)} aria-expanded={open} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
<ul className={`${open?'flex':'hidden'} w-full flex-col gap-1 pt-2 lg:flex lg:w-auto lg:flex-row lg:pt-0`}>{links.map(([to,l])=>{const on=to==='/'?pathname==='/':pathname.startsWith(to)
return <li key={to}><Link to={to} onClick={()=>set(false)} aria-current={on?'page':undefined} className="relative flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-navy">
{on&&<motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-gold"/>}<span className="relative">{l}</span>
{on&&to==='/properties'&&<span className="relative grid size-6 place-items-center rounded-full bg-navy text-xs text-white">{properties.length}</span>}</Link></li>})}</ul></nav></header>}
