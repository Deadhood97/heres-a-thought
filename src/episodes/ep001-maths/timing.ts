export const FPS = 30;
export const sec = (seconds:number) => Math.round(seconds * FPS);
export const PROOF_FRAMES = sec(20);
export const timing = {
  networkIn: sec(5.0), networkFull: sec(6.5),
  circuitIn: sec(8.4), circuitFull: sec(10.8),
  questionIn: sec(13.4), questionFull: sec(15.2), end: PROOF_FRAMES,
};
