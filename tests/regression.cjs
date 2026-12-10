const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) if(m[1].trim()) new vm.Script(m[1]);
function extract(name){const start=html.indexOf('function '+name+'(');assert(start>=0,name);const end=html.indexOf('\nfunction ',start+1);return html.slice(start,end).split(/(?<=\})function /)[0].replace(/\s*$/,'');}
const names=['taxiClearanceMeters','intersectionClearanceMeters','prepareTaxiCheckpoint','taxiCheckpointTarget'];
const ctx=vm.createContext({Math,xy:n=>({A:[0,0],B:[200,0],C:[400,0],S:[20,0]})[n],metersPerMapUnit:()=>1});
for(const n of names)vm.runInContext(extract(n),ctx);
const run=code=>vm.runInContext(code,ctx);
for(const [model,gap] of [['C172',55],['BE58',65],['B738',95]]){assert.equal(run('intersectionClearanceMeters({model:'+JSON.stringify(model)+'})'),gap);assert.equal(run('(()=>{let p={model:'+JSON.stringify(model)+',node:"A",path:["B","C"],pos:[0,0],speedKt:0},cp={node:"B",hold:true};return prepareTaxiCheckpoint(p,cp)&&taxiCheckpointTarget(p,cp,[200,0])[0]})()'),200-gap);}
assert.equal(run('prepareTaxiCheckpoint({node:"A",path:["B"],pos:[180,0],speedKt:8},{node:"B",hold:true})'),false);
assert.equal(run('prepareTaxiCheckpoint({node:"A",path:["S"],pos:[0,0],speedKt:0},{node:"S",hold:true})'),false);
assert.equal(run('prepareTaxiCheckpoint({node:"A",path:["B"],pos:[0,0],speedKt:0},{node:"C",hold:true})'),false);
assert(html.includes('prepareTaxiCheckpoint(target,cp)'));
assert(html.includes('prepareTaxiCheckpoint({...target,path},cp)'));
assert(html.includes('channel===frequency&&sound.checked'));
assert(html.includes('cancelRadioVoice();window.speechSynthesis?.cancel();radioVoiceQueue=Promise.resolve()'));
assert(html.includes('epoch!==radioVoiceGeneration'));
assert(html.includes('mixed10'));
console.log('Regression checks passed: syntax, checkpoint geometry, late/short/invalid holds, shared validation and radio wiring.');

const groundFn=html.match(/function groundRouteConflict\([^\n]+/)[0];
vm.runInContext(groundFn,ctx);
assert.equal(run('groundRouteConflict({pos:[0,0],model:"C172",speedKt:5},{pos:[0,65],model:"BE58",hold:true},[100,0],1)'),false);
assert.equal(run('groundRouteConflict({pos:[0,0],model:"C172",speedKt:5},{pos:[20,0],model:"BE58",hold:true},[100,0],1)'),true);
