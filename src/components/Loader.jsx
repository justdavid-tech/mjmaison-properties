/*
From Uiverse.io by SchawnnahJ - https://uiverse.io/SchawnnahJ/tough-baboon-87
MIT License, Copyright (c) SchawnnahJ
*/
import {useEffect} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion'

const LOADER_DURATION=5000

export default function Loader({show,onComplete,duration=LOADER_DURATION}){
const reduce=useReducedMotion()

useEffect(()=>{
if(!show)return
const prevOverflow=document.body.style.overflow
document.body.style.overflow='hidden'

const timer=window.setTimeout(()=>{
onComplete?.()
},duration)

return()=>{
window.clearTimeout(timer)
document.body.style.overflow=prevOverflow
}
},[show,duration,onComplete])

return <AnimatePresence>
{show&&<motion.div
key="mjmaison-loader"
role="status"
aria-live="polite"
aria-label="Loading MJMaison Properties"
initial={{opacity:1}}
exit={{opacity:0}}
transition={{duration:reduce?0.2:0.55,ease:'easeInOut'}}
className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy px-6 text-ivory"
>
<div className="flex w-full max-w-xs flex-col items-center text-center">
<div className="mb-8 flex size-24 items-center justify-center text-2xl">
<div className="mjmaison-loader" aria-hidden="true"/>
</div>

<motion.p
initial={reduce?false:{opacity:0,y:10}}
animate={{opacity:1,y:0}}
transition={{duration:0.6,delay:reduce?0:0.2}}
className="font-serif text-3xl tracking-wide text-ivory"
>
MJMaison Properties
</motion.p>

<motion.p
initial={reduce?false:{opacity:0,y:8}}
animate={{opacity:1,y:0}}
transition={{duration:0.6,delay:reduce?0:0.35}}
className="mt-2 text-xs tracking-[0.2em] text-ivory/70 uppercase"
>
Verified Property Advisory
</motion.p>
</div>
</motion.div>}
</AnimatePresence>
}
