import {skills} from '@/lib/data'
export default function Marquee(){
const items=Object.values(skills).flat()
return <div aria-hidden className="relative overflow-hidden py-6 border-y border-white/10 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
<div className="marquee">{[...items,...items].map((s,i)=><span key={i} className="mx-6 text-2xl font-medium text-zinc-600 hover:text-white transition whitespace-nowrap">{s}<span className="ml-12 text-violet-500/60">✦</span></span>)}</div></div>}
