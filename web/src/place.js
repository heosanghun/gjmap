// 말이나 글로 건물을 찾는다. 건물명(줄임말, 영문 읽기 포함), 동 번호, 지번 주소, 동 이름을 알아듣는다 (순수 함수)
const LET={a:'에이',b:'비',c:'씨',d:'디',e:'이',f:'에프',g:'지',h:'에이치',i:'아이',j:'제이',k:'케이',l:'엘',m:'엠',n:'엔',o:'오',p:'피',q:'큐',r:'알',s:'에스',t:'티',u:'유',v:'브이',w:'더블유',x:'엑스',y:'와이',z:'제트'}
const DG={영:0,공:0,일:1,이:2,삼:3,사:4,오:5,육:6,륙:6,칠:7,팔:8,구:9},UN={십:10,백:100,천:1000}
// 천사백이십 -> 1420, 삼칠삼 -> 373
export const sino=s=>/[십백천]/.test(s)?[...s].reduce((r,c)=>c in UN?[r[0]+(r[1]||1)*UN[c],0]:[r[0],DG[c]],[0,0]).reduce((a,b)=>a+b):+[...s].map(c=>DG[c]).join('')
const SN='[영공일이삼사오육륙칠팔구십백천]+',num=s=>s.replace(new RegExp(SN,'g'),x=>sino(x))
// 이름 고르기: 띄어쓰기, 기호, 긴 표현을 한 가지로 맞춘다
export const canon=s=>s.toLowerCase().replace(/\(주\)|㈜|주식회사|\(유\)|유한회사|재단법인|사단법인/g,'').replace(/[^0-9a-z가-힣]/g,'').replace(/[a-z]/g,c=>LET[c]).replace(/씨/g,'시').replace(/광역시|특별자치시/g,'시').replace(/청사$/,'청').replace(/여자고등학교/g,'여고').replace(/여자중학교/g,'여중').replace(/초등학교/g,'초').replace(/고등학교/g,'고').replace(/중학교/g,'중').replace(/대학교/g,'대').replace(/제(?=\d+(동|단지|차|호))/g,'')
const AL=[['카이스트','한국과학기술원'],['지스트','광주과학기술원'],['엘에이치','한국토지주택공사'],['코레일','한국철도공사'],['정부청사','정부대전청사'],['정부종합청사','정부대전청사'],['정부청사','정부세종청사'],['정부종합청사','정부세종청사']].map(p=>p.map(canon))
const jamo=s=>[...s].flatMap(c=>{const k=c.charCodeAt(0)-0xAC00;return k<0||k>11171?[c]:[k/588|0,100+(k%588/28|0),...(k%28?[200+k%28]:[])]})
const lev=(a,b,mx)=>{if(Math.abs(a.length-b.length)>mx)return 99;let p=b.map((_,i)=>i+1);p.unshift(0);for(let i=1;i<=a.length;i++){const c=[i];let lo=i;for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(c[j]<lo)lo=c[j]}if(lo>mx)return 99;p=c}return p[b.length]}
export function places(groups,city){
 const E=[],DO=new Map(),nm=new Map(),cut=new RegExp('^'+city+'(시(?!청))?')
 for(const g of groups)for(const k in g){const [x,y]=k.split('_').map(Number);g[k].forEach((a,n)=>{const w=a[2].split(' '),no=w.pop(),do_=w.pop()||'',gu=w.pop()||'',e={a,x,y,n,no,do:do_,gu};E.push(e);let d=DO.get(do_);if(!d)DO.set(do_,d=[]);d.push(e)
  if(a[0]){const c=canon(a[0]),b=canon(a[1]),q=c+(b&&!c.endsWith(b)?b:'');e.c=c;let l=nm.get(c);if(!l)nm.set(c,l={c,s:c.replace(cut,''),e:[],full:new Map()});l.e.push(e);if(q!==c||b)l.full.set(q,(l.full.get(q)||[]).concat(e))}})}
 const dn=[...DO.keys()].filter(d=>d.length>1).sort((a,b)=>b.length-a.length),names=[...nm.values()],big=(p,q)=>q.a[5]-p.a[5]||q.a[8]-p.a[8]
 // 앞에 붙은 시, 구(읍면), 동(리)을 떼어 낸다
 const head=q=>{let t=q.replace(/\s+/g,'').replace(new RegExp(`(로)(${SN})가`),(m,a,b)=>a+sino(b)+'가'),gu='',m;if(!dn.some(d=>t.startsWith(d)))t=t.replace(new RegExp(`^${city}(특별자치시|광역시|시)?(?=.*[동가로리])`),'')
  if(m=t.match(/^([가-힣]{1,2}구|[가-힣]{2,3}[읍면])(?=.)/)){if(E.some(e=>e.gu===m[1])){gu=m[1];t=t.slice(m[0].length)}}
  let d=dn.find(d=>t.startsWith(d)),rest=d?t.slice(d.length):'';if(!d&&(m=t.match(/^([가-힣]+?)제?(\d|[일이삼사오육칠팔구])동/))&&DO.has(m[1]+'동')){d=m[1]+'동';rest=t.slice(m[0].length)}
  return d?{gu,d,rest,e:DO.get(d).filter(e=>!gu||e.gu===gu)}:null}
 const near=(l,at)=>{const by=new Map();for(const e of l){const k=e.gu+e.do+(e.c||e.no);let g=by.get(k);if(!g)by.set(k,g=[]);g.push(e)}return[...by.values()].map(g=>g.sort(big)).sort((p,q)=>(p[0].a[5]<8)-(q[0].a[5]<8)||(at?Math.hypot(p[0].x+.5-at[0]/1000,p[0].y+.5-at[1]/1000)-Math.hypot(q[0].x+.5-at[0]/1000,q[0].y+.5-at[1]/1000):big(p[0],q[0])))}
 const byName=(q,at,only,fuzzy)=>{const c=canon(q),cc=c.replace(cut,'')||c;if(c.length<2)return null;const ok=l=>only?l.filter(e=>e.gu===only.gu&&e.do===only.do):l
  const vs=[c];for(const [k,v] of AL)if(c===k||cc===k)vs.push(v);if(new RegExp(`(${SN})(동|단지|차)`).test(c))vs.push(c.replace(new RegExp(`(${SN})(?=동|단지|차)`,'g'),x=>sino(x)));vs.push(...vs.map(v=>v.replace(/아파트/,'')).filter(v=>v.length>1&&!vs.includes(v)))
  const hit=[];for(const l of names){let s=0,es=l.e;for(const v of vs){const z=v===c?0:.1;let k=0,x=l.e
    if(l.c===v||l.s===v||l.c===cc||l.s.replace(/아파트$/,'')===v)k=6;else if(/역$/.test(v)&&l.c===v+'사')k=5.8;else if(l.full.has(v)){k=6;x=l.full.get(v)}else{const f=/\d(동|호)$/.test(v)&&[...l.full.keys()].find(w=>w.replace(/아파트/,'')===v.replace(/아파트/,'')||w.endsWith(v)&&v.length>5);if(f){k=5.5;x=l.full.get(f)}else if(l.c.startsWith(v)||l.s.startsWith(v))k=4;else if(l.c.endsWith(v))k=4.2;else if(v.length>2&&l.c.includes(v))k=2}
    if(k&&k-z>s){s=k-z;es=x}}if(s){es=ok(es);if(es.length)hit.push([s,l,es])}}
  if(!hit.length&&fuzzy&&c.length>3){const j=jamo(c),mx=Math.max(1,Math.floor(j.length*.16));let b=mx+1;for(const l of names){for(const [w,x] of[[l.c,l.e],[l.s,l.e],...(/\d(동|호)$/.test(c)?l.full:[])]){if(Math.abs(w.length-c.length)>1||(w.match(/\d+/g)||[]).join()!==(c.match(/\d+/g)||[]).join())continue;const v=lev(j,jamo(w),mx);if(v<b){b=v;hit.length=0}if(v===b&&v<=mx){const y=ok(x);if(y.length)hit.push([1.5,l,y])}}}}
  if(!hit.length)return null;const top=Math.max(...hit.map(h=>h[0])),g=[];let same=0;if(top>=5)same=g.push(...near(hit.filter(h=>h[0]===top).flatMap(h=>h[2]),at))
  hit.filter(h=>top<5||h[0]<top).sort((p,q)=>q[0]-p[0]||p[1].c.length-q[1].c.length||big(p[2][0],q[2][0])).forEach(h=>g.push(...near(h[2],at)))
  return{kind:'name',score:top,groups:g,len:c.length,same}}
 const find=(raw,at,fuzzy)=>{const q0=raw.replace(/(\d)\s+(?=\d)/g,'$1-').trim(),h=head(q0);let r=null
  if(h){const gs=[...new Set(h.e.map(e=>e.gu))];let rest=h.rest.replace(/(건물|주소|집)$/,'')
   if(!rest||/^(주민센터|행정복지센터)?$/.test(rest)&&!rest){const l=gs.map(g=>h.e.filter(e=>e.gu===g)).sort((a,b)=>b.length-a.length)[0];if(l){const md=k=>l.map(e=>e[k]).sort((a,b)=>a-b)[l.length>>1],x=md('x'),y=md('y');r={kind:'dong',score:6,gu:l[0].gu,do:h.d,x:x*1000+500,y:y*1000+500,groups:[]}}return r}
   const m=rest.replace(/^번지/,'').match(new RegExp(`^(산)?(\\d+|${SN})(?:번지)?(?:(?:-|다시|대시|에|의|하이픈|번지)?(\\d+|${SN})(?:번지|호)?)?(?:번지|호)?$`))
   if(m){const a=(m[1]||'')+num(m[2]),b=m[3]?num(m[3]):'',no=a+(+b?'-'+b:'');let l=h.e.filter(e=>e.no===no),other=null;if(!l.length){l=h.e.filter(e=>e.no.split('-')[0]===a);if(l.length){const s=e=>Math.abs((+e.no.split('-')[1]||0)-(+b||0)),mn=Math.min(...l.map(s));l=l.filter(e=>s(e)===mn);other=no}}
    return{kind:'addr',score:l.length?6:0,want:(h.gu?h.gu+' ':'')+h.d+' '+no,other,groups:l.length?[l.sort((p,q)=>big(p,q)||!p.c-!q.c)]:[]}}
   for(const g of gs){const x=byName(rest,at,{gu:g,do:h.d},fuzzy);if(x&&(!r||x.score>r.score))r=x}if(r)r.score=Math.min(r.score,r.score>=4?6:r.score)}
  const n=byName(q0,at,null,fuzzy);return n&&(!r||n.score>=r.score)?n:r}
 return{find,size:E.length}}
