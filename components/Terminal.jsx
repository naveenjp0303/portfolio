'use client'
import {useEffect,useRef,useState} from 'react'
import {profile,projects,skills,experience} from '@/lib/data'
const C={
help:()=>['about  projects  skills  hackathons','experience  contact  resume  clear','try: sudo hire naveen'],
about:()=>['Naveen JP: EEE undergrad building AI + hardware.','Computer Vision · ML · IoT · Embedded Systems.'],
projects:()=>projects.map(p=>`▸ ${p.title}: ${p.blurb}`),
skills:()=>Object.entries(skills).map(([k,v])=>`${k}: ${v.join(', ')}`),
hackathons:()=>['10+ hackathons and counting.','Smart India Hackathon + many technical builds.','Ships fast under pressure.'],
experience:()=>experience.map(e=>`${e.title} @ ${e.org.split(' (')[0]} (${e.time})`),
contact:()=>[profile.email,profile.linkedin,profile.github],
resume:()=>{window.open('/resume.pdf');return ['Opening resume.pdf…']},
'sudo hire naveen':()=>['[sudo] permission granted ✔','Offer letter drafted. Say hi: '+profile.email]}
export default function Terminal(){
const [lines,setLines]=useState([{o:1,s:'naveen-os v1.0 ready. Type a command or tap one below.'}]),[v,setV]=useState(''),box=useRef()
const run=cmd=>{const k=cmd.trim().toLowerCase();if(!k)return
if(k==='clear')return setLines([])
const out=C[k]?C[k]():[`command not found: ${k}. Try "help".`]
setLines(l=>[...l,{s:k},...out.map(s=>({o:1,s}))])}
useEffect(()=>{box.current.scrollTop=box.current.scrollHeight},[lines])
return <div className="glass overflow-hidden font-mono text-[13px] w-full shadow-[0_0_80px_rgba(99,102,241,.2)]">
<div className="flex items-center gap-2 px-4 py-3 border-b border-white/10"><span className="h-3 w-3 rounded-full bg-red-400/80"/><span className="h-3 w-3 rounded-full bg-yellow-400/80"/><span className="h-3 w-3 rounded-full bg-green-400/80"/><span className="ml-3 text-zinc-500">naveen@portfolio ~ </span></div>
<div ref={box} className="h-64 overflow-auto p-4 space-y-1.5">{lines.map((l,i)=>l.o?<p key={i} className="text-zinc-300 whitespace-pre-wrap">{l.s}</p>:<p key={i}><span className="text-violet-400">❯</span> {l.s}</p>)}</div>
<div className="flex flex-wrap gap-2 px-4 pb-3">{['help','projects','skills','hackathons','contact'].map(c=><button key={c} onClick={()=>run(c)} className="badge hover:bg-violet-500/25 transition">{c}</button>)}</div>
<form onSubmit={e=>{e.preventDefault();run(v);setV('')}} className="flex items-center gap-2 px-4 py-3 border-t border-white/10"><span className="text-violet-400">❯</span>
<input value={v} onChange={e=>setV(e.target.value)} aria-label="Terminal command" placeholder="type a command…" className="w-full bg-transparent outline-none placeholder:text-zinc-600"/></form></div>}
