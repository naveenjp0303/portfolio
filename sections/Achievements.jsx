import {Trophy,Zap,Award,Cloud,Terminal} from 'lucide-react'
import {achievements} from '@/lib/data'
import Reveal from '@/components/Reveal'
import SectionTitle from '@/components/SectionTitle'
const icons={Trophy,Zap,Award,Cloud,Terminal}
export default function Achievements(){
return <section id="achievements" className="section"><SectionTitle title="Achievements & certifications"/>
<div className="grid grid-cols-2 md:grid-cols-5 gap-4">{achievements.map(([t,ic],i)=>{const I=icons[ic];return <Reveal key={t} delay={i*.07}>
<div className="glass glass-hover p-6 text-center h-full"><I className="mx-auto text-violet-300" size={26}/><p className="mt-4 text-sm">{t}</p></div></Reveal>})}</div></section>}
