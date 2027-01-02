"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

const chapters = [
  { name:"Intake", title:"A new lead enters the system.", detail:"A fictional CSV record for Northstar Studio is captured with contact and company details.", value:"CSV row · Northstar Studio", x:160, y:185, color:"#e8b756" },
  { name:"Qualify", title:"Context helps prioritize it.", detail:"The sample company context and buying signals are reviewed before outreach.", value:"Qualified · Review required", x:416, y:185, color:"#8ab3e1" },
  { name:"Record", title:"The conversation stays connected.", detail:"A sample lead record keeps the qualification context and an outreach draft together.", value:"Lead record · Draft prepared", x:672, y:185, color:"#f19f89" },
  { name:"Next action", title:"A clear follow-up is ready.", detail:"A fictional follow-up task is ready for review. Nothing is sent from this example.", value:"Follow-up task · Pending review", x:928, y:185, color:"#9bc697" },
] as const;

export default function FlowFactory() {
  const [stage,setStage]=useState(0);
  const tokenRef=useRef<SVGCircleElement>(null);
  const lastRef=useRef(0);
  const wrapperRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const node=tokenRef.current;
    if(!node)return;
    const from=chapters[lastRef.current];
    const to=chapters[stage];
    lastRef.current=stage;
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled=false;
    let animation:{revert:()=>unknown}|undefined;
    const finish=()=>{node.setAttribute("cx",String(to.x));node.setAttribute("cy",String(to.y));node.setAttribute("fill",to.color);};
    if(reduce.matches||from.x===to.x){finish();return;}
    import("animejs").then(({animate})=>{
      if(cancelled)return;
      animation=animate(node,{cx:[from.x,to.x],cy:[from.y,to.y],fill:[from.color,to.color],duration:750,ease:"inOutQuad",onComplete:finish});
      wrapperRef.current?.setAttribute("data-motion-engine","animejs");
    }).catch(finish);
    const skip=()=>{if(reduce.matches){animation?.revert();finish();}};
    reduce.addEventListener("change",skip);
    return()=>{cancelled=true;reduce.removeEventListener("change",skip);animation?.revert();finish();};
  },[stage]);
  const current=chapters[stage];
  return <div className="lf-factory" ref={wrapperRef} id="factory" aria-label="Interactive example of a lead moving through four stages">
    <div className="lf-factory-top"><span><i/> THE LEAD MACHINE</span><span>INTERACTIVE EXAMPLE • FICTIONAL DATA</span></div>
    <svg className="lf-factory-machine" viewBox="0 0 1120 344" aria-hidden="true">
      <defs>
        <pattern id="lf-blueprint" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#d8e1de" strokeWidth="1"/></pattern>
        <pattern id="lf-belt-lines" width="19" height="13" patternUnits="userSpaceOnUse"><path d="M 0 1 L 0 12" stroke="#abb9b6" strokeWidth="2"/></pattern>
      </defs>
      <rect width="1120" height="344" fill="#f5f9f7"/><rect width="1120" height="344" fill="url(#lf-blueprint)"/>
      <path d="M0 320H1120" stroke="#aabbb6" strokeWidth="2"/>
      <path d="M160 185H928" stroke="#d8e1dc" strokeWidth="45" strokeLinecap="round"/>
      <path d="M160 185H928" stroke="#2a4747" strokeWidth="2" strokeDasharray="9 12" strokeLinecap="round"/>
      {[288,544,800].map(x=><g key={x}><rect x={x-39} y="173" width="78" height="24" rx="7" fill="url(#lf-belt-lines)" stroke="#55716e" strokeWidth="1.6"/><circle cx={x} cy="185" r="4" fill="#456760"/></g>)}
      {[160,416,672,928].map((x,i)=><g key={x}>
        <rect x={x-84} y="285" width="168" height="15" rx="6" fill="#b4c4bd"/>
        <path d={`M${x-64} 285V263M${x+64} 285V263`} stroke="#44655b" strokeWidth="5"/>
        <rect x={x-84} y="80" width="168" height="183" rx="12" fill={["#f8d994","#b7d3f0","#f6c0b0","#bdddb8"][i]} stroke="#233d38" strokeWidth="2.5"/>
        <rect x={x-71} y="94" width="142" height="25" rx="4" fill="#fbfaf5" stroke="#233d38" strokeWidth="1.5"/>
        <circle cx={x-58} cy="106.5" r="4" fill={chapters[i].color} stroke="#233d38" strokeWidth="1"/>
        <text x={x-48} y="110" fill="#213c35" fontFamily="monospace" fontSize="12" fontWeight="700">0{i+1} · {chapters[i].name.toUpperCase()}</text>
        <rect x={x-69} y="129" width="138" height="99" rx="6" fill="#fffcf1" stroke="#28483c" strokeWidth="1.5"/>
        {i===0&&<g><rect x={x-47} y="141" width="95" height="73" rx="3" fill="#fffdf5" stroke="#725b23" strokeWidth="1.8"/><path d={`M${x-47} 156h95M${x-47} 168h95M${x-47} 180h95M${x-47} 192h95M${x-11} 156v58M${x+20} 156v58`} stroke="#b49a58" strokeWidth="1"/><rect x={x-43} y="145" width="38" height="9" rx="2" fill="#f6d486"/><path d={`M${x-9} 145h48`} stroke="#806c36" strokeWidth="2"/></g>}
        {i===1&&<g><circle cx={x-8} cy="170" r="29" fill="#dceaf6" stroke="#476b91" strokeWidth="3"/><circle cx={x-8} cy="170" r="19" fill="#fff" stroke="#476b91" strokeWidth="1"/><path d={`M${x-8} 170l19 -14M${x+13} 194l18 18`} stroke="#3c6b97" strokeWidth="5" strokeLinecap="round"/><path d={`M${x-47} 207h25M${x-47} 198h20`} stroke="#9db5c7" strokeWidth="3" strokeLinecap="round"/></g>}
        {i===2&&<g><rect x={x-47} y="142" width="95" height="69" rx="6" fill="#fff8f5" stroke="#ba7163" strokeWidth="1.8"/><circle cx={x-27} cy="159" r="8" fill="#e7a69b"/><path d={`M${x-13} 155h48M${x-13} 163h32M${x-37} 181h72M${x-37} 190h60M${x-37} 199h40`} stroke="#a36c67" strokeWidth="3" strokeLinecap="round"/><rect x={x-7} y="144" width="49" height="5" rx="2" fill="#f4c5b9"/></g>}
        {i===3&&<g><rect x={x-40} y="142" width="80" height="72" rx="6" fill="#f6fff3" stroke="#628258" strokeWidth="1.8"/><path d={`M${x-40} 158h80M${x-22} 138v13M${x+22} 138v13`} stroke="#5c8358" strokeWidth="3" strokeLinecap="round"/><circle cx={x} cy="185" r="19" fill="#dcecd5" stroke="#699268" strokeWidth="2"/><path d={`M${x-9} 185l7 7 13-15`} fill="none" stroke="#466c40" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/></g>}
        <rect x={x-56} y="238" width="112" height="12" rx="5" fill="#29473e" opacity=".85"/>
        <circle cx={x-44} cy="244" r="3" fill="#eff8e8"/><circle cx={x-34} cy="244" r="3" fill="#eff8e8" opacity=".6"/>
        {stage===i&&<rect x={x-92} y="72" width="184" height="199" rx="16" stroke="#2a544b" strokeDasharray="5 6" strokeWidth="2" fill="none"/>}
      </g>)}
      <path d="M12 56H65v-16h95v32M928 72v-32h106v16h70" fill="none" stroke="#698c7b" strokeWidth="2" strokeDasharray="5 5"/>
      <circle cx="12" cy="56" r="4" fill="#698c7b"/><circle cx="1104" cy="56" r="4" fill="#698c7b"/>
      <circle ref={tokenRef} cx={chapters[0].x} cy={chapters[0].y} r="12" fill={chapters[0].color} stroke="#233d38" strokeWidth="2.5"/>
      <text x="16" y="24" fontFamily="monospace" fontSize="12" fill="#4a6b61">LEADFLOW / SYSTEM DIAGRAM</text>
      <text x="1104" y="24" textAnchor="end" fontFamily="monospace" fontSize="12" fill="#4a6b61">01 — 04</text>
    </svg>
    <div className="lf-factory-mobile" aria-hidden="true">{chapters.map((item,i)=><div key={item.name} className={i===stage?"active":""}><span style={{background:item.color}}>0{i+1}</span><b>{item.name}</b><small>{i===stage?"Current stage":" "}</small></div>)}</div>
    <div className="lf-factory-results">
      <div className="lf-factory-status" aria-live="polite"><span>STEP 0{stage+1} / 04 · {current.name.toUpperCase()}</span><strong>{current.title}</strong><p>{current.detail}</p></div>
      <div className="lf-factory-actions"><div className="lf-factory-output"><CheckCircle2 size={19}/><span>{current.value}</span></div><div><button type="button" aria-label="Previous sample stage" disabled={stage===0} onClick={()=>setStage(v=>v-1)}><ChevronLeft size={18}/></button>{stage===3?<button type="button" onClick={()=>setStage(0)}><RotateCcw size={15}/> Restart sample</button>:<button type="button" onClick={()=>setStage(v=>v+1)}>Next sample step <ArrowRight size={16}/></button>}<button type="button" aria-label="Next sample stage" disabled={stage===3} onClick={()=>setStage(v=>v+1)}><ChevronRight size={18}/></button></div></div>
    </div>
  </div>
}
