import * as THREE from 'three'
// 3D 화면을 만들고, 그래픽 장치가 멈추면 가벼운 설정으로 다시 연다
const $=s=>document.querySelector(s),get=k=>{try{return sessionStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{v?sessionStorage.setItem(k,v):sessionStorage.removeItem(k)}catch{}}
export const Q={lite:get('lite')==='1'}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
export class GLError extends Error{}
export async function renderer(canvas,say){let R=null
 for(const [ms,powerPreference] of [[0,'high-performance'],[500,'default'],[1500,'low-power']]){if(ms){Q.lite=true;say('3D 화면을 다시 여는 중');await wait(ms)}try{R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference});break}catch(e){console.warn(e.message)}}
 if(!R)throw new GLError('WebGL')
 let leaving=false
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(leaving)return;const n=+get('lost')||0;set('lite','1');set('lost',String(n+1));if(n<1)setTimeout(()=>location.reload(),1200);else help('그래픽 장치가 멈췄습니다')})
 // 도시를 바꾸거나 떠날 때 그래픽 메모리를 바로 비운다. 뒤로 가기로 돌아오면 새로 연다
 addEventListener('pagehide',()=>{leaving=true;R.forceContextLoss()});addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 setTimeout(()=>set('lost',''),120000)
 return R}
// 화면이 아주 큰 모니터에서는 그리는 점의 수를 제한한다
export const ratio=()=>Math.min(devicePixelRatio,Q.lite?1:2,Math.max(.5,Math.sqrt((Q.lite?2.5e6:6e6)/(innerWidth*innerHeight))))
export function help(title){let L=$('#load');if(!L){L=document.createElement('div');L.id='load';document.body.append(L)}L.style.opacity=1;L.className='fail';L.setAttribute('role','alert')
 L.innerHTML=`<div><b>${title}</b><p>브라우저의 3D 기능이 멈췄거나 꺼져 있습니다. 아래 순서대로 해 보세요.</p><ol><li>크롬 창을 모두 닫고 다시 엽니다.</li><li>그래도 안 되면 크롬 설정의 시스템에서 "가능한 경우 그래픽 가속 사용"을 켜고 다시 시작합니다.</li><li>3D를 쓰는 다른 탭이나 프로그램을 닫습니다.</li></ol><button type="button">다시 시도</button></div>`
 L.querySelector('button').onclick=()=>{set('lost','');location.reload()}}
