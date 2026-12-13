/* ELISENCE public chat: general questions, no login. */
(function(){
'use strict';
if (!document.body || document.querySelector('elisence-elisa-orb') || !window.HTMLDialogElement ||
    typeof HTMLDialogElement.prototype.showModal !== 'function') return;
const host=document.createElement('elisence-elisa-orb');
const shadow=host.attachShadow({mode:'open'});
const sheet=document.createElement('style');
sheet.textContent=" \n:host{all:initial;color-scheme:dark;--text:#ecf9ff;--muted:#afc8dc;\nfont:1rem/1.35 system-ui,-apple-system,sans-serif;color:var(--text)}\n.stage{position:fixed;z-index:74;inset:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);overflow:clip;pointer-events:none}\n.orb{pointer-events:auto}\n@media(max-width:767px){.stage{bottom:max(env(safe-area-inset-bottom,0px),12px)}}\n.stage[data-suspended] .orb{visibility:hidden}\n\n*,*::before,*::after{box-sizing:border-box}\ncanvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.orb{position:absolute;top:0;left:0;width:62px;height:62px;border:0;padding:0;background:none;color:var(--text);border-radius:50%;cursor:grab;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent}\n.orb.held{cursor:grabbing}\n.orb:focus-visible{outline:2px solid #d3f3ff;outline-offset:5px}\n.sphere{width:100%;height:100%;display:grid;place-items:end center;padding-bottom:7px;border-radius:50%;border:1px solid #9eedff75;background:radial-gradient(circle at 35% 27%,#f3ffff 0%,#a1f4ff 11%,#6cd0ed 25%,#2679a2 54%,#153c64 80%,#0c2343 100%);box-shadow:0 0 10px #9ae9ff88,0 0 28px #65d9fa65,inset 0 0 10px #9bf5ff28;animation:breathe 3.2s ease-in-out infinite alternate;font-size:.7rem;letter-spacing:.16em;font-weight:800;text-shadow:0 0 7px #b0eeff}\n@keyframes breathe{from{transform:scale(.985)}to{transform:scale(1.035)}}\n.orb.held .sphere,.orb:focus-visible .sphere{animation-play-state:paused}\ndialog.elisa-open{\n position:fixed; inset:0; margin:auto; width:min(88vw,576px,66dvh); height:min(108vw,704px,81dvh);\n max-width:none; max-height:none; padding:0; border:0; overflow:visible; background:none;\n color:var(--text); isolation:isolate;\n}\ndialog.elisa-open::backdrop{background:#020a1938}\ndialog.elisa-open[open]{animation:expand-elisa 1.15s cubic-bezier(.28,.05,.18,1) both}\ndialog.elisa-open[data-measure]{animation:none}\ndialog.elisa-open[data-moving]:not([data-closing]){animation:none;transform:translate(var(--placed-x,0px),var(--placed-y,0px))}\ndialog[data-dragging] .close{cursor:grabbing}\ndialog.elisa-open[data-closing]{animation:collapse-elisa 1.15s cubic-bezier(.38,.05,.19,1) both}\n.open-shell,.open-core{position:absolute;inset:0;border-radius:50%;pointer-events:none}\n.open-shell{\n border:1px solid #8eeaffb3;\n background:radial-gradient(ellipse at 38% 33%,#ecffffeb 0%,#b8f4ffc4 15%,#69d3f48a 36%,#3884b65a 59%,#153e6841 82%,#0a1f3a45);\n box-shadow:inset 0 0 42px #72deff55,0 0 34px #54c5f041;\n}\n.open-core{background:radial-gradient(circle at 35% 27%,#f3ffff 0%,#a1f4ff 11%,#6cd0ed 25%,#2679a2 54%,#153c64 80%,#0c2343 100%);box-shadow:0 0 10px #9ae9ff88,0 0 26px #65d9fa65}\ndialog[open] .open-core{animation:core-elisa 1.15s ease-out both}\ndialog[data-closing] .open-core{animation:collapse-core-elisa 1.15s ease both}\n.expanded-content{position:absolute;inset:0}\ndialog[open] .expanded-content{animation:reveal-elisa .66s .30s ease both}\ndialog[data-closing] .expanded-content{animation:hide-elisa .36s ease-out both}\n@keyframes expand-elisa{from{transform:translate(var(--from-x),var(--from-y)) scale(var(--orb-x),var(--orb-y))}to{transform:translate(var(--placed-x,0px),var(--placed-y,0px)) scale(1)}}\n@keyframes core-elisa{0%,13%{opacity:1}65%,100%{opacity:0}}\n@keyframes reveal-elisa{from{opacity:0}to{opacity:1}}\n@keyframes collapse-elisa{\n from{transform:var(--collapse-from,translate(0,0) scale(1))}\n to{transform:translate(var(--from-x),var(--from-y)) scale(var(--orb-x),var(--orb-y))}\n}\n@keyframes collapse-core-elisa{0%,34%{opacity:var(--core-from,0)}85%,100%{opacity:1}}\n@keyframes hide-elisa{from{opacity:var(--content-from,1)}to{opacity:0}}\n.orb[data-expanded]{visibility:hidden}\n.open-top{\n position:absolute;inset:17% 18% auto;margin:0;display:flex;flex-wrap:nowrap;\n align-items:center;justify-content:space-between;gap:clamp(7px,2vw,18px);pointer-events:none;\n}\n.open-brand{margin:0;font-size:clamp(1.25rem,min(5.05vw,3.8dvh),2rem);line-height:1;letter-spacing:.02em;text-shadow:0 2px 11px #16456b}\n.open-caption{margin:.3rem 0 0;font-size:clamp(.8rem,min(3.45vw,2.1dvh),.96rem);font-weight:650;color:#f1fdff;text-shadow:0 1px 8px #0b345f;line-height:1.2}\n.avatar{\n display:block;flex:none;width:clamp(56px,17vw,110px);aspect-ratio:1;border-radius:50%;\n border:1px solid #a1eaffbd;box-shadow:0 0 18px #43c5f373;overflow:hidden;\n /* The already-published AI portrait is framed directly from the original ELISA art. */\n background:#173e5c url(\"/elisa/media/elisa-web-summit.jpeg\") 72.6% 20.8% / 606% auto no-repeat;\n}\n.close{\n position:absolute;inset:0;z-index:2;width:100%;height:100%;padding:0;border:0;border-radius:50%;\n background:none;clip-path:ellipse(50% 50%);cursor:grab;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent;\n}\n.elisa-open:has(.close:focus-visible) .open-shell{outline:2px solid #d5f7ff;outline-offset:4px}\n.open-top,.open-compose{z-index:1}\n.open-compose{pointer-events:none}\n.open-compose{position:absolute;inset:auto 14% 12%;text-align:center}\n.open-compose input{\n width:100%;min-height:46px;padding:.65rem .9rem;border:1px solid #afe8ff8c;border-radius:999px;\n color:#e5f6ff;background:#07203c9e;font:inherit;text-align:left;opacity:1;\n}\n.open-compose input::placeholder{color:#d5eafb;opacity:1}\n.open-note{margin:.46rem 0 0;text-align:center;color:#e2f5ff;font-size:.76rem;line-height:1.25;text-shadow:0 1px 6px #041322}\n@media(max-height:430px){.open-top{top:9%}.open-compose{bottom:9%}.open-brand{font-size:1.15rem}}\n@media(prefers-reduced-motion:reduce){.sphere,dialog.elisa-open[open],dialog[open] .open-core,dialog[open] .expanded-content{animation:none}dialog.elisa-open[open]:not([data-measure]){transform:translate(var(--placed-x,0px),var(--placed-y,0px))}.open-core{opacity:0}}\n";
sheet.textContent+=".open-compose{z-index:3;pointer-events:auto;bottom:9%;inset-inline:12%;font-size:clamp(.78rem,2.4vw,.98rem)}\n.guide-row{display:flex;gap:.32rem}.guide-row input{min-width:0;flex:1;min-height:44px;background:#051d37e8}\n.guide-send{flex:none;border:1px solid #aaebff9c;border-radius:999px;background:#063958;color:#f2fbff;font:inherit;font-weight:bold;padding:0 .7rem;min-width:44px}\n.guide-send:disabled{opacity:.65}\n.guide-result{margin:.35rem 0;color:#fff;background:#041629eb;border:1px solid #86bcdc;border-radius:.8rem;max-height: min(27dvh,13em);overflow:auto;text-align:start;padding:.5rem .65rem;overflow-wrap:anywhere;overscroll-behavior:contain}\n.guide-result[hidden]{display:none}.guide-result p{margin:.25rem 0;white-space:pre-wrap}.chat-you{color:#a8e7ff}.chat-answer{color:#f1fbff}.guide-result a{color:#c5f4ff}\n.open-note{color:#fff;background:#071e37e0;border-radius:.45em;padding:.25em .35em}\n@media(max-width:480px){.open-top{top:12%}.open-compose{inset-inline:11%;bottom:10%}}\n@media(max-height:420px){.open-top{display:none}.open-compose{bottom:15%}.guide-result{max-height:19dvh}}\n";
sheet.textContent+="\n@media(min-width:960px){\n  .open-top>div{margin-inline-start:clamp(0px,calc(40dvh - 225px),42px);transform:translateY(calc(-1 * clamp(8px,1.5dvh,14px)))}\n  .open-caption{color:#0b293e;text-shadow:0 1px 2px #b3eaff66}\n  .open-compose{inset:auto 18% 16%}\n  .guide-row{gap:.4rem}\n  .guide-row input,.guide-send{background:#102d4c62;border-color:#abe6ff75;box-shadow:inset 0 1px 0 #d6f8ff23;color:#f1fbff}\n  .guide-row input::placeholder{color:#e1f3ff}\n  .guide-row input:focus-visible,.guide-send:focus-visible{outline:2px solid #bbf3ff;outline-offset:2px}\n  .guide-send{padding:0 .64rem}\n  .open-note{padding:0;background:none;color:#f3fbff;text-shadow:0 1px 3px #03192f}\n  .guide-result{max-height:min(22dvh,12em);background:transparent;text-shadow:0 1px 2px #071b30,0 0 3px #071b30;border-color:#a8dcf36e;border-radius:1rem;box-shadow:inset 0 1px 0 #d2f3ff25;scrollbar-width:thin;scrollbar-color:#9bdcf6a6 transparent}\n  .guide-result::-webkit-scrollbar{width:7px}\n  .guide-result::-webkit-scrollbar-track{background:transparent}\n  .guide-result::-webkit-scrollbar-thumb{background:#9bdcf6a6;border-radius:6px}\n  @media(forced-colors:active){.open-caption,.open-note{color:CanvasText;text-shadow:none}.guide-row input,.guide-send{border-color:ButtonText}}\n}\n";
sheet.textContent += "@media(forced-colors:none){.sphere{position:relative;box-shadow:0 0 8px #83deff55,0 0 21px #268bff42}.sphere::after{content:\"\";position:absolute;inset:-1px;border-radius:inherit;background:radial-gradient(ellipse at 44% 38%,#57c8ff50 0%,#2e98df33 48%,transparent 78%),url(\"/assets/elisa-glass-button-white-spaced-v3.svg\") center/100% 100% no-repeat;background-blend-mode:screen;filter:brightness(1.23);pointer-events:none}}";
sheet.textContent += "@media(min-width:960px) and (forced-colors:none){\n.open-shell{\n border:0;overflow:hidden;\n background:\n radial-gradient(ellipse at 47% 42%,#54bcff50 0%,#3c9cee39 40%,#1b82cf23 61%,transparent 81%),\n url(\"/assets/elisa-expanded-glass-v1.svg\") 47% 38.5% / 114.3% 124% no-repeat;\n background-blend-mode:screen,normal;\n background-color:#07172f;\n box-shadow:0 0 27px #2b98ef38;\n}\n.open-caption{color:#e1f5ff;text-shadow:0 1px 3px #051222}\n.guide-result{background:transparent;border-color:#a6daf879;box-shadow:inset 0 1px 0 #d2f3ff1b;text-shadow:0 1px 2px #071b30}\n.guide-row input,.guide-send{background:#0e2d4b70;border-color:#abe6ff9c;color:#f1fbff}\n.guide-row input::placeholder{color:#e7f5fc}\n.open-note{background:transparent;color:#ecfaff}\n}";
shadow.append(sheet);
const template=document.createElement('template');
template.innerHTML="<div class=\"stage\"><canvas aria-hidden=\"true\"></canvas><button class=\"orb\" type=\"button\" aria-label=\"Open ELISA\" aria-haspopup=\"dialog\"><span class=\"sphere\" aria-hidden=\"true\">Elisa</span></button></div><dialog class=\"elisa-open\" aria-labelledby=\"panel-title\" aria-describedby=\"panel-desc\">\n<div class=\"open-shell\" aria-hidden=\"true\"></div>\n<div class=\"open-core\" aria-hidden=\"true\"></div>\n<div class=\"expanded-content\">\n <button class=\"close\" type=\"button\" aria-label=\"Close ELISA\" autofocus></button>\n <header class=\"open-top\">\n  <div>\n   <h2 class=\"open-brand\" id=\"panel-title\">ELISA</h2>\n   <p class=\"open-caption\">Your Personal<br>Companion</p>\n  </div>\n  <span class=\"avatar\" role=\"img\" aria-label=\"Original AI-generated ELISA avatar\"></span>\n </header>\n<form class=\"open-compose\" autocomplete=\"off\">\n <div class=\"guide-result\" hidden><p role=\"status\" aria-live=\"polite\"></p><a hidden></a></div>\n <div class=\"guide-row\"><input type=\"text\" dir=\"auto\" maxlength=\"480\" placeholder=\"Ask ELISA\" aria-label=\"Ask ELISA\" autocomplete=\"off\" spellcheck=\"false\"><button type=\"submit\" class=\"guide-send\" aria-label=\"Send question\">➤</button></div>\n <p class=\"open-note\" id=\"panel-desc\"><a href=\"/privacy.html#elisa-web-chat\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"No personal or medical details. Read the ELISA chat privacy notice (opens in a new tab).\" style=\"color:inherit;text-underline-offset:.18em\">No personal or medical details.</a></p>\n</form>\n</div>\n</dialog>";
shadow.append(template.content);
document.body.append(host);
const stage=shadow.querySelector('.stage'), orb=shadow.querySelector('.orb');
const dialog=shadow.querySelector('dialog'), canvas=shadow.querySelector('canvas'), ctx=canvas.getContext('2d');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const SIZE=62, THRESHOLD=8, TRAIL_MAX=22, SPACING=3.5, FADE=380;
let width=0,height=0,x=0,y=0,baseX=0,baseY=0,pointer=null,points=[],released=0,canvasPainted=false;
let began=performance.now(),initialized=false,frame=0,userPosition=false;
const mobile=matchMedia('(max-width: 767px)');
const homeDesktop=matchMedia('(min-width: 960px)');
const homeBrand=document.querySelector('[data-home-elisa-brand]');
const driftX=()=>mobile.matches?18:27;
const driftY=()=>mobile.matches?13:19;
function parkingPoint(w,h){
 const safeTop=stage.getBoundingClientRect().top;
 let top=0;
 for(const e of document.querySelectorAll('.home-nav,nav[aria-label="Main"],header.top,body > header,.site-header,.topbar')){
  const b=e.getBoundingClientRect();
  if(b.height>0&&b.bottom>safeTop&&b.top<safeTop+94&&b.height<180)top=Math.max(top,b.bottom-safeTop);
 }
 let y=clamp(Math.min(h-54,Math.max(mobile.matches?93:105,top+SIZE/2+driftY()+9)),h);
 let x=w-(mobile.matches?56:67);
 // The homepage has its own desktop parking point; keep other pages and mobile unchanged.
 if(homeBrand&&homeDesktop.matches){
  const brand=homeBrand.getBoundingClientRect();
  x=Math.max(67,(brand.left+brand.right)/2-stage.getBoundingClientRect().left);
 }
 // Keep the button and its drift clear of fixed navigation on interior pages.
 const left=stage.getBoundingClientRect().left, px=SIZE/2+driftX()+10, py=SIZE/2+driftY()+10;
 for(const rail of document.querySelectorAll('.universe-orbit-nav,.people-orbit-nav,.side-nav')){
  if(getComputedStyle(rail).position!=='fixed')continue;
  const b=rail.getBoundingClientRect();
  if(!b.width||!b.height||x+left+px<=b.left||x+left-px>=b.right||
     y+safeTop+py<=b.top||y+safeTop-py>=b.bottom)continue;
  const beside=b.left-left-px, above=b.top-safeTop-py, below=b.bottom-safeTop+py;
  if(beside>=38)x=Math.min(x,beside);
  else if(above>=38)y=above;
  else if(below<=h-38)y=below;
 }
 return {x:clamp(x,w),y};
}
const typing='textarea,select,[contenteditable=true],input:not([type=button]):not([type=submit])';
const clamp=(n,limit)=>Math.max(38,Math.min(limit-38,n));
function resize(){
 const w=stage.clientWidth, h=stage.clientHeight;
 const dpr=Math.min(devicePixelRatio||1,2);
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);
 const park=parkingPoint(w,h);
 baseX=userPosition&&initialized&&width?clamp(baseX/width*w,w):park.x;
 baseY=userPosition&&initialized&&height?clamp(baseY/height*h,h):park.y;
 width=w;height=h;initialized=true;points=[];released=0;paint(baseX,baseY);schedule();
}
function paint(px,py){x=clamp(px,width);y=clamp(py,height);orb.style.transform='translate3d('+(x-SIZE/2)+'px,'+(y-SIZE/2)+'px,0)'}
function bead(now){
 if(!ctx||(!points.length&&!canvasPainted))return;
 ctx.clearRect(0,0,width,height);canvasPainted=false;
 if(motion.matches||!points.length)return;
 const a=released?Math.max(0,1-(now-released)/FADE):1;
 if(!a){points=[];released=0;return}
 canvasPainted=true;
 points.forEach((p,i)=>{
  const strength=Math.pow((i+1)/points.length,.72),radius=8+strength*12;
  const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,radius);
  g.addColorStop(0,'rgba(143,245,230,'+(.52*strength*a)+')');
  g.addColorStop(.36,'rgba(112,219,255,'+(.33*strength*a)+')');
  g.addColorStop(.66,'rgba(125,235,214,'+(.21*strength*a)+')');
  g.addColorStop(1,'rgba(125,235,214,0)');
  ctx.fillStyle=g;ctx.fillRect(p.x-radius,p.y-radius,2*radius,2*radius);
 });
}
function schedule(){if(!frame)frame=requestAnimationFrame(tick)}
function tick(now){
 frame=0;
 if(!stage.hasAttribute('data-suspended')&&!pointer&&!dialog.open&&!motion.matches&&!orb.matches(':focus-visible')){
   const t=(now-began)/1000;
  paint(baseX+driftX()*Math.sin(t*.73),baseY+driftY()*Math.sin(t*.95));
 }
 bead(now);
 if(!motion.matches&&((!dialog.open&&!orb.matches(':focus-visible')&&!pointer)||points.length))schedule();
}
function sample(p){
 const previous=points.at(-1);
 if(!previous||Math.hypot(previous.x-p.x,previous.y-p.y)>SPACING){points.push(p);if(points.length>TRAIL_MAX)points.shift()}
}
function setMorphOrigin(){
 const r=orb.getBoundingClientRect();
 const d=dialog.getBoundingClientRect();
 dialog.style.setProperty('--from-x',r.left+r.width/2-(d.left+d.width/2)+'px');
 dialog.style.setProperty('--from-y',r.top+r.height/2-(d.top+d.height/2)+'px');
 dialog.style.setProperty('--orb-x',String(r.width/Math.max(1,dialog.offsetWidth)));
 dialog.style.setProperty('--orb-y',String(r.height/Math.max(1,dialog.offsetHeight)));
}
function openDemo(){
 if(dialog.open)return;
 // Measure before starting the animation. The page and resting orb stay in place underneath.
 dialog.setAttribute('data-measure','');
 dialog.showModal();setMorphOrigin();
 const room=Math.max(0,(innerWidth-dialog.offsetWidth)/2-20);
 // Open off-centre on wide screens so ELISA doesn't sit over the main headline.
 const openLeft=homeBrand&&homeDesktop.matches;
 placeExpanded(openLeft?-room:(innerWidth>=850?room:0),0);
 orb.setAttribute('data-expanded','');dialog.removeAttribute('data-measure');schedule();
}
const collapseTarget=dialog.querySelector('.close');
let openPointer=null,blockClickUntil=0;
function placeExpanded(dx,dy){
 const side=Math.max(0,(innerWidth-dialog.offsetWidth)/2-12);
 const vertical=Math.max(0,(innerHeight-dialog.offsetHeight)/2-12);
 dialog.style.setProperty('--placed-x',Math.max(-side,Math.min(side,dx))+'px');
 dialog.style.setProperty('--placed-y',Math.max(-vertical,Math.min(vertical,dy))+'px');
}
collapseTarget.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||dialog.hasAttribute('data-closing')||openPointer)return;
 blockClickUntil=0;
 openPointer={id:e.pointerId,sx:e.clientX,sy:e.clientY,moved:false};
 collapseTarget.setPointerCapture(e.pointerId);
});
collapseTarget.addEventListener('pointermove',e=>{
 const p=openPointer;
 if(!p||p.id!==e.pointerId)return;
 const dx=e.clientX-p.sx,dy=e.clientY-p.sy;
 if(!p.moved&&Math.hypot(dx,dy)<THRESHOLD)return;
 if(!p.moved){
  const v=getComputedStyle(dialog).transform;
  const m=new DOMMatrix(v==='none'?undefined:v);
  p.ox=m.m41;p.oy=m.m42;p.moved=true;
  dialog.setAttribute('data-moving','');dialog.setAttribute('data-dragging','');
 }
 placeExpanded(p.ox+dx,p.oy+dy);
});
function endOpenDrag(e){
 const p=openPointer;
 if(!p||p.id!==e.pointerId)return;
 if(p.moved||e.type!=='pointerup'||Math.hypot(e.clientX-p.sx,e.clientY-p.sy)>=THRESHOLD)
  blockClickUntil=performance.now()+400;
 openPointer=null;dialog.removeAttribute('data-dragging');
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])
 collapseTarget.addEventListener(type,endOpenDrag);
let closeTimer=0;
function closeDemo(){
 if(!dialog.open||dialog.hasAttribute('data-closing'))return;
 if(motion.matches){dialog.close();return}
 // Snapshot the current frame so tapping during expansion reverses without a jump.
 const frame=getComputedStyle(dialog).transform;
 dialog.style.setProperty('--collapse-from',frame==='none'?'translate(0,0) scale(1)':frame);
 dialog.style.setProperty('--content-from',getComputedStyle(dialog.querySelector('.expanded-content')).opacity);
 dialog.style.setProperty('--core-from',getComputedStyle(dialog.querySelector('.open-core')).opacity);
 dialog.setAttribute('data-closing','');
 closeTimer=setTimeout(()=>{if(dialog.open&&dialog.hasAttribute('data-closing'))dialog.close()},1400);
}
orb.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||pointer)return;
 pointer={id:e.pointerId,sx:e.clientX,sy:e.clientY,ox:x,oy:y,moved:false};
 points=[];released=0;orb.setPointerCapture(e.pointerId);orb.classList.add('held');schedule();
});
orb.addEventListener('pointermove',e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const dx=e.clientX-pointer.sx,dy=e.clientY-pointer.sy;
 if(!pointer.moved&&Math.hypot(dx,dy)<THRESHOLD)return;
 pointer.moved=true;userPosition=true;
 if(!motion.matches)sample({x,y});
 paint(pointer.ox+dx,pointer.oy+dy);
 schedule();
});
function finishPointer(e,mayOpen){
 if(!pointer||pointer.id!==e.pointerId)return;
 const moved=pointer.moved||(mayOpen&&Math.hypot(e.clientX-pointer.sx,e.clientY-pointer.sy)>=THRESHOLD);
 pointer=null;orb.classList.remove('held');baseX=x;baseY=y;began=performance.now();
 if(released===0&&points.length)released=began;
 if(orb.hasPointerCapture(e.pointerId))orb.releasePointerCapture(e.pointerId);
 if(mayOpen&&!moved)openDemo();
 schedule();
}
orb.addEventListener('pointerup',e=>finishPointer(e,true));
orb.addEventListener('pointercancel',e=>finishPointer(e,false));
orb.addEventListener('lostpointercapture',e=>finishPointer(e,false));
// Physical pointer gestures are handled above. Keyboard and assistive click have detail 0.
orb.addEventListener('click',e=>{if(e.detail===0&&!pointer)openDemo()});
orb.addEventListener('blur',schedule);
collapseTarget.addEventListener('click',e=>{
 if(e.detail!==0&&performance.now()<blockClickUntil){e.preventDefault();return}
 closeDemo();
});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDemo()});
dialog.addEventListener('animationend',e=>{
 if(e.target===dialog&&e.animationName==='collapse-elisa'&&dialog.hasAttribute('data-closing'))dialog.close();
});
dialog.addEventListener('close',()=>{
 clearTimeout(closeTimer);dialog.removeAttribute('data-closing');
 dialog.removeAttribute('data-moving');dialog.removeAttribute('data-dragging');openPointer=null;
 orb.removeAttribute('data-expanded');orb.focus({preventScroll:true});schedule();
});
function privateInput(text){
 const s=text.normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200d]/g,' ');
 return /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\d[\s().-]*){9,}|(?:\p{Nd}[\s().-]*){9,}|\b(?:my (?:medical|health|lab|blood|glucose|insulin|medication|symptoms?|prescription|nhs|password)|diagnose me|should i take|what dose should i|my address is|my name is|password is|nhs number|social security number)\b|(?:اسم|نام|رمز|آدرس|نشانی|شماره تلفن|شماره ملی|قند|دارو|علائم|دوز|پرونده پزشکی)\s*من|قندم|نسخه ام|بیماری ام|داروم/iu.test(s);
}
function utility(text){
 const x=text.normalize('NFKC').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200d]/g,' ').replace(/[^\p{L}\s]/gu,' ').replace(/\s+/g,' ').trim();
 const fa=/[\u0600-\u06ff]/.test(x);
 const v=(en,persian)=>fa?persian:en;
 if (/^(?:hey |hi |please |elisa )?(?:what is your name|whats your name|what s your name|your name|who are you|what should i call you|اسم تو چیه|اسمت چیه|اسمت چیست|اسم شما چیست|اسم شما چیه|نامت چیست|تو کی هستی|اسمت|اسم|نام|معرفی کن)$/.test(x))return v("I'm ELISA, the assistant on the ELISENCE website.","من الیسا هستم، دستیار وب‌سایت الیسنس. خوش اومدی!");
 const date=/^(?:what(?: is| s)? (?:the date|today s date|day is it)(?: today)?|date|date today|today s date|تاریخ|تاریخ امروز|تاریخ امروز چیه|تاریخ امروز چنده|امروز چندمه|امروز چه روزی است|امروز چه روزیه)$/.test(x);
 const time=/^(?:what(?: is| s)? (?:the time|time is it|time is it now|the time now)|time|time now|current time|ساعت|ساعت چنده|الان ساعت چنده|الان چه ساعتیه|ساعت الان)$/.test(x);
 const both=/^(?:تاریخ و ساعت|تاریخ و ساعت الان|تاریخ ساعت|date and time|what is the date and time)$/.test(x);
 if(date||time||both){
  const clock=new Date(), locale=fa?'fa-IR':'en-GB';
  const dateText=new Intl.DateTimeFormat(locale,{dateStyle:'full'}).format(clock);
  const timeText=new Intl.DateTimeFormat(locale,{timeStyle:'short'}).format(clock);
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
  return (date||both?dateText:'')+(both?' · ':'')+(time||both?v("It's ",'ساعت ')+timeText+' ('+zone+')':'');
 }
 return '';
}
const form=dialog.querySelector('form'),input=form.querySelector('input'),button=form.querySelector('button');
const result=form.querySelector('.guide-result'),statusLine=result.querySelector('p');
let generation=0,pending,history=[],transcript=[];
function render(wait){
 result.hidden=false;
 result.replaceChildren();
 for(const part of transcript.slice(-6)){
  const p=document.createElement('p');p.className=part.role==='user'?'chat-you':'chat-answer';p.dir='auto';p.textContent=part.content;result.append(p);
 }
 statusLine.textContent=wait;statusLine.dir='auto';result.append(statusLine);result.scrollTop=result.scrollHeight;
}
function record(question,answer,save){
 transcript.push({role:'user',content:question},{role:'assistant',content:answer});
 transcript=transcript.slice(-6);
 if(save)history=[...history,{role:'user',content:question},{role:'assistant',content:answer}].slice(-4);
 render('');
}
form.addEventListener('submit',async(e)=>{
 e.preventDefault();const q=input.value.trim();
 if(button.disabled||!q||dialog.hasAttribute('data-closing'))return;
 input.value='';
 const fa=/[\u0600-\u06ff]/.test(q),say=(en,persian)=>fa?persian:en;
 const privateNotice=say('Please remove personal or medical details and ask again.','لطفاً جزئیات شخصی یا پزشکی را پاک کن و دوباره بپرس.');
 if(privateInput(q)){render(privateNotice);return}
 const local=utility(q);
 if(local){record(q,local,true);return}
 button.disabled=true;render(say('ELISA is replying…','الیسا داره جواب می‌ده…'));
 const n=++generation,controller=new AbortController();pending=controller;
 const timer=setTimeout(()=>controller.abort(),21000);
 let answer='',notice=say('ELISA couldn’t reply right now. Try again in a moment.','الیسا الان نتونست جواب بده. کمی بعد دوباره امتحان کن.');
 try{
  const r=await fetch('/api/elisa-website-guide',{method:'POST',credentials:'omit',cache:'no-store',signal:controller.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'chat',messages:[...history,{role:'user',content:q}]})});
  const x=await r.json();
  if(r.ok&&x.source==='ai'&&typeof x.answer==='string'&&x.answer.length<=1100)answer=x.answer;
  if(x.error==='private_input')notice=privateNotice;
  if(x.error==='busy')notice=say('The free chat is busy right now. Please try again shortly.','چت رایگان الان شلوغه. لطفاً کمی بعد دوباره امتحان کن.');
 }catch{}finally{clearTimeout(timer)}
 if(n!==generation)return;
 if(answer)record(q,answer,true);else{render(notice);if(!input.value)input.value=q}
 button.disabled=false;pending=null;
});
dialog.addEventListener('close',()=>{generation++;pending?.abort();pending=null;history=[];transcript=[];input.value='';statusLine.textContent='';result.hidden=true;button.disabled=false});

function checkTyping(){
 const active=document.activeElement;
 stage.toggleAttribute('data-suspended',!!active&&active!==host&&active.matches(typing));
}
document.addEventListener('focusin',checkTyping);
document.addEventListener('focusout',()=>requestAnimationFrame(checkTyping));
mobile.addEventListener('change',resize);
resize();
new ResizeObserver(resize).observe(stage);
 window.addEventListener('load',()=>{if(!userPosition&&!dialog.open)resize()},{once:true});
motion.addEventListener('change',()=>{points=[];released=0;paint(baseX,baseY);schedule()});
})();
