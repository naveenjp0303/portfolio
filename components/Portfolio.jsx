'use client'
import {useEffect,useState} from 'react'
import {projects,skills} from '@/lib/portfolio'

const filters = ['All','AI / Vision','Hardware / IoT','Data / Analytics']
const number = n=>String(n).padStart(2,'0')
function Art({id}) {
  const isBoard = ['pulse','sprout','transformer','irrigation'].includes(id)
  const isBars = ['energy','motor','seismic'].includes(id)
  return <svg viewBox="0 0 400 220" aria-hidden="true" focusable="false" className="project-svg">
    <g opacity=".3" fill="none"><circle cx="200" cy="110" r="81"/><circle cx="200" cy="110" r="99"/><path d="M20 110h360M200 8v204M48 45V24h21m262 0h21v21m0 130v21h-21m-262 0H48v-21"/></g>
    {id==='aura' ? <g className="art-lift" strokeWidth="2.4"><path fill="#211a3b" d="M199 178 172 148 145 117 154 108 176 122 161 74 172 69 188 109 187 49 201 47 208 104 221 57 234 60 228 116 245 88 256 94 242 146 225 179Z"/><path fill="none" opacity=".65" d="m201 47 4 77 20 55m-53-110 25 68-25 11m62-88-16 77 24 9m-88-38 43 29 21 0m27-49-18 48"/>{[[201,47],[172,69],[234,60],[256,94],[154,108],[197,137],[218,137],[225,179]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="4" fill="currentColor"/>)}</g>
    : isBoard ? <g className="art-lift" fill="none" strokeWidth="2"><rect x="125" y="38" width="150" height="144" rx="10" fill="#122a2d"/><rect x="179" y="86" width="42" height="48" rx="3"/><path d="M140 61h26l12 24m-38 2h24l14 13m-38 13h38m-38 25h24l14-13m-38 40h23l16-31m81-73h-25l-14 25m39 3h-24l-15 12m39 12h-39m39 25h-24l-15-13m39 38h-24l-15-29M193 110h14m-7-7v14"/>{[62,88,113,138,163].map(y=><g key={y}><circle cx="140" cy={y} r="3"/><circle cx="260" cy={y} r="3"/></g>)}</g>
    : isBars ? <g className="art-lift" strokeWidth="2"><path fill="none" d="M113 169h177m-177 0V54"/>{[24,42,36,69,61,96,110].map((h,i)=><rect key={i} x={127+i*22} y={166-h} width="13" height={h} rx="2" fill="currentColor" opacity={0.3+i*.09}/>)}<path className="signal" fill="none" d="m118 141 29-30 23 10 27-39 21 11 26-21 30-27"/></g>
    : <g className="art-lift" fill="none" strokeWidth="2.4"><rect x="106" y="65" width="188" height="88" rx="22" fill="#321d2b"/><path className="signal" d="M122 111h18l6-10 8 20 10-35 9 47 8-23 11-16 9 34 11-51 11 57 7-26 9-9 10 20 8-15h21"/><path d="m137 153-7 18 25-18"/></g>}
  </svg>
}

function HeroArt(){
  return <div className="hero-art" aria-hidden="true">
    <div className="art-meta"><span>FIG. 01 / SIGNAL STUDY</span><span>12.97° N</span></div>
    <svg viewBox="0 0 650 650" focusable="false">
      <defs>
        <linearGradient id="sun-ink" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#f4d4a8"/><stop offset=".56" stopColor="#ff9d78"/><stop offset="1" stopColor="#f56d61"/></linearGradient>
        <linearGradient id="ridge-ink" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#654456"/><stop offset="1" stopColor="#241c32"/></linearGradient>
        <pattern id="screen" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#fbdab8" opacity=".5"/></pattern>
        <clipPath id="sun-mask"><circle cx="324" cy="302" r="161"/></clipPath>
      </defs>
      <g className="sky-lines" stroke="#f3b192" fill="none" opacity=".32">
        <path d="M16 308 650 186M0 328l650-81M0 265l650-136M9 376l640-52M26 226 625 78M6 443l637-33M54 167 602 49"/><circle cx="324" cy="302" r="190" strokeDasharray="2 9"/><circle cx="324" cy="302" r="212" strokeDasharray="110 25 10 20"/><circle cx="324" cy="302" r="230" strokeDasharray="45 112" opacity=".46"/>
      </g>
      <g className="sun-disc"><circle cx="324" cy="302" r="161" fill="url(#sun-ink)"/><g clipPath="url(#sun-mask)"><path fill="url(#screen)" d="M140 304h361v169H140z"/><path stroke="#653c4f" opacity=".34" strokeWidth="2" d="M143 348h368m-368 12h368m-368 14h368m-368 17h368m-368 19h368m-368 19h368"/></g></g>
      <g className="ridge-back"><path d="m0 405 45-17 36 7 39-33 18 15 50-48 16 14 33-23 31 25 33-15 52 45 26-12 33 18 41-40 13 8 49-43 45 54 16-5 74 37v173H0Z" fill="url(#ridge-ink)"/><path d="m120 362 18 15 50-48 16 14 33-23 31 25 33-15 52 45m100-36 13 8 49-43 45 54" stroke="#f7b19b" opacity=".67" fill="none"/><path d="m172 349 16-20 16 14 10-8-13 29-12-17-12 12Zm297-11 46-34 27 35-25-13-9 8-9-5-17 21Zm-183 1 15-9 27 23-22-9-10 7Z" fill="#edb29d" opacity=".65"/></g>
      <g className="ridge-front"><path fill="#1a1829" d="m0 472 89-43 68 19 37-24 38 7 64-41 27 14 23-6 45 27 22-6 46 29 69-37 44 17 78-12v198H0Z"/><path fill="#121420" d="m0 535 48-15 54 2 70-28 68 12 55-16 22 7 38-21 41 23 66-19 51 14 69-18 68 26v148H0Z"/></g>
      <g fill="none" stroke="#f5a286" strokeWidth="1.25" opacity=".77"><path d="M0 500h135l30-30h107l52-52h47l32-32h98l36-36h113"/><path d="M0 520h140l51-34h79l35-30h81l26-26h57l20-21h161" opacity=".4"/><circle cx="165" cy="470" r="4" fill="#f1ac8f"/><circle cx="403" cy="386" r="4" fill="#f1ac8f"/><circle cx="537" cy="350" r="4" fill="#f1ac8f"/></g>
      <path className="trace" d="M0 500h135l30-30h107l52-52h47l32-32h98l36-36h113" fill="none" stroke="#fff0cb" strokeWidth="2"/>
      <g fill="#f7c2a6"><path d="M490 113h32m-16-16v32M113 258h16m-8-8v16" stroke="#f7c2a6"/><circle cx="545" cy="233" r="2"/><circle cx="98" cy="193" r="2"/><circle cx="440" cy="94" r="2"/></g>
    </svg>
    <div className="frame-caption"><span>地平線</span><span>HORIZON / ENGINEERING PORTFOLIO</span></div>
  </div>
}
export default function Portfolio(){
  const [filter,setFilter]=useState('All')
  const [paused,setPaused]=useState(false)
  const selected=projects.filter(p=>filter==='All'||p.area===filter)
  useEffect(()=>{
    const html=document.documentElement
    let frame=0
    const draw=()=>{frame=0;const total=html.scrollHeight-window.innerHeight;html.style.setProperty('--read',total>0?Math.min(1,Math.max(0,window.scrollY/total)):0)}
    const update=()=>{if(!frame)frame=requestAnimationFrame(draw)}
    window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);draw()
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
  },[])
  return <div className={paused?'site paused':'site'} id="top">
    <a className="skip" href="#main">Skip to content</a>
    <header className="topbar"><div className="top-inner">
      <a href="#top" className="mark"><span aria-hidden="true">N<span>↗</span></span><strong>NAVEEN JP</strong></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <button className="motion-button" type="button" aria-label={paused?'Resume animations':'Pause animations'} onClick={()=>setPaused(!paused)}><span aria-hidden="true">{paused?'▷':'Ⅱ'}</span><span className="motion-label">{paused?'Motion off':'Motion on'}</span></button>
    </div><div className="progress" aria-hidden="true"/></header>
    <main id="main">
      <section className="hero wrap" aria-labelledby="intro">
        <HeroArt/>
        <div className="hero-copy">
          <p className="eyebrow"><i/> BENGALURU, INDIA <b>/</b> ENGINEERING PORTFOLIO</p>
          <h1 id="intro">Naveen<br/><em>JP<span>.</span></em></h1>
          <p className="hero-deck">I build at the intersection of <strong>AI, hardware and data.</strong></p>
          <p className="hero-sub">From tracking a hand on a Raspberry Pi to reading sensor signals and designing the board that collects them.</p>
          <div className="actions"><a className="primary" href="#work">Explore projects <span aria-hidden="true">↘</span></a><a className="line-link" href="/resume.pdf">Résumé <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="hero-bottom"><span>01 / INTRO</span><span>AI <b>✦</b> EMBEDDED SYSTEMS <b>✦</b> DATA</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section id="work" className="wrap chapter" aria-labelledby="work-title">
        <p className="eyebrow"><i/> 02 / PROJECT INDEX</p>
        <div className="section-lead"><h2 id="work-title">Selected <em>work<span>.</span></em></h2><p>From team builds to virtual PCBs and live apps. Each project says what I did and what was actually tested.</p></div>
        <div className="filter-row">
          <div className="filters" role="group" aria-label="Filter projects">{filters.map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
          <span className="count" aria-live="polite">{number(selected.length)} / {number(projects.length)} PROJECTS</span>
        </div>
        <div className="projects" key={filter}>
          {selected.map(p=><article className={'project project-'+p.id} key={p.id} id={p.id}>
            <div className="project-visual"><span className="figure-num">FIG. {number(projects.indexOf(p)+1)}</span><Art id={p.id}/><span className="figure-caption" aria-hidden="true">CONCEPT ILLUSTRATION</span></div>
            <div className="project-copy"><p className="project-kicker">{p.kind}</p><h3>{p.title}</h3><p className="project-sub">{p.subtitle}</p><p className="project-detail">{p.detail}</p><ul className="chips" aria-label="Tools">{p.stack.map(t=><li key={t}>{t}</li>)}</ul>
              {p.links.length>0&&<div className="card-links">{p.links.map(([label,href])=><a key={href} href={href}>{label} <span aria-hidden="true">↗</span></a>)}</div>}
            </div>
          </article>)}
        </div>
      </section>
      <section id="about" className="wrap chapter about" aria-labelledby="about-title">
        <p className="eyebrow"><i/> 03 / BACKGROUND</p>
        <div className="section-lead"><h2 id="about-title">Behind the <em>builds<span>.</span></em></h2><p>I’m a final-year Electrical &amp; Electronics Engineering student at REVA University in Bengaluru.</p></div>
        <div className="about-grid">
          <article className="info-panel"><p className="eyebrow">EXPERIENCE / JUL–AUG 2025</p><h3>IoT Intern</h3><p className="accent">Eduphoenix Private Limited (Phoenix Solutions)</p><p>Built ESP32-based monitoring, logged temperature and voltage over Wi-Fi/BLE to Firebase, and tested and troubleshot relay-based controls.</p></article>
          <article className="info-panel"><p className="eyebrow">EDUCATION / 2023–PRESENT</p><h3>B.Tech, EEE</h3><p className="accent">REVA University · CGPA 8.42/10</p><p>Coursework in controls, instrumentation, power systems, electrical machines and power electronics. PUC: 94.33%, Vidya Mandir PU College.</p></article>
          <article className="info-panel toolbox"><p className="eyebrow">TOOLBOX</p><dl>{skills.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></article>
          <article className="info-panel"><p className="eyebrow">LEARNING &amp; COMMUNITY</p><h3>Beyond the classroom</h3><p>Selected for Smart India Hackathon 2024; participated in SIH 2025 and inter-university hackathons. Organized events with REVA’s Elite Forum.</p><p>Coursework and certificates include MATLAB, Google Cloud Computing Fundamentals, Java Programming, Introduction to Self-Driving Cars and Engineering Project Management.</p><p>English · Kannada · Hindi</p></article>
        </div>
      </section>
      <section id="contact" className="wrap chapter contact" aria-labelledby="contact-title"><p className="eyebrow"><i/> 04 / CONTACT</p><h2 id="contact-title">Let’s <em>talk<span>.</span></em></h2><p>I’m interested in early-career opportunities across AI, data, IoT and embedded systems.</p><div className="actions"><a className="primary" href="https://www.linkedin.com/in/naveen-jp-247a38325/">Contact on LinkedIn <span aria-hidden="true">↗</span></a><a className="line-link" href="https://github.com/naveenjp0303">GitHub ↗</a></div></section>
    </main>
    <footer className="wrap footer"><span>NAVEEN JP / BENGALURU</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>
}
