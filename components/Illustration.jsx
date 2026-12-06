'use client'
import {motion} from 'framer-motion'
export default function Illustration(){
const pins=[150,180,210,240]
return <motion.div animate={{y:[0,-14,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}} className="w-full max-w-md mx-auto">
<svg viewBox="0 0 400 400" role="img" aria-label="AI chip connected to robotics and sensor nodes">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a78bfa"/><stop offset="1" stopColor="#38bdf8"/></linearGradient></defs>
<circle cx="200" cy="200" r="170" fill="none" stroke="#fff" strokeOpacity=".08" strokeDasharray="4 8"/>
<circle cx="200" cy="200" r="125" fill="none" stroke="#fff" strokeOpacity=".1"/>
{pins.map(p=><g key={p} stroke="url(#g)" strokeWidth="2" opacity=".7"><line x1={p} y1="130" x2={p} y2="146"/><line x1={p} y1="254" x2={p} y2="270"/><line x1="130" y1={p} x2="146" y2={p}/><line x1="254" y1={p} x2="270" y2={p}/></g>)}
<rect x="146" y="146" width="108" height="108" rx="22" fill="#0a0a14" stroke="url(#g)" strokeWidth="2.5"/>
<text x="200" y="214" textAnchor="middle" fontSize="40" fontWeight="600" fill="url(#g)">AI</text>
<g className="spin-slow"><circle cx="200" cy="30" r="9" fill="#a78bfa"/><circle cx="325" cy="200" r="7" fill="#38bdf8"/><circle cx="75" cy="200" r="7" fill="#818cf8"/><circle cx="200" cy="370" r="9" fill="#38bdf8"/>
<path d="M75 200 L60 180 M75 200 L60 220" stroke="#818cf8" strokeWidth="2"/></g></svg></motion.div>}
