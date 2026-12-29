type Engine = {
  synthesize(text:string, options:{speed:number}):Promise<{sampleRate:number;audio:Float32Array}>;
  dispose():void;
};
let pending:Promise<Engine>|undefined;
let context:AudioContext|undefined;
let source:AudioBufferSourceNode|undefined;
let generation=0;
let cached:{key:string;buffer:AudioBuffer}|undefined;
let notify:(status:string)=>void=()=>{};
async function loadEngine():Promise<Engine>{
 const path='/voice/src/index.js';
 const {createVoice}=await import(/* @vite-ignore */ path);
 const local=await fetch('/voice/model/kareem_config.json').then(r=>r.ok&&r.headers.get('content-type')?.includes('json')).catch(()=>false);
 return createVoice('kareem',{
  device:'wasm',threads:1,precision:'fp16',ortUrl:'/voice/ort/ort.webgpu.min.mjs',
  ...(local?{baseUrl:'/voice/model/'}:{}),
  onProgress:(p:{stage:string;totalBytes:number;loaded:number})=>notify(p.stage==='download'&&p.totalBytes?'Loading Arabic voice · '+Math.round(100*p.loaded/p.totalBytes)+'%':'Preparing Arabic voice…')
 });
}
export function stopArabic(){
 generation++;
 notify=()=>{};
 if(source){source.onended=null;source.stop();source.disconnect();source=undefined}
}
export async function playArabic(text:string,speed:number,repeat:()=>boolean,status:(s:string)=>void,done:()=>void){
 stopArabic();
 const token=generation;
 notify=status;
 status('Preparing Arabic voice…');
 try{
  const ctx=context??=new AudioContext();
  await ctx.resume();
  const key=speed+'|'+text;
  if(cached?.key!==key){
   const engine=await(pending??=loadEngine().catch(e=>{pending=undefined;throw e}));
   if(token!==generation)return;
   status('Preparing passage…');
   const result=await engine.synthesize(text.replace(/۞/g,'، ').replace(/ﷺ/g,'صلى الله عليه وسلم'),{speed});
   if(token!==generation)return;
   if(!result.audio.length||!result.audio.every(Number.isFinite)||!result.audio.some(x=>Math.abs(x)>0.001))throw Error('Invalid audio');
   const buffer=ctx.createBuffer(1,result.audio.length,result.sampleRate);
   buffer.getChannelData(0).set(result.audio);
   cached={key,buffer};
  }
  if(token!==generation)return;
  const buffer=cached.buffer;
  function play(){
   const node=ctx.createBufferSource(); source=node;node.buffer=buffer;node.connect(ctx.destination);
   node.onended=()=>{node.disconnect();if(token!==generation)return;source=undefined;if(repeat())play();else{status('');done()}};
   node.start();status('Playing · Kareem');
  }
  play();
 }catch{
  if(token===generation){status('Arabic voice unavailable. Check your connection or try Device voice.');done()}
 }
}
