export const FPS = 30;
export const sec = (seconds:number) => Math.round(seconds * FPS);
export const PROOF_FRAMES = sec(15);
export const timing = {trafficIn:sec(.2), junctionIn:sec(6.8), junctionFull:sec(8.4), morphIn:sec(10.1), morphOut:sec(12.1), end:PROOF_FRAMES};
