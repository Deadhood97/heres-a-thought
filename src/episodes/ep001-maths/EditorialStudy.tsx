import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {carX, count, waveCenter} from './traffic.mjs';

const FPS=30;
const ease=(frame:number,start:number,end:number)=>interpolate(frame,[start*FPS,end*FPS],[0,1],{easing:Easing.inOut(Easing.cubic),extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const lerp=(a:number,b:number,p:number)=>a+(b-a)*p;
const ink='#28322F', paper='#F2EDE3', road='#C0BBB0', line='#9C9B90', coral='#C56350', amber='#C98B37', sage='#718873';
const xDisplay=(x:number)=>540+(x-540)*1.45;
const Car:React.FC<{x:number; colour:string; tracked?:boolean}>=({x,colour,tracked=false})=><g transform={`translate(${x} 900) scale(1.45)`}>
  {tracked&&<><circle r="29" fill="none" stroke={coral} strokeWidth="1.6" opacity=".8"/><circle r="34" fill="none" stroke={coral} strokeWidth=".7" opacity=".45"/></>}
  <rect x="-15" y="-14.5" width="10" height="3" rx="1.5" fill={ink}/><rect x="6" y="-14.5" width="10" height="3" rx="1.5" fill={ink}/>
  <rect x="-15" y="11.5" width="10" height="3" rx="1.5" fill={ink}/><rect x="6" y="11.5" width="10" height="3" rx="1.5" fill={ink}/>
  <rect x="-19" y="-12" width="38" height="24" rx="7" fill={colour} stroke={ink} strokeWidth=".9"/>
  <path d="M-4 -9 H5 Q9 -9 11 -6 V6 Q9 9 5 9 H-4 Q-9 9 -10 5 V-5 Q-9 -9 -4 -9Z" fill={paper} opacity=".68"/>
  <path d="M10 -8 V8" stroke={ink} strokeWidth="1.2" opacity=".6"/>
  <path d="M17 -7 V-4 M17 4 V7" stroke="#F5D491" strokeWidth="1.5"/>
 </g>;
export const EditorialStudy:React.FC=()=>{
 const f=useCurrentFrame(), seconds=f/FPS;
 const zoomOut=ease(f,2.6,5.8), branch=ease(f,3.6,6.5), wire=ease(f,6.1,9.0), close=ease(f,7.6,9.5);
 const label=ease(f,4.8,6.0), units=ease(f,6.5,8.7), trafficFade=1-ease(f,4.3,5.5);
 const arrowIn=ease(f,.7,1.5), arrowOut=1-ease(f,3.7,4.8);
 const centerY=900, dy=250*branch, upperY=centerY-dy, lowerY=centerY+dy;
 const roadPaths=[`M 100 ${upperY} L 540 ${centerY}`,`M 100 ${lowerY} L 540 ${centerY}`,`M 540 ${centerY} L 980 ${centerY}`];
 const activeCar=xDisplay(carX(12,seconds)), initialCar=xDisplay(carX(12,0));
 const pan=-(activeCar-initialCar)*.72*(1-zoomOut), scale=lerp(1.47,1,zoomOut);
 const wave=xDisplay(waveCenter(seconds));
 const values=[{x:118,y:upperY-92,car:'2 cars/min',amp:'2 A'}, {x:118,y:lowerY+125,car:'1 car/min',amp:'1 A'}, {x:751,y:790,car:'3 cars/min',amp:'3 A'}];
 return <AbsoluteFill style={{backgroundColor:paper}}><svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{fontFamily:'Arial, Helvetica, sans-serif'}}>
  <defs>
   <pattern id="paper-grain" width="73" height="67" patternUnits="userSpaceOnUse"><circle cx="11" cy="17" r=".8" fill={ink}/><circle cx="54" cy="43" r=".7" fill={coral}/><circle cx="31" cy="59" r=".55" fill={ink}/><circle cx="68" cy="7" r=".55" fill={ink}/></pattern>
   <clipPath id="single-lane"><rect x="100" y="824" width="880" height="152"/></clipPath>
   <linearGradient id="congestion" x1="0" x2="1"><stop stopColor={coral} stopOpacity="0"/><stop offset=".5" stopColor={coral} stopOpacity=".22"/><stop offset="1" stopColor={coral} stopOpacity="0"/></linearGradient>
  </defs>
  <rect width="1080" height="1920" fill={paper}/><rect width="1080" height="1920" fill="url(#paper-grain)" opacity=".18"/>
  <g transform={`translate(540 900) scale(${scale}) translate(-540 -900) translate(${pan} 0)`}>
   {/* A single roadway branches; the very same paths contract into wires. */}
   {roadPaths.map((d,i)=><path key={`edge-${i}`} d={d} stroke={ink} strokeWidth={lerp(162,13,wire)} fill="none" strokeLinecap="round" strokeLinejoin="round"/>)}
   {roadPaths.map((d,i)=><path key={`surface-${i}`} d={d} stroke={road} strokeWidth={lerp(152,7,wire)} fill="none" strokeLinecap="round" strokeLinejoin="round"/>)}
   {roadPaths.map((d,i)=><path key={`mark-${i}`} d={d} stroke={paper} strokeWidth="2" strokeDasharray="20 22" fill="none" opacity={(1-wire)*.34}/>)}
   {roadPaths.map((d,i)=><path key={`wire-${i}`} d={d} stroke={ink} strokeWidth="7" fill="none" strokeLinecap="round" opacity={wire}/>)}
   <g opacity={trafficFade}>
    <g clipPath="url(#single-lane)"><rect x={wave-300} y="824" width="600" height="152" fill="url(#congestion)"/>
    {Array.from({length:count},(_,i)=><Car key={i} x={xDisplay(carX(i,seconds))} colour={i===12?coral:i%5===0?amber:i%3===0?sage:paper} tracked={i===12}/>)}</g>
    <g opacity={arrowIn*arrowOut} transform={`translate(${wave} 0)`}>
     <path d="M105 749 H-105 M-87 737 L-105 749 L-87 761" fill="none" stroke={coral} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
     <text x="0" y="722" textAnchor="middle" fill={coral} fontSize="24" fontWeight="700" letterSpacing="2">CONGESTION</text>
    </g>
   </g>
   {/* The closed return and source grow from the new wire endpoints. */}
   <g opacity={close} fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
    <path d={`M100 ${upperY} V${lowerY} M100 900 H30 V1390 H510 M560 1390 H1040 V900 H980`} strokeDasharray="1" strokeDashoffset={1-close} pathLength="1"/>
    <path d="M510 1356 V1424 M560 1369 V1411"/>
    <circle cx="100" cy="900" r="9" fill={ink}/><circle cx="540" cy="900" r="9" fill={ink}/>
   </g>
   <g opacity={close} fill={ink} fontSize="25" fontWeight="700"><text x="482" y="1357">+</text><text x="571" y="1357">−</text></g>
   {[{x:320,y:775,angle:29.6},{x:320,y:1025,angle:-29.6}].map((r,i)=><g key={i} opacity={close} transform={`translate(${r.x} ${r.y}) rotate(${r.angle})`}>
    <rect x="-60" y="-20" width="120" height="40" fill={paper}/><path d="M-60 0 H-43 L-34 -14 L-19 14 L-4 -14 L11 14 L26 -14 L42 0 H60" fill="none" stroke={ink} strokeWidth="6" strokeLinejoin="round"/>
   </g>)}
   {/* Direction arrows preserve the flow interpretation during the morph. */}
   <g opacity={label} fill={coral}>
    <path d="M-13 -9 L14 0 L-13 9 Z" transform={`translate(435 ${900-dy*(105/440)}) rotate(${Math.atan2(dy,440)*180/Math.PI})`}/>
    <path d="M-13 -9 L14 0 L-13 9 Z" transform={`translate(435 ${900+dy*(105/440)}) rotate(${-Math.atan2(dy,440)*180/Math.PI})`}/>
    <path d="M-13 -9 L14 0 L-13 9 Z" transform="translate(780 900)"/>
   </g>
   {/* Only units change; positions and numbers stay attached to the same branches. */}
   <g opacity={label} fill={ink} fontSize="38" fontWeight="600" letterSpacing="-1">
    {values.map((v,i)=><g key={i}>
     <text x={v.x} y={v.y} opacity={1-units}>{v.car}</text><text x={v.x} y={v.y} opacity={units}>{v.amp}</text>
    </g>)}
   </g>
   <g opacity={close} fill={coral}><circle cx="540" cy="900" r="13"/><circle cx="540" cy="900" r="26" fill="none" stroke={coral} strokeWidth="2"/></g>
  </g>
  <g opacity={ease(f,8.5,10.0)} fill={ink}>
   <text x="105" y="1550" fontSize="100" fontWeight="600" letterSpacing="-4">2 + 1 <tspan fill={coral}>=</tspan> 3</text>
  </g>
 </svg></AbsoluteFill>;
};
