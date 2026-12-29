import * as THREE from 'three'
// 3D 화면을 만들고, 그래픽 장치가 멈추면 가벼운 설정으로 다시 연다
const get=k=>{try{return sessionStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{v?sessionStorage.setItem(k,v):sessionStorage.removeItem(k)}catch{}}
// 3D가 멈춘 적이 있는 컴퓨터는 크롬을 다시 켠 뒤에도 7일 동안 가볍게 연다. hi는 빠르다고 확인된 뒤에만 켠다
const past=(k,ms)=>{try{return Date.now()-(+localStorage.getItem(k)||0)<ms}catch{return false}},mark=(k,on=true)=>{try{on?localStorage.setItem(k,String(Date.now())):localStorage.removeItem(k)}catch{}}
export const Q={lite:get('lite')==='1'||past('gl-bad',6048e5)||past('gl-open',6e5),hi:false}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
export class GLError extends Error{}
export async function renderer(canvas,say){let R=null,why='';canvas.addEventListener('webglcontextcreationerror',e=>{if(e.statusMessage)why=e.statusMessage})
 for(const [ms,powerPreference] of [[0,'high-performance'],[500,'default'],[1500,'low-power']]){if(ms){Q.lite=true;mark('gl-bad');say('3D 화면을 다시 여는 중');await wait(ms)}try{R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference});break}catch(e){console.warn(e.message)}}
 if(!R)throw new GLError(why)
 let leaving=false;mark('gl-open')
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(leaving)return;const n=+get('lost')||0;set('lite','1');mark('gl-bad');set('lost',String(n+1));if(n<1)setTimeout(()=>location.reload(),1200);else help('그래픽 장치가 멈췄습니다','키보드의 F5를 눌러 주세요. 가벼운 설정으로 다시 엽니다.')})
 // 도시를 바꾸거나 떠날 때 그래픽 메모리를 바로 비운다. 뒤로 가기로 돌아오면 새로 연다
 addEventListener('pagehide',()=>{leaving=true;mark('gl-open',false);R.forceContextLoss()});addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 setTimeout(()=>{set('lost','');mark('gl-open',false)},60000)
 return R}
// 화면이 아주 큰 모니터에서는 그리는 점의 수를 제한한다
export const ratio=()=>Math.min(devicePixelRatio,Q.hi?2:1,Math.max(.5,Math.sqrt((Q.hi?6e6:2.5e6)/(innerWidth*innerHeight))))
// 처음에는 가볍게 그리고, 40장면을 재어 충분히 빠르면 화질을 올린다. 올린 뒤 느려지면 되돌리고 다시 올리지 않는다
export function pace(set){let n=0,a=[],done=Q.lite;return ms=>{if(done||document.hidden||ms<=0)return;if(++n<20)return;a.push(ms);if(a.length<40)return;const m=a.sort((x,y)=>x-y)[20];a=[];n=0;if(!Q.hi){if(m<24){Q.hi=true;set()}else done=true}else if(m>45){Q.hi=false;done=true;set()}}}
// 크롬은 그래픽이 거듭 멈춘 사이트를 막고, 사용자가 직접 새로고침해야 풀어 준다. 그래서 단추 대신 F5를 안내한다
export function help(title,text){let L=document.querySelector('#load');if(!L){L=document.createElement('div');L.id='load';document.body.append(L)}L.style.opacity=1;L.className='fail';L.setAttribute('role','alert');L.innerHTML='<div><b></b><p></p></div>';L.querySelector('b').textContent=title;L.querySelector('p').textContent=text}
