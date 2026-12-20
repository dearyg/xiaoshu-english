/* 登录：每个孩子一个账号，学习记录按账号分开保存（demo 版：账号存在本机浏览器里） */
const XS_USERS_KEY = 'xiaoshu-users', XS_CUR_KEY = 'xiaoshu-cur';
const xsUsers = () => JSON.parse(localStorage.getItem(XS_USERS_KEY) || '{}');
function xsHash(s){ let h1=0x811c9dc5, h2=0x12345; for(const c of s){ const k=c.codePointAt(0); h1=Math.imul(h1^k,16777619)>>>0; h2=Math.imul(h2+k,2654435761)>>>0; } return h1.toString(36)+h2.toString(36); }
const XS_USER = (() => { const u = localStorage.getItem(XS_CUR_KEY); return u && xsUsers()[u] ? u : null; })();

function xsLogout(){ localStorage.removeItem(XS_CUR_KEY); location.reload(); }

function xsShowLogin(){
  document.getElementById('app').style.display = 'none';
  const users = Object.keys(xsUsers());
  const box = document.createElement('div');
  box.className = 'login-wrap';
  box.innerHTML = `
    <div class="login-card">
      <div class="login-tree">🌳</div>
      <h1>小树英语</h1>
      <p class="login-sub">上海新教材同步 · 一到五年级</p>
      <div class="login-tabs"><button data-m="in" class="on">登录</button><button data-m="up">注册新账号</button></div>
      <input id="lgName" placeholder="账号（孩子名字或手机号）" autocomplete="username" maxlength="20">
      <input id="lgPwd" type="password" placeholder="密码" autocomplete="current-password" maxlength="30">
      <input id="lgPwd2" type="password" placeholder="再输一次密码" autocomplete="new-password" maxlength="30" style="display:none">
      <div class="login-err" id="lgErr"></div>
      <button class="btn" id="lgGo">登录</button>
      ${users.length ? `<div class="login-quick">本机已有账号：${users.map(u=>`<button class="chip" data-u="${u.replace(/"/g,'')}">${u.replace(/</g,'&lt;')}</button>`).join('')}</div>` : ''}
    </div>`;
  document.body.appendChild(box);
  let mode = users.length ? 'in' : 'up';
  const $n = box.querySelector('#lgName'), $p = box.querySelector('#lgPwd'), $p2 = box.querySelector('#lgPwd2'), $e = box.querySelector('#lgErr'), $go = box.querySelector('#lgGo');
  const setMode = m => { mode = m; box.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); $p2.style.display = m === 'up' ? '' : 'none'; $go.textContent = m === 'up' ? '注册并进入' : '登录'; $e.textContent = ''; };
  setMode(mode);
  box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => setMode(b.dataset.m));
  box.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { setMode('in'); $n.value = b.dataset.u; $p.focus(); });
  const go = () => {
    const name = $n.value.trim(), pwd = $p.value, all = xsUsers();
    if (!name) return $e.textContent = '请输入账号';
    if (pwd.length < 4) return $e.textContent = '密码至少 4 位';
    if (mode === 'up') {
      if (all[name]) return $e.textContent = '这个账号已经有了，直接登录吧';
      if (pwd !== $p2.value) return $e.textContent = '两次密码不一样';
      all[name] = { h: xsHash(name + ':' + pwd), t: Date.now() };
      // 第一个账号继承以前没登录时的学习记录
      const old = localStorage.getItem('xiaoshu-english-v1');
      if (old && !Object.keys(xsUsers()).length) localStorage.setItem('xiaoshu-english-v1:' + name, old);
      localStorage.setItem(XS_USERS_KEY, JSON.stringify(all));
    } else {
      if (!all[name]) return $e.textContent = '没有这个账号，先注册';
      if (all[name].h !== xsHash(name + ':' + pwd)) return $e.textContent = '密码不对';
    }
    localStorage.setItem(XS_CUR_KEY, name);
    location.reload();
  };
  $go.onclick = go;
  [$n, $p, $p2].forEach(i => i.onkeydown = e => { if (e.key === 'Enter') go(); });
}
