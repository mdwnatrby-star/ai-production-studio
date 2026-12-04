/**
 * Build a smooth, closed SVG outline around an articulated limb centerline.
 * Points and radii are in character-local SVG coordinates. The returned path
 * can replace a rigid cut-out limb when an art rig supplies its skinning points.
 */
export function buildLimbMesh(points, radii, { tension = 0.35, samplesPerSegment = 6 } = {}) {
  if (!Array.isArray(points) || points.length < 2 || points.some(p => !Number.isFinite(p.x) || !Number.isFinite(p.y)))
    throw new TypeError("A limb needs at least two finite centerline points");
  if (!Array.isArray(radii) || radii.length !== points.length || radii.some(r => !Number.isFinite(r) || r <= 0))
    throw new RangeError("Each centerline point needs a positive finite radius");
  if (!Number.isInteger(samplesPerSegment) || samplesPerSegment < 1) throw new RangeError("samplesPerSegment must be a positive integer");
  const sample = (i, t) => {
    const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
    const t2=t*t,t3=t2*t;
    const coord=k=>0.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3);
    return {x:coord("x"),y:coord("y"),r:radii[i]+(radii[i+1]-radii[i])*t};
  };
  const center=[];
  for(let i=0;i<points.length-1;i++) for(let s=0;s<samplesPerSegment;s++) center.push(sample(i,s/samplesPerSegment));
  center.push({...points.at(-1),r:radii.at(-1)});
  const left=[],right=[];
  center.forEach((p,i)=>{
    const a=center[Math.max(0,i-1)],b=center[Math.min(center.length-1,i+1)];
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
    left.push({x:p.x+nx*p.r,y:p.y+ny*p.r});right.push({x:p.x-nx*p.r,y:p.y-ny*p.r});
  });
  const fmt=p=>`${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  const all=[...left,...right.reverse()];
  return "M "+fmt(all[0])+" "+all.slice(1).map(p=>"L "+fmt(p)).join(" ")+" Z";
}

/** Blend an articulated centerline toward solved joint positions without changing its authored radii. */
export function deformLimb(points, radii, jointTargets, weight = 1) {
  if (!Array.isArray(jointTargets) || jointTargets.length !== points.length) throw new RangeError("jointTargets must match centerline length");
  if (!Number.isFinite(weight) || weight < 0 || weight > 1) throw new RangeError("weight must be between 0 and 1");
  return { points: points.map((p,i)=>({x:p.x+(jointTargets[i].x-p.x)*weight,y:p.y+(jointTargets[i].y-p.y)*weight})), radii:[...radii] };
}
