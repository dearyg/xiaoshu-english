/* 真人原音片段：clips/words.js 是单词，clips/<课>.js 是课文句子（按需加载；单文件版已打包在内） */
const CLIPS = {};
function XSCLIP(o){ for(const k in o) if(!CLIPS[k]) CLIPS[k]=o[k]; }
const clipJobs = {};
function loadClips(id){
  if(typeof CLIPS_INLINE!=='undefined' || (id!=='words' && !CLIP_UNITS.includes(id))) return Promise.resolve();
  return clipJobs[id] ||= new Promise(res=>{
    const s=document.createElement('script'); s.src='clips/'+id+'.js';
    s.onload=res; s.onerror=()=>{ delete clipJobs[id]; s.remove(); res(); };
    document.head.appendChild(s);
  });
}
const clipKey = s => s.toLowerCase().replace(/[^a-z0-9]/g,'');
const splitSent = s => s.replace(/([.!?])\s+/g,'$1\n').split('\n');
function clipNow(text){
  const k=CLIPS[clipKey(text)]; if(k) return k;
  const p=splitSent(text).map(clipKey).filter(Boolean).map(x=>CLIPS[x]);
  return p.length>1 && p.every(Boolean) ? p.join('') : null; // 每段都是 3 的倍数字节，base64 可直接相接
}
async function findClip(text){
  const c=clipNow(text); if(c) return c;
  // 还在下载就稍等一下，最多 4 秒
  const jobs=[loadClips('words')]; if(state.unit) jobs.push(loadClips(state.unit.id));
  await Promise.race([Promise.all(jobs), new Promise(r=>setTimeout(r,4000))]);
  return clipNow(text);
}
const clipAu = new Audio(); clipAu.preload='auto';
let clipDone=null;
function stopClip(){ clipAu.pause(); if(clipDone){ const d=clipDone; clipDone=null; d(true); } }
function playClip(b64, rate){
  return new Promise(res=>{
    const fin=ok=>{ if(clipDone===fin){ clipDone=null; res(ok); } };
    clipDone=fin; const mine=fin;
    clipAu.onended=()=>mine(true); clipAu.onerror=()=>mine(false);
    clipAu.src='data:audio/mpeg;base64,'+b64; clipAu.defaultPlaybackRate=clipAu.playbackRate=rate||1;
    clipAu.play().catch(e=>{ if(e.name!=='AbortError') mine(false); });
  });
}
// 手机浏览器要先在点击时“解锁”声音，之后闯关里才能自动播放
(function(){
  const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  const go=()=>{ ['touchend','click'].forEach(e=>document.removeEventListener(e,go,true));
    if(!clipDone){ clipAu.src=SIL; clipAu.play().catch(()=>{}); } };
  ['touchend','click'].forEach(e=>document.addEventListener(e,go,true));
})();
