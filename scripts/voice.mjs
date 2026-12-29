import {mkdir,cp,readdir,writeFile,rm} from 'node:fs/promises';
const dir='dist/voice';
await mkdir(dir+'/ort',{recursive:true});
for(const part of ['src','voices/kareem','LICENSE','LICENSES','NOTICE.md']){
 await cp('node_modules/nutuq/'+part,dir+'/'+part,{recursive:true});
}
const ort='node_modules/onnxruntime-web/dist/';
for (const name of await readdir(ort)) {
 if(name==='ort.webgpu.min.mjs'||/^ort-wasm-simd-threaded(\.jsep)?\.(mjs|wasm)$/.test(name))await cp(ort+name,dir+'/ort/'+name);
}
const base='https://huggingface.co/nutuq-tts/piper-ar_JO-kareem-medium-ONNX/resolve/main/onnx/';
try{
 await mkdir(dir+'/model/tashkeel',{recursive:true});
 for(const file of ['kareem_config.json','tashkeel/input_id_map.json','tashkeel/target_id_map.json','tashkeel/hint_id_map.json','tashkeel/model.onnx','kareem_fp16.onnx']){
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
 console.warn('Using upstream voice hosting',e.message);
}
