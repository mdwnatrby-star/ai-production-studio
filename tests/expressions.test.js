import test from "node:test";
import assert from "node:assert/strict";
import {applyFaceState} from "../src/engine/expressions.js";

test("expression and viseme layers switch independently",()=>{
 const faceNodes=[{value:"neutral",attrs:{}},{value:"happy",attrs:{}}];
 const mouthExpression=[{value:"neutral",attrs:{}},{value:"happy",attrs:{}}];
 const visemes=[{value:"REST",attrs:{}},{value:"AA",attrs:{}}];
 const bind=nodes=>nodes.forEach(n=>{n.getAttribute=()=>n.value;n.setAttribute=(k,v)=>n.attrs[k]=v;});
 bind(faceNodes);bind(mouthExpression);bind(visemes);
 const mouth={querySelectorAll:selector=>selector==="[data-viseme]"?visemes:mouthExpression};
 const svg={querySelectorAll:()=>faceNodes,querySelector:()=>mouth};
 applyFaceState(svg,{expression:"happy",viseme:"AA"});
 assert.equal(faceNodes[0].attrs.display,"none");
 assert.equal(faceNodes[1].attrs.display,"inline");
 assert.equal(mouthExpression[1].attrs.display,"none");
 assert.equal(visemes[0].attrs.display,"none");
 assert.equal(visemes[1].attrs.display,"inline");
});
test("silent face state restores expression mouth",()=>{
 const expression=[{value:"neutral",attrs:{}},{value:"happy",attrs:{}}],visemes=[{value:"REST",attrs:{}},{value:"AA",attrs:{}}];
 for(const n of [...expression,...visemes]){n.getAttribute=()=>n.value;n.setAttribute=(k,v)=>n.attrs[k]=v;}
 const mouth={querySelectorAll:s=>s==="[data-viseme]"?visemes:expression};
 const svg={querySelectorAll:()=>expression,querySelector:()=>mouth};
 applyFaceState(svg,{expression:"happy",viseme:"REST"});
 assert.equal(expression[0].attrs.display,"none");assert.equal(expression[1].attrs.display,"inline");
 assert.equal(visemes[1].attrs.display,"none");
});
