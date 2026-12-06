'use client'
import {useState} from 'react'
import {Mail,Linkedin,Github,Phone,MapPin,Send,Check} from 'lucide-react'
import {profile} from '@/lib/data'
import Reveal from '@/components/Reveal'
import SectionTitle from '@/components/SectionTitle'
export default function Contact(){
const [s,setS]=useState('idle')
const submit=e=>{e.preventDefault();setS('sending');setTimeout(()=>setS('sent'),1000)} // TODO: POST to /api/contact (Resend, Formspree...)
const rows=[[Mail,profile.email,`mailto:${profile.email}`],[Linkedin,'LinkedIn',profile.linkedin],[Github,'GitHub',profile.github],[Phone,profile.phone,`tel:${profile.phone}`],[MapPin,profile.location]]
const f='w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none transition focus:border-violet-400 focus:shadow-[0_0_24px_rgba(139,92,246,.25)]'
return <section id="contact" className="section"><SectionTitle title="Let's build something." sub="Open to internships, research and product collaborations."/>
<Reveal><div className="glass p-6 md:p-10 grid md:grid-cols-2 gap-10">
<ul className="space-y-5">{rows.map(([I,t,h])=><li key={t} className="flex items-center gap-4"><span className="p-2.5 rounded-xl bg-white/5"><I size={18}/></span>
{h?<a href={h} className="hover:text-violet-300 transition">{t}</a>:<span>{t}</span>}</li>)}</ul>
<form onSubmit={submit} className="space-y-4"><input required className={f} placeholder="Name" aria-label="Name"/><input required type="email" className={f} placeholder="Email" aria-label="Email"/>
<textarea required rows={4} className={f} placeholder="Message" aria-label="Message"/>
<button disabled={s!=='idle'} className="btn btn-primary w-full justify-center">{s==='sent'?<><Check size={16}/>Message sent</>:s==='sending'?'Sending…':<><Send size={16}/>Send message</>}</button></form></div></Reveal></section>}
