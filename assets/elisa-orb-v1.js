/* ELISENCE website Orb. Visual-only: no requests or account data. */
(function(){
'use strict';
if (!document.body || document.querySelector('elisence-elisa-orb') || !window.HTMLDialogElement ||
    typeof HTMLDialogElement.prototype.showModal !== 'function') return;
const host=document.createElement('elisence-elisa-orb');
const shadow=host.attachShadow({mode:'open'});
const sheet=document.createElement('style');
sheet.textContent=" \n:host{all:initial;color-scheme:dark;--text:#ecf9ff;--muted:#afc8dc;\nfont:1rem/1.35 system-ui,-apple-system,sans-serif;color:var(--text)}\n.stage{position:fixed;z-index:74;inset:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);overflow:clip;pointer-events:none}\n.orb{pointer-events:auto}\n@media(max-width:767px){.stage{bottom:max(env(safe-area-inset-bottom,0px),12px)}}\n.stage[data-suspended] .orb{visibility:hidden}\n\n*,*::before,*::after{box-sizing:border-box}\ncanvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.orb{position:absolute;top:0;left:0;width:62px;height:62px;border:0;padding:0;background:none;color:var(--text);border-radius:50%;cursor:grab;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent}\n.orb.held{cursor:grabbing}\n.orb:focus-visible{outline:2px solid #d3f3ff;outline-offset:5px}\n.sphere{width:100%;height:100%;display:grid;place-items:end center;padding-bottom:7px;border-radius:50%;border:1px solid #9eedff75;background:radial-gradient(circle at 35% 27%,#f3ffff 0%,#a1f4ff 11%,#6cd0ed 25%,#2679a2 54%,#153c64 80%,#0c2343 100%);box-shadow:0 0 10px #9ae9ff88,0 0 28px #65d9fa65,inset 0 0 10px #9bf5ff28;animation:breathe 3.2s ease-in-out infinite alternate;font-size:.7rem;letter-spacing:.16em;font-weight:800;text-shadow:0 0 7px #b0eeff}\n@keyframes breathe{from{transform:scale(.985)}to{transform:scale(1.035)}}\n.orb.held .sphere,.orb:focus-visible .sphere{animation-play-state:paused}\ndialog.elisa-open{\n position:fixed; inset:0; margin:auto; width:min(88vw,576px,66dvh); height:min(108vw,704px,81dvh);\n max-width:none; max-height:none; padding:0; border:0; overflow:visible; background:none;\n color:var(--text); isolation:isolate;\n}\ndialog.elisa-open::backdrop{background:#020a1938}\ndialog.elisa-open[open]{animation:expand-elisa 1.15s cubic-bezier(.28,.05,.18,1) both}\ndialog.elisa-open[data-measure]{animation:none}\ndialog.elisa-open[data-moving]:not([data-closing]){animation:none;transform:translate(var(--placed-x,0px),var(--placed-y,0px))}\ndialog[data-dragging] .close{cursor:grabbing}\ndialog.elisa-open[data-closing]{animation:collapse-elisa 1.15s cubic-bezier(.38,.05,.19,1) both}\n.open-shell,.open-core{position:absolute;inset:0;border-radius:50%;pointer-events:none}\n.open-shell{\n border:1px solid #8eeaffb3;\n background:radial-gradient(ellipse at 38% 33%,#ecffffeb 0%,#b8f4ffc4 15%,#69d3f48a 36%,#3884b65a 59%,#153e6841 82%,#0a1f3a45);\n box-shadow:inset 0 0 42px #72deff55,0 0 34px #54c5f041;\n}\n.open-core{background:radial-gradient(circle at 35% 27%,#f3ffff 0%,#a1f4ff 11%,#6cd0ed 25%,#2679a2 54%,#153c64 80%,#0c2343 100%);box-shadow:0 0 10px #9ae9ff88,0 0 26px #65d9fa65}\ndialog[open] .open-core{animation:core-elisa 1.15s ease-out both}\ndialog[data-closing] .open-core{animation:collapse-core-elisa 1.15s ease both}\n.expanded-content{position:absolute;inset:0}\ndialog[open] .expanded-content{animation:reveal-elisa .66s .30s ease both}\ndialog[data-closing] .expanded-content{animation:hide-elisa .36s ease-out both}\n@keyframes expand-elisa{from{transform:translate(var(--from-x),var(--from-y)) scale(var(--orb-x),var(--orb-y))}to{transform:translate(var(--placed-x,0px),var(--placed-y,0px)) scale(1)}}\n@keyframes core-elisa{0%,13%{opacity:1}65%,100%{opacity:0}}\n@keyframes reveal-elisa{from{opacity:0}to{opacity:1}}\n@keyframes collapse-elisa{\n from{transform:var(--collapse-from,translate(0,0) scale(1))}\n to{transform:translate(var(--from-x),var(--from-y)) scale(var(--orb-x),var(--orb-y))}\n}\n@keyframes collapse-core-elisa{0%,34%{opacity:var(--core-from,0)}85%,100%{opacity:1}}\n@keyframes hide-elisa{from{opacity:var(--content-from,1)}to{opacity:0}}\n.orb[data-expanded]{visibility:hidden}\n.open-top{\n position:absolute;inset:17% 18% auto;margin:0;display:flex;flex-wrap:nowrap;\n align-items:center;justify-content:space-between;gap:clamp(7px,2vw,18px);pointer-events:none;\n}\n.open-brand{margin:0;font-size:clamp(1.65rem,6vw,3.8rem);line-height:1;letter-spacing:.02em;text-shadow:0 2px 11px #16456b}\n.open-caption{margin:.36rem 0 0;font-size:clamp(.8rem,3vw,1.12rem);font-weight:650;color:#f1fdff;text-shadow:0 1px 8px #0b345f;line-height:1.2}\n.avatar{\n display:block;flex:none;width:clamp(56px,17vw,110px);aspect-ratio:1;border-radius:50%;\n border:1px solid #a1eaffbd;box-shadow:0 0 18px #43c5f373;overflow:hidden;\n /* The already-published AI portrait is framed directly from the original ELISA art. */\n background:#173e5c url(\"/elisa/media/elisa-web-summit.jpeg\") 72.6% 20.8% / 606% auto no-repeat;\n}\n.close{\n position:absolute;inset:0;z-index:2;width:100%;height:100%;padding:0;border:0;border-radius:50%;\n background:none;clip-path:ellipse(50% 50%);cursor:grab;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent;\n}\n.elisa-open:has(.close:focus-visible) .open-shell{outline:2px solid #d5f7ff;outline-offset:4px}\n.open-top,.open-compose{z-index:1}\n.open-compose{pointer-events:none}\n.open-compose{position:absolute;inset:auto 14% 12%;text-align:center}\n.open-compose input{\n width:100%;min-height:46px;padding:.65rem .9rem;border:1px solid #afe8ff8c;border-radius:999px;\n color:#e5f6ff;background:#07203c9e;font:inherit;text-align:left;opacity:1;\n}\n.open-compose input::placeholder{color:#d5eafb;opacity:1}\n.open-note{margin:.46rem 0 0;text-align:center;color:#e2f5ff;font-size:.76rem;line-height:1.25;text-shadow:0 1px 6px #041322}\n@media(max-height:430px){.open-top{top:9%}.open-compose{bottom:9%}.open-brand{font-size:1.5rem}}\n@media(prefers-reduced-motion:reduce){.sphere,dialog.elisa-open[open],dialog[open] .open-core,dialog[open] .expanded-content{animation:none}dialog.elisa-open[open]:not([data-measure]){transform:translate(var(--placed-x,0px),var(--placed-y,0px))}.open-core{opacity:0}}\n";
shadow.append(sheet);
const template=document.createElement('template');
template.innerHTML="<div class=\"stage\"><canvas aria-hidden=\"true\"></canvas><button class=\"orb\" type=\"button\" aria-label=\"Open ELISA\" aria-haspopup=\"dialog\"><span class=\"sphere\" aria-hidden=\"true\">Elisa</span></button></div><dialog class=\"elisa-open\" aria-labelledby=\"panel-title\" aria-describedby=\"panel-desc\">\n<div class=\"open-shell\" aria-hidden=\"true\"></div>\n<div class=\"open-core\" aria-hidden=\"true\"></div>\n<div class=\"expanded-content\">\n <button class=\"close\" type=\"button\" aria-label=\"Close ELISA\" autofocus></button>\n <header class=\"open-top\">\n  <div>\n   <h2 class=\"open-brand\" id=\"panel-title\">ELISA</h2>\n   <p class=\"open-caption\">Your Personal Companion</p>\n  </div>\n  <span class=\"avatar\" role=\"img\" aria-label=\"Original AI-generated ELISA avatar\"></span>\n </header>\n <div class=\"open-compose\">\n  <input type=\"text\" placeholder=\"Type your message\u2026\" aria-label=\"Message field, preview only\" disabled>\n  <p class=\"open-note\" id=\"panel-desc\">Tap the orb to close \u00b7 Chat is not connected</p>\n </div>\n</div>\n</dialog>";
shadow.append(template.content);
document.body.append(host);
const stage=shadow.querySelector('.stage'), orb=shadow.querySelector('.orb');
const dialog=shadow.querySelector('dialog'), canvas=shadow.querySelector('canvas'), ctx=canvas.getContext('2d');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const SIZE=62, THRESHOLD=8, TRAIL_MAX=22, SPACING=3.5, FADE=380;
let width=0,height=0,x=0,y=0,baseX=0,baseY=0,pointer=null,points=[],released=0,canvasPainted=false;
let began=performance.now(),initialized=false,frame=0,userPosition=false;
const mobile=matchMedia('(max-width: 767px)');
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
 // Keep the full path away from fixed desktop navigation on the right.
 const rail=document.querySelector('.universe-orbit-nav,.people-orbit-nav');
 if(rail&&getComputedStyle(rail).position==='fixed'){
  const b=rail.getBoundingClientRect(),left=stage.getBoundingClientRect().left;
  if(b.height&&y+safeTop+SIZE/2+driftY()>b.top&&y+safeTop-SIZE/2-driftY()<b.bottom)
   x=Math.min(x,b.left-left-SIZE/2-driftX()-10);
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
 placeExpanded(innerWidth>=850?room:0,0);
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
