import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {theme as t} from '../../theme/tokens';
import {FPS, timing} from './timing';
import {carX, count, waveCenter, densitySample} from './traffic.mjs';

const ease=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
const branches=[{x:160,y:615},{x:160,y:1035},{x:920,y:825}];
const node={x:520,y:825};
const paths=branches.map((p,i)=>i===2?`M ${node.x} ${node.y} L ${p.x} ${p.y}`:`M ${p.x} ${p.y} L ${node.x} ${node.y}`);
const Arrow:React.FC<{x1:number;x2:number;y:number;color:string}> = ({x1,x2,y,color})=>{
 const direction=Math.sign(x2-x1);
 return <g stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${x1} ${y}H${x2} M${x2-direction*15} ${y-10}L${x2} ${y}L${x2-direction*15} ${y+10}`}/></g>;
};
export const Proof:React.FC=()=>{
 const f=useCurrentFrame(), s=f/FPS;
 const appear=ease(f,0,15), network=ease(f,timing.networkIn,timing.networkFull);
 const circuit=ease(f,timing.circuitIn,timing.circuitFull), question=ease(f,timing.questionIn,timing.questionFull);
 const wave=waveCenter(s), roadShift=network*150;
 // The plotted curve is derived from the same coordinate map as the cars.
 const densityPath=Array.from({length:151},(_,i)=>{
  const point=densitySample(-150+i*10,s);
  return `${i?'L':'M'}${point.x.toFixed(1)} ${(1435-(point.relativeDensity-1)*160).toFixed(1)}`;
 }).join(' ');
 const trafficAlpha=appear*(1-network), networkAlpha=network*(1-question);
 const number=ease(f,192,220), reveal=ease(f,315,345);
 const fields=[{x:190,y:1030,label:'CITIES',delay:0},{x:530,y:940,label:'BIOLOGY',delay:8},{x:865,y:1030,label:'COMPUTING',delay:16}];
 return <AbsoluteFill style={{background:t.ink}}>
 <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{fontFamily:t.font}}>
  <defs>
   <clipPath id="lane"><rect x="0" y="702" width="1080" height="175"/></clipPath>
   <clipPath id="densityPlot"><rect x="88" y="1240" width="904" height="220"/></clipPath>
   <linearGradient id="density"><stop stopColor={t.coral} stopOpacity="0"/><stop offset=".5" stopColor={t.coral} stopOpacity=".28"/><stop offset="1" stopColor={t.coral} stopOpacity="0"/></linearGradient>
  </defs>
  <g opacity={appear}>
   <text x="88" y="132" fill={t.muted} fontSize="24" fontWeight="600" letterSpacing="4">HERE'S A THOUGHT <tspan fill={t.amber}> / 01</tspan></text>
   <path d="M88 161H992" stroke={t.line} strokeWidth="2"/>
  </g>
  {/* Traffic: an overtaking pattern, not a reversed car. */}
  <g opacity={trafficAlpha} transform={`translate(0 ${-roadShift}) scale(${1+network*.12})`}>
   <text x="88" y="255" fill={t.amber} fontSize="28" letterSpacing="4" fontWeight="700">A STRANGE THING ABOUT TRAFFIC</text>
   <text x="88" y="373" fill={t.paper} fontSize="98" fontWeight="800" letterSpacing="-3">THE JAM</text>
   <g opacity={ease(f,13,31)} transform={`translate(${mix(-32,0,ease(f,13,31))} 0)`}>
    <text x="88" y="485" fill={t.coral} fontSize="98" fontWeight="800" letterSpacing="-3">MOVES BACK.</text>
   </g>
   <text x="90" y="554" fill={t.muted} fontSize="31">Even as every car moves forward.</text>
   <rect x="0" y="702" width="1080" height="175" fill="#2D3030"/>
   <g clipPath="url(#lane)">
    <rect x={wave-210} y="702" width="420" height="175" fill="url(#density)"/>
    <path d="M0 790H1080" stroke={t.line} strokeWidth="2" strokeDasharray="18 22"/>
    {Array.from({length:count},(_,i)=><g key={i} transform={`translate(${carX(i,s)} 790)`}><rect x="-19" y="-16" width="38" height="32" rx="7" fill={i%4===0?t.amber:t.paper}/><rect x="5" y="-11" width="6" height="22" rx="2" fill={t.ink} opacity=".65"/></g>)}
   </g>
   <g opacity={ease(f,33,55)}>
    <Arrow x1={120} x2={400} y={982} color={t.paper}/><text x="120" y="1034" fill={t.paper} fontSize="28" fontWeight="700" letterSpacing="2">CARS</text>
    <g transform={`translate(${wave-650} 0)`}><Arrow x1={930} x2={650} y={1132} color={t.coral}/><text x="650" y="1185" fill={t.coral} fontSize="28" fontWeight="700" letterSpacing="2">SLOW REGION</text></g>
   </g>
   <g opacity={ease(f,40,65)}>
    <text x="88" y="1244" fill={t.muted} fontSize="25" fontWeight="700" letterSpacing="2">THE WAVE: RELATIVE DENSITY</text>
    <path d="M88 1435H992" stroke={t.line} strokeWidth="3"/>
    <g clipPath="url(#densityPlot)">
     <path d={`${densityPath} L 1350 1435 L -150 1435 Z`} fill={t.coral} opacity=".15"/>
     <path d={densityPath} fill="none" stroke={t.coral} strokeWidth="6" strokeLinejoin="round"/>
     <path d={`M${wave} 1272 V1435`} fill="none" stroke={t.coral} opacity=".45" strokeWidth="2" strokeDasharray="8 10"/>
    </g>
    <text x="88" y="1510" fill={t.muted} fontSize="24">MODEL ILLUSTRATION · NOT MEASURED DATA</text>
   </g>
  </g>
  {/* The road branches stay in place as their rendering becomes circuit wires. */}
  <g opacity={networkAlpha} transform={`translate(0 ${mix(100,0,network)}) scale(${mix(.92,1,network)})`}>
   <g opacity={1-circuit} transform={`translate(0 ${circuit*-28})`}>
    <text x="88" y="258" fill={t.amber} fontSize="28" fontWeight="700" letterSpacing="4">NOW CHANGE THE SCALE</text>
    <text x="88" y="374" fill={t.paper} fontSize="90" fontWeight="800" letterSpacing="-3">A NETWORK.</text>
    <text x="88" y="446" fill={t.muted} fontSize="33">At a junction, flow has to balance*</text>
   </g>
   <g opacity={circuit} transform={`translate(0 ${(1-circuit)*45})`}>
    <text x="88" y="258" fill={t.amber} fontSize="28" fontWeight="700" letterSpacing="4">SAME STRUCTURE · NEW FIELD</text>
    <text x="88" y="373" fill={t.paper} fontSize="88" fontWeight="800" letterSpacing="-3">ELECTRIC</text>
    <text x="88" y="476" fill={t.coral} fontSize="74" fontWeight="800" letterSpacing="-2">CIRCUIT.</text>
    <text x="88" y="538" fill={t.muted} fontSize="31">Different physics. A shared structure.</text>
   </g>
   {paths.map((d,i)=><g key={d}>
    <path d={d} fill="none" stroke={t.road} strokeWidth={mix(80,11,circuit)} strokeLinecap="round" strokeLinejoin="round"/>
    <path d={d} fill="none" stroke={t.muted} strokeWidth="3" strokeDasharray="14 22" opacity={(1-circuit)*.7}/>
    <path d={d} fill="none" stroke={t.amber} strokeWidth="7" opacity={circuit} strokeLinecap="round"/>
    {Array.from({length:3},(_,j)=>{
      const phase=((s*.30+j/3+i*.09)%1+1)%1;
      const from=i===2?node:branches[i], to=i===2?branches[i]:node;
      const x=mix(from.x,to.x,phase), y=mix(from.y,to.y,phase);
      return <circle key={j} cx={x} cy={y} r={mix(8,6,circuit)} fill={i===1?t.coral:t.paper} opacity={.9}/>;
    })}
   </g>)}
   {/* A real closed DC topology: parallel branches recombine, then return through a source. */}
   <g opacity={circuit} stroke={t.amber} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M160 615 V1035 M160 825 H100 V1170 H480 M510 1170 H920 V825"/>
    <path d="M480 1133 V1207 M510 1146 V1194" stroke={t.paper}/>
    <circle cx="160" cy="825" r="9" fill={t.amber}/>
   </g>
   <g opacity={circuit} fill={t.paper} fontSize="25" fontWeight="700"><text x="450" y="1126">+</text><text x="518" y="1126">−</text></g>
   {[{x:335,y:717,angle:30.26},{x:335,y:933,angle:-30.26}].map((resistor,i)=><g key={i} opacity={circuit} transform={`translate(${resistor.x} ${resistor.y}) rotate(${resistor.angle})`}>
    <rect x="-58" y="-20" width="116" height="40" fill={t.ink}/>
    <path d="M-58 0 H-42 L-33 -14 L-18 14 L-3 -14 L12 14 L27 -14 L42 0 H58" stroke={t.amber} strokeWidth="6" fill="none" strokeLinejoin="round"/>
   </g>)}
   <circle cx={node.x} cy={node.y} r={mix(12,18,circuit)} fill={t.amber}/>
   <circle cx={node.x} cy={node.y} r={mix(30,52,circuit)} fill="none" stroke={t.amber} strokeWidth="3" opacity={.15+.15*Math.sin(s*3)}/>
   <g opacity={number}>
    <g opacity={1-circuit} fill={t.paper} fontSize="30" fontWeight="700"><text x="92" y="568">2 cars/min</text><text x="92" y="1135">1 car/min</text><text x="764" y="760">3 cars/min</text></g>
    <g opacity={circuit} fill={t.paper} fontSize="33" fontWeight="700"><text x="92" y="568">2 A</text><text x="92" y="1135">1 A</text><text x="805" y="760">3 A</text></g>
   </g>
   <path d="M88 1234H992" stroke={t.line} strokeWidth="2"/>
   <g opacity={1-circuit}>
    <text x="88" y="1324" fill={t.paper} fontSize="58" fontWeight="700">FLOW IN = FLOW OUT</text>
    <text x="88" y="1394" fill={t.muted} fontSize="28">*Steady flow, no net buildup</text>
   </g>
   <g opacity={circuit}>
    <text x="88" y="1324" fill={t.paper} fontSize="58" fontWeight="700">Σ I<tspan baselineShift="sub" fontSize="30">in</tspan> = Σ I<tspan baselineShift="sub" fontSize="30">out</tspan></text>
    <text x="88" y="1394" fill={t.muted} fontSize="28">Kirchhoff's current law</text>
   </g>
   <text x="88" y="1498" fill={t.muted} fontSize="24">ILLUSTRATIVE RATES · DIFFERENT QUANTITIES</text>
  </g>
  {/* Expand the shared node into possible destinations for an idea. */}
  <g opacity={question}>
   <text x="88" y="255" fill={t.amber} fontSize="28" fontWeight="700" letterSpacing="4">THE BIGGER QUESTION</text>
   <text x={mix(130,88,question)} y="370" fill={t.paper} fontSize="76" fontWeight="800" letterSpacing="-2">WHERE ELSE</text>
   <text x={mix(160,88,question)} y="466" fill={t.paper} fontSize="76" fontWeight="800" letterSpacing="-2">CAN AN IDEA</text>
   <text x={mix(190,88,question)} y="562" fill={t.coral} fontSize="76" fontWeight="800" letterSpacing="-2">TRAVEL?</text>
   <circle cx="530" cy="740" r={mix(15,25,reveal)} fill={t.amber}/>
   {fields.map((field,i)=>{
    const p=ease(f,410+field.delay,445+field.delay), r=mix(8,69,p);
    return <g key={field.label} opacity={p}>
     <path d={`M530 740 L${field.x} ${field.y}`} fill="none" stroke={t.line} strokeWidth="4" strokeDasharray="8 13"/>
     <circle cx={field.x} cy={field.y} r={r} fill="#2D3030" stroke={i===1?t.coral:t.amber} strokeWidth="4"/>
     <circle cx={field.x} cy={field.y} r="8" fill={i===1?t.coral:t.amber}/>
     <text x={field.x} y={field.y+118} fill={t.paper} fontSize="25" fontWeight="700" textAnchor="middle" letterSpacing="2">{field.label}</text>
    </g>;
   })}
   <text x="88" y="1435" fill={t.muted} fontSize="33">Different worlds. Unexpected connections.</text>
  </g>
  <text x="88" y="1780" fill={t.muted} fontSize="23" letterSpacing="2">MOTION STUDY <tspan fill={t.amber}>—</tspan> 20 SEC</text>
 </svg>
 </AbsoluteFill>;
};
