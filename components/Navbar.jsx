'use client'
import {Command,Moon} from 'lucide-react'
import {nav} from '@/lib/data'
import {toggleTheme} from '@/lib/theme'
export default function Navbar(){
return <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4"><nav aria-label="Main" className="glass !rounded-full flex items-center gap-1 px-3 py-2 text-sm">
<a href="#top" className="px-3 font-semibold">NJ</a>
{nav.map(([l,h])=><a key={h} href={h} className="hidden md:block px-3 py-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition">{l}</a>)}
<button aria-label="Open command palette" onClick={()=>dispatchEvent(new KeyboardEvent('keydown',{key:'k',ctrlKey:true}))} className="flex items-center gap-1 px-3 py-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10"><Command size={14}/>K</button>
<button aria-label="Toggle theme" onClick={toggleTheme} className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10"><Moon size={14}/></button></nav></header>}
