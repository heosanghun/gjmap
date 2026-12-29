import * as THREE from 'three'
import {dq} from './data.js'
export const PU={uT:{value:0},uMode:{value:0},uFQ:{value:null},uTW:{value:1},uMix:{value:0},uPix:{value:1},uEx:{value:1},uAlpha:{value:1},uLam:{value:60},uTrue:{value:0},uSel:{value:-1},uBlk:{value:-1},uDim:{value:0},uMin:{value:0},uFar:{value:1e9}}
const V=`attribute vec3 iA,iB;attribute vec4 iD;attribute float iE;uniform sampler2D uFQ;uniform float uTW,uMix,uPix,uEx,uTrue,uSel,uBlk,uMin;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
void main(){vec2 uv=(vec2(mod(iE,uTW),floor(iE/uTW))+.5)/vec2(uTW,float(textureSize(uFQ,0).y));vec4 f=texture2D(uFQ,uv);float q=mix(f.x,f.y,uMix),p=mix(f.z,f.w,uMix);float dn=iD.x/1000.;vec3 d=iB-iA;float L=length(d);vec3 t=d/max(L,.001),s=normalize(cross(t,vec3(.0,1.,.0001))),u=cross(s,t);
vec3 c=mix(iA,iB,position.y);vec4 mv=modelViewMatrix*vec4(c,1.);float r=dn*.5*uEx;float mn=uPix*max(-mv.z,1.)*(.35+1.9*sqrt(dn));bool sel=abs(iE-uSel)<.5;vSel=sel?1.:0.;if(uTrue<.5)r=max(r,mn);else r=max(r,mn*.75);if(sel)r*=1.8;if(dn*1000.<uMin&&!sel)r=0.;
vec3 n=s*position.x+u*position.z;vec3 w=c+n*r+t*(position.y-.5)*r*.6;vS=iD.y+position.y*L;vA=atan(position.x,position.z);vQ=q;vV=q/3600./(.7854*dn*dn);vP=p;vDn=iD.x;vZ=iD.z;vC=mod(iD.w,2.);vIn=uBlk<-.5?1.:abs(floor(iD.w/2.)-1.-uBlk)<.5?1.:0.;vN=normalize(normalMatrix*n);vec4 m=modelViewMatrix*vec4(w,1.);vP3=-m.xyz;gl_Position=projectionMatrix*m;}`
const F=`uniform float uT,uMode,uAlpha,uLam,uDim,uTrue,uFar;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
vec3 ramp(float x){x=clamp(x,0.,1.)*4.;vec3 a=vec3(.16,.27,.62),b=vec3(.10,.56,.86),c=vec3(.20,.86,.80),d=vec3(.98,.87,.35),e=vec3(1.,.42,.18);return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,e,x-3.);}
vec3 hue(float h){return .55+.45*cos(6.283*(h*.618034+vec3(0.,.33,.67)));}
void main(){float fr=1.-smoothstep(uFar*.6,uFar,length(vP3));if(fr<.02&&vSel<.5)discard;float q=abs(vQ);vec3 c=uMode<.5?ramp(log(1.+q)/log(3000.)):uMode<1.5?ramp(vP/80.):uMode<2.5?ramp(vV<0.?-vV/1.2:vV/1.2):uMode<3.5?ramp(log(vDn/80.)/log(16.)):hue(vZ);
float sg=sign(vQ),sp=.35+.65*clamp(abs(vV)/.8,0.,1.);float ph=fract((vS-sg*uT*uLam*sp*.55)/uLam*sg+abs(vA)*.045);float mv=step(.02,q);float pl=smoothstep(.0,.62,ph)*(1.-smoothstep(.62,.72,ph))*mv;
vec3 N=normalize(vN),E=normalize(vP3);float df=max(dot(N,normalize(vec3(.35,.85,.4))),0.),rim=pow(1.-max(dot(N,E),0.),2.5),spc=pow(max(dot(reflect(-E,N),normalize(vec3(.35,.85,.4))),0.),40.);
c=pow(c,vec3(1.7));vec3 o=c*(.38+.5*df)+c*pl*1.15+vec3(.6,.85,1.)*pl*pl*pl*.38+rim*c*.3+spc*.3;if(vC>.5)o=vec3(.75,.25,.22)*(.35+.6*df);if(vSel>.5)o=mix(o,vec3(1.),.45);float a=uAlpha;if(vIn<.5){o=mix(o,vec3(dot(o,vec3(.33)))*.35,uDim);a*=mix(1.,.35,uDim);}
gl_FragColor=vec4(o,a*fr);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
const tube=()=>{const S=8,p=[],ix=[];for(let i=0;i<=S;i++){const a=i/S*Math.PI*2;p.push(Math.sin(a),0,Math.cos(a),Math.sin(a),1,Math.cos(a));if(i<S){const q=i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2)}}return{p,ix}}
export function pipes(E,mains){const nE=E.n+mains.length,seg=[];const T=tube();let ns=0;for(let i=0;i<E.n;i++)ns+=Math.max(E.cnt[i]-1,0);for(const m of mains)ns+=m.pts.length-1
 const A=new Float32Array(ns*3),B=new Float32Array(ns*3),Dd=new Float32Array(ns*4),I=new Float32Array(ns);let k=0
 const put=(a,b,dn,s,z,f,e)=>{A.set([a[0],a[2],-a[1]],k*3);B.set([b[0],b[2],-b[1]],k*3);Dd.set([dn,s,z,f],k*4);I[k]=e;k++}
 for(let i=0;i<E.n;i++){let s=0;for(let j=E.off[i];j<E.off[i+1]-1;j++){const a=E.xyz.subarray(j*3,j*3+3),b=E.xyz.subarray(j*3+3,j*3+6);put(a,b,E.dn[i],s,E.zone[i],E.closed[i]+2*(E.blk[i]+1),i);s+=Math.hypot(a[0]-b[0],a[1]-b[1])}}
 const nD=k;mains.forEach((m,mi)=>{let s=0;for(let j=0;j<m.pts.length-1;j++){const a=m.pts[j],b=m.pts[j+1];put(a,b,m.dn,s,m.plant==='deoknam'?31:32,0,E.n+mi);s+=Math.hypot(a[0]-b[0],a[1]-b[1])}})
 const W=512,Hh=Math.ceil(nE/W),fq=new Float32Array(W*Hh*4),tex=new THREE.DataTexture(fq,W,Hh,THREE.RGBAFormat,THREE.FloatType);tex.needsUpdate=true;PU.uFQ.value=tex;PU.uTW.value=W
 const mk=(a,b,alpha)=>{const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(T.p,3));g.setIndex(T.ix);const S=(v,n)=>new THREE.InstancedBufferAttribute(v.subarray(a*n,b*n),n);g.setAttribute('iA',S(A,3));g.setAttribute('iB',S(B,3));g.setAttribute('iD',S(Dd,4));g.setAttribute('iE',S(I,1));g.instanceCount=b-a;const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...PU,uAlpha:alpha},vertexShader:V,fragmentShader:F,transparent:true,depthWrite:true}));m.frustumCulled=false;return m}
 const al={value:1};PU.uAlpha=al;const dist=mk(0,nD,al),trans=mk(nD,k,al);trans.renderOrder=1
 let cur=null;const ov=new Map()
 const hour=(h,pat)=>{const a=Math.floor(h)%24,b=(a+1)%24;PU.uMix.value=h-Math.floor(h);const key=a+'|'+[...ov.values()].map(o=>o.k).join();if(key===cur)return;cur=key;for(let i=0;i<E.n;i++){const o=i*4;fq[o]=dq(E.q[a*E.n+i]);fq[o+1]=dq(E.q[b*E.n+i]);fq[o+2]=E.p[a*E.n+i]/2;fq[o+3]=E.p[b*E.n+i]/2}
  for(const {s} of ov.values())s.e.forEach((e,j)=>{if(e>=0){fq[e*4]=dq(s.q[a][j]);fq[e*4+1]=dq(s.q[b][j])}});mains.forEach((m,i)=>{const o=(E.n+i)*4;fq[o]=fq[o+1]=m.q;fq[o+2]=fq[o+3]=60});tex.needsUpdate=true}
 const val=(i,h)=>{const o=i*4,m=PU.uMix.value;return{q:fq[o]*(1-m)+fq[o+1]*m,p:fq[o+2]*(1-m)+fq[o+3]*m}}
 // 화면에서 가까운 관 찾기
 const pick=(cam,mx,my,w,h,tx,tz,R)=>{const v=new THREE.Vector3(),u=new THREE.Vector3();let bd=9,be=-1;for(let i=0;i<k;i++){if(Math.abs(A[i*3]-tx)>R||Math.abs(A[i*3+2]-tz)>R)continue;v.set(A[i*3],A[i*3+1],A[i*3+2]).project(cam);u.set(B[i*3],B[i*3+1],B[i*3+2]).project(cam);if(v.z>1||u.z>1)continue;const ax=(v.x+1)*w/2,ay=(1-v.y)*h/2,bx=(u.x+1)*w/2,by=(1-u.y)*h/2,l=(bx-ax)**2+(by-ay)**2,t=l?Math.min(1,Math.max(0,((mx-ax)*(bx-ax)+(my-ay)*(by-ay))/l)):0,d=Math.hypot(ax+t*(bx-ax)-mx,ay+t*(by-ay)-my);if(d<bd){bd=d;be=I[i]}}return be}
 // 관 하나의 하루치 값. val은 지금 시각 앞뒤 두 값만 안다
 const day=i=>{const q=[],p=[];for(let h=0;h<24;h++){let x=dq(E.q[h*E.n+i]);for(const {s} of ov.values()){const j=s.e.indexOf(i);if(j>=0)x=dq(s.q[h][j])}q.push(Math.abs(x));p.push(E.p[h*E.n+i]/2)}return{q,p}}
 return{dist,trans,hour,val,day,pick,ov,segs:k}}
