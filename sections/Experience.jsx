import {experience,education} from '@/lib/data'
import Timeline from '@/components/Timeline'
import SectionTitle from '@/components/SectionTitle'
export default function Experience(){
return <section id="experience" className="section"><SectionTitle title="Experience & education"/>
<div className="grid md:grid-cols-2 gap-12"><div><h3 className="mb-6 text-zinc-400">Experience</h3><Timeline items={experience}/></div>
<div><h3 className="mb-6 text-zinc-400">Education</h3><Timeline items={education}/></div></div></section>}
