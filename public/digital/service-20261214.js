
// 수정 안내: 아래 services에서 서비스 문구와 단계, CONFIG에서 문의 이메일을 수정하세요.
const CONFIG={email:'jm_cd@naver.com'};
const services=[
  {
    "id": "twin",
    "title": "디지털 트윈 · 재고 실사",
    "short": "찾으러 가기 전에, 어디에 있는지.",
    "result": "공장 배치도에 재고와 장비 상태를 연결해 확인할 위치부터 좁힙니다.",
    "before": "장부를 보고 현장을 돌며 재고와 장비를 따로 확인",
    "after": "위치별 현황 확인 → 차이가 있는 곳 실사 → 확인 결과 반영",
    "image": "twin",
    "caption": "공장·포켓 재고 화면 · 회사명·수치·장비 정보 비식별 편집",
    "proof": "위치별 재고·장비 배치 화면 확인",
    "scope": "입고·출고·생산 데이터 연결과 갱신 주기를 현장에 맞춥니다. 예측 재고는 실사로 검증합니다.",
    "needs": "공장 배치도, 위치 번호, 품목 기준, 입출고·생산 기록",
    "steps": [
      [
        "한 구역부터 정하기",
        "공장 전체 대신 한 구역과 주요 품목을 고릅니다. 찾는 데 걸리는 시간과 현재 재고를 기록하세요."
      ],
      [
        "연결 방식을 고르기",
        "기존 시스템의 내보내기 파일, API, 수기 실사 중 가능한 방법을 확인합니다. 품목과 위치에 같은 번호를 씁니다."
      ],
      [
        "얻을 결과를 정하기",
        "기준 실사 + 입고 − 출고 − 사용 ± 조정으로 예측값을 계산합니다. 위치와 마지막 갱신 시각을 함께 표시합니다."
      ],
      [
        "현장에서 대조하기",
        "실사 수량과 차이를 확인하고, 미등록 이동·반품·중복 기록을 점검합니다. 담당자 피드백으로 보완합니다."
      ],
      [
        "장비까지 확장하기",
        "장비 번호에 상태·점검·수리 기록을 연결합니다. 직접 입력한 상태와 자동 수집한 상태를 구분합니다."
      ]
    ],
    "metric": "재고 확인 시간 / 실사와 예측의 차이 / 장비 이력 조회 시간",
    "check": [
      "한 구역의 배치도와 위치 번호 준비",
      "기준 실사 날짜와 단위 통일",
      "입출고·사용 기록의 중복 기준 정의",
      "차이가 난 품목을 현장에서 검증"
    ]
  },
  {
    "id": "order",
    "title": "주문 · 생산 · 재고 연결",
    "short": "주문 한 건을 끝까지 따라갑니다.",
    "result": "주문에서 생산·출고까지 같은 기준으로 연결해 다시 입력하고 물어보는 일을 줄입니다.",
    "before": "주문서, 작업표, 재고표를 따로 작성하고 전화로 확인",
    "after": "주문 확인 → 작업 배정 → 생산 기록 → 출고·재고 반영",
    "proof": "MOS 생산관리·재고·출하 메뉴 확인",
    "scope": "자동 배정과 생산 여력 예측은 장비·실적 데이터 검증 후 적용 범위를 정합니다.",
    "needs": "주문서 예시, 품목 코드, 공정 순서, 장비·생산 실적",
    "steps": [
      [
        "주문 한 건의 경로 적기",
        "누가 받아 어디에 입력하고 누구에게 전달하는지 순서대로 적습니다."
      ],
      [
        "같은 번호로 연결하기",
        "주문·작업·출고 기록에 주문 번호를 붙이고 품목·규격·단위를 통일합니다."
      ],
      [
        "상태 기준 정하기",
        "접수·확인·작업·완료·출고를 구분하고, 누가 확정하는지 정합니다."
      ],
      [
        "같은 주문으로 비교하기",
        "종전 방식과 함께 확인해 수량·재고·진행 상태를 대조합니다. 생산 여력 계산은 실제 가동시간과 장비별 실적을 함께 검증합니다."
      ]
    ],
    "metric": "주문 입력 시간 / 중복 입력 횟수 / 납기 준수율",
    "check": [
      "대표 주문서 한 건 준비",
      "주문 번호와 품목 단위 통일",
      "작업 완료와 출고의 구분 정의",
      "부분 출고·취소·반품 처리 점검"
    ]
  },
  {
    "id": "call",
    "title": "통화 → 할 일 정리",
    "short": "통화가 끝나도, 요청은 남도록.",
    "result": "통화에서 요청·일정·담당자를 추려 검토할 업무 목록으로 모읍니다.",
    "before": "통화를 다시 듣고 메모를 옮겨 담당자에게 전달",
    "after": "통화 내용 정리 → 할 일 초안 → 사람 확인 → 주문·업무 연결",
    "image": "call",
    "caption": "통화업무 화면 · 현장·상대·통화 내용·수치 비식별 편집",
    "proof": "통화업무 보드와 상태 관리 화면 확인",
    "scope": "피클 등 AI 통화 서비스는 계정별 내보내기·연동 가능 범위를 확인합니다. 주문 확정은 담당자가 합니다.",
    "needs": "공유 가능한 통화 샘플, 업무 분류, 담당자·일정 기준",
    "steps": [
      [
        "대표 통화 고르기",
        "사용 권한을 확인한 통화에서 주문·일정·문의 사례를 각각 고릅니다. 외부 공개용 자료에는 상대 정보를 제외하세요."
      ],
      [
        "추출 항목 정하기",
        "요청, 담당자, 기한, 관련 주문, 확인 필요 항목을 분리합니다. 상대적인 날짜는 통화 날짜와 함께 검토합니다."
      ],
      [
        "원문과 대조하기",
        "수량·규격·날짜를 원문과 대조하고 불명확한 내용은 확인 대기로 남깁니다."
      ],
      [
        "확정 업무로 연결하기",
        "담당자가 승인한 요청만 주문이나 할 일에 연결하고 완료 상태를 기록합니다."
      ]
    ],
    "metric": "통화 후 정리 시간 / 기한 누락 건수 / 초안 수정률",
    "check": [
      "통화 자료 사용 권한 확인",
      "서비스의 내보내기 방식 확인",
      "수량·날짜 검수 담당 지정",
      "추출 초안과 확정 주문 분리"
    ]
  },
  {
    "id": "scan",
    "title": "복합기 스캔 · 팩스 수신",
    "short": "스캔한 문서, 다시 옮기지 않게.",
    "result": "복합기에서 받은 문서를 서버의 한 목록에 모아 찾고 내려받습니다.",
    "before": "복합기 PC나 폴더마다 문서를 찾아 복사·전달",
    "after": "스캔·팩스 수신 → 문서 목록 → 확인·공유",
    "image": "doc",
    "caption": "스캔·팩스 수신문서 화면 · 문서 원본·파일 정보 비식별 편집",
    "proof": "서버 수신문서 목록 확인",
    "scope": "복합기 모델과 사내 네트워크에 맞는 수신 방식을 확인합니다.",
    "needs": "복합기 모델, 수신 담당, 문서 보관·접근 기준",
    "steps": [
      [
        "수신 목적지 정하기",
        "문서 종류, 보관 위치, 열람할 담당자를 정합니다."
      ],
      [
        "지원 방식 확인하기",
        "복합기의 스캔·팩스 저장 기능과 사내망 연결 방식을 확인합니다. 외부 공개 폴더는 사용하지 않습니다."
      ],
      [
        "시험 문서 보내기",
        "민감정보 없는 시험 문서를 보내 페이지 수·화질·시각·파일명을 확인합니다."
      ],
      [
        "복구까지 시험하기",
        "수신 실패나 중복을 확인할 방법, 백업과 보관 기간을 정하고 다시 찾을 수 있는지 점검합니다."
      ]
    ],
    "metric": "문서 탐색 시간 / 수동 전달 횟수 / 수신 누락률",
    "check": [
      "복합기 모델·연결 방식 확인",
      "열람 권한과 보관 기간 지정",
      "시험 스캔·팩스 수신 확인",
      "파일 백업·복구 확인"
    ]
  },
  {
    "id": "weight",
    "title": "계근 데이터 원격 수신",
    "short": "중량을 다시 받아 적는 일을 줄입니다.",
    "result": "저울 데이터를 수신해 검증된 중량만 기존 업무에 연결합니다.",
    "before": "표시 중량을 보고 수기 입력하거나 별도 전달",
    "after": "중량 수신 → 형식·안정값 검증 → 확인 → 업무 반영",
    "proof": "통신 검증 후 적용하는 서비스",
    "scope": "저울·변환기·현장 PC 경로에 따라 검증이 필요합니다. 데이터가 깨지거나 오래되면 자동 반영을 멈춥니다.",
    "needs": "저울 모델, 현재 계근 프로그램, 연결 장비·통신 규격",
    "steps": [
      [
        "실사용 경로 확인하기",
        "저울에서 현장 PC와 업무 시스템까지 실제 사용 경로를 확인합니다. 시험 수신 경로와 구분합니다."
      ],
      [
        "원문과 표시값 대조하기",
        "통신 규격과 부호·단위·안정값을 맞춥니다. 저울 화면과 수신 원문을 같은 시점에 비교합니다."
      ],
      [
        "오류 상황 검증하기",
        "케이블 분리, 깨진 데이터, 오래된 값, 재접속 상황에서 잘못된 값이 등록되지 않는지 확인합니다."
      ],
      [
        "담당자 확인 후 연결하기",
        "실제 계근 기록과 대조한 뒤 자동 반영 범위를 정합니다. 수동 처리와 원래 경로로 복귀할 방법도 남깁니다."
      ]
    ],
    "metric": "계근 재입력 시간 / 유효 수신률 / 수동 보정 건수",
    "check": [
      "현장에서 실제 쓰는 경로 확인",
      "저울 표시값과 수신값 대조",
      "오류·중복·오래된 값 차단 검증",
      "수동 처리·복귀 절차 준비"
    ]
  },
  {
    "id": "ocr",
    "title": "종이 송장 OCR · 검수",
    "short": "옮겨 쓰는 대신, 틀린 곳을 확인합니다.",
    "result": "송장에서 필요한 항목을 추출하고 원본과 나란히 검수합니다.",
    "before": "송장 원본을 보며 항목별로 타이핑",
    "after": "송장 스캔 → 항목 추출 → 원본 대조 → 확정·관리",
    "proof": "문서 수신 다음 단계로 연계 범위 협의",
    "scope": "양식과 화질에 따라 인식 품질이 달라집니다. 수량·금액 등 핵심 항목은 검수 후 확정합니다.",
    "needs": "민감정보를 가린 송장 양식, 추출 항목, 등록 대상",
    "steps": [
      [
        "다른 양식 함께 준비하기",
        "주로 받는 송장과 글씨가 흐린 사례를 준비하고 필요한 열만 정합니다."
      ],
      [
        "원본과 결과 붙여 보기",
        "거래처, 품목, 규격, 수량, 단위, 날짜 등 추출 항목을 원본과 비교할 수 있게 배치합니다."
      ],
      [
        "확인 규칙 정하기",
        "필수값 누락·단위 오류·합계 차이·같은 송장 중복을 확인 대기로 분리합니다."
      ],
      [
        "검수 후 등록하기",
        "담당자가 수정·확정한 값만 반영하고 원본과 수정 이력을 연결합니다."
      ]
    ],
    "metric": "송장 한 장 처리 시간 / 항목 수정률 / 중복 등록 건수",
    "check": [
      "대표 양식과 흐린 원본 준비",
      "필수 항목·단위 기준 정의",
      "중복 판별 기준 정하기",
      "검수 후 확정 절차 마련"
    ]
  },
  {
    "id": "alert",
    "title": "데이터 연결 · 텔레그램 알림",
    "short": "계속 열어보지 않아도, 필요한 순간에.",
    "result": "입고·오류·처리 지연 같은 사건을 텔레그램으로 담당자에게 전달합니다.",
    "before": "화면을 반복 확인하고 담당자에게 수동 전달",
    "after": "변화 감지 → 조건 확인 → 담당자 알림 → 처리 결과 확인",
    "proof": "사건별 알림·중복 방지 구조 기반",
    "scope": "정상 상태의 반복 알림을 줄이고, 실제 조치할 사건의 기준과 수신자를 정합니다.",
    "needs": "알릴 사건, 업무시간, 담당자, 중복·재알림 기준",
    "steps": [
      [
        "꼭 알아야 할 사건 고르기",
        "입고 완료, 수신 실패, 처리 지연 등 행동이 필요한 사건부터 정합니다."
      ],
      [
        "수신 대상과 조건 정하기",
        "업무시간, 지연 허용 시간, 담당자별 수신 범위를 정합니다. 같은 장애가 지속될 때는 반복 발송을 제한합니다."
      ],
      [
        "내용을 짧게 만들기",
        "무슨 일인지, 언제인지, 어디서 확인하고 무엇을 해야 하는지를 담습니다. 비밀정보는 메시지에 넣지 않습니다."
      ],
      [
        "발송과 처리 구분하기",
        "발송 성공과 담당자 처리 완료를 구분하고 실패·복구·중복 상황을 시험합니다."
      ]
    ],
    "metric": "이상 인지 시간 / 중복 알림 건수 / 미처리 사건 수",
    "check": [
      "조치할 사건과 담당자 지정",
      "정상·대기 상태 알림 제외",
      "중복·복구 알림 시험",
      "발송 결과와 처리 결과 구분"
    ]
  }
];
const images={twin:'/digital/twin.webp',doc:'/digital/doc.webp',call:'/digital/call.webp'};
const $=id=>document.getElementById(id);let active=services[0],checks={};
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('serviceList').innerHTML=services.map(s=>`<button type="button" data-service="${s.id}" aria-pressed="${s.id===active.id}"><span>${s.title}</span><span aria-hidden="true">↗</span></button>`).join('');
$('choices').innerHTML=services.map(s=>`<label><input type="checkbox" name="service" value="${s.id}">${s.title}</label>`).join('');
function render(s){active=s;document.querySelectorAll('[data-service]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.service===s.id));$('detail').innerHTML=`<h3>${s.short}</h3><p>${s.result}</p><div class="change"><div><b>지금 하는 일</b><p>${s.before}</p></div><div><b>이렇게 연결합니다</b><p>${s.after}</p></div></div>${s.image?`<figure><img src="${images[s.image]}" alt="${s.caption}" loading="lazy"><figcaption>${s.caption}</figcaption></figure>`:`<div class="flow" aria-label="업무 연결 흐름"><span>자료 수집</span><i aria-hidden="true">→</i><span>검증 · 확인</span><i aria-hidden="true">→</i><span>업무 연결</span></div>`}<p class="proof">${s.proof}</p><p class="scope">${s.scope}</p><details class="guide" id="guide"><summary>직접 시작하는 가이드</summary><p><b>준비할 것</b>　${s.needs}</p><ol>${s.steps.map(([a,b])=>`<li><strong>${a}</strong><p>${b}</p></li>`).join('')}</ol><div class="checklist">${s.check.map((c,i)=>`<label><input type="checkbox" data-check="${i}" ${checks[s.id]?.[i]?'checked':''}>${c}</label>`).join('')}</div><p class="measure"><b>확인할 효과</b><br>${s.metric}</p><div class="actions"><button type="button" id="downloadGuide">가이드 파일 저장</button><button type="button" id="printGuide">가이드 인쇄</button></div></details><div class="actions" style="margin-top:24px"><button type="button" class="primary" id="addService">이 공구로 상담하기</button><a class="btn" href="#calculator">줄어드는 시간 계산</a></div>`;$('downloadGuide').onclick=()=>download(s.title+'-시작가이드.txt',['PLUGIN / '+s.title,'',s.result,'','준비: '+s.needs,'',...s.steps.map(([a,b],i)=>(i+1)+'. '+a+'\n'+b),'','확인 항목',...s.check.map(c=>'□ '+c),'','측정: '+s.metric,'','적용 범위: '+s.scope].join('\n'));$('printGuide').onclick=()=>{$('guide').open=true;window.print()};$('addService').onclick=()=>{document.querySelector(`#choices input[value="${s.id}"]`).checked=true;document.querySelector('#choices input').setCustomValidity('');$('consult').scrollIntoView();$('requestForm').querySelector('[name=area]').focus({preventScroll:true})};document.querySelectorAll('[data-check]').forEach(c=>c.onchange=()=>{checks[s.id]??={};checks[s.id][c.dataset.check]=c.checked});}
$('serviceList').onclick=e=>{const b=e.target.closest('[data-service]');if(b){render(services.find(s=>s.id===b.dataset.service));if(matchMedia('(max-width:760px)').matches)$('detail').scrollIntoView()}};render(active);
function download(name,text){const url=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function calculate(){const inputs=['volume','before','after','maintenance'].map($);if(inputs.some(e=>e.value===''||!e.checkValidity()||!Number.isFinite(+e.value))){$('calcError').textContent='0 이상의 숫자를 입력해주세요. 건수는 정수로 입력합니다.';['hours','oldTotal','newTotal','rate'].forEach(id=>$(id).textContent='—');return}const [v,b,a,m]=inputs.map(e=>+e.value),old=v*b/60,next=v*a/60+m,saved=old-next;const fmt=x=>x.toLocaleString('ko-KR',{maximumFractionDigits:1});$('calcError').textContent=saved<0?'이 입력값에서는 소요 시간이 늘어납니다. 적용 범위를 다시 살펴보세요.':'';$('hours').textContent=saved<0?fmt(-saved)+'시간 증가':fmt(saved)+'시간';$('oldTotal').textContent=fmt(old)+'시간';$('newTotal').textContent=fmt(next)+'시간';$('rate').textContent=old>0?fmt((old-next)/old*100)+'%':'계산 불가 (현재 0시간)'}document.querySelectorAll('#calculator input').forEach(e=>e.oninput=calculate);calculate();
$('downloadMeasure').onclick=()=>download('반복업무-전후측정표.csv','구분,날짜,업무명,건수,입력분,검수분,재작업분,추가관리분,오류건수,측정담당\n도입전,,,,,,,,,\n도입후,,,,,,,,,\n');
$('requestForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),selected=f.getAll('service');if(!selected.length){document.querySelector('#choices input').setCustomValidity('관심 있는 공구를 하나 이상 선택해주세요.');e.target.reportValidity();return}const titles=selected.map(id=>services.find(s=>s.id===id).title);$('requestText').value=['[PLUGIN 디지털 공구 문의]','요청: '+f.get('route'),'관심 공구: '+titles.join(', '),'지역: '+f.get('area'),'회사·담당자: '+f.get('person'),'회신: '+f.get('contact'),'','줄이고 싶은 업무',f.get('problem'),'','방문 가능 일정과 적용 범위·견적 안내를 부탁드립니다.'].join('\n');$('prepared').hidden=false;syncEmail();$('prepared').scrollIntoView();$('requestText').focus({preventScroll:true});$('requestStatus').textContent='요청 내용이 준비되었습니다. 아직 전송되지 않았습니다.'};document.querySelectorAll('#choices input').forEach(e=>e.onchange=()=>document.querySelector('#choices input').setCustomValidity(''));
function syncEmail(){$('email').href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('[디지털 공구] 도입 상담')+'&body='+encodeURIComponent($('requestText').value)}$('requestText').maxLength=6000;$('requestText').oninput=syncEmail;$('saveRequest').onclick=()=>download('PLUGIN-디지털-상담요청.txt',$('requestText').value);$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('requestText').value);$('requestStatus').textContent='요청 내용을 복사했습니다. 이메일에 붙여넣어 보내주세요.'}catch{$('requestText').select();$('requestStatus').textContent='내용을 선택했습니다. Ctrl+C 또는 ⌘C로 복사해주세요.'}};
