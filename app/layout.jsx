import './globals.css'
import {Sora,JetBrains_Mono} from 'next/font/google'
import Loader from '@/components/Loader'
import Background from '@/components/Background'
import ScrollUI from '@/components/ScrollUI'
import Navbar from '@/components/Navbar'
import CommandPalette from '@/components/CommandPalette'
import {profile} from '@/lib/data'
const sora=Sora({subsets:['latin'],variable:'--font-sora'})
const mono=JetBrains_Mono({subsets:['latin'],variable:'--font-mono'})
const title='Naveen JP — AI, Computer Vision & Embedded Systems'
const description='Electrical & Electronics Engineering student building AI, Computer Vision, Robotics and IoT products.'
export const metadata={metadataBase:new URL(profile.url),title:{default:title,template:'%s | Naveen JP'},description,
keywords:['Naveen JP','AI engineer','Computer Vision','IoT','Embedded Systems','Machine Learning','Portfolio'],alternates:{canonical:'/'},
openGraph:{title,description,url:'/',siteName:'Naveen JP',type:'website',images:['/og.png']},
twitter:{card:'summary_large_image',title,description,images:['/og.png']}}
export const viewport={themeColor:'#000000'}
const schema={'@context':'https://schema.org','@type':'Person',name:'Naveen JP',url:profile.url,jobTitle:'Electrical & Electronics Engineering Student',
alumniOf:'REVA University',knowsAbout:['Machine Learning','Computer Vision','IoT','Embedded Systems'],sameAs:[profile.github,profile.linkedin]}
export default function RootLayout({children}){
return <html lang="en"><body className={`${sora.variable} ${mono.variable} font-sans`}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
<Loader/><Background/><ScrollUI/><Navbar/><CommandPalette/><main id="top">{children}</main></body></html>}
