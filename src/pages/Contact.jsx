import {useSearchParams} from 'react-router-dom'
import {company as c,images} from '../data/company'
import PageHero from '../components/PageHero'
import EnquiryWizard from '../components/EnquiryWizard'
import {usePage,WhatsAppButton} from '../components/ui'
export default function Contact(){usePage('Contact','Contact MJMaison Properties by phone, WhatsApp or enquiry form.')
const [q]=useSearchParams()
return <><PageHero title="Talk to an advisor" text="Tell us your goal, budget and preferred location." image={images.house}/><div className="wrap section grid gap-12 md:grid-cols-2"><div><h2>Reach us directly</h2><p className="my-6"><a className="font-bold" href={'tel:'+c.phone}>{c.phone}</a><br/><a href={c.instagram}>{c.handle} on Instagram</a><br/>{c.email}<br/>{c.address}</p><WhatsAppButton direct>Chat on WhatsApp</WhatsAppButton>
{c.mapEmbed?<iframe title="Office map" src={c.mapEmbed} loading="lazy" className="mt-8 h-72 w-full"/>:<div className="mt-8 grid h-72 place-items-center bg-mist">Google Maps placeholder</div>}</div><div className="border-t-4 border-gold bg-white p-6 shadow-xl rounded-3xl self-start"><EnquiryWizard key={q.get('service')} service={q.get('service')||''}/></div></div></>}
