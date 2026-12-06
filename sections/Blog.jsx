import Reveal from '@/components/Reveal'
import SectionTitle from '@/components/SectionTitle'
const posts=['AI','Computer Vision','Robotics','IoT']
const quotes=['Testimonial placeholder: add a line from a mentor or teammate.','Testimonial placeholder: add a line from your internship.','Testimonial placeholder: add a line from a hackathon peer.']
export default function Blog(){
return <section id="blog" className="section"><SectionTitle title="Latest articles" sub="Notes from building."/>
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{posts.map((c,i)=><Reveal key={c} delay={i*.07}><article className="glass glass-hover p-6 h-full">
<span className="badge">{c}</span><h3 className="mt-5 font-medium">Article title coming soon</h3><p className="mt-2 text-sm text-zinc-500">Placeholder card. Link to your post here.</p></article></Reveal>)}</div>
<h3 className="mt-20 mb-6 text-zinc-400">Testimonials</h3>
<div className="grid md:grid-cols-3 gap-5">{quotes.map(q=><Reveal key={q}><blockquote className="glass p-6 text-zinc-400 text-sm h-full">{q}</blockquote></Reveal>)}</div></section>}
