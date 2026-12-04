/**
 * Analytic two-bone inverse kinematics in SVG coordinates (positive Y points down).
 * Returned angles are local deltas from the rig's authored rest pose.
 */
export function solveTwoBoneIK({root,target,length1,length2,restAngle1=0,restAngle2=0,bendDirection=1}) {
  for (const [name,value] of Object.entries({length1,length2})) {
    if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} must be a positive finite number`);
  }
  const dx=target.x-root.x, dy=target.y-root.y;
  const rawDistance=Math.hypot(dx,dy);
  if (!Number.isFinite(rawDistance) || rawDistance < 1e-8) throw new RangeError("IK target must not coincide with the root");
  const min=Math.abs(length1-length2)+1e-6, max=length1+length2-1e-6;
  const distance=Math.max(min,Math.min(max,rawDistance));
  const base=Math.atan2(dy,dx);
  const cosShoulder=Math.max(-1,Math.min(1,(length1*length1+distance*distance-length2*length2)/(2*length1*distance)));
  const offset=Math.acos(cosShoulder)*(bendDirection<0?-1:1);
  const shoulder=base-offset;
  const elbowX=length1*Math.cos(shoulder), elbowY=length1*Math.sin(shoulder);
  const targetX=dx*(distance/rawDistance), targetY=dy*(distance/rawDistance);
  const elbowAbsolute=Math.atan2(targetY-elbowY,targetX-elbowX);
  const relativeElbow=elbowAbsolute-shoulder;
  const deg=180/Math.PI;
  return {
    shoulder: shoulder*deg-restAngle1,
    elbow: relativeElbow*deg-restAngle2,
    elbowPoint:{x:root.x+elbowX,y:root.y+elbowY},
    reached:{x:root.x+targetX,y:root.y+targetY},
    clamped:Math.abs(distance-rawDistance)>1e-5
  };
}
