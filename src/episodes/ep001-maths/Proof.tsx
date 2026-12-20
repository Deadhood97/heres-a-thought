import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {theme as t} from '../../theme/tokens';
import {FPS, timing} from './timing';
import {carX, count, waveCenter} from './traffic.mjs';

const ease = (f:number, a:number, b:number) => interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const paths=['M 175 620 L 510 820','M 175 1020 L 510 820','M 510 820 L 880 820'];
const labelStyle = {fontFamily:t.font, fontSize:28, letterSpacing:2, fontWeight:600} as const;
const titleStyle = {fontFamily:t.font, fontSize:69, fontWeight:600, letterSpacing:-1.5} as const;
const Arrow:React.FC<{x1:number;x2:number;y:number;color:string}> = ({x1,x2,y,color}) => {
 const sign=Math.sign(x2-x1);
 return <g stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1={x1} y1={y} x2={x2} y2={y}/><path d={`M ${x2-sign*15} ${y-10} L ${x2} ${y} L ${x2-sign*15} ${y+10}`}/></g>;
};
export const Proof:React.FC = () => {
 const f=useCurrentFrame(), s=f/FPS;
 const inFrame=ease(f,0,18), junction=ease(f,timing.junctionIn,timing.junctionFull), morph=ease(f,timing.morphIn,timing.morphOut);
 const wave=waveCenter(s), question=ease(f,timing.questionIn,timing.questionFull);
 return <AbsoluteFill style={{background:t.ink}}>
 <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{fontFamily:t.font}}>
  <defs><clipPath id="road"><rect x="96" y="662" width="888" height="172" rx="6"/></clipPath><linearGradient id="wave"><stop stopColor={t.coral} stopOpacity="0"/><stop offset=".5" stopColor={t.coral} stopOpacity=".19"/><stop offset="1" stopColor={t.coral} stopOpacity="0"/></linearGradient></defs>
  <g opacity={inFrame}>
   <text x="96" y="130" fill={t.muted} style={{...labelStyle,fontSize:23,letterSpacing:4}}>HERE'S A THOUGHT <tspan fill={t.amber}> / 01</tspan></text>
   <line x1="96" x2="984" y1="164" y2="164" stroke={t.line} strokeWidth="2"/>
  </g>
  <g opacity={inFrame*(1-junction)}>
   <text x="96" y="254" fill={t.amber} style={labelStyle}>01 / TRAFFIC AS FLOW</text>
   <text x="96" y="355" fill={t.paper} style={titleStyle}>A road can behave</text>
   <text x="96" y="442" fill={t.paper} style={titleStyle}>like a wave.</text>
   <text x="96" y="515" fill={t.muted} fontSize="32">Cars travel forward; congestion travels back.</text>
   <rect x="96" y="662" width="888" height="172" rx="6" fill="#25282A" stroke={t.line} strokeWidth="2"/>
   <g clipPath="url(#road)">
    <rect x={wave-190} y="662" width="380" height="172" fill="url(#wave)"/>
    <line x1="0" y1="748" x2="1080" y2="748" stroke={t.line} strokeWidth="2" strokeDasharray="14 20" opacity=".4"/>
    {Array.from({length:count},(_,i)=><g key={i} transform={`translate(${carX(i,s)} 748)`}><rect x="-19" y="-16" width="38" height="32" rx="8" fill={i%4===0?t.amber:t.paper}/><rect x="5" y="-11" width="6" height="22" rx="2" fill={t.ink} opacity=".72"/></g>)}
   </g>
   <Arrow x1={120} x2={360} y={913} color={t.paper}/><text x="120" y="968" fill={t.paper} style={labelStyle}>VEHICLE MOTION</text>
   <Arrow x1={945} x2={705} y={1080} color={t.coral}/><text x="705" y="1135" fill={t.coral} style={labelStyle}>SLOW REGION</text>
   <line x1="96" x2="984" y1="1260" y2="1260" stroke={t.line} strokeWidth="2"/>
   <text x="96" y="1326" fill={t.paper} fontSize="35">Local spacing decreases.</text>
   <text x="96" y="1382" fill={t.muted} fontSize="30">The pattern travels upstream.</text>
   <text x="96" y="1485" fill={t.muted} fontSize="25">ILLUSTRATIVE KINEMATICS · NOT MEASURED DATA</text>
  </g>
  <g opacity={junction}>
   <text x="96" y="254" fill={t.amber} style={labelStyle}>02 / A SHARED STRUCTURE</text>
   <g opacity={1-morph}>
    <text x="96" y="355" fill={t.paper} style={titleStyle}>Change the scale.</text>
    <text x="96" y="442" fill={t.paper} style={titleStyle}>See a network.</text>
    <text x="96" y="515" fill={t.muted} fontSize="32">At a junction, flow can balance.</text>
   </g>
   <g opacity={morph}>
    <text x="96" y="355" fill={t.paper} style={titleStyle}>Change the field.</text>
    <text x="96" y="442" fill={t.paper} style={titleStyle}>See the same idea.</text>
    <text x="96" y="515" fill={t.muted} fontSize="32">Different systems. A shared structure.</text>
   </g>
   <g>
    {paths.map((d,i)=><g key={d}><path d={d} fill="none" stroke={t.road} strokeWidth={70-58*morph} strokeLinecap="round" strokeLinejoin="round"/><path d={d} fill="none" stroke={t.muted} opacity={(1-morph)*.8} strokeWidth="3" strokeDasharray="12 20"/><path d={d} fill="none" stroke={t.amber} opacity={morph} strokeWidth="6" strokeLinecap="round"/></g>)}
    <circle cx="510" cy="820" r={8+5*morph} fill={t.paper}/>
    <path d="M323 700 l26 4 -13 22z M323 940 l13 -26 13 22z M727 807 l24 13 -24 13z" fill={t.amber}/>
   </g>
   <g fill={t.paper} fontSize="35" fontWeight="600">
    <g opacity={1-morph}><text x="112" y="571">2 cars/min</text><text x="112" y="1112">1 car/min</text><text x="755" y="764">3 cars/min</text></g>
    <g opacity={morph}><text x="112" y="571">2 A</text><text x="112" y="1112">1 A</text><text x="755" y="764">3 A</text></g>
   </g>
   <line x1="96" x2="984" y1="1210" y2="1210" stroke={t.line} strokeWidth="2"/>
   <g opacity={1-question}><g opacity={1-morph}><text x="96" y="1290" fill={t.amber} fontSize="42">q<tspan baselineShift="sub" fontSize="26">in</tspan> = q<tspan baselineShift="sub" fontSize="26">out</tspan></text></g>
   <g opacity={morph}><text x="96" y="1290" fill={t.amber} fontSize="42">Σ I<tspan baselineShift="sub" fontSize="26">in</tspan> = Σ I<tspan baselineShift="sub" fontSize="26">out</tspan></text></g>
   <text x="96" y="1380" fill={t.paper} fontSize="64" fontWeight="600">2 <tspan fill={t.muted}>+</tspan> 1 <tspan fill={t.muted}>=</tspan> 3</text>
   <g opacity={1-morph}><text x="96" y="1448" fill={t.muted} fontSize="30">cars/min · steady flow, no net buildup</text></g>
   <g opacity={morph}><text x="96" y="1448" fill={t.muted} fontSize="30">amperes · Kirchhoff's current law</text></g>
   <text x="96" y="1530" fill={t.muted} fontSize="25">ILLUSTRATIVE RATES · DIFFERENT QUANTITIES</text></g>
   <g opacity={question}>
    <text x="96" y="1310" fill={t.amber} fontSize="27" fontWeight="600" letterSpacing="3">THE BIGGER QUESTION</text>
    <text x="96" y="1400" fill={t.paper} fontSize="55" fontWeight="600">Where else could</text>
    <text x="96" y="1472" fill={t.paper} fontSize="55" fontWeight="600">an idea travel?</text>
   </g>
  </g>
  <text x="96" y="1780" fill={t.muted} fontSize="23" letterSpacing="2">MOTION STUDY <tspan fill={t.amber}>—</tspan> 15 SEC</text>
 </svg>
 </AbsoluteFill>;
};
