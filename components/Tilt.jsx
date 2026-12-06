'use client'
import {useRef} from 'react'
export default function Tilt({children,className=''}){
const ref=useRef()
const move=e=>{const el=ref.current,r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
el.style.transform=`perspective(900px) rotateY(${(x/r.width-.5)*9}deg) rotateX(${-(y/r.height-.5)*9}deg)`
el.style.setProperty('--mx',x+'px');el.style.setProperty('--my',y+'px')}
return <div ref={ref} onMouseMove={move} onMouseLeave={()=>{ref.current.style.transform=''}} className={`tilt ${className}`}>{children}</div>}
