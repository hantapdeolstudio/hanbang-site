const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],clamp=x=>Math.min(1,Math.max(0,x)),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const hero=one('.visual'),story=one('#story'),slides=all('.stage article'),dots=all('.dots button');
hero.replaceChildren();hero.innerHTML=device('compress','사진 용량 설정')+device('home','한방처리 홈')+device('pdf','PDF 만들기');
const phones=all('.visual .frame');
function draw(){
 const v=one('.pin').offsetHeight,box=story.getBoundingClientRect(),p=reduce.matches?0:clamp(1-box.top/innerHeight);
 phones.forEach((f,i)=>{let s=i-1;f.style.transform='translate('+s*(71+27*p)+'%,'+(s?11-11*p:-9*p)+'%) rotate('+s*(8+6*p)+'deg) scale('+(s?.91:1)+')'});
 const t=clamp(-box.top/Math.max(1,box.height-v))*2.32-.16;
 slides.forEach((a,i)=>{
  const x=reduce.matches?0:Math.min(1,Math.max(-1,i-t)),dist=Math.abs(x),visible=reduce.matches?1:clamp((.55-dist)*3);
  a.style.opacity=visible;dots[i].setAttribute('aria-current',String(i===Math.round(t)));
  a.firstElementChild.style.transform='translateY('+x*108+'px)';
  const show=a.lastElementChild;
  show.querySelector('.frame').style.transform='translateY('+x*23+'%) rotate('+(-8*x)+'deg) scale('+(1-dist*.13)+')';
  show.querySelector('strong').style.transform='translateY('+x*210+'px)';
  show.querySelector('i').style.transform='translateY('+(-x*38)+'%)';
 });
 if(!reduce.matches)slides[0].style.opacity=Math.min(+slides[0].style.opacity,clamp((1-box.top/v)*1.6));
 for(const el of all('.title,#faq h2')){let r=reduce.matches?1:clamp((innerHeight-el.getBoundingClientRect().top+20)/(innerHeight*.28));el.style.opacity=r;el.style.transform='translateY('+(1-r)*18+'px)'}
}
let scheduled=false;function repaint(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;draw()})}}
addEventListener('scroll',repaint,{passive:true});addEventListener('resize',repaint);addEventListener('load',draw);reduce.addEventListener('change',draw);document.fonts.ready.then(draw);
dots.forEach((b,i)=>b.onclick=()=>scrollTo({top:scrollY+story.getBoundingClientRect().top+(story.offsetHeight-one('.pin').offsetHeight)*(i+.16)/2.32,behavior:'smooth'}));
const tools=[
 ['compress','용량 줄이기','300KB 안에 쏙.','#e3eeff','#185aea'],
 ['guide','안내문 읽기','사진에서 조건 찾기.','#d9f5ec','#037763'],
 ['pdf','PDF 만들기','여러 장을 하나로.','#ffebec','#c43a51'],
 ['size','크기 변경','필요한 픽셀만큼.','#e4f7f5','#008779','420 ×<br>540'],
 ['zip','ZIP 묶기','한 번에 담아 공유.','#ede8ff','#6345ce','ZIP'],
 ['rename','이름 변경','알아보기 쉬운 이름으로.','#fff0de','#b65400','JPG'],
 ['gps','위치정보 제거','위치 없이 공유하기.','#e0f1ff','#0567b5','GPS']];
const rail=one('.rail'),[prev,next]=all('.arrows button');
rail.innerHTML=tools.map(([id,title,sub,bg,ink,symbol])=>'<button class="card" data-open="'+id+'" style="--wash:'+bg+';--accent:'+ink+'"><b>'+title+'</b><em>체험하기 ↗</em>'+(symbol?'<span class="symbol">'+symbol+'</span>':device(id))+'</button>').join('');
function bounds(){prev.disabled=rail.scrollLeft<1;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2}
const step=()=>rail.children[1].offsetLeft-rail.children[0].offsetLeft;
function move(dir){rail.scrollBy({left:dir*step(),behavior:reduce.matches?'instant':'smooth'})}
prev.onclick=()=>move(-1);next.onclick=()=>move(1);rail.onscroll=bounds;addEventListener('resize',bounds);bounds();
rail.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();const j=all('.card').indexOf(document.activeElement),dir=e.key==='ArrowLeft'?-1:1;if(j<0)move(dir);else rail.children[Math.max(0,Math.min(tools.length-1,j+dir))].focus()}};
let drag=null,block=false;
rail.onpointerdown=e=>{block=false;if(e.pointerType==='mouse'&&e.button===0)drag={x:e.clientX,left:rail.scrollLeft,id:e.pointerId}};
rail.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;const diff=drag.x-e.clientX;if(!block&&Math.abs(diff)>6){block=true;rail.setPointerCapture(e.pointerId);rail.classList.add('dragging')}if(block)rail.scrollLeft=drag.left+diff};
function release(){if(!drag)return;const x=rail.scrollLeft,dx=x-drag.left;drag=null;rail.classList.remove('dragging');if(block)rail.scrollTo({left:Math.round((x+Math.sign(dx)*Math.min(Math.abs(dx),step()*.3))/step())*step(),behavior:reduce.matches?'instant':'smooth'})}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);window.addEventListener('blur',release);
rail.addEventListener('click',e=>{if(block&&e.detail){e.stopPropagation();e.preventDefault()}},true);
hero.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();hero.click()}};
draw();
