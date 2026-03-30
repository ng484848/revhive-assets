/* ── CURSOR ── */
const cur=document.getElementById('cur'),curR=document.getElementById('curR');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px'});
(function loop(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;curR.style.left=rx+'px';curR.style.top=ry+'px';requestAnimationFrame(loop)})();

/* ── PARTICLE CANVAS ── */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W,H,pts=[];
function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight}
resize();addEventListener('resize',()=>{resize();init()});
function init(){pts=[];const n=Math.floor(W*H/15000);for(let i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,p:Math.random()*Math.PI*2})}
init();
let pmx=W/2,pmy=H/2;
document.addEventListener('mousemove',e=>{pmx=e.clientX;pmy=e.clientY});
(function draw(){
  ctx.clearRect(0,0,W,H);
  pts.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;p.p+=.016;
    if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    const dx=p.x-pmx,dy=p.y-pmy,d=Math.hypot(dx,dy);
    if(d<120){p.vx+=dx/d*.05;p.vy+=dy/d*.05;const s=Math.hypot(p.vx,p.vy);if(s>1.1){p.vx/=s*0.9;p.vy/=s*0.9}}
    ctx.beginPath();ctx.arc(p.x,p.y,1.2,0,Math.PI*2);
    ctx.fillStyle=`rgba(232,147,90,${.2+Math.sin(p.p)*.08})`;ctx.fill();
  });
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.hypot(dx,dy);
    if(d<120){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(232,147,90,${(1-d/120)*.1})`;ctx.lineWidth=.5;ctx.stroke()}
  }
  requestAnimationFrame(draw);
})();

/* ── SCROLL PROGRESS BAR ── */
const prog=document.getElementById('prog');
window.addEventListener('scroll',()=>{
  const p=scrollY/(document.body.scrollHeight-innerHeight);
  prog.style.width=(p*100)+'%';
},{ passive:true });

/* ── NAV SCROLL STATE ── */
const navEl=document.getElementById('nav');
window.addEventListener('scroll',()=>{
  navEl.classList.toggle('scrolled',scrollY>60);
},{ passive:true });

/* ── PARALLAX HERO TITLE ── */
const l1=document.querySelector('.title-l1'),l2=document.querySelector('.title-l2'),
      l3=document.querySelector('.title-l3'),l4=document.querySelector('.title-l4');
const ambients=document.querySelectorAll('.ambient');
window.addEventListener('scroll',()=>{
  const y=scrollY;
  if(y<innerHeight*1.2){
    l1.style.transform=`translateY(${y*.08}px)`;
    l2.style.transform=`translateY(${y*.05}px)`;
    l3.style.transform=`translateY(${y*.03}px)`;
    l4.style.transform=`translateY(${y*.01}px)`;
    ambients.forEach((a,i)=>{
      const dir=i%2===0?1:-1;
      a.style.transform=`translateY(${y*(.04+i*.01)*dir}px)`;
      a.style.opacity=Math.max(0,1-y/400);
    });
  }
},{ passive:true });

/* ── HORIZONTAL DRAG SCROLL (SERVICES) ── */
const wrap=document.getElementById('svcWrap'),track=document.getElementById('svcTrack');
let isDragging=false,startX=0,scrollLeft=0;
wrap.addEventListener('mousedown',e=>{isDragging=true;startX=e.pageX-wrap.offsetLeft;scrollLeft=wrap.scrollLeft;wrap.style.cursor='grabbing'});
wrap.addEventListener('mouseleave',()=>{isDragging=false;wrap.style.cursor='grab'});
wrap.addEventListener('mouseup',()=>{isDragging=false;wrap.style.cursor='grab'});
wrap.addEventListener('mousemove',e=>{if(!isDragging)return;e.preventDefault();const x=e.pageX-wrap.offsetLeft;const walk=(x-startX)*1.5;wrap.scrollLeft=scrollLeft-walk});
wrap.style.overflowX='auto';wrap.style.cursor='grab';
wrap.style.scrollbarWidth='none';wrap.style.msOverflowStyle='none';

/* ── SPEC TABLE STAGGER ON SCROLL ── */
const specRows=document.querySelectorAll('.spec-row');
const specObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const idx=Array.from(specRows).indexOf(e.target);
      setTimeout(()=>e.target.classList.add('vis'),idx*80);
      specObs.unobserve(e.target);
    }
  });
},{threshold:0.1});
specRows.forEach(r=>specObs.observe(r));

/* ── PROCESS STEPS STAGGER ── */
const stepEls=document.querySelectorAll('.step');
const stepObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const idx=Array.from(stepEls).indexOf(e.target);
      setTimeout(()=>e.target.classList.add('vis'),idx*120);
      stepObs.unobserve(e.target);
    }
  });
},{threshold:0.1});
stepEls.forEach(s=>stepObs.observe(s));

/* ── COMMITMENT BG NUMBER PARALLAX ── */
const commitBgNum=document.getElementById('commitBgNum');
const commitSection=document.getElementById('commit');
window.addEventListener('scroll',()=>{
  const rect=commitSection.getBoundingClientRect();
  if(rect.top<innerHeight&&rect.bottom>0){
    const p=(innerHeight-rect.top)/(innerHeight+commitSection.offsetHeight);
    commitBgNum.style.transform=`translateY(${(p-.5)*80}px) scale(${1+p*.05})`;
    commitBgNum.style.opacity=0.03+p*.04;
  }
},{ passive:true });

/* ── COUNTER ANIMATION ── */
const cobs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const el=e.target,target=+el.dataset.t,dur=1800,start=Date.now();
      (function tick(){const p=Math.min((Date.now()-start)/dur,1),ease=1-Math.pow(1-p,3);el.textContent=Math.round(ease*target);if(p<1)requestAnimationFrame(tick)})();
      cobs.unobserve(el);
    }
  });
},{threshold:.5});
document.querySelectorAll('.count-up').forEach(el=>cobs.observe(el));

/* ── TRAIT CARDS STAGGER ── */
const traitEls=document.querySelectorAll('.trait');
const traitObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const idx=Array.from(traitEls).indexOf(e.target);
      setTimeout(()=>e.target.classList.add('vis'),idx*100);
      traitObs.unobserve(e.target);
    }
  });
},{threshold:0.1});
traitEls.forEach(t=>traitObs.observe(t));

/* ── TICKER PAUSE ON HOVER ── */
const tickerTrack=document.querySelector('.ticker-track');
