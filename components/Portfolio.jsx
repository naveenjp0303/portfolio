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

const modes = [
  {code:'01', label:'Vision', title:'Track a hand, on-device.', system:'AURA-M / RASPBERRY PI 5', info:'I integrated MediaPipe tracking on the Pi and tuned models on existing data.', project:'aura'},
  {code:'02', label:'Hardware', title:'Turn a signal into data.', system:'ESP32 / SENSOR INTERFACING', info:'At Eduphoenix, I logged temperature and voltage over Wi-Fi and BLE and troubleshot relay controls.', project:'pulse'},
  {code:'03', label:'Data', title:'Make the readings useful.', system:'PYTHON / POWER BI', info:'I put industrial readings into a dashboard for tracking consumption and KPIs. The public demo uses synthetic data.', project:'energy'},
]
function HeroArt({mode,setMode,goToProject}){
  const current=modes[mode]
  return <aside className="hero-art rig" aria-label="Interactive engineering desk">
    <div className="rig-hdr"><span><i/> ENGINEERING DESK</span><span>0{mode+1} / 03</span></div>
    <div className="rig-stage" data-mode={mode} aria-hidden="true">
      <svg viewBox="0 0 540 410" focusable="false">
        <defs>
          <pattern id="rig-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0v30" fill="none" stroke="#555866" strokeOpacity=".26"/></pattern>
          <linearGradient id="rig-metal" x2="0" y2="1"><stop stopColor="#41444e"/><stop offset=".52" stopColor="#252730"/><stop offset="1" stopColor="#101217"/></linearGradient>
          <radialGradient id="rig-glow"><stop stopColor="#ef413a" stopOpacity=".45"/><stop offset="1" stopColor="#ef413a" stopOpacity="0"/></radialGradient>
        </defs>
        <path fill="url(#rig-grid)" d="M0 0h540v410H0z"/>
        <circle cx="270" cy="205" r="172" fill="url(#rig-glow)"/>
        <g fill="none" stroke="#90949d" opacity=".44"><path d="M42 87V57h30m396 0h30v30m0 236v30h-30m-396 0H42v-30M270 19v40m0 292v40M62 205h58m300 0h58"/><circle cx="270" cy="205" r="153" strokeDasharray="1 5"/></g>
        <circle className="rig-orbit" cx="270" cy="205" r="136" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="70 22 6 15 11 25"/>
        <g className="rig-armor" stroke="#777986" strokeWidth="1.2" fill="url(#rig-metal)">
          <path d="M124 186 161 114l49-23-16 37-30 27-14 54-30 25zm292 0-37-72-49-23 16 37 30 27 14 54 30 25z"/>
          <path d="m119 246 37-26 20 44 46 52-29 13-52-37zm302 0-37-26-20 44-46 52 29 13 52-37z"/>
          <path d="M204 161 231 119h78l27 42 10 59-33 48-43 18-43-18-33-48z"/>
          <path d="m222 154 48-24 48 24 14 39-19 43-43 17-43-17-19-43z" fill="#101116"/>
        </g>
        <g stroke="currentColor" fill="none" strokeWidth="2">
          <path d="m159 146 39-39m183 39-39-39m-180 163 34 36m182-36-34 36M58 307h37l21-17h28m252 0h28l21 17h37"/>
          <path d="m270 150 40 24v46l-40 24-40-24v-46Z" fill="#151518"/>
          <g className="rig-symbol" key={mode}>
            {mode===0?<><circle cx="270" cy="197" r="24"/><circle cx="270" cy="197" r="11" fill="currentColor"/><path d="M270 166v15m0 31v15m-31-30h15m32 0h15"/></>:mode===1?<><rect x="253" y="180" width="34" height="34" rx="4"/><path d="M263 191h14v13h-14zM247 187h6m-6 10h6m-6 10h6m34-20h6m-6 10h6m-6 10h6m-34-14v-6m10 6v-6m10 6v-6m-20 40v-6m10 6v-6m10 6v-6"/></>:<><path d="M247 218h46m-45 0v-39m8 25 10-9 9 4 12-19"/><path d="M257 218v-9m11 9v-15m11 15v-17m10 17v-24" strokeWidth="3"/></>}
          </g>
        </g>
        <path className="rig-scan" d="M94 201h352" stroke="#ff7469" strokeWidth="1" opacity=".65"/>
        <g fill="#b0b3bd" fontSize="9" fontFamily="monospace"><text x="48" y="75">FIG. 01</text><text x="437" y="75">BLR / IN</text><text x="48" y="342">SIGNAL IN</text><text x="429" y="342">OUTPUT</text></g>
      </svg>
    </div>
    <div className="rig-console">
      <div className="rig-modes" role="group" aria-label="Engineering focus">{modes.map((m,i)=><button type="button" key={m.code} aria-pressed={mode===i} onClick={()=>setMode(i)}><small>{m.code}</small> {m.label}</button>)}</div>
      <div className="rig-readout" aria-live="polite"><p>{current.system}</p><strong>{current.title}</strong><span>{current.info}</span><a href={'#'+current.project} onClick={goToProject}>Open case study <b aria-hidden="true">↗</b></a></div>
    </div>
  </aside>
}
export default function Portfolio(){
  const [filter,setFilter]=useState('All')
  const [paused,setPaused]=useState(false)
  const [mode,setMode]=useState(0)
  const openProject=e=>{
    if(filter==='All')return
    e.preventDefault()
    const id=e.currentTarget.hash.slice(1)
    setFilter('All')
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const project=document.getElementById(id)
      if(project){history.pushState(null,'','#'+id);project.scrollIntoView();project.focus({preventScroll:true})}
    }))
  }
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
        <HeroArt mode={mode} setMode={setMode} goToProject={openProject}/>
        <div className="hero-copy">
          <p className="eyebrow"><i/> BENGALURU, INDIA <b>/</b> ENGINEERING PORTFOLIO</p>
          <h1 id="intro" className="rig-name"><span>NAVEEN</span> <em>JP<span>.</span></em></h1>
          <p className="hero-deck">From raw signals<br/>to <strong>working systems.</strong></p>
          <p className="hero-sub">Final-year EEE student in Bengaluru. I build with computer vision, sensors, and data, then test what actually works.</p>
          <div className="actions"><a className="primary" href="#work">Explore projects <span aria-hidden="true">↘</span></a><a className="line-link" href="/resume.pdf">Résumé <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="hero-bottom"><span>01 / INTRO</span><span>AI <b>✦</b> EMBEDDED SYSTEMS <b>✦</b> DATA</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="wrap workflow" aria-label="How I work">
        <article><span>01 / CAPTURE</span><h2>Get a clean signal.</h2><p>ESP32 sensor logging, Wi-Fi/BLE and relay troubleshooting from my IoT internship.</p></article>
        <article><span>02 / INTERPRET</span><h2>Find what matters.</h2><p>Train and evaluate models, integrate vision on-device, or turn readings into useful KPIs.</p></article>
        <article><span>03 / VERIFY</span><h2>Test the right thing.</h2><p>Separate a clean KiCad rule check from a physical test, and a working interface from a verified live call.</p></article>
      </section>
      <section id="work" className="wrap chapter" aria-labelledby="work-title">
        <p className="eyebrow"><i/> 02 / PROJECT INDEX</p>
        <div className="section-lead"><h2 id="work-title">Selected <em>work<span>.</span></em></h2><p>From team builds to virtual PCBs and live apps. Each project says what I did and what was actually tested.</p></div>
        <div className="filter-row">
          <div className="filters" role="group" aria-label="Filter projects">{filters.map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
          <span className="count" aria-live="polite">{number(selected.length)} / {number(projects.length)} PROJECTS</span>
        </div>
        <div className="projects" key={filter}>
          {selected.map(p=><article className={'project project-'+p.id} key={p.id} id={p.id} tabIndex={-1}>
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
