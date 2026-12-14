
const $=id=>document.getElementById(id),modal=$('modal'), selected=new Set();
let pages=1,draft={};
const items=[
['인터뷰 촬영','50,000원','대본 준비부터 프롬프터를 보며 진행하는 촬영과 기본 편집까지. 촬영 1시간 기준이며 출장비는 별도입니다.','대표 인터뷰 · 가슴 위 구도','제품을 사용하는 고객의 고민, 해결 방법, 실제 변화 순으로 대본을 씁니다.|카메라는 눈높이에 놓고, 창문은 얼굴 옆 45도 방향에 둡니다.|한 문장씩 렌즈를 바라보며 읽으세요. 첫 10초를 재생해 목소리와 주변 소음을 확인하세요.','“납기 문의가 들어올 때마다 세 곳에 전화를 걸었어요. 지금은 한 화면에서 진행 상황을 확인합니다.”'],
['현장·스케치 촬영','협의 후 견적','사무실, 생산 현장, 행사 분위기를 담습니다. 장소와 촬영 시간에 맞춰 견적을 안내해 드려요.','현장 소개 · 공간에서 디테일로','공간 전체가 보이는 넓은 화면으로 시작합니다.|사람이 일하는 모습을 허리 위로 담고, 손과 제품을 가까이에서 찍습니다.|각 장면은 카메라를 고정해 8초 이상 촬영하고 앞뒤로 여유를 두세요.','공장 전경 3초 → 작업자 옆모습 4초 → 제품 표면 3초. 인터뷰에서 제품을 설명할 때 이 장면을 덧씌웁니다.'],
['AI 영상 생성','협의 후 견적','촬영하기 어려운 장면을 이미지나 설명으로 만듭니다. 필요한 장면 수와 길이를 알려주세요.','제품 소개 · 빛과 카메라 움직임','제품 사진과 영상에 담을 특징 한 가지를 고릅니다.|시작 화면, 움직임, 조명, 길이를 한 문장으로 적습니다.|실제 제품과 형태와 색상이 일치하는지 확인하고 로고와 글자는 편집 단계에서 넣습니다.','예시 프롬프트　짙은 남색 배경에 놓인 은색 제품. 카메라가 5초 동안 천천히 다가가며 부드러운 빛이 가장자리를 따라 흐른다. 제품 형태는 고정한다.'],
['모션그래픽','IR 덱 1장당 협의','IR 자료의 그래프와 핵심 수치를 움직이는 화면으로 만듭니다. 장수와 작업 범위에 따라 단가를 정합니다.','성과 소개 · 분기별 예시 수치','한 장에 전달할 핵심 메시지를 한 문장으로 줄입니다.|배경, 그래프, 숫자를 각각 분리한 뒤 순서대로 나타나게 합니다.|마지막 수치를 2초 이상 유지하고 원본의 단위와 기간을 확인합니다.','예시 데이터　분기별 막대를 차례로 표시하고 마지막 수치인 40대를 강조합니다.']
];
function art(i){return pic([2,9,14,21][i])}
const routes=['interview','field','ai','motion'], headlines=['대본부터 촬영까지, 인터뷰 한 번에.','현장의 분위기를 영상에 담아드립니다.','찍기 어려운 장면, AI로 보여주세요.','IR 자료 한 장을 움직이는 설명으로.'], upgrades=['촬영 1시간 연장','추가 장소 촬영','같은 장면의 다른 버전 제작','그래프 세부 애니메이션 추가'], why=[
['','말하는 장면 사이에 작업 현장을 넣어 설명을 보여주세요.','아직 촬영할 수 없는 미래 제품을 시각화하세요.','대표가 말한 성과를 움직이는 숫자로 강조하세요.'],
['대표의 목소리로 현장에 담긴 이야기를 들려주세요.','','현장에서 찍지 못한 공정의 원리를 연출하세요.','현장 화면 위에 생산량과 성과를 표시하세요.'],
['대표가 직접 제품을 기획한 이유를 들려주세요.','실제 제품 사용 장면을 더해 현실감을 높이세요.','','AI 장면에 기능 이름과 수치를 정확히 표시하세요.'],
['자료에 담기지 않은 대표의 비전을 들려주세요.','그래프의 성장 수치를 실제 현장 모습과 연결하세요.','신사업의 미래 모습을 짧은 장면으로 표현하세요.','']];
let current=-1;const extra=new Set();
const faq='<div class="bonus" id="integration"><div class="flex"><h3>전체 통합 편집</h3><b>무료</b></div><p>어떤 서비스를 맡기든 직접 준비한 영상과 제작한 장면을 한 편의 홍보영상으로 연결해 드립니다.</p></div><div class="faq"><h3>신청 전에 확인하세요</h3><details><summary>한 가지만 신청해도 되나요?</summary><p>네. 한 가지만 선택해도 통합 편집은 무료입니다. 나머지는 직접 준비하거나 필요한 작업만 추가하세요.</p></details><details><summary>인터뷰 5만 원에 출장비도 포함되나요?</summary><p>촬영 1시간 기준 대본 준비, 프롬프터 촬영, 기본 편집 비용입니다. 출장비는 촬영 지역과 일정에 따라 별도로 안내합니다.</p></details><details><summary>언제 결제하나요?</summary><p>요청 내용을 이메일로 보내주시면 지역·일정·제작 범위를 확인해 최종 견적을 안내합니다. 견적과 일정에 동의한 뒤 결제하며, 이 페이지에서 바로 결제되지는 않습니다.</p></details></div>';
function qty(){return '<div class="qty">IR 덱 <button aria-label="한 장 빼기" onclick="change(-1)" '+(pages===1?'disabled':'')+'>−</button>'+pages+'장<button aria-label="한 장 추가" onclick="change(1)">＋</button></div>'}
function change(n){pages=Math.min(100,Math.max(1,pages+n));draw()}
function add(i){if(selected.has(i)){selected.delete(i);extra.delete(i)}else selected.add(i);draw()}
function upgrade(i){if(extra.has(i))extra.delete(i);else{selected.add(i);extra.add(i)}draw()}
function acts(i){return '<div class="actions"><button class="add" aria-pressed="'+selected.has(i)+'" onclick="add('+i+')">'+(selected.has(i)?'✓ 선택됨 · 빼기':current===i?'제작 맡기기':'＋ 제작 추가')+'</button><button onclick="guide('+i+')">'+(i===2?'장면 예시 보기':'직접 하기 가이드')+'</button></div>'}
function opts(i){return '<div class="opts">'+(i===3?qty():'')+'<button class="upgrade" aria-pressed="'+extra.has(i)+'" onclick="upgrade('+i+')">'+(extra.has(i)?'✓ ':'＋ ')+upgrades[i]+' · 별도 견적</button></div>'}
function draw(){
 const cartWasOpen=$('cart').classList.contains('show');
 const i=current,a=items[i],one=i>=0;
 document.title=(one?a[0]:'기업 홍보영상')+' | 플러그인';
 document.querySelector('#shop .hero').innerHTML=one?'<div class="feature"><div><div class="kicker">기업 홍보영상　/　'+a[0]+'</div><h1>'+headlines[i]+'</h1><p>'+a[2]+'</p><h2>'+a[1]+(i===0?' <small>1시간 · 출장비 별도</small>':'')+'</h2><div class="actions"><button class="primary" onclick="direct('+i+')">'+(selected.has(i)?'선택 내역 확인하기':a[0]+' 신청하기')+'</button><button onclick="guide('+i+')">'+(i===2?'장면 예시 보기':'직접 하기 가이드')+'</button></div>'+opts(i)+'</div><div>'+art(i)+'<small>구성 예시 · '+a[3]+'</small></div></div>':'<div class="service-intro"><div><h1>직접 찍고,<br>필요한 부분만 맡기세요.</h1><p>인터뷰·현장 촬영부터 AI 영상, 모션그래픽까지.<br>어떤 서비스를 맡겨도 <b>통합 편집은 무료</b>입니다.</p><div class="hero-actions"><a class="primary email-action" href="#services">제작 서비스 선택하기</a><a class="secondary-action" href="#studio">샷 도감으로 구성해 보기</a></div></div><div class="service-process" aria-label="영상 제작 과정"><a href="#studio"><img src="/character/jemissi-thinking-v1.png" width="92" height="92" alt="장면을 구상하는 제미씨"><strong>장면 고르기</strong><span>샷 도감으로 구상</span></a><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></svg><a href="#services"><img src="/character/jemissi-pen-v2.png" width="80" height="110" alt="제작을 준비하는 제미씨"><strong>필요한 제작 맡기기</strong><span>촬영·AI·모션그래픽</span></a><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></svg><div><img src="/character/jemissi-face-v1.png" width="80" height="80" alt=""><strong>한 편으로 완성</strong><span>통합 편집 무료</span></div></div></div>';
 $('list').innerHTML=(one?'<div class="bonus"><h3>한 가지만 맡겨도 통합 편집은 무료</h3><p>직접 찍은 영상도 함께 보내주세요. 제작한 장면과 연결해 한 편으로 완성합니다.</p></div><h2 style="margin:26px 0 14px">함께 만들면 좋은 장면</h2>':'')+items.map((x,j)=>j===i?'':'<div class="card '+(selected.has(j)?'active':'')+'">'+art(j)+'<div class="info"><div><div class="flex"><h2><a href="#'+routes[j]+'">'+x[0]+' ›</a></h2><strong>'+x[1]+'</strong></div><p>'+(one?why[i][j]+(j===0?' 1시간 기준, 출장비 별도.':''):x[2])+'</p></div>'+acts(j)+(selected.has(j)?opts(j):'')+'</div></div>').join('')+'<p class="image-note">이미지는 AI로 만든 구성 예시입니다. 실제 고객·납품 영상이 아닙니다.</p>'+(one?faq.slice(faq.indexOf('<div class="faq">')):faq);
 const cost=selected.has(0)?'50,000원':'견적 협의',count=selected.size,txt=count?'견적 요청하기':'서비스를 선택하세요';
 $('cart').innerHTML='<div class="flex"><h2>내 영상 구성 '+count+'</h2><button class="link" onclick="resetAll()">초기화</button><button class="mobile close" aria-label="닫기" onclick="closeCart()">×</button></div>'+(count?summary(true):'<p class="empty">원하는 작업을 선택하면<br>여기에 한 번에 모여요.</p>')+'<div class="entry free">전체 통합 편집 <span>무료</span></div><div class="total"><div class="flex">기본 제작비<b>'+(count?cost:'—')+'</b></div><p>'+fees()+'</p></div><button class="primary" '+(!count?'disabled':'')+' onclick="checkout()">'+txt+'</button><p class="note">최종 견적·일정 확인 후 진행</p>';
 $('bar').innerHTML='<div><small>선택 '+count+'개'+(selected.has(0)?' · 출장비 별도':'')+'</small><b>'+(count?cost+(selected.has(0)?'부터':''):'통합 편집 무료')+'</b></div><button class="primary" onclick="'+(!count&&one?'direct('+i+')':'openCart()')+'" '+(!count&&!one?'disabled':'')+'>'+(!count&&one?a[0]+' 신청':'선택 내역 보기')+'</button>';
 document.querySelectorAll('.service-nav a').forEach(x=>{const active=x.hash===location.hash||!one&&x.hash==='#all';x.classList.toggle('on',active);if(active)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');});if(cartWasOpen)$('cart').querySelector('.close')?.focus();
}
function fees(){return selected.size?[(selected.has(0)?'지역·일정별 출장비 별도':''),(selected.size>Number(selected.has(0))||extra.size?'협의 항목은 견적 후 합산':'')].filter(Boolean).join(' · '):'협의 항목은 별도로 안내합니다.'}
function summary(edit){return [...selected].map(i=>'<div class="entry"><span>'+items[i][0]+(i===3?' '+pages+'장':'')+'</span><b>'+(i===0?'50,000원':'협의')+(edit?'<button aria-label="'+items[i][0]+' 삭제" onclick="add('+i+')">×</button>':'')+'</b></div>'+(extra.has(i)?'<div class="muted">↳ '+upgrades[i]+' · 협의</div>':'')).join('')}
let cartFocus=null;
function openCart(){const cart=$('cart');if(!matchMedia('(max-width:820px)').matches){cart.scrollIntoView({block:'center'});return}cartFocus=document.activeElement;cart.classList.add('show');cart.setAttribute('role','dialog');cart.setAttribute('aria-modal','true');$('cartBackdrop').hidden=false;document.body.classList.add('cart-open');for(const el of document.querySelectorAll('header,nav,#studio,#list,.bar,.site-footer'))el.inert=true;cart.scrollTop=0;cart.querySelector('.close')?.focus()}
function closeCart(){const cart=$('cart');const wasOpen=cart.classList.contains('show');cart.classList.remove('show');cart.removeAttribute('role');cart.removeAttribute('aria-modal');$('cartBackdrop').hidden=true;document.body.classList.remove('cart-open');for(const el of document.querySelectorAll('[inert]'))el.inert=false;if(wasOpen&&cartFocus?.isConnected)cartFocus.focus()}
$('cartBackdrop').addEventListener('click',closeCart);
document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!$('cart').classList.contains('show'))return;const els=[...$('cart').querySelectorAll('button:not([disabled]),a[href]')].filter(el=>el.getClientRects().length),first=els[0],last=els.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
matchMedia('(max-width:820px)').addEventListener('change',closeCart);
function resetAll(){selected.clear();extra.clear();draft={};pages=1;closeCart();draw()}
function direct(i){selected.add(i);draw();checkout()}
function show(title,body){modal.innerHTML='<div class="flex"><h2 id="title">'+title+'</h2><button class="close" aria-label="닫기" onclick="modal.close()">×</button></div>'+body;if(!modal.open)modal.showModal();modal.scrollTop=0}
function guide(i){const a=items[i];show(a[0]+' 가이드',art(i)+'<small>예시 구도 · '+a[3]+'</small><ol>'+a[4].split('|').map(x=>'<li>'+x+'</li>').join('')+'</ol><div class="panel">'+a[5]+'</div><button style="margin-bottom:10px" onclick="modal.close();gallery('+i+');location.hash=\'studio\'">이 작업의 샷 예시와 스토리보드 보기 →</button><button class="primary" onclick="selected.add('+i+');draw();modal.close();if(current==='+i+')checkout()">'+(selected.has(i)?'선택 유지하기':'제작 맡기기 · '+a[1])+'</button><button class="link" onclick="modal.close()">직접 준비할게요</button>')}
function related(){
 const left=items.map((x,i)=>selected.has(i)?'':'<button type="button" class="add" onclick="selected.add('+i+');checkout()">＋ '+x[0]+' · '+(i===0?'5만 원 + 출장비':'협의')+'</button>').join('');
 return (left?'<details><summary>함께 맡길 작업 추가하기</summary><div class="actions">'+left+'</div></details>':'')+'<button class="link" onclick="modal.close();document.querySelector(\'main\').scrollIntoView()">선택 내역 수정하기</button>'
}
function checkout(){
 closeCart();if(!selected.size){notify('먼저 필요한 서비스를 선택해 주세요.');return}const film=selected.has(0)||selected.has(1);
 show('제작 요청서','<div class="panel">'+summary(false)+'<p class="free">통합 편집 무료</p><p>'+fees()+'</p></div>'+related()+'<form id="request"><p class="muted">작성한 내용은 이메일로 전달합니다. 이 페이지에서 자동 전송하거나 결제하지 않습니다.</p>'+(film?'<label>촬영 지역<input name="area" maxlength="150" required placeholder="예: 경기 하남시"></label>':'')+'<label>'+(film?'촬영 희망일':'납품 희망일')+'<input name="day" maxlength="150" required placeholder="예: 다음 달 초 또는 협의"></label><label>회신 받을 이메일 또는 연락처<input name="contact" maxlength="200" required placeholder="답변받을 이메일 또는 전화번호" autocomplete="email"></label><label>요청 사항 (선택)<textarea name="note" maxlength="30000" rows="5" placeholder="영상 길이, 장면 수, 보유 자료 등"></textarea></label><button class="primary">요청 내용 확인하기</button></form>');
 const f=$('request');for(const el of f.elements)if(el.name)el.value=draft[el.name]||'';
 f.oninput=()=>draft=Object.fromEntries(new FormData(f));
 f.onsubmit=e=>{e.preventDefault();draft=Object.fromEntries(new FormData(f));requestPreview()}
}
function requestText(){
 const film=selected.has(0)||selected.has(1);
 return ['[플러그인 영상 제작 문의]','',...([...selected].map(i=>'- '+items[i][0]+(i===3?' / IR 덱 '+pages+'장':'')+' / '+items[i][1]+(extra.has(i)?' / 추가 요청: '+upgrades[i]:''))),'','통합 편집: 무료',fees(),'최종 견적과 일정은 상담 후 확정','',film?'촬영 지역: '+(draft.area||''):'',(film?'촬영 희망일: ':'납품 희망일: ')+(draft.day||''),'회신 연락처: '+(draft.contact||''),'','요청 사항',draft.note||'없음'].filter(x=>x!==undefined).join('\n');
}
function requestPreview(){
 const text=requestText();
 show('요청 내용을 확인해 주세요','<div class="panel"><p id="requestSummary" style="white-space:pre-wrap;overflow-wrap:anywhere"></p></div><p>아직 전송되지 않았습니다. 이메일 앱에서 내용을 확인한 뒤 보내주세요. 첨부할 자료나 스토리보드 파일도 함께 보내실 수 있습니다.</p><a id="sendEmail" class="primary email-action">이메일 앱에서 보내기</a><div class="actions request-actions"><button onclick="copyRequest()">요청 내용 복사</button><button onclick="downloadRequest()">요청서 파일 저장</button></div><p class="muted">이메일 앱이 열리지 않으면 요청 내용을 복사해 <a href="mailto:jm_cd@naver.com">jm_cd@naver.com</a>으로 보내주세요.</p><p id="requestStatus" role="status" aria-live="polite"></p><button class="link" onclick="checkout()">내용 수정하기</button>');
 $('requestSummary').textContent=text;
 const body=text.length>6000?'상세 요청서는 첨부 파일로 전달드립니다. 이 페이지에서 요청서 파일을 저장한 뒤 이 이메일에 첨부해 주세요.\n\n'+text.slice(0,1000)+'\n(이하 상세 내용은 요청서 파일 참조)':text;
 $('sendEmail').href='mailto:jm_cd@naver.com?subject='+encodeURIComponent('[영상 제작 문의] '+(project||'기업 홍보영상'))+'&body='+encodeURIComponent(body);
 if(text.length>6000)$('requestStatus').textContent='요청 내용이 길어요. 요청서 파일을 저장해 이메일에 첨부해 주세요.';
}
async function copyRequest(){try{await navigator.clipboard.writeText(requestText());$('requestStatus').textContent='요청 내용을 복사했습니다. 이메일에 붙여넣어 보내주세요.'}catch{$('requestStatus').textContent='복사하지 못했습니다. 요청서 파일 저장을 이용해 주세요.'}}
function downloadRequest(){saveFile(requestText(),'PLUGIN-영상제작-요청서.txt','text/plain;charset=utf-8');$('requestStatus').textContent='요청서 파일을 저장했습니다. 이메일에 첨부해 보내주세요.'}
function saveFile(content,name,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function notify(message){$('notice').textContent=message;clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('notice').textContent='',3500)}
function jumpBoard(){$('side').scrollIntoView({block:'start'});$('side').focus({preventScroll:true})}
function clearBoard(){if(!shots.length)return;backup=shots.slice();shots=[];board();notify('스토리보드를 비웠습니다. 되돌리기로 복구할 수 있어요.')}
let pendingOrder=false;
function route(){
 document.querySelector('.skip').href=location.hash==='#studio'?'#studio':'#shop';if(location.hash==='#services'){closeCart();if(modal.open)modal.close();document.body.classList.remove('studio');current=-1;draw();document.querySelector('#list').scrollIntoView({block:'start'});return}let st=location.hash==='#studio';document.body.classList.toggle('studio',st);if(st){closeCart();if(modal.open)modal.close();document.title='제미씨 샷 도감 | 플러그인';document.querySelectorAll('.service-nav a').forEach(x=>{const active=x.hash==='#studio';x.classList.toggle('on',active);if(active)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');});window.scrollTo(0,0);return}current=routes.indexOf(location.hash.slice(1));closeCart();if(modal.open)modal.close();draw();window.scrollTo(0,0);if(pendingOrder){pendingOrder=false;checkout()}}
window.onhashchange=route;window.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart()});
const refs=`전신 샷|Full Shot · FS|크기|의자와 발끝까지 담고 공간을 넉넉히 남깁니다.|작업실에서 대표가 자리에 앉는다.|여기는 소리를 만드는 작은 작업실입니다.|4
웨이스트 샷|Waist Shot / Medium Shot · MS|크기|허리 위부터 담아 손짓과 표정을 함께 보여줍니다.|대표가 양손으로 스피커의 폭을 설명한다.|책상 위에 이만큼의 공간만 있으면 돼요.|5
바스트 샷|Bust Shot / Medium Close-Up · MCU|크기|가슴 위부터 담고 카메라 옆 질문자 쪽에 여백을 둡니다.|대표가 첫 제품을 만든 이유를 설명한다.|작은 책상에서도 좋은 소리를 듣고 싶었어요.|6
클로즈업|Close-Up · CU|크기|얼굴로 화면을 채웁니다. 감정이 바뀌는 한 문장에 사용하세요.|대표의 표정이 풀리는 순간을 기다린다.|처음 소리가 났을 때가 아직도 기억나요.|4
정면 인터뷰|Direct to Camera|시선|렌즈 높이를 눈에 맞추고 프롬프터 글은 렌즈 가까이에 둡니다.|대표가 시청자에게 직접 체험을 제안한다.|여러분의 책상에서도 한번 들어보세요.|4
측면 샷|Profile Shot|각도|옆모습을 담고 바라보는 방향을 비웁니다.|두 번째 카메라로 듣는 표정을 잡는다.|음악으로 넘어가며 인터뷰 음성을 남긴다.|3
오버 더 숄더|Over-the-Shoulder · OTS|구도|질문자의 어깨를 전경에 작게 걸고 상대에게 초점을 맞춥니다.|질문자의 어깨 너머로 답변하는 대표를 잡는다.|가장 오래 고민한 부분은 무엇이었나요?|4
투 샷|Two Shot|인원|두 사람의 위치와 눈높이를 함께 보여줍니다.|질문자와 대표가 서로 인사한다.|반갑습니다. 오늘은 어떤 제품인가요?|4
장소 소개 샷|Establishing Shot|역할|장소와 시간을 알려주는 외경을 먼저 확보합니다.|아침 햇살이 드는 연구소 전경.|거리 소리 위로 음악이 시작된다.|3
와이드 샷|Wide Shot · WS|크기|공간 전체와 사람이 움직이는 동선을 담습니다.|작업실 양쪽에서 팀이 시제품을 점검한다.|작업실 생활 소음을 낮게 깐다.|4
작업 미디엄 샷|Medium Shot · MS|크기|작업자와 손, 작업물이 함께 들어오게 촬영합니다.|엔지니어가 케이스를 조립한다.|손이 닿는 부분부터 바꿨습니다.|4
인서트 샷|Insert Shot|역할|주요 동작의 세부를 크게 담습니다. 앞 컷과 손의 방향을 맞추세요.|손끝이 금속 다이얼을 한 칸 돌린다.|딸깍 소리를 살린다.|2
탑 샷|Overhead Shot|각도|책상에 수직으로 내려다보고 손 그림자를 확인합니다.|도면 옆에 시제품을 놓고 선을 그린다.|처음에는 종이 위의 선 하나였어요.|4
팔로우 샷|Following Shot / Tracking Shot|이동|걸어가는 사람 뒤를 일정한 간격으로 따라갑니다.|연구원이 복도를 지나 작업실로 향한다.|발걸음 두 번 뒤 음악이 커진다.|3
제품 단독 컷|Packshot|제품 연출|제품 사진을 기준으로 윤곽과 로고를 고정하고 빛만 움직이게 합니다.|짙은 배경에서 은색 스피커 테두리에 빛이 흐른다.|한 손에 들어오는 사운드.|4
분해 연출|Exploded View|구조 시각화|부품 도면을 바탕으로 위아래 분리 순서를 정합니다. 구조는 검수하세요.|상판과 내부 부품이 수직으로 분리된다.|안쪽 구조를 살펴볼까요?|5
제품 접근|Push-In|카메라 이동|제품은 그대로 두고 카메라만 정면으로 천천히 전진합니다.|스피커 전체에서 중앙 그릴까지 다가간다.|저음이 커지며 다음 컷으로 연결된다.|3
재질 디테일|Extreme Close-Up · ECU|크기|제품의 작은 영역을 확대합니다. 실제 재질과 구멍 배열을 대조하세요.|다이얼 표면을 비스듬한 빛이 스친다.|손끝에서 느껴지는 결.|3
인물 하단 자막|Lower Third|정보 자막|이름과 역할을 두 줄로 표시합니다. 인터뷰와 겹치면 별도 시간을 더하지 않습니다.|인터뷰 왼쪽 아래에 이름과 직함이 나타난다.|제미씨 · 제품 기획자|3
기능 지시선|Callout|주석|제품의 한 부위에서 선을 뽑아 짧은 명칭을 붙입니다.|다이얼에 점이 찍히고 설명선이 펼쳐진다.|회전식 다이얼|3
키네틱 타이포그래피|Kinetic Typography|문자 연출|말의 강세에 맞춰 핵심 단어를 차례로 띄웁니다.|작은 책상, 큰 소리 두 문구가 순서대로 나타난다.|작은 책상, 큰 소리.|3
그래프 애니메이션|Animated Bar Chart|IR 시각화|기간과 단위를 표기하고 최종 수치를 읽을 시간을 줍니다.|세 분기의 판매량 막대가 차례로 올라온다.|예시 수치입니다. 실제 IR 자료로 교체하세요.|5
엔드 카드|End Card|마무리|브랜드와 한 가지 행동만 남겨 마지막 화면을 유지합니다.|브랜드명 아래 체험 신청 문구를 띄운다.|지금 청음 체험을 예약하세요.|3`.split('\n').map((s,i)=>{let [name,en,type,tip,v,a,d]=s.split('|');return {i,name,en,type,tip,v,a,d:+d,g:i<8?0:i<14?1:i<18?2:3}})
const cats=['인터뷰','현장·스케치','AI 제품 연출','모션그래픽'],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),key='plugin.jemissi.1';
let shots=[],cat=0,project='기업 홍보영상',playing,backup;
function pic(i){
 let cell=[14,11,2,14,14,14,14][i-16]??i;
 return '<div role="img" aria-label="'+refs[i].name+' 예시" class="pic p'+i+'"><div class="still" style="background-position:'+((cell%4)*100/3)+'% '+(Math.floor(cell/4)*100/3)+'%"></div>'+(['<b>제미씨　<small>제품 기획자</small></b>','<b>● ─── 회전식 다이얼</b>','<b>작은 책상<br>큰 소리.</b>','<b>판매량 (대) · 예시<br>1분기 ▰▰ 20<br>2분기 ▰▰▰ 30<br>3분기 ▰▰▰▰ 40</b>','<b>SONA<br>청음 체험 예약하기 →</b>'][i-18]||'')+'</div>'
}
const newShot=i=>({i,v:refs[i].v,a:refs[i].a,d:refs[i].d,c:'',m:'직접 준비',move:i===13?'뒤따라 이동':i===16?'천천히 전진':i>=18?'그래픽 연출':'고정'});
const time=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
function persist(){try{localStorage.setItem(key,JSON.stringify({project,shots}))}catch(e){$('saveNote').textContent='자동 저장이 제한됩니다. 파일로 저장하세요.'}}
function restore(data){if(!data||typeof data.project!=='string'||data.project.length>120||!Array.isArray(data.shots)||data.shots.length>200||!data.shots.every(x=>Number.isInteger(x.i)&&refs[x.i]&&Number.isInteger(x.d)&&x.d>0&&x.d<=600&&['v','a','c','m','move'].every(k=>typeof x[k]==='string'&&x[k].length<=5000)))throw Error();project=data.project;shots=data.shots;$('project').value=project}
try{restore(JSON.parse(localStorage.getItem(key)))}catch(e){}
function gallery(g){
 cat=g;
 $('tabs').innerHTML=cats.map((x,j)=>'<button class="'+(cat===j?'chosen':'')+'" onclick="gallery('+j+')">'+x+' '+refs.filter(r=>r.g===j).length+'</button>').join('');
 $('intro').textContent=['먼저 인물이 어디까지 보일지 비교하세요. 크기와 시선은 조합할 수 있어요. 예를 들어 바스트 샷에 정면 시선을 더할 수 있습니다.','인터뷰의 말을 화면으로 보여주는 보조 영상(B-roll)입니다. 장소 전체 → 일하는 사람 → 손동작 순으로 확보하세요.','AI는 제작 방식입니다. 아래 용어는 원하는 화면의 크기나 움직임, 제품 표현 방법을 가리킵니다.','촬영한 화면 위에 얹는 자막과 독립된 그래픽 컷을 구분하세요. 겹쳐 쓸 자막은 원래 컷의 자막 칸에 적으세요.'][cat];
 $('tiles').innerHTML=refs.filter(r=>r.g===g).map(r=>'<div class="tile"><button class="view" onclick="editShot('+r.i+')">'+pic(r.i)+'<span><small>'+r.type+'　/　'+r.en+'</small><h3>'+r.name+'</h3>'+r.tip+'</span></button><button class="add" onclick="quick('+r.i+')">＋ '+r.d+'초 담기</button></div>').join('')
}
function quick(i){if(shots.length>=200){notify('한 스토리보드에는 최대 200컷까지 담을 수 있어요.');return}shots.push(newShot(i));board();$('rows').scrollTop=$('rows').scrollHeight;notify(refs[i].name+'을 스토리보드에 담았습니다.')}
function editShot(i,n=-1){
 if(n<0&&shots.length>=200){notify('한 스토리보드에는 최대 200컷까지 담을 수 있어요.');return}
 const r=refs[i],s=n<0?newShot(i):shots[n];
 show(r.name,pic(i)+'<small>'+r.en+' · '+r.type+'</small><p>'+r.tip+'</p><form id="cut"><label>화면 · 누가 어디서 무엇을 하나요?<textarea name="v" maxlength="5000" required>'+esc(s.v)+'</textarea></label><label>대사 · 내레이션 · 현장음<textarea name="a" maxlength="5000">'+esc(s.a)+'</textarea></label><label>화면 자막 · 그래픽<input name="c" maxlength="5000" value="'+esc(s.c)+'" placeholder="예) 제미씨 | 제품 기획자"></label><label>구도 · 카메라 움직임<input name="move" maxlength="5000" value="'+esc(s.move)+'"></label><div class="flex"><label>길이 (초)<input type="number" name="d" required min="1" max="600" value="'+s.d+'"></label><label>진행 방식<select name="m">'+['직접 준비','제작 의뢰','보유 자료'].map(m=>'<option '+(m===s.m?'selected':'')+'>'+m+'</option>').join('')+'</select></label></div><button class="primary">'+(n<0?'스토리보드에 담기':'변경 저장')+'</button></form>');
 $('cut').onsubmit=e=>{e.preventDefault();let x=Object.fromEntries(new FormData(e.target));x.i=i;x.d=+x.d;if(n<0)shots.push(x);else shots[n]=x;modal.close();board();if(n<0)$('rows').scrollTop=$('rows').scrollHeight}
}
function reorder(n,by){backup=shots.slice();let s=shots.splice(n,1)[0];if(by)shots.splice(n+by,0,s);board()}
function example(){backup=shots.slice();shots=[8,2,12,10,11,15,14,22].map(newShot);shots[1].c='제미씨 | 제품 기획자';shots[5].m='제작 의뢰';shots[6].d=3;board()}
function board(){
 let t=0;
 $('rows').innerHTML=shots.map((s,n)=>{let r=refs[s.i],start=t;t+=s.d;return '<div class="scene"><button class="view" onclick="editShot('+s.i+','+n+')">'+pic(s.i)+'<span><small>'+time(start)+' – '+time(t)+' · '+s.d+'초</small><h3>'+(n+1)+'. '+r.name+'</h3>'+esc(s.v)+'</span></button><div class="flex"><small>'+esc(s.m)+'</small><div><button aria-label="위로" onclick="reorder('+n+',-1)" '+(!n?'disabled':'')+'>↑</button><button aria-label="아래로" onclick="reorder('+n+',1)" '+(n===shots.length-1?'disabled':'')+'>↓</button><button onclick="reorder('+n+',0)">삭제</button></div></div></div>'}).join('')||'<p class="empty">이미지를 눌러 내용을 적거나<br>아래 예시로 시작하세요.</p>';
 $('runtime').textContent=shots.length+'컷 · '+time(t);$('jump').textContent='스토리보드 보기　'+$('runtime').textContent;$('undo').disabled=!backup;$('output').hidden=!shots.length;persist()
}
function plan(){let t=0;return shots.map((s,n)=>{const start=t;t+=s.d;return '<div class="planrow">'+pic(s.i)+'<div><small>'+time(start)+' – '+time(t)+' · '+esc(s.m)+'</small><h3>'+(n+1)+'. '+refs[s.i].name+' · '+esc(s.move)+'</h3><p><b>화면　</b>'+esc(s.v)+'</p><p><b>소리　</b>'+esc(s.a||'—')+'</p><p><b>자막　</b>'+esc(s.c||'—')+'</p></div></div>'}).join('')}
function review(){show(projectTitle(),'<p>'+$('runtime').textContent+' · 컷별 제작 계획</p><button class="primary" onclick="printBoard()">인쇄 / PDF 저장</button>'+plan());modal.classList.add('wide')}
function projectTitle(){return esc(project||'나의 스토리보드')}
function printBoard(){modal.close();$('paper').innerHTML='<h2>'+projectTitle()+'</h2><p>'+$('runtime').textContent+' · 제미씨 AI 구도 예시</p>'+plan();window.print()}
function play(n=0){if(n===shots.length){modal.close();return}let s=shots[n];show((n+1)+' / '+shots.length+'　'+refs[s.i].name,pic(s.i)+'<h3>'+esc(s.c)+'</h3><p>'+esc(s.v)+'</p><div class="panel">'+esc(s.a)+'</div><small>'+s.d+'초 · 무음 콘티 미리보기</small><button class="primary" onclick="modal.close()">정지</button>');playing=setTimeout(()=>play(n+1),s.d*1000)}
modal.addEventListener('close',()=>{clearTimeout(playing);modal.classList.remove('wide')});
function toOrder(){
 const work=shots.filter(s=>s.m==='제작 의뢰');if(!work.length){show('의뢰할 장면 선택','<p>스토리보드에서 장면을 누른 뒤 진행 방식을 ‘제작 의뢰’로 바꿔 주세요. 직접 준비할 컷은 견적에 넣지 않습니다.</p>');return}
 work.forEach(s=>selected.add(refs[s.i].g));draft.note=project+'\n'+shots.map((s,j)=>[j+1,s.m,refs[s.i].name,s.d+'초',s.move,s.v,s.a,s.c].join(' / ')).join('\n');if(location.hash==='#all'){draw();checkout()}else{pendingOrder=true;location.hash='all'}
}
function downloadBoard(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({project,shots})],{type:'application/json'}));a.download='Plugin-Storyboard.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function importBoard(f){if(!f)return;if(f.size>1500000){notify('파일이 너무 큽니다. 1.5MB 이하의 스토리보드 파일을 선택해 주세요.');return}try{let d=JSON.parse(await f.text());backup=shots.slice();restore(d);board();notify('스토리보드를 불러왔습니다.')}catch(e){alert('저장한 스토리보드 JSON 파일을 확인하세요.')}}
gallery(0);board();route()
