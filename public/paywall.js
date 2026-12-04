(function(){
var PRICE_LABEL='one-time purchase',paid=false,bar;
async function post(prompt,json){
 var r=await fetch('/api/generate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({prompt:prompt,json:json})});
 if(r.status===402){setLeft(0);showWall();throw new Error('paywall')}
 if(!r.ok)throw new Error('ai');var d=await r.json();setLeft(d.remaining);return d}
var s=async function(p,o){var d=await post(p,false);if(o&&o.onText)o.onText({text:d.text});return{text:d.text}};
s.json=async function(p){return(await post(p,true)).json};
var dl={save:async function(o){var a=document.createElement('a');a.href=URL.createObjectURL(o.data);a.download=o.filename;document.body.appendChild(a);a.click();a.remove()}};
window.claude={use:async function(n){return n==='sample'?s:n==='downloads'?dl:null}};
function setLeft(n){if(!bar)return;bar.firstChild.textContent=paid?'Pro unlocked':n+' free generation'+(n===1?'':'s')+' left';bar.lastChild.style.display=paid?'none':''}
function refresh(){return fetch('/api/status').then(function(r){return r.json()}).then(function(d){paid=d.paid;setLeft(d.remaining)}).catch(function(){})}
function buy(b){b.disabled=true;b.textContent='Opening checkout\u2026';fetch('/api/checkout',{method:'POST'}).then(function(r){return r.json()}).then(function(d){location.href=d.url}).catch(function(){b.disabled=false;b.textContent='Try again'})}
function showWall(){
 if(document.getElementById('wall'))return;var w=document.createElement('div');w.id='wall';
 w.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
 w.innerHTML='<div style="background:var(--surface);color:var(--text);border:1px solid var(--line);border-radius:16px;padding:22px;max-width:380px;width:100%"><h2 style="margin:0 0 8px">You have used your free generations</h2><p style="color:var(--muted);margin:0 0 16px">Unlock unlimited ideas, scripts, thumbnails and visual prompts with a '+PRICE_LABEL+'. No subscription.</p><button id="buy" class="go" style="width:100%">Unlock Thumbnailr</button><button id="no" class="alt" style="width:100%;margin-top:8px">Not now</button></div>';
 document.body.appendChild(w);document.getElementById('buy').onclick=function(){buy(this)};document.getElementById('no').onclick=function(){w.remove()}}
bar=document.createElement('div');
bar.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;font-size:14px;color:var(--muted)';
bar.innerHTML='<span></span><button class="alt" style="padding:6px 12px;font-size:14px">Unlock</button>';
bar.lastChild.onclick=showWall;document.querySelector('main').prepend(bar);
var q=new URLSearchParams(location.search);
if(q.get('paid')&&q.get('session_id')){fetch('/api/verify?session_id='+encodeURIComponent(q.get('session_id'))).then(refresh);history.replaceState(null,'','/')}else refresh();
})();
