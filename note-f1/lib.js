const S=ms=>new Promise(r=>setTimeout(r,ms));const pm=document.querySelector('.ProseMirror');
const N=s=>s.replace(/[～〜]/g,'〜').replace(/\s/g,'');
const blk=()=>[...pm.children];
const find=a=>blk().find(e=>e.tagName!=='FIGURE'&&N(e.textContent).startsWith(N(a)));
const tn=e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,l=null,f=null;while(n=w.nextNode()){if(!f)f=n;l=n;}return[f,l];};
async function caret(node,off){const r=document.createRange();r.setStart(node,off);r.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r);document.dispatchEvent(new Event('selectionchange'));await S(500);}
async function pasteDT(dt){pm.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await S(800);}
async function atEnd(a){const e=find(a);if(!e)throw 'notfound:'+a;const[,l]=tn(e);await caret(l,l.length);return e;}
async function img(a,url,cap){const e=await atEnd(a);const n0=pm.querySelectorAll('figure').length;const b=await (await fetch(url)).blob();const dt=new DataTransfer();dt.items.add(new File([b],'fig.png',{type:'image/png'}));await pasteDT(dt);
 for(let i=0;i<20;i++){await S(1000);const f=e.nextElementSibling;if(f&&f.tagName==='FIGURE'&&f.querySelector('img[src^="https"]'))break;}
 const f=e.nextElementSibling;if(!f||f.tagName!=='FIGURE')throw 'nofig:'+a;const fc=f.querySelector('figcaption');await caret(fc,0);const dt2=new DataTransfer();dt2.setData('text/plain',cap);await pasteDT(dt2);return 'img ok';}
async function html(a,h){await atEnd(a);const dt=new DataTransfer();dt.setData('text/html','<p></p>'+h);dt.setData('text/plain','x');await pasteDT(dt);return 'html ok';}
async function rep(old,nw,isHtml){const e=blk().find(x=>x.tagName!=='FIGURE'&&x.textContent.includes(old));if(!e)throw 'norep:'+old;const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,ns=[],t='';while(n=w.nextNode()){ns.push([n,t.length]);t+=n.data;}const i=t.indexOf(old),j=i+old.length;const loc=p=>{for(const[nd,st] of ns) if(p>=st&&p<st+nd.data.length) return [nd,p-st];};
 const[sn,so]=loc(i);let en,eo;for(const[nd,st] of ns){if(j>st&&j<=st+nd.data.length){en=nd;eo=j-st;}}const r=document.createRange();r.setStart(sn,so);r.setEnd(en,eo);const s=getSelection();s.removeAllRanges();s.addRange(r);document.dispatchEvent(new Event('selectionchange'));await S(500);const dt=new DataTransfer();if(isHtml)dt.setData('text/html',nw);dt.setData('text/plain',nw.replace(/<[^>]+>/g,''));await pasteDT(dt);return 'rep ok';}
const state=()=>({figs:pm.querySelectorAll('figure').length,tags:blk().map(e=>e.tagName[0]+(e.tagName==='FIGURE'?'':'')).join(''),empty:blk().filter(e=>e.tagName==='P'&&!e.textContent.trim()&&!e.querySelector('img')).length,caps:[...pm.querySelectorAll('figcaption')].map(c=>c.textContent)});
window.F1={S,pm,N,blk,find,img,html,rep,state};
