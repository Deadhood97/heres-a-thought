/** Kinematic example, not measured data. Same monotone map as the Remotion study. */
export function carX(index:number,t:number) {
 const s=-500+index*85+70*t;
 return s-300/(1+Math.exp(-(s+25*t-900)/160))-600;
}
export const waveX=(t:number)=>150-25*t;
