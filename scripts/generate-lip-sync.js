import {spawnSync} from "node:child_process";
import {access,mkdir,readFile,writeFile} from "node:fs/promises";
import {dirname,resolve} from "node:path";
import {rhubarbToVisemeKeys} from "../src/engine/rhubarb.js";

function usage(){
 console.error("Usage: node scripts/generate-lip-sync.js <audio.wav|audio.ogg> <output.json> [fps=30] [offsetSeconds=0] [dialog.txt]");
 process.exit(2);
}
const [audioArg,outputArg,fpsArg="30",offsetArg="0",dialogArg]=process.argv.slice(2);
if(!audioArg||!outputArg)usage();
const audio=resolve(audioArg),output=resolve(outputArg),fps=Number(fpsArg),offsetSeconds=Number(offsetArg);
if(!Number.isFinite(fps)||fps<=0||!Number.isFinite(offsetSeconds)){
 console.error("fps must be positive and offsetSeconds must be finite.");process.exit(2);
}
try{await access(audio);}catch{console.error(`Audio file not found: ${audio}`);process.exit(2);}
const binary=process.env.RHUBARB_BIN||"rhubarb";
const args=["--exportFormat","json","--output",output+".rhubarb.json","--quiet"];
if(dialogArg){const dialog=resolve(dialogArg);try{await access(dialog);}catch{console.error(`Dialog file not found: ${dialog}`);process.exit(2);}args.push("--dialogFile",dialog);}
args.push(audio);
const run=spawnSync(binary,args,{encoding:"utf8",stdio:["ignore","pipe","pipe"]});
if(run.error){console.error(`Could not start Rhubarb (${binary}): ${run.error.message}`);process.exit(1);}
if(run.status!==0){console.error(run.stderr||run.stdout||`Rhubarb exited with code ${run.status}`);process.exit(run.status||1);}
try{
 const raw=JSON.parse(await readFile(output+".rhubarb.json","utf8"));
 const keys=rhubarbToVisemeKeys(raw,{fps,offsetSeconds});
 await mkdir(dirname(output),{recursive:true});
 await writeFile(output,JSON.stringify({schemaVersion:1,sourceAudio:audio,fps,offsetSeconds,durationSeconds:raw.metadata?.duration??null,keys},null,2)+"\n");
 console.log(`Generated ${keys.length} viseme keys: ${output}`);
}catch(error){console.error(`Invalid Rhubarb output: ${error.message}`);process.exit(1);}
