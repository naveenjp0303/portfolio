'use client'
import {useEffect,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
export default function Loader(){
const [on,setOn]=useState(true);useEffect(()=>{const t=setTimeout(()=>setOn(false),1500);return()=>clearTimeout(t)},[])
return <AnimatePresence>{on&&<motion.div exit={{opacity:0,filter:'blur(12px)'}} transition={{duration:.6}} className="fixed inset-0 z-[100] grid place-items-center bg-black">
<div className="text-center"><motion.p initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="grad-text text-3xl font-semibold tracking-tight">Naveen JP</motion.p>
<div className="mt-5 h-px w-40 bg-white/10 overflow-hidden"><motion.div className="h-full bg-gradient-to-r from-violet-500 to-sky-400" initial={{width:0}} animate={{width:'100%'}} transition={{duration:1.3}}/></div></div></motion.div>}</AnimatePresence>}
