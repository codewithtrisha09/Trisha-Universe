import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import MiniTrisha from './components/MiniTrisha'
import SkillConstellation from './components/SkillConstellation'
import './TrishaOS.css'
import AdminIntro from './components/AdminIntro'
import './Nostalgia.css'
import './Gold.css'
import './Final.css'
import { Extras } from './components/Extras'
const projects = [
  {name:'RepoMedic', category:'Agentic AI / Software engineering', description:'Repository debugging and repair agent that searches code, proposes patches, runs tests and supports human approval.', result:'Human-in-the-loop repair workflow', stack:['Python','Gemini','REST API','pytest'], url:'https://github.com/codewithtrisha09/RepoMedic'},
  {name:'BioAlign-HPC', category:'High-performance computing', description:'Hardware-aware biological sequence alignment with CPU, SIMD and CUDA backends and adaptive memory budgeting.', result:'5.64× peak GPU speedup vs scalar CPU', stack:['CUDA','OpenMP','AVX2','FastAPI','Streamlit'], url:'https://bioalign-hpc.streamlit.app'},
  {name:'CiteGuard', category:'Generative AI / RAG', description:'Evidence-grounded scientific document intelligence with citation verification and numerical retrieval.', result:'Evidence-first document QA', stack:['RAG','Retrieval','Citation verification']},
  {name:'Automated Chart Classification', category:'Computer vision', description:'Classifies chart images using handcrafted visual features and machine learning, with an interactive application.', result:'Visual recognition pipeline', stack:['OpenCV','Scikit-learn','Streamlit']},
  {name:'QueryGuard', category:'NLP / Databases', description:'Natural-language to SQLite query engine with schema introspection, safety checks and self-correction.', result:'10/10 safety tests passed', stack:['Python','SQLite','LLM']},
]
const details = [
 {steps:['Index repository and search relevant code','Identify root cause and propose a patch','Request approval and execute tests'], evidence:'Validated a missing-password bug repair in the sample login repository. Foundation workflow tests passed.'},
 {steps:['Smith–Waterman alignment with affine gaps','Select scalar CPU, AVX2 or CUDA backend','Apply adaptive GPU memory budgeting and traceback'], evidence:'Peak experimental GPU throughput: 1.5389 GCUPS; 2048/2048 core reference comparisons passed. Peak speedup is workload-dependent.'},
 {steps:['Retrieve relevant scientific evidence','Generate evidence-grounded answers','Verify citations and retrieve numerical values'], evidence:'Designed for evidence grounding and citation verification; no aggregate accuracy claim is made here.'},
 {steps:['Preprocess chart images','Extract visual features and train classifiers','Predict chart type in an interactive application'], evidence:'Reported V2 accuracy approximately 93%; evaluation scope is not specified here.'},
 {steps:['Inspect SQLite schema','Generate SQL from natural language','Validate safety and correct execution errors'], evidence:'10/10 safety unit tests passed, including destructive operations and LIMIT handling.'}
]

const apps = [
 {id:'home', title:'Welcome.exe', icon:'💻'}, {id:'work', title:'My Projects', icon:'📁'},
 {id:'about', title:'About Trisha', icon:'👩‍💻'}, {id:'education', title:'Academics.txt', icon:'🎓'},
 {id:'experience', title:'Experience.exe', icon:'💼'}, {id:'skills', title:'Skill Manager', icon:'⚙️'},
 {id:'contact', title:'Contact.exe', icon:'✉️'}, {id:'bin', title:'Recycle Bin', icon:'🗑️'}, {id:'terminal',title:'Command Prompt',icon:'⌨️'}, {id:'tasks',title:'Task Manager',icon:'📊'}, {id:'game',title:'Debug.exe',icon:'🐞'}, {id:'settings',title:'Display Properties',icon:'🎨'}
]
const lines = ['TRISHA BIOS • Personal Edition','Checking memory... OK','Loading creativity.exe... OK','Checking sleep schedule... FAILED (known issue)','Initializing MiniTrisha.dll... OK','System ready.']
function sound(kind: 'cough' | 'boot') {
 try {
  const ctx = new AudioContext(); void ctx.resume(); const t = ctx.currentTime
  if(kind === 'cough') {
   for (const delay of [0,.38]) {
    const b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.22),ctx.sampleRate); const a=b.getChannelData(0)
    for(let i=0;i<a.length;i++) a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/a.length)**2
    const src=ctx.createBufferSource(); src.buffer=b; const f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=650; f.Q.value=.7
    const g=ctx.createGain(); g.gain.value=.25; src.connect(f).connect(g).connect(ctx.destination); src.start(t+delay)
   }
  } else [392,523.25,659.25,783.99].forEach((hz,i)=>{const o=ctx.createOscillator();const g=ctx.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.001,t+i*.12);g.gain.exponentialRampToValueAtTime(.12,t+i*.12+.03);g.gain.exponentialRampToValueAtTime(.001,t+i*.12+.65);o.connect(g).connect(ctx.destination);o.start(t+i*.12);o.stop(t+i*.12+.7)})
  window.setTimeout(()=>void ctx.close(),1800)
 } catch { /* Audio is optional. */ }
}
export default function App(){
 const [stage,setStage]=useState('off'), [count,setCount]=useState(0), [mute,setMute]=useState(()=>localStorage.getItem('trisha-muted')==='true')
 const [wins,setWins]=useState([{id:'home',x:0,y:0,z:1,min:false,max:false}]), [active,setActive]=useState('home'), [start,setStart]=useState(false), [clock,setClock]=useState(new Date())
 const [theme,setTheme]=useState(()=>localStorage.getItem('trisha-theme')||'classic'), [recruit,setRecruit]=useState(false), [screen,setScreen]=useState(false), [menu,setMenu]=useState(false)
 const z=useRef(1), drag=useRef<{id:string;x:number;y:number;px:number;py:number}|null>(null)
 const openApp=(id:string)=>{if(!apps.some(a=>a.id===id))return;const top=++z.current;setWins(old=>old.some(w=>w.id===id)?old.map(w=>w.id===id?{...w,min:false,z:top}:w):[...old,{id,x:old.length%5*22,y:old.length%5*22,z:top,min:false,max:false}]);setActive(id);setStart(false);setMenu(false)}
 const focus=(id:string)=>{const top=++z.current;setActive(id);setWins(old=>old.map(w=>w.id===id?{...w,z:top}:w))}
 const patch=(id:string,change:Partial<{x:number;y:number;min:boolean;max:boolean}>)=>setWins(old=>old.map(w=>w.id===id?{...w,...change}:w))
 useEffect(()=>{const t=window.setInterval(()=>setClock(new Date()),1000);return()=>window.clearInterval(t)},[])
 useEffect(()=>{if(stage!=='boot')return;const t=window.setInterval(()=>setCount(c=>Math.min(c+1,lines.length)),430);const end=window.setTimeout(()=>setStage('admin'),3100);return()=>{window.clearInterval(t);window.clearTimeout(end)}},[stage])
 useEffect(()=>{if(stage!=='flash')return;const t=window.setTimeout(()=>setStage('desktop'),850);return()=>window.clearTimeout(t)},[stage])
 useEffect(()=>{localStorage.setItem('trisha-muted',String(mute));localStorage.setItem('trisha-theme',theme)},[mute,theme])
 useEffect(()=>{if(stage!=='desktop'||recruit)return;let t=0;const wake=()=>{setScreen(false);clearTimeout(t);t=window.setTimeout(()=>setScreen(true),60000)};wake();window.addEventListener('pointerdown',wake);window.addEventListener('pointermove',wake);window.addEventListener('keydown',wake);return()=>{clearTimeout(t);window.removeEventListener('pointerdown',wake);window.removeEventListener('pointermove',wake);window.removeEventListener('keydown',wake)}},[stage,recruit])
 useEffect(()=>{if(stage!=='shutdown')return;const t=window.setTimeout(()=>setStage('off'),3200);return()=>clearTimeout(t)},[stage])
 const enter=()=>{if(!mute)sound('boot');setStage('flash')}
 const begin=()=>{setCount(0);setStage('boot')}
 const foreground=wins.filter(w=>!w.min).sort((a,b)=>b.z-a.z)[0]?.id||'desktop'
 const renderContent=(active:string)=><>
 {active==='home'&&<><h1>Hi, I'm Trisha!</h1><p>Welcome to my little operating system. I'm a Computer Science & Engineering (AI & ML) undergraduate at MIT Manipal.</p><p>Explore my projects, experiments and journey using the desktop icons.</p><button className="os-action" onClick={()=>openApp('work')}>Explore my projects »</button></>}
 {active==='work'&&<><h1>My inventions</h1><div className="project-grid">{projects.map((p,i)=>
<article className="project-card" key={p.name}>

<div className="card-top">
<span className="kicker">{p.category}</span>
<span className="number">0{i+1}</span>
</div>
<h3>{p.name}</h3>
<p>{p.description}</p>
<strong className="result">{p.result}</strong>
<div className="tags">{p.stack.map(s=>
<span key={s}>{s}</span>)}</div>
<details className="case-study">
<summary>Inside the project</summary>
<h4>Engineering workflow</h4>
<ol>{details[i].steps.map(step=>
<li key={step}>{step}</li>)}</ol>
<h4>Evaluation notes</h4>
<p>{details[i].evidence}</p>
</details>{p.url && <a className="project-link" href={p.url} target="_blank" rel="noreferrer">Explore project ↗</a>}</article>)}</div>
<a className="project-link" href="https://github.com/codewithtrisha09" target="_blank" rel="noreferrer">More on GitHub ↗</a>
</>}
 {active==='about'&&<><h1>Curious by nature. Builder by choice.</h1><p>I enjoy computer vision, intelligent software and understanding how systems work. My approach is to build, test, evaluate and improve.</p><button onClick={()=>openApp('skills')}>Open Skill Manager</button></>}
 {active==='education'&&<><h1>Academics</h1><h3>Manipal Institute of Technology</h3><p>B.Tech • Computer Science & Engineering (AI & ML) • 2024–2028 (expected)</p><h3>International Public School, Bhopal</h3><p>CBSE Class XII (2024): 92.6%</p><p>CBSE Class X (2022): 97.8%</p></>}
 {active==='experience'&&<><h1>Experience</h1><h3>AI/ML Internship • Netlink / Lumenore AI</h3><p>Model development, data preprocessing, training and evaluation, and interactive AI applications using Streamlit and Flask.</p></>}
 {active==='skills'&&<><h1>Skill Manager</h1><div className="os-skill-panel"><SkillConstellation/></div></>}
 {active==='contact'&&<><h1>Let's connect!</h1><p><a href="mailto:trishashetty9099@gmail.com">Email</a></p><p><a href="https://github.com/codewithtrisha09" target="_blank" rel="noreferrer">GitHub</a></p><p><a href="https://www.linkedin.com/in/trisha-shetty-057a5836a/" target="_blank" rel="noreferrer">LinkedIn</a></p></>}
 {active==='bin'&&<><h1>Recycle Bin</h1><p>Nothing to see here. The first-year code is under witness protection.</p></>}
<Extras id={active} navigate={openApp} theme={theme} setTheme={setTheme} mute={mute} setMute={setMute} />
 </>
 if(stage!=='desktop')return <main className={'os-boot '+(stage==='flash'?'os-flash':'')}>
 <div className="os-scan"/><div className="os-boot-controls"><button onClick={()=>setMute(v=>!v)}>{mute?'Sound off':'Sound on'}</button><button onClick={enter}>Skip intro »</button><button onClick={()=>{setRecruit(true);setStage('desktop')}}>Recruiter mode</button></div>
 {stage==='shutdown'&&<div className="director-goodbye"><h1>Leaving already?</h1><p>Mini Trisha: But we were having fun!</p><p>Uncle: Let them go. We cannot hold recruiters hostage.</p><small>Saving memories...</small></div>}
 {stage==='off'&&<div className="os-power"><div className="os-monitor">▣</div><h1>TRISHA OS</h1><p>Personal Edition • 2026</p><button onClick={begin}>⏻ Power on</button></div>}
 {stage==='boot'&&<div className="os-terminal">{lines.slice(0,count).map(l=><p key={l}>{l}</p>)}<span className="os-cursor">█</span></div>}
 {stage==='admin'&&<AdminIntro onEnter={enter} onCough={()=>{if(!mute)sound('cough')}}/>}
 </main>

 if(recruit)return <main className="gold-recruit"><button onClick={()=>setRecruit(false)}>Back to desktop</button>{['home','work','education','experience','skills','contact'].map(id=><section key={id}>{renderContent(id)}</section>)}</main>
 return <main className={'os-desktop gold '+theme} onClick={()=>{setStart(false);setMenu(false)}} onContextMenu={e=>{e.preventDefault();setMenu(true)}}>
 <div className="os-clouds"/><div className="os-hill os-hill-back"/><div className="os-hill os-hill-front"/><div className="os-brand">TRISHA <b>OS</b><small>Director’s Cut</small></div>
 <div className="os-icons">{apps.map(a=><button key={a.id} onClick={()=>openApp(a.id)}><span>{a.icon}</span>{a.title}</button>)}</div>
 {wins.map(w=>{const app=apps.find(a=>a.id===w.id)!;return <div key={w.id} hidden={w.min} data-app-window={w.id} className={'os-window-position gold-window '+(w.max?'os-max':'')} style={{zIndex:10+w.z,...(!w.max?{transform:`translate(${w.x}px,${w.y}px)`}:{})}} onPointerDown={()=>focus(w.id)}><section className="os-window" aria-label={app.title}>
 <header className="os-titlebar" onPointerDown={e=>{if(w.max||e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:w.id,x:e.clientX,y:e.clientY,px:w.x,py:w.y}}} onPointerMove={(e:ReactPointerEvent<HTMLElement>)=>{const d=drag.current;if(d?.id===w.id)patch(w.id,{x:Math.max(-innerWidth*.2,Math.min(innerWidth*.3,d.px+e.clientX-d.x)),y:Math.max(-innerHeight*.1,Math.min(innerHeight*.3,d.py+e.clientY-d.y))})}} onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}><span>{app.icon} {app.title}</span><div onPointerDown={e=>e.stopPropagation()}><button aria-label="Minimize" onClick={()=>patch(w.id,{min:true})}>_</button><button aria-label="Maximize or restore" onClick={()=>patch(w.id,{max:!w.max})}>□</button><button aria-label="Close" className="os-close" onClick={()=>setWins(old=>old.filter(a=>a.id!==w.id))}>×</button></div></header>
 <div className="os-content">{renderContent(w.id)}</div><footer className="os-status">Ready • {app.title}</footer></section></div>})}
 <MiniTrisha activeSection={foreground==='skills'?'about':foreground} onNavigate={openApp} mute={mute}/>
 {menu&&<div className="gold-context"><button onClick={()=>openApp('settings')}>Display properties</button><button onClick={()=>openApp('terminal')}>Open terminal</button></div>}
 {start&&<div className="os-start-menu" onClick={e=>e.stopPropagation()}><h3>Trisha Shetty</h3>{apps.map(a=><button key={a.id} onClick={()=>openApp(a.id)}>{a.icon} {a.title}</button>)}<button onClick={()=>setRecruit(true)}>Recruiter mode</button><button onClick={()=>{setStart(false);setStage('shutdown')}}>Shut down</button></div>}
 <footer className="os-taskbar" onClick={e=>e.stopPropagation()}><button className="os-start" onClick={()=>setStart(v=>!v)}>✦ start</button><div className="os-tasks">{wins.map(w=><button key={w.id} className={w.id===active&&w.id===foreground&&!w.min?'selected':''} onClick={()=>w.id===foreground&&!w.min?patch(w.id,{min:true}):openApp(w.id)}>{apps.find(a=>a.id===w.id)?.title}</button>)}</div><button onClick={()=>setRecruit(true)}>Recruiter</button><button onClick={()=>setMute(v=>!v)} aria-label="Toggle sound">{mute?'🔇':'🔊'}</button><time>{clock.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</time></footer>
 {screen&&<button className="gold-saver" onClick={()=>setScreen(false)}><span>TRISHA OS ✦</span><small>Click to wake up</small></button>}
 </main>
}
