let current:HTMLAudioElement|undefined;
export function stopArabic(){
 const audio=current;
 current=undefined;
 if(!audio)return;
 audio.onended=audio.onplaying=audio.onerror=audio.onwaiting=null;
 audio.pause();
 audio.removeAttribute('src');
 audio.load();
}
export function playArabic(id:string,speed:number,repeat:()=>boolean,status:(s:string)=>void,done:()=>void){
 stopArabic();
 const audio=new Audio('/audio/'+encodeURIComponent(id)+'.mp3');
 current=audio;
 audio.playbackRate=speed;
 status('Loading narration…');
 const finish=(message:string)=>{
  if(current!==audio)return;
  stopArabic();status(message);done();
 };
 const fail=()=>finish('Could not load this passage. Try Device voice or check your connection.');
 audio.onplaying=()=>status('Playing · Kareem');
 audio.onwaiting=()=>status('Buffering…');
 audio.onerror=fail;
 audio.onended=()=>{
  if(!repeat()){finish('');return}
  audio.currentTime=0;
  void audio.play().catch(fail);
 };
 void audio.play().catch(fail);
}
