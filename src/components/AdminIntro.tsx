import { useEffect, useState } from 'react'
const scripts = {
 english: [
  ['Ahem... cough cough! A visitor? I thought this computer was retired.', 'Oh! A human. I was beginning to think the internet had forgotten us.'],
  ['I am the system administrator. Please do not ask for the password. I forgot it too.', 'Welcome to Trisha OS. I am tech support. Allegedly.'],
  ['Trisha fixes one bug and discovers three more. We call that job security.', 'She likes AI and computer vision. I still struggle with the printer.'],
  ['Coffee cold, CPU hot, deadline tomorrow. Everything is perfectly under control. Probably.', 'Her sleep schedule is currently listed as a known issue.'],
  ['After years of research, countless errors, and an electricity bill I refuse to discuss... I present to you: TRISHA!', 'Ladies and gentlemen, the moment you have all been waiting for! Trisha! (It is a portfolio, Uncle.)']
 ],
 hinglish: [
  ['Ahem... cough cough! A visitor? Arre beta, this computer still works!', 'Oh! A human. Finally!'],
  ['I am the system administrator. The password? Mujhe bhi yaad nahi.', 'Welcome to Trisha OS. Tech support is on chai break.'],
  ['Trisha fixes one bug and discovers three more. Wah, kya talent!', 'She likes AI and computer vision. I still struggle with the printer.'],
  ['Coffee cold, CPU hot, deadline tomorrow. Sab theek hai. Probably.', 'Her sleep schedule? Bhagwan bharose.'],
  ['After countless errors and one heroic cup of chai... I present to you: TRISHA!', 'Chalo, off you go. The interesting person is on the next screen!']
 ]
}
function readLanguage(): 'english' | 'hinglish' {
 try { return localStorage.getItem('trisha-language') === 'hinglish' ? 'hinglish' : 'english' } catch { return 'english' }
}
export default function AdminIntro({onEnter,onCough}:{onEnter:()=>void;onCough:()=>void}) {
 const [language,setLanguage]=useState(readLanguage)
 const [variant]=useState(()=>Math.random()<.5?0:1)
 const dialogue=scripts[language].map(pair=>pair[variant])
 const [page,setPage]=useState(0), [length,setLength]=useState(0), [cough,setCough]=useState(false)
 useEffect(()=>{setLength(0);const limit=scripts[language][page][variant].length;const t=window.setInterval(()=>setLength(n=>Math.min(n+3,limit)),32);return()=>window.clearInterval(t)},[page,language,variant])
 useEffect(()=>{if(!cough)return;const t=window.setTimeout(()=>setCough(false),1000);return()=>window.clearTimeout(t)},[cough])
 return <div className="os-admin admin-v2"><div className={'admin-portrait '+(cough?'admin-cough':'')}>
 <svg viewBox="0 0 180 210" role="img" aria-label="Illustrated elderly administrator"><defs><linearGradient id="admin-coat" x2="0" y2="1"><stop stopColor="#a48c63"/><stop offset="1" stopColor="#59472e"/></linearGradient></defs><path d="M22 210V174Q30 143 90 140Q150 143 158 174V210" fill="url(#admin-coat)" stroke="#30291e" strokeWidth="3"/><path d="M66 146L90 188 114 146" fill="#e9dfc7"/><path d="M84 163L96 163 101 191 90 201 79 191Z" fill="#8e3f39"/><ellipse cx="38" cy="91" rx="13" ry="18" fill="#d6a181"/><ellipse cx="142" cy="91" rx="13" ry="18" fill="#d6a181"/><path d="M38 60Q38 18 90 18Q142 18 142 60V100Q140 149 90 155Q40 149 38 100Z" fill="#e8b997" stroke="#684a37" strokeWidth="3"/><path d="M35 80Q13 37 48 20Q57 2 80 16Q105 0 119 20Q159 23 145 80L133 58Q105 64 78 39Q60 65 46 57Z" fill="#d8d9d0" stroke="#797b70" strokeWidth="3"/><g stroke="#725f51" fill="none" strokeWidth="2"><path d="M65 49Q90 44 115 49M70 56Q90 52 110 56"/></g><g stroke="#e9e7db" strokeWidth="7" strokeLinecap="round"><path d="M48 72L76 68M104 68L132 72"/></g><g fill="#fff5dc" stroke="#493e35" strokeWidth="3"><rect x="43" y="77" width="40" height="29" rx="9"/><rect x="97" y="77" width="40" height="29" rx="9"/><path d="M83 87H97"/></g><g className="admin-eyes" fill="#453a31"><ellipse cx="65" cy="91" rx="4" ry="6"/><ellipse cx="115" cy="91" rx="4" ry="6"/></g><path d="M90 85L81 112Q90 119 99 112" fill="#d59d7b"/><ellipse cx="90" cy="130" rx={cough?12:8} ry={cough?10:3} fill="#633d35"/><path d="M90 116Q66 104 48 126Q69 139 90 124Q111 139 132 126Q114 104 90 116" fill="#f1eee1" stroke="#a7a69a" strokeWidth="2"/></svg></div><div className="admin-script"><small>SYSADMIN • UNCLE MODE</small><div className="admin-language" role="group" aria-label="Dialogue language">{(['english','hinglish'] as const).map(lang=><button key={lang} aria-pressed={language===lang} onClick={()=>{setLanguage(lang);setLength(0);try{localStorage.setItem('trisha-language',lang)}catch{/* optional */}}}>{lang==='english'?'English only':'English + Hindi'}</button>)}</div><p className="os-dialogue" aria-live="polite">{dialogue[page].slice(0,length)}<span className="os-cursor">▌</span></p><div className="admin-actions"><button onClick={()=>{setCough(true);onCough()}}>Ahem! 🔊</button><button onClick={()=>{if(length<dialogue[page].length)setLength(dialogue[page].length);else if(page<dialogue.length-1)setPage(p=>p+1);else onEnter()}}>{page===dialogue.length-1?'Meet Trisha »':'Continue »'}</button></div><small>{page+1} / {dialogue.length}</small><button className="admin-skip" onClick={onEnter}>Skip dialogue »</button></div></div>
}
