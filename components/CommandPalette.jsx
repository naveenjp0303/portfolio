'use client'
import {useEffect,useMemo,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {Search} from 'lucide-react'
import {nav,profile} from '@/lib/data'
import {toggleTheme} from '@/lib/theme'
export default function CommandPalette(){
const [open,setOpen]=useState(false),[q,setQ]=useState(''),[i,setI]=useState(0)
const items=useMemo(()=>[...nav.map(([l,h])=>({l:`Go to ${l}`,run:()=>{location.hash=h}})),
{l:'Download resume',run:()=>window.open('/resume.pdf')},{l:'Email me',run:()=>{location.href=`mailto:${profile.email}`}},
{l:'Open GitHub',run:()=>window.open(profile.github)},{l:'Toggle theme (T)',run:toggleTheme}],[])
const list=items.filter(x=>x.l.toLowerCase().includes(q.toLowerCase()))
useEffect(()=>{const k=e=>{const typing=/INPUT|TEXTAREA/.test(document.activeElement?.tagName)
if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(o=>!o)}
else if(e.key==='Escape')setOpen(false)
else if(e.key.toLowerCase()==='t'&&!typing&&!e.ctrlKey&&!e.metaKey)toggleTheme()}
addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[])
const go=x=>{setOpen(false);setQ('');setI(0);x?.run()}
return <AnimatePresence>{open&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[95] bg-black/60 backdrop-blur-sm grid place-items-start pt-[18vh] px-4" onClick={()=>setOpen(false)}>
<motion.div initial={{scale:.96,y:-10}} animate={{scale:1,y:0}} exit={{scale:.96}} onClick={e=>e.stopPropagation()} role="dialog" aria-label="Command palette" className="glass mx-auto w-full max-w-lg overflow-hidden !bg-zinc-950/90">
<div className="flex items-center gap-3 px-4 border-b border-white/10"><Search size={16} className="text-zinc-500"/>
<input autoFocus value={q} onChange={e=>{setQ(e.target.value);setI(0)}} placeholder="Type a command…" className="w-full bg-transparent py-4 outline-none"
onKeyDown={e=>{if(e.key==='ArrowDown')setI(Math.min(i+1,list.length-1));if(e.key==='ArrowUp')setI(Math.max(i-1,0));if(e.key==='Enter')go(list[i])}}/></div>
<ul className="p-2 max-h-72 overflow-auto">{list.map((x,n)=><li key={x.l}><button onClick={()=>go(x)} onMouseEnter={()=>setI(n)} className={`w-full text-left px-3 py-2.5 rounded-xl text-sm ${n===i?'bg-white/10':'text-zinc-400'}`}>{x.l}</button></li>)}
{!list.length&&<li className="px-3 py-6 text-center text-sm text-zinc-500">No matching command</li>}</ul></motion.div></motion.div>}</AnimatePresence>}
