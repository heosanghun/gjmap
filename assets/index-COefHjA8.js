(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vo="188",Gn={ROTATE:0,DOLLY:1,PAN:2},ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_h=0,Fl=1,Mh=2,ys=1,Sh=2,_s=3,Ti=0,jt=1,zt=2,Ei=0,bs=1,Ga=2,Ol=3,Bl=4,yh=5,Zi=100,bh=101,Eh=102,Th=103,wh=104,Ah=200,Lh=201,Rh=202,Ch=203,hu=204,fu=205,Ph=206,Dh=207,Nh=208,Uh=209,Ih=210,Fh=211,Oh=212,Bh=213,zh=214,Va=0,Wa=1,Xa=2,ws=3,qa=4,Ya=5,Za=6,Ka=7,du=0,kh=1,Hh=2,Vn=0,Wo=1,Xo=2,qo=3,$r=4,Yo=5,Zo=6,Ko=7,pu=300,ri=301,wi=302,Rr=303,Cr=304,ja=1e3,zn=1001,Ja=1002,vt=1003,aa=1004,zl=1005,Xt=1006,Gh=1007,Ai=1008,cn=1009,mu=1010,gu=1011,As=1012,jo=1013,Cn=1014,Kt=1015,kt=1016,Jo=1017,Qo=1018,es=1020,xu=35902,vu=35899,_u=1021,Mu=1022,_n=1023,qn=1026,Bn=1027,$o=1028,el=1029,ai=1030,tl=1031,nl=1033,Pr=33776,Dr=33777,Nr=33778,Ur=33779,Qa=35840,$a=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,Hr=37490,oo=37491,lo=37808,co=37809,uo=37810,ho=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,vo=37817,_o=37818,Mo=37819,So=37820,yo=37821,bo=36492,Eo=36494,To=36495,wo=36283,Ao=36284,Gr=36285,Lo=36286,Vh=3200,Ro=0,Wh=1,ei="",en="srgb",Vr="srgb-linear",Wr="linear",ct="srgb",oa=7680,Xh=519,qh=512,Yh=513,Zh=514,Su=515,Kh=516,jh=517,yu=518,bu=519,Jh=35044,kl="300 es",Mn=2e3,Ls=2001;function Qh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $h(){const n=Xr("canvas");return n.style.display="block",n}const Hl={};function Gl(...n){const e="THREE."+n.shift();console.log(e,...n)}function Eu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=Eu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Eu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function kn(...n){const e=n.join(" ");e in Hl||(Hl[e]=!0,Ve(...n))}function ef(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const tf={[Va]:Va,[Xa]:Za,[qa]:qa,[ws]:Ya,[Wa]:Wa,[Za]:Xa,[Ka]:Ka,[Ya]:ws};class hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vl=1234567;const Es=Math.PI/180,Rs=180/Math.PI;function ss(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function il(n,e){return(n%e+e)%e}function nf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function sf(n,e,t){return n!==e?(t-n)/(e-n):0}function Ts(n,e,t){return(1-t)*n+t*e}function rf(n,e,t,i){return Ts(n,e,1-Math.exp(-t*i))}function af(n,e=1){return e-Math.abs(il(n,e*2)-e)}function of(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function lf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function uf(n,e){return n+Math.random()*(e-n)}function hf(n){return n*(.5-Math.random())}function ff(n){n!==void 0&&(Vl=n);let e=Vl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function df(n){return n*Es}function pf(n){return n*Rs}function mf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function gf(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function qr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function xf(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),p=r((e-i)/2),h=a((e-i)/2),x=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*p,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*p,o*c);break;case"ZXZ":n.set(l*p,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*x,o*c);break;case"YXY":n.set(l*x,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*x,o*u,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function wu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ki={DEG2RAD:Es,RAD2DEG:Rs,generateUUID:ss,clamp:Ke,euclideanModulo:il,mapLinear:nf,inverseLerp:sf,lerp:Ts,damp:rf,pingpong:af,smoothstep:of,smootherstep:lf,randInt:cf,randFloat:uf,randFloatSpread:hf,seededRandom:ff,degToRad:df,radToDeg:pf,isPowerOfTwo:mf,ceilPowerOfTwo:gf,floorPowerOfTwo:qr,setQuaternionFromProperEuler:xf,normalize:wu,denormalize:Tu},Sl=class Sl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sl.prototype.isVector2=!0;let Ae=Sl;class oi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],h=r[a+0],x=r[a+1],g=r[a+2],y=r[a+3];if(p!==y||l!==h||c!==x||u!==g){let f=l*h+c*x+u*g+p*y;f<0&&(h=-h,x=-x,g=-g,y=-y,f=-f);let m=1-o;if(f<.9995){const _=Math.acos(f),C=Math.sin(_);m=Math.sin(m*_)/C,o=Math.sin(o*_)/C,l=l*m+h*o,c=c*m+x*o,u=u*m+g*o,p=p*m+y*o}else{l=l*m+h*o,c=c*m+x*o,u=u*m+g*o,p=p*m+y*o;const _=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=_,c*=_,u*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=r[a],h=r[a+1],x=r[a+2],g=r[a+3];return e[t]=o*g+u*p+l*x-c*h,e[t+1]=l*g+u*h+c*p-o*x,e[t+2]=c*g+u*x+o*h-l*p,e[t+3]=u*g-o*p-l*h-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(r/2),h=l(i/2),x=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*x*g,this._y=c*x*p-h*u*g,this._z=c*u*g+h*x*p,this._w=c*u*p-h*x*g;break;case"YXZ":this._x=h*u*p+c*x*g,this._y=c*x*p-h*u*g,this._z=c*u*g-h*x*p,this._w=c*u*p+h*x*g;break;case"ZXY":this._x=h*u*p-c*x*g,this._y=c*x*p+h*u*g,this._z=c*u*g+h*x*p,this._w=c*u*p-h*x*g;break;case"ZYX":this._x=h*u*p-c*x*g,this._y=c*x*p+h*u*g,this._z=c*u*g-h*x*p,this._w=c*u*p+h*x*g;break;case"YZX":this._x=h*u*p+c*x*g,this._y=c*x*p+h*u*g,this._z=c*u*g-h*x*p,this._w=c*u*p-h*x*g;break;case"XZY":this._x=h*u*p-c*x*g,this._y=c*x*p-h*u*g,this._z=c*u*g+h*x*p,this._w=c*u*p+h*x*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],h=i+o+p;if(h>0){const x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(i>o&&i>p){const x=2*Math.sqrt(1+i-o-p);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>p){const x=2*Math.sqrt(1+o-i-p);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{const x=2*Math.sqrt(1+p-i-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yl=class yl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*u,this.y=i+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yl.prototype.isVector3=!0;let Y=yl;const la=new Y,Wl=new oi,bl=class bl{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],h=i[2],x=i[5],g=i[8],y=s[0],f=s[3],m=s[6],_=s[1],C=s[4],S=s[7],P=s[2],A=s[5],d=s[8];return r[0]=a*y+o*_+l*P,r[3]=a*f+o*C+l*A,r[6]=a*m+o*S+l*d,r[1]=c*y+u*_+p*P,r[4]=c*f+u*C+p*A,r[7]=c*m+u*S+p*d,r[2]=h*y+x*_+g*P,r[5]=h*f+x*C+g*A,r[8]=h*m+x*S+g*d,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,h=o*l-u*r,x=c*r-a*l,g=t*p+i*h+s*x;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=p*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=x*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ca.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bl.prototype.isMatrix3=!0;let Xe=bl;const ca=new Xe,Xl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){const n={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vr]:{primaries:e,whitePoint:i,transfer:Wr,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const $e=vf();function Wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Di;class _f{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Di===void 0&&(Di=Xr("canvas")),Di.width=e.width,Di.height=e.height;const s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Di}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wn(t[i]/255)*255):t[i]=Wn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Mf=0;class rl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ua(s[a].image)):r.push(ua(s[a]))}else r=ua(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ua(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_f.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let Sf=0;const ha=new Y;class Ft extends hi{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=zn,s=zn,r=Xt,a=Ai,o=_n,l=cn,c=Ft.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ss(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ja:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ja:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=pu;Ft.DEFAULT_ANISOTROPY=1;const El=class El{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ke(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],x=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,S=(x+1)/2,P=(m+1)/2,A=(u+h)/4,d=(p+y)/4,M=(g+f)/4;return C>S&&C>P?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=A/i,r=d/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=M/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=d/r,s=M/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-g)*(f-g)+(p-y)*(p-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(p-y)/_,this.z=(h-u)/_,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};El.prototype.isVector4=!0;let ut=El;class yf extends hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ft({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new rl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ot extends yf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Au extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bf extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Qr=class Qr{constructor(e,t,i,s,r,a,o,l,c,u,p,h,x,g,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,p,h,x,g,y,f)}set(e,t,i,s,r,a,o,l,c,u,p,h,x,g,y,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=p,m[14]=h,m[3]=x,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const h=a*u,x=a*p,g=o*u,y=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=x+g*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=g+x*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,x=l*p,g=c*u,y=c*p;t[0]=h+y*o,t[4]=g*o-x,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=x*o-g,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,x=l*p,g=c*u,y=c*p;t[0]=h-y*o,t[4]=-a*p,t[8]=g+x*o,t[1]=x+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,x=a*p,g=o*u,y=o*p;t[0]=l*u,t[4]=g*c-x,t[8]=h*c+y,t[1]=l*p,t[5]=y*c+h,t[9]=x*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,x=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-h*p,t[8]=g*p+x,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=x*p+g,t[10]=h-y*p}else if(e.order==="XZY"){const h=a*l,x=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=h*p+y,t[5]=a*u,t[9]=x*p-g,t[2]=g*p-x,t[6]=o*u,t[10]=y*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Tf)}lookAt(e,t,i){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),Zn.crossVectors(i,an),Zn.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Zn.crossVectors(i,an)),Zn.normalize(),Vs.crossVectors(an,Zn),s[0]=Zn.x,s[4]=Vs.x,s[8]=an.x,s[1]=Zn.y,s[5]=Vs.y,s[9]=an.y,s[2]=Zn.z,s[6]=Vs.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],h=i[9],x=i[13],g=i[2],y=i[6],f=i[10],m=i[14],_=i[3],C=i[7],S=i[11],P=i[15],A=s[0],d=s[4],M=s[8],R=s[12],b=s[1],z=s[5],I=s[9],F=s[13],k=s[2],V=s[6],K=s[10],D=s[14],B=s[3],G=s[7],q=s[11],se=s[15];return r[0]=a*A+o*b+l*k+c*B,r[4]=a*d+o*z+l*V+c*G,r[8]=a*M+o*I+l*K+c*q,r[12]=a*R+o*F+l*D+c*se,r[1]=u*A+p*b+h*k+x*B,r[5]=u*d+p*z+h*V+x*G,r[9]=u*M+p*I+h*K+x*q,r[13]=u*R+p*F+h*D+x*se,r[2]=g*A+y*b+f*k+m*B,r[6]=g*d+y*z+f*V+m*G,r[10]=g*M+y*I+f*K+m*q,r[14]=g*R+y*F+f*D+m*se,r[3]=_*A+C*b+S*k+P*B,r[7]=_*d+C*z+S*V+P*G,r[11]=_*M+C*I+S*K+P*q,r[15]=_*R+C*F+S*D+P*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],x=e[14],g=e[3],y=e[7],f=e[11],m=e[15],_=l*x-c*h,C=o*x-c*p,S=o*h-l*p,P=a*x-c*u,A=a*h-l*u,d=a*p-o*u;return t*(y*_-f*C+m*S)-i*(g*_-f*P+m*A)+s*(g*C-y*P+m*d)-r*(g*S-y*A+f*d)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],x=e[11],g=e[12],y=e[13],f=e[14],m=e[15],_=t*o-i*a,C=t*l-s*a,S=t*c-r*a,P=i*l-s*o,A=i*c-r*o,d=s*c-r*l,M=u*y-p*g,R=u*f-h*g,b=u*m-x*g,z=p*f-h*y,I=p*m-x*y,F=h*m-x*f,k=_*F-C*I+S*z+P*b-A*R+d*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/k;return e[0]=(o*F-l*I+c*z)*V,e[1]=(s*I-i*F-r*z)*V,e[2]=(y*d-f*A+m*P)*V,e[3]=(h*A-p*d-x*P)*V,e[4]=(l*b-a*F-c*R)*V,e[5]=(t*F-s*b+r*R)*V,e[6]=(f*S-g*d-m*C)*V,e[7]=(u*d-h*S+x*C)*V,e[8]=(a*I-o*b+c*M)*V,e[9]=(i*b-t*I-r*M)*V,e[10]=(g*A-y*S+m*_)*V,e[11]=(p*S-u*A-x*_)*V,e[12]=(o*R-a*z-l*M)*V,e[13]=(t*z-i*R+s*M)*V,e[14]=(y*C-g*P-f*_)*V,e[15]=(u*P-p*C+h*_)*V,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,h=r*c,x=r*u,g=r*p,y=a*u,f=a*p,m=o*p,_=l*c,C=l*u,S=l*p,P=i.x,A=i.y,d=i.z;return s[0]=(1-(y+m))*P,s[1]=(x+S)*P,s[2]=(g-C)*P,s[3]=0,s[4]=(x-S)*A,s[5]=(1-(h+m))*A,s[6]=(f+_)*A,s[7]=0,s[8]=(g+C)*d,s[9]=(f-_)*d,s[10]=(1-(h+y))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length();const o=Ni.set(s[4],s[5],s[6]).length(),l=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pn.copy(this);const c=1/a,u=1/o,p=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=p,pn.elements[9]*=p,pn.elements[10]*=p,t.setFromRotationMatrix(pn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,u=2*r/(t-e),p=2*r/(i-s),h=(t+e)/(t-e),x=(i+s)/(i-s);let g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Mn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ls)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,u=2/(t-e),p=2/(i-s),h=-(t+e)/(t-e),x=-(i+s)/(i-s);let g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Mn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ls)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qr.prototype.isMatrix4=!0;let nt=Qr;const Ni=new Y,pn=new nt,Ef=new Y(0,0,0),Tf=new Y(1,1,1),Zn=new Y,Vs=new Y,an=new Y,Yl=new nt,Zl=new oi;class li{constructor(e=0,t=0,i=0,s=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wf=0;const Kl=new Y,Ui=new oi,Dn=new nt,Ws=new Y,us=new Y,Af=new Y,Lf=new oi,jl=new Y(1,0,0),Jl=new Y(0,1,0),Ql=new Y(0,0,1),$l={type:"added"},Rf={type:"removed"},Ii={type:"childadded",child:null},fa={type:"childremoved",child:null};let da=!0,pa=!0;class sn extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new Y,t=new li,i=new oi,s=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Xe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=da,this.matrixWorldAutoUpdate=pa,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis(Jl,e)}rotateZ(e){return this.rotateOnAxis(Ql,e)}translateOnAxis(e,t){return Kl.copy(e).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis(Jl,e)}translateZ(e){return this.translateOnAxis(Ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ws.copy(e):Ws.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(us,Ws,this.up):Dn.lookAt(Ws,us,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($l),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rf),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($l),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),x=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),x.length>0&&(i.animations=x),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),da}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),da=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pa=e}}sn.DEFAULT_UP=new Y(0,1,0);class tn extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cf={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const f=t.getJointPose(y,i),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),x=.02,g=.005;c.inputState.pinching&&h>x+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=x-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},gi={h:0,s:0,l:0};function ga(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=il(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ga(a,r,e+1/3),this.g=ga(a,r,e),this.b=ga(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const i=Lu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return $e.workingToColorSpace(Wt.copy(this),e),Math.round(Ke(Wt.r*255,0,255))*65536+Math.round(Ke(Wt.g*255,0,255))*256+Math.round(Ke(Wt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=en){$e.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,s=Wt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(gi),mn.s===0&&(mn.h=gi.h),gi.s===0&&(gi.h=mn.h);const i=Ts(mn.h,gi.h,t),s=Ts(mn.s,gi.s,t),r=Ts(mn.l,gi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new We;We.NAMES=Lu;class ol{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new ol(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xs extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gn=new Y,Nn=new Y,xa=new Y,Un=new Y,Fi=new Y,Oi=new Y,ec=new Y,va=new Y,_a=new Y,Ma=new Y,Sa=new ut,ya=new ut,ba=new ut;class ti{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gn.subVectors(s,t),Nn.subVectors(i,t),xa.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(Nn),l=gn.dot(xa),c=Nn.dot(Nn),u=Nn.dot(xa),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;const h=1/p,x=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-x-g,g,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Sa.setScalar(0),ya.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,i),ba.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sa,r.x),a.addScaledVector(ya,r.y),a.addScaledVector(ba,r.z),a}static isFrontFacing(e,t,i,s){return gn.subVectors(i,t),Nn.subVectors(e,t),gn.cross(Nn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),gn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ti.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Fi.subVectors(s,i),Oi.subVectors(r,i),va.subVectors(e,i);const l=Fi.dot(va),c=Oi.dot(va);if(l<=0&&c<=0)return t.copy(i);_a.subVectors(e,s);const u=Fi.dot(_a),p=Oi.dot(_a);if(u>=0&&p<=u)return t.copy(s);const h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Fi,a);Ma.subVectors(e,r);const x=Fi.dot(Ma),g=Oi.dot(Ma);if(g>=0&&x<=g)return t.copy(r);const y=x*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Oi,o);const f=u*g-x*p;if(f<=0&&p-u>=0&&x-g>=0)return ec.subVectors(r,s),o=(p-u)/(p-u+(x-g)),t.copy(s).addScaledVector(ec,o);const m=1/(f+y+h);return a=y*m,o=h*m,t.copy(i).addScaledVector(Fi,a).addScaledVector(Oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ci{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qs.copy(i.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),Ys.subVectors(this.max,hs),Bi.subVectors(e.a,hs),zi.subVectors(e.b,hs),ki.subVectors(e.c,hs),!Ea(Pf,Bi,zi,ki,Ys)))return!1;Kn.subVectors(zi,Bi),jn.subVectors(ki,zi),xi.subVectors(Bi,ki);let t=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-xi.z,xi.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,xi.z,0,-xi.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-xi.y,xi.x,0];return Ea(t,Bi,zi,ki,Ys)?(Zs.crossVectors(Kn,jn),t=[Zs.x,Zs.y,Zs.z],Ea(t,Bi,zi,ki,Ys)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const In=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],xn=new Y,qs=new Ci,Bi=new Y,zi=new Y,ki=new Y,Kn=new Y,jn=new Y,xi=new Y,hs=new Y,Ys=new Y,Zs=new Y,vi=new Y,Pf=[1,0,0,0,1,0,0,0,1];function Ea(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vi.fromArray(n,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),u=i.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Rt=new Y,Ks=new Ae;let Df=0;class ot extends hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=Kt,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):wu(e,this.array)}}class Ru extends ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Cu extends ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends ot{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Nf=new Ci,fs=new Y,Ta=new Y;class rs{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Nf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Ta)),this.expandByPoint(fs.copy(e.center).sub(Ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Uf=0;const un=new nt,wa=new sn,Hi=new Y,on=new Ci,ds=new Ci,yn=new Y,js=new Y,Js=new Y;class _t extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qh(e)?Cu:Ru)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(js.addVectors(this.boundingBox.min,on.min),Js.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(js),this.boundingBox.expandByPoint(Js)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(js.addVectors(on.min,ds.min),Js.addVectors(on.max,ds.max),on.expandByPoint(js),on.expandByPoint(Js)):(on.expandByPoint(ds.min),on.expandByPoint(ds.max))}on.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(e,c),yn.add(Hi)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new Y,l[R]=new Y;const u=new Y,p=new Y,h=new Y,x=new Ae,g=new Ae,y=new Ae,f=new Y,m=new Y;function _(R,b,z){c[R]=c[b]=c[z]=1,u.fromBufferAttribute(i,R),p.fromBufferAttribute(i,b),h.fromBufferAttribute(i,z),x.fromBufferAttribute(r,R),g.fromBufferAttribute(r,b),y.fromBufferAttribute(r,z),p.sub(u),h.sub(u),g.sub(x),y.sub(x);const I=1/(g.x*y.y-y.x*g.y);isFinite(I)&&(f.copy(p).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(I),m.copy(h).multiplyScalar(g.x).addScaledVector(p,-y.x).multiplyScalar(I),o[R].add(f),o[b].add(f),o[z].add(f),l[R].add(m),l[b].add(m),l[z].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let R=0,b=C.length;R<b;++R){const z=C[R],I=z.start,F=z.count;for(let k=I,V=Math.min(e.count,I+F);k<V;k+=3)_(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const S=new Y,P=new Y,A=new Y,d=new Y;function M(R){A.fromBufferAttribute(s,R),d.copy(A);const b=o[R];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(d.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(d,S).normalize()),P.crossVectors(d,b);const I=P.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,I)}for(let R=0,b=i.count;R<b;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,x=i.count;h<x;h++)i.setXYZ(h,0,0,0);const s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,u=new Y,p=new Y;if(e)for(let h=0,x=e.count;h<x;h+=3){const g=e.getX(h+0),y=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,x=t.count;h<x;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u);let x=0,g=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*u;for(let m=0;m<u;m++)h[g++]=c[x++]}return new ot(h,u,p)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _t,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){const h=c[u],x=e(h,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){const x=c[p];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],p=r[c];for(let h=0,x=p.length;h<x;h++)u.push(p[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Aa=new Y,If=new Y,Ff=new Xe;class wn{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Aa.subVectors(i,t).cross(If.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Aa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ff.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Of=0;class as extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=bs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=fu,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Fn=new Y,La=new Y,Qs=new Y,$s=new Y;class ea{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){La.copy(e).add(t).multiplyScalar(.5),Qs.copy(t).sub(e).normalize(),$s.copy(this.origin).sub(La);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Qs),o=$s.dot(this.direction),l=-$s.dot(Qs),c=$s.lengthSq(),u=Math.abs(1-a*a);let p,h,x,g;if(u>0)if(p=a*l-o,h=a*o-l,g=r*u,p>=0)if(h>=-g)if(h<=g){const y=1/u;p*=y,h*=y,x=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),x=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),x=-p*p+h*(h+2*l)+c;else h<=-g?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+h*(h+2*l)+c):h<=g?(p=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),x=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(La).addScaledVector(Qs,h),x}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);const i=Fn.dot(this.direction),s=Fn.dot(Fn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,h=e.y-a.y,x=e.z-a.z,g=t.x-a.x,y=t.y-a.y,f=t.z-a.z,m=i.x-a.x,_=i.y-a.y,C=i.z-a.z,S=Math.abs(l),P=Math.abs(c),A=Math.abs(u);let d,M,R,b,z,I,F,k,V,K,D,B;if(S>=P&&S>=A?(R=l,I=p,V=g,B=m,l>=0?(d=c,M=u,b=h,z=x,F=y,k=f,K=_,D=C):(d=u,M=c,b=x,z=h,F=f,k=y,K=C,D=_)):P>=A?(R=c,I=h,V=y,B=_,c>=0?(d=u,M=l,b=x,z=p,F=f,k=g,K=C,D=m):(d=l,M=u,b=p,z=x,F=g,k=f,K=m,D=C)):(R=u,I=x,V=f,B=C,u>=0?(d=l,M=c,b=p,z=h,F=g,k=y,K=m,D=_):(d=c,M=l,b=h,z=p,F=y,k=g,K=_,D=m)),R===0)return null;const G=d/R,q=M/R,se=1/R,ae=b-G*I,xe=z-q*I,J=F-G*V,de=k-q*V,pe=K-G*B,me=D-q*B,re=pe*de-me*J,he=ae*me-xe*pe,Ue=J*xe-de*ae;if(s){if(re<0||he<0||Ue<0)return null}else if((re<0||he<0||Ue<0)&&(re>0||he>0||Ue>0))return null;const le=re+he+Ue;if(le===0)return null;const Re=se*(re*I+he*V+Ue*B);return(le>0?Re<0:Re>0)?null:this.at(Re/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ll extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tc=new nt,_i=new ea,er=new rs,nc=new Y,tr=new Y,nr=new Y,ir=new Y,ic=new Y,sc=new Y,rc=new Y,sr=new Ae,rr=new Ae,ar=new Ae,Ra=new ut,or=new ut,ac=new Y,lr=new Y;class mt extends sn{constructor(e=new _t,t=new ll){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){or.setScalar(0);for(let c=0,u=a.length;c<u;c++){const p=l[c];p!==0&&(Ra.fromBufferAttribute(a[c],t),o?or.addScaledVector(Ra,p):or.addScaledVector(Ra.sub(i),p))}i.add(or)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),er.copy(i.boundingSphere),er.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(er.containsPoint(_i.origin)===!1&&(_i.intersectSphere(er,nc)===null||_i.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(tc),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){const f=h[g],m=a[f.materialIndex],_=Math.max(f.start,x.start),C=Math.min(o.count,Math.min(f.start+f.count,x.start+x.count));for(let S=_,P=C;S<P;S+=3){const A=o.getX(S),d=o.getX(S+1),M=o.getX(S+2);s=cr(this,m,e,i,c,u,p,A,d,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let f=g,m=y;f<m;f+=3){const _=o.getX(f),C=o.getX(f+1),S=o.getX(f+2);s=cr(this,a,e,i,c,u,p,_,C,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){const f=h[g],m=a[f.materialIndex],_=Math.max(f.start,x.start),C=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let S=_,P=C;S<P;S+=3){const A=S,d=S+1,M=S+2;s=cr(this,m,e,i,c,u,p,A,d,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let f=g,m=y;f<m;f+=3){const _=f,C=f+1,S=f+2;s=cr(this,a,e,i,c,u,p,_,C,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function Bf(n,e,t,i,s,r,a,o){let l;if(e.side===jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;lr.copy(o),lr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(lr);return c<t.near||c>t.far?null:{distance:c,point:lr.clone(),object:n}}function cr(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,tr),n.getVertexAttribute("position",l,nr),n.getVertexAttribute("position",c,ir);const u=Bf(n,e,t,i,tr,nr,ir,ac);if(u){const p=new Y;ti.getBarycoord(ac,tr,nr,ir,p),s&&(n.getVertexAttribute("uv",o,sr),n.getVertexAttribute("uv",l,rr),n.getVertexAttribute("uv",c,ar),u.uv=new Ae().addScaledVector(sr,p.x).addScaledVector(rr,p.y).addScaledVector(ar,p.z)),r&&(n.getVertexAttribute("uv1",o,sr),n.getVertexAttribute("uv1",l,rr),n.getVertexAttribute("uv1",c,ar),u.uv1=new Ae().addScaledVector(sr,p.x).addScaledVector(rr,p.y).addScaledVector(ar,p.z)),a&&(n.getVertexAttribute("normal",o,ic),n.getVertexAttribute("normal",l,sc),n.getVertexAttribute("normal",c,rc),u.normal=new Y().addScaledVector(ic,p.x).addScaledVector(sc,p.y).addScaledVector(rc,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new Y,materialIndex:0};ti.getNormal(tr,nr,ir,h.normal),u.face=h,u.barycoord=p}return u}class zs extends Ft{constructor(e=null,t=1,i=1,s,r,a,o,l,c=vt,u=vt,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cs extends ot{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gi=new nt,oc=new nt,ur=[],lc=new Ci,zf=new nt,ps=new mt,ms=new rs;class Ir extends mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gi),lc.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(lc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gi),ms.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(i),e.ray.intersectsSphere(ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gi),oc.multiplyMatrices(i,Gi),ps.matrixWorld=oc,ps.raycast(e,ur);for(let a=0,o=ur.length;a<o;a++){const l=ur[a];l.instanceId=r,l.object=this,t.push(l)}ur.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(s*this.count),s,this.count,$o,Kt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Mi=new rs,kf=new Ae(.5,.5),hr=new Y;class Ps{constructor(e=new wn,t=new wn,i=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],x=r[7],g=r[8],y=r[9],f=r[10],m=r[11],_=r[12],C=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-a,x-u,m-g,P-_).normalize(),s[1].setComponents(c+a,x+u,m+g,P+_).normalize(),s[2].setComponents(c+o,x+p,m+y,P+C).normalize(),s[3].setComponents(c-o,x-p,m-y,P-C).normalize(),i)s[4].setComponents(l,h,f,S).normalize(),s[5].setComponents(c-l,x-h,m-f,P-S).normalize();else if(s[4].setComponents(c-l,x-h,m-f,P-S).normalize(),t===Mn)s[5].setComponents(c+l,x+h,m+f,P+S).normalize();else if(t===Ls)s[5].setComponents(l,h,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=kf.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(hr.x=s.normal.x>0?e.max.x:e.min.x,hr.y=s.normal.y>0?e.max.y:e.min.y,hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const cc=new nt;class cl{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new cl().copy(this)}}class Pu extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const uc=new nt,Co=new ea,fr=new rs,dr=new Y;class Hf extends sn{constructor(e=new _t,t=new Pu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere),fr.applyMatrix4(s),fr.radius+=r,e.ray.intersectsSphere(fr)===!1)return;uc.copy(s).invert(),Co.copy(e.ray).applyMatrix4(uc);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let g=h,y=x;g<y;g++){const f=c.getX(g);dr.fromBufferAttribute(p,f),hc(dr,f,l,s,e,t,this)}}else{const h=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let g=h,y=x;g<y;g++)dr.fromBufferAttribute(p,g),hc(dr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hc(n,e,t,i,s,r,a){const o=Co.distanceSqToPoint(n);if(o<t){const l=new Y;Co.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Du extends Ft{constructor(e=[],t=ri,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nu extends Ft{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Li extends Ft{constructor(e,t,i=Cn,s,r,a,o=vt,l=vt,c,u=qn,p=1){if(u!==qn&&u!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:p};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Uu extends Li{constructor(e,t=Cn,i=ri,s,r,a=vt,o=vt,l,c=qn){const u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Iu extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ci extends _t{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],p=[];let h=0,x=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(p,2));function g(y,f,m,_,C,S,P,A,d,M,R){const b=S/d,z=P/M,I=S/2,F=P/2,k=A/2,V=d+1,K=M+1;let D=0,B=0;const G=new Y;for(let q=0;q<K;q++){const se=q*z-F;for(let ae=0;ae<V;ae++){const xe=ae*b-I;G[y]=xe*_,G[f]=se*C,G[m]=k,c.push(G.x,G.y,G.z),G[y]=0,G[f]=0,G[m]=A>0?1:-1,u.push(G.x,G.y,G.z),p.push(ae/d),p.push(1-q/M),D+=1}}for(let q=0;q<M;q++)for(let se=0;se<d;se++){const ae=h+se+V*q,xe=h+se+V*(q+1),J=h+(se+1)+V*(q+1),de=h+(se+1)+V*q;l.push(ae,xe,de),l.push(xe,J,de),B+=6}o.addGroup(x,B,R),x+=B,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ul extends _t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new Y,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){const x=i+p/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ii extends _t{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],p=[],h=[],x=[];let g=0;const y=[],f=i/2;let m=0;_(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(x,2));function _(){const S=new Y,P=new Y;let A=0;const d=(t-e)/i;for(let M=0;M<=r;M++){const R=[],b=M/r,z=b*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,k=F*l+o,V=Math.sin(k),K=Math.cos(k);P.x=z*V,P.y=-b*i+f,P.z=z*K,p.push(P.x,P.y,P.z),S.set(V,d,K).normalize(),h.push(S.x,S.y,S.z),x.push(F,1-b),R.push(g++)}y.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){const b=y[R][M],z=y[R+1][M],I=y[R+1][M+1],F=y[R][M+1];(e>0||R!==0)&&(u.push(b,z,F),A+=3),(t>0||R!==r-1)&&(u.push(z,I,F),A+=3)}c.addGroup(m,A,0),m+=A}function C(S){const P=g,A=new Ae,d=new Y;let M=0;const R=S===!0?e:t,b=S===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,f*b,0),h.push(0,b,0),x.push(.5,.5),g++;const z=g;for(let I=0;I<=s;I++){const k=I/s*l+o,V=Math.cos(k),K=Math.sin(k);d.x=R*K,d.y=f*b,d.z=R*V,p.push(d.x,d.y,d.z),h.push(0,b,0),A.x=V*.5+.5,A.y=K*.5*b+.5,x.push(A.x,A.y),g++}for(let I=0;I<s;I++){const F=P+I,k=z+I;S===!0?u.push(k,k+1,F):u.push(k+1,k,F),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hl extends _t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const C=new Y,S=new Y,P=new Y;for(let A=0;A<t.length;A+=3)x(t[A+0],C),x(t[A+1],S),x(t[A+2],P),l(C,S,P,_)}function l(_,C,S,P){const A=P+1,d=[];for(let M=0;M<=A;M++){d[M]=[];const R=_.clone().lerp(S,M/A),b=C.clone().lerp(S,M/A),z=A-M;for(let I=0;I<=z;I++)I===0&&M===A?d[M][I]=R:d[M][I]=R.clone().lerp(b,I/z)}for(let M=0;M<A;M++)for(let R=0;R<2*(A-M)-1;R++){const b=Math.floor(R/2);R%2===0?(h(d[M][b+1]),h(d[M+1][b]),h(d[M][b])):(h(d[M][b+1]),h(d[M+1][b+1]),h(d[M+1][b]))}}function c(_){const C=new Y;for(let S=0;S<r.length;S+=3)C.x=r[S+0],C.y=r[S+1],C.z=r[S+2],C.normalize().multiplyScalar(_),r[S+0]=C.x,r[S+1]=C.y,r[S+2]=C.z}function u(){const _=new Y;for(let C=0;C<r.length;C+=3){_.x=r[C+0],_.y=r[C+1],_.z=r[C+2];const S=f(_)/2/Math.PI+.5,P=m(_)/Math.PI+.5;a.push(S,1-P)}g(),p()}function p(){for(let _=0;_<a.length;_+=6){const C=a[_+0],S=a[_+2],P=a[_+4],A=Math.max(C,S,P),d=Math.min(C,S,P);A>.9&&d<.1&&(C<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function x(_,C){const S=_*3;C.x=e[S+0],C.y=e[S+1],C.z=e[S+2]}function g(){const _=new Y,C=new Y,S=new Y,P=new Y,A=new Ae,d=new Ae,M=new Ae;for(let R=0,b=0;R<r.length;R+=9,b+=6){_.set(r[R+0],r[R+1],r[R+2]),C.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),A.set(a[b+0],a[b+1]),d.set(a[b+2],a[b+3]),M.set(a[b+4],a[b+5]),P.copy(_).add(C).add(S).divideScalar(3);const z=f(P);y(A,b+0,_,z),y(d,b+2,C,z),y(M,b+4,S,z)}}function y(_,C,S,P){P<0&&_.x===1&&(a[C]=_.x-1),S.x===0&&S.z===0&&(a[C]=P/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.vertices,e.indices,e.radius,e.detail)}}class fl extends hl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fl(e.radius,e.detail)}}class ui extends _t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=e/o,h=t/l,x=[],g=[],y=[],f=[];for(let m=0;m<u;m++){const _=m*h-a;for(let C=0;C<c;C++){const S=C*p-r;g.push(S,-_,0),y.push(0,0,1),f.push(C/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const C=_+c*m,S=_+c*(m+1),P=_+1+c*(m+1),A=_+1+c*m;x.push(C,S,A),x.push(S,P,A)}this.setIndex(x),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class dl extends _t{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let p=e;const h=(t-e)/s,x=new Y,g=new Ae;for(let y=0;y<=s;y++){for(let f=0;f<=i;f++){const m=r+f/i*a;x.x=p*Math.cos(m),x.y=p*Math.sin(m),l.push(x.x,x.y,x.z),c.push(0,0,1),g.x=(x.x/t+1)/2,g.y=(x.y/t+1)/2,u.push(g.x,g.y)}p+=h}for(let y=0;y<s;y++){const f=y*(i+1);for(let m=0;m<i;m++){const _=m+f,C=_,S=_+i+1,P=_+i+2,A=_+1;o.push(C,S,A),o.push(S,P,A)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pl extends _t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],p=new Y,h=new Y,x=[],g=[],y=[],f=[];for(let m=0;m<=i;m++){const _=[],C=m/i,S=a+C*o,P=e*Math.cos(S),A=Math.sqrt(e*e-P*P);let d=0;m===0&&a===0?d=.5/t:m===i&&l===Math.PI&&(d=-.5/t);for(let M=0;M<=t;M++){const R=M/t,b=s+R*r;p.x=-A*Math.cos(b),p.y=P,p.z=A*Math.sin(b),g.push(p.x,p.y,p.z),h.copy(p).normalize(),y.push(h.x,h.y,h.z),f.push(R+d,1-C),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){const C=u[m][_+1],S=u[m][_],P=u[m+1][_],A=u[m+1][_+1];(m!==0||a>0)&&x.push(C,S,A),(m!==i-1||l<Math.PI)&&x.push(S,P,A)}this.setIndex(x),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ts(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(fc(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(fc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Yt(n){const e={};for(let t=0;t<n.length;t++){const i=ts(n[t]);for(const s in i)e[s]=i[s]}return e}function fc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const si={clone:ts,merge:Yt};var Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wt extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=Gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ou extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nn extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xf extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qf extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Bu extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Yf extends Bu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ca=new nt,dc=new Y,pc=new Y;class Zf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(dc),pc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ca,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ls||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pr=new Y,mr=new oi,bn=new Y;class zu extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pr,mr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(pr,mr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Jn=new Y,mc=new Ae,gc=new Ae;class vn extends zu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,mc,gc),t.subVectors(gc,mc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Es*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ml extends zu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Kf extends Zf{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jf extends Bu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Kf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Jf extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Vi=-90,Wi=1;class gl extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(Vi,Wi,e,t);s.layers=this.layers,this.add(s);const r=new vn(Vi,Wi,e,t);r.layers=this.layers,this.add(r);const a=new vn(Vi,Wi,e,t);a.layers=this.layers,this.add(a);const o=new vn(Vi,Wi,e,t);o.layers=this.layers,this.add(o);const l=new vn(Vi,Wi,e,t);l.layers=this.layers,this.add(l);const c=new vn(Vi,Wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,x),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Qf extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class $f{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ed.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ed(){this._document.hidden===!1&&this.reset()}const xc=new nt;class td{constructor(e,t,i=0,s=1/0){this.ray=new ea(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xc),this}intersectObject(e,t=!0,i=[]){return Po(e,this,i,t),i.sort(vc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Po(e[s],this,i,t);return i.sort(vc),i}}function vc(n,e){return n.distance-e.distance}function Po(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Po(r[a],e,t,!0)}}class _c{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class nd extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Mc(n,e,t,i){const s=id(i);switch(t){case _u:return n*e;case $o:return n*e/s.components*s.byteLength;case el:return n*e/s.components*s.byteLength;case ai:return n*e*2/s.components*s.byteLength;case tl:return n*e*2/s.components*s.byteLength;case Mu:return n*e*3/s.components*s.byteLength;case _n:return n*e*4/s.components*s.byteLength;case nl:return n*e*4/s.components*s.byteLength;case Pr:case Dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:case to:return Math.max(n,16)*Math.max(e,8)/4;case Qa:case eo:return Math.max(n,8)*Math.max(e,8)/2;case no:case io:case ro:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case Hr:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ho:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _o:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bo:case Eo:case To:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wo:case Ao:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Gr:case Lo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function id(n){switch(n){case cn:case mu:return{byteLength:1,components:1};case As:case gu:case kt:return{byteLength:2,components:1};case Jo:case Qo:return{byteLength:2,components:4};case Cn:case jo:case Kt:return{byteLength:4,components:1};case xu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vo}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ku(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sd(n){const e=new WeakMap;function t(l,c){const u=l.array,p=l.usage,h=u.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,u,p),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const p=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,p);else{h.sort(s);let x=0;for(let g=1;g<h.length;g++){const y=h[x],f=h[g];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++x,h[x]=f)}h.length=x+1;for(let g=0,y=h.length;g<y;g++){const f=h[g];n.bufferSubData(u,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_d=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Rd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,jd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,np=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ip=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ap=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Vp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$p=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,hm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Rm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Um=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:rd,alphahash_pars_fragment:ad,alphamap_fragment:od,alphamap_pars_fragment:ld,alphatest_fragment:cd,alphatest_pars_fragment:ud,aomap_fragment:hd,aomap_pars_fragment:fd,batching_pars_vertex:dd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:xd,iridescence_fragment:vd,bumpmap_pars_fragment:_d,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:bd,color_fragment:Ed,color_pars_fragment:Td,color_pars_vertex:wd,color_vertex:Ad,common:Ld,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Pd,emissivemap_fragment:Dd,emissivemap_pars_fragment:Nd,colorspace_fragment:Ud,colorspace_pars_fragment:Id,envmap_fragment:Fd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:jd,envmap_vertex:kd,fog_vertex:Hd,fog_pars_vertex:Gd,fog_fragment:Vd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Zd,lights_pars_begin:Kd,lights_toon_fragment:Jd,lights_toon_pars_fragment:Qd,lights_phong_fragment:$d,lights_phong_pars_fragment:ep,lights_physical_fragment:tp,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,lightprobes_pars_fragment:ap,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:up,map_fragment:hp,map_pars_fragment:fp,map_particle_fragment:dp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:xp,morphcolor_vertex:vp,morphnormal_vertex:_p,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:yp,normal_fragment_maps:bp,normal_pars_fragment:Ep,normal_pars_vertex:Tp,normal_vertex:wp,normalmap_pars_fragment:Ap,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Pp,opaque_fragment:Dp,packing:Np,premultiplied_alpha_fragment:Up,project_vertex:Ip,dithering_fragment:Fp,dithering_pars_fragment:Op,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Vp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:Zp,specularmap_pars_fragment:Kp,tonemapping_fragment:jp,tonemapping_pars_fragment:Jp,transmission_fragment:Qp,transmission_pars_fragment:$p,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:am,backgroundCube_frag:om,cube_vert:lm,cube_frag:cm,depth_vert:um,depth_frag:hm,distance_vert:fm,distance_frag:dm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:xm,meshbasic_vert:vm,meshbasic_frag:_m,meshlambert_vert:Mm,meshlambert_frag:Sm,meshmatcap_vert:ym,meshmatcap_frag:bm,meshnormal_vert:Em,meshnormal_frag:Tm,meshphong_vert:wm,meshphong_frag:Am,meshphysical_vert:Lm,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Pm,points_vert:Dm,points_frag:Nm,shadow_vert:Um,shadow_frag:Im,sprite_vert:Fm,sprite_frag:Om};class xl extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Du(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ci(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:Ei});r.uniforms.tEquirect.value=t;const a=new mt(s,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Xt),new gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Hu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gl(1,10,null),this._boxMesh=new mt(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ri||e.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Yr(n,e,t){return new xl(n,{minFilter:Ai,generateMipmaps:e,type:kt,colorSpace:Vr,depthBuffer:t})}function os(n,e,t){return new wt({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:jt,blending:Ei,depthTest:!1,depthWrite:!1})}function Sc(n){return os(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yc(n){return os(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Bm=256,bc=256,zm=512;class km{constructor(e){this._cubeMapGenerator=new Hu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qr(6/r),16),Bm),o=Math.min(2*a,bc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Yr(a,!1,!1),i.texture.minFilter=Xt);const p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hm());const h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ri||e.mapping===wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qr(s),bc),zm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Hm(){return os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Te={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},An={basic:{uniforms:Yt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Yt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Yt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Yt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Yt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Yt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Yt([Te.points,Te.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Yt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Yt([Te.common,Te.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Yt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Yt([Te.sprite,Te.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Yt([Te.common,Te.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Yt([Te.lights,Te.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};An.physical={uniforms:Yt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const gr={r:0,b:0,g:0},Gm=new nt,Gu=new Xe;Gu.set(-1,0,0,0,1,0,0,0,1);function Vm(n,e,t,i,s,r){const a=new We(0);let o=s===!0?0:1,l,c,u=null,p=0,h=null,x=new WeakMap,g=null;function y(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){const d=A.mapping;(d===ri||d===wi||d===Rr||d===Cr)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=f(P):A=e.get(A)}return A}function f(P){const A=P.background;let d=x.get(P);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},x.set(P,d));const M=P.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==M){const R=A.image;if(!(R&&(A.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new km(n)),d.renderTarget=g.fromTexture(A,M,d.renderTarget),d.texture!==A&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),A.addEventListener("dispose",d.onTextureDispose),d.texture=A),d.version=A.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function m(P){let A=!1;const d=y(P);d===null?C(a,o):d&&d.isColor&&(C(d,1),A=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(P,A){const d=y(A);d&&d.isCubeTexture?(c===void 0&&(c=new mt(new ci(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:ts(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gu),c.material.toneMapped=$e.getTransfer(d.colorSpace)!==ct,(u!==d||p!==d.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=d,p=d.version,h=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new mt(new ui(2,2),new wt({name:"BackgroundMaterial",uniforms:ts(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=$e.getTransfer(d.colorSpace)!==ct,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||p!==d.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=d,p=d.version,h=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,A){P.getRGB(gr,Fu(n)),t.buffers.color.setClear(gr.r,gr.g,gr.b,A,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,A=1){a.set(P),o=A,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,C(a,o)},render:m,addToRenderList:_,dispose:S}}function Wm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(z,I,F,k,V){let K=!1;const D=p(z,k,F,I);r!==D&&(r=D,c(r.object)),K=x(z,k,F,V),K&&g(z,k,F,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(z,I,F,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function u(z){return n.deleteVertexArray(z)}function p(z,I,F,k){const V=k.wireframe===!0;let K=i[I.id];K===void 0&&(K={},i[I.id]=K);const D=z.isInstancedMesh===!0?z.id:0;let B=K[D];B===void 0&&(B={},K[D]=B);let G=B[F.id];G===void 0&&(G={},B[F.id]=G);let q=G[V];return q===void 0&&(q=h(l()),G[V]=q),q}function h(z){const I=[],F=[],k=[];for(let V=0;V<t;V++)I[V]=0,F[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:k,object:z,attributes:{},index:null}}function x(z,I,F,k){const V=r.attributes,K=I.attributes;let D=0;const B=F.getAttributes();for(const G in B)if(B[G].location>=0){const se=V[G];let ae=K[G];if(ae===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(ae=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(ae=z.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;D++}return r.attributesNum!==D||r.index!==k}function g(z,I,F,k){const V={},K=I.attributes;let D=0;const B=F.getAttributes();for(const G in B)if(B[G].location>=0){let se=K[G];se===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(se=z.instanceColor));const ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),V[G]=ae,D++}r.attributes=V,r.attributesNum=D,r.index=k}function y(){const z=r.newAttributes;for(let I=0,F=z.length;I<F;I++)z[I]=0}function f(z){m(z,0)}function m(z,I){const F=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;F[z]=1,k[z]===0&&(n.enableVertexAttribArray(z),k[z]=1),V[z]!==I&&(n.vertexAttribDivisor(z,I),V[z]=I)}function _(){const z=r.newAttributes,I=r.enabledAttributes;for(let F=0,k=I.length;F<k;F++)I[F]!==z[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function C(z,I,F,k,V,K,D){D===!0?n.vertexAttribIPointer(z,I,F,V,K):n.vertexAttribPointer(z,I,F,k,V,K)}function S(z,I,F,k){y();const V=k.attributes,K=F.getAttributes(),D=I.defaultAttributeValues;for(const B in K){const G=K[B];if(G.location>=0){let q=V[B];if(q===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(q=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(q=z.instanceColor)),q!==void 0){const se=q.normalized,ae=q.itemSize,xe=e.get(q);if(xe===void 0)continue;const J=xe.buffer,de=xe.type,pe=xe.bytesPerElement,me=de===n.INT||de===n.UNSIGNED_INT||q.gpuType===jo;if(q.isInterleavedBufferAttribute){const re=q.data,he=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Ue=q.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)m(G.location+le,re.meshPerAttribute);z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<G.locationSize;le++)f(G.location+le);n.bindBuffer(n.ARRAY_BUFFER,J);for(let le=0;le<G.locationSize;le++)C(G.location+le,ae/G.locationSize,de,se,he*pe,(Ue+ae/G.locationSize*le)*pe,me)}else{if(q.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)m(G.location+re,q.meshPerAttribute);z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let re=0;re<G.locationSize;re++)f(G.location+re);n.bindBuffer(n.ARRAY_BUFFER,J);for(let re=0;re<G.locationSize;re++)C(G.location+re,ae/G.locationSize,de,se,ae*pe,ae/G.locationSize*re*pe,me)}}else if(D!==void 0){const se=D[B];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(G.location,se);break;case 3:n.vertexAttrib3fv(G.location,se);break;case 4:n.vertexAttrib4fv(G.location,se);break;default:n.vertexAttrib1fv(G.location,se)}}}}_()}function P(){R();for(const z in i){const I=i[z];for(const F in I){const k=I[F];for(const V in k){const K=k[V];for(const D in K)u(K[D].object),delete K[D];delete k[V]}}delete i[z]}}function A(z){if(i[z.id]===void 0)return;const I=i[z.id];for(const F in I){const k=I[F];for(const V in k){const K=k[V];for(const D in K)u(K[D].object),delete K[D];delete k[V]}}delete i[z.id]}function d(z){for(const I in i){const F=i[I];for(const k in F){const V=F[k];if(V[z.id]===void 0)continue;const K=V[z.id];for(const D in K)u(K[D].object),delete K[D];delete V[z.id]}}}function M(z){for(const I in i){const F=i[I],k=z.isInstancedMesh===!0?z.id:0,V=F[k];if(V!==void 0){for(const K in V){const D=V[K];for(const B in D)u(D[B].object),delete D[B];delete V[K]}delete F[k],Object.keys(F).length===0&&delete i[I]}}}function R(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:f,disableUnusedAttributes:_}}function Xm(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let x=0;x<u;x++)h+=c[x];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==_n&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){const M=d===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==cn&&d!==Kt&&!M&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:C,maxFragmentUniforms:S,maxSamples:P,samples:A}}function Ym(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new wn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const x=p.length!==0||h||i!==0||s;return s=h,i=p.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,x){const g=p.clippingPlanes,y=p.clipIntersection,f=p.clipShadows,m=n.get(p);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{const _=r?0:i,C=_*4;let S=m.clippingState||null;l.value=S,S=u(g,h,C,x);for(let P=0;P!==C;++P)S[P]=t[P];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,x,g){const y=p!==null?p.length:0;let f=null;if(y!==0){if(f=l.value,g!==!0||f===null){const m=x+y*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let C=0,S=x;C!==y;++C,S+=4)a.copy(p[C]).applyMatrix4(_,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}const Ec=256,Zm=3,Km=20,Vu=256,Wu=16,jm=3,Jm=new Y,Qm=new We;class Ds{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Jm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,h=l.autoClearColor,x=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Qm));const f=new gl(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=x,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ec,qr(e))}_fromTexture(e,t){e.mapping===ri||e.mapping===wi?this._setSize(e.image.length===0?Ec:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Yr(e,!1,!1),i=Math.log2(e)-Zm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$m(),this._integrationMaterial=e0());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wu);for(let a=0;a<=i;a++){const o=Ds.lodToRoughness(a,i);if(a>i-jm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t0());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function $m(){return os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e0(){return os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t0(){return os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Km}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function n0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,x=!1){return h==null?null:x?a(h):r(h)}function r(h){if(h&&h.isTexture){const x=h.mapping;if(x===Rr||x===Cr)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const y=new xl(g.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const x=h.mapping,g=x===Rr||x===Cr,y=x===ri||x===wi;if(g||y){let f=t.get(h);const m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Ds(n)),f=g?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{const _=h.image;return g&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Ds(n)),f=g?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,x){return x===Rr?h.mapping=ri:x===Cr&&(h.mapping=wi),h}function l(h){let x=0;const g=6;for(let y=0;y<g;y++)h[y]!==void 0&&x++;return x===g}function c(h){const x=h.target;x.removeEventListener("dispose",c);const g=e.get(x);g!==void 0&&(e.delete(x),g.dispose())}function u(h){const x=h.target;x.removeEventListener("dispose",u);const g=t.get(x);g!==void 0&&(t.delete(x),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function i0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&kn("WebGLRenderer: "+i+" extension not supported."),s}}}function s0(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){const y=g.attributes;for(const f in y)e.update(y[f],n.ARRAY_BUFFER)}function p(g){const y=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const _=y!==null?y.count:f.count-1,C=f.count>=65535?Cu:Ru,S=new C(Math.ceil(_/3)*6,1),P=S.array;if(y!==null){const d=y.array;m=y.version;for(let M=0,R=0;M<_;M+=3){const b=d[M+0],z=d[M+1],I=d[M+2];P[R++]=b,P[R++]=z,P[R++]=z,P[R++]=I,P[R++]=I,P[R++]=b}}else{m=f.version;for(let d=0,M=0;d<_;d+=3){const R=d+0,b=d+1,z=d+2;P[M++]=R,P[M++]=b,P[M++]=b,P[M++]=z,P[M++]=z,P[M++]=R}}S.version=m;const A=r.get(g);A&&e.remove(A),r.set(g,S)}function h(g){const y=r.get(g);if(y){const f=g.index;f!==null&&y.version<f.version&&p(g)}else p(g);return r.get(g)}function x(){for(const g in s){const y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:x}}function r0(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){n.drawElements(i,h,r,p*a),t.update(h,i,1)}function c(p,h,x){x!==0&&(n.drawElementsInstanced(i,h,r,p*a,x),t.update(h,i,x))}function u(p,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,x);let y=0;for(let f=0;f<x;f++)y+=h[f];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function a0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function o0(n,e,t){const i=new WeakMap,s=new ut;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==p){let b=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var x=b;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),y===!0&&(S=2),f===!0&&(S=3);let P=o.attributes.position.count*S,A=1;P>e.maxTextureSize&&(A=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const d=new Float32Array(P*A*4*p),M=new Au(d,P,A,p);M.type=Kt,M.needsUpdate=!0;const R=S*4;for(let z=0;z<p;z++){const I=m[z],F=_[z],k=C[z],V=P*A*4*z;for(let K=0;K<I.count;K++){const D=K*R;g===!0&&(s.fromBufferAttribute(I,K),d[V+D+0]=s.x,d[V+D+1]=s.y,d[V+D+2]=s.z,d[V+D+3]=0),y===!0&&(s.fromBufferAttribute(F,K),d[V+D+4]=s.x,d[V+D+5]=s.y,d[V+D+6]=s.z,d[V+D+7]=0),f===!0&&(s.fromBufferAttribute(k,K),d[V+D+8]=s.x,d[V+D+9]=s.y,d[V+D+10]=s.z,d[V+D+11]=k.itemSize===4?s.w:1)}}h={count:p,texture:M,size:new Ae(P,A)},i.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function l0(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,p=c.geometry,h=e.get(c,p);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const c0={[Wo]:"LINEAR_TONE_MAPPING",[Xo]:"REINHARD_TONE_MAPPING",[qo]:"CINEON_TONE_MAPPING",[$r]:"ACES_FILMIC_TONE_MAPPING",[Zo]:"AGX_TONE_MAPPING",[Ko]:"NEUTRAL_TONE_MAPPING",[Yo]:"CUSTOM_TONE_MAPPING"};function u0(n,e,t,i,s,r){const a=new Ot(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new _t;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));const p=new Ou({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new mt(u,p),x=new ml(-1,1,1,-1,0,1);let g=null,y=null,f=!1,m,_=null,C=[],S=!1,P=performance.now();this.setSize=function(A,d){a.setSize(A,d),o!==null&&o.setSize(A,d),l!==null&&l.setSize(A,d);for(let M=0;M<C.length;M++){const R=C[M];R.setSize&&R.setSize(A,d)}},this.setEffects=function(A){C=A,S=C.length>0&&C[0].isRenderPass===!0;const d=a.width,M=a.height;C.length>0&&o===null&&(o=new Ot(d,M,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new Ot(d,M,{type:kt,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&C.some(b=>b.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Li(d,M),r===!0&&(c.format=Bn,c.type=es)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let b=0;b<C.length;b++){const z=C[b];z.setSize&&z.setSize(d,M),R&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(A,d){if(f||A.toneMapping===Vn&&C.length===0)return!1;if(_=d,d!==null){const M=d.width,R=d.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return S===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Vn,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=m,f=!0;const d=performance.now(),M=(d-P)/1e3;P=d;let R=a,b=o;for(let z=0;z<C.length;z++){const I=C[z];I.enabled!==!1&&(I.render(A,b,R,M),I.needsSwap!==!1&&(R=b,b=b===o?l:o))}if(g!==A.outputColorSpace||y!==A.toneMapping){g=A.outputColorSpace,y=A.toneMapping,p.defines={},$e.getTransfer(g)===ct&&(p.defines.SRGB_TRANSFER="");const z=c0[y];z&&(p.defines[z]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(_),A.render(h,x),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}const Xu=new Ft,qu=new Li(1,1),Yu=new Uu(1),Zu=new Au,Ku=new bf,ju=new Du,Tc=[],wc=[],Ac=new Float32Array(16),Lc=new Float32Array(9),Rc=new Float32Array(4);function ls(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Tc[s];if(r===void 0&&(r=new Float32Array(s),Tc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ta(n,e){let t=wc[e];t===void 0&&(t=new Int32Array(e),wc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function h0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function f0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function d0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function p0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function m0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Rc.set(i),n.uniformMatrix2fv(this.addr,!1,Rc),Ut(t,i)}}function g0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Lc.set(i),n.uniformMatrix3fv(this.addr,!1,Lc),Ut(t,i)}}function x0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Ac.set(i),n.uniformMatrix4fv(this.addr,!1,Ac),Ut(t,i)}}function v0(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function M0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function S0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function y0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function b0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function E0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function T0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function na(n){return n.version===0&&(n.compareFunction=bu,n.needsUpdate=!0),n}function w0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=na(qu):r=Xu,t.setTexture2D(e||r,s)}function A0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ku,s)}function L0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=na(Yu):r=ju,t.setTextureCube(e||r,s)}function R0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zu,s)}function C0(n){switch(n){case 5126:return h0;case 35664:return f0;case 35665:return d0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return v0;case 35667:case 35671:return _0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return y0;case 36294:return b0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return R0}}function P0(n,e){n.uniform1fv(this.addr,e)}function D0(n,e){const t=ls(e,this.size,2);n.uniform2fv(this.addr,t)}function N0(n,e){const t=ls(e,this.size,3);n.uniform3fv(this.addr,t)}function U0(n,e){const t=ls(e,this.size,4);n.uniform4fv(this.addr,t)}function I0(n,e){const t=ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function F0(n,e){const t=ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function O0(n,e){const t=ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B0(n,e){n.uniform1iv(this.addr,e)}function z0(n,e){n.uniform2iv(this.addr,e)}function k0(n,e){n.uniform3iv(this.addr,e)}function H0(n,e){n.uniform4iv(this.addr,e)}function G0(n,e){n.uniform1uiv(this.addr,e)}function V0(n,e){n.uniform2uiv(this.addr,e)}function W0(n,e){n.uniform3uiv(this.addr,e)}function X0(n,e){n.uniform4uiv(this.addr,e)}function q0(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=na(qu):a=Xu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Y0(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ku,r[a])}function Z0(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=na(Yu):a=ju;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function K0(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zu,r[a])}function j0(n){switch(n){case 5126:return P0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return I0;case 35675:return F0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return k0;case 35669:case 35673:return H0;case 5125:return G0;case 36294:return V0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return K0}}class J0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=C0(t.type)}}class Q0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j0(t.type)}}class $0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Pa=/(\w+)(\])?(\[|\.)?/g;function Cc(n,e){n.seq.push(e),n.map[e.id]=e}function eg(n,e,t){const i=n.name,s=i.length;for(Pa.lastIndex=0;;){const r=Pa.exec(i),a=Pa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cc(t,c===void 0?new J0(o,n,e):new Q0(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new $0(o),Cc(t,p)),t=p}}}class Fr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);eg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Pc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const tg=37297;let ng=0;function ig(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Dc=new Xe;function sg(n){$e._getMatrix(Dc,$e.workingColorSpace,n);const e=`mat3( ${Dc.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Wr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ig(n.getShaderSource(e),o)}else return r}function rg(n,e){const t=sg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ag={[Wo]:"Linear",[Xo]:"Reinhard",[qo]:"Cineon",[$r]:"ACESFilmic",[Zo]:"AgX",[Ko]:"Neutral",[Yo]:"Custom"};function og(n,e){const t=ag[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xr=new Y;function lg(){$e.getLuminanceCoefficients(xr);const n=xr.x.toFixed(4),e=xr.y.toFixed(4),t=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function ug(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ms(n){return n!==""}function Uc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ic(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(n){return n.replace(fg,dg)}function dg(n,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Do(t)}const pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(n){return n.replace(pg,mg)}function mg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const gg={[ys]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function xg(n){return gg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vg={[wi]:"ENVMAP_MODE_REFRACTION"};function _g(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Mg={[du]:"ENVMAP_BLENDING_MULTIPLY",[kh]:"ENVMAP_BLENDING_MIX",[Hh]:"ENVMAP_BLENDING_ADD"};function Sg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Mg[n.combine]||"ENVMAP_BLENDING_NONE"}function yg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=xg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_g(t),p=Sg(t),h=cg(t),x=ug(r),g=s.createProgram();let y,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ms).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ms).join(`
`),f.length>0&&(f+=`
`)):(y=[Oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),f=[Oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Vn?og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,rg("linearToOutputTexel",t.outputColorSpace),lg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),a=Do(a),a=Uc(a,t),a=Ic(a,t),o=Do(o),o=Uc(o,t),o=Ic(o,t),a=Fc(a),o=Fc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=m+y+a,C=m+f+o,S=Pc(s,s.VERTEX_SHADER,_),P=Pc(s,s.FRAGMENT_SHADER,C);s.attachShader(g,S),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(b){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(S)||"",F=s.getShaderInfoLog(P)||"",k=z.trim(),V=I.trim(),K=F.trim();let D=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,P);else{const G=Nc(s,S,"vertex"),q=Nc(s,P,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+k+`
`+G+`
`+q)}else k!==""?Ve("WebGLProgram: Program Info Log:",k):(V===""||K==="")&&(B=!1);B&&(b.diagnostics={runnable:D,programLog:k,vertexShader:{log:V,prefix:y},fragmentShader:{log:K,prefix:f}})}s.deleteShader(S),s.deleteShader(P),d=new Fr(s,g),M=hg(s,g)}let d;this.getUniforms=function(){return d===void 0&&A(this),d};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,tg)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ng++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=P,this}let bg=0;class Eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Tg(e),t.set(e,i)),i}}class Tg{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}}function wg(n){return n===ai||n===Hr||n===Gr}function Ag(n,e,t,i,s,r){const a=new al,o=new Eg,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,M,R,b,z,I){const F=b.fog,k=z.geometry,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,K=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,D=e.get(d.envMap||V,K),B=h[d.type];let G=i.precision;d.precision!==null&&(G=i.getMaxPrecision(d.precision),G!==d.precision&&Ve("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));const q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,se=q!==void 0?q.length:0;let ae=0;k.morphAttributes.position!==void 0&&(ae=1),k.morphAttributes.normal!==void 0&&(ae=2),k.morphAttributes.color!==void 0&&(ae=3);let xe,J,de,pe;if(B){const fe=An[B];xe=fe.vertexShader,J=fe.fragmentShader}else{xe=d.vertexShader,J=d.fragmentShader;const fe=o.getVertexShaderStage(d),Ie=o.getFragmentShaderStage(d);o.update(d,fe,Ie),de=fe.id,pe=Ie.id}const me=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),he=z.isInstancedMesh===!0,Ue=z.isBatchedMesh===!0,le=!!d.map,Re=!!d.matcap,Le=!!D,Ce=Le&&D.isPMREMTexture===!0,qe=!!d.aoMap,ge=!!d.lightMap,ft=!!d.bumpMap&&d.wireframe===!1,Je=!!d.normalMap,Fe=!!d.displacementMap,Mt=!!d.emissiveMap,At=!!d.metalnessMap,St=!!d.roughnessMap,bt=d.anisotropy>0,X=d.clearcoat>0,Lt=d.diffuseRoughness>0,ht=d.dispersion>0,Be=d.retroreflectivity>0,Me=d.iridescence>0,lt=d.sheen>0,Oe=d.transmission>0,ze=bt&&!!d.anisotropyMap,N=X&&!!d.clearcoatMap,T=X&&!!d.clearcoatNormalMap,j=X&&!!d.clearcoatRoughnessMap,ue=Lt&&!!d.diffuseRoughnessMap,oe=Me&&!!d.iridescenceMap,ve=Me&&!!d.iridescenceThicknessMap,ye=lt&&!!d.sheenColorMap,ie=lt&&!!d.sheenRoughnessMap,v=!!d.specularMap,w=!!d.specularColorMap,U=!!d.specularIntensityMap,E=Oe&&!!d.transmissionMap,O=Oe&&!!d.thicknessMap,H=!!d.gradientMap,Z=!!d.alphaMap,ne=d.alphaTest>0,ce=!!d.alphaHash,_e=!!d.extensions;let te=Vn;d.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(te=n.toneMapping);const He=Ce?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Se={shaderID:B,shaderType:d.type,shaderName:d.name,vertexShader:xe,fragmentShader:J,defines:d.defines,customVertexShaderID:de,customFragmentShaderID:pe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:Ue,batchingColor:Ue&&z._colorsTexture!==null,instancing:he,instancingColor:he&&z.instanceColor!==null,instancingMorph:he&&z.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:le,matcap:Re,envMap:Le,envMapMode:Le&&D.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?He.length-1:null,envMapSize:Ce?He[0].width:null,aoMap:qe,lightMap:ge,bumpMap:ft,normalMap:Je,displacementMap:Fe,emissiveMap:Mt,normalMapObjectSpace:Je&&d.normalMapType===Wh,normalMapTangentSpace:Je&&d.normalMapType===Ro,packedNormalMap:Je&&d.normalMapType===Ro&&wg(d.normalMap.format),metalnessMap:At,roughnessMap:St,anisotropy:bt,anisotropyMap:ze,clearcoat:X,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Lt,diffuseRoughnessMap:ue,dispersion:ht,retroreflection:Be,iridescence:Me,iridescenceMap:oe,iridescenceThicknessMap:ve,sheen:lt,sheenColorMap:ye,sheenRoughnessMap:ie,specularMap:v,specularColorMap:w,specularIntensityMap:U,transmission:Oe,transmissionMap:E,thicknessMap:O,gradientMap:H,opaque:d.transparent===!1&&d.blending===bs&&d.alphaToCoverage===!1,alphaMap:Z,alphaTest:ne,alphaHash:ce,combine:d.combine,mapUv:le&&x(d.map.channel),aoMapUv:qe&&x(d.aoMap.channel),lightMapUv:ge&&x(d.lightMap.channel),bumpMapUv:ft&&x(d.bumpMap.channel),normalMapUv:Je&&x(d.normalMap.channel),displacementMapUv:Fe&&x(d.displacementMap.channel),emissiveMapUv:Mt&&x(d.emissiveMap.channel),metalnessMapUv:At&&x(d.metalnessMap.channel),roughnessMapUv:St&&x(d.roughnessMap.channel),anisotropyMapUv:ze&&x(d.anisotropyMap.channel),clearcoatMapUv:N&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:ie&&x(d.sheenRoughnessMap.channel),specularMapUv:v&&x(d.specularMap.channel),specularColorMapUv:w&&x(d.specularColorMap.channel),specularIntensityMapUv:U&&x(d.specularIntensityMap.channel),transmissionMapUv:E&&x(d.transmissionMap.channel),thicknessMapUv:O&&x(d.thicknessMap.channel),alphaMapUv:Z&&x(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Je||bt),vertexNormals:!!k.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!k.attributes.uv&&(le||Z),fog:!!F,useFog:d.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&Je===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:re,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:le&&d.map.isVideoTexture===!0&&$e.getTransfer(d.map.colorSpace)===ct,decodeVideoTextureEmissive:Mt&&d.emissiveMap.isVideoTexture===!0&&$e.getTransfer(d.emissiveMap.colorSpace)===ct,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===zt,flipSided:d.side===jt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:_e&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&d.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function y(d){const M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(const R in d.defines)M.push(R),M.push(d.defines[R]);return d.isRawShaderMaterial===!1&&(f(M,d),m(M,d)),M.push(d.customProgramCacheKey),M.join()}function f(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function m(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function _(d){const M=h[d.type];let R;if(M){const b=An[M];R=si.clone(b.uniforms)}else R=d.uniforms;return R}function C(d,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new yg(n,M,d,s),c.push(R),u.set(M,R)),R}function S(d){if(--d.usedTimes===0){const M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function P(d){o.remove(d)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:C,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:A}}function Lg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Rg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Bc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function o(h,x,g,y,f,m){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:x,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:f,group:m},n[e]=_):(_.id=h.id,_.object=h,_.geometry=x,_.material=g,_.materialVariant=a(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=f,_.group=m),e++,_}function l(h,x,g,y,f,m,_){_.reversedDepth===!0&&(f=-f);const C=o(h,x,g,y,f,m);g.transmission>0?i.push(C):g.transparent===!0?s.push(C):t.push(C)}function c(h,x,g,y,f,m){const _=o(h,x,g,y,f,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,x){t.length>1&&t.sort(h||Rg),i.length>1&&i.sort(x||Bc),s.length>1&&s.sort(x||Bc)}function p(){for(let h=e,x=n.length;h<x;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function Cg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new zc,n.set(i,[a])):s>=r.length?(a=new zc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Pg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new We};break;case"SpotLight":t={position:new Y,direction:new Y,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function Dg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ng=0;function Ug(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ig(n){const e=new Pg,t=Dg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new nt,a=new nt;function o(c){let u=0,p=0,h=0,x=0,g=0,y=0,f=0,m=0,_=0,C=0,S=0,P=0,A=0,d=0,M=0,R=0;c.sort(Ug);for(let z=0,I=c.length;z<I;z++){const F=c[z],k=F.color,V=F.intensity,K=F.distance;let D=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ai?D=F.shadow.map.texture:D=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=k.r*V,p+=k.g*V,h+=k.b*V;else if(F.isSunLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const G=F.shadow,q=t.get(F);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=D;const se=G.getViewportCount();for(let ae=0;ae<se;ae++)i.sunShadowMatrix[y+ae]=G.getMatrix(ae),i.sunShadowCascade[y+ae]=G._cascadeData[ae];y+=se,g++}i.sun[x]=B,x++}else if(F.isDirectionalLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const G=F.shadow,q=t.get(F);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=F.shadow.matrix,P++}i.directional[f]=B,f++}else if(F.isSpotLight){const B=e.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(k).multiplyScalar(V),B.distance=K,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,i.spot[_]=B;const G=F.shadow;if(F.map&&(i.spotLightMap[M]=F.map,M++,G.updateMatrices(F),F.castShadow&&R++),i.spotLightMatrix[_]=G.matrix,F.castShadow){const q=t.get(F);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=D,d++}_++}else if(F.isRectAreaLight){const B=e.get(F);B.color.copy(k).multiplyScalar(V),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),i.rectArea[C]=B,C++}else if(F.isPointLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){const G=F.shadow,q=t.get(F);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=F.shadow.matrix,A++}i.point[m]=B,m++}else if(F.isHemisphereLight){const B=e.get(F);B.skyColor.copy(F.color).multiplyScalar(V),B.groundColor.copy(F.groundColor).multiplyScalar(V),i.hemi[S]=B,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;const b=i.hash;(b.sunLength!==x||b.directionalLength!==f||b.pointLength!==m||b.spotLength!==_||b.rectAreaLength!==C||b.hemiLength!==S||b.numSunShadows!==g||b.numDirectionalShadows!==P||b.numPointShadows!==A||b.numSpotShadows!==d||b.numSpotMaps!==M)&&(i.sun.length=x,i.directional.length=f,i.spot.length=_,i.rectArea.length=C,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,b.sunLength=x,b.directionalLength=f,b.pointLength=m,b.spotLength=_,b.rectAreaLength=C,b.hemiLength=S,b.numSunShadows=g,b.numDirectionalShadows=P,b.numPointShadows=A,b.numSpotShadows=d,b.numSpotMaps=M,i.version=Ng++)}function l(c,u){let p=0,h=0,x=0,g=0,y=0,f=0;const m=u.matrixWorldInverse;for(let _=0,C=c.length;_<C;_++){const S=c[_];if(S.isSunLight){const P=i.sun[p];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),p++}else if(S.isDirectionalLight){const P=i.directional[h];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),h++}else if(S.isSpotLight){const P=i.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),g++}else if(S.isRectAreaLight){const P=i.rectArea[y];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){const P=i.point[x];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),x++}else if(S.isHemisphereLight){const P=i.hemi[f];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function kc(n){const e=new Ig(n),t=[],i=[],s=[];function r(p){u.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(t,p)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fg(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new kc(n),e.set(s,[o])):r>=a.length?(o=new kc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zg=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],kg=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Hc=new nt,gs=new Y,Da=new Y;function Hg(n,e,t){let i=new Ps;const s=new Ae,r=new Ae,a=new ut,o=new Xf,l=new qf,c={},u=t.maxTextureSize,p={[Ti]:jt,[jt]:Ti,[zt]:zt},h=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),x=h.clone();x.defines.HORIZONTAL_PASS=1;const g=new _t;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new mt(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ys;let m=this.type;this.render=function(A,d,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===Sh&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ys);const R=n.getRenderTarget(),b=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ei),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==this.type;F&&d.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=A.length;k<V;k++){const K=A[k],D=K.shadow;if(D===void 0){Ve("WebGLShadowMap:",K,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const B=D.getFrameExtents();s.multiply(B),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,D.mapSize.y=r.y));const G=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||F===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===_s){if(K.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ot(s.x,s.y,{format:ai,type:kt,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),D.map.texture.name=K.name+".shadowMap",D.map.depthTexture=new Li(s.x,s.y,Kt),D.map.depthTexture.name=K.name+".shadowMapDepth",D.map.depthTexture.format=qn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=vt,D.map.depthTexture.magFilter=vt}else K.isPointLight?(D.map=new xl(s.x),D.map.depthTexture=new Uu(s.x,Cn)):(D.map=new Ot(s.x,s.y),D.map.depthTexture=new Li(s.x,s.y,Cn)),D.map.depthTexture.name=K.name+".shadowMap",D.map.depthTexture.format=qn,this.type===ys?(D.map.depthTexture.compareFunction=G?yu:Su,D.map.depthTexture.minFilter=Xt,D.map.depthTexture.magFilter=Xt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=vt,D.map.depthTexture.magFilter=vt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);const q=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();K.isPointLight!==!0&&D.updateMatrices(K,M);const se=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let ae=0;ae<q;ae++){const xe=D.getCamera(ae);if(K.isPointLight){const J=D.camera,de=D.matrix,pe=K.distance||J.far;pe!==J.far&&(J.far=pe,J.updateProjectionMatrix()),gs.setFromMatrixPosition(K.matrixWorld),J.position.copy(gs),Da.copy(J.position),Da.add(zg[ae]),J.up.copy(kg[ae]),J.lookAt(Da),J.updateMatrixWorld(),de.makeTranslation(-gs.x,-gs.y,-gs.z),Hc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Hc,J.coordinateSystem,J.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(D.map),n.clear());const J=D.getViewport(ae);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),I.viewport(a)}i=D.getFrustum(ae),S(d,M,xe,K,se,this.type)}D.isPointLightShadow!==!0&&this.type===_s&&_(D,M),D.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(R,b,z)};function _(A,d){const M=e.update(y);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ot(s.x,s.y,{format:ai,type:kt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(d,null,M,h,y,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(d,null,M,x,y,null)}function C(A,d,M,R){let b=null;const z=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)b=z;else if(b=M.isPointLight===!0?l:o,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){const I=b.uuid,F=d.uuid;let k=c[I];k===void 0&&(k={},c[I]=k);let V=k[F];V===void 0&&(V=b.clone(),k[F]=V,d.addEventListener("dispose",P)),b=V}if(b.visible=d.visible,b.wireframe=d.wireframe,R===_s?b.side=d.shadowSide!==null?d.shadowSide:d.side:b.side=d.shadowSide!==null?d.shadowSide:p[d.side],b.alphaMap=d.alphaMap,b.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,b.map=d.map,b.clipShadows=d.clipShadows,b.clippingPlanes=d.clippingPlanes,b.clipIntersection=d.clipIntersection,b.displacementMap=d.displacementMap,b.displacementScale=d.displacementScale,b.displacementBias=d.displacementBias,b.wireframeLinewidth=d.wireframeLinewidth,b.linewidth=d.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=n.properties.get(b);I.light=M}return b}function S(A,d,M,R,b,z){if(A.visible===!1)return;if(A.layers.test(b)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===_s)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);const k=e.update(A),V=A.material;if(Array.isArray(V)){const K=k.groups;for(let D=0,B=K.length;D<B;D++){const G=K[D],q=V[G.materialIndex];if(q&&q.visible){const se=C(A,q,R,z);A.onBeforeShadow(n,A,d,M,k,se,G),n.renderBufferDirect(M,null,k,se,A,G),A.onAfterShadow(n,A,d,M,k,se,G)}}}else if(V.visible){const K=C(A,V,R,z);A.onBeforeShadow(n,A,d,M,k,K,null),n.renderBufferDirect(M,null,k,K,A,null),A.onAfterShadow(n,A,d,M,k,K,null)}}const F=A.children;for(let k=0,V=F.length;k<V;k++)S(F[k],d,M,R,b,z)}function P(A){A.target.removeEventListener("dispose",P);for(const M in c){const R=c[M],b=A.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function Gg(n,e){function t(){let E=!1;const O=new ut;let H=null;const Z=new ut(0,0,0,0);return{setMask:function(ne){H!==ne&&!E&&(n.colorMask(ne,ne,ne,ne),H=ne)},setLocked:function(ne){E=ne},setClear:function(ne,ce,_e,te,He){He===!0&&(ne*=te,ce*=te,_e*=te),O.set(ne,ce,_e,te),Z.equals(O)===!1&&(n.clearColor(ne,ce,_e,te),Z.copy(O))},reset:function(){E=!1,H=null,Z.set(-1,0,0,0)}}}function i(){let E=!1,O=!1,H=null,Z=null,ne=null;return{setReversed:function(ce){if(O!==ce){const _e=e.get("EXT_clip_control");ce?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),O=ce;const te=ne;ne=null,this.setClear(te)}},getReversed:function(){return O},setTest:function(ce){ce?re(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(ce){H!==ce&&!E&&(n.depthMask(ce),H=ce)},setFunc:function(ce){if(O&&(ce=tf[ce]),Z!==ce){switch(ce){case Va:n.depthFunc(n.NEVER);break;case Wa:n.depthFunc(n.ALWAYS);break;case Xa:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case qa:n.depthFunc(n.EQUAL);break;case Ya:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=ce}},setLocked:function(ce){E=ce},setClear:function(ce){ne!==ce&&(ne=ce,O&&(ce=1-ce),n.clearDepth(ce))},reset:function(){E=!1,H=null,Z=null,ne=null,O=!1}}}function s(){let E=!1,O=null,H=null,Z=null,ne=null,ce=null,_e=null,te=null,He=null;return{setTest:function(Se){E||(Se?re(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(Se){O!==Se&&!E&&(n.stencilMask(Se),O=Se)},setFunc:function(Se,fe,Ie){(H!==Se||Z!==fe||ne!==Ie)&&(n.stencilFunc(Se,fe,Ie),H=Se,Z=fe,ne=Ie)},setOp:function(Se,fe,Ie){(ce!==Se||_e!==fe||te!==Ie)&&(n.stencilOp(Se,fe,Ie),ce=Se,_e=fe,te=Ie)},setLocked:function(Se){E=Se},setClear:function(Se){He!==Se&&(n.clearStencil(Se),He=Se)},reset:function(){E=!1,O=null,H=null,Z=null,ne=null,ce=null,_e=null,te=null,He=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},p={},h={},x=new WeakMap,g=[],y=null,f=!1,m=null,_=null,C=null,S=null,P=null,A=null,d=null,M=new We(0,0,0),R=0,b=!1,z=null,I=null,F=null,k=null,V=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,B=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=B>=2);let q=null,se={};const ae=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),J=new ut().fromArray(ae),de=new ut().fromArray(xe);function pe(E,O,H,Z){const ne=new Uint8Array(4),ce=n.createTexture();n.bindTexture(E,ce),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<H;_e++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(O,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(O+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return ce}const me={};me[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(n.DEPTH_TEST),a.setFunc(ws),Je(!1),Fe(Fl),re(n.CULL_FACE),ge(Ei);function re(E){u[E]!==!0&&(n.enable(E),u[E]=!0)}function he(E){u[E]!==!1&&(n.disable(E),u[E]=!1)}function Ue(E,O){return E===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===O&&h[n.READ_FRAMEBUFFER]===O?!1:(n.bindFramebuffer(n.FRAMEBUFFER,O),h[n.DRAW_FRAMEBUFFER]=O,h[n.READ_FRAMEBUFFER]=O,!0):h[E]===O?!1:(n.bindFramebuffer(E,O),h[E]=O,!0)}function le(E){return E===n.FRAMEBUFFER&&(E=n.DRAW_FRAMEBUFFER),h[E]||null}function Re(E,O){let H=g,Z=!1;if(E){H=x.get(O),H===void 0&&(H=[],x.set(O,H));const ne=E.textures;if(H.length!==ne.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,_e=ne.length;ce<_e;ce++)H[ce]=n.COLOR_ATTACHMENT0+ce;H.length=ne.length,Z=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,Z=!0);Z&&n.drawBuffers(H)}function Le(E){return y!==E?(n.useProgram(E),y=E,!0):!1}const Ce={[Zi]:n.FUNC_ADD,[bh]:n.FUNC_SUBTRACT,[Eh]:n.FUNC_REVERSE_SUBTRACT};Ce[Th]=n.MIN,Ce[wh]=n.MAX;const qe={[Ah]:n.ZERO,[Lh]:n.ONE,[Rh]:n.SRC_COLOR,[hu]:n.SRC_ALPHA,[Ih]:n.SRC_ALPHA_SATURATE,[Nh]:n.DST_COLOR,[Ph]:n.DST_ALPHA,[Ch]:n.ONE_MINUS_SRC_COLOR,[fu]:n.ONE_MINUS_SRC_ALPHA,[Uh]:n.ONE_MINUS_DST_COLOR,[Dh]:n.ONE_MINUS_DST_ALPHA,[Fh]:n.CONSTANT_COLOR,[Oh]:n.ONE_MINUS_CONSTANT_COLOR,[Bh]:n.CONSTANT_ALPHA,[zh]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(E,O,H,Z,ne,ce,_e,te,He,Se){if(E===Ei){f===!0&&(he(n.BLEND),f=!1);return}if(f===!1&&(re(n.BLEND),f=!0),E!==yh){if(E!==m||Se!==b){if((_!==Zi||P!==Zi)&&(n.blendEquation(n.FUNC_ADD),_=Zi,P=Zi),Se)switch(E){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ga:n.blendFunc(n.ONE,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",E);break}else switch(E){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ol:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",E);break}C=null,S=null,A=null,d=null,M.set(0,0,0),R=0,m=E,b=Se}return}ne=ne||O,ce=ce||H,_e=_e||Z,(O!==_||ne!==P)&&(n.blendEquationSeparate(Ce[O],Ce[ne]),_=O,P=ne),(H!==C||Z!==S||ce!==A||_e!==d)&&(n.blendFuncSeparate(qe[H],qe[Z],qe[ce],qe[_e]),C=H,S=Z,A=ce,d=_e),(te.equals(M)===!1||He!==R)&&(n.blendColor(te.r,te.g,te.b,He),M.copy(te),R=He),m=E,b=!1}function ft(E,O){E.side===zt?he(n.CULL_FACE):re(n.CULL_FACE);let H=E.side===jt;O&&(H=!H),Je(H),E.blending===bs&&E.transparent===!1?ge(Ei):ge(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);const Z=E.stencilWrite;o.setTest(Z),Z&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),At(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Je(E){z!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),z=E)}function Fe(E){E!==_h?(re(n.CULL_FACE),E!==I&&(E===Fl?n.cullFace(n.BACK):E===Mh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),I=E}function Mt(E){E!==F&&(D&&n.lineWidth(E),F=E)}function At(E,O,H){E?(re(n.POLYGON_OFFSET_FILL),(k!==O||V!==H)&&(k=O,V=H,a.getReversed()&&(O=-O,H=-H),n.polygonOffset(O,H))):he(n.POLYGON_OFFSET_FILL)}function St(E){E?re(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function bt(E){E===void 0&&(E=n.TEXTURE0+K-1),q!==E&&(n.activeTexture(E),q=E)}function X(E,O,H){H===void 0&&(q===null?H=n.TEXTURE0+K-1:H=q);let Z=se[H];Z===void 0&&(Z={type:void 0,texture:void 0},se[H]=Z),(Z.type!==E||Z.texture!==O)&&(q!==H&&(n.activeTexture(H),q=H),n.bindTexture(E,O||me[E]),Z.type=E,Z.texture=O)}function Lt(){const E=se[q];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function ht(){try{n.compressedTexImage2D(...arguments)}catch(E){it("WebGLState:",E)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(E){it("WebGLState:",E)}}function Me(){try{n.texSubImage2D(...arguments)}catch(E){it("WebGLState:",E)}}function lt(){try{n.texSubImage3D(...arguments)}catch(E){it("WebGLState:",E)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(E){it("WebGLState:",E)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(E){it("WebGLState:",E)}}function N(){try{n.texStorage2D(...arguments)}catch(E){it("WebGLState:",E)}}function T(){try{n.texStorage3D(...arguments)}catch(E){it("WebGLState:",E)}}function j(){try{n.texImage2D(...arguments)}catch(E){it("WebGLState:",E)}}function ue(){try{n.texImage3D(...arguments)}catch(E){it("WebGLState:",E)}}function oe(E){return p[E]!==void 0?p[E]:n.getParameter(E)}function ve(E,O){p[E]!==O&&(n.pixelStorei(E,O),p[E]=O)}function ye(E){J.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),J.copy(E))}function ie(E){de.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),de.copy(E))}function v(E,O){let H=c.get(O);H===void 0&&(H=new WeakMap,c.set(O,H));let Z=H.get(E);Z===void 0&&(Z=n.getUniformBlockIndex(O,E.name),n.uniformBlockBinding(O,Z,Z),H.set(E,Z))}function w(E,O,H){const ne=c.get(O).get(E);l[ne]!==H&&(n.bindBufferBase(n.UNIFORM_BUFFER,ne,H),l[ne]=H)}function U(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},q=null,se={},h={},l={},x=new WeakMap,g=[],y=null,f=!1,m=null,_=null,C=null,S=null,P=null,A=null,d=null,M=new We(0,0,0),R=0,b=!1,z=null,I=null,F=null,k=null,V=null,J.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:he,bindFramebuffer:Ue,getBoundFramebuffer:le,drawBuffers:Re,useProgram:Le,setBlending:ge,setMaterial:ft,setFlipSided:Je,setCullFace:Fe,setLineWidth:Mt,setPolygonOffset:At,setScissorTest:St,activeTexture:bt,bindTexture:X,unbindTexture:Lt,compressedTexImage2D:ht,compressedTexImage3D:Be,texImage2D:j,texImage3D:ue,pixelStorei:ve,getParameter:oe,updateUBOMapping:v,uniformBlockBinding:w,texStorage2D:N,texStorage3D:T,texSubImage2D:Me,texSubImage3D:lt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ze,scissor:ye,viewport:ie,reset:U}}function Vg(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,p=new Set;let h;const x=new WeakMap,g=new Set,y=new FinalizationRegistry(N=>g.delete(N));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,T){return f?new OffscreenCanvas(N,T):Xr("canvas")}function _(N,T,j){let ue=1;const oe=ze(N);if((oe.width>j||oe.height>j)&&(ue=j/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ve=Math.floor(ue*oe.width),ye=Math.floor(ue*oe.height);h===void 0&&(h=m(ve,ye));const ie=T?m(ve,ye):h;return ie.width=ve,ie.height=ye,ie.getContext("2d").drawImage(N,0,0,ve,ye),Ve("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ve+"x"+ye+")."),ie}else return"data"in N&&Ve("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function C(N){return N.type===Kt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){n.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(N,T,j,ue,oe,ve=!1){if(N!==null){if(n[N]!==void 0)return n[N];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ye;ue&&(ye=e.get("EXT_texture_norm16"),ye||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(j===n.FLOAT&&(ie=n.R32F),j===n.HALF_FLOAT&&(ie=n.R16F),j===n.UNSIGNED_BYTE&&(ie=n.R8),j===n.UNSIGNED_SHORT&&ye&&(ie=ye.R16_EXT),j===n.SHORT&&ye&&(ie=ye.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.R8UI),j===n.UNSIGNED_SHORT&&(ie=n.R16UI),j===n.UNSIGNED_INT&&(ie=n.R32UI),j===n.BYTE&&(ie=n.R8I),j===n.SHORT&&(ie=n.R16I),j===n.INT&&(ie=n.R32I)),T===n.RG&&(j===n.FLOAT&&(ie=n.RG32F),j===n.HALF_FLOAT&&(ie=n.RG16F),j===n.UNSIGNED_BYTE&&(ie=n.RG8),j===n.UNSIGNED_SHORT&&ye&&(ie=ye.RG16_EXT),j===n.SHORT&&ye&&(ie=ye.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RG8UI),j===n.UNSIGNED_SHORT&&(ie=n.RG16UI),j===n.UNSIGNED_INT&&(ie=n.RG32UI),j===n.BYTE&&(ie=n.RG8I),j===n.SHORT&&(ie=n.RG16I),j===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),j===n.UNSIGNED_INT&&(ie=n.RGB32UI),j===n.BYTE&&(ie=n.RGB8I),j===n.SHORT&&(ie=n.RGB16I),j===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),j===n.UNSIGNED_INT&&(ie=n.RGBA32UI),j===n.BYTE&&(ie=n.RGBA8I),j===n.SHORT&&(ie=n.RGBA16I),j===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&ye&&(ie=ye.RGB16_EXT),j===n.SHORT&&ye&&(ie=ye.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const v=ve?Wr:$e.getTransfer(oe);j===n.FLOAT&&(ie=n.RGBA32F),j===n.HALF_FLOAT&&(ie=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ie=v===ct?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&ye&&(ie=ye.RGBA16_EXT),j===n.SHORT&&ye&&(ie=ye.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function d(N,T){let j;return N?T===null||T===Cn||T===es?j=n.DEPTH24_STENCIL8:T===Kt?j=n.DEPTH32F_STENCIL8:T===As&&(j=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Cn||T===es?j=n.DEPTH_COMPONENT24:T===Kt?j=n.DEPTH_COMPONENT32F:T===As&&(j=n.DEPTH_COMPONENT16),j}function M(N,T){return C(N)===!0||N.isFramebufferTexture&&N.minFilter!==vt&&N.minFilter!==Xt?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function R(N){const T=new WeakRef(N);i.get(N).__ref=T,g.add(T),y.register(N,T,T)}function b(N){const T=i.get(N).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function z(N){F(N.target)}function I(N){k(N.target)}function F(N){N.removeEventListener("dispose",z),b(N),K(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&p.delete(N)}function k(N){N.removeEventListener("dispose",I),b(N),B(N)}function V(){for(const N of g){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):F(T))}g.clear(),p.clear()}function K(N){const T=i.get(N);if(T.__webglInit===void 0)return;const j=N.source,ue=x.get(j);if(ue){const oe=ue[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&D(N),Object.keys(ue).length===0&&x.delete(j)}i.remove(N)}function D(N){const T=i.get(N);n.deleteTexture(T.__webglTexture);const j=N.source,ue=x.get(j);delete ue[T.__cacheKey],a.memory.textures--}function B(N){const T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const j=N.depthTexture;if(j&&j.renderTarget===N&&F(j),N.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let ve=0;ve<T.__webglFramebuffer[oe].length;ve++)n.deleteFramebuffer(T.__webglFramebuffer[oe][ve]);else n.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)n.deleteFramebuffer(T.__webglFramebuffer[oe]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ue=N.textures;for(let oe=0,ve=ue.length;oe<ve;oe++){const ye=i.get(ue[oe]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(ue[oe])}i.remove(N)}let G=0;function q(){G=0}function se(){return G}function ae(N){G=N}function xe(){const N=G;return N>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function J(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function de(N,T){const j=i.get(N);if(N.isVideoTexture&&lt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){const ue=N.image;if(ue===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(j,N,T);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function pe(N,T){const j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){ge(j,N,T);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function me(N,T){const j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){ge(j,N,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function re(N,T){const j=i.get(N);if(N.version>0&&j.__version!==N.version){ft(j,N,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}const he={[ja]:n.REPEAT,[zn]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},Ue={[vt]:n.NEAREST,[aa]:n.NEAREST_MIPMAP_NEAREST,[zl]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[Gh]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},le={[qh]:n.NEVER,[bu]:n.ALWAYS,[Yh]:n.LESS,[Su]:n.LEQUAL,[Zh]:n.EQUAL,[yu]:n.GEQUAL,[Kh]:n.GREATER,[jh]:n.NOTEQUAL};function Re(N,T){let j=T.magFilter,ue=T.minFilter;if(T.type===Kt&&T.format!==qn&&T.format!==Bn&&e.has("OES_texture_float_linear")===!1&&((j!==vt||ue!==vt&&ue!==aa)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=vt,ue=ue!==vt&&ue!==Xt&&T.mipmaps.length>0?aa:vt),n.texParameteri(N,n.TEXTURE_WRAP_S,he[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,he[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,he[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Ue[j]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Ue[ue]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vt||T.minFilter!==zl&&T.minFilter!==Ai||T.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Le(N,T){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",z),R(T));const ue=T.source;let oe=x.get(ue);oe===void 0&&(oe={},x.set(ue,oe));const ve=J(T);if(ve!==N.__cacheKey){oe[ve]===void 0&&(oe[ve]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),oe[ve].usedTimes++;const ye=oe[N.__cacheKey];ye!==void 0&&(oe[N.__cacheKey].usedTimes--,ye.usedTimes===0&&D(T)),N.__cacheKey=ve,N.__webglTexture=oe[ve].texture}return j}function Ce(N,T,j){return Math.floor(Math.floor(N/j)/T)}function qe(N,T,j,ue){const ve=N.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,ue,T.data);else{ve.sort((U,E)=>U.start-E.start);let ye=0;for(let U=1;U<ve.length;U++){const E=ve[ye],O=ve[U],H=E.start+E.count,Z=Ce(O.start,T.width,4),ne=Ce(E.start,T.width,4);O.start<=H+1&&Z===ne&&Ce(O.start+O.count-1,T.width,4)===Z?E.count=Math.max(E.count,O.start+O.count-E.start):(++ye,ve[ye]=O)}ve.length=ye+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),v=t.getParameter(n.UNPACK_SKIP_PIXELS),w=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let U=0,E=ve.length;U<E;U++){const O=ve[U],H=Math.floor(O.start/4),Z=Math.ceil(O.count/4),ne=H%T.width,ce=Math.floor(H/T.width),_e=Z,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(n.TEXTURE_2D,0,ne,ce,_e,te,j,ue,T.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,v),t.pixelStorei(n.UNPACK_SKIP_ROWS,w)}}function ge(N,T,j){let ue=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=n.TEXTURE_3D);const oe=Le(N,T),ve=T.source;t.bindTexture(ue,N.__webglTexture,n.TEXTURE0+j);const ye=i.get(ve);if(ve.version!==ye.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const te=$e.getPrimaries($e.workingColorSpace),He=T.colorSpace===ei?null:$e.getPrimaries(T.colorSpace),Se=T.colorSpace===ei||te===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let v=_(T.image,!1,s.maxTextureSize);v=Oe(T,v);const w=r.convert(T.format,T.colorSpace),U=r.convert(T.type);let E=A(T.internalFormat,w,U,T.normalized,T.colorSpace,T.isVideoTexture);Re(ue,T);let O;const H=T.mipmaps,Z=T.isVideoTexture!==!0,ne=ye.__version===void 0||oe===!0,ce=ve.dataReady,_e=M(T,v);if(T.isDepthTexture)E=d(T.format===Bn,T.type),ne&&(Z?t.texStorage2D(n.TEXTURE_2D,1,E,v.width,v.height):t.texImage2D(n.TEXTURE_2D,0,E,v.width,v.height,0,w,U,null));else if(T.isDataTexture)if(H.length>0){Z&&ne&&t.texStorage2D(n.TEXTURE_2D,_e,E,H[0].width,H[0].height);for(let te=0,He=H.length;te<He;te++)O=H[te],Z?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,O.width,O.height,w,U,O.data):t.texImage2D(n.TEXTURE_2D,te,E,O.width,O.height,0,w,U,O.data);T.generateMipmaps=!1}else Z?(ne&&t.texStorage2D(n.TEXTURE_2D,_e,E,v.width,v.height),ce&&qe(T,v,w,U)):t.texImage2D(n.TEXTURE_2D,0,E,v.width,v.height,0,w,U,v.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Z&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,E,H[0].width,H[0].height,v.depth);for(let te=0,He=H.length;te<He;te++)if(O=H[te],T.format!==_n)if(w!==null)if(Z){if(ce)if(T.layerUpdates.size>0){const Se=Mc(O.width,O.height,T.format,T.type);for(const fe of T.layerUpdates){const Ie=O.data.subarray(fe*Se/O.data.BYTES_PER_ELEMENT,(fe+1)*Se/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,fe,O.width,O.height,1,w,Ie)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,O.width,O.height,v.depth,w,O.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,E,O.width,O.height,v.depth,0,O.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,O.width,O.height,v.depth,w,U,O.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,E,O.width,O.height,v.depth,0,w,U,O.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Z&&ne&&t.texStorage2D(n.TEXTURE_2D,_e,E,H[0].width,H[0].height);for(let te=0,He=H.length;te<He;te++)O=H[te],T.format!==_n?w!==null?Z?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,O.width,O.height,w,O.data):t.compressedTexImage2D(n.TEXTURE_2D,te,E,O.width,O.height,0,O.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,O.width,O.height,w,U,O.data):t.texImage2D(n.TEXTURE_2D,te,E,O.width,O.height,0,w,U,O.data)}else if(T.isDataArrayTexture)if(Z){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,E,v.width,v.height,v.depth),ce)if(T.layerUpdates.size>0){const te=Mc(v.width,v.height,T.format,T.type);for(const He of T.layerUpdates){const Se=v.data.subarray(He*te/v.data.BYTES_PER_ELEMENT,(He+1)*te/v.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,v.width,v.height,1,w,U,Se)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,v.width,v.height,v.depth,w,U,v.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,E,v.width,v.height,v.depth,0,w,U,v.data);else if(T.isData3DTexture)Z?(ne&&t.texStorage3D(n.TEXTURE_3D,_e,E,v.width,v.height,v.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,v.width,v.height,v.depth,w,U,v.data)):t.texImage3D(n.TEXTURE_3D,0,E,v.width,v.height,v.depth,0,w,U,v.data);else if(T.isFramebufferTexture){if(ne)if(Z)t.texStorage2D(n.TEXTURE_2D,_e,E,v.width,v.height);else{let te=v.width,He=v.height;for(let Se=0;Se<_e;Se++)t.texImage2D(n.TEXTURE_2D,Se,E,te,He,0,w,U,null),te>>=1,He>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const te=n.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),v.hasAttribute("drawable")||v.setAttribute("drawable",""),v.parentNode!==te){te.appendChild(v),p.add(T),te.onpaint=Ie=>{const xt=Ie.changedElements;for(const rn of p)xt.includes(rn.image)&&(rn.needsUpdate=!0)},te.requestPaint();return}let He;try{He=te.getElementImageDefaultSize(v)}catch(Ie){if(Ie.name!=="InvalidStateError")throw Ie;te.requestPaint();return}const Se=Math.ceil(He.width),fe=Math.ceil(He.height);if(Se===0||fe===0)return;(ne||N.__width!==Se||N.__height!==fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Se,fe,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Se,N.__height=fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,v,{width:Se,height:fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(H.length>0){if(Z&&ne){const te=ze(H[0]);t.texStorage2D(n.TEXTURE_2D,_e,E,te.width,te.height)}for(let te=0,He=H.length;te<He;te++)O=H[te],Z?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,w,U,O):t.texImage2D(n.TEXTURE_2D,te,E,w,U,O);T.generateMipmaps=!1}else if(Z){if(ne){const te=ze(v);t.texStorage2D(n.TEXTURE_2D,_e,E,te.width,te.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,w,U,v)}else t.texImage2D(n.TEXTURE_2D,0,E,w,U,v);C(T)&&T.mipmapsAutoUpdate===!0&&S(ue),ye.__version=ve.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ft(N,T,j){if(T.image.length!==6)return;const ue=Le(N,T),oe=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+j);const ve=i.get(oe);if(oe.version!==ve.__version||ue===!0){t.activeTexture(n.TEXTURE0+j);const ye=$e.getPrimaries($e.workingColorSpace),ie=T.colorSpace===ei?null:$e.getPrimaries(T.colorSpace),v=T.colorSpace===ei||ye===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,v);const w=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,E=[];for(let fe=0;fe<6;fe++)!w&&!U?E[fe]=_(T.image[fe],!0,s.maxCubemapSize):E[fe]=U?T.image[fe].image:T.image[fe],E[fe]=Oe(T,E[fe]);const O=E[0],H=r.convert(T.format,T.colorSpace),Z=r.convert(T.type);let ne=A(T.internalFormat,H,Z,T.normalized,T.colorSpace);const ce=T.isVideoTexture!==!0,_e=ve.__version===void 0||ue===!0,te=oe.dataReady;let He=M(T,O);Re(n.TEXTURE_CUBE_MAP,T);let Se;if(T.isDepthTexture){if(ne=d(T.format===Bn,T.type),_e)if(ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ne,O.width,O.height);else for(let fe=0;fe<6;fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ne,O.width,O.height,0,H,Z,null)}else if(w){ce&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,ne,O.width,O.height);for(let fe=0;fe<6;fe++){Se=E[fe].mipmaps;for(let Ie=0;Ie<Se.length;Ie++){const xt=Se[Ie];T.format!==_n?H!==null?ce?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,xt.width,xt.height,H,xt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,ne,xt.width,xt.height,0,xt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,xt.width,xt.height,H,Z,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,ne,xt.width,xt.height,0,H,Z,xt.data)}}}else{if(Se=T.mipmaps,ce&&_e){Se.length>0&&He++;const fe=ze(E[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,ne,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(U){ce?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,E[fe].width,E[fe].height,H,Z,E[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ne,E[fe].width,E[fe].height,0,H,Z,E[fe].data);for(let Ie=0;Ie<Se.length;Ie++){const rn=Se[Ie].image[fe].image;ce?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,rn.width,rn.height,H,Z,rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,ne,rn.width,rn.height,0,H,Z,rn.data)}}else{ce?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,H,Z,E[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ne,H,Z,E[fe]);for(let Ie=0;Ie<Se.length;Ie++){const xt=Se[Ie];ce?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,H,Z,xt.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,ne,H,Z,xt.image[fe])}}}C(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ve.__version=oe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Je(N,T,j,ue,oe,ve){const ye=r.convert(j.format,j.colorSpace),ie=r.convert(j.type),v=A(j.internalFormat,ye,ie,j.normalized,j.colorSpace),w=i.get(T),U=i.get(j);if(U.__renderTarget=T,!w.__hasExternalTextures){const E=Math.max(1,T.width>>ve),O=Math.max(1,T.height>>ve);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,ve,v,E,O,T.depth,0,ye,ie,null):t.texImage2D(oe,ve,v,E,O,0,ye,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,U.__webglTexture,0,Be(T)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,U.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(N,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){const ue=T.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,ve=d(T.stencilBuffer,oe),ye=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(T),ve,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(T),ve,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ve,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,N)}else{const ue=T.textures;for(let oe=0;oe<ue.length;oe++){const ve=ue[oe],ye=r.convert(ve.format,ve.colorSpace),ie=r.convert(ve.type),v=A(ve.internalFormat,ye,ie,ve.normalized,ve.colorSpace);Me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(T),v,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(T),v,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,v,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(N,T,j){const ue=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=i.get(T.depthTexture);oe.__renderTarget=T;const ve=ue?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||ve.width!==T.width||ve.height!==T.height)&&(ve.width=T.width,ve.height=T.height,T.depthTexture.needsUpdate=!0),ue?re(T.depthTexture,0):de(T.depthTexture,0);const ye=oe.__webglTexture,ie=Be(T),v=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,w=T.depthTexture.format===Bn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===qn)Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,w,v,ye,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,w,v,ye,0);else if(T.depthTexture.format===Bn)Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,w,v,ye,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,w,v,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(N){const T=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const ue=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=ue}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let ue=0;ue<6;ue++)Mt(T.__webglFramebuffer[ue],N,ue);else N.texture.mipmaps.length>0?Mt(T.__webglFramebuffer[0],N,0):Mt(T.__webglFramebuffer,N,0);else if(j){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=n.createRenderbuffer(),Fe(T.__webglDepthbuffer[ue],N,!1);else{const oe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ve)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Fe(T.__webglDepthbuffer,N,!1);else{const oe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(N,T,j){const ue=i.get(N);T!==void 0&&Je(ue.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&At(N)}function bt(N){const T=N.texture,j=i.get(N),ue=i.get(T);N.addEventListener("dispose",I),R(N);const oe=N.textures,ve=N.isWebGLCubeRenderTarget===!0,ye=oe.length>1;if(ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=T.version,a.memory.textures++),ve){j.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){j.__webglFramebuffer[ie]=[];for(let v=0;v<T.mipmaps.length;v++)j.__webglFramebuffer[ie][v]=n.createFramebuffer()}else j.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)j.__webglFramebuffer[ie]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ie=0,v=oe.length;ie<v;ie++){const w=i.get(oe[ie]);w.__webglTexture===void 0&&(w.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Me(N)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){const v=oe[ie];j.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ie]);const w=r.convert(v.format,v.colorSpace),U=r.convert(v.type),E=A(v.internalFormat,w,U,v.normalized,v.colorSpace,N.isXRRenderTarget===!0),O=Be(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,O,E,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,j.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Re(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let v=0;v<T.mipmaps.length;v++)Je(j.__webglFramebuffer[ie][v],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,v);else Je(j.__webglFramebuffer[ie],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);C(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ie=0,v=oe.length;ie<v;ie++){const w=oe[ie],U=i.get(w);let E=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(E=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(E,U.__webglTexture),Re(E,w),Je(j.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0+ie,E,0),C(w)&&S(E)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ie=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),Re(ie,T),T.mipmaps.length>0)for(let v=0;v<T.mipmaps.length;v++)Je(j.__webglFramebuffer[v],N,T,n.COLOR_ATTACHMENT0,ie,v);else Je(j.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,ie,0);C(T)?S(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&At(N)}function X(N){const T=N.textures;for(let j=0,ue=T.length;j<ue;j++){const oe=T[j];if(C(oe)&&oe.mipmapsAutoUpdate===!0){const ve=P(N),ye=i.get(oe).__webglTexture;t.bindTexture(ve,ye),S(ve),t.unbindTexture()}}}const Lt=[];function ht(N){if(N.samples>0){if(Me(N)===!1){const T=N.textures,j=N.width,ue=N.height;let oe=n.COLOR_BUFFER_BIT;const ve=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(N),ie=T.length>1;if(ie)for(let w=0;w<T.length;w++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+w,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+w,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let w=0;w<T.length;w++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[w]);const U=i.get(T[w]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,j,ue,0,0,j,ue,oe,n.NEAREST),l===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+w),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Lt.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let w=0;w<T.length;w++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+w,n.RENDERBUFFER,ye.__webglColorRenderbuffer[w]);const U=i.get(T[w]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+w,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Be(N){return Math.min(s.maxSamples,N.samples)}function Me(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(N){const T=a.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Oe(N,T){const j=N.colorSpace,ue=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Vr&&j!==ei&&($e.getTransfer(j)===ct?(ue!==_n||oe!==cn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",j)),T}function ze(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=q,this.getTextureUnits=se,this.setTextureUnits=ae,this.setTexture2D=de,this.setTexture2DArray=pe,this.setTexture3D=me,this.setTextureCube=re,this.rebindTextures=St,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Me,this.dispose=V}function Wg(n,e){function t(i,s=ei){let r;const a=$e.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===As)return n.UNSIGNED_SHORT;if(i===jo)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===Kt)return n.FLOAT;if(i===kt)return n.HALF_FLOAT;if(i===_u)return n.ALPHA;if(i===Mu)return n.RGB;if(i===_n)return n.RGBA;if(i===qn)return n.DEPTH_COMPONENT;if(i===Bn)return n.DEPTH_STENCIL;if(i===$o)return n.RED;if(i===el)return n.RED_INTEGER;if(i===ai)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===Pr||i===Dr||i===Nr||i===Ur)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===$a||i===eo||i===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===no||i===io||i===so||i===ro||i===ao||i===Hr||i===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===no||i===io)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===so)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ro)return r.COMPRESSED_R11_EAC;if(i===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hr)return r.COMPRESSED_RG11_EAC;if(i===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lo||i===co||i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===xo||i===vo||i===_o||i===Mo||i===So||i===yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===co)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ho)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===go)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_o)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===So)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bo||i===Eo||i===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bo)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wo||i===Ao||i===Gr||i===Lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Iu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wt({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zg extends hi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,x=null,g=null;const y=typeof XRWebGLBinding<"u",f=new Yg,m={},_=t.getContextAttributes();let C=null,S=null;const P=[],A=[],d=new Ae;let M=null,R=null;const b=new vn;b.viewport=new ut;const z=new vn;z.viewport=new ut;const I=[b,z],F=new Qf;let k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=P[J];return de===void 0&&(de=new ma,P[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=P[J];return de===void 0&&(de=new ma,P[J]=de),de.getGripSpace()},this.getHand=function(J){let de=P[J];return de===void 0&&(de=new ma,P[J]=de),de.getHandSpace()};function K(J){const de=A.indexOf(J.inputSource);if(de===-1)return;const pe=P[de];pe!==void 0&&(pe.update(J.inputSource,J.frame,c||a),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let J=0;J<P.length;J++){const de=A[J];de!==null&&(A[J]=null,P[J].disconnect(de))}k=null,V=null,f.reset();for(const J in m)delete m[J];if(e.setRenderTarget(C),x=null,h=null,p=null,s=null,S=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),R!==null){const J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,me=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?Bn:qn,me=_.stencil?es:Cn);const he={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(he),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Ot(h.textureWidth,h.textureHeight,{format:_n,type:cn,depthTexture:new Li(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new Ot(x.framebufferWidth,x.framebufferHeight,{format:_n,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function B(J){for(let de=0;de<J.removed.length;de++){const pe=J.removed[de],me=A.indexOf(pe);me>=0&&(A[me]=null,P[me].disconnect(pe))}for(let de=0;de<J.added.length;de++){const pe=J.added[de];let me=A.indexOf(pe);if(me===-1){for(let he=0;he<P.length;he++)if(he>=A.length){A.push(pe),me=he;break}else if(A[he]===null){A[he]=pe,me=he;break}if(me===-1)break}const re=P[me];re&&re.connect(pe)}}function G(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let de=J.near,pe=J.far;f.texture!==null&&(f.depthNear>0&&(de=f.depthNear),f.depthFar>0&&(pe=f.depthFar)),F.near=z.near=b.near=de,F.far=z.far=b.far=pe,(k!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,V=F.far),F.layers.mask=J.layers.mask|6,b.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;const me=J.parent,re=F.cameras;G(F,me);for(let he=0;he<re.length;he++)G(re[he],me);F.projectionMatrix.copy(b.projectionMatrix),F.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),q(J,F,me)};function q(J,de,pe){pe===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Rs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(J){return m[J]};let se=null;function ae(J,de){if(u=de.getViewerPose(c||a),g=de,u!==null){const pe=u.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let me=!1;pe.length!==F.cameras.length&&(F.cameras.length=0,me=!0);for(let le=0;le<pe.length;le++){const Re=pe[le];let Le=null;if(x!==null)Le=x.getViewport(Re);else{const qe=p.getViewSubImage(h,Re);Le=qe.viewport,le===0&&(e.setRenderTargetTextures(S,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(S))}let Ce=I[le];Ce===void 0&&(Ce=new vn,Ce.layers.enable(le),Ce.viewport=new ut,I[le]=Ce),Ce.matrix.fromArray(Re.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Re.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Le.x,Le.y,Le.width,Le.height),le===0&&(F.matrix.copy(Ce.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),me===!0&&F.cameras.push(Ce)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();const le=p.getDepthInformation(pe[0]);le&&le.isValid&&le.texture&&f.init(le,s.renderState)}if(re&&re.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let le=0;le<pe.length;le++){const Re=pe[le].camera;if(Re){let Le=m[Re];Le||(Le=new Iu,m[Re]=Le);const Ce=p.getCameraImage(Re);Le.sourceTexture=Ce}}}}for(let pe=0;pe<P.length;pe++){const me=A[pe],re=P[pe];me!==null&&re!==void 0&&re.update(me,de,c||a)}se&&se(J,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const xe=new ku;xe.setAnimationLoop(ae),this.setAnimationLoop=function(J){se=J},this.dispose=function(){}}}const Kg=new nt,Ju=new Xe;Ju.set(-1,0,0,0,1,0,0,0,1);function jg(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Fu(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,C,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&x(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,C):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===jt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===jt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const _=e.get(m),C=_.envMap,S=_.envMapRotation;C&&(f.envMap.value=C,f.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ju),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,C){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=C*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function x(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){const _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jg(n,e,t,i){let s={},r={};function a(_,C){const S=C.program;i.uniformBlockBinding(_,S,s[_.id])}function o(_,C){let S=s[_.id];S===void 0&&(g(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",f));const P=C.program;i.updateUBOMapping(_,P);const A=e.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){const C=n.createBuffer(),S=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,S,P),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(_){const C=s[_.id],S=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let A=0,d=S.length;A<d;A++){const M=S[A];if(Array.isArray(M))for(let R=0,b=M.length;R<b;R++)u(M[R],A,R,P);else u(M,A,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,C,S,P){if(h(_,C,S,P)===!0){const A=_.__offset,d=_.value;if(Array.isArray(d)){let M=0;for(let R=0;R<d.length;R++){const b=d[R],z=y(b,!0);p(b,_.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function p(_,C,S){typeof _=="number"||typeof _=="boolean"?C[S]=_:_.isMatrix3?(C[S]=_.elements[0],C[S+1]=_.elements[1],C[S+2]=_.elements[2],C[S+3]=0,C[S+4]=_.elements[3],C[S+5]=_.elements[4],C[S+6]=_.elements[5],C[S+7]=0,C[S+8]=_.elements[6],C[S+9]=_.elements[7],C[S+10]=_.elements[8],C[S+11]=0):ArrayBuffer.isView(_)?C.set(_.subarray(0,C.length-S),S):_.toArray(C,S)}function h(_,C,S,P){const A=_.value,d=C+"_"+S;if(Array.isArray(A)){P[d]===void 0&&(P[d]=[]);const M=P[d];let R=!1;for(let b=0;b<A.length;b++)x(A[b],M,b)===!0&&(R=!0);return R}return x(A,P,d)}function x(_,C,S){if(C[S]===void 0)return typeof _=="number"||typeof _=="boolean"?C[S]=_:ArrayBuffer.isView(_)?C[S]=_.slice():C[S]=_.clone(),!0;{const P=C[S];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return C[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function g(_){const C=_.uniforms;let S=0;const P=16;for(let d=0,M=C.length;d<M;d++){const R=Array.isArray(C[d])?C[d]:[C[d]];for(let b=0,z=R.length;b<z;b++){const I=R[b],F=Array.isArray(I.value)?I.value:[I.value],k=Array.isArray(C[d])||Array.isArray(I.value);let V=S;for(let D=0,B=F.length;D<B;D++){const G=F[D],q=y(G,k),se=S%P,ae=se%q.boundary,xe=se+ae;S+=ae,xe!==0&&P-xe<q.storage&&(S+=P-xe),D===0&&(V=S),S+=q.storage}const K=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new K((S-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}const A=S%P;return A>0&&(S+=P-A),_.__size=S,_.__cache={},this}function y(_,C){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",_),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(_){const C=_.target;C.removeEventListener("dispose",f),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}const Qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function $g(){return En===null&&(En=new zs(Qg,16,16,ai,kt),En.name="DFG_LUT",En.minFilter=Xt,En.magFilter=Xt,En.wrapS=zn,En.wrapT=zn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class ex{constructor(e={}){const{canvas:t=$h(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:x=cn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const y=x,f=new Set([nl,tl,el]),m=new Set([cn,Cn,As,es,Jo,Qo]),_=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,A=null;const d=[],M=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let z=!1,I=null,F=null,k=null,V=null;this._outputColorSpace=en;let K=0,D=0,B=null,G=-1,q=null;const se=new ut,ae=new ut;let xe=null;const J=new We(0);let de=0,pe=t.width,me=t.height,re=1,he=null,Ue=null;const le=new ut(0,0,pe,me),Re=new ut(0,0,pe,me);let Le=!1;const Ce=new Ps,qe=new cl;let ge=!1,ft=!1;const Je=new nt,Fe=new Y,Mt=new ut,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function bt(){return B===null?re:1}let X=i;function Lt(L,W){return t.getContext(L,W)}let ht,Be,Me,lt,Oe,ze,N,T,j,ue,oe,ve,ye,ie,v,w,U,E,O,H,Z,ne,ce;try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vo}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",fe,!1),X===null){const W="webgl2";if(X=Lt(W,L),X===null)throw Lt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(L){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),it("WebGLRenderer: "+L.message),L}function _e(){ht=new i0(X),ht.init(),Z=new Wg(X,ht),Be=new qm(X,ht,e,Z),Me=new Gg(X,ht),Be.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),F=X.createFramebuffer(),k=X.createFramebuffer(),V=X.createFramebuffer(),lt=new a0(X),Oe=new Lg,ze=new Vg(X,ht,Me,Oe,Be,Z,lt),N=new n0(b),T=new sd(X),ne=new Wm(X,T),j=new s0(X,T,lt,ne),ue=new l0(X,j,T,ne,lt),E=new o0(X,Be,ze),v=new Ym(Oe),oe=new Ag(b,N,ht,Be,ne,v),ve=new jg(b,Oe),ye=new Cg,ie=new Fg(ht),U=new Vm(b,N,Me,ue,g,l),w=new Hg(b,ue,Be),ce=new Jg(X,lt,Be,Me),O=new Xm(X,ht,lt),H=new r0(X,ht,lt),lt.programs=oe.programs,b.capabilities=Be,b.extensions=ht,b.properties=Oe,b.renderLists=ye,b.shadowMap=w,b.state=Me,b.info=lt}y!==cn&&(R=new u0(y,t.width,t.height,o,s,r));const te=new Zg(b,X);this.xr=te,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const L=ht.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ht.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(L){L===void 0||L===re||(re=L,this.setSize(pe,me,!1))},this.getSize=function(L){return L.set(pe,me)},this.setSize=function(L,W,ee=!0){if(te.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=L,me=W,t.width=Math.floor(L*re),t.height=Math.floor(W*re),ee===!0&&(t.style.width=L+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(pe*re,me*re).floor()},this.setDrawingBufferSize=function(L,W,ee){pe=L,me=W,re=ee,t.width=Math.floor(L*ee),t.height=Math.floor(W*ee),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,L,W)},this.setEffects=function(L){if(y===cn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let W=0;W<L.length;W++)if(L[W].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(se)},this.getViewport=function(L){return L.copy(le)},this.setViewport=function(L,W,ee,Q){L.isVector4?le.set(L.x,L.y,L.z,L.w):le.set(L,W,ee,Q),Me.viewport(se.copy(le).multiplyScalar(bt()).round())},this.getScissor=function(L){return L.copy(Re)},this.setScissor=function(L,W,ee,Q){L.isVector4?Re.set(L.x,L.y,L.z,L.w):Re.set(L,W,ee,Q),Me.scissor(ae.copy(Re).multiplyScalar(bt()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(L){Me.setScissorTest(Le=L)},this.setOpaqueSort=function(L){he=L},this.setTransparentSort=function(L){Ue=L},this.getClearColor=function(L){return L.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,ee=!0){let Q=0;if(L){let $=!1;if(B!==null){const be=B.texture.format;$=f.has(be)}if($){const be=B.texture.type,Pe=m.has(be),Ee=U.getClearColor(),we=U.getClearAlpha(),ke=Ee.r,Ge=Ee.g,Qe=Ee.b;Pe?(_[0]=ke,_[1]=Ge,_[2]=Qe,_[3]=we,X.clearBufferuiv(X.COLOR,0,_)):(C[0]=ke,C[1]=Ge,C[2]=Qe,C[3]=we,X.clearBufferiv(X.COLOR,0,C))}else Q|=X.COLOR_BUFFER_BIT}W&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),I=L},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),R!==null&&R.dispose(),U.dispose(),ye.dispose(),ie.dispose(),ze.dispose(),Oe.dispose(),N.dispose(),ue.dispose(),j.dispose(),ne.dispose(),ce.dispose(),oe.dispose(),te.dispose(),te.removeEventListener("sessionstart",wl),te.removeEventListener("sessionend",Al),di.stop()};function He(L){L.preventDefault(),Gl("WebGLRenderer: Context Lost."),z=!0}function Se(){Gl("WebGLRenderer: Context Restored."),z=!1;const L=lt.autoReset,W=w.enabled,ee=w.autoUpdate,Q=w.needsUpdate,$=w.type;_e(),lt.autoReset=L,w.enabled=W,w.autoUpdate=ee,w.needsUpdate=Q,w.type=$}function fe(L){it("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ie(L){const W=L.target;W.removeEventListener("dispose",Ie),xt(W)}function xt(L){rn(L),Oe.remove(L)}function rn(L){const W=Oe.get(L).programs;W!==void 0&&(W.forEach(function(ee){oe.releaseProgram(ee)}),(L.isShaderMaterial||L.isNodeMaterial)&&oe.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,ee,Q,$,be){W===null&&(W=At);const Pe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=gh(L,W,ee,Q,$);Me.setMaterial(Q,Pe);let we=ee.index,ke=1;if(Q.wireframe===!0){if(we=j.getWireframeAttribute(ee),we===void 0)return;ke=2}const Ge=ee.drawRange,Qe=ee.attributes.position;let Ne=Ge.start*ke,je=(Ge.start+Ge.count)*ke;be!==null&&(Ne=Math.max(Ne,be.start*ke),je=Math.min(je,(be.start+be.count)*ke)),we!==null?(Ne=Math.max(Ne,0),je=Math.min(je,we.count)):Qe!=null&&(Ne=Math.max(Ne,0),je=Math.min(je,Qe.count));const Et=je-Ne;if(Et<0||Et===1/0)return;ne.setup($,Q,Ee,ee,we);let pt,dt=O;if(we!==null&&(pt=T.get(we),dt=H,dt.setIndex(pt)),$.isMesh)Q.wireframe===!0?(Me.setLineWidth(Q.wireframeLinewidth*bt()),dt.setMode(X.LINES)):dt.setMode(X.TRIANGLES);else if($.isLine){let Ht=Q.linewidth;Ht===void 0&&(Ht=1),Me.setLineWidth(Ht*bt()),$.isLineSegments?dt.setMode(X.LINES):$.isLineLoop?dt.setMode(X.LINE_LOOP):dt.setMode(X.LINE_STRIP)}else $.isPoints?dt.setMode(X.POINTS):$.isSprite&&dt.setMode(X.TRIANGLES);if($.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))dt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ht=$._multiDrawStarts,De=$._multiDrawCounts,qt=$._multiDrawCount,rt=we?T.get(we).bytesPerElement:1,pi=Oe.get(Q).currentProgram.getUniforms();for(let Gt=0;Gt<qt;Gt++)pi.setValue(X,"_gl_DrawID",Gt),dt.render(Ht[Gt]/rt,De[Gt])}else if($.isInstancedMesh)dt.renderInstances(Ne,Et,$.count);else if(ee.isInstancedBufferGeometry){const Ht=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,De=Math.min(ee.instanceCount,Ht);dt.renderInstances(Ne,Et,De)}else dt.render(Ne,Et)};function Tl(L,W,ee,Q){I!==null&&L.isNodeMaterial&&I.setObject(Q,L),ge===!0&&v.setState(L,ee,!1),L.transparent===!0&&L.side===zt&&L.forceSinglePass===!1?(L.side=jt,L.needsUpdate=!0,cs(L,W,Q),L.side=Ti,L.needsUpdate=!0,cs(L,W,Q),L.side=zt):cs(L,W,Q)}this.compile=function(L,W,ee=null){ee===null&&(ee=L),I!==null&&I.renderStart(L,W,ee),A=ie.get(ee),A.init(W),M.push(A),ee.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),L!==ee&&L.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),ft=this.localClippingEnabled,ge=v.init(this.clippingPlanes,ft),ge===!0&&v.setGlobalState(this.clippingPlanes,W),I!==null&&w.render(A.state.shadowsArray,ee,W);const Q=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const be=$.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){const Ee=be[Pe];Tl(Ee,ee,W,$),Q.add(Ee)}else Tl(be,ee,W,$),Q.add(be)}),A=M.pop(),I!==null&&I.renderEnd(),Q},this.compileAsync=function(L,W,ee=null){const Q=this.compile(L,W,ee);return new Promise($=>{function be(){if(Q.forEach(function(Pe){const we=Oe.get(Pe).currentProgram;(we===void 0||we.isReady())&&Q.delete(Pe)}),Q.size===0){$(L);return}setTimeout(be,10)}ht.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let sa=null;function ph(L){sa&&sa(L)}function wl(){di.stop()}function Al(){di.start()}const di=new ku;di.setAnimationLoop(ph),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(L){sa=L,te.setAnimationLoop(L),L===null?di.stop():di.start()},te.addEventListener("sessionstart",wl),te.addEventListener("sessionend",Al),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;I!==null&&I.renderStart(L,W);const ee=te.enabled===!0&&te.isPresenting===!0,Q=R!==null&&(B===null||ee)&&R.begin(b,B);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(W),W=te.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,W,B),A=ie.get(L,M.length),A.init(W),A.state.textureUnits=ze.getTextureUnits(),M.push(A),Je.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?qe.setFromArrayCamera(W):Ce.setFromProjectionMatrix(Je,Mn,W.reversedDepth),ft=this.localClippingEnabled,ge=v.init(this.clippingPlanes,ft),P=ye.get(L,d.length),P.init(),d.push(P),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){const Pe=b.xr.getDepthSensingMesh();Pe!==null&&ra(Pe,W,-1/0,b.sortObjects)}ra(L,W,0,b.sortObjects),P.finish(),I!==null&&I.updateLights(A.state.lightsArray),b.sortObjects===!0&&P.sort(he,Ue),St=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,St&&U.addToRenderList(P,L),this.info.autoReset===!0&&this.info.reset(),ge===!0&&v.beginShadows();const $=A.state.shadowsArray;if(w.render($,L,W),ge===!0&&v.endShadows(),(Q&&R.hasRenderPass())===!1){const Pe=P.opaque,Ee=P.transmissive;if(A.setupLights(),W.isArrayCamera){const we=W.cameras;if(Ee.length>0)for(let ke=0,Ge=we.length;ke<Ge;ke++){const Qe=we[ke];Rl(Pe,Ee,L,Qe)}St&&U.render(L);for(let ke=0,Ge=we.length;ke<Ge;ke++){const Qe=we[ke];Ll(P,L,Qe,Qe.viewport)}}else Ee.length>0&&Rl(Pe,Ee,L,W),St&&U.render(L),Ll(P,L,W)}B!==null&&D===0&&(ze.updateMultisampleRenderTarget(B),ze.updateRenderTargetMipmap(B)),Q&&R.end(b),L.isScene===!0&&L.onAfterRender(b,L,W),ne.resetDefaultState(),G=-1,q=null,M.pop(),M.length>0?(A=M[M.length-1],ze.setTextureUnits(A.state.textureUnits),ge===!0&&v.setGlobalState(b.clippingPlanes,A.state.camera)):A=null,d.pop(),d.length>0?P=d[d.length-1]:P=null,I!==null&&I.renderEnd()};function ra(L,W,ee,Q){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)ee=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)A.pushLight(L),L.castShadow&&A.pushShadow(L);else if(L.isSprite){const Pe=W.isArrayCamera?qe:Ce;if(!L.frustumCulled||L.intersectsFrustum(Pe)){Q&&Mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Je);const Ee=ue.update(L),we=L.material;we.visible&&P.push(L,Ee,we,ee,Mt.z,null,W)}}else if(L.isMesh||L.isLine||L.isPoints){const Pe=W.isArrayCamera?qe:Ce;if(!L.frustumCulled||L.intersectsFrustum(Pe)){const Ee=ue.update(L),we=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Mt.copy(L.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Mt.copy(Ee.boundingSphere.center)),Mt.applyMatrix4(L.matrixWorld).applyMatrix4(Je)),Array.isArray(we)){const ke=Ee.groups;for(let Ge=0,Qe=ke.length;Ge<Qe;Ge++){const Ne=ke[Ge],je=we[Ne.materialIndex];je&&je.visible&&P.push(L,Ee,je,ee,Mt.z,Ne,W)}}else we.visible&&P.push(L,Ee,we,ee,Mt.z,null,W)}}}const be=L.children;for(let Pe=0,Ee=be.length;Pe<Ee;Pe++)ra(be[Pe],W,ee,Q)}function Ll(L,W,ee,Q){const{opaque:$,transmissive:be,transparent:Pe}=L;A.setupLightsView(ee),ge===!0&&v.setGlobalState(b.clippingPlanes,ee),Q&&Me.viewport(se.copy(Q)),$.length>0&&Hs($,W,ee),be.length>0&&Hs(be,W,ee),Pe.length>0&&Hs(Pe,W,ee),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Rl(L,W,ee,Q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Q.id]===void 0){const Ne=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Q.id]=new Ot(1,1,{generateMipmaps:!0,type:Ne?kt:cn,minFilter:Ai,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const be=A.state.transmissionRenderTarget[Q.id],Pe=Q.viewport||se;be.setSize(Pe.z*b.transmissionResolutionScale,Pe.w*b.transmissionResolutionScale);const Ee=b.getRenderTarget(),we=b.getActiveCubeFace(),ke=b.getActiveMipmapLevel();b.setRenderTarget(be),b.getClearColor(J),de=b.getClearAlpha(),de<1&&b.setClearColor(16777215,.5),b.clear(),St&&U.render(ee);const Ge=b.toneMapping;b.toneMapping=Vn;const Qe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),A.setupLightsView(Q),ge===!0&&v.setGlobalState(b.clippingPlanes,Q),Hs(L,ee,Q),ze.updateMultisampleRenderTarget(be),ze.updateRenderTargetMipmap(be),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let je=0,Et=W.length;je<Et;je++){const pt=W[je],{object:dt,geometry:Ht,material:De,group:qt}=pt;if(De.side===zt&&dt.layers.test(Q.layers)){const rt=De.side;De.side=jt,De.needsUpdate=!0,Cl(dt,ee,Q,Ht,De,qt),De.side=rt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(ze.updateMultisampleRenderTarget(be),ze.updateRenderTargetMipmap(be))}b.setRenderTarget(Ee,we,ke),b.setClearColor(J,de),Qe!==void 0&&(Q.viewport=Qe),b.toneMapping=Ge}function Hs(L,W,ee){const Q=W.isScene===!0?W.overrideMaterial:null;for(let $=0,be=L.length;$<be;$++){const Pe=L[$],{object:Ee,geometry:we,group:ke}=Pe;let Ge=Pe.material;Ge.allowOverride===!0&&Q!==null&&(Ge=Q),Ee.layers.test(ee.layers)&&Cl(Ee,W,ee,we,Ge,ke)}}function Cl(L,W,ee,Q,$,be){I!==null&&$.isNodeMaterial&&I.setObject(L,$),L.onBeforeRender(b,W,ee,Q,$,be),L.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(b,W,ee,Q,L,be),$.transparent===!0&&$.side===zt&&$.forceSinglePass===!1?($.side=jt,$.needsUpdate=!0,b.renderBufferDirect(ee,W,Q,$,L,be),$.side=Ti,$.needsUpdate=!0,b.renderBufferDirect(ee,W,Q,$,L,be),$.side=zt):b.renderBufferDirect(ee,W,Q,$,L,be),L.onAfterRender(b,W,ee,Q,$,be)}function Pl(L){let W=0;for(const ee of L)ee.texture!==null&&W++;return W}function cs(L,W,ee){W.isScene!==!0&&(W=At);const Q=Oe.get(L),$=A.state.lights,be=A.state.shadowsArray,Pe=$.state.version,Ee=oe.getParameters(L,$.state,be,W,ee,A.state.lightProbeGridArray),we=oe.getProgramCacheKey(Ee);let ke=Q.programs;Q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;const Ge=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Q.envMap=N.get(L.envMap||Q.environment,Ge),Q.envMapRotation=Q.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,ke===void 0&&(L.addEventListener("dispose",Ie),ke=new Map,Q.programs=ke,Q.programVariants=new Map);let Qe=ke.get(we);if(Qe!==void 0){if(Q.currentProgram===Qe&&Q.lightsStateVersion===Pe)return Nl(L,Ee),Qe}else Ee.uniforms=oe.getUniforms(L),I!==null&&L.isNodeMaterial&&I.build(L,ee,Ee),L.onBeforeCompile(Ee,b),Qe=oe.acquireProgram(Ee,we),ke.set(we,Qe),Q.uniforms=Ee.uniforms;const Ne=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ne.clippingPlanes=v.uniform),Nl(L,Ee),Q.needsLights=vh(L),Q.lightsStateVersion=Pe,Q.needsLights&&(Ne.ambientLightColor.value=$.state.ambient,Ne.sunLights.value=$.state.sun,Ne.sunLightShadows.value=$.state.sunShadow,Ne.directionalLights.value=$.state.directional,Ne.directionalLightShadows.value=$.state.directionalShadow,Ne.spotLights.value=$.state.spot,Ne.spotLightShadows.value=$.state.spotShadow,Ne.rectAreaLights.value=$.state.rectArea,Ne.ltc_1.value=$.state.rectAreaLTC1,Ne.ltc_2.value=$.state.rectAreaLTC2,Ne.pointLights.value=$.state.point,Ne.pointLightShadows.value=$.state.pointShadow,Ne.hemisphereLights.value=$.state.hemi,Ne.sunShadowMatrix.value=$.state.sunShadowMatrix,Ne.sunShadowCascade.value=$.state.sunShadowCascade,Ne.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ne.spotLightMatrix.value=$.state.spotLightMatrix,Ne.spotLightMap.value=$.state.spotLightMap,Ne.pointShadowMatrix.value=$.state.pointShadowMatrix),Q.numLightProbeGrids=Pl(A.state.lightProbeGridArray),Q.currentProgram=Qe,Q.uniformsList=null,Qe}function mh(L,W,ee,Q,$){const be=Oe.get(L),Pe=be.currentProgram.id+","+Q+","+$;let Ee=be.programVariants.get(Pe);return Ee===void 0?(Ee=cs(L,W,ee),be.programVariants.set(Pe,Ee)):(be.currentProgram=Ee,be.uniformsList=null,be.outputColorSpace=Q,be.toneMapping=$),Ee}function Dl(L){if(L.uniformsList===null){const W=L.currentProgram.getUniforms();L.uniformsList=Fr.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Nl(L,W){const ee=Oe.get(L);ee.outputColorSpace=W.outputColorSpace,ee.batching=W.batching,ee.batchingColor=W.batchingColor,ee.instancing=W.instancing,ee.instancingColor=W.instancingColor,ee.instancingMorph=W.instancingMorph,ee.skinning=W.skinning,ee.morphTargets=W.morphTargets,ee.morphNormals=W.morphNormals,ee.morphColors=W.morphColors,ee.morphTargetsCount=W.morphTargetsCount,ee.numClippingPlanes=W.numClippingPlanes,ee.numIntersection=W.numClipIntersection,ee.vertexAlphas=W.vertexAlphas,ee.vertexTangents=W.vertexTangents,ee.toneMapping=W.toneMapping}function gh(L,W,ee,Q,$){W.isScene!==!0&&(W=At),ze.resetTextureUnits();const be=W.fog,Pe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Ee=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:$e.workingColorSpace,we=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ke=N.get(Q.envMap||Pe,we),Ge=Q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Qe=!!ee.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ne=!!ee.morphAttributes.position,je=!!ee.morphAttributes.normal,Et=!!ee.morphAttributes.color;let pt=Vn;Q.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(pt=b.toneMapping);const dt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ht=dt!==void 0?dt.length:0,De=Oe.get(Q),qt=A.state.lights;if(ge===!0&&(ft===!0||L!==q)){const gt=L===q&&Q.id===G;v.setState(Q,L,gt)}let rt=!1,pi=!1;Q.version===De.__version?De.needsLights&&De.lightsStateVersion!==qt.state.version||$.isBatchedMesh&&De.batching===!1||!$.isBatchedMesh&&De.batching===!0||$.isBatchedMesh&&De.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&De.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&De.instancing===!1||!$.isInstancedMesh&&De.instancing===!0||$.isSkinnedMesh&&De.skinning===!1||!$.isSkinnedMesh&&De.skinning===!0||$.isInstancedMesh&&De.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&De.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&De.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&De.instancingMorph===!1&&$.morphTexture!==null||De.envMap!==ke||Q.fog===!0&&De.fog!==be||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==v.numPlanes||De.numIntersection!==v.numIntersection)||De.vertexAlphas!==Ge||De.vertexTangents!==Qe||De.morphTargets!==Ne||De.morphNormals!==je||De.morphColors!==Et||De.morphTargetsCount!==Ht||De.numLightProbeGrids!==Pl(A.state.lightProbeGridArray)?rt=!0:(De.outputColorSpace!==Ee||De.toneMapping!==pt)&&(pi=!0):(rt=!0,De.__version=Q.version);let Gt=De.currentProgram;(rt===!0||pi===!0)&&(Gt=pi===!0?mh(Q,W,$,Ee,pt):cs(Q,W,$),I&&Q.isNodeMaterial&&I.onUpdateProgram(Q,Gt,De));let Gs=!1,Yn=!1,mi=!1;const et=Gt.getUniforms(),It=De.uniforms;if(Me.useProgram(Gt.program)&&(Gs=!0,Yn=!0,mi=!0),Q.id!==G&&(G=Q.id,Yn=!0),Gs||q!==L){Me.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),et.setValue(X,"projectionMatrix",L.projectionMatrix),et.setValue(X,"viewMatrix",L.matrixWorldInverse);const Pt=et.map.cameraPosition;Pt!==void 0&&Pt.setValue(X,Fe.setFromMatrixPosition(L.matrixWorld)),Be.logarithmicDepthBuffer&&et.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&et.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),q!==L&&(q=L,Yn=!0,mi=!0)}if(De.needsLights&&(qt.state.sunShadowMap.length>0&&et.setValue(X,"sunShadowMap",qt.state.sunShadowMap,ze),qt.state.directionalShadowMap.length>0&&et.setValue(X,"directionalShadowMap",qt.state.directionalShadowMap,ze),qt.state.spotShadowMap.length>0&&et.setValue(X,"spotShadowMap",qt.state.spotShadowMap,ze),qt.state.pointShadowMap.length>0&&et.setValue(X,"pointShadowMap",qt.state.pointShadowMap,ze)),$.isSkinnedMesh){et.setOptional(X,$,"bindMatrix"),et.setOptional(X,$,"bindMatrixInverse");const gt=$.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),et.setValue(X,"boneTexture",gt.boneTexture,ze))}$.isBatchedMesh&&(et.setOptional(X,$,"batchingTexture"),et.setValue(X,"batchingTexture",$._matricesTexture,ze),et.setOptional(X,$,"batchingIdTexture"),et.setValue(X,"batchingIdTexture",$._indirectTexture,ze),et.setOptional(X,$,"batchingColorTexture"),$._colorsTexture!==null&&et.setValue(X,"batchingColorTexture",$._colorsTexture,ze));const dn=ee.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&E.update($,ee,Gt),(Yn||De.receiveShadow!==$.receiveShadow)&&(De.receiveShadow=$.receiveShadow,et.setValue(X,"receiveShadow",$.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(It.envMapIntensity.value=W.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=$g()),Yn){if(et.setValue(X,"toneMappingExposure",b.toneMappingExposure),De.needsLights&&xh(It,mi),be&&Q.fog===!0&&ve.refreshFogUniforms(It,be),ve.refreshMaterialUniforms(It,Q,re,me,A.state.transmissionRenderTarget[L.id]),De.needsLights&&De.numLightProbeGrids>0){const gt=S;let Pt=0;for(const Sn of A.state.lightProbeGridArray)Sn.texture!==null&&(gt.textures[Pt]=Sn.texture,gt.min[Pt]=Sn.boundingBox.min,gt.max[Pt]=Sn.boundingBox.max,gt.resolution[Pt]=Sn.resolution,gt.intensity[Pt]=Sn.intensity,Pt++);for(const Sn in gt)gt[Sn].length=Pt;It.probesSH.value=gt.textures,It.probesMin.value=gt.min,It.probesMax.value=gt.max,It.probesResolution.value=gt.resolution,It.probesIntensity.value=gt.intensity}Fr.upload(X,Dl(De),It,ze)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Fr.upload(X,Dl(De),It,ze),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&et.setValue(X,"center",$.center),et.setValue(X,"modelViewMatrix",$.modelViewMatrix),et.setValue(X,"normalMatrix",$.normalMatrix),et.setValue(X,"modelMatrix",$.matrixWorld),Q.uniformsGroups!==void 0){const gt=Q.uniformsGroups;for(let Pt=0,Sn=gt.length;Pt<Sn;Pt++){const Il=gt[Pt];ce.update(Il,Gt),ce.bind(Il,Gt)}}return Gt}function xh(L,W){L.ambientLightColor.needsUpdate=W,L.sunLights.needsUpdate=W,L.sunLightShadows.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function vh(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(L,W,ee){const Q=Oe.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Oe.get(L.texture).__webglTexture=W,Oe.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ee,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){const ee=Oe.get(L);ee.__webglFramebuffer=W,ee.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,ee=0){B=L,K=W,D=ee;let Q=null,$=!1,be=!1;if(L){const Ee=Oe.get(L);if(Ee.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(X.FRAMEBUFFER,Ee.__webglFramebuffer),se.copy(L.viewport),ae.copy(L.scissor),xe=L.scissorTest,Me.viewport(se),Me.scissor(ae),Me.setScissorTest(xe),G=-1;return}else if(Ee.__webglFramebuffer===void 0)ze.setupRenderTarget(L);else if(Ee.__hasExternalTextures)ze.rebindTextures(L,Oe.get(L.texture).__webglTexture,Oe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ge=L.depthTexture;if(Ee.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(L.width!==Ge.image.width||L.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(L)}}const we=L.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(be=!0);const ke=Oe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ke[W])?Q=ke[W][ee]:Q=ke[W],$=!0):L.samples>0&&ze.useMultisampledRTT(L)===!1?Q=Oe.get(L).__webglMultisampledFramebuffer:Array.isArray(ke)?Q=ke[ee]:Q=ke,se.copy(L.viewport),ae.copy(L.scissor),xe=L.scissorTest}else se.copy(le).multiplyScalar(re).round(),ae.copy(Re).multiplyScalar(re).round(),xe=Le;if(ee!==0&&(Q=F),Me.bindFramebuffer(X.FRAMEBUFFER,Q)&&Me.drawBuffers(L,Q),Me.viewport(se),Me.scissor(ae),Me.setScissorTest(xe),$){const Ee=Oe.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee.__webglTexture,ee)}else if(be){const Ee=W;for(let we=0;we<L.textures.length;we++){const ke=Oe.get(L.textures[we]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+we,ke.__webglTexture,ee,Ee)}}else if(L!==null&&ee!==0){const Ee=Oe.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ee.__webglTexture,ee)}G=-1};function Ul(L){const W=Oe.get(L);return(W.__readFormat!==L.format||W.__readType!==L.type)&&(W.__readFormat=L.format,W.__readType=L.type,W.__formatReadable=Be.textureFormatReadable(L.format),W.__typeReadable=Be.textureTypeReadable(L.type)),W}this.readRenderTargetPixels=function(L,W,ee,Q,$,be,Pe,Ee=0){if(!(L&&L.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Oe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),Array.isArray(we)&&(we=we[0]),we){const ke=Me.getBoundFramebuffer(X.READ_FRAMEBUFFER);Me.bindFramebuffer(X.READ_FRAMEBUFFER,we);try{const Ge=L.textures[Ee],Qe=Ge.format,Ne=Ge.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);const je=Ul(Ge);if(je.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-Q&&ee>=0&&ee<=L.height-$&&X.readPixels(W,ee,Q,$,Z.convert(Qe),Z.convert(Ne),be)}finally{Me.bindFramebuffer(X.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(L,W,ee,Q,$,be,Pe,Ee=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Oe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),Array.isArray(we)&&(we=we[0]),we)if(W>=0&&W<=L.width-Q&&ee>=0&&ee<=L.height-$){const ke=Me.getBoundFramebuffer(X.READ_FRAMEBUFFER);Me.bindFramebuffer(X.READ_FRAMEBUFFER,we);const Ge=L.textures[Ee],Qe=Ge.format,Ne=Ge.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);const je=Ul(Ge);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Et=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Et),X.bufferData(X.PIXEL_PACK_BUFFER,be.byteLength,X.STREAM_READ),X.readPixels(W,ee,Q,$,Z.convert(Qe),Z.convert(Ne),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(X.READ_FRAMEBUFFER,ke);const pt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ef(X,pt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Et),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,be),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Et),X.deleteSync(pt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,ee=0){const Q=Math.pow(2,-ee),$=Math.floor(L.image.width*Q),be=Math.floor(L.image.height*Q),Pe=W!==null?W.x:0,Ee=W!==null?W.y:0;ze.setTexture2D(L,0),Me.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ee,0,0,Pe,Ee,$,be),Me.unbindTexture()},this.copyTextureToTexture=function(L,W,ee=null,Q=null,$=0,be=0){let Pe,Ee,we,ke,Ge,Qe,Ne,je,Et;const pt=L.isCompressedTexture?L.mipmaps[be]:L.image;if(ee!==null)Pe=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,we=ee.isBox3?ee.max.z-ee.min.z:1,ke=ee.min.x,Ge=ee.min.y,Qe=ee.isBox3?ee.min.z:0;else{const et=Math.pow(2,-$);Pe=Math.floor(L.width*et),Ee=Math.floor(L.height*et),L.isDataArrayTexture?we=pt.depth:L.isData3DTexture?we=Math.floor(pt.depth*et):we=1,ke=0,Ge=0,Qe=0}Q!==null?(Ne=Q.x,je=Q.y,Et=Q.z):(Ne=0,je=0,Et=0);const dt=Z.convert(W.format),Ht=Z.convert(W.type);let De;W.isData3DTexture?(ze.setTexture3D(W,0),De=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ze.setTexture2DArray(W,0),De=X.TEXTURE_2D_ARRAY):(ze.setTexture2D(W,0),De=X.TEXTURE_2D),Me.activeTexture(X.TEXTURE0),Me.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Me.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Me.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);const qt=Me.getParameter(X.UNPACK_ROW_LENGTH),rt=Me.getParameter(X.UNPACK_IMAGE_HEIGHT),pi=Me.getParameter(X.UNPACK_SKIP_PIXELS),Gt=Me.getParameter(X.UNPACK_SKIP_ROWS),Gs=Me.getParameter(X.UNPACK_SKIP_IMAGES);Me.pixelStorei(X.UNPACK_ROW_LENGTH,pt.width),Me.pixelStorei(X.UNPACK_IMAGE_HEIGHT,pt.height),Me.pixelStorei(X.UNPACK_SKIP_PIXELS,ke),Me.pixelStorei(X.UNPACK_SKIP_ROWS,Ge),Me.pixelStorei(X.UNPACK_SKIP_IMAGES,Qe);const Yn=L.isDataArrayTexture||L.isData3DTexture,mi=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){const et=Oe.get(L),It=Oe.get(W),dn=Oe.get(et.__renderTarget),gt=Oe.get(It.__renderTarget);Me.bindFramebuffer(X.READ_FRAMEBUFFER,dn.__webglFramebuffer),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Pt=0;Pt<we;Pt++)Yn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Oe.get(L).__webglTexture,$,Qe+Pt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Oe.get(W).__webglTexture,be,Et+Pt)),X.blitFramebuffer(ke,Ge,ke+Pe,Ge+Ee,Ne,je,Ne+Pe,je+Ee,X.DEPTH_BUFFER_BIT,X.NEAREST);Me.bindFramebuffer(X.READ_FRAMEBUFFER,null),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||Oe.has(L)){const et=Oe.get(L),It=Oe.get(W);Me.bindFramebuffer(X.READ_FRAMEBUFFER,k),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,V);for(let dn=0;dn<we;dn++)Yn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,et.__webglTexture,$,Qe+dn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,et.__webglTexture,$),mi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,It.__webglTexture,be,Et+dn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,It.__webglTexture,be),$!==0?X.blitFramebuffer(ke,Ge,ke+Pe,Ge+Ee,Ne,je,Ne+Pe,je+Ee,X.COLOR_BUFFER_BIT,X.NEAREST):mi?X.copyTexSubImage3D(De,be,Ne,je,Et+dn,ke,Ge,Pe,Ee):X.copyTexSubImage2D(De,be,Ne,je,ke,Ge,Pe,Ee);Me.bindFramebuffer(X.READ_FRAMEBUFFER,null),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else mi?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(De,be,Ne,je,Et,Pe,Ee,we,dt,Ht,pt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(De,be,Ne,je,Et,pt.width,pt.height,we,dt,pt.data):X.texSubImage3D(De,be,Ne,je,Et,Pe,Ee,we,dt,Ht,pt):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,be,Ne,je,Pe,Ee,dt,Ht,pt.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,be,Ne,je,pt.width,pt.height,dt,pt.data):X.texSubImage2D(X.TEXTURE_2D,be,Ne,je,Pe,Ee,dt,Ht,pt);Me.pixelStorei(X.UNPACK_ROW_LENGTH,qt),Me.pixelStorei(X.UNPACK_IMAGE_HEIGHT,rt),Me.pixelStorei(X.UNPACK_SKIP_PIXELS,pi),Me.pixelStorei(X.UNPACK_SKIP_ROWS,Gt),Me.pixelStorei(X.UNPACK_SKIP_IMAGES,Gs),be===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(De),Me.unbindTexture()},this.initRenderTarget=function(L){Oe.get(L).__webglFramebuffer===void 0&&ze.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ze.setTextureCube(L,0):L.isData3DTexture?ze.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ze.setTexture2DArray(L,0):ze.setTexture2D(L,0),Me.unbindTexture()},this.resetState=function(){K=0,D=0,B=null,Me.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const Gc={type:"change"},vl={type:"start"},Qu={type:"end"},vr=new ea,Vc=new wn,tx=Math.cos(70*Ki.DEG2RAD),Dt=new Y,Jt=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Na=1e-6;class nx extends nd{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gn.ROTATE,MIDDLE:Gn.DOLLY,RIGHT:Gn.PAN},this.touches={ONE:ni.ROTATE,TWO:ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new oi,this._lastTargetPosition=new Y,this._quat=new oi().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _c,this._sphericalDelta=new _c,this._scale=1,this._panOffset=new Y,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new Y,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sx.bind(this),this._onPointerDown=ix.bind(this),this._onPointerUp=rx.bind(this),this._onContextMenu=fx.bind(this),this._onMouseWheel=lx.bind(this),this._onKeyDown=cx.bind(this),this._onTouchStart=ux.bind(this),this._onTouchMove=hx.bind(this),this._onMouseDown=ax.bind(this),this._onMouseMove=ox.bind(this),this._interceptControlDown=dx.bind(this),this._interceptControlUp=px.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=at.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Gc),this.update(),this.state=at.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Dt.copy(t).sub(this.target),Dt.applyQuaternion(this._quat),this._spherical.setFromVector3(Dt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Jt:i>Math.PI&&(i-=Jt),s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Dt.setFromSpherical(this._spherical),Dt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Dt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new Y(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(vr.origin.copy(this.object.position),vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vr.direction))<tx?this.object.lookAt(this.target):(Vc.setFromNormalAndCoplanarPoint(this.object.up,this.target),vr.intersectPlane(Vc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Na||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Na||this._lastTargetPosition.distanceToSquared(this.target)>Na?(this.dispatchEvent(Gc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dt.setFromMatrixColumn(t,0),Dt.multiplyScalar(-e),this._panOffset.add(Dt)}_panUp(e,t){this.screenSpacePanning===!0?Dt.setFromMatrixColumn(t,1):(Dt.setFromMatrixColumn(t,0),Dt.crossVectors(this.object.up,Dt)),Dt.multiplyScalar(e),this._panOffset.add(Dt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Dt.copy(s).sub(this.target);let r=Dt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function ix(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function rx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qu),this.state=at.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ax(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Gn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=at.DOLLY;break;case Gn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}break;case Gn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(vl)}function ox(n){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function lx(n){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(n.preventDefault(),this.dispatchEvent(vl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Qu))}function cx(n){this.enabled!==!1&&this._handleKeyDown(n)}function ux(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ni.ROTATE:if(this.enableRotate===!1){this.state=at.NONE;break}this._handleTouchStartRotate(n),this.state=at.TOUCH_ROTATE;break;case ni.PAN:if(this.enablePan===!1){this.state=at.NONE;break}this._handleTouchStartPan(n),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=at.TOUCH_DOLLY_PAN;break;case ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(vl)}function hx(n){switch(this._trackPointer(n),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=at.NONE}}function fx(n){this.enabled!==!1&&n.preventDefault()}function dx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function px(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ua=new wn,_r=new td,Xi=new Ae,Ia=new Y;class mx extends nx{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Gn.PAN,MIDDLE:Gn.DOLLY,RIGHT:Gn.ROTATE},this.touches={ONE:ni.PAN,TWO:ni.DOLLY_ROTATE},this._panWorldStart=new Y}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Ua.setFromNormalAndCoplanarPoint(this.object.up,this.target);const i=this.domElement.getBoundingClientRect();Xi.x=(e.clientX-i.left)/i.width*2-1,Xi.y=-((e.clientY-i.top)/i.height)*2+1,_r.setFromCamera(Xi,this.object),_r.ray.intersectPlane(Ua,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}const i=this.domElement.getBoundingClientRect();Xi.x=(e.clientX-i.left)/i.width*2-1,Xi.y=-((e.clientY-i.top)/i.height)*2+1,_r.setFromCamera(Xi,this.object),_r.ray.intersectPlane(Ua,Ia)&&(Ia.sub(this._panWorldStart),this._panOffset.copy(Ia).negate(),this.update())}}const Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class fi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gx=new ml(-1,1,1,-1,0,1);class xx extends _t{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const vx=new xx;class ks{constructor(e){this._mesh=new mt(vx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class _x extends fi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=si.clone(e.uniforms),this.material=new wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ks(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Wc extends fi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Mx extends fi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Sx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ae);this._width=i.width,this._height=i.height,t=new Ot(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _x(Or),this.copyPass.material.blending=Ei,this.timer=new $f}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wc!==void 0&&(a instanceof Wc?i=!0:a instanceof Mx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Xc extends fi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}class yx extends fi{constructor(e){super(),this.cam=e,this.m=new wt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},d:{value:null},ip:{value:new nt},p:{value:new nt},r:{value:9},px:{value:new Ae},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform mat4 ip,p;uniform float r,k;uniform vec2 px;
vec3 P(vec2 q){vec4 a=ip*vec4(vec3(q,texture2D(d,q).x)*2.-1.,1.);return a.xyz/a.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).x;if(z>=1.){gl_FragColor=c;return;}vec3 o=P(u);vec3 dx1=P(u+vec2(px.x,0.))-o,dx2=o-P(u-vec2(px.x,0.)),dy1=P(u+vec2(0.,px.y))-o,dy2=o-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float R=min(r*p[1][1]/-o.z*.5,.12),s=0.;vec2 asp=vec2(px.x/px.y,1.);
for(int i=0;i<16;i++){float f=(float(i)+g)/16.,a=6.2832*(g+float(i)*.618034);vec3 v=P(u+vec2(cos(a),sin(a))*asp*R*sqrt(f))-o;float l=length(v)+1e-4;s+=max(dot(v/l,n)-.08,0.)*smoothstep(r*2.2,r*.4,l);}
float ao=clamp(1.-s/16.*2.3*k,0.,1.);gl_FragColor=vec4(c.rgb*mix(vec3(ao),vec3(1.),.12),c.a);}`}),this.q=new ks(this.m)}setSize(e,t){this.m.uniforms.px.value.set(1/e,1/t)}render(e,t,i){const s=this.m.uniforms;s.t.value=i.texture,s.d.value=i.depthTexture,s.p.value.copy(this.cam.projectionMatrix),s.ip.value.copy(this.cam.projectionMatrixInverse),e.setRenderTarget(this.renderToScreen?null:t),this.q.render(e)}}const bx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ns extends fi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ot(r,a,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const p=new Ot(r,a,{type:kt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const h=new Ot(r,a,{type:kt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=bx;this.highPassUniforms=si.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ae(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=si.clone(Or.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,premultipliedAlpha:!0,blending:Ga,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new ll,this._fsQuad=new ks(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ns.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new wt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ns.BlurDirectionX=new Ae(1,0);ns.BlurDirectionY=new Ae(0,1);const Mr={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Sr={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) textureLod( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * textureLod( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return textureLod( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = textureLod( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = textureLod( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Fa={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return textureLod( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = textureLod( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = textureLod( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class Ex extends fi{constructor(){super(),this._edgesRT=new Ot(1,1,{depthBuffer:!1,type:kt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Ot(1,1,{depthBuffer:!1,type:kt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Ft,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Xt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const i=new Image;i.src=this._getSearchTexture(),i.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Ft,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=i,this._searchTexture.magFilter=vt,this._searchTexture.minFilter=vt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=si.clone(Mr.uniforms),this._materialEdges=new wt({defines:Object.assign({},Mr.defines),uniforms:this._uniformsEdges,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader}),this._uniformsWeights=si.clone(Sr.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new wt({defines:Object.assign({},Sr.defines),uniforms:this._uniformsWeights,vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader}),this._uniformsBlend=si.clone(Fa.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new wt({uniforms:this._uniformsBlend,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader}),this._fsQuad=new ks(null)}render(e,t,i){this._uniformsEdges.tDiffuse.value=i.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=i.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const yr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Tx extends fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=si.clone(yr.uniforms),this.material=new Ou({name:yr.name,uniforms:this.uniforms,vertexShader:yr.vertexShader,fragmentShader:yr.fragmentShader}),this._fsQuad=new ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Hn={gwangju:{map:[126.85,35.16,"L",0],name:"광주",say:'"광주시청으로 이동", "전남대 보여줘", "치평동 1200번지로 가줘", "쌍촌동 보여줘", "다음"',dir:"data/",home:[-500,600,15500],tag:"실증 후보",peak:{re:/무등산/,name:"무등산",at:[14375,-3975,6500,1.05,.9]},zones:{bongsan:"봉산",sochon:"소촌",songjeong:"송정",songha:"송하",pungam:"풍암",deoknam:"덕남",jinwol:"진월",bongseon:"봉선",wolsan:"월산",jiwon:"지원",wolnam:"월남",sansu:"산수",gakhwa:"각화",ilgok:"일곡",bonchon:"본촌",dongun:"동운"}},daejeon:{map:[127.38,36.35,"R",4],name:"대전",say:'"대전시청으로 이동", "충남대 보여줘", "둔산동 1420번지로 가줘", "부사동 보여줘", "다음"',dir:"data-daejeon/",home:null,tag:"예시",peak:{re:/식장산/,name:"식장산",at:[8700,-5575,6500,1.05,.9]},zones:{}},sejong:{map:[127.29,36.48,"L",-2],name:"세종",say:'"세종시청으로 이동", "정부세종청사 보여줘", "조치원역으로 가줘", "금남면 용포리 보여줘", "다음"',dir:"data-sejong/",home:[-1e3,6500,25e3],tag:"예시",peak:{re:/원수산/,name:"원수산",at:[-1030,4082,4200,1.05,.9]},zones:{}},incheon:{map:[126.7,37.46,"L",6],name:"인천",say:'"인천시청으로 이동", "인천대 보여줘", "구월동 보여줘", "인천국제공항으로 가줘", "다음"',dir:"data-incheon/",home:[-5500,4500,25e3],tag:"예시",peak:{re:/계양산/,name:"계양산",at:[850,10746,5200,1.05,.9]},zones:{}},seoul:{map:[126.98,37.57,"R",-6],name:"서울",say:'"서울시청으로 이동", "서울대 보여줘", "역삼동 보여줘", "서울역으로 가줘", "다음"',dir:"data-seoul/",home:null,tag:"예시",peak:{re:/북한산/,name:"북한산",at:[152,9983,6500,1.05,.9]},zones:{}},busan:{map:[129.07,35.18,"R",14],name:"부산",say:'"부산시청으로 이동", "부산대 보여줘", "온천동 보여줘", "부산역으로 가줘", "다음"',dir:"data-busan/",home:null,tag:"예시",peak:{re:/금정산/,name:"금정산",at:[-2498,11111,6500,1.05,.9]},zones:{}},daegu:{map:[128.6,35.87,"R",-14],name:"대구",say:'"대구시청으로 이동", "경북대 보여줘", "범어동 보여줘", "동대구역으로 가줘", "다음"',dir:"data-daegu/",home:[0,1500,27e3],tag:"예시",peak:{re:/팔공산/,name:"팔공산",at:[8145,16230,7500,1.05,.9]},zones:{}},ulsan:{map:[129.31,35.54,"R",1],name:"울산",say:'"울산시청으로 이동", "울산대 보여줘", "삼산동 보여줘", "태화강역으로 가줘", "다음"',dir:"data-ulsan/",home:[-1e3,1500,26e3],tag:"예시",peak:{re:/문수산/,name:"문수산",at:[-8585,-678,6500,1.05,.9]},zones:{}},jeju:{map:[126.53,33.42,"R",-2],name:"제주",say:'"제주시청으로 이동", "제주대 보여줘", "노형동 보여줘", "제주국제공항으로 가줘", "다음"',dir:"data-jeju/",home:null,tag:"예시",peak:{re:/한라산|백록담/,name:"한라산",at:[-150,-15290,9e3,1.05,.9]},zones:{}}},qc=new URLSearchParams(location.search).get("city"),bi=Hn[qc]?qc:"gwangju",Bt=Hn[bi],$u=n=>Bt.home||[n.x0+n.w*n.cell/2,n.y0+n.h*n.cell/2,Math.max(n.w,n.h*1.3)*n.cell*.43],No=(n,e)=>{try{sessionStorage.setItem("ui",e?"1":"")}catch{}const t=new URL(location.href);n==="gwangju"?t.searchParams.delete("city"):t.searchParams.set("city",n),location.href=t};async function On(n){const e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);let t=await e.arrayBuffer();const i=new Uint8Array(t,0,2);return i[0]===31&&i[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t}const eh=async n=>JSON.parse(new TextDecoder().decode(await On(n))),hn="./web/public/"+Bt.dir;function wx(n,e){const{w:t,h:i,x0:s,y0:r,cell:a}=n,o=new Uint16Array(e,0,t*i),l=new Uint16Array(e,t*i*2,t*i),c=new Float32Array(t*i);for(let p=0;p<c.length;p++)c[p]=(o[p]-1e3)/10;return{z:c,ins:l,at:(p,h)=>{let x=Math.min(Math.max((p-s)/a,0),t-1.001),g=Math.min(Math.max((h-r)/a,0),i-1.001);const y=x|0,f=g|0,m=x-y,_=g-f,C=f*t+y;return m+_<=1?c[C]+m*(c[C+1]-c[C])+_*(c[C+t]-c[C]):c[C+t+1]+(1-m)*(c[C+t]-c[C+t+1])+(1-_)*(c[C+1]-c[C+t+1])},...n}}function Ax(n,e,t){const i=new DataView(n),s={n:e,cnt:new Uint16Array(e),dn:new Uint16Array(e),zone:new Uint8Array(e),closed:new Uint8Array(e),blk:new Int8Array(e),len:new Float32Array(e),off:new Uint32Array(e+1)};for(let a=0;a<e;a++){const o=a*12;s.cnt[a]=i.getUint16(o,1),s.dn[a]=i.getUint16(o+2,1),s.zone[a]=i.getUint8(o+4),s.closed[a]=i.getUint8(o+5),s.blk[a]=i.getInt8(o+6),s.len[a]=i.getFloat32(o+8,1),s.off[a+1]=s.off[a]+s.cnt[a]}let r=e*12;return s.xyz=new Float32Array(n,r,t*3),r+=t*12,s.q=new Int16Array(n,r,24*e),r+=48*e,s.name=new Uint16Array(n,r,e),r+=2*e,r+=(4-2*e%4)%4,s.p=new Uint8Array(n,r,24*e),s}const qi=n=>{const e=n/200;return Math.sign(e)*e*e},Ns=new Set,Uo=[];let Io=!1,_l=0;function Lx(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;Ns.size&&Ns.clear(),_l=0;let r=th(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o=0,l=0,c=0;if(i&&(r=Ux(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,p=l;for(let h=t;h<s;h+=t){const x=n[h],g=n[h+1];x<o&&(o=x),g<l&&(l=g),x>u&&(u=x),g>p&&(p=g)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}for(Yc(r,a,o,l,c);Uo.length;)Yc(Uo.pop(),a,o,l,c);return a}function th(n,e,t,i,s){let r=null;const a=Yx(n,e,t,i);if(s===a>0)for(let o=e;o<t;o+=i)r=jc(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=jc(o/i|0,n[o],n[o+1],r);return r&&Us(r,r.next)&&(Fs(r),r=r.next),r}function Ri(n,e=n){const t=e===n;let i=n,s;do s=!1,i!==i.next&&(Ns.size===0||!Ns.has(i))&&(Us(i,i.next)||yt(i.prev,i,i.next)===0)?((t||i===e)&&(e=i.prev),Io=!0,Fs(i),i=i.prev,s=!0):(t||i!==e)&&(i=i.next,s=!t);while(s||i!==e);return e}function Yc(n,e,t,i,s){s&&Hx(n,t,i,s);let r=n,a=!1,o=s?Rx(n):!1,l=0;for(;n.prev!==n.next;){const c=n.prev,u=n.next,p=yt(c,n,u);if(p<0&&(o||(s?Px(n,t,i,s):Cx(n)))){e.push(c.i,n.i,u.i),l-=p,Fs(n),n=u,r=u;continue}if(o=!1,n=u,n===r){if(Io=!1,n=Ri(n),Io){r=n;continue}if(!a){n=Dx(n,e),r=n,a=!0;continue}Nx(n);break}}_l+=l}function Rx(n){let e=n;do{if(yt(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==n);return!0}function Cx(n){const e=n.prev,t=n,i=n.next,s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),p=Math.min(o,l,c),h=Math.max(s,r,a),x=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=p&&g.y<=x&&!(s===g.x&&o===g.y)&&Kr(s,o,r,l,a,c,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Px(n,e,t,i){const s=n.prev,r=n,a=n.next,o=s.x,l=r.x,c=a.x,u=s.y,p=r.y,h=a.y,x=Math.min(o,l,c),g=Math.min(u,p,h),y=Math.max(o,l,c),f=Math.max(u,p,h),m=zo(x,g,e,t,i),_=zo(y,f,e,t,i);let C=n.prevZ;for(;C&&C.z>=m;){if(C.x>=x&&C.x<=y&&C.y>=g&&C.y<=f&&C!==a&&!(o===C.x&&u===C.y)&&Kr(o,u,l,p,c,h,C.x,C.y)&&yt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}let S=n.nextZ;for(;S&&S.z<=_;){if(S.x>=x&&S.x<=y&&S.y>=g&&S.y<=f&&S!==a&&!(o===S.x&&u===S.y)&&Kr(o,u,l,p,c,h,S.x,S.y)&&yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Dx(n,e){let t=n,i=!1;do{const s=t.prev,r=t.next.next;sh(s,t,t.next,r,!1)&&Is(s,r)&&Is(r,s)&&(e.push(s.i,t.i,r.i),_l+=Math.abs(yt(s,t,r)),Fs(t),Fs(t.next),t=n=r,i=!0),t=t.next}while(t!==n);return i?Ri(t):t}function Nx(n){let e=n;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&Wx(e,t)){let i=rh(e,t);e=Ri(e,e.next),i=Ri(i,i.next),Uo.push(i,e);return}t=t.next}e=e.next}while(e!==n)}let Fo=!1;function Ux(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=th(n,o,l,i,!1);c===c.next&&Ns.add(c),s.push(Vx(c))}s.sort(Ix),Ox(n.length/i,e.length),ih(t,t),Fo=!0;for(let r=0;r<s.length;r++)t=Fx(s[r],t);return Fo=!1,Ri(t)}function Ix(n,e){return n.x-e.x||n.y-e.y||(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)}function Fx(n,e){const t=zx(n,e);if(!t)return e;const i=rh(t,n),s=i.next;ih(t,s.next),Ri(i.prev,i);const r=t.prev;return yt(r,t,n)===0&&(r.x-t.x)*(n.x-t.x)+(r.y-t.y)*(n.y-t.y)<0?t:Ri(t,t.next)}const nh=16;let Tt=new Float64Array(0),Zr=0;const Oo=[],Bo=[];function Ox(n,e){const t=Math.ceil((n+2*e)/nh)+e+2;Tt.length<t*4&&(Tt=new Float64Array(t*4)),Zr=0}function ih(n,e){let t=n;do{const i=Zr++;Oo[i]=t;let s=t.x,r=t.y,a=t.x,o=t.y,l=0;do{const u=t.next;t.z=i,u.x<s&&(s=u.x),u.x>a&&(a=u.x),u.y<r&&(r=u.y),u.y>o&&(o=u.y),t=u}while(++l<nh&&t!==e);Bo[i]=t;const c=i*4;Tt[c]=s,Tt[c+1]=r,Tt[c+2]=a,Tt[c+3]=o}while(t!==e)}function Bx(n,e){const t=n.z*4;e.x<Tt[t]&&(Tt[t]=e.x),e.y<Tt[t+1]&&(Tt[t+1]=e.y),e.x>Tt[t+2]&&(Tt[t+2]=e.x),e.y>Tt[t+3]&&(Tt[t+3]=e.y)}function Zc(n){let e=Bo[n];for(;e.prev.next!==e;)e=e.next;return Bo[n]=e,e}function Kc(n){let e=Oo[n];for(;e.prev.next!==e;)e=e.next;return Oo[n]=e,e}function zx(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Us(n,t))return t;for(let h=0,x=0;h<Zr;h++,x+=4){if(s<Tt[x+1]||s>Tt[x+3]||Tt[x]>i||Tt[x+2]<=r)continue;const g=Zc(h);t=Kc(h);do{if(Us(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const y=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=i&&y>r&&(r=y,a=t.x<t.next.x?t:t.next,y===i))return a}t=t.next}while(t!==g)}if(!a)return null;const o=a.x,l=a.y,c=Math.min(s,l),u=Math.max(s,l);let p=1/0;for(let h=0,x=0;h<Zr;h++,x+=4){if(Tt[x+2]<o||Tt[x]>i||Tt[x+3]<c||Tt[x+1]>u)continue;const g=Zc(h);t=Kc(h);do{if(i>=t.x&&t.x>=o&&i!==t.x&&Kr(s<l?i:r,s,o,l,s<l?r:i,s,t.x,t.y)){const y=Math.abs(s-t.y)/(i-t.x);(Is(t,n)||t.y===s&&t.next.y===s&&t.next.x>i)&&(y<p||y===p&&(t.x>a.x||t.x===a.x&&kx(a,t)))&&(a=t,p=y)}t=t.next}while(t!==g)}return a}function kx(n,e){return yt(n.prev,n,e.prev)<0&&yt(e.next,n,n.next)<0}const ln=[];let ji=[],Si=new Uint32Array(0),xs=new Uint32Array(0);const vs=new Uint32Array(256);function Hx(n,e,t,i){let s=n,r=0;do s.z=zo(s.x,s.y,e,t,i),ln[r++]=s,s=s.next;while(s!==n);Gx(r);let a=null;for(let o=0;o<r;o++){const l=ln[o];l.prevZ=a,a&&(a.nextZ=l),a=l}a.nextZ=null,ln.fill(null,0,r),ji.fill(null,0,r)}function Gx(n){if(n<=32){for(let e=1;e<n;e++){const t=ln[e],i=t.z;let s=e-1;for(;s>=0&&ln[s].z>i;)ln[s+1]=ln[s],s--;ln[s+1]=t}return}Si.length<n&&(Si=new Uint32Array(n),xs=new Uint32Array(n),ji=new Array(n));for(let e=0;e<n;e++)Si[e]=ln[e].z;br(n,ln,Si,ji,xs,0),br(n,ji,xs,ln,Si,8),br(n,ln,Si,ji,xs,16),br(n,ji,xs,ln,Si,24)}function br(n,e,t,i,s,r){vs.fill(0);for(let o=0;o<n;o++)vs[t[o]>>>r&255]++;let a=0;for(let o=0;o<256;o++){const l=vs[o];vs[o]=a,a+=l}for(let o=0;o<n;o++){const l=t[o],c=vs[l>>>r&255]++;i[c]=e[o],s[c]=l}}function zo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Vx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Kr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Wx(n,e){const t=Us(n,e)&&yt(n.prev,n,n.next)>0&&yt(e.prev,e,e.next)>0;return n.next.i!==e.i&&(t||Is(n,e)&&Is(e,n)&&(yt(n.prev,n,e.prev)!==0||yt(n,e.prev,e)!==0))&&!Xx(n,e)&&(t||qx(n,e))}function yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Us(n,e){return n.x===e.x&&n.y===e.y}function sh(n,e,t,i,s=!0){const r=yt(n,e,t),a=yt(n,e,i),o=yt(t,i,n),l=yt(t,i,e);return(r>0&&a<0||r<0&&a>0)&&(o>0&&l<0||o<0&&l>0)?!0:s?!!(r===0&&Er(n,t,e)||a===0&&Er(n,i,e)||o===0&&Er(t,n,i)||l===0&&Er(t,e,i)):!1}function Er(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xx(n,e){const t=Math.min(n.x,e.x),i=Math.max(n.x,e.x),s=Math.min(n.y,e.y),r=Math.max(n.y,e.y);let a=n;do{const o=a.next;if(a.x>i&&o.x>i||a.x<t&&o.x<t||a.y>r&&o.y>r||a.y<s&&o.y<s){a=o;continue}if(a.i!==n.i&&o.i!==n.i&&a.i!==e.i&&o.i!==e.i&&sh(a,o,n,e))return!0;a=o}while(a!==n);return!1}function Is(n,e){return yt(n.prev,n,n.next)<0?yt(n,e,n.next)>=0&&yt(n,n.prev,e)>=0:yt(n,e,n.prev)<0||yt(n,n.next,e)<0}function qx(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do{const a=t.next;t.y>r!=a.y>r&&s<(a.x-t.x)*(r-t.y)/(a.y-t.y)+t.x&&(i=!i),t=a}while(t!==n);return i}function rh(n,e){const t=ko(n.i,n.x,n.y),i=ko(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function jc(n,e,t,i){const s=ko(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Fo&&Bx(n.prev,n.next)}function ko(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Yx(n,e,t,i){const s=n[e+1];let r=0;for(let a=e,o=t-i;a<t;a+=i)r+=(n[o]-n[a])*(n[a+1]-s+(n[o+1]-s)),o=a;return r}const Tn=8,Ji=256,Zx=19,Kx=7,Oa=Tn*Ji,Ba=()=>{const n=new zs(new Uint8Array(4),1,1);return n.needsUpdate=!0,n},Ss={uSat:{value:0},uS0:{value:Ba()},uS1:{value:Ba()},uS2:{value:Ba()},uSC:{value:[0,1,2].map(()=>new ut(0,0,9,9))},uSM:{value:[0,1,2].map(()=>new ut)}},jx=`uniform float uSat;uniform sampler2D uS0,uS1,uS2;uniform vec4 uSC[3],uSM[3];
vec2 suv(int i,vec2 p){vec4 c=i==0?uSC[0]:i==1?uSC[1]:uSC[2],m=i==0?uSM[0]:i==1?uSM[1]:uSM[2];vec2 q=vec2(p.x,-p.y)-c.xy;return vec2(dot(m.xy,q),dot(m.zw,q))+c.zw;}
float sin1(vec2 u){vec2 a=min(u,1.-u);return smoothstep(0.,.03,min(a.x,a.y));}
vec4 sat(vec2 p){if(uSat<.5)return vec4(0.);vec2 a=suv(0,p),b=suv(1,p),c=suv(2,p);vec4 A=texture2D(uS0,a),B=texture2D(uS1,b),C=texture2D(uS2,c);float w=C.a*sin1(c);vec3 o=C.rgb;float k=B.a*sin1(b);o=mix(o,B.rgb,k);w=max(w,k);k=A.a*sin1(a);o=mix(o,A.rgb,k);return vec4(o*1.12,max(w,k));}`,Br=(n,e,t)=>{const i=e/n.s,s=t/n.s,r=[0,0];let a=0;for(let o=0;o<4;o++)for(let l=0;l<4-o;l++,a++){const c=i**o*s**l;r[0]+=n.c[0][a]*c,r[1]+=n.c[1][a]*c}return r},Jx=(n,e,t)=>{const[i,s]=Br(n,e,t);return[i*360-180,Math.atan(Math.sinh(Math.PI*(1-2*s)))*180/Math.PI]};function Qx(n,e){const t=new Map,i=[0,1,2].map(c=>{const u=document.createElement("canvas");u.width=u.height=Oa;const p=new Nu(u);return p.colorSpace=en,p.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),p.premultiplyAlpha=!1,Ss["uS"+c].value=p,{i:c,c:u,x:u.getContext("2d"),t:p,id:"",dirty:!1}}),s={key:"",on:!1,ok:0,bad:0,onstate:null},r=c=>String(c||"").replace(/[^A-Za-z0-9-]/g,""),a=(c,u,p,h)=>{c.x.drawImage(h,(u-c.tx)*Ji,(p-c.ty)*Ji,Ji,Ji),c.dirty=!0},o=(c,u,p)=>{const h=2**c.z,x=c.z+"/"+p+"/"+u;if(u<0||p<0||u>=h||p>=h)return;let g=t.get(x);if(g){t.delete(x),t.set(x,g),g.ok&&a(c,u,p,g.im);return}g={im:new Image,ok:!1},t.set(x,g);const y=s.key;g.im.crossOrigin="anonymous",g.im.onload=()=>{var f;if(y===s.key){g.ok=!0,s.ok++||(f=s.onstate)==null||f.call(s,"ok");for(const m of i)m.z===c.z&&u>=m.tx&&u<m.tx+Tn&&p>=m.ty&&p<m.ty+Tn&&a(m,u,p,g.im)}},g.im.onerror=()=>{var f;y===s.key&&!s.ok&&++s.bad===12&&((f=s.onstate)==null||f.call(s,"bad"))},g.im.src=`https://api.vworld.kr/req/wmts/1.0.0/${s.key}/Satellite/${c.z}/${p}/${u}.jpeg`,t.size>900&&t.delete(t.keys().next().value)};let l=0;return s.update=(c,u,p)=>{if(Ss.uSat.value=s.on&&s.ok?1:0,!s.on||!s.key||s.bad>=12&&!s.ok)return;const h=Br(n,c,u),x=50,g=Br(n,c+x,u),y=Br(n,c,u+x),f=.768*p/innerHeight/Math.min(devicePixelRatio,1.5),m=Math.ceil(Math.log2(x/(g[0]-h[0])/Ji/f)-.35);for(const _ of i){const C=Math.max(Kx,Math.min(Zx,m)-2*_.i),S=2**C,P=Math.round(h[0]*S)-Tn/2,A=Math.round(h[1]*S)-Tn/2,d=C+"/"+P+"/"+A;if(d!==_.id){Object.assign(_,{id:d,z:C,tx:P,ty:A,dirty:!0}),_.x.clearRect(0,0,Oa,Oa);const M=[];for(let R=0;R<Tn;R++)for(let b=0;b<Tn;b++)M.push([P+b,A+R,Math.hypot(b-3.5,R-3.5)]);M.sort((R,b)=>R[2]-b[2]);for(const[R,b]of M)o(_,R,b);_.now=!0}if(_.now||_.dirty&&performance.now()-l>180){if(_.now){const M=S/Tn;_.C=[c,u,(h[0]*S-P)/Tn,1-(h[1]*S-A)/Tn],_.M=[(g[0]-h[0])*M/x,(y[0]-h[0])*M/x,-(g[1]-h[1])*M/x,-(y[1]-h[1])*M/x],Ss.uSC.value[_.i].set(..._.C),Ss.uSM.value[_.i].set(..._.M)}_.now=_.dirty=!1,_.t.needsUpdate=!0,l=performance.now(),s.fresh=!0}}},s.setKey=c=>{s.key=r(c),s.ok=s.bad=0,t.clear(),i.forEach(u=>u.id="")},s.init=async()=>{try{localStorage.removeItem("vworld-key")}catch{}let c="";try{c=(await(await fetch(hn+"../vworld.json",{cache:"no-cache"})).json()).key||""}catch{}return s.setKey(c),!!s.key},s}const ah={value:null},oh={value:new ut},ia="{vec4 st=sat(vW.xz);diffuseColor.rgb=mix(diffuseColor.rgb,st.rgb,st.a);}";function $x(){this.array=null}const Ln=(n,e,t,i=!1)=>{const s=new n(e,t,i);return s.onUpload($x),s},lh=(n,e)=>Ln(ot,e<65536&&n instanceof Uint32Array?new Uint16Array(n):n,1);class Tr{constructor(e){this.a=new e(8192),this.n=0}push(...e){if(this.n+e.length>this.a.length){const t=new this.a.constructor(this.a.length*2);t.set(this.a),this.a=t}for(const t of e)this.a[this.n++]=t}done(){return this.a.slice(0,this.n)}}const fn={night:{value:0},cut:{value:new ut(0,0,0,0)},ghost:{value:0},sel:{value:new Ae(-1,-1)},time:{value:0}},ev=`float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .5*vn(p)+.25*vn(p*2.1+7.)+.125*vn(p*4.3+3.)+.125*vn(p*8.7);}`,Ml="if(uCut.w>0.&&distance(vW.xz,uCut.xy)<uCut.z)discard;";function Pn(n,{vh:e="",vb:t="",fh:i="",color:s="",rough:r="",emi:a="",norm:o=""},l){return n.onBeforeCompile=c=>{Object.assign(c.uniforms,{uNight:fn.night,uCut:fn.cut,uGhost:fn.ghost,uSel:fn.sel,uTime:fn.time,uCov:ah,uCovB:oh,...Ss}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`+t),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uNight,uGhost,uTime;uniform vec4 uCut;uniform vec2 uSel;`+ev+(/sat\(|SAT/.test(s)?jx:"")+i).replace("#include <color_fragment>",`#include <color_fragment>
`+Ml+s+`
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2)))*vec3(.32,.42,.5),uGhost*.85);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+r).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+o).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)},n.customProgramCacheKey=()=>l,n}function tv(n,e){const{w:t,h:i,x0:s,y0:r,cell:a,z:o,ins:l}=n,c=new tn,u=128,p=new Map,h=(g,y)=>{const f=g+"_"+y;if(!p.has(f)){const m=new Uint16Array((g-1)*(y-1)*6);let _=0;for(let C=0;C<y-1;C++)for(let S=0;S<g-1;S++){const P=C*g+S;m.set([P,P+1,P+g,P+1,P+g+1,P+g],_),_+=6}p.set(f,Ln(ot,m,1))}return p.get(f)},x=Pn(new nn({roughness:.96,metalness:0}),{vh:"attribute vec2 aT;varying vec2 vT;",vb:"vT=aT;",fh:"varying vec2 vT;uniform sampler2D uCov;uniform vec4 uCovB;",color:`
 vec2 cv=texture2D(uCov,(vec2(vW.x,-vW.z)-uCovB.xy)*uCovB.zw).rg;
 vec3 gn=normalize(cross(dFdx(vW),dFdy(vW)));float sl=1.-abs(gn.y);float n1=fb(vW.xz/90.),n2=fb(vW.xz/11.),n3=vn(vW.xz/2.3);
 float forest=smoothstep(.25,.75,cv.r+(n2-.5)*.35);
 vec3 field=mix(vec3(.27,.29,.13),vec3(.40,.34,.19),smoothstep(.35,.62,n1));field*=.8+.35*n2;
 vec3 wood=mix(vec3(.045,.085,.032),vec3(.12,.145,.05),n2)*(.65+.6*n3);
 vec3 urban=mix(vec3(.33,.32,.30),vec3(.43,.42,.40),n2)*(.86+.2*n3);
 vec3 lot=mix(urban,field*1.05,smoothstep(.45,.7,n1*.6+n2*.4)*.55);vec3 c=mix(field,lot,smoothstep(.015,.09,vT.x));c=mix(c,mix(vec3(.40,.31,.19),vec3(.46,.38,.26),n2)*(.92+.12*n3),smoothstep(.35,.65,cv.g));c=mix(c,wood,forest);c=mix(c,vec3(.36,.34,.31),smoothstep(.45,.65,sl)*.6*(1.-forest));
 c=mix(vec3(dot(c,vec3(.33)))*vec3(.7,.75,.78),c,.35+.65*vT.y);diffuseColor.rgb=c;${ia}`},"terr");for(let g=0;g<i-1;g+=u)for(let y=0;y<t-1;y+=u){const f=Math.min(u,t-1-y)+1,m=Math.min(u,i-1-g)+1,_=new Float32Array(f*m*3),C=new Int16Array(f*m*4),S=new Uint8Array(f*m*4);let P=0;for(let M=0;M<m;M++)for(let R=0;R<f;R++,P++){const b=y+R,z=g+M,I=z*t+b;_[P*3]=s+b*a,_[P*3+1]=o[I],_[P*3+2]=-(r+z*a);const F=(o[z*t+Math.min(b+1,t-1)]-o[z*t+Math.max(b-1,0)])/(2*a),k=(o[Math.min(z+1,i-1)*t+b]-o[Math.max(z-1,0)*t+b])/(2*a),V=Math.hypot(F,1,k);C[P*4]=-F/V*32767,C[P*4+1]=1/V*32767,C[P*4+2]=k/V*32767,S[P*4]=e[I]*255,S[P*4+1]=Math.min(1,l[I])*255}const A=new _t;A.setAttribute("position",Ln(ot,_,3)),A.setAttribute("normal",Ln(ot,C,4,!0)),A.setAttribute("aT",Ln(ot,S,4,!0)),A.setIndex(h(f,m)),A.computeBoundingSphere();const d=new mt(A,x);d.receiveShadow=!0,d.castShadow=!0,c.add(d)}return c}function Jc(n,e,t,i){const s=new tn;for(const r of e){const a=new Int16Array(n,r.off,r.nv*3),o=new Uint32Array(n.slice(r.off+r.nv*6,r.off+r.nv*6+r.ni*4)),l=new Int16Array(r.nv*4),c=new Int8Array(r.nv*4);for(let h=0;h<r.nv;h++)l[h*4]=a[h*3],l[h*4+1]=a[h*3+2],l[h*4+2]=-a[h*3+1],c[h*4+1]=127;const u=new _t;u.setAttribute("position",Ln(ot,l,4)),u.setAttribute("normal",Ln(ot,c,4,!0)),u.setIndex(lh(o,r.nv)),u.computeBoundingSphere();const p=new mt(u,t);p.scale.setScalar(.1),p.position.set(r.x*2e3,i,-r.y*2e3),p.receiveShadow=!0,s.add(p)}return s}const nv=()=>Pn(new nn({roughness:.9,side:zt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{color:`float a=fb(vW.xz/6.),b=vn(vW.xz*1.7);diffuseColor.rgb=mix(vec3(.105,.108,.113),vec3(.17,.172,.175),a)*(.9+.2*b);${ia}`,emi:"float nr=1.-smoothstep(.15,1.2,length(fwidth(vW.xz)));totalEmissiveRadiance+=uNight*(1.-uGhost)*mix(vec3(1.,.62,.28)*.035*(.5+vn(vW.xz/22.)),diffuseColor.rgb*vec3(1.,.80,.55)*.75,nr);"},"road"),iv=()=>Pn(new nn({roughness:.12,metalness:0,side:zt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{color:"diffuseColor.rgb=mix(vec3(.035,.075,.075),vec3(.06,.11,.10),fb(vW.xz/60.));"+ia,norm:"{vec2 q=vW.xz/7.;float t=uTime*.25;float e=.08;float a=fb(q+t),b=fb(q+vec2(e,0)+t),c=fb(q+vec2(0,e)+t);vec3 wn=normalize(vec3((a-b)/e*.22,1.,(a-c)/e*.22));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}"},"water"),Qc="vec4 dI(vec4 a){float X=a.x+32768.,h=floor(X/2048.),t=X-h*2048.,y=floor(t/256.);return vec4(y+(t-y*256.)/255.*.98,a.y*.1,a.z*.1,a.w+h*32768.);}";function sv(n,e,t){const i=new DataView(n),s=new tn,r=new Map,a=new Float32Array(t.w*t.h);let o=0;const l=Pn(new nn({roughness:.85,flatShading:!0,side:zt}),{vh:"attribute vec4 aI;attribute vec2 aU;flat varying vec4 vI;varying vec2 vU;"+Qc,vb:"vI=dI(aI);vU=aU*.05;",fh:"flat varying vec4 vI;varying vec2 vU;",color:`
 vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float ty=floor(vI.x),hs=fract(vI.x)*1.0101;float bh=vI.z-vI.y,hz=vW.y-vI.y;bool roof=vU.y<0.;float glass=0.,lit=0.;float px=length(fwidth(vW));
 vec3 wall=ty<.5?mix(vec3(.50,.33,.24),vec3(.66,.60,.52),hs):ty<1.5?mix(vec3(.80,.79,.76),vec3(.70,.67,.62),hs):ty<2.5?mix(vec3(.60,.57,.53),vec3(.47,.40,.35),hs):ty<3.5?mix(vec3(.42,.47,.52),vec3(.62,.63,.63),hs):ty<4.5?mix(vec3(.62,.38,.28),vec3(.72,.68,.60),hs):ty<5.5?mix(vec3(.55,.61,.66),vec3(.66,.67,.66),hs):mix(vec3(.60,.57,.52),vec3(.50,.50,.49),hs);
 if(roof){vec3 r=ty<.5?(hs<.20?vec3(.075,.20,.42):hs<.44?vec3(.17,.31,.20):hs<.62?vec3(.10,.115,.12):hs<.80?vec3(.42,.43,.42):hs<.91?vec3(.24,.085,.075):vec3(.50,.20,.10)):ty<1.5?vec3(.50,.51,.50):ty<5.5&&ty>4.5?(hs<.5?vec3(.18,.32,.45):vec3(.47,.49,.50)):(hs<.4?vec3(.14,.30,.23):vec3(.38,.38,.37));diffuseColor.rgb=r*(.82+.3*fb(vW.xz/3.5));${ia}}
 else{float u=vU.x;float fh=ty<1.5?2.9:3.5;float nf=max(1.,floor(bh/fh+.3));fh=bh/nf;float cw=ty>2.5&&ty<3.5?1.6:ty>.5&&ty<1.5?3.6:2.8;float nc=max(1.,floor(vU.y/cw+.25));cw=vU.y/nc;vec2 c=vec2(u/cw,hz/fh),i=floor(c),f=fract(c);vec2 aa=fwidth(c)*.75+.001;vec2 lo=ty>2.5&&ty<3.5?vec2(.05,.16):ty>.5&&ty<1.5?vec2(.10,.26):vec2(.24,.30),hi=ty>2.5&&ty<3.5?vec2(.95,.92):ty>.5&&ty<1.5?vec2(.90,.84):vec2(.76,.80);
  vec2 s=smoothstep(lo-aa,lo+aa,f)*(1.-smoothstep(hi-aa,hi+aa,f));float win=s.x*s.y,avg=(hi.x-lo.x)*(hi.y-lo.y);float far=smoothstep(.35,1.1,max(aa.x,aa.y));win=mix(win,avg,far);if(ty>4.5&&ty<5.5)win*=.25;glass=win;if(vU.y<1.6)win=0.;float r=h2(i+floor(hs*999.)+floor(vU.y*7.));lit=win*mix(step(ty>2.5&&ty<3.5?.72:.55,r),.38,far);
  wall*=.90+.16*fb(vec2(u,vW.y)/5.);wall*=mix(.72,1.,smoothstep(0.,3.,hz));float band=smoothstep(.94-aa.y,.97,f.y)*(1.-far);wall*=1.-.22*band;vec3 gl=mix(vec3(.055,.075,.095),vec3(.12,.16,.19),r*(1.-far)+.4*far);diffuseColor.rgb=mix(wall,gl,win);}
 if(uSel.x>=0.&&abs(vI.w-uSel.x)<.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.75,1.),.65);`,rough:"roughnessFactor=mix(roughnessFactor,.12,glass);",emi:"totalEmissiveRadiance+=uNight*(1.-uGhost)*lit*mix(vec3(1.,.66,.33),vec3(.85,.93,1.),step(.75,hs))*.75;"},"bld"),c=f=>Math.min(32767,Math.round(f*20)),u=-20,p=[],h=[];for(const f of e){const m=(f.x>>1)+"_"+(f.y>>1),_=(f.x>>1)*2e3+1e3,C=(f.y>>1)*2e3+1e3;let S=r.get(m);S||r.set(m,S={ox:_,oy:C,p:new Tr(Int16Array),i:new Tr(Int16Array),u:new Tr(Int16Array),ix:new Tr(Uint32Array)});let P=f.off;const A=(f.x*1e3-_)*10,d=(f.y*1e3-C)*10;for(let M=0;M<f.n;M++,o++){const R=i.getUint16(P,1),b=i.getInt16(P+2,1),z=b-6,I=i.getInt16(P+4,1),F=Math.min(7,i.getUint8(P+6));P+=12;const k=[],V=[];for(let me=0;me<R;me++){const re=i.getUint16(P,1);P+=2,me&&V.push(k.length/2);for(let he=0;he<re;he++,P+=4)k.push(A+i.getInt16(P,1),-(d+i.getInt16(P+2,1)))}P&1&&P++;const K=k.length/2,D=S.p.n/4,B=((o>>15)-16)*2048+F*256+Math.floor(Math.abs(Math.sin(o*12.9898)*43758.5453%1)*255),G=o&32767;let q=0,se=0;for(let me=0;me<K;me++){const re=k[me*2],he=k[me*2+1];q+=re,se+=he,S.p.push(re,I,he,0),S.i.push(B,b,I,G),S.u.push(0,u)}for(const me of Lx(k,V))S.ix.push(D+me);const ae=[0,...V,K];for(let me=0;me<R;me++)for(let re=ae[me];re<ae[me+1];re++){const he=re+1<ae[me+1]?re+1:ae[me],Ue=k[re*2],le=k[re*2+1],Re=k[he*2],Le=k[he*2+1],Ce=c(Math.hypot(Re-Ue,Le-le)/10),qe=S.p.n/4;S.p.push(Ue,I,le,0,Re,I,Le,0,Ue,z,le,0,Re,z,Le,0);for(let ge=0;ge<4;ge++)S.i.push(B,b,I,G),S.u.push(ge&1?Ce:0,Ce);S.ix.push(qe,qe+1,qe+2,qe+1,qe+3,qe+2)}const xe=q/K/10+_,J=C-se/K/10,de=Math.round((xe-t.x0)/t.cell),pe=Math.round((J-t.y0)/t.cell);for(let me=-1;me<2;me++)for(let re=-1;re<2;re++){const he=(pe+me)*t.w+de+re;a[he]!==void 0&&(a[he]=Math.min(1,a[he]+.035))}p.push([f.x,f.y,M]),h.push(xe,J)}}for(const[f,m]of r){const _=m.p.n/4,C=new _t;C.setAttribute("position",Ln(ot,m.p.done(),4)),C.setAttribute("aI",Ln(ot,m.i.done(),4)),C.setAttribute("aU",Ln(ot,m.u.done(),2)),C.setIndex(lh(m.ix.done(),_)),r.delete(f),C.computeBoundingSphere();const S=new mt(C,l);S.scale.setScalar(.1),S.position.set(m.ox,0,-m.oy),S.castShadow=S.receiveShadow=!0,s.add(S)}const x=new Float32Array(h),g=f=>f>=0&&f<o?[x[f*2],x[f*2+1]]:null,y=new wt({side:zt,uniforms:{uCut:fn.cut},vertexShader:"attribute vec4 aI;varying float i;varying vec3 vW;"+Qc+"void main(){i=dI(aI).w;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float i;varying vec3 vW;uniform vec4 uCut;void main(){"+Ml+"float k=floor(i+.5)+1.;gl_FragColor=vec4(mod(k,256.),mod(floor(k/256.),256.),floor(k/65536.),255.)/255.;}"});return{grp:s,where:p,center:g,dens:a,pick:y,mat:l,N:o}}function rv(n,e,t,i){const s=e.w*e.h,r=new Uint8Array(n),a=i?2:1,o=Math.floor(e.w/a),l=Math.floor(e.h/a),c=new Uint8Array(o*l*2);for(let p=0,h=0;p<l;p++)for(let x=0;x<o;x++,h+=2){const g=p*a*e.w+x*a;c[h]=r[g],c[h+1]=r[s+g]}const u=new zs(c,o,l,ai);return u.onUpdate=()=>{u.image={width:o,height:l,data:null},u.onUpdate=null},u.minFilter=Ai,u.magFilter=Xt,u.generateMipmaps=!0,u.unpackAlignment=1,u.needsUpdate=!0,ah.value=u,oh.value.set(t.x0,t.y0,1/(o*a*e.cell),1/(l*a*e.cell)),(p,h)=>{const x=Math.floor((p-t.x0)/e.cell),g=Math.floor((h-t.y0)/e.cell);return x<0||g<0||x>=e.w||g>=e.h?0:r[g*e.w+x]/255}}function av(n,e,t=[]){const i=new fl(1,1),s=i.attributes.position;for(let p=0;p<s.count;p++){const h=.82+.3*Math.abs(Math.sin(s.getX(p)*9+s.getY(p)*7+s.getZ(p)*5));s.setXYZ(p,s.getX(p)*h,s.getY(p)*h*1.25+1,s.getZ(p)*h)}i.computeVertexNormals();const r=4e4,a=new Ir(i,Pn(new nn({roughness:1,flatShading:!0}),{vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;",color:"diffuseColor.rgb*=.75+.5*vn(vW.xz/1.3);"},"tree"),r),o=new We,l=new nt;a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.count=0;const c=(p,h)=>{const x=Math.sin(p*127.1+h*311.7)*43758.5453;return x-Math.floor(x)};let u=[1e9,1e9];return a.userData.update=(p,h,x)=>{if(x>3500){a.visible=!1;return}if(a.visible=!0,Math.hypot(p-u[0],h-u[1])<150)return;u=[p,h];let g=0;const y=1100,f=9;for(let m=Math.floor((p-y)/f);m<(p+y)/f;m++)for(let _=Math.floor((h-y)/f);_<(h+y)/f&&g<r;_++){const C=c(m,_),S=(m+C)*f,P=(_+c(_,m))*f;if(Math.hypot(S-p,P-h)>y||e(S,P)<.35+.5*c(m+7,_+3))continue;const A=n.at(S,P);if(t.some(M=>Math.hypot(S-M[0],P-M[1])<M[2]))continue;const d=2.2+c(m+5,_)*2.6;l.makeScale(d,d*1.15,d).setPosition(S,A-.4,-P),a.setMatrixAt(g,l),a.setColorAt(g,o.setHSL(.24+c(m,_+9)*.07,.36,.12+c(m+3,_)*.09)),g++}a.count=g,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)},a}function ov(n){const e=new tn,t=Pn(new nn({roughness:1,side:zt}),{vh:"attribute float aD;varying float vD;",vb:"vD=aD;",fh:"varying float vD;",color:"float n=fb(vec2(atan(vW.z-uCut.y,vW.x-uCut.x)*uCut.z,vD*3.)/2.),m=vn(vW.xz*1.5+vD*4.);vec3 c=vD<.35?vec3(.10,.10,.105):vD<.9?mix(vec3(.38,.35,.31),vec3(.29,.27,.24),m):mix(vec3(.36,.24,.14),vec3(.24,.16,.10),n+vD*.06);diffuseColor.rgb=c*(.75+.5*m);"},"pit");return t.onBeforeCompile=(i=>s=>{i(s),s.fragmentShader=s.fragmentShader.replace(Ml,"")})(t.onBeforeCompile),e.userData.build=(i,s,r,a)=>{for(const f of[...e.children])f.geometry.dispose(),e.remove(f);const o=160,l=[],c=[],u=[];for(let f=0;f<=o;f++){const m=f/o*Math.PI*2,_=i+Math.cos(m)*r,C=s+Math.sin(m)*r,S=n.at(_,C);for(const P of[-.4,.34,.36,.9,.92,a])l.push(_,S-P,-C),c.push(P);if(f<o)for(let P=0;P<5;P++){const A=f*6+P;u.push(A,A+1,A+6,A+1,A+7,A+6)}}const p=(f,m,_)=>{const C=new _t;C.setAttribute("position",new st(f,3)),C.setAttribute("aD",new st(m,1)),C.setIndex(_),C.computeVertexNormals();const S=new mt(C,t);S.receiveShadow=!0,e.add(S)};p(l,c,u);const h=[],x=[],g=[],y=24;for(let f=0;f<=y;f++)for(let m=0;m<=o;m++){const _=m/o*Math.PI*2,C=r*f/y,S=i+Math.cos(_)*C,P=s+Math.sin(_)*C;h.push(S,n.at(S,P)-a,-P),x.push(a)}for(let f=0;f<y;f++)for(let m=0;m<o;m++){const _=f*(o+1)+m;g.push(_,_+o+1,_+1,_+1,_+o+1,_+o+2)}p(h,x,g)},e}const Zt={uT:{value:0},uMode:{value:0},uFQ:{value:null},uTW:{value:1},uMix:{value:0},uPix:{value:1},uEx:{value:1},uAlpha:{value:1},uLam:{value:60},uTrue:{value:0},uSel:{value:-1},uBlk:{value:-1},uDim:{value:0},uMin:{value:0},uFar:{value:1e9}},lv=`attribute vec3 iA,iB;attribute vec4 iD;attribute float iE;uniform sampler2D uFQ;uniform float uTW,uMix,uPix,uEx,uTrue,uSel,uBlk,uMin;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
void main(){vec2 uv=(vec2(mod(iE,uTW),floor(iE/uTW))+.5)/vec2(uTW,float(textureSize(uFQ,0).y));vec4 f=texture2D(uFQ,uv);float q=mix(f.x,f.y,uMix),p=mix(f.z,f.w,uMix);float dn=iD.x/1000.;vec3 d=iB-iA;float L=length(d);vec3 t=d/max(L,.001),s=normalize(cross(t,vec3(.0,1.,.0001))),u=cross(s,t);
vec3 c=mix(iA,iB,position.y);vec4 mv=modelViewMatrix*vec4(c,1.);float r=dn*.5*uEx;float mn=uPix*max(-mv.z,1.)*(.35+1.9*sqrt(dn));bool sel=abs(iE-uSel)<.5;vSel=sel?1.:0.;if(uTrue<.5)r=max(r,mn);else r=max(r,mn*.75);if(sel)r*=1.8;if(dn*1000.<uMin&&!sel)r=0.;
vec3 n=s*position.x+u*position.z;vec3 w=c+n*r+t*(position.y-.5)*r*.6;vS=iD.y+position.y*L;vA=atan(position.x,position.z);vQ=q;vV=q/3600./(.7854*dn*dn);vP=p;vDn=iD.x;vZ=iD.z;vC=mod(iD.w,2.);vIn=uBlk<-.5?1.:abs(floor(iD.w/2.)-1.-uBlk)<.5?1.:0.;vN=normalize(normalMatrix*n);vec4 m=modelViewMatrix*vec4(w,1.);vP3=-m.xyz;gl_Position=projectionMatrix*m;}`,cv=`uniform float uT,uMode,uAlpha,uLam,uDim,uTrue,uFar;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
vec3 ramp(float x){x=clamp(x,0.,1.)*4.;vec3 a=vec3(.16,.27,.62),b=vec3(.10,.56,.86),c=vec3(.20,.86,.80),d=vec3(.98,.87,.35),e=vec3(1.,.42,.18);return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,e,x-3.);}
vec3 hue(float h){return .55+.45*cos(6.283*(h*.618034+vec3(0.,.33,.67)));}
void main(){float fr=1.-smoothstep(uFar*.6,uFar,length(vP3));if(fr<.02&&vSel<.5)discard;float q=abs(vQ);vec3 c=uMode<.5?ramp(log(1.+q)/log(3000.)):uMode<1.5?ramp(vP/80.):uMode<2.5?ramp(vV<0.?-vV/1.2:vV/1.2):uMode<3.5?ramp(log(vDn/80.)/log(16.)):hue(vZ);
float sg=sign(vQ),sp=.35+.65*clamp(abs(vV)/.8,0.,1.);float ph=fract((vS-sg*uT*uLam*sp*.55)/uLam*sg+abs(vA)*.045);float mv=step(.02,q);float pl=smoothstep(.0,.62,ph)*(1.-smoothstep(.62,.72,ph))*mv;
vec3 N=normalize(vN),E=normalize(vP3);float df=max(dot(N,normalize(vec3(.35,.85,.4))),0.),rim=pow(1.-max(dot(N,E),0.),2.5),spc=pow(max(dot(reflect(-E,N),normalize(vec3(.35,.85,.4))),0.),40.);
c=pow(c,vec3(1.7));vec3 o=c*(.38+.5*df)+c*pl*1.15+vec3(.6,.85,1.)*pl*pl*pl*.38+rim*c*.3+spc*.3;if(vC>.5)o=vec3(.75,.25,.22)*(.35+.6*df);if(vSel>.5)o=mix(o,vec3(1.),.45);float a=uAlpha;if(vIn<.5){o=mix(o,vec3(dot(o,vec3(.33)))*.35,uDim);a*=mix(1.,.35,uDim);}
gl_FragColor=vec4(o,a*fr);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,uv=()=>{const e=[],t=[];for(let i=0;i<=8;i++){const s=i/8*Math.PI*2;if(e.push(Math.sin(s),0,Math.cos(s),Math.sin(s),1,Math.cos(s)),i<8){const r=i*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}}return{p:e,ix:t}};function hv(n,e){const t=n.n+e.length,i=uv();let s=0;for(let b=0;b<n.n;b++)s+=Math.max(n.cnt[b]-1,0);for(const b of e)s+=b.pts.length-1;const r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s*4),l=new Float32Array(s);let c=0;const u=(b,z,I,F,k,V,K)=>{r.set([b[0],b[2],-b[1]],c*3),a.set([z[0],z[2],-z[1]],c*3),o.set([I,F,k,V],c*4),l[c]=K,c++};for(let b=0;b<n.n;b++){let z=0;for(let I=n.off[b];I<n.off[b+1]-1;I++){const F=n.xyz.subarray(I*3,I*3+3),k=n.xyz.subarray(I*3+3,I*3+6);u(F,k,n.dn[b],z,n.zone[b],n.closed[b]+2*(n.blk[b]+1),b),z+=Math.hypot(F[0]-k[0],F[1]-k[1])}}const p=c;e.forEach((b,z)=>{let I=0;for(let F=0;F<b.pts.length-1;F++){const k=b.pts[F],V=b.pts[F+1];u(k,V,b.dn,I,b.plant==="deoknam"?31:32,0,n.n+z),I+=Math.hypot(k[0]-V[0],k[1]-V[1])}});const h=512,x=Math.ceil(t/h),g=new Float32Array(h*x*4),y=new zs(g,h,x,_n,Kt);y.needsUpdate=!0,Zt.uFQ.value=y,Zt.uTW.value=h;const f=(b,z,I)=>{const F=new Jf;F.setAttribute("position",new st(i.p,3)),F.setIndex(i.ix);const k=(K,D)=>new Cs(K.subarray(b*D,z*D),D);F.setAttribute("iA",k(r,3)),F.setAttribute("iB",k(a,3)),F.setAttribute("iD",k(o,4)),F.setAttribute("iE",k(l,1)),F.instanceCount=z-b;const V=new mt(F,new wt({uniforms:{...Zt,uAlpha:I},vertexShader:lv,fragmentShader:cv,transparent:!0,depthWrite:!0}));return V.frustumCulled=!1,V},m={value:1};Zt.uAlpha=m;const _=f(0,p,m),C=f(p,c,m);C.renderOrder=1;let S=null;const P=new Map;return{dist:_,trans:C,hour:(b,z)=>{const I=Math.floor(b)%24,F=(I+1)%24;Zt.uMix.value=b-Math.floor(b);const k=I+"|"+[...P.values()].map(V=>V.k).join();if(k!==S){S=k;for(let V=0;V<n.n;V++){const K=V*4;g[K]=qi(n.q[I*n.n+V]),g[K+1]=qi(n.q[F*n.n+V]),g[K+2]=n.p[I*n.n+V]/2,g[K+3]=n.p[F*n.n+V]/2}for(const{s:V}of P.values())V.e.forEach((K,D)=>{K>=0&&(g[K*4]=qi(V.q[I][D]),g[K*4+1]=qi(V.q[F][D]))});e.forEach((V,K)=>{const D=(n.n+K)*4;g[D]=g[D+1]=V.q,g[D+2]=g[D+3]=60}),y.needsUpdate=!0}},val:(b,z)=>{const I=b*4,F=Zt.uMix.value;return{q:g[I]*(1-F)+g[I+1]*F,p:g[I+2]*(1-F)+g[I+3]*F}},day:b=>{const z=[],I=[];for(let F=0;F<24;F++){let k=qi(n.q[F*n.n+b]);for(const{s:V}of P.values()){const K=V.e.indexOf(b);K>=0&&(k=qi(V.q[F][K]))}z.push(Math.abs(k)),I.push(n.p[F*n.n+b]/2)}return{q:z,p:I}},pick:(b,z,I,F,k,V,K,D)=>{const B=new Y,G=new Y;let q=9,se=-1;for(let ae=0;ae<c;ae++){if(Math.abs(r[ae*3]-V)>D||Math.abs(r[ae*3+2]-K)>D||(B.set(r[ae*3],r[ae*3+1],r[ae*3+2]).project(b),G.set(a[ae*3],a[ae*3+1],a[ae*3+2]).project(b),B.z>1||G.z>1))continue;const xe=(B.x+1)*F/2,J=(1-B.y)*k/2,de=(G.x+1)*F/2,pe=(1-G.y)*k/2,me=(de-xe)**2+(pe-J)**2,re=me?Math.min(1,Math.max(0,((z-xe)*(de-xe)+(I-J)*(pe-J))/me)):0,he=Math.hypot(xe+re*(de-xe)-z,J+re*(pe-J)-I);he<q&&(q=he,se=l[ae])}return se},ov:P,segs:c}}function fv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const p=n[u];let h=0,x=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in p.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(p.morphAttributes[g]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const p=[];for(let h=0;h<n.length;++h){const x=n[h].index;for(let g=0;g<x.count;++g)p.push(x.getX(g)+u);u+=n[h].attributes.position.count}l.setIndex(p)}for(const u in r){const p=$c(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(const u in a){const p=a[u][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<p;++h){const x=[];for(let y=0;y<a[u].length;++y)x.push(a[u][y][h]);const g=$c(x);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function $c(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const p=u.isInterleavedBufferAttribute?Kt:u.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new ot(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const p=l/t;for(let h=0,x=u.count;h<x;h++)for(let g=0;g<t;g++){const y=u.getComponent(h,g);o.setComponent(h+p,g,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const dv=new Float64Array(1);new Int32Array(dv.buffer);const $t=1e3,jr=.52;function eu(n,e){const t=new DataView(n),i=[],s=new Map;let r=0,a=e.n*32;for(let o=0;o<e.n;o++,r+=32){const l=t.getUint16(r+8,1),c={x:t.getFloat32(r,1),y:t.getFloat32(r+4,1),n:l,rn:t.getUint16(r+10,1),nl:t.getUint8(r+12),mot:t.getUint8(r+13),f:[t.getUint8(r+14),t.getUint8(r+15)],g:[t.getUint8(r+16),t.getUint8(r+17)],sw:t.getUint8(r+18)/20,cw:t.getUint8(r+19)/5,nb:[0,1,2,3,4,5].map(_=>t.getUint16(r+20+_*2,1))},u=c.p=new Float32Array(l*2),p=c.l=new Float32Array(l),h=c.r=new Float32Array(l),x=c.s=new Float32Array(l);let g=0,y=0;for(let _=0;_<l;_++,a+=6)g+=t.getInt16(a,1),y+=t.getInt16(a+2,1),u[_*2]=c.x+g/50,u[_*2+1]=c.y+y/50,p[_]=t.getUint8(a+4)/5,h[_]=t.getUint8(a+5)/5,_&&(x[_]=x[_-1]+Math.hypot(u[_*2]-u[_*2-2],u[_*2+1]-u[_*2-1]));c.len=x[l-1],c.len<36&&(c.f=[0,0]);const f=(l>>1)*2,m=Math.floor(u[f]/$t)+"_"+Math.floor(u[f+1]/$t);s.has(m)||s.set(m,[]),s.get(m).push(c),i.push(c)}return{E:i,tiles:s,junc:new Map}}function pv(n,e,t){for(const i of t)n.junc.set(i.x+"_"+i.y,{...i,buf:e});for(const i of n.junc.keys())n.tiles.has(i)||n.tiles.set(i,[]);return n}const wr=(n,e,t)=>{e=Math.min(Math.max(e,0),n.len);let i=1;for(;i<n.n-1&&n.s[i]<e;)i++;const s=n.p,r=i*2,a=n.s[i]-n.s[i-1]||1,o=(e-n.s[i-1])/a,l=(s[r]-s[r-2])/a,c=(s[r+1]-s[r-1])/a;return{x:s[r-2]+(s[r]-s[r-2])*o+c*t,y:s[r-1]+(s[r+1]-s[r-1])*o-l*t,dx:l,dy:c}},mv=`float gF=1.;
float lnw(float x,float w,float a){return (1.-smoothstep(w*.5-a*.5,w*.5+a*.5+.0001,abs(x)))*min(1.,w/max(a,.0001));}
float ln(float x,float w){return lnw(x,w,fwidth(x));}
float bx(vec2 p,vec2 h){vec2 d=abs(p)-h,a=vec2(gF);vec2 s=1.-smoothstep(-a*.5,a*.5+.0001,d);return s.x*s.y;}
float tri(vec2 p,float w,float h){float e=max(abs(p.x)*h/w+p.y-h,-p.y);float a=gF*1.4;return 1.-smoothstep(-a,a+.0001,e);}
float arS(vec2 p){return max(bx(p-vec2(0.,1.5),vec2(.09,1.5)),tri(p-vec2(0.,2.9),.42,1.7));}
float arT(vec2 p,float d){p.x*=d;float s=max(bx(p-vec2(0.,1.2),vec2(.09,1.2)),bx(p-vec2(.3,2.4),vec2(.36,.14)));vec2 q=vec2(p.y-2.4,p.x-.6);return max(s,tri(q,.72,.75));}`,gv=()=>Pn(new nn({roughness:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{vh:"attribute vec4 aR;attribute vec4 aS;varying vec4 vR;varying vec4 vS;",vb:"vR=aR;vS=aS;",fh:"varying vec4 vR;varying vec4 vS;float gMk=0.,gLamp=0.;"+mv,color:`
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
 diffuseColor.rgb=c;`,rough:"roughnessFactor=mix(roughnessFactor,.6,gMk);",emi:"totalEmissiveRadiance+=uNight*(1.-uGhost)*diffuseColor.rgb*vec3(1.,.80,.55)*(gLamp*2.6+.10);"},"lane");function xv(n,e){const t=[],i=[],s=[],r=[],a=[];for(const l of n){const c=Math.max(l.cw,2.6),u=l.nl,p=(l.f[0]&3)+(l.f[1]&3)*4;let h=0;const x=Math.max(...l.l)+Math.max(...l.r);h=Math.max(3,Math.ceil(x/5)+1),h%2===0&&h++;for(let g=0;g<l.n;g++){const y=Math.max(g-1,0),f=Math.min(g+1,l.n-1),m=l.p[g*2],_=l.p[g*2+1];let C=l.p[f*2]-l.p[y*2],S=l.p[f*2+1]-l.p[y*2+1];const P=Math.hypot(C,S)||1;C/=P,S/=P;const A=t.length/3;for(let d=0;d<h;d++){const M=d/(h-1)*2-1,R=M<0?M*Math.max(l.l[g],c*.8):M*Math.max(l.r[g],c*.8),b=m+S*R,z=_-C*R;t.push(b,e.at(b,z)+jr,-z),i.push(R,l.s[g],l.len,c),s.push(u,l.mot,p,l.sw),r.push(0,127,0,0)}if(g)for(let d=0;d<h-1;d++){const M=A+d,R=M-h;a.push(R,R+1,M,R+1,M+1,M)}}}const o=new _t;return o.setAttribute("position",new ot(new Float32Array(t),3)),o.setAttribute("normal",new ot(new Int8Array(r),4,!0)),o.setAttribute("aR",new ot(new Float32Array(i),4)),o.setAttribute("aS",new ot(new Float32Array(s),4)),o.setIndex(new ot(new Uint32Array(a),1)),o}function vv(n,e){const t=new DataView(n.buf,n.off),i=n.nv,s=n.x*1e3+500,r=n.y*1e3+500,a=new Float32Array(i*3),o=new Float32Array(i*4),l=new Float32Array(i*4),c=new Int8Array(i*4);for(let p=0,h=0;p<i;p++,h+=8){const x=s+t.getInt16(h,1)/40,g=r+t.getInt16(h+2,1)/40,y=t.getUint16(h+4,1),f=y>32767;a.set([x,e.at(x,g)+jr-(f?.03:.01),-g],p*3),o.set([f?10+(y-32768)/100:0,t.getUint16(h+6,1)/50,1e4,f?10:1e3],p*4),l.set([-1,0,0,f?3:0],p*4),c[p*4+1]=127}const u=new _t;return u.setAttribute("position",new ot(a,3)),u.setAttribute("normal",new ot(c,4,!0)),u.setAttribute("aR",new ot(o,4)),u.setAttribute("aS",new ot(l,4)),u.setIndex(new ot(new Uint32Array(n.buf.slice(n.off+i*8,n.off+i*8+n.ni*4)),1)),u}const is=(n,e,t,i=0,s=0,r=0)=>new ci(n,e,t).toNonIndexed().translate(i,s,r),Rn=(n,e,t,i=0,s=0,r=0,a=10)=>new ii(n,e,t,a).toNonIndexed().translate(i,s,r),Ct=(n,e)=>{const t=n.attributes.position.count,i=new Float32Array(t*3),s=new We(e);for(let r=0;r<t;r++)s.toArray(i,r*3);return n.setAttribute("color",new ot(i,3)),n.deleteAttribute("uv"),n},Os=(n,e)=>(n.setAttribute("aL",new ot(new Float32Array(n.attributes.position.count).fill(e),1)),n),Pi=n=>fv(n.map(e=>(e.attributes.aL||Os(e,-1),e))),_v=()=>{const n=[Ct(is(1.5,.44,.22),1316634),Ct(is(1.62,.56,.03,0,0,-.13),1777442)];return[-.54,-.18,.18,.54].forEach((e,t)=>{n.push(Os(Ct(new ul(.145,18).toNonIndexed().translate(e,0,.115),16777215),t));const i=new ii(.17,.17,.2,14,1,!0,-Math.PI/2,Math.PI).toNonIndexed().rotateX(Math.PI/2).translate(e,0,.2);n.push(Ct(i,1053204))}),Pi(n)},Mv=()=>{const n=[Ct(is(.34,.74,.2,0,2.75,0),1316634)];return n.push(Os(Ct(new ui(.25,.28).toNonIndexed().translate(0,2.92,.105),16777215),4),Os(Ct(new ui(.25,.28).toNonIndexed().translate(0,2.58,.105),16777215),5)),n.push(Ct(Rn(.05,.06,3.2,0,1.6,-.14),9278617)),Pi(n)},Sv=()=>Pi([Ct(Rn(.11,.16,6.6,0,3.3,0,14),9278617),Ct(Rn(.24,.26,.3,0,.15,0,14),7305084),Ct(is(.42,.75,.3,0,1.45,.02),7041912)]),yv=()=>Pi([Ct(Rn(.055,.095,1).rotateZ(-Math.PI/2).translate(.5,0,0),9278617)]),bv=()=>Pi([Ct(Rn(.07,.12,8.6,0,4.3,0,12),8357772),Ct(Rn(.19,.21,.4,0,.2,0,12),7041912),Ct(Rn(.045,.06,2.3).rotateZ(Math.PI/2-.12).translate(1.1,8.72,0),8357772),Ct(is(.85,.1,.3,2.25,8.86,0),5594466),Os(Ct(is(.7,.03,.24,2.25,8.8,0),16777215),6)]),Ev=()=>Pi([Ct(Rn(.035,.035,2.9,0,1.45,0,8),10133925)]),Tv=()=>Pi([Ct(Rn(.14,.19,7,0,3.5,0,14),9278617),Ct(Rn(.28,.3,.35,0,.17,0,14),7305084)]),wv=n=>Pn(new nn({vertexColors:!0,roughness:.5,metalness:.35,side:zt}),{vh:"attribute float aL;attribute vec2 aP;varying float vL;varying vec2 vP;varying vec3 vO;",vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;vL=aL;vP=aP;vO=position;",fh:"varying float vL;varying vec2 vP;varying vec3 vO;vec3 gE=vec3(0.);",color:`{int L=int(floor(vL+.5));if(vL>-.5){float g=floor(vP.x+.5),t=mod(uTime+vP.y,120.);float ph=mod(t-g*60.+120.,120.);
  // 한 방향 60초: 직진 초록 38초, 좌회전 화살표 14초, 노랑 3초, 나머지 빨강
  bool gr=ph<38.,ar=ph>=38.&&ph<52.,ye=ph>=52.&&ph<55.,re=!(gr||ye);vec3 off=vec3(.05),c=off;
  if(L==0)c=re?vec3(1.,.06,.03):off*vec3(1.6,.4,.4);else if(L==1)c=ye?vec3(1.,.62,.05):off*vec3(1.6,1.2,.4);
  else if(L==2){vec2 q=vec2(-(vO.x-.18),vO.y);float m=max(step(abs(q.y),.022)*step(abs(q.x),.09),step(abs(q.x-.05)+abs(q.y)*1.,.055));c=ar&&m>.5?vec3(.05,1.,.45):off*.7;}
  else if(L==3)c=gr?vec3(.05,1.,.5):off*vec3(.4,1.4,.8);
  else if(L==4||L==5){float o=mod(ph+60.,120.);bool w=o<30.;bool bl=o>16.&&fract(uTime)>.5;vec2 q=vec2(vO.x,vO.y-(L==4?2.92:2.58));float m=max(step(length(q-vec2(0.,.085)),.03),max(step(abs(q.x),.035)*step(abs(q.y-.0),.055),step(abs(abs(q.x)-(L==5?.028+max(0.,-q.y)*.3:.02)),.014)*step(abs(q.y+.07),.05)));c=m>.5&&(L==4?!w:w&&!bl)?(L==4?vec3(1.,.08,.04):vec3(.05,1.,.45)):vec3(.02);}
  else c=mix(vec3(.75),vec3(1.,.86,.62),uNight);
  diffuseColor.rgb=c;gE=L==6?c*uNight*4.:c*step(.3,max(c.r,max(c.g,c.b)))*mix(1.1,2.2,uNight);}}`,emi:"totalEmissiveRadiance+=gE*(1.-uGhost*.6);"},n),Av=512,Lv=256,$n=8,Jr=16;function Rv(){const n=document.createElement("canvas");n.width=Av*$n/2,n.height=Lv*Jr/2;const e=n.getContext("2d"),t=new Nu(n);t.colorSpace=en,t.anisotropy=8;const i=n.width/$n,s=n.height/Jr;return{c:n,x:e,t,w:i,h:s}}const Cv='"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif',Ar=(n,e,t,i,s=700)=>{do{if(n.font=`${s} ${i}px ${Cv}`,n.measureText(e).width<=t)break;i-=1}while(i>8);return i},za=(n,e,t,i,s,r)=>{n.beginPath(),n.roundRect(e,t,i,s,r)},Lr=n=>n.replace(/-?beon-gil/,"beon-gil"),ch={dir(n,e,t,i){n.fillStyle="#0b5a34",i.mot||(n.fillStyle="#0a4a9c"),za(n,0,0,e,t,8),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,za(n,5,5,e-10,t-10,6),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";const s=e/2,r=i.l,a=i.a,o=i.r;n.lineWidth=9,n.lineCap="butt",n.beginPath(),n.moveTo(s,t-10),n.lineTo(s,a?t*.52:t*.66),n.stroke();const l=(u,p,h)=>{n.save(),n.translate(u,p),n.rotate(h),n.beginPath(),n.moveTo(0,-13),n.lineTo(11,5),n.lineTo(-11,5),n.fill(),n.restore()};a&&l(s,t*.5,0),r&&(n.beginPath(),n.moveTo(s+4,t*.7),n.lineTo(s-20,t*.7),n.stroke(),l(s-24,t*.7,-Math.PI/2)),o&&(n.beginPath(),n.moveTo(s-4,t*.7),n.lineTo(s+20,t*.7),n.stroke(),l(s+24,t*.7,Math.PI/2));const c=(u,p,h,x)=>{Ar(n,u.ko,x,23),n.fillText(u.ko,p,h),Ar(n,Lr(u.en),x,12,500),n.fillText(Lr(u.en),p,h+20)};a&&c(a,s,t*.2,e*.6),r&&c(r,(s-38)/2+4,t*.66,s-50),o&&c(o,e-(s-38)/2-4,t*.66,s-50)},name(n,e,t,i){n.fillStyle="#0a4a9c";const s=t*.18,r=t*.64;n.beginPath(),n.moveTo(4,s),n.lineTo(e-28,s),n.lineTo(e-4,s+r/2),n.lineTo(e-28,s+r),n.lineTo(4,s+r),n.closePath(),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",Ar(n,i.ko,e-60,40),n.fillText(i.ko,e/2-10,t*.43),Ar(n,Lr(i.en),e-60,15,500),n.fillText(Lr(i.en),e/2-10,t*.68)},spd(n,e,t,i){n.beginPath(),n.arc(e/2,t/2,t*.48,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(e/2,t/2,t*.42,0,7),n.lineWidth=t*.11,n.strokeStyle="#d3121b",n.stroke(),n.fillStyle="#111",n.textAlign="center",n.textBaseline="middle",n.font=`800 ${i.v>99?t*.4:t*.5}px Arial,sans-serif`,n.fillText(i.v,e/2,t*.53)},walk(n,e,t){const i=e/2;n.fillStyle="#0a4a9c",n.beginPath(),n.moveTo(i,2),n.lineTo(i+t*.48,t*.42),n.lineTo(i+t*.48,t-3),n.lineTo(i-t*.48,t-3),n.lineTo(i-t*.48,t*.42),n.closePath(),n.fill(),n.fillStyle="#fff",n.beginPath(),n.moveTo(i,t*.16),n.lineTo(i+t*.36,t*.86),n.lineTo(i-t*.36,t*.86),n.fill(),n.strokeStyle="#111",n.fillStyle="#111",n.beginPath(),n.arc(i+1,t*.36,t*.045,0,7),n.fill(),n.lineWidth=t*.055,n.lineCap="round",n.beginPath(),n.moveTo(i,t*.43),n.lineTo(i-2,t*.6),n.lineTo(i-t*.09,t*.78),n.moveTo(i-2,t*.6),n.lineTo(i+t*.08,t*.78),n.moveTo(i-t*.1,t*.55),n.lineTo(i,t*.45),n.lineTo(i+t*.1,t*.54),n.stroke()},child(n,e,t,i){n.fillStyle="#f4c414",za(n,e/2-t*.48,2,t*.96,t-4,8),n.fill(),ch.spd(n,e,t,i)}};function Pv(n,e,t){const i=new tn,s=new tn,r=new tn;i.add(s,r);const a=gv(),o=new Map,l=R=>R===65535?null:{ko:e.names[R],en:e.en[R]||""},c=Rv(),u=wv("stm"),p={head:[_v(),1600],ped:[Mv(),1600],pole:[Sv(),800],arm:[yv(),1e3],lamp:[bv(),1600],sp:[Ev(),1200],gant:[Tv(),200]},h={};for(const R in p){const[b,z]=p[R],I=new Ir(b,u,z);b.setAttribute("aP",new Cs(new Float32Array(z*2),2)),I.count=0,I.frustumCulled=!1,I.castShadow=!0,I.receiveShadow=!0,h[R]=I,r.add(I)}const x=$n*Jr,g=new ui(1,1),y=Pn(new nn({map:c.t,alphaTest:.5,roughness:.45}),{vh:"attribute vec4 aUV;varying vec2 vQ;",vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;vQ=aUV.xy+uv*aUV.zw;",fh:"varying vec2 vQ;",color:"",emi:"totalEmissiveRadiance+=diffuseColor.rgb*(.05+uNight*.55)*(1.-uGhost*.6);"},"sgn"),f=y.onBeforeCompile;y.onBeforeCompile=R=>{f(R),R.fragmentShader=R.fragmentShader.replace("#include <map_fragment>","diffuseColor*=texture2D(map,vQ);")};const m=new Ir(g,y,2400);g.setAttribute("aUV",new Cs(new Float32Array(2400*4),4)),m.count=0,m.frustumCulled=!1,m.castShadow=!1,r.add(m);const _=new Ir(new ui(1,1).rotateY(Math.PI),Pn(new nn({color:8160393,roughness:.6,metalness:.3}),{vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;"},"sgb"),2400);_.count=0,_.frustumCulled=!1,r.add(_);const C=new nt,S=new nt,P=new Y;let A=new Map;const d=(R,b)=>{const I={},F=[];for(const B in h)I[B]=0;let k=0,V=0;A=new Map,c.x.clearRect(0,0,c.c.width,c.c.height);const K=(B,G,q,se,ae,xe=0,J=0,de=1,pe=1,me=1)=>{const re=h[B];if(I[B]>=re.instanceMatrix.count)return;const he=I[B]++;C.makeRotationY(ae).scale(P.set(de,pe,me)).setPosition(G,se,-q),re.setMatrixAt(he,C),re.geometry.attributes.aP.setXY(he,xe,J)},D=(B,G,q,se,ae,xe,J,de,pe=1)=>{if(k>=2400)return;const me=B+JSON.stringify(G);let re=A.get(me);if(re===void 0){if(A.size>=x)return;re=A.size,A.set(me,re);const qe=re%$n*c.w,ge=Math.floor(re/$n)*c.h;c.x.save(),c.x.translate(qe+2,ge+2),ch[B](c.x,c.w-4,c.h-4,G),c.x.restore()}const he=B==="spd"||B==="walk"||B==="child",Ue=re%$n,le=Math.floor(re/$n),Re=1/$n,Le=1/Jr,Ce=he?.5:1;g.attributes.aUV.setXYZW(k,Ue*Re+Re*(1-Ce)/2+4e-4,1-(le+1)*Le+6e-4,Re*Ce-8e-4,Le-.0012),C.makeRotationY(xe).scale(P.set(J,de,1)).setPosition(q,ae,-se),m.setMatrixAt(k++,C),pe&&!he?(S.makeTranslation(-Math.sin(xe)*.03,0,-Math.cos(xe)*.03).multiply(C),_.setMatrixAt(V++,S)):pe&&(S.makeRotationY(xe).scale(P.set(J*.62,de*.62,1)).setPosition(q-Math.sin(xe)*.02,ae,-se-Math.cos(xe)*.02),_.setMatrixAt(V++,S))};for(let B=Math.floor((R-650)/$t)-1;B<=(R+650)/$t+1;B++)for(let G=Math.floor((b-650)/$t)-1;G<=(b+650)/$t+1;G++)for(const q of n.tiles.get(B+"_"+G)||[]){let se=1e9;for(let ae=0;ae<q.n;ae+=2)se=Math.min(se,Math.hypot(q.p[ae*2]-R,q.p[ae*2+1]-b));se<650&&F.push([se,q])}F.sort((B,G)=>B[0]-G[0]);for(const[,B]of F){const G=Math.max(B.cw,2.6),q=B.nl,se=B.sw>1.9||B.mot;for(const ae of[0,1]){const xe=B.f[ae],J=ae?1:-1,de=le=>ae?B.len-le:le;if(B.len<16)continue;const pe=(le,Re)=>{const Le=wr(B,de(le),Re*J);return Le.dx*=J,Le.dy*=J,Le.z=t.at(Le.x,Le.y)+jr,Le},me=le=>Math.atan2(-le.dx,le.dy),re=B.g[ae]&1,he=(B.g[ae]>>1)*2,Ue=G+Math.min(.9,Math.max(B.sw*.4,.35));if(xe&2){const le=pe(.6,Ue),Re=me(le),Le=Math.min(Math.max(G-.6,3),q>5?11:7.5);K("pole",le.x,le.y,le.z,Re),K("arm",le.x,le.y,le.z+6.2,Re+Math.PI,0,0,Le,1,1);const Ce=q>5?[Le-.7,Le*.52]:[Le-.7];for(const qe of Ce){const ge=le.x-le.dy*qe,ft=le.y+le.dx*qe;K("head",ge,ft,le.z+5.82,Re,re,he)}D("name",l(B.rn),le.x-le.dy*.95,le.y+le.dx*.95,le.z+4.5,Re,1.7,.85);for(const qe of[1,-1]){const ge=pe(3,qe*Ue),ft=ge.dy*-qe,Je=-ge.dx*-qe;K("ped",ge.x,ge.y,ge.z,Math.atan2(ft,-Je),re,he)}}else if(xe&1)for(const le of[1])for(const Re of[5.6]){const Le=pe(Re,le*Ue),Ce=me(Le);K("sp",Le.x,Le.y,Le.z,Ce),D("walk",{},Le.x-Math.sin(Ce)*-.06,Le.y-Math.cos(Ce)*.06,Le.z+2.6,Ce,.72,.72)}if(xe&2&&q>3&&B.len>110){const le=pe(Math.min(75,B.len*.6),Ue),Re=me(le),Le=Math.min(G*.62,7),Ce=ae*3,qe={l:l(B.nb[Ce]),a:l(B.nb[Ce+1]),r:l(B.nb[Ce+2]),mot:0};if(qe.l||qe.a||qe.r){K("gant",le.x,le.y,le.z,Re),K("arm",le.x,le.y,le.z+6.7,Re+Math.PI,0,0,Le,1.3,1.3),K("arm",le.x,le.y,le.z+5.7,Re+Math.PI,0,0,Le,1.1,1.1);const ge=Le-1.9,ft=le.x-le.dy*ge,Je=le.y+le.dx*ge;D("dir",qe,ft+Math.sin(Re)*.14,Je-Math.cos(Re)*.14,le.z+6.2,Re,3.9,1.95)}}if(B.len>70){const le=pe(B.len*.5+10,Ue),Re=me(le),Le=B.mot?80:q>3?50:30;K("sp",le.x,le.y,le.z,Re),D("spd",{v:Le},le.x+Math.sin(Re)*.06,le.y-Math.cos(Re)*.06,le.z+2.6,Re,.66,.66)}}if(se){const ae=B.mot?40:34;for(const xe of[1,-1])for(let J=ae*.5+(xe<0?ae*.5:0);J<B.len-3;J+=ae){if(J<9)continue;const de=wr(B,J,xe*(G+(B.mot?.6:.55)));K("lamp",de.x,de.y,t.at(de.x,de.y)+jr,Math.atan2(-de.dx*xe,de.dy*xe)+Math.PI)}}}for(const B in h)h[B].count=I[B],h[B].instanceMatrix.needsUpdate=!0,h[B].geometry.attributes.aP.needsUpdate=!0;m.count=k,_.count=V,m.instanceMatrix.needsUpdate=_.instanceMatrix.needsUpdate=!0,g.attributes.aUV.needsUpdate=!0,c.t.needsUpdate=!0,i.userData.n={...I,sign:k,slots:A.size}};let M=[1e9,1e9];return i.userData.update=(R,b,z)=>{let I=!1;if(r.visible=z<1700,s.visible=z<7e3,z<7e3){const F=Math.min(2600,900+z*.9),k=Math.floor(R/$t),V=Math.floor(b/$t),K=Math.ceil(F/$t);let D=[];for(let B=k-K;B<=k+K;B++)for(let G=V-K;G<=V+K;G++){const q=B+"_"+G;if(!o.has(q)&&n.tiles.has(q)){const se=Math.hypot((B+.5)*$t-R,(G+.5)*$t-b);se<F+$t*.7&&D.push([se,q])}}D.sort((B,G)=>B[0]-G[0]);for(const[,B]of D.slice(0,3)){const G=new mt(xv(n.tiles.get(B),t),a),q=n.junc.get(B);if(G.receiveShadow=!0,q){const se=new mt(vv(q,t),a);se.receiveShadow=!0,G.add(se)}s.add(G),o.set(B,G),I=!0}if(o.size>90)for(const[B,G]of o){const[q,se]=B.split("_").map(Number);Math.hypot((q+.5)*$t-R,(se+.5)*$t-b)>4800&&(s.remove(G),G.traverse(ae=>ae.geometry.dispose()),o.delete(B))}}return r.visible&&Math.hypot(R-M[0],b-M[1])>120&&(M=[R,b],d(R,b),I=!0),I},i.userData.cross=(R,b)=>{let z=null,I=1e9;for(const F of n.E)for(const k of[0,1]){if(!(F.f[k]&2)||F.nl<4||F.len<60)continue;const V=wr(F,k?F.len:0,0),K=Math.hypot(V.x-R,V.y-b)-Math.min(F.nl,8)*60;if(K<I){I=K;const D=wr(F,k?F.len-14:14,(k?1:-1)*F.cw*.3),B=k?1:-1;z={x:D.x,y:D.y,az:Math.atan2(-D.dx*B,D.dy*B),name:e.names[F.rn]}}}return z},i}const Dv={a:"에이",b:"비",c:"씨",d:"디",e:"이",f:"에프",g:"지",h:"에이치",i:"아이",j:"제이",k:"케이",l:"엘",m:"엠",n:"엔",o:"오",p:"피",q:"큐",r:"알",s:"에스",t:"티",u:"유",v:"브이",w:"더블유",x:"엑스",y:"와이",z:"제트"},tu={영:0,공:0,일:1,이:2,삼:3,사:4,오:5,육:6,륙:6,칠:7,팔:8,구:9},nu={십:10,백:100,천:1e3},Ho=n=>/[십백천]/.test(n)?[...n].reduce((e,t)=>t in nu?[e[0]+(e[1]||1)*nu[t],0]:[e[0],tu[t]],[0,0]).reduce((e,t)=>e+t):+[...n].map(e=>tu[e]).join(""),Qi="[영공일이삼사오육륙칠팔구십백천]+",iu=n=>n.replace(new RegExp(Qi,"g"),e=>Ho(e)),zr=n=>n.toLowerCase().replace(/\(주\)|㈜|주식회사|\(유\)|유한회사|재단법인|사단법인/g,"").replace(/[^0-9a-z가-힣]/g,"").replace(/[a-z]/g,e=>Dv[e]).replace(/씨/g,"시").replace(/광역시|특별자치시|특별시/g,"시").replace(/청사$/,"청").replace(/여자고등학교/g,"여고").replace(/여자중학교/g,"여중").replace(/초등학교/g,"초").replace(/고등학교/g,"고").replace(/중학교/g,"중").replace(/대학교/g,"대").replace(/제(?=\d+(동|단지|차|호))/g,""),Nv=[["카이스트","한국과학기술원"],["지스트","광주과학기술원"],["엘에이치","한국토지주택공사"],["코레일","한국철도공사"],["정부청사","정부대전청사"],["정부종합청사","정부대전청사"],["정부청사","정부세종청사"],["정부종합청사","정부세종청사"]].map(n=>n.map(zr)),su=n=>[...n].flatMap(e=>{const t=e.charCodeAt(0)-44032;return t<0||t>11171?[e]:[t/588|0,100+(t%588/28|0),...t%28?[200+t%28]:[]]}),Uv=(n,e,t)=>{if(Math.abs(n.length-e.length)>t)return 99;let i=e.map((s,r)=>r+1);i.unshift(0);for(let s=1;s<=n.length;s++){const r=[s];let a=s;for(let o=1;o<=e.length;o++)r[o]=Math.min(i[o]+1,r[o-1]+1,i[o-1]+(n[s-1]===e[o-1]?0:1)),r[o]<a&&(a=r[o]);if(a>t)return 99;i=r}return i[e.length]};function Iv(n,e){const t=[],i=new Map,s=new Map,r=new RegExp("^"+e+"(시(?!청))?");for(const x of n)for(const g in x){const[y,f]=g.split("_").map(Number);x[g].forEach((m,_)=>{const C=m[2].split(" "),S=C.pop(),P=C.pop()||"",A=C.pop()||"",d={a:m,x:y,y:f,n:_,no:S,do:P,gu:A};t.push(d);let M=i.get(P);if(M||i.set(P,M=[]),M.push(d),m[0]){const R=zr(m[0]),b=zr(m[1]),z=R+(b&&!R.endsWith(b)?b:"");d.c=R;let I=s.get(R);I||s.set(R,I={c:R,s:R.replace(r,""),e:[],full:new Map}),I.e.push(d),(z!==R||b)&&I.full.set(z,(I.full.get(z)||[]).concat(d))}})}const a=[...i.keys()].filter(x=>x.length>1).sort((x,g)=>g.length-x.length),o=[...s.values()],l=(x,g)=>g.a[5]-x.a[5]||g.a[8]-x.a[8],c=x=>{let g=x.replace(/\s+/g,"").replace(new RegExp(`(로)(${Qi})가`),(C,S,P)=>S+Ho(P)+"가"),y="",f;a.some(C=>g.startsWith(C))||(g=g.replace(new RegExp(`^${e}(특별자치시|특별시|광역시|시)?(?=.*[동가로리])`),"")),(f=g.match(/^([가-힣]{1,2}구|[가-힣]{2,3}[읍면])(?=.)/))&&t.some(C=>C.gu===f[1])&&(y=f[1],g=g.slice(f[0].length));let m=a.find(C=>g.startsWith(C)),_=m?g.slice(m.length):"";return!m&&(f=g.match(/^([가-힣]+?)제?(\d|[일이삼사오육칠팔구])동/))&&i.has(f[1]+"동")&&(m=f[1]+"동",_=g.slice(f[0].length)),m?{gu:y,d:m,rest:_,e:i.get(m).filter(C=>!y||C.gu===y)}:null},u=(x,g)=>{const y=new Map;for(const f of x){const m=f.gu+f.do+(f.c||f.no);let _=y.get(m);_||y.set(m,_=[]),_.push(f)}return[...y.values()].map(f=>f.sort(l)).sort((f,m)=>(f[0].a[5]<8)-(m[0].a[5]<8)||(g?Math.hypot(f[0].x+.5-g[0]/1e3,f[0].y+.5-g[1]/1e3)-Math.hypot(m[0].x+.5-g[0]/1e3,m[0].y+.5-g[1]/1e3):l(f[0],m[0])))},p=(x,g,y,f)=>{const m=zr(x),_=m.replace(r,"")||m;if(m.length<2)return null;const C=R=>y?R.filter(b=>b.gu===y.gu&&b.do===y.do):R,S=[m];for(const[R,b]of Nv)(m===R||_===R)&&S.push(b);new RegExp(`(${Qi})(동|단지|차)`).test(m)&&S.push(m.replace(new RegExp(`(${Qi})(?=동|단지|차)`,"g"),R=>Ho(R))),S.push(...S.map(R=>R.replace(/아파트/,"")).filter(R=>R.length>1&&!S.includes(R)));const P=[];for(const R of o){let b=0,z=R.e;for(const I of S){const F=I===m?0:.1;let k=0,V=R.e;if(R.c===I||R.s===I||R.c===_||R.s.replace(/아파트$/,"")===I)k=6;else if(/역$/.test(I)&&R.c===I+"사")k=5.8;else if(R.full.has(I))k=6,V=R.full.get(I);else{const K=/\d(동|호)$/.test(I)&&[...R.full.keys()].find(D=>D.replace(/아파트/,"")===I.replace(/아파트/,"")||D.endsWith(I)&&I.length>5);K?(k=5.5,V=R.full.get(K)):R.c.startsWith(I)||R.s.startsWith(I)?k=4:R.c.endsWith(I)?k=4.2:I.length>2&&R.c.includes(I)&&(k=2)}k&&k-F>b&&(b=k-F,z=V)}b&&(z=C(z),z.length&&P.push([b,R,z]))}if(!P.length&&f&&m.length>3){const R=su(m),b=Math.max(1,Math.floor(R.length*.16));let z=b+1;for(const I of o)for(const[F,k]of[[I.c,I.e],[I.s,I.e],.../\d(동|호)$/.test(m)?I.full:[]]){if(Math.abs(F.length-m.length)>1||(F.match(/\d+/g)||[]).join()!==(m.match(/\d+/g)||[]).join())continue;const V=Uv(R,su(F),b);if(V<z&&(z=V,P.length=0),V===z&&V<=b){const K=C(k);K.length&&P.push([1.5,I,K])}}}if(!P.length)return null;const A=Math.max(...P.map(R=>R[0])),d=[];let M=0;return A>=5&&(M=d.push(...u(P.filter(R=>R[0]===A).flatMap(R=>R[2]),g))),P.filter(R=>A<5||R[0]<A).sort((R,b)=>b[0]-R[0]||R[1].c.length-b[1].c.length||l(R[2][0],b[2][0])).forEach(R=>d.push(...u(R[2],g))),{kind:"name",score:A,groups:d,len:m.length,same:M}};return{find:(x,g,y)=>{const f=x.replace(/(\d)\s+(?=\d)/g,"$1-").trim(),m=c(f);let _=null;if(m){const S=[...new Set(m.e.map(d=>d.gu))];let P=m.rest.replace(/(건물|주소|집)$/,"");if(!P||/^(주민센터|행정복지센터)?$/.test(P)&&!P){const d=S.map(M=>m.e.filter(R=>R.gu===M)).sort((M,R)=>R.length-M.length)[0];if(d){const M=z=>d.map(I=>I[z]).sort((I,F)=>I-F)[d.length>>1],R=M("x"),b=M("y");_={kind:"dong",score:6,gu:d[0].gu,do:m.d,x:R*1e3+500,y:b*1e3+500,groups:[]}}return _}const A=P.replace(/^번지/,"").match(new RegExp(`^(산)?(\\d+|${Qi})(?:번지)?(?:(?:-|다시|대시|에|의|하이픈|번지)?(\\d+|${Qi})(?:번지|호)?)?(?:번지|호)?$`));if(A){const d=(A[1]||"")+iu(A[2]),M=A[3]?iu(A[3]):"",R=d+(+M?"-"+M:"");let b=m.e.filter(I=>I.no===R),z=null;if(!b.length&&(b=m.e.filter(I=>I.no.split("-")[0]===d),b.length)){const I=k=>Math.abs((+k.no.split("-")[1]||0)-(+M||0)),F=Math.min(...b.map(I));b=b.filter(k=>I(k)===F),z=R}return{kind:"addr",score:b.length?6:0,want:(m.gu?m.gu+" ":"")+m.d+" "+R,other:z,groups:b.length?[b.sort((I,F)=>l(I,F)||!I.c-!F.c)]:[]}}for(const d of S){const M=p(P,g,{gu:d,do:m.d},y);M&&(!_||M.score>_.score)&&(_=M)}_&&(_.score=Math.min(_.score,_.score>=4?6:_.score))}const C=p(f,g,null,y);return C&&(!_||C.score>=_.score)?C:_},size:t.length}}const ru=52.917,Fv=(n,e)=>[(n-124)*.78801*ru,(43.1-e)*ru],Ov="M98.1 353.0L98.3 350.7L96.9 350.9L96.4 344.9L97.4 343.7L95.6 345.1L94.7 337.9L91.2 340.3L89.8 338.5L91.9 338.2L91.7 336.6L90.1 335.8L89.5 338.2L88.6 338.1L90.2 332.3L91.2 334.1L91.4 332.8L93.1 332.7L91.5 332.2L91.4 328.7L93.2 327.6L93.1 329.4L94.8 329.3L95.1 324.6L96.4 324.4L97.1 329.0L95.6 333.7L97.8 333.4L96.9 330.8L97.5 330.1L98.6 331.2L100.0 330.2L99.0 329.2L100.6 328.0L100.4 326.2L97.9 325.3L98.9 324.1L97.2 323.6L98.0 322.6L102.1 322.4L101.6 324.8L103.5 326.1L103.5 330.8L104.9 325.3L107.5 328.0L103.8 323.0L104.6 322.2L106.0 323.8L107.1 323.9L104.6 322.1L104.2 319.7L109.6 322.9L109.9 327.1L111.1 323.2L115.1 323.5L116.7 325.1L116.3 328.1L117.3 327.0L118.2 327.5L118.7 335.5L119.3 331.8L120.5 331.9L119.1 329.6L124.6 327.0L124.7 324.4L126.7 323.4L124.4 324.0L123.8 326.6L121.4 326.7L117.6 322.7L121.1 321.6L120.4 317.9L119.3 320.8L114.7 320.2L115.1 316.4L119.3 314.6L119.5 313.6L118.0 314.6L116.7 313.3L112.7 316.4L111.9 315.9L112.4 314.4L111.1 314.4L111.2 312.8L113.2 311.5L111.6 311.4L110.7 309.4L111.4 308.7L115.4 309.2L116.0 310.9L117.5 308.1L119.5 308.5L112.1 305.3L113.1 302.7L111.2 302.4L110.1 303.8L108.9 302.8L109.9 300.9L108.2 299.7L108.0 297.8L110.0 296.3L108.3 296.0L105.4 282.8L106.2 281.8L108.6 282.7L110.5 282.1L111.2 287.1L114.4 288.8L111.6 286.5L112.4 278.9L108.1 282.0L99.2 276.0L90.1 279.1L90.1 284.1L88.0 283.8L86.9 280.6L85.9 280.4L85.6 277.1L83.9 277.7L81.8 274.7L82.9 279.4L80.0 278.3L75.1 272.6L74.9 270.4L66.6 268.4L66.7 270.1L69.9 270.8L70.3 272.0L71.8 272.3L71.1 273.6L72.7 273.9L70.3 275.4L68.2 274.2L67.9 278.5L68.7 279.3L67.3 280.2L67.7 282.5L66.4 282.6L65.5 281.3L63.7 282.1L63.3 281.3L61.6 284.2L57.8 285.1L56.2 287.2L55.4 286.4L56.7 282.4L59.8 281.8L57.3 281.6L57.9 280.5L59.8 279.2L63.4 279.3L63.5 278.5L61.4 277.5L62.8 275.7L59.7 274.6L59.7 275.4L58.1 275.6L60.4 277.1L60.4 278.3L56.5 277.2L57.5 278.3L54.5 280.2L51.5 279.3L54.4 276.3L52.4 273.7L49.0 277.1L42.2 275.1L42.0 273.5L40.7 273.8L41.3 272.2L44.3 270.8L48.5 271.6L49.2 270.9L46.3 269.9L46.0 267.9L50.1 267.1L51.9 268.6L52.6 265.9L47.5 264.9L42.2 266.8L37.1 263.2L36.1 264.4L33.1 264.9L27.7 263.4L34.2 259.8L35.6 257.7L36.8 257.5L38.4 259.6L40.9 257.9L38.1 258.0L36.3 256.4L36.5 251.6L39.4 245.9L40.6 245.2L40.8 246.0L42.2 243.4L40.9 238.5L43.3 238.4L44.2 239.6L46.0 238.3L47.0 238.9L46.8 234.5L48.3 236.2L49.1 234.2L50.2 235.1L52.9 234.2L54.2 234.9L56.0 233.3L60.1 233.4L61.0 232.2L63.5 235.1L64.9 233.8L66.2 235.7L68.8 236.3L63.6 231.9L61.5 231.5L60.2 229.0L59.3 231.4L57.8 232.1L56.6 231.2L55.9 232.1L54.4 231.2L54.7 232.6L53.3 232.9L51.7 231.4L52.2 228.5L51.3 228.0L50.9 230.8L49.6 231.0L47.2 227.4L48.7 220.1L53.6 212.5L53.5 208.8L55.8 207.9L56.0 205.5L58.6 205.3L58.0 203.9L59.8 200.7L58.4 197.6L60.6 196.8L56.6 196.1L57.3 193.9L56.0 194.2L55.9 192.6L60.2 186.3L53.7 189.6L50.4 186.8L50.8 185.9L48.6 185.9L48.9 187.3L46.6 187.2L45.6 185.3L43.2 185.0L39.9 182.1L39.1 183.0L37.5 182.1L36.6 179.9L32.1 177.9L31.2 175.9L31.1 183.0L26.0 185.5L25.3 183.7L26.8 180.3L24.2 178.7L23.4 174.1L17.4 173.6L16.4 171.3L15.0 171.0L13.3 168.7L15.2 167.0L16.8 162.4L20.2 162.8L16.2 161.6L15.2 158.8L23.7 150.5L29.7 147.5L30.7 144.3L33.3 143.0L37.2 138.2L39.0 139.7L43.3 139.5L42.6 135.6L52.4 131.3L53.9 129.5L58.8 130.4L61.5 125.8L64.4 125.5L65.4 122.3L67.2 123.6L69.9 123.2L68.4 121.1L73.4 117.0L76.0 117.8L78.5 116.3L80.7 117.4L83.6 116.3L82.5 115.6L85.2 113.9L89.0 108.1L88.5 107.0L94.2 103.4L101.7 92.5L103.0 91.5L104.4 91.6L104.0 92.7L105.0 92.3L104.1 88.1L107.5 80.7L106.9 78.6L109.1 75.7L111.7 75.4L113.4 74.0L111.7 72.0L113.8 71.9L116.2 74.0L122.1 68.5L122.9 70.4L127.0 72.3L128.4 75.0L127.3 75.4L127.6 77.0L132.7 80.0L130.2 81.8L130.8 83.2L132.6 83.5L133.7 82.0L136.9 82.8L136.8 84.4L137.9 84.8L147.8 85.0L148.4 86.7L151.7 88.2L152.6 87.3L160.5 88.1L162.7 86.2L165.8 87.1L166.9 86.0L167.6 89.1L169.0 88.6L169.6 90.3L171.2 89.8L172.8 91.0L179.3 80.3L177.1 76.4L173.3 73.6L170.5 66.8L168.7 65.5L167.4 60.1L168.1 58.4L177.6 56.3L187.7 58.2L190.6 57.8L192.2 56.4L196.3 56.4L196.9 55.5L205.9 56.1L206.8 53.4L209.5 52.6L211.1 49.9L213.4 50.1L217.2 46.4L215.9 44.7L217.8 42.4L216.4 41.3L218.2 41.0L218.2 38.3L221.0 37.5L221.5 35.7L222.9 35.9L222.6 34.5L224.6 35.4L226.6 34.7L230.8 38.4L232.9 36.3L233.1 34.3L237.8 34.6L240.1 26.0L239.2 24.9L241.1 22.3L239.9 21.1L240.1 18.6L243.9 7.2L245.8 6.6L245.1 5.3L247.5 4.6L250.0 7.1L255.3 6.1L254.7 9.4L260.4 10.4L261.2 20.6L263.8 23.6L268.1 26.3L269.1 28.9L269.6 26.3L271.9 26.3L274.3 34.5L277.3 36.9L277.9 41.1L279.6 42.7L275.1 44.5L274.9 42.6L271.4 40.6L269.9 40.6L269.2 41.9L267.3 41.2L266.4 42.9L267.1 45.6L265.6 44.9L265.7 46.1L263.1 48.7L262.5 45.9L258.8 49.2L258.7 52.9L257.3 54.4L253.4 54.2L251.8 58.6L250.5 57.8L248.8 63.7L246.1 63.4L244.1 70.8L242.4 70.2L241.0 71.1L239.9 74.4L237.4 76.9L235.8 82.1L236.2 86.4L242.2 91.2L238.3 104.6L239.1 112.2L240.6 114.0L238.6 120.0L232.3 119.8L231.6 121.4L223.2 124.7L221.2 128.6L219.7 126.7L218.2 126.9L215.8 134.1L211.8 139.2L207.6 139.9L202.8 144.6L193.5 147.6L192.7 149.6L194.8 151.2L194.6 153.6L193.0 154.7L191.4 154.4L185.1 158.7L182.1 159.1L180.6 162.7L177.8 160.2L176.5 161.1L176.7 162.6L173.3 163.4L167.2 161.9L164.4 165.6L163.0 165.1L161.7 169.9L154.2 172.3L152.8 174.5L151.1 173.3L146.1 179.6L146.6 182.4L148.2 183.1L149.3 185.5L146.9 190.0L148.7 200.4L147.8 201.2L146.7 200.4L147.6 197.3L145.6 194.2L141.0 197.1L144.7 197.5L144.9 198.5L142.8 199.7L141.6 199.0L140.7 204.2L141.6 206.1L144.0 208.0L145.6 206.5L147.4 209.0L150.5 208.7L152.8 210.3L156.9 210.6L162.3 218.9L163.3 218.7L167.5 224.3L170.7 225.1L175.6 231.1L178.6 229.7L181.4 232.9L182.2 236.7L193.7 262.9L205.4 280.2L211.3 286.7L211.7 290.2L213.2 291.1L215.3 296.9L222.4 307.7L224.5 315.8L226.7 319.5L225.9 321.8L228.4 337.0L226.3 343.1L227.1 354.2L224.8 358.6L224.7 365.0L226.6 370.6L224.5 373.4L227.3 375.9L231.7 371.2L233.2 374.8L231.0 379.0L229.4 389.1L227.2 395.0L228.1 396.9L227.6 401.6L225.7 403.8L225.1 401.6L224.1 400.7L225.0 403.5L223.6 404.8L223.7 410.0L219.8 412.1L219.4 415.7L216.6 420.6L213.7 420.9L213.8 423.4L212.8 423.9L211.1 422.5L209.6 425.6L208.6 425.1L208.6 426.4L206.6 426.1L206.8 421.7L205.1 424.5L204.4 424.5L204.4 422.4L203.6 424.6L199.8 424.5L199.5 423.2L198.5 424.7L197.1 423.3L195.9 423.7L195.8 421.3L195.2 422.7L193.4 420.9L192.4 421.2L191.9 417.5L191.0 419.1L194.1 425.5L191.9 425.8L191.2 424.3L188.2 423.3L182.9 426.7L182.6 427.9L187.1 425.7L187.7 427.5L186.9 429.4L184.5 429.5L185.3 430.4L185.0 434.3L186.1 433.5L186.7 434.4L185.1 437.2L182.7 437.3L182.6 436.2L183.8 436.1L180.8 435.5L180.8 431.7L179.5 433.7L176.2 432.2L175.4 434.7L172.5 434.6L171.5 432.8L169.3 432.7L169.5 424.8L167.1 427.0L167.7 428.9L164.9 429.9L163.8 427.9L162.2 431.6L156.6 431.1L155.2 429.5L154.8 431.9L151.9 434.2L150.4 431.9L149.4 432.2L149.3 434.0L152.1 438.2L154.2 436.7L157.5 436.6L156.2 443.3L152.5 443.1L151.4 444.8L151.9 449.0L148.4 446.6L149.3 442.0L147.3 438.8L146.7 434.6L145.3 437.3L140.7 438.0L143.0 439.6L140.2 441.2L141.7 441.4L142.2 444.3L144.6 446.4L146.3 450.3L144.0 451.4L141.5 449.9L139.8 450.7L140.1 452.0L142.6 451.9L143.6 453.0L140.8 456.1L139.0 456.5L139.5 458.1L138.2 458.2L134.4 452.8L132.6 454.6L130.2 453.0L133.3 447.9L134.1 447.8L133.5 450.9L135.9 449.6L135.0 446.0L136.4 444.0L138.2 446.8L139.8 444.6L138.9 442.6L137.2 443.6L135.5 441.3L133.4 445.2L130.9 445.4L125.7 449.3L124.9 453.1L122.7 455.4L122.7 457.6L121.1 457.5L120.9 459.7L118.5 458.4L119.4 460.9L117.9 460.8L115.8 463.0L114.6 461.0L117.7 458.1L116.7 456.6L116.8 451.5L115.9 450.7L115.5 453.9L114.2 454.4L115.4 456.2L113.3 457.7L113.8 458.8L112.3 458.7L109.9 460.8L108.7 465.8L105.1 466.2L105.3 463.6L103.2 463.1L104.8 459.6L103.1 458.7L102.7 456.5L103.7 454.5L105.7 454.2L104.7 453.3L105.7 451.9L99.7 453.5L97.8 450.9L96.8 451.6L95.4 449.8L96.6 448.9L94.5 447.7L94.8 444.3L95.4 441.7L96.8 441.8L98.4 444.6L99.0 449.1L102.3 450.4L100.6 447.2L99.3 448.0L99.1 443.7L102.2 444.0L102.4 445.9L105.6 448.3L104.9 446.9L105.6 446.8L107.4 447.8L108.6 448.3L108.6 448.3L104.4 443.7L98.4 441.8L102.6 440.1L105.5 441.7L106.0 439.3L109.6 439.6L110.7 438.5L107.3 438.2L107.1 434.0L104.9 440.3L103.5 440.0L103.7 438.7L98.9 439.9L100.8 434.4L99.9 431.2L101.3 429.8L99.1 430.4L98.6 432.7L96.5 432.1L95.8 430.0L97.7 429.8L98.5 426.7L96.2 424.2L96.1 425.9L95.3 425.9L93.9 422.1L95.4 421.0L96.6 422.2L97.7 420.1L97.9 423.3L100.6 425.2L101.0 427.2L102.1 423.4L98.7 419.6L98.4 416.2L96.1 416.2L98.5 415.2L100.4 408.9L102.3 410.2L100.6 407.7L103.8 400.7L110.2 398.1L112.1 400.0L110.7 397.3L104.8 398.3L102.6 396.9L102.7 394.7L108.2 390.7L110.9 386.5L114.0 386.5L116.0 388.1L116.2 386.8L112.5 384.1L113.3 382.8L116.7 382.8L118.1 381.4L117.2 380.6L114.0 381.9L108.9 381.8L108.6 379.4L105.2 379.1L105.0 377.1L114.4 376.1L119.5 372.7L112.3 376.0L107.9 368.9L105.4 367.8L103.8 368.9L104.0 367.1L108.2 366.3L105.6 364.2L107.4 360.1L104.7 358.7L107.5 357.0L104.1 355.2L104.1 353.5L108.3 350.8L106.7 350.8L105.3 352.5L103.9 352.1L103.3 349.3L104.6 347.7L102.9 347.3L102.3 344.2L104.9 342.6L103.5 341.4L104.3 340.2L103.0 339.4L103.9 337.4L103.3 336.5L101.9 337.8L101.1 343.8L98.5 342.5L98.3 336.6L96.3 338.9L97.8 343.5L99.1 344.3L98.7 345.7L100.5 349.5L99.7 349.8L101.5 354.2L98.5 354.1L98.7 352.6ZM122.8 509.0L122.7 511.8L118.6 518.3L116.0 518.5L108.8 522.0L97.4 522.0L94.6 524.2L90.4 520.3L90.7 516.3L94.5 511.2L103.6 506.7L116.4 504.4L121.0 506.8L122.2 509.5ZM198.0 434.5L197.1 437.3L197.9 439.9L195.5 439.0L194.4 441.4L195.8 442.7L191.1 444.4L192.1 443.2L191.7 441.4L190.2 441.6L189.9 440.1L191.4 439.4L191.8 437.4L188.9 438.9L186.9 435.5L190.7 433.2L193.5 434.2L192.1 431.0L195.4 429.3L196.1 426.6L197.2 427.6L197.6 432.0L196.9 434.9ZM99.5 455.2L97.9 460.1L96.5 459.4L92.1 462.8L89.3 463.0L89.7 461.1L88.8 460.5L88.6 461.5L87.6 460.4L88.1 458.3L92.7 453.5L94.5 453.8L93.7 451.0L96.9 453.1L98.0 452.4ZM169.8 438.2L169.2 444.8L165.7 444.7L164.2 441.2L162.3 444.0L160.8 442.9L159.5 435.5L162.8 431.6L164.5 433.2L163.0 435.6L163.5 437.2L165.3 438.6ZM104.5 291.4L100.4 291.2L98.7 289.5L100.6 288.2L98.5 284.3L98.8 280.6L100.3 279.1L105.1 282.1L106.2 289.4ZM104.8 294.3L107.8 297.0L101.9 300.7L98.6 299.5L98.1 298.2L100.9 296.3L103.2 296.2ZM85.9 437.0L88.4 434.9L89.7 435.0L89.5 437.6L88.2 439.3L89.7 438.5L90.6 439.5L90.7 444.5L87.6 443.4L86.1 440.7L88.2 440.6ZM115.7 466.1L112.1 465.8L112.2 464.7L110.1 463.8L111.1 460.2L113.7 461.2ZM134.3 455.6L135.5 456.9L134.6 458.9L132.1 459.7L129.9 458.5L130.1 456.3ZM158.4 443.6L159.4 448.9L157.8 451.1L155.6 448.5L156.9 446.2L156.8 443.7ZM287.9 293.7L288.8 295.8L287.7 298.4L284.6 298.0L284.0 295.0ZM31.1 271.3L30.4 272.9L28.4 272.5L29.6 273.4L28.6 274.4L25.4 272.9L26.0 270.7L29.3 270.3ZM38.8 184.8L38.1 185.7L39.1 188.0L34.0 191.0L35.6 189.1L35.0 188.1L36.6 184.4ZM108.0 472.3L109.1 473.7L107.7 473.4L105.8 475.0L104.4 474.3L105.5 471.9L107.5 472.4L106.2 471.5L106.8 468.9L109.0 469.9ZM85.7 425.5L86.1 423.0L88.7 420.8L90.4 420.9L88.9 422.3L89.5 424.3L88.1 426.1ZM170.4 437.2L165.5 436.9L165.3 435.2L166.8 433.0L167.7 432.9L167.5 435.4L168.7 434.1ZM97.4 280.2L96.8 282.7L92.5 282.7L93.7 279.7ZM99.3 286.7L98.9 288.2L97.9 288.2L95.0 285.9L96.3 283.2ZM98.5 436.0L97.7 438.2L96.1 436.5L92.8 436.4L95.7 434.5L95.8 432.8L97.9 434.0L96.9 435.5ZM109.2 309.2L109.1 310.7L105.8 312.5L106.6 310.1L105.8 307.7L107.4 307.4ZM83.8 441.3L81.3 441.6L80.0 443.8L78.7 442.6L80.2 440.0L83.4 439.5ZM94.3 427.7L90.3 424.9L90.2 423.0L93.4 423.3L92.7 424.4L94.2 425.5ZM184.7 437.5L185.3 439.6L184.4 441.4L180.5 437.9ZM83.7 444.4L82.5 447.0L80.1 446.2L79.8 445.0L82.1 442.9ZM85.4 452.5L84.0 449.5L84.6 447.7L85.7 451.5L86.6 450.8L85.9 448.5L87.9 450.1L86.8 453.0L84.8 453.5ZM85.8 432.3L87.3 433.2L86.9 435.6L82.7 436.1ZM122.1 471.7L121.1 473.7L118.8 473.2L119.5 470.3L121.0 470.3ZM126.9 463.9L124.6 462.6L126.1 461.1L129.3 463.7L126.8 465.2ZM120.1 465.1L116.2 464.8L114.9 463.6L120.4 463.0ZM35.2 240.3L37.7 243.9L34.3 242.5L33.3 243.2L32.9 241.5ZM145.9 456.5L147.6 458.6L145.7 459.9L143.9 456.6ZM155.9 455.2L154.4 453.3L156.3 452.2L158.3 455.6ZM55.8 281.9L54.2 284.4L51.0 286.1L52.1 283.9ZM103.7 307.8L104.4 309.1L103.1 310.6L101.4 310.3L101.7 308.2ZM87.1 311.1L87.7 308.4L90.1 310.5L89.0 311.8ZM179.2 447.5L178.8 448.8L176.5 449.4L176.4 446.9ZM28.2 188.7L26.9 188.2L24.7 188.4L26.3 186.8L28.9 186.6ZM60.8 444.8L59.0 448.3L58.2 448.3L58.8 444.8ZM111.4 471.4L110.6 475.6L109.8 474.1L110.2 470.9ZM202.0 428.6L201.1 429.1L200.3 425.4L201.8 425.3ZM87.1 466.7L84.5 466.5L84.3 464.9L87.2 465.1ZM30.3 278.0L29.9 280.1L28.5 280.7L28.2 279.0ZM177.6 437.9L176.8 439.6L175.2 438.4L176.3 436.9ZM137.7 478.3L138.6 481.5L137.2 480.8L136.7 478.3ZM46.7 479.0L45.2 477.4L46.0 476.2L47.7 478.8ZM88.6 426.2L90.8 425.6L91.2 427.2L90.5 427.6ZM327.1 310.1a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z",tt=n=>document.querySelector(n),Ze=(n,e=0)=>Number(n).toLocaleString("ko-KR",{maximumFractionDigits:e,minimumFractionDigits:e}),Qt=n=>String(n).replace(/[&<>"]/g,e=>"&#"+e.charCodeAt(0)+";"),au="linear-gradient(90deg,#29459e,#1a8fdb,#33dbcc,#fade59,#ff6b2e)",ou=[["유량",["0","50","600","3,000 m³/h"]],["수압",["0","20","40","60","80 m"]],["유속",["0","0.3","0.6","0.9","1.2 m/s"]],["관경",["80","160","320","640","1,280 mm"]],["급수구역",null]],Qn={...Bt.zones};function Bv(n){var ie;const{M:e,N:t,E:i,G:s,st:r,P:a}=n,o=e.buildings.stats,l=tt("#left"),c=tt("#right"),u=[];let p=null,h=-1;Object.assign(Qn,t.zone_names||{});for(const v of t.zones)Qn[v]??(Qn[v]=v);const x=!!t.mains_virtual;tt("#truth").textContent=(e.fixture?"시험용 가짜 자료입니다. 실제 도시가 아닙니다. ":"")+(e.base.flat?"땅 높이는 아직 넣지 않아 평평합니다. ":"")+(x?"공급관, ":"")+"배수관과 유량은 가상 모의입니다. 실제 관망도가 아닙니다.";const g=v=>v.gu===v.dong?v.gu:v.gu+" "+v.dong,y=v=>v.ext?"에서 들어오는 물 (가상 자리)":v.cap?` ${Ze(v.cap)} m³/일`:"",f=v=>{const w=U=>Math.round(255*(.55+.45*Math.cos(6.283*(v*.618034+U))));return`rgb(${w(0)},${w(.33)},${w(.67)})`},m=v=>v.map(([w,U,E])=>`<label class="row"><span>${U}</span><input type="checkbox" role="switch" data-k="${w}" ${E?"checked":""}></label>`).join(""),_=["수도관","표시","찾기","자료"];l.innerHTML=`<div class="tabs" role="tablist">${_.map((v,w)=>`<button role="tab" id="tab${w}" aria-controls="pane${w}" data-tab="${w}" aria-selected="${!w}">${v}</button>`).join("")}</div>
 <section id="pane0" role="tabpanel" aria-labelledby="tab0"><h3>수도관 색</h3><div class="seg" id="mode">${ou.map((v,w)=>`<button data-m="${w}" aria-pressed="${!w}">${v[0]}</button>`).join("")}</div><div id="leg"></div>
 <h3>땅속 보기</h3><label class="sl"><span>수도관 비침</span><input id="xr" type="range" min="0" max="1" step=".05" value="1"></label><label class="sl"><span>도시 흐리게</span><input id="gh" type="range" min="0" max="1" step=".05" value=".1"></label><button id="cut" class="wide" aria-pressed="false">화면 가운데 땅 파서 보기</button></section>
 <section id="pane1" role="tabpanel" aria-labelledby="tab1" hidden><h3>상수도</h3>${m([["trans",x?"배수지 공급관 (가상)":"송수관 (공식 노선)",1],["distr","배수관 (가상)",1],["bd","생활권·소블록 경계",1],["lab","이름표",1]])}<h3>도시</h3>${m([["bld","건물",1],["roads","도로",1],["str","차선·신호등·표지판",1],["tree","나무 (추정)",1],["sat","위성사진 입히기",0]])}<h3>빛</h3>${m([["sun","시각에 맞춘 햇빛",0],["q","고품질 그늘",1]])}</section>
 <section id="pane2" role="tabpanel" aria-labelledby="tab2" hidden><h3>건물 찾기</h3><input id="find" type="search" aria-label="건물 찾기" placeholder="건물 이름이나 지번 주소"><div id="hits"></div></section>
 <section id="pane3" role="tabpanel" aria-labelledby="tab3" hidden><h3>출처</h3><button id="src" class="wide">출처와 정확도</button><h3>실제 지도와 비교</h3><button id="gsat" class="wide">같은 위치 위성사진 열기 (구글)</button></section>`;const C=v=>{l.querySelectorAll("[data-tab]").forEach((w,U)=>w.setAttribute("aria-selected",U===v)),l.querySelectorAll("section").forEach((w,U)=>w.hidden=U!==v)},S=document.body.classList,P=matchMedia("(max-width:760px)"),A=tt("#menu"),d=tt("#set"),M=(v,w)=>{v&&S.contains("clean")&&(S.remove("clean"),ve()),S.toggle("menu",v),w>=0&&C(w),v&&P.matches&&(c.hidden=!0),b()},R=v=>{S.toggle("clean",v),v?(S.remove("menu"),c.hidden||Be.clear()):ve(),b()},b=()=>{const v=S.contains("menu"),w=S.contains("clean");A.setAttribute("aria-expanded",!w),A.querySelector("span").textContent=w?"메뉴":"숨기기",A.title=w?"메뉴 보이기 (H)":"지도만 보기 (H)",d.setAttribute("aria-expanded",v),d.setAttribute("aria-pressed",v),d.title=v?"설정 접기 (Esc)":"색, 표시, 찾기 설정 열기"};A.onclick=()=>S.contains("clean")?M(!0):R(!0),d.onclick=()=>M(!S.contains("menu")),tt("#legend").onclick=()=>M(!0,0),b(),addEventListener("keydown",v=>{v.ctrlKey||v.metaKey||v.altKey||v.repeat||/^(search|text)$/.test(v.target.type||"")||(v.key.toLowerCase()==="h"?R(!S.contains("clean")):v.key==="Escape"&&(z.classList.contains("open")?k(!1):S.contains("menu")?(M(!1),d.focus()):c.hidden?R(!0):Be.clear()))});const z=tt("#kr"),I=336,F=530,k=v=>{z.classList.toggle("open",v),z.querySelector("#krt").setAttribute("aria-expanded",v)};{const v=Object.entries(Hn).map(([w,U])=>{const[E,O]=Fv(U.map[0],U.map[1]),H=U.map[2]==="R",Z=E+(H?18:-18),ne=O+U.map[3];return{k:w,c:U,x:E,y:O,r:H,lx:Z,ly:ne}});z.innerHTML=`<svg viewBox="0 0 ${I} ${F}" aria-hidden="true"><path class="ld" d="${Ov}"/>${v.map(w=>`<path class="ln" d="M${w.x} ${w.y}L${w.lx} ${w.ly}"/>`).join("")}${v.map(w=>`<circle class="${w.k===bi?"on":""}" cx="${w.x}" cy="${w.y}" r="${w.k===bi?9:5}"/>`).join("")}</svg><button id="krt" aria-expanded="false" aria-label="한반도 지도 펼치기" title="도시 고르기"></button>${v.map(w=>`<button class="kc ${w.r?"":"l"}" data-c="${w.k}" ${w.k===bi?'aria-current="true"':""} style="left:${w.lx/I*100}%;top:${w.ly/F*100}%">${w.c.name}</button>`).join("")}`}z.onpointerenter=v=>{v.pointerType==="mouse"&&k(!0)},z.onpointerleave=v=>{v.pointerType==="mouse"&&k(!1)},z.onclick=v=>{const w=v.target.closest(".kc");if(!w){v.target.id==="krt"&&(v.detail===0||v.pointerType!=="mouse")&&k(!z.classList.contains("open"));return}k(!1),w.dataset.c===bi?(R(!1),tt("#views [data-v=all]").click()):No(w.dataset.c,!0)},addEventListener("pointerdown",v=>{z.contains(v.target)||k(!1)});const V=()=>{const v=ou[r.mode];tt("#leg").innerHTML=v[1]?`<div class="leg" style="background:${au}"></div><div class="tick">${v[1].map(w=>`<span>${w}</span>`).join("")}</div>`:`<div class="cat">${t.zones.map((w,U)=>`<span><i style="background:${f(U)}"></i>${Qn[w]||w}</span>`).join("")}</div>`,tt("#legend").innerHTML=`<b>${v[0]}</b>`+(v[1]?`<span><i style="background:${au}"></i><u>${v[1].map(w=>`<s>${w}</s>`).join("")}</u></span>`:"<em>색마다 다른 배수지</em>")};V(),l.onclick=v=>{const w=v.target.closest("button");if(w){if(w.dataset.tab&&C(+w.dataset.tab),w.dataset.m&&(r.mode=+w.dataset.m,n.PU.uMode.value=r.mode,l.querySelectorAll("#mode button").forEach(U=>U.setAttribute("aria-pressed",U===w)),V()),w.id==="cut"){const U=!r.cut;n.cam.position.distanceTo(n.ctl.target),U?(n.setCut(!0),n.go(r.cutC[0],r.cutC[1],52,.8,.5,1600)):n.setCut(!1),w.setAttribute("aria-pressed",U),w.textContent=U?"다시 덮기 (관 굵기 3배로 표시 중)":"화면 가운데 땅 파서 보기"}if(w.id==="src"&&ye(),w.id==="gsat"){const U=n.view(),[E,O]=Jx(e.geo,U.x,U.y),H=Math.round(Math.max(8,Math.min(20,Math.log2(156543*Math.cos(O/57.3)/(.768*U.d/innerHeight)))));window.open(`https://www.google.com/maps/@?api=1&map_action=map&center=${O.toFixed(6)},${E.toFixed(6)}&zoom=${H}&basemap=satellite`,"_blank","noopener")}if(w.dataset.go){const[U,E,O]=w.dataset.go.split(",").map(Number);n.go(U,E,320,.95,.5),O>=0&&Be.building(O)}}},l.oninput=v=>{const w=v.target;w.id==="xr"&&(r.xray=+w.value),w.id==="gh"&&(r.ghost=+w.value);const U=w.dataset.k;if(U){const E=w.checked;U==="bd"?r.bd=E:n.grp[U]&&(n.grp[U].visible=E),U==="tree"&&(r.tree=E),U==="sat"&&lt(E),U==="trans"&&(r.trans=E),U==="distr"&&(r.distr=E),U==="lab"&&(tt("#labels").hidden=!E,tt("#labels").style.display=E?"":"none"),U==="sun"&&(r.sunLink=E,n.light()),U==="q"&&(r.q=E),r.dirty=!0}};let K=null,D=null;const B=()=>tt("#hits"),G=()=>D??(D=(async()=>{const v=[...new Set(e.buildings.tiles.map(U=>Math.floor(U.x/5)+"_"+Math.floor(U.y/5)))],w=await Promise.all(v.map(de));return K=new Map,n.B.where.forEach((U,E)=>K.set(U.join(),E)),Iv(w,Bt.name)})().catch(v=>{throw D=null,v})),q=({a:v,x:w,y:U,n:E})=>`<button class="hit" data-go="${pe(w,U,E)},${K.get([w,U,E].join())}">${Qt(v[0]||v[2])} ${Qt(v[1])}<br><span class="note">${Qt(v[2])}, ${Ze(v[5],1)} m</span></button>`,se=async(v,w)=>{K||(B().innerHTML='<p class="note">건물 목록을 불러오는 중</p>');const U=await G(),E=n.view();return B().innerHTML="",U.find(v,[E.x,E.y],w)},ae=(v,w=0)=>{if(v.kind==="dong"){Be.clear(),n.go(v.x,v.y,1900,.8,.3);return}const U=v.groups[w][0];B().innerHTML=q(U),B().querySelector("button").click()},xe=async v=>{if(!v.trim()){B().innerHTML="";return}const w=await se(v,!0);if((w==null?void 0:w.kind)==="dong")return ae(w);const U=w?(w.groups.length>7?w.groups.map(E=>E[0]):w.groups.flat()).slice(0,8):[];B().innerHTML=U.map(q).join("")||'<p class="note">찾은 건물이 없습니다.</p>'};tt("#find").onchange=v=>xe(v.target.value);const J={},de=v=>J[v]??(J[v]=eh(hn+"attr/"+v+".bgz")),pe=(v,w,U)=>{var H,Z;const E=n.B.where.findIndex(ne=>ne[0]===v&&ne[1]===w&&ne[2]===U),O=(Z=(H=n.B).center)==null?void 0:Z.call(H,E);return O?O.join(","):`${v*1e3+500},${w*1e3+500}`},me=v=>{c.innerHTML=v;{let w=null;for(const U of[...c.childNodes]){if(U.nodeType!==1){U.remove();continue}if(U.id==="kp"||U.className==="kp"){w=null;continue}(!w||U.tagName==="H3"&&w.childElementCount)&&(w=document.createElement("div"),w.className="cd",U.before(w)),w.append(U)}c.firstElementChild.insertAdjacentHTML("afterbegin",'<button class="x" aria-label="닫기">×</button>')}c.hidden=!1,P.matches&&(S.remove("menu"),b()),c.scrollTop=0,c.querySelector(".x").onclick=Be.clear},re=v=>"<dl>"+v.filter(w=>w&&w[1]!=="").map(([w,U])=>`<dt>${w}</dt><dd>${U}</dd>`).join("")+"</dl>";let he=[];const Ue=["#2fa8d6","#d9822b","#9a6bff"],le=310,Re=112,Le=34,Ce=v=>Le+Math.min(v,23)/23*(le-Le-8),qe=(v,w)=>{const E=v.flatMap(te=>te.v),O=Math.max(...E),H=w==="m"?Math.max(0,Math.floor((Math.min(...E)-2)/5)*5):Math.min(0,...E),Z=te=>8+(1-(te-H)/(O-H||1))*(Re-20-8),ne=te=>te.v.map((He,Se)=>Ce(Se).toFixed(1)+","+Z(He).toFixed(1)).join(" "),ce=he.push({ss:v,unit:w})-1,_e=v.filter(te=>!te.d).length===1;return`<div class="ro" data-ro="${ce}"></div><svg class="ch" data-ch="${ce}" viewBox="0 0 ${le} ${Re}" role="img" aria-label="${w==="m"?"시간별 수압":"시간별 유입 유량"}">${[H,(H+O)/2,O].map(te=>`<line x1="${Le}" x2="${le-8}" y1="${Z(te)}" y2="${Z(te)}" stroke="#ffffff1c"/><text x="${Le-5}" y="${Z(te)+4}" text-anchor="end">${Ze(te,O<20&&te!==H?1:0)}</text>`).join("")}${[0,6,12,18,23].map(te=>`<text x="${Ce(te)}" y="${Re-3}" text-anchor="${te===23?"end":"middle"}">${te}시</text>`).join("")}${_e?`<polygon fill="${v[0].c}" opacity=".14" points="${Ce(0)},${Z(H)} ${ne(v[0])} ${Ce(23)},${Z(H)}"/>`:""}<line class="now" x1="${Ce(r.h)}" x2="${Ce(r.h)}" y1="4" y2="${Re-20}" stroke="#fff9"/>${[...v].reverse().map(te=>`<polyline fill="none" stroke="${te.c}" stroke-width="2" stroke-linejoin="round" ${te.d?'stroke-dasharray="4 3" opacity=".75"':""} points="${ne(te)}"/>`).join("")}</svg>`},ge=(v,w)=>{const U=Math.floor(w)%24,E=w-Math.floor(w);return v[U]*(1-E)+v[(U+1)%24]*E},ft=(v,w)=>{const U=c.querySelector(`[data-ro="${v}"]`),E=he[v];!U||!E||(U.innerHTML=`<time>${String(Math.floor(w)%24).padStart(2,"0")}:${String(Math.floor(w%1*60)).padStart(2,"0")}</time>`+E.ss.filter(O=>!O.d).map(O=>{const H=E.ss.find(Z=>Z.d&&Z.n===O.n);return`<span><i style="background:${O.c}"></i>${O.n} <b>${Ze(ge(O.v,w),1)}</b>${H?` <small>정상 ${Ze(ge(H.v,w),1)}</small>`:""}</span>`}).join(""))},Je=(v,w)=>{const U=v.querySelector(".now");U.setAttribute("x1",Ce(w)),U.setAttribute("x2",Ce(w))};let Fe=null;c.onpointermove=v=>{var O,H;const w=(H=(O=v.target).closest)==null?void 0:H.call(O,"svg.ch");if(Fe&&Fe!==w&&(Je(Fe,r.h),ft(+Fe.dataset.ch,r.h),Fe=null),!w)return;Fe=w;const U=w.getBoundingClientRect(),E=Math.max(0,Math.min(23,Math.round(((v.clientX-U.left)/U.width*le-Le)/(le-Le-8)*23)));Je(w,E),ft(+w.dataset.ch,E)},c.onpointerleave=()=>{Fe&&(Je(Fe,r.h),ft(+Fe.dataset.ch,r.h),Fe=null)};const Mt=()=>{const v=tt("#kp");v&&At&&(v.innerHTML=At()),c.querySelectorAll("svg.ch").forEach(w=>{w!==Fe&&(Je(w,r.h),ft(+w.dataset.ch,r.h))})};let At=null;const St=v=>{const w=Math.min(...v),U=Math.max(...v)-w||1,E=H=>(Math.min(H,23)/23*96+2).toFixed(1),O=H=>(20-(H-w)/U*16).toFixed(1);return`<svg class="sp" viewBox="0 0 100 24" aria-hidden="true"><polyline points="${v.map((H,Z)=>E(Z)+","+O(H)).join(" ")}"/><circle cx="${E(r.h)}" cy="${O(ge(v,Math.min(r.h,23)))}" r="2.6"/></svg>`},bt=v=>'<div class="kp">'+v.map(([w,U,E,O,H,Z])=>`<div${H?' class="w"':""}><span>${w}</span><b>${U}<small>${E}</small></b>${O?`<em>${O}</em>`:""}${Z?St(Z):""}</div>`).join("")+"</div>",X=v=>{const w=Math.floor(r.h)%24,U=r.h-Math.floor(r.h);return v[w]*(1-U)+v[(w+1)%24]*U},Lt=v=>{var He;h=v,p={k:"b",i:v};const w=t.blocks[v],U=((He=r.scen)==null?void 0:He.i)===v?r.scen.k:"base";n.PU.uBlk.value=v,n.PU.uDim.value=.8;const E=w.sensors.filter(Se=>Se.t==="flow"),O=w.sensors.filter(Se=>Se.t!=="flow"),H=Ue;he=[];const Z=Se=>E[0].base.map((fe,Ie)=>E.reduce((xt,rn)=>xt+rn[Se][Ie],0)),ne=U!=="base",ce=Se=>Z(Se).reduce((fe,Ie)=>fe+Ie,0),_e=ne&&ce("base")>w.demand*1.2,te=(Se,fe)=>{const Ie=Se-fe;return ne&&!_e?Math.abs(Ie)<.05?"정상과 같음":`정상보다 ${Ie<0?"−":"+"}${Ze(Math.abs(Ie),1)}`:""};At=()=>{const Se=X(Z(U)),fe=O.map(xt=>X(xt[U])),Ie=fe.indexOf(Math.min(...fe));return bt([["지금 유입 유량",Ze(Se,1),"m³/h",te(Se,X(Z("base"))),ne,Z(U)],["가장 낮은 수압 ("+O[Ie].id.split("-")[1]+")",fe[Ie]<0?"0 미만":Ze(fe[Ie],1),fe[Ie]<0?"":"m",fe[Ie]<0?"물을 보내지 못하는 상태":te(fe[Ie],X(O[Ie].base)),ne,fe[Ie]<0?0:O[Ie][U]]])+(_e?'<p class="note">이 소블록은 정상 계산의 유입량이 수요보다 많아(다른 곳으로 지나가는 물 포함) 정상과 직접 비교하지 않습니다.</p>':"")},me(`<h2>소블록 ${w.id} <span class="tag v">임의 경계</span></h2><p class="note">${g(w)} 생활권. 실제 소블록 경계를 받으면 바꿉니다.</p><div id="kp">${At()}</div>${re([["가상 관로",Ze(w.km,1)+" km"],["가상 수요",Ze(w.demand)+" m³/일"],["공급 배수지",Qn[w.zone]],["경계 밸브",w.valves.length+"개 닫힘"]])}
  <h3>상황 재생</h3><div class="seg" id="sc"><button data-s="base" aria-pressed="${U==="base"}">정상</button><button data-s="leak" aria-pressed="${U==="leak"}">누수</button><button data-s="rev" aria-pressed="${U==="rev"}">유향 반전</button></div><p class="note">${U==="leak"?`가상 누수 평균 ${Ze(w.leak.q.reduce((Se,fe)=>Se+fe,0)/24,1)} m³/h를 넣은 결과입니다. 점선은 정상일 때입니다.`:U==="rev"?`상시 유입 밸브를 닫고 예비 유입(F2)을 열었습니다. 오전 8시 기준 관 ${w.common}개 중 ${w.reversed}개에서 물 방향이 바뀝니다.`:"유량계 2대와 압력계 3대를 둔 가상 배치입니다."}</p>
  <h3>블록 유입 유량 (m³/h)</h3>${qe([{n:"유입",v:Z(U),c:H[0]},...U!=="base"?[{n:"유입",v:Z("base"),c:"#a9a5bd",d:1}]:[]],"q")}<h3>수압 (m)</h3>${qe([...O.map((Se,fe)=>({n:Se.id.split("-")[1],v:Se[U],c:H[fe]})),...U!=="base"?O.map((Se,fe)=>({n:Se.id.split("-")[1],v:Se.base,c:H[fe],d:1})):[]],"m")}`),Mt(),tt("#sc").onclick=Se=>{const fe=Se.target.dataset.s;fe&&(n.scenario(v,fe),Lt(v))}},ht=v=>v>=i.n?"":Qn[t.zones[i.zone[v]]]||"",Be={clear(){c.hidden=!0,p=null,h=-1,n.U.sel.value.set(-1,-1),n.PU.uSel.value=-1,n.PU.uBlk.value=-1,n.PU.uDim.value=0,n.scenario(0,null),r.dirty=!0,ue()},pipe(v){n.PU.uSel.value=v,n.U.sel.value.set(-1,-1),p={k:"p",e:v};const w=a.val(v,r.h);if(v>=i.n){const O=t.mains[v-i.n];me(`<h2>${x?"배수지 공급관":"송수관"} ${x?'<span class="tag v">가상</span>':'<span class="tag o">공식 노선</span>'}</h2>${bt([["유량 (가상)",Ze(O.q),"m³/h"],["관경 (가상)",Ze(O.dn),"mm"]])}${re([["출발",t.plants.find(H=>H.id===O.plant).name],["가는 곳",O.to.map(H=>Qn[H]).join(", ")||"계통 연결관"],["길이",Ze(O.km,1)+" km"]])}<p class="note">${x?"노선은 "+(t.plants.find(H=>H.id===O.plant).ext?"시 경계의 가상 자리":"정수장")+"에서 배수지까지 큰길을 따라 만든 가상 노선입니다.":"노선은 상수도사업본부 급수구역도에서 옮겼습니다."} 관경과 유량은 계산값입니다.</p>`);return}const U=a.day(v),E=Math.abs(w.q)/3600/(Math.PI/4*(i.dn[v]/1e3)**2);me(`<h2>${Qt(t.names[i.name[v]]||"이름 없는 도로")} 아래 배수관 <span class="tag v">가상</span></h2>${bt([["유량",Ze(Math.abs(w.q),1),"m³/h",0,0,U.q],["수압",Ze(w.p,1),"m",0,0,U.p],["유속",Ze(E,2),"m/s"],["관경",Ze(i.dn[v]),"mm"]])}${re([["길이",Ze(i.len[v])+" m"],["공급 배수지",ht(v)],["상태",i.closed[v]?"경계 밸브 닫힘":"통수 중"]])}<p class="note">도로 위치는 실제 자료이고, 관은 도로를 따라 만든 가상 관입니다.</p>`)},async building(v){n.PU.uSel.value=-1,n.U.sel.value.set(v,0),p={k:"g",i:v};const[w,U,E]=n.B.where[v],O=(await de(Math.floor(w/5)+"_"+Math.floor(U/5)))[w+"_"+U][E];(p==null?void 0:p.i)===v&&me(`<h2>${Qt(O[0]||O[3]||"건물")} ${Qt(O[1])}</h2><p class="note">${Qt(O[2])}</p>${re([["높이",Ze(O[5],1)+" m"],["높이 근거",O[12]==2?"추정값":O[12]==3||O[12]==5?"층수를 추정해 환산":["건축물대장 높이","층수로 환산","정보 없음, 4 m로 표시"][O[11]]],["층수",(O[6]?`지상 ${O[6]}층`:"")+(O[7]?`, 지하 ${O[7]}층`:"")],["용도",Qt(O[3])],["구조",Qt(O[4])],["건축면적",O[8]?Ze(O[8])+" m²":""],["연면적",O[9]?Ze(O[9])+" m²":""],["사용승인",Qt(O[10])]])}<p class="note">${O[12]==2?"위성지도에서 외곽을 재어 넣은 추정 건물":O[12]==1||O[12]==3?"행정안전부 도로명주소 건물":"국토교통부 GIS건물통합정보"+(O[12]?", 층수는 도로명주소":"")}. 지붕 색은 연출입니다. <a href="https://map.naver.com/p/search/${encodeURIComponent(e.city.name+" "+O[2])}" target="_blank" rel="noopener">네이버 지도에서 이 주소 보기</a></p>`)},time(){const v=Math.floor(r.h)%24,w=Math.floor(r.h%1*60);tt("#clock").textContent=String(v).padStart(2,"0")+":"+String(w).padStart(2,"0"),tt("#hour").value=r.h,tt("#dem").textContent=`가상 수요 ${Ze(t.stats.demand_day/24*X(t.pattern))} m³/h`,(p==null?void 0:p.k)==="b"&&Mt(),(p==null?void 0:p.k)==="p"&&Math.abs((Be.lt||0)-r.h)>.2&&(Be.lt=r.h,Be.pipe(p.e))},sat(v){v&&(Me().checked=!0,lt(!0))},compass(v,w){const U=Math.atan2(v.position.x-w.target.x,v.position.z-w.target.z),E=U.toFixed(2);E!==Be.ca&&(Be.ca=E,ze.firstElementChild.style.transform=`rotate(${E}rad)`)},labels(v,w,U){if(tt("#labels").style.display==="none")return;const E=innerWidth,O=innerHeight;for(const H of u){let Z=H.on(w)&&Math.hypot(H.p[0]-v.position.x,H.p[1]+v.position.z)<Math.max(900,w*6);if(Z&&(U.set(H.p[0],s.at(H.p[0],H.p[1])+H.up,-H.p[1]).project(v),Z=U.z<1&&Math.abs(U.x)<1.05&&Math.abs(U.y)<1.05),Z!==H.vis&&(H.vis=Z,H.el.style.display=Z?"":"none"),Z){if(H.txt){const ne=H.txt();if(ne!==H.last){H.last=ne;const[ce,_e]=ne.split("|");H.el.innerHTML=`<small>${ce}</small><b>${_e}</b>`}}H.el.style.transform=`translate(${((U.x+1)*E/2).toFixed(1)}px,${((1-U.y)*O/2).toFixed(1)}px) translate(-50%,-100%)`}}}},Me=()=>l.querySelector("[data-k=sat]"),lt=v=>{if(v&&!n.sat.key)return Me().checked=!1,Oe();v&&n.sat.bad&&!n.sat.ok&&n.sat.setKey(n.sat.key),n.sat.on=v;for(const w of["str","tree"]){const U=l.querySelector(`[data-k=${w}]`);U.checked===v&&(U.checked=!v,U.dispatchEvent(new Event("input",{bubbles:!0})))}tt("#im").hidden=!v},Oe=v=>me(`<h2>위성사진 입히기</h2><p class="note">${v||"위성사진은 아직 준비 중입니다. 준비되면 이 단추만 켜면 바로 보입니다."}</p>`);n.sat.onstate=v=>{v==="bad"&&(Me().checked=!1,lt(!1),S.contains("clean")||Oe("지금은 브이월드에서 위성사진을 받지 못합니다. 잠시 뒤 다시 켜 주세요."))};const ze=tt("#comp");ze.onclick=()=>{const v=n.view();n.glide({...v,az:0,pol:.03})};const N=(v,w,U,E,O,H)=>{const Z=document.createElement("div");Z.className="lb "+w,Z.textContent=U,Z.style.display="none",tt("#labels").append(Z),u.push({p:v,el:Z,up:E,on:O,txt:H,vis:!1})},T=v=>{let w=0,U=0,E=0;for(let O=0;O<v.length-1;O++){const H=v[O][0]*v[O+1][1]-v[O+1][0]*v[O][1];w+=H,U+=(v[O][0]+v[O+1][0])*H,E+=(v[O][1]+v[O+1][1])*H}return[U/(3*w),E/(3*w)]};for(const v in e.base.gu)N(T(e.base.gu[v][0]),"gu",v,120,w=>w>7e3);for(const v of t.plants)N(v.p,"plant",v.name+y(v),60,w=>w>200);for(const v of t.boosters||[])N(v.p,"tank",v.name+(v.off?" (가동중지)":""),9,w=>w<4500);for(const v of t.tanks)N(v.p,"tank",`${v.name}${v.vol?` ${Ze(v.vol)} m³`:""}${v.off?` (${v.off})`:""}`,30,w=>w<13e3);t.blocks.forEach((v,w)=>{v.c=T(v.ring),N(v.c,"block",v.id,45,U=>U<9e3&&U>250);for(const U of v.sensors)N(U.p,"sen",U.id,6,E=>h===w&&E<4e3,()=>{var O;const E=((O=r.scen)==null?void 0:O.i)===w?r.scen.k:"base";return`${U.t==="flow"?"유량계":"압력계"} ${U.id.split("-")[1]}|${Ze(X(U[E]),1)} ${U.t==="flow"?"m³/h":"m"}`});N(v.leak.p,"leak","가상 누수 지점",22,()=>{var U;return((U=r.scen)==null?void 0:U.i)===w&&r.scen.k==="leak"},()=>`가상 누수 지점|${Ze(X(v.leak.q),1)} m³/h`)});for(const v of t.areas)N(T(v.ring[0]),"block",`${g(v)} 생활권 (${Bt.tag})`,150,w=>w>=9e3&&w<22e3);const j=tt("#views"),ue=()=>j.querySelectorAll("button").forEach(v=>v.setAttribute("aria-pressed",v.dataset.b!==void 0&&+v.dataset.b===h));j.innerHTML=`<select id="city" aria-label="도시 고르기">${Object.keys(Hn).map(v=>`<option value="${v}" ${v===bi?"selected":""}>${Hn[v].name}</option>`).join("")}</select><div class="g"><button data-v="map">지도처럼 보기</button><button data-v="cross">교차로 보기</button><button data-v="all">${Bt.name} 전체</button></div>`+t.areas.map((v,w)=>`<div class="g"><button data-v="${w}">${v.gu} 생활권</button>${t.blocks.map((U,E)=>U.area===v.id?`<button class="bk" data-b="${E}" aria-label="소블록 ${U.id}">${U.id}</button>`:"").join("")}</div>`).join("");const oe=()=>{const v=n.view(),w=n.grp.str.userData.cross(v.x,v.y);return w?(r.cut&&tt("#cut").click(),n.go(w.x,w.y,44,1.36,w.az),w.name):null},ve=()=>{if(S.contains("clean"))return;S.remove("tight","stack");const v=()=>tt("#top").offsetWidth+j.scrollWidth+44>innerWidth;v()&&(S.add("tight"),v()&&S.add("stack"))};{let v="";try{v=sessionStorage.getItem("ui"),sessionStorage.removeItem("ui")}catch{}v&&S.remove("clean"),b()}e.fixture&&(tt("#va").textContent="시험용 가짜 자료입니다"),ve(),addEventListener("resize",ve),(ie=document.fonts)==null||ie.addEventListener("loadingdone",ve),tt("#city").onchange=v=>No(v.target.value,!0),j.onclick=v=>{const w=v.target.closest("button");if(w){if(w.dataset.b!==void 0){const U=+w.dataset.b;n.scenario(0,null),Lt(U);const E=t.blocks[U].c;n.go(E[0],E[1],1050,.8,.35)}else if(w.dataset.v==="map"){ze.click();return}else if(w.dataset.v==="cross")Be.clear(),oe();else if(Be.clear(),w.dataset.v==="all")n.go(...$u(e.base),.86,.32);else{const U=t.areas[+w.dataset.v].id,E=t.blocks.filter(H=>H.area===U),O=E.reduce((H,Z)=>[H[0]+Z.c[0]/E.length,H[1]+Z.c[1]/E.length],[0,0]);n.go(O[0],O[1],2600,.82,.35)}ue()}};const ye=()=>me(`<h2>출처와 정확도</h2><p><span class="tag">실제 자료</span></p>${re([["건물",`${Ze(o.total)}동`],["자료에 적힌 높이",`${Ze(o.measured)}동`],["층수로 환산",`${Ze(o.floors)}동`],["높이 정보 없음",`${Ze(o.default)}동`],["도로 면적",Ze(e.surface.roads.area_km2,1)+" km²"],o.juso?["도로명주소 건물로 채움",`${Ze(o.juso)}동`]:0,["지형 격자","25 m"],["시 면적",Ze(e.base.area_km2,1)+" km²"]])}<p class="note">국토교통부 GIS건물통합정보(${Qt(o.date)}), 행정안전부 실폭도로·도로구간${o.juso?"·도로명주소 건물":""}, 국토지리정보원 등고선${e.surface.water.area_km2?"·실폭하천":""}. 모두 브이월드에서 받았습니다. 나무, 지붕 색, 건물 외벽 무늬는 연출입니다. 숲은 건물과 도로에서 떨어진 비탈을, 운동장은 학교 건물 사이의 빈 땅을 추정해 칠했습니다. ${o.juso?"건물통합정보에 없는 건물은 도로명주소 건물로 채웠고, 높이는 층수로 환산했습니다. ":""}${o.hand?`두 자료에 모두 없는 건물 ${o.hand}동은 브이월드 위성지도에서 재어 넣었습니다(추정). `:""}${o.demolished?`재개발로 헐린 것으로 보이는 옛 건물 ${Ze(o.demolished)}동은 뺐습니다. `:""}${o.floor_est?`층수가 없거나 잘못 적힌 건물 ${Ze(o.floor_est)}동은 층수를 추정했습니다. `:""}그 밖에 자료에 없는 건물은 빠져 있을 수 있습니다. 도로의 위치, 폭, 이름은 실제 자료이고, 차로 수, 차선, 횡단보도, 신호등, 표지판, 가로등, 제한속도의 자리와 값은 도로 폭과 교차로 모양에서 추정했습니다.${e.surface.water.area_km2?"":" 강과 하천은 자료를 아직 받지 못해 빠져 있습니다."}${e.surface.water.sea_km2?" 바다는 행정구역 밖의 해안을 대강 그려 해수면 높이로 평평하게 둔 것입니다.":""}${e.base.outside_estimated?" 시 경계 밖의 땅 높이는 등고선이 없어 추정한 값입니다.":""}</p><p><span class="tag o">${x?"공식 자료에서 옮김":"공식 도면에서 옮김"}</span></p><p class="note">${t.notes?Qt(t.notes.tanks+" "+(t.tanks_note||"")+" "+t.notes.mains):x?"정수장과 배수지의 이름, 용량, 주소는 상수도사업본부 공개 자료입니다. 위치는 주소로 찾은 뒤 공식 수위와 땅 높이가 맞는 곳으로 맞춘 추정값이라 실제와 차이가 있을 수 있습니다. "+Qt(t.tanks_note||"")+" 대전시 통계는 별도의 송수관이 없다고 적고 있어, 정수장에서 배수지까지 가는 길은 가상 공급관으로 그렸습니다.":"정수장, 배수지, 송수관 노선은 상수도사업본부 급수구역도의 그림에서 읽었습니다."}${t.georef.err_m!=null?` 경계선을 맞춘 오차는 중앙값 ${Ze(t.georef.err_m)} m입니다.`:""} 측량 좌표가 아닙니다.</p><p><span class="tag v">가상 모의</span></p>${re([["배수관 총연장",Ze(t.stats.km)+" km"],t.official.pipe_dist_m?["공식 배수관 통계",Ze(t.official.pipe_dist_m/1e3)+" km"]:0,["하루 수요",Ze(t.stats.demand_day)+" m³"],["유량 수지 오차",t.stats.mass_err_m3h.toExponential(0)+" m³/h"]])}<p class="note">배수관은 도로를 따라 만들었고 관경, 유량, 수압은 수리계산 결과입니다. ${t.notes?Qt(t.notes.sim):`하루 수요는 공식 급수인구와 1인당 급수량(${t.official.year||2025}년)을 곱했습니다.`} ${t.stats.devices?"산과 언덕이 있어 수압이 15 m보다 낮은 곳에는 가상 가압장, 65 m보다 높은 곳에는 가상 감압밸브를 두었습니다. ":""}${t.boosters&&!t.notes?`물 사용량은 동별 급수인구와 구별 사용량에, 관경은 구별 관경 연장에 맞췄습니다(2025년 말 대전시 통계). 가압장 ${t.boosters.length}곳은 통계의 주소로 놓았고, 그중 ${t.boosters.filter(v=>v.loc==="dong").length}곳은 번지가 없거나 찾지 못해 동 안의 대략 자리입니다. `:""}소블록 6개의 경계와 계측기 위치는 임의로 정했습니다. 물이 움직이는 속도는 보기 쉽게 과장했습니다.</p>`);tt("#play").onclick=()=>{r.play=!r.play,tt("#play").setAttribute("aria-pressed",r.play),tt("#play").setAttribute("aria-label",r.play?"멈춤":"재생")};{const v=t.pattern,w=Math.max(...v)*1.08,U=[...v,v[0]].map((E,O)=>`${O*10},${(30-E/w*30).toFixed(1)}`).join(" ");tt("#curve").innerHTML=`<polygon points="0,30 ${U} 240,30"/><polyline points="${U}" vector-effect="non-scaling-stroke"/>`}return tt("#hour").oninput=v=>{r.h=+v.target.value%24,Be.time(),r.sunLink&&n.light()},Be.time(),Be.cross=oe,Be.block=Lt,Be.place=se,Be.visit=ae,Be.load=G,Be.panel=me,Be.menu=M,Be.clean=R,Be}const zv={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12},lu="열두|열한|열|다섯|여섯|일곱|여덟|아홉|한|두|세|네|\\d{1,2}",cu=n=>zv[n]??+n,kv={1:1,2:2,3:3,일:1,이:2,삼:3,원:1,투:2,쓰리:3,둘:2,셋:3,하나:1},Hv=/켜|보여|보이게|표시|나타|띄워|틀어/,ka=/꺼|끄|숨겨|숨기|없애|안보이|지워|가려|빼/,Gv=/찾아|찾기|찾고|검색|어디/,uh=[["수압",1],["압력",1],["유속",2],["속도",2],["관경",3],["굵기",3],["급수구역",4],["유량",0]],Go=[["trans",/송수관|공급관/,"송수관"],["distr",/배수관/,"배수관"],["bld",/건물|빌딩/,"건물"],["str",/차선|신호등|표지판|가로등|횡단보도/,"차선과 신호등"],["roads",/도로/,"도로"],["sat",/위성|항공사진/,"위성사진"],["tree",/나무|숲/,"나무"],["bd",/경계|테두리/,"경계"],["lab",/이름표|라벨|이름|글자/,"이름표"],["sun",/햇빛|햇볕|태양/,"시각에 맞춘 햇빛"],["q",/그늘|그림자/,"고품질 그늘"]],Vv=(n,e)=>{const t=e.replace(/\s/g,""),i=t.replace(/\d?배수지$/,""),s=t.match(/^제?(\d)배수지$/);return s?new RegExp(`(^|[^\\d가-힣]|제|세종)(${s[1]}|${"영일이삼사오육칠팔구"[s[1]]})배수지`).test(n):n.includes(t)||n.includes(i+"배수지")};function Ha(n,e){var A;let t=n.toLowerCase().replace(/[.,!?~·"'%]/g,d=>d==="%"?"퍼센트":"").replace(/\s+/g,""),i=[],s;const r=d=>d.test(t),a=r(/많이|크게돌|확|훨씬|더욱/)?2.2:r(/조금|살짝|약간/)?.4:1;if(r(/마이크(를)?(꺼|끄|종료)|그만들어|음성(을)?(꺼|끄|종료)|음성인식(을)?(꺼|끄)/))return[{k:"mic"}];if(r(/도움말|명령어|사용법|뭐라고말|할수있는말/))return[{k:"help"}];if(r(/화면만|지도만/))return[{k:"clean",on:!r(/해제|취소|그만/)}];if(r(/메뉴|패널/))return[{k:"menu",on:!r(/접|닫|꺼|끄|숨|없애|치워/)}];if(r(Gv)){const d=n.replace(/[.,!?]/g,"").replace(/\s*(을|를|이|가|은|는)?\s*(좀\s*)?(찾아|찾기|찾고|검색|어디).*$/,"").replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,"").trim();if(d)return[{k:"find",q:d}]}const o=r(/이동|가자|가줘|가봐|가보|로가|데려|보여|비춰|날아|선택|열어/);let l=!1;const c=e.areas.findIndex(d=>t.includes(d.gu)),u=c<0?null:e.areas[c].id,p=e.areas.findIndex(d=>t.includes(d.dong.replace(/[동읍면]$/,""))),h=t.replace(e.gu,"");for(const d of e.others)if(h.includes(d.name)&&o)return i.push({k:"city",id:d.id}),i;s=t.match(/(에이|a|비|b|삐|v)(?:소?블[록럭])?-?(1|2|3|일|이|삼|원|투|쓰리|둘|셋|하나)(?!\d|0|시|분|퍼)/);let x=-1;if(s&&!(/^(비|삐)$/.test(s[1])&&/^(일|이)$/.test(s[2])&&!r(/블[록럭]|누수|반전|정상|이동|보여|가/))&&(x=e.blocks.indexOf((/에이|a/.test(s[1])?"A":"B")+kv[s[2]])),x<0&&(s=t.match(/(?:([1-6])번?째?|(첫|두|세|네|다섯|여섯)번째?)소?블[록럭]|소?블[록럭]([1-6])번?/))){let d=+(s[1]||s[3]||0)||{첫:1,두:2,세:3,네:4,다섯:5,여섯:6}[s[2]];x=u?e.blocks.indexOf(u+d):d-1}if(x>=0&&x<e.blocks.length&&(i.push({k:"block",i:x}),l=!0),!l){for(const[d,M]of e.tanks.entries())if(Vv(t,M)){i.push({k:"tank",i:d}),l=!0;break}}if(!l){for(const[d,M]of e.plants.entries())if(t.includes(M)||t.includes(M.replace(/(아리수)?정수(장|센터)$/,"")+"정수")||t.includes(M.replace(/정수(장|센터)$/,"")+"정수")){i.push({k:"plant",i:d}),l=!0;break}}if(!l){for(const[d,M]of(e.boosters||[]).entries())if(t.includes(M.replace(/\s/g,""))){i.push({k:"boost",i:d}),l=!0;break}}!l&&r(/교차로|사거리|네거리|거리(보기|모습|풍경)|신호등(보러|으로|쪽)/)&&(o||r(/보기|모습|풍경/))&&(i.push({k:"cross"}),l=!0),!l&&((A=e.peak)!=null&&A.re.test(t))&&(i.push({k:"mt"}),l=!0),!l&&(r(/전체|전부다|처음(으로|화면)|초기화면|도시전체/)||new RegExp(e.city+"(광역시|특별자치시|특별시|시)?(으로|로|를|을)?(보여|이동|가)").test(t))&&!Go.some(d=>r(d[1]))&&(i.push({k:"all"}),l=!0);const g=r(/누수|물새|새는/)&&!r(/누수(를)?(꺼|끄|멈|중지|해제)/)?"leak":r(/유향|반전|역류|거꾸로흐/)?"rev":r(/정상(상태|으로|보기|운영|$|보여|재생)|누수(를)?(꺼|끄|멈|중지|해제)/)&&!r(/산정상/)?"base":null;g&&(!l&&u&&(i.push({k:"block",i:e.blocks.indexOf(u+"1")}),l=!0),i.push({k:"scen",s:g})),!l&&(r(/생활권/)&&(c>=0||p>=0)||p>=0&&o)&&(i.push({k:"area",i:c>=0?c:p}),l=!0),!l&&(s=t.match(e.gu))&&t.replace(e.gu,"").replace(new RegExp("^"+e.city+"(특별자치시|특별시|광역시|시)?"),"").replace(/로|으로|를|을|좀|이동|가자|가줘|가|보여|줘|해|주세요|봐|비춰/g,"").length<2&&(i.push({k:"gu",g:s[0]}),l=!0);let y=!1;if(s=t.match(new RegExp(`(${lu})시간(뒤|후|앞|이후|전|이전)`)))i.push({k:"dt",v:cu(s[1])*(/전/.test(s[2])?-1:1)}),y=!0;else if(s=t.match(new RegExp(`(오전|오후|새벽|아침|저녁|밤|낮)?(${lu})시(?!간)(?:(\\d{1,2})분|(반))?`))){let d=cu(s[2]);/오후|저녁|낮/.test(s[1]||"")&&d<12&&!(s[1]==="낮"&&d>6)&&(d+=12),s[1]==="밤"&&(d=d===12?0:d>=6&&d<12?d+12:d),/오전|새벽/.test(s[1]||"")&&d===12&&(d=0),d<=24&&(i.push({k:"time",h:d%24+(s[3]?+s[3]/60:s[4]?.5:0)}),y=!0)}else r(/정오/)?(i.push({k:"time",h:12}),y=!0):r(/자정/)?(i.push({k:"time",h:0}),y=!0):r(/야경|밤(으로|에|풍경|모습|보여|이)|한밤/)?(i.push({k:"time",h:21,sun:!0}),y=!0):r(/노을|해질|석양/)?(i.push({k:"time",h:17.6,sun:!0}),y=!0):r(/낮(으로|에|풍경|모습|보여)|대낮/)&&(i.push({k:"time",h:13,sun:!0}),y=!0);r(/덮어|덮기|메워|땅(을)?닫/)?i.push({k:"cut",on:!1}):r(/땅.{0,3}(파|열)|파서|굴착|땅속|지하(를)?(보|열)|단면/)&&i.push({k:"cut",on:!0});const f=(s=t.match(/(\d{1,3})(퍼센트|프로)/))?Math.min(+s[1],100)/100:r(/절반|반만|중간/)?.5:r(/최대|완전히|끝까지/)?1:r(/최소/)?0:null,m=r(/비침|투시|비치게|비쳐/)?"xr":r(/흐리|투명|흐림|희미|선명|또렷/)?"gh":null;if(m){const d=r(/선명|또렷/),M=r(/내려|낮춰|줄여|덜|약하게/)||r(ka),R=r(/올려|높여|늘려|더|강하게/);i.push({k:"slide",id:m,...f!==null?{v:d?1-f:f}:d?{v:0}:r(ka)?{v:0}:M?{d:-.25}:R?{d:.25}:{v:m==="xr"?1:.7}})}if(!m){for(const[d,M]of uh)if(t.includes(d)&&!(d==="속도"&&/돌|재생/.test(t))){i.push({k:"mode",i:M});break}}if(!m)for(const[d,M,R]of Go){const b=t.match(M);if(!b||d==="trans"&&r(/송수관색/))continue;const z=t.slice(b.index),I=z.search(Hv),F=z.search(ka);I<0&&F<0||d==="bld"&&l&&F<0||i.push({k:"tog",id:d,n:R,on:F<0||I>=0&&I<F})}r(/출처|정확도/)&&i.push({k:"src"}),r(/닫아|닫기|창(을)?(꺼|끄|없)|정보(를|창)?(꺼|끄|닫|없)|선택(을)?해제|취소/)&&!i.length&&i.push({k:"close"});const _=r(/왼쪽|좌측|좌로|왼편/),C=r(/오른쪽|우측|우로|오른편/),S=r(/돌려|돌아|회전|돌리|빙글|한바퀴/),P=!l&&!m;if(r(/멈춰|멈추|정지|스톱|그만|일시중지/)&&!g?i.push({k:"stop"}):S&&!g?r(/계속|빙글|한바퀴|자동/)||!_&&!C?i.push({k:"spin",v:_?1:-1}):i.push({k:"cam",az:(_?1:-1)*.7*a}):r(/재생|시간(을)?(흐르|돌|움직)|물(을)?(흘려|흐르게)|시작/)&&!g&&!y&&i.push({k:"play"}),r(/확대|가까이|줌인|당겨|다가|크게보/)?i.push({k:"cam",z:1/(1+.8*a)}):r(/축소|멀리|줌아웃|물러|작게보|뒤로빠/)&&i.push({k:"cam",z:1+.8*a}),r(/지도처럼|지도로보|지도보기/)?i.push({k:"cam",pol:.03,face:0}):r(/위에서|내려다|수직|평면/)?i.push({k:"cam",pol:.03}):r(/옆에서|눕혀|낮게|비스듬|지평|땅높이/)&&i.push({k:"cam",pol:r(/비스듬/)?.85:1.32}),(s=t.match(/(북|동|남|서)쪽(을|으로)?(봐|바라|보기|보여|향)/))?i.push({k:"cam",face:{북:0,동:-Math.PI/2,남:Math.PI,서:Math.PI/2}[s[1]]}):P&&(s=t.match(/(북|동|남|서)쪽/))&&i.push({k:"cam",wx:{동:.5,서:-.5}[s[1]]*a||0,wy:{북:.5,남:-.5}[s[1]]*a||0}),P&&!S){const d=r(/위로|위쪽|앞으로|앞쪽|전진/)&&!y?1:r(/아래로|아래쪽|뒤로|뒤쪽|후진/)&&!r(/뒤로빠/)?-1:0;(_||C||d)&&!m&&i.push({k:"cam",r:(C?1:_?-1:0)*.45*a,f:d*.45*a})}if(!i.length&&o){const d=n.replace(/[.,!?]/g,"").replace(/\s*(으로|로|에|을|를)?\s*(좀\s*)?(이동|가자|가\s?줘|가\s?봐|가\s?보|데려|보여|비춰|날아|선택|열어|가$).*$/,"").trim();d.length>1&&i.push({k:"find",q:d})}return i}const Wv="이동|가자|(?<!로\\s?[\\d일이삼사오육칠])(?:가\\s?줘|가\\s?주세요|가\\s?봐|가\\s?보)|갈래|가고\\s?싶|데려|데리고|안내|보여|비춰|날아|선택|열어|찾아|찾기|찾고|검색|어디|가$";function Xv(n){const e=n.replace(/[.,!?~"']/g," ").replace(/\s+/g," ").trim(),t=e.match(new RegExp(`^(.+?)\\s*(?:좀|한번|빨리)?\\s*(${Wv})(.*)$`)),i=a=>a.replace(/^(저기|여기|음|어|그럼|이제|자)\s+/,"").replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,"").trim();if(!t)return{q:[i(e)],verb:!1,rest:""};const s=i(t[1].replace(/\s*(좀|한번|빨리)$/,"")),r=s.replace(/\s*(쪽)?(으로|로|에|을|를|은|는|이|가)$/,"").trim();return{q:r&&r!==s?[r,s]:[s],verb:!0,rest:t[3]}}const qv=new RegExp([...uh.map(n=>n[0]),...Go.map(n=>n[1].source),"수도관|색|전체|화면|도시|시간|낮|밤|야경|지도|지하|땅속?|상황|상태|정상|누수|유향|반전|왼쪽|오른쪽|위쪽?|아래쪽?|앞|뒤|[동서남북]쪽|조금|더|많이|다시|교차로|사거리|도움말|명령어|출처"].join("|"),"g"),Yi=n=>{const e=n.charCodeAt(n.length-1)-44032;return n+(/[136]$/.test(n)&&!/3$/.test(n)?/6$/.test(n)?"으로":"로":/3$/.test(n)||e>=0&&e<11172&&e%28&&e%28!==8?"으로":"로")},Yv=[["장소",""],["건물",""],["화면",'"확대", "조금 멀리", "왼쪽으로 이동", "오른쪽으로 돌려", "위에서 보기", "지도처럼 보기", "교차로 보기", "북쪽 봐", "계속 돌려", "멈춰"'],["소블록",'"B2 누수 보여줘", "유향 반전", "정상으로"'],["색",'"수압 보여줘", "유량", "유속", "관경", "급수구역"'],["표시",'"건물 꺼", "이름표 켜", "도로 숨겨", "신호등 꺼", "송수관 꺼", "배수관 켜", "경계 꺼", "그늘 꺼"'],["땅속",'"땅 파서 보기", "다시 덮어", "비침 50%", "도시 더 흐리게"'],["시간",'"오후 3시", "두 시간 뒤", "재생", "멈춰", "야경 보여줘"'],["메뉴",'"메뉴 열어", "메뉴 접어", "화면만 보기"'],["기타",'"출처 보여줘", "닫아", "도움말", "마이크 꺼"']];function Zv(n,e){const{N:t,M:i,st:s}=n,r=D=>document.querySelector(D),a=r("#mic"),o=r("#say"),l={blocks:t.blocks.map(D=>D.id),tanks:t.tanks.map(D=>D.name),plants:t.plants.map(D=>D.name),boosters:(t.boosters||[]).map(D=>D.name),areas:t.areas,city:Bt.name,others:Object.keys(Hn).filter(D=>D!==bi).map(D=>({id:D,name:Hn[D].name})),peak:Bt.peak,gu:new RegExp(Object.keys(i.base.gu).sort((D,B)=>B.length-D.length).flatMap(D=>/[읍면]$/.test(D)?[D,D.slice(0,-1)+"(?=으?로|을|를|보여|이동|가자|가줘|$)"]:[D]).join("|"))};let c;const u=(D,B,G)=>{if(o.replaceChildren(),D){const q=document.createElement("b");q.textContent=D,o.append(q)}if(B){const q=document.createElement("span");q.textContent=B,o.append(q)}o.hidden=!1,clearTimeout(c),G||(c=setTimeout(()=>{R?u("",'듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',!0):o.hidden=!0},5e3))},p=(D,B)=>{D.type==="checkbox"?D.checked=B:D.value=B,D.dispatchEvent(new Event("input",{bubbles:!0}))},h=D=>r(D).click(),x=D=>{const B=D.map(q=>q[0]),G=D.map(q=>q[1]);return[(Math.min(...B)+Math.max(...B))/2,(Math.min(...G)+Math.max(...G))/2]},g=()=>r("#clock").textContent,y=()=>{const D=r("#views [data-b][aria-pressed=true]");return D?+D.dataset.b:-1},f=()=>{s.cut&&h("#cut")},m=D=>{f();const B=n.view(),G=B.d,q=Math.sin(B.az),se=Math.cos(B.az);if(D.z&&(B.d*=D.z),D.az&&(B.az+=D.az),D.pol&&(B.pol=D.pol),D.face!==void 0){const ae=D.face-B.az;B.az+=Math.atan2(Math.sin(ae),Math.cos(ae))}return B.x+=((D.r||0)*se-(D.f||0)*q+(D.wx||0))*G,B.y+=((D.r||0)*q+(D.f||0)*se+(D.wy||0))*G,n.glide(B),D.z?D.z<1?"확대했습니다":"축소했습니다":D.az?"화면을 돌렸습니다":D.pol?"보는 각도를 바꿨습니다":D.face!==void 0?"보는 방향을 바꿨습니다":"화면을 옮겼습니다"};let _=null;const C=(D,B)=>{if(D.kind==="dong")return`${D.gu} ${Yi(D.do)} 이동했습니다`.trim();const[G]=D.groups[B],q=G.a,se=D.same||D.groups.length,ae=G.no?q[2]+"번지":q[2].trim(),xe=q[0]?`${(q[0]+" "+(D.kind==="name"?q[1]:"")).trim()} (${ae})`:ae;return(D.other&&!B?`${D.want}번지에는 건물 자료가 없어 가까운 `:"")+xe+(q[0]?" 건물로":"로")+" 이동했습니다"+(se>1&&D.kind==="name"?`. 비슷한 곳이 ${se-1}곳 더 있습니다. "다음"이라고 하면 보여 드립니다`:"")},S=/^(block|tank|plant|boost|area|all|gu|cross|mt|city|scen)$/,P=async D=>{const B=D.replace(/[\s.,!?]/g,"");if(/^(그?다음|다른)(곳|데|거|건물|장소)?(을|를|으로|로)?(보여줘|보여주세요|이동|이동해줘|가줘|가자)?$/.test(B))return{cs:[{k:"next"}],s:9};const G=Ha(D,l),q=G.filter(Ue=>Ue.k!=="find"),se=Xv(D);if(q.some(Ue=>/^(mic|help|menu|clean)$/.test(Ue.k)))return{cs:G,s:9};const ae=q.find(Ue=>Ue.k==="city");if(ae&&new RegExp("^"+Hn[ae.id].name+"(특별자치시|특별시|광역시|시)?(화면|지도|전체|도시)?$").test(se.q[0].replace(/\s+/g,"")))return{cs:[ae],s:9};const xe=se.q[0].replace(/\s+/g,""),J=!xe.replace(l.gu,"").replace(new RegExp("^"+Bt.name+"(특별자치시|특별시|광역시|시)?"),""),de=J?"":xe.replace(qv,"").replace(l.gu,"").replace(Bt.name,"").replace(/시$/,"");if(q.length&&(!se.verb&&!/[동가리]\s*(산\s*)?[\d일이삼사오육칠팔구십백천]/.test(D)||!de||q.some(Ue=>S.test(Ue.k))&&(/배수지|정수장|가압장|블[록럭]|생활권|누수|반전|교차로|사거리/.test(xe)||t.areas.some(Ue=>Ue.dong===xe))))return{cs:G,s:9};if(xe.length<2)return{cs:q,s:q.length?9:0};let pe=null,me=se.q[0];for(const Ue of se.q){const le=await e.place(Ue,se.verb);le&&(!pe||le.score>pe.score)&&(pe=le,me=Ue)}const re=(pe==null?void 0:pe.score)||0,he=pe&&(pe.kind!=="name"||re>=5.5||re>=4&&pe.len>=4);return q.length&&!he?{cs:q,s:9}:!se.verb&&!(pe&&(pe.kind!=="name"||re>=5.5&&pe.len>=3||re>=4&&pe.len>=5))?{cs:[],s:0}:{cs:[{k:"find",q:me,r:pe},...se.rest?Ha(se.rest,l).filter(Ue=>Ue.k!=="find"):[]],s:re>=4||(pe==null?void 0:pe.kind)==="addr"&&re?9:.5+re}},A=async D=>{switch(D.k){case"block":return f(),h(`#views [data-b="${D.i}"]`),`소블록 ${Yi(l.blocks[D.i])} 이동했습니다`;case"area":return f(),h(`#views [data-v="${D.i}"]`),`${t.areas[D.i].gu} 생활권으로 이동했습니다`;case"all":return f(),h('#views [data-v="all"]'),`${Bt.name} 전체를 보여 드립니다`;case"gu":{f(),e.clear();const B=Object.keys(i.base.gu).find(se=>se.startsWith(D.g)),[G,q]=x(i.base.gu[B][0]);return n.go(G,q,9500,.8,.3),`${Yi(B)} 이동했습니다`}case"tank":case"plant":{f(),e.clear();const B=(D.k==="tank"?t.tanks:t.plants)[D.i];return n.go(B.p[0],B.p[1],D.k==="tank"?520:900,.9,.4),B.ext?`${B.name} 물이 들어오는 자리로 이동했습니다. 정수장은 시 밖에 있습니다`:`${Yi(B.name)} 이동했습니다`}case"boost":{f(),e.clear();const B=t.boosters[D.i];return n.go(B.p[0],B.p[1],260,.95,.4),`${Yi(B.name)} 이동했습니다`}case"cross":{const B=e.cross();return B?`가까운 교차로로 이동했습니다. ${B}`:"신호 교차로를 찾지 못했습니다"}case"mt":return f(),e.clear(),n.go(...Bt.peak.at),`${Yi(Bt.peak.name)} 이동했습니다`;case"city":return setTimeout(()=>No(D.id,!document.body.classList.contains("clean")),700),`${Hn[D.id].name} 화면을 엽니다`;case"find":{f();const B=D.r;return!B||!B.score?(B==null?void 0:B.kind)==="addr"?`${B.want}번지에는 건물 자료가 없습니다`:`"${D.q}" 이름의 건물이나 주소를 찾지 못했습니다`:(_={r:B,i:0},e.visit(B),C(B,0))}case"next":return!_||_.r.groups.length<2?"이어서 보여 드릴 다른 곳이 없습니다":(f(),_.i=(_.i+1)%_.r.groups.length,e.visit(_.r,_.i),C(_.r,_.i));case"scen":{let B=y(),G="";return B<0&&(B=0,A({k:"block",i:B}),G=`소블록 ${l.blocks[0]}에서 `),n.scenario(B,D.s),e.block(B),G+{leak:"누수 상황을 보여 드립니다",rev:"유향 반전 상황을 보여 드립니다",base:"정상 상태로 돌렸습니다"}[D.s]}case"mode":return h(`#mode [data-m="${D.i}"]`),`수도관을 ${["유량","수압","유속","관경","급수구역"][D.i]} 색으로 보여 드립니다`;case"tog":return p(r(`#left [data-k="${D.id}"]`),D.on),`${D.id==="trans"&&t.mains_virtual?"배수지 공급관":D.n} ${D.on?"켬":"끔"}`;case"slide":{const B=r("#"+D.id),G=Math.max(0,Math.min(1,D.v??+B.value+D.d));return p(B,G),`${D.id==="xr"?"수도관 비침":"도시 흐리게"} ${Math.round(G*100)}%`}case"cut":return s.cut!==D.on&&h("#cut"),D.on?"화면 가운데 땅을 팠습니다":"땅을 다시 덮었습니다";case"time":case"dt":{D.sun&&p(r('#left [data-k="sun"]'),!0);const B=((D.k==="dt"?s.h+D.v:D.h)%24+24)%24;return p(r("#hour"),B),`시각을 ${g()}로 맞췄습니다`}case"play":return s.play||h("#play"),"시간을 재생합니다";case"stop":return s.play&&h("#play"),n.halt(),"멈췄습니다";case"spin":return f(),n.halt(),s.spin=D.v,'화면을 계속 돌립니다. "멈춰"라고 하면 섭니다';case"src":return h("#src"),"출처를 보여 드립니다";case"menu":return e.menu(D.on),D.on?"메뉴를 열었습니다":"메뉴를 접었습니다";case"clean":return e.clean(D.on),D.on?'화면만 보여 드립니다. "메뉴 열어"라고 하면 다시 나옵니다':"메뉴를 다시 보여 드립니다";case"close":return e.clear(),"닫았습니다";case"help":return e.panel(`<h2>음성 명령</h2><dl class="vh">${Yv.map(([B,G])=>[B,B==="장소"?`"B2 보여줘", "${t.areas[0].gu} 생활권으로 가", "${t.tanks[0].name}로 이동", "${Bt.name} 전체", "${l.others[0].name} 보여줘"`:B==="건물"?Bt.say:G]).map(([B,G])=>`<dt>${B}</dt><dd>${G}</dd>`).join("")}</dl><p class="note">비슷하게 말해도 알아듣습니다. "B2 누수 보여 주고 확대해 줘"처럼 이어서 말해도 됩니다. 키보드 M으로도 마이크를 켜고 끕니다.</p><p class="note">말소리는 브라우저의 음성 인식 기능이 글자로 바꿉니다. 크롬과 엣지는 이때 소리를 자기 회사 서버로 보냅니다. 이 사이트는 소리를 저장하지 않습니다.</p>`),"할 수 있는 말을 보여 드립니다";case"mic":return k(),"마이크를 껐습니다";default:return m(D)}},d=async(D,B)=>{let G=D[0].trim(),q=[],se=0;for(const xe of D){const J=await P(xe.trim());if(J.s>se&&(se=J.s,G=xe.trim(),q=J.cs),se>=9)break}if(!q.length)return u(G,'알아듣지 못한 명령입니다. "도움말"이라고 말해 보세요.'),[];const ae=[];for(const xe of q)ae.push(await A(xe));return u(G,ae.join(", ")),q},M=window.SpeechRecognition||window.webkitSpeechRecognition;let R=!1,b=null,z=0,I=Promise.resolve();const F=()=>{a.setAttribute("aria-pressed",R),a.setAttribute("aria-label",R?"마이크 끄기":"마이크 켜기"),a.title=R?"마이크 끄기 (M)":"음성으로 조작하기 (M)"},k=()=>{R=!1,F();try{b==null||b.stop()}catch{}b=null,o.hidden=!0},V=()=>{if(!M){u("","이 브라우저는 음성 인식을 지원하지 않습니다. 크롬이나 엣지에서 열어 주세요.");return}R=!0,z=0,F(),K(),e.load().catch(()=>{}),u("",'듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',!0)},K=()=>{const D=b=new M;D.lang="ko-KR",D.continuous=!0,D.interimResults=!0,D.maxAlternatives=4;const B=new Set;D.onresult=G=>{if(b===D){z=0;for(let q=G.resultIndex;q<G.results.length;q++){const se=G.results[q];if(!se.isFinal){u(se[0].transcript.trim(),"",!0);continue}if(B.has(q))continue;B.add(q);const ae=Array.from(se,xe=>xe.transcript).filter(xe=>xe.trim());ae.length&&(I=I.then(()=>d(ae)).catch(xe=>{console.error(xe),u(ae[0],"명령을 실행하지 못했습니다.")}))}}},D.onerror=G=>{if(b!==D)return;const q={"not-allowed":"마이크 사용이 막혀 있습니다. 주소창 왼쪽의 사이트 설정에서 마이크를 허용해 주세요.","service-not-allowed":"브라우저가 음성 인식을 막았습니다. 크롬이나 엣지에서 열어 주세요.","audio-capture":"마이크를 찾지 못했습니다. 마이크 연결을 확인해 주세요.","language-not-supported":"이 브라우저는 한국어 음성 인식을 지원하지 않습니다."}[G.error];q?(k(),u("",q)):G.error==="network"&&++z>2&&(k(),u("","음성 인식 서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요."))},D.onend=()=>{R&&b===D&&setTimeout(()=>R&&b===D&&K(),250+z*600)};try{D.start()}catch(G){console.error(G),k(),u("","마이크를 켜지 못했습니다. 다시 눌러 주세요.")}};return a.onclick=()=>R?k():V(),addEventListener("keydown",D=>{D.key.toLowerCase()==="m"&&!D.ctrlKey&&!D.metaKey&&!D.altKey&&!D.repeat&&!/^(search|text)$/.test(D.target.type||"")&&a.click()}),document.addEventListener("visibilitychange",()=>{document.hidden&&R&&k()}),F(),{command:D=>d([D]),parse:D=>Ha(D,l)}}const Kv=n=>document.querySelector(n),hh=n=>{try{return sessionStorage.getItem(n)}catch{return null}},kr=(n,e)=>{try{e?sessionStorage.setItem(n,e):sessionStorage.removeItem(n)}catch{}},Bs={lite:hh("lite")==="1"},jv=n=>new Promise(e=>setTimeout(e,n));class fh extends Error{}async function Jv(n,e){let t=null;for(const[s,r]of[[0,"high-performance"],[500,"default"],[1500,"low-power"]]){s&&(Bs.lite=!0,e("3D 화면을 다시 여는 중"),await jv(s));try{t=new ex({canvas:n,antialias:!1,powerPreference:r});break}catch(a){console.warn(a.message)}}if(!t)throw new fh("WebGL");let i=!1;return n.addEventListener("webglcontextlost",s=>{if(s.preventDefault(),i)return;const r=+hh("lost")||0;kr("lite","1"),kr("lost",String(r+1)),r<1?setTimeout(()=>location.reload(),1200):dh("그래픽 장치가 멈췄습니다")}),addEventListener("pagehide",()=>{i=!0,t.forceContextLoss()}),addEventListener("pageshow",s=>{s.persisted&&location.reload()}),setTimeout(()=>kr("lost",""),12e4),t}const uu=()=>Math.min(devicePixelRatio,Bs.lite?1:2,Math.max(.5,Math.sqrt((Bs.lite?25e5:6e6)/(innerWidth*innerHeight))));function dh(n){let e=Kv("#load");e||(e=document.createElement("div"),e.id="load",document.body.append(e)),e.style.opacity=1,e.className="fail",e.setAttribute("role","alert"),e.innerHTML=`<div><b>${n}</b><p>브라우저의 3D 기능이 멈췄거나 꺼져 있습니다. 아래 순서대로 해 보세요.</p><ol><li>크롬 창을 모두 닫고 다시 엽니다.</li><li>그래도 안 되면 크롬 설정의 시스템에서 "가능한 경우 그래픽 가속 사용"을 켜고 다시 시작합니다.</li><li>3D를 쓰는 다른 탭이나 프로그램을 닫습니다.</li></ol><button type="button">다시 시도</button></div>`,e.querySelector("button").onclick=()=>{kr("lost",""),location.reload()}}const Xn=n=>document.querySelector(n),yi=(n,e)=>(Xn("#load u").style.width=n+"%",Xn("#load span").textContent=e,new Promise(t=>setTimeout(t,20)));document.title=Bt.name+" 상수도 3D 물흐름";Xn("#top h1").textContent=document.title;Xn("#load b").textContent=Bt.name+" 지도를 불러오는 중";async function Qv(){await yi(4,"자료 목록");const n=await(await fetch(hn+"meta.json")).json(),e=n.net,[t,i,s,r,a,o,l,c,u]=await Promise.all([On(hn+"terrain.bgz"),On(hn+"buildings.bgz"),On(hn+"roads.bgz"),On(hn+"water.bgz"),On(hn+"network.bgz"),eh(hn+"scenario.bgz"),On(hn+"lanes.bgz"),On(hn+"cover.bgz"),n.lanes.junc?On(hn+"junc.bgz"):null]);await yi(35,"지형");const p=wx(n.base,t),h=Ax(a,e.n,e.nc),x=await Jv(Xn("#gl"),v=>yi(40,v));x.setPixelRatio(uu()),x.shadowMap.enabled=!0,x.shadowMap.type=ys,x.shadowMap.autoUpdate=!1,x.toneMapping=$r,x.toneMappingExposure=1;const g=new Xs,y=new Xs,f=new vn(42,1,2,9e4);g.fog=new ol(12175827,22e-6),await yi(45,`건물 ${n.buildings.stats.total.toLocaleString()}동`);const m=sv(i,n.buildings.tiles,p);await yi(70,"도로와 하천");const _=rv(c,n.cover,n.base,Bs.lite),C=tv(p,m.dens),S=Jc(s,n.surface.roads.tiles,nv(),0),P=Jc(r,n.surface.water.tiles,iv(),0),A=av(p,_,e.tanks.map(v=>[...v.p,Math.sqrt((v.vol||2e4)/5/Math.PI)+5])),d=ov(p);d.visible=!1;const M=Pv(u?pv(eu(l,n.lanes),u,n.lanes.junc):eu(l,n.lanes),n.lanes,p);g.add(C,S,P,m.grp,A,d,M),await yi(82,`수도관 ${e.stats.km.toLocaleString()} km`);const R=hv(h,e.mains);y.add(R.dist,R.trans);const b=new tn,z=new nn({color:13621468,roughness:.55}),I=new nn({color:1929103,roughness:.08}),F=(v,w)=>new Y(v[0],w,-v[1]);g.add(b);for(const v of e.tanks){if(e.mains_virtual&&/정수장/.test(v.name))continue;const w=Math.sqrt((v.vol||2e4)/5/Math.PI),U=[...Array(12)].map((ne,ce)=>p.at(v.p[0]+w*Math.cos(ce*.5236),v.p[1]+w*Math.sin(ce*.5236))),E=Math.max(v.z,...U),O=E-Math.min(v.z,...U)+5,H=new mt(new ii(w,w,O,48),z);H.position.copy(F(v.p,E+4.5-O/2)),H.castShadow=!0;const Z=new mt(new ii(w*.94,w*.94,.3,48),I);Z.position.copy(F(v.p,E+4.6)),b.add(H,Z)}for(const v of e.plants){if(v.ext)continue;const w=Math.round(Math.sqrt((v.cap||9e4)/9e3));for(let U=0;U<w;U++)for(let E=0;E<3;E++){const O=v.p[0]+(U-w/2)*34,H=v.p[1]+(E-1)*34,Z=new mt(new ii(14,14,4,40),z),ne=new mt(new ii(12.8,12.8,.3,40),I),ce=p.at(O,H);Z.position.set(O,ce+1.4,-H),ne.position.set(O,ce+3.35,-H),Z.castShadow=!0,b.add(Z,ne)}}const k=new nn({color:14275268,roughness:.8}),V=new nn({color:2781096,roughness:.6});for(const v of e.boosters||[]){const w=new mt(new ci(7,3.4,5),k),U=new mt(new ci(7.6,.35,5.6),V);w.position.copy(F(v.p,v.z+1.5)),U.position.copy(F(v.p,v.z+3.35)),w.castShadow=U.castShadow=!0,b.add(w,U)}const K=new tn;y.add(K);const D=(v,w,U,E)=>{const O=[],H=[],Z=[];v.forEach(([_e,te],He)=>{const Se=p.at(_e,te);if(O.push(_e,Se,-te,_e,Se+w,-te),H.push(1,0),He<v.length-1){const fe=He*2;Z.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2)}});const ne=new _t;return ne.setAttribute("position",new st(O,3)),ne.setAttribute("a",new st(H,1)),ne.setIndex(Z),new mt(ne,new wt({transparent:!0,depthWrite:!1,side:zt,uniforms:{c:{value:new We(U)},o:{value:E}},vertexShader:"attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float o;varying float v;void main(){gl_FragColor=vec4(c,o*(v*v*.75+smoothstep(.93,1.,v)));}"}))},B=v=>{const w=[];for(let U=0;U<v.length-1;U++){const E=Math.max(1,Math.ceil(Math.hypot(v[U+1][0]-v[U][0],v[U+1][1]-v[U][1])/40));for(let O=0;O<E;O++)w.push([v[U][0]+(v[U+1][0]-v[U][0])*O/E,v[U][1]+(v[U+1][1]-v[U][1])*O/E])}return w.push(v[v.length-1]),w};for(const v of e.areas)for(const w of v.ring)K.add(D(B(w),70,16777215,.32));const G=[16757844,16743001,16767053,8315009,5035972,12033023];e.blocks.forEach((v,w)=>{const U=D(B(v.ring),34,G[w],.75);v.col="#"+new We(G[w]).getHexString(),K.add(U)});const q=new tn;y.add(q);const se=new mt(new dl(.86,1,64).rotateX(-Math.PI/2),new ll({color:16730682,transparent:!0,side:zt,depthTest:!1})),ae=new Hf(new _t().setAttribute("position",new st(new Float32Array(900),3)),new Pu({color:10217471,size:3,transparent:!0,opacity:.9,depthTest:!1}));q.add(se,ae),q.visible=!1;const xe=new mt(new pl(1,48,32),new wt({side:jt,depthWrite:!1,fog:!1,uniforms:{sd:{value:new Y(0,1,0)},dy:{value:1},lw:{value:0},hz:{value:new We}},vertexShader:"varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position*50000.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 v;uniform vec3 sd,hz;uniform float dy,lw;float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.3);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(v);float y=max(d.y,0.);float s=max(dot(d,sd),0.);vec3 z=mix(vec3(.006,.012,.03),vec3(.12,.27,.56),dy);vec3 c=mix(hz,z,pow(smoothstep(0.,.75,y),.55));c+=vec3(1.,.45,.15)*lw*dy*pow(s,6.)*.6*(1.-y);c+=vec3(1.,.9,.75)*dy*(pow(s,350.)*2.+pow(s,24.)*.14);
if(d.y>.02){vec2 q=d.xz/(d.y+.12)*1.6;float f=.5*n(q)+.25*n(q*2.1)+.13*n(q*4.3)+.07*n(q*9.)+.05*n(q*19.);float k=smoothstep(.50,.74,f)*smoothstep(.02,.22,d.y);c=mix(c,mix(vec3(.02,.025,.04),mix(vec3(.80,.83,.87),vec3(1.,.7,.5),lw*.7),dy),k*.62);if(dy<.4)c+=(1.-k)*(1.-dy*2.5)*step(.9985,h(floor(d.xz/(d.y+.3)*420.)))*.5;}gl_FragColor=vec4(c,1.);}`}));xe.frustumCulled=!1,xe.renderOrder=-5,g.add(xe);const J=new jf(16777215,3);J.castShadow=!0,J.shadow.mapSize.setScalar(Bs.lite?2048:4096),J.shadow.bias=-4e-4,J.shadow.normalBias=.6;const de=new Yf(12572394,7037520,1);g.add(J,J.target,de);const pe=new Ds(x),me=new Xs;let re=null;const he=new mx(f,x.domElement);he.enableDamping=!0,he.dampingFactor=.08,he.maxPolarAngle=1.5,he.minDistance=12,he.maxDistance=52e3,he.zoomToCursor=!0;const Ue=new Sx(x,new Ot(4,4,{type:kt,depthTexture:new Li(4,4,Kt)})),le=new Xc(g,f),Re=new yx(f),Le=new Xc(y,f);Le.clear=!1,Le.clearDepth=!0;const Ce=new ns(new Ae(4,4),.22,.45,1.05);Ue.addPass(le),Ue.addPass(Re),Ue.addPass(Le),Ue.addPass(Ce),Ue.addPass(new Tx),Ue.addPass(new Ex);const qe=()=>{const v=innerWidth,w=innerHeight;x.setPixelRatio(uu()),x.setSize(v,w),Ue.setPixelRatio(x.getPixelRatio()),Ue.setSize(v,w),f.aspect=v/w,f.updateProjectionMatrix(),ge.dirty=!0},ge={h:8,play:!1,mode:0,xray:1,cut:!1,cutR:20,cutC:null,sunLink:!1,ex:1,q:!0,scen:null,blk:-1,dirty:!0,trans:!0,distr:!0,minDn:0,ghost:.1},ft=()=>{const v=ge.sunLink?ge.h:14.2,w=(v-6)/12*Math.PI,U=Math.sin(w)*(ge.sunLink?58:46)*Math.PI/180,E=(v-12)/12*Math.PI*1.05,O=new Y(Math.sin(E)*-Math.cos(U)*-1*-1,Math.sin(U),Math.cos(E)*Math.cos(U)),H=Ki.smoothstep(Math.sin(U),-.06,.22),Z=1-Ki.smoothstep(Math.sin(U),.05,.5);fn.night.value=1-H,J.userData.dir=H>.02?O:new Y(.4,.8,.3).normalize(),J.color.setRGB(1,1-.32*Z,1-.6*Z),J.intensity=.12+3.3*H,de.intensity=.08+.35*H,g.fog.color.setRGB(.012+.5*H+.1*Z*H,.018+.58*H-.06*Z*H,.032+.67*H-.22*Z*H),g.fog.density=14e-6;const ne=xe.material.uniforms;ne.sd.value.copy(O),ne.dy.value=H,ne.lw.value=Z,ne.hz.value.copy(g.fog.color),me.add(xe),re==null||re.dispose(),re=pe.fromScene(me,0,1,9e4),g.add(xe),g.environment=re.texture,g.environmentIntensity=.25+.55*H,ge.dirty=!0},Je=(v,w,U,E,O)=>{const H=p.at(v,w);return{t:new Y(v,H,-w),c:new Y(v+Math.sin(O)*Math.sin(E)*U,H+Math.cos(E)*U,-w+Math.cos(O)*Math.sin(E)*U)}};let Fe=null;const Mt=(v,w,U,E=.95,O=.35,H=1800)=>{const Z=Je(v,w,U,E,O);if(ge.spin=0,!H){f.position.copy(Z.c),he.target.copy(Z.t);return}Fe={a:f.position.clone(),b:he.target.clone(),c:Z.c,t:Z.t,s:performance.now(),ms:H}},At=()=>{const v=(Fe==null?void 0:Fe.c)||f.position,w=(Fe==null?void 0:Fe.t)||he.target,U=v.clone().sub(w),E=U.length();return Fe!=null&&Fe.b2?{...Fe.b2}:{x:w.x,y:-w.z,d:E,pol:Math.acos(Ki.clamp(U.y/E,-1,1)),az:Math.atan2(U.x,U.z)}},St=n.base,bt=Ki.clamp,X=(v,w=1100)=>{ge.spin=0,v.d=bt(v.d,20,45e3),v.pol=bt(v.pol,.03,1.42),v.x=bt(v.x,St.x0,St.x0+(St.w-1)*St.cell),v.y=bt(v.y,St.y0,St.y0+(St.h-1)*St.cell),Fe=null;const U=f.position.clone().sub(he.target),E=U.length();let O={x:he.target.x,y:-he.target.z,d:E,pol:Math.acos(bt(U.y/E,-1,1)),az:Math.atan2(U.x,U.z)};O.az+=Math.round((v.az-O.az)/6.2832)*6.2832,Fe={a2:O,b2:v,h0:he.target.y-p.at(O.x,O.y),s:performance.now(),ms:w}},Lt=Qx(n.geo,x),ht=()=>{ge.spin=0,Fe=null},Be=new Y,Me=()=>{const v=f.position,w=he.target,U=v.distanceTo(w),E=w.y-p.at(w.x,-w.z);if(Math.abs(E)<Math.min(1,U*.004))return;if(Math.abs(E)<Math.min(U*.15,25)){v.y-=E*.2,w.y-=E*.2;return}Be.copy(w).sub(v).divideScalar(U);const O=_e=>v.y+Be.y*_e-p.at(v.x+Be.x*_e,-(v.z+Be.z*_e)),H=Math.min(U*2,5e4);let Z=0,ne=0,ce=O(0);if(!(ce<=0)){for(let _e=0;_e<220&&ne<H&&(Z=ne,ne+=Math.max(U*.004,ce*.5,1),ce=O(ne),!(ce<=0));_e++);if(ce<=0){for(let _e=0;_e<18;_e++){const te=(Z+ne)/2;O(te)>0?Z=te:ne=te}if(ne>14){w.copy(v).addScaledVector(Be,ne);return}}v.y-=E*.15,w.y-=E*.15}},lt={sat:Lt,M:n,N:e,E:h,G:p,P:R,B:m,st:ge,go:Mt,view:At,glide:X,halt:ht,light:ft,cam:f,ctl:he,sc:o,U:fn,PU:Zt,roads:S,water:P,grp:{terr:C,str:M,roads:S,water:P,bld:m.grp,tree:A,fac:b,bd:K},setCut(v){if(ge.cut=v,v){let w=1e9,U=he.target.x,E=-he.target.z,O=U,H=E;for(let Z=0;Z<h.n;Z++){const ne=h.off[Z]*3,ce=h.xyz[ne],_e=h.xyz[ne+1],te=Math.hypot(ce-U,_e-E);if(te<260){const He=te-Math.min(h.dn[Z],600)*.35;He<w&&(w=He,O=ce,H=_e)}}ge.cutC=[O,H],d.userData.build(ge.cutC[0],ge.cutC[1],ge.cutR,6.5),fn.cut.value.set(ge.cutC[0],-ge.cutC[1],ge.cutR,1)}else fn.cut.value.w=0;d.visible=v,ge.dirty=!0,Zt.uTrue.value=v?1:0},scenario(v,w){if(R.ov.clear(),ge.scen=w&&w!=="base"?{i:v,k:w}:null,ge.scen&&R.ov.set(v,{k:v+w,s:o[v][w]}),q.visible=w==="leak",q.visible){const[U,E]=e.blocks[v].leak.p;q.position.set(U,p.at(U,E)+1,-E)}}},Oe=new Ot(1,1),ze=new Uint8Array(4),N=(v,w)=>{const U=innerWidth,E=innerHeight;new Xs,f.setViewOffset(U,E,v,w,1,1);const O=m.grp.visible;g.overrideMaterial=m.pick;const H=[C,M,S,P,A,d,b,xe].map(_e=>[_e,_e.visible]);H.forEach(([_e])=>_e.visible=!1),g.background;const Z=new We,ne=x.getClearAlpha();x.getClearColor(Z),x.setClearColor(0,0),x.setRenderTarget(Oe),x.clear(),x.render(g,f),x.readRenderTargetPixels(Oe,0,0,1,1,ze),x.setRenderTarget(null),x.setClearColor(Z,ne),g.overrideMaterial=null,H.forEach(([_e,te])=>_e.visible=te),f.clearViewOffset();const ce=ze[0]+ze[1]*256+ze[2]*65536;return ce&&O?ce-1:-1};let T=null;x.domElement.addEventListener("pointerdown",v=>{T=[v.clientX,v.clientY],Fe=null,ge.spin=0}),x.domElement.addEventListener("pointerup",v=>{if(!T||Math.hypot(v.clientX-T[0],v.clientY-T[1])>4)return;const w=f.position.distanceTo(he.target);let U=ge.xray>.15||ge.cut?R.pick(f,v.clientX,v.clientY,innerWidth,innerHeight,he.target.x,he.target.z,Math.max(w*2.5,800)):-1;if(U>=0)return j.pipe(U);const E=N(v.clientX,v.clientY);E>=0?j.building(E):j.clear()});const j=Bv(lt);lt.voice=Zv(lt,j),ft(),addEventListener("resize",qe),qe(),R.hour(ge.h),n.base,Mt(...$u(n.base),.86,.32,0),Lt.init().then(v=>j.sat(v)),await yi(100,"화면 준비");let ue=performance.now(),oe=new Y,ve=-1;const ye=new Y,ie=v=>{const w=Math.min((v-ue)/1e3,.1);if(ue=v,ge.play&&(ge.h=(ge.h+w*.6)%24,j.time(),ge.sunLink&&Math.abs(ge.h-ve)>.12&&(ve=ge.h,ft())),Fe){const O=Math.min((v-Fe.s)/Fe.ms,1),H=O<.5?4*O**3:1-(-2*O+2)**3/2;if(Fe.b2){const Z=Fe.a2,ne=Fe.b2,ce=te=>Z[te]+(ne[te]-Z[te])*H,_e=Je(ce("x"),ce("y"),Z.d*(ne.d/Z.d)**H,ce("pol"),ce("az"));_e.c.y+=Fe.h0*(1-H),_e.t.y+=Fe.h0*(1-H),f.position.copy(_e.c),he.target.copy(_e.t)}else f.position.lerpVectors(Fe.a,Fe.c,H),he.target.lerpVectors(Fe.b,Fe.t,H);O>=1&&(Fe=null)}if(ge.spin&&!Fe){const O=f.position.clone().sub(he.target).applyAxisAngle(new Y(0,1,0),ge.spin*w*.16);f.position.copy(he.target).add(O)}!Fe&&!ge.cut&&Me(),he.update();const U=p.at(f.position.x,-f.position.z);f.position.y<U+2.5&&(f.position.y=U+2.5);const E=f.position.distanceTo(he.target);if(f.near=Math.max(.6,Math.min(E*.05,f.position.y-U)),f.far=Math.max(6e4,E*4),f.updateProjectionMatrix(),ge.dirty||f.position.distanceTo(oe)>E*.04){oe.copy(f.position),ge.dirty=!1;const O=Ki.clamp(E*1.05,140,9e3),H=J.shadow.camera,Z=he.target;H.left=H.bottom=-O,H.right=H.top=O,H.near=10,H.far=O*4+3e3,H.updateProjectionMatrix(),J.target.position.copy(Z),J.position.copy(Z).addScaledVector(J.userData.dir,O*2+1200),J.shadow.normalBias=Math.max(.15,O/2500),J.target.updateMatrixWorld(),x.shadowMap.needsUpdate=!0,A.userData.update(Z.x,-Z.z,E)}if(Lt.update(he.target.x,-he.target.z,E),A.visible=A.visible&&ge.tree!==!1,M.visible&&!Fe&&M.userData.update(he.target.x,-he.target.z,E)&&(ge.dirty=!0),R.hour(ge.h),Zt.uT.value=v/1e3,fn.time.value=v/1e3,Zt.uPix.value=2*Math.tan(f.fov*Math.PI/360)/innerHeight*(E>9e3?.8:1.25),Zt.uLam.value=2**Math.round(Math.log2(Math.max(6,E/26))),Zt.uMin.value=Math.max(ge.minDn,E>9e3?120:0),Zt.uEx.value=ge.cut?3:ge.ex,Zt.uFar.value=E<600?60+E*4*(1+(E/300)**2):1e9,Zt.uAlpha.value=ge.cut?1:ge.xray,fn.ghost.value=ge.cut?0:ge.ghost||0,R.dist.visible=ge.distr,R.trans.visible=ge.trans,Le.enabled=!ge.cut,ge.cut?R.dist.parent!==g&&g.add(R.dist,R.trans):R.dist.parent!==y&&y.add(R.dist,R.trans),K.visible=ge.bd!==!1&&E>420,q.visible){const O=v/1400%1,H=Math.max(12,E*.05);se.scale.setScalar(H*(.2+O)),se.material.opacity=1-O;const Z=ae.geometry.attributes.position;for(let ne=0;ne<300;ne++){const ce=(v/900+ne*.618)%1,_e=ne*2.4;Z.setXYZ(ne,Math.cos(_e)*ce*H*.22,(ce*2.2-ce*ce*2.4)*H*.28,Math.sin(_e)*ce*H*.22)}Z.needsUpdate=!0}Re.enabled=ge.q&&E<5e3,Ue.render(w),j.labels(f,E,ye),j.compass(f,he),lt.frames=(lt.frames||0)+1,requestAnimationFrame(ie)};requestAnimationFrame(ie),window.__app=lt,setTimeout(()=>{Xn("#load").style.opacity=0,setTimeout(()=>Xn("#load").remove(),700)},300)}Qv().catch(n=>{if(console.error(n),n instanceof fh)return dh("3D 화면을 열지 못했습니다");Xn("#load b").textContent="불러오지 못했습니다",Xn("#load span").textContent=n.message});
