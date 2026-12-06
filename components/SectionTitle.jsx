import Reveal from './Reveal'
export default function SectionTitle({title,sub}){
return <Reveal className="mb-14 max-w-2xl"><h2 className="text-5xl md:text-6xl font-semibold tracking-tight">{title}</h2>{sub&&<p className="mt-4 text-zinc-400 text-lg">{sub}</p>}</Reveal>}
