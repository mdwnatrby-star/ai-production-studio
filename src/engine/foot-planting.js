/** Deterministic world-space foot lock. A planted foot stays at its captured point until released. */
export function createFootPlantState(){return {planted:false,anchor:null};}
export function updateFootPlant(state,{plant,footWorld}){
 if(!state||!footWorld||!Number.isFinite(footWorld.x)||!Number.isFinite(footWorld.y))throw new TypeError("Valid state and finite footWorld are required");
 if(plant&&!state.planted){state.planted=true;state.anchor={x:footWorld.x,y:footWorld.y};}
 if(!plant){state.planted=false;state.anchor=null;}
 return state.planted?{x:state.anchor.x,y:state.anchor.y}:{x:footWorld.x,y:footWorld.y};
}
/** Convert a locked world-space foot anchor to the character-local target for leg IK. */
export function worldToLocal(point,root){
 const angle=-(Number(root.rotation||0))*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle),x=point.x-Number(root.x||0),y=point.y-Number(root.y||0);
 return {x:x*c-y*s,y:x*s+y*c};
}
