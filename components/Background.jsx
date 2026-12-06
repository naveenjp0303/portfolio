'use client'
import {useEffect} from 'react'
import {motion,useMotionValue,useSpring} from 'framer-motion'
export default function Background(){
const x=useMotionValue(-500),y=useMotionValue(-500),gx=useSpring(x,{damping:30,stiffness:150}),gy=useSpring(y,{damping:30,stiffness:150}),dx=useSpring(x,{damping:40,stiffness:600}),dy=useSpring(y,{damping:40,stiffness:600})
useEffect(()=>{const m=e=>{x.set(e.clientX);y.set(e.clientY)};addEventListener('mousemove',m);return()=>removeEventListener('mousemove',m)},[x,y])
return <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
<div className="grid-bg absolute inset-0"/>
<div className="blob w-[520px] h-[520px] bg-violet-600 -top-40 -left-32"/>
<div className="blob w-[460px] h-[460px] bg-sky-500 top-1/3 -right-40" style={{animationDelay:'-6s'}}/>
<div className="blob w-[420px] h-[420px] bg-indigo-600 bottom-0 left-1/3" style={{animationDelay:'-12s'}}/>
<motion.div className="hidden md:block absolute w-[420px] h-[420px] -ml-[210px] -mt-[210px] rounded-full bg-violet-500/15 blur-3xl" style={{x:gx,y:gy}}/>
<motion.div className="hidden md:block absolute w-2.5 h-2.5 -ml-1 -mt-1 rounded-full bg-white mix-blend-difference" style={{x:dx,y:dy}}/></div>}
