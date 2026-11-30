(()=> {
  const names={
    fortune:["운세","MYSTIC INSIGHTS","오늘의 흐름과 작은 선택을 읽는 운세","✦"],
    diet:["식단","NUTRITION FLOW","매일의 식탁을 위한 균형 잡힌 메뉴","◒"],
    exercise:["운동","PERFORMANCE LAB","내 몸과 생활 리듬에 맞춘 운동 가이드","↗"],
    music:["음악","DAILY SOUNDTRACK","시간과 기분에 어울리는 플레이리스트","♫"],
    history:["역사","TODAY IN HISTORY","오늘 읽는 흥미로운 역사 이야기","⌛"],
    quiz:["오늘의 퀴즈","BRAIN BREAK","가볍게 즐기는 상식과 지식 퀴즈","?"],
    shopping:["쇼핑","SMART FINDS","취향과 필요에 맞춘 상품 큐레이션","◇"],
    recommendation:["라이프 추천","LOCAL DISCOVERY","맛집·여행·숙소를 위한 발견","⌖"],
    weather:["날씨","WEATHER NOTE","오늘의 날씨와 생활 체크리스트","☼"]
  };
  const $=s=>document.querySelector(s);
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const keys=Object.keys(names);
  const featured=["fortune","diet","exercise","music","history","shopping","recommendation","weather"];
  const themes={fortune:["#34274f","#a58bc6","별자리 · 띠별 · MBTI"],diet:["#304b39","#a8b77e","아침 · 점심 · 저녁"],exercise:["#18384e","#72a9b5","아침 · 낮 · 저녁"],music:["#422d59","#b58ab1","시간대별 플레이리스트"],history:["#59412e","#c4a16d","오늘의 역사 이야기"],shopping:["#783f32","#d5a184","상품 추천 · 선택 기준"],recommendation:["#20594f","#85b8a0","맛집 · 여행 · 숙소"],quiz:["#354b66","#9fb5c7","상식 퀴즈"],weather:["#345a75","#a1c8dc","날씨 정보"]};
  const theme=k=>themes[k]||themes.recommendation;
  const visual=(k,cls="")=>'<div class="ed-art '+cls+'" style="--tone:'+theme(k)[0]+';--light:'+theme(k)[1]+'"><svg viewBox="0 0 640 280" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" stroke-width="1"><circle cx="490" cy="140" r="112"/><circle cx="490" cy="140" r="86"/><circle cx="490" cy="140" r="146" stroke-dasharray="3 9"/><path d="M330 140H640M490 0V280M385 35L595 245M385 245L595 35"/></g><text x="490" y="168" text-anchor="middle" fill="currentColor" font-size="86">'+esc(names[k]?.[3]||"✦")+'</text></svg><div class="ed-art-label"><small>AI DAILY / EDITORIAL</small><strong>'+esc(names[k]?.[1]||"DAILY LIFE")+'</strong><span>'+esc(theme(k)[2])+'</span></div></div>';
  const photoIds={fortune:"photo-1419242902214-272b3f66ee7a",diet:"photo-1490645935967-10de6ba17061",exercise:"photo-1517836357463-d25dfeac3438",music:"photo-1493225457124-a3eb161ffa5f",history:"photo-1561214115-f2f134cc4912",shopping:"photo-1472851294608-062f824d29cc",recommendation:"photo-1500530855697-b586d89ba3ee",weather:"photo-1501630834273-4b5604d2ee31"};
  function photo(x,k,cls=""){const p=x.content?.editorialImage||{};const u=safeUrl(p.url|| (photoIds[k]?"https://images.unsplash.com/"+photoIds[k]+"?auto=format&fit=crop&w=1200&q=80":""));if(u==="#"||!u.startsWith("https://images.unsplash.com/"))return visual(k,cls);return '<div class="ed-photo '+cls+'">'+visual(k)+'<img src="'+esc(u)+'" alt="'+esc(p.alt||names[k][0]+" 참고 이미지")+'" loading="lazy" decoding="async" onerror="this.hidden=true"><span class="ed-photo-tag">'+esc(names[k][0])+'</span></div>';}
  const photoCredit=x=>{const p=x.content?.editorialImage||{};return '<p class="ed-credit"><a href="'+esc(safeUrl(p.creditUrl||"https://unsplash.com/?utm_source=aidaily2&utm_medium=referral"))+'" target="_blank" rel="noopener noreferrer">'+esc(p.credit||"Unsplash · 주제 참고 이미지")+'</a></p>';};
  const nav=k=>'<nav class="ed-nav" aria-label="라이프 카테고리">'+featured.map(t=>'<a '+(k===t?'aria-current="page"':'')+' href="/daily/'+t+'">'+esc(names[t][0])+'</a>').join("")+'</nav>';
  const safeUrl=v=>{try{const u=new URL(v);return /^https?:$/.test(u.protocol)?u.href:"#"}catch{return "#"}};
  const setup=k=>{document.body.classList.add("editorial-route");document.body.style.setProperty("--ed-accent",theme(k)[0]);document.body.style.setProperty("--ed-light",theme(k)[1]);};
  async function get(url){
    const r=await fetch(url,{credentials:"same-origin"});
    const d=await r.json();
    if(!r.ok)throw Error(d.error||"콘텐츠를 불러오지 못했습니다.");
    return d;
  }
  function card(x,k){
    const href="/content/"+encodeURIComponent(x.id);
    return '<article class="life-card"><a href="'+href+'">'+photo(x,k,"ed-card-art")+'<div class="life-card-body"><small>'+esc(names[k][1])+' · '+esc(x.content_date||"")+'</small><h3>'+esc(x.title||"오늘의 "+names[k][0])+'</h3><p>'+esc(x.summary||"오늘을 위한 "+names[k][0]+" 콘텐츠를 확인해 보세요.")+'</p><b>전문 읽기 ↗</b></div></a></article>';
  }
  async function home(){
    const root=$("#lifeMagazine");if(!root)return;
    root.innerHTML='<div class="empty">라이프 매거진을 불러오는 중입니다…</div>';
    try{
      const rows=await get("/api/public/daily");
      root.innerHTML=keys.map(k=>{
        const list=rows.filter(x=>x.content_type===k).slice(0,3);
        return '<section class="life-topic"><header><div><small>'+esc(names[k][1])+'</small><h2>오늘의 '+esc(names[k][0])+'</h2></div><a href="/daily/'+k+'">전체 보기 ↗</a></header><div class="life-card-grid">'+(list.length?list.map(x=>card(x,k)).join(""):'<div class="life-empty">아직 공개된 콘텐츠가 없습니다.</div>')+'</div></section>';
      }).join("");
    }catch(e){root.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}
  }
  async function topicPage(k){
    const root=$("#lifeMagazine");if(!root)return;
    const meta=names[k];setup(k);document.title=meta[0]+" 매거진 | AIdaily";
    root.innerHTML='<div class="ed-breadcrumb"><a href="/">홈</a> / 라이프 매거진 / '+esc(meta[0])+'</div>'+nav(k)+'<header class="ed-masthead"><div><small>'+esc(meta[1])+' / DAILY EDITION</small><h1>'+esc(meta[0])+' 매거진</h1><p>'+esc(meta[2])+'</p></div>'+visual(k)+'</header><div class="ed-list-head"><h2>최신 콘텐츠</h2><span id="edCount"></span></div><div id="edFilters"></div><div id="topicCards" class="life-card-grid"><div class="empty">콘텐츠를 불러오는 중입니다…</div></div><div id="edPaging" class="ed-paging"></div>';
    try{
      const rows=await get("/api/public/daily?type="+encodeURIComponent(k));
      let page=0,filter="all";const size=12;
      function render(){const list=rows.filter(x=>filter==="all"||Boolean(x.content?.[filter]));const total=Math.max(1,Math.ceil(list.length/size));page=Math.min(page,total-1);$("#edCount").textContent=list.length+"개의 공개 콘텐츠";$("#topicCards").innerHTML=list.length?list.slice(page*size,(page+1)*size).map(x=>card(x,k)).join(""):'<div class="life-empty">아직 공개된 콘텐츠가 없습니다.</div>';$("#edPaging").innerHTML=total>1?'<button data-page="prev" '+(page===0?"disabled":"")+'>이전</button><span>'+(page+1)+' / '+total+'</span><button data-page="next" '+(page===total-1?"disabled":"")+'>다음</button>':"";}
      if(k==="fortune"){$("#edFilters").innerHTML='<div class="ed-filter">'+[["all","전체"],["zodiacFortune","별자리"],["chineseZodiacFortune","띠별"],["mbtiFortune","MBTI"]].map(([v,l])=>'<button data-filter="'+v+'" aria-pressed="'+(v==="all")+'">'+l+'</button>').join("")+'</div>';$("#edFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;page=0;$("#edFilters").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));render()});}
      $("#edPaging").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(!b||b.disabled)return;page+=b.dataset.page==="next"?1:-1;render();$("#topicCards").scrollIntoView({block:"start"});});render();
    }catch(e){$("#topicCards").innerHTML='<div class="empty">'+esc(e.message)+'</div>'}
  }
  const field=(label,value,sub="")=>{
    if(value===undefined||value===null||value==="")return "";
    if(typeof value==="object"&&!Array.isArray(value))return '<section class="detail-section"><div class="detail-label">'+esc(label)+'</div>'+Object.entries(value).map(([k,v])=>field(k,v)).join("")+'</section>';
    if(Array.isArray(value))return '<section class="detail-section"><div class="detail-label">'+esc(label)+'</div><ul class="detail-list">'+value.map(v=>'<li>'+esc(typeof v==="object"?Object.entries(v).map(([a,b])=>a+": "+String(b)).join(" · "):v)+'</li>').join("")+'</ul></section>';
    return '<section class="detail-section"><div class="detail-label">'+esc(label)+'</div><p>'+esc(value)+'</p>'+(sub?'<small>'+esc(sub)+'</small>':"")+'</section>';
  };
  const meal=(label,data,icon)=>{
    if(!data||typeof data!=="object")return "";
    return '<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+icon+'</span><div><small>DAILY NUTRITION · '+label+'</small><h2>'+esc(data.menu||label)+'</h2></div>'+(data.calories!==undefined?'<b class="calorie">'+esc(data.calories)+' kcal</b>':"")+'</div><p>'+esc(data.description||"")+'</p></section>';
  };
  const workout=(label,data,icon)=>{
    if(!data||typeof data!=="object")return "";
    return '<section class="meal-feature workout-feature"><div class="meal-feature-head"><span class="meal-icon">'+icon+'</span><div><small>DAILY MOVEMENT · '+label+'</small><h2>'+esc(data.name||data.title||label)+'</h2></div>'+(data.duration?'<b class="calorie">'+esc(data.duration)+'</b>':"")+'</div><p>'+esc(data.description||"")+'</p></section>';
  };
  function structuredBody(type,d){
    if(type==="diet")return '<div class="detail-feature-grid">'+meal("BREAKFAST",d.breakfast,"☀")+meal("LUNCH",d.lunch,"◒")+meal("DINNER",d.dinner,"☾")+'</div>'+(d.nutritionNote?field("NUTRITION NOTE",d.nutritionNote):"");
    if(type==="exercise")return '<div class="detail-feature-grid">'+workout("MORNING",d.morning,"☀")+workout("MIDDAY",d.lunch,"↗")+workout("EVENING",d.evening,"☾")+'</div>'+(d.safetyNote?field("SAFETY NOTE",d.safetyNote):"");
    if(type==="fortune")return '<div class="detail-feature-grid">'+field("ZODIAC · 별자리",d.zodiacFortune)+field("CHINESE ZODIAC · 띠별",d.chineseZodiacFortune)+field("MBTI INSIGHT",d.mbtiFortune)+'</div>'+(d.advice?field("TODAY'S ADVICE",d.advice):"");
    if(type==="music")return '<div class="detail-feature-grid">'+["morning","lunch","evening"].map((k,i)=>{const v=d[k];return v?'<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+["☀","♫","☾"][i]+'</span><div><small>DAILY SOUNDTRACK · '+k.toUpperCase()+'</small><h2>'+esc(v.song||"추천 트랙")+'</h2></div></div><p class="music-artist">'+esc(v.artist||"")+' · '+esc(v.mood||"")+'</p><p>'+esc(v.description||"")+'</p>'+(v.searchUrl?'<a class="detail-source-link" href="'+esc(safeUrl(v.searchUrl))+'" target="_blank" rel="noopener">음악 검색하기 ↗</a>':"")+'</section>':""}).join("")+'</div>';
    if(type==="history")return '<div class="detail-feature-grid">'+["morning","lunch","evening"].map((k,i)=>{const v=d[k];return v?'<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+["Ⅰ","Ⅱ","Ⅲ"][i]+'</span><div><small>HISTORY NOTE · '+k.toUpperCase()+'</small><h2>'+esc(v.title||"")+'</h2></div></div><p>'+esc(v.description||"")+'</p></section>':""}).join("")+'</div>';
    if(type==="quiz")return '<section class="quiz-feature"><small>DAILY BRAIN BREAK</small><h2>'+esc(d.question||"오늘의 퀴즈")+'</h2><div class="quiz-answer"><b>정답　'+esc(d.answer||"")+'</b></div><p>'+esc(d.explanation||"")+'</p></section>';
    if(type==="shopping")return '<div class="detail-feature-grid">'+["morning","lunch","evening"].map((k,i)=>{const v=d[k];return v?'<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+["01","02","03"][i]+'</span><div><small>SMART FINDS · '+k.toUpperCase()+'</small><h2>'+esc(v.item||"추천 아이템")+'</h2></div></div><p>'+esc(v.description||"")+'</p>'+(v.criteria?'<p class="detail-note">선택 기준 · '+esc(v.criteria)+'</p>':"")+'</section>':""}).join("")+'</div>';
    if(type==="recommendation")return '<div class="detail-feature-grid">'+[["restaurant","GOURMET","식당","♨"],["travelDestination","JOURNEY","여행","⌖"],["accommodation","STAY","숙소","⌂"]].map(([k,label,ko,ico])=>{const v=d[k];return v?'<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+ico+'</span><div><small>LOCAL DISCOVERY · '+label+'</small><h2>'+esc(v.name||ko)+'</h2></div></div><p>'+esc(v.description||"")+'</p></section>':""}).join("")+'</div>';
    if(type==="weather")return '<div class="weather-feature"><small>WEATHER NOTE · '+esc(d.location||"오늘의 지역")+'</small><h2>'+esc(d.condition||"날씨 정보")+'</h2><p class="weather-temp">'+(d.temperature?esc(d.temperature.minC)+"°C — "+esc(d.temperature.maxC)+"°C":"기온 정보 확인")+'</p><p>'+esc(d.advice||"")+'</p>'+(d.precipitationProbability!==undefined?'<span>강수 확률 '+esc(d.precipitationProbability)+'%</span>':"")+'</div>'+(d.source?'<p class="detail-source">정보 출처: '+esc(d.source)+(d.sourceUrl?' · <a href="'+esc(safeUrl(d.sourceUrl))+'" target="_blank" rel="noopener">원문 확인</a>':"")+'</p>':"");
    return Object.entries(d).filter(([k])=>!["title","summary"].includes(k)).map(([k,v])=>field(k,v)).join("");
  }
  function contentHtml(x){
    const k=Object.hasOwn(names,x.content_type)?x.content_type:"recommendation",meta=names[k],d=x.content||{};setup(k);
    const title=x.title||d.title||"오늘의 "+meta[0],summary=x.summary||d.summary||"";
    document.title=title+" | AIdaily";document.querySelector('meta[name="description"]')?.setAttribute("content",summary||meta[2]);
    const body=structuredBody(k,d);
    return '<div class="ed-breadcrumb"><a href="/">홈</a> / <a href="/daily/'+k+'">'+esc(meta[0])+'</a> / 상세 콘텐츠</div>'+nav(k)+'<article class="magazine-detail ed-detail detail-kind-'+k+'"><header class="ed-detail-head"><div class="detail-top"><a href="/daily/'+k+'">← '+esc(meta[0])+' 목록</a><small>'+esc(x.content_date||"")+'</small></div><div class="detail-eyebrow">'+esc(meta[1])+' / DAILY EDITION</div><h1>'+esc(title)+'</h1><p class="detail-summary">'+esc(summary)+'</p></header>'+photo(x,k,"ed-detail-art")+photoCredit(x)+'<div class="ed-reading-layout"><div class="detail-content"><div class="ed-reading-label"><span>THE DAILY GUIDE</span><span>'+esc(theme(k)[2])+'</span></div><div class="detail-body">'+(body||'<p>등록된 본문이 없습니다.</p>')+'</div><div class="detail-bottom"><a href="/daily/'+k+'">← '+esc(meta[0])+' 더 읽기</a><a href="/">AIdaily 홈 ↗</a></div></div><aside class="ed-ad" aria-label="광고 영역"><small>ADVERTISEMENT</small><div>광고 영역</div></aside></div></article><section class="ed-more"><h2>다른 라이프 매거진</h2>'+nav(k)+'</section>';
  }
  async function detailPage(id){
    const root=$("#lifeMagazine");if(!root)return;
    root.innerHTML='<div class="empty">매거진을 여는 중입니다…</div>';
    try{const x=await get("/api/public/daily/"+encodeURIComponent(id));root.innerHTML=contentHtml(x)}
    catch(e){root.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}
  }
  const path=location.pathname.replace(/\/$/,"")||"/",detail=path.match(/^\/(?:content|fortune)\/([^/]+)$/),topic=path.match(/^\/daily\/([^/]+)$/);
  if(path==="/news"||path.startsWith("/article/"))return;
  if(detail)detailPage(decodeURIComponent(detail[1]));
  else if(path==="/fortune")topicPage("fortune");
  else if(topic&&Object.hasOwn(names,topic[1]))topicPage(topic[1]);
  else home();
})();