import Reveal from './Reveal'
export default function Timeline({items}){
return <div className="relative border-l border-white/10 ml-3 space-y-8">{items.map(i=>
<Reveal key={i.title} className="pl-8 relative">
<span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-violet-400 to-sky-400 shadow-[0_0_16px_#8b5cf6]"/>
<div className="glass glass-hover p-6"><p className="text-sm text-zinc-500">{i.time}</p><h3 className="text-xl font-medium mt-1">{i.title}</h3>
<p className="text-zinc-400">{i.org}</p><div className="flex flex-wrap gap-2 mt-4">{i.tags.map(t=><span key={t} className="badge">{t}</span>)}</div></div></Reveal>)}</div>}
