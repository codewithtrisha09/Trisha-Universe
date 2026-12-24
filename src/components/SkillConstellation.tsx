import { useState } from 'react'
import './SkillConstellation.css'

const nodes = [
 {name:'AI & ML', x:50,y:13, tools:'Python · Scikit-learn · TensorFlow · Keras', projects:'Automated Chart Classification'},
 {name:'Computer Vision',x:82,y:38,tools:'OpenCV · HOG · CNNs',projects:'Automated Chart Classification'},
 {name:'Agentic AI & RAG',x:71,y:83,tools:'Gemini · Retrieval · Citation verification',projects:'RepoMedic · CiteGuard'},
 {name:'HPC',x:29,y:83,tools:'CUDA · AVX2 · OpenMP · MPI · Linux',projects:'BioAlign-HPC (CPU, SIMD and CUDA)'},
 {name:'Software Engineering',x:18,y:38,tools:'FastAPI · Flask · Streamlit · React · Git · SQL',projects:'RepoMedic · QueryGuard'},
]
export default function SkillConstellation(){
 const [active,setActive]=useState(0)
 const node=nodes[active]
 return <div className="constellation"><div className="constellation-map" aria-label="Explore technical skills"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{nodes.map((n,i)=><line key={n.name} x1="50" y1="50" x2={n.x} y2={n.y} className={i===active?'active':''}/>)}</svg><div className="constellation-core">✦</div>{nodes.map((n,i)=><button key={n.name} type="button" style={{left:`${n.x}%`,top:`${n.y}%`}} aria-pressed={active===i} onClick={()=>setActive(i)}>{n.name}</button>)}</div><div className="constellation-detail" aria-live="polite"><span className="kicker">SKILL / 0{active+1}</span><h3>{node.name}</h3><p>{node.tools}</p><small>IN PRACTICE</small><p>{node.projects}</p><a href="#work">Explore projects ↗</a></div></div>
}