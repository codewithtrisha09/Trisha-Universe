import { useEffect, useRef, useState } from 'react'
import './MiniTrisha.css'
export default function MiniTrisha({activeSection, onNavigate, mute}: {activeSection?: string; onNavigate?: (id:string)=>void; mute?: boolean} = {}){
 const [pos,setPos]=useState({x:0,y:0}), [look,setLook]=useState({x:0,y:0}), [mood,setMood]=useState('wave'), [blink,setBlink]=useState(false), [open,setOpen]=useState(false)
 const [sectionMood, setSectionMood] = useState('happy')
 const [speech, setSpeech] = useState('Hey, explorer!')
 const drag=useRef<{x:number,y:number,px:number,py:number,moved:boolean}|null>(null)
 const root=useRef<HTMLDivElement>(null)
 const [hidden, setHidden] = useState(false)
 const [seated,setSeated]=useState(false)
 const [walking, setWalking] = useState(false)
 const [roam, setRoam] = useState(true)
 const [voice, setVoice] = useState(false)
 const [joke, setJoke] = useState('')
 const [direction, setDirection] = useState(1)
 const latest = useRef(pos)
 latest.current = pos
 useEffect(() => {
   if (!roam || hidden || open || mood === 'surprise') return
   let end=0
   const perch=()=>{
     if(drag.current || innerWidth<700 || !root.current)return
     const target=Array.from(document.querySelectorAll<HTMLElement>('[data-app-window]')).find(el=>el.dataset.appWindow===(activeSection==='about' && document.querySelector('[data-app-window=skills]:not([hidden])') ? 'skills' : activeSection) && !el.hidden)
     const r=root.current.getBoundingClientRect()
     const box=target?.getBoundingClientRect()
     const scale=r.width/180
     const hip=r.top+177*scale
     const x=box?Math.max(12,Math.min(innerWidth-r.width-12,box.right-r.width-12)):Math.max(12,innerWidth-r.width-35)
     const y=box && box.top>177*scale+12?box.top:innerHeight-40
     const next={x:latest.current.x+x-r.left,y:latest.current.y+y-hip}
     setSeated(false);setDirection(next.x<latest.current.x?-1:1);setWalking(true);setPos(next)
     end=window.setTimeout(()=>{setWalking(false);setSeated(true)},window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:1800)
   }
   const t=window.setTimeout(perch,1100)
   return()=>{clearTimeout(t);clearTimeout(end);setWalking(false)}
 },[activeSection,roam,hidden,open,mood==='surprise'])
 useEffect(() => {
   setJoke('')
   const jokes: Record<string,string> = {
     work: 'Uncle: Behold! Years of research! ...Now can someone fix my printer?',
     education: 'Uncle: A standing ovation! Magnificent! Now fix my Wi-Fi.',
     experience: 'Uncle: She has an internship. I have a pension. We are both employed emotionally.',
     game: 'Uncle: Catch the bugs, beta. Not the deadline.',
     terminal: 'Uncle: In my day, this WAS the interface.',
     desktop: 'Uncle: All windows closed. Chai break?'
   }
   const t = window.setTimeout(() => setJoke(jokes[activeSection || ''] || ''), 1400)
   return () => clearTimeout(t)
 }, [activeSection])
 useEffect(() => {
   if (!voice || mute || !joke || !('speechSynthesis' in window)) return
   const utterance = new SpeechSynthesisUtterance(joke.replace('Uncle: ', ''))
   utterance.lang = 'en-IN'; utterance.rate = .88; utterance.pitch = .8
   window.speechSynthesis.speak(utterance)
   return () => window.speechSynthesis.cancel()
 }, [voice, mute, joke])
 useEffect(() => {
   let idle = 0, blinkEnd = 0
   const wake = () => {
     setMood(m => m === 'sleep' ? 'idle' : m)
     window.clearTimeout(idle)
     idle = window.setTimeout(() => setMood('sleep'), 18000)
   }
   const move = (e: PointerEvent) => {
     const r = root.current?.getBoundingClientRect()
     if (r) setLook({x: Math.max(-4, Math.min(4, (e.clientX-r.left-r.width/2)/80)), y: Math.max(-3, Math.min(3, (e.clientY-r.top-70)/80))})
     wake()
   }
   window.addEventListener('pointermove', move)
   window.addEventListener('scroll', wake, {passive:true})
   window.addEventListener('keydown', wake)
   const b = window.setInterval(() => {setBlink(true); blinkEnd = window.setTimeout(() => setBlink(false), 150)}, 3800)
   wake()
   return () => {window.removeEventListener('pointermove', move); window.removeEventListener('scroll', wake); window.removeEventListener('keydown', wake); window.clearInterval(b); window.clearTimeout(blinkEnd); window.clearTimeout(idle)}
 }, [])
 useEffect(() => {
   if (mood !== 'wave' && mood !== 'happy') return
   const t = window.setTimeout(() => setMood('idle'), 2600)
   return () => window.clearTimeout(t)
 }, [mood])
 useEffect(() => {
   const reactions: Record<string, [string, string]> = {
     home: ['happy', 'Hey, explorer!'], work: ['blush', 'Please don’t look at the commit history!'],
     about: ['excited', 'My favourite things!'], journey: ['proud', 'Look how far I’ve come!'],
     education: ['proud', 'Always learning!'], experience: ['proud', 'My professional era!'],
     contact: ['wave', 'Let’s connect!'], desktop: ['happy', 'Just hanging out?'], game: ['excited', 'Catch those bugs!'], terminal: ['proud', 'Look, a terminal!']
   }
   const update = () => {
     const active = Object.keys(reactions).map(id => document.getElementById(id))
       .filter((el): el is HTMLElement => el !== null)
       .filter(el => {const r = el.getBoundingClientRect(); return r.top <= innerHeight * .45 && r.bottom > innerHeight * .45})
       .sort((a,b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0]
     const [emotion, message] = reactions[activeSection || active?.id || 'home'] || reactions.home
     setSectionMood(emotion); setSpeech(message)
   }
   update(); window.addEventListener('scroll', update, {passive:true}); window.addEventListener('resize', update)
   return () => {window.removeEventListener('scroll', update); window.removeEventListener('resize', update)}
 }, [activeSection])
 const emotion = mood === 'idle' ? sectionMood : mood
 if (hidden) return <button className="mt-restore" onClick={() => {setHidden(false); setMood('wave')}} aria-label="Show Mini Trisha">✦ Mini Trisha</button>
 return <div ref={root} className={'mt-root final-pet '+(walking?'mt-walking':'')+(seated?' mt-seated':'')}  style={{transform:`translate(${pos.x}px,${pos.y}px)`}}>
 {open&&<div className="mt-menu"><strong>Where to next?</strong><label><input type="checkbox" checked={roam} onChange={e=>setRoam(e.target.checked)}/> Walk around</label><label><input type="checkbox" checked={voice} onChange={e=>setVoice(e.target.checked)}/> Uncle voice</label>{[['work','My inventions'],['about','My skills'],['contact','Say hello']].map(([id,label])=><a key={id} href={'#'+id} onClick={e=>{if(onNavigate){e.preventDefault();onNavigate(id)}setOpen(false);setMood('wave')}}>{label} ↗</a>)}</div>}
 <button className={'mt-character '+emotion} aria-label="Mini Trisha: drag to move or click to greet" onPointerDown={e=>{setWalking(false);e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,px:pos.x,py:pos.y,moved:false}}} onPointerMove={e=>{const d=drag.current;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>6){d.moved=true;setSeated(false);setRoam(false);setMood('surprise');setPos({x:Math.max(-window.innerWidth+170,Math.min(12,d.px+dx)),y:Math.max(-window.innerHeight+230,Math.min(12,d.py+dy))})}}} onPointerUp={()=>{if(drag.current?.moved)setMood('idle');else{setMood('happy');setOpen(v=>!v)}drag.current=null}} onPointerCancel={()=>{drag.current=null;setMood('idle')}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setOpen(v=>!v);setMood('happy')}}}>

<svg style={walking?{scale:`${direction} 1`}:undefined} viewBox="0 0 180 230" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="mtHair" x1="0" y1="0" x2="1" y2="1">
      <stop stopColor="#594052"/>
      <stop offset=".5" stopColor="#352739"/>
      <stop offset="1" stopColor="#20192c"/>
    </linearGradient>

    <radialGradient id="mtSkin" cx=".4" cy=".3" r=".8">
      <stop stopColor="#fff0dc"/>
      <stop offset=".7" stopColor="#f4c9ad"/>
      <stop offset="1" stopColor="#d99b90"/>
    </radialGradient>

    <linearGradient id="mtHood" x2=".8" y2="1">
      <stop stopColor="#e4d3ff"/>
      <stop offset=".5" stopColor="#b49ae5"/>
      <stop offset="1" stopColor="#7860b0"/>
    </linearGradient>

    <radialGradient id="mtEye">
      <stop stopColor="#bb8a72"/>
      <stop offset=".7" stopColor="#765064"/>
      <stop offset="1" stopColor="#38263f"/>
    </radialGradient>

    <radialGradient id="mtBlush">
      <stop stopColor="#ed899d" stopOpacity=".65"/>
      <stop offset="1" stopColor="#ed899d" stopOpacity="0"/>
    </radialGradient>
  </defs>

  <ellipse cx="90" cy="222" rx="45" ry="5"
    fill="#090817" opacity=".25"/>

  {/* Back hair */}
  <path
    d="M43 52 Q17 83 29 123 Q12 147 30 166
       Q17 180 43 185 Q64 178 73 146
       L111 143 Q124 183 148 177
       Q165 165 150 143 Q168 117 151 70Z"
    fill="url(#mtHair)"
  />

  {/* Legs and sneakers */}
  <g className="mt-leg mt-standing-leg">
    <path d="M65 175 L86 177 L81 211 L63 211Z"
      fill="#514762"/>
    <path d="M64 204 Q52 206 50 215 Q51 221 81 218 L81 207Z"
      fill="#eee5fa" stroke="#8d7ba9"/>
    <path d="M53 215 L79 215" stroke="#b7a4d1"/>
  </g>

  <g className="mt-leg right mt-standing-leg">
    <path d="M95 177 L116 175 L117 211 L99 211Z"
      fill="#514762"/>
    <path d="M99 207 L99 218 Q130 222 131 215
      Q129 207 116 204Z"
      fill="#eee5fa" stroke="#8d7ba9"/>
    <path d="M101 215 L128 215" stroke="#b7a4d1"/>
  </g>

  {seated && <g className="mt-seated-legs" stroke="#514762" strokeWidth="1.5">
    <g className="mt-dangle"><path d="M65 174 Q53 178 55 189 L69 192 73 208 86 208 83 184 79 174Z" fill="#514762"/><path d="M72 204 Q62 211 65 217 L87 217 86 205Z" fill="#eee5fa"/></g>
    <g className="mt-dangle right"><path d="M101 174 Q117 178 125 189 L111 192 107 208 94 208 97 184 101 174Z" fill="#514762"/><path d="M108 204 Q118 211 115 217 L93 217 94 205Z" fill="#eee5fa"/></g>
  </g>}
  {/* Arms */}
  <g className="mt-arm">
    <path d="M62 132 Q45 130 38 149 L27 174
      Q35 184 48 179 L69 151Z"
      fill="url(#mtHood)" stroke="#8b71b6"/>
    <path d="M30 168 L49 176" stroke="#8b71b6"/>
    <ellipse cx="35" cy="181" rx="8" ry="9"
      fill="url(#mtSkin)"/>
  </g>

  <g className="mt-wave">
    <path d="M118 132 Q135 130 142 149 L153 174
      Q145 184 132 179 L111 151Z"
      fill="url(#mtHood)" stroke="#8b71b6"/>
    <path d="M150 168 L131 176" stroke="#8b71b6"/>
    <ellipse cx="145" cy="181" rx="8" ry="9"
      fill="url(#mtSkin)"/>
  </g>

  {/* Oversized hoodie */}
  <path d="M68 122 Q90 115 112 122
    Q124 139 127 178 Q90 193 53 178
    Q56 139 68 122Z"
    fill="url(#mtHood)" stroke="#9278c0"/>

  <path d="M66 128 Q90 151 114 128"
    fill="none" stroke="#8d72ba" strokeWidth="2"/>

  <path d="M80 140 L77 158 M100 140 L103 158"
    stroke="#f1e6ff" strokeWidth="2" strokeLinecap="round"/>

  <path d="M72 162 Q90 157 108 162 L113 174
    Q90 180 67 174Z"
    fill="#9d83cc" opacity=".65"/>

  <path d="M90 146 L93 152 L99 155
    L93 158 L90 164 L87 158 L81 155 L87 152Z"
    fill="#f4eaff"/>

  {/* Animated head */}
  <g className="mt-head"
    style={{ transform: `rotate(${look.x / 2}deg)` }}>

    {/* Hair silhouette */}
    <path d="M28 77 Q14 38 43 18 Q70 -2 105 10
      Q152 7 157 57 L151 111
      Q146 143 124 137 L51 139
      Q25 137 28 77Z"
      fill="url(#mtHair)"/>

    {/* Ears */}
    <ellipse cx="37" cy="91" rx="10" ry="13"
      fill="url(#mtSkin)"/>
    <ellipse cx="143" cy="91" rx="10" ry="13"
      fill="url(#mtSkin)"/>

    {/* Face */}
    <path d="M40 57 Q90 27 140 57
      L140 93 Q138 126 113 135
      Q90 144 67 135 Q42 126 40 93Z"
      fill="url(#mtSkin)"/>

    {/* Swept bangs */}
    <path d="M32 78 Q16 31 58 15
      Q101 -3 134 25 Q158 44 146 81
      Q119 66 110 36 Q86 63 32 78Z"
      fill="url(#mtHair)"/>

    {/* Hair highlights */}
    <g fill="none" strokeLinecap="round">
      <path d="M39 48 Q59 17 99 23"
        stroke="#ad829a" strokeWidth="4" opacity=".28"/>
      <path d="M48 56 Q77 43 100 30"
        stroke="#a47c91" strokeWidth="2" opacity=".3"/>
      <path d="M119 30 Q140 47 141 66"
        stroke="#b68ca5" strokeWidth="3" opacity=".25"/>
    </g>

    {/* Headphones */}
    <path d="M28 77 Q14 5 90 5 Q166 5 152 77"
      fill="none" stroke="#a48bcf" strokeWidth="7"/>
    <path d="M29 73 Q19 10 90 10 Q161 10 151 73"
      fill="none" stroke="#e3d3fa" strokeWidth="2"/>

    <rect x="20" y="70" width="18" height="39"
      rx="9" fill="url(#mtHood)" stroke="#78609d"/>
    <rect x="142" y="70" width="18" height="39"
      rx="9" fill="url(#mtHood)" stroke="#78609d"/>

    <path d="M29 81 L31 87 L36 90 L31 93
      L29 99 L27 93 L22 90 L27 87Z"
      fill="#f4eaff"/>

    {/* Eyebrows */}
    <g fill="none" stroke="#604353"
      strokeWidth="2.5" strokeLinecap="round">
      <path d={emotion === 'surprise'
        ? 'M53 75 Q64 64 76 72'
        : 'M53 77 Q64 72 76 77'}/>
      <path d={emotion === 'surprise'
        ? 'M104 72 Q116 64 127 75'
        : 'M104 77 Q116 72 127 77'}/>
    </g>

    {/* Eyes */}
    {blink || emotion === 'sleep' ? (
      <g fill="none" stroke="#54384d"
        strokeWidth="3" strokeLinecap="round">
        <path d="M51 93 Q65 103 79 93"/>
        <path d="M101 93 Q115 103 129 93"/>
      </g>
    ) : (
      <>
        <ellipse cx="65" cy="93" rx="15" ry="13"
          fill="#fff9f3"/>
        <ellipse cx="115" cy="93" rx="15" ry="13"
          fill="#fff9f3"/>

        <g transform={`translate(${look.x} ${look.y})`}>
          <ellipse cx="65" cy="94" rx="9" ry="12"
            fill="url(#mtEye)"/>
          <ellipse cx="115" cy="94" rx="9" ry="12"
            fill="url(#mtEye)"/>

          <ellipse cx="65" cy="94" rx="4" ry="7"
            fill="#302237"/>
          <ellipse cx="115" cy="94" rx="4" ry="7"
            fill="#302237"/>

          <g fill="#fff">
            <circle cx="62" cy="89" r="3.2"/>
            <circle cx="112" cy="89" r="3.2"/>
            <circle cx="69" cy="99" r="1.5"/>
            <circle cx="119" cy="99" r="1.5"/>
          </g>
        </g>

        <g fill="none" stroke="#493047" strokeWidth="2.5">
          <path d="M50 92 Q64 75 80 92"/>
          <path d="M100 92 Q114 75 130 92"/>
        </g>
      </>
    )}

    {/* Round glasses */}
    <g fill="none" stroke="#6d4d64" strokeWidth="2.4">
      <circle cx="65" cy="93" r="21"/>
      <circle cx="115" cy="93" r="21"/>
      <path d="M86 92 Q90 87 94 92"/>
      <path d="M44 90 L36 86 M136 90 L144 86"/>
    </g>

    <g className="mt-blush" opacity={emotion === 'blush' ? 1 : .4}>
      <ellipse cx="51" cy="113" rx="15" ry="9" fill="url(#mtBlush)"/>
      <ellipse cx="129" cy="113" rx="15" ry="9" fill="url(#mtBlush)"/>
      {emotion === 'blush' && <g stroke="#d97589" strokeWidth="1.4" strokeLinecap="round"><path d="M46 110l-2 5m7-5l-2 5m7-5l-2 5M124 110l-2 5m7-5l-2 5m7-5l-2 5"/></g>}
    </g>
    {/* Nose */}
    <path d="M90 102 Q85 108 92 109"
      fill="none" stroke="#c78f83" strokeWidth="1.5"/>

    {/* Expressions */}
    {emotion === 'surprise' || emotion === 'sleep' ? (
      <ellipse cx="90" cy="121" rx="5" ry="6" fill="#925469"/>
    ) : emotion === 'proud' ? (
      <path d="M80 118 Q90 129 100 116" fill="none" stroke="#925469" strokeWidth="2.5" strokeLinecap="round"/>
    ) : emotion === 'blush' ? (
      <path d="M83 119 Q90 126 97 119" fill="none" stroke="#925469" strokeWidth="2" strokeLinecap="round"/>
    ) : (
      <path d="M78 116 Q90 120 102 116 Q90 136 78 116Z" fill="#82445e"/>
    )}
  </g>
</svg>
</button>
 {joke && !open && <div className="final-uncle" role="status">{joke}<button aria-label="Dismiss joke" onClick={()=>setJoke('')}>×</button></div>}
 <span className="mt-caption">{emotion === 'sleep' ? 'Zzz...' : emotion === 'surprise' ? 'Whoa!' : speech}</span>
 <button className="mt-reset" onClick={()=>{setSeated(false);setPos({x:0,y:0});setMood('wave')}} aria-label="Reset avatar position">↺</button>
 <button className="mt-reset" onClick={()=>{setHidden(true);setOpen(false)}} aria-label="Minimize avatar">−</button>
 </div>
}
