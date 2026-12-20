import {Circle, Line, Node, Rect} from '@motion-canvas/2d';

const ink='#34413D', cream='#F4EEE2';
/** Small, independently art-directable overhead building. */
export function Building(x:number,y:number,w:number,h:number,roof:string,turn=0,opacity:()=>number=()=>1) {
 return <Node x={x} y={y} rotation={turn} scale={opacity} opacity={()=>opacity()>.01?1:0}>
  <Rect x={8} y={11} width={w} height={h} radius={10} fill="#B7AF9D" opacity={.30}/>
  <Rect width={w} height={h} radius={10} fill={roof} stroke={ink} lineWidth={3}/>
  <Rect x={-w*.1} y={-h*.12} width={w*.62} height={h*.46} radius={5} fill={cream} opacity={.34}/>
  {[-1,0,1].map((i)=><Rect x={i*w*.21} y={h*.24} width={w*.12} height={h*.12} radius={2} fill="#526A65" opacity={.72}/>)}
 </Node>;
}
export function Tree(x:number,y:number,r:number,opacity:()=>number=()=>1) {
 return <Node x={x} y={y} scale={opacity} opacity={()=>opacity()>.01?1:0}>
  <Circle x={5} y={7} size={r*2.1} fill="#8A9D87" opacity={.32}/>
  <Circle size={r*2} fill="#8DAA88" stroke="#587560" lineWidth={2}/>
  <Circle x={-r*.3} y={-r*.3} size={r*.6} fill="#C2CFAB" opacity={.65}/>
 </Node>;
}
/** Overhead car: length follows the tested 38-unit kinematic envelope. */
export function Car(x:()=>number, color:string, highlight=false, appearance:()=>number=()=>1) {
 return <Node x={x} y={0} scale={()=>1.3*appearance()}>
  {highlight&&<Circle size={68} stroke="#CB6A53" lineWidth={2} opacity={.72}/>}
  <Rect width={38} height={27} radius={7} fill={color} stroke={ink} lineWidth={2}/>
  <Rect x={1} width={18} height={20} radius={4} fill={cream} opacity={.7}/>
  <Line points={[[9,-9],[9,9]]} stroke={ink} lineWidth={1.5}/>
  <Rect x={17} y={-6} width={3} height={4} radius={1} fill="#F6DF9F"/>
  <Rect x={17} y={6} width={3} height={4} radius={1} fill="#F6DF9F"/>
 </Node>;
}
