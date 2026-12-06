'use client'
import {useRef} from 'react'
import {useCountUp} from '@/hooks/useCountUp'
import {stats} from '@/lib/data'
import Reveal from '@/components/Reveal'
import Tilt from '@/components/Tilt'
import SectionTitle from '@/components/SectionTitle'
function Num({to,suffix='',d=0,cls}){const r=useRef(),v=useCountUp(to,r,d);return <span ref={r} className={cls}>{v}{suffix}</span>}
export default function About(){
return <section id="about" className="section"><SectionTitle title="Engineer by training. Builder by habit." sub="Real-world automation, powered by intelligence."/>
<div className="grid md:grid-cols-4 gap-5">
<Reveal className="md:col-span-2 md:row-span-2"><Tilt className="glass p-8 h-full min-h-[22rem] flex flex-col justify-between">
<div><Num to={10} suffix="+" cls="grad-text text-8xl md:text-9xl font-semibold leading-none"/><p className="mt-4 text-2xl font-medium">hackathons shipped.</p></div>
<p className="mt-8 text-zinc-400 leading-relaxed">Over ten hackathons taught me to learn fast, split the work, and demo something real before the clock runs out. That habit drives every project I take on.</p></Tilt></Reveal>
<Reveal delay={.1} className="md:col-span-2"><Tilt className="glass p-7 h-full"><h3 className="text-lg font-medium">Where hardware meets AI</h3>
<p className="mt-3 text-zinc-400 leading-relaxed">Electrical engineering gave me embedded systems, ESP32, BLE and MQTT. Machine learning and computer vision, with MediaPipe and OpenCV, give those devices something to understand.</p></Tilt></Reveal>
<Reveal delay={.15} className="md:col-span-2"><Tilt className="glass p-7 h-full"><h3 className="text-lg font-medium">Products, end to end</h3>
<p className="mt-3 text-zinc-400 leading-relaxed">I like owning the whole loop: sensor, firmware, cloud, model, dashboard. An idea only counts once someone can use it.</p></Tilt></Reveal>
{stats.map((s,i)=><Reveal key={s.label} delay={i*.07}><Tilt className="glass p-6 text-center"><Num to={s.value} suffix={s.suffix} d={s.decimals||0} cls="grad-text text-4xl font-semibold"/><p className="mt-1 text-sm text-zinc-400">{s.label}</p></Tilt></Reveal>)}</div></section>}
