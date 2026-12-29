import {mkdir,cp,readdir,writeFile,rm} from 'node:fs/promises';
const dir='node_modules/.cache/rusukh-voice';
await mkdir(dir+'/ort',{recursive:true});
await mkdir('dist/audio',{recursive:true});
await cp('node_modules/nutuq/NOTICE.md','dist/audio/NOTICE.md');
const ort='node_modules/onnxruntime-web/dist/';
for (const name of await readdir(ort)) {
 if(name==='ort.webgpu.min.mjs'||name.startsWith('ort-wasm-'))await cp(ort+name,dir+'/ort/'+name);
}
const base='https://huggingface.co/nutuq-tts/piper-ar_JO-kareem-medium-ONNX/resolve/main/onnx/';
try{
 await mkdir(dir+'/model/tashkeel',{recursive:true});
 for(const file of ['kareem_config.json','tashkeel/input_id_map.json','tashkeel/target_id_map.json','tashkeel/hint_id_map.json','tashkeel/model.onnx','kareem_fp16.onnx']){
  if(existsSync(dir+'/model/'+file))continue;
  const r=await fetch(base+file,{signal:AbortSignal.timeout(45000)});
  if(!r.ok) throw Error(file+' '+r.status);
  const bytes=Buffer.from(await r.arrayBuffer());
  if(file.endsWith('.json')) JSON.parse(bytes.toString());
  else if(bytes.length<100000) throw Error('Incomplete voice file');
  await writeFile(dir+'/model/'+file,bytes);
 }
 console.log('Kareem Arabic model ready');
}catch(e){
 await rm(dir+'/model',{recursive:true,force:true});
 throw e;
}

import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {loadEngine} from 'nutuq';
import {Mp3Encoder} from '@breezystack/lamejs';
import {getAllStages} from '../src/data/mutun.ts';
const ortDir=pathToFileURL(dir+'/ort/').href;
const runtime=await import(ortDir+'ort.webgpu.min.mjs');
runtime.env.wasm.wasmPaths=ortDir;
runtime.env.wasm.numThreads=1;
const original=globalThis.fetch;
globalThis.fetch=async u=>String(u).startsWith('file:')?new Response(await readFile(new URL(u))):original(u);
const voice=await loadEngine('kareem',{ort:runtime,device:'wasm',precision:'fp16',baseUrl:pathToFileURL(dir+'/model/').href});
console.log('Kareem initialized');
let count=0;
for(const {stage} of getAllStages()){
 const text=stage.arabicText.replace(/۞/g,'، ').replace(/ﷺ/g,'صلى الله عليه وسلم').replace(/ﷻ/g,'جل جلاله');
 const name=dir+'/'+createHash('sha256').update('v1'+text).digest('hex')+'.mp3';
 if(!existsSync(name)){
  const encoder=new Mp3Encoder(1,22050,64);
  const chunks=[];
  let samples=0;
  for(const line of text.split(/\n+/).filter(s=>s.trim())){
   const {audio,sampleRate}=await voice.synthesize(line);
   if(sampleRate!==22050||!audio.every(Number.isFinite)||!audio.some(x=>Math.abs(x)>0.001))throw Error('Invalid audio '+stage.id);
   samples+=audio.length;
   for(let i=0;i<audio.length;i+=1152){
    const pcm=Int16Array.from(audio.subarray(i,i+1152),x=>Math.max(-1,Math.min(1,x))*32767);
    chunks.push(Buffer.from(encoder.encodeBuffer(pcm)));
   }
  }
  chunks.push(Buffer.from(encoder.flush()));
  if(samples<11025)throw Error('Short audio '+stage.id);
  await writeFile(name,Buffer.concat(chunks));
 }
 await cp(name,'dist/audio/'+stage.id+'.mp3');
 count++;
 if(count%10===0)console.log('Narrated',count);
}
console.log('Arabic passages ready',count);
