import test from "node:test";
import assert from "node:assert/strict";
import {rhubarbToVisemeKeys} from "../src/engine/rhubarb.js";

test("converts Rhubarb cue timestamps to frame-based visemes",()=>{
 const keys=rhubarbToVisemeKeys({mouthCues:[{start:0,value:"X"},{start:.05,value:"D"},{start:.27,value:"C"},{start:.43,value:"X"}]},{fps:30});
 assert.deepEqual(keys,[{frame:0,value:"REST"},{frame:2,value:"AA"},{frame:8,value:"EE"},{frame:13,value:"REST"}]);
});
test("supports offsets and rejects unknown shapes",()=>{
 assert.deepEqual(rhubarbToVisemeKeys({mouthCues:[{start:.1,value:"G"}]},{fps:25,offsetSeconds:.2}),[{frame:0,value:"REST"},{frame:8,value:"FV"}]);
 assert.throws(()=>rhubarbToVisemeKeys({mouthCues:[{start:0,value:"?"}]}),/Invalid Rhubarb cue/);
});
test("removes redundant adjacent mouth states",()=>{
 assert.deepEqual(rhubarbToVisemeKeys({mouthCues:[{start:0,value:"X"},{start:.1,value:"X"},{start:.2,value:"D"}]}),[{frame:0,value:"REST"},{frame:6,value:"AA"}]);
});
