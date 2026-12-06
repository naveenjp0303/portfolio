'use client'
import {useEffect,useState} from 'react'
export default function Typing({words}){
const [w,setW]=useState(0),[n,setN]=useState(0),[del,setDel]=useState(false)
useEffect(()=>{const full=words[w];const t=setTimeout(()=>{
if(!del&&n===full.length)return setDel(true)
if(del&&n===0){setDel(false);return setW((w+1)%words.length)}
setN(n+(del?-1:1))},!del&&n===full.length?1400:del?35:70);return()=>clearTimeout(t)},[n,del,w,words])
return <span className="grad-text">{words[w].slice(0,n)}<span className="animate-pulse">|</span></span>}
