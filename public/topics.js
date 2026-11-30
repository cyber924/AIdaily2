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
  async function get(url){
    const r=await fetch(url,{credentials:"same-origin"});
    const d=await r.json();
    if(!r.ok)throw Error(d.error||"콘텐츠를 불러오지 못했습니다.");
    return d;
  }
  function card(x,k){
    const href=k==="fortune"?"/fortune/"+encodeURIComponent(x.id):"/content/"+encodeURIComponent(x.id);
    return '<article class="life-card"><a href="'+href+'"><div class="life-card-image '+k+'"><span>'+esc(names[k][0])+'</span></div><div class="life-card-body"><small>'+esc(names[k][1])+' · '+esc(x.content_date||"")+'</small><h3>'+esc(x.title||"오늘의 "+names[k][0])+'</h3><p>'+esc(x.summary||"오늘을 위한 "+names[k][0]+" 콘텐츠를 확인해 보세요.")+'</p><b>전문 읽기 ↗</b></div></a></article>';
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
    const meta=names[k];
    root.innerHTML='<div class="topic-page-hero"><small>'+esc(meta[1])+'</small><h1>'+esc(meta[0])+' 매거진</h1><p>'+esc(meta[2])+'</p></div><div id="topicCards" class="life-card-grid"><div class="empty">콘텐츠를 불러오는 중입니다…</div></div>';
    try{
      const rows=await get("/api/public/daily?type="+encodeURIComponent(k));
      $("#topicCards").innerHTML=rows.length?rows.map(x=>card(x,k)).join(""):'<div class="life-empty">아직 공개된 콘텐츠가 없습니다.</div>';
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
    if(type==="music")return '<div class="detail-feature-grid">'+["morning","lunch","evening"].map((k,i)=>{const v=d[k];return v?'<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+["☀","♫","☾"][i]+'</span><div><small>DAILY SOUNDTRACK · '+k.toUpperCase()+'</small><h2>'+esc(v.song||"추천 트랙")+'</h2></div></div><p class="music-artist">'+esc(v.artist||"")+' · '+esc(v.mood||"")+'</p><p>'+esc(v.description||"")+'</p>'+(v.searchUrl?'<a class="detail-source-link" href="'+esc(v.searchUrl)+'" target="_blank" rel="noopener">음악 검색하기 ↗</a>':"")+'</section>':""}).join("")+'</div>';
    if(type==="history")return '<div class="detail-feature-grid">'+["morning","lunch","evening"].map((k,i)=>{const v=d[k];return v?'<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+["Ⅰ","Ⅱ","Ⅲ"][i]+'</span><div><small>HISTORY NOTE · '+k.toUpperCase()+'</small><h2>'+esc(v.title||"")+'</h2></div></div><p>'+esc(v.description||"")+'</p></section>':""}).join("")+'</div>';
    if(type==="quiz")return '<section class="quiz-feature"><small>DAILY BRAIN BREAK</small><h2>'+esc(d.question||"오늘의 퀴즈")+'</h2><div class="quiz-answer"><b>정답　'+esc(d.answer||"")+'</b></div><p>'+esc(d.explanation||"")+'</p></section>';
    if(type==="shopping")return '<div class="detail-feature-grid">'+["morning","lunch","evening"].map((k,i)=>{const v=d[k];return v?'<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+["01","02","03"][i]+'</span><div><small>SMART FINDS · '+k.toUpperCase()+'</small><h2>'+esc(v.item||"추천 아이템")+'</h2></div></div><p>'+esc(v.description||"")+'</p>'+(v.criteria?'<p class="detail-note">선택 기준 · '+esc(v.criteria)+'</p>':"")+'</section>':""}).join("")+'</div>';
    if(type==="recommendation")return '<div class="detail-feature-grid">'+[["restaurant","GOURMET","식당","♨"],["travelDestination","JOURNEY","여행","⌖"],["accommodation","STAY","숙소","⌂"]].map(([k,label,ko,ico])=>{const v=d[k];return v?'<section class="meal-feature"><div class="meal-feature-head"><span class="meal-icon">'+ico+'</span><div><small>LOCAL DISCOVERY · '+label+'</small><h2>'+esc(v.name||ko)+'</h2></div></div><p>'+esc(v.description||"")+'</p></section>':""}).join("")+'</div>';
    if(type==="weather")return '<div class="weather-feature"><small>WEATHER NOTE · '+esc(d.location||"오늘의 지역")+'</small><h2>'+esc(d.condition||"날씨 정보")+'</h2><p class="weather-temp">'+(d.temperature?esc(d.temperature.minC)+"°C — "+esc(d.temperature.maxC)+"°C":"기온 정보 확인")+'</p><p>'+esc(d.advice||"")+'</p>'+(d.precipitationProbability!==undefined?'<span>강수 확률 '+esc(d.precipitationProbability)+'%</span>':"")+'</div>'+(d.source?'<p class="detail-source">정보 출처: '+esc(d.source)+(d.sourceUrl?' · <a href="'+esc(d.sourceUrl)+'" target="_blank" rel="noopener">원문 확인</a>':"")+'</p>':"");
    return Object.entries(d).filter(([k])=>!["title","summary"].includes(k)).map(([k,v])=>field(k,v)).join("");
  }
  function contentHtml(x){
    const k=x.content_type,meta=names[k]||["라이프","AIDAILY LIFE","오늘의 라이프 콘텐츠","✦"],d=x.content||{};
    const body=structuredBody(k,d);
    return '<article class="magazine-detail detail-kind-'+esc(k)+'"><div class="detail-topic-visual"><span>'+esc(meta[3])+'</span><small>'+esc(meta[1])+' · DAILY EDITION</small></div><div class="detail-content"><div class="detail-top"><a href="/daily/'+esc(k)+'">← '+esc(meta[0])+' 목록</a><small>'+esc(x.content_date||"")+'</small></div><div class="detail-eyebrow">'+esc(meta[1])+'</div><h1>'+esc(x.title||d.title||"오늘의 "+meta[0])+'</h1><p class="detail-summary">'+esc(x.summary||d.summary||"")+'</p><div class="detail-body">'+body+'</div><div class="detail-bottom"><a href="/">AIdaily 홈으로 ↗</a><span> AIDAILY · DAILY EDITION</span></div></div></article>';
  }
  async function detailPage(id){
    const root=$("#lifeMagazine");if(!root)return;
    root.innerHTML='<div class="empty">매거진을 여는 중입니다…</div>';
    try{const x=await get("/api/public/daily/"+encodeURIComponent(id));root.innerHTML=contentHtml(x)}
    catch(e){root.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}
  }
  const path=location.pathname,detail=path.match(/^\/content\/([^/]+)$/),topic=path.match(/^\/daily\/([^/]+)$/);
  if(detail)detailPage(decodeURIComponent(detail[1]));
  else if(topic&&names[topic[1]])topicPage(topic[1]);
  else home();
})();