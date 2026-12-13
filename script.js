const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const replay=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};

/* confetti */
const cv=$('#fx'),cx=cv.getContext('2d');let bits=[],run=false;
function confetti(x,y,n){
  if(calm)return;cv.width=innerWidth;cv.height=innerHeight;
  const col=['#c9432c','#ffc547','#14706a','#5b8def','#f47fb0'];
  for(let i=0;i<n;i++)bits.push({x,y,vx:(Math.random()-.5)*12,vy:-Math.random()*11-2,c:col[i%5],s:6+Math.random()*7,l:90});
  if(!run){run=true;tick()}
}
function tick(){
  cx.clearRect(0,0,cv.width,cv.height);
  bits=bits.filter(b=>b.l-->0);
  for(const b of bits){b.vy+=.3;b.x+=b.vx;b.y+=b.vy;cx.fillStyle=b.c;cx.fillRect(b.x,b.y,b.s,b.s*(.4+Math.abs(Math.sin(b.l/6))))}
  if(bits.length)requestAnimationFrame(tick);else run=false;
}
const boom=(el,n)=>{const r=el.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,n)};

/* ripple */
document.addEventListener('click',e=>{
  const b=e.target.closest('.btn');if(!b)return;
  const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);
  s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${(e.clientX||r.left+r.width/2)-r.left-d/2}px;top:${(e.clientY||r.top+r.height/2)-r.top-d/2}px`;
  b.append(s);setTimeout(()=>s.remove(),650);
});

/* navigation */
$$('[data-go]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.go).scrollIntoView());
const secs=$$('main>section');
const current=()=>secs.reduce((a,s,i)=>s.getBoundingClientRect().top<innerHeight*.4?i:a,0);
function onScroll(){
  const h=document.documentElement;
  $('#bar').style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight||1)})`;
  const id=secs[current()].id;
  $$('#menu button').forEach(b=>{const on=b.dataset.go===id;if(on&&!b.classList.contains('on')){const m=$('#menu');m.scrollLeft=b.offsetLeft-(m.clientWidth-b.offsetWidth)/2}b.classList.toggle('on',on)});
  $('#next').textContent=current()>=secs.length-1?'↑':'↓';
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const step=d=>secs[(current()+d+secs.length)%secs.length].scrollIntoView();
$('#next').onclick=()=>step(1);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
if('IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target);if(e.target.id==='concept')countUp()}}),{threshold:.15});
  secs.slice(1).forEach(s=>io.observe(s));
}
function countUp(){
  if(calm)return;const t0=performance.now();
  const f=t=>{const k=Math.min(1,(t-t0)/1400);$('#year').textContent=Math.round(1900+89*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};
  requestAnimationFrame(f);
}

/* balloons */
const balloons=[['❤️','Կյանք','#f08a7a','Դու ունես ապրելու և առողջ մեծանալու իրավունք։'],['📚','Կրթություն','#6fc7bc','Դու ունես սովորելու իրավունք։'],['🏡','Ընտանիք','#ffc547','Դու ունես ընտանիքում ապրելու և սիրված լինելու իրավունք։'],['🛡️','Ապահովություն','#8fb4ff','Ոչ ոք իրավունք չունի քեզ վիրավորելու կամ վնասելու։'],['💬','Խոսք','#f4a3c4','Քո կարծիքը կարևոր է և պետք է լսվի։'],['⚽','Խաղ','#a8d672','Դու ունես խաղալու և հանգստանալու իրավունք։']];
let left=0;
function fill(){
  left=balloons.length;
  $('#balloons').replaceChildren(...balloons.map(([ico,name,c,text],i)=>{
    const b=document.createElement('button');b.className='balloon';b.style.cssText=`--i:${i};--c:${c}`;
    b.innerHTML=`<i>${ico}</i>`;b.setAttribute('aria-label',name);
    b.onclick=()=>{if(b.classList.contains('popped'))return;boom(b,40);b.classList.add('popped');left--;
      $('#say').textContent=`${ico} ${name}․ ${text}`+(left?'':' Դու բացահայտեցիր բոլորը 🎉');replay($('#say'),'go')};
    return b;
  }));
}
fill();
$('#again').onclick=()=>{fill();$('#say').textContent='Յուրաքանչյուր երեխա կարևոր է 💛'};

/* flip cards */
const rights=[['❤️','Կյանք և առողջություն','#c9432c','Ապրել, ստանալ բժշկական օգնություն և մեծանալ առողջ միջավայրում։'],['📚','Կրթություն','#14706a','Սովորել և զարգացնել իր գիտելիքներն ու կարողությունները։ Կրթությունը հասանելի է բոլորին։'],['🏡','Ընտանիք','#ffc547','Ապրել ընտանիքում, ստանալ ծնողների սերն ու հոգատարությունը։','#1f2a56'],['🛡️','Պաշտպանություն','#3b4a8c','Պաշտպանված լինել բռնությունից, անտեսումից, շահագործումից և նվաստացումից։'],['💬','Ազատ խոսք','#a8386a','Ասել իր կարծիքը և մասնակցել իրեն վերաբերող հարցերի քննարկմանը՝ ըստ տարիքի և հասունության։'],['⚽','Հանգիստ և ժամանց','#8a5a00','Խաղալ, հանգստանալ և զբաղվել մշակութային ու ստեղծագործական գործունեությամբ։'],['⚖️','Հավասարություն','#5b3fa0','Հավասար իրավունքներ՝ անկախ արտաքին տեսքից, ազգությունից, լեզվից, առողջական վիճակից կամ ընտանիքի դրությունից։']];
rights.forEach(([ico,name,c,text,tc])=>{
  const b=document.createElement('button');b.className='flip';b.style.cssText=`--c:${c}`+(tc?`;--t:${tc}`:'');b.setAttribute('aria-expanded','false');
  b.innerHTML=`<span><span class="face front"><b>${ico}</b><strong>${name}</strong><small>Շրջի՛ր ↻</small></span><span class="face back"><strong>${ico} ${name}</strong>${text}</span></span>`;
  b.onclick=()=>b.setAttribute('aria-expanded',b.classList.toggle('open'));
  $('#cards').append(b);
});
$('#all').onclick=()=>{
  const cards=$$('.flip'),open=!cards.every(c=>c.classList.contains('open'));
  cards.forEach((c,i)=>setTimeout(()=>{c.classList.toggle('open',open);c.setAttribute('aria-expanded',open)},i*120));
  $('#all').textContent=open?'Փակել բոլորը':'Բացել բոլորը';
};

/* who protects */
$$('#tabs button').forEach(b=>b.onclick=()=>{
  $$('#tabs button').forEach(x=>x.classList.toggle('on',x===b));
  $('#role').textContent=b.dataset.t;replay($('#role'),'go');
});

/* rights or duty */
const items=[['Սովորել դպրոցում','r'],['Հարգել ուսուցիչներին','d'],['Խաղալ և հանգստանալ','r'],['Հարգել ուրիշների իրավունքները','d'],['Արտահայտել սեփական կարծիքը','r'],['Պահպանել հասարակական կարգը','d'],['Պաշտպանված լինել բռնությունից','r']];
let n=0,pts=0,busy=false;
function show(){
  const done=n>=items.length;
  $('#score').textContent=done?`Արդյունք՝ ${pts} / ${items.length}`:`Հարց ${n+1} / ${items.length} · Միավոր՝ ${pts}`;
  $('#item').textContent=done?(pts===items.length?'Գերազանց է 🏆':'Ապրե՛ս 👏 Փորձի՛ր նորից։'):items[n][0];
  replay($('#item'),'go');
  $$('#duties [data-a]').forEach(b=>b.hidden=done);
  if(done){boom($('#item'),120);const r=document.createElement('button');r.className='btn';r.textContent='Խաղալ նորից';r.onclick=()=>{n=pts=0;r.remove();$('#hint').textContent='';show()};$('#hint').replaceChildren(r)}
}
$$('#duties [data-a]').forEach(b=>b.onclick=()=>{
  if(busy)return;busy=true;const ok=b.dataset.a===items[n][1];
  if(ok){pts++;boom(b,30)}else replay($('#item'),'shake');
  $('#hint').textContent=ok?'Ճիշտ է ✔':`Սա ${items[n][1]==='r'?'իրավունք':'պարտականություն'} է։`;
  setTimeout(()=>{n++;busy=false;$('#hint').textContent='';show()},1100);
});
show();

/* quiz */
const quiz=[['Ե՞րբ է ընդունվել «Երեխայի իրավունքների մասին» կոնվենցիան։',['1989 թ.','1996 թ.','2005 թ.'],0],['Ո՞վ է ընդունել կոնվենցիան։',['ՅՈՒՆԻՍԵՖ-ի դպրոցը','ՄԱԿ-ի Գլխավոր ասամբլեան','Հայաստանի կառավարությունը'],1],['Ո՞ր երեխաներն ունեն իրավունքներ։',['Միայն լավ սովորողները','Միայն մեծերը','Բոլոր երեխաները'],2],['Ո՞րն է երեխայի պարտականությունը։',['Հարգել ուրիշների իրավունքները','Խաղալ','Ունենալ ընտանիք'],0],['Կարո՞ղ են պարտականությունները վերացնել իրավունքները։',['Այո','Ոչ','Միայն դպրոցում'],1]];
let qi=0,qs=0;
function ask(){
  const box=$('#q');
  if(qi>=quiz.length){
    box.innerHTML=`<div id="item">${qs===quiz.length?'🏆 10-ի արժանի արդյունք՝':'👏 Քո արդյունքը՝'} ${qs} / ${quiz.length}</div><button class="btn">Անցնել նորից</button>`;
    box.querySelector('button').onclick=()=>{qi=qs=0;ask()};boom(box,160);return;
  }
  const [q,opts,right]=quiz[qi];
  box.innerHTML=`<p>Հարց ${qi+1} / ${quiz.length}</p><h3>${q}</h3><div class="opts"></div>`;
  const list=box.querySelector('.opts');
  opts.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o;list.append(b);
    b.onclick=()=>{[...list.children].forEach(x=>x.disabled=true);list.children[right].classList.add('right');
      if(i===right){qs++;boom(b,50)}else b.classList.add('wrong');
      const nx=document.createElement('button');nx.className='btn';nx.textContent=qi===quiz.length-1?'Տեսնել արդյունքը':'Հաջորդ հարցը →';nx.onclick=()=>{qi++;ask()};box.append(nx)}});
}
ask();
$('#thanks').onclick=()=>{for(let i=0;i<5;i++)setTimeout(()=>confetti(innerWidth*(.15+.175*i),innerHeight*.75,70),i*150)};
