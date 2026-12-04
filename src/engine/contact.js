/** Deterministic circle-proxy contact resolution in shared scene coordinates. */
export function resolveCircleContact(a,b,{slop=0.001}={}){
 for(const [name,p] of Object.entries({a,b}))if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.radius)||p.radius<=0)throw new TypeError(`${name} needs finite coordinates and positive radius`);
 const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),minimum=a.radius+b.radius;
 if(d>=minimum-slop)return {a:{x:a.x,y:a.y},b:{x:b.x,y:b.y},colliding:false,penetration:0};
 const nx=d>1e-8?dx/d:1,ny=d>1e-8?dy/d:0,penetration=minimum-d;
 return {a:{x:a.x-nx*penetration/2,y:a.y-ny*penetration/2},b:{x:b.x+nx*penetration/2,y:b.y+ny*penetration/2},colliding:true,penetration};
}
/** Clamp a hand target to a circular personal-space boundary around another character. */
export function constrainTargetToReach(target,origin,maxReach){
 if(!Number.isFinite(maxReach)||maxReach<=0)throw new RangeError("maxReach must be positive");
 const dx=target.x-origin.x,dy=target.y-origin.y,d=Math.hypot(dx,dy);
 if(d<=maxReach||d===0)return {x:target.x,y:target.y,clamped:false};
 return {x:origin.x+dx*maxReach/d,y:origin.y+dy*maxReach/d,clamped:true};
}
