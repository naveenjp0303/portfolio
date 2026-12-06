'use client'
import {motion} from 'framer-motion'
import {skills} from '@/lib/data'
import Reveal from '@/components/Reveal'
import Tilt from '@/components/Tilt'
import SectionTitle from '@/components/SectionTitle'
export default function Skills(){
return <section id="skills" className="section"><SectionTitle title="The toolkit" sub="From firmware to neural networks."/>
<div className="grid md:grid-cols-2 gap-5">{Object.entries(skills).map(([cat,list],i)=><Reveal key={cat} delay={i*.08}>
<Tilt className="glass p-7 h-full"><h3 className="text-lg font-medium mb-5">{cat}</h3><div className="flex flex-wrap gap-3">
{list.map((s,j)=><motion.span key={s} whileHover={{y:-6,scale:1.06}} animate={{y:[0,-3,0]}} transition={{y:{duration:3+j*.4,repeat:Infinity,ease:'easeInOut'}}}
className="px-4 py-2 rounded-2xl text-sm border border-white/10 bg-white/5 hover:border-violet-400/60 hover:shadow-[0_0_24px_rgba(139,92,246,.35)] cursor-default">{s}</motion.span>)}</div></Tilt></Reveal>)}</div></section>}
