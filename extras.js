/* 小树英语 · 扩展功能：点词查义 / 生词本 / 听写 / 打卡日历 / 讲义打印 / 分享
   依赖 index.html 里的 state、store、save、render、speak、UNITS、CAST 等，以及 games.js 的 sfx */

/* ---------------- 样式 ---------------- */
(function(){
  const css=`
  .wd{border-bottom:1.5px dashed #8bc47e;cursor:pointer;border-radius:4px;padding:0 1px}
  .wd:active,.wd.hit{background:#fff3b0}
  .go{display:inline-block;margin-top:6px;background:var(--orange);color:#fff;font-weight:700;font-size:12px;padding:4px 10px;border-radius:12px;box-shadow:0 2px 0 #c25d18}
  .gobar{margin-top:14px;background:linear-gradient(135deg,#ffb347,#ff8a3d);color:#fff;border-radius:18px;padding:14px;display:flex;align-items:center;gap:10px;font-weight:700;box-shadow:0 3px 0 #c25d18;width:100%;text-align:left}
  .gobar .ic{font-size:30px}
  .tools{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 12px}
  .tool{background:#fff;border-radius:16px;padding:10px 6px;text-align:center;box-shadow:0 3px 0 #d6ecd0;font-size:13px;font-weight:600}
  .tool .ic{font-size:24px;display:block;margin-bottom:2px}
  .tool small{display:block;font-weight:400;color:var(--muted);font-size:11px;margin-top:1px}
  .wcard{text-align:center}
  .wcard .em{font-size:54px}
  .wcard .en{font-size:30px;font-weight:800}
  .wcard .zh{font-size:18px;color:var(--green-d);font-weight:700;margin-top:4px}
  .vrow{background:#fff;border-radius:14px;padding:10px 12px;margin-bottom:8px;display:flex;align-items:center;gap:10px;box-shadow:0 2px 0 #e3eedf}
  .vrow .em{font-size:24px;width:32px;text-align:center}
  .vrow b{font-size:16px}
  .vrow .zh{color:var(--muted);font-size:13px}
  .vrow .act{margin-left:auto;display:flex;gap:6px}
  .vrow .act button{width:34px;height:34px;border-radius:50%;background:#f1f7ee;font-size:16px}
  .ptitle{font-size:20px;font-weight:800;margin:2px 2px 12px;display:flex;align-items:center;gap:8px}
  .dinput{width:100%;font-size:26px;text-align:center;padding:12px;border-radius:16px;border:2px solid #dbe7fb;outline:none;font-weight:700;letter-spacing:1px;margin-top:6px}
  .dinput:focus{border-color:var(--sky1)}
  .dinput.ok{border-color:var(--green);background:#eefbea}
  .dinput.bad{border-color:var(--red);background:#fff1f1}
  .diff .x{color:var(--red);text-decoration:underline}
  .cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;text-align:center}
  .cal .h{font-size:12px;color:var(--muted)}
  .cal .d{height:40px;padding:0;min-width:0;border-radius:10px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px;position:relative}
  .cal .d.study{background:#fff6d9}
  .cal .d.done{background:var(--green);color:#fff;font-weight:700}
  .cal .d.today{outline:2px solid var(--orange)}
  .cal .d i{font-style:normal;font-size:10px;line-height:1}
  .streak{background:linear-gradient(135deg,#ffb347,#ff7a59);color:#fff;border-radius:20px;padding:16px;display:flex;align-items:center;gap:14px;margin-bottom:12px}
  .streak .n{font-size:40px;font-weight:900;line-height:1}
  .ho{background:#fff;color:#222;padding:18px 16px;border-radius:12px;font-size:14px;line-height:1.55}
  .ho h1{font-size:20px;margin:0 0 2px;text-align:center}
  .ho .meta{text-align:center;color:#888;font-size:12px;margin-bottom:10px}
  .ho h2{font-size:15px;margin:16px 0 8px;padding-left:8px;border-left:4px solid var(--green)}
  .ho table{width:100%;border-collapse:collapse;font-size:13px}
  .ho td,.ho th{border:1px solid #ccd;padding:5px 6px;text-align:left;vertical-align:middle}
  .ho th{background:#f2f7ef}
  .ho .copy{height:26px;background:repeating-linear-gradient(180deg,transparent 0 6px,#c9d3e0 6px 7px)}
  .ho .fq{white-space:nowrap;font-size:12px}
  .ho .fq.h{color:#d9480f;font-weight:700} .ho .fq.m{color:#1c7ed6} .ho .fq.l{color:#868e96}
  .ho ol{padding-left:22px;margin:4px 0} .ho li{margin:6px 0}
  .ho .sec{font-weight:700;color:#7b4fc9;margin-top:8px}
  .ho .zh{color:#777;font-size:12px}
  .ho .blank{display:inline-block;min-width:90px;border-bottom:1px solid #333}
  .ho .ans{font-size:12px;color:#555;border-top:1px dashed #bbb;margin-top:18px;padding-top:8px}
  @media print{
    @page{margin:14mm}
    html,body,#app{background:#fff!important;box-shadow:none!important;max-width:none!important}
    .top,.bottom,.noprint,.toast{display:none!important}
    main{padding:0!important}
    .ho{padding:0;border-radius:0;font-size:12.5px}
    .ho h2{break-after:avoid} .ho tr,.ho li{break-inside:avoid}
  }`;
  const s=document.createElement('style'); s.textContent=css; document.head.appendChild(s);
})();

/* ---------------- 存储补充 ---------------- */
store.vocab ||= {};     // 生词本 {en:{en,zh,em,u,t,miss}}
store.checkin ||= {};   // 打卡 {'2026-12-05':1}
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

/* ---------------- 词典：课本词表 + 课文常用词 ---------------- */
const GLOSS = {
  li:'李（姓）', max:'Max（人名）', a:'一（个）', about:'关于', across:'穿过', ah:'啊', all:'所有；全部', am:'是', an:'一（个）', and:'和', animal:'动物', animals:'动物（复数）',
  are:'是', ask:'问', at:'在', back:'回来；后面', bag:'包', be:'是；成为', bear:'熊', black:'黑色的', blouse:'女式衬衫', boat:'小船', both:'两个都',
  but:'但是', butterfly:'蝴蝶', can:'能；会', car:'小汽车', careful:'小心的', cat:'猫', change:'换；改变', class:'班级；课', classmate:'同学',
  climb:'爬', come:'来', cool:'酷；凉爽的', cream:'奶油', crossing:'人行横道', daddy:'爸爸', days:'天（复数）', do:'做', does:'做（第三人称）',
  "don't":'不要（do not）', down:'向下', eyes:'眼睛', find:'找到', flower:'花', for:'为了；给', four:'四', friend:'朋友', from:'来自', fun:'乐趣；有趣的',
  get:'得到；变得', going:'去（进行时）', good:'好的', goodbye:'再见', grandma:'奶奶；外婆', hand:'手', hands:'手（复数）', have:'有', "he's":'他是（he is）',
  head:'头', here:'这里', hey:'嘿', hill:'小山', hold:'握住；拿着', hooray:'好哇；万岁', how:'怎样；多么', i:'我', "i'll":'我将（I will）', "i'm":'我是（I am）',
  ice:'冰', in:'在……里', is:'是', "it's":'它是（it is）', it:'它', join:'加入', juice:'果汁', know:'知道', let:'让', "let's":'让我们（let us）',
  light:'灯；光', like:'喜欢；像', lily:'百合', london:'伦敦', look:'看', looking:'看（进行时）', love:'爱', lovely:'可爱的；美好的', magical:'神奇的',
  make:'做；制作', me:'我（宾格）', mean:'意思是', meatballs:'肉丸', miss:'小姐；老师（称呼）', mum:'妈妈', my:'我的', need:'需要', new:'新的', no:'不；没有',
  not:'不', now:'现在', oh:'哦', ok:'好的', old:'旧的；老的', on:'在……上', one:'一', or:'或者', ouch:'哎哟', outside:'外面', over:'在……上方；结束',
  put:'放；穿上（put on）', really:'真的', sandbag:'沙包', she:'她', shop:'商店', sister:'姐姐；妹妹', sit:'坐', sleepy:'困的', so:'如此；所以', some:'一些',
  sports:'运动', still:'仍然', straight:'直的；直接', surprise:'惊喜', swings:'秋千', sydney:'悉尼', thank:'感谢', thanks:'谢谢', "that's":'那是（that is）',
  the:'这个；那个', them:'他们（宾格）', "there's":'有（there is）', this:'这个', three:'三', tight:'紧的', to:'到；向', today:'今天', toe:'脚趾',
  together:'一起', too:'也；太', toy:'玩具', train:'火车', trees:'树（复数）', tree:'树', try:'试一试', two:'二', up:'向上', us:'我们（宾格）', vegetables:'蔬菜',
  wait:'等待', walk:'走', ways:'方向；方式', we:'我们', welcome:'欢迎', what:'什么', "what's":'是什么（what is）', where:'哪里', which:'哪一个', whee:'哇（欢呼）',
  wow:'哇', yes:'是的', you:'你；你们', "you're":'你是（you are）', your:'你的', yum:'好吃', zebra:'斑马', he:'他', they:'他们', our:'我们的', his:'他的', her:'她的',
  red:'红色的', blue:'蓝色的', green:'绿色的', yellow:'黄色的', white:'白色的', big:'大的', small:'小的', go:'走；去', stop:'停', see:'看见', play:'玩'
};
const DICT={};
UNITS.forEach(u=>u.words.forEach(w=>{ DICT[w.en.toLowerCase()] ||= {zh:w.zh, em:w.em, u:u.id}; }));
function lookup(raw){
  const k=raw.toLowerCase().replace(/[^a-z'-]/g,'');
  const cands=[k, k.replace(/'s$/,''), k.replace(/es$/,''), k.replace(/s$/,'')];
  for(const c of cands){
    if(DICT[c]) return {en:c, ...DICT[c]};
    if(GLOSS[c]) return {en:c, zh:GLOSS[c]};
  }
  const name=Object.values(CAST).find(c=>c.name.toLowerCase()===k);
  if(name) return {en:raw, zh:'人名', em:name.em};
  return {en:k, zh:''};
}

/* ---------------- 分享 ---------------- */
async function shareText(text){
  const url=/^https?:/.test(location.protocol)?location.href.split('?')[0].split('#')[0]:'';
  if(navigator.share){ try{ await navigator.share(url?{title:'小树英语', text, url}:{title:'小树英语', text}); return; }catch(e){ if(e.name==='AbortError') return; } }
  try{ await navigator.clipboard.writeText(url?text+' '+url:text); toast('已复制，去微信粘贴给朋友吧'); }
  catch{ prompt('复制下面的文字分享：', url?text+' '+url:text); }
}

/* ---------------- 生词本 ---------------- */
function addVocab(w, uid, quiet){
  const k=w.en.toLowerCase(); if(!k) return;
  const e=store.vocab[k] ||= {en:w.en, zh:w.zh||'', em:w.em||'', u:uid||state.unit?.id||'', t:Date.now(), miss:0};
  e.miss++; if(!e.zh && w.zh) e.zh=w.zh; save();
  if(!quiet) toast('⭐ 已加入生词本');
}
function inVocab(en){ return !!store.vocab[en.toLowerCase()]; }

function openWord(raw){
  const w=lookup(raw);
  speak(w.en.length>1?w.en:raw,'T',0.8);
  const bg=document.createElement('div'); bg.className='sheet-bg';
  const draw=()=>{ bg.innerHTML=`<div class="sheet"><div class="wcard">
      <div class="em">${w.em||'🔤'}</div><div class="en">${esc(w.en)}</div>
      <div class="zh">${w.zh?esc(w.zh):'<span style="color:var(--muted);font-weight:400;font-size:14px">词表里还没有这个词的中文，先听听发音吧</span>'}</div></div>
      <div class="row"><button class="btn ghost" id="wSay">🔊 再听</button>
      ${inVocab(w.en)?'<button class="btn ghost" id="wDel">✓ 已在生词本</button>':'<button class="btn orange" id="wAdd">⭐ 加入生词本</button>'}
      <button class="btn" id="wOk">好的</button></div></div>`;
    bg.querySelector('#wSay').onclick=()=>speak(w.en,'T',0.7);
    bg.querySelector('#wOk').onclick=()=>bg.remove();
    bg.querySelector('#wAdd')?.addEventListener('click',()=>{ addVocab(w); draw(); });
    bg.querySelector('#wDel')?.addEventListener('click',()=>{ delete store.vocab[w.en.toLowerCase()]; save(); toast('已从生词本移除'); draw(); });
  };
  draw(); document.body.appendChild(bg);
  bg.onclick=e=>{ if(e.target===bg) bg.remove(); };
}

/* ---------------- 打卡 ---------------- */
function studiedOn(k){ return (store.time[k]||0)>=60 || (store.starsDay[k]||0)>0; }
function streak(){
  const d=new Date(); if(!store.checkin[dayKey(d)]) d.setDate(d.getDate()-1);
  let n=0; while(store.checkin[dayKey(d)]){ n++; d.setDate(d.getDate()-1); }
  return n;
}
function canCheckin(){ const k=todayKey(); return (store.time[k]||0)>=180 || (store.starsDay[k]||0)>0; }
function doCheckin(){
  const k=todayKey();
  if(store.checkin[k]) return toast('今天已经打过卡啦 ✅');
  if(!canCheckin()) return toast('先学 3 分钟或闯过 1 关，再来打卡哦');
  store.checkin[k]=1; save(); sfx('win');
  toast(`🎉 打卡成功！已连续 ${streak()} 天`, 2200);
  speak('Well done! See you tomorrow!','T',0.9);
}

/* ---------------- 视图 ---------------- */
const EXTRA_VIEWS = {
  vocab: renderVocab, dict: renderDict, checkin: renderCheckin, handout: renderHandout
};
function goView(v, extra){ state.from = state.view==='unit' ? 'unit' : (state.from && EXTRA_VIEWS[state.view] ? state.from : 'home'); Object.assign(state, extra||{}); state.view=v; render(); }
function extraHeader(title){
  $('#unitName').textContent=title;
  $('#unitStars').classList.add('hidden');
}

function renderVocab(){
  extraHeader('📒 我的生词本');
  const list=Object.values(store.vocab).sort((a,b)=>b.t-a.t);
  main.innerHTML=`
    <div class="ptitle">📒 生词本 <span style="font-size:13px;color:var(--muted);font-weight:400">${list.length} 个</span></div>
    ${list.length?`<div class="row" style="margin:0 0 14px"><button class="btn orange" id="vDict">🎧 听写生词</button><button class="btn ghost" id="vPlay">🔊 全部听一遍</button></div>`:''}
    ${list.length? list.map(w=>`<div class="vrow" data-en="${esc(w.en)}">
        <span class="em">${w.em||'🔤'}</span><div><b>${esc(w.en)}</b><div class="zh">${esc(w.zh||'—')}${w.miss>1?` · 错过 ${w.miss} 次`:''}</div></div>
        <div class="act"><button data-say title="听">🔊</button><button data-del title="记住了，移出生词本">✓</button></div></div>`).join('')
      : `<div class="quiz" style="text-align:center;color:var(--muted);line-height:1.8">还没有生词哦～<br>📖 点读时打开「点词查义」，点任意单词可以收藏<br>🔤 背单词时点「不认识」会自动收进来<br>🎧 听写写错的词也会自动收进来</div>`}`;
  main.querySelectorAll('.vrow').forEach(r=>{
    const en=r.dataset.en;
    r.querySelector('[data-say]').onclick=()=>speak(en,'T',0.8);
    r.querySelector('[data-del]').onclick=()=>{ delete store.vocab[en.toLowerCase()]; save(); sfx('ok'); renderVocab(); };
  });
  $('#vDict')?.addEventListener('click',()=>startDict(list.map(w=>({en:w.en,zh:w.zh,em:w.em})),'生词听写'));
  $('#vPlay')?.addEventListener('click',async()=>{ for(const w of list){ if(state.view!=='vocab') break; await speak(w.en,'T',0.8); await sleep(600); } });
}

/* ---- 听写 ---- */
function startDict(words, title){
  const list=words.filter(w=>/[a-z]/i.test(w.en));
  if(!list.length) return toast('没有可以听写的单词');
  goView('dict', {dict:{title, list:shuffle(list), i:0, right:0, wrong:[], hint:false, done:false}});
}
function renderDict(){
  const D=state.dict; extraHeader('🎧 '+D.title);
  if(D.i>=D.list.length) return dictResult();
  const w=D.list[D.i];
  main.innerHTML=`<div class="quiz">
    <div class="qhead"><span>🎧 ${esc(D.title)}</span><span>第 ${D.i+1} / ${D.list.length} 个 · 对 ${D.right}</span></div>
    <div class="bar"><i style="width:${D.i/D.list.length*100}%"></i></div>
    <button class="listen" id="dSay">🔊</button>
    <div style="text-align:center;min-height:26px">${D.hint?`<span style="font-size:20px">${w.em||''} ${esc(w.zh||'')}</span>`:`<button class="chip" id="dHint">💡 看中文提示</button>`}</div>
    <input class="dinput" id="dIn" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="听到什么就写什么">
    <div class="feedback" id="dFb"></div>
    <div class="row"><button class="btn ghost" id="dSkip">不会写</button><button class="btn" id="dOk">提交</button></div></div>`;
  const inp=$('#dIn'), say=()=>speak(w.en,'T',0.75);
  setTimeout(say,250); inp.focus();
  $('#dSay').onclick=()=>{ say(); inp.focus(); };
  $('#dHint')?.addEventListener('click',()=>{ D.hint=true; const v=inp.value; renderDict(); $('#dIn').value=v; });
  let locked=false;
  const check=give=>{
    if(locked) return;
    const got=inp.value.trim().replace(/\s+/g,' ').toLowerCase(), ans=w.en.toLowerCase();
    if(!got && !give){ toast('先写一写再提交哦'); return; }
    locked=true;
    if(got===ans){ D.right++; sfx('ok'); inp.classList.add('ok'); $('#dFb').className='feedback ok'; $('#dFb').textContent='✅ 写对啦！'; setTimeout(()=>{ D.i++; renderDict(); },900); return; }
    sfx('bad'); inp.classList.add('bad'); D.wrong.push(w); addVocab(w, null, true);
    const diff=markDiff(w.en, got);
    $('#dFb').className='feedback bad';
    $('#dFb').innerHTML=`正确写法：<span class="diff" style="font-size:22px">${diff}</span><br><span style="font-weight:400;color:var(--muted)">已放进生词本</span>`;
    say();
    $('#dOk').textContent='下一个 →'; $('#dOk').onclick=()=>{ D.i++; renderDict(); };
    $('#dSkip').style.visibility='hidden';
  };
  $('#dOk').onclick=()=>check(false);
  $('#dSkip').onclick=()=>check(true);
  inp.onkeydown=e=>{ if(e.key==='Enter'){ if(locked) $('#dOk').click(); else check(false); } };
}
// 用最长公共子序列标出孩子漏写/写错的字母
function markDiff(ans, got){
  const A=[...ans], B=[...got], n=A.length, m=B.length, L=Array.from({length:n+1},()=>Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) L[i][j]= A[i].toLowerCase()===B[j] ? L[i+1][j+1]+1 : Math.max(L[i+1][j],L[i][j+1]);
  const keep=new Set(); let i=0,j=0;
  while(i<n&&j<m){ if(A[i].toLowerCase()===B[j]){ keep.add(i); i++; j++; } else if(L[i+1][j]>=L[i][j+1]) i++; else j++; }
  return A.map((c,k)=>keep.has(k)?esc(c):`<span class="x">${esc(c)}</span>`).join('');
}
function dictResult(){
  const D=state.dict, n=D.list.length, pct=Math.round(D.right/n*100);
  const stars=pct>=90?3:pct>=70?2:pct>=50?1:0;
  main.innerHTML=`<div class="quiz result">
    <div class="big">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
    <h3>听写完成：${D.right} / ${n}</h3>
    ${D.wrong.length?`<p style="color:var(--muted)">写错的词：${D.wrong.map(w=>`<b style="color:var(--red)">${esc(w.en)}</b>`).join('、')}<br>已经放进生词本啦</p>`:'<p>全部写对，太棒了！🎉</p>'}
    <div class="row">${D.wrong.length?'<button class="btn orange" id="dRe">再写错的</button>':''}<button class="btn ghost" id="dAgain">重新听写</button><button class="btn" id="dBack">返回</button></div>
    <div class="row"><button class="chip" id="dShare">📤 分享成绩</button></div></div>`;
  if(stars) sfx('win');
  $('#dRe')?.addEventListener('click',()=>{ Object.assign(D,{list:shuffle(D.wrong),i:0,right:0,wrong:[],hint:false}); renderDict(); });
  $('#dAgain').onclick=()=>{ Object.assign(D,{list:shuffle(D.list),i:0,right:0,wrong:[],hint:false}); renderDict(); };
  $('#dBack').onclick=()=>$('#backBtn').click();
  $('#dShare').onclick=()=>shareText(`我在小树英语完成了「${D.title}」，${n} 个单词写对 ${D.right} 个 ${'⭐'.repeat(stars)}`);
}

/* ---- 打卡日历 ---- */
function renderCheckin(){
  extraHeader('📅 学习打卡');
  const off=state.calOff||0, base=new Date(); base.setDate(1); base.setMonth(base.getMonth()+off);
  const y=base.getFullYear(), m=base.getMonth(), first=new Date(y,m,1).getDay(), days=new Date(y,m+1,0).getDate();
  const today=todayKey(), total=Object.keys(store.checkin).length, done=!!store.checkin[today];
  const cells=[]; for(let i=0;i<first;i++) cells.push('<div></div>');
  for(let d=1;d<=days;d++){
    const k=dayKey(new Date(y,m,d)), c=store.checkin[k], st=studiedOn(k);
    cells.push(`<button class="d ${c?'done':st?'study':''} ${k===today?'today':''}" data-k="${k}">${d}${c?'<i>✅</i>':st?'<i>📖</i>':''}</button>`);
  }
  main.innerHTML=`
    <div class="streak"><div class="n">🔥${streak()}</div><div><b>连续打卡 ${streak()} 天</b><br><span style="font-size:13px;opacity:.9">累计打卡 ${total} 天 · 今日学习 ${Math.floor((store.time[today]||0)/60)} 分钟 · ${store.starsDay[today]||0} ⭐</span></div></div>
    <div class="row" style="margin:0 0 14px">
      <button class="btn ${done?'ghost':'orange'}" id="ck">${done?'✅ 今日已打卡':'✍️ 今日打卡'}</button>
      <button class="btn ghost" id="ckShare">📤 分享</button></div>
    <div class="quiz">
      <div class="qhead"><button class="chip" id="pm">‹ 上月</button><b style="color:var(--ink);font-size:16px">${y} 年 ${m+1} 月</b><button class="chip" id="nm" ${off>=0?'disabled style="opacity:.4"':''}>下月 ›</button></div>
      <div class="cal">${'日一二三四五六'.split('').map(x=>`<div class="h">${x}</div>`).join('')}${cells.join('')}</div>
      <p style="font-size:12px;color:var(--muted);margin:12px 0 0">✅ 已打卡　📖 学习过但没打卡<br>每天学满 3 分钟或闯过 1 关就能打卡</p></div>`;
  $('#ck').onclick=()=>{ doCheckin(); renderCheckin(); };
  $('#ckShare').onclick=()=>shareText(`我在小树英语已经连续打卡 ${streak()} 天啦！今天学了 ${Math.floor((store.time[today]||0)/60)} 分钟，拿了 ${store.starsDay[today]||0} 颗星 ⭐`);
  $('#pm').onclick=()=>{ state.calOff=off-1; renderCheckin(); };
  $('#nm').onclick=()=>{ if(off<0){ state.calOff=off+1; renderCheckin(); } };
  main.querySelectorAll('.cal .d').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; toast(`${k.slice(5).replace('-','月')}日：学习 ${Math.floor((store.time[k]||0)/60)} 分钟，${store.starsDay[k]||0} ⭐${store.checkin[k]?'，已打卡':''}`); });
}

/* ---- 讲义（可打印 / 存 PDF） ---- */
function wordFreq(u){
  const text=u.book.units.flatMap(x=>x.lines.filter(l=>l.en).map(l=>l.en.toLowerCase())).join(' \n ');
  return w=>{ const re=new RegExp(`(^|[^a-z])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}(s|es)?(?=[^a-z]|$)`,'g'); return (text.match(re)||[]).length; };
}
function renderHandout(){
  const u=state.unit; extraHeader(`🖨 ${u.no} 讲义`);
  const freq=wordFreq(u);
  const W=u.words.map(w=>{ const n=freq(w.en); return {...w, n, lv:n>=4?'h':n>=2?'m':'l'}; }).sort((a,b)=>b.n-a.n);
  const lvName={h:'★★★ 高频',m:'★★ 中频',l:'★ 低频'};
  const order=buildQuestions('order').slice(0,4), cloze=buildQuestions('cloze').slice(0,6);
  const zhW=shuffle(u.words).slice(0,Math.min(8,u.words.length));
  const ph=u.phrases||[], gr=(u.grammar||[]).length?shuffle(buildQuestions('grammar')).slice(0,6):[];
  const strip=h=>h.replace(/<u>.*?<\/u>/,'<span class="blank"></span>').replace(/<[^>]+>/g,m=>m.startsWith('<span')||m==='</span>'?m:'');
  main.innerHTML=`
    <div class="row noprint" style="margin:0 0 12px"><button class="btn orange" id="hPrint">🖨 打印 / 存为 PDF</button><button class="btn ghost" id="hNew">🔄 换一套题</button></div>
    <div class="ho">
      <h1>${esc(u.no)} ${esc(u.title)}　${esc(u.zh||'')}</h1>
      <div class="meta">${esc(u.book.name)} · 小树英语同步讲义　姓名：________　日期：________</div>

      <h2>一、核心词汇（按本册课文出现次数分级）</h2>
      <table><tr><th style="width:74px">词频</th><th>单词</th><th>中文</th><th style="width:38%">抄写三遍</th></tr>
      ${W.map(w=>`<tr><td class="fq ${w.lv}">${lvName[w.lv]}</td><td><b>${esc(w.en)}</b></td><td>${esc(w.zh)}</td><td><div class="copy"></div></td></tr>`).join('')}</table>

      <h2>二、课文</h2>
      ${u.lines.map(l=>l.sec?`<div class="sec">${esc(l.sec)}</div>`:`<div>${l.w==='ALL'?'':`<b>${esc(CAST[l.w]?.name||'')}:</b> `}${esc(l.en)} <span class="zh">${esc(l.zh||'')}</span></div>`).join('')}

      <h2>三、看中文，写单词</h2>
      <ol>${zhW.map(w=>`<li>${esc(w.zh)}　<span class="blank" style="min-width:140px"></span></li>`).join('')}</ol>

      <h2>四、连词成句</h2>
      <ol>${order.map(q=>`<li>${shuffle(q.words.map(t=>t.replace(/[.!?,]$/,''))).map(esc).join(' / ')}<br><span class="blank" style="min-width:280px;margin-top:8px"></span></li>`).join('')}</ol>

      <h2>五、课文填空</h2>
      <ol>${cloze.map(q=>`<li>${strip(q.main)}<br><span class="zh">${q.opts.map((o,i)=>`${'ABCD'[i]}. ${esc(o)}`).join('　')}</span></li>`).join('')}</ol>

      ${ph.length?`<h2>六、重点词组</h2>
      <table><tr><th>词组</th><th>中文</th><th>课文例句</th></tr>${ph.map(p=>`<tr><td><b>${esc(p.en)}</b></td><td>${esc(p.zh)}</td><td style="font-size:12px">${esc(p.ex||'')}</td></tr>`).join('')}</table>`:''}
      ${gr.length?`<h2>${ph.length?'七':'六'}、语法练习</h2>
      <ol>${gr.map(q=>`<li>${strip(q.main)}<br><span class="zh">${q.opts.map((o,i)=>`${'ABC'[i]}. ${esc(o)}`).join('　')}</span></li>`).join('')}</ol>`:''}

      <div class="ans"><b>参考答案</b><br>
        三、${zhW.map((w,i)=>`${i+1}. ${esc(w.en)}`).join('　')}<br>
        四、${order.map((q,i)=>`${i+1}. ${esc(q.ans)}`).join('　')}<br>
        五、${cloze.map((q,i)=>`${i+1}. ${'ABCD'[q.opts.indexOf(q.ans)]}（${esc(q.ans)}）`).join('　')}${gr.length?`<br>${ph.length?'七':'六'}、${gr.map((q,i)=>`${i+1}. ${'ABC'[q.opts.indexOf(q.ans)]}（${esc(q.e||q.ans)}）`).join('　')}`:''}
      </div>
    </div>`;
  $('#hPrint').onclick=()=>window.print();
  $('#hNew').onclick=()=>renderHandout();
}

/* ---------------- 挂到现有页面上 ---------------- */
// 首页：加打卡 / 生词本 / 分享入口
const _renderHome=renderHome;
renderHome=function(){
  _renderHome();
  const n=Object.keys(store.vocab).length, s=streak(), done=store.checkin[todayKey()];
  const tools=document.createElement('div'); tools.className='tools';
  tools.innerHTML=`
    <button class="tool" id="tCk"><span class="ic">${done?'✅':'📅'}</span>${done?'已打卡':'每日打卡'}<small>🔥 连续 ${s} 天</small></button>
    <button class="tool" id="tVb"><span class="ic">📒</span>生词本<small>${n} 个生词</small></button>
    <button class="tool" id="tSh"><span class="ic">📤</span>分享给同学<small>一起学</small></button>`;
  main.querySelector('.hero').after(tools);
  main.querySelectorAll('.unit-card[data-unit]').forEach(c=>{
    c.querySelector('.prog').insertAdjacentHTML('beforeend','<br><span class="go">🏆 闯关</span>');
    c.onclick=e=>{ state.unit=UNITS.find(u=>u.id===c.dataset.unit); state.view='unit'; state.tab=e.target.closest('.go')?'practice':'read'; state.recite=false; state.sel=null; render(); };
  });
  $('#tCk').onclick=()=>goView('checkin',{calOff:0});
  $('#tVb').onclick=()=>goView('vocab');
  $('#tSh').onclick=()=>shareText('上海新教材英语同步练习：课本点读、背单词、闯关小游戏，一起来学吧！');
};

// 点读页：点词查义 + 讲义入口
const _renderRead=renderRead;
renderRead=function(){
  _renderRead();
  const tools=main.querySelector('.page-tools');
  tools.insertAdjacentHTML('afterbegin',`<button class="chip ${state.lookup?'on':''}" id="toggleLk">🔍 点词查义</button><button class="chip" id="toHo">🖨 讲义</button>`);
  $('#toggleLk').onclick=()=>{ state.lookup=!state.lookup; toast(state.lookup?'点课文里的任意单词，看中文、收藏生词':'已关闭点词查义'); renderRead(); };
  $('#toHo').onclick=()=>goView('handout');
  $('#page').insertAdjacentHTML('afterend',`<button class="gobar" id="goPlay"><span class="ic">🏆</span><span>读熟了？去闯关！<br><small style="font-weight:400;opacity:.9">${LV().length} 个小游戏，全部过关这一课就学会啦</small></span><span style="margin-left:auto;font-size:22px">›</span></button>`);
  $('#goPlay').onclick=()=>{ state.tab='practice'; render(); };
  if(state.lookup){
    main.querySelector('.speaker-banner').innerHTML='<span>🔍 点词查义已打开：点<b>带虚线的单词</b>看意思；点句子空白处或 🔊 仍可听整句</span>';
    main.querySelectorAll('.line .txt').forEach(t=>{
      const tn=t.firstChild; if(!tn||tn.nodeType!==3) return;
      const span=document.createElement('span');
      span.innerHTML=esc(tn.textContent).replace(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g,m=>`<span class="wd">${m}</span>`);
      t.replaceChild(span,tn);
    });
    main.querySelectorAll('.wd').forEach(s=>{
      s.addEventListener('pointerdown',e=>e.stopPropagation());
      s.addEventListener('pointerup',e=>{ e.stopPropagation(); stopSpeak(); s.classList.add('hit'); setTimeout(()=>s.classList.remove('hit'),400); openWord(s.textContent); });
    });
  }
};

// 背单词页：听写 + 讲义入口；「不认识」自动进生词本
const _renderWords=renderWords;
renderWords=function(){
  _renderWords();
  const u=state.unit, w=u.words[state.wordIdx];
  main.insertAdjacentHTML('afterbegin',`<div class="row" style="margin:0 0 12px"><button class="btn orange" id="toDict">🎧 听写本课单词</button><button class="btn ghost" id="toHo2">🖨 讲义</button></div>`);
  $('#toDict').onclick=()=>startDict(u.words,`${u.no} 单词听写`);
  $('#toHo2').onclick=()=>goView('handout');
  $('#unknown').addEventListener('click',()=>addVocab(w,u.id),{capture:true});
  if((u.phrases||[]).length){
    main.insertAdjacentHTML('beforeend',`<div style="font-weight:700;margin:16px 2px 8px">🧩 本课词组（点一下听读音）</div>
      <div class="word-list">${u.phrases.map((p,i)=>`<button class="wl" data-ph="${i}"><b>${esc(p.en)}</b><span>${esc(p.zh)}</span></button>`).join('')}</div>`);
    main.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>{ const p=u.phrases[+b.dataset.ph]; speak(p.en,'T',0.8); toast(p.ex||p.zh,2600); });
  }
};

// 结果页：分享成绩
const _renderResult=renderResult;
renderResult=function(){
  _renderResult();
  const u=state.unit, L=LV()[quiz.level], s=(store.progress[u.id]||{})[L.key]||0;
  main.querySelector('.result').insertAdjacentHTML('beforeend',`<div class="row"><button class="chip" id="rShare">📤 分享成绩</button>${canCheckin()&&!store.checkin[todayKey()]?'<button class="chip on" id="rCk">✍️ 去打卡</button>':''}</div>`);
  $('#rShare').onclick=()=>shareText(`我在小树英语闯过了 ${u.no}「${L.name}」，拿到 ${'⭐'.repeat(s)}！${u.title} 这一课一共 ${unitStars(u)}/${LV().length*3} 颗星`);
  $('#rCk')?.addEventListener('click',()=>goView('checkin',{calOff:0}));
};

// 返回键：扩展页面回到来的地方
$('#backBtn').onclick=()=>{
  if(EXTRA_VIEWS[state.view]){ state.view = (state.from==='unit' && state.unit) ? 'unit' : 'home'; if(state.view==='home') state.unit=null; }
  else if(state.view==='quiz'){ state.view='unit'; state.tab='practice'; }
  else { state.view='home'; state.unit=null; }
  render();
};

render();
