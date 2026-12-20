export const FPS = 30;
export const sec = (seconds:number) => Math.round(seconds * FPS);
export const PROOF_FRAMES = sec(15);
export const timing = {trafficIn:sec(.2), junctionIn:sec(4.8), junctionFull:sec(6.5), morphIn:sec(8), morphOut:sec(10.2), questionIn:sec(11.6), questionFull:sec(12.7), end:PROOF_FRAMES};
