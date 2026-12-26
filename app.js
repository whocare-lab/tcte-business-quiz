const $=id=>document.getElementById(id), view=$('app'),m=$('modal'),local=location.protocol==='file:',pre='tcte-business-quiz:',cache=pre+version,abc='ABCD'
let y=115,qs=[],s,db={wrong:[],sessions:{},history:[]},run=0
try{Object.assign(db,JSON.parse(localStorage.getItem(pre+'db')))}catch{}
const say=t=>$('msg').textContent=t,save=()=>{try{localStorage.setItem(pre+'db',JSON.stringify(db))}catch{say('瀏覽器無法儲存紀錄，請勿關閉頁面。')}}
function size(){document.body.classList.toggle('big',db.big=!db.big);save()}
document.body.classList.toggle('big',!!db.big)
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const path=yr=>'data/'+yr+'/',url=(yr,f)=>new URL(path(yr)+f,location.href).href
function pop(t,zoom=false){m.className=zoom?'zoom':'';m.innerHTML='<button onclick="m.close()">關閉 ×</button><div>'+t+'</div>';m.showModal()}
function help(){pop('<h2>安裝商管專一</h2><p>請先用瀏覽器開啟<a href="https://whocare-lab.github.io/tcte-business-quiz/">網頁版</a>。</p><p>iPhone 用 Safari → 分享 → 加入主畫面。</p><p>Android 用 Chrome → 選單 → 安裝應用程式。</p><p>從主畫面開啟後，選好年度再按「下載這個年度」。完成後可關閉網路試用。清除網站資料會刪除紀錄及離線內容。</p><a href="https://github.com/whocare-lab/tcte-business-quiz/releases/latest">電腦版 ZIP（發布後提供）</a><p>完整解壓縮後開啟 index.html，資料夾請一起保留。</p>')}
if(!local&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>say('無法啟用離線模式，仍可連線作答。'))
async function download(btn,yr){
btn.disabled=true
try{
if(!navigator.serviceWorker?.controller){if(!navigator.serviceWorker)throw Error();await Promise.race([navigator.serviceWorker.ready,new Promise((_,no)=>setTimeout(no,5000))]);if(!navigator.serviceWorker.controller)throw Error()}
const c=await caches.open(cache),files=['business.json',...cat[yr].images]
for(let i=0;i<files.length;i+=5){
btn.textContent='下載中 '+i+' / '+files.length
await c.addAll(files.slice(i,i+5).map(f=>url(yr,f)))}
await c.put(url(yr,'done'),new Response('ok'))
btn.textContent=yr+' 年已可離線練習'
}catch{btn.disabled=false;btn.textContent='未下載完成，請連網重開後重試'}}
function home(yr=y){
run++;y=yr;let c=cat[y],old=db.sessions[y],wrong=db.wrong.filter(i=>Math.floor(i/100)===y).length
view.innerHTML=`<div class="hero"><svg viewBox="0 0 145 150" aria-hidden="true"><circle cx="87" cy="77" r="54" fill="#357074"/><g transform="rotate(9 77 80)"><rect x="30" y="25" width="84" height="105" rx="10" fill="#ffbd53"/><rect x="22" y="20" width="84" height="105" rx="9" fill="#fffaec"/><path d="M38 39h33M38 48h19" stroke="#21495b" stroke-width="5"/><path d="M42 105V86M61 105V75M80 105V62" stroke="#29958a" stroke-width="12"/><path d="M34 76l23-16 10 2 24-22m-13 1 14-2-1 14" stroke="#f6a327" fill="none" stroke-width="4"/></g></svg><b>四技二專統測</b><h1>商管專一</h1>110 – 115 年　共 300 題</div>
<section><h2>選擇學年度</h2><div class="years">${Object.keys(cat).reverse().map(a=>`<button class="${a==y?'on':''}" aria-pressed="${a==y}" onclick="home(${a})">${a} 年</button>`).join('')}</div><p class="muted" style="margin-top:12px">${y} 年 · 專業科目（一）50 題<br>商業概論、${y==110?'計算機概論':'數位科技概論、數位科技應用'}</p>
<div class="line"><b>練習題數</b><select aria-label="練習題數" id="count">${[5,10,20,50].map(n=>'<option value="'+n+'" '+(n===10?'selected':'')+'>'+(n===50?'依序全卷':'隨機')+' '+n+' 題</option>').join('')}</select></div><label><input type="checkbox" id="skip" onchange="skipNote()">略過圖題</label><div id="note"></div>
${old&&!old.end?`<button class="wide navy" onclick="start('resume')">繼續上次 · 已答 ${Object.keys(old.a).length} / ${old.ids.length}</button>`:''}<button class="primary wide" onclick="start('new')">開始練習　→</button><button class="wide" onclick="start('wrong')" ${wrong?'':'disabled'}>錯題重練 · ${wrong} 題</button>
${old?.end?'<button class="wide" onclick="start(\'resume\')">查看上次訂正</button>':''}</section>
<section><h2>${yr} 年離線練習</h2>${local?'電腦版已包含六年題庫。':`<button class="wide" id="dl" onclick="download(this,${y})">下載這個年度 · ${(c.bytes/1e6).toFixed(2)} MB</button>`}<div class="line"><a target="_blank" href="${c.paper}">官方試卷 ↗</a><a target="_blank" href="${c.key}">公告答案 ↗</a></div></section>
<section><h2>陪讀紀錄</h2>只存在這個瀏覽器，不需姓名或登入。<br>${db.history.slice(0,10).map(h=>'<div class="line"><span>'+h.date+' · '+h.y+' 年</span><b>'+h.score+' 題答對</b></div>').join('')||'交卷後可在這裡看成績。'}</section>`
if(!local&&window.caches)caches.open(cache).then(c=>c.match(url(yr,'done'))).then(a=>{if(a&&yr===y&&$('dl')){$('dl').disabled=true;$('dl').textContent='已下載，可離線練習'}}).catch(()=>{})
scrollTo(0,0)}
function skipNote(){$('note').textContent=$('skip').checked?'本年度可練 '+cat[y].plain+' 題，題數不足時取全部。':''}
const loaded={}
async function load(yr){if(loaded[yr])return loaded[yr]
if(!local)return loaded[yr]=await (await fetch(url(yr,'business.json'))).json()
return new Promise((ok,no)=>{let el=document.createElement('script');el.src=path(yr)+'business.js';el.onload=()=>ok(loaded[yr]);el.onerror=no;document.head.append(el)})}
async function start(mode){
let r=++run,old=db.sessions[y]
if(mode!=='resume'&&old&&!old.end&&!confirm('開始新練習會取代本年度尚未交卷的進度，繼續嗎？'))return
try{let data=await load(y);if(run!==r)return;qs=data}catch{say('無法開啟本年度，請先連網下載，或確認 ZIP 已完整解壓縮。');return}
say('')
if(mode==='resume')s=old
else{
let ids=qs.filter(q=>mode==='wrong'?db.wrong.includes(q.id):!$('skip').checked||!q.fig).map(q=>q.n)
if(mode==='new'&&+$('count').value<50){for(let i=ids.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}ids=ids.slice(0,+$('count').value)}
s=db.sessions[y]={ids,a:{},i:0,end:false};save()}
s.end?result():show(s.i)}
const good=q=>!!s.a[q.n]&&q.key.includes(s.a[q.n])
function grid(){return '<div class="grid">'+s.ids.map((n,i)=>`<button onclick="show(${i})" class="${s.end?(good(qs[n-1])?'ok':'bad'):s.a[n]?'on':''} ${i===s.i?'active':''}">${i+1}</button>`).join('')+'</div>'}
function pic(f){return f?`<img loading="lazy" class="pic" role="button" tabindex="0" onkeydown="if(event.key==='Enter')this.click()" alt="試卷節錄，點按放大" src="${path(y)+f}" onclick="pop('<img src=&quot;'+this.src+'&quot;>',true)" onerror="this.alt='圖片未下載，請先連網或開啟官方試卷'">`:''}
function answer(a){s.a[s.ids[s.i]]=a;save();show(s.i,true)}
function show(i,stay=false){
s.i=i;save();let n=s.ids[i],q=qs[n-1],a=s.a[n],e=q.explanation,t=q.text,N=s.ids.length
view.innerHTML=`<div class="line"><button onclick="home()">‹ 回首頁</button><b>${y} 年 · ${s.end?'訂正':'練習'} ${i+1} / ${N}</b></div><progress max="${N}" value="${Object.keys(s.a).length}"></progress>
<article><p class="eyebrow">商管專一　原卷第 ${n} 題</p>${pic(q.refImg)}${pic(q.extraImg)}${t?'<h3 class="stem">'+esc(t[0].replace(/^\d+\./,'').replace(/([①-⑩])/g,'\n$1'))+'</h3>':pic(q.boxImg)}
${[...abc].map((b,j)=>`<button class="wide choice ${s.end&&q.key.includes(b)?'correct':a===b?s.end?'bad':'on':''}" ${s.end?'aria-disabled="true"':'onclick="answer(\''+b+'\')"'} aria-pressed="${a===b}"><b>${b}</b>${t?esc(t[j+1]):'選項 '+b}${s.end&&q.key.includes(b)?' ✓':''}</button>`).join('')}
${s.end?`<div class="${good(q)?'ok':'bad'}">你的答案 ${a||'未答'}　公告 ${[...q.key].join(' 或 ')}</div><b>AI 整理，非官方解析</b>${e.status?`<h2>${e.concept} · 草稿</h2><p>${esc(e.steps)}</p>${e.options.map((o,k)=>'<p><b>'+abc[k]+' '+(q.key.includes(abc[k])?'✓':'')+'</b> '+esc(o)+'</p>').join('')}${e.trap?'<div class="info">易錯提醒　'+esc(e.trap)+'</div>':''}`:'<h3>解析整理中</h3><p>原版提示　'+esc(q.hint)+'</p>'}`:''}
${t?'<details><summary>核對原卷排版</summary>'+pic(q.boxImg)+'</details>':''}<a target="_blank" href="${cat[y].paper}#page=${q.page}">官方原卷第 ${q.page} 頁 ↗</a>${s.end&&q.guidePage?`<br><a target="_blank" href="${cat[y].guide}#page=${q.guidePage}">官方學習指引 · 第 ${q.guidePage} 頁 ↗</a>`:''}</article>
<div class="row"><button ${i?'':'disabled'} onclick="show(${i-1})">上一題</button>${i+1<N?`<button class="navy" onclick="show(${i+1})">下一題 →</button>`:''}<button class="primary" onclick="${s.end?'result()':'submitSet()'}">${s.end?'看成績':'交卷'}</button></div><h3 style="margin-top:16px">作答進度 · 已答 ${Object.keys(s.a).length} 題</h3>${grid()}`
if(!stay)scrollTo(0,0)}
function submitSet(){let left=s.ids.length-Object.keys(s.a).length;if(!confirm((left?'還有 '+left+' 題未答，未答列入錯題。':'')+'確定交卷？'))return
s.end=true;let set=new Set(db.wrong);for(let n of s.ids){let q=qs[n-1];good(q)?set.delete(q.id):set.add(q.id)}db.wrong=[...set];db.history.unshift({y,date:new Date().toLocaleDateString('zh-TW'),score:score()});db.history.length=Math.min(100,db.history.length);save();result()}
const score=()=>s.ids.filter(n=>good(qs[n-1])).length+' / '+s.ids.length
function result(){let first=s.ids.findIndex(n=>!good(qs[n-1]));view.innerHTML=`<div class="hero"><b>${y} 年　練習成績</b><h1>${score()} 題答對</h1>練習計分，非正式成績</div><section><h2>點題號看解析</h2><p>綠色答對，紅色答錯或未答。</p>${grid()}<br><button class="wide primary" onclick="show(${Math.max(0,first)})">逐題訂正 →</button>${db.wrong.some(id=>Math.floor(id/100)===y)?'<button class="wide" onclick="start(\'wrong\')">本年度錯題重練</button>':''}<button class="wide" onclick="home()">回首頁</button></section>`;scrollTo(0,0)}
home()
