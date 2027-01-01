const modal=one('#sim'),panel=one('#screen');
let current='home',pages=[],selected='',sample;
const action=(id,label,cls='')=>'<button data-action="'+id+'" class="'+cls+'">'+label+'</button>';
const title=id=>tools.find(t=>t[0]===id)[1];
function picture(){
 if(sample)return sample;
 const c=document.createElement('canvas');c.width=1600;c.height=1050;const g=c.getContext('2d'),grad=g.createLinearGradient(0,0,0,1050);
 grad.addColorStop(0,'#66abff');grad.addColorStop(.62,'#fff2cf');grad.addColorStop(1,'#509cf0');g.fillStyle=grad;g.fillRect(0,0,1600,1050);
 g.fillStyle='#fff9dc';g.beginPath();g.arc(1090,435,150,0,Math.PI*2);g.fill();
 for(let i=0;i<4;i++){g.fillStyle=['#9db6e4','#708ece','#3b67a7','#153e77'][i];g.beginPath();g.moveTo(0,1050);for(let x=0;x<=1600;x++)g.lineTo(x,535+113*i+92*Math.sin(x/332+i*4)+35*Math.sin(x/96+i));g.lineTo(1600,1050);g.fill()}
 const data=g.getImageData(0,0,1600,1050);let seed=42;
 for(let j=0;j<data.data.length;j+=4){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let n=(seed/4294967296-.5)*35;for(let k=0;k<3;k++)data.data[j+k]+=n}g.putImageData(data,0,0);sample=c;return c
}
function photo(){return '<img class="preview" alt="예시 풍경 이미지" src="'+picture().toDataURL('image/jpeg',.92)+'">'}
function demoTop(id){return '<div class="topline">'+action('home','‹ 홈')+title(id)+'</div>'}
function paint(s){panel.innerHTML=s;panel.scrollTop=0;panel.setAttribute('tabindex','-1');panel.focus({preventScroll:true})}
function options(list){return '<div class="options">'+list.map(x=>'<button data-action="choice" aria-pressed="'+(x===selected)+'">'+x+'</button>').join('')+'</div>'}
function reorder(){
 one('#order').innerHTML=pages.map((s,i)=>'<div class="row"><span>'+(i+1)+'. '+s+'</span><button data-action="up" data-i="'+i+'" aria-label="'+s+' 위로" '+(!i?'disabled':'')+'>↑</button><button data-action="down" data-i="'+i+'" aria-label="'+s+' 아래로" '+(i===pages.length-1?'disabled':'')+'>↓</button></div>').join('')
}
function openPage(id){
 current=id;
 if(id==='home'){
  const keys=['compress','size','pdf','rename','zip','gps'];
  paint('<div class="topline"><img src="assets/logo.svg" alt="">한방처리</div><button data-action="guide" class="introcard" aria-label="제출완료 시작"></button><h4>자주 쓰는 도구</h4><div class="grid">'+keys.map((k,i)=>action(k,'<i style="--pos:'+[-38,-138,-238][i%3]+'px '+(i<3?-334:-429)+'px"></i>'+title(k))).join('')+'</div><h4>제출 준비</h4>'+action('guide','안내문에서 조건 읽기　›','full'));return
 }
 let s=demoTop(id),cta='결과 미리보기';
 if(id==='compress'||id==='size'){selected=id==='compress'?'300 KB':'800 px';s+='<div class="sample">'+photo()+'풍경.jpg · 1600 × 1050 px</div><h4>'+(id==='compress'?'사진 한 장당 최대 용량':'가로 길이 · 비율 유지')+'</h4>'+options(id==='compress'?['100 KB','300 KB','500 KB']:['420 px','800 px','1200 px']);cta='사진 변환하기'}
 if(id==='guide'){s+='<div class="sample"><h3>증명사진 제출 안내</h3>JPG 파일로 제출해 주세요.<br>용량은 300 KB 이하<br>가로 420 × 세로 540 px</div><p>예시 안내문을 읽고 조건을 확인해 보세요.</p>';cta='예시 안내문 읽기'}
 if(id==='pdf'||id==='zip'){pages=['신청서.jpg','증명사진.jpg','확인서.jpg'];s+='<h4>예시 파일 3개</h4><p>화살표로 순서를 바꿔 보세요.</p><div id="order"></div>';cta=id==='pdf'?'PDF 미리보기':'ZIP 구성 확인'}
 if(id==='rename')s+='<div class="sample">'+photo()+'IMG_0420.jpg</div><label>새 파일 이름<input id="filename" maxlength="36" value="제출용_사진"></label>';
 if(id==='gps')s+='<div class="sample">'+photo()+'예시 위치정보 · 서울</div>';if(id==='gps')cta='위치정보 제거 예시';
 paint(s+action('result',cta,'primary'));if(one('#order'))reorder()
}
function finish(){
 let s='',detail='';
 if(current==='guide'){paint(demoTop(current)+'<h4>읽은 조건을 확인하세요</h4><div class="sample">JPG · 최대 용량 (KB)<input aria-label="최대 KB" type="number" value="300" min="1" max="100000"><label>가로 (px)<input type="number" value="420" min="1" max="6000"></label><label>세로 (px)<input type="number" value="540" min="1" max="6000"></label></div>'+action('apply','조건 확인','primary'));return}
 if(current==='pdf'||current==='zip'){s='제출자료.'+current;detail=(current==='pdf'?'3페이지':'파일 3개')+'<br>'+pages.map((v,i)=>(i+1)+'. '+v).join('<br>')}
 if(current==='rename'){const n=one('#filename');if(!n.value.trim()){n.focus();return}s=n.value.trim().replace(/[<>:"/\\|?*]/g,'_')+'.jpg';detail='파일 이름 변경 예시'}
 if(current==='gps'){s='위치정보 없음';detail='위치 태그를 지운 예시입니다.'}
 if(current==='compress'||current==='size'){
  const c=document.createElement('canvas'),n=parseInt(selected);c.width=current==='size'?n:1600;c.height=Math.round(c.width*1050/1600);c.getContext('2d').drawImage(picture(),0,0,c.width,c.height);
  let url,bytes,q=.96;do{url=c.toDataURL('image/jpeg',q);bytes=atob(url.split(',')[1]).length;q-=.04}while(current==='compress'&&bytes>n*1000&&q>.01);
  s=current==='compress'?Math.ceil(bytes/1000)+' KB':c.width+' × '+c.height+' px';detail='<img class="preview" alt="변환된 예시 사진" src="'+url+'">'+(current==='compress'?'선택한 상한 '+selected:'원본 비율 유지')+' · 브라우저 변환 예시'
 }
 result(s,detail)
}
function result(s,detail){paint(demoTop(current)+'<div class="success">✓</div><div class="sample"><h3>결과 미리보기</h3><span class="result"></span><p>'+detail+'</p></div>'+action(current,'다시 해보기','primary')+action('home','다른 도구 체험','full'));one('.result').textContent=s}
panel.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;const k=b.dataset.action;
 if(k==='choice'){selected=b.textContent;all('#sim .options button').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
 if(k==='up'||k==='down'){const i=+b.dataset.i,j=i+(k==='up'?-1:1);[pages[i],pages[j]]=[pages[j],pages[i]];reorder();return}
 if(k==='apply'){const inputs=all('#sim input');for(const el of inputs){el.required=true;if(!el.reportValidity())return}const [n,w,h]=inputs.map(el=>el.valueAsNumber);result('JPG · '+n+' KB 이하',w+' × '+h+' px · 제출 조건 예시');return}
 if(k==='result')finish();else openPage(k)
};
all('[data-open]').forEach(b=>b.onclick=e=>{let id=b.dataset.open;if(b===hero){const j=phones.indexOf(e.target.closest('.frame'));if(j===0)id='compress';if(j===2)id='pdf'}modal.showModal();openPage(id)});
one('#end').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()};modal.onclose=()=>{panel.replaceChildren()};
