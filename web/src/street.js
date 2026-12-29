import * as THREE from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {patch,U} from './city.js'
// 도로 표면(차선, 횡단보도, 정지선, 화살표, 보도)과 신호등, 표지판, 가로등. 도로 위치, 폭, 이름은 실제 자료이고 나머지는 규칙으로 만든 추정이다
const T=1000,LIFT=.52
export function read(buf,M){const v=new DataView(buf),E=[],tiles=new Map();let o=0,q=M.n*32;for(let i=0;i<M.n;i++,o+=32){const n=v.getUint16(o+8,1),e={x:v.getFloat32(o,1),y:v.getFloat32(o+4,1),n,rn:v.getUint16(o+10,1),nl:v.getUint8(o+12),mot:v.getUint8(o+13),f:[v.getUint8(o+14),v.getUint8(o+15)],g:[v.getUint8(o+16),v.getUint8(o+17)],sw:v.getUint8(o+18)/20,cw:v.getUint8(o+19)/5,nb:[0,1,2,3,4,5].map(k=>v.getUint16(o+20+k*2,1))};
  const X=e.p=new Float32Array(n*2),L=e.l=new Float32Array(n),R=e.r=new Float32Array(n),S=e.s=new Float32Array(n);let a=0,b=0;for(let k=0;k<n;k++,q+=6){a+=v.getInt16(q,1);b+=v.getInt16(q+2,1);X[k*2]=e.x+a/50;X[k*2+1]=e.y+b/50;L[k]=v.getUint8(q+4)/5;R[k]=v.getUint8(q+5)/5;if(k)S[k]=S[k-1]+Math.hypot(X[k*2]-X[k*2-2],X[k*2+1]-X[k*2-1])}
  e.len=S[n-1];if(e.len<36)e.f=[0,0];          // 가까이 붙은 두 교차로 사이의 짧은 토막에는 시설을 두지 않는다
  const m=(n>>1)*2,key=Math.floor(X[m]/T)+'_'+Math.floor(X[m+1]/T);if(!tiles.has(key))tiles.set(key,[]);tiles.get(key).push(e);E.push(e)}return{E,tiles,junc:new Map()}}
// 교차로 안쪽 면. 자료가 없는 도시는 비워 둔다
export function juncs(D,buf,L){for(const t of L)D.junc.set(t.x+'_'+t.y,{...t,buf});for(const k of D.junc.keys())if(!D.tiles.has(k))D.tiles.set(k,[]);return D}
// 길 위의 한 점: s 거리, u 가로 위치(오른쪽 +)
const at=(e,s,u)=>{s=Math.min(Math.max(s,0),e.len);let k=1;while(k<e.n-1&&e.s[k]<s)k++;const p=e.p,i=k*2,l=e.s[k]-e.s[k-1]||1,t=(s-e.s[k-1])/l,dx=(p[i]-p[i-2])/l,dy=(p[i+1]-p[i-1])/l;return{x:p[i-2]+(p[i]-p[i-2])*t+dy*u,y:p[i-1]+(p[i+1]-p[i-1])*t-dx*u,dx,dy}}
const MARK=`float gF=1.;
float lnw(float x,float w,float a){return (1.-smoothstep(w*.5-a*.5,w*.5+a*.5+.0001,abs(x)))*min(1.,w/max(a,.0001));}
float ln(float x,float w){return lnw(x,w,fwidth(x));}
float bx(vec2 p,vec2 h){vec2 d=abs(p)-h,a=vec2(gF);vec2 s=1.-smoothstep(-a*.5,a*.5+.0001,d);return s.x*s.y;}
float tri(vec2 p,float w,float h){float e=max(abs(p.x)*h/w+p.y-h,-p.y);float a=gF*1.4;return 1.-smoothstep(-a,a+.0001,e);}
float arS(vec2 p){return max(bx(p-vec2(0.,1.5),vec2(.09,1.5)),tri(p-vec2(0.,2.9),.42,1.7));}
float arT(vec2 p,float d){p.x*=d;float s=max(bx(p-vec2(0.,1.2),vec2(.09,1.2)),bx(p-vec2(.3,2.4),vec2(.36,.14)));vec2 q=vec2(p.y-2.4,p.x-.6);return max(s,tri(q,.72,.75));}`
export const laneMat=()=>patch(new THREE.MeshStandardMaterial({roughness:.88,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{vh:'attribute vec4 aR;attribute vec4 aS;varying vec4 vR;varying vec4 vS;',vb:'vR=aR;vS=aS;',fh:'varying vec4 vR;varying vec4 vS;float gMk=0.,gLamp=0.;'+MARK,color:`
 // vR: u, s, 길이, 차도 반폭 / vS: 차로 수, 자동차전용, 깃발(시작+끝*4), 보도 폭
 float u=vR.x,s=vR.y,len=vR.z,hw=vR.w,nl=vS.x<0.?4.:floor(vS.x+.5),lw=(hw-.35)*2./nl,au=abs(u);float fl=floor(vS.z+.5),f0=mod(fl,4.),f1=floor(fl/4.);bool mot=vS.y>.5;float px=max(fwidth(u),fwidth(s));gF=px;float fade=1.-smoothstep(1.2,5.,px);
 float a=fb(vW.xz/6.),b=vn(vW.xz*1.7);vec3 asp=mix(vec3(.105,.108,.113),vec3(.17,.172,.175),a)*(.9+.2*b);
 float d0=s,d1=len-s;float side=step(0.,u);float dStop=mix(d0,d1,side),fe=mix(f0,f1,side);bool cr=fe>.5;bool cr0=f0>.5,cr1=f1>.5;
 float fu=fwidth(u),fs=fwidth(s);float lane=min(floor(au/lw),nl*.5-1.),lu=au-(lane+.5)*lw;if(vS.x<0.)asp*=.96;else asp*=1.-.13*exp(-pow((abs(lu)-.8)/.28,2.))*fade+.05*exp(-pow(lu/.35,2.))*fade;
 float grain=vn(vW.xz*9.)*.5+vn(vW.xz*23.)*.5;asp*=mix(1.,.82+.36*grain,1.-smoothstep(.05,.4,px));
 float crack=smoothstep(.035,.0,abs(fb(vW.xz/3.3)-.47))*step(.62,vn(vW.xz/17.));asp*=1.-.35*crack*(1.-smoothstep(.05,.3,px));
 float wy=0.,ww=0.;float in0=cr0?7.4:0.,in1=cr1?7.4:0.;float body=step(in0,d0)*step(in1,d1);
 if(nl>3.5){wy=lnw(au-.17,.14,fu)*body;}else wy=ln(u,.14)*body*(hw>2.9?1.:0.);
 for(int i=1;i<7;i++){float fi=float(i);if(fi>nl*.5-.5)break;float per=mot?20.:8.,on=mot?10.:3.;float dash=smoothstep(0.,fs+.001,on-mod(s,per));dash=mix(dash,on/per,smoothstep(per*.15,per*.5,fs));float sol=cr&&dStop<42.?1.:dash;ww=max(ww,lnw(au-fi*lw,.13,fu)*sol*body);}
 if(mot||hw>4.5){float ed=ln(au-(hw-.3),.14)*body;if(mot)ww=max(ww,ed);else wy=max(wy,ed*.0+ed*step(0.,vS.w-.1)*.85);}
 if(cr&&au<hw-.3&&side*2.-1.==sign(u))ww=max(ww,bx(vec2(0.,dStop-7.2),vec2(9.,.24)));
 if(au<hw-.15){float st=smoothstep(0.,fu/.9+.001,.5-abs(fract(u/.9)-.5)-.25);st=mix(st,.5,smoothstep(.3,.9,fu));float z0=1.-smoothstep(-fs*.5,fs*.5+.001,abs(d0-3.)-2.),z1=1.-smoothstep(-fs*.5,fs*.5+.001,abs(d1-3.)-2.);ww=max(ww,st*max(cr0?z0:0.,cr1?z1:0.));}
 if(cr&&nl>3.5&&dStop>9.&&dStop<40.&&fade>0.){float r=dStop<24.?dStop-11.:dStop-29.;vec2 p=vec2(lu*(1.),5.2-r);float m=lane<.5?arT(p,-1.):lane>nl*.5-1.5?max(arS(p),0.):arS(p);if(lane>nl*.5-1.5&&nl>5.5)m=arT(p,1.);ww=max(ww,m);}
 float wear=.72+.28*smoothstep(.25,.6,fb(vW.xz*1.3));wear=mix(wear,.86,smoothstep(.1,.6,px));gMk=max(wy,ww)*wear*step(au,hw+.05);
 if(vS.x<0.)ww=wy=gMk=0.;vec3 c=mix(asp,vec3(.78,.78,.75),ww*wear);c=mix(c,vec3(.80,.50,.06),wy*wear);
 if(au>hw&&vS.w>.4){vec2 q=vec2(u*2.5,s*2.5);q.x+=.5*mod(floor(q.y),2.);vec2 g=abs(fract(q)-.5);float j=smoothstep(.5-.05-fwidth(q.x),.5,g.x)+smoothstep(.45-fwidth(q.y),.5,g.y);j*=1.-smoothstep(.06,.25,px);float hh=h2(floor(q));
  vec3 pv=mix(vec3(.37,.35,.33),vec3(.44,.40,.36),mix(hh,.5,smoothstep(.08,.4,px)))*(.88+.22*fb(vW.xz/4.));pv*=1.-.28*j;float cb=1.-smoothstep(.2,.24+fwidth(u),au-hw);float ta=ln(au-hw-.75,.3)*(1.-smoothstep(4.,9.,min(cr0?d0:99.,cr1?d1:99.)));pv=mix(pv,vec3(.66,.52,.12),ta*.8);c=mix(pv,vec3(.55,.55,.53),cb);gMk=0.;}
 else if(au>hw)c=asp*1.12;
 if(vS.x<0.)gLamp=.35;else if(vS.w>1.9||mot){float sp=mot?40.:34.;float z=abs(mod(s+sp*.5*step(0.,-u),sp)-sp*.5);gLamp=exp(-(z*z+pow(au-hw*.72,2.))/95.);}
 diffuseColor.rgb=c;`,rough:'roughnessFactor=mix(roughnessFactor,.6,gMk);',emi:'totalEmissiveRadiance+=uNight*(1.-uGhost)*diffuseColor.rgb*vec3(1.,.80,.55)*(gLamp*2.6+.10);'},'lane')
export function ribbon(list,G){const p=[],r=[],s=[],n=[],ix=[];for(const e of list){const hw=Math.max(e.cw,2.6),nl=e.nl,fl=(e.f[0]&3)+(e.f[1]&3)*4;let base=-1,nc=0;const W=Math.max(...e.l)+Math.max(...e.r);nc=Math.max(3,Math.ceil(W/5)+1);if(nc%2===0)nc++
  for(let k=0;k<e.n;k++){const a=Math.max(k-1,0),b=Math.min(k+1,e.n-1),x=e.p[k*2],y=e.p[k*2+1];let dx=e.p[b*2]-e.p[a*2],dy=e.p[b*2+1]-e.p[a*2+1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const b0=p.length/3;for(let c=0;c<nc;c++){const t=c/(nc-1)*2-1,u=t<0?t*Math.max(e.l[k],hw*.8):t*Math.max(e.r[k],hw*.8),X=x+dy*u,Y=y-dx*u;p.push(X,G.at(X,Y)+LIFT,-Y);r.push(u,e.s[k],e.len,hw);s.push(nl,e.mot,fl,e.sw);n.push(0,127,0,0)}
   if(k)for(let c=0;c<nc-1;c++){const q=b0+c,w=q-nc;ix.push(w,w+1,q,w+1,q+1,q)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(n),4,true));g.setAttribute('aR',new THREE.BufferAttribute(new Float32Array(r),4));g.setAttribute('aS',new THREE.BufferAttribute(new Float32Array(s),4));g.setIndex(new THREE.BufferAttribute(new Uint32Array(ix),1));return g}
function junction(t,G){const v=new DataView(t.buf,t.off),n=t.nv,x0=t.x*1000+500,y0=t.y*1000+500,p=new Float32Array(n*3),r=new Float32Array(n*4),s=new Float32Array(n*4),m=new Int8Array(n*4);for(let i=0,o=0;i<n;i++,o+=8){const x=x0+v.getInt16(o,1)/40,y=y0+v.getInt16(o+2,1)/40,u=v.getUint16(o+4,1),w=u>32767;p.set([x,G.at(x,y)+LIFT-(w?.03:.01),-y],i*3);r.set([w?10+(u-32768)/100:0,v.getUint16(o+6,1)/50,1e4,w?10:1e3],i*4);s.set([-1,0,0,w?3:0],i*4);m[i*4+1]=127}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(m,4,true));g.setAttribute('aR',new THREE.BufferAttribute(r,4));g.setAttribute('aS',new THREE.BufferAttribute(s,4));g.setIndex(new THREE.BufferAttribute(new Uint32Array(t.buf.slice(t.off+n*8,t.off+n*8+t.ni*4)),1));return g}
// ---------- 입체 시설물 ----------
const box=(w,h,d,x=0,y=0,z=0)=>new THREE.BoxGeometry(w,h,d).toNonIndexed().translate(x,y,z),cyl=(a,b,h,x=0,y=0,z=0,n=10)=>new THREE.CylinderGeometry(a,b,h,n).toNonIndexed().translate(x,y,z)
const col=(g,c)=>{const n=g.attributes.position.count,a=new Float32Array(n*3),k=new THREE.Color(c);for(let i=0;i<n;i++)k.toArray(a,i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');return g}
const lampId=(g,k)=>{g.setAttribute('aL',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(k),1));return g},mg=a=>mergeGeometries(a.map(g=>{if(!g.attributes.aL)lampId(g,-1);return g}))
// 앞면은 +z(운전자 쪽). 등 순서는 왼쪽부터 빨강, 노랑, 좌회전 화살표, 초록
const headG=()=>{const a=[col(box(1.5,.44,.22),0x14171a),col(box(1.62,.56,.03,0,0,-.13),0x1b1f22)];[-.54,-.18,.18,.54].forEach((x,i)=>{a.push(lampId(col(new THREE.CircleGeometry(.145,18).toNonIndexed().translate(x,0,.115),0xffffff),i));const h=new THREE.CylinderGeometry(.17,.17,.2,14,1,true,-Math.PI/2,Math.PI).toNonIndexed().rotateX(Math.PI/2).translate(x,0,.2);a.push(col(h,0x101214))});return mg(a)}
const pedG=()=>{const a=[col(box(.34,.74,.2,0,2.75,0),0x14171a)];a.push(lampId(col(new THREE.PlaneGeometry(.25,.28).toNonIndexed().translate(0,2.92,.105),0xffffff),4),lampId(col(new THREE.PlaneGeometry(.25,.28).toNonIndexed().translate(0,2.58,.105),0xffffff),5));a.push(col(cyl(.05,.06,3.2,0,1.6,-.14),0x8d9499));return mg(a)}
const poleG=()=>mg([col(cyl(.11,.16,6.6,0,3.3,0,14),0x8d9499),col(cyl(.24,.26,.3,0,.15,0,14),0x6f777c),col(box(.42,.75,.3,0,1.45,.02),0x6b7378)]),armG=()=>mg([col(cyl(.055,.095,1).rotateZ(-Math.PI/2).translate(.5,0,0),0x8d9499)])
const lampG=()=>mg([col(cyl(.07,.12,8.6,0,4.3,0,12),0x7f878c),col(cyl(.19,.21,.4,0,.2,0,12),0x6b7378),col(cyl(.045,.06,2.3).rotateZ(Math.PI/2-.12).translate(1.1,8.72,0),0x7f878c),col(box(.85,.1,.3,2.25,8.86,0),0x555d62),lampId(col(box(.7,.03,.24,2.25,8.8,0),0xffffff),6)])
const signPole=()=>mg([col(cyl(.035,.035,2.9,0,1.45,0,8),0x9aa1a5)]),gantG=()=>mg([col(cyl(.14,.19,7,0,3.5,0,14),0x8d9499),col(cyl(.28,.3,.35,0,.17,0,14),0x6f777c)])
const metal=key=>{const m=patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.35,side:THREE.DoubleSide}),{vh:'attribute float aL;attribute vec2 aP;varying float vL;varying vec2 vP;varying vec3 vO;',vb:'vW=(instanceMatrix*vec4(position,1.)).xyz;vL=aL;vP=aP;vO=position;',fh:`varying float vL;varying vec2 vP;varying vec3 vO;vec3 gE=vec3(0.);`,color:`{int L=int(floor(vL+.5));if(vL>-.5){float g=floor(vP.x+.5),t=mod(uTime+vP.y,120.);float ph=mod(t-g*60.+120.,120.);
  // 한 방향 60초: 직진 초록 38초, 좌회전 화살표 14초, 노랑 3초, 나머지 빨강
  bool gr=ph<38.,ar=ph>=38.&&ph<52.,ye=ph>=52.&&ph<55.,re=!(gr||ye);vec3 off=vec3(.05),c=off;
  if(L==0)c=re?vec3(1.,.06,.03):off*vec3(1.6,.4,.4);else if(L==1)c=ye?vec3(1.,.62,.05):off*vec3(1.6,1.2,.4);
  else if(L==2){vec2 q=vec2(-(vO.x-.18),vO.y);float m=max(step(abs(q.y),.022)*step(abs(q.x),.09),step(abs(q.x-.05)+abs(q.y)*1.,.055));c=ar&&m>.5?vec3(.05,1.,.45):off*.7;}
  else if(L==3)c=gr?vec3(.05,1.,.5):off*vec3(.4,1.4,.8);
  else if(L==4||L==5){float o=mod(ph+60.,120.);bool w=o<30.;bool bl=o>16.&&fract(uTime)>.5;vec2 q=vec2(vO.x,vO.y-(L==4?2.92:2.58));float m=max(step(length(q-vec2(0.,.085)),.03),max(step(abs(q.x),.035)*step(abs(q.y-.0),.055),step(abs(abs(q.x)-(L==5?.028+max(0.,-q.y)*.3:.02)),.014)*step(abs(q.y+.07),.05)));c=m>.5&&(L==4?!w:w&&!bl)?(L==4?vec3(1.,.08,.04):vec3(.05,1.,.45)):vec3(.02);}
  else c=mix(vec3(.75),vec3(1.,.86,.62),uNight);
  diffuseColor.rgb=c;gE=L==6?c*uNight*4.:c*step(.3,max(c.r,max(c.g,c.b)))*mix(1.1,2.2,uNight);}}`,emi:'totalEmissiveRadiance+=gE*(1.-uGhost*.6);'},key);return m}
// 표지판 그림판: 가까운 표지만 그린다
const CW=512,CH=256,GX=8,GY=16
function atlas(){const c=document.createElement('canvas');c.width=CW*GX/2;c.height=CH*GY/2;const x=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const w=c.width/GX,h=c.height/GY;return{c,x,t,w,h}}
const FONT='"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif'
const fit=(x,t,w,s,b=700)=>{do{x.font=`${b} ${s}px ${FONT}`;if(x.measureText(t).width<=w)break;s-=1}while(s>8);return s}
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)}
const enS=t=>t.replace(/-?beon-gil/,'beon-gil')
const DRAW={
 dir(x,w,h,d){x.fillStyle='#0b5a34';if(!d.mot)x.fillStyle='#0a4a9c';rr(x,0,0,w,h,8);x.fill();x.strokeStyle='#fff';x.lineWidth=3;rr(x,5,5,w-10,h-10,6);x.stroke();x.fillStyle=x.strokeStyle='#fff';x.textAlign='center';x.textBaseline='middle';const cx=w/2,L=d.l,A=d.a,R=d.r;x.lineWidth=9;x.lineCap='butt';x.beginPath();x.moveTo(cx,h-10);x.lineTo(cx,A?h*.52:h*.66);x.stroke();const hd=(a,b,r)=>{x.save();x.translate(a,b);x.rotate(r);x.beginPath();x.moveTo(0,-13);x.lineTo(11,5);x.lineTo(-11,5);x.fill();x.restore()};if(A)hd(cx,h*.5,0);
  if(L){x.beginPath();x.moveTo(cx+4,h*.7);x.lineTo(cx-20,h*.7);x.stroke();hd(cx-24,h*.7,-Math.PI/2)}if(R){x.beginPath();x.moveTo(cx-4,h*.7);x.lineTo(cx+20,h*.7);x.stroke();hd(cx+24,h*.7,Math.PI/2)}
  const tx=(n,a,b,m)=>{fit(x,n.ko,m,23);x.fillText(n.ko,a,b);fit(x,enS(n.en),m,12,500);x.fillText(enS(n.en),a,b+20)};if(A)tx(A,cx,h*.2,w*.6);if(L)tx(L,(cx-38)/2+4,h*.66,cx-50);if(R)tx(R,w-(cx-38)/2-4,h*.66,cx-50)},
 name(x,w,h,d){x.fillStyle='#0a4a9c';const y=h*.18,H=h*.64;x.beginPath();x.moveTo(4,y);x.lineTo(w-28,y);x.lineTo(w-4,y+H/2);x.lineTo(w-28,y+H);x.lineTo(4,y+H);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';fit(x,d.ko,w-60,40);x.fillText(d.ko,w/2-10,h*.43);fit(x,enS(d.en),w-60,15,500);x.fillText(enS(d.en),w/2-10,h*.68)},
 spd(x,w,h,d){x.beginPath();x.arc(w/2,h/2,h*.48,0,7);x.fillStyle='#fff';x.fill();x.beginPath();x.arc(w/2,h/2,h*.42,0,7);x.lineWidth=h*.11;x.strokeStyle='#d3121b';x.stroke();x.fillStyle='#111';x.textAlign='center';x.textBaseline='middle';x.font=`800 ${d.v>99?h*.4:h*.5}px Arial,sans-serif`;x.fillText(d.v,w/2,h*.53)},
 walk(x,w,h){const c=w/2;x.fillStyle='#0a4a9c';x.beginPath();x.moveTo(c,2);x.lineTo(c+h*.48,h*.42);x.lineTo(c+h*.48,h-3);x.lineTo(c-h*.48,h-3);x.lineTo(c-h*.48,h*.42);x.closePath();x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(c,h*.16);x.lineTo(c+h*.36,h*.86);x.lineTo(c-h*.36,h*.86);x.fill();x.strokeStyle='#111';x.fillStyle='#111';x.beginPath();x.arc(c+1,h*.36,h*.045,0,7);x.fill();x.lineWidth=h*.055;x.lineCap='round';x.beginPath();x.moveTo(c,h*.43);x.lineTo(c-2,h*.6);x.lineTo(c-h*.09,h*.78);x.moveTo(c-2,h*.6);x.lineTo(c+h*.08,h*.78);x.moveTo(c-h*.1,h*.55);x.lineTo(c,h*.45);x.lineTo(c+h*.1,h*.54);x.stroke()},
 child(x,w,h,d){x.fillStyle='#f4c414';rr(x,w/2-h*.48,2,h*.96,h-4,8);x.fill();DRAW.spd(x,w,h,d)}}
export function street(D,M,G){const grp=new THREE.Group(),road=new THREE.Group(),obj=new THREE.Group();grp.add(road,obj);const mat=laneMat(),live=new Map(),nm=i=>i===65535?null:{ko:M.names[i],en:M.en[i]||''},A=atlas()
 const mm=metal('stm'),kinds={head:[headG(),1600],ped:[pedG(),1600],pole:[poleG(),800],arm:[armG(),1000],lamp:[lampG(),1600],sp:[signPole(),1200],gant:[gantG(),200]},I={};for(const k in kinds){const [g,n]=kinds[k],m=new THREE.InstancedMesh(g,mm,n);g.setAttribute('aP',new THREE.InstancedBufferAttribute(new Float32Array(n*2),2));m.count=0;m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;I[k]=m;obj.add(m)}
 const NS=GX*GY,sg=new THREE.PlaneGeometry(1,1),sm=patch(new THREE.MeshStandardMaterial({map:A.t,alphaTest:.5,roughness:.45}),{vh:'attribute vec4 aUV;varying vec2 vQ;',vb:'vW=(instanceMatrix*vec4(position,1.)).xyz;vQ=aUV.xy+uv*aUV.zw;',fh:'varying vec2 vQ;',color:'',emi:'totalEmissiveRadiance+=diffuseColor.rgb*(.05+uNight*.55)*(1.-uGhost*.6);'},'sgn'),f0=sm.onBeforeCompile;sm.onBeforeCompile=s=>{f0(s);s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','diffuseColor*=texture2D(map,vQ);')}
 const sn=new THREE.InstancedMesh(sg,sm,2400);sg.setAttribute('aUV',new THREE.InstancedBufferAttribute(new Float32Array(2400*4),4));sn.count=0;sn.frustumCulled=false;sn.castShadow=false;obj.add(sn);const bk=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateY(Math.PI),patch(new THREE.MeshStandardMaterial({color:0x7c8489,roughness:.6,metalness:.3}),{vb:'vW=(instanceMatrix*vec4(position,1.)).xyz;'},'sgb'),2400);bk.count=0;bk.frustumCulled=false;obj.add(bk)
 const q=new THREE.Matrix4(),r=new THREE.Matrix4(),ps=new THREE.Vector3();let slots=new Map()
 const objects=(x,y)=>{const R=650,cn={},near=[];for(const k in I)cn[k]=0;let ns=0,nb=0;slots=new Map();A.x.clearRect(0,0,A.c.width,A.c.height)
  const put=(k,X,Y,h,ry,g=0,off=0,sx=1,sy=1,sz=1)=>{const m=I[k];if(cn[k]>=m.instanceMatrix.count)return;const i=cn[k]++;q.makeRotationY(ry).scale(ps.set(sx,sy,sz)).setPosition(X,h,-Y);m.setMatrixAt(i,q);m.geometry.attributes.aP.setXY(i,g,off)}
  const sign=(t,d,X,Y,h,ry,w,hh,back=1)=>{if(ns>=2400)return;const key=t+JSON.stringify(d);let s=slots.get(key);if(s===undefined){if(slots.size>=NS)return;s=slots.size;slots.set(key,s);const a=(s%GX)*A.w,b=Math.floor(s/GX)*A.h;A.x.save();A.x.translate(a+2,b+2);DRAW[t](A.x,A.w-4,A.h-4,d);A.x.restore()}
   const sq=t==='spd'||t==='walk'||t==='child',a=s%GX,b=Math.floor(s/GX),cw=1/GX,ch=1/GY,f=sq?.5:1;sg.attributes.aUV.setXYZW(ns,a*cw+cw*(1-f)/2+.0004,1-(b+1)*ch+.0006,cw*f-.0008,ch-.0012);q.makeRotationY(ry).scale(ps.set(w,hh,1)).setPosition(X,h,-Y);sn.setMatrixAt(ns++,q);if(back&&!sq){r.makeTranslation(-Math.sin(ry)*.03,0,-Math.cos(ry)*.03).multiply(q);bk.setMatrixAt(nb++,r)}else if(back){r.makeRotationY(ry).scale(ps.set(w*.62,hh*.62,1)).setPosition(X-Math.sin(ry)*.02,h,-Y-Math.cos(ry)*.02);bk.setMatrixAt(nb++,r)}}
  for(let i=Math.floor((x-R)/T)-1;i<=(x+R)/T+1;i++)for(let j=Math.floor((y-R)/T)-1;j<=(y+R)/T+1;j++)for(const e of D.tiles.get(i+'_'+j)||[]){let d=1e9;for(let k=0;k<e.n;k+=2)d=Math.min(d,Math.hypot(e.p[k*2]-x,e.p[k*2+1]-y));if(d<R)near.push([d,e])}
  near.sort((a,b)=>a[0]-b[0])
  for(const [,e] of near){const hw=Math.max(e.cw,2.6),nl=e.nl,lw=(hw-.35)*2/nl,wide=e.sw>1.9||e.mot
   for(const E of[0,1]){const f=e.f[E],D_=E?1:-1,S=d=>E?e.len-d:d;if(e.len<16)continue
    // 다가오는 차가 보는 쪽(+z)으로 돌린다. dir은 교차로 쪽 진행 방향
    const P=(d,u)=>{const p=at(e,S(d),u*D_);p.dx*=D_;p.dy*=D_;p.z=G.at(p.x,p.y)+LIFT;return p},face=p=>Math.atan2(-p.dx,p.dy),gr=e.g[E]&1,off=(e.g[E]>>1)*2,edge=hw+Math.min(.9,Math.max(e.sw*.4,.35))
    if(f&2){const p=P(.6,edge),ry=face(p),al=Math.min(Math.max(hw-.6,3),nl>5?11:7.5);put('pole',p.x,p.y,p.z,ry);put('arm',p.x,p.y,p.z+6.2,ry+Math.PI,0,0,al,1,1);const hs=nl>5?[al-.7,al*.52]:[al-.7];for(const a of hs){const X=p.x-p.dy*a,Y=p.y+p.dx*a;put('head',X,Y,p.z+5.82,ry,gr,off)}
     sign('name',nm(e.rn),p.x-p.dy*.95,p.y+p.dx*.95,p.z+4.5,ry,1.7,.85)
     // 보행 신호: 횡단보도 양쪽, 길 건너편을 본다
     for(const w of[1,-1]){const c=P(3,w*edge),dx=c.dy*-w,dy=-c.dx*-w;put('ped',c.x,c.y,c.z,Math.atan2(dx,-dy),gr,off)}}
    else if(f&1){for(const w of[1])for(const z of[5.6]){const c=P(z,w*edge),ry=face(c);put('sp',c.x,c.y,c.z,ry);sign('walk',{},c.x-Math.sin(ry)*-.06,c.y-Math.cos(ry)*.06,c.z+2.6,ry,.72,.72)}}
    if((f&2)&&nl>3&&e.len>110){const p=P(Math.min(75,e.len*.6),edge),ry=face(p),al=Math.min(hw*.62,7),k=E*3,d={l:nm(e.nb[k]),a:nm(e.nb[k+1]),r:nm(e.nb[k+2]),mot:0};if(d.l||d.a||d.r){put('gant',p.x,p.y,p.z,ry);put('arm',p.x,p.y,p.z+6.7,ry+Math.PI,0,0,al,1.3,1.3);put('arm',p.x,p.y,p.z+5.7,ry+Math.PI,0,0,al,1.1,1.1);const a=al-1.9,X=p.x-p.dy*a,Y=p.y+p.dx*a;sign('dir',d,X+Math.sin(ry)*.14,Y-Math.cos(ry)*.14,p.z+6.2,ry,3.9,1.95)}}
    if(e.len>70){const p=P(e.len*.5+10,edge),ry=face(p),v=e.mot?80:nl>3?50:30;put('sp',p.x,p.y,p.z,ry);sign('spd',{v},p.x+Math.sin(ry)*.06,p.y-Math.cos(ry)*.06,p.z+2.6,ry,.66,.66)}}
   if(wide){const sp=e.mot?40:34;for(const w of[1,-1])for(let s=sp*.5+(w<0?sp*.5:0);s<e.len-3;s+=sp){if(s<9)continue;const p=at(e,s,w*(hw+(e.mot?.6:.55)));put('lamp',p.x,p.y,G.at(p.x,p.y)+LIFT,Math.atan2(-p.dx*w,p.dy*w)+Math.PI)}}}
  for(const k in I){I[k].count=cn[k];I[k].instanceMatrix.needsUpdate=true;I[k].geometry.attributes.aP.needsUpdate=true}sn.count=ns;bk.count=nb;sn.instanceMatrix.needsUpdate=bk.instanceMatrix.needsUpdate=true;sg.attributes.aUV.needsUpdate=true;A.t.needsUpdate=true;grp.userData.n={...cn,sign:ns,slots:slots.size}}
 let lo=[1e9,1e9],lt=[1e9,1e9]
 // 가까운 곳만 만든다. 한 번에 몇 조각씩 나눠 화면이 멈추지 않게 한다
 grp.userData.update=(x,y,d)=>{let ch=false;obj.visible=d<1700;road.visible=d<7000;if(d<7000){const R=Math.min(2600,900+d*.9),i0=Math.floor(x/T),j0=Math.floor(y/T),n=Math.ceil(R/T);let todo=[];for(let i=i0-n;i<=i0+n;i++)for(let j=j0-n;j<=j0+n;j++){const k=i+'_'+j;if(!live.has(k)&&D.tiles.has(k)){const q=Math.hypot((i+.5)*T-x,(j+.5)*T-y);if(q<R+T*.7)todo.push([q,k])}}todo.sort((a,b)=>a[0]-b[0]);for(const [,k] of todo.slice(0,3)){const m=new THREE.Mesh(ribbon(D.tiles.get(k),G),mat),J=D.junc.get(k);m.receiveShadow=true;if(J){const q=new THREE.Mesh(junction(J,G),mat);q.receiveShadow=true;m.add(q)}road.add(m);live.set(k,m);ch=true}
   if(live.size>90)for(const [k,m] of live){const [i,j]=k.split('_').map(Number);if(Math.hypot((i+.5)*T-x,(j+.5)*T-y)>4800){road.remove(m);m.traverse(o=>o.geometry.dispose());live.delete(k)}}}
  if(obj.visible&&Math.hypot(x-lo[0],y-lo[1])>120){lo=[x,y];objects(x,y);ch=true}return ch}
 // 화면 가운데에서 가까운 신호 교차로를, 다가가는 차의 눈높이에 가깝게 본다
 grp.userData.cross=(x,y)=>{let b=null,bs=1e9;for(const e of D.E)for(const E of[0,1]){if(!(e.f[E]&2)||e.nl<4||e.len<60)continue;const p=at(e,E?e.len:0,0),q=Math.hypot(p.x-x,p.y-y)-Math.min(e.nl,8)*60;if(q<bs){bs=q;const k=at(e,E?e.len-14:14,(E?1:-1)*e.cw*.3),D_=E?1:-1;b={x:k.x,y:k.y,az:Math.atan2(-k.dx*D_,k.dy*D_),name:M.names[e.rn]}}}return b}
 return grp}
