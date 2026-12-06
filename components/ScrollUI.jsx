'use client'
import {useEffect,useState} from 'react'
import {motion,useScroll,useSpring} from 'framer-motion'
import {ArrowUp} from 'lucide-react'
export default function ScrollUI(){
const {scrollYProgress}=useScroll(),sx=useSpring(scrollYProgress,{stiffness:120,damping:25}),[show,setShow]=useState(false)
useEffect(()=>{const f=()=>setShow(scrollY>600);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
return <><motion.div style={{scaleX:sx}} className="fixed top-0 inset-x-0 h-0.5 origin-left z-[90] bg-gradient-to-r from-violet-500 to-sky-400"/>
<button aria-label="Back to top" onClick={()=>scrollTo({top:0})} className={`fixed bottom-6 right-6 z-50 glass !rounded-full p-3 hover:scale-110 ${show?'opacity-100':'opacity-0 pointer-events-none'}`}><ArrowUp size={18}/></button></>}
