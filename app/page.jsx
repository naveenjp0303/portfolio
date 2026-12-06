import dynamic from 'next/dynamic'
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Skills from '@/sections/Skills'
import Projects from '@/sections/Projects'
import Experience from '@/sections/Experience'
import Achievements from '@/sections/Achievements'
import Marquee from '@/components/Marquee'
import Footer from '@/sections/Footer'
const GitHub=dynamic(()=>import('@/sections/GitHub'))
const Blog=dynamic(()=>import('@/sections/Blog'))
const Contact=dynamic(()=>import('@/sections/Contact'))
export default function Page(){return <><Hero/><Marquee/><About/><Skills/><Projects/><Experience/><Achievements/><GitHub/><Blog/><Contact/><Footer/></>}
