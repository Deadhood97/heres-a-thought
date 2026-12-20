import {Camera, Circle, CubicBezier, Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, chain, createRef, createSignal, linear, waitFor} from '@motion-canvas/core';
import {Building, Car, Tree} from '../components/City';
import {carX, waveX} from '../traffic';

const paper='#F3EEE3', ink='#34413D', asphalt='#817F76', edge='#C2B7A5', coral='#CD6B56', gold='#DAA14B', pale='#F9F4E9';
const paths: {p0:[number,number];p1:[number,number];p2:[number,number];p3:[number,number]}[] = [
 {p0:[-750,-80],p1:[-470,-80],p2:[-200,-80],p3:[150,-80]},
 {p0:[-750,500],p1:[-360,500],p2:[-290,-80],p3:[150,-80]},
 {p0:[150,-80],p1:[360,-80],p2:[530,-80],p3:[750,-80]},
];
const buildings:[number,number,number,number,string,number][]=[
 [-570,-590,210,170,'#CF826B',-5],[-290,-670,180,130,'#D7AA70',4],[10,-610,260,170,'#DAAD88',0],[380,-620,180,230,'#B8B39A',3],
 [-580,250,175,145,'#D8AF7B',3],[-300,270,195,145,'#D18B72',-4],[400,250,200,155,'#D9AF83',3],[690,290,160,135,'#BFC0A2',-3],
 [-610,790,230,160,'#D7A373',-2],[-250,880,230,145,'#CA806B',4],[300,850,240,185,'#D3B792',-3],[650,740,175,155,'#C8A27D',4],
];
const trees:[number,number,number][]=[[-735,-380,32],[-485,-330,26],[-130,-440,38],[205,-390,28],[600,-390,37],[725,-600,28],[-720,80,28],[-435,80,22],[-190,75,27],[360,90,29],[650,90,26],[-730,650,28],[-430,630,35],[50,600,27],[475,640,35],[760,600,23],[-380,-900,30],[100,-950,38],[620,-900,26],[-700,1080,32],[-80,1100,36],[520,1110,30]];
export default makeScene2D(function* (view) {
 view.fill(paper);
 const camera=createRef<Camera>();
 const t=createSignal(0), cityFade=createSignal(1), wires=createSignal(0), labels=createSignal(0), units=createSignal(0), completion=createSignal(0);
 const route=(p:typeof paths[number], width:()=>number, stroke:string, opacity:()=>number, dash:number[]=[])=><CubicBezier p0={p.p0} p1={p.p1} p2={p.p2} p3={p.p3} stroke={stroke} lineWidth={width} lineCap="round" lineDash={dash} opacity={opacity}/>;
 view.add(<Camera ref={camera} zoom={1.6}>
  <Rect x={0} y={-580} width={1740} height={600} radius={60} fill="#E1E3CF" scale={cityFade} opacity={()=>cityFade()>.01?1:0}/>
  <Rect x={0} y={660} width={1740} height={1100} radius={80} fill="#E6E3D0" scale={cityFade} opacity={()=>cityFade()>.01?1:0}/>
  <Rect x={420} y={-700} width={360} height={300} radius={120} fill="#C8D7BE" scale={cityFade} opacity={()=>cityFade()>.01?1:0}/>
  <Rect x={-360} y={650} width={400} height={265} radius={95} fill="#CFDBC2" scale={cityFade} opacity={()=>cityFade()>.01?1:0}/>
  {buildings.map(([x,y,w,h,c,r])=>Building(x,y,w,h,c,r,cityFade))}
  {trees.map(([x,y,r])=>Tree(x,y,r,cityFade))}
  <Line points={[[-830,-280],[840,-280]]} stroke="#D8D3C1" lineWidth={14} lineDash={[20,20]} end={cityFade}/>
  <Line points={[[-830,1210],[840,1210]]} stroke="#D8D3C1" lineWidth={13} lineDash={[20,20]} end={cityFade}/>
  {/* All layers use the same Bézier paths; the road physically narrows into wire. */}
  {paths.map(p=>route(p,()=>166-152*wires(),edge,()=>1))}
  {paths.map(p=>route(p,()=>143-135*wires(),asphalt,()=>1))}
  {paths.map(p=>route(p,()=>3,pale,()=>cityFade()*(1-wires())>.2?1:0,[24,26]))}
  {paths.map(p=>route(p,()=>8*wires(),ink,()=>wires()>.01?1:0))}
  <Rect x={()=>waveX(t())*1.3} y={-80} width={455} height={133} radius={65} fill={coral} scale={()=>cityFade()*(1-wires())} opacity={()=>cityFade()*(1-wires())>.01?.18:0}/>
  <Rect width={1500} height={140} x={0} y={-80} clip opacity={()=>cityFade()*(1-wires())>.01?1:0}>
   {Array.from({length:28},(_,i)=>Car(()=>carX(i,t())*1.3,i===12?coral:i%5===0?gold:i%3===0?'#809D86':pale,i===12,()=>cityFade()*(1-wires())))}
  </Rect>
  <Line points={[[125,-220],[-65,-220]]} x={()=>waveX(t())*1.3} stroke={coral} lineWidth={4} endArrow arrowSize={14} scale={()=>cityFade()*(1-wires())} opacity={()=>cityFade()*(1-wires())>.01?1:0}/>
  {/* A closed return path and battery complete the circuit after the road has narrowed. */}
  <Line points={[[-750,-80],[-750,500]]} stroke={ink} lineWidth={8} end={completion} opacity={()=>completion()>.01?1:0}/>
  <Line points={[[750,-80],[840,-80],[840,680],[45,680]]} stroke={ink} lineWidth={8} radius={25} end={completion} opacity={()=>completion()>.01?1:0}/>
  <Line points={[[-45,680],[-840,680],[-840,210],[-750,210]]} stroke={ink} lineWidth={8} radius={25} end={completion} opacity={()=>completion()>.01?1:0}/>
  <Line points={[[-45,632],[-45,728]]} stroke={ink} lineWidth={8} opacity={()=>completion()>.01?1:0}/><Line points={[[45,650],[45,710]]} stroke={ink} lineWidth={8} opacity={()=>completion()>.01?1:0}/>
  <Txt x={-84} y={620} text="+" fill={ink} fontSize={36} fontWeight={700} scale={completion} opacity={()=>completion()>.01?1:0}/><Txt x={84} y={620} text="−" fill={ink} fontSize={36} fontWeight={700} scale={completion} opacity={()=>completion()>.01?1:0}/>
  {[{x:-330,y:-80,angle:0},{x:-282,y:167,angle:-49.3}].map(r=><Node x={r.x} y={r.y} rotation={r.angle} scale={completion} opacity={()=>completion()>.01?1:0}>
   <Rect width={118} height={38} fill={paper}/>
   <Line points={[[-59,0],[-42,0],[-33,-14],[-18,14],[-3,-14],[12,14],[27,-14],[42,0],[59,0]]} stroke={ink} lineWidth={7}/>
  </Node>)}
  <Circle x={-750} y={210} size={20} fill={ink} scale={completion} opacity={()=>completion()>.01?1:0}/><Circle x={150} y={-80} size={25} fill={coral} scale={completion} opacity={()=>completion()>.01?1:0}/>
  {paths.map(p=><CubicBezier p0={p.p0} p1={p.p1} p2={p.p2} p3={p.p3} start={.71} end={.75} endArrow arrowSize={22} stroke={coral} lineWidth={5} opacity={()=>completion()>.8?1:0}/>)}
  <Txt x={-470} y={-220} text="2 cars/min" fill={ink} fontSize={54} fontWeight={700} scale={()=>labels()*(1-units())} opacity={()=>labels()>.01 && units()<.99?1:0}/>
  <Txt x={-480} y={580} text="1 car/min" fill={ink} fontSize={54} fontWeight={700} scale={()=>labels()*(1-units())} opacity={()=>labels()>.01 && units()<.99?1:0}/>
  <Txt x={535} y={-220} text="3 cars/min" fill={ink} fontSize={54} fontWeight={700} scale={()=>labels()*(1-units())} opacity={()=>labels()>.01 && units()<.99?1:0}/>
  <Txt x={-470} y={-220} text="2 A" fill={ink} fontSize={62} fontWeight={700} scale={()=>labels()*units()} opacity={()=>labels()>.01 && units()>.01?1:0}/>
  <Txt x={-480} y={580} text="1 A" fill={ink} fontSize={62} fontWeight={700} scale={()=>labels()*units()} opacity={()=>labels()>.01 && units()>.01?1:0}/>
  <Txt x={535} y={-220} text="3 A" fill={ink} fontSize={62} fontWeight={700} scale={()=>labels()*units()} opacity={()=>labels()>.01 && units()>.01?1:0}/>
  <Txt x={0} y={865} text="2 + 1  =  3" fill={ink} fontSize={105} fontWeight={700} scale={completion} opacity={()=>completion()>.01?1:0}/>

 </Camera>);
 // A camera signal follows one real trajectory before the camera pulls back.
 camera().position(()=>[carX(12,t())*1.3,-80]);
 yield* all(
  t(14,14,linear),
  chain(
   waitFor(4),
   all(camera().centerOn([0,130],3.4),camera().zoom(.59,3.4),labels(1,3.4)),
   all(wires(1,2.8),cityFade(0,2.8),units(1,2.8),completion(1,2.8)),
   waitFor(3.8),
  ),
 );
});
