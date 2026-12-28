import * as THREE from 'three'
import {D} from './data.js'
// 브이월드 영상지도(WMTS)를 땅, 도로, 지붕에 입힌다. 가까운 곳부터 넓은 곳까지 세 겹의 사진을 겹쳐 쓴다
const N=8,PX=256,ZMAX=19,ZMIN=7,CAN=N*PX,K='vworld-key'
const blank=()=>{const t=new THREE.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t}
export const SU={uSat:{value:0},uS0:{value:blank()},uS1:{value:blank()},uS2:{value:blank()},uSC:{value:[0,1,2].map(()=>new THREE.Vector4(0,0,9,9))},uSM:{value:[0,1,2].map(()=>new THREE.Vector4())}}
export const SATGL=`uniform float uSat;uniform sampler2D uS0,uS1,uS2;uniform vec4 uSC[3],uSM[3];
vec2 suv(int i,vec2 p){vec4 c=i==0?uSC[0]:i==1?uSC[1]:uSC[2],m=i==0?uSM[0]:i==1?uSM[1]:uSM[2];vec2 q=vec2(p.x,-p.y)-c.xy;return vec2(dot(m.xy,q),dot(m.zw,q))+c.zw;}
float sin1(vec2 u){vec2 a=min(u,1.-u);return smoothstep(0.,.03,min(a.x,a.y));}
vec4 sat(vec2 p){if(uSat<.5)return vec4(0.);vec2 a=suv(0,p),b=suv(1,p),c=suv(2,p);vec4 A=texture2D(uS0,a),B=texture2D(uS1,b),C=texture2D(uS2,c);float w=C.a*sin1(c);vec3 o=C.rgb;float k=B.a*sin1(b);o=mix(o,B.rgb,k);w=max(w,k);k=A.a*sin1(a);o=mix(o,A.rgb,k);return vec4(o*1.12,max(w,k));}`
// 화면 좌표(m) -> 웹 메르카토르(0~1)
export const merc=(g,x,y)=>{const u=x/g.s,v=y/g.s,o=[0,0];let k=0;for(let i=0;i<4;i++)for(let j=0;j<4-i;j++,k++){const t=u**i*v**j;o[0]+=g.c[0][k]*t;o[1]+=g.c[1][k]*t}return o}
export const lonlat=(g,x,y)=>{const [a,b]=merc(g,x,y);return[a*360-180,Math.atan(Math.sinh(Math.PI*(1-2*b)))*180/Math.PI]}
export function satellite(g,R){const cache=new Map(),lv=[0,1,2].map(i=>{const c=document.createElement('canvas');c.width=c.height=CAN;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.premultiplyAlpha=false;SU['uS'+i].value=t;return{i,c,x:c.getContext('2d'),t,id:'',dirty:false}})
 const S={key:'',on:false,ok:0,bad:0,onstate:null},clean=k=>String(k||'').replace(/[^A-Za-z0-9-]/g,'')
 const draw=(l,x,y,im)=>{l.x.drawImage(im,(x-l.tx)*PX,(y-l.ty)*PX,PX,PX);l.dirty=true}
 const tile=(l,x,y)=>{const n=2**l.z,k=l.z+'/'+y+'/'+x;if(x<0||y<0||x>=n||y>=n)return;let e=cache.get(k);if(e){cache.delete(k);cache.set(k,e);if(e.ok)draw(l,x,y,e.im);return}
  e={im:new Image(),ok:false};cache.set(k,e);const key=S.key;e.im.crossOrigin='anonymous';e.im.onload=()=>{if(key!==S.key)return;e.ok=true;if(!S.ok++)S.onstate?.('ok');for(const q of lv)if(q.z===l.z&&x>=q.tx&&x<q.tx+N&&y>=q.ty&&y<q.ty+N)draw(q,x,y,e.im)};e.im.onerror=()=>{if(key!==S.key)return;if(!S.ok&&++S.bad===12){S.onstate?.('bad')}};e.im.src=`https://api.vworld.kr/req/wmts/1.0.0/${S.key}/Satellite/${l.z}/${y}/${x}.jpeg`
  if(cache.size>900)cache.delete(cache.keys().next().value)}
 let up=0;S.update=(x,y,d)=>{SU.uSat.value=S.on&&S.ok?1:0;if(!S.on||!S.key||S.bad>=12&&!S.ok)return;const c=merc(g,x,y),e=50,a=merc(g,x+e,y),b=merc(g,x,y+e),mpp=.768*d/innerHeight/Math.min(devicePixelRatio,1.5),z0=Math.ceil(Math.log2(e/(a[0]-c[0])/PX/mpp)-.35)
  for(const l of lv){const z=Math.max(ZMIN,Math.min(ZMAX,z0)-2*l.i),n=2**z,tx=Math.round(c[0]*n)-N/2,ty=Math.round(c[1]*n)-N/2,id=z+'/'+tx+'/'+ty;if(id!==l.id){Object.assign(l,{id,z,tx,ty,dirty:true});l.x.clearRect(0,0,CAN,CAN);const o=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++)o.push([tx+i,ty+j,Math.hypot(i-3.5,j-3.5)]);o.sort((p,q)=>p[2]-q[2]);for(const [i,j] of o)tile(l,i,j);l.now=true}
   // 창 가운데에서 직선으로 편 변환. 창이 바뀔 때 사진과 함께 바꾼다
   if(l.now||l.dirty&&performance.now()-up>180){if(l.now){const m=[(tx+N/2)/n,(ty+N/2)/n],f=n/N;l.C=[x,y,(c[0]*n-tx)/N,1-(c[1]*n-ty)/N];l.M=[(a[0]-c[0])*f/e,(b[0]-c[0])*f/e,-(a[1]-c[1])*f/e,-(b[1]-c[1])*f/e];SU.uSC.value[l.i].set(...l.C);SU.uSM.value[l.i].set(...l.M)}l.now=l.dirty=false;l.t.needsUpdate=true;up=performance.now();S.fresh=true}}}
 S.setKey=(k,save)=>{S.key=clean(k);S.ok=S.bad=0;cache.clear();lv.forEach(l=>l.id='');if(save)try{S.key?localStorage.setItem(K,S.key):localStorage.removeItem(K)}catch{}}
 S.init=async()=>{let k='';try{k=localStorage.getItem(K)||''}catch{}if(!k)try{k=(await(await fetch(D+'../vworld.json')).json()).key||''}catch{}S.setKey(k);return!!S.key}
 return S}
