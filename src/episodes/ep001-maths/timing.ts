export const FPS = 30;
export const sec = (seconds:number) => Math.round(seconds * FPS);
export const PROOF_FRAMES = sec(15);
export const timing = {trafficIn:sec(.3), junctionIn:sec(7.3), morphIn:sec(10.3), morphOut:sec(12), end:PROOF_FRAMES};
