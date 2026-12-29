import {CITIES,CITY,C,goCity} from './cities.js'
// 음성 조작. parse()는 말 -> 명령 목록(순수 함수), voice()는 마이크와 실행을 맡는다
const NUM={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12},NS='열두|열한|열|다섯|여섯|일곱|여덟|아홉|한|두|세|네|\\d{1,2}',num=s=>NUM[s]??+s
const D123={1:1,2:2,3:3,일:1,이:2,삼:3,원:1,투:2,쓰리:3,둘:2,셋:3,하나:1}
const ON=/켜|보여|보이게|표시|나타|띄워|틀어/,OFF=/꺼|끄|숨겨|숨기|없애|안보이|지워|가려|빼/,FIND=/찾아|찾기|찾고|검색|어디/
const MODES=[['수압',1],['압력',1],['유속',2],['속도',2],['관경',3],['굵기',3],['급수구역',4],['유량',0]]
const TOG=[['trans',/송수관|공급관/,'송수관'],['distr',/배수관/,'배수관'],['bld',/건물|빌딩/,'건물'],['str',/차선|신호등|표지판|가로등|횡단보도/,'차선과 신호등'],['roads',/도로/,'도로'],['sat',/위성|항공사진/,'위성사진'],['tree',/나무|숲/,'나무'],['bd',/경계|테두리/,'경계'],['lab',/이름표|라벨|이름|글자/,'이름표'],['sun',/햇빛|햇볕|태양/,'시각에 맞춘 햇빛'],['q',/그늘|그림자/,'고품질 그늘']]
// 배수지 이름: "제1배수지"는 "1배수지", "제일 배수지"로도 듣는다
const tankIs=(t,x)=>{const n=x.replace(/\s/g,''),b=n.replace(/\d?배수지$/,''),m=n.match(/^제?(\d)배수지$/);return m?new RegExp(`(^|[^\\d가-힣]|제|세종)(${m[1]}|${'영일이삼사오육칠팔구'[m[1]]})배수지`).test(t):t.includes(n)||t.includes(b+'배수지')}
export function parse(raw,ctx){
 let t=raw.toLowerCase().replace(/[.,!?~·"'%]/g,m=>m==='%'?'퍼센트':'').replace(/\s+/g,''),o=[],m;const has=r=>r.test(t),amt=has(/많이|크게돌|확|훨씬|더욱/)?2.2:has(/조금|살짝|약간/)?.4:1
 if(has(/마이크(를)?(꺼|끄|종료)|그만들어|음성(을)?(꺼|끄|종료)|음성인식(을)?(꺼|끄)/))return[{k:'mic'}]
 if(has(/도움말|명령어|사용법|뭐라고말|할수있는말/))return[{k:'help'}]
 if(has(/화면만|지도만/))return[{k:'clean',on:!has(/해제|취소|그만/)}]
 if(has(/메뉴|패널/))return[{k:'menu',on:!has(/접|닫|꺼|끄|숨|없애|치워/)}]
 if(has(FIND)){const q=raw.replace(/[.,!?]/g,'').replace(/\s*(을|를|이|가|은|는)?\s*(좀\s*)?(찾아|찾기|찾고|검색|어디).*$/,'').replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,'').trim();if(q)return[{k:'find',q}]}
 // 장소
 const go=has(/이동|가자|가줘|가봐|가보|로가|데려|보여|비춰|날아|선택|열어/);let place=false
 const at=ctx.areas.findIndex(a=>t.includes(a.gu)),area=at<0?null:ctx.areas[at].id,dong=ctx.areas.findIndex(a=>t.includes(a.dong.replace(/[동읍면]$/,'')))
 const tn=t.replace(ctx.gu,'') // 해운대구의 '대구'처럼 구 이름에 든 도시 이름은 뺀다
 for(const c of ctx.others)if(tn.includes(c.name)&&go){o.push({k:'city',id:c.id});return o}
 m=t.match(/(에이|a|비|b|삐|v)(?:소?블[록럭])?-?(1|2|3|일|이|삼|원|투|쓰리|둘|셋|하나)(?!\d|0|시|분|퍼)/);let blk=-1
 if(m&&!(/^(비|삐)$/.test(m[1])&&/^(일|이)$/.test(m[2])&&!has(/블[록럭]|누수|반전|정상|이동|보여|가/)))blk=ctx.blocks.indexOf((/에이|a/.test(m[1])?'A':'B')+D123[m[2]])
 if(blk<0&&(m=t.match(/(?:([1-6])번?째?|(첫|두|세|네|다섯|여섯)번째?)소?블[록럭]|소?블[록럭]([1-6])번?/))){let n=+(m[1]||m[3]||0)||{첫:1,두:2,세:3,네:4,다섯:5,여섯:6}[m[2]];blk=area?ctx.blocks.indexOf(area+n):n-1}
 if(blk>=0&&blk<ctx.blocks.length){o.push({k:'block',i:blk});place=true}
 if(!place)for(const [i,x] of ctx.tanks.entries())if(tankIs(t,x)){o.push({k:'tank',i});place=true;break}
 if(!place)for(const [i,x] of ctx.plants.entries())if(t.includes(x)||t.includes(x.replace(/(아리수)?정수(장|센터)$/,'')+'정수')||t.includes(x.replace(/정수(장|센터)$/,'')+'정수')){o.push({k:'plant',i});place=true;break}
 if(!place)for(const [i,x] of (ctx.boosters||[]).entries())if(t.includes(x.replace(/\s/g,''))){o.push({k:'boost',i});place=true;break}
 if(!place&&has(/교차로|사거리|네거리|거리(보기|모습|풍경)|신호등(보러|으로|쪽)/)&&(go||has(/보기|모습|풍경/))){o.push({k:'cross'});place=true}
 if(!place&&ctx.peak?.re.test(t)){o.push({k:'mt'});place=true}
 if(!place&&(has(/전체|전부다|처음(으로|화면)|초기화면|도시전체/)||new RegExp(ctx.city+'(광역시|특별자치시|특별시|시)?(으로|로|를|을)?(보여|이동|가)').test(t))&&!TOG.some(x=>has(x[1]))){o.push({k:'all'});place=true}
 // 누수, 유향 반전, 정상
 const sc=has(/누수|물새|새는/)&&!has(/누수(를)?(꺼|끄|멈|중지|해제)/)?'leak':has(/유향|반전|역류|거꾸로흐/)?'rev':has(/정상(상태|으로|보기|운영|$|보여|재생)|누수(를)?(꺼|끄|멈|중지|해제)/)&&!has(/산정상/)?'base':null
 if(sc){if(!place&&area){o.push({k:'block',i:ctx.blocks.indexOf(area+'1')});place=true}o.push({k:'scen',s:sc})}
 if(!place&&(has(/생활권/)&&(at>=0||dong>=0)||dong>=0&&go)){o.push({k:'area',i:at>=0?at:dong});place=true}
 if(!place&&(m=t.match(ctx.gu))&&t.replace(ctx.gu,'').replace(new RegExp('^'+ctx.city+'(특별자치시|특별시|광역시|시)?'),'').replace(/로|으로|를|을|좀|이동|가자|가줘|가|보여|줘|해|주세요|봐|비춰/g,'').length<2){o.push({k:'gu',g:m[0]});place=true}
 // 시각
 let tm=false
 if(m=t.match(new RegExp(`(${NS})시간(뒤|후|앞|이후|전|이전)`))){o.push({k:'dt',v:num(m[1])*(/전/.test(m[2])?-1:1)});tm=true}
 else if(m=t.match(new RegExp(`(오전|오후|새벽|아침|저녁|밤|낮)?(${NS})시(?!간)(?:(\\d{1,2})분|(반))?`))){let h=num(m[2]);if(/오후|저녁|낮/.test(m[1]||'')&&h<12&&!(m[1]==='낮'&&h>6))h+=12;if(m[1]==='밤')h=h===12?0:h>=6&&h<12?h+12:h;if(/오전|새벽/.test(m[1]||'')&&h===12)h=0;if(h<=24){o.push({k:'time',h:h%24+(m[3]?+m[3]/60:m[4]?.5:0)});tm=true}}
 else if(has(/정오/)){o.push({k:'time',h:12});tm=true}else if(has(/자정/)){o.push({k:'time',h:0});tm=true}
 else if(has(/야경|밤(으로|에|풍경|모습|보여|이)|한밤/)){o.push({k:'time',h:21,sun:true});tm=true}
 else if(has(/노을|해질|석양/)){o.push({k:'time',h:17.6,sun:true});tm=true}
 else if(has(/낮(으로|에|풍경|모습|보여)|대낮/)){o.push({k:'time',h:13,sun:true});tm=true}
 // 땅 파기
 if(has(/덮어|덮기|메워|땅(을)?닫/))o.push({k:'cut',on:false});else if(has(/땅.{0,3}(파|열)|파서|굴착|땅속|지하(를)?(보|열)|단면/))o.push({k:'cut',on:true})
 // 비침, 흐리게
 const pc=(m=t.match(/(\d{1,3})(퍼센트|프로)/))?Math.min(+m[1],100)/100:has(/절반|반만|중간/)?.5:has(/최대|완전히|끝까지/)?1:has(/최소/)?0:null
 const sl=has(/비침|투시|비치게|비쳐/)?'xr':has(/흐리|투명|흐림|희미|선명|또렷/)?'gh':null
 if(sl){const clear=has(/선명|또렷/),dn=has(/내려|낮춰|줄여|덜|약하게/)||has(OFF),up=has(/올려|높여|늘려|더|강하게/);o.push({k:'slide',id:sl,...(pc!==null?{v:clear?1-pc:pc}:clear?{v:0}:has(OFF)?{v:0}:dn?{d:-.25}:up?{d:.25}:{v:sl==='xr'?1:.7})})}
 // 색 보기
 if(!sl)for(const [w,i] of MODES)if(t.includes(w)&&!(w==='속도'&&/돌|재생/.test(t))){o.push({k:'mode',i});break}
 // 켜고 끄기: 앞말마다 가장 가까운 뒤쪽 동사를 따른다
 if(!sl)for(const [id,r,n] of TOG){const q=t.match(r);if(!q)continue;if(id==='trans'&&has(/송수관색/))continue;const s=t.slice(q.index),a=s.search(ON),b=s.search(OFF);if(a<0&&b<0)continue;if(id==='bld'&&place&&b<0)continue;o.push({k:'tog',id,n,on:b<0||a>=0&&a<b})}
 if(has(/출처|정확도/))o.push({k:'src'})
 if(has(/닫아|닫기|창(을)?(꺼|끄|없)|정보(를|창)?(꺼|끄|닫|없)|선택(을)?해제|취소/)&&!o.length)o.push({k:'close'})
 // 화면 움직이기
 const L=has(/왼쪽|좌측|좌로|왼편/),Rr=has(/오른쪽|우측|우로|오른편/),rot=has(/돌려|돌아|회전|돌리|빙글|한바퀴/),mv=!place&&!sl
 if(has(/멈춰|멈추|정지|스톱|그만|일시중지/)&&!sc)o.push({k:'stop'})
 else if(rot&&!sc){if(has(/계속|빙글|한바퀴|자동/)||!L&&!Rr)o.push({k:'spin',v:L?1:-1});else o.push({k:'cam',az:(L?1:-1)*.7*amt})}
 else if(has(/재생|시간(을)?(흐르|돌|움직)|물(을)?(흘려|흐르게)|시작/)&&!sc&&!tm)o.push({k:'play'})
 if(has(/확대|가까이|줌인|당겨|다가|크게보/))o.push({k:'cam',z:1/(1+.8*amt)});else if(has(/축소|멀리|줌아웃|물러|작게보|뒤로빠/))o.push({k:'cam',z:1+.8*amt})
 if(has(/지도처럼|지도로보|지도보기/))o.push({k:'cam',pol:.03,face:0});else if(has(/위에서|내려다|수직|평면/))o.push({k:'cam',pol:.03});else if(has(/옆에서|눕혀|낮게|비스듬|지평|땅높이/))o.push({k:'cam',pol:has(/비스듬/)?.85:1.32})
 if(m=t.match(/(북|동|남|서)쪽(을|으로)?(봐|바라|보기|보여|향)/))o.push({k:'cam',face:{북:0,동:-Math.PI/2,남:Math.PI,서:Math.PI/2}[m[1]]})
 else if(mv&&(m=t.match(/(북|동|남|서)쪽/)))o.push({k:'cam',wx:{동:.5,서:-.5}[m[1]]*amt||0,wy:{북:.5,남:-.5}[m[1]]*amt||0})
 if(mv&&!rot){const f=has(/위로|위쪽|앞으로|앞쪽|전진/)&&!tm?1:has(/아래로|아래쪽|뒤로|뒤쪽|후진/)&&!has(/뒤로빠/)?-1:0;if((L||Rr||f)&&!sl)o.push({k:'cam',r:(Rr?1:L?-1:0)*.45*amt,f:f*.45*amt})}
 // 남은 말은 장소 이름으로 본다
 if(!o.length&&go){const q=raw.replace(/[.,!?]/g,'').replace(/\s*(으로|로|에|을|를)?\s*(좀\s*)?(이동|가자|가\s?줘|가\s?봐|가\s?보|데려|보여|비춰|날아|선택|열어|가$).*$/,'').trim();if(q.length>1)o.push({k:'find',q})}
 return o}
// "시청으로 이동하고 확대해줘" -> 장소 말, 남은 말
const VERB='이동|가자|(?<!로\\s?[\\d일이삼사오육칠])(?:가\\s?줘|가\\s?주세요|가\\s?봐|가\\s?보)|갈래|가고\\s?싶|데려|데리고|안내|보여|비춰|날아|선택|열어|찾아|찾기|찾고|검색|어디|가$'
export function target(raw){const s=raw.replace(/[.,!?~"']/g,' ').replace(/\s+/g,' ').trim(),m=s.match(new RegExp(`^(.+?)\\s*(?:좀|한번|빨리)?\\s*(${VERB})(.*)$`)),fix=q=>q.replace(/^(저기|여기|음|어|그럼|이제|자)\s+/,'').replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,'').trim();if(!m)return{q:[fix(s)],verb:false,rest:''}
 const q=fix(m[1].replace(/\s*(좀|한번|빨리)$/,'')),c=q.replace(/\s*(쪽)?(으로|로|에|을|를|은|는|이|가)$/,'').trim();return{q:c&&c!==q?[c,q]:[q],verb:true,rest:m[3]}}
const WORDS=new RegExp([...MODES.map(m=>m[0]),...TOG.map(t=>t[1].source),'수도관|색|전체|화면|도시|시간|낮|밤|야경|지도|지하|땅속?|상황|상태|정상|누수|유향|반전|왼쪽|오른쪽|위쪽?|아래쪽?|앞|뒤|[동서남북]쪽|조금|더|많이|다시|교차로|사거리|도움말|명령어|출처'].join('|'),'g')
const ro=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return w+(/[136]$/.test(w)&&!/3$/.test(w)?(/6$/.test(w)?'으로':'로'):/3$/.test(w)?'으로':c>=0&&c<11172&&c%28&&c%28!==8?'으로':'로')}
export const HELP=[['장소',''],['건물',''],['화면','"확대", "조금 멀리", "왼쪽으로 이동", "오른쪽으로 돌려", "위에서 보기", "지도처럼 보기", "교차로 보기", "북쪽 봐", "계속 돌려", "멈춰"'],['소블록','"B2 누수 보여줘", "유향 반전", "정상으로"'],['색','"수압 보여줘", "유량", "유속", "관경", "급수구역"'],['표시','"건물 꺼", "이름표 켜", "도로 숨겨", "신호등 꺼", "송수관 꺼", "배수관 켜", "경계 꺼", "그늘 꺼"'],['땅속','"땅 파서 보기", "다시 덮어", "비침 50%", "도시 더 흐리게"'],['시간','"오후 3시", "두 시간 뒤", "재생", "멈춰", "야경 보여줘"'],['메뉴','"메뉴 열어", "메뉴 접어", "화면만 보기"'],['기타','"출처 보여줘", "닫아", "도움말", "마이크 꺼"']]
export function voice(A,I){const {N,M,st}=A,$=s=>document.querySelector(s),btn=$('#mic'),cap=$('#say'),ctx={blocks:N.blocks.map(b=>b.id),tanks:N.tanks.map(t=>t.name),plants:N.plants.map(p=>p.name),boosters:(N.boosters||[]).map(b=>b.name),areas:N.areas,city:C.name,others:Object.keys(CITIES).filter(k=>k!==CITY).map(k=>({id:k,name:CITIES[k].name})),peak:C.peak,gu:new RegExp(Object.keys(M.base.gu).sort((a,b)=>b.length-a.length).flatMap(k=>/[읍면]$/.test(k)?[k,k.slice(0,-1)+'(?=으?로|을|를|보여|이동|가자|가줘|$)']:[k]).join('|'))}
 let hide;const say=(h,r,keep)=>{cap.replaceChildren();if(h){const b=document.createElement('b');b.textContent=h;cap.append(b)}if(r){const s=document.createElement('span');s.textContent=r;cap.append(s)}cap.hidden=false;clearTimeout(hide);if(!keep)hide=setTimeout(()=>{on?say('','듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',true):cap.hidden=true},5000)}
 const set=(e,v)=>{if(e.type==='checkbox')e.checked=v;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},click=s=>$(s).click(),cen=r=>{const xs=r.map(p=>p[0]),ys=r.map(p=>p[1]);return[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2]}
 const clock=()=>$('#clock').textContent,cur=()=>{const b=$('#views [data-b][aria-pressed=true]');return b?+b.dataset.b:-1},uncut=()=>{if(st.cut)click('#cut')}
 const cam=c=>{uncut();const v=A.view(),d=v.d,s=Math.sin(v.az),k=Math.cos(v.az);if(c.z)v.d*=c.z;if(c.az)v.az+=c.az;if(c.pol)v.pol=c.pol;if(c.face!==undefined){const x=c.face-v.az;v.az+=Math.atan2(Math.sin(x),Math.cos(x))}v.x+=((c.r||0)*k-(c.f||0)*s+(c.wx||0))*d;v.y+=((c.r||0)*s+(c.f||0)*k+(c.wy||0))*d;A.glide(v);return c.z?(c.z<1?'확대했습니다':'축소했습니다'):c.az?'화면을 돌렸습니다':c.pol?'보는 각도를 바꿨습니다':c.face!==undefined?'보는 방향을 바꿨습니다':'화면을 옮겼습니다'}
 let last=null;const told=(r,i)=>{if(r.kind==='dong')return`${r.gu} ${ro(r.do)} 이동했습니다`.trim();const [e]=r.groups[i],a=e.a,n=r.same||r.groups.length,ad=e.no?a[2]+'번지':a[2].trim(),w=a[0]?`${(a[0]+' '+(r.kind==='name'?a[1]:'')).trim()} (${ad})`:ad;return(r.other&&!i?`${r.want}번지에는 건물 자료가 없어 가까운 `:'')+w+(a[0]?' 건물로':'로')+' 이동했습니다'+(n>1&&r.kind==='name'?`. 비슷한 곳이 ${n-1}곳 더 있습니다. "다음"이라고 하면 보여 드립니다`:'')}
 // 말 하나를 명령으로: 장소가 뚜렷하면 장소가 먼저, 아니면 메뉴 명령
 const PL=/^(block|tank|plant|boost|area|all|gu|cross|mt|city|scen)$/,decide=async raw=>{const t=raw.replace(/[\s.,!?]/g,'');if(/^(그?다음|다른)(곳|데|거|건물|장소)?(을|를|으로|로)?(보여줘|보여주세요|이동|이동해줘|가줘|가자)?$/.test(t))return{cs:[{k:'next'}],s:9}
  const p=parse(raw,ctx),cmd=p.filter(c=>c.k!=='find'),g=target(raw);if(cmd.some(c=>/^(mic|help|menu|clean)$/.test(c.k)))return{cs:p,s:9}
  const ci=cmd.find(c=>c.k==='city');if(ci&&new RegExp('^'+CITIES[ci.id].name+'(특별자치시|특별시|광역시|시)?(화면|지도|전체|도시)?$').test(g.q[0].replace(/\s+/g,'')))return{cs:[ci],s:9}
  const q0=g.q[0].replace(/\s+/g,''),whole=!q0.replace(ctx.gu,'').replace(new RegExp('^'+C.name+'(특별자치시|특별시|광역시|시)?'),''),left=whole?'':q0.replace(WORDS,'').replace(ctx.gu,'').replace(C.name,'').replace(/시$/,'');if(cmd.length&&(!g.verb&&!/[동가리]\s*(산\s*)?[\d일이삼사오육칠팔구십백천]/.test(raw)||!left||cmd.some(c=>PL.test(c.k))&&(/배수지|정수장|가압장|블[록럭]|생활권|누수|반전|교차로|사거리/.test(q0)||N.areas.some(a=>a.dong===q0))))return{cs:p,s:9}
  if(q0.length<2)return{cs:cmd,s:cmd.length?9:0}
  let r=null,q=g.q[0];for(const x of g.q){const y=await I.place(x,g.verb);if(y&&(!r||y.score>r.score)){r=y;q=x}}
  const sc=r?.score||0,sure=r&&(r.kind!=='name'||sc>=5.5||sc>=4&&r.len>=4);if(cmd.length&&!sure)return{cs:cmd,s:9}
  if(!g.verb&&!(r&&(r.kind!=='name'||sc>=5.5&&r.len>=3||sc>=4&&r.len>=5)))return{cs:[],s:0}
  return{cs:[{k:'find',q,r},...(g.rest?parse(g.rest,ctx).filter(c=>c.k!=='find'):[])],s:sc>=4||r?.kind==='addr'&&sc?9:.5+sc}}
 const run=async c=>{switch(c.k){
  case'block':uncut();click(`#views [data-b="${c.i}"]`);return`소블록 ${ro(ctx.blocks[c.i])} 이동했습니다`
  case'area':uncut();click(`#views [data-v="${c.i}"]`);return`${N.areas[c.i].gu} 생활권으로 이동했습니다`
  case'all':uncut();click('#views [data-v="all"]');return`${C.name} 전체를 보여 드립니다`
  case'gu':{uncut();I.clear();const g=Object.keys(M.base.gu).find(k=>k.startsWith(c.g)),[x,y]=cen(M.base.gu[g][0]);A.go(x,y,9500,.8,.3);return`${ro(g)} 이동했습니다`}
  case'tank':case'plant':{uncut();I.clear();const p=(c.k==='tank'?N.tanks:N.plants)[c.i];A.go(p.p[0],p.p[1],c.k==='tank'?520:900,.9,.4);return p.ext?`${p.name} 물이 들어오는 자리로 이동했습니다. 정수장은 시 밖에 있습니다`:`${ro(p.name)} 이동했습니다`}
  case'boost':{uncut();I.clear();const p=N.boosters[c.i];A.go(p.p[0],p.p[1],260,.95,.4);return`${ro(p.name)} 이동했습니다`}
  case'cross':{const n=I.cross();return n?`가까운 교차로로 이동했습니다. ${n}`:'신호 교차로를 찾지 못했습니다'}
  case'mt':uncut();I.clear();A.go(...C.peak.at);return`${ro(C.peak.name)} 이동했습니다`
  case'city':setTimeout(()=>goCity(c.id,!document.body.classList.contains('clean')),700);return`${CITIES[c.id].name} 화면을 엽니다`
  case'find':{uncut();const r=c.r;if(!r||!r.score)return r?.kind==='addr'?`${r.want}번지에는 건물 자료가 없습니다`:`"${c.q}" 이름의 건물이나 주소를 찾지 못했습니다`;last={r,i:0};I.visit(r);return told(r,0)}
  case'next':{if(!last||last.r.groups.length<2)return'이어서 보여 드릴 다른 곳이 없습니다';uncut();last.i=(last.i+1)%last.r.groups.length;I.visit(last.r,last.i);return told(last.r,last.i)}
  case'scen':{let i=cur(),n='';if(i<0){i=0;run({k:'block',i});n=`소블록 ${ctx.blocks[0]}에서 `}A.scenario(i,c.s);I.block(i);return n+{leak:'누수 상황을 보여 드립니다',rev:'유향 반전 상황을 보여 드립니다',base:'정상 상태로 돌렸습니다'}[c.s]}
  case'mode':click(`#mode [data-m="${c.i}"]`);return`수도관을 ${['유량','수압','유속','관경','급수구역'][c.i]} 색으로 보여 드립니다`
  case'tog':set($(`#left [data-k="${c.id}"]`),c.on);return`${c.id==='trans'&&N.mains_virtual?'배수지 공급관':c.n} ${c.on?'켬':'끔'}`
  case'slide':{const e=$('#'+c.id),v=Math.max(0,Math.min(1,c.v??+e.value+c.d));set(e,v);return`${c.id==='xr'?'수도관 비침':'도시 흐리게'} ${Math.round(v*100)}%`}
  case'cut':if(st.cut!==c.on)click('#cut');return c.on?'화면 가운데 땅을 팠습니다':'땅을 다시 덮었습니다'
  case'time':case'dt':{if(c.sun)set($('#left [data-k="sun"]'),true);const h=((c.k==='dt'?st.h+c.v:c.h)%24+24)%24;set($('#hour'),h);return`시각을 ${clock()}로 맞췄습니다`}
  case'play':if(!st.play)click('#play');return'시간을 재생합니다'
  case'stop':if(st.play)click('#play');A.halt();return'멈췄습니다'
  case'spin':uncut();A.halt();st.spin=c.v;return'화면을 계속 돌립니다. "멈춰"라고 하면 섭니다'
  case'src':click('#src');return'출처를 보여 드립니다'
  case'menu':I.menu(c.on);return c.on?'메뉴를 열었습니다':'메뉴를 접었습니다'
  case'clean':I.clean(c.on);return c.on?'화면만 보여 드립니다. "메뉴 열어"라고 하면 다시 나옵니다':'메뉴를 다시 보여 드립니다'
  case'close':I.clear();return'닫았습니다'
  case'help':I.panel(`<h2>음성 명령</h2><dl class="vh">${HELP.map(([a,b])=>[a,a==='장소'?`"B2 보여줘", "${N.areas[0].gu} 생활권으로 가", "${N.tanks[0].name}로 이동", "${C.name} 전체", "${ctx.others[0].name} 보여줘"`:a==='건물'?C.say:b]).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p class="note">비슷하게 말해도 알아듣습니다. "B2 누수 보여 주고 확대해 줘"처럼 이어서 말해도 됩니다. 키보드 M으로도 마이크를 켜고 끕니다.</p><p class="note">말소리는 브라우저의 음성 인식 기능이 글자로 바꿉니다. 크롬과 엣지는 이때 소리를 자기 회사 서버로 보냅니다. 이 사이트는 소리를 저장하지 않습니다.</p>`);return'할 수 있는 말을 보여 드립니다'
  case'mic':stop();return'마이크를 껐습니다'
  default:return cam(c)}}
 const command=async(alts,quiet)=>{let best=alts[0].trim(),cs=[],b=0;for(const a of alts){const d=await decide(a.trim());if(d.s>b){b=d.s;best=a.trim();cs=d.cs}if(b>=9)break}
  if(!cs.length){say(best,'알아듣지 못한 명령입니다. "도움말"이라고 말해 보세요.');return[]}const out=[];for(const c of cs)out.push(await run(c));say(best,out.join(', '));return cs}
 // 마이크
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let on=false,rec=null,fail=0,q=Promise.resolve()
 const paint=()=>{btn.setAttribute('aria-pressed',on);btn.setAttribute('aria-label',on?'마이크 끄기':'마이크 켜기');btn.title=on?'마이크 끄기 (M)':'음성으로 조작하기 (M)'}
 const stop=()=>{on=false;paint();try{rec?.stop()}catch{}rec=null;cap.hidden=true}
 const start=()=>{if(!SR){say('','이 브라우저는 음성 인식을 지원하지 않습니다. 크롬이나 엣지에서 열어 주세요.');return}on=true;fail=0;paint();listen();I.load().catch(()=>{});say('','듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',true)}
 const listen=()=>{const r=rec=new SR();r.lang='ko-KR';r.continuous=true;r.interimResults=true;r.maxAlternatives=4;const done=new Set()
  r.onresult=e=>{if(rec!==r)return;fail=0;for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(!x.isFinal){say(x[0].transcript.trim(),'',true);continue}if(done.has(i))continue;done.add(i);const a=Array.from(x,y=>y.transcript).filter(s=>s.trim());if(a.length)q=q.then(()=>command(a)).catch(err=>{console.error(err);say(a[0],'명령을 실행하지 못했습니다.')})}}
  r.onerror=e=>{if(rec!==r)return;const m={'not-allowed':'마이크 사용이 막혀 있습니다. 주소창 왼쪽의 사이트 설정에서 마이크를 허용해 주세요.','service-not-allowed':'브라우저가 음성 인식을 막았습니다. 크롬이나 엣지에서 열어 주세요.','audio-capture':'마이크를 찾지 못했습니다. 마이크 연결을 확인해 주세요.','language-not-supported':'이 브라우저는 한국어 음성 인식을 지원하지 않습니다.'}[e.error];if(m){stop();say('',m)}else if(e.error==='network'&&++fail>2){stop();say('','음성 인식 서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.')}}
  r.onend=()=>{if(on&&rec===r)setTimeout(()=>on&&rec===r&&listen(),250+fail*600)};try{r.start()}catch(err){console.error(err);stop();say('','마이크를 켜지 못했습니다. 다시 눌러 주세요.')}}
 btn.onclick=()=>on?stop():start();addEventListener('keydown',e=>{if(e.key.toLowerCase()==='m'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&!/^(search|text)$/.test(e.target.type||''))btn.click()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&on)stop()});paint()
 return{command:s=>command([s]),parse:s=>parse(s,ctx)}}
