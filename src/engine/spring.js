/** Deterministic fixed-step damped spring. Re-evaluating a frame reproduces the same result. */
export function sampleSpringAtFrame({frame,fps,initial=0,velocity=0,stiffness=110,damping=15,driver}) {
  if (!Number.isInteger(frame) || frame<0) throw new RangeError("frame must be a non-negative integer");
  if (!Number.isFinite(fps) || fps<=0) throw new RangeError("fps must be positive");
  if (typeof driver!=="function") throw new TypeError("driver must be a function");
  let position=initial, speed=velocity;
  const dt=1/fps;
  for(let i=0;i<=frame;i++){
    const target=Number(driver(i));
    if(!Number.isFinite(target)) throw new TypeError("spring driver must return a finite number");
    const acceleration=(target-position)*stiffness-speed*damping;
    speed+=acceleration*dt;
    position+=speed*dt;
  }
  return position;
}
