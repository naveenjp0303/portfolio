import {Github,Linkedin,Mail} from 'lucide-react'
import {profile} from '@/lib/data'
export default function Footer(){
return <footer className="border-t border-white/10 py-10 text-center text-sm text-zinc-500"><div className="flex justify-center gap-5 mb-4 text-zinc-400">
<a aria-label="GitHub" href={profile.github} className="hover:text-white"><Github size={18}/></a><a aria-label="LinkedIn" href={profile.linkedin} className="hover:text-white"><Linkedin size={18}/></a>
<a aria-label="Email" href={`mailto:${profile.email}`} className="hover:text-white"><Mail size={18}/></a></div>
<p>Made with ❤️ using Next.js and Tailwind.</p></footer>}
