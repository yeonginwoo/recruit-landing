{
const jobs=[
 {id:"fe",cat:"개발",title:"프론트엔드 엔지니어",team:"예약 경험팀",exp:"경력 3년 이상",type:"정규직",due:"2026-12-21",intro:"사장님이 하루에 수십 번 여는 예약 관리 화면을 더 빠르고 단순하게 만듭니다.",does:["React·TypeScript 기반 예약 관리 웹 개발","디자인 시스템 컴포넌트 설계와 유지","웹 성능과 접근성 개선"],need:["React로 실서비스를 운영해 본 경험","TypeScript에 익숙한 분","디자이너·PM과 직접 소통하며 일해 본 경험"],plus:["태블릿 POS 화면 개발 경험","테스트 자동화 구축 경험"]},
 {id:"be",cat:"개발",title:"백엔드 엔지니어 (결제)",team:"결제 플랫폼팀",exp:"경력 5년 이상",type:"정규직",due:"상시",intro:"하루 12만 건의 결제와 정산이 한 건도 틀리지 않도록 시스템을 설계합니다.",does:["결제·정산 API 설계와 운영","PG사 연동과 장애 대응 체계 개선","데이터 정합성 검증 파이프라인 구축"],need:["Kotlin 또는 Java 기반 서버 개발 경력","트랜잭션과 동시성 문제를 해결해 본 경험","AWS 환경 운영 경험"],plus:["결제·금융 도메인 경험","Kafka 운영 경험"]},
 {id:"pd",cat:"디자인",title:"프로덕트 디자이너",team:"예약 경험팀",exp:"경력 3년 이상",type:"정규직",due:"2026-12-31",intro:"가게 사장님과 손님, 두 사용자 모두가 헤매지 않는 흐름을 그립니다.",does:["예약·결제 흐름의 UX와 UI 설계","사용자 인터뷰와 사용성 테스트 진행","디자인 시스템 확장"],need:["모바일·웹 서비스 디자인 포트폴리오","Figma 숙련","리서치를 근거로 결정해 본 경험"],plus:["B2B 관리 도구 디자인 경험","간단한 프로토타이핑 코드 작성"]},
 {id:"da",cat:"데이터",title:"데이터 분석가",team:"그로스팀",exp:"경력 2년 이상",type:"정규직",due:"2026-12-14",intro:"어떤 가게가 왜 오래 쓰는지 데이터로 찾아내고 제품 결정에 연결합니다.",does:["핵심 지표 정의와 대시보드 운영","A/B 테스트 설계와 결과 분석","리텐션·이탈 분석"],need:["SQL로 복잡한 분석을 직접 해 본 경험","통계적 검정에 대한 이해","분석 결과를 글로 설명하는 능력"],plus:["Python 분석 경험","dbt 사용 경험"]},
 {id:"pm",cat:"비즈니스",title:"프로덕트 매니저",team:"결제 플랫폼팀",exp:"경력 4년 이상",type:"정규직",due:"2027-01-10",intro:"정산이 빨라지면 사장님의 하루가 달라집니다. 그 우선순위를 정하는 사람을 찾아요.",does:["결제·정산 제품 로드맵 수립","엔지니어·디자이너와 스프린트 운영","파트너사 요구사항 정리"],need:["IT 서비스 PM 경력","데이터로 우선순위를 설명할 수 있는 분","복잡한 정책을 문서로 정리하는 능력"],plus:["핀테크 도메인 경험","SQL 사용 가능"]},
 {id:"cs",cat:"비즈니스",title:"고객 성공 매니저",team:"파트너 성공팀",exp:"경력 1년 이상",type:"정규직",due:"상시",intro:"새로 합류한 가게가 첫 달 안에 온결을 제대로 쓰도록 곁에서 돕습니다.",does:["신규 가게 온보딩 진행","사용 데이터 기반 이탈 위험 관리","고객 의견을 제품팀에 전달"],need:["고객 응대 또는 영업 경력","차분하고 명확한 커뮤니케이션","현장 방문이 가능한 분"],plus:["외식·뷰티 업계 경험","SaaS 고객 성공 경험"]}
];
const perks=[
 ["주 4.5일 근무","금요일은 오후 1시에 퇴근해요. 급여는 그대로입니다.","M8 34h28M8 22h28M14 10v6M30 10v6M8 16h28v20H8z"],
 ["출근 시간은 8~11시 사이","팀 회의가 있는 오전 11시부터 오후 4시만 함께 있으면 돼요.","M22 8a14 14 0 1 0 0.01 0M22 14v8l6 4"],
 ["사장님 곁에서 하루","입사 첫 달, 파트너 가게에서 하루를 보내며 사용자를 직접 만나요.","M8 20h28l-3-10H11zM10 20v16h24V20M18 36v-9h8v9"],
 ["연 200만 원 성장 지원","도서, 강의, 컨퍼런스 참가비를 기준 금액 안에서 자유롭게 써요.","M10 10h12a4 4 0 0 1 4 4v22a3 3 0 0 0-3-3H10zM34 10H26M34 10v23H26"],
 ["원하는 장비","노트북과 모니터, 의자를 직접 고릅니다. 3년마다 교체해요.","M8 12h28v18H8zM4 34h36M18 30v4M26 30v4"],
 ["가족 돌봄 휴가","연차와 별도로 가족을 돌봐야 할 때 쓰는 유급 휴가 5일이 있어요.","M22 34s-12-7-12-15a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15z"]
];
const steps=[["서류 지원","이력서와 포트폴리오를 보내주세요. 형식은 자유입니다.","7일 이내 결과"],["직무 인터뷰","함께 일할 팀원 2명과 60분 대화해요. 과제가 있는 직무는 사전에 안내합니다.","약 1주"],["컬처 인터뷰","대표, 다른 팀 동료와 일하는 방식에 대해 이야기해요.","약 1주"],["처우 협의 후 합류","연봉과 입사일을 정하고, 첫 주 온보딩 일정을 함께 짭니다.","합류일 협의"]];
const faqs=[["경력이 조금 모자라도 지원할 수 있나요?","네. 적힌 경력은 기준일 뿐이에요. 비슷한 문제를 풀어 본 경험이 있다면 지원해 주세요."],["여러 포지션에 동시에 지원해도 되나요?","가능합니다. 다만 가장 원하는 포지션 하나를 지원서에 적어 주시면 검토가 빨라져요."],["재택근무가 가능한가요?","주 2회까지 재택근무를 할 수 있어요. 수요일은 모두 사무실에 모입니다."],["탈락하면 다시 지원할 수 있나요?","6개월이 지나면 같은 포지션에도 다시 지원할 수 있어요."],["지원 결과는 어떻게 알려주나요?","합격과 불합격 모두 지원서에 적은 이메일로 안내드립니다."]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const now=new Date();const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
const dueText=d=>{if(d==="상시")return["상시 채용",false];const[y,m,dd]=d.split("-").map(Number);const t=new Date(y,m-1,dd);const n=Math.round((t-today)/864e5);if(n<0)return["마감",false];return[n===0?"오늘 마감":`D-${n}`,n<=7]};

const cats=["전체",...new Set(jobs.map(j=>j.cat))];
let cat="전체";
const chips=document.getElementById("chips"),list=document.getElementById("list"),q=document.getElementById("q");
const drawChips=()=>{chips.innerHTML=cats.map(c=>`<button class="chip" type="button" aria-pressed="${c===cat}" data-c="${esc(c)}">${esc(c)}<span>${c==="전체"?jobs.length:jobs.filter(j=>j.cat===c).length}</span></button>`).join("")};
const li=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
const drawList=()=>{
 const s=q.value.trim().toLowerCase();
 const rows=jobs.filter(j=>(cat==="전체"||j.cat===cat)&&(!s||[j.title,j.team,j.cat,j.intro,...j.need,...j.plus,...j.does].join(" ").toLowerCase().includes(s)));
 list.innerHTML=rows.length?rows.map(j=>{const[dt,soon]=dueText(j.due);return`<details class="job" id="job-${j.id}"><summary><h3>${esc(j.title)}</h3><span class="team">${esc(j.team)}</span><span class="tags"><span class="tag">${esc(j.exp)}</span></span><span class="due${soon?" soon":""}">${esc(dt)}</span><span class="plus" aria-hidden="true">+</span></summary><div class="body"><p class="intro">${esc(j.intro)}</p><div><h4>주요 업무</h4>${li(j.does)}</div><div><h4>자격 요건</h4>${li(j.need)}</div><div><h4>우대 사항</h4>${li(j.plus)}</div><div class="go"><button class="btn hot" type="button" data-apply="${esc(j.title)}">이 포지션 지원하기</button><span class="note" style="margin:0">${esc(j.type)} · 서울 성수 · 주 2회 재택</span></div></div></details>`}).join(""):`<div class="empty">조건에 맞는 공고가 없어요. 검색어를 바꾸거나 <button class="chip" type="button" id="reset">필터 초기화</button></div>`;
};
chips.addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;cat=b.dataset.c;drawChips();drawList()});
q.addEventListener("input",drawList);
list.addEventListener("click",e=>{if(e.target.id==="reset"){cat="전체";q.value="";drawChips();drawList()}});
drawChips();drawList();

document.getElementById("perks").innerHTML=perks.map(p=>`<div class="perk"><svg viewBox="0 0 44 44" fill="none" stroke="var(--pinkInk)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p[2]}"/></svg><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join("");
document.getElementById("steps").innerHTML=steps.map((s,i)=>`<li><span class="dot">${i+1}</span><h3>${esc(s[0])}</h3><span class="t">${esc(s[2])}</span><p>${esc(s[1])}</p></li>`).join("");
document.getElementById("faqList").innerHTML=faqs.map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");

const openJob=id=>{cat="전체";q.value="";drawChips();drawList();const d=document.getElementById("job-"+id);if(!d)return;d.open=true;d.classList.add("flash");d.scrollIntoView({block:"start"});setTimeout(()=>d.classList.remove("flash"),1800);d.querySelector("summary").focus({preventScroll:true})};

const svg=document.getElementById("planSvg");
const drawPlan=()=>{
 const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
 const cw=W<520?46:60,rh=W<520?70:84;
 const cols=Math.max(4,Math.floor((W-32)/cw)),pods=Math.max(2,Math.floor((H-24)/(rh*2)));
 const ox=(W-cols*cw)/2+cw/2,oy=(H-pods*rh*2)/2;
 let seed=7,out="";const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const total=cols*pods*2;const open=new Map();
 jobs.forEach((j,i)=>{let k=Math.floor((i+.5)/jobs.length*total);while(open.has(k))k=(k+1)%total;open.set(k,j)});
 for(let p=0;p<pods;p++){
  const dy=oy+p*rh*2+rh;
  out+=`<rect x="${ox-cw/2+4}" y="${dy-11}" width="${cols*cw-8}" height="22" rx="6" fill="var(--desk)"/><rect x="${ox-cw/2+4}" y="${dy-11}" width="${cols*cw-8}" height="5" rx="3" fill="var(--deskTop)"/>`;
  for(let c=0;c<cols;c++)for(let side=0;side<2;side++){
   const k=(p*cols+c)*2+side,x=ox+c*cw,up=side===0,y=up?dy-34:dy+34,f=up?1:-1;
   const j=open.get(k);
   out+=`<rect x="${x-13}" y="${dy+(up?-16:11)}" width="26" height="5" rx="2" fill="var(--deskTop)" opacity=".9"/>`;
   if(j){
    out+=`<g class="seat" tabindex="0" role="button" data-id="${j.id}" aria-label="${esc(j.title)} 빈 자리, 공고 보기"><circle class="ring" cx="${x}" cy="${y}" r="17" fill="none" stroke="var(--pink)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="15" fill="var(--pink)"/><path d="M${x-6} ${y}h12M${x} ${y-6}v12" stroke="#fff" stroke-width="3" stroke-linecap="round"/><title>${esc(j.title)}</title></g>`;
   }else{
    const col=rnd()<.5?"var(--person)":"var(--person2)",hr=7+rnd()*1.5;
    out+=`<ellipse cx="${x}" cy="${y+f*4}" rx="15" ry="11" fill="var(--desk)"/><path d="M${x-12} ${y+f*6}q12 ${-f*16} 24 0z" fill="${col}"/><circle cx="${x}" cy="${y-f*8}" r="${hr}" fill="${col}"/><circle cx="${x-hr*.35}" cy="${y-f*8-hr*.35}" r="${hr*.28}" fill="#fff" opacity=".22"/>`;
   }
  }
 }
 svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.innerHTML=out;
 document.getElementById("openCount").textContent=open.size;
};
const ro=new ResizeObserver(drawPlan);ro.observe(svg);
svg.addEventListener("click",e=>{const g=e.target.closest(".seat");if(g)openJob(g.dataset.id)});
svg.addEventListener("keydown",e=>{const g=e.target.closest(".seat");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openJob(g.dataset.id)}});

const dlg=document.getElementById("dlg"),form=document.getElementById("form"),ok=document.getElementById("ok"),err=document.getElementById("err");
const v=id=>document.getElementById(id).value.trim();
document.addEventListener("click",e=>{const b=e.target.closest("[data-apply]");if(!b)return;document.getElementById("dlgRole").textContent=b.dataset.apply;form.hidden=false;ok.hidden=true;err.textContent="";if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")});
const close=()=>dlg.open&&dlg.close();
["close","cancel","done"].forEach(id=>document.getElementById(id).addEventListener("click",close));
form.addEventListener("submit",e=>{
 e.preventDefault();
 if(!v("fName"))return err.textContent="이름을 입력해 주세요.";
 if(!/^[0-9\-+ ]{9,}$/.test(v("fPhone")))return err.textContent="연락처를 확인해 주세요.";
 if(!/^\S+@\S+\.\S+$/.test(v("fMail")))return err.textContent="이메일 형식을 확인해 주세요.";
 if(!document.getElementById("fAgree").checked)return err.textContent="개인정보 수집·이용에 동의해 주세요.";
 const file=document.getElementById("fFile").files[0];
 const rows=[["포지션",document.getElementById("dlgRole").textContent],["이름",v("fName")],["연락처",v("fPhone")],["이메일",v("fMail")],["링크",v("fLink")||"없음"],["이력서",file?file.name:"첨부 안 함"]];
 document.getElementById("sum").innerHTML=rows.map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join("");
 form.hidden=true;ok.hidden=false;
});
}
