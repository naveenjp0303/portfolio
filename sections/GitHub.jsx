'use client'
import {Github} from 'lucide-react'
import {profile} from '@/lib/data'
import SectionTitle from '@/components/SectionTitle'
// PLACEHOLDER data. To go live, fetch contributions (e.g. GitHub GraphQL API via a /api/github route) and replace `cells`.
const cells=Array.from({length:52*7},(_,i)=>{const v=Math.abs(Math.sin(i*12.9898)*43758.5453)%1;return v>.78?3:v>.6?2:v>.4?1:0})
const shade=['bg-white/5','bg-violet-900/70','bg-violet-600/80','bg-sky-400']
export default function GitHub(){
return <section id="github" className="section"><SectionTitle title="GitHub activity" sub="Sample data until the GitHub API is connected."/>
<div className="glass p-6 md:p-8"><div className="overflow-x-auto pb-2"><div className="grid grid-flow-col grid-rows-7 gap-1 w-max" role="img" aria-label="Contribution graph placeholder">
{cells.map((c,i)=><span key={i} className={`h-3 w-3 rounded-[3px] ${shade[c]}`}/>)}</div></div>
<div className="mt-6 flex flex-wrap items-center justify-between gap-4"><p className="text-sm text-zinc-400">@{profile.githubUser} · commits, repos and streak go here</p>
<a href={profile.github} className="btn btn-ghost"><Github size={16}/>Open GitHub</a></div></div></section>}
