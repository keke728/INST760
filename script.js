/* INST760 Data Visualization: shared code, the same every semester.
   Each semester's words, schedule and projects live in semesters/<term>/content.js */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rng=seed=>{let s=seed%2147483647||1;return()=>(s=s*16807%2147483647)/2147483647};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* fill the page from this semester's content */
{const M=u=>u&&!/^(https?:|data:)/.test(u)?SEM.base+u:u;
 SEM.projects.forEach(p=>{p.v=M(p.v);p.poster=M(p.poster);p.img=M(p.img)});
 Object.values(SEM.activityWork||{}).forEach(w=>{if(w.imgs)w.imgs=w.imgs.map(M);if(w.img)w.img=M(w.img)});
 document.title='INST760 Data Visualization, '+SEM.term;
 $('code').innerHTML='INST760<br>'+esc(SEM.term);
 $('det').innerHTML=`${esc(SEM.meeting)}<br>with <a href="${esc(SEM.instructor.url)}">${esc(SEM.instructor.name)}</a>, College of Information`;
 $('lead').innerHTML=esc(SEM.lead).replace(/\[(.+?)\]/g,'<mark>$1</mark>');
 $('sub').textContent=SEM.sub;
 $('rhythm').insertAdjacentHTML('beforeend',SEM.rhythm.map(([h,t])=>`<div><span class="hand">${esc(h)}</span><p>${esc(t)}</p></div>`).join(''));
 $('steps').innerHTML=SEM.outcomes.map(([h,t])=>`<div class="step"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('');
 $('copy').innerHTML=`&copy; ${SEM.year} University of Maryland, College Park`}

/* paper grain */
{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d'),d=x.createImageData(180,180),r=rng(11);
 for(let i=0;i<d.data.length;i+=4){const v=215+r()*40;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}
 x.putImageData(d,0,0);$('grain').style.background=`url(${c.toDataURL()})`}

/* outcomes: one flower grows through the course, a stage for each outcome */
{const B='var(--blue)',P='var(--pink)',cx=200,cy=150;
 const pr=rng(13),PJ=[0,1,2,3,4,5].map(()=>[(pr()-.5)*16,32+pr()*9,30+pr()*11,18+pr()*7]);
 const petal=(k,n)=>{const [dj,dd,rx,ry]=PJ[k],t=k*360/n-90+dj,x=cx+Math.cos(t*Math.PI/180)*dd,y=cy+Math.sin(t*Math.PI/180)*dd;return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${(t+(pr()-.5)*8).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${P}"/>`};
 const r=rng(8);let seeds='';for(let i=0;i<9;i++){const a=-160+i*17+(r()-.5)*10,d=120+r()*60,x=cx+Math.cos(a*Math.PI/180)*d,y=cy+Math.sin(a*Math.PI/180)*d*.8;seeds+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(4+r()*5).toFixed(1)}" fill="${i%3?B:P}"/>`}
 const L=[
  /* design and prototype: a seed */ `<g class="ly" data-s="0"><path d="M58 363 Q100 358 150 362 T250 360 T342 364" fill="none" stroke="${B}" stroke-width="2.2" stroke-linecap="round"/><path d="M188 352 Q190 338 202 339 Q215 341 213 352 Q210 362 199 361 Q187 360 188 352 Z" fill="${B}"/></g>`,
  /* examine: a stem */ `<g data-s="1"><path class="stem" d="M200 344 C186 304 216 262 198 214 C190 194 207 182 201 166" stroke="${P}" stroke-width="12" transform="translate(4 3)" style="mix-blend-mode:multiply"/><path class="stem" d="M200 344 C186 304 216 262 198 214 C190 194 207 182 201 166" stroke="${B}" stroke-width="3"/></g>`,
  /* research: leaves */ `<g class="ly" data-s="2"><path d="M197 296 C166 294 140 272 128 238 C160 236 188 262 197 296 Z" fill="${B}"/><path d="M203 246 C228 244 246 228 252 206 C226 206 208 224 203 246 Z" fill="${B}"/></g>`,
  /* care: a bud */ `<g class="ly" data-s="3"><path d="M200 124 C214 130 220 150 214 166 C208 176 192 176 187 165 C181 148 188 130 200 124 Z" fill="${P}"/></g>`,
  /* iterate: first petals */ `<g class="ly" data-s="4">${[0,2,4].map(k=>petal(k,6)).join('')}</g>`,
  /* beyond convention: full bloom */ `<g class="ly" data-s="5">${[1,3,5].map(k=>petal(k,6)).join('')}<path d="M186 148 Q188 136 201 135 Q215 137 215 150 Q213 164 199 164 Q186 162 186 148 Z" fill="${B}"/></g>`,
  /* articulate and defend: seeds carried outward */ `<g class="ly" data-s="6">${seeds}</g>`];
 $('figPk').innerHTML='';$('figBl').innerHTML=L.join('');
 const layers=[...$('figBl').children],steps=[...$('steps').children];
 const act=i=>{steps.forEach((s,j)=>s.classList.toggle('on',j===i));layers.forEach(g=>{const on=+g.dataset.s<=i;g.classList.toggle('on',on);g.querySelectorAll('.stem').forEach(p=>p.classList.toggle('on',on))})};
 const stepIO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)act(steps.indexOf(e.target))})},{rootMargin:'-32% 0px -32% 0px'});
 steps.forEach(s=>stepIO.observe(s));act(0)}

const course=SEM;
/* the opening: a unit chart of riso dots that settle into bars and scatter from the cursor */
{const cv=$('dots'),stage=$('stage'),ctx=cv.getContext('2d');let W=0,H=0,dots=[],ptr=null,run=false;const dpr=Math.min(2,devicePixelRatio||1);
 const heights=[3,4,4,5,5,6,6,7,7,8];
 const mix=t=>{const A=[36,112,173],B=[236,92,156];return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
 const build=()=>{W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const cols=W<560?6:heights.length,hs=heights.slice(-cols),maxH=Math.max(...hs);
  const r=Math.max(7,Math.min((H-24)/(maxH*2.45),W/(cols*4.6)));const gap=r*2.4,colW=r*2,colGap=Math.min((W-cols*colW-r*2.6)/(cols-1),r*5.2),span=cols*colW+(cols-1)*colGap,start=Math.max(r*1.3,W-span-r*1.3);
  const rnd=rng(17);dots=[];
  hs.forEach((h,c)=>{const x0=start+c*(colW+colGap);for(let row=0;row<h;row++)for(let k=0;k<1;k++){
   const hx=x0+r+(rnd()-.5)*r*.9,hy=H-12-r-row*gap+(rnd()-.5)*r*.7,pink=rnd()<.38;
   dots.push({hx,hy,x:still?hx:hx+(rnd()-.5)*W*.3,y:still?hy:-rnd()*H*1.2-20,vx:0,vy:0,r:r*(.72+rnd()*.5),q:.82+rnd()*.3,a:rnd()*3.14,c:pink?'#ec5c9c':'#2470ad',o:'#fbfaf7',b:0,tb:0,rot:rnd()*6.28,np:5+Math.floor(rnd()*2),nz:Array.from({length:14},()=>(rnd()-.5)*.22),pj:Array.from({length:6},()=>[(rnd()-.5)*.5,.8+rnd()*.45,.8+rnd()*.4,.8+rnd()*.4]),dl:still?0:c*7+row*4+rnd()*12})}});
  paint()};
 const blob=(x,y,rx,ry,rot,nz)=>{const n=nz.length,c=Math.cos(rot),sn=Math.sin(rot),pts=[];
   for(let k=0;k<n;k++){const a=k/n*6.283,m=1+nz[k],px=Math.cos(a)*rx*m,py=Math.sin(a)*ry*m;pts.push([x+px*c-py*sn,y+px*sn+py*c])}
   const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],m0=mid(pts[n-1],pts[0]);ctx.moveTo(m0[0],m0[1]);
   for(let k=0;k<n;k++){const p=pts[k],q=mid(p,pts[(k+1)%n]);ctx.quadraticCurveTo(p[0],p[1],q[0],q[1])}ctx.closePath()};
 const paint=()=>{ctx.clearRect(0,0,W,H);
  const open=dots.filter(d=>d.b>=.02),shut=dots.filter(d=>d.b<.02);
  ctx.globalCompositeOperation='multiply';
  for(const d of shut){ctx.fillStyle=d.c;ctx.beginPath();blob(d.x,d.y,d.r,d.r*d.q,d.a,d.nz);ctx.fill()}
  ctx.globalCompositeOperation='source-over';
  ctx.lineJoin='round';
  for(const d of open){const e=d.b*d.b*(3-2*d.b),L=(a,b)=>a+(b-a)*e,spin=d.rot+(1-e)*1.1;
   ctx.beginPath();
   for(let k=0;k<d.np;k++){const [ja,jd,jx,jy]=d.pj[k],t=spin+k*6.283/d.np+ja*e,dist=d.r*.62*e*jd,cx=d.x+Math.cos(t)*dist,cy=d.y+Math.sin(t)*dist;
    blob(cx,cy,L(d.r,d.r*.72*jx),L(d.r*d.q,d.r*.5*jy),t,d.nz)}
   if(e>.05){ctx.lineWidth=3*e;ctx.strokeStyle='#fbfaf7';ctx.stroke()}ctx.fillStyle=d.c;ctx.fill();
   if(e>.05){ctx.fillStyle=d.o;ctx.beginPath();blob(d.x,d.y,d.r*.32*e,d.r*.28*e,d.a,d.nz);ctx.fill()}}
};
 const tick=()=>{let busy=false;const R=Math.max(42,W*.04);
  for(const d of dots){if(d.dl>0){d.dl--;busy=true;continue}
   let ax=(d.hx-d.x)*.045,ay=(d.hy-d.y)*.045;
   if(ptr){const dx=d.x-ptr[0],dy=d.y-ptr[1],q=dx*dx+dy*dy;if(q<R*R){const f=(1-Math.sqrt(q)/R)/Math.max(6,Math.sqrt(q));ax+=dx*f*2.2;ay+=dy*f*2.2;d.tb=1;d.hold=170}}
   if(d.hold>0){d.hold--;busy=true}else d.tb=0;
   const nb=d.b+(d.tb-d.b)*(d.tb?.07:.03);if(Math.abs(nb-d.b)>.002)busy=true;d.b=Math.abs(d.tb-nb)<.003?d.tb:nb;
   d.vx=(d.vx+ax)*.84;d.vy=(d.vy+ay)*.84;d.x+=d.vx;d.y+=d.vy;
   if(Math.abs(d.vx)+Math.abs(d.vy)>.03||Math.abs(d.hx-d.x)+Math.abs(d.hy-d.y)>.3)busy=true}
  paint();run=busy||!!ptr;if(run)requestAnimationFrame(tick)};
 const kick=()=>{if(!run&&!still){run=true;requestAnimationFrame(tick)}};
 stage.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();ptr=[e.clientX-b.left,e.clientY-b.top];kick()});
 stage.addEventListener('pointerleave',()=>{ptr=null;kick()});
 let lastW=0;const dotsRO=new ResizeObserver(()=>{const w=stage.clientWidth;if(Math.abs(w-lastW)>2){lastW=w;build();kick()}});dotsRO.observe(stage)}
/* the class rhythm: a trail of riso dots that buds, opens and blooms */
{const box=$('rhythm'),svg=$('rhythmArt'),steps=[...box.querySelectorAll(':scope>div')];
 const B='#2470ad',P='#ec5c9c';
 const flower=(x,y,r,open,c,rot)=>{if(open<=0)return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  let s='';const n=6,pl=r*(.9+open*.5),rx=pl*(.5+.3*open),dist=r*.1+pl*.42*open;
  for(let k=0;k<n;k++){const jt=((k*37+11)%10-5)*.05,jr=.82+((k*53+7)%10)/28,t=rot+k*6.283/n+jt,cx=x+Math.cos(t)*dist*jr,cy=y+Math.sin(t)*dist*jr;s+=`<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(rx*jr).toFixed(1)}" ry="${(r*(.46+.1*open)).toFixed(1)}" transform="rotate(${(t*57.3).toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${c}"/>`}
  return s+`<circle cx="${x}" cy="${y}" r="${(r*.32*open).toFixed(1)}" fill="#fbfaf7"/>`};
 const draw=()=>{const b=box.getBoundingClientRect();if(!b.width)return;
  const pts=steps.map(el=>{const r=el.getBoundingClientRect();return[r.left-b.left,r.top-b.top]});
  const vertical=pts.length>1&&Math.abs(pts[1][0]-pts[0][0])<4;
  const marks=vertical?pts.map(p=>[16,p[1]+16]):pts.map(p=>[p[0]+10,16]);
  const end=vertical?[16,b.height-4]:[b.width-4,16];
  const r=rng(23);let s='';
  const all=[...marks,end];
  for(let i=0;i<all.length-1;i++){const [x0,y0]=all[i],[x1,y1]=all[i+1],len=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.floor(len/30));
   for(let k=1;k<n;k++){const t=k/n+(r()-.5)*.5/n;if(t<.12||(i<all.length-2&&t>.88))continue;
    const off=(r()-.5)*11,jx=vertical?off:0,jy=vertical?0:off,rr=1.4+r()*1.8;
    s+=`<ellipse cx="${(x0+(x1-x0)*t+jx).toFixed(1)}" cy="${(y0+(y1-y0)*t+jy).toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(rr*(.75+r()*.35)).toFixed(1)}" fill="${B}" opacity="${(.4+r()*.25).toFixed(2)}"/>`}}
  const looks=[[7,0,B],[9.5,.6,P],[12,1,B]];
  marks.forEach((m,i)=>{const [rr,open,c]=looks[Math.min(i,2)];s+=flower(m[0],m[1],rr,open,c,.3+i*.5)});
  svg.innerHTML=s};
 const rhythmRO=new ResizeObserver(draw);rhythmRO.observe(box)}
{const all=course.chapters.flatMap((c,ci)=>c.weeks.map(w=>{const m=w[3]==='Pre-course survey'?w[3]:`P${ci+1} ${w[3][0].toLowerCase()+w[3].slice(1)}`;return [w[0],w[1],m,w[4]]}));
 const big=SEM.flowerWeeks.map(w=>w-1);
 const acts=SEM.activities;
 const flower=(i)=>{let s='';for(let k=0;k<6;k++){const t=k*60+15+((k*29+i)%9-4)*2,x=14+Math.cos(t*Math.PI/180)*6.5,y=14+Math.sin(t*Math.PI/180)*6.5;s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(5.6+((k*37+i*11)%10)*.22).toFixed(1)}" ry="${(3.8+((k*53+i*7)%10)*.1).toFixed(1)}" transform="rotate(${t} ${x.toFixed(1)} ${y.toFixed(1)})" fill="var(--pink)"/>`}return s+'<circle cx="14" cy="14" r="3" fill="var(--blue)"/>'};
 const mark=(i,off)=>`<svg class="mk" viewBox="0 0 28 28" aria-hidden="true">${big.includes(i)?flower(i):off?'<circle cx="14" cy="14" r="6" fill="var(--btint)" stroke="var(--blue)" stroke-width="1.6"/>':`<ellipse cx="14" cy="14" rx="${(6.5+(i%3)*.6).toFixed(1)}" ry="6" transform="rotate(${i*23} 14 14)" fill="var(--blue)"/>`}</svg>`;
 $('chapters').innerHTML=`<ol class="weeks">${all.map((w,i)=>`<li class="${w[3]?'off':''}${big.includes(i)?' big':''}"><div class="when"><span class="n">week ${i+1}</span><span class="d">${esc(w[0])}</span></div>${mark(i,w[3])}<div><span class="t">${esc(w[1])}</span>${acts[i+1]?`<span class="a">${esc(acts[i+1])}</span>`:''}<span class="m">${esc(w[2])}</span></div></li>`).join('')}</ol>`
 const ol=$('chapters').querySelector('.weeks'),sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('class','stem2');sv.setAttribute('aria-hidden','true');ol.prepend(sv);
 const drawStem=()=>{const H=ol.offsetHeight;if(!H)return;const top=24,bot=H-24;let d=`M12 ${top}`;for(let y=top;y<=bot;y+=40){d+=` Q${(12+Math.sin(y*.031)*3.2).toFixed(1)} ${y+20} 12 ${Math.min(bot,y+40)}`}
  sv.setAttribute('viewBox',`0 0 24 ${H}`);sv.innerHTML=`<path d="${d}" stroke="var(--pink)" stroke-width="4.5" transform="translate(2.5 2)" opacity=".5" style="mix-blend-mode:multiply"/><path d="${d}" stroke="var(--blue)" stroke-width="2"/>`};
 const stemRO=new ResizeObserver(drawStem);stemRO.observe(ol)}

/* project drawings, printed in two inks */
const art=(k)=>{
  const D={
   moon:'M20 260 L380 260 M245 62 A100 100 0 1 0 335 205 A78 78 0 1 1 245 62 M300 58 L328 58 L300 86 L328 86 M342 26 L362 26 L342 46 L362 46',
   waves:'M20 260 L380 260 M153 150 A22 22 0 1 0 197 150 A22 22 0 1 0 153 150 M217 138 A15 15 0 1 0 247 138 A15 15 0 1 0 217 138 M130 145 A73 73 0 0 1 276 145 M100 145 A103 103 0 0 1 306 145 M70 145 A133 133 0 0 1 336 145 M40 225 Q60 205 80 225 T120 225 T160 225 T200 225 T240 225 T280 225 T320 225 T360 225',
   track:'M20 260 L380 260 M70 245 C70 120 130 64 205 64 C285 64 335 118 335 168 C335 214 292 232 262 208 C238 188 252 154 224 142 M104 245 C104 138 150 96 205 96 C262 96 302 134 302 168 C302 186 290 192 280 184 M300 40 L300 10 L330 10 L330 30 L300 30 M310 10 L310 30 M320 10 L320 30',
   crowd:'M20 260 L380 260 M66 150 A14 14 0 1 0 94 150 A14 14 0 1 0 66 150 M54 212 Q54 172 80 172 Q106 172 106 212 M126 130 A14 14 0 1 0 154 130 A14 14 0 1 0 126 130 M114 192 Q114 152 140 152 Q166 152 166 192 M186 150 A14 14 0 1 0 214 150 A14 14 0 1 0 186 150 M174 212 Q174 172 200 172 Q226 172 226 212 M246 130 A14 14 0 1 0 274 130 A14 14 0 1 0 246 130 M234 192 Q234 152 260 152 Q286 152 286 192 M306 150 A14 14 0 1 0 334 150 A14 14 0 1 0 306 150 M294 212 Q294 172 320 172 Q346 172 346 212',
   cup:'M20 260 L380 260 M128 140 L148 248 Q150 260 162 260 L238 260 Q250 260 252 248 L272 140 Z M268 166 Q312 166 306 202 Q300 232 256 230 M170 118 Q158 98 174 82 Q190 66 178 46 M200 118 Q188 98 204 82 Q220 66 208 46 M230 118 Q218 98 234 82 Q250 66 238 46',
   letter:'M20 260 L380 260 M90 110 L270 110 L270 240 L90 240 Z M90 110 L180 185 L270 110 M270 175 C305 175 318 128 360 112 M346 104 L362 111 L352 126',
   bus:'M20 260 L380 260 M60 236 L60 120 Q60 100 80 100 L240 100 Q260 100 260 120 L260 236 Z M82 124 L122 124 L122 164 L82 164 Z M140 124 L180 124 L180 164 L140 164 Z M198 124 L238 124 L238 164 L198 164 Z M86 256 A18 18 0 1 0 122 256 A18 18 0 1 0 86 256 M198 256 A18 18 0 1 0 234 256 A18 18 0 1 0 198 256 M290 150 Q305 170 290 190 M312 134 Q338 170 312 206 M334 118 Q370 170 334 222',
   flood:'M20 260 L380 260 M310 260 L310 60 M310 220 L332 220 M310 180 L332 180 M310 140 L332 140 M310 100 L332 100 M20 205 Q55 185 90 205 T160 205 T230 205 T300 205 M20 160 Q55 140 90 160 T160 160 T230 160 T300 160'};
  const d=D[k]||D.moon;
  return `<svg viewBox="0 0 400 300" aria-hidden="true"><path d="${d}" stroke="var(--pink)" stroke-width="12" transform="translate(5 4)"/><path d="${d}" stroke="var(--blue)" stroke-width="2.4"/></svg>`;
};
{const svg=$('gardenArt'),box=$('garden'),tip=$('gtip'),panel=$('panel');
 const showActs=SEM.showActivities,actWork=SEM.activityWork,acts=Object.entries(SEM.activities).map(([w,n])=>[+w,n]);
 const shown=course.projects.filter(p=>!p.hide);
 const items=[...shown.map(p=>({kind:p.p,label:p.p===1?'data-driven vlog':'data-driven inquiry',t:p.t,s:p.s,d:p.d,k:p.k,v:p.v,poster:p.poster,url:p.url,img:p.img})),
   ...(showActs?acts:[]).map(([w,n],i)=>({kind:3,label:'in-class activity',t:n,s:'Week '+w,d:'Work from the weekly studio, made in class.',ai:i,...(actWork[w]||{})}))];
 let sel=0;
 const sketch=(i)=>{const r=rng(i*131+7);let g='';for(let k=0;k<9+Math.floor(r()*6);k++){const x=40+r()*320,y=30+r()*190,rr=9+r()*22;g+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rr.toFixed(1)}" ry="${(rr*(.75+r()*.4)).toFixed(1)}" fill="${r()<.4?'var(--pink)':'var(--blue)'}" opacity=".9"/>`}return `<svg viewBox="0 0 400 250" aria-hidden="true" style="filter:url(#roughSm);background:var(--btint)">${g}</svg>`};
 const head=(cx,cy,R,c,cc,seed)=>{const r=rng(seed);let g='';for(let k=0;k<6;k++){const t=k*60+(r()-.5)*16,px=cx+Math.cos(t*Math.PI/180)*R*.85,py=cy+Math.sin(t*Math.PI/180)*R*.85;g+=`<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${(R*(.82+r()*.3)).toFixed(1)}" ry="${(R*(.5+r()*.12)).toFixed(1)}" transform="rotate(${t.toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${c}"/>`}return g+`<circle cx="${cx}" cy="${cy}" r="${(R*.36).toFixed(1)}" fill="${cc}"/>`};
 const bud=(cx,cy,R,c)=>`<path d="M${cx} ${cy-R*1.4} C${cx+R} ${cy-R*.6} ${cx+R*.8} ${cy+R*.7} ${cx} ${cy+R*.8} C${cx-R*.8} ${cy+R*.7} ${cx-R} ${cy-R*.6} ${cx} ${cy-R*1.4} Z" fill="${c}"/>`;
 let pos=[];
 const draw=()=>{const W=box.clientWidth,H=box.clientHeight;if(!W)return;const ground=H-44,narrow=W<620;
  const nP=shown.length,nA=showActs?acts.length:0,gapG=W*.06;
  const wP=nA?(W-gapG*2)*(narrow?.62:Math.min(.74,.48+nP*.02)):W-gapG,wA=(W-gapG*2)-wP,Rp=Math.min(narrow?15:22,wP/nP*.27);
  pos=[];const r=rng(19);
  items.forEach((it,i)=>{let x,top,R;
   if(it.kind<3){const j=i;x=gapG*.5+wP*(j+.5)/nP+(it.kind===2?gapG*.5:0);top=ground-(H*.42+r()*H*.28);R=Rp}
   else{const j=it.ai;x=gapG*1.5+wP+wA*(j+.5)/nA;top=ground-(H*.18+r()*H*.16);R=narrow?7:10}
   pos.push({x,top,R})});
  let s=`<path d="M0 ${ground} Q${W*.25} ${ground-5} ${W*.5} ${ground} T${W} ${ground}" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round" opacity=".7" filter="url(#roughLn)"/>`;
  const p1=pos.filter((p,i)=>items[i].kind===1),p2=pos.filter((p,i)=>items[i].kind===2),pa=pos.filter((p,i)=>items[i].kind===3);
  const lab=(arr,txt)=>arr.length?`<text x="${((arr[0].x+arr[arr.length-1].x)/2).toFixed(0)}" y="${ground+34}" text-anchor="middle">${txt}</text>`:'';
  s+=lab(p1,'vlogs')+lab(p2,'inquiries')+lab(pa,'in-class activities');
  s+=items.map((it,i)=>{const {x,top,R}=pos[i],c=it.kind===1?'var(--pink)':it.kind===2?'var(--blue)':(i%2?'var(--pink)':'var(--blue)'),cc=it.kind===1?'var(--blue)':it.kind===2?'var(--pink)':'#fbfaf7';
   const sway=(i%2?1:-1)*R*.6,leafY=ground-(ground-top)*.45,ls=i%2?1:-1;
   const stem=`<path d="M${x} ${ground} C${x+sway} ${ground-(ground-top)*.35} ${x-sway} ${ground-(ground-top)*.7} ${x} ${top+R*.6}" fill="none" stroke="var(--blue)" stroke-width="${it.kind<3?2.6:2}" stroke-linecap="round"/>`;
   const leaf=it.kind<3?`<path d="M${x} ${leafY} C${x+ls*R*.5} ${leafY-R*.9} ${x+ls*R*1.4} ${leafY-R*.8} ${x+ls*R*1.6} ${leafY-R*.3} C${x+ls*R*1.1} ${leafY+R*.1} ${x+ls*R*.5} ${leafY+R*.1} ${x} ${leafY} Z" fill="var(--blue)"/>`:'';
   const hd=it.kind<3?head(x,top,R,c,cc,i*17+3):(i===sel?head(x,top,R*1.1,c,'#fbfaf7',i*13+5):bud(x,top,R,c));
   return `<g class="pl${i===sel?' sel':''}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(it.t)}, ${esc(it.s)}" aria-pressed="${i===sel}" style="filter:url(#roughSm)">${stem}${leaf}<g class="hd">${hd}</g><circle class="ring" cx="${x}" cy="${top}" r="${R*1.9}" fill="transparent" stroke="transparent"/></g>`}).join('');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=s};
 const show=()=>{const it=items[sel],cls=it.kind===2?' b':'';
  panel.innerHTML=`<div class="pic">${it.v?`<video controls playsinline preload="none" poster="${esc(it.poster)}"><source src="${esc(it.v)}" type="video/mp4">Your browser can't play this video. <a href="${esc(it.v)}">Download it</a>.</video>`:it.imgs?`<div class="duo">${it.imgs.map(u=>`<img src="${esc(u)}" alt="">`).join('')}</div>`:it.img?`<a href="${esc(it.url)}" target="_blank" rel="noopener"><img src="${esc(it.img)}" alt=""></a>`:it.kind<3?art(it.k):sketch(it.ai)}</div><div><div class="kind${cls}">${esc(it.label)}</div><h3>${esc(it.t)}</h3><div class="by">${esc(it.s)}</div><p>${esc(it.d)}</p>${it.by?`<p class="grp">${esc(it.by)}</p>`:''}${it.url?`<a class="go" href="${esc(it.url)}" target="_blank" rel="noopener">Open the project<span class="sr"> (opens in a new tab)</span></a>`:''}</div>`};
 const pick=i=>{sel=i;draw();show()};
 svg.addEventListener('click',e=>{const g=e.target.closest('.pl');if(g)pick(+g.dataset.i)});
 svg.addEventListener('keydown',e=>{const g=e.target.closest('.pl');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(+g.dataset.i);svg.querySelector(`.pl[data-i="${sel}"]`).focus()}});
 svg.addEventListener('pointerover',e=>{const g=e.target.closest('.pl');if(!g){tip.classList.remove('on');return}const i=+g.dataset.i,p=pos[i];tip.textContent=items[i].t;tip.style.left=p.x+'px';tip.style.top=(p.top-p.R*2.2)+'px';tip.classList.add('on')});
 svg.addEventListener('pointerleave',()=>tip.classList.remove('on'));
 let lw=0;const gardenRO=new ResizeObserver(()=>{if(Math.abs(box.clientWidth-lw)>2){lw=box.clientWidth;draw()}});gardenRO.observe(box);show()}
}
