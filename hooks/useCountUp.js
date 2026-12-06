'use client'
import {useEffect,useState} from 'react'
import {useInView} from 'framer-motion'
export function useCountUp(to,ref,decimals=0,ms=1400){
const inView=useInView(ref,{once:true}),[v,setV]=useState(0)
useEffect(()=>{if(!inView)return;let s;const f=t=>{s??=t;const p=Math.min((t-s)/ms,1);setV(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},[inView,to,ms])
return v.toFixed(decimals)}
