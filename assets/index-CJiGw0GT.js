(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ko="188",Hn={ROTATE:0,DOLLY:1,PAN:2},ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ch=0,Dl=1,uh=2,Ss=1,hh=2,vs=3,bi=0,Jt=1,zt=2,yi=0,ys=1,za=2,Nl=3,Ul=4,fh=5,Yi=100,dh=101,ph=102,mh=103,gh=104,xh=200,vh=201,_h=202,Mh=203,ru=204,au=205,Sh=206,yh=207,bh=208,Eh=209,Th=210,wh=211,Ah=212,Lh=213,Rh=214,ka=0,Ha=1,Ga=2,Ts=3,Va=4,Wa=5,Xa=6,qa=7,ou=0,Ch=1,Ph=2,Gn=0,Ho=1,Go=2,Vo=3,jr=4,Wo=5,Xo=6,qo=7,lu=300,si=301,Ei=302,Ar=303,Lr=304,Ya=1e3,Bn=1001,Za=1002,St=1003,ia=1004,Il=1005,Xt=1006,Dh=1007,Ti=1008,cn=1009,cu=1010,uu=1011,ws=1012,Yo=1013,Rn=1014,jt=1015,kt=1016,Zo=1017,Ko=1018,$i=1020,hu=35902,fu=35899,du=1021,pu=1022,_n=1023,Xn=1026,On=1027,jo=1028,Jo=1029,ri=1030,Qo=1031,$o=1033,Rr=33776,Cr=33777,Pr=33778,Dr=33779,Ka=35840,ja=35841,Ja=35842,Qa=35843,$a=36196,eo=37492,to=37496,no=37488,io=37489,Br=37490,so=37491,ro=37808,ao=37809,oo=37810,lo=37811,co=37812,uo=37813,ho=37814,fo=37815,po=37816,mo=37817,go=37818,xo=37819,vo=37820,_o=37821,Mo=36492,So=36494,yo=36495,bo=36283,Eo=36284,zr=36285,To=36286,Nh=3200,wo=0,Uh=1,$n="",tn="srgb",kr="srgb-linear",Hr="linear",ft="srgb",sa=7680,Ih=519,Fh=512,Oh=513,Bh=514,mu=515,zh=516,kh=517,gu=518,xu=519,Hh=35044,Fl="300 es",Mn=2e3,As=2001;function Gh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vh(){const n=Gr("canvas");return n.style.display="block",n}const Ol={};function Bl(...n){const e="THREE."+n.shift();console.log(e,...n)}function vu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=vu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=vu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zn(...n){const e=n.join(" ");e in Ol||(Ol[e]=!0,Ge(...n))}function Wh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Xh={[ka]:ka,[Ga]:Xa,[Va]:Va,[Ts]:Wa,[Ha]:Ha,[Xa]:Ga,[qa]:qa,[Wa]:Ts};class ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const bs=Math.PI/180,Ls=180/Math.PI;function is(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function el(n,e){return(n%e+e)%e}function qh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Yh(n,e,t){return n!==e?(t-n)/(e-n):0}function Es(n,e,t){return(1-t)*n+t*e}function Zh(n,e,t,i){return Es(n,e,1-Math.exp(-t*i))}function Kh(n,e=1){return e-Math.abs(el(n,e*2)-e)}function jh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Jh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Qh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function $h(n,e){return n+Math.random()*(e-n)}function ef(n){return n*(.5-Math.random())}function tf(n){n!==void 0&&(zl=n);let e=zl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nf(n){return n*bs}function sf(n){return n*Ls}function rf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function af(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Vr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function of(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),x=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*p,l*x,o*c);break;case"YXY":n.set(l*x,o*u,l*p,o*c);break;case"ZYZ":n.set(l*p,l*x,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Mu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Zi={DEG2RAD:bs,RAD2DEG:Ls,generateUUID:is,clamp:Ze,euclideanModulo:el,mapLinear:qh,inverseLerp:Yh,lerp:Es,damp:Zh,pingpong:Kh,smoothstep:jh,smootherstep:Jh,randInt:Qh,randFloat:$h,randFloatSpread:ef,seededRandom:tf,degToRad:nf,radToDeg:sf,isPowerOfTwo:rf,ceilPowerOfTwo:af,floorPowerOfTwo:Vr,setQuaternionFromProperEuler:of,normalize:Mu,denormalize:_u},vl=class vl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vl.prototype.isVector2=!0;let Ae=vl;class ai{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],x=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==x||u!==p){let g=l*h+c*x+u*p+d*y;g<0&&(h=-h,x=-x,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){const _=Math.acos(g),P=Math.sin(_);m=Math.sin(m*_)/P,o=Math.sin(o*_)/P,l=l*m+h*o,c=c*m+x*o,u=u*m+p*o,d=d*m+y*o}else{l=l*m+h*o,c=c*m+x*o,u=u*m+p*o,d=d*m+y*o;const _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],x=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*x-c*h,e[t+1]=l*p+u*h+c*d-o*x,e[t+2]=c*p+u*x+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),x=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d-h*x*p;break;case"YXZ":this._x=h*u*d+c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d+h*x*p;break;case"ZXY":this._x=h*u*d-c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d-h*x*p;break;case"ZYX":this._x=h*u*d-c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d+h*x*p;break;case"YZX":this._x=h*u*d+c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d-h*x*p;break;case"XZY":this._x=h*u*d-c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d+h*x*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(i>o&&i>d){const x=2*Math.sqrt(1+i-o-d);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>d){const x=2*Math.sqrt(1+o-i-d);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{const x=2*Math.sqrt(1+d-i-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _l=class _l{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ra.copy(this).projectOnVector(e),this.sub(ra)}reflect(e){return this.sub(ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_l.prototype.isVector3=!0;let Z=_l;const ra=new Z,kl=new ai,Ml=class Ml{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],x=i[5],p=i[8],y=s[0],g=s[3],m=s[6],_=s[1],P=s[4],b=s[7],D=s[2],w=s[5],f=s[8];return r[0]=a*y+o*_+l*D,r[3]=a*g+o*P+l*w,r[6]=a*m+o*b+l*f,r[1]=c*y+u*_+d*D,r[4]=c*g+u*P+d*w,r[7]=c*m+u*b+d*f,r[2]=h*y+x*_+p*D,r[5]=h*g+x*P+p*w,r[8]=h*m+x*b+p*f,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,x=c*r-a*l,p=t*d+i*h+s*x;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/p;return e[0]=d*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=x*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(aa.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ml.prototype.isMatrix3=!0;let We=Ml;const aa=new We,Hl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){const n={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kr]:{primaries:e,whitePoint:i,transfer:Hr,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}const $e=lf();function Vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ci;class cf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ci===void 0&&(Ci=Gr("canvas")),Ci.width=e.width,Ci.height=e.height;const s=Ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ci}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vn(t[i]/255)*255):t[i]=Vn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uf=0;class nl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oa(s[a].image)):r.push(oa(s[a]))}else r=oa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let hf=0;const la=new Z;class Ft extends ui{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=Bn,s=Bn,r=Xt,a=Ti,o=_n,l=cn,c=Ft.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=is(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ya:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ya:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=lu;Ft.DEFAULT_ANISOTROPY=1;const Sl=class Sl{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ze(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],x=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(c+1)/2,b=(x+1)/2,D=(m+1)/2,w=(u+h)/4,f=(d+y)/4,S=(p+g)/4;return P>b&&P>D?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=w/i,r=f/i):b>D?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=S/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=f/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-y)/_,this.z=(h-u)/_,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sl.prototype.isVector4=!0;let dt=Sl;class ff extends ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ft({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ot extends ff{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Su extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Kr=class Kr{constructor(e,t,i,s,r,a,o,l,c,u,d,h,x,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,x,p,y,g)}set(e,t,i,s,r,a,o,l,c,u,d,h,x,p,y,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=x,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,x=a*d,p=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=x+p*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=p+x*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,x=l*d,p=c*u,y=c*d;t[0]=h+y*o,t[4]=p*o-x,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=x*o-p,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,x=l*d,p=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=p+x*o,t[1]=x+p*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,x=a*d,p=o*u,y=o*d;t[0]=l*u,t[4]=p*c-x,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=x*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,x=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=p*d+x,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=x*d+p,t[10]=h-y*d}else if(e.order==="XZY"){const h=a*l,x=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=x*d-p,t[2]=p*d-x,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pf,e,mf)}lookAt(e,t,i){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),Yn.crossVectors(i,an),Yn.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Yn.crossVectors(i,an)),Yn.normalize(),Gs.crossVectors(an,Yn),s[0]=Yn.x,s[4]=Gs.x,s[8]=an.x,s[1]=Yn.y,s[5]=Gs.y,s[9]=an.y,s[2]=Yn.z,s[6]=Gs.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],x=i[13],p=i[2],y=i[6],g=i[10],m=i[14],_=i[3],P=i[7],b=i[11],D=i[15],w=s[0],f=s[4],S=s[8],L=s[12],E=s[1],B=s[5],U=s[9],I=s[13],G=s[2],H=s[6],K=s[10],C=s[14],O=s[3],V=s[7],Y=s[11],ne=s[15];return r[0]=a*w+o*E+l*G+c*O,r[4]=a*f+o*B+l*H+c*V,r[8]=a*S+o*U+l*K+c*Y,r[12]=a*L+o*I+l*C+c*ne,r[1]=u*w+d*E+h*G+x*O,r[5]=u*f+d*B+h*H+x*V,r[9]=u*S+d*U+h*K+x*Y,r[13]=u*L+d*I+h*C+x*ne,r[2]=p*w+y*E+g*G+m*O,r[6]=p*f+y*B+g*H+m*V,r[10]=p*S+y*U+g*K+m*Y,r[14]=p*L+y*I+g*C+m*ne,r[3]=_*w+P*E+b*G+D*O,r[7]=_*f+P*B+b*H+D*V,r[11]=_*S+P*U+b*K+D*Y,r[15]=_*L+P*I+b*C+D*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],x=e[14],p=e[3],y=e[7],g=e[11],m=e[15],_=l*x-c*h,P=o*x-c*d,b=o*h-l*d,D=a*x-c*u,w=a*h-l*u,f=a*d-o*u;return t*(y*_-g*P+m*b)-i*(p*_-g*D+m*w)+s*(p*P-y*D+m*f)-r*(p*b-y*w+g*f)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],x=e[11],p=e[12],y=e[13],g=e[14],m=e[15],_=t*o-i*a,P=t*l-s*a,b=t*c-r*a,D=i*l-s*o,w=i*c-r*o,f=s*c-r*l,S=u*y-d*p,L=u*g-h*p,E=u*m-x*p,B=d*g-h*y,U=d*m-x*y,I=h*m-x*g,G=_*I-P*U+b*B+D*E-w*L+f*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/G;return e[0]=(o*I-l*U+c*B)*H,e[1]=(s*U-i*I-r*B)*H,e[2]=(y*f-g*w+m*D)*H,e[3]=(h*w-d*f-x*D)*H,e[4]=(l*E-a*I-c*L)*H,e[5]=(t*I-s*E+r*L)*H,e[6]=(g*b-p*f-m*P)*H,e[7]=(u*f-h*b+x*P)*H,e[8]=(a*U-o*E+c*S)*H,e[9]=(i*E-t*U-r*S)*H,e[10]=(p*w-y*b+m*_)*H,e[11]=(d*b-u*w-x*_)*H,e[12]=(o*L-a*B-l*S)*H,e[13]=(t*B-i*L+s*S)*H,e[14]=(y*P-p*D-g*_)*H,e[15]=(u*D-d*P+h*_)*H,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,x=r*u,p=r*d,y=a*u,g=a*d,m=o*d,_=l*c,P=l*u,b=l*d,D=i.x,w=i.y,f=i.z;return s[0]=(1-(y+m))*D,s[1]=(x+b)*D,s[2]=(p-P)*D,s[3]=0,s[4]=(x-b)*w,s[5]=(1-(h+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+P)*f,s[9]=(g-_)*f,s[10]=(1-(h+y))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),l=Pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pn.copy(this);const c=1/a,u=1/o,d=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,t.setFromRotationMatrix(pn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),x=(i+s)/(i-s);let p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Mn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===As)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),x=-(i+s)/(i-s);let p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Mn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===As)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Kr.prototype.isMatrix4=!0;let nt=Kr;const Pi=new Z,pn=new nt,pf=new Z(0,0,0),mf=new Z(1,1,1),Yn=new Z,Gs=new Z,an=new Z,Vl=new nt,Wl=new ai;class oi{constructor(e=0,t=0,i=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class il{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gf=0;const Xl=new Z,Di=new ai,Pn=new nt,Vs=new Z,cs=new Z,xf=new Z,vf=new ai,ql=new Z(1,0,0),Yl=new Z(0,1,0),Zl=new Z(0,0,1),Kl={type:"added"},_f={type:"removed"},Ni={type:"childadded",child:null},ca={type:"childremoved",child:null};let ua=!0,ha=!0;class rn extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new Z,t=new oi,i=new ai,s=new Z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new We}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=ua,this.matrixWorldAutoUpdate=ha,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Yl,e)}rotateZ(e){return this.rotateOnAxis(Zl,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Yl,e)}translateZ(e){return this.translateOnAxis(Zl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vs.copy(e):Vs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(cs,Vs,this.up):Pn.lookAt(Vs,cs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Pn),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kl),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_f),ca.child=e,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kl),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),x=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),x.length>0&&(i.animations=x),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ha}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ha=e}}rn.DEFAULT_UP=new Z(0,1,0);class nn extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mf={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),x=.02,p=.005;c.inputState.pinching&&h>x+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=x-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},mi={h:0,s:0,l:0};function da(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=el(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=da(a,r,e+1/3),this.g=da(a,r,e),this.b=da(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){const i=yu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return $e.workingToColorSpace(Wt.copy(this),e),Math.round(Ze(Wt.r*255,0,255))*65536+Math.round(Ze(Wt.g*255,0,255))*256+Math.round(Ze(Wt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=tn){$e.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,s=Wt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(mi),mn.s===0&&(mn.h=mi.h),mi.s===0&&(mi.h=mn.h);const i=Es(mn.h,mi.h,t),s=Es(mn.s,mi.s,t),r=Es(mn.l,mi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Ve;Ve.NAMES=yu;class sl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new sl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ws extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gn=new Z,Dn=new Z,pa=new Z,Nn=new Z,Ui=new Z,Ii=new Z,jl=new Z,ma=new Z,ga=new Z,xa=new Z,va=new dt,_a=new dt,Ma=new dt;class ei{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gn.subVectors(s,t),Dn.subVectors(i,t),pa.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(Dn),l=gn.dot(pa),c=Dn.dot(Dn),u=Dn.dot(pa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,x=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-x-p,p,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return va.setScalar(0),_a.setScalar(0),Ma.setScalar(0),va.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,i),Ma.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(va,r.x),a.addScaledVector(_a,r.y),a.addScaledVector(Ma,r.z),a}static isFrontFacing(e,t,i,s){return gn.subVectors(i,t),Dn.subVectors(e,t),gn.cross(Dn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),gn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ei.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ui.subVectors(s,i),Ii.subVectors(r,i),ma.subVectors(e,i);const l=Ui.dot(ma),c=Ii.dot(ma);if(l<=0&&c<=0)return t.copy(i);ga.subVectors(e,s);const u=Ui.dot(ga),d=Ii.dot(ga);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ui,a);xa.subVectors(e,r);const x=Ui.dot(xa),p=Ii.dot(xa);if(p>=0&&x<=p)return t.copy(r);const y=x*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ii,o);const g=u*p-x*d;if(g<=0&&d-u>=0&&x-p>=0)return jl.subVectors(r,s),o=(d-u)/(d-u+(x-p)),t.copy(s).addScaledVector(jl,o);const m=1/(g+y+h);return a=y*m,o=h*m,t.copy(i).addScaledVector(Ui,a).addScaledVector(Ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Li{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xs.copy(i.boundingBox)),Xs.applyMatrix4(e.matrixWorld),this.union(Xs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(us),qs.subVectors(this.max,us),Fi.subVectors(e.a,us),Oi.subVectors(e.b,us),Bi.subVectors(e.c,us),!Sa(Sf,Fi,Oi,Bi,qs)))return!1;Zn.subVectors(Oi,Fi),Kn.subVectors(Bi,Oi),gi.subVectors(Fi,Bi);let t=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-gi.z,gi.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,gi.z,0,-gi.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-gi.y,gi.x,0];return Sa(t,Fi,Oi,Bi,qs)?(Ys.crossVectors(Zn,Kn),t=[Ys.x,Ys.y,Ys.z],Sa(t,Fi,Oi,Bi,qs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],xn=new Z,Xs=new Li,Fi=new Z,Oi=new Z,Bi=new Z,Zn=new Z,Kn=new Z,gi=new Z,us=new Z,qs=new Z,Ys=new Z,xi=new Z,Sf=[1,0,0,0,1,0,0,0,1];function Sa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xi.fromArray(n,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),u=i.dot(xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Lt=new Z,Zs=new Ae;let yf=0;class at extends ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hh,this.updateRanges=[],this.gpuType=jt,this.version=0,this._normalizationScale=e!==void 0?tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_u(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mu(e,this.array)}}class bu extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Eu extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ot extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}}const bf=new Li,hs=new Z,ya=new Z;class ss{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):bf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);const t=hs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(hs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(ya)),this.expandByPoint(hs.copy(e.center).sub(ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ef=0;const un=new nt,ba=new rn,zi=new Z,on=new Li,fs=new Li,yn=new Z,Ks=new Z,js=new Z;class yt extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?Eu:bu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ks.addVectors(this.boundingBox.min,on.min),js.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ks),this.boundingBox.expandByPoint(js)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ks.addVectors(on.min,fs.min),js.addVectors(on.max,fs.max),on.expandByPoint(Ks),on.expandByPoint(js)):(on.expandByPoint(fs.min),on.expandByPoint(fs.max))}on.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(e,c),yn.add(zi)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new at(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new Z,l[L]=new Z;const u=new Z,d=new Z,h=new Z,x=new Ae,p=new Ae,y=new Ae,g=new Z,m=new Z;function _(L,E,B){c[L]=c[E]=c[B]=1,u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,B),x.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),y.fromBufferAttribute(r,B),d.sub(u),h.sub(u),p.sub(x),y.sub(x);const U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(U),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(U),o[L].add(g),o[E].add(g),o[B].add(g),l[L].add(m),l[E].add(m),l[B].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let L=0,E=P.length;L<E;++L){const B=P[L],U=B.start,I=B.count;for(let G=U,H=Math.min(e.count,U+I);G<H;G+=3)_(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new Z,D=new Z,w=new Z,f=new Z;function S(L){w.fromBufferAttribute(s,L),f.copy(w);const E=o[L];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),D.crossVectors(f,E);const U=D.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,U)}for(let L=0,E=i.count;L<E;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,x=i.count;h<x;h++)i.setXYZ(h,0,0,0);const s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(e)for(let h=0,x=e.count;h<x;h+=3){const p=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,x=t.count;h<x;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let x=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*u;for(let m=0;m<u;m++)h[p++]=c[x++]}return new at(h,u,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],x=e(h,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const x=c[d];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,x=d.length;h<x;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ea=new Z,Tf=new Z,wf=new We;class wn{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ea.subVectors(i,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ea),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||wf.getNormalMatrix(e),s=this.coplanarPoint(Ea).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Af=0;class rs extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=is(),this.name="",this.type="Material",this.blending=ys,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const In=new Z,Ta=new Z,Js=new Z,Qs=new Z;class Jr{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ta.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),Qs.copy(this.origin).sub(Ta);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Js),o=Qs.dot(this.direction),l=-Qs.dot(Js),c=Qs.lengthSq(),u=Math.abs(1-a*a);let d,h,x,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){const y=1/u;d*=y,h*=y,x=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),x=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),x=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ta).addScaledVector(Js,h),x}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);const i=In.dot(this.direction),s=In.dot(In)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,x=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=i.x-a.x,_=i.y-a.y,P=i.z-a.z,b=Math.abs(l),D=Math.abs(c),w=Math.abs(u);let f,S,L,E,B,U,I,G,H,K,C,O;if(b>=D&&b>=w?(L=l,U=d,H=p,O=m,l>=0?(f=c,S=u,E=h,B=x,I=y,G=g,K=_,C=P):(f=u,S=c,E=x,B=h,I=g,G=y,K=P,C=_)):D>=w?(L=c,U=h,H=y,O=_,c>=0?(f=u,S=l,E=x,B=d,I=g,G=p,K=P,C=m):(f=l,S=u,E=d,B=x,I=p,G=g,K=m,C=P)):(L=u,U=x,H=g,O=P,u>=0?(f=l,S=c,E=d,B=h,I=p,G=y,K=m,C=_):(f=c,S=l,E=h,B=d,I=y,G=p,K=_,C=m)),L===0)return null;const V=f/L,Y=S/L,ne=1/L,ae=E-V*U,me=B-Y*U,J=I-V*H,de=G-Y*H,pe=K-V*O,be=C-Y*O,le=pe*de-be*J,ge=ae*be-me*pe,Fe=J*me-de*ae;if(s){if(le<0||ge<0||Fe<0)return null}else if((le<0||ge<0||Fe<0)&&(le>0||ge>0||Fe>0))return null;const ce=le+ge+Fe;if(ce===0)return null;const Re=ne*(le*U+ge*H+Fe*O);return(ce>0?Re<0:Re>0)?null:this.at(Re/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rl extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jl=new nt,vi=new Jr,$s=new ss,Ql=new Z,er=new Z,tr=new Z,nr=new Z,$l=new Z,ec=new Z,tc=new Z,ir=new Ae,sr=new Ae,rr=new Ae,wa=new dt,ar=new dt,nc=new Z,or=new Z;class vt extends rn{constructor(e=new yt,t=new rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){ar.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(wa.fromBufferAttribute(a[c],t),o?ar.addScaledVector(wa,d):ar.addScaledVector(wa.sub(i),d))}i.add(ar)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!($s.containsPoint(vi.origin)===!1&&(vi.intersectSphere($s,Ql)===null||vi.origin.distanceToSquared(Ql)>(e.far-e.near)**2))&&(Jl.copy(r).invert(),vi.copy(e.ray).applyMatrix4(Jl),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){const g=h[p],m=a[g.materialIndex],_=Math.max(g.start,x.start),P=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let b=_,D=P;b<D;b+=3){const w=o.getX(b),f=o.getX(b+1),S=o.getX(b+2);s=lr(this,m,e,i,c,u,d,w,f,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let g=p,m=y;g<m;g+=3){const _=o.getX(g),P=o.getX(g+1),b=o.getX(g+2);s=lr(this,a,e,i,c,u,d,_,P,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){const g=h[p],m=a[g.materialIndex],_=Math.max(g.start,x.start),P=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let b=_,D=P;b<D;b+=3){const w=b,f=b+1,S=b+2;s=lr(this,m,e,i,c,u,d,w,f,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let g=p,m=y;g<m;g+=3){const _=g,P=g+1,b=g+2;s=lr(this,a,e,i,c,u,d,_,P,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Lf(n,e,t,i,s,r,a,o){let l;if(e.side===Jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;or.copy(o),or.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(or);return c<t.near||c>t.far?null:{distance:c,point:or.clone(),object:n}}function lr(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,er),n.getVertexAttribute("position",l,tr),n.getVertexAttribute("position",c,nr);const u=Lf(n,e,t,i,er,tr,nr,nc);if(u){const d=new Z;ei.getBarycoord(nc,er,tr,nr,d),s&&(n.getVertexAttribute("uv",o,ir),n.getVertexAttribute("uv",l,sr),n.getVertexAttribute("uv",c,rr),u.uv=new Ae().addScaledVector(ir,d.x).addScaledVector(sr,d.y).addScaledVector(rr,d.z)),r&&(n.getVertexAttribute("uv1",o,ir),n.getVertexAttribute("uv1",l,sr),n.getVertexAttribute("uv1",c,rr),u.uv1=new Ae().addScaledVector(ir,d.x).addScaledVector(sr,d.y).addScaledVector(rr,d.z)),a&&(n.getVertexAttribute("normal",o,$l),n.getVertexAttribute("normal",l,ec),n.getVertexAttribute("normal",c,tc),u.normal=new Z().addScaledVector($l,d.x).addScaledVector(ec,d.y).addScaledVector(tc,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new Z,materialIndex:0};ei.getNormal(er,tr,nr,h.normal),u.face=h,u.barycoord=d}return u}class Os extends Ft{constructor(e=null,t=1,i=1,s,r,a,o,l,c=St,u=St,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rs extends at{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ki=new nt,ic=new nt,cr=[],sc=new Li,Rf=new nt,ds=new vt,ps=new ss;class Nr extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ki),sc.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(sc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ki),ps.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(i),e.ray.intersectsSphere(ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ki),ic.multiplyMatrices(i,ki),ds.matrixWorld=ic,ds.raycast(e,cr);for(let a=0,o=cr.length;a<o;a++){const l=cr[a];l.instanceId=r,l.object=this,t.push(l)}cr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(s*this.count),s,this.count,jo,jt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const _i=new ss,Cf=new Ae(.5,.5),ur=new Z;class Cs{constructor(e=new wn,t=new wn,i=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],x=r[7],p=r[8],y=r[9],g=r[10],m=r[11],_=r[12],P=r[13],b=r[14],D=r[15];if(s[0].setComponents(c-a,x-u,m-p,D-_).normalize(),s[1].setComponents(c+a,x+u,m+p,D+_).normalize(),s[2].setComponents(c+o,x+d,m+y,D+P).normalize(),s[3].setComponents(c-o,x-d,m-y,D-P).normalize(),i)s[4].setComponents(l,h,g,b).normalize(),s[5].setComponents(c-l,x-h,m-g,D-b).normalize();else if(s[4].setComponents(c-l,x-h,m-g,D-b).normalize(),t===Mn)s[5].setComponents(c+l,x+h,m+g,D+b).normalize();else if(t===As)s[5].setComponents(l,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=Cf.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ur.x=s.normal.x>0?e.max.x:e.min.x,ur.y=s.normal.y>0?e.max.y:e.min.y,ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ur)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const rc=new nt;class al{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Cs),i[s].setFromProjectionMatrix(rc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new al().copy(this)}}class Tu extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ac=new nt,Ao=new Jr,hr=new ss,fr=new Z;class Pf extends rn{constructor(e=new yt,t=new Tu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,e.ray.intersectsSphere(hr)===!1)return;ac.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(ac);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let p=h,y=x;p<y;p++){const g=c.getX(p);fr.fromBufferAttribute(d,g),oc(fr,g,l,s,e,t,this)}}else{const h=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let p=h,y=x;p<y;p++)fr.fromBufferAttribute(d,p),oc(fr,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function oc(n,e,t,i,s,r,a){const o=Ao.distanceSqToPoint(n);if(o<t){const l=new Z;Ao.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wu extends Ft{constructor(e=[],t=si,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Au extends Ft{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wi extends Ft{constructor(e,t,i=Rn,s,r,a,o=St,l=St,c,u=Xn,d=1){if(u!==Xn&&u!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Lu extends wi{constructor(e,t=Rn,i=si,s,r,a=St,o=St,l,c=Xn){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ru extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class li extends yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,x=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function p(y,g,m,_,P,b,D,w,f,S,L){const E=b/f,B=D/S,U=b/2,I=D/2,G=w/2,H=f+1,K=S+1;let C=0,O=0;const V=new Z;for(let Y=0;Y<K;Y++){const ne=Y*B-I;for(let ae=0;ae<H;ae++){const me=ae*E-U;V[y]=me*_,V[g]=ne*P,V[m]=G,c.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[m]=w>0?1:-1,u.push(V.x,V.y,V.z),d.push(ae/f),d.push(1-Y/S),C+=1}}for(let Y=0;Y<S;Y++)for(let ne=0;ne<f;ne++){const ae=h+ne+H*Y,me=h+ne+H*(Y+1),J=h+(ne+1)+H*(Y+1),de=h+(ne+1)+H*Y;l.push(ae,me,de),l.push(me,J,de),O+=6}o.addGroup(x,O,L),x+=O,h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ol extends yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new Z,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const x=i+d/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ni extends yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],x=[];let p=0;const y=[],g=i/2;let m=0;_(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(x,2));function _(){const b=new Z,D=new Z;let w=0;const f=(t-e)/i;for(let S=0;S<=r;S++){const L=[],E=S/r,B=E*(t-e)+e;for(let U=0;U<=s;U++){const I=U/s,G=I*l+o,H=Math.sin(G),K=Math.cos(G);D.x=B*H,D.y=-E*i+g,D.z=B*K,d.push(D.x,D.y,D.z),b.set(H,f,K).normalize(),h.push(b.x,b.y,b.z),x.push(I,1-E),L.push(p++)}y.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){const E=y[L][S],B=y[L+1][S],U=y[L+1][S+1],I=y[L][S+1];(e>0||L!==0)&&(u.push(E,B,I),w+=3),(t>0||L!==r-1)&&(u.push(B,U,I),w+=3)}c.addGroup(m,w,0),m+=w}function P(b){const D=p,w=new Ae,f=new Z;let S=0;const L=b===!0?e:t,E=b===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*E,0),h.push(0,E,0),x.push(.5,.5),p++;const B=p;for(let U=0;U<=s;U++){const G=U/s*l+o,H=Math.cos(G),K=Math.sin(G);f.x=L*K,f.y=g*E,f.z=L*H,d.push(f.x,f.y,f.z),h.push(0,E,0),w.x=H*.5+.5,w.y=K*.5*E+.5,x.push(w.x,w.y),p++}for(let U=0;U<s;U++){const I=D+U,G=B+U;b===!0?u.push(G,G+1,I):u.push(G+1,G,I),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ll extends yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const P=new Z,b=new Z,D=new Z;for(let w=0;w<t.length;w+=3)x(t[w+0],P),x(t[w+1],b),x(t[w+2],D),l(P,b,D,_)}function l(_,P,b,D){const w=D+1,f=[];for(let S=0;S<=w;S++){f[S]=[];const L=_.clone().lerp(b,S/w),E=P.clone().lerp(b,S/w),B=w-S;for(let U=0;U<=B;U++)U===0&&S===w?f[S][U]=L:f[S][U]=L.clone().lerp(E,U/B)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){const E=Math.floor(L/2);L%2===0?(h(f[S][E+1]),h(f[S+1][E]),h(f[S][E])):(h(f[S][E+1]),h(f[S+1][E+1]),h(f[S+1][E]))}}function c(_){const P=new Z;for(let b=0;b<r.length;b+=3)P.x=r[b+0],P.y=r[b+1],P.z=r[b+2],P.normalize().multiplyScalar(_),r[b+0]=P.x,r[b+1]=P.y,r[b+2]=P.z}function u(){const _=new Z;for(let P=0;P<r.length;P+=3){_.x=r[P+0],_.y=r[P+1],_.z=r[P+2];const b=g(_)/2/Math.PI+.5,D=m(_)/Math.PI+.5;a.push(b,1-D)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){const P=a[_+0],b=a[_+2],D=a[_+4],w=Math.max(P,b,D),f=Math.min(P,b,D);w>.9&&f<.1&&(P<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),D<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function x(_,P){const b=_*3;P.x=e[b+0],P.y=e[b+1],P.z=e[b+2]}function p(){const _=new Z,P=new Z,b=new Z,D=new Z,w=new Ae,f=new Ae,S=new Ae;for(let L=0,E=0;L<r.length;L+=9,E+=6){_.set(r[L+0],r[L+1],r[L+2]),P.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),w.set(a[E+0],a[E+1]),f.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),D.copy(_).add(P).add(b).divideScalar(3);const B=g(D);y(w,E+0,_,B),y(f,E+2,P,B),y(S,E+4,b,B)}}function y(_,P,b,D){D<0&&_.x===1&&(a[P]=_.x-1),b.x===0&&b.z===0&&(a[P]=D/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.vertices,e.indices,e.radius,e.detail)}}class cl extends ll{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cl(e.radius,e.detail)}}class ci extends yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,x=[],p=[],y=[],g=[];for(let m=0;m<u;m++){const _=m*h-a;for(let P=0;P<c;P++){const b=P*d-r;p.push(b,-_,0),y.push(0,0,1),g.push(P/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const P=_+c*m,b=_+c*(m+1),D=_+1+c*(m+1),w=_+1+c*m;x.push(P,b,w),x.push(b,D,w)}this.setIndex(x),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class ul extends yt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/s,x=new Z,p=new Ae;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){const m=r+g/i*a;x.x=d*Math.cos(m),x.y=d*Math.sin(m),l.push(x.x,x.y,x.z),c.push(0,0,1),p.x=(x.x/t+1)/2,p.y=(x.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let y=0;y<s;y++){const g=y*(i+1);for(let m=0;m<i;m++){const _=m+g,P=_,b=_+i+1,D=_+i+2,w=_+1;o.push(P,b,w),o.push(b,D,w)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class hl extends yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new Z,h=new Z,x=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){const _=[],P=m/i,b=a+P*o,D=e*Math.cos(b),w=Math.sqrt(e*e-D*D);let f=0;m===0&&a===0?f=.5/t:m===i&&l===Math.PI&&(f=-.5/t);for(let S=0;S<=t;S++){const L=S/t,E=s+L*r;d.x=-w*Math.cos(E),d.y=D,d.z=w*Math.sin(E),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(L+f,1-P),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){const P=u[m][_+1],b=u[m][_],D=u[m+1][_],w=u[m+1][_+1];(m!==0||a>0)&&x.push(P,b,w),(m!==i-1||l<Math.PI)&&x.push(b,D,w)}this.setIndex(x),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function es(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(lc(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(lc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Zt(n){const e={};for(let t=0;t<n.length;t++){const i=es(n[t]);for(const s in i)e[s]=i[s]}return e}function lc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Df(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const ii={clone:es,merge:Zt};var Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wt extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Pu extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sn extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class If extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ff extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Du extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Of extends Du{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Aa=new nt,cc=new Z,uc=new Z;class Bf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;cc.setFromMatrixPosition(e.matrixWorld),t.position.copy(cc),uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Aa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===As||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const dr=new Z,pr=new ai,bn=new Z;class Nu extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dr,pr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dr,pr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(dr,pr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dr,pr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const jn=new Z,hc=new Ae,fc=new Ae;class vn extends Nu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,hc,fc),t.subVectors(fc,hc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class fl extends Nu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class zf extends Bf{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kf extends Du{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new zf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Hf extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Hi=-90,Gi=1;class dl extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(Hi,Gi,e,t);s.layers=this.layers,this.add(s);const r=new vn(Hi,Gi,e,t);r.layers=this.layers,this.add(r);const a=new vn(Hi,Gi,e,t);a.layers=this.layers,this.add(a);const o=new vn(Hi,Gi,e,t);o.layers=this.layers,this.add(o);const l=new vn(Hi,Gi,e,t);l.layers=this.layers,this.add(l);const c=new vn(Hi,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,x),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Gf extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Vf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Wf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Wf(){this._document.hidden===!1&&this.reset()}const dc=new nt;class Xf{constructor(e,t,i=0,s=1/0){this.ray=new Jr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dc),this}intersectObject(e,t=!0,i=[]){return Lo(e,this,i,t),i.sort(pc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Lo(e[s],this,i,t);return i.sort(pc),i}}function pc(n,e){return n.distance-e.distance}function Lo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Lo(r[a],e,t,!0)}}class mc{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class qf extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function gc(n,e,t,i){const s=Yf(i);switch(t){case du:return n*e;case jo:return n*e/s.components*s.byteLength;case Jo:return n*e/s.components*s.byteLength;case ri:return n*e*2/s.components*s.byteLength;case Qo:return n*e*2/s.components*s.byteLength;case pu:return n*e*3/s.components*s.byteLength;case _n:return n*e*4/s.components*s.byteLength;case $o:return n*e*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:case Qa:return Math.max(n,16)*Math.max(e,8)/4;case Ka:case Ja:return Math.max(n,8)*Math.max(e,8)/2;case $a:case eo:case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:case Br:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case co:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ho:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _o:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mo:case So:case yo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bo:case Eo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zr:case To:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yf(n){switch(n){case cn:case cu:return{byteLength:1,components:1};case ws:case uu:case kt:return{byteLength:2,components:1};case Zo:case Ko:return{byteLength:2,components:4};case Rn:case Yo:case jt:return{byteLength:4,components:1};case hu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zf(n){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,h=u.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let x=0;for(let p=1;p<h.length;p++){const y=h[x],g=h[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++x,h[x]=g)}h.length=x+1;for(let p=0,y=h.length;p<y;p++){const g=h[p];n.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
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
#endif`,nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,id=`#ifdef USE_BATCHING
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
#endif`,sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ld=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,_d=`vec3 transformedNormal = objectNormal;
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
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wd=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kd=`#ifdef USE_ANISOTROPY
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
#endif`,Hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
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
#endif`,qd=`uniform sampler2D dfgLUT;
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
}`,Yd=`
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Np=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform float backgroundBlurriness;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,ym=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,wm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Kf,alphahash_pars_fragment:jf,alphamap_fragment:Jf,alphamap_pars_fragment:Qf,alphatest_fragment:$f,alphatest_pars_fragment:ed,aomap_fragment:td,aomap_pars_fragment:nd,batching_pars_vertex:id,batching_vertex:sd,begin_vertex:rd,beginnormal_vertex:ad,bsdfs:od,iridescence_fragment:ld,bumpmap_pars_fragment:cd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:fd,clipping_planes_vertex:dd,color_fragment:pd,color_pars_fragment:md,color_pars_vertex:gd,color_vertex:xd,common:vd,defaultnormal_vertex:_d,displacementmap_pars_vertex:Md,displacementmap_vertex:Sd,emissivemap_fragment:yd,emissivemap_pars_fragment:bd,colorspace_fragment:Ed,colorspace_pars_fragment:Td,envmap_fragment:wd,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Ld,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:kd,envmap_vertex:Cd,fog_vertex:Pd,fog_pars_vertex:Dd,fog_fragment:Nd,fog_pars_fragment:Ud,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Fd,lights_lambert_fragment:Od,lights_lambert_pars_fragment:Bd,lights_pars_begin:zd,lights_toon_fragment:Hd,lights_toon_pars_fragment:Gd,lights_phong_fragment:Vd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Xd,lights_physical_pars_fragment:qd,lights_fragment_begin:Yd,lights_fragment_maps:Zd,lights_fragment_end:Kd,lightprobes_pars_fragment:jd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Qd,logdepthbuf_pars_vertex:$d,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:up,morphtarget_vertex:hp,normal_fragment_begin:fp,normal_fragment_maps:dp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:Sp,opaque_fragment:yp,packing:bp,premultiplied_alpha_fragment:Ep,project_vertex:Tp,dithering_fragment:wp,dithering_pars_fragment:Ap,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Np,skinbase_vertex:Up,skinning_pars_vertex:Ip,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:kp,tonemapping_pars_fragment:Hp,transmission_fragment:Gp,transmission_pars_fragment:Vp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:Zp,background_frag:Kp,backgroundCube_vert:jp,backgroundCube_frag:Jp,cube_vert:Qp,cube_frag:$p,depth_vert:em,depth_frag:tm,distance_vert:nm,distance_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:um,meshlambert_frag:hm,meshmatcap_vert:fm,meshmatcap_frag:dm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:xm,meshphysical_vert:vm,meshphysical_frag:_m,meshtoon_vert:Mm,meshtoon_frag:Sm,points_vert:ym,points_frag:bm,shadow_vert:Em,shadow_frag:Tm,sprite_vert:wm,sprite_frag:Am};class pl extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:yi});r.uniforms.tEquirect.value=t;const a=new vt(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Xt),new dl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Iu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dl(1,10,null),this._boxMesh=new vt(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===si||e.mapping===Ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Wr(n,e,t){return new pl(n,{minFilter:Ti,generateMipmaps:e,type:kt,colorSpace:kr,depthBuffer:t})}function as(n,e,t){return new wt({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Jt,blending:yi,depthTest:!1,depthWrite:!1})}function xc(n){return as(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vc(n){return as(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Lm=256,_c=256,Rm=512;class Cm{constructor(e){this._cubeMapGenerator=new Iu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vr(6/r),16),Lm),o=Math.min(2*a,_c),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Wr(a,!1,!1),i.texture.minFilter=Xt);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pm());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===si||e.mapping===Ei?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vr(s),_c),Rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Pm(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ee={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},An={basic:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Zt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Zt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Zt([Ee.points,Ee.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Zt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Zt([Ee.common,Ee.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Zt([Ee.sprite,Ee.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Zt([Ee.common,Ee.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Zt([Ee.lights,Ee.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};An.physical={uniforms:Zt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const mr={r:0,b:0,g:0},Dm=new nt,Fu=new We;Fu.set(-1,0,0,0,1,0,0,0,1);function Nm(n,e,t,i,s,r){const a=new Ve(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null,x=new WeakMap,p=null;function y(D){let w=D.isScene===!0?D.background:null;if(w&&w.isTexture){const f=w.mapping;(f===si||f===Ei||f===Ar||f===Lr)&&D.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(D):w=e.get(w)}return w}function g(D){const w=D.background;let f=x.get(D);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(D,f));const S=D.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==S){const L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Cm(n)),f.renderTarget=p.fromTexture(w,S,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function m(D){let w=!1;const f=y(D);f===null?P(a,o):f&&f.isColor&&(P(f,1),w=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(D,w){const f=y(w);f&&f.isCubeTexture?(c===void 0&&(c=new vt(new li(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:es(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fu),c.material.toneMapped=$e.getTransfer(f.colorSpace)!==ft,(u!==f||d!==f.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=f,d=f.version,h=n.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new vt(new ci(2,2),new wt({name:"BackgroundMaterial",uniforms:es(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=$e.getTransfer(f.colorSpace)!==ft,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,h=n.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function P(D,w){D.getRGB(mr,Cu(n)),t.buffers.color.setClear(mr.r,mr.g,mr.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(D,w=1){a.set(D),o=w,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,P(a,o)},render:m,addToRenderList:_,dispose:b}}function Um(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(B,U,I,G,H){let K=!1;const C=d(B,G,I,U);r!==C&&(r=C,c(r.object)),K=x(B,G,I,H),K&&p(B,G,I,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(B,U,I,G),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function d(B,U,I,G){const H=G.wireframe===!0;let K=i[U.id];K===void 0&&(K={},i[U.id]=K);const C=B.isInstancedMesh===!0?B.id:0;let O=K[C];O===void 0&&(O={},K[C]=O);let V=O[I.id];V===void 0&&(V={},O[I.id]=V);let Y=V[H];return Y===void 0&&(Y=h(l()),V[H]=Y),Y}function h(B){const U=[],I=[],G=[];for(let H=0;H<t;H++)U[H]=0,I[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:G,object:B,attributes:{},index:null}}function x(B,U,I,G){const H=r.attributes,K=U.attributes;let C=0;const O=I.getAttributes();for(const V in O)if(O[V].location>=0){const ne=H[V];let ae=K[V];if(ae===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;C++}return r.attributesNum!==C||r.index!==G}function p(B,U,I,G){const H={},K=U.attributes;let C=0;const O=I.getAttributes();for(const V in O)if(O[V].location>=0){let ne=K[V];ne===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(ne=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(ne=B.instanceColor));const ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),H[V]=ae,C++}r.attributes=H,r.attributesNum=C,r.index=G}function y(){const B=r.newAttributes;for(let U=0,I=B.length;U<I;U++)B[U]=0}function g(B){m(B,0)}function m(B,U){const I=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;I[B]=1,G[B]===0&&(n.enableVertexAttribArray(B),G[B]=1),H[B]!==U&&(n.vertexAttribDivisor(B,U),H[B]=U)}function _(){const B=r.newAttributes,U=r.enabledAttributes;for(let I=0,G=U.length;I<G;I++)U[I]!==B[I]&&(n.disableVertexAttribArray(I),U[I]=0)}function P(B,U,I,G,H,K,C){C===!0?n.vertexAttribIPointer(B,U,I,H,K):n.vertexAttribPointer(B,U,I,G,H,K)}function b(B,U,I,G){y();const H=G.attributes,K=I.getAttributes(),C=U.defaultAttributeValues;for(const O in K){const V=K[O];if(V.location>=0){let Y=H[O];if(Y===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(Y=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(Y=B.instanceColor)),Y!==void 0){const ne=Y.normalized,ae=Y.itemSize,me=e.get(Y);if(me===void 0)continue;const J=me.buffer,de=me.type,pe=me.bytesPerElement,be=de===n.INT||de===n.UNSIGNED_INT||Y.gpuType===Yo;if(Y.isInterleavedBufferAttribute){const le=Y.data,ge=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Fe=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)m(V.location+ce,le.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ce=0;ce<V.locationSize;ce++)g(V.location+ce);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ce=0;ce<V.locationSize;ce++)P(V.location+ce,ae/V.locationSize,de,ne,ge*pe,(Fe+ae/V.locationSize*ce)*pe,be)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)m(V.location+le,Y.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<V.locationSize;le++)g(V.location+le);n.bindBuffer(n.ARRAY_BUFFER,J);for(let le=0;le<V.locationSize;le++)P(V.location+le,ae/V.locationSize,de,ne,ae*pe,ae/V.locationSize*le*pe,be)}}else if(C!==void 0){const ne=C[O];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(V.location,ne);break;case 3:n.vertexAttrib3fv(V.location,ne);break;case 4:n.vertexAttrib4fv(V.location,ne);break;default:n.vertexAttrib1fv(V.location,ne)}}}}_()}function D(){L();for(const B in i){const U=i[B];for(const I in U){const G=U[I];for(const H in G){const K=G[H];for(const C in K)u(K[C].object),delete K[C];delete G[H]}}delete i[B]}}function w(B){if(i[B.id]===void 0)return;const U=i[B.id];for(const I in U){const G=U[I];for(const H in G){const K=G[H];for(const C in K)u(K[C].object),delete K[C];delete G[H]}}delete i[B.id]}function f(B){for(const U in i){const I=i[U];for(const G in I){const H=I[G];if(H[B.id]===void 0)continue;const K=H[B.id];for(const C in K)u(K[C].object),delete K[C];delete H[B.id]}}}function S(B){for(const U in i){const I=i[U],G=B.isInstancedMesh===!0?B.id:0,H=I[G];if(H!==void 0){for(const K in H){const C=H[K];for(const O in C)u(C[O].object),delete C[O];delete H[K]}delete I[G],Object.keys(I).length===0&&delete i[U]}}}function L(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function Im(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let x=0;x<u;x++)h+=c[x];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==_n&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){const S=f===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==cn&&f!==jt&&!S&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:P,maxFragmentUniforms:b,maxSamples:D,samples:w}}function Om(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new wn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const x=d.length!==0||h||i!==0||s;return s=h,i=d.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,x){const p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{const _=r?0:i,P=_*4;let b=m.clippingState||null;l.value=b,b=u(p,h,P,x);for(let D=0;D!==P;++D)b[D]=t[D];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,x,p){const y=d!==null?d.length:0;let g=null;if(y!==0){if(g=l.value,p!==!0||g===null){const m=x+y*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,b=x;P!==y;++P,b+=4)a.copy(d[P]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}const Mc=256,Bm=3,zm=20,Ou=256,Bu=16,km=3,Hm=new Z,Gm=new Ve;class Ps{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Iu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Hm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,x=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Gm));const g=new dl(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=x,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mc,Vr(e))}_fromTexture(e,t){e.mapping===si||e.mapping===Ei?this._setSize(e.image.length===0?Mc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Wr(e,!1,!1),i=Math.log2(e)-Bm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vm(),this._integrationMaterial=Wm());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bu);for(let a=0;a<=i;a++){const o=Ps.lodToRoughness(a,i);if(a>i-km)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xm());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function Vm(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function Wm(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function Xm(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zm}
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
	`)}function qm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,x=!1){return h==null?null:x?a(h):r(h)}function r(h){if(h&&h.isTexture){const x=h.mapping;if(x===Ar||x===Lr)if(e.has(h)){const p=e.get(h).texture;return o(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const y=new pl(p.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const x=h.mapping,p=x===Ar||x===Lr,y=x===si||x===Ei;if(p||y){let g=t.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Ps(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const _=h.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Ps(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,x){return x===Ar?h.mapping=si:x===Lr&&(h.mapping=Ei),h}function l(h){let x=0;const p=6;for(let y=0;y<p;y++)h[y]!==void 0&&x++;return x===p}function c(h){const x=h.target;x.removeEventListener("dispose",c);const p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function u(h){const x=h.target;x.removeEventListener("dispose",u);const p=t.get(x);p!==void 0&&(t.delete(x),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Ym(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&zn("WebGLRenderer: "+i+" extension not supported."),s}}}function Zm(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(p){const y=p.attributes;for(const g in y)e.update(y[g],n.ARRAY_BUFFER)}function d(p){const y=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const _=y!==null?y.count:g.count-1,P=g.count>=65535?Eu:bu,b=new P(Math.ceil(_/3)*6,1),D=b.array;if(y!==null){const f=y.array;m=y.version;for(let S=0,L=0;S<_;S+=3){const E=f[S+0],B=f[S+1],U=f[S+2];D[L++]=E,D[L++]=B,D[L++]=B,D[L++]=U,D[L++]=U,D[L++]=E}}else{m=g.version;for(let f=0,S=0;f<_;f+=3){const L=f+0,E=f+1,B=f+2;D[S++]=L,D[S++]=E,D[S++]=E,D[S++]=B,D[S++]=B,D[S++]=L}}b.version=m;const w=r.get(p);w&&e.remove(w),r.set(p,b)}function h(p){const y=r.get(p);if(y){const g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return r.get(p)}function x(){for(const p in s){const y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:x}}function Km(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,x){x!==0&&(n.drawElementsInstanced(i,h,r,d*a,x),t.update(h,i,x))}function u(d,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,x);let y=0;for(let g=0;g<x;g++)y+=h[g];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function jm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Jm(n,e,t){const i=new WeakMap,s=new dt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let E=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var x=E;h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],P=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),y===!0&&(b=2),g===!0&&(b=3);let D=o.attributes.position.count*b,w=1;D>e.maxTextureSize&&(w=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const f=new Float32Array(D*w*4*d),S=new Su(f,D,w,d);S.type=jt,S.needsUpdate=!0;const L=b*4;for(let B=0;B<d;B++){const U=m[B],I=_[B],G=P[B],H=D*w*4*B;for(let K=0;K<U.count;K++){const C=K*L;p===!0&&(s.fromBufferAttribute(U,K),f[H+C+0]=s.x,f[H+C+1]=s.y,f[H+C+2]=s.z,f[H+C+3]=0),y===!0&&(s.fromBufferAttribute(I,K),f[H+C+4]=s.x,f[H+C+5]=s.y,f[H+C+6]=s.z,f[H+C+7]=0),g===!0&&(s.fromBufferAttribute(G,K),f[H+C+8]=s.x,f[H+C+9]=s.y,f[H+C+10]=s.z,f[H+C+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:S,size:new Ae(D,w)},i.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const y=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Qm(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const $m={[Ho]:"LINEAR_TONE_MAPPING",[Go]:"REINHARD_TONE_MAPPING",[Vo]:"CINEON_TONE_MAPPING",[jr]:"ACES_FILMIC_TONE_MAPPING",[Xo]:"AGX_TONE_MAPPING",[qo]:"NEUTRAL_TONE_MAPPING",[Wo]:"CUSTOM_TONE_MAPPING"};function e0(n,e,t,i,s,r){const a=new Ot(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new yt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));const d=new Pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new vt(u,d),x=new fl(-1,1,1,-1,0,1);let p=null,y=null,g=!1,m,_=null,P=[],b=!1,D=performance.now();this.setSize=function(w,f){a.setSize(w,f),o!==null&&o.setSize(w,f),l!==null&&l.setSize(w,f);for(let S=0;S<P.length;S++){const L=P[S];L.setSize&&L.setSize(w,f)}},this.setEffects=function(w){P=w,b=P.length>0&&P[0].isRenderPass===!0;const f=a.width,S=a.height;P.length>0&&o===null&&(o=new Ot(f,S,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new Ot(f,S,{type:kt,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&P.some(E=>E.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new wi(f,S),r===!0&&(c.format=On,c.type=$i)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let E=0;E<P.length;E++){const B=P[E];B.setSize&&B.setSize(f,S),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(w,f){if(g||w.toneMapping===Gn&&P.length===0)return!1;if(_=f,f!==null){const S=f.width,L=f.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Gn,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,g=!0;const f=performance.now(),S=(f-D)/1e3;D=f;let L=a,E=o;for(let B=0;B<P.length;B++){const U=P[B];U.enabled!==!1&&(U.render(w,E,L,S),U.needsSwap!==!1&&(L=E,E=E===o?l:o))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,d.defines={},$e.getTransfer(p)===ft&&(d.defines.SRGB_TRANSFER="");const B=$m[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(_),w.render(h,x),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const zu=new Ft,ku=new wi(1,1),Hu=new Lu(1),Gu=new Su,Vu=new df,Wu=new wu,Sc=[],yc=[],bc=new Float32Array(16),Ec=new Float32Array(9),Tc=new Float32Array(4);function os(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Sc[s];if(r===void 0&&(r=new Float32Array(s),Sc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qr(n,e){let t=yc[e];t===void 0&&(t=new Int32Array(e),yc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function i0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function s0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function r0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Tc.set(i),n.uniformMatrix2fv(this.addr,!1,Tc),Nt(t,i)}}function a0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Ec.set(i),n.uniformMatrix3fv(this.addr,!1,Ec),Nt(t,i)}}function o0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;bc.set(i),n.uniformMatrix4fv(this.addr,!1,bc),Nt(t,i)}}function l0(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function u0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function h0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function f0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function p0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function m0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function $r(n){return n.version===0&&(n.compareFunction=xu,n.needsUpdate=!0),n}function g0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$r(ku):r=zu,t.setTexture2D(e||r,s)}function x0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vu,s)}function v0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$r(Hu):r=Wu,t.setTextureCube(e||r,s)}function _0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gu,s)}function M0(n){switch(n){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return u0;case 35669:case 35673:return h0;case 5125:return f0;case 36294:return d0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return _0}}function S0(n,e){n.uniform1fv(this.addr,e)}function y0(n,e){const t=os(e,this.size,2);n.uniform2fv(this.addr,t)}function b0(n,e){const t=os(e,this.size,3);n.uniform3fv(this.addr,t)}function E0(n,e){const t=os(e,this.size,4);n.uniform4fv(this.addr,t)}function T0(n,e){const t=os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w0(n,e){const t=os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A0(n,e){const t=os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L0(n,e){n.uniform1iv(this.addr,e)}function R0(n,e){n.uniform2iv(this.addr,e)}function C0(n,e){n.uniform3iv(this.addr,e)}function P0(n,e){n.uniform4iv(this.addr,e)}function D0(n,e){n.uniform1uiv(this.addr,e)}function N0(n,e){n.uniform2uiv(this.addr,e)}function U0(n,e){n.uniform3uiv(this.addr,e)}function I0(n,e){n.uniform4uiv(this.addr,e)}function F0(n,e,t){const i=this.cache,s=e.length,r=Qr(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=$r(ku):a=zu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function O0(n,e,t){const i=this.cache,s=e.length,r=Qr(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vu,r[a])}function B0(n,e,t){const i=this.cache,s=e.length,r=Qr(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=$r(Hu):a=Wu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function z0(n,e,t){const i=this.cache,s=e.length,r=Qr(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gu,r[a])}function k0(n){switch(n){case 5126:return S0;case 35664:return y0;case 35665:return b0;case 35666:return E0;case 35674:return T0;case 35675:return w0;case 35676:return A0;case 5124:case 35670:return L0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return D0;case 36294:return N0;case 36295:return U0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return z0}}class H0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M0(t.type)}}class G0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k0(t.type)}}class V0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const La=/(\w+)(\])?(\[|\.)?/g;function wc(n,e){n.seq.push(e),n.map[e.id]=e}function W0(n,e,t){const i=n.name,s=i.length;for(La.lastIndex=0;;){const r=La.exec(i),a=La.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wc(t,c===void 0?new H0(o,n,e):new G0(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new V0(o),wc(t,d)),t=d}}}class Ur{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);W0(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Ac(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const X0=37297;let q0=0;function Y0(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Lc=new We;function Z0(n){$e._getMatrix(Lc,$e.workingColorSpace,n);const e=`mat3( ${Lc.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Hr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Y0(n.getShaderSource(e),o)}else return r}function K0(n,e){const t=Z0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const j0={[Ho]:"Linear",[Go]:"Reinhard",[Vo]:"Cineon",[jr]:"ACESFilmic",[Xo]:"AgX",[qo]:"Neutral",[Wo]:"Custom"};function J0(n,e){const t=j0[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gr=new Z;function Q0(){$e.getLuminanceCoefficients(gr);const n=gr.x.toFixed(4),e=gr.y.toFixed(4),t=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function eg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function _s(n){return n!==""}function Cc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ro(n){return n.replace(ng,ig)}function ig(n,e){const t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ro(t)}const sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(n){return n.replace(sg,rg)}function rg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const ag={[Ss]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function og(n){return ag[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lg={[Ei]:"ENVMAP_MODE_REFRACTION"};function cg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ug={[ou]:"ENVMAP_BLENDING_MULTIPLY",[Ch]:"ENVMAP_BLENDING_MIX",[Ph]:"ENVMAP_BLENDING_ADD"};function hg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ug[n.combine]||"ENVMAP_BLENDING_NONE"}function fg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=og(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cg(t),d=hg(t),h=$0(t),x=eg(r),p=s.createProgram();let y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_s).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_s).join(`
`),g.length>0&&(g+=`
`)):(y=[Nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),g=[Nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Gn?J0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,K0("linearToOutputTexel",t.outputColorSpace),Q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),a=Ro(a),a=Cc(a,t),a=Pc(a,t),o=Ro(o),o=Cc(o,t),o=Pc(o,t),a=Dc(a),o=Dc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=m+y+a,P=m+g+o,b=Ac(s,s.VERTEX_SHADER,_),D=Ac(s,s.FRAGMENT_SHADER,P);s.attachShader(p,b),s.attachShader(p,D),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(D)||"",G=B.trim(),H=U.trim(),K=I.trim();let C=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,D);else{const V=Rc(s,b,"vertex"),Y=Rc(s,D,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+V+`
`+Y)}else G!==""?Ge("WebGLProgram: Program Info Log:",G):(H===""||K==="")&&(O=!1);O&&(E.diagnostics={runnable:C,programLog:G,vertexShader:{log:H,prefix:y},fragmentShader:{log:K,prefix:g}})}s.deleteShader(b),s.deleteShader(D),f=new Ur(s,p),S=tg(s,p)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,X0)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q0++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=D,this}let dg=0;class pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mg(e),t.set(e,i)),i}}class mg{constructor(e){this.id=dg++,this.code=e,this.usedTimes=0}}function gg(n){return n===ri||n===Br||n===zr}function xg(n,e,t,i,s,r){const a=new il,o=new pg,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return l.add(f),f===0?"uv":`uv${f}`}function p(f,S,L,E,B,U){const I=E.fog,G=B.geometry,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,K=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,C=e.get(f.envMap||H,K),O=h[f.type];let V=i.precision;f.precision!==null&&(V=i.getMaxPrecision(f.precision),V!==f.precision&&Ge("WebGLProgram.getParameters:",f.precision,"not supported, using",V,"instead."));const Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ne=Y!==void 0?Y.length:0;let ae=0;G.morphAttributes.position!==void 0&&(ae=1),G.morphAttributes.normal!==void 0&&(ae=2),G.morphAttributes.color!==void 0&&(ae=3);let me,J,de,pe;if(O){const he=An[O];me=he.vertexShader,J=he.fragmentShader}else{me=f.vertexShader,J=f.fragmentShader;const he=o.getVertexShaderStage(f),Pe=o.getFragmentShaderStage(f);o.update(f,he,Pe),de=he.id,pe=Pe.id}const be=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,Fe=B.isBatchedMesh===!0,ce=!!f.map,Re=!!f.matcap,Ce=!!C,Ie=Ce&&C.isPMREMTexture===!0,Xe=!!f.aoMap,ve=!!f.lightMap,mt=!!f.bumpMap&&f.wireframe===!1,Je=!!f.normalMap,ke=!!f.displacementMap,it=!!f.emissiveMap,Ut=!!f.metalnessMap,gt=!!f.roughnessMap,At=f.anisotropy>0,q=f.clearcoat>0,Mt=f.diffuseRoughness>0,ut=f.dispersion>0,st=f.retroreflectivity>0,fe=f.iridescence>0,ht=f.sheen>0,Oe=f.transmission>0,ze=At&&!!f.anisotropyMap,N=q&&!!f.clearcoatMap,T=q&&!!f.clearcoatNormalMap,j=q&&!!f.clearcoatRoughnessMap,ue=Mt&&!!f.diffuseRoughnessMap,oe=fe&&!!f.iridescenceMap,_e=fe&&!!f.iridescenceThicknessMap,Me=ht&&!!f.sheenColorMap,ie=ht&&!!f.sheenRoughnessMap,k=!!f.specularMap,M=!!f.specularColorMap,R=!!f.specularIntensityMap,v=Oe&&!!f.transmissionMap,F=Oe&&!!f.thicknessMap,z=!!f.gradientMap,W=!!f.alphaMap,Q=f.alphaTest>0,se=!!f.alphaHash,xe=!!f.extensions;let re=Gn;f.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(re=n.toneMapping);const we=Ie?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Le={shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:me,fragmentShader:J,defines:f.defines,customVertexShaderID:de,customFragmentShaderID:pe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:V,batching:Fe,batchingColor:Fe&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ce,matcap:Re,envMap:Ce,envMapMode:Ce&&C.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?we.length-1:null,envMapSize:Ie?we[0].width:null,aoMap:Xe,lightMap:ve,bumpMap:mt,normalMap:Je,displacementMap:ke,emissiveMap:it,normalMapObjectSpace:Je&&f.normalMapType===Uh,normalMapTangentSpace:Je&&f.normalMapType===wo,packedNormalMap:Je&&f.normalMapType===wo&&gg(f.normalMap.format),metalnessMap:Ut,roughnessMap:gt,anisotropy:At,anisotropyMap:ze,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Mt,diffuseRoughnessMap:ue,dispersion:ut,retroreflection:st,iridescence:fe,iridescenceMap:oe,iridescenceThicknessMap:_e,sheen:ht,sheenColorMap:Me,sheenRoughnessMap:ie,specularMap:k,specularColorMap:M,specularIntensityMap:R,transmission:Oe,transmissionMap:v,thicknessMap:F,gradientMap:z,opaque:f.transparent===!1&&f.blending===ys&&f.alphaToCoverage===!1,alphaMap:W,alphaTest:Q,alphaHash:se,combine:f.combine,mapUv:ce&&x(f.map.channel),aoMapUv:Xe&&x(f.aoMap.channel),lightMapUv:ve&&x(f.lightMap.channel),bumpMapUv:mt&&x(f.bumpMap.channel),normalMapUv:Je&&x(f.normalMap.channel),displacementMapUv:ke&&x(f.displacementMap.channel),emissiveMapUv:it&&x(f.emissiveMap.channel),metalnessMapUv:Ut&&x(f.metalnessMap.channel),roughnessMapUv:gt&&x(f.roughnessMap.channel),anisotropyMapUv:ze&&x(f.anisotropyMap.channel),clearcoatMapUv:N&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:ie&&x(f.sheenRoughnessMap.channel),specularMapUv:k&&x(f.specularMap.channel),specularColorMapUv:M&&x(f.specularColorMap.channel),specularIntensityMapUv:R&&x(f.specularIntensityMap.channel),transmissionMapUv:v&&x(f.transmissionMap.channel),thicknessMapUv:F&&x(f.thicknessMap.channel),alphaMapUv:W&&x(f.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Je||At),vertexNormals:!!G.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(ce||W),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||G.attributes.normal===void 0&&Je===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:ce&&f.map.isVideoTexture===!0&&$e.getTransfer(f.map.colorSpace)===ft,decodeVideoTextureEmissive:it&&f.emissiveMap.isVideoTexture===!0&&$e.getTransfer(f.emissiveMap.colorSpace)===ft,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===zt,flipSided:f.side===Jt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:xe&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&f.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function y(f){const S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(const L in f.defines)S.push(L),S.push(f.defines[L]);return f.isRawShaderMaterial===!1&&(g(S,f),m(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function m(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function _(f){const S=h[f.type];let L;if(S){const E=An[S];L=ii.clone(E.uniforms)}else L=f.uniforms;return L}function P(f,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new fg(n,S,f,s),c.push(L),u.set(S,L)),L}function b(f){if(--f.usedTimes===0){const S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function D(f){o.remove(f)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:P,releaseProgram:b,releaseShaderCache:D,programs:c,dispose:w}}function vg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _g(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Uc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ic(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function o(h,x,p,y,g,m){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:x,material:p,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:m},n[e]=_):(_.id=h.id,_.object=h,_.geometry=x,_.material=p,_.materialVariant=a(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=g,_.group=m),e++,_}function l(h,x,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);const P=o(h,x,p,y,g,m);p.transmission>0?i.push(P):p.transparent===!0?s.push(P):t.push(P)}function c(h,x,p,y,g,m){const _=o(h,x,p,y,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,x){t.length>1&&t.sort(h||_g),i.length>1&&i.sort(x||Uc),s.length>1&&s.sort(x||Uc)}function d(){for(let h=e,x=n.length;h<x;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Mg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ic,n.set(i,[a])):s>=r.length?(a=new Ic,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new Ve};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function yg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let bg=0;function Eg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tg(n){const e=new Sg,t=yg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new nt,a=new nt;function o(c){let u=0,d=0,h=0,x=0,p=0,y=0,g=0,m=0,_=0,P=0,b=0,D=0,w=0,f=0,S=0,L=0;c.sort(Eg);for(let B=0,U=c.length;B<U;B++){const I=c[B],G=I.color,H=I.intensity,K=I.distance;let C=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ri?C=I.shadow.map.texture:C=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=G.r*H,d+=G.g*H,h+=G.b*H;else if(I.isSunLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=C;const ne=V.getViewportCount();for(let ae=0;ae<ne;ae++)i.sunShadowMatrix[y+ae]=V.getMatrix(ae),i.sunShadowCascade[y+ae]=V._cascadeData[ae];y+=ne,p++}i.sun[x]=O,x++}else if(I.isDirectionalLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=C,i.directionalShadowMatrix[g]=I.shadow.matrix,D++}i.directional[g]=O,g++}else if(I.isSpotLight){const O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(G).multiplyScalar(H),O.distance=K,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,i.spot[_]=O;const V=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,V.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[_]=V.matrix,I.castShadow){const Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=C,f++}_++}else if(I.isRectAreaLight){const O=e.get(I);O.color.copy(G).multiplyScalar(H),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),i.rectArea[P]=O,P++}else if(I.isPointLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=C,i.pointShadowMatrix[m]=I.shadow.matrix,w++}i.point[m]=O,m++}else if(I.isHemisphereLight){const O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(H),O.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[b]=O,b++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const E=i.hash;(E.sunLength!==x||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==P||E.hemiLength!==b||E.numSunShadows!==p||E.numDirectionalShadows!==D||E.numPointShadows!==w||E.numSpotShadows!==f||E.numSpotMaps!==S)&&(i.sun.length=x,i.directional.length=g,i.spot.length=_,i.rectArea.length=P,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,E.sunLength=x,E.directionalLength=g,E.pointLength=m,E.spotLength=_,E.rectAreaLength=P,E.hemiLength=b,E.numSunShadows=p,E.numDirectionalShadows=D,E.numPointShadows=w,E.numSpotShadows=f,E.numSpotMaps=S,i.version=bg++)}function l(c,u){let d=0,h=0,x=0,p=0,y=0,g=0;const m=u.matrixWorldInverse;for(let _=0,P=c.length;_<P;_++){const b=c[_];if(b.isSunLight){const D=i.sun[d];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(m),d++}else if(b.isDirectionalLight){const D=i.directional[h];D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),h++}else if(b.isSpotLight){const D=i.spot[p];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const D=i.rectArea[y];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){const D=i.point[x];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),x++}else if(b.isHemisphereLight){const D=i.hemi[g];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Fc(n){const e=new Tg(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wg(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Fc(n),e.set(s,[o])):r>=a.length?(o=new Fc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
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
}`,Rg=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Cg=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Oc=new nt,ms=new Z,Ra=new Z;function Pg(n,e,t){let i=new Cs;const s=new Ae,r=new Ae,a=new dt,o=new If,l=new Ff,c={},u=t.maxTextureSize,d={[bi]:Jt,[Jt]:bi,[zt]:zt},h=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Ag,fragmentShader:Lg}),x=h.clone();x.defines.HORIZONTAL_PASS=1;const p=new yt;p.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new vt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let m=this.type;this.render=function(w,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===hh&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);const L=n.getRenderTarget(),E=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),U=n.state;U.setBlending(yi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=m!==this.type;I&&f.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=w.length;G<H;G++){const K=w[G],C=K.shadow;if(C===void 0){Ge("WebGLShadowMap:",K,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const O=C.getFrameExtents();s.multiply(O),r.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,C.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,C.mapSize.y=r.y));const V=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=V,C.map===null||I===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===vs){if(K.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Ot(s.x,s.y,{format:ri,type:kt,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),C.map.texture.name=K.name+".shadowMap",C.map.depthTexture=new wi(s.x,s.y,jt),C.map.depthTexture.name=K.name+".shadowMapDepth",C.map.depthTexture.format=Xn,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=St,C.map.depthTexture.magFilter=St}else K.isPointLight?(C.map=new pl(s.x),C.map.depthTexture=new Lu(s.x,Rn)):(C.map=new Ot(s.x,s.y),C.map.depthTexture=new wi(s.x,s.y,Rn)),C.map.depthTexture.name=K.name+".shadowMap",C.map.depthTexture.format=Xn,this.type===Ss?(C.map.depthTexture.compareFunction=V?gu:mu,C.map.depthTexture.minFilter=Xt,C.map.depthTexture.magFilter=Xt):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=St,C.map.depthTexture.magFilter=St);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);const Y=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();K.isPointLight!==!0&&C.updateMatrices(K,S);const ne=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:S.layers;for(let ae=0;ae<Y;ae++){const me=C.getCamera(ae);if(K.isPointLight){const J=C.camera,de=C.matrix,pe=K.distance||J.far;pe!==J.far&&(J.far=pe,J.updateProjectionMatrix()),ms.setFromMatrixPosition(K.matrixWorld),J.position.copy(ms),Ra.copy(J.position),Ra.add(Rg[ae]),J.up.copy(Cg[ae]),J.lookAt(Ra),J.updateMatrixWorld(),de.makeTranslation(-ms.x,-ms.y,-ms.z),Oc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Oc,J.coordinateSystem,J.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(C.map),n.clear());const J=C.getViewport(ae);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}i=C.getFrustum(ae),b(f,S,me,K,ne,this.type)}C.isPointLightShadow!==!0&&this.type===vs&&_(C,S),C.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,E,B)};function _(w,f){const S=e.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,x.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ot(s.x,s.y,{format:ri,type:kt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(f,null,S,h,y,null),x.uniforms.shadow_pass.value=w.mapPass.texture,x.uniforms.resolution.value.set(w.map.width,w.map.height),x.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(f,null,S,x,y,null)}function P(w,f,S,L){let E=null;const B=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)E=B;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const U=E.uuid,I=f.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let H=G[I];H===void 0&&(H=E.clone(),G[I]=H,f.addEventListener("dispose",D)),E=H}if(E.visible=f.visible,E.wireframe=f.wireframe,L===vs?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:d[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=n.properties.get(E);U.light=S}return E}function b(w,f,S,L,E,B){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===vs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const G=e.update(w),H=w.material;if(Array.isArray(H)){const K=G.groups;for(let C=0,O=K.length;C<O;C++){const V=K[C],Y=H[V.materialIndex];if(Y&&Y.visible){const ne=P(w,Y,L,B);w.onBeforeShadow(n,w,f,S,G,ne,V),n.renderBufferDirect(S,null,G,ne,w,V),w.onAfterShadow(n,w,f,S,G,ne,V)}}}else if(H.visible){const K=P(w,H,L,B);w.onBeforeShadow(n,w,f,S,G,K,null),n.renderBufferDirect(S,null,G,K,w,null),w.onAfterShadow(n,w,f,S,G,K,null)}}const I=w.children;for(let G=0,H=I.length;G<H;G++)b(I[G],f,S,L,E,B)}function D(w){w.target.removeEventListener("dispose",D);for(const S in c){const L=c[S],E=w.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function Dg(n,e){function t(){let v=!1;const F=new dt;let z=null;const W=new dt(0,0,0,0);return{setMask:function(Q){z!==Q&&!v&&(n.colorMask(Q,Q,Q,Q),z=Q)},setLocked:function(Q){v=Q},setClear:function(Q,se,xe,re,we){we===!0&&(Q*=re,se*=re,xe*=re),F.set(Q,se,xe,re),W.equals(F)===!1&&(n.clearColor(Q,se,xe,re),W.copy(F))},reset:function(){v=!1,z=null,W.set(-1,0,0,0)}}}function i(){let v=!1,F=!1,z=null,W=null,Q=null;return{setReversed:function(se){if(F!==se){const xe=e.get("EXT_clip_control");se?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),F=se;const re=Q;Q=null,this.setClear(re)}},getReversed:function(){return F},setTest:function(se){se?le(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(se){z!==se&&!v&&(n.depthMask(se),z=se)},setFunc:function(se){if(F&&(se=Xh[se]),W!==se){switch(se){case ka:n.depthFunc(n.NEVER);break;case Ha:n.depthFunc(n.ALWAYS);break;case Ga:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case Va:n.depthFunc(n.EQUAL);break;case Wa:n.depthFunc(n.GEQUAL);break;case Xa:n.depthFunc(n.GREATER);break;case qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=se}},setLocked:function(se){v=se},setClear:function(se){Q!==se&&(Q=se,F&&(se=1-se),n.clearDepth(se))},reset:function(){v=!1,z=null,W=null,Q=null,F=!1}}}function s(){let v=!1,F=null,z=null,W=null,Q=null,se=null,xe=null,re=null,we=null;return{setTest:function(Le){v||(Le?le(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(Le){F!==Le&&!v&&(n.stencilMask(Le),F=Le)},setFunc:function(Le,he,Pe){(z!==Le||W!==he||Q!==Pe)&&(n.stencilFunc(Le,he,Pe),z=Le,W=he,Q=Pe)},setOp:function(Le,he,Pe){(se!==Le||xe!==he||re!==Pe)&&(n.stencilOp(Le,he,Pe),se=Le,xe=he,re=Pe)},setLocked:function(Le){v=Le},setClear:function(Le){we!==Le&&(n.clearStencil(Le),we=Le)},reset:function(){v=!1,F=null,z=null,W=null,Q=null,se=null,xe=null,re=null,we=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},x=new WeakMap,p=[],y=null,g=!1,m=null,_=null,P=null,b=null,D=null,w=null,f=null,S=new Ve(0,0,0),L=0,E=!1,B=null,U=null,I=null,G=null,H=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,O=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(V)[1]),C=O>=1):V.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),C=O>=2);let Y=null,ne={};const ae=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),J=new dt().fromArray(ae),de=new dt().fromArray(me);function pe(v,F,z,W){const Q=new Uint8Array(4),se=n.createTexture();n.bindTexture(v,se),n.texParameteri(v,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(v,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<z;xe++)v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY?n.texImage3D(F,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(F+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return se}const be={};be[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(Ts),Je(!1),ke(Dl),le(n.CULL_FACE),ve(yi);function le(v){u[v]!==!0&&(n.enable(v),u[v]=!0)}function ge(v){u[v]!==!1&&(n.disable(v),u[v]=!1)}function Fe(v,F){return v===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===F&&h[n.READ_FRAMEBUFFER]===F?!1:(n.bindFramebuffer(n.FRAMEBUFFER,F),h[n.DRAW_FRAMEBUFFER]=F,h[n.READ_FRAMEBUFFER]=F,!0):h[v]===F?!1:(n.bindFramebuffer(v,F),h[v]=F,!0)}function ce(v){return v===n.FRAMEBUFFER&&(v=n.DRAW_FRAMEBUFFER),h[v]||null}function Re(v,F){let z=p,W=!1;if(v){z=x.get(F),z===void 0&&(z=[],x.set(F,z));const Q=v.textures;if(z.length!==Q.length||z[0]!==n.COLOR_ATTACHMENT0){for(let se=0,xe=Q.length;se<xe;se++)z[se]=n.COLOR_ATTACHMENT0+se;z.length=Q.length,W=!0}}else z[0]!==n.BACK&&(z[0]=n.BACK,W=!0);W&&n.drawBuffers(z)}function Ce(v){return y!==v?(n.useProgram(v),y=v,!0):!1}const Ie={[Yi]:n.FUNC_ADD,[dh]:n.FUNC_SUBTRACT,[ph]:n.FUNC_REVERSE_SUBTRACT};Ie[mh]=n.MIN,Ie[gh]=n.MAX;const Xe={[xh]:n.ZERO,[vh]:n.ONE,[_h]:n.SRC_COLOR,[ru]:n.SRC_ALPHA,[Th]:n.SRC_ALPHA_SATURATE,[bh]:n.DST_COLOR,[Sh]:n.DST_ALPHA,[Mh]:n.ONE_MINUS_SRC_COLOR,[au]:n.ONE_MINUS_SRC_ALPHA,[Eh]:n.ONE_MINUS_DST_COLOR,[yh]:n.ONE_MINUS_DST_ALPHA,[wh]:n.CONSTANT_COLOR,[Ah]:n.ONE_MINUS_CONSTANT_COLOR,[Lh]:n.CONSTANT_ALPHA,[Rh]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(v,F,z,W,Q,se,xe,re,we,Le){if(v===yi){g===!0&&(ge(n.BLEND),g=!1);return}if(g===!1&&(le(n.BLEND),g=!0),v!==fh){if(v!==m||Le!==E){if((_!==Yi||D!==Yi)&&(n.blendEquation(n.FUNC_ADD),_=Yi,D=Yi),Le)switch(v){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFunc(n.ONE,n.ONE);break;case Nl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ul:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",v);break}else switch(v){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nl:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",v);break}P=null,b=null,w=null,f=null,S.set(0,0,0),L=0,m=v,E=Le}return}Q=Q||F,se=se||z,xe=xe||W,(F!==_||Q!==D)&&(n.blendEquationSeparate(Ie[F],Ie[Q]),_=F,D=Q),(z!==P||W!==b||se!==w||xe!==f)&&(n.blendFuncSeparate(Xe[z],Xe[W],Xe[se],Xe[xe]),P=z,b=W,w=se,f=xe),(re.equals(S)===!1||we!==L)&&(n.blendColor(re.r,re.g,re.b,we),S.copy(re),L=we),m=v,E=!1}function mt(v,F){v.side===zt?ge(n.CULL_FACE):le(n.CULL_FACE);let z=v.side===Jt;F&&(z=!z),Je(z),v.blending===ys&&v.transparent===!1?ve(yi):ve(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),a.setFunc(v.depthFunc),a.setTest(v.depthTest),a.setMask(v.depthWrite),r.setMask(v.colorWrite);const W=v.stencilWrite;o.setTest(W),W&&(o.setMask(v.stencilWriteMask),o.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),o.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),Ut(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Je(v){B!==v&&(v?n.frontFace(n.CW):n.frontFace(n.CCW),B=v)}function ke(v){v!==ch?(le(n.CULL_FACE),v!==U&&(v===Dl?n.cullFace(n.BACK):v===uh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),U=v}function it(v){v!==I&&(C&&n.lineWidth(v),I=v)}function Ut(v,F,z){v?(le(n.POLYGON_OFFSET_FILL),(G!==F||H!==z)&&(G=F,H=z,a.getReversed()&&(F=-F,z=-z),n.polygonOffset(F,z))):ge(n.POLYGON_OFFSET_FILL)}function gt(v){v?le(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function At(v){v===void 0&&(v=n.TEXTURE0+K-1),Y!==v&&(n.activeTexture(v),Y=v)}function q(v,F,z){z===void 0&&(Y===null?z=n.TEXTURE0+K-1:z=Y);let W=ne[z];W===void 0&&(W={type:void 0,texture:void 0},ne[z]=W),(W.type!==v||W.texture!==F)&&(Y!==z&&(n.activeTexture(z),Y=z),n.bindTexture(v,F||be[v]),W.type=v,W.texture=F)}function Mt(){const v=ne[Y];v!==void 0&&v.type!==void 0&&(n.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(v){rt("WebGLState:",v)}}function st(){try{n.compressedTexImage3D(...arguments)}catch(v){rt("WebGLState:",v)}}function fe(){try{n.texSubImage2D(...arguments)}catch(v){rt("WebGLState:",v)}}function ht(){try{n.texSubImage3D(...arguments)}catch(v){rt("WebGLState:",v)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(v){rt("WebGLState:",v)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(v){rt("WebGLState:",v)}}function N(){try{n.texStorage2D(...arguments)}catch(v){rt("WebGLState:",v)}}function T(){try{n.texStorage3D(...arguments)}catch(v){rt("WebGLState:",v)}}function j(){try{n.texImage2D(...arguments)}catch(v){rt("WebGLState:",v)}}function ue(){try{n.texImage3D(...arguments)}catch(v){rt("WebGLState:",v)}}function oe(v){return d[v]!==void 0?d[v]:n.getParameter(v)}function _e(v,F){d[v]!==F&&(n.pixelStorei(v,F),d[v]=F)}function Me(v){J.equals(v)===!1&&(n.scissor(v.x,v.y,v.z,v.w),J.copy(v))}function ie(v){de.equals(v)===!1&&(n.viewport(v.x,v.y,v.z,v.w),de.copy(v))}function k(v,F){let z=c.get(F);z===void 0&&(z=new WeakMap,c.set(F,z));let W=z.get(v);W===void 0&&(W=n.getUniformBlockIndex(F,v.name),n.uniformBlockBinding(F,W,W),z.set(v,W))}function M(v,F,z){const Q=c.get(F).get(v);l[Q]!==z&&(n.bindBufferBase(n.UNIFORM_BUFFER,Q,z),l[Q]=z)}function R(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},Y=null,ne={},h={},l={},x=new WeakMap,p=[],y=null,g=!1,m=null,_=null,P=null,b=null,D=null,w=null,f=null,S=new Ve(0,0,0),L=0,E=!1,B=null,U=null,I=null,G=null,H=null,J.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:ge,bindFramebuffer:Fe,getBoundFramebuffer:ce,drawBuffers:Re,useProgram:Ce,setBlending:ve,setMaterial:mt,setFlipSided:Je,setCullFace:ke,setLineWidth:it,setPolygonOffset:Ut,setScissorTest:gt,activeTexture:At,bindTexture:q,unbindTexture:Mt,compressedTexImage2D:ut,compressedTexImage3D:st,texImage2D:j,texImage3D:ue,pixelStorei:_e,getParameter:oe,updateUBOMapping:k,uniformBlockBinding:M,texStorage2D:N,texStorage3D:T,texSubImage2D:fe,texSubImage3D:ht,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ze,scissor:Me,viewport:ie,reset:R}}function Ng(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,d=new Set;let h;const x=new WeakMap,p=new Set,y=new FinalizationRegistry(N=>p.delete(N));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,T){return g?new OffscreenCanvas(N,T):Gr("canvas")}function _(N,T,j){let ue=1;const oe=ze(N);if((oe.width>j||oe.height>j)&&(ue=j/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const _e=Math.floor(ue*oe.width),Me=Math.floor(ue*oe.height);h===void 0&&(h=m(_e,Me));const ie=T?m(_e,Me):h;return ie.width=_e,ie.height=Me,ie.getContext("2d").drawImage(N,0,0,_e,Me),Ge("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+_e+"x"+Me+")."),ie}else return"data"in N&&Ge("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function P(N){return N.type===jt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function b(N){n.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(N,T,j,ue,oe,_e=!1){if(N!==null){if(n[N]!==void 0)return n[N];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Me;ue&&(Me=e.get("EXT_texture_norm16"),Me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(j===n.FLOAT&&(ie=n.R32F),j===n.HALF_FLOAT&&(ie=n.R16F),j===n.UNSIGNED_BYTE&&(ie=n.R8),j===n.UNSIGNED_SHORT&&Me&&(ie=Me.R16_EXT),j===n.SHORT&&Me&&(ie=Me.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.R8UI),j===n.UNSIGNED_SHORT&&(ie=n.R16UI),j===n.UNSIGNED_INT&&(ie=n.R32UI),j===n.BYTE&&(ie=n.R8I),j===n.SHORT&&(ie=n.R16I),j===n.INT&&(ie=n.R32I)),T===n.RG&&(j===n.FLOAT&&(ie=n.RG32F),j===n.HALF_FLOAT&&(ie=n.RG16F),j===n.UNSIGNED_BYTE&&(ie=n.RG8),j===n.UNSIGNED_SHORT&&Me&&(ie=Me.RG16_EXT),j===n.SHORT&&Me&&(ie=Me.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RG8UI),j===n.UNSIGNED_SHORT&&(ie=n.RG16UI),j===n.UNSIGNED_INT&&(ie=n.RG32UI),j===n.BYTE&&(ie=n.RG8I),j===n.SHORT&&(ie=n.RG16I),j===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),j===n.UNSIGNED_INT&&(ie=n.RGB32UI),j===n.BYTE&&(ie=n.RGB8I),j===n.SHORT&&(ie=n.RGB16I),j===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),j===n.UNSIGNED_INT&&(ie=n.RGBA32UI),j===n.BYTE&&(ie=n.RGBA8I),j===n.SHORT&&(ie=n.RGBA16I),j===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&Me&&(ie=Me.RGB16_EXT),j===n.SHORT&&Me&&(ie=Me.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const k=_e?Hr:$e.getTransfer(oe);j===n.FLOAT&&(ie=n.RGBA32F),j===n.HALF_FLOAT&&(ie=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ie=k===ft?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Me&&(ie=Me.RGBA16_EXT),j===n.SHORT&&Me&&(ie=Me.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function f(N,T){let j;return N?T===null||T===Rn||T===$i?j=n.DEPTH24_STENCIL8:T===jt?j=n.DEPTH32F_STENCIL8:T===ws&&(j=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Rn||T===$i?j=n.DEPTH_COMPONENT24:T===jt?j=n.DEPTH_COMPONENT32F:T===ws&&(j=n.DEPTH_COMPONENT16),j}function S(N,T){return P(N)===!0||N.isFramebufferTexture&&N.minFilter!==St&&N.minFilter!==Xt?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function L(N){const T=new WeakRef(N);i.get(N).__ref=T,p.add(T),y.register(N,T,T)}function E(N){const T=i.get(N).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function B(N){I(N.target)}function U(N){G(N.target)}function I(N){N.removeEventListener("dispose",B),E(N),K(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function G(N){N.removeEventListener("dispose",U),E(N),O(N)}function H(){for(const N of p){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):I(T))}p.clear(),d.clear()}function K(N){const T=i.get(N);if(T.__webglInit===void 0)return;const j=N.source,ue=x.get(j);if(ue){const oe=ue[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&C(N),Object.keys(ue).length===0&&x.delete(j)}i.remove(N)}function C(N){const T=i.get(N);n.deleteTexture(T.__webglTexture);const j=N.source,ue=x.get(j);delete ue[T.__cacheKey],a.memory.textures--}function O(N){const T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const j=N.depthTexture;if(j&&j.renderTarget===N&&I(j),N.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let _e=0;_e<T.__webglFramebuffer[oe].length;_e++)n.deleteFramebuffer(T.__webglFramebuffer[oe][_e]);else n.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)n.deleteFramebuffer(T.__webglFramebuffer[oe]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ue=N.textures;for(let oe=0,_e=ue.length;oe<_e;oe++){const Me=i.get(ue[oe]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(ue[oe])}i.remove(N)}let V=0;function Y(){V=0}function ne(){return V}function ae(N){V=N}function me(){const N=V;return N>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function J(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function de(N,T){const j=i.get(N);if(N.isVideoTexture&&ht(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){const ue=N.image;if(ue===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(j,N,T);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function pe(N,T){const j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){ve(j,N,T);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function be(N,T){const j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){ve(j,N,T);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function le(N,T){const j=i.get(N);if(N.version>0&&j.__version!==N.version){mt(j,N,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}const ge={[Ya]:n.REPEAT,[Bn]:n.CLAMP_TO_EDGE,[Za]:n.MIRRORED_REPEAT},Fe={[St]:n.NEAREST,[ia]:n.NEAREST_MIPMAP_NEAREST,[Il]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[Dh]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},ce={[Fh]:n.NEVER,[xu]:n.ALWAYS,[Oh]:n.LESS,[mu]:n.LEQUAL,[Bh]:n.EQUAL,[gu]:n.GEQUAL,[zh]:n.GREATER,[kh]:n.NOTEQUAL};function Re(N,T){let j=T.magFilter,ue=T.minFilter;if(T.type===jt&&T.format!==Xn&&T.format!==On&&e.has("OES_texture_float_linear")===!1&&((j!==St||ue!==St&&ue!==ia)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=St,ue=ue!==St&&ue!==Xt&&T.mipmaps.length>0?ia:St),n.texParameteri(N,n.TEXTURE_WRAP_S,ge[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,ge[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,ge[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Fe[j]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Fe[ue]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===St||T.minFilter!==Il&&T.minFilter!==Ti||T.type===jt&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(N,T){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",B),L(T));const ue=T.source;let oe=x.get(ue);oe===void 0&&(oe={},x.set(ue,oe));const _e=J(T);if(_e!==N.__cacheKey){oe[_e]===void 0&&(oe[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),oe[_e].usedTimes++;const Me=oe[N.__cacheKey];Me!==void 0&&(oe[N.__cacheKey].usedTimes--,Me.usedTimes===0&&C(T)),N.__cacheKey=_e,N.__webglTexture=oe[_e].texture}return j}function Ie(N,T,j){return Math.floor(Math.floor(N/j)/T)}function Xe(N,T,j,ue){const _e=N.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,ue,T.data);else{_e.sort((R,v)=>R.start-v.start);let Me=0;for(let R=1;R<_e.length;R++){const v=_e[Me],F=_e[R],z=v.start+v.count,W=Ie(F.start,T.width,4),Q=Ie(v.start,T.width,4);F.start<=z+1&&W===Q&&Ie(F.start+F.count-1,T.width,4)===W?v.count=Math.max(v.count,F.start+F.count-v.start):(++Me,_e[Me]=F)}_e.length=Me+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),k=t.getParameter(n.UNPACK_SKIP_PIXELS),M=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let R=0,v=_e.length;R<v;R++){const F=_e[R],z=Math.floor(F.start/4),W=Math.ceil(F.count/4),Q=z%T.width,se=Math.floor(z/T.width),xe=W,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,se),t.texSubImage2D(n.TEXTURE_2D,0,Q,se,xe,re,j,ue,T.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,k),t.pixelStorei(n.UNPACK_SKIP_ROWS,M)}}function ve(N,T,j){let ue=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=n.TEXTURE_3D);const oe=Ce(N,T),_e=T.source;t.bindTexture(ue,N.__webglTexture,n.TEXTURE0+j);const Me=i.get(_e);if(_e.version!==Me.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const re=$e.getPrimaries($e.workingColorSpace),we=T.colorSpace===$n?null:$e.getPrimaries(T.colorSpace),Le=T.colorSpace===$n||re===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let k=_(T.image,!1,s.maxTextureSize);k=Oe(T,k);const M=r.convert(T.format,T.colorSpace),R=r.convert(T.type);let v=w(T.internalFormat,M,R,T.normalized,T.colorSpace,T.isVideoTexture);Re(ue,T);let F;const z=T.mipmaps,W=T.isVideoTexture!==!0,Q=Me.__version===void 0||oe===!0,se=_e.dataReady,xe=S(T,k);if(T.isDepthTexture)v=f(T.format===On,T.type),Q&&(W?t.texStorage2D(n.TEXTURE_2D,1,v,k.width,k.height):t.texImage2D(n.TEXTURE_2D,0,v,k.width,k.height,0,M,R,null));else if(T.isDataTexture)if(z.length>0){W&&Q&&t.texStorage2D(n.TEXTURE_2D,xe,v,z[0].width,z[0].height);for(let re=0,we=z.length;re<we;re++)F=z[re],W?se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,F.width,F.height,M,R,F.data):t.texImage2D(n.TEXTURE_2D,re,v,F.width,F.height,0,M,R,F.data);T.generateMipmaps=!1}else W?(Q&&t.texStorage2D(n.TEXTURE_2D,xe,v,k.width,k.height),se&&Xe(T,k,M,R)):t.texImage2D(n.TEXTURE_2D,0,v,k.width,k.height,0,M,R,k.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&Q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,v,z[0].width,z[0].height,k.depth);for(let re=0,we=z.length;re<we;re++)if(F=z[re],T.format!==_n)if(M!==null)if(W){if(se)if(T.layerUpdates.size>0){const Le=gc(F.width,F.height,T.format,T.type);for(const he of T.layerUpdates){const Pe=F.data.subarray(he*Le/F.data.BYTES_PER_ELEMENT,(he+1)*Le/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,he,F.width,F.height,1,M,Pe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,F.width,F.height,k.depth,M,F.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,v,F.width,F.height,k.depth,0,F.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,F.width,F.height,k.depth,M,R,F.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,v,F.width,F.height,k.depth,0,M,R,F.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{W&&Q&&t.texStorage2D(n.TEXTURE_2D,xe,v,z[0].width,z[0].height);for(let re=0,we=z.length;re<we;re++)F=z[re],T.format!==_n?M!==null?W?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,F.width,F.height,M,F.data):t.compressedTexImage2D(n.TEXTURE_2D,re,v,F.width,F.height,0,F.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,F.width,F.height,M,R,F.data):t.texImage2D(n.TEXTURE_2D,re,v,F.width,F.height,0,M,R,F.data)}else if(T.isDataArrayTexture)if(W){if(Q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,v,k.width,k.height,k.depth),se)if(T.layerUpdates.size>0){const re=gc(k.width,k.height,T.format,T.type);for(const we of T.layerUpdates){const Le=k.data.subarray(we*re/k.data.BYTES_PER_ELEMENT,(we+1)*re/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,k.width,k.height,1,M,R,Le)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,M,R,k.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,v,k.width,k.height,k.depth,0,M,R,k.data);else if(T.isData3DTexture)W?(Q&&t.texStorage3D(n.TEXTURE_3D,xe,v,k.width,k.height,k.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,M,R,k.data)):t.texImage3D(n.TEXTURE_3D,0,v,k.width,k.height,k.depth,0,M,R,k.data);else if(T.isFramebufferTexture){if(Q)if(W)t.texStorage2D(n.TEXTURE_2D,xe,v,k.width,k.height);else{let re=k.width,we=k.height;for(let Le=0;Le<xe;Le++)t.texImage2D(n.TEXTURE_2D,Le,v,re,we,0,M,R,null),re>>=1,we>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==re){re.appendChild(k),d.add(T),re.onpaint=Pe=>{const Ke=Pe.changedElements;for(const qt of d)Ke.includes(qt.image)&&(qt.needsUpdate=!0)},re.requestPaint();return}let we;try{we=re.getElementImageDefaultSize(k)}catch(Pe){if(Pe.name!=="InvalidStateError")throw Pe;re.requestPaint();return}const Le=Math.ceil(we.width),he=Math.ceil(we.height);if(Le===0||he===0)return;(Q||N.__width!==Le||N.__height!==he)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Le,he,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Le,N.__height=he),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,k,{width:Le,height:he}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(z.length>0){if(W&&Q){const re=ze(z[0]);t.texStorage2D(n.TEXTURE_2D,xe,v,re.width,re.height)}for(let re=0,we=z.length;re<we;re++)F=z[re],W?se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,M,R,F):t.texImage2D(n.TEXTURE_2D,re,v,M,R,F);T.generateMipmaps=!1}else if(W){if(Q){const re=ze(k);t.texStorage2D(n.TEXTURE_2D,xe,v,re.width,re.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,M,R,k)}else t.texImage2D(n.TEXTURE_2D,0,v,M,R,k);P(T)&&T.mipmapsAutoUpdate===!0&&b(ue),Me.__version=_e.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function mt(N,T,j){if(T.image.length!==6)return;const ue=Ce(N,T),oe=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+j);const _e=i.get(oe);if(oe.version!==_e.__version||ue===!0){t.activeTexture(n.TEXTURE0+j);const Me=$e.getPrimaries($e.workingColorSpace),ie=T.colorSpace===$n?null:$e.getPrimaries(T.colorSpace),k=T.colorSpace===$n||Me===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const M=T.isCompressedTexture||T.image[0].isCompressedTexture,R=T.image[0]&&T.image[0].isDataTexture,v=[];for(let he=0;he<6;he++)!M&&!R?v[he]=_(T.image[he],!0,s.maxCubemapSize):v[he]=R?T.image[he].image:T.image[he],v[he]=Oe(T,v[he]);const F=v[0],z=r.convert(T.format,T.colorSpace),W=r.convert(T.type);let Q=w(T.internalFormat,z,W,T.normalized,T.colorSpace);const se=T.isVideoTexture!==!0,xe=_e.__version===void 0||ue===!0,re=oe.dataReady;let we=S(T,F);Re(n.TEXTURE_CUBE_MAP,T);let Le;if(T.isDepthTexture){if(Q=f(T.format===On,T.type),xe)if(se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Q,F.width,F.height);else for(let he=0;he<6;he++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Q,F.width,F.height,0,z,W,null)}else if(M){se&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Q,F.width,F.height);for(let he=0;he<6;he++){Le=v[he].mipmaps;for(let Pe=0;Pe<Le.length;Pe++){const Ke=Le[Pe];T.format!==_n?z!==null?se?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,0,0,Ke.width,Ke.height,z,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,Q,Ke.width,Ke.height,0,Ke.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,0,0,Ke.width,Ke.height,z,W,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,Q,Ke.width,Ke.height,0,z,W,Ke.data)}}}else{if(Le=T.mipmaps,se&&xe){Le.length>0&&we++;const he=ze(v[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Q,he.width,he.height)}for(let he=0;he<6;he++)if(R){se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,v[he].width,v[he].height,z,W,v[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Q,v[he].width,v[he].height,0,z,W,v[he].data);for(let Pe=0;Pe<Le.length;Pe++){const qt=Le[Pe].image[he].image;se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,0,0,qt.width,qt.height,z,W,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,Q,qt.width,qt.height,0,z,W,qt.data)}}else{se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,z,W,v[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Q,z,W,v[he]);for(let Pe=0;Pe<Le.length;Pe++){const Ke=Le[Pe];se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,0,0,z,W,Ke.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,Q,z,W,Ke.image[he])}}}P(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),_e.__version=oe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Je(N,T,j,ue,oe,_e){const Me=r.convert(j.format,j.colorSpace),ie=r.convert(j.type),k=w(j.internalFormat,Me,ie,j.normalized,j.colorSpace),M=i.get(T),R=i.get(j);if(R.__renderTarget=T,!M.__hasExternalTextures){const v=Math.max(1,T.width>>_e),F=Math.max(1,T.height>>_e);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,_e,k,v,F,T.depth,0,Me,ie,null):t.texImage2D(oe,_e,k,v,F,0,Me,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),fe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,R.__webglTexture,0,st(T)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,R.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(N,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){const ue=T.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,_e=f(T.stencilBuffer,oe),Me=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(T),_e,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(T),_e,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_e,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,N)}else{const ue=T.textures;for(let oe=0;oe<ue.length;oe++){const _e=ue[oe],Me=r.convert(_e.format,_e.colorSpace),ie=r.convert(_e.type),k=w(_e.internalFormat,Me,ie,_e.normalized,_e.colorSpace);fe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(T),k,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(T),k,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,k,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(N,T,j){const ue=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=i.get(T.depthTexture);oe.__renderTarget=T;const _e=ue?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),ue?le(T.depthTexture,0):de(T.depthTexture,0);const Me=oe.__webglTexture,ie=st(T),k=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,M=T.depthTexture.format===On?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xn)fe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,M,k,Me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,M,k,Me,0);else if(T.depthTexture.format===On)fe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,M,k,Me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,M,k,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(N){const T=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const ue=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=ue}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let ue=0;ue<6;ue++)it(T.__webglFramebuffer[ue],N,ue);else N.texture.mipmaps.length>0?it(T.__webglFramebuffer[0],N,0):it(T.__webglFramebuffer,N,0);else if(j){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=n.createRenderbuffer(),ke(T.__webglDepthbuffer[ue],N,!1);else{const oe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,_e)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ke(T.__webglDepthbuffer,N,!1);else{const oe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(N,T,j){const ue=i.get(N);T!==void 0&&Je(ue.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ut(N)}function At(N){const T=N.texture,j=i.get(N),ue=i.get(T);N.addEventListener("dispose",U),L(N);const oe=N.textures,_e=N.isWebGLCubeRenderTarget===!0,Me=oe.length>1;if(Me||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=T.version,a.memory.textures++),_e){j.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){j.__webglFramebuffer[ie]=[];for(let k=0;k<T.mipmaps.length;k++)j.__webglFramebuffer[ie][k]=n.createFramebuffer()}else j.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)j.__webglFramebuffer[ie]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ie=0,k=oe.length;ie<k;ie++){const M=i.get(oe[ie]);M.__webglTexture===void 0&&(M.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&fe(N)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){const k=oe[ie];j.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ie]);const M=r.convert(k.format,k.colorSpace),R=r.convert(k.type),v=w(k.internalFormat,M,R,k.normalized,k.colorSpace,N.isXRRenderTarget===!0),F=st(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,F,v,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,j.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Re(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)Je(j.__webglFramebuffer[ie][k],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,k);else Je(j.__webglFramebuffer[ie],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);P(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ie=0,k=oe.length;ie<k;ie++){const M=oe[ie],R=i.get(M);let v=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(v=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(v,R.__webglTexture),Re(v,M),Je(j.__webglFramebuffer,N,M,n.COLOR_ATTACHMENT0+ie,v,0),P(M)&&b(v)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ie=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),Re(ie,T),T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)Je(j.__webglFramebuffer[k],N,T,n.COLOR_ATTACHMENT0,ie,k);else Je(j.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,ie,0);P(T)?b(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ut(N)}function q(N){const T=N.textures;for(let j=0,ue=T.length;j<ue;j++){const oe=T[j];if(P(oe)&&oe.mipmapsAutoUpdate===!0){const _e=D(N),Me=i.get(oe).__webglTexture;t.bindTexture(_e,Me),b(_e),t.unbindTexture()}}}const Mt=[];function ut(N){if(N.samples>0){if(fe(N)===!1){const T=N.textures,j=N.width,ue=N.height;let oe=n.COLOR_BUFFER_BIT;const _e=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(N),ie=T.length>1;if(ie)for(let M=0;M<T.length;M++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let M=0;M<T.length;M++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[M]);const R=i.get(T[M]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,j,ue,0,0,j,ue,oe,n.NEAREST),l===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+M),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Mt.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let M=0;M<T.length;M++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.RENDERBUFFER,Me.__webglColorRenderbuffer[M]);const R=i.get(T[M]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function st(N){return Math.min(s.maxSamples,N.samples)}function fe(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ht(N){const T=a.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Oe(N,T){const j=N.colorSpace,ue=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==kr&&j!==$n&&($e.getTransfer(j)===ft?(ue!==_n||oe!==cn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",j)),T}function ze(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=Y,this.getTextureUnits=ne,this.setTextureUnits=ae,this.setTexture2D=de,this.setTexture2DArray=pe,this.setTexture3D=be,this.setTextureCube=le,this.rebindTextures=gt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=fe,this.dispose=H}function Ug(n,e){function t(i,s=$n){let r;const a=$e.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===Zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cu)return n.BYTE;if(i===uu)return n.SHORT;if(i===ws)return n.UNSIGNED_SHORT;if(i===Yo)return n.INT;if(i===Rn)return n.UNSIGNED_INT;if(i===jt)return n.FLOAT;if(i===kt)return n.HALF_FLOAT;if(i===du)return n.ALPHA;if(i===pu)return n.RGB;if(i===_n)return n.RGBA;if(i===Xn)return n.DEPTH_COMPONENT;if(i===On)return n.DEPTH_STENCIL;if(i===jo)return n.RED;if(i===Jo)return n.RED_INTEGER;if(i===ri)return n.RG;if(i===Qo)return n.RG_INTEGER;if(i===$o)return n.RGBA_INTEGER;if(i===Rr||i===Cr||i===Pr||i===Dr)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ka||i===ja||i===Ja||i===Qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===eo||i===to||i===no||i===io||i===Br||i===so)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$a||i===eo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===to)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===no)return r.COMPRESSED_R11_EAC;if(i===io)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Br)return r.COMPRESSED_RG11_EAC;if(i===so)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ro||i===ao||i===oo||i===lo||i===co||i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===xo||i===vo||i===_o)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ro)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ao)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===So||i===yo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===So)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bo||i===Eo||i===zr||i===To)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$i?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`;class Og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wt({vertexShader:Ig,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bg extends ui{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,x=null,p=null;const y=typeof XRWebGLBinding<"u",g=new Og,m={},_=t.getContextAttributes();let P=null,b=null;const D=[],w=[],f=new Ae;let S=null,L=null;const E=new vn;E.viewport=new dt;const B=new vn;B.viewport=new dt;const U=[E,B],I=new Gf;let G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=D[J];return de===void 0&&(de=new fa,D[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=D[J];return de===void 0&&(de=new fa,D[J]=de),de.getGripSpace()},this.getHand=function(J){let de=D[J];return de===void 0&&(de=new fa,D[J]=de),de.getHandSpace()};function K(J){const de=w.indexOf(J.inputSource);if(de===-1)return;const pe=D[de];pe!==void 0&&(pe.update(J.inputSource,J.frame,c||a),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function C(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",O);for(let J=0;J<D.length;J++){const de=w[J];de!==null&&(w[J]=null,D[J].disconnect(de))}G=null,H=null,g.reset();for(const J in m)delete m[J];if(e.setRenderTarget(P),x=null,h=null,d=null,s=null,b=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(f.width,f.height,!1),L!==null){const J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",C),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,be=null,le=null;_.depth&&(le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?On:Xn,be=_.stencil?$i:Rn);const ge={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Ot(h.textureWidth,h.textureHeight,{format:_n,type:cn,depthTexture:new wi(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),b=new Ot(x.framebufferWidth,x.framebufferHeight,{format:_n,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(J){for(let de=0;de<J.removed.length;de++){const pe=J.removed[de],be=w.indexOf(pe);be>=0&&(w[be]=null,D[be].disconnect(pe))}for(let de=0;de<J.added.length;de++){const pe=J.added[de];let be=w.indexOf(pe);if(be===-1){for(let ge=0;ge<D.length;ge++)if(ge>=w.length){w.push(pe),be=ge;break}else if(w[ge]===null){w[ge]=pe,be=ge;break}if(be===-1)break}const le=D[be];le&&le.connect(pe)}}function V(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let de=J.near,pe=J.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),I.near=B.near=E.near=de,I.far=B.far=E.far=pe,(G!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,H=I.far),I.layers.mask=J.layers.mask|6,E.layers.mask=I.layers.mask&-5,B.layers.mask=I.layers.mask&-3;const be=J.parent,le=I.cameras;V(I,be);for(let ge=0;ge<le.length;ge++)V(le[ge],be);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,I,be)};function Y(J,de,pe){pe===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ls*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let ne=null;function ae(J,de){if(u=de.getViewerPose(c||a),p=de,u!==null){const pe=u.views;x!==null&&(e.setRenderTargetFramebuffer(b,x.framebuffer),e.setRenderTarget(b));let be=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,be=!0);for(let ce=0;ce<pe.length;ce++){const Re=pe[ce];let Ce=null;if(x!==null)Ce=x.getViewport(Re);else{const Xe=d.getViewSubImage(h,Re);Ce=Xe.viewport,ce===0&&(e.setRenderTargetTextures(b,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(b))}let Ie=U[ce];Ie===void 0&&(Ie=new vn,Ie.layers.enable(ce),Ie.viewport=new dt,U[ce]=Ie),Ie.matrix.fromArray(Re.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Re.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ce===0&&(I.matrix.copy(Ie.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),be===!0&&I.cameras.push(Ie)}const le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const ce=d.getDepthInformation(pe[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,s.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ce=0;ce<pe.length;ce++){const Re=pe[ce].camera;if(Re){let Ce=m[Re];Ce||(Ce=new Ru,m[Re]=Ce);const Ie=d.getCameraImage(Re);Ce.sourceTexture=Ie}}}}for(let pe=0;pe<D.length;pe++){const be=w[pe],le=D[pe];be!==null&&le!==void 0&&le.update(be,de,c||a)}ne&&ne(J,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),p=null}const me=new Uu;me.setAnimationLoop(ae),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}}const zg=new nt,Xu=new We;Xu.set(-1,0,0,0,1,0,0,0,1);function kg(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Cu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,P,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&x(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,P):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=e.get(m),P=_.envMap,b=_.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(b)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=P*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function x(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){const _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hg(n,e,t,i){let s={},r={};function a(_,P){const b=P.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,P){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));const D=P.program;i.updateUBOMapping(_,D);const w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){const P=n.createBuffer(),b=_.__size,D=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,b,D),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(_){const P=s[_.id],b=_.uniforms,D=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let w=0,f=b.length;w<f;w++){const S=b[w];if(Array.isArray(S))for(let L=0,E=S.length;L<E;L++)u(S[L],w,L,D);else u(S,w,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,P,b,D){if(h(_,P,b,D)===!0){const w=_.__offset,f=_.value;if(Array.isArray(f)){let S=0;for(let L=0;L<f.length;L++){const E=f[L],B=y(E,!0);d(E,_.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function d(_,P,b){typeof _=="number"||typeof _=="boolean"?P[b]=_:_.isMatrix3?(P[b]=_.elements[0],P[b+1]=_.elements[1],P[b+2]=_.elements[2],P[b+3]=0,P[b+4]=_.elements[3],P[b+5]=_.elements[4],P[b+6]=_.elements[5],P[b+7]=0,P[b+8]=_.elements[6],P[b+9]=_.elements[7],P[b+10]=_.elements[8],P[b+11]=0):ArrayBuffer.isView(_)?P.set(_.subarray(0,P.length-b),b):_.toArray(P,b)}function h(_,P,b,D){const w=_.value,f=P+"_"+b;if(Array.isArray(w)){D[f]===void 0&&(D[f]=[]);const S=D[f];let L=!1;for(let E=0;E<w.length;E++)x(w[E],S,E)===!0&&(L=!0);return L}return x(w,D,f)}function x(_,P,b){if(P[b]===void 0)return typeof _=="number"||typeof _=="boolean"?P[b]=_:ArrayBuffer.isView(_)?P[b]=_.slice():P[b]=_.clone(),!0;{const D=P[b];if(typeof _=="number"||typeof _=="boolean"){if(D!==_)return P[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(D.equals(_)===!1)return D.copy(_),!0}}return!1}function p(_){const P=_.uniforms;let b=0;const D=16;for(let f=0,S=P.length;f<S;f++){const L=Array.isArray(P[f])?P[f]:[P[f]];for(let E=0,B=L.length;E<B;E++){const U=L[E],I=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(P[f])||Array.isArray(U.value);let H=b;for(let C=0,O=I.length;C<O;C++){const V=I[C],Y=y(V,G),ne=b%D,ae=ne%Y.boundary,me=ne+ae;b+=ae,me!==0&&D-me<Y.storage&&(b+=D-me),C===0&&(H=b),b+=Y.storage}const K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((b-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const w=b%D;return w>0&&(b+=D-w),_.__size=b,_.__cache={},this}function y(_,P){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),P===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){const P=_.target;P.removeEventListener("dispose",g),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}const Gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function Vg(){return En===null&&(En=new Os(Gg,16,16,ri,kt),En.name="DFG_LUT",En.minFilter=Xt,En.magFilter=Xt,En.wrapS=Bn,En.wrapT=Bn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class Wg{constructor(e={}){const{canvas:t=Vh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:x=cn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const y=x,g=new Set([$o,Qo,Jo]),m=new Set([cn,Rn,ws,$i,Zo,Ko]),_=new Uint32Array(4),P=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let D=null,w=null;const f=[],S=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let B=!1,U=null,I=null,G=null,H=null;this._outputColorSpace=tn;let K=0,C=0,O=null,V=-1,Y=null;const ne=new dt,ae=new dt;let me=null;const J=new Ve(0);let de=0,pe=t.width,be=t.height,le=1,ge=null,Fe=null;const ce=new dt(0,0,pe,be),Re=new dt(0,0,pe,be);let Ce=!1;const Ie=new Cs,Xe=new al;let ve=!1,mt=!1;const Je=new nt,ke=new Z,it=new dt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function At(){return O===null?le:1}let q=i;function Mt(A,X){return t.getContext(A,X)}let ut,st,fe,ht,Oe,ze,N,T,j,ue,oe,_e,Me,ie,k,M,R,v,F,z,W,Q,se;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ko}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",he,!1),q===null){const X="webgl2";if(q=Mt(X,A),q===null)throw Mt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",he,!1),rt("WebGLRenderer: "+A.message),A}function xe(){ut=new Ym(q),ut.init(),W=new Ug(q,ut),st=new Fm(q,ut,e,W),fe=new Dg(q,ut),st.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),I=q.createFramebuffer(),G=q.createFramebuffer(),H=q.createFramebuffer(),ht=new jm(q),Oe=new vg,ze=new Ng(q,ut,fe,Oe,st,W,ht),N=new qm(E),T=new Zf(q),Q=new Um(q,T),j=new Zm(q,T,ht,Q),ue=new Qm(q,j,T,Q,ht),v=new Jm(q,st,ze),k=new Om(Oe),oe=new xg(E,N,ut,st,Q,k),_e=new kg(E,Oe),Me=new Mg,ie=new wg(ut),R=new Nm(E,N,fe,ue,p,l),M=new Pg(E,ue,st),se=new Hg(q,ht,st,fe),F=new Im(q,ut,ht),z=new Km(q,ut,ht),ht.programs=oe.programs,E.capabilities=st,E.extensions=ut,E.properties=Oe,E.renderLists=Me,E.shadowMap=M,E.state=fe,E.info=ht}y!==cn&&(L=new e0(y,t.width,t.height,o,s,r));const re=new Bg(E,q);this.xr=re,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A===void 0||A===le||(le=A,this.setSize(pe,be,!1))},this.getSize=function(A){return A.set(pe,be)},this.setSize=function(A,X,te=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=A,be=X,t.width=Math.floor(A*le),t.height=Math.floor(X*le),te===!0&&(t.style.width=A+"px",t.style.height=X+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(pe*le,be*le).floor()},this.setDrawingBufferSize=function(A,X,te){pe=A,be=X,le=te,t.width=Math.floor(A*te),t.height=Math.floor(X*te),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(y===cn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(ce)},this.setViewport=function(A,X,te,$){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,X,te,$),fe.viewport(ne.copy(ce).multiplyScalar(At()).round())},this.getScissor=function(A){return A.copy(Re)},this.setScissor=function(A,X,te,$){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,X,te,$),fe.scissor(ae.copy(Re).multiplyScalar(At()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(A){fe.setScissorTest(Ce=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){Fe=A},this.getClearColor=function(A){return A.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,te=!0){let $=0;if(A){let ee=!1;if(O!==null){const Se=O.texture.format;ee=g.has(Se)}if(ee){const Se=O.texture.type,De=m.has(Se),ye=R.getClearColor(),Te=R.getClearAlpha(),Be=ye.r,He=ye.g,Qe=ye.b;De?(_[0]=Be,_[1]=He,_[2]=Qe,_[3]=Te,q.clearBufferuiv(q.COLOR,0,_)):(P[0]=Be,P[1]=He,P[2]=Qe,P[3]=Te,q.clearBufferiv(q.COLOR,0,P))}else $|=q.COLOR_BUFFER_BIT}X&&($|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",he,!1),L!==null&&L.dispose(),R.dispose(),Me.dispose(),ie.dispose(),ze.dispose(),Oe.dispose(),N.dispose(),ue.dispose(),j.dispose(),Q.dispose(),se.dispose(),oe.dispose(),re.dispose(),re.removeEventListener("sessionstart",yl),re.removeEventListener("sessionend",bl),fi.stop()};function we(A){A.preventDefault(),Bl("WebGLRenderer: Context Lost."),B=!0}function Le(){Bl("WebGLRenderer: Context Restored."),B=!1;const A=ht.autoReset,X=M.enabled,te=M.autoUpdate,$=M.needsUpdate,ee=M.type;xe(),ht.autoReset=A,M.enabled=X,M.autoUpdate=te,M.needsUpdate=$,M.type=ee}function he(A){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pe(A){const X=A.target;X.removeEventListener("dispose",Pe),Ke(X)}function Ke(A){qt(A),Oe.remove(A)}function qt(A){const X=Oe.get(A).programs;X!==void 0&&(X.forEach(function(te){oe.releaseProgram(te)}),(A.isShaderMaterial||A.isNodeMaterial)&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,te,$,ee,Se){X===null&&(X=Ut);const De=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,ye=ah(A,X,te,$,ee);fe.setMaterial($,De);let Te=te.index,Be=1;if($.wireframe===!0){if(Te=j.getWireframeAttribute(te),Te===void 0)return;Be=2}const He=te.drawRange,Qe=te.attributes.position;let Ue=He.start*Be,je=(He.start+He.count)*Be;Se!==null&&(Ue=Math.max(Ue,Se.start*Be),je=Math.min(je,(Se.start+Se.count)*Be)),Te!==null?(Ue=Math.max(Ue,0),je=Math.min(je,Te.count)):Qe!=null&&(Ue=Math.max(Ue,0),je=Math.min(je,Qe.count));const Et=je-Ue;if(Et<0||Et===1/0)return;Q.setup(ee,$,ye,te,Te);let xt,pt=F;if(Te!==null&&(xt=T.get(Te),pt=z,pt.setIndex(xt)),ee.isMesh)$.wireframe===!0?(fe.setLineWidth($.wireframeLinewidth*At()),pt.setMode(q.LINES)):pt.setMode(q.TRIANGLES);else if(ee.isLine){let Ht=$.linewidth;Ht===void 0&&(Ht=1),fe.setLineWidth(Ht*At()),ee.isLineSegments?pt.setMode(q.LINES):ee.isLineLoop?pt.setMode(q.LINE_LOOP):pt.setMode(q.LINE_STRIP)}else ee.isPoints?pt.setMode(q.POINTS):ee.isSprite&&pt.setMode(q.TRIANGLES);if(ee.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))pt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Ht=ee._multiDrawStarts,Ne=ee._multiDrawCounts,Yt=ee._multiDrawCount,lt=Te?T.get(Te).bytesPerElement:1,di=Oe.get($).currentProgram.getUniforms();for(let Gt=0;Gt<Yt;Gt++)di.setValue(q,"_gl_DrawID",Gt),pt.render(Ht[Gt]/lt,Ne[Gt])}else if(ee.isInstancedMesh)pt.renderInstances(Ue,Et,ee.count);else if(te.isInstancedBufferGeometry){const Ht=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ne=Math.min(te.instanceCount,Ht);pt.renderInstances(Ue,Et,Ne)}else pt.render(Ue,Et)};function zs(A,X,te,$){U!==null&&A.isNodeMaterial&&U.setObject($,A),ve===!0&&k.setState(A,te,!1),A.transparent===!0&&A.side===zt&&A.forceSinglePass===!1?(A.side=Jt,A.needsUpdate=!0,ls(A,X,$),A.side=bi,A.needsUpdate=!0,ls(A,X,$),A.side=zt):ls(A,X,$)}this.compile=function(A,X,te=null){te===null&&(te=A),U!==null&&U.renderStart(A,X,te),w=ie.get(te),w.init(X),S.push(w),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),A!==te&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),mt=this.localClippingEnabled,ve=k.init(this.clippingPlanes,mt),ve===!0&&k.setGlobalState(this.clippingPlanes,X),U!==null&&M.render(w.state.shadowsArray,te,X);const $=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Se=ee.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){const ye=Se[De];zs(ye,te,X,ee),$.add(ye)}else zs(Se,te,X,ee),$.add(Se)}),w=S.pop(),U!==null&&U.renderEnd(),$},this.compileAsync=function(A,X,te=null){const $=this.compile(A,X,te);return new Promise(ee=>{function Se(){if($.forEach(function(De){const Te=Oe.get(De).currentProgram;(Te===void 0||Te.isReady())&&$.delete(De)}),$.size===0){ee(A);return}setTimeout(Se,10)}ut.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ta=null;function sh(A){ta&&ta(A)}function yl(){fi.stop()}function bl(){fi.start()}const fi=new Uu;fi.setAnimationLoop(sh),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(A){ta=A,re.setAnimationLoop(A),A===null?fi.stop():fi.start()},re.addEventListener("sessionstart",yl),re.addEventListener("sessionend",bl),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;U!==null&&U.renderStart(A,X);const te=re.enabled===!0&&re.isPresenting===!0,$=L!==null&&(O===null||te)&&L.begin(E,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(X),X=re.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,X,O),w=ie.get(A,S.length),w.init(X),w.state.textureUnits=ze.getTextureUnits(),S.push(w),Je.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Xe.setFromArrayCamera(X):Ie.setFromProjectionMatrix(Je,Mn,X.reversedDepth),mt=this.localClippingEnabled,ve=k.init(this.clippingPlanes,mt),D=Me.get(A,f.length),D.init(),f.push(D),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const De=E.xr.getDepthSensingMesh();De!==null&&na(De,X,-1/0,E.sortObjects)}na(A,X,0,E.sortObjects),D.finish(),U!==null&&U.updateLights(w.state.lightsArray),E.sortObjects===!0&&D.sort(ge,Fe),gt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,gt&&R.addToRenderList(D,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&k.beginShadows();const ee=w.state.shadowsArray;if(M.render(ee,A,X),ve===!0&&k.endShadows(),($&&L.hasRenderPass())===!1){const De=D.opaque,ye=D.transmissive;if(w.setupLights(),X.isArrayCamera){const Te=X.cameras;if(ye.length>0)for(let Be=0,He=Te.length;Be<He;Be++){const Qe=Te[Be];Tl(De,ye,A,Qe)}gt&&R.render(A);for(let Be=0,He=Te.length;Be<He;Be++){const Qe=Te[Be];El(D,A,Qe,Qe.viewport)}}else ye.length>0&&Tl(De,ye,A,X),gt&&R.render(A),El(D,A,X)}O!==null&&C===0&&(ze.updateMultisampleRenderTarget(O),ze.updateRenderTargetMipmap(O)),$&&L.end(E),A.isScene===!0&&A.onAfterRender(E,A,X),Q.resetDefaultState(),V=-1,Y=null,S.pop(),S.length>0?(w=S[S.length-1],ze.setTextureUnits(w.state.textureUnits),ve===!0&&k.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?D=f[f.length-1]:D=null,U!==null&&U.renderEnd()};function na(A,X,te,$){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const De=X.isArrayCamera?Xe:Ie;if(!A.frustumCulled||A.intersectsFrustum(De)){$&&it.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Je);const ye=ue.update(A),Te=A.material;Te.visible&&D.push(A,ye,Te,te,it.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const De=X.isArrayCamera?Xe:Ie;if(!A.frustumCulled||A.intersectsFrustum(De)){const ye=ue.update(A),Te=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),it.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),it.copy(ye.boundingSphere.center)),it.applyMatrix4(A.matrixWorld).applyMatrix4(Je)),Array.isArray(Te)){const Be=ye.groups;for(let He=0,Qe=Be.length;He<Qe;He++){const Ue=Be[He],je=Te[Ue.materialIndex];je&&je.visible&&D.push(A,ye,je,te,it.z,Ue,X)}}else Te.visible&&D.push(A,ye,Te,te,it.z,null,X)}}}const Se=A.children;for(let De=0,ye=Se.length;De<ye;De++)na(Se[De],X,te,$)}function El(A,X,te,$){const{opaque:ee,transmissive:Se,transparent:De}=A;w.setupLightsView(te),ve===!0&&k.setGlobalState(E.clippingPlanes,te),$&&fe.viewport(ne.copy($)),ee.length>0&&ks(ee,X,te),Se.length>0&&ks(Se,X,te),De.length>0&&ks(De,X,te),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Tl(A,X,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){const Ue=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new Ot(1,1,{generateMipmaps:!0,type:Ue?kt:cn,minFilter:Ti,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const Se=w.state.transmissionRenderTarget[$.id],De=$.viewport||ne;Se.setSize(De.z*E.transmissionResolutionScale,De.w*E.transmissionResolutionScale);const ye=E.getRenderTarget(),Te=E.getActiveCubeFace(),Be=E.getActiveMipmapLevel();E.setRenderTarget(Se),E.getClearColor(J),de=E.getClearAlpha(),de<1&&E.setClearColor(16777215,.5),E.clear(),gt&&R.render(te);const He=E.toneMapping;E.toneMapping=Gn;const Qe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),ve===!0&&k.setGlobalState(E.clippingPlanes,$),ks(A,te,$),ze.updateMultisampleRenderTarget(Se),ze.updateRenderTargetMipmap(Se),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let je=0,Et=X.length;je<Et;je++){const xt=X[je],{object:pt,geometry:Ht,material:Ne,group:Yt}=xt;if(Ne.side===zt&&pt.layers.test($.layers)){const lt=Ne.side;Ne.side=Jt,Ne.needsUpdate=!0,wl(pt,te,$,Ht,Ne,Yt),Ne.side=lt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(ze.updateMultisampleRenderTarget(Se),ze.updateRenderTargetMipmap(Se))}E.setRenderTarget(ye,Te,Be),E.setClearColor(J,de),Qe!==void 0&&($.viewport=Qe),E.toneMapping=He}function ks(A,X,te){const $=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Se=A.length;ee<Se;ee++){const De=A[ee],{object:ye,geometry:Te,group:Be}=De;let He=De.material;He.allowOverride===!0&&$!==null&&(He=$),ye.layers.test(te.layers)&&wl(ye,X,te,Te,He,Be)}}function wl(A,X,te,$,ee,Se){U!==null&&ee.isNodeMaterial&&U.setObject(A,ee),A.onBeforeRender(E,X,te,$,ee,Se),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(E,X,te,$,A,Se),ee.transparent===!0&&ee.side===zt&&ee.forceSinglePass===!1?(ee.side=Jt,ee.needsUpdate=!0,E.renderBufferDirect(te,X,$,ee,A,Se),ee.side=bi,ee.needsUpdate=!0,E.renderBufferDirect(te,X,$,ee,A,Se),ee.side=zt):E.renderBufferDirect(te,X,$,ee,A,Se),A.onAfterRender(E,X,te,$,ee,Se)}function Al(A){let X=0;for(const te of A)te.texture!==null&&X++;return X}function ls(A,X,te){X.isScene!==!0&&(X=Ut);const $=Oe.get(A),ee=w.state.lights,Se=w.state.shadowsArray,De=ee.state.version,ye=oe.getParameters(A,ee.state,Se,X,te,w.state.lightProbeGridArray),Te=oe.getProgramCacheKey(ye);let Be=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,$.fog=X.fog;const He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=N.get(A.envMap||$.environment,He),$.envMapRotation=$.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Pe),Be=new Map,$.programs=Be,$.programVariants=new Map);let Qe=Be.get(Te);if(Qe!==void 0){if($.currentProgram===Qe&&$.lightsStateVersion===De)return Rl(A,ye),Qe}else ye.uniforms=oe.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,te,ye),A.onBeforeCompile(ye,E),Qe=oe.acquireProgram(ye,Te),Be.set(Te,Qe),$.uniforms=ye.uniforms;const Ue=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=k.uniform),Rl(A,ye),$.needsLights=lh(A),$.lightsStateVersion=De,$.needsLights&&(Ue.ambientLightColor.value=ee.state.ambient,Ue.sunLights.value=ee.state.sun,Ue.sunLightShadows.value=ee.state.sunShadow,Ue.directionalLights.value=ee.state.directional,Ue.directionalLightShadows.value=ee.state.directionalShadow,Ue.spotLights.value=ee.state.spot,Ue.spotLightShadows.value=ee.state.spotShadow,Ue.rectAreaLights.value=ee.state.rectArea,Ue.ltc_1.value=ee.state.rectAreaLTC1,Ue.ltc_2.value=ee.state.rectAreaLTC2,Ue.pointLights.value=ee.state.point,Ue.pointLightShadows.value=ee.state.pointShadow,Ue.hemisphereLights.value=ee.state.hemi,Ue.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ue.sunShadowCascade.value=ee.state.sunShadowCascade,Ue.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ue.spotLightMatrix.value=ee.state.spotLightMatrix,Ue.spotLightMap.value=ee.state.spotLightMap,Ue.pointShadowMatrix.value=ee.state.pointShadowMatrix),$.numLightProbeGrids=Al(w.state.lightProbeGridArray),$.currentProgram=Qe,$.uniformsList=null,Qe}function rh(A,X,te,$,ee){const Se=Oe.get(A),De=Se.currentProgram.id+","+$+","+ee;let ye=Se.programVariants.get(De);return ye===void 0?(ye=ls(A,X,te),Se.programVariants.set(De,ye)):(Se.currentProgram=ye,Se.uniformsList=null,Se.outputColorSpace=$,Se.toneMapping=ee),ye}function Ll(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Ur.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Rl(A,X){const te=Oe.get(A);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function ah(A,X,te,$,ee){X.isScene!==!0&&(X=Ut),ze.resetTextureUnits();const Se=X.fog,De=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?X.environment:null,ye=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$e.workingColorSpace,Te=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Be=N.get($.envMap||De,Te),He=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Qe=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ue=!!te.morphAttributes.position,je=!!te.morphAttributes.normal,Et=!!te.morphAttributes.color;let xt=Gn;$.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(xt=E.toneMapping);const pt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ht=pt!==void 0?pt.length:0,Ne=Oe.get($),Yt=w.state.lights;if(ve===!0&&(mt===!0||A!==Y)){const _t=A===Y&&$.id===V;k.setState($,A,_t)}let lt=!1,di=!1;$.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Yt.state.version||ee.isBatchedMesh&&Ne.batching===!1||!ee.isBatchedMesh&&Ne.batching===!0||ee.isBatchedMesh&&Ne.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ne.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ne.instancing===!1||!ee.isInstancedMesh&&Ne.instancing===!0||ee.isSkinnedMesh&&Ne.skinning===!1||!ee.isSkinnedMesh&&Ne.skinning===!0||ee.isInstancedMesh&&Ne.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ne.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ne.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ne.instancingMorph===!1&&ee.morphTexture!==null||Ne.envMap!==Be||$.fog===!0&&Ne.fog!==Se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==k.numPlanes||Ne.numIntersection!==k.numIntersection)||Ne.vertexAlphas!==He||Ne.vertexTangents!==Qe||Ne.morphTargets!==Ue||Ne.morphNormals!==je||Ne.morphColors!==Et||Ne.morphTargetsCount!==Ht||Ne.numLightProbeGrids!==Al(w.state.lightProbeGridArray)?lt=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==xt)&&(di=!0):(lt=!0,Ne.__version=$.version);let Gt=Ne.currentProgram;(lt===!0||di===!0)&&(Gt=di===!0?rh($,X,ee,ye,xt):ls($,X,ee),U&&$.isNodeMaterial&&U.onUpdateProgram($,Gt,Ne));let Hs=!1,qn=!1,pi=!1;const et=Gt.getUniforms(),It=Ne.uniforms;if(fe.useProgram(Gt.program)&&(Hs=!0,qn=!0,pi=!0),$.id!==V&&(V=$.id,qn=!0),Hs||Y!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),et.setValue(q,"projectionMatrix",A.projectionMatrix),et.setValue(q,"viewMatrix",A.matrixWorldInverse);const Ct=et.map.cameraPosition;Ct!==void 0&&Ct.setValue(q,ke.setFromMatrixPosition(A.matrixWorld)),st.logarithmicDepthBuffer&&et.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&et.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,qn=!0,pi=!0)}if(Ne.needsLights&&(Yt.state.sunShadowMap.length>0&&et.setValue(q,"sunShadowMap",Yt.state.sunShadowMap,ze),Yt.state.directionalShadowMap.length>0&&et.setValue(q,"directionalShadowMap",Yt.state.directionalShadowMap,ze),Yt.state.spotShadowMap.length>0&&et.setValue(q,"spotShadowMap",Yt.state.spotShadowMap,ze),Yt.state.pointShadowMap.length>0&&et.setValue(q,"pointShadowMap",Yt.state.pointShadowMap,ze)),ee.isSkinnedMesh){et.setOptional(q,ee,"bindMatrix"),et.setOptional(q,ee,"bindMatrixInverse");const _t=ee.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),et.setValue(q,"boneTexture",_t.boneTexture,ze))}ee.isBatchedMesh&&(et.setOptional(q,ee,"batchingTexture"),et.setValue(q,"batchingTexture",ee._matricesTexture,ze),et.setOptional(q,ee,"batchingIdTexture"),et.setValue(q,"batchingIdTexture",ee._indirectTexture,ze),et.setOptional(q,ee,"batchingColorTexture"),ee._colorsTexture!==null&&et.setValue(q,"batchingColorTexture",ee._colorsTexture,ze));const dn=te.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&v.update(ee,te,Gt),(qn||Ne.receiveShadow!==ee.receiveShadow)&&(Ne.receiveShadow=ee.receiveShadow,et.setValue(q,"receiveShadow",ee.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&X.environment!==null&&(It.envMapIntensity.value=X.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=Vg()),qn){if(et.setValue(q,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&oh(It,pi),Se&&$.fog===!0&&_e.refreshFogUniforms(It,Se),_e.refreshMaterialUniforms(It,$,le,be,w.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const _t=b;let Ct=0;for(const Sn of w.state.lightProbeGridArray)Sn.texture!==null&&(_t.textures[Ct]=Sn.texture,_t.min[Ct]=Sn.boundingBox.min,_t.max[Ct]=Sn.boundingBox.max,_t.resolution[Ct]=Sn.resolution,_t.intensity[Ct]=Sn.intensity,Ct++);for(const Sn in _t)_t[Sn].length=Ct;It.probesSH.value=_t.textures,It.probesMin.value=_t.min,It.probesMax.value=_t.max,It.probesResolution.value=_t.resolution,It.probesIntensity.value=_t.intensity}Ur.upload(q,Ll(Ne),It,ze)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ur.upload(q,Ll(Ne),It,ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&et.setValue(q,"center",ee.center),et.setValue(q,"modelViewMatrix",ee.modelViewMatrix),et.setValue(q,"normalMatrix",ee.normalMatrix),et.setValue(q,"modelMatrix",ee.matrixWorld),$.uniformsGroups!==void 0){const _t=$.uniformsGroups;for(let Ct=0,Sn=_t.length;Ct<Sn;Ct++){const Pl=_t[Ct];se.update(Pl,Gt),se.bind(Pl,Gt)}}return Gt}function oh(A,X){A.ambientLightColor.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function lh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,X,te){const $=Oe.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=X,Oe.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const te=Oe.get(A);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,te=0){O=A,K=X,C=te;let $=null,ee=!1,Se=!1;if(A){const ye=Oe.get(A);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(q.FRAMEBUFFER,ye.__webglFramebuffer),ne.copy(A.viewport),ae.copy(A.scissor),me=A.scissorTest,fe.viewport(ne),fe.scissor(ae),fe.setScissorTest(me),V=-1;return}else if(ye.__webglFramebuffer===void 0)ze.setupRenderTarget(A);else if(ye.__hasExternalTextures)ze.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const He=A.depthTexture;if(ye.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(A)}}const Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Se=!0);const Be=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[X])?$=Be[X][te]:$=Be[X],ee=!0):A.samples>0&&ze.useMultisampledRTT(A)===!1?$=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?$=Be[te]:$=Be,ne.copy(A.viewport),ae.copy(A.scissor),me=A.scissorTest}else ne.copy(ce).multiplyScalar(le).round(),ae.copy(Re).multiplyScalar(le).round(),me=Ce;if(te!==0&&($=I),fe.bindFramebuffer(q.FRAMEBUFFER,$)&&fe.drawBuffers(A,$),fe.viewport(ne),fe.scissor(ae),fe.setScissorTest(me),ee){const ye=Oe.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye.__webglTexture,te)}else if(Se){const ye=X;for(let Te=0;Te<A.textures.length;Te++){const Be=Oe.get(A.textures[Te]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Te,Be.__webglTexture,te,ye)}}else if(A!==null&&te!==0){const ye=Oe.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ye.__webglTexture,te)}V=-1};function Cl(A){const X=Oe.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=st.textureFormatReadable(A.format),X.__typeReadable=st.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,te,$,ee,Se,De,ye=0){if(!(A&&A.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De]),Array.isArray(Te)&&(Te=Te[0]),Te){const Be=fe.getBoundFramebuffer(q.READ_FRAMEBUFFER);fe.bindFramebuffer(q.READ_FRAMEBUFFER,Te);try{const He=A.textures[ye],Qe=He.format,Ue=He.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ye);const je=Cl(He);if(je.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-$&&te>=0&&te<=A.height-ee&&q.readPixels(X,te,$,ee,W.convert(Qe),W.convert(Ue),Se)}finally{fe.bindFramebuffer(q.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,X,te,$,ee,Se,De,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De]),Array.isArray(Te)&&(Te=Te[0]),Te)if(X>=0&&X<=A.width-$&&te>=0&&te<=A.height-ee){const Be=fe.getBoundFramebuffer(q.READ_FRAMEBUFFER);fe.bindFramebuffer(q.READ_FRAMEBUFFER,Te);const He=A.textures[ye],Qe=He.format,Ue=He.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ye);const je=Cl(He);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Et=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Et),q.bufferData(q.PIXEL_PACK_BUFFER,Se.byteLength,q.STREAM_READ),q.readPixels(X,te,$,ee,W.convert(Qe),W.convert(Ue),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(q.READ_FRAMEBUFFER,Be);const xt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Wh(q,xt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Et),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Se),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Et),q.deleteSync(xt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,te=0){const $=Math.pow(2,-te),ee=Math.floor(A.image.width*$),Se=Math.floor(A.image.height*$),De=X!==null?X.x:0,ye=X!==null?X.y:0;ze.setTexture2D(A,0),fe.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,te,0,0,De,ye,ee,Se),fe.unbindTexture()},this.copyTextureToTexture=function(A,X,te=null,$=null,ee=0,Se=0){let De,ye,Te,Be,He,Qe,Ue,je,Et;const xt=A.isCompressedTexture?A.mipmaps[Se]:A.image;if(te!==null)De=te.max.x-te.min.x,ye=te.max.y-te.min.y,Te=te.isBox3?te.max.z-te.min.z:1,Be=te.min.x,He=te.min.y,Qe=te.isBox3?te.min.z:0;else{const et=Math.pow(2,-ee);De=Math.floor(A.width*et),ye=Math.floor(A.height*et),A.isDataArrayTexture?Te=xt.depth:A.isData3DTexture?Te=Math.floor(xt.depth*et):Te=1,Be=0,He=0,Qe=0}$!==null?(Ue=$.x,je=$.y,Et=$.z):(Ue=0,je=0,Et=0);const pt=W.convert(X.format),Ht=W.convert(X.type);let Ne;X.isData3DTexture?(ze.setTexture3D(X,0),Ne=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ze.setTexture2DArray(X,0),Ne=q.TEXTURE_2D_ARRAY):(ze.setTexture2D(X,0),Ne=q.TEXTURE_2D),fe.activeTexture(q.TEXTURE0),fe.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),fe.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),fe.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const Yt=fe.getParameter(q.UNPACK_ROW_LENGTH),lt=fe.getParameter(q.UNPACK_IMAGE_HEIGHT),di=fe.getParameter(q.UNPACK_SKIP_PIXELS),Gt=fe.getParameter(q.UNPACK_SKIP_ROWS),Hs=fe.getParameter(q.UNPACK_SKIP_IMAGES);fe.pixelStorei(q.UNPACK_ROW_LENGTH,xt.width),fe.pixelStorei(q.UNPACK_IMAGE_HEIGHT,xt.height),fe.pixelStorei(q.UNPACK_SKIP_PIXELS,Be),fe.pixelStorei(q.UNPACK_SKIP_ROWS,He),fe.pixelStorei(q.UNPACK_SKIP_IMAGES,Qe);const qn=A.isDataArrayTexture||A.isData3DTexture,pi=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const et=Oe.get(A),It=Oe.get(X),dn=Oe.get(et.__renderTarget),_t=Oe.get(It.__renderTarget);fe.bindFramebuffer(q.READ_FRAMEBUFFER,dn.__webglFramebuffer),fe.bindFramebuffer(q.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ct=0;Ct<Te;Ct++)qn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,ee,Qe+Ct),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Oe.get(X).__webglTexture,Se,Et+Ct)),q.blitFramebuffer(Be,He,Be+De,He+ye,Ue,je,Ue+De,je+ye,q.DEPTH_BUFFER_BIT,q.NEAREST);fe.bindFramebuffer(q.READ_FRAMEBUFFER,null),fe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||Oe.has(A)){const et=Oe.get(A),It=Oe.get(X);fe.bindFramebuffer(q.READ_FRAMEBUFFER,G),fe.bindFramebuffer(q.DRAW_FRAMEBUFFER,H);for(let dn=0;dn<Te;dn++)qn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,et.__webglTexture,ee,Qe+dn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,et.__webglTexture,ee),pi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,It.__webglTexture,Se,Et+dn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,It.__webglTexture,Se),ee!==0?q.blitFramebuffer(Be,He,Be+De,He+ye,Ue,je,Ue+De,je+ye,q.COLOR_BUFFER_BIT,q.NEAREST):pi?q.copyTexSubImage3D(Ne,Se,Ue,je,Et+dn,Be,He,De,ye):q.copyTexSubImage2D(Ne,Se,Ue,je,Be,He,De,ye);fe.bindFramebuffer(q.READ_FRAMEBUFFER,null),fe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else pi?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Ne,Se,Ue,je,Et,De,ye,Te,pt,Ht,xt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Ne,Se,Ue,je,Et,xt.width,xt.height,Te,pt,xt.data):q.texSubImage3D(Ne,Se,Ue,je,Et,De,ye,Te,pt,Ht,xt):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Se,Ue,je,De,ye,pt,Ht,xt.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Se,Ue,je,xt.width,xt.height,pt,xt.data):q.texSubImage2D(q.TEXTURE_2D,Se,Ue,je,De,ye,pt,Ht,xt);fe.pixelStorei(q.UNPACK_ROW_LENGTH,Yt),fe.pixelStorei(q.UNPACK_IMAGE_HEIGHT,lt),fe.pixelStorei(q.UNPACK_SKIP_PIXELS,di),fe.pixelStorei(q.UNPACK_SKIP_ROWS,Gt),fe.pixelStorei(q.UNPACK_SKIP_IMAGES,Hs),Se===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(Ne),fe.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ze.setTextureCube(A,0):A.isData3DTexture?ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ze.setTexture2DArray(A,0):ze.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){K=0,C=0,O=null,fe.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const Bc={type:"change"},ml={type:"start"},qu={type:"end"},xr=new Jr,zc=new wn,Xg=Math.cos(70*Zi.DEG2RAD),Pt=new Z,Qt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ca=1e-6;class qg extends qf{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hn.ROTATE,MIDDLE:Hn.DOLLY,RIGHT:Hn.PAN},this.touches={ONE:ti.ROTATE,TWO:ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new ai,this._lastTargetPosition=new Z,this._quat=new ai().setFromUnitVectors(e.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mc,this._sphericalDelta=new mc,this._scale=1,this._panOffset=new Z,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new Z,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Zg.bind(this),this._onPointerDown=Yg.bind(this),this._onPointerUp=Kg.bind(this),this._onContextMenu=nx.bind(this),this._onMouseWheel=Qg.bind(this),this._onKeyDown=$g.bind(this),this._onTouchStart=ex.bind(this),this._onTouchMove=tx.bind(this),this._onMouseDown=jg.bind(this),this._onMouseMove=Jg.bind(this),this._interceptControlDown=ix.bind(this),this._interceptControlUp=sx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ct.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Bc),this.update(),this.state=ct.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Qt:i>Math.PI&&(i-=Qt),s<-Math.PI?s+=Qt:s>Math.PI&&(s-=Qt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Pt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new Z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new Z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(xr.origin.copy(this.object.position),xr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xr.direction))<Xg?this.object.lookAt(this.target):(zc.setFromNormalAndCoplanarPoint(this.object.up,this.target),xr.intersectPlane(zc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ca||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ca||this._lastTargetPosition.distanceToSquared(this.target)>Ca?(this.dispatchEvent(Bc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Qt/60*this.autoRotateSpeed*e:Qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pt.copy(s).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Yg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Zg(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Kg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=ct.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jg(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ct.DOLLY;break;case Hn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}break;case Hn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(ml)}function Jg(n){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Qg(n){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(n.preventDefault(),this.dispatchEvent(ml),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(qu))}function $g(n){this.enabled!==!1&&this._handleKeyDown(n)}function ex(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ti.ROTATE:if(this.enableRotate===!1){this.state=ct.NONE;break}this._handleTouchStartRotate(n),this.state=ct.TOUCH_ROTATE;break;case ti.PAN:if(this.enablePan===!1){this.state=ct.NONE;break}this._handleTouchStartPan(n),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ct.TOUCH_DOLLY_PAN;break;case ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(ml)}function tx(n){switch(this._trackPointer(n),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ct.NONE}}function nx(n){this.enabled!==!1&&n.preventDefault()}function ix(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Pa=new wn,vr=new Xf,Vi=new Ae,Da=new Z;class rx extends qg{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Hn.PAN,MIDDLE:Hn.DOLLY,RIGHT:Hn.ROTATE},this.touches={ONE:ti.PAN,TWO:ti.DOLLY_ROTATE},this._panWorldStart=new Z}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Pa.setFromNormalAndCoplanarPoint(this.object.up,this.target);const i=this.domElement.getBoundingClientRect();Vi.x=(e.clientX-i.left)/i.width*2-1,Vi.y=-((e.clientY-i.top)/i.height)*2+1,vr.setFromCamera(Vi,this.object),vr.ray.intersectPlane(Pa,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}const i=this.domElement.getBoundingClientRect();Vi.x=(e.clientX-i.left)/i.width*2-1,Vi.y=-((e.clientY-i.top)/i.height)*2+1,vr.setFromCamera(Vi,this.object),vr.ray.intersectPlane(Pa,Da)&&(Da.sub(this._panWorldStart),this._panOffset.copy(Da).negate(),this.update())}}const Ir={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class hi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ax=new fl(-1,1,1,-1,0,1);class ox extends yt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const lx=new ox;class Bs{constructor(e){this._mesh=new vt(lx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ax)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class cx extends hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ii.clone(e.uniforms),this.material=new wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kc extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ux extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ae);this._width=i.width,this._height=i.height,t=new Ot(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cx(Ir),this.copyPass.material.blending=yi,this.timer=new Vf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}kc!==void 0&&(a instanceof kc?i=!0:a instanceof ux&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Hc extends hi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}class fx extends hi{constructor(e){super(),this.cam=e,this.m=new wt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},d:{value:null},ip:{value:new nt},p:{value:new nt},r:{value:9},px:{value:new Ae},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform mat4 ip,p;uniform float r,k;uniform vec2 px;
vec3 P(vec2 q){vec4 a=ip*vec4(vec3(q,texture2D(d,q).x)*2.-1.,1.);return a.xyz/a.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).x;if(z>=1.){gl_FragColor=c;return;}vec3 o=P(u);vec3 dx1=P(u+vec2(px.x,0.))-o,dx2=o-P(u-vec2(px.x,0.)),dy1=P(u+vec2(0.,px.y))-o,dy2=o-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float R=min(r*p[1][1]/-o.z*.5,.12),s=0.;vec2 asp=vec2(px.x/px.y,1.);
for(int i=0;i<16;i++){float f=(float(i)+g)/16.,a=6.2832*(g+float(i)*.618034);vec3 v=P(u+vec2(cos(a),sin(a))*asp*R*sqrt(f))-o;float l=length(v)+1e-4;s+=max(dot(v/l,n)-.08,0.)*smoothstep(r*2.2,r*.4,l);}
float ao=clamp(1.-s/16.*2.3*k,0.,1.);gl_FragColor=vec4(c.rgb*mix(vec3(ao),vec3(1.),.12),c.a);}`}),this.q=new Bs(this.m)}setSize(e,t){this.m.uniforms.px.value.set(1/e,1/t)}render(e,t,i){const s=this.m.uniforms;s.t.value=i.texture,s.d.value=i.depthTexture,s.p.value.copy(this.cam.projectionMatrix),s.ip.value.copy(this.cam.projectionMatrixInverse),e.setRenderTarget(this.renderToScreen?null:t),this.q.render(e)}}const dx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ts extends hi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ot(r,a,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Ot(r,a,{type:kt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Ot(r,a,{type:kt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=dx;this.highPassUniforms=ii.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ae(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ii.clone(Ir.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:Ir.vertexShader,fragmentShader:Ir.fragmentShader,premultipliedAlpha:!0,blending:za,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new rl,this._fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new wt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}}ts.BlurDirectionX=new Ae(1,0);ts.BlurDirectionY=new Ae(0,1);const _r={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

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

		}`},Mr={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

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

		}`},Na={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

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

		}`};class px extends hi{constructor(){super(),this._edgesRT=new Ot(1,1,{depthBuffer:!1,type:kt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Ot(1,1,{depthBuffer:!1,type:kt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Ft,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Xt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const i=new Image;i.src=this._getSearchTexture(),i.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Ft,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=i,this._searchTexture.magFilter=St,this._searchTexture.minFilter=St,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=ii.clone(_r.uniforms),this._materialEdges=new wt({defines:Object.assign({},_r.defines),uniforms:this._uniformsEdges,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader}),this._uniformsWeights=ii.clone(Mr.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new wt({defines:Object.assign({},Mr.defines),uniforms:this._uniformsWeights,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader}),this._uniformsBlend=ii.clone(Na.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new wt({uniforms:this._uniformsBlend,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader}),this._fsQuad=new Bs(null)}render(e,t,i){this._uniformsEdges.tDiffuse.value=i.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=i.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const Sr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class mx extends hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=ii.clone(Sr.uniforms),this.material=new Pu({name:Sr.name,uniforms:this.uniforms,vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader}),this._fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ho?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const kn={gwangju:{map:[126.85,35.16,"L",0],name:"광주",say:'"광주시청으로 이동", "전남대 보여줘", "치평동 1200번지로 가줘", "쌍촌동 보여줘", "다음"',dir:"data/",home:[-500,600,15500],tag:"실증 후보",peak:{re:/무등산/,name:"무등산",at:[14375,-3975,6500,1.05,.9]},zones:{bongsan:"봉산",sochon:"소촌",songjeong:"송정",songha:"송하",pungam:"풍암",deoknam:"덕남",jinwol:"진월",bongseon:"봉선",wolsan:"월산",jiwon:"지원",wolnam:"월남",sansu:"산수",gakhwa:"각화",ilgok:"일곡",bonchon:"본촌",dongun:"동운"}},daejeon:{map:[127.38,36.35,"R",4],name:"대전",say:'"대전시청으로 이동", "충남대 보여줘", "둔산동 1420번지로 가줘", "부사동 보여줘", "다음"',dir:"data-daejeon/",home:null,tag:"예시",peak:{re:/식장산/,name:"식장산",at:[8700,-5575,6500,1.05,.9]},zones:{}},sejong:{map:[127.29,36.48,"L",-2],name:"세종",say:'"세종시청으로 이동", "정부세종청사 보여줘", "조치원역으로 가줘", "금남면 용포리 보여줘", "다음"',dir:"data-sejong/",home:[-1e3,6500,25e3],tag:"예시",peak:{re:/원수산/,name:"원수산",at:[-1030,4082,4200,1.05,.9]},zones:{}},incheon:{map:[126.7,37.46,"L",6],name:"인천",say:'"인천시청으로 이동", "인천대 보여줘", "구월동 보여줘", "인천국제공항으로 가줘", "다음"',dir:"data-incheon/",home:[-5500,4500,25e3],tag:"예시",peak:{re:/계양산/,name:"계양산",at:[850,10746,5200,1.05,.9]},zones:{}},seoul:{map:[126.98,37.57,"R",-6],name:"서울",say:'"서울시청으로 이동", "서울대 보여줘", "역삼동 보여줘", "서울역으로 가줘", "다음"',dir:"data-seoul/",home:null,tag:"예시",peak:{re:/북한산/,name:"북한산",at:[152,9983,6500,1.05,.9]},zones:{}},busan:{map:[129.07,35.18,"R",14],name:"부산",say:'"부산시청으로 이동", "부산대 보여줘", "온천동 보여줘", "부산역으로 가줘", "다음"',dir:"data-busan/",home:null,tag:"예시",peak:{re:/금정산/,name:"금정산",at:[-2498,11111,6500,1.05,.9]},zones:{}},daegu:{map:[128.6,35.87,"R",-14],name:"대구",say:'"대구시청으로 이동", "경북대 보여줘", "범어동 보여줘", "동대구역으로 가줘", "다음"',dir:"data-daegu/",home:[0,1500,27e3],tag:"예시",peak:{re:/팔공산/,name:"팔공산",at:[8145,16230,7500,1.05,.9]},zones:{}},ulsan:{map:[129.31,35.54,"R",1],name:"울산",say:'"울산시청으로 이동", "울산대 보여줘", "삼산동 보여줘", "태화강역으로 가줘", "다음"',dir:"data-ulsan/",home:[-1e3,1500,26e3],tag:"예시",peak:{re:/문수산/,name:"문수산",at:[-8585,-678,6500,1.05,.9]},zones:{}},jeju:{map:[126.53,33.42,"R",-2],name:"제주",say:'"제주시청으로 이동", "제주대 보여줘", "노형동 보여줘", "제주국제공항으로 가줘", "다음"',dir:"data-jeju/",home:null,tag:"예시",peak:{re:/한라산|백록담/,name:"한라산",at:[-150,-15290,9e3,1.05,.9]},zones:{}}},Gc=new URLSearchParams(location.search).get("city"),Si=kn[Gc]?Gc:"gwangju",Bt=kn[Si],Yu=n=>Bt.home||[n.x0+n.w*n.cell/2,n.y0+n.h*n.cell/2,Math.max(n.w,n.h*1.3)*n.cell*.43],Co=(n,e)=>{try{sessionStorage.setItem("ui",e?"1":"")}catch{}const t=new URL(location.href);n==="gwangju"?t.searchParams.delete("city"):t.searchParams.set("city",n),location.href=t};async function Fn(n){const e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);let t=await e.arrayBuffer();const i=new Uint8Array(t,0,2);return i[0]===31&&i[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t}const Zu=async n=>JSON.parse(new TextDecoder().decode(await Fn(n))),hn="./web/public/"+Bt.dir;function gx(n,e){const{w:t,h:i,x0:s,y0:r,cell:a}=n,o=new Uint16Array(e,0,t*i),l=new Uint16Array(e,t*i*2,t*i),c=new Float32Array(t*i);for(let d=0;d<c.length;d++)c[d]=(o[d]-1e3)/10;return{z:c,ins:l,at:(d,h)=>{let x=Math.min(Math.max((d-s)/a,0),t-1.001),p=Math.min(Math.max((h-r)/a,0),i-1.001);const y=x|0,g=p|0,m=x-y,_=p-g,P=g*t+y;return m+_<=1?c[P]+m*(c[P+1]-c[P])+_*(c[P+t]-c[P]):c[P+t+1]+(1-m)*(c[P+t]-c[P+t+1])+(1-_)*(c[P+1]-c[P+t+1])},...n}}function xx(n,e,t){const i=new DataView(n),s={n:e,cnt:new Uint16Array(e),dn:new Uint16Array(e),zone:new Uint8Array(e),closed:new Uint8Array(e),blk:new Int8Array(e),len:new Float32Array(e),off:new Uint32Array(e+1)};for(let a=0;a<e;a++){const o=a*12;s.cnt[a]=i.getUint16(o,1),s.dn[a]=i.getUint16(o+2,1),s.zone[a]=i.getUint8(o+4),s.closed[a]=i.getUint8(o+5),s.blk[a]=i.getInt8(o+6),s.len[a]=i.getFloat32(o+8,1),s.off[a+1]=s.off[a]+s.cnt[a]}let r=e*12;return s.xyz=new Float32Array(n,r,t*3),r+=t*12,s.q=new Int16Array(n,r,24*e),r+=48*e,s.name=new Uint16Array(n,r,e),r+=2*e,r+=(4-2*e%4)%4,s.p=new Uint8Array(n,r,24*e),s}const Wi=n=>{const e=n/200;return Math.sign(e)*e*e},Ds=new Set,Po=[];let Do=!1,gl=0;function vx(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;Ds.size&&Ds.clear(),gl=0;let r=Ku(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o=0,l=0,c=0;if(i&&(r=Ex(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let h=t;h<s;h+=t){const x=n[h],p=n[h+1];x<o&&(o=x),p<l&&(l=p),x>u&&(u=x),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}for(Vc(r,a,o,l,c);Po.length;)Vc(Po.pop(),a,o,l,c);return a}function Ku(n,e,t,i,s){let r=null;const a=Ox(n,e,t,i);if(s===a>0)for(let o=e;o<t;o+=i)r=qc(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=qc(o/i|0,n[o],n[o+1],r);return r&&Ns(r,r.next)&&(Is(r),r=r.next),r}function Ai(n,e=n){const t=e===n;let i=n,s;do s=!1,i!==i.next&&(Ds.size===0||!Ds.has(i))&&(Ns(i,i.next)||bt(i.prev,i,i.next)===0)?((t||i===e)&&(e=i.prev),Do=!0,Is(i),i=i.prev,s=!0):(t||i!==e)&&(i=i.next,s=!t);while(s||i!==e);return e}function Vc(n,e,t,i,s){s&&Px(n,t,i,s);let r=n,a=!1,o=s?_x(n):!1,l=0;for(;n.prev!==n.next;){const c=n.prev,u=n.next,d=bt(c,n,u);if(d<0&&(o||(s?Sx(n,t,i,s):Mx(n)))){e.push(c.i,n.i,u.i),l-=d,Is(n),n=u,r=u;continue}if(o=!1,n=u,n===r){if(Do=!1,n=Ai(n),Do){r=n;continue}if(!a){n=yx(n,e),r=n,a=!0;continue}bx(n);break}}gl+=l}function _x(n){let e=n;do{if(bt(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==n);return!0}function Mx(n){const e=n.prev,t=n,i=n.next,s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),x=Math.max(o,l,c);let p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=x&&!(s===p.x&&o===p.y)&&qr(s,o,r,l,a,c,p.x,p.y)&&bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sx(n,e,t,i){const s=n.prev,r=n,a=n.next,o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,x=Math.min(o,l,c),p=Math.min(u,d,h),y=Math.max(o,l,c),g=Math.max(u,d,h),m=Fo(x,p,e,t,i),_=Fo(y,g,e,t,i);let P=n.prevZ;for(;P&&P.z>=m;){if(P.x>=x&&P.x<=y&&P.y>=p&&P.y<=g&&P!==a&&!(o===P.x&&u===P.y)&&qr(o,u,l,d,c,h,P.x,P.y)&&bt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}let b=n.nextZ;for(;b&&b.z<=_;){if(b.x>=x&&b.x<=y&&b.y>=p&&b.y<=g&&b!==a&&!(o===b.x&&u===b.y)&&qr(o,u,l,d,c,h,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function yx(n,e){let t=n,i=!1;do{const s=t.prev,r=t.next.next;Qu(s,t,t.next,r,!1)&&Us(s,r)&&Us(r,s)&&(e.push(s.i,t.i,r.i),gl+=Math.abs(bt(s,t,r)),Is(t),Is(t.next),t=n=r,i=!0),t=t.next}while(t!==n);return i?Ai(t):t}function bx(n){let e=n;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&Ux(e,t)){let i=$u(e,t);e=Ai(e,e.next),i=Ai(i,i.next),Po.push(i,e);return}t=t.next}e=e.next}while(e!==n)}let No=!1;function Ex(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ku(n,o,l,i,!1);c===c.next&&Ds.add(c),s.push(Nx(c))}s.sort(Tx),Ax(n.length/i,e.length),Ju(t,t),No=!0;for(let r=0;r<s.length;r++)t=wx(s[r],t);return No=!1,Ai(t)}function Tx(n,e){return n.x-e.x||n.y-e.y||(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)}function wx(n,e){const t=Rx(n,e);if(!t)return e;const i=$u(t,n),s=i.next;Ju(t,s.next),Ai(i.prev,i);const r=t.prev;return bt(r,t,n)===0&&(r.x-t.x)*(n.x-t.x)+(r.y-t.y)*(n.y-t.y)<0?t:Ai(t,t.next)}const ju=16;let Tt=new Float64Array(0),Xr=0;const Uo=[],Io=[];function Ax(n,e){const t=Math.ceil((n+2*e)/ju)+e+2;Tt.length<t*4&&(Tt=new Float64Array(t*4)),Xr=0}function Ju(n,e){let t=n;do{const i=Xr++;Uo[i]=t;let s=t.x,r=t.y,a=t.x,o=t.y,l=0;do{const u=t.next;t.z=i,u.x<s&&(s=u.x),u.x>a&&(a=u.x),u.y<r&&(r=u.y),u.y>o&&(o=u.y),t=u}while(++l<ju&&t!==e);Io[i]=t;const c=i*4;Tt[c]=s,Tt[c+1]=r,Tt[c+2]=a,Tt[c+3]=o}while(t!==e)}function Lx(n,e){const t=n.z*4;e.x<Tt[t]&&(Tt[t]=e.x),e.y<Tt[t+1]&&(Tt[t+1]=e.y),e.x>Tt[t+2]&&(Tt[t+2]=e.x),e.y>Tt[t+3]&&(Tt[t+3]=e.y)}function Wc(n){let e=Io[n];for(;e.prev.next!==e;)e=e.next;return Io[n]=e,e}function Xc(n){let e=Uo[n];for(;e.prev.next!==e;)e=e.next;return Uo[n]=e,e}function Rx(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Ns(n,t))return t;for(let h=0,x=0;h<Xr;h++,x+=4){if(s<Tt[x+1]||s>Tt[x+3]||Tt[x]>i||Tt[x+2]<=r)continue;const p=Wc(h);t=Xc(h);do{if(Ns(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const y=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=i&&y>r&&(r=y,a=t.x<t.next.x?t:t.next,y===i))return a}t=t.next}while(t!==p)}if(!a)return null;const o=a.x,l=a.y,c=Math.min(s,l),u=Math.max(s,l);let d=1/0;for(let h=0,x=0;h<Xr;h++,x+=4){if(Tt[x+2]<o||Tt[x]>i||Tt[x+3]<c||Tt[x+1]>u)continue;const p=Wc(h);t=Xc(h);do{if(i>=t.x&&t.x>=o&&i!==t.x&&qr(s<l?i:r,s,o,l,s<l?r:i,s,t.x,t.y)){const y=Math.abs(s-t.y)/(i-t.x);(Us(t,n)||t.y===s&&t.next.y===s&&t.next.x>i)&&(y<d||y===d&&(t.x>a.x||t.x===a.x&&Cx(a,t)))&&(a=t,d=y)}t=t.next}while(t!==p)}return a}function Cx(n,e){return bt(n.prev,n,e.prev)<0&&bt(e.next,n,n.next)<0}const ln=[];let Ki=[],Mi=new Uint32Array(0),gs=new Uint32Array(0);const xs=new Uint32Array(256);function Px(n,e,t,i){let s=n,r=0;do s.z=Fo(s.x,s.y,e,t,i),ln[r++]=s,s=s.next;while(s!==n);Dx(r);let a=null;for(let o=0;o<r;o++){const l=ln[o];l.prevZ=a,a&&(a.nextZ=l),a=l}a.nextZ=null,ln.fill(null,0,r),Ki.fill(null,0,r)}function Dx(n){if(n<=32){for(let e=1;e<n;e++){const t=ln[e],i=t.z;let s=e-1;for(;s>=0&&ln[s].z>i;)ln[s+1]=ln[s],s--;ln[s+1]=t}return}Mi.length<n&&(Mi=new Uint32Array(n),gs=new Uint32Array(n),Ki=new Array(n));for(let e=0;e<n;e++)Mi[e]=ln[e].z;yr(n,ln,Mi,Ki,gs,0),yr(n,Ki,gs,ln,Mi,8),yr(n,ln,Mi,Ki,gs,16),yr(n,Ki,gs,ln,Mi,24)}function yr(n,e,t,i,s,r){xs.fill(0);for(let o=0;o<n;o++)xs[t[o]>>>r&255]++;let a=0;for(let o=0;o<256;o++){const l=xs[o];xs[o]=a,a+=l}for(let o=0;o<n;o++){const l=t[o],c=xs[l>>>r&255]++;i[c]=e[o],s[c]=l}}function Fo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Nx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ux(n,e){const t=Ns(n,e)&&bt(n.prev,n,n.next)>0&&bt(e.prev,e,e.next)>0;return n.next.i!==e.i&&(t||Us(n,e)&&Us(e,n)&&(bt(n.prev,n,e.prev)!==0||bt(n,e.prev,e)!==0))&&!Ix(n,e)&&(t||Fx(n,e))}function bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ns(n,e){return n.x===e.x&&n.y===e.y}function Qu(n,e,t,i,s=!0){const r=bt(n,e,t),a=bt(n,e,i),o=bt(t,i,n),l=bt(t,i,e);return(r>0&&a<0||r<0&&a>0)&&(o>0&&l<0||o<0&&l>0)?!0:s?!!(r===0&&br(n,t,e)||a===0&&br(n,i,e)||o===0&&br(t,n,i)||l===0&&br(t,e,i)):!1}function br(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ix(n,e){const t=Math.min(n.x,e.x),i=Math.max(n.x,e.x),s=Math.min(n.y,e.y),r=Math.max(n.y,e.y);let a=n;do{const o=a.next;if(a.x>i&&o.x>i||a.x<t&&o.x<t||a.y>r&&o.y>r||a.y<s&&o.y<s){a=o;continue}if(a.i!==n.i&&o.i!==n.i&&a.i!==e.i&&o.i!==e.i&&Qu(a,o,n,e))return!0;a=o}while(a!==n);return!1}function Us(n,e){return bt(n.prev,n,n.next)<0?bt(n,e,n.next)>=0&&bt(n,n.prev,e)>=0:bt(n,e,n.prev)<0||bt(n,n.next,e)<0}function Fx(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do{const a=t.next;t.y>r!=a.y>r&&s<(a.x-t.x)*(r-t.y)/(a.y-t.y)+t.x&&(i=!i),t=a}while(t!==n);return i}function $u(n,e){const t=Oo(n.i,n.x,n.y),i=Oo(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function qc(n,e,t,i){const s=Oo(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Is(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),No&&Lx(n.prev,n.next)}function Oo(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Ox(n,e,t,i){const s=n[e+1];let r=0;for(let a=e,o=t-i;a<t;a+=i)r+=(n[o]-n[a])*(n[a+1]-s+(n[o+1]-s)),o=a;return r}const Tn=8,ji=256,Bx=19,zx=7,Ua=Tn*ji,Ia=()=>{const n=new Os(new Uint8Array(4),1,1);return n.needsUpdate=!0,n},Ms={uSat:{value:0},uS0:{value:Ia()},uS1:{value:Ia()},uS2:{value:Ia()},uSC:{value:[0,1,2].map(()=>new dt(0,0,9,9))},uSM:{value:[0,1,2].map(()=>new dt)}},kx=`uniform float uSat;uniform sampler2D uS0,uS1,uS2;uniform vec4 uSC[3],uSM[3];
vec2 suv(int i,vec2 p){vec4 c=i==0?uSC[0]:i==1?uSC[1]:uSC[2],m=i==0?uSM[0]:i==1?uSM[1]:uSM[2];vec2 q=vec2(p.x,-p.y)-c.xy;return vec2(dot(m.xy,q),dot(m.zw,q))+c.zw;}
float sin1(vec2 u){vec2 a=min(u,1.-u);return smoothstep(0.,.03,min(a.x,a.y));}
vec4 sat(vec2 p){if(uSat<.5)return vec4(0.);vec2 a=suv(0,p),b=suv(1,p),c=suv(2,p);vec4 A=texture2D(uS0,a),B=texture2D(uS1,b),C=texture2D(uS2,c);float w=C.a*sin1(c);vec3 o=C.rgb;float k=B.a*sin1(b);o=mix(o,B.rgb,k);w=max(w,k);k=A.a*sin1(a);o=mix(o,A.rgb,k);return vec4(o*1.12,max(w,k));}`,Fr=(n,e,t)=>{const i=e/n.s,s=t/n.s,r=[0,0];let a=0;for(let o=0;o<4;o++)for(let l=0;l<4-o;l++,a++){const c=i**o*s**l;r[0]+=n.c[0][a]*c,r[1]+=n.c[1][a]*c}return r},Hx=(n,e,t)=>{const[i,s]=Fr(n,e,t);return[i*360-180,Math.atan(Math.sinh(Math.PI*(1-2*s)))*180/Math.PI]};function Gx(n,e){const t=new Map,i=[0,1,2].map(c=>{const u=document.createElement("canvas");u.width=u.height=Ua;const d=new Au(u);return d.colorSpace=tn,d.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),d.premultiplyAlpha=!1,Ms["uS"+c].value=d,{i:c,c:u,x:u.getContext("2d"),t:d,id:"",dirty:!1}}),s={key:"",on:!1,ok:0,bad:0,onstate:null},r=c=>String(c||"").replace(/[^A-Za-z0-9-]/g,""),a=(c,u,d,h)=>{c.x.drawImage(h,(u-c.tx)*ji,(d-c.ty)*ji,ji,ji),c.dirty=!0},o=(c,u,d)=>{const h=2**c.z,x=c.z+"/"+d+"/"+u;if(u<0||d<0||u>=h||d>=h)return;let p=t.get(x);if(p){t.delete(x),t.set(x,p),p.ok&&a(c,u,d,p.im);return}p={im:new Image,ok:!1},t.set(x,p);const y=s.key;p.im.crossOrigin="anonymous",p.im.onload=()=>{var g;if(y===s.key){p.ok=!0,s.ok++||(g=s.onstate)==null||g.call(s,"ok");for(const m of i)m.z===c.z&&u>=m.tx&&u<m.tx+Tn&&d>=m.ty&&d<m.ty+Tn&&a(m,u,d,p.im)}},p.im.onerror=()=>{var g;y===s.key&&!s.ok&&++s.bad===12&&((g=s.onstate)==null||g.call(s,"bad"))},p.im.src=`https://api.vworld.kr/req/wmts/1.0.0/${s.key}/Satellite/${c.z}/${d}/${u}.jpeg`,t.size>900&&t.delete(t.keys().next().value)};let l=0;return s.update=(c,u,d)=>{if(Ms.uSat.value=s.on&&s.ok?1:0,!s.on||!s.key||s.bad>=12&&!s.ok)return;const h=Fr(n,c,u),x=50,p=Fr(n,c+x,u),y=Fr(n,c,u+x),g=.768*d/innerHeight/Math.min(devicePixelRatio,1.5),m=Math.ceil(Math.log2(x/(p[0]-h[0])/ji/g)-.35);for(const _ of i){const P=Math.max(zx,Math.min(Bx,m)-2*_.i),b=2**P,D=Math.round(h[0]*b)-Tn/2,w=Math.round(h[1]*b)-Tn/2,f=P+"/"+D+"/"+w;if(f!==_.id){Object.assign(_,{id:f,z:P,tx:D,ty:w,dirty:!0}),_.x.clearRect(0,0,Ua,Ua);const S=[];for(let L=0;L<Tn;L++)for(let E=0;E<Tn;E++)S.push([D+E,w+L,Math.hypot(E-3.5,L-3.5)]);S.sort((L,E)=>L[2]-E[2]);for(const[L,E]of S)o(_,L,E);_.now=!0}if(_.now||_.dirty&&performance.now()-l>180){if(_.now){const S=b/Tn;_.C=[c,u,(h[0]*b-D)/Tn,1-(h[1]*b-w)/Tn],_.M=[(p[0]-h[0])*S/x,(y[0]-h[0])*S/x,-(p[1]-h[1])*S/x,-(y[1]-h[1])*S/x],Ms.uSC.value[_.i].set(..._.C),Ms.uSM.value[_.i].set(..._.M)}_.now=_.dirty=!1,_.t.needsUpdate=!0,l=performance.now(),s.fresh=!0}}},s.setKey=c=>{s.key=r(c),s.ok=s.bad=0,t.clear(),i.forEach(u=>u.id="")},s.init=async()=>{try{localStorage.removeItem("vworld-key")}catch{}let c="";try{c=(await(await fetch(hn+"../vworld.json",{cache:"no-cache"})).json()).key||""}catch{}return s.setKey(c),!!s.key},s}const eh={value:null},th={value:new dt},ea="{vec4 st=sat(vW.xz);diffuseColor.rgb=mix(diffuseColor.rgb,st.rgb,st.a);}",fn={night:{value:0},cut:{value:new dt(0,0,0,0)},ghost:{value:0},sel:{value:new Ae(-1,-1)},time:{value:0}},Vx=`float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .5*vn(p)+.25*vn(p*2.1+7.)+.125*vn(p*4.3+3.)+.125*vn(p*8.7);}`,xl="if(uCut.w>0.&&distance(vW.xz,uCut.xy)<uCut.z)discard;";function Cn(n,{vh:e="",vb:t="",fh:i="",color:s="",rough:r="",emi:a="",norm:o=""},l){return n.onBeforeCompile=c=>{Object.assign(c.uniforms,{uNight:fn.night,uCut:fn.cut,uGhost:fn.ghost,uSel:fn.sel,uTime:fn.time,uCov:eh,uCovB:th,...Ms}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`+t),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uNight,uGhost,uTime;uniform vec4 uCut;uniform vec2 uSel;`+Vx+(/sat\(|SAT/.test(s)?kx:"")+i).replace("#include <color_fragment>",`#include <color_fragment>
`+xl+s+`
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2)))*vec3(.32,.42,.5),uGhost*.85);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+r).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+o).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)},n.customProgramCacheKey=()=>l,n}function Wx(n,e){const{w:t,h:i,x0:s,y0:r,cell:a,z:o,ins:l}=n,c=new nn,u=128,d=Cn(new sn({roughness:.96,metalness:0}),{vh:"attribute vec2 aT;varying vec2 vT;",vb:"vT=aT;",fh:"varying vec2 vT;uniform sampler2D uCov;uniform vec4 uCovB;",color:`
 vec2 cv=texture2D(uCov,(vec2(vW.x,-vW.z)-uCovB.xy)*uCovB.zw).rg;
 vec3 gn=normalize(cross(dFdx(vW),dFdy(vW)));float sl=1.-abs(gn.y);float n1=fb(vW.xz/90.),n2=fb(vW.xz/11.),n3=vn(vW.xz/2.3);
 float forest=smoothstep(.25,.75,cv.r+(n2-.5)*.35);
 vec3 field=mix(vec3(.27,.29,.13),vec3(.40,.34,.19),smoothstep(.35,.62,n1));field*=.8+.35*n2;
 vec3 wood=mix(vec3(.045,.085,.032),vec3(.12,.145,.05),n2)*(.65+.6*n3);
 vec3 urban=mix(vec3(.33,.32,.30),vec3(.43,.42,.40),n2)*(.86+.2*n3);
 vec3 lot=mix(urban,field*1.05,smoothstep(.45,.7,n1*.6+n2*.4)*.55);vec3 c=mix(field,lot,smoothstep(.015,.09,vT.x));c=mix(c,mix(vec3(.40,.31,.19),vec3(.46,.38,.26),n2)*(.92+.12*n3),smoothstep(.35,.65,cv.g));c=mix(c,wood,forest);c=mix(c,vec3(.36,.34,.31),smoothstep(.45,.65,sl)*.6*(1.-forest));
 c=mix(vec3(dot(c,vec3(.33)))*vec3(.7,.75,.78),c,.35+.65*vT.y);diffuseColor.rgb=c;${ea}`},"terr");for(let h=0;h<i-1;h+=u)for(let x=0;x<t-1;x+=u){const p=Math.min(u,t-1-x)+1,y=Math.min(u,i-1-h)+1,g=new Float32Array(p*y*3),m=new Float32Array(p*y*3),_=new Float32Array(p*y*2);let P=0;for(let S=0;S<y;S++)for(let L=0;L<p;L++,P++){const E=x+L,B=h+S,U=B*t+E;g[P*3]=s+E*a,g[P*3+1]=o[U],g[P*3+2]=-(r+B*a);const I=(o[B*t+Math.min(E+1,t-1)]-o[B*t+Math.max(E-1,0)])/(2*a),G=(o[Math.min(B+1,i-1)*t+E]-o[Math.max(B-1,0)*t+E])/(2*a),H=Math.hypot(I,1,G);m[P*3]=-I/H,m[P*3+1]=1/H,m[P*3+2]=G/H,_[P*2]=e[U],_[P*2+1]=l[U]}const b=new Uint32Array((p-1)*(y-1)*6);let D=0;for(let S=0;S<y-1;S++)for(let L=0;L<p-1;L++){const E=S*p+L;b.set([E,E+1,E+p,E+1,E+p+1,E+p],D),D+=6}const w=new yt;w.setAttribute("position",new at(g,3)),w.setAttribute("normal",new at(m,3)),w.setAttribute("aT",new at(_,2)),w.setIndex(new at(b,1));const f=new vt(w,d);f.receiveShadow=!0,f.castShadow=!0,c.add(f)}return c}function Yc(n,e,t,i){const s=new nn;for(const r of e){const a=new Int16Array(n,r.off,r.nv*3),o=new Uint32Array(n.slice(r.off+r.nv*6,r.off+r.nv*6+r.ni*4)),l=new Float32Array(r.nv*3),c=new Int8Array(r.nv*4);for(let h=0;h<r.nv;h++)l[h*3]=r.x*2e3+a[h*3]/10,l[h*3+1]=a[h*3+2]/10+i,l[h*3+2]=-(r.y*2e3+a[h*3+1]/10),c[h*4+1]=127;const u=new yt;u.setAttribute("position",new at(l,3)),u.setAttribute("normal",new at(c,4,!0)),u.setIndex(new at(o,1));const d=new vt(u,t);d.receiveShadow=!0,s.add(d)}return s}const Xx=()=>Cn(new sn({roughness:.9,side:zt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{color:`float a=fb(vW.xz/6.),b=vn(vW.xz*1.7);diffuseColor.rgb=mix(vec3(.105,.108,.113),vec3(.17,.172,.175),a)*(.9+.2*b);${ea}`,emi:"float nr=1.-smoothstep(.15,1.2,length(fwidth(vW.xz)));totalEmissiveRadiance+=uNight*(1.-uGhost)*mix(vec3(1.,.62,.28)*.035*(.5+vn(vW.xz/22.)),diffuseColor.rgb*vec3(1.,.80,.55)*.75,nr);"},"road"),qx=()=>Cn(new sn({roughness:.12,metalness:0,side:zt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{color:"diffuseColor.rgb=mix(vec3(.035,.075,.075),vec3(.06,.11,.10),fb(vW.xz/60.));"+ea,norm:"{vec2 q=vW.xz/7.;float t=uTime*.25;float e=.08;float a=fb(q+t),b=fb(q+vec2(e,0)+t),c=fb(q+vec2(0,e)+t);vec3 wn=normalize(vec3((a-b)/e*.22,1.,(a-c)/e*.22));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}"},"water");function Yx(n,e,t){const i=new DataView(n),s=new nn,r=new Map,a=new Float32Array(t.w*t.h);let o=0;const l=Cn(new sn({roughness:.85,flatShading:!0,side:zt}),{vh:"attribute vec4 aI;attribute vec2 aU;varying vec4 vI;varying vec2 vU;",vb:"vI=aI;vU=aU;",fh:"varying vec4 vI;varying vec2 vU;",color:`
 vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float ty=floor(vI.x),hs=fract(vI.x)*1.0101;float bh=vI.z-vI.y,hz=vW.y-vI.y;bool roof=vU.y<0.;float glass=0.,lit=0.;float px=length(fwidth(vW));
 vec3 wall=ty<.5?mix(vec3(.50,.33,.24),vec3(.66,.60,.52),hs):ty<1.5?mix(vec3(.80,.79,.76),vec3(.70,.67,.62),hs):ty<2.5?mix(vec3(.60,.57,.53),vec3(.47,.40,.35),hs):ty<3.5?mix(vec3(.42,.47,.52),vec3(.62,.63,.63),hs):ty<4.5?mix(vec3(.62,.38,.28),vec3(.72,.68,.60),hs):ty<5.5?mix(vec3(.55,.61,.66),vec3(.66,.67,.66),hs):mix(vec3(.60,.57,.52),vec3(.50,.50,.49),hs);
 if(roof){vec3 r=ty<.5?(hs<.20?vec3(.075,.20,.42):hs<.44?vec3(.17,.31,.20):hs<.62?vec3(.10,.115,.12):hs<.80?vec3(.42,.43,.42):hs<.91?vec3(.24,.085,.075):vec3(.50,.20,.10)):ty<1.5?vec3(.50,.51,.50):ty<5.5&&ty>4.5?(hs<.5?vec3(.18,.32,.45):vec3(.47,.49,.50)):(hs<.4?vec3(.14,.30,.23):vec3(.38,.38,.37));diffuseColor.rgb=r*(.82+.3*fb(vW.xz/3.5));${ea}}
 else{float u=vU.x;float fh=ty<1.5?2.9:3.5;float nf=max(1.,floor(bh/fh+.3));fh=bh/nf;float cw=ty>2.5&&ty<3.5?1.6:ty>.5&&ty<1.5?3.6:2.8;float nc=max(1.,floor(vU.y/cw+.25));cw=vU.y/nc;vec2 c=vec2(u/cw,hz/fh),i=floor(c),f=fract(c);vec2 aa=fwidth(c)*.75+.001;vec2 lo=ty>2.5&&ty<3.5?vec2(.05,.16):ty>.5&&ty<1.5?vec2(.10,.26):vec2(.24,.30),hi=ty>2.5&&ty<3.5?vec2(.95,.92):ty>.5&&ty<1.5?vec2(.90,.84):vec2(.76,.80);
  vec2 s=smoothstep(lo-aa,lo+aa,f)*(1.-smoothstep(hi-aa,hi+aa,f));float win=s.x*s.y,avg=(hi.x-lo.x)*(hi.y-lo.y);float far=smoothstep(.35,1.1,max(aa.x,aa.y));win=mix(win,avg,far);if(ty>4.5&&ty<5.5)win*=.25;glass=win;if(vU.y<1.6)win=0.;float r=h2(i+floor(hs*999.)+floor(vU.y*7.));lit=win*mix(step(ty>2.5&&ty<3.5?.72:.55,r),.38,far);
  wall*=.90+.16*fb(vec2(u,vW.y)/5.);wall*=mix(.72,1.,smoothstep(0.,3.,hz));float band=smoothstep(.94-aa.y,.97,f.y)*(1.-far);wall*=1.-.22*band;vec3 gl=mix(vec3(.055,.075,.095),vec3(.12,.16,.19),r*(1.-far)+.4*far);diffuseColor.rgb=mix(wall,gl,win);}
 if(uSel.x>=0.&&abs(vI.w-uSel.x)<.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.75,1.),.65);`,rough:"roughnessFactor=mix(roughnessFactor,.12,glass);",emi:"totalEmissiveRadiance+=uNight*(1.-uGhost)*lit*mix(vec3(1.,.66,.33),vec3(.85,.93,1.),step(.75,hs))*.75;"},"bld");for(const d of e){const h=(d.x>>1)+"_"+(d.y>>1);let x=r.get(h);x||r.set(h,x={p:[],i:[],u:[],ix:[],ids:[]});let p=d.off;for(let y=0;y<d.n;y++,o++){const g=i.getUint16(p,1),m=i.getInt16(p+2,1)/10-.6,_=i.getInt16(p+4,1)/10,P=i.getUint8(p+6);p+=12;const b=[],D=[];for(let H=0;H<g;H++){const K=i.getUint16(p,1);p+=2,H&&D.push(b.length/2);for(let C=0;C<K;C++,p+=4)b.push(d.x*1e3+i.getInt16(p,1)/10,-(d.y*1e3+i.getInt16(p+2,1)/10))}p&1&&p++;const w=b.length/2,f=x.p.length/3,S=o,L=P+Math.abs(Math.sin(o*12.9898)*43758.5453%1)*.98;let E=0,B=0;for(let H=0;H<w;H++){const K=b[H*2],C=b[H*2+1];E+=K,B+=C,x.p.push(K,_,C),x.i.push(L,m+.6,_,S),x.u.push(0,-1)}for(const H of vx(b,D))x.ix.push(f+H);const U=[0,...D,w];for(let H=0;H<g;H++)for(let K=U[H];K<U[H+1];K++){const C=K+1<U[H+1]?K+1:U[H],O=b[K*2],V=b[K*2+1],Y=b[C*2],ne=b[C*2+1],ae=Math.hypot(Y-O,ne-V),me=x.p.length/3;x.p.push(O,_,V,Y,_,ne,O,m,V,Y,m,ne);for(let J=0;J<4;J++)x.i.push(L,m+.6,_,S),x.u.push(J&1?ae:0,ae);x.ix.push(me,me+1,me+2,me+1,me+3,me+2)}const I=Math.round((E/w-t.x0)/t.cell),G=Math.round((-B/w-t.y0)/t.cell);for(let H=-1;H<2;H++)for(let K=-1;K<2;K++){const C=(G+H)*t.w+I+K;a[C]!==void 0&&(a[C]=Math.min(1,a[C]+.035))}x.ids.push([S,d.x,d.y,y])}}const c=new Array(o);for(const d of r.values()){for(const[p,...y]of d.ids)c[p]=y;const h=new yt;h.setAttribute("position",new at(new Float32Array(d.p),3)),h.setAttribute("aI",new at(new Float32Array(d.i),4)),h.setAttribute("aU",new at(new Float32Array(d.u),2)),h.setIndex(new at(new Uint32Array(d.ix),1)),h.computeBoundingSphere();const x=new vt(h,l);x.castShadow=x.receiveShadow=!0,s.add(x)}const u=new wt({side:zt,uniforms:{uCut:fn.cut},vertexShader:"attribute vec4 aI;varying float i;varying vec3 vW;void main(){i=aI.w;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float i;varying vec3 vW;uniform vec4 uCut;void main(){"+xl+"float k=floor(i+.5)+1.;gl_FragColor=vec4(mod(k,256.),mod(floor(k/256.),256.),floor(k/65536.),255.)/255.;}"});return{grp:s,where:c,dens:a,pick:u,mat:l,N:o}}function Zx(n,e,t){const i=e.w*e.h,s=new Uint8Array(n),r=new Uint8Array(i*2);for(let o=0;o<i;o++)r[o*2]=s[o],r[o*2+1]=s[i+o];const a=new Os(r,e.w,e.h,ri);return a.minFilter=Ti,a.magFilter=Xt,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,eh.value=a,th.value.set(t.x0,t.y0,1/(e.w*e.cell),1/(e.h*e.cell)),(o,l)=>{const c=Math.floor((o-t.x0)/e.cell),u=Math.floor((l-t.y0)/e.cell);return c<0||u<0||c>=e.w||u>=e.h?0:s[u*e.w+c]/255}}function Kx(n,e,t=[]){const i=new cl(1,1),s=i.attributes.position;for(let d=0;d<s.count;d++){const h=.82+.3*Math.abs(Math.sin(s.getX(d)*9+s.getY(d)*7+s.getZ(d)*5));s.setXYZ(d,s.getX(d)*h,s.getY(d)*h*1.25+1,s.getZ(d)*h)}i.computeVertexNormals();const r=4e4,a=new Nr(i,Cn(new sn({roughness:1,flatShading:!0}),{vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;",color:"diffuseColor.rgb*=.75+.5*vn(vW.xz/1.3);"},"tree"),r),o=new Ve,l=new nt;a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.count=0;const c=(d,h)=>{const x=Math.sin(d*127.1+h*311.7)*43758.5453;return x-Math.floor(x)};let u=[1e9,1e9];return a.userData.update=(d,h,x)=>{if(x>3500){a.visible=!1;return}if(a.visible=!0,Math.hypot(d-u[0],h-u[1])<150)return;u=[d,h];let p=0;const y=1100,g=9;for(let m=Math.floor((d-y)/g);m<(d+y)/g;m++)for(let _=Math.floor((h-y)/g);_<(h+y)/g&&p<r;_++){const P=c(m,_),b=(m+P)*g,D=(_+c(_,m))*g;if(Math.hypot(b-d,D-h)>y||e(b,D)<.35+.5*c(m+7,_+3))continue;const w=n.at(b,D);if(t.some(S=>Math.hypot(b-S[0],D-S[1])<S[2]))continue;const f=2.2+c(m+5,_)*2.6;l.makeScale(f,f*1.15,f).setPosition(b,w-.4,-D),a.setMatrixAt(p,l),a.setColorAt(p,o.setHSL(.24+c(m,_+9)*.07,.36,.12+c(m+3,_)*.09)),p++}a.count=p,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)},a}function jx(n){const e=new nn,t=Cn(new sn({roughness:1,side:zt}),{vh:"attribute float aD;varying float vD;",vb:"vD=aD;",fh:"varying float vD;",color:"float n=fb(vec2(atan(vW.z-uCut.y,vW.x-uCut.x)*uCut.z,vD*3.)/2.),m=vn(vW.xz*1.5+vD*4.);vec3 c=vD<.35?vec3(.10,.10,.105):vD<.9?mix(vec3(.38,.35,.31),vec3(.29,.27,.24),m):mix(vec3(.36,.24,.14),vec3(.24,.16,.10),n+vD*.06);diffuseColor.rgb=c*(.75+.5*m);"},"pit");return t.onBeforeCompile=(i=>s=>{i(s),s.fragmentShader=s.fragmentShader.replace(xl,"")})(t.onBeforeCompile),e.userData.build=(i,s,r,a)=>{for(const g of[...e.children])g.geometry.dispose(),e.remove(g);const o=160,l=[],c=[],u=[];for(let g=0;g<=o;g++){const m=g/o*Math.PI*2,_=i+Math.cos(m)*r,P=s+Math.sin(m)*r,b=n.at(_,P);for(const D of[-.4,.34,.36,.9,.92,a])l.push(_,b-D,-P),c.push(D);if(g<o)for(let D=0;D<5;D++){const w=g*6+D;u.push(w,w+1,w+6,w+1,w+7,w+6)}}const d=(g,m,_)=>{const P=new yt;P.setAttribute("position",new ot(g,3)),P.setAttribute("aD",new ot(m,1)),P.setIndex(_),P.computeVertexNormals();const b=new vt(P,t);b.receiveShadow=!0,e.add(b)};d(l,c,u);const h=[],x=[],p=[],y=24;for(let g=0;g<=y;g++)for(let m=0;m<=o;m++){const _=m/o*Math.PI*2,P=r*g/y,b=i+Math.cos(_)*P,D=s+Math.sin(_)*P;h.push(b,n.at(b,D)-a,-D),x.push(a)}for(let g=0;g<y;g++)for(let m=0;m<o;m++){const _=g*(o+1)+m;p.push(_,_+o+1,_+1,_+1,_+o+1,_+o+2)}d(h,x,p)},e}const Kt={uT:{value:0},uMode:{value:0},uFQ:{value:null},uTW:{value:1},uMix:{value:0},uPix:{value:1},uEx:{value:1},uAlpha:{value:1},uLam:{value:60},uTrue:{value:0},uSel:{value:-1},uBlk:{value:-1},uDim:{value:0},uMin:{value:0},uFar:{value:1e9}},Jx=`attribute vec3 iA,iB;attribute vec4 iD;attribute float iE;uniform sampler2D uFQ;uniform float uTW,uMix,uPix,uEx,uTrue,uSel,uBlk,uMin;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
void main(){vec2 uv=(vec2(mod(iE,uTW),floor(iE/uTW))+.5)/vec2(uTW,float(textureSize(uFQ,0).y));vec4 f=texture2D(uFQ,uv);float q=mix(f.x,f.y,uMix),p=mix(f.z,f.w,uMix);float dn=iD.x/1000.;vec3 d=iB-iA;float L=length(d);vec3 t=d/max(L,.001),s=normalize(cross(t,vec3(.0,1.,.0001))),u=cross(s,t);
vec3 c=mix(iA,iB,position.y);vec4 mv=modelViewMatrix*vec4(c,1.);float r=dn*.5*uEx;float mn=uPix*max(-mv.z,1.)*(.35+1.9*sqrt(dn));bool sel=abs(iE-uSel)<.5;vSel=sel?1.:0.;if(uTrue<.5)r=max(r,mn);else r=max(r,mn*.75);if(sel)r*=1.8;if(dn*1000.<uMin&&!sel)r=0.;
vec3 n=s*position.x+u*position.z;vec3 w=c+n*r+t*(position.y-.5)*r*.6;vS=iD.y+position.y*L;vA=atan(position.x,position.z);vQ=q;vV=q/3600./(.7854*dn*dn);vP=p;vDn=iD.x;vZ=iD.z;vC=mod(iD.w,2.);vIn=uBlk<-.5?1.:abs(floor(iD.w/2.)-1.-uBlk)<.5?1.:0.;vN=normalize(normalMatrix*n);vec4 m=modelViewMatrix*vec4(w,1.);vP3=-m.xyz;gl_Position=projectionMatrix*m;}`,Qx=`uniform float uT,uMode,uAlpha,uLam,uDim,uTrue,uFar;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
vec3 ramp(float x){x=clamp(x,0.,1.)*4.;vec3 a=vec3(.16,.27,.62),b=vec3(.10,.56,.86),c=vec3(.20,.86,.80),d=vec3(.98,.87,.35),e=vec3(1.,.42,.18);return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,e,x-3.);}
vec3 hue(float h){return .55+.45*cos(6.283*(h*.618034+vec3(0.,.33,.67)));}
void main(){float fr=1.-smoothstep(uFar*.6,uFar,length(vP3));if(fr<.02&&vSel<.5)discard;float q=abs(vQ);vec3 c=uMode<.5?ramp(log(1.+q)/log(3000.)):uMode<1.5?ramp(vP/80.):uMode<2.5?ramp(vV<0.?-vV/1.2:vV/1.2):uMode<3.5?ramp(log(vDn/80.)/log(16.)):hue(vZ);
float sg=sign(vQ),sp=.35+.65*clamp(abs(vV)/.8,0.,1.);float ph=fract((vS-sg*uT*uLam*sp*.55)/uLam*sg+abs(vA)*.045);float mv=step(.02,q);float pl=smoothstep(.0,.62,ph)*(1.-smoothstep(.62,.72,ph))*mv;
vec3 N=normalize(vN),E=normalize(vP3);float df=max(dot(N,normalize(vec3(.35,.85,.4))),0.),rim=pow(1.-max(dot(N,E),0.),2.5),spc=pow(max(dot(reflect(-E,N),normalize(vec3(.35,.85,.4))),0.),40.);
c=pow(c,vec3(1.7));vec3 o=c*(.38+.5*df)+c*pl*1.15+vec3(.6,.85,1.)*pl*pl*pl*.38+rim*c*.3+spc*.3;if(vC>.5)o=vec3(.75,.25,.22)*(.35+.6*df);if(vSel>.5)o=mix(o,vec3(1.),.45);float a=uAlpha;if(vIn<.5){o=mix(o,vec3(dot(o,vec3(.33)))*.35,uDim);a*=mix(1.,.35,uDim);}
gl_FragColor=vec4(o,a*fr);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,$x=()=>{const e=[],t=[];for(let i=0;i<=8;i++){const s=i/8*Math.PI*2;if(e.push(Math.sin(s),0,Math.cos(s),Math.sin(s),1,Math.cos(s)),i<8){const r=i*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}}return{p:e,ix:t}};function ev(n,e){const t=n.n+e.length,i=$x();let s=0;for(let E=0;E<n.n;E++)s+=Math.max(n.cnt[E]-1,0);for(const E of e)s+=E.pts.length-1;const r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s*4),l=new Float32Array(s);let c=0;const u=(E,B,U,I,G,H,K)=>{r.set([E[0],E[2],-E[1]],c*3),a.set([B[0],B[2],-B[1]],c*3),o.set([U,I,G,H],c*4),l[c]=K,c++};for(let E=0;E<n.n;E++){let B=0;for(let U=n.off[E];U<n.off[E+1]-1;U++){const I=n.xyz.subarray(U*3,U*3+3),G=n.xyz.subarray(U*3+3,U*3+6);u(I,G,n.dn[E],B,n.zone[E],n.closed[E]+2*(n.blk[E]+1),E),B+=Math.hypot(I[0]-G[0],I[1]-G[1])}}const d=c;e.forEach((E,B)=>{let U=0;for(let I=0;I<E.pts.length-1;I++){const G=E.pts[I],H=E.pts[I+1];u(G,H,E.dn,U,E.plant==="deoknam"?31:32,0,n.n+B),U+=Math.hypot(G[0]-H[0],G[1]-H[1])}});const h=512,x=Math.ceil(t/h),p=new Float32Array(h*x*4),y=new Os(p,h,x,_n,jt);y.needsUpdate=!0,Kt.uFQ.value=y,Kt.uTW.value=h;const g=(E,B,U)=>{const I=new Hf;I.setAttribute("position",new ot(i.p,3)),I.setIndex(i.ix);const G=(K,C)=>new Rs(K.subarray(E*C,B*C),C);I.setAttribute("iA",G(r,3)),I.setAttribute("iB",G(a,3)),I.setAttribute("iD",G(o,4)),I.setAttribute("iE",G(l,1)),I.instanceCount=B-E;const H=new vt(I,new wt({uniforms:{...Kt,uAlpha:U},vertexShader:Jx,fragmentShader:Qx,transparent:!0,depthWrite:!0}));return H.frustumCulled=!1,H},m={value:1};Kt.uAlpha=m;const _=g(0,d,m),P=g(d,c,m);P.renderOrder=1;let b=null;const D=new Map;return{dist:_,trans:P,hour:(E,B)=>{const U=Math.floor(E)%24,I=(U+1)%24;Kt.uMix.value=E-Math.floor(E);const G=U+"|"+[...D.values()].map(H=>H.k).join();if(G!==b){b=G;for(let H=0;H<n.n;H++){const K=H*4;p[K]=Wi(n.q[U*n.n+H]),p[K+1]=Wi(n.q[I*n.n+H]),p[K+2]=n.p[U*n.n+H]/2,p[K+3]=n.p[I*n.n+H]/2}for(const{s:H}of D.values())H.e.forEach((K,C)=>{K>=0&&(p[K*4]=Wi(H.q[U][C]),p[K*4+1]=Wi(H.q[I][C]))});e.forEach((H,K)=>{const C=(n.n+K)*4;p[C]=p[C+1]=H.q,p[C+2]=p[C+3]=60}),y.needsUpdate=!0}},val:(E,B)=>{const U=E*4,I=Kt.uMix.value;return{q:p[U]*(1-I)+p[U+1]*I,p:p[U+2]*(1-I)+p[U+3]*I}},day:E=>{const B=[],U=[];for(let I=0;I<24;I++){let G=Wi(n.q[I*n.n+E]);for(const{s:H}of D.values()){const K=H.e.indexOf(E);K>=0&&(G=Wi(H.q[I][K]))}B.push(Math.abs(G)),U.push(n.p[I*n.n+E]/2)}return{q:B,p:U}},pick:(E,B,U,I,G,H,K,C)=>{const O=new Z,V=new Z;let Y=9,ne=-1;for(let ae=0;ae<c;ae++){if(Math.abs(r[ae*3]-H)>C||Math.abs(r[ae*3+2]-K)>C||(O.set(r[ae*3],r[ae*3+1],r[ae*3+2]).project(E),V.set(a[ae*3],a[ae*3+1],a[ae*3+2]).project(E),O.z>1||V.z>1))continue;const me=(O.x+1)*I/2,J=(1-O.y)*G/2,de=(V.x+1)*I/2,pe=(1-V.y)*G/2,be=(de-me)**2+(pe-J)**2,le=be?Math.min(1,Math.max(0,((B-me)*(de-me)+(U-J)*(pe-J))/be)):0,ge=Math.hypot(me+le*(de-me)-B,J+le*(pe-J)-U);ge<Y&&(Y=ge,ne=l[ae])}return ne},ov:D,segs:c}}function tv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new yt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0,x=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const x=n[h].index;for(let p=0;p<x.count;++p)d.push(x.getX(p)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Zc(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const x=[];for(let y=0;y<a[u].length;++y)x.push(a[u][y][h]);const p=Zc(x);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Zc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?jt:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new at(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,x=u.count;h<x;h++)for(let p=0;p<t;p++){const y=u.getComponent(h,p);o.setComponent(h+d,p,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const nv=new Float64Array(1);new Int32Array(nv.buffer);const en=1e3,Yr=.52;function Kc(n,e){const t=new DataView(n),i=[],s=new Map;let r=0,a=e.n*32;for(let o=0;o<e.n;o++,r+=32){const l=t.getUint16(r+8,1),c={x:t.getFloat32(r,1),y:t.getFloat32(r+4,1),n:l,rn:t.getUint16(r+10,1),nl:t.getUint8(r+12),mot:t.getUint8(r+13),f:[t.getUint8(r+14),t.getUint8(r+15)],g:[t.getUint8(r+16),t.getUint8(r+17)],sw:t.getUint8(r+18)/20,cw:t.getUint8(r+19)/5,nb:[0,1,2,3,4,5].map(_=>t.getUint16(r+20+_*2,1))},u=c.p=new Float32Array(l*2),d=c.l=new Float32Array(l),h=c.r=new Float32Array(l),x=c.s=new Float32Array(l);let p=0,y=0;for(let _=0;_<l;_++,a+=6)p+=t.getInt16(a,1),y+=t.getInt16(a+2,1),u[_*2]=c.x+p/50,u[_*2+1]=c.y+y/50,d[_]=t.getUint8(a+4)/5,h[_]=t.getUint8(a+5)/5,_&&(x[_]=x[_-1]+Math.hypot(u[_*2]-u[_*2-2],u[_*2+1]-u[_*2-1]));c.len=x[l-1],c.len<36&&(c.f=[0,0]);const g=(l>>1)*2,m=Math.floor(u[g]/en)+"_"+Math.floor(u[g+1]/en);s.has(m)||s.set(m,[]),s.get(m).push(c),i.push(c)}return{E:i,tiles:s,junc:new Map}}function iv(n,e,t){for(const i of t)n.junc.set(i.x+"_"+i.y,{...i,buf:e});for(const i of n.junc.keys())n.tiles.has(i)||n.tiles.set(i,[]);return n}const Er=(n,e,t)=>{e=Math.min(Math.max(e,0),n.len);let i=1;for(;i<n.n-1&&n.s[i]<e;)i++;const s=n.p,r=i*2,a=n.s[i]-n.s[i-1]||1,o=(e-n.s[i-1])/a,l=(s[r]-s[r-2])/a,c=(s[r+1]-s[r-1])/a;return{x:s[r-2]+(s[r]-s[r-2])*o+c*t,y:s[r-1]+(s[r+1]-s[r-1])*o-l*t,dx:l,dy:c}},sv=`float gF=1.;
float lnw(float x,float w,float a){return (1.-smoothstep(w*.5-a*.5,w*.5+a*.5+.0001,abs(x)))*min(1.,w/max(a,.0001));}
float ln(float x,float w){return lnw(x,w,fwidth(x));}
float bx(vec2 p,vec2 h){vec2 d=abs(p)-h,a=vec2(gF);vec2 s=1.-smoothstep(-a*.5,a*.5+.0001,d);return s.x*s.y;}
float tri(vec2 p,float w,float h){float e=max(abs(p.x)*h/w+p.y-h,-p.y);float a=gF*1.4;return 1.-smoothstep(-a,a+.0001,e);}
float arS(vec2 p){return max(bx(p-vec2(0.,1.5),vec2(.09,1.5)),tri(p-vec2(0.,2.9),.42,1.7));}
float arT(vec2 p,float d){p.x*=d;float s=max(bx(p-vec2(0.,1.2),vec2(.09,1.2)),bx(p-vec2(.3,2.4),vec2(.36,.14)));vec2 q=vec2(p.y-2.4,p.x-.6);return max(s,tri(q,.72,.75));}`,rv=()=>Cn(new sn({roughness:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{vh:"attribute vec4 aR;attribute vec4 aS;varying vec4 vR;varying vec4 vS;",vb:"vR=aR;vS=aS;",fh:"varying vec4 vR;varying vec4 vS;float gMk=0.,gLamp=0.;"+sv,color:`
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
 diffuseColor.rgb=c;`,rough:"roughnessFactor=mix(roughnessFactor,.6,gMk);",emi:"totalEmissiveRadiance+=uNight*(1.-uGhost)*diffuseColor.rgb*vec3(1.,.80,.55)*(gLamp*2.6+.10);"},"lane");function av(n,e){const t=[],i=[],s=[],r=[],a=[];for(const l of n){const c=Math.max(l.cw,2.6),u=l.nl,d=(l.f[0]&3)+(l.f[1]&3)*4;let h=0;const x=Math.max(...l.l)+Math.max(...l.r);h=Math.max(3,Math.ceil(x/5)+1),h%2===0&&h++;for(let p=0;p<l.n;p++){const y=Math.max(p-1,0),g=Math.min(p+1,l.n-1),m=l.p[p*2],_=l.p[p*2+1];let P=l.p[g*2]-l.p[y*2],b=l.p[g*2+1]-l.p[y*2+1];const D=Math.hypot(P,b)||1;P/=D,b/=D;const w=t.length/3;for(let f=0;f<h;f++){const S=f/(h-1)*2-1,L=S<0?S*Math.max(l.l[p],c*.8):S*Math.max(l.r[p],c*.8),E=m+b*L,B=_-P*L;t.push(E,e.at(E,B)+Yr,-B),i.push(L,l.s[p],l.len,c),s.push(u,l.mot,d,l.sw),r.push(0,127,0,0)}if(p)for(let f=0;f<h-1;f++){const S=w+f,L=S-h;a.push(L,L+1,S,L+1,S+1,S)}}}const o=new yt;return o.setAttribute("position",new at(new Float32Array(t),3)),o.setAttribute("normal",new at(new Int8Array(r),4,!0)),o.setAttribute("aR",new at(new Float32Array(i),4)),o.setAttribute("aS",new at(new Float32Array(s),4)),o.setIndex(new at(new Uint32Array(a),1)),o}function ov(n,e){const t=new DataView(n.buf,n.off),i=n.nv,s=n.x*1e3+500,r=n.y*1e3+500,a=new Float32Array(i*3),o=new Float32Array(i*4),l=new Float32Array(i*4),c=new Int8Array(i*4);for(let d=0,h=0;d<i;d++,h+=8){const x=s+t.getInt16(h,1)/40,p=r+t.getInt16(h+2,1)/40,y=t.getUint16(h+4,1),g=y>32767;a.set([x,e.at(x,p)+Yr-(g?.03:.01),-p],d*3),o.set([g?10+(y-32768)/100:0,t.getUint16(h+6,1)/50,1e4,g?10:1e3],d*4),l.set([-1,0,0,g?3:0],d*4),c[d*4+1]=127}const u=new yt;return u.setAttribute("position",new at(a,3)),u.setAttribute("normal",new at(c,4,!0)),u.setAttribute("aR",new at(o,4)),u.setAttribute("aS",new at(l,4)),u.setIndex(new at(new Uint32Array(n.buf.slice(n.off+i*8,n.off+i*8+n.ni*4)),1)),u}const ns=(n,e,t,i=0,s=0,r=0)=>new li(n,e,t).toNonIndexed().translate(i,s,r),Ln=(n,e,t,i=0,s=0,r=0,a=10)=>new ni(n,e,t,a).toNonIndexed().translate(i,s,r),Rt=(n,e)=>{const t=n.attributes.position.count,i=new Float32Array(t*3),s=new Ve(e);for(let r=0;r<t;r++)s.toArray(i,r*3);return n.setAttribute("color",new at(i,3)),n.deleteAttribute("uv"),n},Fs=(n,e)=>(n.setAttribute("aL",new at(new Float32Array(n.attributes.position.count).fill(e),1)),n),Ri=n=>tv(n.map(e=>(e.attributes.aL||Fs(e,-1),e))),lv=()=>{const n=[Rt(ns(1.5,.44,.22),1316634),Rt(ns(1.62,.56,.03,0,0,-.13),1777442)];return[-.54,-.18,.18,.54].forEach((e,t)=>{n.push(Fs(Rt(new ol(.145,18).toNonIndexed().translate(e,0,.115),16777215),t));const i=new ni(.17,.17,.2,14,1,!0,-Math.PI/2,Math.PI).toNonIndexed().rotateX(Math.PI/2).translate(e,0,.2);n.push(Rt(i,1053204))}),Ri(n)},cv=()=>{const n=[Rt(ns(.34,.74,.2,0,2.75,0),1316634)];return n.push(Fs(Rt(new ci(.25,.28).toNonIndexed().translate(0,2.92,.105),16777215),4),Fs(Rt(new ci(.25,.28).toNonIndexed().translate(0,2.58,.105),16777215),5)),n.push(Rt(Ln(.05,.06,3.2,0,1.6,-.14),9278617)),Ri(n)},uv=()=>Ri([Rt(Ln(.11,.16,6.6,0,3.3,0,14),9278617),Rt(Ln(.24,.26,.3,0,.15,0,14),7305084),Rt(ns(.42,.75,.3,0,1.45,.02),7041912)]),hv=()=>Ri([Rt(Ln(.055,.095,1).rotateZ(-Math.PI/2).translate(.5,0,0),9278617)]),fv=()=>Ri([Rt(Ln(.07,.12,8.6,0,4.3,0,12),8357772),Rt(Ln(.19,.21,.4,0,.2,0,12),7041912),Rt(Ln(.045,.06,2.3).rotateZ(Math.PI/2-.12).translate(1.1,8.72,0),8357772),Rt(ns(.85,.1,.3,2.25,8.86,0),5594466),Fs(Rt(ns(.7,.03,.24,2.25,8.8,0),16777215),6)]),dv=()=>Ri([Rt(Ln(.035,.035,2.9,0,1.45,0,8),10133925)]),pv=()=>Ri([Rt(Ln(.14,.19,7,0,3.5,0,14),9278617),Rt(Ln(.28,.3,.35,0,.17,0,14),7305084)]),mv=n=>Cn(new sn({vertexColors:!0,roughness:.5,metalness:.35,side:zt}),{vh:"attribute float aL;attribute vec2 aP;varying float vL;varying vec2 vP;varying vec3 vO;",vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;vL=aL;vP=aP;vO=position;",fh:"varying float vL;varying vec2 vP;varying vec3 vO;vec3 gE=vec3(0.);",color:`{int L=int(floor(vL+.5));if(vL>-.5){float g=floor(vP.x+.5),t=mod(uTime+vP.y,120.);float ph=mod(t-g*60.+120.,120.);
  // 한 방향 60초: 직진 초록 38초, 좌회전 화살표 14초, 노랑 3초, 나머지 빨강
  bool gr=ph<38.,ar=ph>=38.&&ph<52.,ye=ph>=52.&&ph<55.,re=!(gr||ye);vec3 off=vec3(.05),c=off;
  if(L==0)c=re?vec3(1.,.06,.03):off*vec3(1.6,.4,.4);else if(L==1)c=ye?vec3(1.,.62,.05):off*vec3(1.6,1.2,.4);
  else if(L==2){vec2 q=vec2(-(vO.x-.18),vO.y);float m=max(step(abs(q.y),.022)*step(abs(q.x),.09),step(abs(q.x-.05)+abs(q.y)*1.,.055));c=ar&&m>.5?vec3(.05,1.,.45):off*.7;}
  else if(L==3)c=gr?vec3(.05,1.,.5):off*vec3(.4,1.4,.8);
  else if(L==4||L==5){float o=mod(ph+60.,120.);bool w=o<30.;bool bl=o>16.&&fract(uTime)>.5;vec2 q=vec2(vO.x,vO.y-(L==4?2.92:2.58));float m=max(step(length(q-vec2(0.,.085)),.03),max(step(abs(q.x),.035)*step(abs(q.y-.0),.055),step(abs(abs(q.x)-(L==5?.028+max(0.,-q.y)*.3:.02)),.014)*step(abs(q.y+.07),.05)));c=m>.5&&(L==4?!w:w&&!bl)?(L==4?vec3(1.,.08,.04):vec3(.05,1.,.45)):vec3(.02);}
  else c=mix(vec3(.75),vec3(1.,.86,.62),uNight);
  diffuseColor.rgb=c;gE=L==6?c*uNight*4.:c*step(.3,max(c.r,max(c.g,c.b)))*mix(1.1,2.2,uNight);}}`,emi:"totalEmissiveRadiance+=gE*(1.-uGhost*.6);"},n),gv=512,xv=256,Qn=8,Zr=16;function vv(){const n=document.createElement("canvas");n.width=gv*Qn/2,n.height=xv*Zr/2;const e=n.getContext("2d"),t=new Au(n);t.colorSpace=tn,t.anisotropy=8;const i=n.width/Qn,s=n.height/Zr;return{c:n,x:e,t,w:i,h:s}}const _v='"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif',Tr=(n,e,t,i,s=700)=>{do{if(n.font=`${s} ${i}px ${_v}`,n.measureText(e).width<=t)break;i-=1}while(i>8);return i},Fa=(n,e,t,i,s,r)=>{n.beginPath(),n.roundRect(e,t,i,s,r)},wr=n=>n.replace(/-?beon-gil/,"beon-gil"),nh={dir(n,e,t,i){n.fillStyle="#0b5a34",i.mot||(n.fillStyle="#0a4a9c"),Fa(n,0,0,e,t,8),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,Fa(n,5,5,e-10,t-10,6),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";const s=e/2,r=i.l,a=i.a,o=i.r;n.lineWidth=9,n.lineCap="butt",n.beginPath(),n.moveTo(s,t-10),n.lineTo(s,a?t*.52:t*.66),n.stroke();const l=(u,d,h)=>{n.save(),n.translate(u,d),n.rotate(h),n.beginPath(),n.moveTo(0,-13),n.lineTo(11,5),n.lineTo(-11,5),n.fill(),n.restore()};a&&l(s,t*.5,0),r&&(n.beginPath(),n.moveTo(s+4,t*.7),n.lineTo(s-20,t*.7),n.stroke(),l(s-24,t*.7,-Math.PI/2)),o&&(n.beginPath(),n.moveTo(s-4,t*.7),n.lineTo(s+20,t*.7),n.stroke(),l(s+24,t*.7,Math.PI/2));const c=(u,d,h,x)=>{Tr(n,u.ko,x,23),n.fillText(u.ko,d,h),Tr(n,wr(u.en),x,12,500),n.fillText(wr(u.en),d,h+20)};a&&c(a,s,t*.2,e*.6),r&&c(r,(s-38)/2+4,t*.66,s-50),o&&c(o,e-(s-38)/2-4,t*.66,s-50)},name(n,e,t,i){n.fillStyle="#0a4a9c";const s=t*.18,r=t*.64;n.beginPath(),n.moveTo(4,s),n.lineTo(e-28,s),n.lineTo(e-4,s+r/2),n.lineTo(e-28,s+r),n.lineTo(4,s+r),n.closePath(),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",Tr(n,i.ko,e-60,40),n.fillText(i.ko,e/2-10,t*.43),Tr(n,wr(i.en),e-60,15,500),n.fillText(wr(i.en),e/2-10,t*.68)},spd(n,e,t,i){n.beginPath(),n.arc(e/2,t/2,t*.48,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(e/2,t/2,t*.42,0,7),n.lineWidth=t*.11,n.strokeStyle="#d3121b",n.stroke(),n.fillStyle="#111",n.textAlign="center",n.textBaseline="middle",n.font=`800 ${i.v>99?t*.4:t*.5}px Arial,sans-serif`,n.fillText(i.v,e/2,t*.53)},walk(n,e,t){const i=e/2;n.fillStyle="#0a4a9c",n.beginPath(),n.moveTo(i,2),n.lineTo(i+t*.48,t*.42),n.lineTo(i+t*.48,t-3),n.lineTo(i-t*.48,t-3),n.lineTo(i-t*.48,t*.42),n.closePath(),n.fill(),n.fillStyle="#fff",n.beginPath(),n.moveTo(i,t*.16),n.lineTo(i+t*.36,t*.86),n.lineTo(i-t*.36,t*.86),n.fill(),n.strokeStyle="#111",n.fillStyle="#111",n.beginPath(),n.arc(i+1,t*.36,t*.045,0,7),n.fill(),n.lineWidth=t*.055,n.lineCap="round",n.beginPath(),n.moveTo(i,t*.43),n.lineTo(i-2,t*.6),n.lineTo(i-t*.09,t*.78),n.moveTo(i-2,t*.6),n.lineTo(i+t*.08,t*.78),n.moveTo(i-t*.1,t*.55),n.lineTo(i,t*.45),n.lineTo(i+t*.1,t*.54),n.stroke()},child(n,e,t,i){n.fillStyle="#f4c414",Fa(n,e/2-t*.48,2,t*.96,t-4,8),n.fill(),nh.spd(n,e,t,i)}};function Mv(n,e,t){const i=new nn,s=new nn,r=new nn;i.add(s,r);const a=rv(),o=new Map,l=L=>L===65535?null:{ko:e.names[L],en:e.en[L]||""},c=vv(),u=mv("stm"),d={head:[lv(),1600],ped:[cv(),1600],pole:[uv(),800],arm:[hv(),1e3],lamp:[fv(),1600],sp:[dv(),1200],gant:[pv(),200]},h={};for(const L in d){const[E,B]=d[L],U=new Nr(E,u,B);E.setAttribute("aP",new Rs(new Float32Array(B*2),2)),U.count=0,U.frustumCulled=!1,U.castShadow=!0,U.receiveShadow=!0,h[L]=U,r.add(U)}const x=Qn*Zr,p=new ci(1,1),y=Cn(new sn({map:c.t,alphaTest:.5,roughness:.45}),{vh:"attribute vec4 aUV;varying vec2 vQ;",vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;vQ=aUV.xy+uv*aUV.zw;",fh:"varying vec2 vQ;",color:"",emi:"totalEmissiveRadiance+=diffuseColor.rgb*(.05+uNight*.55)*(1.-uGhost*.6);"},"sgn"),g=y.onBeforeCompile;y.onBeforeCompile=L=>{g(L),L.fragmentShader=L.fragmentShader.replace("#include <map_fragment>","diffuseColor*=texture2D(map,vQ);")};const m=new Nr(p,y,2400);p.setAttribute("aUV",new Rs(new Float32Array(2400*4),4)),m.count=0,m.frustumCulled=!1,m.castShadow=!1,r.add(m);const _=new Nr(new ci(1,1).rotateY(Math.PI),Cn(new sn({color:8160393,roughness:.6,metalness:.3}),{vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;"},"sgb"),2400);_.count=0,_.frustumCulled=!1,r.add(_);const P=new nt,b=new nt,D=new Z;let w=new Map;const f=(L,E)=>{const U={},I=[];for(const O in h)U[O]=0;let G=0,H=0;w=new Map,c.x.clearRect(0,0,c.c.width,c.c.height);const K=(O,V,Y,ne,ae,me=0,J=0,de=1,pe=1,be=1)=>{const le=h[O];if(U[O]>=le.instanceMatrix.count)return;const ge=U[O]++;P.makeRotationY(ae).scale(D.set(de,pe,be)).setPosition(V,ne,-Y),le.setMatrixAt(ge,P),le.geometry.attributes.aP.setXY(ge,me,J)},C=(O,V,Y,ne,ae,me,J,de,pe=1)=>{if(G>=2400)return;const be=O+JSON.stringify(V);let le=w.get(be);if(le===void 0){if(w.size>=x)return;le=w.size,w.set(be,le);const Xe=le%Qn*c.w,ve=Math.floor(le/Qn)*c.h;c.x.save(),c.x.translate(Xe+2,ve+2),nh[O](c.x,c.w-4,c.h-4,V),c.x.restore()}const ge=O==="spd"||O==="walk"||O==="child",Fe=le%Qn,ce=Math.floor(le/Qn),Re=1/Qn,Ce=1/Zr,Ie=ge?.5:1;p.attributes.aUV.setXYZW(G,Fe*Re+Re*(1-Ie)/2+4e-4,1-(ce+1)*Ce+6e-4,Re*Ie-8e-4,Ce-.0012),P.makeRotationY(me).scale(D.set(J,de,1)).setPosition(Y,ae,-ne),m.setMatrixAt(G++,P),pe&&!ge?(b.makeTranslation(-Math.sin(me)*.03,0,-Math.cos(me)*.03).multiply(P),_.setMatrixAt(H++,b)):pe&&(b.makeRotationY(me).scale(D.set(J*.62,de*.62,1)).setPosition(Y-Math.sin(me)*.02,ae,-ne-Math.cos(me)*.02),_.setMatrixAt(H++,b))};for(let O=Math.floor((L-650)/en)-1;O<=(L+650)/en+1;O++)for(let V=Math.floor((E-650)/en)-1;V<=(E+650)/en+1;V++)for(const Y of n.tiles.get(O+"_"+V)||[]){let ne=1e9;for(let ae=0;ae<Y.n;ae+=2)ne=Math.min(ne,Math.hypot(Y.p[ae*2]-L,Y.p[ae*2+1]-E));ne<650&&I.push([ne,Y])}I.sort((O,V)=>O[0]-V[0]);for(const[,O]of I){const V=Math.max(O.cw,2.6),Y=O.nl,ne=O.sw>1.9||O.mot;for(const ae of[0,1]){const me=O.f[ae],J=ae?1:-1,de=ce=>ae?O.len-ce:ce;if(O.len<16)continue;const pe=(ce,Re)=>{const Ce=Er(O,de(ce),Re*J);return Ce.dx*=J,Ce.dy*=J,Ce.z=t.at(Ce.x,Ce.y)+Yr,Ce},be=ce=>Math.atan2(-ce.dx,ce.dy),le=O.g[ae]&1,ge=(O.g[ae]>>1)*2,Fe=V+Math.min(.9,Math.max(O.sw*.4,.35));if(me&2){const ce=pe(.6,Fe),Re=be(ce),Ce=Math.min(Math.max(V-.6,3),Y>5?11:7.5);K("pole",ce.x,ce.y,ce.z,Re),K("arm",ce.x,ce.y,ce.z+6.2,Re+Math.PI,0,0,Ce,1,1);const Ie=Y>5?[Ce-.7,Ce*.52]:[Ce-.7];for(const Xe of Ie){const ve=ce.x-ce.dy*Xe,mt=ce.y+ce.dx*Xe;K("head",ve,mt,ce.z+5.82,Re,le,ge)}C("name",l(O.rn),ce.x-ce.dy*.95,ce.y+ce.dx*.95,ce.z+4.5,Re,1.7,.85);for(const Xe of[1,-1]){const ve=pe(3,Xe*Fe),mt=ve.dy*-Xe,Je=-ve.dx*-Xe;K("ped",ve.x,ve.y,ve.z,Math.atan2(mt,-Je),le,ge)}}else if(me&1)for(const ce of[1])for(const Re of[5.6]){const Ce=pe(Re,ce*Fe),Ie=be(Ce);K("sp",Ce.x,Ce.y,Ce.z,Ie),C("walk",{},Ce.x-Math.sin(Ie)*-.06,Ce.y-Math.cos(Ie)*.06,Ce.z+2.6,Ie,.72,.72)}if(me&2&&Y>3&&O.len>110){const ce=pe(Math.min(75,O.len*.6),Fe),Re=be(ce),Ce=Math.min(V*.62,7),Ie=ae*3,Xe={l:l(O.nb[Ie]),a:l(O.nb[Ie+1]),r:l(O.nb[Ie+2]),mot:0};if(Xe.l||Xe.a||Xe.r){K("gant",ce.x,ce.y,ce.z,Re),K("arm",ce.x,ce.y,ce.z+6.7,Re+Math.PI,0,0,Ce,1.3,1.3),K("arm",ce.x,ce.y,ce.z+5.7,Re+Math.PI,0,0,Ce,1.1,1.1);const ve=Ce-1.9,mt=ce.x-ce.dy*ve,Je=ce.y+ce.dx*ve;C("dir",Xe,mt+Math.sin(Re)*.14,Je-Math.cos(Re)*.14,ce.z+6.2,Re,3.9,1.95)}}if(O.len>70){const ce=pe(O.len*.5+10,Fe),Re=be(ce),Ce=O.mot?80:Y>3?50:30;K("sp",ce.x,ce.y,ce.z,Re),C("spd",{v:Ce},ce.x+Math.sin(Re)*.06,ce.y-Math.cos(Re)*.06,ce.z+2.6,Re,.66,.66)}}if(ne){const ae=O.mot?40:34;for(const me of[1,-1])for(let J=ae*.5+(me<0?ae*.5:0);J<O.len-3;J+=ae){if(J<9)continue;const de=Er(O,J,me*(V+(O.mot?.6:.55)));K("lamp",de.x,de.y,t.at(de.x,de.y)+Yr,Math.atan2(-de.dx*me,de.dy*me)+Math.PI)}}}for(const O in h)h[O].count=U[O],h[O].instanceMatrix.needsUpdate=!0,h[O].geometry.attributes.aP.needsUpdate=!0;m.count=G,_.count=H,m.instanceMatrix.needsUpdate=_.instanceMatrix.needsUpdate=!0,p.attributes.aUV.needsUpdate=!0,c.t.needsUpdate=!0,i.userData.n={...U,sign:G,slots:w.size}};let S=[1e9,1e9];return i.userData.update=(L,E,B)=>{let U=!1;if(r.visible=B<1700,s.visible=B<7e3,B<7e3){const I=Math.min(2600,900+B*.9),G=Math.floor(L/en),H=Math.floor(E/en),K=Math.ceil(I/en);let C=[];for(let O=G-K;O<=G+K;O++)for(let V=H-K;V<=H+K;V++){const Y=O+"_"+V;if(!o.has(Y)&&n.tiles.has(Y)){const ne=Math.hypot((O+.5)*en-L,(V+.5)*en-E);ne<I+en*.7&&C.push([ne,Y])}}C.sort((O,V)=>O[0]-V[0]);for(const[,O]of C.slice(0,3)){const V=new vt(av(n.tiles.get(O),t),a),Y=n.junc.get(O);if(V.receiveShadow=!0,Y){const ne=new vt(ov(Y,t),a);ne.receiveShadow=!0,V.add(ne)}s.add(V),o.set(O,V),U=!0}if(o.size>90)for(const[O,V]of o){const[Y,ne]=O.split("_").map(Number);Math.hypot((Y+.5)*en-L,(ne+.5)*en-E)>4800&&(s.remove(V),V.traverse(ae=>ae.geometry.dispose()),o.delete(O))}}return r.visible&&Math.hypot(L-S[0],E-S[1])>120&&(S=[L,E],f(L,E),U=!0),U},i.userData.cross=(L,E)=>{let B=null,U=1e9;for(const I of n.E)for(const G of[0,1]){if(!(I.f[G]&2)||I.nl<4||I.len<60)continue;const H=Er(I,G?I.len:0,0),K=Math.hypot(H.x-L,H.y-E)-Math.min(I.nl,8)*60;if(K<U){U=K;const C=Er(I,G?I.len-14:14,(G?1:-1)*I.cw*.3),O=G?1:-1;B={x:C.x,y:C.y,az:Math.atan2(-C.dx*O,C.dy*O),name:e.names[I.rn]}}}return B},i}const Sv={a:"에이",b:"비",c:"씨",d:"디",e:"이",f:"에프",g:"지",h:"에이치",i:"아이",j:"제이",k:"케이",l:"엘",m:"엠",n:"엔",o:"오",p:"피",q:"큐",r:"알",s:"에스",t:"티",u:"유",v:"브이",w:"더블유",x:"엑스",y:"와이",z:"제트"},jc={영:0,공:0,일:1,이:2,삼:3,사:4,오:5,육:6,륙:6,칠:7,팔:8,구:9},Jc={십:10,백:100,천:1e3},Bo=n=>/[십백천]/.test(n)?[...n].reduce((e,t)=>t in Jc?[e[0]+(e[1]||1)*Jc[t],0]:[e[0],jc[t]],[0,0]).reduce((e,t)=>e+t):+[...n].map(e=>jc[e]).join(""),Ji="[영공일이삼사오육륙칠팔구십백천]+",Qc=n=>n.replace(new RegExp(Ji,"g"),e=>Bo(e)),Or=n=>n.toLowerCase().replace(/\(주\)|㈜|주식회사|\(유\)|유한회사|재단법인|사단법인/g,"").replace(/[^0-9a-z가-힣]/g,"").replace(/[a-z]/g,e=>Sv[e]).replace(/씨/g,"시").replace(/광역시|특별자치시|특별시/g,"시").replace(/청사$/,"청").replace(/여자고등학교/g,"여고").replace(/여자중학교/g,"여중").replace(/초등학교/g,"초").replace(/고등학교/g,"고").replace(/중학교/g,"중").replace(/대학교/g,"대").replace(/제(?=\d+(동|단지|차|호))/g,""),yv=[["카이스트","한국과학기술원"],["지스트","광주과학기술원"],["엘에이치","한국토지주택공사"],["코레일","한국철도공사"],["정부청사","정부대전청사"],["정부종합청사","정부대전청사"],["정부청사","정부세종청사"],["정부종합청사","정부세종청사"]].map(n=>n.map(Or)),$c=n=>[...n].flatMap(e=>{const t=e.charCodeAt(0)-44032;return t<0||t>11171?[e]:[t/588|0,100+(t%588/28|0),...t%28?[200+t%28]:[]]}),bv=(n,e,t)=>{if(Math.abs(n.length-e.length)>t)return 99;let i=e.map((s,r)=>r+1);i.unshift(0);for(let s=1;s<=n.length;s++){const r=[s];let a=s;for(let o=1;o<=e.length;o++)r[o]=Math.min(i[o]+1,r[o-1]+1,i[o-1]+(n[s-1]===e[o-1]?0:1)),r[o]<a&&(a=r[o]);if(a>t)return 99;i=r}return i[e.length]};function Ev(n,e){const t=[],i=new Map,s=new Map,r=new RegExp("^"+e+"(시(?!청))?");for(const x of n)for(const p in x){const[y,g]=p.split("_").map(Number);x[p].forEach((m,_)=>{const P=m[2].split(" "),b=P.pop(),D=P.pop()||"",w=P.pop()||"",f={a:m,x:y,y:g,n:_,no:b,do:D,gu:w};t.push(f);let S=i.get(D);if(S||i.set(D,S=[]),S.push(f),m[0]){const L=Or(m[0]),E=Or(m[1]),B=L+(E&&!L.endsWith(E)?E:"");f.c=L;let U=s.get(L);U||s.set(L,U={c:L,s:L.replace(r,""),e:[],full:new Map}),U.e.push(f),(B!==L||E)&&U.full.set(B,(U.full.get(B)||[]).concat(f))}})}const a=[...i.keys()].filter(x=>x.length>1).sort((x,p)=>p.length-x.length),o=[...s.values()],l=(x,p)=>p.a[5]-x.a[5]||p.a[8]-x.a[8],c=x=>{let p=x.replace(/\s+/g,"").replace(new RegExp(`(로)(${Ji})가`),(P,b,D)=>b+Bo(D)+"가"),y="",g;a.some(P=>p.startsWith(P))||(p=p.replace(new RegExp(`^${e}(특별자치시|특별시|광역시|시)?(?=.*[동가로리])`),"")),(g=p.match(/^([가-힣]{1,2}구|[가-힣]{2,3}[읍면])(?=.)/))&&t.some(P=>P.gu===g[1])&&(y=g[1],p=p.slice(g[0].length));let m=a.find(P=>p.startsWith(P)),_=m?p.slice(m.length):"";return!m&&(g=p.match(/^([가-힣]+?)제?(\d|[일이삼사오육칠팔구])동/))&&i.has(g[1]+"동")&&(m=g[1]+"동",_=p.slice(g[0].length)),m?{gu:y,d:m,rest:_,e:i.get(m).filter(P=>!y||P.gu===y)}:null},u=(x,p)=>{const y=new Map;for(const g of x){const m=g.gu+g.do+(g.c||g.no);let _=y.get(m);_||y.set(m,_=[]),_.push(g)}return[...y.values()].map(g=>g.sort(l)).sort((g,m)=>(g[0].a[5]<8)-(m[0].a[5]<8)||(p?Math.hypot(g[0].x+.5-p[0]/1e3,g[0].y+.5-p[1]/1e3)-Math.hypot(m[0].x+.5-p[0]/1e3,m[0].y+.5-p[1]/1e3):l(g[0],m[0])))},d=(x,p,y,g)=>{const m=Or(x),_=m.replace(r,"")||m;if(m.length<2)return null;const P=L=>y?L.filter(E=>E.gu===y.gu&&E.do===y.do):L,b=[m];for(const[L,E]of yv)(m===L||_===L)&&b.push(E);new RegExp(`(${Ji})(동|단지|차)`).test(m)&&b.push(m.replace(new RegExp(`(${Ji})(?=동|단지|차)`,"g"),L=>Bo(L))),b.push(...b.map(L=>L.replace(/아파트/,"")).filter(L=>L.length>1&&!b.includes(L)));const D=[];for(const L of o){let E=0,B=L.e;for(const U of b){const I=U===m?0:.1;let G=0,H=L.e;if(L.c===U||L.s===U||L.c===_||L.s.replace(/아파트$/,"")===U)G=6;else if(/역$/.test(U)&&L.c===U+"사")G=5.8;else if(L.full.has(U))G=6,H=L.full.get(U);else{const K=/\d(동|호)$/.test(U)&&[...L.full.keys()].find(C=>C.replace(/아파트/,"")===U.replace(/아파트/,"")||C.endsWith(U)&&U.length>5);K?(G=5.5,H=L.full.get(K)):L.c.startsWith(U)||L.s.startsWith(U)?G=4:L.c.endsWith(U)?G=4.2:U.length>2&&L.c.includes(U)&&(G=2)}G&&G-I>E&&(E=G-I,B=H)}E&&(B=P(B),B.length&&D.push([E,L,B]))}if(!D.length&&g&&m.length>3){const L=$c(m),E=Math.max(1,Math.floor(L.length*.16));let B=E+1;for(const U of o)for(const[I,G]of[[U.c,U.e],[U.s,U.e],.../\d(동|호)$/.test(m)?U.full:[]]){if(Math.abs(I.length-m.length)>1||(I.match(/\d+/g)||[]).join()!==(m.match(/\d+/g)||[]).join())continue;const H=bv(L,$c(I),E);if(H<B&&(B=H,D.length=0),H===B&&H<=E){const K=P(G);K.length&&D.push([1.5,U,K])}}}if(!D.length)return null;const w=Math.max(...D.map(L=>L[0])),f=[];let S=0;return w>=5&&(S=f.push(...u(D.filter(L=>L[0]===w).flatMap(L=>L[2]),p))),D.filter(L=>w<5||L[0]<w).sort((L,E)=>E[0]-L[0]||L[1].c.length-E[1].c.length||l(L[2][0],E[2][0])).forEach(L=>f.push(...u(L[2],p))),{kind:"name",score:w,groups:f,len:m.length,same:S}};return{find:(x,p,y)=>{const g=x.replace(/(\d)\s+(?=\d)/g,"$1-").trim(),m=c(g);let _=null;if(m){const b=[...new Set(m.e.map(f=>f.gu))];let D=m.rest.replace(/(건물|주소|집)$/,"");if(!D||/^(주민센터|행정복지센터)?$/.test(D)&&!D){const f=b.map(S=>m.e.filter(L=>L.gu===S)).sort((S,L)=>L.length-S.length)[0];if(f){const S=B=>f.map(U=>U[B]).sort((U,I)=>U-I)[f.length>>1],L=S("x"),E=S("y");_={kind:"dong",score:6,gu:f[0].gu,do:m.d,x:L*1e3+500,y:E*1e3+500,groups:[]}}return _}const w=D.replace(/^번지/,"").match(new RegExp(`^(산)?(\\d+|${Ji})(?:번지)?(?:(?:-|다시|대시|에|의|하이픈|번지)?(\\d+|${Ji})(?:번지|호)?)?(?:번지|호)?$`));if(w){const f=(w[1]||"")+Qc(w[2]),S=w[3]?Qc(w[3]):"",L=f+(+S?"-"+S:"");let E=m.e.filter(U=>U.no===L),B=null;if(!E.length&&(E=m.e.filter(U=>U.no.split("-")[0]===f),E.length)){const U=G=>Math.abs((+G.no.split("-")[1]||0)-(+S||0)),I=Math.min(...E.map(U));E=E.filter(G=>U(G)===I),B=L}return{kind:"addr",score:E.length?6:0,want:(m.gu?m.gu+" ":"")+m.d+" "+L,other:B,groups:E.length?[E.sort((U,I)=>l(U,I)||!U.c-!I.c)]:[]}}for(const f of b){const S=d(D,p,{gu:f,do:m.d},y);S&&(!_||S.score>_.score)&&(_=S)}_&&(_.score=Math.min(_.score,_.score>=4?6:_.score))}const P=d(g,p,null,y);return P&&(!_||P.score>=_.score)?P:_},size:t.length}}const eu=52.917,Tv=(n,e)=>[(n-124)*.78801*eu,(43.1-e)*eu],wv="M98.1 353.0L98.3 350.7L96.9 350.9L96.4 344.9L97.4 343.7L95.6 345.1L94.7 337.9L91.2 340.3L89.8 338.5L91.9 338.2L91.7 336.6L90.1 335.8L89.5 338.2L88.6 338.1L90.2 332.3L91.2 334.1L91.4 332.8L93.1 332.7L91.5 332.2L91.4 328.7L93.2 327.6L93.1 329.4L94.8 329.3L95.1 324.6L96.4 324.4L97.1 329.0L95.6 333.7L97.8 333.4L96.9 330.8L97.5 330.1L98.6 331.2L100.0 330.2L99.0 329.2L100.6 328.0L100.4 326.2L97.9 325.3L98.9 324.1L97.2 323.6L98.0 322.6L102.1 322.4L101.6 324.8L103.5 326.1L103.5 330.8L104.9 325.3L107.5 328.0L103.8 323.0L104.6 322.2L106.0 323.8L107.1 323.9L104.6 322.1L104.2 319.7L109.6 322.9L109.9 327.1L111.1 323.2L115.1 323.5L116.7 325.1L116.3 328.1L117.3 327.0L118.2 327.5L118.7 335.5L119.3 331.8L120.5 331.9L119.1 329.6L124.6 327.0L124.7 324.4L126.7 323.4L124.4 324.0L123.8 326.6L121.4 326.7L117.6 322.7L121.1 321.6L120.4 317.9L119.3 320.8L114.7 320.2L115.1 316.4L119.3 314.6L119.5 313.6L118.0 314.6L116.7 313.3L112.7 316.4L111.9 315.9L112.4 314.4L111.1 314.4L111.2 312.8L113.2 311.5L111.6 311.4L110.7 309.4L111.4 308.7L115.4 309.2L116.0 310.9L117.5 308.1L119.5 308.5L112.1 305.3L113.1 302.7L111.2 302.4L110.1 303.8L108.9 302.8L109.9 300.9L108.2 299.7L108.0 297.8L110.0 296.3L108.3 296.0L105.4 282.8L106.2 281.8L108.6 282.7L110.5 282.1L111.2 287.1L114.4 288.8L111.6 286.5L112.4 278.9L108.1 282.0L99.2 276.0L90.1 279.1L90.1 284.1L88.0 283.8L86.9 280.6L85.9 280.4L85.6 277.1L83.9 277.7L81.8 274.7L82.9 279.4L80.0 278.3L75.1 272.6L74.9 270.4L66.6 268.4L66.7 270.1L69.9 270.8L70.3 272.0L71.8 272.3L71.1 273.6L72.7 273.9L70.3 275.4L68.2 274.2L67.9 278.5L68.7 279.3L67.3 280.2L67.7 282.5L66.4 282.6L65.5 281.3L63.7 282.1L63.3 281.3L61.6 284.2L57.8 285.1L56.2 287.2L55.4 286.4L56.7 282.4L59.8 281.8L57.3 281.6L57.9 280.5L59.8 279.2L63.4 279.3L63.5 278.5L61.4 277.5L62.8 275.7L59.7 274.6L59.7 275.4L58.1 275.6L60.4 277.1L60.4 278.3L56.5 277.2L57.5 278.3L54.5 280.2L51.5 279.3L54.4 276.3L52.4 273.7L49.0 277.1L42.2 275.1L42.0 273.5L40.7 273.8L41.3 272.2L44.3 270.8L48.5 271.6L49.2 270.9L46.3 269.9L46.0 267.9L50.1 267.1L51.9 268.6L52.6 265.9L47.5 264.9L42.2 266.8L37.1 263.2L36.1 264.4L33.1 264.9L27.7 263.4L34.2 259.8L35.6 257.7L36.8 257.5L38.4 259.6L40.9 257.9L38.1 258.0L36.3 256.4L36.5 251.6L39.4 245.9L40.6 245.2L40.8 246.0L42.2 243.4L40.9 238.5L43.3 238.4L44.2 239.6L46.0 238.3L47.0 238.9L46.8 234.5L48.3 236.2L49.1 234.2L50.2 235.1L52.9 234.2L54.2 234.9L56.0 233.3L60.1 233.4L61.0 232.2L63.5 235.1L64.9 233.8L66.2 235.7L68.8 236.3L63.6 231.9L61.5 231.5L60.2 229.0L59.3 231.4L57.8 232.1L56.6 231.2L55.9 232.1L54.4 231.2L54.7 232.6L53.3 232.9L51.7 231.4L52.2 228.5L51.3 228.0L50.9 230.8L49.6 231.0L47.2 227.4L48.7 220.1L53.6 212.5L53.5 208.8L55.8 207.9L56.0 205.5L58.6 205.3L58.0 203.9L59.8 200.7L58.4 197.6L60.6 196.8L56.6 196.1L57.3 193.9L56.0 194.2L55.9 192.6L60.2 186.3L53.7 189.6L50.4 186.8L50.8 185.9L48.6 185.9L48.9 187.3L46.6 187.2L45.6 185.3L43.2 185.0L39.9 182.1L39.1 183.0L37.5 182.1L36.6 179.9L32.1 177.9L31.2 175.9L31.1 183.0L26.0 185.5L25.3 183.7L26.8 180.3L24.2 178.7L23.4 174.1L17.4 173.6L16.4 171.3L15.0 171.0L13.3 168.7L15.2 167.0L16.8 162.4L20.2 162.8L16.2 161.6L15.2 158.8L23.7 150.5L29.7 147.5L30.7 144.3L33.3 143.0L37.2 138.2L39.0 139.7L43.3 139.5L42.6 135.6L52.4 131.3L53.9 129.5L58.8 130.4L61.5 125.8L64.4 125.5L65.4 122.3L67.2 123.6L69.9 123.2L68.4 121.1L73.4 117.0L76.0 117.8L78.5 116.3L80.7 117.4L83.6 116.3L82.5 115.6L85.2 113.9L89.0 108.1L88.5 107.0L94.2 103.4L101.7 92.5L103.0 91.5L104.4 91.6L104.0 92.7L105.0 92.3L104.1 88.1L107.5 80.7L106.9 78.6L109.1 75.7L111.7 75.4L113.4 74.0L111.7 72.0L113.8 71.9L116.2 74.0L122.1 68.5L122.9 70.4L127.0 72.3L128.4 75.0L127.3 75.4L127.6 77.0L132.7 80.0L130.2 81.8L130.8 83.2L132.6 83.5L133.7 82.0L136.9 82.8L136.8 84.4L137.9 84.8L147.8 85.0L148.4 86.7L151.7 88.2L152.6 87.3L160.5 88.1L162.7 86.2L165.8 87.1L166.9 86.0L167.6 89.1L169.0 88.6L169.6 90.3L171.2 89.8L172.8 91.0L179.3 80.3L177.1 76.4L173.3 73.6L170.5 66.8L168.7 65.5L167.4 60.1L168.1 58.4L177.6 56.3L187.7 58.2L190.6 57.8L192.2 56.4L196.3 56.4L196.9 55.5L205.9 56.1L206.8 53.4L209.5 52.6L211.1 49.9L213.4 50.1L217.2 46.4L215.9 44.7L217.8 42.4L216.4 41.3L218.2 41.0L218.2 38.3L221.0 37.5L221.5 35.7L222.9 35.9L222.6 34.5L224.6 35.4L226.6 34.7L230.8 38.4L232.9 36.3L233.1 34.3L237.8 34.6L240.1 26.0L239.2 24.9L241.1 22.3L239.9 21.1L240.1 18.6L243.9 7.2L245.8 6.6L245.1 5.3L247.5 4.6L250.0 7.1L255.3 6.1L254.7 9.4L260.4 10.4L261.2 20.6L263.8 23.6L268.1 26.3L269.1 28.9L269.6 26.3L271.9 26.3L274.3 34.5L277.3 36.9L277.9 41.1L279.6 42.7L275.1 44.5L274.9 42.6L271.4 40.6L269.9 40.6L269.2 41.9L267.3 41.2L266.4 42.9L267.1 45.6L265.6 44.9L265.7 46.1L263.1 48.7L262.5 45.9L258.8 49.2L258.7 52.9L257.3 54.4L253.4 54.2L251.8 58.6L250.5 57.8L248.8 63.7L246.1 63.4L244.1 70.8L242.4 70.2L241.0 71.1L239.9 74.4L237.4 76.9L235.8 82.1L236.2 86.4L242.2 91.2L238.3 104.6L239.1 112.2L240.6 114.0L238.6 120.0L232.3 119.8L231.6 121.4L223.2 124.7L221.2 128.6L219.7 126.7L218.2 126.9L215.8 134.1L211.8 139.2L207.6 139.9L202.8 144.6L193.5 147.6L192.7 149.6L194.8 151.2L194.6 153.6L193.0 154.7L191.4 154.4L185.1 158.7L182.1 159.1L180.6 162.7L177.8 160.2L176.5 161.1L176.7 162.6L173.3 163.4L167.2 161.9L164.4 165.6L163.0 165.1L161.7 169.9L154.2 172.3L152.8 174.5L151.1 173.3L146.1 179.6L146.6 182.4L148.2 183.1L149.3 185.5L146.9 190.0L148.7 200.4L147.8 201.2L146.7 200.4L147.6 197.3L145.6 194.2L141.0 197.1L144.7 197.5L144.9 198.5L142.8 199.7L141.6 199.0L140.7 204.2L141.6 206.1L144.0 208.0L145.6 206.5L147.4 209.0L150.5 208.7L152.8 210.3L156.9 210.6L162.3 218.9L163.3 218.7L167.5 224.3L170.7 225.1L175.6 231.1L178.6 229.7L181.4 232.9L182.2 236.7L193.7 262.9L205.4 280.2L211.3 286.7L211.7 290.2L213.2 291.1L215.3 296.9L222.4 307.7L224.5 315.8L226.7 319.5L225.9 321.8L228.4 337.0L226.3 343.1L227.1 354.2L224.8 358.6L224.7 365.0L226.6 370.6L224.5 373.4L227.3 375.9L231.7 371.2L233.2 374.8L231.0 379.0L229.4 389.1L227.2 395.0L228.1 396.9L227.6 401.6L225.7 403.8L225.1 401.6L224.1 400.7L225.0 403.5L223.6 404.8L223.7 410.0L219.8 412.1L219.4 415.7L216.6 420.6L213.7 420.9L213.8 423.4L212.8 423.9L211.1 422.5L209.6 425.6L208.6 425.1L208.6 426.4L206.6 426.1L206.8 421.7L205.1 424.5L204.4 424.5L204.4 422.4L203.6 424.6L199.8 424.5L199.5 423.2L198.5 424.7L197.1 423.3L195.9 423.7L195.8 421.3L195.2 422.7L193.4 420.9L192.4 421.2L191.9 417.5L191.0 419.1L194.1 425.5L191.9 425.8L191.2 424.3L188.2 423.3L182.9 426.7L182.6 427.9L187.1 425.7L187.7 427.5L186.9 429.4L184.5 429.5L185.3 430.4L185.0 434.3L186.1 433.5L186.7 434.4L185.1 437.2L182.7 437.3L182.6 436.2L183.8 436.1L180.8 435.5L180.8 431.7L179.5 433.7L176.2 432.2L175.4 434.7L172.5 434.6L171.5 432.8L169.3 432.7L169.5 424.8L167.1 427.0L167.7 428.9L164.9 429.9L163.8 427.9L162.2 431.6L156.6 431.1L155.2 429.5L154.8 431.9L151.9 434.2L150.4 431.9L149.4 432.2L149.3 434.0L152.1 438.2L154.2 436.7L157.5 436.6L156.2 443.3L152.5 443.1L151.4 444.8L151.9 449.0L148.4 446.6L149.3 442.0L147.3 438.8L146.7 434.6L145.3 437.3L140.7 438.0L143.0 439.6L140.2 441.2L141.7 441.4L142.2 444.3L144.6 446.4L146.3 450.3L144.0 451.4L141.5 449.9L139.8 450.7L140.1 452.0L142.6 451.9L143.6 453.0L140.8 456.1L139.0 456.5L139.5 458.1L138.2 458.2L134.4 452.8L132.6 454.6L130.2 453.0L133.3 447.9L134.1 447.8L133.5 450.9L135.9 449.6L135.0 446.0L136.4 444.0L138.2 446.8L139.8 444.6L138.9 442.6L137.2 443.6L135.5 441.3L133.4 445.2L130.9 445.4L125.7 449.3L124.9 453.1L122.7 455.4L122.7 457.6L121.1 457.5L120.9 459.7L118.5 458.4L119.4 460.9L117.9 460.8L115.8 463.0L114.6 461.0L117.7 458.1L116.7 456.6L116.8 451.5L115.9 450.7L115.5 453.9L114.2 454.4L115.4 456.2L113.3 457.7L113.8 458.8L112.3 458.7L109.9 460.8L108.7 465.8L105.1 466.2L105.3 463.6L103.2 463.1L104.8 459.6L103.1 458.7L102.7 456.5L103.7 454.5L105.7 454.2L104.7 453.3L105.7 451.9L99.7 453.5L97.8 450.9L96.8 451.6L95.4 449.8L96.6 448.9L94.5 447.7L94.8 444.3L95.4 441.7L96.8 441.8L98.4 444.6L99.0 449.1L102.3 450.4L100.6 447.2L99.3 448.0L99.1 443.7L102.2 444.0L102.4 445.9L105.6 448.3L104.9 446.9L105.6 446.8L107.4 447.8L108.6 448.3L108.6 448.3L104.4 443.7L98.4 441.8L102.6 440.1L105.5 441.7L106.0 439.3L109.6 439.6L110.7 438.5L107.3 438.2L107.1 434.0L104.9 440.3L103.5 440.0L103.7 438.7L98.9 439.9L100.8 434.4L99.9 431.2L101.3 429.8L99.1 430.4L98.6 432.7L96.5 432.1L95.8 430.0L97.7 429.8L98.5 426.7L96.2 424.2L96.1 425.9L95.3 425.9L93.9 422.1L95.4 421.0L96.6 422.2L97.7 420.1L97.9 423.3L100.6 425.2L101.0 427.2L102.1 423.4L98.7 419.6L98.4 416.2L96.1 416.2L98.5 415.2L100.4 408.9L102.3 410.2L100.6 407.7L103.8 400.7L110.2 398.1L112.1 400.0L110.7 397.3L104.8 398.3L102.6 396.9L102.7 394.7L108.2 390.7L110.9 386.5L114.0 386.5L116.0 388.1L116.2 386.8L112.5 384.1L113.3 382.8L116.7 382.8L118.1 381.4L117.2 380.6L114.0 381.9L108.9 381.8L108.6 379.4L105.2 379.1L105.0 377.1L114.4 376.1L119.5 372.7L112.3 376.0L107.9 368.9L105.4 367.8L103.8 368.9L104.0 367.1L108.2 366.3L105.6 364.2L107.4 360.1L104.7 358.7L107.5 357.0L104.1 355.2L104.1 353.5L108.3 350.8L106.7 350.8L105.3 352.5L103.9 352.1L103.3 349.3L104.6 347.7L102.9 347.3L102.3 344.2L104.9 342.6L103.5 341.4L104.3 340.2L103.0 339.4L103.9 337.4L103.3 336.5L101.9 337.8L101.1 343.8L98.5 342.5L98.3 336.6L96.3 338.9L97.8 343.5L99.1 344.3L98.7 345.7L100.5 349.5L99.7 349.8L101.5 354.2L98.5 354.1L98.7 352.6ZM122.8 509.0L122.7 511.8L118.6 518.3L116.0 518.5L108.8 522.0L97.4 522.0L94.6 524.2L90.4 520.3L90.7 516.3L94.5 511.2L103.6 506.7L116.4 504.4L121.0 506.8L122.2 509.5ZM198.0 434.5L197.1 437.3L197.9 439.9L195.5 439.0L194.4 441.4L195.8 442.7L191.1 444.4L192.1 443.2L191.7 441.4L190.2 441.6L189.9 440.1L191.4 439.4L191.8 437.4L188.9 438.9L186.9 435.5L190.7 433.2L193.5 434.2L192.1 431.0L195.4 429.3L196.1 426.6L197.2 427.6L197.6 432.0L196.9 434.9ZM99.5 455.2L97.9 460.1L96.5 459.4L92.1 462.8L89.3 463.0L89.7 461.1L88.8 460.5L88.6 461.5L87.6 460.4L88.1 458.3L92.7 453.5L94.5 453.8L93.7 451.0L96.9 453.1L98.0 452.4ZM169.8 438.2L169.2 444.8L165.7 444.7L164.2 441.2L162.3 444.0L160.8 442.9L159.5 435.5L162.8 431.6L164.5 433.2L163.0 435.6L163.5 437.2L165.3 438.6ZM104.5 291.4L100.4 291.2L98.7 289.5L100.6 288.2L98.5 284.3L98.8 280.6L100.3 279.1L105.1 282.1L106.2 289.4ZM104.8 294.3L107.8 297.0L101.9 300.7L98.6 299.5L98.1 298.2L100.9 296.3L103.2 296.2ZM85.9 437.0L88.4 434.9L89.7 435.0L89.5 437.6L88.2 439.3L89.7 438.5L90.6 439.5L90.7 444.5L87.6 443.4L86.1 440.7L88.2 440.6ZM115.7 466.1L112.1 465.8L112.2 464.7L110.1 463.8L111.1 460.2L113.7 461.2ZM134.3 455.6L135.5 456.9L134.6 458.9L132.1 459.7L129.9 458.5L130.1 456.3ZM158.4 443.6L159.4 448.9L157.8 451.1L155.6 448.5L156.9 446.2L156.8 443.7ZM287.9 293.7L288.8 295.8L287.7 298.4L284.6 298.0L284.0 295.0ZM31.1 271.3L30.4 272.9L28.4 272.5L29.6 273.4L28.6 274.4L25.4 272.9L26.0 270.7L29.3 270.3ZM38.8 184.8L38.1 185.7L39.1 188.0L34.0 191.0L35.6 189.1L35.0 188.1L36.6 184.4ZM108.0 472.3L109.1 473.7L107.7 473.4L105.8 475.0L104.4 474.3L105.5 471.9L107.5 472.4L106.2 471.5L106.8 468.9L109.0 469.9ZM85.7 425.5L86.1 423.0L88.7 420.8L90.4 420.9L88.9 422.3L89.5 424.3L88.1 426.1ZM170.4 437.2L165.5 436.9L165.3 435.2L166.8 433.0L167.7 432.9L167.5 435.4L168.7 434.1ZM97.4 280.2L96.8 282.7L92.5 282.7L93.7 279.7ZM99.3 286.7L98.9 288.2L97.9 288.2L95.0 285.9L96.3 283.2ZM98.5 436.0L97.7 438.2L96.1 436.5L92.8 436.4L95.7 434.5L95.8 432.8L97.9 434.0L96.9 435.5ZM109.2 309.2L109.1 310.7L105.8 312.5L106.6 310.1L105.8 307.7L107.4 307.4ZM83.8 441.3L81.3 441.6L80.0 443.8L78.7 442.6L80.2 440.0L83.4 439.5ZM94.3 427.7L90.3 424.9L90.2 423.0L93.4 423.3L92.7 424.4L94.2 425.5ZM184.7 437.5L185.3 439.6L184.4 441.4L180.5 437.9ZM83.7 444.4L82.5 447.0L80.1 446.2L79.8 445.0L82.1 442.9ZM85.4 452.5L84.0 449.5L84.6 447.7L85.7 451.5L86.6 450.8L85.9 448.5L87.9 450.1L86.8 453.0L84.8 453.5ZM85.8 432.3L87.3 433.2L86.9 435.6L82.7 436.1ZM122.1 471.7L121.1 473.7L118.8 473.2L119.5 470.3L121.0 470.3ZM126.9 463.9L124.6 462.6L126.1 461.1L129.3 463.7L126.8 465.2ZM120.1 465.1L116.2 464.8L114.9 463.6L120.4 463.0ZM35.2 240.3L37.7 243.9L34.3 242.5L33.3 243.2L32.9 241.5ZM145.9 456.5L147.6 458.6L145.7 459.9L143.9 456.6ZM155.9 455.2L154.4 453.3L156.3 452.2L158.3 455.6ZM55.8 281.9L54.2 284.4L51.0 286.1L52.1 283.9ZM103.7 307.8L104.4 309.1L103.1 310.6L101.4 310.3L101.7 308.2ZM87.1 311.1L87.7 308.4L90.1 310.5L89.0 311.8ZM179.2 447.5L178.8 448.8L176.5 449.4L176.4 446.9ZM28.2 188.7L26.9 188.2L24.7 188.4L26.3 186.8L28.9 186.6ZM60.8 444.8L59.0 448.3L58.2 448.3L58.8 444.8ZM111.4 471.4L110.6 475.6L109.8 474.1L110.2 470.9ZM202.0 428.6L201.1 429.1L200.3 425.4L201.8 425.3ZM87.1 466.7L84.5 466.5L84.3 464.9L87.2 465.1ZM30.3 278.0L29.9 280.1L28.5 280.7L28.2 279.0ZM177.6 437.9L176.8 439.6L175.2 438.4L176.3 436.9ZM137.7 478.3L138.6 481.5L137.2 480.8L136.7 478.3ZM46.7 479.0L45.2 477.4L46.0 476.2L47.7 478.8ZM88.6 426.2L90.8 425.6L91.2 427.2L90.5 427.6ZM327.1 310.1a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z",tt=n=>document.querySelector(n),Ye=(n,e=0)=>Number(n).toLocaleString("ko-KR",{maximumFractionDigits:e,minimumFractionDigits:e}),$t=n=>String(n).replace(/[&<>"]/g,e=>"&#"+e.charCodeAt(0)+";"),tu="linear-gradient(90deg,#29459e,#1a8fdb,#33dbcc,#fade59,#ff6b2e)",nu=[["유량",["0","50","600","3,000 m³/h"]],["수압",["0","20","40","60","80 m"]],["유속",["0","0.3","0.6","0.9","1.2 m/s"]],["관경",["80","160","320","640","1,280 mm"]],["급수구역",null]],Jn={...Bt.zones};function Av(n){var k;const{M:e,N:t,E:i,G:s,st:r,P:a}=n,o=e.buildings.stats,l=tt("#left"),c=tt("#right"),u=[];let d=null,h=-1;Object.assign(Jn,t.zone_names||{});for(const M of t.zones)Jn[M]??(Jn[M]=M);const x=!!t.mains_virtual;tt("#truth").textContent=(e.fixture?"시험용 가짜 자료입니다. 실제 도시가 아닙니다. ":"")+(e.base.flat?"땅 높이는 아직 넣지 않아 평평합니다. ":"")+(x?"공급관, ":"")+"배수관과 유량은 가상 모의입니다. 실제 관망도가 아닙니다.";const p=M=>M.gu===M.dong?M.gu:M.gu+" "+M.dong,y=M=>M.ext?"에서 들어오는 물 (가상 자리)":M.cap?` ${Ye(M.cap)} m³/일`:"",g=M=>{const R=v=>Math.round(255*(.55+.45*Math.cos(6.283*(M*.618034+v))));return`rgb(${R(0)},${R(.33)},${R(.67)})`},m=M=>M.map(([R,v,F])=>`<label class="row"><span>${v}</span><input type="checkbox" role="switch" data-k="${R}" ${F?"checked":""}></label>`).join(""),_=["수도관","표시","찾기","자료"];l.innerHTML=`<div class="tabs" role="tablist">${_.map((M,R)=>`<button role="tab" id="tab${R}" aria-controls="pane${R}" data-tab="${R}" aria-selected="${!R}">${M}</button>`).join("")}</div>
 <section id="pane0" role="tabpanel" aria-labelledby="tab0"><h3>수도관 색</h3><div class="seg" id="mode">${nu.map((M,R)=>`<button data-m="${R}" aria-pressed="${!R}">${M[0]}</button>`).join("")}</div><div id="leg"></div>
 <h3>땅속 보기</h3><label class="sl"><span>수도관 비침</span><input id="xr" type="range" min="0" max="1" step=".05" value="1"></label><label class="sl"><span>도시 흐리게</span><input id="gh" type="range" min="0" max="1" step=".05" value=".1"></label><button id="cut" class="wide" aria-pressed="false">화면 가운데 땅 파서 보기</button></section>
 <section id="pane1" role="tabpanel" aria-labelledby="tab1" hidden><h3>상수도</h3>${m([["trans",x?"배수지 공급관 (가상)":"송수관 (공식 노선)",1],["distr","배수관 (가상)",1],["bd","생활권·소블록 경계",1],["lab","이름표",1]])}<h3>도시</h3>${m([["bld","건물",1],["roads","도로",1],["str","차선·신호등·표지판",1],["tree","나무 (추정)",1],["sat","위성사진 입히기",0]])}<h3>빛</h3>${m([["sun","시각에 맞춘 햇빛",0],["q","고품질 그늘",1]])}</section>
 <section id="pane2" role="tabpanel" aria-labelledby="tab2" hidden><h3>건물 찾기</h3><input id="find" type="search" aria-label="건물 찾기" placeholder="건물 이름이나 지번 주소"><div id="hits"></div></section>
 <section id="pane3" role="tabpanel" aria-labelledby="tab3" hidden><h3>출처</h3><button id="src" class="wide">출처와 정확도</button><h3>실제 지도와 비교</h3><button id="gsat" class="wide">같은 위치 위성사진 열기 (구글)</button></section>`;const P=M=>{l.querySelectorAll("[data-tab]").forEach((R,v)=>R.setAttribute("aria-selected",v===M)),l.querySelectorAll("section").forEach((R,v)=>R.hidden=v!==M)},b=document.body.classList,D=matchMedia("(max-width:760px)"),w=tt("#menu"),f=tt("#set"),S=(M,R)=>{M&&b.contains("clean")&&(b.remove("clean"),Me()),b.toggle("menu",M),R>=0&&P(R),M&&D.matches&&(c.hidden=!0),E()},L=M=>{b.toggle("clean",M),M?(b.remove("menu"),c.hidden||fe.clear()):Me(),E()},E=()=>{const M=b.contains("menu"),R=b.contains("clean");w.setAttribute("aria-expanded",!R),w.querySelector("span").textContent=R?"메뉴":"숨기기",w.title=R?"메뉴 보이기 (H)":"지도만 보기 (H)",f.setAttribute("aria-expanded",M),f.setAttribute("aria-pressed",M),f.title=M?"설정 접기 (Esc)":"색, 표시, 찾기 설정 열기"};w.onclick=()=>b.contains("clean")?S(!0):L(!0),f.onclick=()=>S(!b.contains("menu")),tt("#legend").onclick=()=>S(!0,0),E(),addEventListener("keydown",M=>{M.ctrlKey||M.metaKey||M.altKey||M.repeat||/^(search|text)$/.test(M.target.type||"")||(M.key.toLowerCase()==="h"?L(!b.contains("clean")):M.key==="Escape"&&(B.classList.contains("open")?G(!1):b.contains("menu")?(S(!1),f.focus()):c.hidden?L(!0):fe.clear()))});const B=tt("#kr"),U=336,I=530,G=M=>{B.classList.toggle("open",M),B.querySelector("#krt").setAttribute("aria-expanded",M)};{const M=Object.entries(kn).map(([R,v])=>{const[F,z]=Tv(v.map[0],v.map[1]),W=v.map[2]==="R",Q=F+(W?18:-18),se=z+v.map[3];return{k:R,c:v,x:F,y:z,r:W,lx:Q,ly:se}});B.innerHTML=`<svg viewBox="0 0 ${U} ${I}" aria-hidden="true"><path class="ld" d="${wv}"/>${M.map(R=>`<path class="ln" d="M${R.x} ${R.y}L${R.lx} ${R.ly}"/>`).join("")}${M.map(R=>`<circle class="${R.k===Si?"on":""}" cx="${R.x}" cy="${R.y}" r="${R.k===Si?9:5}"/>`).join("")}</svg><button id="krt" aria-expanded="false" aria-label="한반도 지도 펼치기" title="도시 고르기"></button>${M.map(R=>`<button class="kc ${R.r?"":"l"}" data-c="${R.k}" ${R.k===Si?'aria-current="true"':""} style="left:${R.lx/U*100}%;top:${R.ly/I*100}%">${R.c.name}</button>`).join("")}`}B.onpointerenter=M=>{M.pointerType==="mouse"&&G(!0)},B.onpointerleave=M=>{M.pointerType==="mouse"&&G(!1)},B.onclick=M=>{const R=M.target.closest(".kc");if(!R){M.target.id==="krt"&&(M.detail===0||M.pointerType!=="mouse")&&G(!B.classList.contains("open"));return}G(!1),R.dataset.c===Si?(L(!1),tt("#views [data-v=all]").click()):Co(R.dataset.c,!0)},addEventListener("pointerdown",M=>{B.contains(M.target)||G(!1)});const H=()=>{const M=nu[r.mode];tt("#leg").innerHTML=M[1]?`<div class="leg" style="background:${tu}"></div><div class="tick">${M[1].map(R=>`<span>${R}</span>`).join("")}</div>`:`<div class="cat">${t.zones.map((R,v)=>`<span><i style="background:${g(v)}"></i>${Jn[R]||R}</span>`).join("")}</div>`,tt("#legend").innerHTML=`<b>${M[0]}</b>`+(M[1]?`<span><i style="background:${tu}"></i><u>${M[1].map(R=>`<s>${R}</s>`).join("")}</u></span>`:"<em>색마다 다른 배수지</em>")};H(),l.onclick=M=>{const R=M.target.closest("button");if(R){if(R.dataset.tab&&P(+R.dataset.tab),R.dataset.m&&(r.mode=+R.dataset.m,n.PU.uMode.value=r.mode,l.querySelectorAll("#mode button").forEach(v=>v.setAttribute("aria-pressed",v===R)),H()),R.id==="cut"){const v=!r.cut;n.cam.position.distanceTo(n.ctl.target),v?(n.setCut(!0),n.go(r.cutC[0],r.cutC[1],52,.8,.5,1600)):n.setCut(!1),R.setAttribute("aria-pressed",v),R.textContent=v?"다시 덮기 (관 굵기 3배로 표시 중)":"화면 가운데 땅 파서 보기"}if(R.id==="src"&&ie(),R.id==="gsat"){const v=n.view(),[F,z]=Hx(e.geo,v.x,v.y),W=Math.round(Math.max(8,Math.min(20,Math.log2(156543*Math.cos(z/57.3)/(.768*v.d/innerHeight)))));window.open(`https://www.google.com/maps/@?api=1&map_action=map&center=${z.toFixed(6)},${F.toFixed(6)}&zoom=${W}&basemap=satellite`,"_blank","noopener")}if(R.dataset.go){const[v,F,z]=R.dataset.go.split(",").map(Number);n.go(v,F,320,.95,.5),z>=0&&fe.building(z)}}},l.oninput=M=>{const R=M.target;R.id==="xr"&&(r.xray=+R.value),R.id==="gh"&&(r.ghost=+R.value);const v=R.dataset.k;if(v){const F=R.checked;v==="bd"?r.bd=F:n.grp[v]&&(n.grp[v].visible=F),v==="tree"&&(r.tree=F),v==="sat"&&Oe(F),v==="trans"&&(r.trans=F),v==="distr"&&(r.distr=F),v==="lab"&&(tt("#labels").hidden=!F,tt("#labels").style.display=F?"":"none"),v==="sun"&&(r.sunLink=F,n.light()),v==="q"&&(r.q=F),r.dirty=!0}};let K=null,C=null;const O=()=>tt("#hits"),V=()=>C??(C=(async()=>{const M=[...new Set(e.buildings.tiles.map(v=>Math.floor(v.x/5)+"_"+Math.floor(v.y/5)))],R=await Promise.all(M.map(de));return K=new Map,n.B.where.forEach((v,F)=>K.set(v.join(),F)),Ev(R,Bt.name)})().catch(M=>{throw C=null,M})),Y=({a:M,x:R,y:v,n:F})=>`<button class="hit" data-go="${pe(R,v,F)},${K.get([R,v,F].join())}">${$t(M[0]||M[2])} ${$t(M[1])}<br><span class="note">${$t(M[2])}, ${Ye(M[5],1)} m</span></button>`,ne=async(M,R)=>{K||(O().innerHTML='<p class="note">건물 목록을 불러오는 중</p>');const v=await V(),F=n.view();return O().innerHTML="",v.find(M,[F.x,F.y],R)},ae=(M,R=0)=>{if(M.kind==="dong"){fe.clear(),n.go(M.x,M.y,1900,.8,.3);return}const v=M.groups[R][0];O().innerHTML=Y(v),O().querySelector("button").click()},me=async M=>{if(!M.trim()){O().innerHTML="";return}const R=await ne(M,!0);if((R==null?void 0:R.kind)==="dong")return ae(R);const v=R?(R.groups.length>7?R.groups.map(F=>F[0]):R.groups.flat()).slice(0,8):[];O().innerHTML=v.map(Y).join("")||'<p class="note">찾은 건물이 없습니다.</p>'};tt("#find").onchange=M=>me(M.target.value);const J={},de=M=>J[M]??(J[M]=Zu(hn+"attr/"+M+".bgz")),pe=(M,R,v)=>{var W,Q;const F=n.B.where.findIndex(se=>se[0]===M&&se[1]===R&&se[2]===v),z=(Q=(W=n.B).center)==null?void 0:Q.call(W,F);return z?z.join(","):`${M*1e3+500},${R*1e3+500}`},be=new Map;n.B.center=M=>{if(be.has(M))return be.get(M);for(const R of n.B.grp.children){const v=R.geometry.attributes.aI.array,F=R.geometry.attributes.position.array;v[3]<=M;{let z=0,W=0,Q=0;for(let se=3,xe=0;se<v.length;se+=4,xe+=3)v[se]===M&&(z+=F[xe],W-=F[xe+2],Q++);if(Q)return be.set(M,[z/Q,W/Q]),be.get(M)}}};const le=M=>{c.innerHTML=M;{let R=null;for(const v of[...c.childNodes]){if(v.nodeType!==1){v.remove();continue}if(v.id==="kp"||v.className==="kp"){R=null;continue}(!R||v.tagName==="H3"&&R.childElementCount)&&(R=document.createElement("div"),R.className="cd",v.before(R)),R.append(v)}c.firstElementChild.insertAdjacentHTML("afterbegin",'<button class="x" aria-label="닫기">×</button>')}c.hidden=!1,D.matches&&(b.remove("menu"),E()),c.scrollTop=0,c.querySelector(".x").onclick=fe.clear},ge=M=>"<dl>"+M.filter(R=>R&&R[1]!=="").map(([R,v])=>`<dt>${R}</dt><dd>${v}</dd>`).join("")+"</dl>";let Fe=[];const ce=["#2fa8d6","#d9822b","#9a6bff"],Re=310,Ce=112,Ie=34,Xe=M=>Ie+Math.min(M,23)/23*(Re-Ie-8),ve=(M,R)=>{const F=M.flatMap(we=>we.v),z=Math.max(...F),W=R==="m"?Math.max(0,Math.floor((Math.min(...F)-2)/5)*5):Math.min(0,...F),Q=we=>8+(1-(we-W)/(z-W||1))*(Ce-20-8),se=we=>we.v.map((Le,he)=>Xe(he).toFixed(1)+","+Q(Le).toFixed(1)).join(" "),xe=Fe.push({ss:M,unit:R})-1,re=M.filter(we=>!we.d).length===1;return`<div class="ro" data-ro="${xe}"></div><svg class="ch" data-ch="${xe}" viewBox="0 0 ${Re} ${Ce}" role="img" aria-label="${R==="m"?"시간별 수압":"시간별 유입 유량"}">${[W,(W+z)/2,z].map(we=>`<line x1="${Ie}" x2="${Re-8}" y1="${Q(we)}" y2="${Q(we)}" stroke="#ffffff1c"/><text x="${Ie-5}" y="${Q(we)+4}" text-anchor="end">${Ye(we,z<20&&we!==W?1:0)}</text>`).join("")}${[0,6,12,18,23].map(we=>`<text x="${Xe(we)}" y="${Ce-3}" text-anchor="${we===23?"end":"middle"}">${we}시</text>`).join("")}${re?`<polygon fill="${M[0].c}" opacity=".14" points="${Xe(0)},${Q(W)} ${se(M[0])} ${Xe(23)},${Q(W)}"/>`:""}<line class="now" x1="${Xe(r.h)}" x2="${Xe(r.h)}" y1="4" y2="${Ce-20}" stroke="#fff9"/>${[...M].reverse().map(we=>`<polyline fill="none" stroke="${we.c}" stroke-width="2" stroke-linejoin="round" ${we.d?'stroke-dasharray="4 3" opacity=".75"':""} points="${se(we)}"/>`).join("")}</svg>`},mt=(M,R)=>{const v=Math.floor(R)%24,F=R-Math.floor(R);return M[v]*(1-F)+M[(v+1)%24]*F},Je=(M,R)=>{const v=c.querySelector(`[data-ro="${M}"]`),F=Fe[M];!v||!F||(v.innerHTML=`<time>${String(Math.floor(R)%24).padStart(2,"0")}:${String(Math.floor(R%1*60)).padStart(2,"0")}</time>`+F.ss.filter(z=>!z.d).map(z=>{const W=F.ss.find(Q=>Q.d&&Q.n===z.n);return`<span><i style="background:${z.c}"></i>${z.n} <b>${Ye(mt(z.v,R),1)}</b>${W?` <small>정상 ${Ye(mt(W.v,R),1)}</small>`:""}</span>`}).join(""))},ke=(M,R)=>{const v=M.querySelector(".now");v.setAttribute("x1",Xe(R)),v.setAttribute("x2",Xe(R))};let it=null;c.onpointermove=M=>{var z,W;const R=(W=(z=M.target).closest)==null?void 0:W.call(z,"svg.ch");if(it&&it!==R&&(ke(it,r.h),Je(+it.dataset.ch,r.h),it=null),!R)return;it=R;const v=R.getBoundingClientRect(),F=Math.max(0,Math.min(23,Math.round(((M.clientX-v.left)/v.width*Re-Ie)/(Re-Ie-8)*23)));ke(R,F),Je(+R.dataset.ch,F)},c.onpointerleave=()=>{it&&(ke(it,r.h),Je(+it.dataset.ch,r.h),it=null)};const Ut=()=>{const M=tt("#kp");M&&gt&&(M.innerHTML=gt()),c.querySelectorAll("svg.ch").forEach(R=>{R!==it&&(ke(R,r.h),Je(+R.dataset.ch,r.h))})};let gt=null;const At=M=>{const R=Math.min(...M),v=Math.max(...M)-R||1,F=W=>(Math.min(W,23)/23*96+2).toFixed(1),z=W=>(20-(W-R)/v*16).toFixed(1);return`<svg class="sp" viewBox="0 0 100 24" aria-hidden="true"><polyline points="${M.map((W,Q)=>F(Q)+","+z(W)).join(" ")}"/><circle cx="${F(r.h)}" cy="${z(mt(M,Math.min(r.h,23)))}" r="2.6"/></svg>`},q=M=>'<div class="kp">'+M.map(([R,v,F,z,W,Q])=>`<div${W?' class="w"':""}><span>${R}</span><b>${v}<small>${F}</small></b>${z?`<em>${z}</em>`:""}${Q?At(Q):""}</div>`).join("")+"</div>",Mt=M=>{const R=Math.floor(r.h)%24,v=r.h-Math.floor(r.h);return M[R]*(1-v)+M[(R+1)%24]*v},ut=M=>{var Le;h=M,d={k:"b",i:M};const R=t.blocks[M],v=((Le=r.scen)==null?void 0:Le.i)===M?r.scen.k:"base";n.PU.uBlk.value=M,n.PU.uDim.value=.8;const F=R.sensors.filter(he=>he.t==="flow"),z=R.sensors.filter(he=>he.t!=="flow"),W=ce;Fe=[];const Q=he=>F[0].base.map((Pe,Ke)=>F.reduce((qt,zs)=>qt+zs[he][Ke],0)),se=v!=="base",xe=he=>Q(he).reduce((Pe,Ke)=>Pe+Ke,0),re=se&&xe("base")>R.demand*1.2,we=(he,Pe)=>{const Ke=he-Pe;return se&&!re?Math.abs(Ke)<.05?"정상과 같음":`정상보다 ${Ke<0?"−":"+"}${Ye(Math.abs(Ke),1)}`:""};gt=()=>{const he=Mt(Q(v)),Pe=z.map(qt=>Mt(qt[v])),Ke=Pe.indexOf(Math.min(...Pe));return q([["지금 유입 유량",Ye(he,1),"m³/h",we(he,Mt(Q("base"))),se,Q(v)],["가장 낮은 수압 ("+z[Ke].id.split("-")[1]+")",Pe[Ke]<0?"0 미만":Ye(Pe[Ke],1),Pe[Ke]<0?"":"m",Pe[Ke]<0?"물을 보내지 못하는 상태":we(Pe[Ke],Mt(z[Ke].base)),se,Pe[Ke]<0?0:z[Ke][v]]])+(re?'<p class="note">이 소블록은 정상 계산의 유입량이 수요보다 많아(다른 곳으로 지나가는 물 포함) 정상과 직접 비교하지 않습니다.</p>':"")},le(`<h2>소블록 ${R.id} <span class="tag v">임의 경계</span></h2><p class="note">${p(R)} 생활권. 실제 소블록 경계를 받으면 바꿉니다.</p><div id="kp">${gt()}</div>${ge([["가상 관로",Ye(R.km,1)+" km"],["가상 수요",Ye(R.demand)+" m³/일"],["공급 배수지",Jn[R.zone]],["경계 밸브",R.valves.length+"개 닫힘"]])}
  <h3>상황 재생</h3><div class="seg" id="sc"><button data-s="base" aria-pressed="${v==="base"}">정상</button><button data-s="leak" aria-pressed="${v==="leak"}">누수</button><button data-s="rev" aria-pressed="${v==="rev"}">유향 반전</button></div><p class="note">${v==="leak"?`가상 누수 평균 ${Ye(R.leak.q.reduce((he,Pe)=>he+Pe,0)/24,1)} m³/h를 넣은 결과입니다. 점선은 정상일 때입니다.`:v==="rev"?`상시 유입 밸브를 닫고 예비 유입(F2)을 열었습니다. 오전 8시 기준 관 ${R.common}개 중 ${R.reversed}개에서 물 방향이 바뀝니다.`:"유량계 2대와 압력계 3대를 둔 가상 배치입니다."}</p>
  <h3>블록 유입 유량 (m³/h)</h3>${ve([{n:"유입",v:Q(v),c:W[0]},...v!=="base"?[{n:"유입",v:Q("base"),c:"#a9a5bd",d:1}]:[]],"q")}<h3>수압 (m)</h3>${ve([...z.map((he,Pe)=>({n:he.id.split("-")[1],v:he[v],c:W[Pe]})),...v!=="base"?z.map((he,Pe)=>({n:he.id.split("-")[1],v:he.base,c:W[Pe],d:1})):[]],"m")}`),Ut(),tt("#sc").onclick=he=>{const Pe=he.target.dataset.s;Pe&&(n.scenario(M,Pe),ut(M))}},st=M=>M>=i.n?"":Jn[t.zones[i.zone[M]]]||"",fe={clear(){c.hidden=!0,d=null,h=-1,n.U.sel.value.set(-1,-1),n.PU.uSel.value=-1,n.PU.uBlk.value=-1,n.PU.uDim.value=0,n.scenario(0,null),r.dirty=!0,oe()},pipe(M){n.PU.uSel.value=M,n.U.sel.value.set(-1,-1),d={k:"p",e:M};const R=a.val(M,r.h);if(M>=i.n){const z=t.mains[M-i.n];le(`<h2>${x?"배수지 공급관":"송수관"} ${x?'<span class="tag v">가상</span>':'<span class="tag o">공식 노선</span>'}</h2>${q([["유량 (가상)",Ye(z.q),"m³/h"],["관경 (가상)",Ye(z.dn),"mm"]])}${ge([["출발",t.plants.find(W=>W.id===z.plant).name],["가는 곳",z.to.map(W=>Jn[W]).join(", ")||"계통 연결관"],["길이",Ye(z.km,1)+" km"]])}<p class="note">${x?"노선은 "+(t.plants.find(W=>W.id===z.plant).ext?"시 경계의 가상 자리":"정수장")+"에서 배수지까지 큰길을 따라 만든 가상 노선입니다.":"노선은 상수도사업본부 급수구역도에서 옮겼습니다."} 관경과 유량은 계산값입니다.</p>`);return}const v=a.day(M),F=Math.abs(R.q)/3600/(Math.PI/4*(i.dn[M]/1e3)**2);le(`<h2>${$t(t.names[i.name[M]]||"이름 없는 도로")} 아래 배수관 <span class="tag v">가상</span></h2>${q([["유량",Ye(Math.abs(R.q),1),"m³/h",0,0,v.q],["수압",Ye(R.p,1),"m",0,0,v.p],["유속",Ye(F,2),"m/s"],["관경",Ye(i.dn[M]),"mm"]])}${ge([["길이",Ye(i.len[M])+" m"],["공급 배수지",st(M)],["상태",i.closed[M]?"경계 밸브 닫힘":"통수 중"]])}<p class="note">도로 위치는 실제 자료이고, 관은 도로를 따라 만든 가상 관입니다.</p>`)},async building(M){n.PU.uSel.value=-1,n.U.sel.value.set(M,0),d={k:"g",i:M};const[R,v,F]=n.B.where[M],z=(await de(Math.floor(R/5)+"_"+Math.floor(v/5)))[R+"_"+v][F];(d==null?void 0:d.i)===M&&le(`<h2>${$t(z[0]||z[3]||"건물")} ${$t(z[1])}</h2><p class="note">${$t(z[2])}</p>${ge([["높이",Ye(z[5],1)+" m"],["높이 근거",z[12]==2?"추정값":z[12]==3||z[12]==5?"층수를 추정해 환산":["건축물대장 높이","층수로 환산","정보 없음, 4 m로 표시"][z[11]]],["층수",(z[6]?`지상 ${z[6]}층`:"")+(z[7]?`, 지하 ${z[7]}층`:"")],["용도",$t(z[3])],["구조",$t(z[4])],["건축면적",z[8]?Ye(z[8])+" m²":""],["연면적",z[9]?Ye(z[9])+" m²":""],["사용승인",$t(z[10])]])}<p class="note">${z[12]==2?"위성지도에서 외곽을 재어 넣은 추정 건물":z[12]==1||z[12]==3?"행정안전부 도로명주소 건물":"국토교통부 GIS건물통합정보"+(z[12]?", 층수는 도로명주소":"")}. 지붕 색은 연출입니다. <a href="https://map.naver.com/p/search/${encodeURIComponent(e.city.name+" "+z[2])}" target="_blank" rel="noopener">네이버 지도에서 이 주소 보기</a></p>`)},time(){const M=Math.floor(r.h)%24,R=Math.floor(r.h%1*60);tt("#clock").textContent=String(M).padStart(2,"0")+":"+String(R).padStart(2,"0"),tt("#hour").value=r.h,tt("#dem").textContent=`가상 수요 ${Ye(t.stats.demand_day/24*Mt(t.pattern))} m³/h`,(d==null?void 0:d.k)==="b"&&Ut(),(d==null?void 0:d.k)==="p"&&Math.abs((fe.lt||0)-r.h)>.2&&(fe.lt=r.h,fe.pipe(d.e))},sat(M){M&&(ht().checked=!0,Oe(!0))},compass(M,R){const v=Math.atan2(M.position.x-R.target.x,M.position.z-R.target.z),F=v.toFixed(2);F!==fe.ca&&(fe.ca=F,N.firstElementChild.style.transform=`rotate(${F}rad)`)},labels(M,R,v){if(tt("#labels").style.display==="none")return;const F=innerWidth,z=innerHeight;for(const W of u){let Q=W.on(R)&&Math.hypot(W.p[0]-M.position.x,W.p[1]+M.position.z)<Math.max(900,R*6);if(Q&&(v.set(W.p[0],s.at(W.p[0],W.p[1])+W.up,-W.p[1]).project(M),Q=v.z<1&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1.05),Q!==W.vis&&(W.vis=Q,W.el.style.display=Q?"":"none"),Q){if(W.txt){const se=W.txt();if(se!==W.last){W.last=se;const[xe,re]=se.split("|");W.el.innerHTML=`<small>${xe}</small><b>${re}</b>`}}W.el.style.transform=`translate(${((v.x+1)*F/2).toFixed(1)}px,${((1-v.y)*z/2).toFixed(1)}px) translate(-50%,-100%)`}}}},ht=()=>l.querySelector("[data-k=sat]"),Oe=M=>{if(M&&!n.sat.key)return ht().checked=!1,ze();M&&n.sat.bad&&!n.sat.ok&&n.sat.setKey(n.sat.key),n.sat.on=M;for(const R of["str","tree"]){const v=l.querySelector(`[data-k=${R}]`);v.checked===M&&(v.checked=!M,v.dispatchEvent(new Event("input",{bubbles:!0})))}tt("#im").hidden=!M},ze=M=>le(`<h2>위성사진 입히기</h2><p class="note">${M||"위성사진은 아직 준비 중입니다. 준비되면 이 단추만 켜면 바로 보입니다."}</p>`);n.sat.onstate=M=>{M==="bad"&&(ht().checked=!1,Oe(!1),b.contains("clean")||ze("지금은 브이월드에서 위성사진을 받지 못합니다. 잠시 뒤 다시 켜 주세요."))};const N=tt("#comp");N.onclick=()=>{const M=n.view();n.glide({...M,az:0,pol:.03})};const T=(M,R,v,F,z,W)=>{const Q=document.createElement("div");Q.className="lb "+R,Q.textContent=v,Q.style.display="none",tt("#labels").append(Q),u.push({p:M,el:Q,up:F,on:z,txt:W,vis:!1})},j=M=>{let R=0,v=0,F=0;for(let z=0;z<M.length-1;z++){const W=M[z][0]*M[z+1][1]-M[z+1][0]*M[z][1];R+=W,v+=(M[z][0]+M[z+1][0])*W,F+=(M[z][1]+M[z+1][1])*W}return[v/(3*R),F/(3*R)]};for(const M in e.base.gu)T(j(e.base.gu[M][0]),"gu",M,120,R=>R>7e3);for(const M of t.plants)T(M.p,"plant",M.name+y(M),60,R=>R>200);for(const M of t.boosters||[])T(M.p,"tank",M.name+(M.off?" (가동중지)":""),9,R=>R<4500);for(const M of t.tanks)T(M.p,"tank",`${M.name}${M.vol?` ${Ye(M.vol)} m³`:""}${M.off?` (${M.off})`:""}`,30,R=>R<13e3);t.blocks.forEach((M,R)=>{M.c=j(M.ring),T(M.c,"block",M.id,45,v=>v<9e3&&v>250);for(const v of M.sensors)T(v.p,"sen",v.id,6,F=>h===R&&F<4e3,()=>{var z;const F=((z=r.scen)==null?void 0:z.i)===R?r.scen.k:"base";return`${v.t==="flow"?"유량계":"압력계"} ${v.id.split("-")[1]}|${Ye(Mt(v[F]),1)} ${v.t==="flow"?"m³/h":"m"}`});T(M.leak.p,"leak","가상 누수 지점",22,()=>{var v;return((v=r.scen)==null?void 0:v.i)===R&&r.scen.k==="leak"},()=>`가상 누수 지점|${Ye(Mt(M.leak.q),1)} m³/h`)});for(const M of t.areas)T(j(M.ring[0]),"block",`${p(M)} 생활권 (${Bt.tag})`,150,R=>R>=9e3&&R<22e3);const ue=tt("#views"),oe=()=>ue.querySelectorAll("button").forEach(M=>M.setAttribute("aria-pressed",M.dataset.b!==void 0&&+M.dataset.b===h));ue.innerHTML=`<select id="city" aria-label="도시 고르기">${Object.keys(kn).map(M=>`<option value="${M}" ${M===Si?"selected":""}>${kn[M].name}</option>`).join("")}</select><div class="g"><button data-v="map">지도처럼 보기</button><button data-v="cross">교차로 보기</button><button data-v="all">${Bt.name} 전체</button></div>`+t.areas.map((M,R)=>`<div class="g"><button data-v="${R}">${M.gu} 생활권</button>${t.blocks.map((v,F)=>v.area===M.id?`<button class="bk" data-b="${F}" aria-label="소블록 ${v.id}">${v.id}</button>`:"").join("")}</div>`).join("");const _e=()=>{const M=n.view(),R=n.grp.str.userData.cross(M.x,M.y);return R?(r.cut&&tt("#cut").click(),n.go(R.x,R.y,44,1.36,R.az),R.name):null},Me=()=>{if(b.contains("clean"))return;b.remove("tight","stack");const M=()=>tt("#top").offsetWidth+ue.scrollWidth+44>innerWidth;M()&&(b.add("tight"),M()&&b.add("stack"))};{let M="";try{M=sessionStorage.getItem("ui"),sessionStorage.removeItem("ui")}catch{}M&&b.remove("clean"),E()}e.fixture&&(tt("#va").textContent="시험용 가짜 자료입니다"),Me(),addEventListener("resize",Me),(k=document.fonts)==null||k.addEventListener("loadingdone",Me),tt("#city").onchange=M=>Co(M.target.value,!0),ue.onclick=M=>{const R=M.target.closest("button");if(R){if(R.dataset.b!==void 0){const v=+R.dataset.b;n.scenario(0,null),ut(v);const F=t.blocks[v].c;n.go(F[0],F[1],1050,.8,.35)}else if(R.dataset.v==="map"){N.click();return}else if(R.dataset.v==="cross")fe.clear(),_e();else if(fe.clear(),R.dataset.v==="all")n.go(...Yu(e.base),.86,.32);else{const v=t.areas[+R.dataset.v].id,F=t.blocks.filter(W=>W.area===v),z=F.reduce((W,Q)=>[W[0]+Q.c[0]/F.length,W[1]+Q.c[1]/F.length],[0,0]);n.go(z[0],z[1],2600,.82,.35)}oe()}};const ie=()=>le(`<h2>출처와 정확도</h2><p><span class="tag">실제 자료</span></p>${ge([["건물",`${Ye(o.total)}동`],["자료에 적힌 높이",`${Ye(o.measured)}동`],["층수로 환산",`${Ye(o.floors)}동`],["높이 정보 없음",`${Ye(o.default)}동`],["도로 면적",Ye(e.surface.roads.area_km2,1)+" km²"],o.juso?["도로명주소 건물로 채움",`${Ye(o.juso)}동`]:0,["지형 격자","25 m"],["시 면적",Ye(e.base.area_km2,1)+" km²"]])}<p class="note">국토교통부 GIS건물통합정보(${$t(o.date)}), 행정안전부 실폭도로·도로구간${o.juso?"·도로명주소 건물":""}, 국토지리정보원 등고선${e.surface.water.area_km2?"·실폭하천":""}. 모두 브이월드에서 받았습니다. 나무, 지붕 색, 건물 외벽 무늬는 연출입니다. 숲은 건물과 도로에서 떨어진 비탈을, 운동장은 학교 건물 사이의 빈 땅을 추정해 칠했습니다. ${o.juso?"건물통합정보에 없는 건물은 도로명주소 건물로 채웠고, 높이는 층수로 환산했습니다. ":""}${o.hand?`두 자료에 모두 없는 건물 ${o.hand}동은 브이월드 위성지도에서 재어 넣었습니다(추정). `:""}${o.demolished?`재개발로 헐린 것으로 보이는 옛 건물 ${Ye(o.demolished)}동은 뺐습니다. `:""}${o.floor_est?`층수가 없거나 잘못 적힌 건물 ${Ye(o.floor_est)}동은 층수를 추정했습니다. `:""}그 밖에 자료에 없는 건물은 빠져 있을 수 있습니다. 도로의 위치, 폭, 이름은 실제 자료이고, 차로 수, 차선, 횡단보도, 신호등, 표지판, 가로등, 제한속도의 자리와 값은 도로 폭과 교차로 모양에서 추정했습니다.${e.surface.water.area_km2?"":" 강과 하천은 자료를 아직 받지 못해 빠져 있습니다."}${e.surface.water.sea_km2?" 바다는 행정구역 밖의 해안을 대강 그려 해수면 높이로 평평하게 둔 것입니다.":""}${e.base.outside_estimated?" 시 경계 밖의 땅 높이는 등고선이 없어 추정한 값입니다.":""}</p><p><span class="tag o">${x?"공식 자료에서 옮김":"공식 도면에서 옮김"}</span></p><p class="note">${t.notes?$t(t.notes.tanks+" "+(t.tanks_note||"")+" "+t.notes.mains):x?"정수장과 배수지의 이름, 용량, 주소는 상수도사업본부 공개 자료입니다. 위치는 주소로 찾은 뒤 공식 수위와 땅 높이가 맞는 곳으로 맞춘 추정값이라 실제와 차이가 있을 수 있습니다. "+$t(t.tanks_note||"")+" 대전시 통계는 별도의 송수관이 없다고 적고 있어, 정수장에서 배수지까지 가는 길은 가상 공급관으로 그렸습니다.":"정수장, 배수지, 송수관 노선은 상수도사업본부 급수구역도의 그림에서 읽었습니다."}${t.georef.err_m!=null?` 경계선을 맞춘 오차는 중앙값 ${Ye(t.georef.err_m)} m입니다.`:""} 측량 좌표가 아닙니다.</p><p><span class="tag v">가상 모의</span></p>${ge([["배수관 총연장",Ye(t.stats.km)+" km"],t.official.pipe_dist_m?["공식 배수관 통계",Ye(t.official.pipe_dist_m/1e3)+" km"]:0,["하루 수요",Ye(t.stats.demand_day)+" m³"],["유량 수지 오차",t.stats.mass_err_m3h.toExponential(0)+" m³/h"]])}<p class="note">배수관은 도로를 따라 만들었고 관경, 유량, 수압은 수리계산 결과입니다. ${t.notes?$t(t.notes.sim):`하루 수요는 공식 급수인구와 1인당 급수량(${t.official.year||2025}년)을 곱했습니다.`} ${t.stats.devices?"산과 언덕이 있어 수압이 15 m보다 낮은 곳에는 가상 가압장, 65 m보다 높은 곳에는 가상 감압밸브를 두었습니다. ":""}${t.boosters&&!t.notes?`물 사용량은 동별 급수인구와 구별 사용량에, 관경은 구별 관경 연장에 맞췄습니다(2025년 말 대전시 통계). 가압장 ${t.boosters.length}곳은 통계의 주소로 놓았고, 그중 ${t.boosters.filter(M=>M.loc==="dong").length}곳은 번지가 없거나 찾지 못해 동 안의 대략 자리입니다. `:""}소블록 6개의 경계와 계측기 위치는 임의로 정했습니다. 물이 움직이는 속도는 보기 쉽게 과장했습니다.</p>`);tt("#play").onclick=()=>{r.play=!r.play,tt("#play").setAttribute("aria-pressed",r.play),tt("#play").setAttribute("aria-label",r.play?"멈춤":"재생")};{const M=t.pattern,R=Math.max(...M)*1.08,v=[...M,M[0]].map((F,z)=>`${z*10},${(30-F/R*30).toFixed(1)}`).join(" ");tt("#curve").innerHTML=`<polygon points="0,30 ${v} 240,30"/><polyline points="${v}" vector-effect="non-scaling-stroke"/>`}return tt("#hour").oninput=M=>{r.h=+M.target.value%24,fe.time(),r.sunLink&&n.light()},fe.time(),fe.cross=_e,fe.block=ut,fe.place=ne,fe.visit=ae,fe.load=V,fe.panel=le,fe.menu=S,fe.clean=L,fe}const Lv={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12},iu="열두|열한|열|다섯|여섯|일곱|여덟|아홉|한|두|세|네|\\d{1,2}",su=n=>Lv[n]??+n,Rv={1:1,2:2,3:3,일:1,이:2,삼:3,원:1,투:2,쓰리:3,둘:2,셋:3,하나:1},Cv=/켜|보여|보이게|표시|나타|띄워|틀어/,Oa=/꺼|끄|숨겨|숨기|없애|안보이|지워|가려|빼/,Pv=/찾아|찾기|찾고|검색|어디/,ih=[["수압",1],["압력",1],["유속",2],["속도",2],["관경",3],["굵기",3],["급수구역",4],["유량",0]],zo=[["trans",/송수관|공급관/,"송수관"],["distr",/배수관/,"배수관"],["bld",/건물|빌딩/,"건물"],["str",/차선|신호등|표지판|가로등|횡단보도/,"차선과 신호등"],["roads",/도로/,"도로"],["sat",/위성|항공사진/,"위성사진"],["tree",/나무|숲/,"나무"],["bd",/경계|테두리/,"경계"],["lab",/이름표|라벨|이름|글자/,"이름표"],["sun",/햇빛|햇볕|태양/,"시각에 맞춘 햇빛"],["q",/그늘|그림자/,"고품질 그늘"]],Dv=(n,e)=>{const t=e.replace(/\s/g,""),i=t.replace(/\d?배수지$/,""),s=t.match(/^제?(\d)배수지$/);return s?new RegExp(`(^|[^\\d가-힣]|제|세종)(${s[1]}|${"영일이삼사오육칠팔구"[s[1]]})배수지`).test(n):n.includes(t)||n.includes(i+"배수지")};function Ba(n,e){var w;let t=n.toLowerCase().replace(/[.,!?~·"'%]/g,f=>f==="%"?"퍼센트":"").replace(/\s+/g,""),i=[],s;const r=f=>f.test(t),a=r(/많이|크게돌|확|훨씬|더욱/)?2.2:r(/조금|살짝|약간/)?.4:1;if(r(/마이크(를)?(꺼|끄|종료)|그만들어|음성(을)?(꺼|끄|종료)|음성인식(을)?(꺼|끄)/))return[{k:"mic"}];if(r(/도움말|명령어|사용법|뭐라고말|할수있는말/))return[{k:"help"}];if(r(/화면만|지도만/))return[{k:"clean",on:!r(/해제|취소|그만/)}];if(r(/메뉴|패널/))return[{k:"menu",on:!r(/접|닫|꺼|끄|숨|없애|치워/)}];if(r(Pv)){const f=n.replace(/[.,!?]/g,"").replace(/\s*(을|를|이|가|은|는)?\s*(좀\s*)?(찾아|찾기|찾고|검색|어디).*$/,"").replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,"").trim();if(f)return[{k:"find",q:f}]}const o=r(/이동|가자|가줘|가봐|가보|로가|데려|보여|비춰|날아|선택|열어/);let l=!1;const c=e.areas.findIndex(f=>t.includes(f.gu)),u=c<0?null:e.areas[c].id,d=e.areas.findIndex(f=>t.includes(f.dong.replace(/[동읍면]$/,""))),h=t.replace(e.gu,"");for(const f of e.others)if(h.includes(f.name)&&o)return i.push({k:"city",id:f.id}),i;s=t.match(/(에이|a|비|b|삐|v)(?:소?블[록럭])?-?(1|2|3|일|이|삼|원|투|쓰리|둘|셋|하나)(?!\d|0|시|분|퍼)/);let x=-1;if(s&&!(/^(비|삐)$/.test(s[1])&&/^(일|이)$/.test(s[2])&&!r(/블[록럭]|누수|반전|정상|이동|보여|가/))&&(x=e.blocks.indexOf((/에이|a/.test(s[1])?"A":"B")+Rv[s[2]])),x<0&&(s=t.match(/(?:([1-6])번?째?|(첫|두|세|네|다섯|여섯)번째?)소?블[록럭]|소?블[록럭]([1-6])번?/))){let f=+(s[1]||s[3]||0)||{첫:1,두:2,세:3,네:4,다섯:5,여섯:6}[s[2]];x=u?e.blocks.indexOf(u+f):f-1}if(x>=0&&x<e.blocks.length&&(i.push({k:"block",i:x}),l=!0),!l){for(const[f,S]of e.tanks.entries())if(Dv(t,S)){i.push({k:"tank",i:f}),l=!0;break}}if(!l){for(const[f,S]of e.plants.entries())if(t.includes(S)||t.includes(S.replace(/(아리수)?정수(장|센터)$/,"")+"정수")||t.includes(S.replace(/정수(장|센터)$/,"")+"정수")){i.push({k:"plant",i:f}),l=!0;break}}if(!l){for(const[f,S]of(e.boosters||[]).entries())if(t.includes(S.replace(/\s/g,""))){i.push({k:"boost",i:f}),l=!0;break}}!l&&r(/교차로|사거리|네거리|거리(보기|모습|풍경)|신호등(보러|으로|쪽)/)&&(o||r(/보기|모습|풍경/))&&(i.push({k:"cross"}),l=!0),!l&&((w=e.peak)!=null&&w.re.test(t))&&(i.push({k:"mt"}),l=!0),!l&&(r(/전체|전부다|처음(으로|화면)|초기화면|도시전체/)||new RegExp(e.city+"(광역시|특별자치시|특별시|시)?(으로|로|를|을)?(보여|이동|가)").test(t))&&!zo.some(f=>r(f[1]))&&(i.push({k:"all"}),l=!0);const p=r(/누수|물새|새는/)&&!r(/누수(를)?(꺼|끄|멈|중지|해제)/)?"leak":r(/유향|반전|역류|거꾸로흐/)?"rev":r(/정상(상태|으로|보기|운영|$|보여|재생)|누수(를)?(꺼|끄|멈|중지|해제)/)&&!r(/산정상/)?"base":null;p&&(!l&&u&&(i.push({k:"block",i:e.blocks.indexOf(u+"1")}),l=!0),i.push({k:"scen",s:p})),!l&&(r(/생활권/)&&(c>=0||d>=0)||d>=0&&o)&&(i.push({k:"area",i:c>=0?c:d}),l=!0),!l&&(s=t.match(e.gu))&&t.replace(e.gu,"").replace(new RegExp("^"+e.city+"(특별자치시|특별시|광역시|시)?"),"").replace(/로|으로|를|을|좀|이동|가자|가줘|가|보여|줘|해|주세요|봐|비춰/g,"").length<2&&(i.push({k:"gu",g:s[0]}),l=!0);let y=!1;if(s=t.match(new RegExp(`(${iu})시간(뒤|후|앞|이후|전|이전)`)))i.push({k:"dt",v:su(s[1])*(/전/.test(s[2])?-1:1)}),y=!0;else if(s=t.match(new RegExp(`(오전|오후|새벽|아침|저녁|밤|낮)?(${iu})시(?!간)(?:(\\d{1,2})분|(반))?`))){let f=su(s[2]);/오후|저녁|낮/.test(s[1]||"")&&f<12&&!(s[1]==="낮"&&f>6)&&(f+=12),s[1]==="밤"&&(f=f===12?0:f>=6&&f<12?f+12:f),/오전|새벽/.test(s[1]||"")&&f===12&&(f=0),f<=24&&(i.push({k:"time",h:f%24+(s[3]?+s[3]/60:s[4]?.5:0)}),y=!0)}else r(/정오/)?(i.push({k:"time",h:12}),y=!0):r(/자정/)?(i.push({k:"time",h:0}),y=!0):r(/야경|밤(으로|에|풍경|모습|보여|이)|한밤/)?(i.push({k:"time",h:21,sun:!0}),y=!0):r(/노을|해질|석양/)?(i.push({k:"time",h:17.6,sun:!0}),y=!0):r(/낮(으로|에|풍경|모습|보여)|대낮/)&&(i.push({k:"time",h:13,sun:!0}),y=!0);r(/덮어|덮기|메워|땅(을)?닫/)?i.push({k:"cut",on:!1}):r(/땅.{0,3}(파|열)|파서|굴착|땅속|지하(를)?(보|열)|단면/)&&i.push({k:"cut",on:!0});const g=(s=t.match(/(\d{1,3})(퍼센트|프로)/))?Math.min(+s[1],100)/100:r(/절반|반만|중간/)?.5:r(/최대|완전히|끝까지/)?1:r(/최소/)?0:null,m=r(/비침|투시|비치게|비쳐/)?"xr":r(/흐리|투명|흐림|희미|선명|또렷/)?"gh":null;if(m){const f=r(/선명|또렷/),S=r(/내려|낮춰|줄여|덜|약하게/)||r(Oa),L=r(/올려|높여|늘려|더|강하게/);i.push({k:"slide",id:m,...g!==null?{v:f?1-g:g}:f?{v:0}:r(Oa)?{v:0}:S?{d:-.25}:L?{d:.25}:{v:m==="xr"?1:.7}})}if(!m){for(const[f,S]of ih)if(t.includes(f)&&!(f==="속도"&&/돌|재생/.test(t))){i.push({k:"mode",i:S});break}}if(!m)for(const[f,S,L]of zo){const E=t.match(S);if(!E||f==="trans"&&r(/송수관색/))continue;const B=t.slice(E.index),U=B.search(Cv),I=B.search(Oa);U<0&&I<0||f==="bld"&&l&&I<0||i.push({k:"tog",id:f,n:L,on:I<0||U>=0&&U<I})}r(/출처|정확도/)&&i.push({k:"src"}),r(/닫아|닫기|창(을)?(꺼|끄|없)|정보(를|창)?(꺼|끄|닫|없)|선택(을)?해제|취소/)&&!i.length&&i.push({k:"close"});const _=r(/왼쪽|좌측|좌로|왼편/),P=r(/오른쪽|우측|우로|오른편/),b=r(/돌려|돌아|회전|돌리|빙글|한바퀴/),D=!l&&!m;if(r(/멈춰|멈추|정지|스톱|그만|일시중지/)&&!p?i.push({k:"stop"}):b&&!p?r(/계속|빙글|한바퀴|자동/)||!_&&!P?i.push({k:"spin",v:_?1:-1}):i.push({k:"cam",az:(_?1:-1)*.7*a}):r(/재생|시간(을)?(흐르|돌|움직)|물(을)?(흘려|흐르게)|시작/)&&!p&&!y&&i.push({k:"play"}),r(/확대|가까이|줌인|당겨|다가|크게보/)?i.push({k:"cam",z:1/(1+.8*a)}):r(/축소|멀리|줌아웃|물러|작게보|뒤로빠/)&&i.push({k:"cam",z:1+.8*a}),r(/지도처럼|지도로보|지도보기/)?i.push({k:"cam",pol:.03,face:0}):r(/위에서|내려다|수직|평면/)?i.push({k:"cam",pol:.03}):r(/옆에서|눕혀|낮게|비스듬|지평|땅높이/)&&i.push({k:"cam",pol:r(/비스듬/)?.85:1.32}),(s=t.match(/(북|동|남|서)쪽(을|으로)?(봐|바라|보기|보여|향)/))?i.push({k:"cam",face:{북:0,동:-Math.PI/2,남:Math.PI,서:Math.PI/2}[s[1]]}):D&&(s=t.match(/(북|동|남|서)쪽/))&&i.push({k:"cam",wx:{동:.5,서:-.5}[s[1]]*a||0,wy:{북:.5,남:-.5}[s[1]]*a||0}),D&&!b){const f=r(/위로|위쪽|앞으로|앞쪽|전진/)&&!y?1:r(/아래로|아래쪽|뒤로|뒤쪽|후진/)&&!r(/뒤로빠/)?-1:0;(_||P||f)&&!m&&i.push({k:"cam",r:(P?1:_?-1:0)*.45*a,f:f*.45*a})}if(!i.length&&o){const f=n.replace(/[.,!?]/g,"").replace(/\s*(으로|로|에|을|를)?\s*(좀\s*)?(이동|가자|가\s?줘|가\s?봐|가\s?보|데려|보여|비춰|날아|선택|열어|가$).*$/,"").trim();f.length>1&&i.push({k:"find",q:f})}return i}const Nv="이동|가자|(?<!로\\s?[\\d일이삼사오육칠])(?:가\\s?줘|가\\s?주세요|가\\s?봐|가\\s?보)|갈래|가고\\s?싶|데려|데리고|안내|보여|비춰|날아|선택|열어|찾아|찾기|찾고|검색|어디|가$";function Uv(n){const e=n.replace(/[.,!?~"']/g," ").replace(/\s+/g," ").trim(),t=e.match(new RegExp(`^(.+?)\\s*(?:좀|한번|빨리)?\\s*(${Nv})(.*)$`)),i=a=>a.replace(/^(저기|여기|음|어|그럼|이제|자)\s+/,"").replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,"").trim();if(!t)return{q:[i(e)],verb:!1,rest:""};const s=i(t[1].replace(/\s*(좀|한번|빨리)$/,"")),r=s.replace(/\s*(쪽)?(으로|로|에|을|를|은|는|이|가)$/,"").trim();return{q:r&&r!==s?[r,s]:[s],verb:!0,rest:t[3]}}const Iv=new RegExp([...ih.map(n=>n[0]),...zo.map(n=>n[1].source),"수도관|색|전체|화면|도시|시간|낮|밤|야경|지도|지하|땅속?|상황|상태|정상|누수|유향|반전|왼쪽|오른쪽|위쪽?|아래쪽?|앞|뒤|[동서남북]쪽|조금|더|많이|다시|교차로|사거리|도움말|명령어|출처"].join("|"),"g"),Xi=n=>{const e=n.charCodeAt(n.length-1)-44032;return n+(/[136]$/.test(n)&&!/3$/.test(n)?/6$/.test(n)?"으로":"로":/3$/.test(n)||e>=0&&e<11172&&e%28&&e%28!==8?"으로":"로")},Fv=[["장소",""],["건물",""],["화면",'"확대", "조금 멀리", "왼쪽으로 이동", "오른쪽으로 돌려", "위에서 보기", "지도처럼 보기", "교차로 보기", "북쪽 봐", "계속 돌려", "멈춰"'],["소블록",'"B2 누수 보여줘", "유향 반전", "정상으로"'],["색",'"수압 보여줘", "유량", "유속", "관경", "급수구역"'],["표시",'"건물 꺼", "이름표 켜", "도로 숨겨", "신호등 꺼", "송수관 꺼", "배수관 켜", "경계 꺼", "그늘 꺼"'],["땅속",'"땅 파서 보기", "다시 덮어", "비침 50%", "도시 더 흐리게"'],["시간",'"오후 3시", "두 시간 뒤", "재생", "멈춰", "야경 보여줘"'],["메뉴",'"메뉴 열어", "메뉴 접어", "화면만 보기"'],["기타",'"출처 보여줘", "닫아", "도움말", "마이크 꺼"']];function Ov(n,e){const{N:t,M:i,st:s}=n,r=C=>document.querySelector(C),a=r("#mic"),o=r("#say"),l={blocks:t.blocks.map(C=>C.id),tanks:t.tanks.map(C=>C.name),plants:t.plants.map(C=>C.name),boosters:(t.boosters||[]).map(C=>C.name),areas:t.areas,city:Bt.name,others:Object.keys(kn).filter(C=>C!==Si).map(C=>({id:C,name:kn[C].name})),peak:Bt.peak,gu:new RegExp(Object.keys(i.base.gu).sort((C,O)=>O.length-C.length).flatMap(C=>/[읍면]$/.test(C)?[C,C.slice(0,-1)+"(?=으?로|을|를|보여|이동|가자|가줘|$)"]:[C]).join("|"))};let c;const u=(C,O,V)=>{if(o.replaceChildren(),C){const Y=document.createElement("b");Y.textContent=C,o.append(Y)}if(O){const Y=document.createElement("span");Y.textContent=O,o.append(Y)}o.hidden=!1,clearTimeout(c),V||(c=setTimeout(()=>{L?u("",'듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',!0):o.hidden=!0},5e3))},d=(C,O)=>{C.type==="checkbox"?C.checked=O:C.value=O,C.dispatchEvent(new Event("input",{bubbles:!0}))},h=C=>r(C).click(),x=C=>{const O=C.map(Y=>Y[0]),V=C.map(Y=>Y[1]);return[(Math.min(...O)+Math.max(...O))/2,(Math.min(...V)+Math.max(...V))/2]},p=()=>r("#clock").textContent,y=()=>{const C=r("#views [data-b][aria-pressed=true]");return C?+C.dataset.b:-1},g=()=>{s.cut&&h("#cut")},m=C=>{g();const O=n.view(),V=O.d,Y=Math.sin(O.az),ne=Math.cos(O.az);if(C.z&&(O.d*=C.z),C.az&&(O.az+=C.az),C.pol&&(O.pol=C.pol),C.face!==void 0){const ae=C.face-O.az;O.az+=Math.atan2(Math.sin(ae),Math.cos(ae))}return O.x+=((C.r||0)*ne-(C.f||0)*Y+(C.wx||0))*V,O.y+=((C.r||0)*Y+(C.f||0)*ne+(C.wy||0))*V,n.glide(O),C.z?C.z<1?"확대했습니다":"축소했습니다":C.az?"화면을 돌렸습니다":C.pol?"보는 각도를 바꿨습니다":C.face!==void 0?"보는 방향을 바꿨습니다":"화면을 옮겼습니다"};let _=null;const P=(C,O)=>{if(C.kind==="dong")return`${C.gu} ${Xi(C.do)} 이동했습니다`.trim();const[V]=C.groups[O],Y=V.a,ne=C.same||C.groups.length,ae=V.no?Y[2]+"번지":Y[2].trim(),me=Y[0]?`${(Y[0]+" "+(C.kind==="name"?Y[1]:"")).trim()} (${ae})`:ae;return(C.other&&!O?`${C.want}번지에는 건물 자료가 없어 가까운 `:"")+me+(Y[0]?" 건물로":"로")+" 이동했습니다"+(ne>1&&C.kind==="name"?`. 비슷한 곳이 ${ne-1}곳 더 있습니다. "다음"이라고 하면 보여 드립니다`:"")},b=/^(block|tank|plant|boost|area|all|gu|cross|mt|city|scen)$/,D=async C=>{const O=C.replace(/[\s.,!?]/g,"");if(/^(그?다음|다른)(곳|데|거|건물|장소)?(을|를|으로|로)?(보여줘|보여주세요|이동|이동해줘|가줘|가자)?$/.test(O))return{cs:[{k:"next"}],s:9};const V=Ba(C,l),Y=V.filter(Fe=>Fe.k!=="find"),ne=Uv(C);if(Y.some(Fe=>/^(mic|help|menu|clean)$/.test(Fe.k)))return{cs:V,s:9};const ae=Y.find(Fe=>Fe.k==="city");if(ae&&new RegExp("^"+kn[ae.id].name+"(특별자치시|특별시|광역시|시)?(화면|지도|전체|도시)?$").test(ne.q[0].replace(/\s+/g,"")))return{cs:[ae],s:9};const me=ne.q[0].replace(/\s+/g,""),J=!me.replace(l.gu,"").replace(new RegExp("^"+Bt.name+"(특별자치시|특별시|광역시|시)?"),""),de=J?"":me.replace(Iv,"").replace(l.gu,"").replace(Bt.name,"").replace(/시$/,"");if(Y.length&&(!ne.verb&&!/[동가리]\s*(산\s*)?[\d일이삼사오육칠팔구십백천]/.test(C)||!de||Y.some(Fe=>b.test(Fe.k))&&(/배수지|정수장|가압장|블[록럭]|생활권|누수|반전|교차로|사거리/.test(me)||t.areas.some(Fe=>Fe.dong===me))))return{cs:V,s:9};if(me.length<2)return{cs:Y,s:Y.length?9:0};let pe=null,be=ne.q[0];for(const Fe of ne.q){const ce=await e.place(Fe,ne.verb);ce&&(!pe||ce.score>pe.score)&&(pe=ce,be=Fe)}const le=(pe==null?void 0:pe.score)||0,ge=pe&&(pe.kind!=="name"||le>=5.5||le>=4&&pe.len>=4);return Y.length&&!ge?{cs:Y,s:9}:!ne.verb&&!(pe&&(pe.kind!=="name"||le>=5.5&&pe.len>=3||le>=4&&pe.len>=5))?{cs:[],s:0}:{cs:[{k:"find",q:be,r:pe},...ne.rest?Ba(ne.rest,l).filter(Fe=>Fe.k!=="find"):[]],s:le>=4||(pe==null?void 0:pe.kind)==="addr"&&le?9:.5+le}},w=async C=>{switch(C.k){case"block":return g(),h(`#views [data-b="${C.i}"]`),`소블록 ${Xi(l.blocks[C.i])} 이동했습니다`;case"area":return g(),h(`#views [data-v="${C.i}"]`),`${t.areas[C.i].gu} 생활권으로 이동했습니다`;case"all":return g(),h('#views [data-v="all"]'),`${Bt.name} 전체를 보여 드립니다`;case"gu":{g(),e.clear();const O=Object.keys(i.base.gu).find(ne=>ne.startsWith(C.g)),[V,Y]=x(i.base.gu[O][0]);return n.go(V,Y,9500,.8,.3),`${Xi(O)} 이동했습니다`}case"tank":case"plant":{g(),e.clear();const O=(C.k==="tank"?t.tanks:t.plants)[C.i];return n.go(O.p[0],O.p[1],C.k==="tank"?520:900,.9,.4),O.ext?`${O.name} 물이 들어오는 자리로 이동했습니다. 정수장은 시 밖에 있습니다`:`${Xi(O.name)} 이동했습니다`}case"boost":{g(),e.clear();const O=t.boosters[C.i];return n.go(O.p[0],O.p[1],260,.95,.4),`${Xi(O.name)} 이동했습니다`}case"cross":{const O=e.cross();return O?`가까운 교차로로 이동했습니다. ${O}`:"신호 교차로를 찾지 못했습니다"}case"mt":return g(),e.clear(),n.go(...Bt.peak.at),`${Xi(Bt.peak.name)} 이동했습니다`;case"city":return setTimeout(()=>Co(C.id,!document.body.classList.contains("clean")),700),`${kn[C.id].name} 화면을 엽니다`;case"find":{g();const O=C.r;return!O||!O.score?(O==null?void 0:O.kind)==="addr"?`${O.want}번지에는 건물 자료가 없습니다`:`"${C.q}" 이름의 건물이나 주소를 찾지 못했습니다`:(_={r:O,i:0},e.visit(O),P(O,0))}case"next":return!_||_.r.groups.length<2?"이어서 보여 드릴 다른 곳이 없습니다":(g(),_.i=(_.i+1)%_.r.groups.length,e.visit(_.r,_.i),P(_.r,_.i));case"scen":{let O=y(),V="";return O<0&&(O=0,w({k:"block",i:O}),V=`소블록 ${l.blocks[0]}에서 `),n.scenario(O,C.s),e.block(O),V+{leak:"누수 상황을 보여 드립니다",rev:"유향 반전 상황을 보여 드립니다",base:"정상 상태로 돌렸습니다"}[C.s]}case"mode":return h(`#mode [data-m="${C.i}"]`),`수도관을 ${["유량","수압","유속","관경","급수구역"][C.i]} 색으로 보여 드립니다`;case"tog":return d(r(`#left [data-k="${C.id}"]`),C.on),`${C.id==="trans"&&t.mains_virtual?"배수지 공급관":C.n} ${C.on?"켬":"끔"}`;case"slide":{const O=r("#"+C.id),V=Math.max(0,Math.min(1,C.v??+O.value+C.d));return d(O,V),`${C.id==="xr"?"수도관 비침":"도시 흐리게"} ${Math.round(V*100)}%`}case"cut":return s.cut!==C.on&&h("#cut"),C.on?"화면 가운데 땅을 팠습니다":"땅을 다시 덮었습니다";case"time":case"dt":{C.sun&&d(r('#left [data-k="sun"]'),!0);const O=((C.k==="dt"?s.h+C.v:C.h)%24+24)%24;return d(r("#hour"),O),`시각을 ${p()}로 맞췄습니다`}case"play":return s.play||h("#play"),"시간을 재생합니다";case"stop":return s.play&&h("#play"),n.halt(),"멈췄습니다";case"spin":return g(),n.halt(),s.spin=C.v,'화면을 계속 돌립니다. "멈춰"라고 하면 섭니다';case"src":return h("#src"),"출처를 보여 드립니다";case"menu":return e.menu(C.on),C.on?"메뉴를 열었습니다":"메뉴를 접었습니다";case"clean":return e.clean(C.on),C.on?'화면만 보여 드립니다. "메뉴 열어"라고 하면 다시 나옵니다':"메뉴를 다시 보여 드립니다";case"close":return e.clear(),"닫았습니다";case"help":return e.panel(`<h2>음성 명령</h2><dl class="vh">${Fv.map(([O,V])=>[O,O==="장소"?`"B2 보여줘", "${t.areas[0].gu} 생활권으로 가", "${t.tanks[0].name}로 이동", "${Bt.name} 전체", "${l.others[0].name} 보여줘"`:O==="건물"?Bt.say:V]).map(([O,V])=>`<dt>${O}</dt><dd>${V}</dd>`).join("")}</dl><p class="note">비슷하게 말해도 알아듣습니다. "B2 누수 보여 주고 확대해 줘"처럼 이어서 말해도 됩니다. 키보드 M으로도 마이크를 켜고 끕니다.</p><p class="note">말소리는 브라우저의 음성 인식 기능이 글자로 바꿉니다. 크롬과 엣지는 이때 소리를 자기 회사 서버로 보냅니다. 이 사이트는 소리를 저장하지 않습니다.</p>`),"할 수 있는 말을 보여 드립니다";case"mic":return G(),"마이크를 껐습니다";default:return m(C)}},f=async(C,O)=>{let V=C[0].trim(),Y=[],ne=0;for(const me of C){const J=await D(me.trim());if(J.s>ne&&(ne=J.s,V=me.trim(),Y=J.cs),ne>=9)break}if(!Y.length)return u(V,'알아듣지 못한 명령입니다. "도움말"이라고 말해 보세요.'),[];const ae=[];for(const me of Y)ae.push(await w(me));return u(V,ae.join(", ")),Y},S=window.SpeechRecognition||window.webkitSpeechRecognition;let L=!1,E=null,B=0,U=Promise.resolve();const I=()=>{a.setAttribute("aria-pressed",L),a.setAttribute("aria-label",L?"마이크 끄기":"마이크 켜기"),a.title=L?"마이크 끄기 (M)":"음성으로 조작하기 (M)"},G=()=>{L=!1,I();try{E==null||E.stop()}catch{}E=null,o.hidden=!0},H=()=>{if(!S){u("","이 브라우저는 음성 인식을 지원하지 않습니다. 크롬이나 엣지에서 열어 주세요.");return}L=!0,B=0,I(),K(),e.load().catch(()=>{}),u("",'듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',!0)},K=()=>{const C=E=new S;C.lang="ko-KR",C.continuous=!0,C.interimResults=!0,C.maxAlternatives=4;const O=new Set;C.onresult=V=>{if(E===C){B=0;for(let Y=V.resultIndex;Y<V.results.length;Y++){const ne=V.results[Y];if(!ne.isFinal){u(ne[0].transcript.trim(),"",!0);continue}if(O.has(Y))continue;O.add(Y);const ae=Array.from(ne,me=>me.transcript).filter(me=>me.trim());ae.length&&(U=U.then(()=>f(ae)).catch(me=>{console.error(me),u(ae[0],"명령을 실행하지 못했습니다.")}))}}},C.onerror=V=>{if(E!==C)return;const Y={"not-allowed":"마이크 사용이 막혀 있습니다. 주소창 왼쪽의 사이트 설정에서 마이크를 허용해 주세요.","service-not-allowed":"브라우저가 음성 인식을 막았습니다. 크롬이나 엣지에서 열어 주세요.","audio-capture":"마이크를 찾지 못했습니다. 마이크 연결을 확인해 주세요.","language-not-supported":"이 브라우저는 한국어 음성 인식을 지원하지 않습니다."}[V.error];Y?(G(),u("",Y)):V.error==="network"&&++B>2&&(G(),u("","음성 인식 서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요."))},C.onend=()=>{L&&E===C&&setTimeout(()=>L&&E===C&&K(),250+B*600)};try{C.start()}catch(V){console.error(V),G(),u("","마이크를 켜지 못했습니다. 다시 눌러 주세요.")}};return a.onclick=()=>L?G():H(),addEventListener("keydown",C=>{C.key.toLowerCase()==="m"&&!C.ctrlKey&&!C.metaKey&&!C.altKey&&!C.repeat&&!/^(search|text)$/.test(C.target.type||"")&&a.click()}),document.addEventListener("visibilitychange",()=>{document.hidden&&L&&G()}),I(),{command:C=>f([C]),parse:C=>Ba(C,l)}}const Wn=n=>document.querySelector(n),qi=(n,e)=>(Wn("#load u").style.width=n+"%",Wn("#load span").textContent=e,new Promise(t=>setTimeout(t,20)));document.title=Bt.name+" 상수도 3D 물흐름";Wn("#top h1").textContent=document.title;Wn("#load b").textContent=Bt.name+" 지도를 불러오는 중";async function Bv(){await qi(4,"자료 목록");const n=await(await fetch(hn+"meta.json")).json(),e=n.net,[t,i,s,r,a,o,l,c,u]=await Promise.all([Fn(hn+"terrain.bgz"),Fn(hn+"buildings.bgz"),Fn(hn+"roads.bgz"),Fn(hn+"water.bgz"),Fn(hn+"network.bgz"),Zu(hn+"scenario.bgz"),Fn(hn+"lanes.bgz"),Fn(hn+"cover.bgz"),n.lanes.junc?Fn(hn+"junc.bgz"):null]);await qi(35,"지형");const d=gx(n.base,t),h=xx(a,e.n,e.nc),x=new Wg({canvas:Wn("#gl"),antialias:!1,powerPreference:"high-performance"});x.setPixelRatio(Math.min(devicePixelRatio,2)),x.shadowMap.enabled=!0,x.shadowMap.type=Ss,x.shadowMap.autoUpdate=!1,x.toneMapping=jr,x.toneMappingExposure=1;const p=new Ws,y=new Ws,g=new vn(42,1,2,9e4);p.fog=new sl(12175827,22e-6),await qi(45,`건물 ${n.buildings.stats.total.toLocaleString()}동`);const m=Yx(i,n.buildings.tiles,d);await qi(70,"도로와 하천");const _=Zx(c,n.cover,n.base),P=Wx(d,m.dens),b=Yc(s,n.surface.roads.tiles,Xx(),0),D=Yc(r,n.surface.water.tiles,qx(),0),w=Kx(d,_,e.tanks.map(k=>[...k.p,Math.sqrt((k.vol||2e4)/5/Math.PI)+5])),f=jx(d);f.visible=!1;const S=Mv(u?iv(Kc(l,n.lanes),u,n.lanes.junc):Kc(l,n.lanes),n.lanes,d);p.add(P,b,D,m.grp,w,f,S),await qi(82,`수도관 ${e.stats.km.toLocaleString()} km`);const L=ev(h,e.mains);y.add(L.dist,L.trans);const E=new nn,B=new sn({color:13621468,roughness:.55}),U=new sn({color:1929103,roughness:.08}),I=(k,M)=>new Z(k[0],M,-k[1]);p.add(E);for(const k of e.tanks){if(e.mains_virtual&&/정수장/.test(k.name))continue;const M=Math.sqrt((k.vol||2e4)/5/Math.PI),R=[...Array(12)].map((Q,se)=>d.at(k.p[0]+M*Math.cos(se*.5236),k.p[1]+M*Math.sin(se*.5236))),v=Math.max(k.z,...R),F=v-Math.min(k.z,...R)+5,z=new vt(new ni(M,M,F,48),B);z.position.copy(I(k.p,v+4.5-F/2)),z.castShadow=!0;const W=new vt(new ni(M*.94,M*.94,.3,48),U);W.position.copy(I(k.p,v+4.6)),E.add(z,W)}for(const k of e.plants){if(k.ext)continue;const M=Math.round(Math.sqrt((k.cap||9e4)/9e3));for(let R=0;R<M;R++)for(let v=0;v<3;v++){const F=k.p[0]+(R-M/2)*34,z=k.p[1]+(v-1)*34,W=new vt(new ni(14,14,4,40),B),Q=new vt(new ni(12.8,12.8,.3,40),U),se=d.at(F,z);W.position.set(F,se+1.4,-z),Q.position.set(F,se+3.35,-z),W.castShadow=!0,E.add(W,Q)}}const G=new sn({color:14275268,roughness:.8}),H=new sn({color:2781096,roughness:.6});for(const k of e.boosters||[]){const M=new vt(new li(7,3.4,5),G),R=new vt(new li(7.6,.35,5.6),H);M.position.copy(I(k.p,k.z+1.5)),R.position.copy(I(k.p,k.z+3.35)),M.castShadow=R.castShadow=!0,E.add(M,R)}const K=new nn;y.add(K);const C=(k,M,R,v)=>{const F=[],z=[],W=[];k.forEach(([xe,re],we)=>{const Le=d.at(xe,re);if(F.push(xe,Le,-re,xe,Le+M,-re),z.push(1,0),we<k.length-1){const he=we*2;W.push(he,he+1,he+2,he+1,he+3,he+2)}});const Q=new yt;return Q.setAttribute("position",new ot(F,3)),Q.setAttribute("a",new ot(z,1)),Q.setIndex(W),new vt(Q,new wt({transparent:!0,depthWrite:!1,side:zt,uniforms:{c:{value:new Ve(R)},o:{value:v}},vertexShader:"attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float o;varying float v;void main(){gl_FragColor=vec4(c,o*(v*v*.75+smoothstep(.93,1.,v)));}"}))},O=k=>{const M=[];for(let R=0;R<k.length-1;R++){const v=Math.max(1,Math.ceil(Math.hypot(k[R+1][0]-k[R][0],k[R+1][1]-k[R][1])/40));for(let F=0;F<v;F++)M.push([k[R][0]+(k[R+1][0]-k[R][0])*F/v,k[R][1]+(k[R+1][1]-k[R][1])*F/v])}return M.push(k[k.length-1]),M};for(const k of e.areas)for(const M of k.ring)K.add(C(O(M),70,16777215,.32));const V=[16757844,16743001,16767053,8315009,5035972,12033023];e.blocks.forEach((k,M)=>{const R=C(O(k.ring),34,V[M],.75);k.col="#"+new Ve(V[M]).getHexString(),K.add(R)});const Y=new nn;y.add(Y);const ne=new vt(new ul(.86,1,64).rotateX(-Math.PI/2),new rl({color:16730682,transparent:!0,side:zt,depthTest:!1})),ae=new Pf(new yt().setAttribute("position",new ot(new Float32Array(900),3)),new Tu({color:10217471,size:3,transparent:!0,opacity:.9,depthTest:!1}));Y.add(ne,ae),Y.visible=!1;const me=new vt(new hl(1,48,32),new wt({side:Jt,depthWrite:!1,fog:!1,uniforms:{sd:{value:new Z(0,1,0)},dy:{value:1},lw:{value:0},hz:{value:new Ve}},vertexShader:"varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position*50000.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 v;uniform vec3 sd,hz;uniform float dy,lw;float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.3);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(v);float y=max(d.y,0.);float s=max(dot(d,sd),0.);vec3 z=mix(vec3(.006,.012,.03),vec3(.12,.27,.56),dy);vec3 c=mix(hz,z,pow(smoothstep(0.,.75,y),.55));c+=vec3(1.,.45,.15)*lw*dy*pow(s,6.)*.6*(1.-y);c+=vec3(1.,.9,.75)*dy*(pow(s,350.)*2.+pow(s,24.)*.14);
if(d.y>.02){vec2 q=d.xz/(d.y+.12)*1.6;float f=.5*n(q)+.25*n(q*2.1)+.13*n(q*4.3)+.07*n(q*9.)+.05*n(q*19.);float k=smoothstep(.50,.74,f)*smoothstep(.02,.22,d.y);c=mix(c,mix(vec3(.02,.025,.04),mix(vec3(.80,.83,.87),vec3(1.,.7,.5),lw*.7),dy),k*.62);if(dy<.4)c+=(1.-k)*(1.-dy*2.5)*step(.9985,h(floor(d.xz/(d.y+.3)*420.)))*.5;}gl_FragColor=vec4(c,1.);}`}));me.frustumCulled=!1,me.renderOrder=-5,p.add(me);const J=new kf(16777215,3);J.castShadow=!0,J.shadow.mapSize.set(4096,4096),J.shadow.bias=-4e-4,J.shadow.normalBias=.6;const de=new Of(12572394,7037520,1);p.add(J,J.target,de);const pe=new Ps(x),be=new Ws;let le=null;const ge=new rx(g,x.domElement);ge.enableDamping=!0,ge.dampingFactor=.08,ge.maxPolarAngle=1.5,ge.minDistance=12,ge.maxDistance=52e3,ge.zoomToCursor=!0;const Fe=new hx(x,new Ot(4,4,{type:kt,depthTexture:new wi(4,4,jt)})),ce=new Hc(p,g),Re=new fx(g),Ce=new Hc(y,g);Ce.clear=!1,Ce.clearDepth=!0;const Ie=new ts(new Ae(4,4),.22,.45,1.05);Fe.addPass(ce),Fe.addPass(Re),Fe.addPass(Ce),Fe.addPass(Ie),Fe.addPass(new mx),Fe.addPass(new px);const Xe=()=>{const k=innerWidth,M=innerHeight;x.setSize(k,M),Fe.setPixelRatio(x.getPixelRatio()),Fe.setSize(k,M),g.aspect=k/M,g.updateProjectionMatrix(),ve.dirty=!0},ve={h:8,play:!1,mode:0,xray:1,cut:!1,cutR:20,cutC:null,sunLink:!1,ex:1,q:!0,scen:null,blk:-1,dirty:!0,trans:!0,distr:!0,minDn:0,ghost:.1},mt=()=>{const k=ve.sunLink?ve.h:14.2,M=(k-6)/12*Math.PI,R=Math.sin(M)*(ve.sunLink?58:46)*Math.PI/180,v=(k-12)/12*Math.PI*1.05,F=new Z(Math.sin(v)*-Math.cos(R)*-1*-1,Math.sin(R),Math.cos(v)*Math.cos(R)),z=Zi.smoothstep(Math.sin(R),-.06,.22),W=1-Zi.smoothstep(Math.sin(R),.05,.5);fn.night.value=1-z,J.userData.dir=z>.02?F:new Z(.4,.8,.3).normalize(),J.color.setRGB(1,1-.32*W,1-.6*W),J.intensity=.12+3.3*z,de.intensity=.08+.35*z,p.fog.color.setRGB(.012+.5*z+.1*W*z,.018+.58*z-.06*W*z,.032+.67*z-.22*W*z),p.fog.density=14e-6;const Q=me.material.uniforms;Q.sd.value.copy(F),Q.dy.value=z,Q.lw.value=W,Q.hz.value.copy(p.fog.color),be.add(me),le==null||le.dispose(),le=pe.fromScene(be,0,1,9e4),p.add(me),p.environment=le.texture,p.environmentIntensity=.25+.55*z,ve.dirty=!0},Je=(k,M,R,v,F)=>{const z=d.at(k,M);return{t:new Z(k,z,-M),c:new Z(k+Math.sin(F)*Math.sin(v)*R,z+Math.cos(v)*R,-M+Math.cos(F)*Math.sin(v)*R)}};let ke=null;const it=(k,M,R,v=.95,F=.35,z=1800)=>{const W=Je(k,M,R,v,F);if(ve.spin=0,!z){g.position.copy(W.c),ge.target.copy(W.t);return}ke={a:g.position.clone(),b:ge.target.clone(),c:W.c,t:W.t,s:performance.now(),ms:z}},Ut=()=>{const k=(ke==null?void 0:ke.c)||g.position,M=(ke==null?void 0:ke.t)||ge.target,R=k.clone().sub(M),v=R.length();return ke!=null&&ke.b2?{...ke.b2}:{x:M.x,y:-M.z,d:v,pol:Math.acos(Zi.clamp(R.y/v,-1,1)),az:Math.atan2(R.x,R.z)}},gt=n.base,At=Zi.clamp,q=(k,M=1100)=>{ve.spin=0,k.d=At(k.d,20,45e3),k.pol=At(k.pol,.03,1.42),k.x=At(k.x,gt.x0,gt.x0+(gt.w-1)*gt.cell),k.y=At(k.y,gt.y0,gt.y0+(gt.h-1)*gt.cell),ke=null;const R=g.position.clone().sub(ge.target),v=R.length();let F={x:ge.target.x,y:-ge.target.z,d:v,pol:Math.acos(At(R.y/v,-1,1)),az:Math.atan2(R.x,R.z)};F.az+=Math.round((k.az-F.az)/6.2832)*6.2832,ke={a2:F,b2:k,h0:ge.target.y-d.at(F.x,F.y),s:performance.now(),ms:M}},Mt=Gx(n.geo,x),ut=()=>{ve.spin=0,ke=null},st=new Z,fe=()=>{const k=g.position,M=ge.target,R=k.distanceTo(M),v=M.y-d.at(M.x,-M.z);if(Math.abs(v)<Math.min(1,R*.004))return;if(Math.abs(v)<Math.min(R*.15,25)){k.y-=v*.2,M.y-=v*.2;return}st.copy(M).sub(k).divideScalar(R);const F=xe=>k.y+st.y*xe-d.at(k.x+st.x*xe,-(k.z+st.z*xe)),z=Math.min(R*2,5e4);let W=0,Q=0,se=F(0);if(!(se<=0)){for(let xe=0;xe<220&&Q<z&&(W=Q,Q+=Math.max(R*.004,se*.5,1),se=F(Q),!(se<=0));xe++);if(se<=0){for(let xe=0;xe<18;xe++){const re=(W+Q)/2;F(re)>0?W=re:Q=re}if(Q>14){M.copy(k).addScaledVector(st,Q);return}}k.y-=v*.15,M.y-=v*.15}},ht={sat:Mt,M:n,N:e,E:h,G:d,P:L,B:m,st:ve,go:it,view:Ut,glide:q,halt:ut,light:mt,cam:g,ctl:ge,sc:o,U:fn,PU:Kt,roads:b,water:D,grp:{terr:P,str:S,roads:b,water:D,bld:m.grp,tree:w,fac:E,bd:K},setCut(k){if(ve.cut=k,k){let M=1e9,R=ge.target.x,v=-ge.target.z,F=R,z=v;for(let W=0;W<h.n;W++){const Q=h.off[W]*3,se=h.xyz[Q],xe=h.xyz[Q+1],re=Math.hypot(se-R,xe-v);if(re<260){const we=re-Math.min(h.dn[W],600)*.35;we<M&&(M=we,F=se,z=xe)}}ve.cutC=[F,z],f.userData.build(ve.cutC[0],ve.cutC[1],ve.cutR,6.5),fn.cut.value.set(ve.cutC[0],-ve.cutC[1],ve.cutR,1)}else fn.cut.value.w=0;f.visible=k,ve.dirty=!0,Kt.uTrue.value=k?1:0},scenario(k,M){if(L.ov.clear(),ve.scen=M&&M!=="base"?{i:k,k:M}:null,ve.scen&&L.ov.set(k,{k:k+M,s:o[k][M]}),Y.visible=M==="leak",Y.visible){const[R,v]=e.blocks[k].leak.p;Y.position.set(R,d.at(R,v)+1,-v)}}},Oe=new Ot(1,1),ze=new Uint8Array(4),N=(k,M)=>{const R=innerWidth,v=innerHeight;new Ws,g.setViewOffset(R,v,k,M,1,1);const F=m.grp.visible;p.overrideMaterial=m.pick;const z=[P,S,b,D,w,f,E,me].map(xe=>[xe,xe.visible]);z.forEach(([xe])=>xe.visible=!1),p.background;const W=new Ve,Q=x.getClearAlpha();x.getClearColor(W),x.setClearColor(0,0),x.setRenderTarget(Oe),x.clear(),x.render(p,g),x.readRenderTargetPixels(Oe,0,0,1,1,ze),x.setRenderTarget(null),x.setClearColor(W,Q),p.overrideMaterial=null,z.forEach(([xe,re])=>xe.visible=re),g.clearViewOffset();const se=ze[0]+ze[1]*256+ze[2]*65536;return se&&F?se-1:-1};let T=null;x.domElement.addEventListener("pointerdown",k=>{T=[k.clientX,k.clientY],ke=null,ve.spin=0}),x.domElement.addEventListener("pointerup",k=>{if(!T||Math.hypot(k.clientX-T[0],k.clientY-T[1])>4)return;const M=g.position.distanceTo(ge.target);let R=ve.xray>.15||ve.cut?L.pick(g,k.clientX,k.clientY,innerWidth,innerHeight,ge.target.x,ge.target.z,Math.max(M*2.5,800)):-1;if(R>=0)return j.pipe(R);const v=N(k.clientX,k.clientY);v>=0?j.building(v):j.clear()});const j=Av(ht);ht.voice=Ov(ht,j),mt(),addEventListener("resize",Xe),Xe(),L.hour(ve.h),n.base,it(...Yu(n.base),.86,.32,0),Mt.init().then(k=>j.sat(k)),await qi(100,"화면 준비");let ue=performance.now(),oe=new Z,_e=-1;const Me=new Z,ie=k=>{const M=Math.min((k-ue)/1e3,.1);if(ue=k,ve.play&&(ve.h=(ve.h+M*.6)%24,j.time(),ve.sunLink&&Math.abs(ve.h-_e)>.12&&(_e=ve.h,mt())),ke){const F=Math.min((k-ke.s)/ke.ms,1),z=F<.5?4*F**3:1-(-2*F+2)**3/2;if(ke.b2){const W=ke.a2,Q=ke.b2,se=re=>W[re]+(Q[re]-W[re])*z,xe=Je(se("x"),se("y"),W.d*(Q.d/W.d)**z,se("pol"),se("az"));xe.c.y+=ke.h0*(1-z),xe.t.y+=ke.h0*(1-z),g.position.copy(xe.c),ge.target.copy(xe.t)}else g.position.lerpVectors(ke.a,ke.c,z),ge.target.lerpVectors(ke.b,ke.t,z);F>=1&&(ke=null)}if(ve.spin&&!ke){const F=g.position.clone().sub(ge.target).applyAxisAngle(new Z(0,1,0),ve.spin*M*.16);g.position.copy(ge.target).add(F)}!ke&&!ve.cut&&fe(),ge.update();const R=d.at(g.position.x,-g.position.z);g.position.y<R+2.5&&(g.position.y=R+2.5);const v=g.position.distanceTo(ge.target);if(g.near=Math.max(.6,Math.min(v*.05,g.position.y-R)),g.far=Math.max(6e4,v*4),g.updateProjectionMatrix(),ve.dirty||g.position.distanceTo(oe)>v*.04){oe.copy(g.position),ve.dirty=!1;const F=Zi.clamp(v*1.05,140,9e3),z=J.shadow.camera,W=ge.target;z.left=z.bottom=-F,z.right=z.top=F,z.near=10,z.far=F*4+3e3,z.updateProjectionMatrix(),J.target.position.copy(W),J.position.copy(W).addScaledVector(J.userData.dir,F*2+1200),J.shadow.normalBias=Math.max(.15,F/2500),J.target.updateMatrixWorld(),x.shadowMap.needsUpdate=!0,w.userData.update(W.x,-W.z,v)}if(Mt.update(ge.target.x,-ge.target.z,v),w.visible=w.visible&&ve.tree!==!1,S.visible&&!ke&&S.userData.update(ge.target.x,-ge.target.z,v)&&(ve.dirty=!0),L.hour(ve.h),Kt.uT.value=k/1e3,fn.time.value=k/1e3,Kt.uPix.value=2*Math.tan(g.fov*Math.PI/360)/innerHeight*(v>9e3?.8:1.25),Kt.uLam.value=2**Math.round(Math.log2(Math.max(6,v/26))),Kt.uMin.value=Math.max(ve.minDn,v>9e3?120:0),Kt.uEx.value=ve.cut?3:ve.ex,Kt.uFar.value=v<600?60+v*4*(1+(v/300)**2):1e9,Kt.uAlpha.value=ve.cut?1:ve.xray,fn.ghost.value=ve.cut?0:ve.ghost||0,L.dist.visible=ve.distr,L.trans.visible=ve.trans,Ce.enabled=!ve.cut,ve.cut?L.dist.parent!==p&&p.add(L.dist,L.trans):L.dist.parent!==y&&y.add(L.dist,L.trans),K.visible=ve.bd!==!1&&v>420,Y.visible){const F=k/1400%1,z=Math.max(12,v*.05);ne.scale.setScalar(z*(.2+F)),ne.material.opacity=1-F;const W=ae.geometry.attributes.position;for(let Q=0;Q<300;Q++){const se=(k/900+Q*.618)%1,xe=Q*2.4;W.setXYZ(Q,Math.cos(xe)*se*z*.22,(se*2.2-se*se*2.4)*z*.28,Math.sin(xe)*se*z*.22)}W.needsUpdate=!0}Re.enabled=ve.q&&v<5e3,Fe.render(M),j.labels(g,v,Me),j.compass(g,ge),ht.frames=(ht.frames||0)+1,requestAnimationFrame(ie)};requestAnimationFrame(ie),window.__app=ht,setTimeout(()=>{Wn("#load").style.opacity=0,setTimeout(()=>Wn("#load").remove(),700)},300)}Bv().catch(n=>{console.error(n),Wn("#load b").textContent="불러오지 못했습니다",Wn("#load span").textContent=n.message});
