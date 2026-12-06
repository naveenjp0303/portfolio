'use client'
import {useMemo,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {Github,ExternalLink,Search,ChevronDown} from 'lucide-react'
import {projects} from '@/lib/data'
import Tilt from '@/components/Tilt'
import SectionTitle from '@/components/SectionTitle'
const tags=['All','AI','IoT','Data','Embedded']
export default function Projects(){
const [tag,setTag]=useState('All'),[q,setQ]=useState(''),[open,setOpen]=useState(null)
const list=useMemo(()=>projects.filter(p=>(tag==='All'||p.tags.includes(tag))&&(p.title+p.blurb+p.stack.join(' ')).toLowerCase().includes(q.toLowerCase())),[tag,q])
return <section id="projects" className="section"><SectionTitle title="Featured projects" sub="Hardware, models and dashboards, shipped end to end."/>
<div className="flex flex-wrap items-center gap-3 mb-8">
<div className="flex gap-2 flex-wrap">{tags.map(t=><button key={t} onClick={()=>setTag(t)} aria-pressed={tag===t} className={`px-4 py-1.5 rounded-full text-sm border transition ${tag===t?'bg-white text-black border-white':'border-white/15 text-zinc-400 hover:text-white'}`}>{t}</button>)}</div>
<label className="glass !rounded-full flex items-center gap-2 px-4 py-2 ml-auto"><Search size={14} className="text-zinc-500"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search projects" aria-label="Search projects" className="bg-transparent outline-none text-sm w-40"/></label></div>
<div className="grid md:grid-cols-2 gap-6"><AnimatePresence mode="popLayout">{list.map(p=>
<motion.article layout key={p.id} initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.95}} className=""><Tilt className="glass p-5 flex flex-col h-full">
<div className={`relative h-44 rounded-2xl bg-gradient-to-br ${p.hue} border border-white/10 grid place-items-center overflow-hidden`}>
<div className="grid-bg absolute inset-0 opacity-60"/><span className="relative text-7xl font-semibold text-white/15 select-none">{p.title.slice(0,2)}</span><span className="absolute bottom-3 left-4 text-xs text-white/50">Add screenshot</span></div>
<div className="mt-5 flex items-start justify-between gap-3"><h3 className="text-xl font-medium">{p.title}</h3><span className="text-xs text-zinc-500 shrink-0 mt-1.5">{p.time}</span></div>
<p className="mt-2 text-zinc-400">{p.blurb}</p>
<div className="flex flex-wrap gap-2 mt-4">{p.stack.map(s=><span key={s} className="badge">{s}</span>)}</div>
<AnimatePresence initial={false}>{open===p.id&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden">
<div className="pt-5 text-sm"><p className="font-medium">Features</p><ul className="mt-2 space-y-1 text-zinc-400 list-disc pl-5">{p.features.map(f=><li key={f}>{f}</li>)}</ul>
<p className="font-medium mt-4">Challenge</p><p className="mt-1 text-zinc-400">{p.challenge}</p></div></motion.div>}</AnimatePresence>
<div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2 mt-auto">
<a href="#" className="btn btn-ghost !py-2 !text-sm"><Github size={14}/>GitHub</a><a href="#" className="btn btn-ghost !py-2 !text-sm"><ExternalLink size={14}/>Live Demo</a>
<button onClick={()=>setOpen(open===p.id?null:p.id)} aria-expanded={open===p.id} className="btn btn-primary !py-2 !text-sm ml-auto">Learn More<ChevronDown size={14} className={`transition ${open===p.id?'rotate-180':''}`}/></button></div></Tilt></motion.article>)}</AnimatePresence></div>
{!list.length&&<p className="text-center text-zinc-500 py-16">No projects match. Try another filter or search term.</p>}</section>}
