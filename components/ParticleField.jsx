'use client'
import {useEffect,useRef} from 'react'
export default function ParticleField(){
const ref=useRef()
useEffect(()=>{
const c=ref.current,ctx=c.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),m={x:-999,y:-999}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let w,h,raf,pts=[]
const size=()=>{w=c.clientWidth;h=c.clientHeight;c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)
pts=Array.from({length:Math.min(120,Math.floor(w*h/13000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45}))}
const mv=e=>{const r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top}
const draw=()=>{ctx.clearRect(0,0,w,h)
for(const p of pts){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy)||1
if(d<150){p.x+=dx/d*(1-d/150)*4;p.y+=dy/d*(1-d/150)*4}
p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1}
for(let i=0;i<pts.length;i++){const a=pts[i]
ctx.beginPath();ctx.arc(a.x,a.y,1.7,0,7);ctx.fillStyle='rgba(167,139,250,.9)';ctx.fill()
for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y)
if(d<130){ctx.strokeStyle=`rgba(129,140,248,${.4*(1-d/130)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
const dm=Math.hypot(a.x-m.x,a.y-m.y)
if(dm<190){ctx.strokeStyle=`rgba(56,189,248,${.7*(1-dm/190)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(m.x,m.y);ctx.stroke()}}
if(!reduce)raf=requestAnimationFrame(draw)}
size();draw();addEventListener('resize',size);addEventListener('mousemove',mv)
return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('mousemove',mv)}},[])
return <canvas ref={ref} aria-hidden className="absolute inset-0 w-full h-full"/>}
