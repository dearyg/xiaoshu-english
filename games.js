/* =====================================================================
 * 闯关小游戏（一、二年级 5 关；三、四年级 6 关；五年级 8 关，后几关在文件末尾）
 *  vocab  → 翻牌配对     listen → 打地鼠      spell → 气球射字母
 *  order  → 青蛙过河     cloze  → 课文赛跑
 * 每个游戏结束时调用 finishGame(stars, summary)
 * ===================================================================== */

(function injectGameCSS(){
  const css = `
  .game{background:#fff;border-radius:22px;padding:14px 14px 18px;box-shadow:0 4px 0 #d6ecd0;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none}
  .ghead{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--muted);margin-bottom:8px;gap:8px}
  .ghead b{color:var(--ink);font-size:15px}
  .hearts{font-size:18px;letter-spacing:1px}
  .gtip{text-align:center;font-size:15px;margin:4px 0 10px;min-height:22px}
  .gtip .big{font-size:22px;font-weight:800}
  .shake{animation:shake .35s}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
  .pop{animation:pop .3s}
  @keyframes pop{0%{transform:scale(1)}50%{transform:scale(1.25)}100%{transform:scale(1)}}
  .float-score{position:absolute;font-weight:800;color:var(--green-d);font-size:20px;pointer-events:none;animation:floatUp .8s forwards;z-index:9}
  @keyframes floatUp{to{transform:translateY(-40px);opacity:0}}

  /* 翻牌 */
  .cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;perspective:600px}
  .card{height:104px;position:relative;transform-style:preserve-3d;transition:transform .35s;cursor:pointer}
  .card.flip,.card.done{transform:rotateY(180deg)}
  .card .f,.card .b{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4px}
  .card .f{background:linear-gradient(135deg,#7ed0ff,#5aa9f5);color:#fff;font-size:30px;box-shadow:0 3px 0 #3d86cf}
  .card .b{background:#fffbe9;border:2px solid #ffd76b;transform:rotateY(180deg);font-weight:700;font-size:14px;line-height:1.2;word-break:break-word}
  .card .b .em{font-size:26px}
  .card.done .b{background:#e1f6dc;border-color:var(--green)}

  /* 打地鼠 */
  .holes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px 8px;margin-top:6px}
  .hole{height:118px;position:relative;overflow:hidden;border-radius:0 0 50% 50%/0 0 30% 30%}
  .hole::after{content:'';position:absolute;left:6%;right:6%;bottom:4px;height:30px;border-radius:50%;background:radial-gradient(ellipse at center,#5a3b1c 0%,#7a5230 70%,#a77b4f 100%);z-index:2}
  .mole{position:absolute;left:50%;bottom:-90px;transform:translateX(-50%);width:86px;transition:bottom .18s ease-out;z-index:1;display:flex;flex-direction:column;align-items:center;cursor:pointer}
  .mole.up{bottom:32px}
  .mole .face{font-size:40px;line-height:44px}
  .mole .sign{background:#fff;border:2px solid #c69a6a;border-radius:8px;padding:1px 6px;font-size:13px;font-weight:700;white-space:nowrap;max-width:100px;overflow:hidden;text-overflow:ellipsis}
  .mole.hit .face{transform:scale(.8) rotate(-12deg)}
  .mole.hit .sign{background:#dff7e2;border-color:var(--green)}
  .mole.miss .sign{background:#ffe6e6;border-color:var(--red)}
  .replay{background:var(--orange);color:#fff;border-radius:20px;padding:7px 16px;font-weight:700;box-shadow:0 3px 0 #c25d18}

  /* 气球 */
  .sky{position:relative;height:400px;border-radius:16px;background:linear-gradient(180deg,#bfe6ff,#eaf7ff 70%,#d9f3c9);overflow:hidden}
  .balloon{position:absolute;bottom:-90px;width:56px;height:70px;border-radius:50% 50% 48% 48%;display:grid;place-items:center;color:#fff;font-size:26px;font-weight:900;text-shadow:0 2px 0 rgba(0,0,0,.18);cursor:pointer;will-change:transform}
  .balloon::after{content:'';position:absolute;bottom:-18px;left:50%;width:1px;height:18px;background:#8aa}
  .balloon.boom{animation:boom .25s forwards}
  @keyframes boom{to{transform:scale(1.6);opacity:0}}
  .slots2{display:flex;gap:6px;justify-content:center;margin:6px 0 10px}
  .slots2 span{width:34px;height:40px;border-bottom:3px solid #9fd3f5;font-size:26px;font-weight:800;text-align:center;line-height:40px}
  .slots2 span.on{border-color:var(--orange)}

  /* 青蛙 */
  .river{position:relative;height:380px;border-radius:16px;background:repeating-linear-gradient(180deg,#7fd0f5 0 22px,#86d5f7 22px 44px);overflow:hidden}
  .bank{position:absolute;left:0;right:0;bottom:0;height:58px;background:#8fd16a;border-top:4px solid #6db84b}
  .frog{position:absolute;font-size:40px;transition:left .35s ease,top .35s ease,transform .35s;z-index:5;transform:translate(-50%,-50%)}
  .frog.jump{transform:translate(-50%,-50%) scale(1.35)}
  .pad{position:absolute;transform:translate(-50%,-50%);background:radial-gradient(circle at 40% 35%,#9be27a,#4fae3a);border-radius:50%;padding:12px 10px;min-width:70px;text-align:center;font-weight:800;font-size:15px;color:#1f4d14;box-shadow:0 3px 0 #3a8a2a;cursor:pointer;animation:bob 2.4s ease-in-out infinite}
  .pad.gone{opacity:0;transform:translate(-50%,-50%) scale(.3);transition:all .3s;pointer-events:none}
  @keyframes bob{50%{margin-top:5px}}
  .built{min-height:46px;background:#f4fbff;border:2px dashed #9fd3f5;border-radius:12px;padding:8px 10px;font-size:17px;font-weight:700;margin-bottom:8px;text-align:center}
  .splash{position:absolute;font-size:34px;transform:translate(-50%,-50%);animation:floatUp .7s forwards;pointer-events:none}

  /* 赛跑 */
  .track{position:relative;height:118px;border-radius:14px;background:linear-gradient(180deg,#c9ecff 0 30%,#d5f0c4 30%);margin-bottom:12px;overflow:hidden}
  .lane{position:absolute;left:10px;right:34px;height:2px;background:repeating-linear-gradient(90deg,#fff 0 10px,transparent 10px 18px)}
  .runner{position:absolute;font-size:34px;transition:left .6s ease;transform:translateX(-50%) scaleX(-1)}
  .finish{position:absolute;right:8px;top:0;bottom:0;width:22px;background:repeating-conic-gradient(#333 0 25%,#fff 0 50%) 0 0/11px 11px;opacity:.85}
  .tbar{height:8px;background:#eef3ea;border-radius:6px;overflow:hidden;margin:6px 0 12px}
  .tbar i{display:block;height:100%;background:var(--orange);width:100%}
  /* 跟读打分 */
  .saybox{position:fixed;inset:0;max-width:460px;margin:0 auto;background:rgba(255,255,255,.98);z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;text-align:center;gap:8px;animation:pop .25s}
  .saybox .t{font-size:14px;color:var(--muted)}
  .saybox .txt{font-size:30px;font-weight:800;line-height:1.3}
  .saybox .txt.s{font-size:22px}
  .saybox .zh{font-size:14px;color:var(--muted)}
  .saybox .mic{width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffd88a,#ff8a3d);font-size:38px;color:#fff;box-shadow:0 4px 0 #c25d18;margin:6px 0}
  .saybox .mic.rec{background:radial-gradient(circle at 35% 30%,#ff9a9a,#ff4d4d);box-shadow:0 4px 0 #b52b2b;animation:pulse 1s infinite}
  @keyframes pulse{50%{transform:scale(1.08)}}
  .saybox .sc{font-size:28px;font-weight:900;color:var(--orange)}
  .saybox audio{width:220px;height:34px}
  `;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
})();

/* ---------- 公共工具 ---------- */
const G = { timers:[], raf:null };
function gTimeout(fn,ms){ const t=setTimeout(fn,ms); G.timers.push(t); return t; }
function gInterval(fn,ms){ const t=setInterval(fn,ms); G.timers.push(t); return t; }
function gameCleanup(){ G.timers.forEach(t=>{clearTimeout(t);clearInterval(t);}); G.timers=[]; if(G.raf) cancelAnimationFrame(G.raf); G.raf=null; }

let _ac=null;
function sfx(kind){
  try{
    _ac ||= new (window.AudioContext||window.webkitAudioContext)();
    const o=_ac.createOscillator(), g=_ac.createGain(); o.connect(g); g.connect(_ac.destination);
    const t=_ac.currentTime;
    const p={ok:[660,990,.18,'sine'], bad:[220,160,.25,'square'], pop:[500,1200,.08,'triangle'], win:[523,1046,.4,'sine'], jump:[300,700,.15,'sine']}[kind]||[440,440,.1,'sine'];
    o.type=p[3]; o.frequency.setValueAtTime(p[0],t); o.frequency.exponentialRampToValueAtTime(p[1],t+p[2]);
    g.gain.setValueAtTime(.15,t); g.gain.exponentialRampToValueAtTime(.001,t+p[2]+.05);
    o.start(t); o.stop(t+p[2]+.06);
  }catch{}
}
function hearts(n,max=3){ return '❤️'.repeat(Math.max(0,n))+'🤍'.repeat(Math.max(0,max-n)); }
function floatScore(parent, x, y, text){ const d=document.createElement('div'); d.className='float-score'; d.style.left=x+'px'; d.style.top=y+'px'; d.textContent=text; parent.appendChild(d); gTimeout(()=>d.remove(),900); }
function relPos(el, parent){ const a=el.getBoundingClientRect(), b=parent.getBoundingClientRect(); return {x:a.left-b.left+a.width/2, y:a.top-b.top+a.height/2}; }
function gameShell(title, extra=''){
  main.innerHTML=`<div class="game" id="game">
    <div class="ghead"><b>${title}</b><span id="gprog"></span><span class="hearts" id="ghearts"></span></div>
    ${extra}</div>`;
  return $('#game');
}
const starsByHearts = h => h>=3?3:h===2?2:h===1?1:0;

/* ---------- 跟读打分：在游戏里读一遍单词/句子，录音 + 识别打分 ---------- */
// 识别出错（不支持、没权限、没网）返回 null，没说话返回 ''
function listenOnce(maxMs){
  return new Promise(res=>{
    const R=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!R) return res(null);
    let r; try{ r=new R(); }catch{ return res(null); }
    r.lang='en-US'; r.interimResults=false; r.maxAlternatives=3;
    let done=false; const fin=v=>{ if(!done){ done=true; res(v); } };
    r.onresult=e=>{ const alts=[...e.results[0]].map(a=>a.transcript); fin(alts.join(' | ')); };
    r.onerror=e=>fin(e.error==='no-speech'?'':null);
    r.onend=()=>fin('');
    try{ r.start(); }catch{ fin(null); }
    setTimeout(()=>{ try{ r.stop(); }catch{} }, maxMs+1500);
  });
}
async function recordFor(ms){
  if(!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return null;
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  const rec=new MediaRecorder(stream), chunks=[];
  rec.ondataavailable=e=>chunks.push(e.data);
  const stopped=new Promise(r=>rec.onstop=r);
  rec.start(); await sleep(ms); rec.stop(); await stopped;
  stream.getTracks().forEach(t=>t.stop());
  return URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));
}
function editDist(a,b){ const d=Array.from({length:a.length+1},(_,i)=>[i]); for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[a.length][b.length]; }
// 对小朋友宽松一点：读音接近（差 1~2 个字母）也算读对
function sayScore(target, heard){
  const T=norm(target), H=norm(heard||'');
  if(!T.length) return {score:0, html:esc(target)};
  let hit=0;
  const html=target.split(/\s+/).map(w=>{ const k=norm(w)[0]; const ok=k && H.some(h=>h===k || editDist(h,k)<=(k.length>=6?2:k.length>=4?1:0)); if(ok) hit++; return `<span class="${ok?'w-ok':'w-miss'}">${esc(w)}</span>`; }).join(' ');
  return {score:Math.round(hit/T.length*100), html};
}
function sayCheck(parent, text, zh){
  return new Promise(resolve=>{
    const words=text.split(/\s+/).length, ms=Math.min(6500, words<=1?2600:1800+words*480);
    let best=null;
    const box=document.createElement('div'); box.className='saybox';
    box.innerHTML=`<div class="t">🎤 大声跟我读一遍</div>
      <div class="txt ${words>1?'s':''}" id="sTxt">${esc(text)}</div>${zh?`<div class="zh">${esc(zh)}</div>`:''}
      <button class="mic" id="sMic">🎤</button><div class="t" id="sHint">听完原音，点话筒开始读</div>
      <div id="sRes"></div>
      <div class="row" style="margin-top:4px"><button class="btn ghost" id="sOrig">🔊 听原音</button><button class="btn" id="sNext">跳过 →</button></div>`;
    parent.appendChild(box);
    const say=()=>speak(text,'T',words>1?0.85:0.75);
    gTimeout(say,200);
    box.querySelector('#sOrig').onclick=say;
    box.querySelector('#sNext').onclick=()=>{ box.remove(); resolve(best); };
    const mic=box.querySelector('#sMic');
    mic.onclick=async()=>{
      if(mic.classList.contains('rec')) return;
      stopSpeak(); mic.classList.add('rec'); mic.textContent='👂';
      box.querySelector('#sHint').textContent='正在听…请大声读'; box.querySelector('#sRes').innerHTML='';
      let heard=null, url=null, err=null;
      try{ [heard,url]=await Promise.all([listenOnce(ms), recordFor(ms)]); }
      catch(e){ err=e; }
      mic.classList.remove('rec'); mic.textContent='🎤';
      const res=box.querySelector('#sRes'), hint=box.querySelector('#sHint');
      const play=url?`<audio controls src="${url}"></audio>`:'';
      if(err && !url){ hint.textContent='没法用话筒（请允许录音），可以先跳过'; return; }
      if(heard===null){ hint.textContent='点 ▶ 听听自己读的，像不像原音？'; res.innerHTML=play; if(best===null) best=-1; }
      else {
        const {score,html}=sayScore(text, heard);
        best=Math.max(best??0, score);
        const st=score>=80?'⭐⭐⭐':score>=50?'⭐⭐':score>0?'⭐':'';
        hint.textContent= score>=80?'读得真棒！':score>=50?'不错哦，再读一次会更好':heard?'有点不清楚，再大声读一次吧':'没听到声音，再读一次吧';
        res.innerHTML=`<div class="sc">${score} 分 ${st}</div>${words>1?`<div style="margin:4px 0">${html}</div>`:''}${play}`;
        if(score>=80) sfx('ok');
      }
      box.querySelector('#sNext').textContent='下一个 →';
    };
  });
}
const avgSay = arr => { const a=arr.filter(x=>x!==null&&x>=0); return a.length?Math.round(a.reduce((s,x)=>s+x,0)/a.length):null; };

/* =================== 1. 翻牌配对（单词认读） =================== */
function gameMatch(){
  const u=state.unit;
  let pool=shuffle(u.words);
  const N=4; // 4 对 8 张牌，一局 1 分钟左右
  if(pool.length<N) pool=pool.concat(shuffle(bookWords(u).filter(w=>!pool.includes(w))).slice(0,N-pool.length));
  const words=pool.slice(0,N);
  const cards=shuffle(words.flatMap((w,i)=>[{pair:i,kind:'en',w},{pair:i,kind:'zh',w}]));
  let open=[], done=0, miss=0, busy=true, sec=0;
  const g=gameShell('🃏 翻牌配对', `<div class="gtip"><span id="mtip">先记住牌的位置… <b id="mcount">3</b></span></div><div class="cards" id="cards">${
    cards.map((c,k)=>`<div class="card" data-k="${k}"><div class="f">❓</div><div class="b">${c.kind==='en'?`<span class="em">${c.w.em||'🔤'}</span>${esc(c.w.en)}`:esc(c.w.zh)}</div></div>`).join('')}</div>`);
  const prog=()=>{ $('#gprog').textContent=`配对 ${done}/${words.length} · 翻错 ${miss} 次 · ${sec}s`; };
  $('#ghearts').textContent=''; prog();
  // 开局先亮牌 3 秒，记住位置再翻回去
  const all=g.querySelectorAll('.card'); all.forEach(e=>e.classList.add('flip'));
  let cd=3; const cdT=gInterval(()=>{ cd--; const c=$('#mcount'); if(c) c.textContent=cd;
    if(cd<=0){ clearInterval(cdT); all.forEach(e=>e.classList.remove('flip')); busy=false;
      $('#mtip').innerHTML='翻开两张牌，把<b>英文</b>和<b>中文</b>配成一对！';
      gInterval(()=>{ sec++; prog(); },1000); } },1000);
  g.querySelectorAll('.card').forEach(el=>el.onclick=()=>{
    const k=+el.dataset.k, c=cards[k];
    if(busy||el.classList.contains('flip')||el.classList.contains('done')) return;
    el.classList.add('flip'); open.push([el,c]);
    if(c.kind==='en') speak(c.w.en,'T',0.85); else sfx('pop');
    if(open.length===2){
      busy=true;
      const [[e1,c1],[e2,c2]]=open; open=[];
      if(c1.pair===c2.pair){
        gTimeout(()=>{ e1.classList.add('done'); e2.classList.add('done'); sfx('ok'); done++; prog(); busy=false;
          if(done===words.length){ gTimeout(()=>finishGame(miss<=1?3:miss<=3?2:1, `用时 ${sec} 秒，翻错 ${miss} 次`),700); }
        },350);
      } else {
        miss++; prog();
        gTimeout(()=>{ sfx('bad'); e1.classList.remove('flip'); e2.classList.remove('flip'); busy=false; },850);
      }
    }
  });
}

/* =================== 2. 打地鼠（听音辨词） =================== */
function gameWhack(){
  const u=state.unit, allW=bookWords(u).map(w=>w.en);
  const targets=shuffle(u.words).slice(0,6);
  let idx=0, life=3, hit=0, over=false, sinceTarget=0;
  const g=gameShell('🔨 打地鼠', `<div class="gtip">听一听，打中说出这个单词的地鼠！ <button class="replay" id="rep">🔊 再听</button></div><div class="holes" id="holes">${
    Array.from({length:9},(_,i)=>`<div class="hole"><div class="mole" data-h="${i}"><span class="sign"></span><span class="face">🐹</span></div></div>`).join('')}</div>`);
  const moles=[...g.querySelectorAll('.mole')];
  const prog=()=>{ $('#gprog').textContent=`打中 ${hit}/${targets.length}`; $('#ghearts').textContent=hearts(life); };
  const cur=()=>targets[idx];
  const sayCur=()=>{ g.dataset.target=cur().en; speak(cur().en,'T',0.8); };
  $('#rep').onclick=sayCur;
  prog(); gTimeout(sayCur,300);
  function popOne(word){
    const free=moles.filter(m=>!m.classList.contains('up'));
    if(!free.length || moles.some(m=>m.classList.contains('up')&&m.dataset.word===word)) return;
    const m=free[Math.random()*free.length|0];
    m.classList.remove('hit','miss'); m.dataset.word=word; m.querySelector('.sign').textContent=word;
    m.classList.add('up');
    const t=gTimeout(()=>m.classList.remove('up'), 1700+Math.random()*500); m._t=t;
  }
  function tick(){
    if(over) return;
    const n=1+(Math.random()*2|0);
    const showTarget = sinceTarget>=1 || Math.random()<.5;
    if(showTarget && !moles.some(m=>m.classList.contains('up')&&m.dataset.word===cur().en)){ popOne(cur().en); sinceTarget=0; } else sinceTarget++;
    const dis=similarWords(cur().en, allW);
    shuffle(dis).slice(0,n).forEach(w=>popOne(w));
  }
  gInterval(tick, 1100); gTimeout(tick,600);
  moles.forEach(m=>m.onclick=()=>{
    if(over||!m.classList.contains('up')||m.classList.contains('hit')) return;
    const p=relPos(m,g);
    if(m.dataset.word===cur().en){
      m.classList.add('hit'); sfx('ok'); floatScore(g,p.x-10,p.y-40,'+1'); hit++;
      clearTimeout(m._t); gTimeout(()=>m.classList.remove('up'),400);
      moles.forEach(o=>{ if(o!==m && o.dataset.word===cur().en) o.classList.remove('up'); });
      idx++; prog();
      if(idx>=targets.length){ over=true; gTimeout(()=>finishGame(starsByHearts(life), `打中 ${hit} 个，剩 ${life} 颗心`),700); }
      else gTimeout(sayCur,600);
    } else {
      m.classList.add('miss'); sfx('bad'); g.classList.add('shake'); gTimeout(()=>g.classList.remove('shake'),400);
      life--; prog(); toast(`这是 ${m.dataset.word}，再听一听`);
      if(life<=0){ over=true; gTimeout(()=>finishGame(0,`打中 ${hit} 个，心用完啦`),700); }
      else gTimeout(sayCur,500);
    }
  });
}

/* =================== 3. 气球射字母（单词拼写） =================== */
function gameBalloon(){
  const u=state.unit;
  let words=shuffle(u.words.filter(w=>/^[A-Za-z]+$/.test(w.en)));
  if(words.length<3) words=words.concat(shuffle(bookWords(u).filter(w=>/^[A-Za-z]+$/.test(w.en)&&!words.includes(w))).slice(0,3-words.length));
  words=words.slice(0,5);
  let wi=0, pos=0, life=3, over=false; const says=[];
  const COLORS=['#ff6b6b','#ffb347','#4cc36b','#5aa9f5','#b07cff','#ff7eb6'];
  const g=gameShell('🎈 气球射字母', `<div class="gtip" id="btip"></div><div class="slots2" id="bslots"></div><div class="sky" id="sky"></div>`);
  const sky=$('#sky');
  const word=()=>words[wi].en.toLowerCase();
  const prog=()=>{ $('#gprog').textContent=`单词 ${Math.min(wi+1,words.length)}/${words.length}`; $('#ghearts').textContent=hearts(life); };
  function drawWord(){
    const w=words[wi];
    $('#btip').innerHTML=`<span class="big">${w.em||''} ${esc(w.zh)}</span> <button class="replay" id="rep">🔊</button>`;
    $('#rep').onclick=()=>speak(w.en,'T',0.8);
    $('#bslots').innerHTML=[...word()].map((c,i)=>`<span class="${i===pos?'on':''}">${i<pos?c:''}</span>`).join('');
    prog();
  }
  // 天上还有没有够得着的、现在要用的字母
  const hasNeed=()=>[...sky.querySelectorAll('.balloon:not(.boom)')].some(b=>b.dataset.ch===word()[pos] && b.getBoundingClientRect().top>sky.getBoundingClientRect().top+40);
  let lastX=50;
  function spawn(up=0){
    if(over || sky.querySelectorAll('.balloon').length>=14) return;
    const need=word()[pos];
    const alpha='abcdefghijklmnopqrstuvwxyz';
    const ch = !hasNeed() || Math.random()<.22 ? need : (Math.random()<.6 ? word()[Math.random()*word().length|0] : alpha[Math.random()*26|0]);
    const b=document.createElement('div'); b.className='balloon'; b.textContent=ch; b.dataset.ch=ch;
    let x; do{ x=4+Math.random()*80; }while(Math.abs(x-lastX)<18); lastX=x; b.style.left=x+'%'; b.style.background=COLORS[Math.random()*COLORS.length|0];
    sky.appendChild(b);
    const dur=5000+Math.random()*1800, start=performance.now(), H=sky.clientHeight+110, sway=Math.random()*20-10;
    b._anim=b.animate([{transform:'translate(0,0)'},{transform:`translate(${sway}px,-${H}px)`}],{duration:dur,easing:'linear'});
    if(up) b._anim.currentTime=dur*up; // 开局直接飘在半空，不用等
    b._anim.onfinish=()=>b.remove();
    b.onpointerdown=e=>{
      e.preventDefault(); if(over||b.classList.contains('boom')) return;
      const p=relPos(b,g);
      if(b.dataset.ch===word()[pos]){
        sfx('pop'); b._anim.pause(); b.classList.add('boom'); gTimeout(()=>b.remove(),260);
        floatScore(g,p.x-8,p.y-30,b.dataset.ch); pos++;
        if(pos>=word().length){
          sfx('ok'); drawWord(); over=true;
          gTimeout(()=>{ sky.innerHTML='';
            sayCheck(g, words[wi].en, `${words[wi].em||''} ${words[wi].zh}`).then(sc=>{ says.push(sc);
              wi++; pos=0; over=false;
              if(wi>=words.length){ over=true; const av=avgSay(says); finishGame(starsByHearts(life),`拼对 ${words.length} 个单词，剩 ${life} 颗心${av!==null?`，跟读平均 ${av} 分`:''}`); }
              else { drawWord(); fill(); speak(words[wi].en,'T',0.8); } });
          },600);
        } else { drawWord(); if(!hasNeed()) spawn(.15); }
      } else {
        sfx('bad'); b.classList.add('shake'); life--; prog();
        toast(`下一个字母不是 ${b.dataset.ch} 哦`);
        if(life<=0){ over=true; gTimeout(()=>finishGame(0,`拼到第 ${wi+1} 个单词，心用完啦`),600); }
      }
    };
  }
  const fill=()=>[.55,.42,.3,.18,.08].forEach(k=>spawn(k));
  drawWord(); gTimeout(()=>speak(words[0].en,'T',0.8),300);
  gInterval(()=>spawn(), 420); fill();
}

/* =================== 4. 青蛙过河（连词成句） =================== */
function gameFrog(){
  const qs=buildQuestions('order').slice(0,4);
  let si=0, pos=0, life=3, busy=false; const says=[];
  const g=gameShell('🐸 青蛙过河', `<div class="gtip" id="ftip"></div><div class="built" id="built"></div><div class="river" id="river"><div class="bank"></div></div>`);
  const river=$('#river');
  const prog=()=>{ $('#gprog').textContent=`句子 ${Math.min(si+1,qs.length)}/${qs.length}`; $('#ghearts').textContent=hearts(life); };
  let frog;
  function layout(){
    const q=qs[si]; pos=0; busy=false;
    $('#ftip').innerHTML=`${q.zh?esc(q.zh):'听句子，按顺序跳'} <button class="replay" id="rep">🔊</button>`;
    $('#rep').onclick=()=>speak(q.ans,'T',0.85);
    $('#built').innerHTML='&nbsp;';
    river.querySelectorAll('.pad,.frog').forEach(e=>e.remove());
    // 荷叶随机摆放（网格+抖动，避免重叠）
    const n=q.words.length, cols=n<=4?2:3, rows=Math.ceil(n/cols);
    const cells=shuffle(Array.from({length:cols*rows},(_,i)=>i)).slice(0,n);
    shuffle(q.words.map((w,i)=>({w,i}))).forEach((t,k)=>{
      const c=cells[k], cx=(c%cols+.5)/cols*100, cy=(Math.floor(c/cols)+.5)/rows*72+4;
      const p=document.createElement('button'); p.className='pad'; p.textContent=t.w; p.dataset.w=t.w;
      p.style.left=`calc(${cx}% + ${(Math.random()*16-8)|0}px)`; p.style.top=`calc(${cy}% + ${(Math.random()*10-5)|0}px)`;
      p.style.animationDelay=(Math.random()*2)+'s';
      p.onclick=()=>tap(p); river.appendChild(p);
    });
    frog=document.createElement('div'); frog.className='frog'; frog.textContent='🐸'; frog.style.left='50%'; frog.style.top=(river.clientHeight-30)+'px';
    river.appendChild(frog); prog();
  }
  function tap(p){
    if(busy||p.classList.contains('gone')) return;
    const q=qs[si], need=q.words[pos];
    const pr=relPos(p,river);
    if(p.dataset.w===need){
      busy=true; sfx('jump');
      frog.style.left=pr.x+'px'; frog.style.top=pr.y+'px'; frog.classList.add('jump');
      gTimeout(()=>frog.classList.remove('jump'),200);
      gTimeout(()=>{ p.classList.add('gone'); pos++;
        $('#built').textContent=q.words.slice(0,pos).join(' ');
        busy=false;
        if(pos>=q.words.length){
          busy=true; sfx('ok');
          frog.style.top='-30px';
          gTimeout(()=>sayCheck(g, q.ans, q.zh).then(sc=>{ says.push(sc); si++;
            if(si>=qs.length){ const av=avgSay(says); finishGame(starsByHearts(life),`连成 ${qs.length} 个句子，剩 ${life} 颗心${av!==null?`，跟读平均 ${av} 分`:''}`); }
            else { layout(); speak(qs[si].ans,'T',0.85); } }),700);
        }
      },380);
    } else {
      sfx('bad'); life--; prog();
      const s=document.createElement('div'); s.className='splash'; s.textContent='💦'; s.style.left=pr.x+'px'; s.style.top=pr.y+'px'; river.appendChild(s); gTimeout(()=>s.remove(),800);
      p.classList.add('shake'); gTimeout(()=>p.classList.remove('shake'),400);
      toast(`下一个词不是「${p.dataset.w}」`);
      if(life<=0){ busy=true; gTimeout(()=>finishGame(0,`过了 ${si} 条河，心用完啦`),600); }
    }
  }
  layout(); gTimeout(()=>speak(qs[0].ans,'T',0.85),300);
}

/* =================== 5. 课文赛跑（课文填空） =================== */
function gameRace(){
  const qs=buildQuestions('cloze');
  const N=qs.length, LIMIT=12;
  let qi=0, me=0, rival=0, right=0, left=LIMIT, locked=false;
  const g=gameShell('🏃 课文赛跑', `
    <div class="track"><div class="lane" style="top:44px"></div><div class="lane" style="top:96px"></div><div class="finish"></div>
      <div class="runner" id="rMe" style="top:52px">🏃</div><div class="runner" id="rRival" style="top:4px">🐰</div></div>
    <div class="qtitle" id="rtitle"></div>
    <div class="qmain" id="rq" style="font-size:19px;margin:8px 0 12px"></div>
    <div class="tbar"><i id="tbar"></i></div>
    <div class="opts" id="ropts"></div>
    <div class="feedback" id="fb"></div>`);
  const place=()=>{ const pct=v=>6+v/N*80; $('#rMe').style.left=pct(me)+'%'; $('#rRival').style.left=pct(rival)+'%'; $('#gprog').textContent=`第 ${Math.min(qi+1,N)}/${N} 题`; $('#ghearts').textContent=`🏃${right} : 🐰${Math.round(rival*10)/10}`; };
  function show(){
    if(qi>=N) return end();
    const q=qs[qi]; locked=false; left=LIMIT;
    $('#rtitle').textContent=q.title; $('#rq').innerHTML=q.main; $('#fb').textContent=''; $('#fb').className='feedback';
    $('#ropts').innerHTML=q.opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('');
    $('#ropts').querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(b.textContent===q.ans,b,q));
    $('#tbar').style.transition='none'; $('#tbar').style.width='100%';
    void $('#tbar').offsetWidth; $('#tbar').style.transition=`width ${LIMIT}s linear`; $('#tbar').style.width='0%';
    place();
  }
  gInterval(()=>{ if(locked||qi>=N) return; left--; if(left<=0) pick(false,null,qs[qi],true); },1000);
  function pick(ok,btn,q,timeout){
    if(locked) return; locked=true;
    $('#tbar').style.transition='none';
    if(btn) btn.classList.add(ok?'ok':'bad');
    if(!ok) $('#ropts').querySelectorAll('.opt').forEach(b=>{ if(b.textContent===q.ans) b.classList.add('ok'); });
    if(ok){ right++; me++; sfx('ok'); $('#fb').className='feedback ok'; $('#fb').textContent='🎉 冲呀！'; }
    else { rival+=1; sfx('bad'); $('#fb').className='feedback bad'; $('#fb').innerHTML=(timeout?'⏰ 时间到！':'小兔子超过你啦！')+' 答案：'+esc(q.ans)+(q.explain?`<br><span style="color:var(--muted);font-weight:400">${esc(q.explain)}</span>`:''); }
    rival+=0.45; place();
    if(q.full) speak(q.full,'T',0.85);
    gTimeout(()=>{ qi++; show(); }, ok?1500:2600);
  }
  function end(){
    const pct=right/N, stars=pct>=.9?3:pct>=.7?2:pct>=.5?1:0;
    finishGame(stars, `${me>=rival?'🏆 你赢了小兔子！':'🐰 小兔子先到终点'} 答对 ${right}/${N} 题`);
  }
  show();
}

const GAMES = { vocab:gameMatch, listen:gameWhack, spell:gameBalloon, order:gameFrog, cloze:gameRace };

/* =====================================================================
 * 高年级加关（数据来自每课的 phrases / grammar）
 *  mix → 怪兽大作战（三、四年级：词组+语法）
 *  phrase → 词组钓鱼   use → 火箭升空（词组运用）   grammar → 语法打怪兽（五年级）
 * ===================================================================== */
(function(){
  const css=`
  .pond{position:relative;height:350px;border-radius:16px;background:linear-gradient(180deg,#d4f0ff 0 15%,#5ec0ee 15%,#2f8fd0);overflow:hidden}
  .pond .boat{position:absolute;top:2px;left:50%;transform:translateX(-50%);font-size:38px}
  .pond .weed{position:absolute;bottom:-4px;font-size:30px;opacity:.8}
  .fish{position:absolute;left:6px;display:flex;align-items:center;gap:2px;cursor:pointer;will-change:transform;z-index:2}
  .fish .fe{font-size:32px;line-height:1}
  .fish .lb{background:#fff;border-radius:12px;padding:5px 10px;font-weight:800;font-size:15px;box-shadow:0 2px 0 rgba(0,0,0,.18);max-width:200px;line-height:1.25}
  .fish.right .lb{background:#dff7e2;outline:3px solid var(--green)}
  .fish.flee{opacity:.35;pointer-events:none;filter:grayscale(1)}
  .fish.caught{transition:top .7s ease-in,opacity .7s;top:-70px!important;opacity:0}
  .arena{position:relative;height:150px;border-radius:16px;background:linear-gradient(180deg,#2d2b55 0 62%,#6b4f9e 62%);overflow:hidden;margin-bottom:10px}
  .arena .me{position:absolute;left:12%;bottom:14px;font-size:46px}
  .arena .mon{position:absolute;right:10%;bottom:10px;font-size:64px;text-align:center;transition:transform .2s}
  .arena .hpw{position:absolute;right:6%;top:10px;width:42%;height:12px;background:rgba(255,255,255,.25);border-radius:8px;overflow:hidden}
  .arena .hpw i{display:block;height:100%;background:linear-gradient(90deg,#ff5b5b,#ffb347);transition:width .4s}
  .arena .lbl{position:absolute;right:6%;top:24px;color:#fff;font-size:12px;opacity:.85}
  .zap{position:absolute;left:24%;bottom:40px;font-size:34px;animation:zap .45s ease-in forwards;pointer-events:none}
  @keyframes zap{to{left:76%;transform:scale(1.6)}}
  .hit2{position:absolute;left:14%;bottom:50px;font-size:34px;animation:floatUp .8s forwards;pointer-events:none}
  .space{position:relative;height:210px;border-radius:16px;background:radial-gradient(circle at 20% 30%,#fff 0 1px,transparent 2px) 0 0/37px 41px,radial-gradient(circle at 70% 60%,#fff 0 1px,transparent 2px) 0 0/53px 47px,linear-gradient(180deg,#0b1440,#283c86 70%,#4a6fc4);overflow:hidden;margin-bottom:10px}
  .space .moon{position:absolute;right:14px;top:10px;font-size:40px}
  .space .ground{position:absolute;left:0;right:0;bottom:0;height:16px;background:#6c8a5a}
  .space .rk{position:absolute;left:50%;bottom:16px;font-size:44px;transform:translateX(-50%) rotate(-45deg);transition:bottom .6s ease-out}
  .space .rk.wob{animation:wob .4s}
  @keyframes wob{25%{margin-left:-8px}75%{margin-left:8px}}
  .space .rk.fly{transition:bottom 1.2s ease-in,left 1.2s ease-in;bottom:240px!important;left:85%}
  .space .alt{position:absolute;left:10px;top:10px;color:#fff;font-size:13px;opacity:.9}
  .bq{font-size:19px;font-weight:800;text-align:center;margin:6px 0 12px;line-height:1.45}
  .bq .zh{display:block;font-size:14px;color:var(--muted);font-weight:400;margin-top:4px}
  .bq .cn{font-size:26px;color:var(--green-d)}
  .tagx{display:inline-block;font-size:12px;border-radius:10px;padding:2px 10px;background:#ffe9d6;color:#c25d18;font-weight:700}
  .tagx.g{background:#e6ecff;color:#3d5bd6}
  `;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
})();

const blankHtml = s => esc(s).replace('___','<u>&nbsp;&nbsp;?&nbsp;&nbsp;</u>');
function bookPhrases(u){ return u.book.units.flatMap(x=>x.phrases||[]); }
function phraseOpts(p, u, field, n=4){
  const own=(u.phrases||[]).filter(x=>x!==p), more=bookPhrases(u).filter(x=>x!==p&&!own.includes(x));
  const vals=[...shuffle(own),...shuffle(more)].map(x=>x[field]).filter((v,i,a)=>v&&v!==p[field]&&a.indexOf(v)===i);
  return shuffle([p[field],...vals.slice(0,n-1)]);
}
const EXTRA_Q = {
  phrase: u => shuffle(u.phrases||[]).slice(0,8).map((p,i)=> i%2
    ? {tag:'词组意思', kind:'en2zh', main:`<span class="cn">${esc(p.en)}</span><span class="zh">是什么意思？</span>`, show:p.en, say:p.en, opts:phraseOpts(p,u,'zh'), ans:p.zh, full:p.en, e:p.ex}
    : {tag:'词组意思', kind:'zh2en', main:`<span class="cn">${esc(p.zh)}</span><span class="zh">用英语怎么说？</span>`, show:p.zh, opts:phraseOpts(p,u,'en'), ans:p.en, full:p.en, e:p.ex}),
  use: u => shuffle((u.phrases||[]).filter(p=>p.ex&&p.ex.toLowerCase().includes(p.en.toLowerCase()))).slice(0,7).map(p=>{
    const i=p.ex.toLowerCase().indexOf(p.en.toLowerCase());
    return {tag:'词组运用', main:blankHtml(p.ex.slice(0,i)+'___'+p.ex.slice(i+p.en.length)), opts:phraseOpts(p,u,'en'), ans:p.en, full:p.ex, e:`${p.en}：${p.zh}`};
  }),
  grammar: u => shuffle(u.grammar||[]).slice(0,8).map(g=>({tag:'语法', g:1, main:blankHtml(g.q), opts:shuffle([...g.o]), ans:g.o[g.a], full:g.q.replace('___',g.o[g.a]), e:g.e})),
  mix: u => {
    const ph=EXTRA_Q.phrase(u), gr=EXTRA_Q.grammar(u), out=[];
    const nP=gr.length?Math.min(4,ph.length):Math.min(8,ph.length), nG=Math.min(8-nP,gr.length);
    for(let i=0;i<Math.max(nP,nG);i++){ if(i<nP) out.push(ph[i]); if(i<nG) out.push(gr[i]); }
    return out;
  }
};
const _buildQuestions=buildQuestions;
buildQuestions=function(key){ return EXTRA_Q[key] ? EXTRA_Q[key](state.unit) : (_buildQuestions(key)||[]); };

/* =================== 6a. 词组钓鱼（词组意思） =================== */
function gameFish(){
  const qs=EXTRA_Q.phrase(state.unit), N=qs.length, FISH=['🐟','🐠','🐡','🐟','🐠'];
  let qi=0, life=3, got=0, locked=false;
  const g=gameShell('🎣 词组钓鱼', `<div class="gtip" id="ftip"></div><div class="pond" id="pond"></div><div class="feedback" id="fb"></div>`);
  const pond=$('#pond');
  const prog=()=>{ $('#gprog').textContent=`第 ${Math.min(qi+1,N)}/${N} 条 · 钓到 ${got}`; $('#ghearts').textContent=hearts(life); };
  function show(){
    if(qi>=N) return finishGame(starsByHearts(life), `钓到 ${got}/${N} 条词组鱼，剩 ${life} 颗心`);
    const q=qs[qi]; locked=false; prog(); $('#fb').textContent=''; $('#fb').className='feedback';
    $('#ftip').innerHTML = q.kind==='zh2en'
      ? `钓出意思是 <span class="big">「${esc(q.show)}」</span> 的鱼`
      : `<span class="big">${esc(q.show)}</span> <button class="replay" id="rep">🔊</button> 是什么意思？`;
    $('#rep')?.addEventListener('click',()=>speak(q.say,'T',0.8));
    if(q.say) gTimeout(()=>speak(q.say,'T',0.8),250);
    pond.innerHTML=`<div class="boat">🚣</div><div class="weed" style="left:6%">🌿</div><div class="weed" style="right:8%">🪸</div>`;
    const W=pond.clientWidth;
    q.opts.forEach((o,k)=>{
      const f=document.createElement('div'); f.className='fish';
      f.innerHTML=`<span class="fe">${FISH[(qi+k)%FISH.length]}</span><span class="lb">${esc(o)}</span>`;
      f.style.top=(17+k*20.5)+'%'; pond.appendChild(f);
      const maxX=Math.max(0,W-f.offsetWidth-10), dur=5200+Math.random()*3200;
      f._a=f.animate([{transform:'translateX(0)'},{transform:`translateX(${maxX}px)`}],{duration:dur,direction:'alternate',iterations:Infinity,easing:'ease-in-out',delay:-Math.random()*dur});
      f.onclick=()=>pick(f,o,q);
    });
  }
  function pick(f,o,q){
    if(locked) return; locked=true;
    const ok=o===q.ans;
    if(ok){ got++; sfx('ok'); f._a.pause(); f.classList.add('right'); gTimeout(()=>f.classList.add('caught'),250);
      const p=relPos(f,g); floatScore(g,p.x,p.y-20,'+1 🐟');
      $('#fb').className='feedback ok'; $('#fb').innerHTML=`🎉 钓到啦！<b>${esc(q.full)}</b>${q.kind==='en2zh'?'':''}${q.e?`<br><span style="color:var(--muted);font-weight:400">例：${esc(q.e)}</span>`:''}`;
      speak(q.full,'T',0.85);
    } else {
      life--; sfx('bad'); f.classList.add('shake','flee');
      pond.querySelectorAll('.fish').forEach(x=>{ if(x.querySelector('.lb').textContent===q.ans){ x._a.pause(); x.classList.add('right'); } });
      $('#fb').className='feedback bad'; $('#fb').innerHTML=`鱼跑啦！正确答案：<b>${esc(q.ans)}</b>${q.e?`<br><span style="color:var(--muted);font-weight:400">例：${esc(q.e)}</span>`:''}`;
      speak(q.full,'T',0.85);
    }
    prog();
    if(life<=0) return gTimeout(()=>finishGame(0,`钓到 ${got} 条，心用完啦，再来一次吧`),2200);
    gTimeout(()=>{ qi++; show(); }, ok?1700:2900);
  }
  show();
}

/* =================== 6b. 打怪兽（语法 / 词组+语法） =================== */
function gameBattle(kind){
  const qs=EXTRA_Q[kind](state.unit), N=qs.length, HP=Math.max(1,Math.ceil(N*0.7));
  const MON=['👾','👹','🐲','🦖','👻','🦑'][Math.random()*6|0];
  let qi=0, right=0, hp=HP, locked=false;
  const title = kind==='mix' ? '👾 怪兽大作战' : '⚔️ 语法打怪兽';
  const g=gameShell(title, `
    <div class="arena" id="arena"><div class="me">🧙</div><div class="hpw"><i id="hpb" style="width:100%"></i></div><div class="lbl" id="hpl"></div><div class="mon" id="mon">${MON}</div></div>
    <div style="text-align:center"><span class="tagx" id="btag"></span></div>
    <div class="bq" id="bq"></div><div class="opts" id="bopts"></div><div class="feedback" id="fb"></div>`);
  const arena=$('#arena');
  const prog=()=>{ $('#gprog').textContent=`第 ${Math.min(qi+1,N)}/${N} 题`; $('#ghearts').textContent=`💥 ${right}`; $('#hpb').style.width=(hp/HP*100)+'%'; $('#hpl').textContent=hp>0?`怪兽血量 ${hp}/${HP}`:'怪兽被打败啦！'; };
  function show(){
    if(qi>=N) return end();
    const q=qs[qi]; locked=false; prog();
    $('#btag').textContent=q.tag; $('#btag').className='tagx'+(q.g?' g':'');
    $('#bq').innerHTML=q.main; $('#fb').textContent=''; $('#fb').className='feedback';
    $('#bopts').innerHTML=q.opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('');
    $('#bopts').querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(b,q));
    if(q.say) gTimeout(()=>speak(q.say,'T',0.8),250);
  }
  function pick(b,q){
    if(locked) return; locked=true;
    const ok=b.textContent===q.ans; b.classList.add(ok?'ok':'bad');
    if(ok){
      right++; sfx('ok');
      const z=document.createElement('div'); z.className='zap'; z.textContent='⚡'; arena.appendChild(z);
      gTimeout(()=>{ z.remove(); const m=$('#mon'); if(!m) return; m.classList.add('shake'); gTimeout(()=>m.classList.remove('shake'),400); if(hp>0) hp--; if(hp===0) m.textContent='😵'; prog(); },450);
      $('#fb').className='feedback ok'; $('#fb').innerHTML='💥 打中啦！'+(q.e?`<br><span style="color:var(--muted);font-weight:400">${esc(q.e)}</span>`:'');
    } else {
      sfx('bad'); arena.classList.add('shake'); gTimeout(()=>arena.classList.remove('shake'),400);
      const h=document.createElement('div'); h.className='hit2'; h.textContent='💢'; arena.appendChild(h); gTimeout(()=>h.remove(),800);
      $('#bopts').querySelectorAll('.opt').forEach(x=>{ if(x.textContent===q.ans) x.classList.add('ok'); });
      $('#fb').className='feedback bad'; $('#fb').innerHTML='怪兽躲开了！正确答案：<b>'+esc(q.ans)+'</b>'+(q.e?`<br><span style="color:var(--muted);font-weight:400">${esc(q.e)}</span>`:'');
    }
    if(q.full) speak(q.full,'T',0.85);
    gTimeout(()=>{ qi++; show(); }, ok?1700:3200);
  }
  function end(){
    const pct=right/Math.max(1,N), stars=pct>=.9?3:pct>=.7?2:pct>=.5?1:0;
    finishGame(stars, `${hp===0?'🏆 打败了怪兽！':'👾 怪兽逃跑了…'} 答对 ${right}/${N} 题`);
  }
  show();
}

/* =================== 6c. 火箭升空（词组运用：把词组放回句子） =================== */
function gameRocket(){
  const qs=EXTRA_Q.use(state.unit), N=qs.length;
  let qi=0, right=0, locked=false;
  const g=gameShell('🚀 火箭升空', `
    <div class="space" id="space"><div class="alt" id="alt"></div><div class="moon">🌕</div><div class="ground"></div><div class="rk" id="rk">🚀</div></div>
    <div class="gtip">选出合适的词组，补全课文句子，给火箭加油！</div>
    <div class="bq" id="bq"></div><div class="opts" id="bopts"></div><div class="feedback" id="fb"></div>`);
  const rk=$('#rk');
  const prog=()=>{ $('#gprog').textContent=`第 ${Math.min(qi+1,N)}/${N} 题`; $('#ghearts').textContent=`⛽ ${right}`; rk.style.bottom=(16+right/Math.max(1,N)*120)+'px'; $('#alt').textContent=`高度 ${right*1000} 米`; };
  function show(){
    if(qi>=N) return end();
    const q=qs[qi]; locked=false; prog();
    $('#bq').innerHTML=q.main; $('#fb').textContent=''; $('#fb').className='feedback';
    $('#bopts').innerHTML=q.opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('');
    $('#bopts').querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(b,q));
  }
  function pick(b,q){
    if(locked) return; locked=true;
    const ok=b.textContent===q.ans; b.classList.add(ok?'ok':'bad');
    if(ok){ right++; sfx('jump'); $('#fb').className='feedback ok'; $('#fb').innerHTML='🔥 加油成功！'+`<br><span style="color:var(--muted);font-weight:400">${esc(q.e)}</span>`; }
    else { sfx('bad'); rk.classList.add('wob'); gTimeout(()=>rk.classList.remove('wob'),400);
      $('#bopts').querySelectorAll('.opt').forEach(x=>{ if(x.textContent===q.ans) x.classList.add('ok'); });
      $('#fb').className='feedback bad'; $('#fb').innerHTML='燃料不对！正确答案：<b>'+esc(q.ans)+'</b>'+`<br><span style="color:var(--muted);font-weight:400">${esc(q.e)}</span>`; }
    prog(); speak(q.full,'T',0.85);
    gTimeout(()=>{ qi++; show(); }, ok?1900:3200);
  }
  function end(){
    const pct=right/Math.max(1,N), stars=pct>=.9?3:pct>=.7?2:pct>=.5?1:0;
    if(stars>=2){ rk.classList.add('fly'); sfx('win'); }
    gTimeout(()=>finishGame(stars, `${stars>=2?'🌕 火箭飞上月球啦！':'🚀 火箭还差一点燃料'} 答对 ${right}/${N} 题`), stars>=2?1300:300);
  }
  show();
}

Object.assign(GAMES, { phrase:gameFish, use:gameRocket, grammar:()=>gameBattle('grammar'), mix:()=>gameBattle('mix') });
