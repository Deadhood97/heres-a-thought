import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme as t, safe} from '../../theme/tokens';
import {FPS, timing} from './timing';
import {carX, count} from './traffic.mjs';
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const fade = (f:number, a:number, b:number) => interpolate(f,[a,b],[0,1],clamp);
const Line:React.FC<{x1:number;y1:number;x2:number;y2:number;color?:string}> = ({x1,y1,x2,y2,color=t.paper}) => <g><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3"/><path d={`M ${x2-13} ${y2-7} L ${x2} ${y2} L ${x2-13} ${y2+7}`} stroke={color} strokeWidth="3" fill="none"/></g>;
export const Proof:React.FC = () => {
 const f=useCurrentFrame(), seconds=f/FPS;
 const junction=fade(f,timing.junctionIn,timing.junctionIn+26);
 const morph=fade(f,timing.morphIn,timing.morphOut);
 const trafficOpacity=1-junction;
 const nodePaths=['M 180 490 L 540 710','M 180 930 L 540 710','M 540 710 L 900 710'];
 return <AbsoluteFill style={{backgroundColor:t.ink,color:t.paper,fontFamily:t.font}}>
  <div style={{position:'absolute',left:safe.left,top:104,fontSize:24,letterSpacing:5,color:t.muted}}>HERE'S A THOUGHT <span style={{color:t.amber}}> / 01</span></div>
  <div style={{position:'absolute',left:safe.left,top:185,right:safe.right,opacity:trafficOpacity}}>
   <div style={{fontSize:27,letterSpacing:4,color:t.amber,textTransform:'uppercase'}}>A curious pattern</div>
   <div style={{fontSize:78,fontWeight:600,lineHeight:1.08,letterSpacing:-2,marginTop:32}}>Cars move forward.<br/><span style={{color:t.coral}}>The jam moves back.</span></div>
   <div style={{fontSize:30,color:t.muted,marginTop:34,lineHeight:1.35}}>A wave made of slowing down.</div>
  </div>
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,opacity:trafficOpacity}}>
    <defs><clipPath id="roadclip"><rect x="0" y="650" width="1080" height="350"/></clipPath></defs>
    <rect x="0" y="694" width="1080" height="220" fill={t.road}/>
    <line x1="0" y1="720" x2="1080" y2="720" stroke={t.line} strokeWidth="3"/>
    <line x1="0" y1="888" x2="1080" y2="888" stroke={t.line} strokeWidth="3"/>
    <line x1="0" y1="804" x2="1080" y2="804" stroke={t.muted} strokeWidth="2" strokeDasharray="28 28" opacity=".45"/>
    <g clipPath="url(#roadclip)">{Array.from({length:count},(_,i)=>{const x=carX(i,seconds);return <g key={i} transform={`translate(${x} 804)`}><rect x="-13" y="-10" width="26" height="20" rx="5" fill={i%5===0?t.amber:t.paper}/><rect x="1" y="-7" width="6" height="14" rx="2" fill={t.road} opacity=".65"/></g>})}</g>
    <Line x1={300} y1={1020} x2={490} y2={1020} color={t.paper}/><text x="300" y="1075" fill={t.paper} fontSize="28">CARS</text>
    <g transform="translate(820 1180) rotate(180)"><Line x1={0} y1={0} x2={190} y2={0} color={t.coral}/></g><text x="630" y="1235" fill={t.coral} fontSize="28">CONGESTION</text>
    <text x="96" y="1430" fill={t.muted} fontSize="23" letterSpacing="1">ILLUSTRATIVE MOTION · NOT MEASURED DATA</text>
  </svg>
  <div style={{position:'absolute',left:safe.left,top:185,right:safe.right,opacity:junction}}>
   <div style={{fontSize:27,letterSpacing:4,color:t.amber,textTransform:'uppercase'}}>A shared structure</div>
   <div style={{fontSize:72,fontWeight:600,lineHeight:1.09,letterSpacing:-2,marginTop:32}}>{morph<.5?'At a junction,':'A different system.'}<br/><span style={{color:t.amber}}>{morph<.5?'flow balances.':'The same balance.'}</span></div>
  </div>
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,opacity:junction}}>
   <g transform="translate(0 250)">
    {nodePaths.map((d,i)=><g key={d}><path d={d} stroke={t.road} strokeWidth={66*(1-morph)+8*morph} strokeLinecap="round" strokeLinejoin="round" fill="none"/><path d={d} stroke={morph>.5?t.amber:t.muted} strokeWidth={3+3*morph} strokeDasharray={morph>.5?'':'15 20'} fill="none" opacity={.85}/></g>)}
    <circle cx="540" cy="710" r={9+4*morph} fill={morph>.5?t.amber:t.paper}/>
    <g fill={t.paper} fontSize="33" fontWeight="600"><text x="112" y="400">2 {morph<.5?'cars/min':'A'}</text><text x="112" y="1040">1 {morph<.5?'car/min':'A'}</text><text x="750" y="650">3 {morph<.5?'cars/min':'A'}</text></g>
    <g fill={t.amber}><path d="M342 576 l30 8 -17 19z"/><path d="M342 844 l13 -27 17 19z"/><path d="M745 699 l21 11 -21 11z"/></g>
   </g>
   <text x="96" y="1485" fill={t.muted} fontSize="27">{morph<.5?'STEADY FLOW · NO NET BUILDUP':'KIRCHHOFF’S CURRENT LAW'}</text>
   <text x="96" y="1540" fill={t.muted} fontSize="23">{morph<.5?'Illustrative average rates':'Same balance, different quantities'}</text>
  </svg>
  <div style={{position:'absolute',left:safe.left,bottom:115,fontSize:23,letterSpacing:2,color:t.muted}}>MOTION STUDY <span style={{color:t.amber}}>—</span> 15 SEC</div>
 </AbsoluteFill>;
};
