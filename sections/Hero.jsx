'use client'
import {motion} from 'framer-motion'
import {ArrowDown,Download,Mail} from 'lucide-react'
import Magnetic from '@/components/Magnetic'
import ParticleField from '@/components/ParticleField'
import Terminal from '@/components/Terminal'
const a='Building Intelligent Systems that Bridge'.split(' '),b='AI and the Physical World.'.split(' ')
const W=({w,i,g})=><motion.span initial={{opacity:0,y:40,filter:'blur(12px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{delay:1.4+i*.07,duration:.8,ease:[.22,1,.36,1]}} className={`inline-block mr-[.25em] ${g?'grad-text':''}`}>{w}</motion.span>
export default function Hero(){
return <section className="relative overflow-hidden min-h-screen">
<div className="absolute inset-0 [mask-image:linear-gradient(#000_65%,transparent)]"><ParticleField/></div>
<div className="section relative grid lg:grid-cols-[1.2fr_1fr] items-center gap-12 min-h-screen pt-36">
<div><motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.3}} className="badge inline-flex items-center gap-2 mb-7 !text-sm !px-4 !py-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"/>10+ hackathons · AI × hardware</motion.p>
<h1 className="text-5xl md:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.05]">{a.map((w,i)=><W key={i} w={w} i={i}/>)}<br/>{b.map((w,i)=><W key={w} w={w} i={a.length+i} g/>)}</h1>
<motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:2.3}} className="mt-7 text-lg text-zinc-400 max-w-xl">Electrical & Electronics Engineering student building AI, Computer Vision, Robotics and IoT products.</motion.p>
<motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:2.5}} className="mt-9 flex flex-wrap gap-3">
<Magnetic><a href="#projects" className="btn btn-primary"><ArrowDown size={16}/>View Projects</a></Magnetic>
<Magnetic><a href="/resume.pdf" download className="btn btn-ghost"><Download size={16}/>Download Resume</a></Magnetic>
<Magnetic><a href="#contact" className="btn btn-ghost"><Mail size={16}/>Let's Connect</a></Magnetic></motion.div></div>
<motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{delay:2.2,duration:.9}}><Terminal/></motion.div></div></section>}
