(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oo="188",kn={ROTATE:0,DOLLY:1,PAN:2},ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lh=0,Ll=1,ch=2,Ms=1,uh=2,xs=3,yi=0,jt=1,zt=2,Si=0,Ss=1,Oa=2,Dl=3,Nl=4,hh=5,qi=100,fh=101,dh=102,ph=103,mh=104,gh=200,xh=201,vh=202,_h=203,iu=204,su=205,Mh=206,Sh=207,yh=208,bh=209,Eh=210,Th=211,wh=212,Ah=213,Rh=214,Ba=0,za=1,ka=2,Es=3,Ha=4,Ga=5,Va=6,Wa=7,ru=0,Ch=1,Ph=2,Hn=0,Bo=1,zo=2,ko=3,Kr=4,Ho=5,Go=6,Vo=7,au=300,si=301,bi=302,Tr=303,wr=304,Xa=1e3,Bn=1001,qa=1002,_t=1003,ta=1004,Ul=1005,Xt=1006,Lh=1007,Ei=1008,ln=1009,ou=1010,lu=1011,Ts=1012,Wo=1013,Cn=1014,Zt=1015,kt=1016,Xo=1017,qo=1018,Qi=1020,cu=35902,uu=35899,hu=1021,fu=1022,_n=1023,Wn=1026,On=1027,Yo=1028,Ko=1029,ri=1030,Zo=1031,jo=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,Ya=35840,Ka=35841,Za=35842,ja=35843,Ja=36196,Qa=37492,$a=37496,eo=37488,to=37489,Fr=37490,no=37491,io=37808,so=37809,ro=37810,ao=37811,oo=37812,lo=37813,co=37814,uo=37815,ho=37816,fo=37817,po=37818,mo=37819,go=37820,xo=37821,vo=36492,_o=36494,Mo=36495,So=36283,yo=36284,Or=36285,bo=36286,Dh=3200,Eo=0,Nh=1,Qn="",en="srgb",Br="srgb-linear",zr="linear",ct="srgb",na=7680,Uh=519,Ih=512,Fh=513,Oh=514,du=515,Bh=516,zh=517,pu=518,mu=519,kh=35044,Il="300 es",Mn=2e3,ws=2001;function Hh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gh(){const n=kr("canvas");return n.style.display="block",n}const Fl={};function Ol(...n){const e="THREE."+n.shift();console.log(e,...n)}function gu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=gu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=gu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zn(...n){const e=n.join(" ");e in Fl||(Fl[e]=!0,Ge(...n))}function Vh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Wh={[Ba]:Ba,[ka]:Va,[Ha]:Ha,[Es]:Ga,[za]:za,[Va]:ka,[Wa]:Wa,[Ga]:Es};class ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const ys=Math.PI/180,As=180/Math.PI;function ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Jo(n,e){return(n%e+e)%e}function Xh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function qh(n,e,t){return n!==e?(t-n)/(e-n):0}function bs(n,e,t){return(1-t)*n+t*e}function Yh(n,e,t,i){return bs(n,e,1-Math.exp(-t*i))}function Kh(n,e=1){return e-Math.abs(Jo(n,e*2)-e)}function Zh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function jh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qh(n,e){return n+Math.random()*(e-n)}function $h(n){return n*(.5-Math.random())}function ef(n){n!==void 0&&(Bl=n);let e=Bl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tf(n){return n*ys}function nf(n){return n*As}function sf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function rf(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Hr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function af(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),x=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*p,l*x,o*c);break;case"YXY":n.set(l*x,o*u,l*p,o*c);break;case"ZYZ":n.set(l*p,l*x,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Qo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Qo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Yi={DEG2RAD:ys,RAD2DEG:As,generateUUID:ns,clamp:Ze,euclideanModulo:Jo,mapLinear:Xh,inverseLerp:qh,lerp:bs,damp:Yh,pingpong:Kh,smoothstep:Zh,smootherstep:jh,randInt:Jh,randFloat:Qh,randFloatSpread:$h,seededRandom:ef,degToRad:tf,radToDeg:nf,isPowerOfTwo:sf,ceilPowerOfTwo:rf,floorPowerOfTwo:Hr,setQuaternionFromProperEuler:af,normalize:vu,denormalize:xu},gl=class gl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gl.prototype.isVector2=!0;let we=gl;class ai{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],x=r[a+1],p=r[a+2],M=r[a+3];if(d!==M||l!==h||c!==x||u!==p){let g=l*h+c*x+u*p+d*M;g<0&&(h=-h,x=-x,p=-p,M=-M,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),C=Math.sin(v);m=Math.sin(m*v)/C,o=Math.sin(o*v)/C,l=l*m+h*o,c=c*m+x*o,u=u*m+p*o,d=d*m+M*o}else{l=l*m+h*o,c=c*m+x*o,u=u*m+p*o,d=d*m+M*o;const v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],x=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*x-c*h,e[t+1]=l*p+u*h+c*d-o*x,e[t+2]=c*p+u*x+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),x=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d-h*x*p;break;case"YXZ":this._x=h*u*d+c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d+h*x*p;break;case"ZXY":this._x=h*u*d-c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d-h*x*p;break;case"ZYX":this._x=h*u*d-c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d+h*x*p;break;case"YZX":this._x=h*u*d+c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d-h*x*p;break;case"XZY":this._x=h*u*d-c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d+h*x*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(i>o&&i>d){const x=2*Math.sqrt(1+i-o-d);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>d){const x=2*Math.sqrt(1+o-i-d);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{const x=2*Math.sqrt(1+d-i-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xl=class xl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xl.prototype.isVector3=!0;let K=xl;const ia=new K,zl=new ai,vl=class vl{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],x=i[5],p=i[8],M=s[0],g=s[3],m=s[6],v=s[1],C=s[4],S=s[7],L=s[2],T=s[5],f=s[8];return r[0]=a*M+o*v+l*L,r[3]=a*g+o*C+l*T,r[6]=a*m+o*S+l*f,r[1]=c*M+u*v+d*L,r[4]=c*g+u*C+d*T,r[7]=c*m+u*S+d*f,r[2]=h*M+x*v+p*L,r[5]=h*g+x*C+p*T,r[8]=h*m+x*S+p*f,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,x=c*r-a*l,p=t*d+i*h+s*x;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/p;return e[0]=d*M,e[1]=(s*c-u*i)*M,e[2]=(o*i-s*a)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=x*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sa.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vl.prototype.isMatrix3=!0;let We=vl;const sa=new We,kl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const n={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Br]:{primaries:e,whitePoint:i,transfer:zr,toXYZ:kl,fromXYZ:Hl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:kl,fromXYZ:Hl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const Qe=of();function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ji(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ci;class lf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ci===void 0&&(Ci=kr("canvas")),Ci.width=e.width,Ci.height=e.height;const s=Ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ci}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gn(t[i]/255)*255):t[i]=Gn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cf=0;class $o{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ra(s[a].image)):r.push(ra(s[a]))}else r=ra(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let uf=0;const aa=new K;class Ft extends ui{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=Bn,s=Bn,r=Xt,a=Ei,o=_n,l=ln,c=Ft.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ns(),this.name="",this.source=new $o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xa:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xa:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=au;Ft.DEFAULT_ANISOTROPY=1;const _l=class _l{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ze(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],x=l[5],p=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(p+g)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,S=(x+1)/2,L=(m+1)/2,T=(u+h)/4,f=(d+M)/4,_=(p+g)/4;return C>S&&C>L?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=T/i,r=f/i):S>L?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=_/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=f/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-M)/v,this.z=(h-u)/v,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_l.prototype.isVector4=!0;let ut=_l;class hf extends ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ft({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new $o(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ot extends hf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _u extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_t,this.minFilter=_t,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_t,this.minFilter=_t,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yr=class Yr{constructor(e,t,i,s,r,a,o,l,c,u,d,h,x,p,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,x,p,M,g)}set(e,t,i,s,r,a,o,l,c,u,d,h,x,p,M,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=x,m[7]=p,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,x=a*d,p=o*u,M=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=x+p*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=p+x*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,x=l*d,p=c*u,M=c*d;t[0]=h+M*o,t[4]=p*o-x,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=x*o-p,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,x=l*d,p=c*u,M=c*d;t[0]=h-M*o,t[4]=-a*d,t[8]=p+x*o,t[1]=x+p*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,x=a*d,p=o*u,M=o*d;t[0]=l*u,t[4]=p*c-x,t[8]=h*c+M,t[1]=l*d,t[5]=M*c+h,t[9]=x*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,x=a*c,p=o*l,M=o*c;t[0]=l*u,t[4]=M-h*d,t[8]=p*d+x,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=x*d+p,t[10]=h-M*d}else if(e.order==="XZY"){const h=a*l,x=a*c,p=o*l,M=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+M,t[5]=a*u,t[9]=x*d-p,t[2]=p*d-x,t[6]=o*u,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(df,e,pf)}lookAt(e,t,i){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),qn.crossVectors(i,rn),qn.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),qn.crossVectors(i,rn)),qn.normalize(),ks.crossVectors(rn,qn),s[0]=qn.x,s[4]=ks.x,s[8]=rn.x,s[1]=qn.y,s[5]=ks.y,s[9]=rn.y,s[2]=qn.z,s[6]=ks.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],x=i[13],p=i[2],M=i[6],g=i[10],m=i[14],v=i[3],C=i[7],S=i[11],L=i[15],T=s[0],f=s[4],_=s[8],A=s[12],y=s[1],k=s[5],F=s[9],I=s[13],G=s[2],H=s[6],Z=s[10],R=s[14],z=s[3],V=s[7],Y=s[11],re=s[15];return r[0]=a*T+o*y+l*G+c*z,r[4]=a*f+o*k+l*H+c*V,r[8]=a*_+o*F+l*Z+c*Y,r[12]=a*A+o*I+l*R+c*re,r[1]=u*T+d*y+h*G+x*z,r[5]=u*f+d*k+h*H+x*V,r[9]=u*_+d*F+h*Z+x*Y,r[13]=u*A+d*I+h*R+x*re,r[2]=p*T+M*y+g*G+m*z,r[6]=p*f+M*k+g*H+m*V,r[10]=p*_+M*F+g*Z+m*Y,r[14]=p*A+M*I+g*R+m*re,r[3]=v*T+C*y+S*G+L*z,r[7]=v*f+C*k+S*H+L*V,r[11]=v*_+C*F+S*Z+L*Y,r[15]=v*A+C*I+S*R+L*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],x=e[14],p=e[3],M=e[7],g=e[11],m=e[15],v=l*x-c*h,C=o*x-c*d,S=o*h-l*d,L=a*x-c*u,T=a*h-l*u,f=a*d-o*u;return t*(M*v-g*C+m*S)-i*(p*v-g*L+m*T)+s*(p*C-M*L+m*f)-r*(p*S-M*T+g*f)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],x=e[11],p=e[12],M=e[13],g=e[14],m=e[15],v=t*o-i*a,C=t*l-s*a,S=t*c-r*a,L=i*l-s*o,T=i*c-r*o,f=s*c-r*l,_=u*M-d*p,A=u*g-h*p,y=u*m-x*p,k=d*g-h*M,F=d*m-x*M,I=h*m-x*g,G=v*I-C*F+S*k+L*y-T*A+f*_;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/G;return e[0]=(o*I-l*F+c*k)*H,e[1]=(s*F-i*I-r*k)*H,e[2]=(M*f-g*T+m*L)*H,e[3]=(h*T-d*f-x*L)*H,e[4]=(l*y-a*I-c*A)*H,e[5]=(t*I-s*y+r*A)*H,e[6]=(g*S-p*f-m*C)*H,e[7]=(u*f-h*S+x*C)*H,e[8]=(a*F-o*y+c*_)*H,e[9]=(i*y-t*F-r*_)*H,e[10]=(p*T-M*S+m*v)*H,e[11]=(d*S-u*T-x*v)*H,e[12]=(o*A-a*k-l*_)*H,e[13]=(t*k-i*A+s*_)*H,e[14]=(M*C-p*L-g*v)*H,e[15]=(u*L-d*C+h*v)*H,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,x=r*u,p=r*d,M=a*u,g=a*d,m=o*d,v=l*c,C=l*u,S=l*d,L=i.x,T=i.y,f=i.z;return s[0]=(1-(M+m))*L,s[1]=(x+S)*L,s[2]=(p-C)*L,s[3]=0,s[4]=(x-S)*T,s[5]=(1-(h+m))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(p+C)*f,s[9]=(g-v)*f,s[10]=(1-(h+M))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),l=Pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pn.copy(this);const c=1/a,u=1/o,d=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,t.setFromRotationMatrix(pn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),x=(i+s)/(i-s);let p,M;if(l)p=r/(a-r),M=a*r/(a-r);else if(o===Mn)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ws)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),x=-(i+s)/(i-s);let p,M;if(l)p=1/(a-r),M=a/(a-r);else if(o===Mn)p=-2/(a-r),M=-(a+r)/(a-r);else if(o===ws)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Yr.prototype.isMatrix4=!0;let nt=Yr;const Pi=new K,pn=new nt,df=new K(0,0,0),pf=new K(1,1,1),qn=new K,ks=new K,rn=new K,Gl=new nt,Vl=new ai;class oi{constructor(e=0,t=0,i=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const Wl=new K,Li=new ai,Ln=new nt,Hs=new K,ls=new K,gf=new K,xf=new ai,Xl=new K(1,0,0),ql=new K(0,1,0),Yl=new K(0,0,1),Kl={type:"added"},vf={type:"removed"},Di={type:"childadded",child:null},oa={type:"childremoved",child:null};let la=!0,ca=!0;class sn extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new K,t=new oi,i=new ai,s=new K(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new We}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=la,this.matrixWorldAutoUpdate=ca,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Xl,e)}rotateY(e){return this.rotateOnAxis(ql,e)}rotateZ(e){return this.rotateOnAxis(Yl,e)}translateOnAxis(e,t){return Wl.copy(e).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xl,e)}translateY(e){return this.translateOnAxis(ql,e)}translateZ(e){return this.translateOnAxis(Yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hs.copy(e):Hs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ls,Hs,this.up):Ln.lookAt(Hs,ls,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Ln),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kl),Di.child=e,this.dispatchEvent(Di),Di.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kl),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),x=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),x.length>0&&(i.animations=x),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),la}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),la=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ca}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ca=e}}sn.DEFAULT_UP=new K(0,1,0);class tn extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _f={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),x=.02,p=.005;c.inputState.pinching&&h>x+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=x-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},mi={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=Jo(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ha(a,r,e+1/3),this.g=ha(a,r,e),this.b=ha(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const i=Mu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Qe.workingToColorSpace(Wt.copy(this),e),Math.round(Ze(Wt.r*255,0,255))*65536+Math.round(Ze(Wt.g*255,0,255))*256+Math.round(Ze(Wt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=en){Qe.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,s=Wt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(mi),mn.s===0&&(mn.h=mi.h),mi.s===0&&(mi.h=mn.h);const i=bs(mn.h,mi.h,t),s=bs(mn.s,mi.s,t),r=bs(mn.l,mi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Ve;Ve.NAMES=Mu;class tl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Gs extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gn=new K,Dn=new K,fa=new K,Nn=new K,Ni=new K,Ui=new K,Zl=new K,da=new K,pa=new K,ma=new K,ga=new ut,xa=new ut,va=new ut;class $n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gn.subVectors(s,t),Dn.subVectors(i,t),fa.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(Dn),l=gn.dot(fa),c=Dn.dot(Dn),u=Dn.dot(fa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,x=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-x-p,p,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ga.setScalar(0),xa.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,i),va.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ga,r.x),a.addScaledVector(xa,r.y),a.addScaledVector(va,r.z),a}static isFrontFacing(e,t,i,s){return gn.subVectors(i,t),Dn.subVectors(e,t),gn.cross(Dn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),gn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return $n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ni.subVectors(s,i),Ui.subVectors(r,i),da.subVectors(e,i);const l=Ni.dot(da),c=Ui.dot(da);if(l<=0&&c<=0)return t.copy(i);pa.subVectors(e,s);const u=Ni.dot(pa),d=Ui.dot(pa);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ni,a);ma.subVectors(e,r);const x=Ni.dot(ma),p=Ui.dot(ma);if(p>=0&&x<=p)return t.copy(r);const M=x*c-l*p;if(M<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ui,o);const g=u*p-x*d;if(g<=0&&d-u>=0&&x-p>=0)return Zl.subVectors(r,s),o=(d-u)/(d-u+(x-p)),t.copy(s).addScaledVector(Zl,o);const m=1/(g+M+h);return a=M*m,o=h*m,t.copy(i).addScaledVector(Ni,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ai{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vs.copy(i.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cs),Ws.subVectors(this.max,cs),Ii.subVectors(e.a,cs),Fi.subVectors(e.b,cs),Oi.subVectors(e.c,cs),!_a(Mf,Ii,Fi,Oi,Ws)))return!1;Yn.subVectors(Fi,Ii),Kn.subVectors(Oi,Fi),gi.subVectors(Ii,Oi);let t=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-gi.z,gi.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,gi.z,0,-gi.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-gi.y,gi.x,0];return _a(t,Ii,Fi,Oi,Ws)?(Xs.crossVectors(Yn,Kn),t=[Xs.x,Xs.y,Xs.z],_a(t,Ii,Fi,Oi,Ws)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new K,new K,new K,new K,new K,new K,new K,new K],xn=new K,Vs=new Ai,Ii=new K,Fi=new K,Oi=new K,Yn=new K,Kn=new K,gi=new K,cs=new K,Ws=new K,Xs=new K,xi=new K,Mf=[1,0,0,0,1,0,0,0,1];function _a(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xi.fromArray(n,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),u=i.dot(xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Rt=new K,qs=new we;let Sf=0;class st extends ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kh,this.updateRanges=[],this.gpuType=Zt,this.version=0,this._normalizationScale=e!==void 0?Qo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vu(e,this.array)}}class Su extends st{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yu extends st{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends st{constructor(e,t,i){super(new Float32Array(e),t,i)}}const yf=new Ai,us=new K,Ma=new K;class is{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):yf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);const t=us.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(us,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(Ma)),this.expandByPoint(us.copy(e.center).sub(Ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let bf=0;const cn=new nt,Sa=new sn,Bi=new K,an=new Ai,hs=new Ai,yn=new K,Ys=new K,Ks=new K;class Mt extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?yu:Su)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,i){return cn.makeTranslation(e,t,i),this.applyMatrix4(cn),this}scale(e,t,i){return cn.makeScale(e,t,i),this.applyMatrix4(cn),this}lookAt(e){return Sa.lookAt(e),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ys.addVectors(this.boundingBox.min,an.min),Ks.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ys),this.boundingBox.expandByPoint(Ks)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ys.addVectors(an.min,hs.min),Ks.addVectors(an.max,hs.max),an.expandByPoint(Ys),an.expandByPoint(Ks)):(an.expandByPoint(hs.min),an.expandByPoint(hs.max))}an.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),yn.add(Bi)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new st(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new K,l[A]=new K;const u=new K,d=new K,h=new K,x=new we,p=new we,M=new we,g=new K,m=new K;function v(A,y,k){c[A]=c[y]=c[k]=1,u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,y),h.fromBufferAttribute(i,k),x.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),M.fromBufferAttribute(r,k),d.sub(u),h.sub(u),p.sub(x),M.sub(x);const F=1/(p.x*M.y-M.x*p.y);isFinite(F)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(h,-p.y).multiplyScalar(F),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-M.x).multiplyScalar(F),o[A].add(g),o[y].add(g),o[k].add(g),l[A].add(m),l[y].add(m),l[k].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let A=0,y=C.length;A<y;++A){const k=C[A],F=k.start,I=k.count;for(let G=F,H=Math.min(e.count,F+I);G<H;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const S=new K,L=new K,T=new K,f=new K;function _(A){T.fromBufferAttribute(s,A),f.copy(T);const y=o[A];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),L.crossVectors(f,y);const F=L.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,F)}for(let A=0,y=i.count;A<y;++A)c[A]&&_(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,x=i.count;h<x;h++)i.setXYZ(h,0,0,0);const s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,u=new K,d=new K;if(e)for(let h=0,x=e.count;h<x;h+=3){const p=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,x=t.count;h<x;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let x=0,p=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?x=l[M]*o.data.stride+o.offset:x=l[M]*u;for(let m=0;m<u;m++)h[p++]=c[x++]}return new st(h,u,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],x=e(h,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const x=c[d];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,x=d.length;h<x;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ya=new K,Ef=new K,Tf=new We;class wn{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ya.subVectors(i,t).cross(Ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(ya),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Tf.getNormalMatrix(e),s=this.coplanarPoint(ya).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wf=0;class ss extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Ss,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const In=new K,ba=new K,Zs=new K,js=new K;class Zr{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ba.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),js.copy(this.origin).sub(ba);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Zs),o=js.dot(this.direction),l=-js.dot(Zs),c=js.lengthSq(),u=Math.abs(1-a*a);let d,h,x,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){const M=1/u;d*=M,h*=M,x=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),x=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),x=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ba).addScaledVector(Zs,h),x}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);const i=In.dot(this.direction),s=In.dot(In)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,x=e.z-a.z,p=t.x-a.x,M=t.y-a.y,g=t.z-a.z,m=i.x-a.x,v=i.y-a.y,C=i.z-a.z,S=Math.abs(l),L=Math.abs(c),T=Math.abs(u);let f,_,A,y,k,F,I,G,H,Z,R,z;if(S>=L&&S>=T?(A=l,F=d,H=p,z=m,l>=0?(f=c,_=u,y=h,k=x,I=M,G=g,Z=v,R=C):(f=u,_=c,y=x,k=h,I=g,G=M,Z=C,R=v)):L>=T?(A=c,F=h,H=M,z=v,c>=0?(f=u,_=l,y=x,k=d,I=g,G=p,Z=C,R=m):(f=l,_=u,y=d,k=x,I=p,G=g,Z=m,R=C)):(A=u,F=x,H=g,z=C,u>=0?(f=l,_=c,y=d,k=h,I=p,G=M,Z=m,R=v):(f=c,_=l,y=h,k=d,I=M,G=p,Z=v,R=m)),A===0)return null;const V=f/A,Y=_/A,re=1/A,ae=y-V*F,de=k-Y*F,J=I-V*H,pe=G-Y*H,me=Z-V*z,ye=R-Y*z,ue=me*pe-ye*J,ge=ae*ye-de*me,Pe=J*de-pe*ae;if(s){if(ue<0||ge<0||Pe<0)return null}else if((ue<0||ge<0||Pe<0)&&(ue>0||ge>0||Pe>0))return null;const ce=ue+ge+Pe;if(ce===0)return null;const Le=re*(ue*F+ge*H+Pe*z);return(ce>0?Le<0:Le>0)?null:this.at(Le/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nl extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jl=new nt,vi=new Zr,Js=new is,Jl=new K,Qs=new K,$s=new K,er=new K,Ql=new K,$l=new K,ec=new K,tr=new we,nr=new we,ir=new we,Ea=new ut,sr=new ut,tc=new K,rr=new K;class xt extends sn{constructor(e=new Mt,t=new nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){sr.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(Ea.fromBufferAttribute(a[c],t),o?sr.addScaledVector(Ea,d):sr.addScaledVector(Ea.sub(i),d))}i.add(sr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere),Js.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!(Js.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Js,Jl)===null||vi.origin.distanceToSquared(Jl)>(e.far-e.near)**2))&&(jl.copy(r).invert(),vi.copy(e.ray).applyMatrix4(jl),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,M=h.length;p<M;p++){const g=h[p],m=a[g.materialIndex],v=Math.max(g.start,x.start),C=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let S=v,L=C;S<L;S+=3){const T=o.getX(S),f=o.getX(S+1),_=o.getX(S+2);s=ar(this,m,e,i,c,u,d,T,f,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,x.start),M=Math.min(o.count,x.start+x.count);for(let g=p,m=M;g<m;g+=3){const v=o.getX(g),C=o.getX(g+1),S=o.getX(g+2);s=ar(this,a,e,i,c,u,d,v,C,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,M=h.length;p<M;p++){const g=h[p],m=a[g.materialIndex],v=Math.max(g.start,x.start),C=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let S=v,L=C;S<L;S+=3){const T=S,f=S+1,_=S+2;s=ar(this,m,e,i,c,u,d,T,f,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,x.start),M=Math.min(l.count,x.start+x.count);for(let g=p,m=M;g<m;g+=3){const v=g,C=g+1,S=g+2;s=ar(this,a,e,i,c,u,d,v,C,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Af(n,e,t,i,s,r,a,o){let l;if(e.side===jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===yi,o),l===null)return null;rr.copy(o),rr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(rr);return c<t.near||c>t.far?null:{distance:c,point:rr.clone(),object:n}}function ar(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Qs),n.getVertexAttribute("position",l,$s),n.getVertexAttribute("position",c,er);const u=Af(n,e,t,i,Qs,$s,er,tc);if(u){const d=new K;$n.getBarycoord(tc,Qs,$s,er,d),s&&(n.getVertexAttribute("uv",o,tr),n.getVertexAttribute("uv",l,nr),n.getVertexAttribute("uv",c,ir),u.uv=new we().addScaledVector(tr,d.x).addScaledVector(nr,d.y).addScaledVector(ir,d.z)),r&&(n.getVertexAttribute("uv1",o,tr),n.getVertexAttribute("uv1",l,nr),n.getVertexAttribute("uv1",c,ir),u.uv1=new we().addScaledVector(tr,d.x).addScaledVector(nr,d.y).addScaledVector(ir,d.z)),a&&(n.getVertexAttribute("normal",o,Ql),n.getVertexAttribute("normal",l,$l),n.getVertexAttribute("normal",c,ec),u.normal=new K().addScaledVector(Ql,d.x).addScaledVector($l,d.y).addScaledVector(ec,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new K,materialIndex:0};$n.getNormal(Qs,$s,er,h.normal),u.face=h,u.barycoord=d}return u}class Fs extends Ft{constructor(e=null,t=1,i=1,s,r,a,o,l,c=_t,u=_t,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rs extends st{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zi=new nt,nc=new nt,or=[],ic=new Ai,Rf=new nt,fs=new xt,ds=new is;class Lr extends xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zi),ic.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(ic)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zi),ds.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(i),e.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),nc.multiplyMatrices(i,zi),fs.matrixWorld=nc,fs.raycast(e,or);for(let a=0,o=or.length;a<o;a++){const l=or[a];l.instanceId=r,l.object=this,t.push(l)}or.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,Yo,Zt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const _i=new is,Cf=new we(.5,.5),lr=new K;class Cs{constructor(e=new wn,t=new wn,i=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],x=r[7],p=r[8],M=r[9],g=r[10],m=r[11],v=r[12],C=r[13],S=r[14],L=r[15];if(s[0].setComponents(c-a,x-u,m-p,L-v).normalize(),s[1].setComponents(c+a,x+u,m+p,L+v).normalize(),s[2].setComponents(c+o,x+d,m+M,L+C).normalize(),s[3].setComponents(c-o,x-d,m-M,L-C).normalize(),i)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(c-l,x-h,m-g,L-S).normalize();else if(s[4].setComponents(c-l,x-h,m-g,L-S).normalize(),t===Mn)s[5].setComponents(c+l,x+h,m+g,L+S).normalize();else if(t===ws)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=Cf.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(lr.x=s.normal.x>0?e.max.x:e.min.x,lr.y=s.normal.y>0?e.max.y:e.min.y,lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sc=new nt;class il{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Cs),i[s].setFromProjectionMatrix(sc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new il().copy(this)}}class bu extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rc=new nt,To=new Zr,cr=new is,ur=new K;class Pf extends sn{constructor(e=new Mt,t=new bu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,e.ray.intersectsSphere(cr)===!1)return;rc.copy(s).invert(),To.copy(e.ray).applyMatrix4(rc);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let p=h,M=x;p<M;p++){const g=c.getX(p);ur.fromBufferAttribute(d,g),ac(ur,g,l,s,e,t,this)}}else{const h=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let p=h,M=x;p<M;p++)ur.fromBufferAttribute(d,p),ac(ur,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ac(n,e,t,i,s,r,a){const o=To.distanceSqToPoint(n);if(o<t){const l=new K;To.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Eu extends Ft{constructor(e=[],t=si,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tu extends Ft{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti extends Ft{constructor(e,t,i=Cn,s,r,a,o=_t,l=_t,c,u=Wn,d=1){if(u!==Wn&&u!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wu extends Ti{constructor(e,t=Cn,i=si,s,r,a=_t,o=_t,l,c=Wn){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Au extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class li extends Mt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,x=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(d,2));function p(M,g,m,v,C,S,L,T,f,_,A){const y=S/f,k=L/_,F=S/2,I=L/2,G=T/2,H=f+1,Z=_+1;let R=0,z=0;const V=new K;for(let Y=0;Y<Z;Y++){const re=Y*k-I;for(let ae=0;ae<H;ae++){const de=ae*y-F;V[M]=de*v,V[g]=re*C,V[m]=G,c.push(V.x,V.y,V.z),V[M]=0,V[g]=0,V[m]=T>0?1:-1,u.push(V.x,V.y,V.z),d.push(ae/f),d.push(1-Y/_),R+=1}}for(let Y=0;Y<_;Y++)for(let re=0;re<f;re++){const ae=h+re+H*Y,de=h+re+H*(Y+1),J=h+(re+1)+H*(Y+1),pe=h+(re+1)+H*Y;l.push(ae,de,pe),l.push(de,J,pe),z+=6}o.addGroup(x,z,A),x+=z,h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sl extends Mt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new K,u=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const x=i+d/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ti extends Mt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],x=[];let p=0;const M=[],g=i/2;let m=0;v(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(x,2));function v(){const S=new K,L=new K;let T=0;const f=(t-e)/i;for(let _=0;_<=r;_++){const A=[],y=_/r,k=y*(t-e)+e;for(let F=0;F<=s;F++){const I=F/s,G=I*l+o,H=Math.sin(G),Z=Math.cos(G);L.x=k*H,L.y=-y*i+g,L.z=k*Z,d.push(L.x,L.y,L.z),S.set(H,f,Z).normalize(),h.push(S.x,S.y,S.z),x.push(I,1-y),A.push(p++)}M.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){const y=M[A][_],k=M[A+1][_],F=M[A+1][_+1],I=M[A][_+1];(e>0||A!==0)&&(u.push(y,k,I),T+=3),(t>0||A!==r-1)&&(u.push(k,F,I),T+=3)}c.addGroup(m,T,0),m+=T}function C(S){const L=p,T=new we,f=new K;let _=0;const A=S===!0?e:t,y=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*y,0),h.push(0,y,0),x.push(.5,.5),p++;const k=p;for(let F=0;F<=s;F++){const G=F/s*l+o,H=Math.cos(G),Z=Math.sin(G);f.x=A*Z,f.y=g*y,f.z=A*H,d.push(f.x,f.y,f.z),h.push(0,y,0),T.x=H*.5+.5,T.y=Z*.5*y+.5,x.push(T.x,T.y),p++}for(let F=0;F<s;F++){const I=L+F,G=k+F;S===!0?u.push(G,G+1,I):u.push(G+1,G,I),_+=3}c.addGroup(m,_,S===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends Mt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const C=new K,S=new K,L=new K;for(let T=0;T<t.length;T+=3)x(t[T+0],C),x(t[T+1],S),x(t[T+2],L),l(C,S,L,v)}function l(v,C,S,L){const T=L+1,f=[];for(let _=0;_<=T;_++){f[_]=[];const A=v.clone().lerp(S,_/T),y=C.clone().lerp(S,_/T),k=T-_;for(let F=0;F<=k;F++)F===0&&_===T?f[_][F]=A:f[_][F]=A.clone().lerp(y,F/k)}for(let _=0;_<T;_++)for(let A=0;A<2*(T-_)-1;A++){const y=Math.floor(A/2);A%2===0?(h(f[_][y+1]),h(f[_+1][y]),h(f[_][y])):(h(f[_][y+1]),h(f[_+1][y+1]),h(f[_+1][y]))}}function c(v){const C=new K;for(let S=0;S<r.length;S+=3)C.x=r[S+0],C.y=r[S+1],C.z=r[S+2],C.normalize().multiplyScalar(v),r[S+0]=C.x,r[S+1]=C.y,r[S+2]=C.z}function u(){const v=new K;for(let C=0;C<r.length;C+=3){v.x=r[C+0],v.y=r[C+1],v.z=r[C+2];const S=g(v)/2/Math.PI+.5,L=m(v)/Math.PI+.5;a.push(S,1-L)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){const C=a[v+0],S=a[v+2],L=a[v+4],T=Math.max(C,S,L),f=Math.min(C,S,L);T>.9&&f<.1&&(C<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),L<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function x(v,C){const S=v*3;C.x=e[S+0],C.y=e[S+1],C.z=e[S+2]}function p(){const v=new K,C=new K,S=new K,L=new K,T=new we,f=new we,_=new we;for(let A=0,y=0;A<r.length;A+=9,y+=6){v.set(r[A+0],r[A+1],r[A+2]),C.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),T.set(a[y+0],a[y+1]),f.set(a[y+2],a[y+3]),_.set(a[y+4],a[y+5]),L.copy(v).add(C).add(S).divideScalar(3);const k=g(L);M(T,y+0,v,k),M(f,y+2,C,k),M(_,y+4,S,k)}}function M(v,C,S,L){L<0&&v.x===1&&(a[C]=v.x-1),S.x===0&&S.z===0&&(a[C]=L/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.vertices,e.indices,e.radius,e.detail)}}class al extends rl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new al(e.radius,e.detail)}}class ci extends Mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,x=[],p=[],M=[],g=[];for(let m=0;m<u;m++){const v=m*h-a;for(let C=0;C<c;C++){const S=C*d-r;p.push(S,-v,0),M.push(0,0,1),g.push(C/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const C=v+c*m,S=v+c*(m+1),L=v+1+c*(m+1),T=v+1+c*m;x.push(C,S,T),x.push(S,L,T)}this.setIndex(x),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(M,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class ol extends Mt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/s,x=new K,p=new we;for(let M=0;M<=s;M++){for(let g=0;g<=i;g++){const m=r+g/i*a;x.x=d*Math.cos(m),x.y=d*Math.sin(m),l.push(x.x,x.y,x.z),c.push(0,0,1),p.x=(x.x/t+1)/2,p.y=(x.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let M=0;M<s;M++){const g=M*(i+1);for(let m=0;m<i;m++){const v=m+g,C=v,S=v+i+1,L=v+i+2,T=v+1;o.push(C,S,T),o.push(S,L,T)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ll extends Mt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new K,h=new K,x=[],p=[],M=[],g=[];for(let m=0;m<=i;m++){const v=[],C=m/i,S=a+C*o,L=e*Math.cos(S),T=Math.sqrt(e*e-L*L);let f=0;m===0&&a===0?f=.5/t:m===i&&l===Math.PI&&(f=-.5/t);for(let _=0;_<=t;_++){const A=_/t,y=s+A*r;d.x=-T*Math.cos(y),d.y=L,d.z=T*Math.sin(y),p.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),g.push(A+f,1-C),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const C=u[m][v+1],S=u[m][v],L=u[m+1][v],T=u[m+1][v+1];(m!==0||a>0)&&x.push(C,S,T),(m!==i-1||l<Math.PI)&&x.push(S,L,T)}this.setIndex(x),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(M,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function $i(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(oc(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(oc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Yt(n){const e={};for(let t=0;t<n.length;t++){const i=$i(n[t]);for(const s in i)e[s]=i[s]}return e}function oc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ru(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const ii={clone:$i,merge:Yt};var Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tt extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new we().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cu extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nn extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Uf extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class If extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pu extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ff extends Pu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ta=new nt,lc=new K,cc=new K;class Of{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;lc.setFromMatrixPosition(e.matrixWorld),t.position.copy(lc),cc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ta,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const hr=new K,fr=new ai,bn=new K;class Lu extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hr,fr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,fr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(hr,fr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,fr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Zn=new K,uc=new we,hc=new we;class vn extends Lu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,uc,hc),t.subVectors(hc,uc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ys*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cl extends Lu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Bf extends Of{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zf extends Pu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Bf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class kf extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ki=-90,Hi=1;class ul extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ki,Hi,e,t);s.layers=this.layers,this.add(s);const r=new vn(ki,Hi,e,t);r.layers=this.layers,this.add(r);const a=new vn(ki,Hi,e,t);a.layers=this.layers,this.add(a);const o=new vn(ki,Hi,e,t);o.layers=this.layers,this.add(o);const l=new vn(ki,Hi,e,t);l.layers=this.layers,this.add(l);const c=new vn(ki,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,x),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Hf extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Gf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Vf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Vf(){this._document.hidden===!1&&this.reset()}const fc=new nt;class Wf{constructor(e,t,i=0,s=1/0){this.ray=new Zr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fc),this}intersectObject(e,t=!0,i=[]){return wo(e,this,i,t),i.sort(dc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)wo(e[s],this,i,t);return i.sort(dc),i}}function dc(n,e){return n.distance-e.distance}function wo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)wo(r[a],e,t,!0)}}class pc{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Xf extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function mc(n,e,t,i){const s=qf(i);switch(t){case hu:return n*e;case Yo:return n*e/s.components*s.byteLength;case Ko:return n*e/s.components*s.byteLength;case ri:return n*e*2/s.components*s.byteLength;case Zo:return n*e*2/s.components*s.byteLength;case fu:return n*e*3/s.components*s.byteLength;case _n:return n*e*4/s.components*s.byteLength;case jo:return n*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ka:case ja:return Math.max(n,16)*Math.max(e,8)/4;case Ya:case Za:return Math.max(n,8)*Math.max(e,8)/2;case Ja:case Qa:case eo:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case Fr:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ro:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case oo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case po:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case go:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vo:case _o:case Mo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case So:case yo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Or:case bo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qf(n){switch(n){case ln:case ou:return{byteLength:1,components:1};case Ts:case lu:case kt:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case Cn:case Wo:case Zt:return{byteLength:4,components:1};case cu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Yf(n){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,h=u.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let x=0;for(let p=1;p<h.length;p++){const M=h[x],g=h[p];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++x,h[x]=g)}h.length=x+1;for(let p=0,M=h.length;p<M;p++){const g=h[p];n.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ed=`#ifdef USE_AOMAP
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
#endif`,td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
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
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,od=`#ifdef USE_IRIDESCENCE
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
#endif`,ld=`#ifdef USE_BUMPMAP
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xd=`#define PI 3.141592653589793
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
} // validated`,vd=`vec3 transformedNormal = objectNormal;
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
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ud=`#ifdef USE_GRADIENTMAP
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
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zd=`#ifdef USE_ANISOTROPY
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
#endif`,kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wd=`PhysicalMaterial material;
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
#endif`,Xd=`uniform sampler2D dfgLUT;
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
}`,qd=`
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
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
#endif`,lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yp=`varying vec2 vUv;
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform float backgroundBlurriness;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,tm=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,hm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,Mm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Kf,alphahash_pars_fragment:Zf,alphamap_fragment:jf,alphamap_pars_fragment:Jf,alphatest_fragment:Qf,alphatest_pars_fragment:$f,aomap_fragment:ed,aomap_pars_fragment:td,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:hd,clipping_planes_vertex:fd,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:xd,defaultnormal_vertex:vd,displacementmap_pars_vertex:_d,displacementmap_vertex:Md,emissivemap_fragment:Sd,emissivemap_pars_fragment:yd,colorspace_fragment:bd,colorspace_pars_fragment:Ed,envmap_fragment:Td,envmap_common_pars_fragment:wd,envmap_pars_fragment:Ad,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:zd,envmap_vertex:Cd,fog_vertex:Pd,fog_pars_vertex:Ld,fog_fragment:Dd,fog_pars_fragment:Nd,gradientmap_pars_fragment:Ud,lightmap_pars_fragment:Id,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Od,lights_pars_begin:Bd,lights_toon_fragment:kd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Vd,lights_physical_fragment:Wd,lights_physical_pars_fragment:Xd,lights_fragment_begin:qd,lights_fragment_maps:Yd,lights_fragment_end:Kd,lightprobes_pars_fragment:Zd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:Jd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:$d,map_fragment:ep,map_pars_fragment:tp,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:sp,metalnessmap_pars_fragment:rp,morphinstance_vertex:ap,morphcolor_vertex:op,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:up,normal_fragment_begin:hp,normal_fragment_maps:fp,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:yp,premultiplied_alpha_fragment:bp,project_vertex:Ep,dithering_fragment:Tp,dithering_pars_fragment:wp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Ip,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:Bp,tonemapping_fragment:zp,tonemapping_pars_fragment:kp,transmission_fragment:Hp,transmission_pars_fragment:Gp,uv_pars_fragment:Vp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:Yp,background_frag:Kp,backgroundCube_vert:Zp,backgroundCube_frag:jp,cube_vert:Jp,cube_frag:Qp,depth_vert:$p,depth_frag:em,distance_vert:tm,distance_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:um,meshmatcap_vert:hm,meshmatcap_frag:fm,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:xm,meshphysical_frag:vm,meshtoon_vert:_m,meshtoon_frag:Mm,points_vert:Sm,points_frag:ym,shadow_vert:bm,shadow_frag:Em,sprite_vert:Tm,sprite_frag:wm};class hl extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Eu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:$i(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:Si});r.uniforms.tEquirect.value=t;const a=new xt(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Xt),new ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Nu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ul(1,10,null),this._boxMesh=new xt(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===si||e.mapping===bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Gr(n,e,t){return new hl(n,{minFilter:Ei,generateMipmaps:e,type:kt,colorSpace:Br,depthBuffer:t})}function rs(n,e,t){return new Tt({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:jt,blending:Si,depthTest:!1,depthWrite:!1})}function gc(n){return rs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xc(n){return rs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Am=256,vc=256,Rm=512;class Cm{constructor(e){this._cubeMapGenerator=new Nu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hr(6/r),16),Am),o=Math.min(2*a,vc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Gr(a,!1,!1),i.texture.minFilter=Xt);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pm());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===si||e.mapping===bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Hr(s),vc),Rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Pm(){return rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ee={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},An={basic:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Yt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Yt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Yt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Yt([Ee.points,Ee.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Yt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Yt([Ee.common,Ee.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Yt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Yt([Ee.sprite,Ee.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Yt([Ee.common,Ee.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Yt([Ee.lights,Ee.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};An.physical={uniforms:Yt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const dr={r:0,b:0,g:0},Lm=new nt,Uu=new We;Uu.set(-1,0,0,0,1,0,0,0,1);function Dm(n,e,t,i,s,r){const a=new Ve(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null,x=new WeakMap,p=null;function M(L){let T=L.isScene===!0?L.background:null;if(T&&T.isTexture){const f=T.mapping;(f===si||f===bi||f===Tr||f===wr)&&L.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(L):T=e.get(T)}return T}function g(L){const T=L.background;let f=x.get(L);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(L,f));const _=L.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==_){const A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Cm(n)),f.renderTarget=p.fromTexture(T,_,f.renderTarget),f.texture!==T&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),T.addEventListener("dispose",f.onTextureDispose),f.texture=T),f.version=T.pmremVersion,f.blurriness=_}return f.renderTarget.texture}function m(L){let T=!1;const f=M(L);f===null?C(a,o):f&&f.isColor&&(C(f,1),T=!0);const _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(L,T){const f=M(T);f&&f.isCubeTexture?(c===void 0&&(c=new xt(new li(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:$i(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uu),c.material.toneMapped=Qe.getTransfer(f.colorSpace)!==ct,(u!==f||d!==f.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=f,d=f.version,h=n.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new xt(new ci(2,2),new Tt({name:"BackgroundMaterial",uniforms:$i(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(f.colorSpace)!==ct,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,h=n.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function C(L,T){L.getRGB(dr,Ru(n)),t.buffers.color.setClear(dr.r,dr.g,dr.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(L,T=1){a.set(L),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,C(a,o)},render:m,addToRenderList:v,dispose:S}}function Nm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(k,F,I,G,H){let Z=!1;const R=d(k,G,I,F);r!==R&&(r=R,c(r.object)),Z=x(k,G,I,H),Z&&p(k,G,I,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(k,F,I,G),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function u(k){return n.deleteVertexArray(k)}function d(k,F,I,G){const H=G.wireframe===!0;let Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);const R=k.isInstancedMesh===!0?k.id:0;let z=Z[R];z===void 0&&(z={},Z[R]=z);let V=z[I.id];V===void 0&&(V={},z[I.id]=V);let Y=V[H];return Y===void 0&&(Y=h(l()),V[H]=Y),Y}function h(k){const F=[],I=[],G=[];for(let H=0;H<t;H++)F[H]=0,I[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:G,object:k,attributes:{},index:null}}function x(k,F,I,G){const H=r.attributes,Z=F.attributes;let R=0;const z=I.getAttributes();for(const V in z)if(z[V].location>=0){const re=H[V];let ae=Z[V];if(ae===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(ae=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(ae=k.instanceColor)),re===void 0||re.attribute!==ae||ae&&re.data!==ae.data)return!0;R++}return r.attributesNum!==R||r.index!==G}function p(k,F,I,G){const H={},Z=F.attributes;let R=0;const z=I.getAttributes();for(const V in z)if(z[V].location>=0){let re=Z[V];re===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(re=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(re=k.instanceColor));const ae={};ae.attribute=re,re&&re.data&&(ae.data=re.data),H[V]=ae,R++}r.attributes=H,r.attributesNum=R,r.index=G}function M(){const k=r.newAttributes;for(let F=0,I=k.length;F<I;F++)k[F]=0}function g(k){m(k,0)}function m(k,F){const I=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;I[k]=1,G[k]===0&&(n.enableVertexAttribArray(k),G[k]=1),H[k]!==F&&(n.vertexAttribDivisor(k,F),H[k]=F)}function v(){const k=r.newAttributes,F=r.enabledAttributes;for(let I=0,G=F.length;I<G;I++)F[I]!==k[I]&&(n.disableVertexAttribArray(I),F[I]=0)}function C(k,F,I,G,H,Z,R){R===!0?n.vertexAttribIPointer(k,F,I,H,Z):n.vertexAttribPointer(k,F,I,G,H,Z)}function S(k,F,I,G){M();const H=G.attributes,Z=I.getAttributes(),R=F.defaultAttributeValues;for(const z in Z){const V=Z[z];if(V.location>=0){let Y=H[z];if(Y===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor)),Y!==void 0){const re=Y.normalized,ae=Y.itemSize,de=e.get(Y);if(de===void 0)continue;const J=de.buffer,pe=de.type,me=de.bytesPerElement,ye=pe===n.INT||pe===n.UNSIGNED_INT||Y.gpuType===Wo;if(Y.isInterleavedBufferAttribute){const ue=Y.data,ge=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Pe=Y.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)m(V.location+ce,ue.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ce=0;ce<V.locationSize;ce++)g(V.location+ce);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ce=0;ce<V.locationSize;ce++)C(V.location+ce,ae/V.locationSize,pe,re,ge*me,(Pe+ae/V.locationSize*ce)*me,ye)}else{if(Y.isInstancedBufferAttribute){for(let ue=0;ue<V.locationSize;ue++)m(V.location+ue,Y.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ue=0;ue<V.locationSize;ue++)g(V.location+ue);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ue=0;ue<V.locationSize;ue++)C(V.location+ue,ae/V.locationSize,pe,re,ae*me,ae/V.locationSize*ue*me,ye)}}else if(R!==void 0){const re=R[z];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(V.location,re);break;case 3:n.vertexAttrib3fv(V.location,re);break;case 4:n.vertexAttrib4fv(V.location,re);break;default:n.vertexAttrib1fv(V.location,re)}}}}v()}function L(){A();for(const k in i){const F=i[k];for(const I in F){const G=F[I];for(const H in G){const Z=G[H];for(const R in Z)u(Z[R].object),delete Z[R];delete G[H]}}delete i[k]}}function T(k){if(i[k.id]===void 0)return;const F=i[k.id];for(const I in F){const G=F[I];for(const H in G){const Z=G[H];for(const R in Z)u(Z[R].object),delete Z[R];delete G[H]}}delete i[k.id]}function f(k){for(const F in i){const I=i[F];for(const G in I){const H=I[G];if(H[k.id]===void 0)continue;const Z=H[k.id];for(const R in Z)u(Z[R].object),delete Z[R];delete H[k.id]}}}function _(k){for(const F in i){const I=i[F],G=k.isInstancedMesh===!0?k.id:0,H=I[G];if(H!==void 0){for(const Z in H){const R=H[Z];for(const z in R)u(R[z].object),delete R[z];delete H[Z]}delete I[G],Object.keys(I).length===0&&delete i[F]}}}function A(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function Um(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let x=0;x<u;x++)h+=c[x];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Im(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==_n&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){const _=f===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==ln&&f!==Zt&&!_&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:S,maxSamples:L,samples:T}}function Fm(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new wn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const x=d.length!==0||h||i!==0||s;return s=h,i=d.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,x){const p=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{const v=r?0:i,C=v*4;let S=m.clippingState||null;l.value=S,S=u(p,h,C,x);for(let L=0;L!==C;++L)S[L]=t[L];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,x,p){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=l.value,p!==!0||g===null){const m=x+M*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,S=x;C!==M;++C,S+=4)a.copy(d[C]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}const _c=256,Om=3,Bm=20,Iu=256,Fu=16,zm=3,km=new K,Hm=new Ve;class Ps{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=km}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,x=l.autoClearDepth,p=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Hm));const g=new ul(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=x,l.autoClearStencil=p,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_c,Hr(e))}_fromTexture(e,t){e.mapping===si||e.mapping===bi?this._setSize(e.image.length===0?_c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Gr(e,!1,!1),i=Math.log2(e)-Om;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gm(),this._integrationMaterial=Vm());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fu);for(let a=0;a<=i;a++){const o=Ps.lodToRoughness(a,i);if(a>i-zm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Iu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wm());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function Gm(){return rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iu}u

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
	`)}function Vm(){return rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function Wm(){return rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bm}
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
	`)}function Xm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,x=!1){return h==null?null:x?a(h):r(h)}function r(h){if(h&&h.isTexture){const x=h.mapping;if(x===Tr||x===wr)if(e.has(h)){const p=e.get(h).texture;return o(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const M=new hl(p.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const x=h.mapping,p=x===Tr||x===wr,M=x===si||x===bi;if(p||M){let g=t.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Ps(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return p&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new Ps(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,x){return x===Tr?h.mapping=si:x===wr&&(h.mapping=bi),h}function l(h){let x=0;const p=6;for(let M=0;M<p;M++)h[M]!==void 0&&x++;return x===p}function c(h){const x=h.target;x.removeEventListener("dispose",c);const p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function u(h){const x=h.target;x.removeEventListener("dispose",u);const p=t.get(x);p!==void 0&&(t.delete(x),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function qm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&zn("WebGLRenderer: "+i+" extension not supported."),s}}}function Ym(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const M=r.get(p);M&&(e.remove(M),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(p){const M=p.attributes;for(const g in M)e.update(M[g],n.ARRAY_BUFFER)}function d(p){const M=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const v=M!==null?M.count:g.count-1,C=g.count>=65535?yu:Su,S=new C(Math.ceil(v/3)*6,1),L=S.array;if(M!==null){const f=M.array;m=M.version;for(let _=0,A=0;_<v;_+=3){const y=f[_+0],k=f[_+1],F=f[_+2];L[A++]=y,L[A++]=k,L[A++]=k,L[A++]=F,L[A++]=F,L[A++]=y}}else{m=g.version;for(let f=0,_=0;f<v;f+=3){const A=f+0,y=f+1,k=f+2;L[_++]=A,L[_++]=y,L[_++]=y,L[_++]=k,L[_++]=k,L[_++]=A}}S.version=m;const T=r.get(p);T&&e.remove(T),r.set(p,S)}function h(p){const M=r.get(p);if(M){const g=p.index;g!==null&&M.version<g.version&&d(p)}else d(p);return r.get(p)}function x(){for(const p in s){const M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:x}}function Km(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,x){x!==0&&(n.drawElementsInstanced(i,h,r,d*a,x),t.update(h,i,x))}function u(d,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,x);let M=0;for(let g=0;g<x;g++)M+=h[g];t.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Zm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jm(n,e,t){const i=new WeakMap,s=new ut;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let y=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var x=y;h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),M===!0&&(S=2),g===!0&&(S=3);let L=o.attributes.position.count*S,T=1;L>e.maxTextureSize&&(T=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const f=new Float32Array(L*T*4*d),_=new _u(f,L,T,d);_.type=Zt,_.needsUpdate=!0;const A=S*4;for(let k=0;k<d;k++){const F=m[k],I=v[k],G=C[k],H=L*T*4*k;for(let Z=0;Z<F.count;Z++){const R=Z*A;p===!0&&(s.fromBufferAttribute(F,Z),f[H+R+0]=s.x,f[H+R+1]=s.y,f[H+R+2]=s.z,f[H+R+3]=0),M===!0&&(s.fromBufferAttribute(I,Z),f[H+R+4]=s.x,f[H+R+5]=s.y,f[H+R+6]=s.z,f[H+R+7]=0),g===!0&&(s.fromBufferAttribute(G,Z),f[H+R+8]=s.x,f[H+R+9]=s.y,f[H+R+10]=s.z,f[H+R+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new we(L,T)},i.set(o,h),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const M=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Jm(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Qm={[Bo]:"LINEAR_TONE_MAPPING",[zo]:"REINHARD_TONE_MAPPING",[ko]:"CINEON_TONE_MAPPING",[Kr]:"ACES_FILMIC_TONE_MAPPING",[Go]:"AGX_TONE_MAPPING",[Vo]:"NEUTRAL_TONE_MAPPING",[Ho]:"CUSTOM_TONE_MAPPING"};function $m(n,e,t,i,s,r){const a=new Ot(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Mt;u.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rt([0,2,0,0,2,0],2));const d=new Cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new xt(u,d),x=new cl(-1,1,1,-1,0,1);let p=null,M=null,g=!1,m,v=null,C=[],S=!1,L=performance.now();this.setSize=function(T,f){a.setSize(T,f),o!==null&&o.setSize(T,f),l!==null&&l.setSize(T,f);for(let _=0;_<C.length;_++){const A=C[_];A.setSize&&A.setSize(T,f)}},this.setEffects=function(T){C=T,S=C.length>0&&C[0].isRenderPass===!0;const f=a.width,_=a.height;C.length>0&&o===null&&(o=new Ot(f,_,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new Ot(f,_,{type:kt,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&C.some(y=>y.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ti(f,_),r===!0&&(c.format=On,c.type=Qi)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let y=0;y<C.length;y++){const k=C[y];k.setSize&&k.setSize(f,_),A&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,f){if(g||T.toneMapping===Hn&&C.length===0)return!1;if(v=f,f!==null){const _=f.width,A=f.height;(a.width!==_||a.height!==A)&&this.setSize(_,A)}return S===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Hn,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=m,g=!0;const f=performance.now(),_=(f-L)/1e3;L=f;let A=a,y=o;for(let k=0;k<C.length;k++){const F=C[k];F.enabled!==!1&&(F.render(T,y,A,_),F.needsSwap!==!1&&(A=y,y=y===o?l:o))}if(p!==T.outputColorSpace||M!==T.toneMapping){p=T.outputColorSpace,M=T.toneMapping,d.defines={},Qe.getTransfer(p)===ct&&(d.defines.SRGB_TRANSFER="");const k=Qm[M];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(v),T.render(h,x),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Ou=new Ft,Bu=new Ti(1,1),zu=new wu(1),ku=new _u,Hu=new ff,Gu=new Eu,Mc=[],Sc=[],yc=new Float32Array(16),bc=new Float32Array(9),Ec=new Float32Array(4);function as(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Mc[s];if(r===void 0&&(r=new Float32Array(s),Mc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jr(n,e){let t=Sc[e];t===void 0&&(t=new Int32Array(e),Sc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function eg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function sg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Ec.set(i),n.uniformMatrix2fv(this.addr,!1,Ec),Ut(t,i)}}function rg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;bc.set(i),n.uniformMatrix3fv(this.addr,!1,bc),Ut(t,i)}}function ag(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;yc.set(i),n.uniformMatrix4fv(this.addr,!1,yc),Ut(t,i)}}function og(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function hg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function Jr(n){return n.version===0&&(n.compareFunction=mu,n.needsUpdate=!0),n}function mg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jr(Bu):r=Ou,t.setTexture2D(e||r,s)}function gg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hu,s)}function xg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jr(zu):r=Gu,t.setTextureCube(e||r,s)}function vg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ku,s)}function _g(n){switch(n){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return ug;case 5125:return hg;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return vg}}function Mg(n,e){n.uniform1fv(this.addr,e)}function Sg(n,e){const t=as(e,this.size,2);n.uniform2fv(this.addr,t)}function yg(n,e){const t=as(e,this.size,3);n.uniform3fv(this.addr,t)}function bg(n,e){const t=as(e,this.size,4);n.uniform4fv(this.addr,t)}function Eg(n,e){const t=as(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tg(n,e){const t=as(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wg(n,e){const t=as(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ag(n,e){n.uniform1iv(this.addr,e)}function Rg(n,e){n.uniform2iv(this.addr,e)}function Cg(n,e){n.uniform3iv(this.addr,e)}function Pg(n,e){n.uniform4iv(this.addr,e)}function Lg(n,e){n.uniform1uiv(this.addr,e)}function Dg(n,e){n.uniform2uiv(this.addr,e)}function Ng(n,e){n.uniform3uiv(this.addr,e)}function Ug(n,e){n.uniform4uiv(this.addr,e)}function Ig(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Jr(Bu):a=Ou;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fg(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Hu,r[a])}function Og(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Jr(zu):a=Gu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Bg(n,e,t){const i=this.cache,s=e.length,r=jr(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ku,r[a])}function zg(n){switch(n){case 5126:return Mg;case 35664:return Sg;case 35665:return yg;case 35666:return bg;case 35674:return Eg;case 35675:return Tg;case 35676:return wg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}class kg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_g(t.type)}}class Hg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zg(t.type)}}class Gg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function Tc(n,e){n.seq.push(e),n.map[e.id]=e}function Vg(n,e,t){const i=n.name,s=i.length;for(wa.lastIndex=0;;){const r=wa.exec(i),a=wa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tc(t,c===void 0?new kg(o,n,e):new Hg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Gg(o),Tc(t,d)),t=d}}}class Dr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Vg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function wc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Wg=37297;let Xg=0;function qg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ac=new We;function Yg(n){Qe._getMatrix(Ac,Qe.workingColorSpace,n);const e=`mat3( ${Ac.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case zr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qg(n.getShaderSource(e),o)}else return r}function Kg(n,e){const t=Yg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Zg={[Bo]:"Linear",[zo]:"Reinhard",[ko]:"Cineon",[Kr]:"ACESFilmic",[Go]:"AgX",[Vo]:"Neutral",[Ho]:"Custom"};function jg(n,e){const t=Zg[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pr=new K;function Jg(){Qe.getLuminanceCoefficients(pr);const n=pr.x.toFixed(4),e=pr.y.toFixed(4),t=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function $g(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vs(n){return n!==""}function Cc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(n){return n.replace(t0,n0)}function n0(n,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ao(t)}const i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(n){return n.replace(i0,s0)}function s0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const r0={[Ms]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function a0(n){return r0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const o0={[bi]:"ENVMAP_MODE_REFRACTION"};function l0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":o0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const c0={[ru]:"ENVMAP_BLENDING_MULTIPLY",[Ch]:"ENVMAP_BLENDING_MIX",[Ph]:"ENVMAP_BLENDING_ADD"};function u0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":c0[n.combine]||"ENVMAP_BLENDING_NONE"}function h0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=a0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=l0(t),d=u0(t),h=Qg(t),x=$g(r),p=s.createProgram();let M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(vs).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(vs).join(`
`),g.length>0&&(g+=`
`)):(M=[Dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),g=[Dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Hn?jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Kg("linearToOutputTexel",t.outputColorSpace),Jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),a=Ao(a),a=Cc(a,t),a=Pc(a,t),o=Ao(o),o=Cc(o,t),o=Pc(o,t),a=Lc(a),o=Lc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+M+a,C=m+g+o,S=wc(s,s.VERTEX_SHADER,v),L=wc(s,s.FRAGMENT_SHADER,C);s.attachShader(p,S),s.attachShader(p,L),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(y){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(L)||"",G=k.trim(),H=F.trim(),Z=I.trim();let R=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,L);else{const V=Rc(s,S,"vertex"),Y=Rc(s,L,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+G+`
`+V+`
`+Y)}else G!==""?Ge("WebGLProgram: Program Info Log:",G):(H===""||Z==="")&&(z=!1);z&&(y.diagnostics={runnable:R,programLog:G,vertexShader:{log:H,prefix:M},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(S),s.deleteShader(L),f=new Dr(s,p),_=e0(s,p)}let f;this.getUniforms=function(){return f===void 0&&T(this),f};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,Wg)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=L,this}let f0=0;class d0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new p0(e),t.set(e,i)),i}}class p0{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}}function m0(n){return n===ri||n===Fr||n===Or}function g0(n,e,t,i,s,r){const a=new el,o=new d0,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return l.add(f),f===0?"uv":`uv${f}`}function p(f,_,A,y,k,F){const I=y.fog,G=k.geometry,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?y.environment:null,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,R=e.get(f.envMap||H,Z),z=h[f.type];let V=i.precision;f.precision!==null&&(V=i.getMaxPrecision(f.precision),V!==f.precision&&Ge("WebGLProgram.getParameters:",f.precision,"not supported, using",V,"instead."));const Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=Y!==void 0?Y.length:0;let ae=0;G.morphAttributes.position!==void 0&&(ae=1),G.morphAttributes.normal!==void 0&&(ae=2),G.morphAttributes.color!==void 0&&(ae=3);let de,J,pe,me;if(z){const be=An[z];de=be.vertexShader,J=be.fragmentShader}else{de=f.vertexShader,J=f.fragmentShader;const be=o.getVertexShaderStage(f),qe=o.getFragmentShaderStage(f);o.update(f,be,qe),pe=be.id,me=qe.id}const ye=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),ge=k.isInstancedMesh===!0,Pe=k.isBatchedMesh===!0,ce=!!f.map,Le=!!f.matcap,Ae=!!R,Ue=Ae&&R.isPMREMTexture===!0,ke=!!f.aoMap,ve=!!f.lightMap,pt=!!f.bumpMap&&f.wireframe===!1,et=!!f.normalMap,He=!!f.displacementMap,ht=!!f.emissiveMap,Pt=!!f.metalnessMap,St=!!f.roughnessMap,Xe=f.anisotropy>0,q=f.clearcoat>0,wt=f.diffuseRoughness>0,ft=f.dispersion>0,$e=f.retroreflectivity>0,xe=f.iridescence>0,dt=f.sheen>0,Ie=f.transmission>0,Oe=Xe&&!!f.anisotropyMap,N=q&&!!f.clearcoatMap,b=q&&!!f.clearcoatNormalMap,Q=q&&!!f.clearcoatRoughnessMap,he=wt&&!!f.diffuseRoughnessMap,E=xe&&!!f.iridescenceMap,O=xe&&!!f.iridescenceThicknessMap,P=dt&&!!f.sheenColorMap,B=dt&&!!f.sheenRoughnessMap,U=!!f.specularMap,W=!!f.specularColorMap,ee=!!f.specularIntensityMap,D=Ie&&!!f.transmissionMap,j=Ie&&!!f.thicknessMap,se=!!f.gradientMap,ie=!!f.alphaMap,fe=f.alphaTest>0,le=!!f.alphaHash,Se=!!f.extensions;let oe=Hn;f.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(oe=n.toneMapping);const Be=Ue?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,De={shaderID:z,shaderType:f.type,shaderName:f.name,vertexShader:de,fragmentShader:J,defines:f.defines,customVertexShaderID:pe,customFragmentShaderID:me,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:V,batching:Pe,batchingColor:Pe&&k._colorsTexture!==null,instancing:ge,instancingColor:ge&&k.instanceColor!==null,instancingMorph:ge&&k.morphTexture!==null,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ce,matcap:Le,envMap:Ae,envMapMode:Ae&&R.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?Be.length-1:null,envMapSize:Ue?Be[0].width:null,aoMap:ke,lightMap:ve,bumpMap:pt,normalMap:et,displacementMap:He,emissiveMap:ht,normalMapObjectSpace:et&&f.normalMapType===Nh,normalMapTangentSpace:et&&f.normalMapType===Eo,packedNormalMap:et&&f.normalMapType===Eo&&m0(f.normalMap.format),metalnessMap:Pt,roughnessMap:St,anisotropy:Xe,anisotropyMap:Oe,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:Q,diffuseRoughness:wt,diffuseRoughnessMap:he,dispersion:ft,retroreflection:$e,iridescence:xe,iridescenceMap:E,iridescenceThicknessMap:O,sheen:dt,sheenColorMap:P,sheenRoughnessMap:B,specularMap:U,specularColorMap:W,specularIntensityMap:ee,transmission:Ie,transmissionMap:D,thicknessMap:j,gradientMap:se,opaque:f.transparent===!1&&f.blending===Ss&&f.alphaToCoverage===!1,alphaMap:ie,alphaTest:fe,alphaHash:le,combine:f.combine,mapUv:ce&&x(f.map.channel),aoMapUv:ke&&x(f.aoMap.channel),lightMapUv:ve&&x(f.lightMap.channel),bumpMapUv:pt&&x(f.bumpMap.channel),normalMapUv:et&&x(f.normalMap.channel),displacementMapUv:He&&x(f.displacementMap.channel),emissiveMapUv:ht&&x(f.emissiveMap.channel),metalnessMapUv:Pt&&x(f.metalnessMap.channel),roughnessMapUv:St&&x(f.roughnessMap.channel),anisotropyMapUv:Oe&&x(f.anisotropyMap.channel),clearcoatMapUv:N&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:E&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:O&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:P&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:B&&x(f.sheenRoughnessMap.channel),specularMapUv:U&&x(f.specularMap.channel),specularColorMapUv:W&&x(f.specularColorMap.channel),specularIntensityMapUv:ee&&x(f.specularIntensityMap.channel),transmissionMapUv:D&&x(f.transmissionMap.channel),thicknessMapUv:j&&x(f.thicknessMap.channel),alphaMapUv:ie&&x(f.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(et||Xe),vertexNormals:!!G.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(ce||ie),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||G.attributes.normal===void 0&&et===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ae,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:ce&&f.map.isVideoTexture===!0&&Qe.getTransfer(f.map.colorSpace)===ct,decodeVideoTextureEmissive:ht&&f.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(f.emissiveMap.colorSpace)===ct,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===zt,flipSided:f.side===jt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Se&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&f.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function M(f){const _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(const A in f.defines)_.push(A),_.push(f.defines[A]);return f.isRawShaderMaterial===!1&&(g(_,f),m(_,f)),_.push(f.customProgramCacheKey),_.join()}function g(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapPMREM),f.push(_.envMapMaxLod),f.push(_.envMapSize),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.diffuseRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.numSunLights),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numSunLightShadows),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbeGrids),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}function m(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){const _=h[f.type];let A;if(_){const y=An[_];A=ii.clone(y.uniforms)}else A=f.uniforms;return A}function C(f,_){let A=u.get(_);return A!==void 0?++A.usedTimes:(A=new h0(n,_,f,s),c.push(A),u.set(_,A)),A}function S(f){if(--f.usedTimes===0){const _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function L(f){o.remove(f)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:v,acquireProgram:C,releaseProgram:S,releaseShaderCache:L,programs:c,dispose:T}}function x0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function v0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Nc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function o(h,x,p,M,g,m){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:x,material:p,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:g,group:m},n[e]=v):(v.id=h.id,v.object=h,v.geometry=x,v.material=p,v.materialVariant=a(h),v.groupOrder=M,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function l(h,x,p,M,g,m,v){v.reversedDepth===!0&&(g=-g);const C=o(h,x,p,M,g,m);p.transmission>0?i.push(C):p.transparent===!0?s.push(C):t.push(C)}function c(h,x,p,M,g,m){const v=o(h,x,p,M,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,x){t.length>1&&t.sort(h||v0),i.length>1&&i.sort(x||Nc),s.length>1&&s.sort(x||Nc)}function d(){for(let h=e,x=n.length;h<x;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function _0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Uc,n.set(i,[a])):s>=r.length?(a=new Uc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function M0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Ve};break;case"SpotLight":t={position:new K,direction:new K,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function S0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let y0=0;function b0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function E0(n){const e=new M0,t=S0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new nt,a=new nt;function o(c){let u=0,d=0,h=0,x=0,p=0,M=0,g=0,m=0,v=0,C=0,S=0,L=0,T=0,f=0,_=0,A=0;c.sort(b0);for(let k=0,F=c.length;k<F;k++){const I=c[k],G=I.color,H=I.intensity,Z=I.distance;let R=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ri?R=I.shadow.map.texture:R=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=G.r*H,d+=G.g*H,h+=G.b*H;else if(I.isSunLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=R;const re=V.getViewportCount();for(let ae=0;ae<re;ae++)i.sunShadowMatrix[M+ae]=V.getMatrix(ae),i.sunShadowCascade[M+ae]=V._cascadeData[ae];M+=re,p++}i.sun[x]=z,x++}else if(I.isDirectionalLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=R,i.directionalShadowMatrix[g]=I.shadow.matrix,L++}i.directional[g]=z,g++}else if(I.isSpotLight){const z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(G).multiplyScalar(H),z.distance=Z,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[v]=z;const V=I.shadow;if(I.map&&(i.spotLightMap[_]=I.map,_++,V.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=V.matrix,I.castShadow){const Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=R,f++}v++}else if(I.isRectAreaLight){const z=e.get(I);z.color.copy(G).multiplyScalar(H),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[C]=z,C++}else if(I.isPointLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=R,i.pointShadowMatrix[m]=I.shadow.matrix,T++}i.point[m]=z,m++}else if(I.isHemisphereLight){const z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(H),z.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[S]=z,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const y=i.hash;(y.sunLength!==x||y.directionalLength!==g||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==C||y.hemiLength!==S||y.numSunShadows!==p||y.numDirectionalShadows!==L||y.numPointShadows!==T||y.numSpotShadows!==f||y.numSpotMaps!==_)&&(i.sun.length=x,i.directional.length=g,i.spot.length=v,i.rectArea.length=C,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+_-A,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=A,y.sunLength=x,y.directionalLength=g,y.pointLength=m,y.spotLength=v,y.rectAreaLength=C,y.hemiLength=S,y.numSunShadows=p,y.numDirectionalShadows=L,y.numPointShadows=T,y.numSpotShadows=f,y.numSpotMaps=_,i.version=y0++)}function l(c,u){let d=0,h=0,x=0,p=0,M=0,g=0;const m=u.matrixWorldInverse;for(let v=0,C=c.length;v<C;v++){const S=c[v];if(S.isSunLight){const L=i.sun[d];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(m),d++}else if(S.isDirectionalLight){const L=i.directional[h];L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(m),h++}else if(S.isSpotLight){const L=i.spot[p];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(m),L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const L=i.rectArea[M];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const L=i.point[x];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(m),x++}else if(S.isHemisphereLight){const L=i.hemi[g];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Ic(n){const e=new E0(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function T0(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ic(n),e.set(s,[o])):r>=a.length?(o=new Ic(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`,R0=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],C0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Fc=new nt,ps=new K,Aa=new K;function P0(n,e,t){let i=new Cs;const s=new we,r=new we,a=new ut,o=new Uf,l=new If,c={},u=t.maxTextureSize,d={[yi]:jt,[jt]:yi,[zt]:zt},h=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:w0,fragmentShader:A0}),x=h.clone();x.defines.HORIZONTAL_PASS=1;const p=new Mt;p.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new xt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let m=this.type;this.render=function(T,f,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===uh&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);const A=n.getRenderTarget(),y=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Si),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=m!==this.type;I&&f.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=T.length;G<H;G++){const Z=T[G],R=Z.shadow;if(R===void 0){Ge("WebGLShadowMap:",Z,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);const z=R.getFrameExtents();s.multiply(z),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,R.mapSize.y=r.y));const V=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=V,R.map===null||I===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===xs){if(Z.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Ot(s.x,s.y,{format:ri,type:kt,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),R.map.texture.name=Z.name+".shadowMap",R.map.depthTexture=new Ti(s.x,s.y,Zt),R.map.depthTexture.name=Z.name+".shadowMapDepth",R.map.depthTexture.format=Wn,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=_t,R.map.depthTexture.magFilter=_t}else Z.isPointLight?(R.map=new hl(s.x),R.map.depthTexture=new wu(s.x,Cn)):(R.map=new Ot(s.x,s.y),R.map.depthTexture=new Ti(s.x,s.y,Cn)),R.map.depthTexture.name=Z.name+".shadowMap",R.map.depthTexture.format=Wn,this.type===Ms?(R.map.depthTexture.compareFunction=V?pu:du,R.map.depthTexture.minFilter=Xt,R.map.depthTexture.magFilter=Xt):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=_t,R.map.depthTexture.magFilter=_t);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);const Y=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();Z.isPointLight!==!0&&R.updateMatrices(Z,_);const re=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:_.layers;for(let ae=0;ae<Y;ae++){const de=R.getCamera(ae);if(Z.isPointLight){const J=R.camera,pe=R.matrix,me=Z.distance||J.far;me!==J.far&&(J.far=me,J.updateProjectionMatrix()),ps.setFromMatrixPosition(Z.matrixWorld),J.position.copy(ps),Aa.copy(J.position),Aa.add(R0[ae]),J.up.copy(C0[ae]),J.lookAt(Aa),J.updateMatrixWorld(),pe.makeTranslation(-ps.x,-ps.y,-ps.z),Fc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Fc,J.coordinateSystem,J.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(R.map),n.clear());const J=R.getViewport(ae);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}i=R.getFrustum(ae),S(f,_,de,Z,re,this.type)}R.isPointLightShadow!==!0&&this.type===xs&&v(R,_),R.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,y,k)};function v(T,f){const _=e.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ot(s.x,s.y,{format:ri,type:kt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(f,null,_,h,M,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(f,null,_,x,M,null)}function C(T,f,_,A){let y=null;const k=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)y=k;else if(y=_.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const F=y.uuid,I=f.uuid;let G=c[F];G===void 0&&(G={},c[F]=G);let H=G[I];H===void 0&&(H=y.clone(),G[I]=H,f.addEventListener("dispose",L)),y=H}if(y.visible=f.visible,y.wireframe=f.wireframe,A===xs?y.side=f.shadowSide!==null?f.shadowSide:f.side:y.side=f.shadowSide!==null?f.shadowSide:d[f.side],y.alphaMap=f.alphaMap,y.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,y.map=f.map,y.clipShadows=f.clipShadows,y.clippingPlanes=f.clippingPlanes,y.clipIntersection=f.clipIntersection,y.displacementMap=f.displacementMap,y.displacementScale=f.displacementScale,y.displacementBias=f.displacementBias,y.wireframeLinewidth=f.wireframeLinewidth,y.linewidth=f.linewidth,_.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=n.properties.get(y);F.light=_}return y}function S(T,f,_,A,y,k){if(T.visible===!1)return;if(T.layers.test(y)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===xs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);const G=e.update(T),H=T.material;if(Array.isArray(H)){const Z=G.groups;for(let R=0,z=Z.length;R<z;R++){const V=Z[R],Y=H[V.materialIndex];if(Y&&Y.visible){const re=C(T,Y,A,k);T.onBeforeShadow(n,T,f,_,G,re,V),n.renderBufferDirect(_,null,G,re,T,V),T.onAfterShadow(n,T,f,_,G,re,V)}}}else if(H.visible){const Z=C(T,H,A,k);T.onBeforeShadow(n,T,f,_,G,Z,null),n.renderBufferDirect(_,null,G,Z,T,null),T.onAfterShadow(n,T,f,_,G,Z,null)}}const I=T.children;for(let G=0,H=I.length;G<H;G++)S(I[G],f,_,A,y,k)}function L(T){T.target.removeEventListener("dispose",L);for(const _ in c){const A=c[_],y=T.target.uuid;y in A&&(A[y].dispose(),delete A[y])}}}function L0(n,e){function t(){let D=!1;const j=new ut;let se=null;const ie=new ut(0,0,0,0);return{setMask:function(fe){se!==fe&&!D&&(n.colorMask(fe,fe,fe,fe),se=fe)},setLocked:function(fe){D=fe},setClear:function(fe,le,Se,oe,Be){Be===!0&&(fe*=oe,le*=oe,Se*=oe),j.set(fe,le,Se,oe),ie.equals(j)===!1&&(n.clearColor(fe,le,Se,oe),ie.copy(j))},reset:function(){D=!1,se=null,ie.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,se=null,ie=null,fe=null;return{setReversed:function(le){if(j!==le){const Se=e.get("EXT_clip_control");le?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),j=le;const oe=fe;fe=null,this.setClear(oe)}},getReversed:function(){return j},setTest:function(le){le?ue(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(le){se!==le&&!D&&(n.depthMask(le),se=le)},setFunc:function(le){if(j&&(le=Wh[le]),ie!==le){switch(le){case Ba:n.depthFunc(n.NEVER);break;case za:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Ga:n.depthFunc(n.GEQUAL);break;case Va:n.depthFunc(n.GREATER);break;case Wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=le}},setLocked:function(le){D=le},setClear:function(le){fe!==le&&(fe=le,j&&(le=1-le),n.clearDepth(le))},reset:function(){D=!1,se=null,ie=null,fe=null,j=!1}}}function s(){let D=!1,j=null,se=null,ie=null,fe=null,le=null,Se=null,oe=null,Be=null;return{setTest:function(De){D||(De?ue(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(De){j!==De&&!D&&(n.stencilMask(De),j=De)},setFunc:function(De,be,qe){(se!==De||ie!==be||fe!==qe)&&(n.stencilFunc(De,be,qe),se=De,ie=be,fe=qe)},setOp:function(De,be,qe){(le!==De||Se!==be||oe!==qe)&&(n.stencilOp(De,be,qe),le=De,Se=be,oe=qe)},setLocked:function(De){D=De},setClear:function(De){Be!==De&&(n.clearStencil(De),Be=De)},reset:function(){D=!1,j=null,se=null,ie=null,fe=null,le=null,Se=null,oe=null,Be=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},x=new WeakMap,p=[],M=null,g=!1,m=null,v=null,C=null,S=null,L=null,T=null,f=null,_=new Ve(0,0,0),A=0,y=!1,k=null,F=null,I=null,G=null,H=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let R=!1,z=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),R=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),R=z>=2);let Y=null,re={};const ae=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),J=new ut().fromArray(ae),pe=new ut().fromArray(de);function me(D,j,se,ie){const fe=new Uint8Array(4),le=n.createTexture();n.bindTexture(D,le),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<se;Se++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(j+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return le}const ye={};ye[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(Es),et(!1),He(Ll),ue(n.CULL_FACE),ve(Si);function ue(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function ge(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Pe(D,j){return D===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[D]===j?!1:(n.bindFramebuffer(D,j),h[D]=j,!0)}function ce(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),h[D]||null}function Le(D,j){let se=p,ie=!1;if(D){se=x.get(j),se===void 0&&(se=[],x.set(j,se));const fe=D.textures;if(se.length!==fe.length||se[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Se=fe.length;le<Se;le++)se[le]=n.COLOR_ATTACHMENT0+le;se.length=fe.length,ie=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ie=!0);ie&&n.drawBuffers(se)}function Ae(D){return M!==D?(n.useProgram(D),M=D,!0):!1}const Ue={[qi]:n.FUNC_ADD,[fh]:n.FUNC_SUBTRACT,[dh]:n.FUNC_REVERSE_SUBTRACT};Ue[ph]=n.MIN,Ue[mh]=n.MAX;const ke={[gh]:n.ZERO,[xh]:n.ONE,[vh]:n.SRC_COLOR,[iu]:n.SRC_ALPHA,[Eh]:n.SRC_ALPHA_SATURATE,[yh]:n.DST_COLOR,[Mh]:n.DST_ALPHA,[_h]:n.ONE_MINUS_SRC_COLOR,[su]:n.ONE_MINUS_SRC_ALPHA,[bh]:n.ONE_MINUS_DST_COLOR,[Sh]:n.ONE_MINUS_DST_ALPHA,[Th]:n.CONSTANT_COLOR,[wh]:n.ONE_MINUS_CONSTANT_COLOR,[Ah]:n.CONSTANT_ALPHA,[Rh]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(D,j,se,ie,fe,le,Se,oe,Be,De){if(D===Si){g===!0&&(ge(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),D!==hh){if(D!==m||De!==y){if((v!==qi||L!==qi)&&(n.blendEquation(n.FUNC_ADD),v=qi,L=qi),De)switch(D){case Ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oa:n.blendFunc(n.ONE,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",D);break}else switch(D){case Ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dl:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",D);break}C=null,S=null,T=null,f=null,_.set(0,0,0),A=0,m=D,y=De}return}fe=fe||j,le=le||se,Se=Se||ie,(j!==v||fe!==L)&&(n.blendEquationSeparate(Ue[j],Ue[fe]),v=j,L=fe),(se!==C||ie!==S||le!==T||Se!==f)&&(n.blendFuncSeparate(ke[se],ke[ie],ke[le],ke[Se]),C=se,S=ie,T=le,f=Se),(oe.equals(_)===!1||Be!==A)&&(n.blendColor(oe.r,oe.g,oe.b,Be),_.copy(oe),A=Be),m=D,y=!1}function pt(D,j){D.side===zt?ge(n.CULL_FACE):ue(n.CULL_FACE);let se=D.side===jt;j&&(se=!se),et(se),D.blending===Ss&&D.transparent===!1?ve(Si):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const ie=D.stencilWrite;o.setTest(ie),ie&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Pt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){k!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),k=D)}function He(D){D!==lh?(ue(n.CULL_FACE),D!==F&&(D===Ll?n.cullFace(n.BACK):D===ch?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),F=D}function ht(D){D!==I&&(R&&n.lineWidth(D),I=D)}function Pt(D,j,se){D?(ue(n.POLYGON_OFFSET_FILL),(G!==j||H!==se)&&(G=j,H=se,a.getReversed()&&(j=-j,se=-se),n.polygonOffset(j,se))):ge(n.POLYGON_OFFSET_FILL)}function St(D){D?ue(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function Xe(D){D===void 0&&(D=n.TEXTURE0+Z-1),Y!==D&&(n.activeTexture(D),Y=D)}function q(D,j,se){se===void 0&&(Y===null?se=n.TEXTURE0+Z-1:se=Y);let ie=re[se];ie===void 0&&(ie={type:void 0,texture:void 0},re[se]=ie),(ie.type!==D||ie.texture!==j)&&(Y!==se&&(n.activeTexture(se),Y=se),n.bindTexture(D,j||ye[D]),ie.type=D,ie.texture=j)}function wt(){const D=re[Y];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ft(){try{n.compressedTexImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function xe(){try{n.texSubImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function dt(){try{n.texSubImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function Ie(){try{n.compressedTexSubImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function N(){try{n.texStorage2D(...arguments)}catch(D){it("WebGLState:",D)}}function b(){try{n.texStorage3D(...arguments)}catch(D){it("WebGLState:",D)}}function Q(){try{n.texImage2D(...arguments)}catch(D){it("WebGLState:",D)}}function he(){try{n.texImage3D(...arguments)}catch(D){it("WebGLState:",D)}}function E(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function O(D,j){d[D]!==j&&(n.pixelStorei(D,j),d[D]=j)}function P(D){J.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function B(D){pe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),pe.copy(D))}function U(D,j){let se=c.get(j);se===void 0&&(se=new WeakMap,c.set(j,se));let ie=se.get(D);ie===void 0&&(ie=n.getUniformBlockIndex(j,D.name),n.uniformBlockBinding(j,ie,ie),se.set(D,ie))}function W(D,j,se){const fe=c.get(j).get(D);l[fe]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,se),l[fe]=se)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},Y=null,re={},h={},l={},x=new WeakMap,p=[],M=null,g=!1,m=null,v=null,C=null,S=null,L=null,T=null,f=null,_=new Ve(0,0,0),A=0,y=!1,k=null,F=null,I=null,G=null,H=null,J.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:ge,bindFramebuffer:Pe,getBoundFramebuffer:ce,drawBuffers:Le,useProgram:Ae,setBlending:ve,setMaterial:pt,setFlipSided:et,setCullFace:He,setLineWidth:ht,setPolygonOffset:Pt,setScissorTest:St,activeTexture:Xe,bindTexture:q,unbindTexture:wt,compressedTexImage2D:ft,compressedTexImage3D:$e,texImage2D:Q,texImage3D:he,pixelStorei:O,getParameter:E,updateUBOMapping:U,uniformBlockBinding:W,texStorage2D:N,texStorage3D:b,texSubImage2D:xe,texSubImage3D:dt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Oe,scissor:P,viewport:B,reset:ee}}function D0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,u=new WeakMap,d=new Set;let h;const x=new WeakMap,p=new Set,M=new FinalizationRegistry(N=>p.delete(N));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,b){return g?new OffscreenCanvas(N,b):kr("canvas")}function v(N,b,Q){let he=1;const E=Oe(N);if((E.width>Q||E.height>Q)&&(he=Q/Math.max(E.width,E.height)),he<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const O=Math.floor(he*E.width),P=Math.floor(he*E.height);h===void 0&&(h=m(O,P));const B=b?m(O,P):h;return B.width=O,B.height=P,B.getContext("2d").drawImage(N,0,0,O,P),Ge("WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+O+"x"+P+")."),B}else return"data"in N&&Ge("WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),N;return N}function C(N){return N.type===Zt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){n.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(N,b,Q,he,E,O=!1){if(N!==null){if(n[N]!==void 0)return n[N];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let P;he&&(P=e.get("EXT_texture_norm16"),P||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=b;if(b===n.RED&&(Q===n.FLOAT&&(B=n.R32F),Q===n.HALF_FLOAT&&(B=n.R16F),Q===n.UNSIGNED_BYTE&&(B=n.R8),Q===n.UNSIGNED_SHORT&&P&&(B=P.R16_EXT),Q===n.SHORT&&P&&(B=P.R16_SNORM_EXT)),b===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(B=n.R8UI),Q===n.UNSIGNED_SHORT&&(B=n.R16UI),Q===n.UNSIGNED_INT&&(B=n.R32UI),Q===n.BYTE&&(B=n.R8I),Q===n.SHORT&&(B=n.R16I),Q===n.INT&&(B=n.R32I)),b===n.RG&&(Q===n.FLOAT&&(B=n.RG32F),Q===n.HALF_FLOAT&&(B=n.RG16F),Q===n.UNSIGNED_BYTE&&(B=n.RG8),Q===n.UNSIGNED_SHORT&&P&&(B=P.RG16_EXT),Q===n.SHORT&&P&&(B=P.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(B=n.RG8UI),Q===n.UNSIGNED_SHORT&&(B=n.RG16UI),Q===n.UNSIGNED_INT&&(B=n.RG32UI),Q===n.BYTE&&(B=n.RG8I),Q===n.SHORT&&(B=n.RG16I),Q===n.INT&&(B=n.RG32I)),b===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(B=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(B=n.RGB16UI),Q===n.UNSIGNED_INT&&(B=n.RGB32UI),Q===n.BYTE&&(B=n.RGB8I),Q===n.SHORT&&(B=n.RGB16I),Q===n.INT&&(B=n.RGB32I)),b===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(B=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(B=n.RGBA16UI),Q===n.UNSIGNED_INT&&(B=n.RGBA32UI),Q===n.BYTE&&(B=n.RGBA8I),Q===n.SHORT&&(B=n.RGBA16I),Q===n.INT&&(B=n.RGBA32I)),b===n.RGB&&(Q===n.UNSIGNED_SHORT&&P&&(B=P.RGB16_EXT),Q===n.SHORT&&P&&(B=P.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(B=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(B=n.R11F_G11F_B10F)),b===n.RGBA){const U=O?zr:Qe.getTransfer(E);Q===n.FLOAT&&(B=n.RGBA32F),Q===n.HALF_FLOAT&&(B=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(B=U===ct?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&P&&(B=P.RGBA16_EXT),Q===n.SHORT&&P&&(B=P.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(B=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(B=n.RGB5_A1)}return(B===n.R16F||B===n.R32F||B===n.RG16F||B===n.RG32F||B===n.RGBA16F||B===n.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function f(N,b){let Q;return N?b===null||b===Cn||b===Qi?Q=n.DEPTH24_STENCIL8:b===Zt?Q=n.DEPTH32F_STENCIL8:b===Ts&&(Q=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cn||b===Qi?Q=n.DEPTH_COMPONENT24:b===Zt?Q=n.DEPTH_COMPONENT32F:b===Ts&&(Q=n.DEPTH_COMPONENT16),Q}function _(N,b){return C(N)===!0||N.isFramebufferTexture&&N.minFilter!==_t&&N.minFilter!==Xt?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function A(N){const b=new WeakRef(N);i.get(N).__ref=b,p.add(b),M.register(N,b,b)}function y(N){const b=i.get(N).__ref;b!==void 0&&(p.delete(b),M.unregister(b))}function k(N){I(N.target)}function F(N){G(N.target)}function I(N){N.removeEventListener("dispose",k),y(N),Z(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function G(N){N.removeEventListener("dispose",F),y(N),z(N)}function H(){for(const N of p){const b=N.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):I(b))}p.clear(),d.clear()}function Z(N){const b=i.get(N);if(b.__webglInit===void 0)return;const Q=N.source,he=x.get(Q);if(he){const E=he[b.__cacheKey];E.usedTimes--,E.usedTimes===0&&R(N),Object.keys(he).length===0&&x.delete(Q)}i.remove(N)}function R(N){const b=i.get(N);n.deleteTexture(b.__webglTexture);const Q=N.source,he=x.get(Q);delete he[b.__cacheKey],a.memory.textures--}function z(N){const b=i.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();const Q=N.depthTexture;if(Q&&Q.renderTarget===N&&I(Q),N.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(b.__webglFramebuffer[E]))for(let O=0;O<b.__webglFramebuffer[E].length;O++)n.deleteFramebuffer(b.__webglFramebuffer[E][O]);else n.deleteFramebuffer(b.__webglFramebuffer[E]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[E])}else{if(Array.isArray(b.__webglFramebuffer))for(let E=0;E<b.__webglFramebuffer.length;E++)n.deleteFramebuffer(b.__webglFramebuffer[E]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let E=0;E<b.__webglColorRenderbuffer.length;E++)b.__webglColorRenderbuffer[E]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[E]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const he=N.textures;for(let E=0,O=he.length;E<O;E++){const P=i.get(he[E]);P.__webglTexture&&(n.deleteTexture(P.__webglTexture),a.memory.textures--),i.remove(he[E])}i.remove(N)}let V=0;function Y(){V=0}function re(){return V}function ae(N){V=N}function de(){const N=V;return N>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function J(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function pe(N,b){const Q=i.get(N);if(N.isVideoTexture&&dt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Q.__version!==N.version){const he=N.image;if(he===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Q,N,b);return}}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+b)}function me(N,b){const Q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){ve(Q,N,b);return}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+b)}function ye(N,b){const Q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){ve(Q,N,b);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+b)}function ue(N,b){const Q=i.get(N);if(N.version>0&&Q.__version!==N.version){pt(Q,N,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+b)}const ge={[Xa]:n.REPEAT,[Bn]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},Pe={[_t]:n.NEAREST,[ta]:n.NEAREST_MIPMAP_NEAREST,[Ul]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[Lh]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},ce={[Ih]:n.NEVER,[mu]:n.ALWAYS,[Fh]:n.LESS,[du]:n.LEQUAL,[Oh]:n.EQUAL,[pu]:n.GEQUAL,[Bh]:n.GREATER,[zh]:n.NOTEQUAL};function Le(N,b){let Q=b.magFilter,he=b.minFilter;if(b.type===Zt&&b.format!==Wn&&b.format!==On&&e.has("OES_texture_float_linear")===!1&&((Q!==_t||he!==_t&&he!==ta)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=_t,he=he!==_t&&he!==Xt&&b.mipmaps.length>0?ta:_t),n.texParameteri(N,n.TEXTURE_WRAP_S,ge[b.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,ge[b.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,ge[b.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Pe[Q]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Pe[he]),b.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_t||b.minFilter!==Ul&&b.minFilter!==Ei||b.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const E=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ae(N,b){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",k),A(b));const he=b.source;let E=x.get(he);E===void 0&&(E={},x.set(he,E));const O=J(b);if(O!==N.__cacheKey){E[O]===void 0&&(E[O]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),E[O].usedTimes++;const P=E[N.__cacheKey];P!==void 0&&(E[N.__cacheKey].usedTimes--,P.usedTimes===0&&R(b)),N.__cacheKey=O,N.__webglTexture=E[O].texture}return Q}function Ue(N,b,Q){return Math.floor(Math.floor(N/Q)/b)}function ke(N,b,Q,he){const O=N.updateRanges;if(O.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,Q,he,b.data);else{O.sort((ee,D)=>ee.start-D.start);let P=0;for(let ee=1;ee<O.length;ee++){const D=O[P],j=O[ee],se=D.start+D.count,ie=Ue(j.start,b.width,4),fe=Ue(D.start,b.width,4);j.start<=se+1&&ie===fe&&Ue(j.start+j.count-1,b.width,4)===ie?D.count=Math.max(D.count,j.start+j.count-D.start):(++P,O[P]=j)}O.length=P+1;const B=t.getParameter(n.UNPACK_ROW_LENGTH),U=t.getParameter(n.UNPACK_SKIP_PIXELS),W=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ee=0,D=O.length;ee<D;ee++){const j=O[ee],se=Math.floor(j.start/4),ie=Math.ceil(j.count/4),fe=se%b.width,le=Math.floor(se/b.width),Se=ie,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,le),t.texSubImage2D(n.TEXTURE_2D,0,fe,le,Se,oe,Q,he,b.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,B),t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,W)}}function ve(N,b,Q){let he=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(he=n.TEXTURE_3D);const E=Ae(N,b),O=b.source;t.bindTexture(he,N.__webglTexture,n.TEXTURE0+Q);const P=i.get(O);if(O.version!==P.__version||E===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const oe=Qe.getPrimaries(Qe.workingColorSpace),Be=b.colorSpace===Qn?null:Qe.getPrimaries(b.colorSpace),De=b.colorSpace===Qn||oe===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let U=v(b.image,!1,s.maxTextureSize);U=Ie(b,U);const W=r.convert(b.format,b.colorSpace),ee=r.convert(b.type);let D=T(b.internalFormat,W,ee,b.normalized,b.colorSpace,b.isVideoTexture);Le(he,b);let j;const se=b.mipmaps,ie=b.isVideoTexture!==!0,fe=P.__version===void 0||E===!0,le=O.dataReady,Se=_(b,U);if(b.isDepthTexture)D=f(b.format===On,b.type),fe&&(ie?t.texStorage2D(n.TEXTURE_2D,1,D,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,D,U.width,U.height,0,W,ee,null));else if(b.isDataTexture)if(se.length>0){ie&&fe&&t.texStorage2D(n.TEXTURE_2D,Se,D,se[0].width,se[0].height);for(let oe=0,Be=se.length;oe<Be;oe++)j=se[oe],ie?le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,W,ee,j.data):t.texImage2D(n.TEXTURE_2D,oe,D,j.width,j.height,0,W,ee,j.data);b.generateMipmaps=!1}else ie?(fe&&t.texStorage2D(n.TEXTURE_2D,Se,D,U.width,U.height),le&&ke(b,U,W,ee)):t.texImage2D(n.TEXTURE_2D,0,D,U.width,U.height,0,W,ee,U.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ie&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,D,se[0].width,se[0].height,U.depth);for(let oe=0,Be=se.length;oe<Be;oe++)if(j=se[oe],b.format!==_n)if(W!==null)if(ie){if(le)if(b.layerUpdates.size>0){const De=mc(j.width,j.height,b.format,b.type);for(const be of b.layerUpdates){const qe=j.data.subarray(be*De/j.data.BYTES_PER_ELEMENT,(be+1)*De/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,be,j.width,j.height,1,W,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,U.depth,W,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,D,j.width,j.height,U.depth,0,j.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,U.depth,W,ee,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,D,j.width,j.height,U.depth,0,W,ee,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ie&&fe&&t.texStorage2D(n.TEXTURE_2D,Se,D,se[0].width,se[0].height);for(let oe=0,Be=se.length;oe<Be;oe++)j=se[oe],b.format!==_n?W!==null?ie?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,W,j.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,D,j.width,j.height,0,j.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,W,ee,j.data):t.texImage2D(n.TEXTURE_2D,oe,D,j.width,j.height,0,W,ee,j.data)}else if(b.isDataArrayTexture)if(ie){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,D,U.width,U.height,U.depth),le)if(b.layerUpdates.size>0){const oe=mc(U.width,U.height,b.format,b.type);for(const Be of b.layerUpdates){const De=U.data.subarray(Be*oe/U.data.BYTES_PER_ELEMENT,(Be+1)*oe/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,U.width,U.height,1,W,ee,De)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,W,ee,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,U.width,U.height,U.depth,0,W,ee,U.data);else if(b.isData3DTexture)ie?(fe&&t.texStorage3D(n.TEXTURE_3D,Se,D,U.width,U.height,U.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,W,ee,U.data)):t.texImage3D(n.TEXTURE_3D,0,D,U.width,U.height,U.depth,0,W,ee,U.data);else if(b.isFramebufferTexture){if(fe)if(ie)t.texStorage2D(n.TEXTURE_2D,Se,D,U.width,U.height);else{let oe=U.width,Be=U.height;for(let De=0;De<Se;De++)t.texImage2D(n.TEXTURE_2D,De,D,oe,Be,0,W,ee,null),oe>>=1,Be>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),U.hasAttribute("drawable")||U.setAttribute("drawable",""),U.parentNode!==oe){oe.appendChild(U),d.add(b),oe.onpaint=qe=>{const At=qe.changedElements;for(const fn of d)At.includes(fn.image)&&(fn.needsUpdate=!0)},oe.requestPaint();return}let Be;try{Be=oe.getElementImageDefaultSize(U)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;oe.requestPaint();return}const De=Math.ceil(Be.width),be=Math.ceil(Be.height);if(De===0||be===0)return;(fe||N.__width!==De||N.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,be,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=De,N.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,U,{width:De,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(ie&&fe){const oe=Oe(se[0]);t.texStorage2D(n.TEXTURE_2D,Se,D,oe.width,oe.height)}for(let oe=0,Be=se.length;oe<Be;oe++)j=se[oe],ie?le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,W,ee,j):t.texImage2D(n.TEXTURE_2D,oe,D,W,ee,j);b.generateMipmaps=!1}else if(ie){if(fe){const oe=Oe(U);t.texStorage2D(n.TEXTURE_2D,Se,D,oe.width,oe.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,W,ee,U)}else t.texImage2D(n.TEXTURE_2D,0,D,W,ee,U);C(b)&&b.mipmapsAutoUpdate===!0&&S(he),P.__version=O.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function pt(N,b,Q){if(b.image.length!==6)return;const he=Ae(N,b),E=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Q);const O=i.get(E);if(E.version!==O.__version||he===!0){t.activeTexture(n.TEXTURE0+Q);const P=Qe.getPrimaries(Qe.workingColorSpace),B=b.colorSpace===Qn?null:Qe.getPrimaries(b.colorSpace),U=b.colorSpace===Qn||P===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);const W=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,D=[];for(let be=0;be<6;be++)!W&&!ee?D[be]=v(b.image[be],!0,s.maxCubemapSize):D[be]=ee?b.image[be].image:b.image[be],D[be]=Ie(b,D[be]);const j=D[0],se=r.convert(b.format,b.colorSpace),ie=r.convert(b.type);let fe=T(b.internalFormat,se,ie,b.normalized,b.colorSpace);const le=b.isVideoTexture!==!0,Se=O.__version===void 0||he===!0,oe=E.dataReady;let Be=_(b,j);Le(n.TEXTURE_CUBE_MAP,b);let De;if(b.isDepthTexture){if(fe=f(b.format===On,b.type),Se)if(le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,j.width,j.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,j.width,j.height,0,se,ie,null)}else if(W){le&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,fe,j.width,j.height);for(let be=0;be<6;be++){De=D[be].mipmaps;for(let qe=0;qe<De.length;qe++){const At=De[qe];b.format!==_n?se!==null?le?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,At.width,At.height,se,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,fe,At.width,At.height,0,At.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,At.width,At.height,se,ie,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,fe,At.width,At.height,0,se,ie,At.data)}}}else{if(De=b.mipmaps,le&&Se){De.length>0&&Be++;const be=Oe(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,fe,be.width,be.height)}for(let be=0;be<6;be++)if(ee){le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,D[be].width,D[be].height,se,ie,D[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,D[be].width,D[be].height,0,se,ie,D[be].data);for(let qe=0;qe<De.length;qe++){const fn=De[qe].image[be].image;le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,fn.width,fn.height,se,ie,fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,fe,fn.width,fn.height,0,se,ie,fn.data)}}else{le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,se,ie,D[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,se,ie,D[be]);for(let qe=0;qe<De.length;qe++){const At=De[qe];le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,se,ie,At.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,fe,se,ie,At.image[be])}}}C(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),O.__version=E.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function et(N,b,Q,he,E,O){const P=r.convert(Q.format,Q.colorSpace),B=r.convert(Q.type),U=T(Q.internalFormat,P,B,Q.normalized,Q.colorSpace),W=i.get(b),ee=i.get(Q);if(ee.__renderTarget=b,!W.__hasExternalTextures){const D=Math.max(1,b.width>>O),j=Math.max(1,b.height>>O);E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?t.texImage3D(E,O,U,D,j,b.depth,0,P,B,null):t.texImage2D(E,O,U,D,j,0,P,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,E,ee.__webglTexture,0,$e(b)):(E===n.TEXTURE_2D||E>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,E,ee.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(N,b,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,N),b.depthBuffer){const he=b.depthTexture,E=he&&he.isDepthTexture?he.type:null,O=f(b.stencilBuffer,E),P=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(b),O,b.width,b.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(b),O,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,O,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,N)}else{const he=b.textures;for(let E=0;E<he.length;E++){const O=he[E],P=r.convert(O.format,O.colorSpace),B=r.convert(O.type),U=T(O.internalFormat,P,B,O.normalized,O.colorSpace);xe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(b),U,b.width,b.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(b),U,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,U,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(N,b,Q){const he=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const E=i.get(b.depthTexture);E.__renderTarget=b;const O=he?b.depthTexture.image[0]:b.depthTexture.image;(!E.__webglTexture||O.width!==b.width||O.height!==b.height)&&(O.width=b.width,O.height=b.height,b.depthTexture.needsUpdate=!0),he?ue(b.depthTexture,0):pe(b.depthTexture,0);const P=E.__webglTexture,B=$e(b),U=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,W=b.depthTexture.format===On?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Wn)xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,U,P,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,W,U,P,0);else if(b.depthTexture.format===On)xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,U,P,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,W,U,P,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(N){const b=i.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const he=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),he){const E=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",E)};he.addEventListener("dispose",E),b.__depthDisposeCallback=E}b.__boundDepthTexture=he}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(Q)for(let he=0;he<6;he++)ht(b.__webglFramebuffer[he],N,he);else N.texture.mipmaps.length>0?ht(b.__webglFramebuffer[0],N,0):ht(b.__webglFramebuffer,N,0);else if(Q){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=n.createRenderbuffer(),He(b.__webglDepthbuffer[he],N,!1);else{const E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=b.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,O)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),He(b.__webglDepthbuffer,N,!1);else{const E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,O)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(N,b,Q){const he=i.get(N);b!==void 0&&et(he.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Pt(N)}function Xe(N){const b=N.texture,Q=i.get(N),he=i.get(b);N.addEventListener("dispose",F),A(N);const E=N.textures,O=N.isWebGLCubeRenderTarget===!0,P=E.length>1;if(P||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=b.version,a.memory.textures++),O){Q.__webglFramebuffer=[];for(let B=0;B<6;B++)if(b.mipmaps.length>0){Q.__webglFramebuffer[B]=[];for(let U=0;U<b.mipmaps.length;U++)Q.__webglFramebuffer[B][U]=n.createFramebuffer()}else Q.__webglFramebuffer[B]=n.createFramebuffer()}else{if(b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let B=0;B<b.mipmaps.length;B++)Q.__webglFramebuffer[B]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(P)for(let B=0,U=E.length;B<U;B++){const W=i.get(E[B]);W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&xe(N)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let B=0;B<E.length;B++){const U=E[B];Q.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[B]);const W=r.convert(U.format,U.colorSpace),ee=r.convert(U.type),D=T(U.internalFormat,W,ee,U.normalized,U.colorSpace,N.isXRRenderTarget===!0),j=$e(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,D,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,Q.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),He(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Le(n.TEXTURE_CUBE_MAP,b);for(let B=0;B<6;B++)if(b.mipmaps.length>0)for(let U=0;U<b.mipmaps.length;U++)et(Q.__webglFramebuffer[B][U],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,U);else et(Q.__webglFramebuffer[B],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);C(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(P){for(let B=0,U=E.length;B<U;B++){const W=E[B],ee=i.get(W);let D=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(D=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,ee.__webglTexture),Le(D,W),et(Q.__webglFramebuffer,N,W,n.COLOR_ATTACHMENT0+B,D,0),C(W)&&S(D)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,he.__webglTexture),Le(B,b),b.mipmaps.length>0)for(let U=0;U<b.mipmaps.length;U++)et(Q.__webglFramebuffer[U],N,b,n.COLOR_ATTACHMENT0,B,U);else et(Q.__webglFramebuffer,N,b,n.COLOR_ATTACHMENT0,B,0);C(b)?S(B):b.mipmaps.length>0&&n.texParameteri(B,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Pt(N)}function q(N){const b=N.textures;for(let Q=0,he=b.length;Q<he;Q++){const E=b[Q];if(C(E)&&E.mipmapsAutoUpdate===!0){const O=L(N),P=i.get(E).__webglTexture;t.bindTexture(O,P),S(O),t.unbindTexture()}}}const wt=[];function ft(N){if(N.samples>0){if(xe(N)===!1){const b=N.textures,Q=N.width,he=N.height;let E=n.COLOR_BUFFER_BIT;const O=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=i.get(N),B=b.length>1;if(B)for(let W=0;W<b.length;W++)t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let W=0;W<b.length;W++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(E|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(E|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,P.__webglColorRenderbuffer[W]);const ee=i.get(b[W]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,Q,he,0,0,Q,he,E,n.NEAREST),l===!0&&(wt.length=0,wt.push(n.COLOR_ATTACHMENT0+W),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&wt.push(O),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let W=0;W<b.length;W++){t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,P.__webglColorRenderbuffer[W]);const ee=i.get(b[W]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const b=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function $e(N){return Math.min(s.maxSamples,N.samples)}function xe(N){const b=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(N){const b=a.render.frame;u.get(N)!==b&&(u.set(N,b),N.update())}function Ie(N,b){const Q=N.colorSpace,he=N.format,E=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==Br&&Q!==Qn&&(Qe.getTransfer(Q)===ct?(he!==_n||E!==ln)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",Q)),b}function Oe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=Y,this.getTextureUnits=re,this.setTextureUnits=ae,this.setTexture2D=pe,this.setTexture2DArray=me,this.setTexture3D=ye,this.setTextureCube=ue,this.rebindTextures=St,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=xe,this.dispose=H}function N0(n,e){function t(i,s=Qn){let r;const a=Qe.getTransfer(s);if(i===ln)return n.UNSIGNED_BYTE;if(i===Xo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ou)return n.BYTE;if(i===lu)return n.SHORT;if(i===Ts)return n.UNSIGNED_SHORT;if(i===Wo)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===Zt)return n.FLOAT;if(i===kt)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===fu)return n.RGB;if(i===_n)return n.RGBA;if(i===Wn)return n.DEPTH_COMPONENT;if(i===On)return n.DEPTH_STENCIL;if(i===Yo)return n.RED;if(i===Ko)return n.RED_INTEGER;if(i===ri)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===jo)return n.RGBA_INTEGER;if(i===Ar||i===Rr||i===Cr||i===Pr)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ya||i===Ka||i===Za||i===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===Qa||i===$a||i===eo||i===to||i===Fr||i===no)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ja||i===Qa)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$a)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===eo)return r.COMPRESSED_R11_EAC;if(i===to)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fr)return r.COMPRESSED_RG11_EAC;if(i===no)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===io)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===so)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ro)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ao)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===co)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ho)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===po)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===go)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vo||i===_o||i===Mo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vo)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===So||i===yo||i===Or||i===bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===So)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`;class F0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Tt({vertexShader:U0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O0 extends ui{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,x=null,p=null;const M=typeof XRWebGLBinding<"u",g=new F0,m={},v=t.getContextAttributes();let C=null,S=null;const L=[],T=[],f=new we;let _=null,A=null;const y=new vn;y.viewport=new ut;const k=new vn;k.viewport=new ut;const F=[y,k],I=new Hf;let G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=L[J];return pe===void 0&&(pe=new ua,L[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=L[J];return pe===void 0&&(pe=new ua,L[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=L[J];return pe===void 0&&(pe=new ua,L[J]=pe),pe.getHandSpace()};function Z(J){const pe=T.indexOf(J.inputSource);if(pe===-1)return;const me=L[pe];me!==void 0&&(me.update(J.inputSource,J.frame,c||a),me.dispatchEvent({type:J.type,data:J.inputSource}))}function R(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",z);for(let J=0;J<L.length;J++){const pe=T[J];pe!==null&&(T[J]=null,L[J].disconnect(pe))}G=null,H=null,g.reset();for(const J in m)delete m[J];if(e.setRenderTarget(C),x=null,h=null,d=null,s=null,S=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(f.width,f.height,!1),A!==null){const J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",R),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ye=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=v.stencil?On:Wn,ye=v.stencil?Qi:Cn);const ge={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Ot(h.textureWidth,h.textureHeight,{format:_n,type:ln,depthTexture:new Ti(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new Ot(x.framebufferWidth,x.framebufferHeight,{format:_n,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(J){for(let pe=0;pe<J.removed.length;pe++){const me=J.removed[pe],ye=T.indexOf(me);ye>=0&&(T[ye]=null,L[ye].disconnect(me))}for(let pe=0;pe<J.added.length;pe++){const me=J.added[pe];let ye=T.indexOf(me);if(ye===-1){for(let ge=0;ge<L.length;ge++)if(ge>=T.length){T.push(me),ye=ge;break}else if(T[ge]===null){T[ge]=me,ye=ge;break}if(ye===-1)break}const ue=L[ye];ue&&ue.connect(me)}}function V(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pe=J.near,me=J.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(me=g.depthFar)),I.near=k.near=y.near=pe,I.far=k.far=y.far=me,(G!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,H=I.far),I.layers.mask=J.layers.mask|6,y.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;const ye=J.parent,ue=I.cameras;V(I,ye);for(let ge=0;ge<ue.length;ge++)V(ue[ge],ye);I.projectionMatrix.copy(y.projectionMatrix),I.projectionMatrixInverse.copy(y.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,I,ye)};function Y(J,pe,me){me===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=As*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let re=null;function ae(J,pe){if(u=pe.getViewerPose(c||a),p=pe,u!==null){const me=u.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let ye=!1;me.length!==I.cameras.length&&(I.cameras.length=0,ye=!0);for(let ce=0;ce<me.length;ce++){const Le=me[ce];let Ae=null;if(x!==null)Ae=x.getViewport(Le);else{const ke=d.getViewSubImage(h,Le);Ae=ke.viewport,ce===0&&(e.setRenderTargetTextures(S,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(S))}let Ue=F[ce];Ue===void 0&&(Ue=new vn,Ue.layers.enable(ce),Ue.viewport=new ut,F[ce]=Ue),Ue.matrix.fromArray(Le.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Le.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ce===0&&(I.matrix.copy(Ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ye===!0&&I.cameras.push(Ue)}const ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const ce=d.getDepthInformation(me[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,s.renderState)}if(ue&&ue.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let ce=0;ce<me.length;ce++){const Le=me[ce].camera;if(Le){let Ae=m[Le];Ae||(Ae=new Au,m[Le]=Ae);const Ue=d.getCameraImage(Le);Ae.sourceTexture=Ue}}}}for(let me=0;me<L.length;me++){const ye=T[me],ue=L[me];ye!==null&&ue!==void 0&&ue.update(ye,pe,c||a)}re&&re(J,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),p=null}const de=new Du;de.setAnimationLoop(ae),this.setAnimationLoop=function(J){re=J},this.dispose=function(){}}}const B0=new nt,Vu=new We;Vu.set(-1,0,0,0,1,0,0,0,1);function z0(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ru(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,C,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&x(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,C):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=e.get(m),C=v.envMap,S=v.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Vu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=C*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function x(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){const v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function k0(n,e,t,i){let s={},r={};function a(v,C){const S=C.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,C){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));const L=C.program;i.updateUBOMapping(v,L);const T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){const C=n.createBuffer(),S=v.__size,L=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,S,L),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(v){const C=s[v.id],S=v.uniforms,L=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let T=0,f=S.length;T<f;T++){const _=S[T];if(Array.isArray(_))for(let A=0,y=_.length;A<y;A++)u(_[A],T,A,L);else u(_,T,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,C,S,L){if(h(v,C,S,L)===!0){const T=v.__offset,f=v.value;if(Array.isArray(f)){let _=0;for(let A=0;A<f.length;A++){const y=f[A],k=M(y,!0);d(y,v.__data,_),_+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function d(v,C,S){typeof v=="number"||typeof v=="boolean"?C[S]=v:v.isMatrix3?(C[S]=v.elements[0],C[S+1]=v.elements[1],C[S+2]=v.elements[2],C[S+3]=0,C[S+4]=v.elements[3],C[S+5]=v.elements[4],C[S+6]=v.elements[5],C[S+7]=0,C[S+8]=v.elements[6],C[S+9]=v.elements[7],C[S+10]=v.elements[8],C[S+11]=0):ArrayBuffer.isView(v)?C.set(v.subarray(0,C.length-S),S):v.toArray(C,S)}function h(v,C,S,L){const T=v.value,f=C+"_"+S;if(Array.isArray(T)){L[f]===void 0&&(L[f]=[]);const _=L[f];let A=!1;for(let y=0;y<T.length;y++)x(T[y],_,y)===!0&&(A=!0);return A}return x(T,L,f)}function x(v,C,S){if(C[S]===void 0)return typeof v=="number"||typeof v=="boolean"?C[S]=v:ArrayBuffer.isView(v)?C[S]=v.slice():C[S]=v.clone(),!0;{const L=C[S];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return C[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(L.equals(v)===!1)return L.copy(v),!0}}return!1}function p(v){const C=v.uniforms;let S=0;const L=16;for(let f=0,_=C.length;f<_;f++){const A=Array.isArray(C[f])?C[f]:[C[f]];for(let y=0,k=A.length;y<k;y++){const F=A[y],I=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(C[f])||Array.isArray(F.value);let H=S;for(let R=0,z=I.length;R<z;R++){const V=I[R],Y=M(V,G),re=S%L,ae=re%Y.boundary,de=re+ae;S+=ae,de!==0&&L-de<Y.storage&&(S+=L-de),R===0&&(H=S),S+=Y.storage}const Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((S-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}const T=S%L;return T>0&&(S+=L-T),v.__size=S,v.__cache={},this}function M(v,C){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const C=v.target;C.removeEventListener("dispose",g),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const H0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function G0(){return En===null&&(En=new Fs(H0,16,16,ri,kt),En.name="DFG_LUT",En.minFilter=Xt,En.magFilter=Xt,En.wrapS=Bn,En.wrapT=Bn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class V0{constructor(e={}){const{canvas:t=Gh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:x=ln}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const M=x,g=new Set([jo,Zo,Ko]),m=new Set([ln,Cn,Ts,Qi,Xo,qo]),v=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let L=null,T=null;const f=[],_=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let k=!1,F=null,I=null,G=null,H=null;this._outputColorSpace=en;let Z=0,R=0,z=null,V=-1,Y=null;const re=new ut,ae=new ut;let de=null;const J=new Ve(0);let pe=0,me=t.width,ye=t.height,ue=1,ge=null,Pe=null;const ce=new ut(0,0,me,ye),Le=new ut(0,0,me,ye);let Ae=!1;const Ue=new Cs,ke=new il;let ve=!1,pt=!1;const et=new nt,He=new K,ht=new ut,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Xe(){return z===null?ue:1}let q=i;function wt(w,X){return t.getContext(w,X)}let ft,$e,xe,dt,Ie,Oe,N,b,Q,he,E,O,P,B,U,W,ee,D,j,se,ie,fe,le;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oo}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",be,!1),q===null){const X="webgl2";if(q=wt(X,w),q===null)throw wt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(w){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),it("WebGLRenderer: "+w.message),w}function Se(){ft=new qm(q),ft.init(),ie=new N0(q,ft),$e=new Im(q,ft,e,ie),xe=new L0(q,ft),$e.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),I=q.createFramebuffer(),G=q.createFramebuffer(),H=q.createFramebuffer(),dt=new Zm(q),Ie=new x0,Oe=new D0(q,ft,xe,Ie,$e,ie,dt),N=new Xm(y),b=new Yf(q),fe=new Nm(q,b),Q=new Ym(q,b,dt,fe),he=new Jm(q,Q,b,fe,dt),D=new jm(q,$e,Oe),U=new Fm(Ie),E=new g0(y,N,ft,$e,fe,U),O=new z0(y,Ie),P=new _0,B=new T0(ft),ee=new Dm(y,N,xe,he,p,l),W=new P0(y,he,$e),le=new k0(q,dt,$e,xe),j=new Um(q,ft,dt),se=new Km(q,ft,dt),dt.programs=E.programs,y.capabilities=$e,y.extensions=ft,y.properties=Ie,y.renderLists=P,y.shadowMap=W,y.state=xe,y.info=dt}M!==ln&&(A=new $m(M,t.width,t.height,o,s,r));const oe=new O0(y,q);this.xr=oe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const w=ft.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ft.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(w){w===void 0||w===ue||(ue=w,this.setSize(me,ye,!1))},this.getSize=function(w){return w.set(me,ye)},this.setSize=function(w,X,ne=!0){if(oe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}me=w,ye=X,t.width=Math.floor(w*ue),t.height=Math.floor(X*ue),ne===!0&&(t.style.width=w+"px",t.style.height=X+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(me*ue,ye*ue).floor()},this.setDrawingBufferSize=function(w,X,ne){me=w,ye=X,ue=ne,t.width=Math.floor(w*ne),t.height=Math.floor(X*ne),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,X)},this.setEffects=function(w){if(M===ln){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let X=0;X<w.length;X++)if(w[X].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(re)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,X,ne,$){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,X,ne,$),xe.viewport(re.copy(ce).multiplyScalar(Xe()).round())},this.getScissor=function(w){return w.copy(Le)},this.setScissor=function(w,X,ne,$){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,X,ne,$),xe.scissor(ae.copy(Le).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(w){xe.setScissorTest(Ae=w)},this.setOpaqueSort=function(w){ge=w},this.setTransparentSort=function(w){Pe=w},this.getClearColor=function(w){return w.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,ne=!0){let $=0;if(w){let te=!1;if(z!==null){const _e=z.texture.format;te=g.has(_e)}if(te){const _e=z.texture.type,Re=m.has(_e),Me=ee.getClearColor(),Te=ee.getClearAlpha(),Fe=Me.r,ze=Me.g,Je=Me.b;Re?(v[0]=Fe,v[1]=ze,v[2]=Je,v[3]=Te,q.clearBufferuiv(q.COLOR,0,v)):(C[0]=Fe,C[1]=ze,C[2]=Je,C[3]=Te,q.clearBufferiv(q.COLOR,0,C))}else $|=q.COLOR_BUFFER_BIT}X&&($|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),A!==null&&A.dispose(),ee.dispose(),P.dispose(),B.dispose(),Oe.dispose(),Ie.dispose(),N.dispose(),he.dispose(),Q.dispose(),fe.dispose(),le.dispose(),E.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Sl),oe.removeEventListener("sessionend",yl),fi.stop()};function Be(w){w.preventDefault(),Ol("WebGLRenderer: Context Lost."),k=!0}function De(){Ol("WebGLRenderer: Context Restored."),k=!1;const w=dt.autoReset,X=W.enabled,ne=W.autoUpdate,$=W.needsUpdate,te=W.type;Se(),dt.autoReset=w,W.enabled=X,W.autoUpdate=ne,W.needsUpdate=$,W.type=te}function be(w){it("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qe(w){const X=w.target;X.removeEventListener("dispose",qe),At(X)}function At(w){fn(w),Ie.remove(w)}function fn(w){const X=Ie.get(w).programs;X!==void 0&&(X.forEach(function(ne){E.releaseProgram(ne)}),(w.isShaderMaterial||w.isNodeMaterial)&&E.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,ne,$,te,_e){X===null&&(X=Pt);const Re=te.isMesh&&te.matrixWorld.determinantAffine()<0,Me=rh(w,X,ne,$,te);xe.setMaterial($,Re);let Te=ne.index,Fe=1;if($.wireframe===!0){if(Te=Q.getWireframeAttribute(ne),Te===void 0)return;Fe=2}const ze=ne.drawRange,Je=ne.attributes.position;let Ne=ze.start*Fe,je=(ze.start+ze.count)*Fe;_e!==null&&(Ne=Math.max(Ne,_e.start*Fe),je=Math.min(je,(_e.start+_e.count)*Fe)),Te!==null?(Ne=Math.max(Ne,0),je=Math.min(je,Te.count)):Je!=null&&(Ne=Math.max(Ne,0),je=Math.min(je,Je.count));const bt=je-Ne;if(bt<0||bt===1/0)return;fe.setup(te,$,Me,ne,Te);let gt,mt=j;if(Te!==null&&(gt=b.get(Te),mt=se,mt.setIndex(gt)),te.isMesh)$.wireframe===!0?(xe.setLineWidth($.wireframeLinewidth*Xe()),mt.setMode(q.LINES)):mt.setMode(q.TRIANGLES);else if(te.isLine){let Ht=$.linewidth;Ht===void 0&&(Ht=1),xe.setLineWidth(Ht*Xe()),te.isLineSegments?mt.setMode(q.LINES):te.isLineLoop?mt.setMode(q.LINE_LOOP):mt.setMode(q.LINE_STRIP)}else te.isPoints?mt.setMode(q.POINTS):te.isSprite&&mt.setMode(q.TRIANGLES);if(te.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))mt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Ht=te._multiDrawStarts,Ce=te._multiDrawCounts,qt=te._multiDrawCount,at=Te?b.get(Te).bytesPerElement:1,di=Ie.get($).currentProgram.getUniforms();for(let Gt=0;Gt<qt;Gt++)di.setValue(q,"_gl_DrawID",Gt),mt.render(Ht[Gt]/at,Ce[Gt])}else if(te.isInstancedMesh)mt.renderInstances(Ne,bt,te.count);else if(ne.isInstancedBufferGeometry){const Ht=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ce=Math.min(ne.instanceCount,Ht);mt.renderInstances(Ne,bt,Ce)}else mt.render(Ne,bt)};function Ml(w,X,ne,$){F!==null&&w.isNodeMaterial&&F.setObject($,w),ve===!0&&U.setState(w,ne,!1),w.transparent===!0&&w.side===zt&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,os(w,X,$),w.side=yi,w.needsUpdate=!0,os(w,X,$),w.side=zt):os(w,X,$)}this.compile=function(w,X,ne=null){ne===null&&(ne=w),F!==null&&F.renderStart(w,X,ne),T=B.get(ne),T.init(X),_.push(T),ne.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),w!==ne&&w.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),pt=this.localClippingEnabled,ve=U.init(this.clippingPlanes,pt),ve===!0&&U.setGlobalState(this.clippingPlanes,X),F!==null&&W.render(T.state.shadowsArray,ne,X);const $=new Set;return w.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const _e=te.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){const Me=_e[Re];Ml(Me,ne,X,te),$.add(Me)}else Ml(_e,ne,X,te),$.add(_e)}),T=_.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(w,X,ne=null){const $=this.compile(w,X,ne);return new Promise(te=>{function _e(){if($.forEach(function(Re){const Te=Ie.get(Re).currentProgram;(Te===void 0||Te.isReady())&&$.delete(Re)}),$.size===0){te(w);return}setTimeout(_e,10)}ft.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let $r=null;function ih(w){$r&&$r(w)}function Sl(){fi.stop()}function yl(){fi.start()}const fi=new Du;fi.setAnimationLoop(ih),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(w){$r=w,oe.setAnimationLoop(w),w===null?fi.stop():fi.start()},oe.addEventListener("sessionstart",Sl),oe.addEventListener("sessionend",yl),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;F!==null&&F.renderStart(w,X);const ne=oe.enabled===!0&&oe.isPresenting===!0,$=A!==null&&(z===null||ne)&&A.begin(y,z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(X),X=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,X,z),T=B.get(w,_.length),T.init(X),T.state.textureUnits=Oe.getTextureUnits(),_.push(T),et.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ke.setFromArrayCamera(X):Ue.setFromProjectionMatrix(et,Mn,X.reversedDepth),pt=this.localClippingEnabled,ve=U.init(this.clippingPlanes,pt),L=P.get(w,f.length),L.init(),f.push(L),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Re=y.xr.getDepthSensingMesh();Re!==null&&ea(Re,X,-1/0,y.sortObjects)}ea(w,X,0,y.sortObjects),L.finish(),F!==null&&F.updateLights(T.state.lightsArray),y.sortObjects===!0&&L.sort(ge,Pe),St=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,St&&ee.addToRenderList(L,w),this.info.autoReset===!0&&this.info.reset(),ve===!0&&U.beginShadows();const te=T.state.shadowsArray;if(W.render(te,w,X),ve===!0&&U.endShadows(),($&&A.hasRenderPass())===!1){const Re=L.opaque,Me=L.transmissive;if(T.setupLights(),X.isArrayCamera){const Te=X.cameras;if(Me.length>0)for(let Fe=0,ze=Te.length;Fe<ze;Fe++){const Je=Te[Fe];El(Re,Me,w,Je)}St&&ee.render(w);for(let Fe=0,ze=Te.length;Fe<ze;Fe++){const Je=Te[Fe];bl(L,w,Je,Je.viewport)}}else Me.length>0&&El(Re,Me,w,X),St&&ee.render(w),bl(L,w,X)}z!==null&&R===0&&(Oe.updateMultisampleRenderTarget(z),Oe.updateRenderTargetMipmap(z)),$&&A.end(y),w.isScene===!0&&w.onAfterRender(y,w,X),fe.resetDefaultState(),V=-1,Y=null,_.pop(),_.length>0?(T=_[_.length-1],Oe.setTextureUnits(T.state.textureUnits),ve===!0&&U.setGlobalState(y.clippingPlanes,T.state.camera)):T=null,f.pop(),f.length>0?L=f[f.length-1]:L=null,F!==null&&F.renderEnd()};function ea(w,X,ne,$){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const Re=X.isArrayCamera?ke:Ue;if(!w.frustumCulled||w.intersectsFrustum(Re)){$&&ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(et);const Me=he.update(w),Te=w.material;Te.visible&&L.push(w,Me,Te,ne,ht.z,null,X)}}else if(w.isMesh||w.isLine||w.isPoints){const Re=X.isArrayCamera?ke:Ue;if(!w.frustumCulled||w.intersectsFrustum(Re)){const Me=he.update(w),Te=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ht.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ht.copy(Me.boundingSphere.center)),ht.applyMatrix4(w.matrixWorld).applyMatrix4(et)),Array.isArray(Te)){const Fe=Me.groups;for(let ze=0,Je=Fe.length;ze<Je;ze++){const Ne=Fe[ze],je=Te[Ne.materialIndex];je&&je.visible&&L.push(w,Me,je,ne,ht.z,Ne,X)}}else Te.visible&&L.push(w,Me,Te,ne,ht.z,null,X)}}}const _e=w.children;for(let Re=0,Me=_e.length;Re<Me;Re++)ea(_e[Re],X,ne,$)}function bl(w,X,ne,$){const{opaque:te,transmissive:_e,transparent:Re}=w;T.setupLightsView(ne),ve===!0&&U.setGlobalState(y.clippingPlanes,ne),$&&xe.viewport(re.copy($)),te.length>0&&Bs(te,X,ne),_e.length>0&&Bs(_e,X,ne),Re.length>0&&Bs(Re,X,ne),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function El(w,X,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){const Ne=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new Ot(1,1,{generateMipmaps:!0,type:Ne?kt:ln,minFilter:Ei,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const _e=T.state.transmissionRenderTarget[$.id],Re=$.viewport||re;_e.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);const Me=y.getRenderTarget(),Te=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(_e),y.getClearColor(J),pe=y.getClearAlpha(),pe<1&&y.setClearColor(16777215,.5),y.clear(),St&&ee.render(ne);const ze=y.toneMapping;y.toneMapping=Hn;const Je=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),ve===!0&&U.setGlobalState(y.clippingPlanes,$),Bs(w,ne,$),Oe.updateMultisampleRenderTarget(_e),Oe.updateRenderTargetMipmap(_e),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let je=0,bt=X.length;je<bt;je++){const gt=X[je],{object:mt,geometry:Ht,material:Ce,group:qt}=gt;if(Ce.side===zt&&mt.layers.test($.layers)){const at=Ce.side;Ce.side=jt,Ce.needsUpdate=!0,Tl(mt,ne,$,Ht,Ce,qt),Ce.side=at,Ce.needsUpdate=!0,Ne=!0}}Ne===!0&&(Oe.updateMultisampleRenderTarget(_e),Oe.updateRenderTargetMipmap(_e))}y.setRenderTarget(Me,Te,Fe),y.setClearColor(J,pe),Je!==void 0&&($.viewport=Je),y.toneMapping=ze}function Bs(w,X,ne){const $=X.isScene===!0?X.overrideMaterial:null;for(let te=0,_e=w.length;te<_e;te++){const Re=w[te],{object:Me,geometry:Te,group:Fe}=Re;let ze=Re.material;ze.allowOverride===!0&&$!==null&&(ze=$),Me.layers.test(ne.layers)&&Tl(Me,X,ne,Te,ze,Fe)}}function Tl(w,X,ne,$,te,_e){F!==null&&te.isNodeMaterial&&F.setObject(w,te),w.onBeforeRender(y,X,ne,$,te,_e),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),te.onBeforeRender(y,X,ne,$,w,_e),te.transparent===!0&&te.side===zt&&te.forceSinglePass===!1?(te.side=jt,te.needsUpdate=!0,y.renderBufferDirect(ne,X,$,te,w,_e),te.side=yi,te.needsUpdate=!0,y.renderBufferDirect(ne,X,$,te,w,_e),te.side=zt):y.renderBufferDirect(ne,X,$,te,w,_e),w.onAfterRender(y,X,ne,$,te,_e)}function wl(w){let X=0;for(const ne of w)ne.texture!==null&&X++;return X}function os(w,X,ne){X.isScene!==!0&&(X=Pt);const $=Ie.get(w),te=T.state.lights,_e=T.state.shadowsArray,Re=te.state.version,Me=E.getParameters(w,te.state,_e,X,ne,T.state.lightProbeGridArray),Te=E.getProgramCacheKey(Me);let Fe=$.programs;$.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?X.environment:null,$.fog=X.fog;const ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;$.envMap=N.get(w.envMap||$.environment,ze),$.envMapRotation=$.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,Fe===void 0&&(w.addEventListener("dispose",qe),Fe=new Map,$.programs=Fe,$.programVariants=new Map);let Je=Fe.get(Te);if(Je!==void 0){if($.currentProgram===Je&&$.lightsStateVersion===Re)return Rl(w,Me),Je}else Me.uniforms=E.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,ne,Me),w.onBeforeCompile(Me,y),Je=E.acquireProgram(Me,Te),Fe.set(Te,Je),$.uniforms=Me.uniforms;const Ne=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=U.uniform),Rl(w,Me),$.needsLights=oh(w),$.lightsStateVersion=Re,$.needsLights&&(Ne.ambientLightColor.value=te.state.ambient,Ne.sunLights.value=te.state.sun,Ne.sunLightShadows.value=te.state.sunShadow,Ne.directionalLights.value=te.state.directional,Ne.directionalLightShadows.value=te.state.directionalShadow,Ne.spotLights.value=te.state.spot,Ne.spotLightShadows.value=te.state.spotShadow,Ne.rectAreaLights.value=te.state.rectArea,Ne.ltc_1.value=te.state.rectAreaLTC1,Ne.ltc_2.value=te.state.rectAreaLTC2,Ne.pointLights.value=te.state.point,Ne.pointLightShadows.value=te.state.pointShadow,Ne.hemisphereLights.value=te.state.hemi,Ne.sunShadowMatrix.value=te.state.sunShadowMatrix,Ne.sunShadowCascade.value=te.state.sunShadowCascade,Ne.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ne.spotLightMatrix.value=te.state.spotLightMatrix,Ne.spotLightMap.value=te.state.spotLightMap,Ne.pointShadowMatrix.value=te.state.pointShadowMatrix),$.numLightProbeGrids=wl(T.state.lightProbeGridArray),$.currentProgram=Je,$.uniformsList=null,Je}function sh(w,X,ne,$,te){const _e=Ie.get(w),Re=_e.currentProgram.id+","+$+","+te;let Me=_e.programVariants.get(Re);return Me===void 0?(Me=os(w,X,ne),_e.programVariants.set(Re,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=$,_e.toneMapping=te),Me}function Al(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=Dr.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Rl(w,X){const ne=Ie.get(w);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function rh(w,X,ne,$,te){X.isScene!==!0&&(X=Pt),Oe.resetTextureUnits();const _e=X.fog,Re=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?X.environment:null,Me=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Qe.workingColorSpace,Te=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Fe=N.get($.envMap||Re,Te),ze=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Je=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!ne.morphAttributes.position,je=!!ne.morphAttributes.normal,bt=!!ne.morphAttributes.color;let gt=Hn;$.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(gt=y.toneMapping);const mt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ht=mt!==void 0?mt.length:0,Ce=Ie.get($),qt=T.state.lights;if(ve===!0&&(pt===!0||w!==Y)){const vt=w===Y&&$.id===V;U.setState($,w,vt)}let at=!1,di=!1;$.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==qt.state.version||te.isBatchedMesh&&Ce.batching===!1||!te.isBatchedMesh&&Ce.batching===!0||te.isBatchedMesh&&Ce.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ce.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ce.instancing===!1||!te.isInstancedMesh&&Ce.instancing===!0||te.isSkinnedMesh&&Ce.skinning===!1||!te.isSkinnedMesh&&Ce.skinning===!0||te.isInstancedMesh&&Ce.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ce.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ce.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ce.instancingMorph===!1&&te.morphTexture!==null||Ce.envMap!==Fe||$.fog===!0&&Ce.fog!==_e||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==U.numPlanes||Ce.numIntersection!==U.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==Je||Ce.morphTargets!==Ne||Ce.morphNormals!==je||Ce.morphColors!==bt||Ce.morphTargetsCount!==Ht||Ce.numLightProbeGrids!==wl(T.state.lightProbeGridArray)?at=!0:(Ce.outputColorSpace!==Me||Ce.toneMapping!==gt)&&(di=!0):(at=!0,Ce.__version=$.version);let Gt=Ce.currentProgram;(at===!0||di===!0)&&(Gt=di===!0?sh($,X,te,Me,gt):os($,X,te),F&&$.isNodeMaterial&&F.onUpdateProgram($,Gt,Ce));let zs=!1,Xn=!1,pi=!1;const tt=Gt.getUniforms(),It=Ce.uniforms;if(xe.useProgram(Gt.program)&&(zs=!0,Xn=!0,pi=!0),$.id!==V&&(V=$.id,Xn=!0),zs||Y!==w){xe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),tt.setValue(q,"projectionMatrix",w.projectionMatrix),tt.setValue(q,"viewMatrix",w.matrixWorldInverse);const Lt=tt.map.cameraPosition;Lt!==void 0&&Lt.setValue(q,He.setFromMatrixPosition(w.matrixWorld)),$e.logarithmicDepthBuffer&&tt.setValue(q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&tt.setValue(q,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,Xn=!0,pi=!0)}if(Ce.needsLights&&(qt.state.sunShadowMap.length>0&&tt.setValue(q,"sunShadowMap",qt.state.sunShadowMap,Oe),qt.state.directionalShadowMap.length>0&&tt.setValue(q,"directionalShadowMap",qt.state.directionalShadowMap,Oe),qt.state.spotShadowMap.length>0&&tt.setValue(q,"spotShadowMap",qt.state.spotShadowMap,Oe),qt.state.pointShadowMap.length>0&&tt.setValue(q,"pointShadowMap",qt.state.pointShadowMap,Oe)),te.isSkinnedMesh){tt.setOptional(q,te,"bindMatrix"),tt.setOptional(q,te,"bindMatrixInverse");const vt=te.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),tt.setValue(q,"boneTexture",vt.boneTexture,Oe))}te.isBatchedMesh&&(tt.setOptional(q,te,"batchingTexture"),tt.setValue(q,"batchingTexture",te._matricesTexture,Oe),tt.setOptional(q,te,"batchingIdTexture"),tt.setValue(q,"batchingIdTexture",te._indirectTexture,Oe),tt.setOptional(q,te,"batchingColorTexture"),te._colorsTexture!==null&&tt.setValue(q,"batchingColorTexture",te._colorsTexture,Oe));const dn=ne.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&D.update(te,ne,Gt),(Xn||Ce.receiveShadow!==te.receiveShadow)&&(Ce.receiveShadow=te.receiveShadow,tt.setValue(q,"receiveShadow",te.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&X.environment!==null&&(It.envMapIntensity.value=X.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=G0()),Xn){if(tt.setValue(q,"toneMappingExposure",y.toneMappingExposure),Ce.needsLights&&ah(It,pi),_e&&$.fog===!0&&O.refreshFogUniforms(It,_e),O.refreshMaterialUniforms(It,$,ue,ye,T.state.transmissionRenderTarget[w.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const vt=S;let Lt=0;for(const Sn of T.state.lightProbeGridArray)Sn.texture!==null&&(vt.textures[Lt]=Sn.texture,vt.min[Lt]=Sn.boundingBox.min,vt.max[Lt]=Sn.boundingBox.max,vt.resolution[Lt]=Sn.resolution,vt.intensity[Lt]=Sn.intensity,Lt++);for(const Sn in vt)vt[Sn].length=Lt;It.probesSH.value=vt.textures,It.probesMin.value=vt.min,It.probesMax.value=vt.max,It.probesResolution.value=vt.resolution,It.probesIntensity.value=vt.intensity}Dr.upload(q,Al(Ce),It,Oe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Dr.upload(q,Al(Ce),It,Oe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&tt.setValue(q,"center",te.center),tt.setValue(q,"modelViewMatrix",te.modelViewMatrix),tt.setValue(q,"normalMatrix",te.normalMatrix),tt.setValue(q,"modelMatrix",te.matrixWorld),$.uniformsGroups!==void 0){const vt=$.uniformsGroups;for(let Lt=0,Sn=vt.length;Lt<Sn;Lt++){const Pl=vt[Lt];le.update(Pl,Gt),le.bind(Pl,Gt)}}return Gt}function ah(w,X){w.ambientLightColor.needsUpdate=X,w.sunLights.needsUpdate=X,w.sunLightShadows.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function oh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,X,ne){const $=Ie.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ie.get(w.texture).__webglTexture=X,Ie.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const ne=Ie.get(w);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(w,X=0,ne=0){z=w,Z=X,R=ne;let $=null,te=!1,_e=!1;if(w){const Me=Ie.get(w);if(Me.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(q.FRAMEBUFFER,Me.__webglFramebuffer),re.copy(w.viewport),ae.copy(w.scissor),de=w.scissorTest,xe.viewport(re),xe.scissor(ae),xe.setScissorTest(de),V=-1;return}else if(Me.__webglFramebuffer===void 0)Oe.setupRenderTarget(w);else if(Me.__hasExternalTextures)Oe.rebindTextures(w,Ie.get(w.texture).__webglTexture,Ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ze=w.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&Ie.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(w)}}const Te=w.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(_e=!0);const Fe=Ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[X])?$=Fe[X][ne]:$=Fe[X],te=!0):w.samples>0&&Oe.useMultisampledRTT(w)===!1?$=Ie.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?$=Fe[ne]:$=Fe,re.copy(w.viewport),ae.copy(w.scissor),de=w.scissorTest}else re.copy(ce).multiplyScalar(ue).round(),ae.copy(Le).multiplyScalar(ue).round(),de=Ae;if(ne!==0&&($=I),xe.bindFramebuffer(q.FRAMEBUFFER,$)&&xe.drawBuffers(w,$),xe.viewport(re),xe.scissor(ae),xe.setScissorTest(de),te){const Me=Ie.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Me.__webglTexture,ne)}else if(_e){const Me=X;for(let Te=0;Te<w.textures.length;Te++){const Fe=Ie.get(w.textures[Te]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Te,Fe.__webglTexture,ne,Me)}}else if(w!==null&&ne!==0){const Me=Ie.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Me.__webglTexture,ne)}V=-1};function Cl(w){const X=Ie.get(w);return(X.__readFormat!==w.format||X.__readType!==w.type)&&(X.__readFormat=w.format,X.__readType=w.type,X.__formatReadable=$e.textureFormatReadable(w.format),X.__typeReadable=$e.textureTypeReadable(w.type)),X}this.readRenderTargetPixels=function(w,X,ne,$,te,_e,Re,Me=0){if(!(w&&w.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re]),Array.isArray(Te)&&(Te=Te[0]),Te){const Fe=xe.getBoundFramebuffer(q.READ_FRAMEBUFFER);xe.bindFramebuffer(q.READ_FRAMEBUFFER,Te);try{const ze=w.textures[Me],Je=ze.format,Ne=ze.type;w.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Me);const je=Cl(ze);if(je.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-$&&ne>=0&&ne<=w.height-te&&q.readPixels(X,ne,$,te,ie.convert(Je),ie.convert(Ne),_e)}finally{xe.bindFramebuffer(q.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(w,X,ne,$,te,_e,Re,Me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re]),Array.isArray(Te)&&(Te=Te[0]),Te)if(X>=0&&X<=w.width-$&&ne>=0&&ne<=w.height-te){const Fe=xe.getBoundFramebuffer(q.READ_FRAMEBUFFER);xe.bindFramebuffer(q.READ_FRAMEBUFFER,Te);const ze=w.textures[Me],Je=ze.format,Ne=ze.type;w.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Me);const je=Cl(ze);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,bt),q.bufferData(q.PIXEL_PACK_BUFFER,_e.byteLength,q.STREAM_READ),q.readPixels(X,ne,$,te,ie.convert(Je),ie.convert(Ne),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(q.READ_FRAMEBUFFER,Fe);const gt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Vh(q,gt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,bt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,_e),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(bt),q.deleteSync(gt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,ne=0){const $=Math.pow(2,-ne),te=Math.floor(w.image.width*$),_e=Math.floor(w.image.height*$),Re=X!==null?X.x:0,Me=X!==null?X.y:0;Oe.setTexture2D(w,0),xe.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,Re,Me,te,_e),xe.unbindTexture()},this.copyTextureToTexture=function(w,X,ne=null,$=null,te=0,_e=0){let Re,Me,Te,Fe,ze,Je,Ne,je,bt;const gt=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(ne!==null)Re=ne.max.x-ne.min.x,Me=ne.max.y-ne.min.y,Te=ne.isBox3?ne.max.z-ne.min.z:1,Fe=ne.min.x,ze=ne.min.y,Je=ne.isBox3?ne.min.z:0;else{const tt=Math.pow(2,-te);Re=Math.floor(w.width*tt),Me=Math.floor(w.height*tt),w.isDataArrayTexture?Te=gt.depth:w.isData3DTexture?Te=Math.floor(gt.depth*tt):Te=1,Fe=0,ze=0,Je=0}$!==null?(Ne=$.x,je=$.y,bt=$.z):(Ne=0,je=0,bt=0);const mt=ie.convert(X.format),Ht=ie.convert(X.type);let Ce;X.isData3DTexture?(Oe.setTexture3D(X,0),Ce=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Oe.setTexture2DArray(X,0),Ce=q.TEXTURE_2D_ARRAY):(Oe.setTexture2D(X,0),Ce=q.TEXTURE_2D),xe.activeTexture(q.TEXTURE0),xe.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),xe.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),xe.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const qt=xe.getParameter(q.UNPACK_ROW_LENGTH),at=xe.getParameter(q.UNPACK_IMAGE_HEIGHT),di=xe.getParameter(q.UNPACK_SKIP_PIXELS),Gt=xe.getParameter(q.UNPACK_SKIP_ROWS),zs=xe.getParameter(q.UNPACK_SKIP_IMAGES);xe.pixelStorei(q.UNPACK_ROW_LENGTH,gt.width),xe.pixelStorei(q.UNPACK_IMAGE_HEIGHT,gt.height),xe.pixelStorei(q.UNPACK_SKIP_PIXELS,Fe),xe.pixelStorei(q.UNPACK_SKIP_ROWS,ze),xe.pixelStorei(q.UNPACK_SKIP_IMAGES,Je);const Xn=w.isDataArrayTexture||w.isData3DTexture,pi=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const tt=Ie.get(w),It=Ie.get(X),dn=Ie.get(tt.__renderTarget),vt=Ie.get(It.__renderTarget);xe.bindFramebuffer(q.READ_FRAMEBUFFER,dn.__webglFramebuffer),xe.bindFramebuffer(q.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Lt=0;Lt<Te;Lt++)Xn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ie.get(w).__webglTexture,te,Je+Lt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ie.get(X).__webglTexture,_e,bt+Lt)),q.blitFramebuffer(Fe,ze,Fe+Re,ze+Me,Ne,je,Ne+Re,je+Me,q.DEPTH_BUFFER_BIT,q.NEAREST);xe.bindFramebuffer(q.READ_FRAMEBUFFER,null),xe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(te!==0||w.isRenderTargetTexture||Ie.has(w)){const tt=Ie.get(w),It=Ie.get(X);xe.bindFramebuffer(q.READ_FRAMEBUFFER,G),xe.bindFramebuffer(q.DRAW_FRAMEBUFFER,H);for(let dn=0;dn<Te;dn++)Xn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,tt.__webglTexture,te,Je+dn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,tt.__webglTexture,te),pi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,It.__webglTexture,_e,bt+dn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,It.__webglTexture,_e),te!==0?q.blitFramebuffer(Fe,ze,Fe+Re,ze+Me,Ne,je,Ne+Re,je+Me,q.COLOR_BUFFER_BIT,q.NEAREST):pi?q.copyTexSubImage3D(Ce,_e,Ne,je,bt+dn,Fe,ze,Re,Me):q.copyTexSubImage2D(Ce,_e,Ne,je,Fe,ze,Re,Me);xe.bindFramebuffer(q.READ_FRAMEBUFFER,null),xe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else pi?w.isDataTexture||w.isData3DTexture?q.texSubImage3D(Ce,_e,Ne,je,bt,Re,Me,Te,mt,Ht,gt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Ce,_e,Ne,je,bt,gt.width,gt.height,Te,mt,gt.data):q.texSubImage3D(Ce,_e,Ne,je,bt,Re,Me,Te,mt,Ht,gt):w.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,_e,Ne,je,Re,Me,mt,Ht,gt.data):w.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,_e,Ne,je,gt.width,gt.height,mt,gt.data):q.texSubImage2D(q.TEXTURE_2D,_e,Ne,je,Re,Me,mt,Ht,gt);xe.pixelStorei(q.UNPACK_ROW_LENGTH,qt),xe.pixelStorei(q.UNPACK_IMAGE_HEIGHT,at),xe.pixelStorei(q.UNPACK_SKIP_PIXELS,di),xe.pixelStorei(q.UNPACK_SKIP_ROWS,Gt),xe.pixelStorei(q.UNPACK_SKIP_IMAGES,zs),_e===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(Ce),xe.unbindTexture()},this.initRenderTarget=function(w){Ie.get(w).__webglFramebuffer===void 0&&Oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Oe.setTextureCube(w,0):w.isData3DTexture?Oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Oe.setTexture2DArray(w,0):Oe.setTexture2D(w,0),xe.unbindTexture()},this.resetState=function(){Z=0,R=0,z=null,xe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Oc={type:"change"},fl={type:"start"},Wu={type:"end"},mr=new Zr,Bc=new wn,W0=Math.cos(70*Yi.DEG2RAD),Dt=new K,Jt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ra=1e-6;class X0 extends Xf{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kn.ROTATE,MIDDLE:kn.DOLLY,RIGHT:kn.PAN},this.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new ai,this._lastTargetPosition=new K,this._quat=new ai().setFromUnitVectors(e.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pc,this._sphericalDelta=new pc,this._scale=1,this._panOffset=new K,this._rotateStart=new we,this._rotateEnd=new we,this._rotateDelta=new we,this._panStart=new we,this._panEnd=new we,this._panDelta=new we,this._dollyStart=new we,this._dollyEnd=new we,this._dollyDelta=new we,this._dollyDirection=new K,this._mouse=new we,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Y0.bind(this),this._onPointerDown=q0.bind(this),this._onPointerUp=K0.bind(this),this._onContextMenu=tx.bind(this),this._onMouseWheel=J0.bind(this),this._onKeyDown=Q0.bind(this),this._onTouchStart=$0.bind(this),this._onTouchMove=ex.bind(this),this._onMouseDown=Z0.bind(this),this._onMouseMove=j0.bind(this),this._interceptControlDown=nx.bind(this),this._interceptControlUp=ix.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ot.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Oc),this.update(),this.state=ot.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Dt.copy(t).sub(this.target),Dt.applyQuaternion(this._quat),this._spherical.setFromVector3(Dt),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Jt:i>Math.PI&&(i-=Jt),s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Dt.setFromSpherical(this._spherical),Dt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Dt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new K(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(mr.origin.copy(this.object.position),mr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mr.direction))<W0?this.object.lookAt(this.target):(Bc.setFromNormalAndCoplanarPoint(this.object.up,this.target),mr.intersectPlane(Bc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ra||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ra||this._lastTargetPosition.distanceToSquared(this.target)>Ra?(this.dispatchEvent(Oc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dt.setFromMatrixColumn(t,0),Dt.multiplyScalar(-e),this._panOffset.add(Dt)}_panUp(e,t){this.screenSpacePanning===!0?Dt.setFromMatrixColumn(t,1):(Dt.setFromMatrixColumn(t,0),Dt.crossVectors(this.object.up,Dt)),Dt.multiplyScalar(e),this._panOffset.add(Dt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Dt.copy(s).sub(this.target);let r=Dt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new we,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function q0(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Y0(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function K0(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wu),this.state=ot.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Z0(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ot.DOLLY;break;case kn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}break;case kn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(fl)}function j0(n){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function J0(n){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(n.preventDefault(),this.dispatchEvent(fl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Wu))}function Q0(n){this.enabled!==!1&&this._handleKeyDown(n)}function $0(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ei.ROTATE:if(this.enableRotate===!1){this.state=ot.NONE;break}this._handleTouchStartRotate(n),this.state=ot.TOUCH_ROTATE;break;case ei.PAN:if(this.enablePan===!1){this.state=ot.NONE;break}this._handleTouchStartPan(n),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ot.TOUCH_DOLLY_PAN;break;case ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(fl)}function ex(n){switch(this._trackPointer(n),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ot.NONE}}function tx(n){this.enabled!==!1&&n.preventDefault()}function nx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ix(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ca=new wn,gr=new Wf,Gi=new we,Pa=new K;class sx extends X0{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:kn.PAN,MIDDLE:kn.DOLLY,RIGHT:kn.ROTATE},this.touches={ONE:ei.PAN,TWO:ei.DOLLY_ROTATE},this._panWorldStart=new K}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Ca.setFromNormalAndCoplanarPoint(this.object.up,this.target);const i=this.domElement.getBoundingClientRect();Gi.x=(e.clientX-i.left)/i.width*2-1,Gi.y=-((e.clientY-i.top)/i.height)*2+1,gr.setFromCamera(Gi,this.object),gr.ray.intersectPlane(Ca,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}const i=this.domElement.getBoundingClientRect();Gi.x=(e.clientX-i.left)/i.width*2-1,Gi.y=-((e.clientY-i.top)/i.height)*2+1,gr.setFromCamera(Gi,this.object),gr.ray.intersectPlane(Ca,Pa)&&(Pa.sub(this._panWorldStart),this._panOffset.copy(Pa).negate(),this.update())}}const Nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class hi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rx=new cl(-1,1,1,-1,0,1);class ax extends Mt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}const ox=new ax;class Os{constructor(e){this._mesh=new xt(ox,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class lx extends hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ii.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Os(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class zc extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class cx extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ux{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new we);this._width=i.width,this._height=i.height,t=new Ot(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lx(Nr),this.copyPass.material.blending=Si,this.timer=new Gf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zc!==void 0&&(a instanceof zc?i=!0:a instanceof cx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class kc extends hi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}class hx extends hi{constructor(e){super(),this.cam=e,this.m=new Tt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},d:{value:null},ip:{value:new nt},p:{value:new nt},r:{value:9},px:{value:new we},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform mat4 ip,p;uniform float r,k;uniform vec2 px;
vec3 P(vec2 q){vec4 a=ip*vec4(vec3(q,texture2D(d,q).x)*2.-1.,1.);return a.xyz/a.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).x;if(z>=1.){gl_FragColor=c;return;}vec3 o=P(u);vec3 dx1=P(u+vec2(px.x,0.))-o,dx2=o-P(u-vec2(px.x,0.)),dy1=P(u+vec2(0.,px.y))-o,dy2=o-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float R=min(r*p[1][1]/-o.z*.5,.12),s=0.;vec2 asp=vec2(px.x/px.y,1.);
for(int i=0;i<16;i++){float f=(float(i)+g)/16.,a=6.2832*(g+float(i)*.618034);vec3 v=P(u+vec2(cos(a),sin(a))*asp*R*sqrt(f))-o;float l=length(v)+1e-4;s+=max(dot(v/l,n)-.08,0.)*smoothstep(r*2.2,r*.4,l);}
float ao=clamp(1.-s/16.*2.3*k,0.,1.);gl_FragColor=vec4(c.rgb*mix(vec3(ao),vec3(1.),.12),c.a);}`}),this.q=new Os(this.m)}setSize(e,t){this.m.uniforms.px.value.set(1/e,1/t)}render(e,t,i){const s=this.m.uniforms;s.t.value=i.texture,s.d.value=i.depthTexture,s.p.value.copy(this.cam.projectionMatrix),s.ip.value.copy(this.cam.projectionMatrixInverse),e.setRenderTarget(this.renderToScreen?null:t),this.q.render(e)}}const fx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class es extends hi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ot(r,a,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Ot(r,a,{type:kt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Ot(r,a,{type:kt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=fx;this.highPassUniforms=ii.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new we(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ii.clone(Nr.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:Nr.vertexShader,fragmentShader:Nr.fragmentShader,premultipliedAlpha:!0,blending:Oa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new nl,this._fsQuad=new Os(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=es.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=es.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Tt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}es.BlurDirectionX=new we(1,0);es.BlurDirectionY=new we(0,1);const xr={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new we(1/1024,1/512)}},vertexShader:`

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

		}`},vr={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new we(1/1024,1/512)}},vertexShader:`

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

		}`},La={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new we(1/1024,1/512)}},vertexShader:`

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

		}`};class dx extends hi{constructor(){super(),this._edgesRT=new Ot(1,1,{depthBuffer:!1,type:kt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Ot(1,1,{depthBuffer:!1,type:kt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Ft,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Xt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const i=new Image;i.src=this._getSearchTexture(),i.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Ft,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=i,this._searchTexture.magFilter=_t,this._searchTexture.minFilter=_t,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=ii.clone(xr.uniforms),this._materialEdges=new Tt({defines:Object.assign({},xr.defines),uniforms:this._uniformsEdges,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader}),this._uniformsWeights=ii.clone(vr.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Tt({defines:Object.assign({},vr.defines),uniforms:this._uniformsWeights,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader}),this._uniformsBlend=ii.clone(La.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Tt({uniforms:this._uniformsBlend,vertexShader:La.vertexShader,fragmentShader:La.fragmentShader}),this._fsQuad=new Os(null)}render(e,t,i){this._uniformsEdges.tDiffuse.value=i.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=i.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const _r={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class px extends hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=ii.clone(_r.uniforms),this.material=new Cu({name:_r.name,uniforms:this.uniforms,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader}),this._fsQuad=new Os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ho&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ni={gwangju:{name:"광주",say:'"광주시청으로 이동", "전남대 보여줘", "치평동 1200번지로 가줘", "쌍촌동 보여줘", "다음"',dir:"data/",home:[-500,600,15500],tag:"실증 후보",peak:{re:/무등산/,name:"무등산",at:[14375,-3975,6500,1.05,.9]},zones:{bongsan:"봉산",sochon:"소촌",songjeong:"송정",songha:"송하",pungam:"풍암",deoknam:"덕남",jinwol:"진월",bongseon:"봉선",wolsan:"월산",jiwon:"지원",wolnam:"월남",sansu:"산수",gakhwa:"각화",ilgok:"일곡",bonchon:"본촌",dongun:"동운"}},daejeon:{name:"대전",say:'"대전시청으로 이동", "충남대 보여줘", "둔산동 1420번지로 가줘", "부사동 보여줘", "다음"',dir:"data-daejeon/",home:null,tag:"예시",peak:{re:/식장산/,name:"식장산",at:[8700,-5575,6500,1.05,.9]},zones:{}},sejong:{name:"세종",say:'"세종시청으로 이동", "정부세종청사 보여줘", "조치원역으로 가줘", "금남면 용포리 보여줘", "다음"',dir:"data-sejong/",home:[-1e3,6500,25e3],tag:"예시",peak:{re:/원수산/,name:"원수산",at:[-1030,4082,4200,1.05,.9]},zones:{}},incheon:{name:"인천",say:'"인천시청으로 이동", "인천대 보여줘", "구월동 보여줘", "인천국제공항으로 가줘", "다음"',dir:"data-incheon/",home:[-5500,4500,25e3],tag:"예시",peak:{re:/계양산/,name:"계양산",at:[850,10746,5200,1.05,.9]},zones:{}},seoul:{name:"서울",say:'"서울시청으로 이동", "서울대 보여줘", "역삼동 보여줘", "서울역으로 가줘", "다음"',dir:"data-seoul/",home:null,tag:"예시",peak:{re:/북한산/,name:"북한산",at:[152,9983,6500,1.05,.9]},zones:{}},busan:{name:"부산",say:'"부산시청으로 이동", "부산대 보여줘", "온천동 보여줘", "부산역으로 가줘", "다음"',dir:"data-busan/",home:null,tag:"예시",peak:{re:/금정산/,name:"금정산",at:[-2498,11111,6500,1.05,.9]},zones:{}},daegu:{name:"대구",say:'"대구시청으로 이동", "경북대 보여줘", "범어동 보여줘", "동대구역으로 가줘", "다음"',dir:"data-daegu/",home:[0,1500,27e3],tag:"예시",peak:{re:/팔공산/,name:"팔공산",at:[8145,16230,7500,1.05,.9]},zones:{}},ulsan:{name:"울산",say:'"울산시청으로 이동", "울산대 보여줘", "삼산동 보여줘", "태화강역으로 가줘", "다음"',dir:"data-ulsan/",home:[-1e3,1500,26e3],tag:"예시",peak:{re:/문수산/,name:"문수산",at:[-8585,-678,6500,1.05,.9]},zones:{}}},Hc=new URLSearchParams(location.search).get("city"),dl=ni[Hc]?Hc:"gwangju",Bt=ni[dl],Xu=n=>Bt.home||[n.x0+n.w*n.cell/2,n.y0+n.h*n.cell/2,Math.max(n.w,n.h*1.3)*n.cell*.43],qu=n=>{const e=new URL(location.href);n==="gwangju"?e.searchParams.delete("city"):e.searchParams.set("city",n),location.href=e};async function Fn(n){const e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);let t=await e.arrayBuffer();const i=new Uint8Array(t,0,2);return i[0]===31&&i[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t}const Yu=async n=>JSON.parse(new TextDecoder().decode(await Fn(n))),un="./web/public/"+Bt.dir;function mx(n,e){const{w:t,h:i,x0:s,y0:r,cell:a}=n,o=new Uint16Array(e,0,t*i),l=new Uint16Array(e,t*i*2,t*i),c=new Float32Array(t*i);for(let d=0;d<c.length;d++)c[d]=(o[d]-1e3)/10;return{z:c,ins:l,at:(d,h)=>{let x=Math.min(Math.max((d-s)/a,0),t-1.001),p=Math.min(Math.max((h-r)/a,0),i-1.001);const M=x|0,g=p|0,m=x-M,v=p-g,C=g*t+M;return m+v<=1?c[C]+m*(c[C+1]-c[C])+v*(c[C+t]-c[C]):c[C+t+1]+(1-m)*(c[C+t]-c[C+t+1])+(1-v)*(c[C+1]-c[C+t+1])},...n}}function gx(n,e,t){const i=new DataView(n),s={n:e,cnt:new Uint16Array(e),dn:new Uint16Array(e),zone:new Uint8Array(e),closed:new Uint8Array(e),blk:new Int8Array(e),len:new Float32Array(e),off:new Uint32Array(e+1)};for(let a=0;a<e;a++){const o=a*12;s.cnt[a]=i.getUint16(o,1),s.dn[a]=i.getUint16(o+2,1),s.zone[a]=i.getUint8(o+4),s.closed[a]=i.getUint8(o+5),s.blk[a]=i.getInt8(o+6),s.len[a]=i.getFloat32(o+8,1),s.off[a+1]=s.off[a]+s.cnt[a]}let r=e*12;return s.xyz=new Float32Array(n,r,t*3),r+=t*12,s.q=new Int16Array(n,r,24*e),r+=48*e,s.name=new Uint16Array(n,r,e),r+=2*e,r+=(4-2*e%4)%4,s.p=new Uint8Array(n,r,24*e),s}const Vi=n=>{const e=n/200;return Math.sign(e)*e*e},Ls=new Set,Ro=[];let Co=!1,pl=0;function xx(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;Ls.size&&Ls.clear(),pl=0;let r=Ku(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o=0,l=0,c=0;if(i&&(r=bx(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let h=t;h<s;h+=t){const x=n[h],p=n[h+1];x<o&&(o=x),p<l&&(l=p),x>u&&(u=x),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}for(Gc(r,a,o,l,c);Ro.length;)Gc(Ro.pop(),a,o,l,c);return a}function Ku(n,e,t,i,s){let r=null;const a=Fx(n,e,t,i);if(s===a>0)for(let o=e;o<t;o+=i)r=Xc(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Xc(o/i|0,n[o],n[o+1],r);return r&&Ds(r,r.next)&&(Us(r),r=r.next),r}function wi(n,e=n){const t=e===n;let i=n,s;do s=!1,i!==i.next&&(Ls.size===0||!Ls.has(i))&&(Ds(i,i.next)||yt(i.prev,i,i.next)===0)?((t||i===e)&&(e=i.prev),Co=!0,Us(i),i=i.prev,s=!0):(t||i!==e)&&(i=i.next,s=!t);while(s||i!==e);return e}function Gc(n,e,t,i,s){s&&Px(n,t,i,s);let r=n,a=!1,o=s?vx(n):!1,l=0;for(;n.prev!==n.next;){const c=n.prev,u=n.next,d=yt(c,n,u);if(d<0&&(o||(s?Mx(n,t,i,s):_x(n)))){e.push(c.i,n.i,u.i),l-=d,Us(n),n=u,r=u;continue}if(o=!1,n=u,n===r){if(Co=!1,n=wi(n),Co){r=n;continue}if(!a){n=Sx(n,e),r=n,a=!0;continue}yx(n);break}}pl+=l}function vx(n){let e=n;do{if(yt(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==n);return!0}function _x(n){const e=n.prev,t=n,i=n.next,s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),x=Math.max(o,l,c);let p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=x&&!(s===p.x&&o===p.y)&&Wr(s,o,r,l,a,c,p.x,p.y)&&yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Mx(n,e,t,i){const s=n.prev,r=n,a=n.next,o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,x=Math.min(o,l,c),p=Math.min(u,d,h),M=Math.max(o,l,c),g=Math.max(u,d,h),m=No(x,p,e,t,i),v=No(M,g,e,t,i);let C=n.prevZ;for(;C&&C.z>=m;){if(C.x>=x&&C.x<=M&&C.y>=p&&C.y<=g&&C!==a&&!(o===C.x&&u===C.y)&&Wr(o,u,l,d,c,h,C.x,C.y)&&yt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}let S=n.nextZ;for(;S&&S.z<=v;){if(S.x>=x&&S.x<=M&&S.y>=p&&S.y<=g&&S!==a&&!(o===S.x&&u===S.y)&&Wr(o,u,l,d,c,h,S.x,S.y)&&yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Sx(n,e){let t=n,i=!1;do{const s=t.prev,r=t.next.next;Ju(s,t,t.next,r,!1)&&Ns(s,r)&&Ns(r,s)&&(e.push(s.i,t.i,r.i),pl+=Math.abs(yt(s,t,r)),Us(t),Us(t.next),t=n=r,i=!0),t=t.next}while(t!==n);return i?wi(t):t}function yx(n){let e=n;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&Nx(e,t)){let i=Qu(e,t);e=wi(e,e.next),i=wi(i,i.next),Ro.push(i,e);return}t=t.next}e=e.next}while(e!==n)}let Po=!1;function bx(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ku(n,o,l,i,!1);c===c.next&&Ls.add(c),s.push(Dx(c))}s.sort(Ex),wx(n.length/i,e.length),ju(t,t),Po=!0;for(let r=0;r<s.length;r++)t=Tx(s[r],t);return Po=!1,wi(t)}function Ex(n,e){return n.x-e.x||n.y-e.y||(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)}function Tx(n,e){const t=Rx(n,e);if(!t)return e;const i=Qu(t,n),s=i.next;ju(t,s.next),wi(i.prev,i);const r=t.prev;return yt(r,t,n)===0&&(r.x-t.x)*(n.x-t.x)+(r.y-t.y)*(n.y-t.y)<0?t:wi(t,t.next)}const Zu=16;let Et=new Float64Array(0),Vr=0;const Lo=[],Do=[];function wx(n,e){const t=Math.ceil((n+2*e)/Zu)+e+2;Et.length<t*4&&(Et=new Float64Array(t*4)),Vr=0}function ju(n,e){let t=n;do{const i=Vr++;Lo[i]=t;let s=t.x,r=t.y,a=t.x,o=t.y,l=0;do{const u=t.next;t.z=i,u.x<s&&(s=u.x),u.x>a&&(a=u.x),u.y<r&&(r=u.y),u.y>o&&(o=u.y),t=u}while(++l<Zu&&t!==e);Do[i]=t;const c=i*4;Et[c]=s,Et[c+1]=r,Et[c+2]=a,Et[c+3]=o}while(t!==e)}function Ax(n,e){const t=n.z*4;e.x<Et[t]&&(Et[t]=e.x),e.y<Et[t+1]&&(Et[t+1]=e.y),e.x>Et[t+2]&&(Et[t+2]=e.x),e.y>Et[t+3]&&(Et[t+3]=e.y)}function Vc(n){let e=Do[n];for(;e.prev.next!==e;)e=e.next;return Do[n]=e,e}function Wc(n){let e=Lo[n];for(;e.prev.next!==e;)e=e.next;return Lo[n]=e,e}function Rx(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Ds(n,t))return t;for(let h=0,x=0;h<Vr;h++,x+=4){if(s<Et[x+1]||s>Et[x+3]||Et[x]>i||Et[x+2]<=r)continue;const p=Vc(h);t=Wc(h);do{if(Ds(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const M=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(M<=i&&M>r&&(r=M,a=t.x<t.next.x?t:t.next,M===i))return a}t=t.next}while(t!==p)}if(!a)return null;const o=a.x,l=a.y,c=Math.min(s,l),u=Math.max(s,l);let d=1/0;for(let h=0,x=0;h<Vr;h++,x+=4){if(Et[x+2]<o||Et[x]>i||Et[x+3]<c||Et[x+1]>u)continue;const p=Vc(h);t=Wc(h);do{if(i>=t.x&&t.x>=o&&i!==t.x&&Wr(s<l?i:r,s,o,l,s<l?r:i,s,t.x,t.y)){const M=Math.abs(s-t.y)/(i-t.x);(Ns(t,n)||t.y===s&&t.next.y===s&&t.next.x>i)&&(M<d||M===d&&(t.x>a.x||t.x===a.x&&Cx(a,t)))&&(a=t,d=M)}t=t.next}while(t!==p)}return a}function Cx(n,e){return yt(n.prev,n,e.prev)<0&&yt(e.next,n,n.next)<0}const on=[];let Ki=[],Mi=new Uint32Array(0),ms=new Uint32Array(0);const gs=new Uint32Array(256);function Px(n,e,t,i){let s=n,r=0;do s.z=No(s.x,s.y,e,t,i),on[r++]=s,s=s.next;while(s!==n);Lx(r);let a=null;for(let o=0;o<r;o++){const l=on[o];l.prevZ=a,a&&(a.nextZ=l),a=l}a.nextZ=null,on.fill(null,0,r),Ki.fill(null,0,r)}function Lx(n){if(n<=32){for(let e=1;e<n;e++){const t=on[e],i=t.z;let s=e-1;for(;s>=0&&on[s].z>i;)on[s+1]=on[s],s--;on[s+1]=t}return}Mi.length<n&&(Mi=new Uint32Array(n),ms=new Uint32Array(n),Ki=new Array(n));for(let e=0;e<n;e++)Mi[e]=on[e].z;Mr(n,on,Mi,Ki,ms,0),Mr(n,Ki,ms,on,Mi,8),Mr(n,on,Mi,Ki,ms,16),Mr(n,Ki,ms,on,Mi,24)}function Mr(n,e,t,i,s,r){gs.fill(0);for(let o=0;o<n;o++)gs[t[o]>>>r&255]++;let a=0;for(let o=0;o<256;o++){const l=gs[o];gs[o]=a,a+=l}for(let o=0;o<n;o++){const l=t[o],c=gs[l>>>r&255]++;i[c]=e[o],s[c]=l}}function No(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Wr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Nx(n,e){const t=Ds(n,e)&&yt(n.prev,n,n.next)>0&&yt(e.prev,e,e.next)>0;return n.next.i!==e.i&&(t||Ns(n,e)&&Ns(e,n)&&(yt(n.prev,n,e.prev)!==0||yt(n,e.prev,e)!==0))&&!Ux(n,e)&&(t||Ix(n,e))}function yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ds(n,e){return n.x===e.x&&n.y===e.y}function Ju(n,e,t,i,s=!0){const r=yt(n,e,t),a=yt(n,e,i),o=yt(t,i,n),l=yt(t,i,e);return(r>0&&a<0||r<0&&a>0)&&(o>0&&l<0||o<0&&l>0)?!0:s?!!(r===0&&Sr(n,t,e)||a===0&&Sr(n,i,e)||o===0&&Sr(t,n,i)||l===0&&Sr(t,e,i)):!1}function Sr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ux(n,e){const t=Math.min(n.x,e.x),i=Math.max(n.x,e.x),s=Math.min(n.y,e.y),r=Math.max(n.y,e.y);let a=n;do{const o=a.next;if(a.x>i&&o.x>i||a.x<t&&o.x<t||a.y>r&&o.y>r||a.y<s&&o.y<s){a=o;continue}if(a.i!==n.i&&o.i!==n.i&&a.i!==e.i&&o.i!==e.i&&Ju(a,o,n,e))return!0;a=o}while(a!==n);return!1}function Ns(n,e){return yt(n.prev,n,n.next)<0?yt(n,e,n.next)>=0&&yt(n,n.prev,e)>=0:yt(n,e,n.prev)<0||yt(n,n.next,e)<0}function Ix(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do{const a=t.next;t.y>r!=a.y>r&&s<(a.x-t.x)*(r-t.y)/(a.y-t.y)+t.x&&(i=!i),t=a}while(t!==n);return i}function Qu(n,e){const t=Uo(n.i,n.x,n.y),i=Uo(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Xc(n,e,t,i){const s=Uo(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Us(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Po&&Ax(n.prev,n.next)}function Uo(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Fx(n,e,t,i){const s=n[e+1];let r=0;for(let a=e,o=t-i;a<t;a+=i)r+=(n[o]-n[a])*(n[a+1]-s+(n[o+1]-s)),o=a;return r}const Tn=8,Zi=256,Ox=19,Bx=7,Da=Tn*Zi,Na=()=>{const n=new Fs(new Uint8Array(4),1,1);return n.needsUpdate=!0,n},_s={uSat:{value:0},uS0:{value:Na()},uS1:{value:Na()},uS2:{value:Na()},uSC:{value:[0,1,2].map(()=>new ut(0,0,9,9))},uSM:{value:[0,1,2].map(()=>new ut)}},zx=`uniform float uSat;uniform sampler2D uS0,uS1,uS2;uniform vec4 uSC[3],uSM[3];
vec2 suv(int i,vec2 p){vec4 c=i==0?uSC[0]:i==1?uSC[1]:uSC[2],m=i==0?uSM[0]:i==1?uSM[1]:uSM[2];vec2 q=vec2(p.x,-p.y)-c.xy;return vec2(dot(m.xy,q),dot(m.zw,q))+c.zw;}
float sin1(vec2 u){vec2 a=min(u,1.-u);return smoothstep(0.,.03,min(a.x,a.y));}
vec4 sat(vec2 p){if(uSat<.5)return vec4(0.);vec2 a=suv(0,p),b=suv(1,p),c=suv(2,p);vec4 A=texture2D(uS0,a),B=texture2D(uS1,b),C=texture2D(uS2,c);float w=C.a*sin1(c);vec3 o=C.rgb;float k=B.a*sin1(b);o=mix(o,B.rgb,k);w=max(w,k);k=A.a*sin1(a);o=mix(o,A.rgb,k);return vec4(o*1.12,max(w,k));}`,Ur=(n,e,t)=>{const i=e/n.s,s=t/n.s,r=[0,0];let a=0;for(let o=0;o<4;o++)for(let l=0;l<4-o;l++,a++){const c=i**o*s**l;r[0]+=n.c[0][a]*c,r[1]+=n.c[1][a]*c}return r},kx=(n,e,t)=>{const[i,s]=Ur(n,e,t);return[i*360-180,Math.atan(Math.sinh(Math.PI*(1-2*s)))*180/Math.PI]};function Hx(n,e){const t=new Map,i=[0,1,2].map(c=>{const u=document.createElement("canvas");u.width=u.height=Da;const d=new Tu(u);return d.colorSpace=en,d.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),d.premultiplyAlpha=!1,_s["uS"+c].value=d,{i:c,c:u,x:u.getContext("2d"),t:d,id:"",dirty:!1}}),s={key:"",on:!1,ok:0,bad:0,onstate:null},r=c=>String(c||"").replace(/[^A-Za-z0-9-]/g,""),a=(c,u,d,h)=>{c.x.drawImage(h,(u-c.tx)*Zi,(d-c.ty)*Zi,Zi,Zi),c.dirty=!0},o=(c,u,d)=>{const h=2**c.z,x=c.z+"/"+d+"/"+u;if(u<0||d<0||u>=h||d>=h)return;let p=t.get(x);if(p){t.delete(x),t.set(x,p),p.ok&&a(c,u,d,p.im);return}p={im:new Image,ok:!1},t.set(x,p);const M=s.key;p.im.crossOrigin="anonymous",p.im.onload=()=>{var g;if(M===s.key){p.ok=!0,s.ok++||(g=s.onstate)==null||g.call(s,"ok");for(const m of i)m.z===c.z&&u>=m.tx&&u<m.tx+Tn&&d>=m.ty&&d<m.ty+Tn&&a(m,u,d,p.im)}},p.im.onerror=()=>{var g;M===s.key&&!s.ok&&++s.bad===12&&((g=s.onstate)==null||g.call(s,"bad"))},p.im.src=`https://api.vworld.kr/req/wmts/1.0.0/${s.key}/Satellite/${c.z}/${d}/${u}.jpeg`,t.size>900&&t.delete(t.keys().next().value)};let l=0;return s.update=(c,u,d)=>{if(_s.uSat.value=s.on&&s.ok?1:0,!s.on||!s.key||s.bad>=12&&!s.ok)return;const h=Ur(n,c,u),x=50,p=Ur(n,c+x,u),M=Ur(n,c,u+x),g=.768*d/innerHeight/Math.min(devicePixelRatio,1.5),m=Math.ceil(Math.log2(x/(p[0]-h[0])/Zi/g)-.35);for(const v of i){const C=Math.max(Bx,Math.min(Ox,m)-2*v.i),S=2**C,L=Math.round(h[0]*S)-Tn/2,T=Math.round(h[1]*S)-Tn/2,f=C+"/"+L+"/"+T;if(f!==v.id){Object.assign(v,{id:f,z:C,tx:L,ty:T,dirty:!0}),v.x.clearRect(0,0,Da,Da);const _=[];for(let A=0;A<Tn;A++)for(let y=0;y<Tn;y++)_.push([L+y,T+A,Math.hypot(y-3.5,A-3.5)]);_.sort((A,y)=>A[2]-y[2]);for(const[A,y]of _)o(v,A,y);v.now=!0}if(v.now||v.dirty&&performance.now()-l>180){if(v.now){const _=S/Tn;v.C=[c,u,(h[0]*S-L)/Tn,1-(h[1]*S-T)/Tn],v.M=[(p[0]-h[0])*_/x,(M[0]-h[0])*_/x,-(p[1]-h[1])*_/x,-(M[1]-h[1])*_/x],_s.uSC.value[v.i].set(...v.C),_s.uSM.value[v.i].set(...v.M)}v.now=v.dirty=!1,v.t.needsUpdate=!0,l=performance.now(),s.fresh=!0}}},s.setKey=c=>{s.key=r(c),s.ok=s.bad=0,t.clear(),i.forEach(u=>u.id="")},s.init=async()=>{try{localStorage.removeItem("vworld-key")}catch{}let c="";try{c=(await(await fetch(un+"../vworld.json",{cache:"no-cache"})).json()).key||""}catch{}return s.setKey(c),!!s.key},s}const $u={value:null},eh={value:new ut},Qr="{vec4 st=sat(vW.xz);diffuseColor.rgb=mix(diffuseColor.rgb,st.rgb,st.a);}",hn={night:{value:0},cut:{value:new ut(0,0,0,0)},ghost:{value:0},sel:{value:new we(-1,-1)},time:{value:0}},Gx=`float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .5*vn(p)+.25*vn(p*2.1+7.)+.125*vn(p*4.3+3.)+.125*vn(p*8.7);}`,ml="if(uCut.w>0.&&distance(vW.xz,uCut.xy)<uCut.z)discard;";function Pn(n,{vh:e="",vb:t="",fh:i="",color:s="",rough:r="",emi:a="",norm:o=""},l){return n.onBeforeCompile=c=>{Object.assign(c.uniforms,{uNight:hn.night,uCut:hn.cut,uGhost:hn.ghost,uSel:hn.sel,uTime:hn.time,uCov:$u,uCovB:eh,..._s}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`+t),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uNight,uGhost,uTime;uniform vec4 uCut;uniform vec2 uSel;`+Gx+(/sat\(|SAT/.test(s)?zx:"")+i).replace("#include <color_fragment>",`#include <color_fragment>
`+ml+s+`
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2)))*vec3(.32,.42,.5),uGhost*.85);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+r).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+o).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)},n.customProgramCacheKey=()=>l,n}function Vx(n,e){const{w:t,h:i,x0:s,y0:r,cell:a,z:o,ins:l}=n,c=new tn,u=128,d=Pn(new nn({roughness:.96,metalness:0}),{vh:"attribute vec2 aT;varying vec2 vT;",vb:"vT=aT;",fh:"varying vec2 vT;uniform sampler2D uCov;uniform vec4 uCovB;",color:`
 vec2 cv=texture2D(uCov,(vec2(vW.x,-vW.z)-uCovB.xy)*uCovB.zw).rg;
 vec3 gn=normalize(cross(dFdx(vW),dFdy(vW)));float sl=1.-abs(gn.y);float n1=fb(vW.xz/90.),n2=fb(vW.xz/11.),n3=vn(vW.xz/2.3);
 float forest=smoothstep(.25,.75,cv.r+(n2-.5)*.35);
 vec3 field=mix(vec3(.27,.29,.13),vec3(.40,.34,.19),smoothstep(.35,.62,n1));field*=.8+.35*n2;
 vec3 wood=mix(vec3(.045,.085,.032),vec3(.12,.145,.05),n2)*(.65+.6*n3);
 vec3 urban=mix(vec3(.33,.32,.30),vec3(.43,.42,.40),n2)*(.86+.2*n3);
 vec3 lot=mix(urban,field*1.05,smoothstep(.45,.7,n1*.6+n2*.4)*.55);vec3 c=mix(field,lot,smoothstep(.015,.09,vT.x));c=mix(c,mix(vec3(.40,.31,.19),vec3(.46,.38,.26),n2)*(.92+.12*n3),smoothstep(.35,.65,cv.g));c=mix(c,wood,forest);c=mix(c,vec3(.36,.34,.31),smoothstep(.45,.65,sl)*.6*(1.-forest));
 c=mix(vec3(dot(c,vec3(.33)))*vec3(.7,.75,.78),c,.35+.65*vT.y);diffuseColor.rgb=c;${Qr}`},"terr");for(let h=0;h<i-1;h+=u)for(let x=0;x<t-1;x+=u){const p=Math.min(u,t-1-x)+1,M=Math.min(u,i-1-h)+1,g=new Float32Array(p*M*3),m=new Float32Array(p*M*3),v=new Float32Array(p*M*2);let C=0;for(let _=0;_<M;_++)for(let A=0;A<p;A++,C++){const y=x+A,k=h+_,F=k*t+y;g[C*3]=s+y*a,g[C*3+1]=o[F],g[C*3+2]=-(r+k*a);const I=(o[k*t+Math.min(y+1,t-1)]-o[k*t+Math.max(y-1,0)])/(2*a),G=(o[Math.min(k+1,i-1)*t+y]-o[Math.max(k-1,0)*t+y])/(2*a),H=Math.hypot(I,1,G);m[C*3]=-I/H,m[C*3+1]=1/H,m[C*3+2]=G/H,v[C*2]=e[F],v[C*2+1]=l[F]}const S=new Uint32Array((p-1)*(M-1)*6);let L=0;for(let _=0;_<M-1;_++)for(let A=0;A<p-1;A++){const y=_*p+A;S.set([y,y+1,y+p,y+1,y+p+1,y+p],L),L+=6}const T=new Mt;T.setAttribute("position",new st(g,3)),T.setAttribute("normal",new st(m,3)),T.setAttribute("aT",new st(v,2)),T.setIndex(new st(S,1));const f=new xt(T,d);f.receiveShadow=!0,f.castShadow=!0,c.add(f)}return c}function qc(n,e,t,i){const s=new tn;for(const r of e){const a=new Int16Array(n,r.off,r.nv*3),o=new Uint32Array(n.slice(r.off+r.nv*6,r.off+r.nv*6+r.ni*4)),l=new Float32Array(r.nv*3),c=new Int8Array(r.nv*4);for(let h=0;h<r.nv;h++)l[h*3]=r.x*2e3+a[h*3]/10,l[h*3+1]=a[h*3+2]/10+i,l[h*3+2]=-(r.y*2e3+a[h*3+1]/10),c[h*4+1]=127;const u=new Mt;u.setAttribute("position",new st(l,3)),u.setAttribute("normal",new st(c,4,!0)),u.setIndex(new st(o,1));const d=new xt(u,t);d.receiveShadow=!0,s.add(d)}return s}const Wx=()=>Pn(new nn({roughness:.9,side:zt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{color:`float a=fb(vW.xz/6.),b=vn(vW.xz*1.7);diffuseColor.rgb=mix(vec3(.105,.108,.113),vec3(.17,.172,.175),a)*(.9+.2*b);${Qr}`,emi:"float nr=1.-smoothstep(.15,1.2,length(fwidth(vW.xz)));totalEmissiveRadiance+=uNight*(1.-uGhost)*mix(vec3(1.,.62,.28)*.035*(.5+vn(vW.xz/22.)),diffuseColor.rgb*vec3(1.,.80,.55)*.75,nr);"},"road"),Xx=()=>Pn(new nn({roughness:.12,metalness:0,side:zt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{color:"diffuseColor.rgb=mix(vec3(.035,.075,.075),vec3(.06,.11,.10),fb(vW.xz/60.));"+Qr,norm:"{vec2 q=vW.xz/7.;float t=uTime*.25;float e=.08;float a=fb(q+t),b=fb(q+vec2(e,0)+t),c=fb(q+vec2(0,e)+t);vec3 wn=normalize(vec3((a-b)/e*.22,1.,(a-c)/e*.22));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}"},"water");function qx(n,e,t){const i=new DataView(n),s=new tn,r=new Map,a=new Float32Array(t.w*t.h);let o=0;const l=Pn(new nn({roughness:.85,flatShading:!0,side:zt}),{vh:"attribute vec4 aI;attribute vec2 aU;varying vec4 vI;varying vec2 vU;",vb:"vI=aI;vU=aU;",fh:"varying vec4 vI;varying vec2 vU;",color:`
 vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float ty=floor(vI.x),hs=fract(vI.x)*1.0101;float bh=vI.z-vI.y,hz=vW.y-vI.y;bool roof=vU.y<0.;float glass=0.,lit=0.;float px=length(fwidth(vW));
 vec3 wall=ty<.5?mix(vec3(.50,.33,.24),vec3(.66,.60,.52),hs):ty<1.5?mix(vec3(.80,.79,.76),vec3(.70,.67,.62),hs):ty<2.5?mix(vec3(.60,.57,.53),vec3(.47,.40,.35),hs):ty<3.5?mix(vec3(.42,.47,.52),vec3(.62,.63,.63),hs):ty<4.5?mix(vec3(.62,.38,.28),vec3(.72,.68,.60),hs):ty<5.5?mix(vec3(.55,.61,.66),vec3(.66,.67,.66),hs):mix(vec3(.60,.57,.52),vec3(.50,.50,.49),hs);
 if(roof){vec3 r=ty<.5?(hs<.20?vec3(.075,.20,.42):hs<.44?vec3(.17,.31,.20):hs<.62?vec3(.10,.115,.12):hs<.80?vec3(.42,.43,.42):hs<.91?vec3(.24,.085,.075):vec3(.50,.20,.10)):ty<1.5?vec3(.50,.51,.50):ty<5.5&&ty>4.5?(hs<.5?vec3(.18,.32,.45):vec3(.47,.49,.50)):(hs<.4?vec3(.14,.30,.23):vec3(.38,.38,.37));diffuseColor.rgb=r*(.82+.3*fb(vW.xz/3.5));${Qr}}
 else{float u=vU.x;float fh=ty<1.5?2.9:3.5;float nf=max(1.,floor(bh/fh+.3));fh=bh/nf;float cw=ty>2.5&&ty<3.5?1.6:ty>.5&&ty<1.5?3.6:2.8;float nc=max(1.,floor(vU.y/cw+.25));cw=vU.y/nc;vec2 c=vec2(u/cw,hz/fh),i=floor(c),f=fract(c);vec2 aa=fwidth(c)*.75+.001;vec2 lo=ty>2.5&&ty<3.5?vec2(.05,.16):ty>.5&&ty<1.5?vec2(.10,.26):vec2(.24,.30),hi=ty>2.5&&ty<3.5?vec2(.95,.92):ty>.5&&ty<1.5?vec2(.90,.84):vec2(.76,.80);
  vec2 s=smoothstep(lo-aa,lo+aa,f)*(1.-smoothstep(hi-aa,hi+aa,f));float win=s.x*s.y,avg=(hi.x-lo.x)*(hi.y-lo.y);float far=smoothstep(.35,1.1,max(aa.x,aa.y));win=mix(win,avg,far);if(ty>4.5&&ty<5.5)win*=.25;glass=win;if(vU.y<1.6)win=0.;float r=h2(i+floor(hs*999.)+floor(vU.y*7.));lit=win*mix(step(ty>2.5&&ty<3.5?.72:.55,r),.38,far);
  wall*=.90+.16*fb(vec2(u,vW.y)/5.);wall*=mix(.72,1.,smoothstep(0.,3.,hz));float band=smoothstep(.94-aa.y,.97,f.y)*(1.-far);wall*=1.-.22*band;vec3 gl=mix(vec3(.055,.075,.095),vec3(.12,.16,.19),r*(1.-far)+.4*far);diffuseColor.rgb=mix(wall,gl,win);}
 if(uSel.x>=0.&&abs(vI.w-uSel.x)<.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.75,1.),.65);`,rough:"roughnessFactor=mix(roughnessFactor,.12,glass);",emi:"totalEmissiveRadiance+=uNight*(1.-uGhost)*lit*mix(vec3(1.,.66,.33),vec3(.85,.93,1.),step(.75,hs))*.75;"},"bld");for(const d of e){const h=(d.x>>1)+"_"+(d.y>>1);let x=r.get(h);x||r.set(h,x={p:[],i:[],u:[],ix:[],ids:[]});let p=d.off;for(let M=0;M<d.n;M++,o++){const g=i.getUint16(p,1),m=i.getInt16(p+2,1)/10-.6,v=i.getInt16(p+4,1)/10,C=i.getUint8(p+6);p+=12;const S=[],L=[];for(let H=0;H<g;H++){const Z=i.getUint16(p,1);p+=2,H&&L.push(S.length/2);for(let R=0;R<Z;R++,p+=4)S.push(d.x*1e3+i.getInt16(p,1)/10,-(d.y*1e3+i.getInt16(p+2,1)/10))}p&1&&p++;const T=S.length/2,f=x.p.length/3,_=o,A=C+Math.abs(Math.sin(o*12.9898)*43758.5453%1)*.98;let y=0,k=0;for(let H=0;H<T;H++){const Z=S[H*2],R=S[H*2+1];y+=Z,k+=R,x.p.push(Z,v,R),x.i.push(A,m+.6,v,_),x.u.push(0,-1)}for(const H of xx(S,L))x.ix.push(f+H);const F=[0,...L,T];for(let H=0;H<g;H++)for(let Z=F[H];Z<F[H+1];Z++){const R=Z+1<F[H+1]?Z+1:F[H],z=S[Z*2],V=S[Z*2+1],Y=S[R*2],re=S[R*2+1],ae=Math.hypot(Y-z,re-V),de=x.p.length/3;x.p.push(z,v,V,Y,v,re,z,m,V,Y,m,re);for(let J=0;J<4;J++)x.i.push(A,m+.6,v,_),x.u.push(J&1?ae:0,ae);x.ix.push(de,de+1,de+2,de+1,de+3,de+2)}const I=Math.round((y/T-t.x0)/t.cell),G=Math.round((-k/T-t.y0)/t.cell);for(let H=-1;H<2;H++)for(let Z=-1;Z<2;Z++){const R=(G+H)*t.w+I+Z;a[R]!==void 0&&(a[R]=Math.min(1,a[R]+.035))}x.ids.push([_,d.x,d.y,M])}}const c=new Array(o);for(const d of r.values()){for(const[p,...M]of d.ids)c[p]=M;const h=new Mt;h.setAttribute("position",new st(new Float32Array(d.p),3)),h.setAttribute("aI",new st(new Float32Array(d.i),4)),h.setAttribute("aU",new st(new Float32Array(d.u),2)),h.setIndex(new st(new Uint32Array(d.ix),1)),h.computeBoundingSphere();const x=new xt(h,l);x.castShadow=x.receiveShadow=!0,s.add(x)}const u=new Tt({side:zt,uniforms:{uCut:hn.cut},vertexShader:"attribute vec4 aI;varying float i;varying vec3 vW;void main(){i=aI.w;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float i;varying vec3 vW;uniform vec4 uCut;void main(){"+ml+"float k=floor(i+.5)+1.;gl_FragColor=vec4(mod(k,256.),mod(floor(k/256.),256.),floor(k/65536.),255.)/255.;}"});return{grp:s,where:c,dens:a,pick:u,mat:l,N:o}}function Yx(n,e,t){const i=e.w*e.h,s=new Uint8Array(n),r=new Uint8Array(i*2);for(let o=0;o<i;o++)r[o*2]=s[o],r[o*2+1]=s[i+o];const a=new Fs(r,e.w,e.h,ri);return a.minFilter=Ei,a.magFilter=Xt,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,$u.value=a,eh.value.set(t.x0,t.y0,1/(e.w*e.cell),1/(e.h*e.cell)),(o,l)=>{const c=Math.floor((o-t.x0)/e.cell),u=Math.floor((l-t.y0)/e.cell);return c<0||u<0||c>=e.w||u>=e.h?0:s[u*e.w+c]/255}}function Kx(n,e,t=[]){const i=new al(1,1),s=i.attributes.position;for(let d=0;d<s.count;d++){const h=.82+.3*Math.abs(Math.sin(s.getX(d)*9+s.getY(d)*7+s.getZ(d)*5));s.setXYZ(d,s.getX(d)*h,s.getY(d)*h*1.25+1,s.getZ(d)*h)}i.computeVertexNormals();const r=4e4,a=new Lr(i,Pn(new nn({roughness:1,flatShading:!0}),{vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;",color:"diffuseColor.rgb*=.75+.5*vn(vW.xz/1.3);"},"tree"),r),o=new Ve,l=new nt;a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.count=0;const c=(d,h)=>{const x=Math.sin(d*127.1+h*311.7)*43758.5453;return x-Math.floor(x)};let u=[1e9,1e9];return a.userData.update=(d,h,x)=>{if(x>3500){a.visible=!1;return}if(a.visible=!0,Math.hypot(d-u[0],h-u[1])<150)return;u=[d,h];let p=0;const M=1100,g=9;for(let m=Math.floor((d-M)/g);m<(d+M)/g;m++)for(let v=Math.floor((h-M)/g);v<(h+M)/g&&p<r;v++){const C=c(m,v),S=(m+C)*g,L=(v+c(v,m))*g;if(Math.hypot(S-d,L-h)>M||e(S,L)<.35+.5*c(m+7,v+3))continue;const T=n.at(S,L);if(t.some(_=>Math.hypot(S-_[0],L-_[1])<_[2]))continue;const f=2.2+c(m+5,v)*2.6;l.makeScale(f,f*1.15,f).setPosition(S,T-.4,-L),a.setMatrixAt(p,l),a.setColorAt(p,o.setHSL(.24+c(m,v+9)*.07,.36,.12+c(m+3,v)*.09)),p++}a.count=p,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)},a}function Zx(n){const e=new tn,t=Pn(new nn({roughness:1,side:zt}),{vh:"attribute float aD;varying float vD;",vb:"vD=aD;",fh:"varying float vD;",color:"float n=fb(vec2(atan(vW.z-uCut.y,vW.x-uCut.x)*uCut.z,vD*3.)/2.),m=vn(vW.xz*1.5+vD*4.);vec3 c=vD<.35?vec3(.10,.10,.105):vD<.9?mix(vec3(.38,.35,.31),vec3(.29,.27,.24),m):mix(vec3(.36,.24,.14),vec3(.24,.16,.10),n+vD*.06);diffuseColor.rgb=c*(.75+.5*m);"},"pit");return t.onBeforeCompile=(i=>s=>{i(s),s.fragmentShader=s.fragmentShader.replace(ml,"")})(t.onBeforeCompile),e.userData.build=(i,s,r,a)=>{for(const g of[...e.children])g.geometry.dispose(),e.remove(g);const o=160,l=[],c=[],u=[];for(let g=0;g<=o;g++){const m=g/o*Math.PI*2,v=i+Math.cos(m)*r,C=s+Math.sin(m)*r,S=n.at(v,C);for(const L of[-.4,.34,.36,.9,.92,a])l.push(v,S-L,-C),c.push(L);if(g<o)for(let L=0;L<5;L++){const T=g*6+L;u.push(T,T+1,T+6,T+1,T+7,T+6)}}const d=(g,m,v)=>{const C=new Mt;C.setAttribute("position",new rt(g,3)),C.setAttribute("aD",new rt(m,1)),C.setIndex(v),C.computeVertexNormals();const S=new xt(C,t);S.receiveShadow=!0,e.add(S)};d(l,c,u);const h=[],x=[],p=[],M=24;for(let g=0;g<=M;g++)for(let m=0;m<=o;m++){const v=m/o*Math.PI*2,C=r*g/M,S=i+Math.cos(v)*C,L=s+Math.sin(v)*C;h.push(S,n.at(S,L)-a,-L),x.push(a)}for(let g=0;g<M;g++)for(let m=0;m<o;m++){const v=g*(o+1)+m;p.push(v,v+o+1,v+1,v+1,v+o+1,v+o+2)}d(h,x,p)},e}const Kt={uT:{value:0},uMode:{value:0},uFQ:{value:null},uTW:{value:1},uMix:{value:0},uPix:{value:1},uEx:{value:1},uAlpha:{value:1},uLam:{value:60},uTrue:{value:0},uSel:{value:-1},uBlk:{value:-1},uDim:{value:0},uMin:{value:0},uFar:{value:1e9}},jx=`attribute vec3 iA,iB;attribute vec4 iD;attribute float iE;uniform sampler2D uFQ;uniform float uTW,uMix,uPix,uEx,uTrue,uSel,uBlk,uMin;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
void main(){vec2 uv=(vec2(mod(iE,uTW),floor(iE/uTW))+.5)/vec2(uTW,float(textureSize(uFQ,0).y));vec4 f=texture2D(uFQ,uv);float q=mix(f.x,f.y,uMix),p=mix(f.z,f.w,uMix);float dn=iD.x/1000.;vec3 d=iB-iA;float L=length(d);vec3 t=d/max(L,.001),s=normalize(cross(t,vec3(.0,1.,.0001))),u=cross(s,t);
vec3 c=mix(iA,iB,position.y);vec4 mv=modelViewMatrix*vec4(c,1.);float r=dn*.5*uEx;float mn=uPix*max(-mv.z,1.)*(.35+1.9*sqrt(dn));bool sel=abs(iE-uSel)<.5;vSel=sel?1.:0.;if(uTrue<.5)r=max(r,mn);else r=max(r,mn*.75);if(sel)r*=1.8;if(dn*1000.<uMin&&!sel)r=0.;
vec3 n=s*position.x+u*position.z;vec3 w=c+n*r+t*(position.y-.5)*r*.6;vS=iD.y+position.y*L;vA=atan(position.x,position.z);vQ=q;vV=q/3600./(.7854*dn*dn);vP=p;vDn=iD.x;vZ=iD.z;vC=mod(iD.w,2.);vIn=uBlk<-.5?1.:abs(floor(iD.w/2.)-1.-uBlk)<.5?1.:0.;vN=normalize(normalMatrix*n);vec4 m=modelViewMatrix*vec4(w,1.);vP3=-m.xyz;gl_Position=projectionMatrix*m;}`,Jx=`uniform float uT,uMode,uAlpha,uLam,uDim,uTrue,uFar;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
vec3 ramp(float x){x=clamp(x,0.,1.)*4.;vec3 a=vec3(.16,.27,.62),b=vec3(.10,.56,.86),c=vec3(.20,.86,.80),d=vec3(.98,.87,.35),e=vec3(1.,.42,.18);return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,e,x-3.);}
vec3 hue(float h){return .55+.45*cos(6.283*(h*.618034+vec3(0.,.33,.67)));}
void main(){float fr=1.-smoothstep(uFar*.6,uFar,length(vP3));if(fr<.02&&vSel<.5)discard;float q=abs(vQ);vec3 c=uMode<.5?ramp(log(1.+q)/log(3000.)):uMode<1.5?ramp(vP/80.):uMode<2.5?ramp(vV<0.?-vV/1.2:vV/1.2):uMode<3.5?ramp(log(vDn/80.)/log(16.)):hue(vZ);
float sg=sign(vQ),sp=.35+.65*clamp(abs(vV)/.8,0.,1.);float ph=fract((vS-sg*uT*uLam*sp*.55)/uLam*sg+abs(vA)*.045);float mv=step(.02,q);float pl=smoothstep(.0,.62,ph)*(1.-smoothstep(.62,.72,ph))*mv;
vec3 N=normalize(vN),E=normalize(vP3);float df=max(dot(N,normalize(vec3(.35,.85,.4))),0.),rim=pow(1.-max(dot(N,E),0.),2.5),spc=pow(max(dot(reflect(-E,N),normalize(vec3(.35,.85,.4))),0.),40.);
c=pow(c,vec3(1.7));vec3 o=c*(.38+.5*df)+c*pl*1.15+vec3(.6,.85,1.)*pl*pl*pl*.38+rim*c*.3+spc*.3;if(vC>.5)o=vec3(.75,.25,.22)*(.35+.6*df);if(vSel>.5)o=mix(o,vec3(1.),.45);float a=uAlpha;if(vIn<.5){o=mix(o,vec3(dot(o,vec3(.33)))*.35,uDim);a*=mix(1.,.35,uDim);}
gl_FragColor=vec4(o,a*fr);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,Qx=()=>{const e=[],t=[];for(let i=0;i<=8;i++){const s=i/8*Math.PI*2;if(e.push(Math.sin(s),0,Math.cos(s),Math.sin(s),1,Math.cos(s)),i<8){const r=i*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}}return{p:e,ix:t}};function $x(n,e){const t=n.n+e.length,i=Qx();let s=0;for(let y=0;y<n.n;y++)s+=Math.max(n.cnt[y]-1,0);for(const y of e)s+=y.pts.length-1;const r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s*4),l=new Float32Array(s);let c=0;const u=(y,k,F,I,G,H,Z)=>{r.set([y[0],y[2],-y[1]],c*3),a.set([k[0],k[2],-k[1]],c*3),o.set([F,I,G,H],c*4),l[c]=Z,c++};for(let y=0;y<n.n;y++){let k=0;for(let F=n.off[y];F<n.off[y+1]-1;F++){const I=n.xyz.subarray(F*3,F*3+3),G=n.xyz.subarray(F*3+3,F*3+6);u(I,G,n.dn[y],k,n.zone[y],n.closed[y]+2*(n.blk[y]+1),y),k+=Math.hypot(I[0]-G[0],I[1]-G[1])}}const d=c;e.forEach((y,k)=>{let F=0;for(let I=0;I<y.pts.length-1;I++){const G=y.pts[I],H=y.pts[I+1];u(G,H,y.dn,F,y.plant==="deoknam"?31:32,0,n.n+k),F+=Math.hypot(G[0]-H[0],G[1]-H[1])}});const h=512,x=Math.ceil(t/h),p=new Float32Array(h*x*4),M=new Fs(p,h,x,_n,Zt);M.needsUpdate=!0,Kt.uFQ.value=M,Kt.uTW.value=h;const g=(y,k,F)=>{const I=new kf;I.setAttribute("position",new rt(i.p,3)),I.setIndex(i.ix);const G=(Z,R)=>new Rs(Z.subarray(y*R,k*R),R);I.setAttribute("iA",G(r,3)),I.setAttribute("iB",G(a,3)),I.setAttribute("iD",G(o,4)),I.setAttribute("iE",G(l,1)),I.instanceCount=k-y;const H=new xt(I,new Tt({uniforms:{...Kt,uAlpha:F},vertexShader:jx,fragmentShader:Jx,transparent:!0,depthWrite:!0}));return H.frustumCulled=!1,H},m={value:1};Kt.uAlpha=m;const v=g(0,d,m),C=g(d,c,m);C.renderOrder=1;let S=null;const L=new Map;return{dist:v,trans:C,hour:(y,k)=>{const F=Math.floor(y)%24,I=(F+1)%24;Kt.uMix.value=y-Math.floor(y);const G=F+"|"+[...L.values()].map(H=>H.k).join();if(G!==S){S=G;for(let H=0;H<n.n;H++){const Z=H*4;p[Z]=Vi(n.q[F*n.n+H]),p[Z+1]=Vi(n.q[I*n.n+H]),p[Z+2]=n.p[F*n.n+H]/2,p[Z+3]=n.p[I*n.n+H]/2}for(const{s:H}of L.values())H.e.forEach((Z,R)=>{Z>=0&&(p[Z*4]=Vi(H.q[F][R]),p[Z*4+1]=Vi(H.q[I][R]))});e.forEach((H,Z)=>{const R=(n.n+Z)*4;p[R]=p[R+1]=H.q,p[R+2]=p[R+3]=60}),M.needsUpdate=!0}},val:(y,k)=>{const F=y*4,I=Kt.uMix.value;return{q:p[F]*(1-I)+p[F+1]*I,p:p[F+2]*(1-I)+p[F+3]*I}},day:y=>{const k=[],F=[];for(let I=0;I<24;I++){let G=Vi(n.q[I*n.n+y]);for(const{s:H}of L.values()){const Z=H.e.indexOf(y);Z>=0&&(G=Vi(H.q[I][Z]))}k.push(Math.abs(G)),F.push(n.p[I*n.n+y]/2)}return{q:k,p:F}},pick:(y,k,F,I,G,H,Z,R)=>{const z=new K,V=new K;let Y=9,re=-1;for(let ae=0;ae<c;ae++){if(Math.abs(r[ae*3]-H)>R||Math.abs(r[ae*3+2]-Z)>R||(z.set(r[ae*3],r[ae*3+1],r[ae*3+2]).project(y),V.set(a[ae*3],a[ae*3+1],a[ae*3+2]).project(y),z.z>1||V.z>1))continue;const de=(z.x+1)*I/2,J=(1-z.y)*G/2,pe=(V.x+1)*I/2,me=(1-V.y)*G/2,ye=(pe-de)**2+(me-J)**2,ue=ye?Math.min(1,Math.max(0,((k-de)*(pe-de)+(F-J)*(me-J))/ye)):0,ge=Math.hypot(de+ue*(pe-de)-k,J+ue*(me-J)-F);ge<Y&&(Y=ge,re=l[ae])}return re},ov:L,segs:c}}function ev(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0,x=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const x=n[h].index;for(let p=0;p<x.count;++p)d.push(x.getX(p)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Yc(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const x=[];for(let M=0;M<a[u].length;++M)x.push(a[u][M][h]);const p=Yc(x);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Yc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?Zt:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new st(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,x=u.count;h<x;h++)for(let p=0;p<t;p++){const M=u.getComponent(h,p);o.setComponent(h+d,p,M)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const tv=new Float64Array(1);new Int32Array(tv.buffer);const $t=1e3,Xr=.52;function Kc(n,e){const t=new DataView(n),i=[],s=new Map;let r=0,a=e.n*32;for(let o=0;o<e.n;o++,r+=32){const l=t.getUint16(r+8,1),c={x:t.getFloat32(r,1),y:t.getFloat32(r+4,1),n:l,rn:t.getUint16(r+10,1),nl:t.getUint8(r+12),mot:t.getUint8(r+13),f:[t.getUint8(r+14),t.getUint8(r+15)],g:[t.getUint8(r+16),t.getUint8(r+17)],sw:t.getUint8(r+18)/20,cw:t.getUint8(r+19)/5,nb:[0,1,2,3,4,5].map(v=>t.getUint16(r+20+v*2,1))},u=c.p=new Float32Array(l*2),d=c.l=new Float32Array(l),h=c.r=new Float32Array(l),x=c.s=new Float32Array(l);let p=0,M=0;for(let v=0;v<l;v++,a+=6)p+=t.getInt16(a,1),M+=t.getInt16(a+2,1),u[v*2]=c.x+p/50,u[v*2+1]=c.y+M/50,d[v]=t.getUint8(a+4)/5,h[v]=t.getUint8(a+5)/5,v&&(x[v]=x[v-1]+Math.hypot(u[v*2]-u[v*2-2],u[v*2+1]-u[v*2-1]));c.len=x[l-1],c.len<36&&(c.f=[0,0]);const g=(l>>1)*2,m=Math.floor(u[g]/$t)+"_"+Math.floor(u[g+1]/$t);s.has(m)||s.set(m,[]),s.get(m).push(c),i.push(c)}return{E:i,tiles:s,junc:new Map}}function nv(n,e,t){for(const i of t)n.junc.set(i.x+"_"+i.y,{...i,buf:e});for(const i of n.junc.keys())n.tiles.has(i)||n.tiles.set(i,[]);return n}const yr=(n,e,t)=>{e=Math.min(Math.max(e,0),n.len);let i=1;for(;i<n.n-1&&n.s[i]<e;)i++;const s=n.p,r=i*2,a=n.s[i]-n.s[i-1]||1,o=(e-n.s[i-1])/a,l=(s[r]-s[r-2])/a,c=(s[r+1]-s[r-1])/a;return{x:s[r-2]+(s[r]-s[r-2])*o+c*t,y:s[r-1]+(s[r+1]-s[r-1])*o-l*t,dx:l,dy:c}},iv=`float gF=1.;
float lnw(float x,float w,float a){return (1.-smoothstep(w*.5-a*.5,w*.5+a*.5+.0001,abs(x)))*min(1.,w/max(a,.0001));}
float ln(float x,float w){return lnw(x,w,fwidth(x));}
float bx(vec2 p,vec2 h){vec2 d=abs(p)-h,a=vec2(gF);vec2 s=1.-smoothstep(-a*.5,a*.5+.0001,d);return s.x*s.y;}
float tri(vec2 p,float w,float h){float e=max(abs(p.x)*h/w+p.y-h,-p.y);float a=gF*1.4;return 1.-smoothstep(-a,a+.0001,e);}
float arS(vec2 p){return max(bx(p-vec2(0.,1.5),vec2(.09,1.5)),tri(p-vec2(0.,2.9),.42,1.7));}
float arT(vec2 p,float d){p.x*=d;float s=max(bx(p-vec2(0.,1.2),vec2(.09,1.2)),bx(p-vec2(.3,2.4),vec2(.36,.14)));vec2 q=vec2(p.y-2.4,p.x-.6);return max(s,tri(q,.72,.75));}`,sv=()=>Pn(new nn({roughness:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{vh:"attribute vec4 aR;attribute vec4 aS;varying vec4 vR;varying vec4 vS;",vb:"vR=aR;vS=aS;",fh:"varying vec4 vR;varying vec4 vS;float gMk=0.,gLamp=0.;"+iv,color:`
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
 diffuseColor.rgb=c;`,rough:"roughnessFactor=mix(roughnessFactor,.6,gMk);",emi:"totalEmissiveRadiance+=uNight*(1.-uGhost)*diffuseColor.rgb*vec3(1.,.80,.55)*(gLamp*2.6+.10);"},"lane");function rv(n,e){const t=[],i=[],s=[],r=[],a=[];for(const l of n){const c=Math.max(l.cw,2.6),u=l.nl,d=(l.f[0]&3)+(l.f[1]&3)*4;let h=0;const x=Math.max(...l.l)+Math.max(...l.r);h=Math.max(3,Math.ceil(x/5)+1),h%2===0&&h++;for(let p=0;p<l.n;p++){const M=Math.max(p-1,0),g=Math.min(p+1,l.n-1),m=l.p[p*2],v=l.p[p*2+1];let C=l.p[g*2]-l.p[M*2],S=l.p[g*2+1]-l.p[M*2+1];const L=Math.hypot(C,S)||1;C/=L,S/=L;const T=t.length/3;for(let f=0;f<h;f++){const _=f/(h-1)*2-1,A=_<0?_*Math.max(l.l[p],c*.8):_*Math.max(l.r[p],c*.8),y=m+S*A,k=v-C*A;t.push(y,e.at(y,k)+Xr,-k),i.push(A,l.s[p],l.len,c),s.push(u,l.mot,d,l.sw),r.push(0,127,0,0)}if(p)for(let f=0;f<h-1;f++){const _=T+f,A=_-h;a.push(A,A+1,_,A+1,_+1,_)}}}const o=new Mt;return o.setAttribute("position",new st(new Float32Array(t),3)),o.setAttribute("normal",new st(new Int8Array(r),4,!0)),o.setAttribute("aR",new st(new Float32Array(i),4)),o.setAttribute("aS",new st(new Float32Array(s),4)),o.setIndex(new st(new Uint32Array(a),1)),o}function av(n,e){const t=new DataView(n.buf,n.off),i=n.nv,s=n.x*1e3+500,r=n.y*1e3+500,a=new Float32Array(i*3),o=new Float32Array(i*4),l=new Float32Array(i*4),c=new Int8Array(i*4);for(let d=0,h=0;d<i;d++,h+=8){const x=s+t.getInt16(h,1)/40,p=r+t.getInt16(h+2,1)/40,M=t.getUint16(h+4,1),g=M>32767;a.set([x,e.at(x,p)+Xr-(g?.03:.01),-p],d*3),o.set([g?10+(M-32768)/100:0,t.getUint16(h+6,1)/50,1e4,g?10:1e3],d*4),l.set([-1,0,0,g?3:0],d*4),c[d*4+1]=127}const u=new Mt;return u.setAttribute("position",new st(a,3)),u.setAttribute("normal",new st(c,4,!0)),u.setAttribute("aR",new st(o,4)),u.setAttribute("aS",new st(l,4)),u.setIndex(new st(new Uint32Array(n.buf.slice(n.off+i*8,n.off+i*8+n.ni*4)),1)),u}const ts=(n,e,t,i=0,s=0,r=0)=>new li(n,e,t).toNonIndexed().translate(i,s,r),Rn=(n,e,t,i=0,s=0,r=0,a=10)=>new ti(n,e,t,a).toNonIndexed().translate(i,s,r),Ct=(n,e)=>{const t=n.attributes.position.count,i=new Float32Array(t*3),s=new Ve(e);for(let r=0;r<t;r++)s.toArray(i,r*3);return n.setAttribute("color",new st(i,3)),n.deleteAttribute("uv"),n},Is=(n,e)=>(n.setAttribute("aL",new st(new Float32Array(n.attributes.position.count).fill(e),1)),n),Ri=n=>ev(n.map(e=>(e.attributes.aL||Is(e,-1),e))),ov=()=>{const n=[Ct(ts(1.5,.44,.22),1316634),Ct(ts(1.62,.56,.03,0,0,-.13),1777442)];return[-.54,-.18,.18,.54].forEach((e,t)=>{n.push(Is(Ct(new sl(.145,18).toNonIndexed().translate(e,0,.115),16777215),t));const i=new ti(.17,.17,.2,14,1,!0,-Math.PI/2,Math.PI).toNonIndexed().rotateX(Math.PI/2).translate(e,0,.2);n.push(Ct(i,1053204))}),Ri(n)},lv=()=>{const n=[Ct(ts(.34,.74,.2,0,2.75,0),1316634)];return n.push(Is(Ct(new ci(.25,.28).toNonIndexed().translate(0,2.92,.105),16777215),4),Is(Ct(new ci(.25,.28).toNonIndexed().translate(0,2.58,.105),16777215),5)),n.push(Ct(Rn(.05,.06,3.2,0,1.6,-.14),9278617)),Ri(n)},cv=()=>Ri([Ct(Rn(.11,.16,6.6,0,3.3,0,14),9278617),Ct(Rn(.24,.26,.3,0,.15,0,14),7305084),Ct(ts(.42,.75,.3,0,1.45,.02),7041912)]),uv=()=>Ri([Ct(Rn(.055,.095,1).rotateZ(-Math.PI/2).translate(.5,0,0),9278617)]),hv=()=>Ri([Ct(Rn(.07,.12,8.6,0,4.3,0,12),8357772),Ct(Rn(.19,.21,.4,0,.2,0,12),7041912),Ct(Rn(.045,.06,2.3).rotateZ(Math.PI/2-.12).translate(1.1,8.72,0),8357772),Ct(ts(.85,.1,.3,2.25,8.86,0),5594466),Is(Ct(ts(.7,.03,.24,2.25,8.8,0),16777215),6)]),fv=()=>Ri([Ct(Rn(.035,.035,2.9,0,1.45,0,8),10133925)]),dv=()=>Ri([Ct(Rn(.14,.19,7,0,3.5,0,14),9278617),Ct(Rn(.28,.3,.35,0,.17,0,14),7305084)]),pv=n=>Pn(new nn({vertexColors:!0,roughness:.5,metalness:.35,side:zt}),{vh:"attribute float aL;attribute vec2 aP;varying float vL;varying vec2 vP;varying vec3 vO;",vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;vL=aL;vP=aP;vO=position;",fh:"varying float vL;varying vec2 vP;varying vec3 vO;vec3 gE=vec3(0.);",color:`{int L=int(floor(vL+.5));if(vL>-.5){float g=floor(vP.x+.5),t=mod(uTime+vP.y,120.);float ph=mod(t-g*60.+120.,120.);
  // 한 방향 60초: 직진 초록 38초, 좌회전 화살표 14초, 노랑 3초, 나머지 빨강
  bool gr=ph<38.,ar=ph>=38.&&ph<52.,ye=ph>=52.&&ph<55.,re=!(gr||ye);vec3 off=vec3(.05),c=off;
  if(L==0)c=re?vec3(1.,.06,.03):off*vec3(1.6,.4,.4);else if(L==1)c=ye?vec3(1.,.62,.05):off*vec3(1.6,1.2,.4);
  else if(L==2){vec2 q=vec2(-(vO.x-.18),vO.y);float m=max(step(abs(q.y),.022)*step(abs(q.x),.09),step(abs(q.x-.05)+abs(q.y)*1.,.055));c=ar&&m>.5?vec3(.05,1.,.45):off*.7;}
  else if(L==3)c=gr?vec3(.05,1.,.5):off*vec3(.4,1.4,.8);
  else if(L==4||L==5){float o=mod(ph+60.,120.);bool w=o<30.;bool bl=o>16.&&fract(uTime)>.5;vec2 q=vec2(vO.x,vO.y-(L==4?2.92:2.58));float m=max(step(length(q-vec2(0.,.085)),.03),max(step(abs(q.x),.035)*step(abs(q.y-.0),.055),step(abs(abs(q.x)-(L==5?.028+max(0.,-q.y)*.3:.02)),.014)*step(abs(q.y+.07),.05)));c=m>.5&&(L==4?!w:w&&!bl)?(L==4?vec3(1.,.08,.04):vec3(.05,1.,.45)):vec3(.02);}
  else c=mix(vec3(.75),vec3(1.,.86,.62),uNight);
  diffuseColor.rgb=c;gE=L==6?c*uNight*4.:c*step(.3,max(c.r,max(c.g,c.b)))*mix(1.1,2.2,uNight);}}`,emi:"totalEmissiveRadiance+=gE*(1.-uGhost*.6);"},n),mv=512,gv=256,Jn=8,qr=16;function xv(){const n=document.createElement("canvas");n.width=mv*Jn/2,n.height=gv*qr/2;const e=n.getContext("2d"),t=new Tu(n);t.colorSpace=en,t.anisotropy=8;const i=n.width/Jn,s=n.height/qr;return{c:n,x:e,t,w:i,h:s}}const vv='"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif',br=(n,e,t,i,s=700)=>{do{if(n.font=`${s} ${i}px ${vv}`,n.measureText(e).width<=t)break;i-=1}while(i>8);return i},Ua=(n,e,t,i,s,r)=>{n.beginPath(),n.roundRect(e,t,i,s,r)},Er=n=>n.replace(/-?beon-gil/,"beon-gil"),th={dir(n,e,t,i){n.fillStyle="#0b5a34",i.mot||(n.fillStyle="#0a4a9c"),Ua(n,0,0,e,t,8),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,Ua(n,5,5,e-10,t-10,6),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";const s=e/2,r=i.l,a=i.a,o=i.r;n.lineWidth=9,n.lineCap="butt",n.beginPath(),n.moveTo(s,t-10),n.lineTo(s,a?t*.52:t*.66),n.stroke();const l=(u,d,h)=>{n.save(),n.translate(u,d),n.rotate(h),n.beginPath(),n.moveTo(0,-13),n.lineTo(11,5),n.lineTo(-11,5),n.fill(),n.restore()};a&&l(s,t*.5,0),r&&(n.beginPath(),n.moveTo(s+4,t*.7),n.lineTo(s-20,t*.7),n.stroke(),l(s-24,t*.7,-Math.PI/2)),o&&(n.beginPath(),n.moveTo(s-4,t*.7),n.lineTo(s+20,t*.7),n.stroke(),l(s+24,t*.7,Math.PI/2));const c=(u,d,h,x)=>{br(n,u.ko,x,23),n.fillText(u.ko,d,h),br(n,Er(u.en),x,12,500),n.fillText(Er(u.en),d,h+20)};a&&c(a,s,t*.2,e*.6),r&&c(r,(s-38)/2+4,t*.66,s-50),o&&c(o,e-(s-38)/2-4,t*.66,s-50)},name(n,e,t,i){n.fillStyle="#0a4a9c";const s=t*.18,r=t*.64;n.beginPath(),n.moveTo(4,s),n.lineTo(e-28,s),n.lineTo(e-4,s+r/2),n.lineTo(e-28,s+r),n.lineTo(4,s+r),n.closePath(),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",br(n,i.ko,e-60,40),n.fillText(i.ko,e/2-10,t*.43),br(n,Er(i.en),e-60,15,500),n.fillText(Er(i.en),e/2-10,t*.68)},spd(n,e,t,i){n.beginPath(),n.arc(e/2,t/2,t*.48,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(e/2,t/2,t*.42,0,7),n.lineWidth=t*.11,n.strokeStyle="#d3121b",n.stroke(),n.fillStyle="#111",n.textAlign="center",n.textBaseline="middle",n.font=`800 ${i.v>99?t*.4:t*.5}px Arial,sans-serif`,n.fillText(i.v,e/2,t*.53)},walk(n,e,t){const i=e/2;n.fillStyle="#0a4a9c",n.beginPath(),n.moveTo(i,2),n.lineTo(i+t*.48,t*.42),n.lineTo(i+t*.48,t-3),n.lineTo(i-t*.48,t-3),n.lineTo(i-t*.48,t*.42),n.closePath(),n.fill(),n.fillStyle="#fff",n.beginPath(),n.moveTo(i,t*.16),n.lineTo(i+t*.36,t*.86),n.lineTo(i-t*.36,t*.86),n.fill(),n.strokeStyle="#111",n.fillStyle="#111",n.beginPath(),n.arc(i+1,t*.36,t*.045,0,7),n.fill(),n.lineWidth=t*.055,n.lineCap="round",n.beginPath(),n.moveTo(i,t*.43),n.lineTo(i-2,t*.6),n.lineTo(i-t*.09,t*.78),n.moveTo(i-2,t*.6),n.lineTo(i+t*.08,t*.78),n.moveTo(i-t*.1,t*.55),n.lineTo(i,t*.45),n.lineTo(i+t*.1,t*.54),n.stroke()},child(n,e,t,i){n.fillStyle="#f4c414",Ua(n,e/2-t*.48,2,t*.96,t-4,8),n.fill(),th.spd(n,e,t,i)}};function _v(n,e,t){const i=new tn,s=new tn,r=new tn;i.add(s,r);const a=sv(),o=new Map,l=A=>A===65535?null:{ko:e.names[A],en:e.en[A]||""},c=xv(),u=pv("stm"),d={head:[ov(),1600],ped:[lv(),1600],pole:[cv(),800],arm:[uv(),1e3],lamp:[hv(),1600],sp:[fv(),1200],gant:[dv(),200]},h={};for(const A in d){const[y,k]=d[A],F=new Lr(y,u,k);y.setAttribute("aP",new Rs(new Float32Array(k*2),2)),F.count=0,F.frustumCulled=!1,F.castShadow=!0,F.receiveShadow=!0,h[A]=F,r.add(F)}const x=Jn*qr,p=new ci(1,1),M=Pn(new nn({map:c.t,alphaTest:.5,roughness:.45}),{vh:"attribute vec4 aUV;varying vec2 vQ;",vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;vQ=aUV.xy+uv*aUV.zw;",fh:"varying vec2 vQ;",color:"",emi:"totalEmissiveRadiance+=diffuseColor.rgb*(.05+uNight*.55)*(1.-uGhost*.6);"},"sgn"),g=M.onBeforeCompile;M.onBeforeCompile=A=>{g(A),A.fragmentShader=A.fragmentShader.replace("#include <map_fragment>","diffuseColor*=texture2D(map,vQ);")};const m=new Lr(p,M,2400);p.setAttribute("aUV",new Rs(new Float32Array(2400*4),4)),m.count=0,m.frustumCulled=!1,m.castShadow=!1,r.add(m);const v=new Lr(new ci(1,1).rotateY(Math.PI),Pn(new nn({color:8160393,roughness:.6,metalness:.3}),{vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;"},"sgb"),2400);v.count=0,v.frustumCulled=!1,r.add(v);const C=new nt,S=new nt,L=new K;let T=new Map;const f=(A,y)=>{const F={},I=[];for(const z in h)F[z]=0;let G=0,H=0;T=new Map,c.x.clearRect(0,0,c.c.width,c.c.height);const Z=(z,V,Y,re,ae,de=0,J=0,pe=1,me=1,ye=1)=>{const ue=h[z];if(F[z]>=ue.instanceMatrix.count)return;const ge=F[z]++;C.makeRotationY(ae).scale(L.set(pe,me,ye)).setPosition(V,re,-Y),ue.setMatrixAt(ge,C),ue.geometry.attributes.aP.setXY(ge,de,J)},R=(z,V,Y,re,ae,de,J,pe,me=1)=>{if(G>=2400)return;const ye=z+JSON.stringify(V);let ue=T.get(ye);if(ue===void 0){if(T.size>=x)return;ue=T.size,T.set(ye,ue);const ke=ue%Jn*c.w,ve=Math.floor(ue/Jn)*c.h;c.x.save(),c.x.translate(ke+2,ve+2),th[z](c.x,c.w-4,c.h-4,V),c.x.restore()}const ge=z==="spd"||z==="walk"||z==="child",Pe=ue%Jn,ce=Math.floor(ue/Jn),Le=1/Jn,Ae=1/qr,Ue=ge?.5:1;p.attributes.aUV.setXYZW(G,Pe*Le+Le*(1-Ue)/2+4e-4,1-(ce+1)*Ae+6e-4,Le*Ue-8e-4,Ae-.0012),C.makeRotationY(de).scale(L.set(J,pe,1)).setPosition(Y,ae,-re),m.setMatrixAt(G++,C),me&&!ge?(S.makeTranslation(-Math.sin(de)*.03,0,-Math.cos(de)*.03).multiply(C),v.setMatrixAt(H++,S)):me&&(S.makeRotationY(de).scale(L.set(J*.62,pe*.62,1)).setPosition(Y-Math.sin(de)*.02,ae,-re-Math.cos(de)*.02),v.setMatrixAt(H++,S))};for(let z=Math.floor((A-650)/$t)-1;z<=(A+650)/$t+1;z++)for(let V=Math.floor((y-650)/$t)-1;V<=(y+650)/$t+1;V++)for(const Y of n.tiles.get(z+"_"+V)||[]){let re=1e9;for(let ae=0;ae<Y.n;ae+=2)re=Math.min(re,Math.hypot(Y.p[ae*2]-A,Y.p[ae*2+1]-y));re<650&&I.push([re,Y])}I.sort((z,V)=>z[0]-V[0]);for(const[,z]of I){const V=Math.max(z.cw,2.6),Y=z.nl,re=z.sw>1.9||z.mot;for(const ae of[0,1]){const de=z.f[ae],J=ae?1:-1,pe=ce=>ae?z.len-ce:ce;if(z.len<16)continue;const me=(ce,Le)=>{const Ae=yr(z,pe(ce),Le*J);return Ae.dx*=J,Ae.dy*=J,Ae.z=t.at(Ae.x,Ae.y)+Xr,Ae},ye=ce=>Math.atan2(-ce.dx,ce.dy),ue=z.g[ae]&1,ge=(z.g[ae]>>1)*2,Pe=V+Math.min(.9,Math.max(z.sw*.4,.35));if(de&2){const ce=me(.6,Pe),Le=ye(ce),Ae=Math.min(Math.max(V-.6,3),Y>5?11:7.5);Z("pole",ce.x,ce.y,ce.z,Le),Z("arm",ce.x,ce.y,ce.z+6.2,Le+Math.PI,0,0,Ae,1,1);const Ue=Y>5?[Ae-.7,Ae*.52]:[Ae-.7];for(const ke of Ue){const ve=ce.x-ce.dy*ke,pt=ce.y+ce.dx*ke;Z("head",ve,pt,ce.z+5.82,Le,ue,ge)}R("name",l(z.rn),ce.x-ce.dy*.95,ce.y+ce.dx*.95,ce.z+4.5,Le,1.7,.85);for(const ke of[1,-1]){const ve=me(3,ke*Pe),pt=ve.dy*-ke,et=-ve.dx*-ke;Z("ped",ve.x,ve.y,ve.z,Math.atan2(pt,-et),ue,ge)}}else if(de&1)for(const ce of[1])for(const Le of[5.6]){const Ae=me(Le,ce*Pe),Ue=ye(Ae);Z("sp",Ae.x,Ae.y,Ae.z,Ue),R("walk",{},Ae.x-Math.sin(Ue)*-.06,Ae.y-Math.cos(Ue)*.06,Ae.z+2.6,Ue,.72,.72)}if(de&2&&Y>3&&z.len>110){const ce=me(Math.min(75,z.len*.6),Pe),Le=ye(ce),Ae=Math.min(V*.62,7),Ue=ae*3,ke={l:l(z.nb[Ue]),a:l(z.nb[Ue+1]),r:l(z.nb[Ue+2]),mot:0};if(ke.l||ke.a||ke.r){Z("gant",ce.x,ce.y,ce.z,Le),Z("arm",ce.x,ce.y,ce.z+6.7,Le+Math.PI,0,0,Ae,1.3,1.3),Z("arm",ce.x,ce.y,ce.z+5.7,Le+Math.PI,0,0,Ae,1.1,1.1);const ve=Ae-1.9,pt=ce.x-ce.dy*ve,et=ce.y+ce.dx*ve;R("dir",ke,pt+Math.sin(Le)*.14,et-Math.cos(Le)*.14,ce.z+6.2,Le,3.9,1.95)}}if(z.len>70){const ce=me(z.len*.5+10,Pe),Le=ye(ce),Ae=z.mot?80:Y>3?50:30;Z("sp",ce.x,ce.y,ce.z,Le),R("spd",{v:Ae},ce.x+Math.sin(Le)*.06,ce.y-Math.cos(Le)*.06,ce.z+2.6,Le,.66,.66)}}if(re){const ae=z.mot?40:34;for(const de of[1,-1])for(let J=ae*.5+(de<0?ae*.5:0);J<z.len-3;J+=ae){if(J<9)continue;const pe=yr(z,J,de*(V+(z.mot?.6:.55)));Z("lamp",pe.x,pe.y,t.at(pe.x,pe.y)+Xr,Math.atan2(-pe.dx*de,pe.dy*de)+Math.PI)}}}for(const z in h)h[z].count=F[z],h[z].instanceMatrix.needsUpdate=!0,h[z].geometry.attributes.aP.needsUpdate=!0;m.count=G,v.count=H,m.instanceMatrix.needsUpdate=v.instanceMatrix.needsUpdate=!0,p.attributes.aUV.needsUpdate=!0,c.t.needsUpdate=!0,i.userData.n={...F,sign:G,slots:T.size}};let _=[1e9,1e9];return i.userData.update=(A,y,k)=>{let F=!1;if(r.visible=k<1700,s.visible=k<7e3,k<7e3){const I=Math.min(2600,900+k*.9),G=Math.floor(A/$t),H=Math.floor(y/$t),Z=Math.ceil(I/$t);let R=[];for(let z=G-Z;z<=G+Z;z++)for(let V=H-Z;V<=H+Z;V++){const Y=z+"_"+V;if(!o.has(Y)&&n.tiles.has(Y)){const re=Math.hypot((z+.5)*$t-A,(V+.5)*$t-y);re<I+$t*.7&&R.push([re,Y])}}R.sort((z,V)=>z[0]-V[0]);for(const[,z]of R.slice(0,3)){const V=new xt(rv(n.tiles.get(z),t),a),Y=n.junc.get(z);if(V.receiveShadow=!0,Y){const re=new xt(av(Y,t),a);re.receiveShadow=!0,V.add(re)}s.add(V),o.set(z,V),F=!0}if(o.size>90)for(const[z,V]of o){const[Y,re]=z.split("_").map(Number);Math.hypot((Y+.5)*$t-A,(re+.5)*$t-y)>4800&&(s.remove(V),V.traverse(ae=>ae.geometry.dispose()),o.delete(z))}}return r.visible&&Math.hypot(A-_[0],y-_[1])>120&&(_=[A,y],f(A,y),F=!0),F},i.userData.cross=(A,y)=>{let k=null,F=1e9;for(const I of n.E)for(const G of[0,1]){if(!(I.f[G]&2)||I.nl<4||I.len<60)continue;const H=yr(I,G?I.len:0,0),Z=Math.hypot(H.x-A,H.y-y)-Math.min(I.nl,8)*60;if(Z<F){F=Z;const R=yr(I,G?I.len-14:14,(G?1:-1)*I.cw*.3),z=G?1:-1;k={x:R.x,y:R.y,az:Math.atan2(-R.dx*z,R.dy*z),name:e.names[I.rn]}}}return k},i}const Mv={a:"에이",b:"비",c:"씨",d:"디",e:"이",f:"에프",g:"지",h:"에이치",i:"아이",j:"제이",k:"케이",l:"엘",m:"엠",n:"엔",o:"오",p:"피",q:"큐",r:"알",s:"에스",t:"티",u:"유",v:"브이",w:"더블유",x:"엑스",y:"와이",z:"제트"},Zc={영:0,공:0,일:1,이:2,삼:3,사:4,오:5,육:6,륙:6,칠:7,팔:8,구:9},jc={십:10,백:100,천:1e3},Io=n=>/[십백천]/.test(n)?[...n].reduce((e,t)=>t in jc?[e[0]+(e[1]||1)*jc[t],0]:[e[0],Zc[t]],[0,0]).reduce((e,t)=>e+t):+[...n].map(e=>Zc[e]).join(""),ji="[영공일이삼사오육륙칠팔구십백천]+",Jc=n=>n.replace(new RegExp(ji,"g"),e=>Io(e)),Ir=n=>n.toLowerCase().replace(/\(주\)|㈜|주식회사|\(유\)|유한회사|재단법인|사단법인/g,"").replace(/[^0-9a-z가-힣]/g,"").replace(/[a-z]/g,e=>Mv[e]).replace(/씨/g,"시").replace(/광역시|특별자치시|특별시/g,"시").replace(/청사$/,"청").replace(/여자고등학교/g,"여고").replace(/여자중학교/g,"여중").replace(/초등학교/g,"초").replace(/고등학교/g,"고").replace(/중학교/g,"중").replace(/대학교/g,"대").replace(/제(?=\d+(동|단지|차|호))/g,""),Sv=[["카이스트","한국과학기술원"],["지스트","광주과학기술원"],["엘에이치","한국토지주택공사"],["코레일","한국철도공사"],["정부청사","정부대전청사"],["정부종합청사","정부대전청사"],["정부청사","정부세종청사"],["정부종합청사","정부세종청사"]].map(n=>n.map(Ir)),Qc=n=>[...n].flatMap(e=>{const t=e.charCodeAt(0)-44032;return t<0||t>11171?[e]:[t/588|0,100+(t%588/28|0),...t%28?[200+t%28]:[]]}),yv=(n,e,t)=>{if(Math.abs(n.length-e.length)>t)return 99;let i=e.map((s,r)=>r+1);i.unshift(0);for(let s=1;s<=n.length;s++){const r=[s];let a=s;for(let o=1;o<=e.length;o++)r[o]=Math.min(i[o]+1,r[o-1]+1,i[o-1]+(n[s-1]===e[o-1]?0:1)),r[o]<a&&(a=r[o]);if(a>t)return 99;i=r}return i[e.length]};function bv(n,e){const t=[],i=new Map,s=new Map,r=new RegExp("^"+e+"(시(?!청))?");for(const x of n)for(const p in x){const[M,g]=p.split("_").map(Number);x[p].forEach((m,v)=>{const C=m[2].split(" "),S=C.pop(),L=C.pop()||"",T=C.pop()||"",f={a:m,x:M,y:g,n:v,no:S,do:L,gu:T};t.push(f);let _=i.get(L);if(_||i.set(L,_=[]),_.push(f),m[0]){const A=Ir(m[0]),y=Ir(m[1]),k=A+(y&&!A.endsWith(y)?y:"");f.c=A;let F=s.get(A);F||s.set(A,F={c:A,s:A.replace(r,""),e:[],full:new Map}),F.e.push(f),(k!==A||y)&&F.full.set(k,(F.full.get(k)||[]).concat(f))}})}const a=[...i.keys()].filter(x=>x.length>1).sort((x,p)=>p.length-x.length),o=[...s.values()],l=(x,p)=>p.a[5]-x.a[5]||p.a[8]-x.a[8],c=x=>{let p=x.replace(/\s+/g,"").replace(new RegExp(`(로)(${ji})가`),(C,S,L)=>S+Io(L)+"가"),M="",g;a.some(C=>p.startsWith(C))||(p=p.replace(new RegExp(`^${e}(특별자치시|특별시|광역시|시)?(?=.*[동가로리])`),"")),(g=p.match(/^([가-힣]{1,2}구|[가-힣]{2,3}[읍면])(?=.)/))&&t.some(C=>C.gu===g[1])&&(M=g[1],p=p.slice(g[0].length));let m=a.find(C=>p.startsWith(C)),v=m?p.slice(m.length):"";return!m&&(g=p.match(/^([가-힣]+?)제?(\d|[일이삼사오육칠팔구])동/))&&i.has(g[1]+"동")&&(m=g[1]+"동",v=p.slice(g[0].length)),m?{gu:M,d:m,rest:v,e:i.get(m).filter(C=>!M||C.gu===M)}:null},u=(x,p)=>{const M=new Map;for(const g of x){const m=g.gu+g.do+(g.c||g.no);let v=M.get(m);v||M.set(m,v=[]),v.push(g)}return[...M.values()].map(g=>g.sort(l)).sort((g,m)=>(g[0].a[5]<8)-(m[0].a[5]<8)||(p?Math.hypot(g[0].x+.5-p[0]/1e3,g[0].y+.5-p[1]/1e3)-Math.hypot(m[0].x+.5-p[0]/1e3,m[0].y+.5-p[1]/1e3):l(g[0],m[0])))},d=(x,p,M,g)=>{const m=Ir(x),v=m.replace(r,"")||m;if(m.length<2)return null;const C=A=>M?A.filter(y=>y.gu===M.gu&&y.do===M.do):A,S=[m];for(const[A,y]of Sv)(m===A||v===A)&&S.push(y);new RegExp(`(${ji})(동|단지|차)`).test(m)&&S.push(m.replace(new RegExp(`(${ji})(?=동|단지|차)`,"g"),A=>Io(A))),S.push(...S.map(A=>A.replace(/아파트/,"")).filter(A=>A.length>1&&!S.includes(A)));const L=[];for(const A of o){let y=0,k=A.e;for(const F of S){const I=F===m?0:.1;let G=0,H=A.e;if(A.c===F||A.s===F||A.c===v||A.s.replace(/아파트$/,"")===F)G=6;else if(/역$/.test(F)&&A.c===F+"사")G=5.8;else if(A.full.has(F))G=6,H=A.full.get(F);else{const Z=/\d(동|호)$/.test(F)&&[...A.full.keys()].find(R=>R.replace(/아파트/,"")===F.replace(/아파트/,"")||R.endsWith(F)&&F.length>5);Z?(G=5.5,H=A.full.get(Z)):A.c.startsWith(F)||A.s.startsWith(F)?G=4:A.c.endsWith(F)?G=4.2:F.length>2&&A.c.includes(F)&&(G=2)}G&&G-I>y&&(y=G-I,k=H)}y&&(k=C(k),k.length&&L.push([y,A,k]))}if(!L.length&&g&&m.length>3){const A=Qc(m),y=Math.max(1,Math.floor(A.length*.16));let k=y+1;for(const F of o)for(const[I,G]of[[F.c,F.e],[F.s,F.e],.../\d(동|호)$/.test(m)?F.full:[]]){if(Math.abs(I.length-m.length)>1||(I.match(/\d+/g)||[]).join()!==(m.match(/\d+/g)||[]).join())continue;const H=yv(A,Qc(I),y);if(H<k&&(k=H,L.length=0),H===k&&H<=y){const Z=C(G);Z.length&&L.push([1.5,F,Z])}}}if(!L.length)return null;const T=Math.max(...L.map(A=>A[0])),f=[];let _=0;return T>=5&&(_=f.push(...u(L.filter(A=>A[0]===T).flatMap(A=>A[2]),p))),L.filter(A=>T<5||A[0]<T).sort((A,y)=>y[0]-A[0]||A[1].c.length-y[1].c.length||l(A[2][0],y[2][0])).forEach(A=>f.push(...u(A[2],p))),{kind:"name",score:T,groups:f,len:m.length,same:_}};return{find:(x,p,M)=>{const g=x.replace(/(\d)\s+(?=\d)/g,"$1-").trim(),m=c(g);let v=null;if(m){const S=[...new Set(m.e.map(f=>f.gu))];let L=m.rest.replace(/(건물|주소|집)$/,"");if(!L||/^(주민센터|행정복지센터)?$/.test(L)&&!L){const f=S.map(_=>m.e.filter(A=>A.gu===_)).sort((_,A)=>A.length-_.length)[0];if(f){const _=k=>f.map(F=>F[k]).sort((F,I)=>F-I)[f.length>>1],A=_("x"),y=_("y");v={kind:"dong",score:6,gu:f[0].gu,do:m.d,x:A*1e3+500,y:y*1e3+500,groups:[]}}return v}const T=L.replace(/^번지/,"").match(new RegExp(`^(산)?(\\d+|${ji})(?:번지)?(?:(?:-|다시|대시|에|의|하이픈|번지)?(\\d+|${ji})(?:번지|호)?)?(?:번지|호)?$`));if(T){const f=(T[1]||"")+Jc(T[2]),_=T[3]?Jc(T[3]):"",A=f+(+_?"-"+_:"");let y=m.e.filter(F=>F.no===A),k=null;if(!y.length&&(y=m.e.filter(F=>F.no.split("-")[0]===f),y.length)){const F=G=>Math.abs((+G.no.split("-")[1]||0)-(+_||0)),I=Math.min(...y.map(F));y=y.filter(G=>F(G)===I),k=A}return{kind:"addr",score:y.length?6:0,want:(m.gu?m.gu+" ":"")+m.d+" "+A,other:k,groups:y.length?[y.sort((F,I)=>l(F,I)||!F.c-!I.c)]:[]}}for(const f of S){const _=d(L,p,{gu:f,do:m.d},M);_&&(!v||_.score>v.score)&&(v=_)}v&&(v.score=Math.min(v.score,v.score>=4?6:v.score))}const C=d(g,p,null,M);return C&&(!v||C.score>=v.score)?C:v},size:t.length}}const lt=n=>document.querySelector(n),Ke=(n,e=0)=>Number(n).toLocaleString("ko-KR",{maximumFractionDigits:e,minimumFractionDigits:e}),Qt=n=>String(n).replace(/[&<>"]/g,e=>"&#"+e.charCodeAt(0)+";"),$c="linear-gradient(90deg,#29459e,#1a8fdb,#33dbcc,#fade59,#ff6b2e)",eu=[["유량",["0","50","600","3,000 m³/h"]],["수압",["0","20","40","60","80 m"]],["유속",["0","0.3","0.6","0.9","1.2 m/s"]],["관경",["80","160","320","640","1,280 mm"]],["급수구역",null]],jn={...Bt.zones};function Ev(n){var he;const{M:e,N:t,E:i,G:s,st:r,P:a}=n,o=e.buildings.stats,l=lt("#left"),c=lt("#right"),u=[];let d=null,h=-1;Object.assign(jn,t.zone_names||{});for(const E of t.zones)jn[E]??(jn[E]=E);const x=!!t.mains_virtual;lt("#truth").textContent=(e.fixture?"시험용 가짜 자료입니다. 실제 도시가 아닙니다. ":"")+(e.base.flat?"땅 높이는 아직 넣지 않아 평평합니다. ":"")+(x?"공급관, ":"")+"배수관과 유량은 가상 모의입니다. 실제 관망도가 아닙니다.";const p=E=>E.gu===E.dong?E.gu:E.gu+" "+E.dong,M=E=>E.ext?"에서 들어오는 물 (가상 자리)":E.cap?` ${Ke(E.cap)} m³/일`:"",g=E=>{const O=P=>Math.round(255*(.55+.45*Math.cos(6.283*(E*.618034+P))));return`rgb(${O(0)},${O(.33)},${O(.67)})`},m=E=>E.map(([O,P,B])=>`<label class="row"><span>${P}</span><input type="checkbox" role="switch" data-k="${O}" ${B?"checked":""}></label>`).join(""),v=["수도관","표시","찾기","자료"];l.innerHTML=`<div class="tabs" role="tablist">${v.map((E,O)=>`<button role="tab" id="tab${O}" aria-controls="pane${O}" data-tab="${O}" aria-selected="${!O}">${E}</button>`).join("")}</div>
 <section id="pane0" role="tabpanel" aria-labelledby="tab0"><h3>수도관 색</h3><div class="seg" id="mode">${eu.map((E,O)=>`<button data-m="${O}" aria-pressed="${!O}">${E[0]}</button>`).join("")}</div><div id="leg"></div>
 <h3>땅속 보기</h3><label class="sl"><span>수도관 비침</span><input id="xr" type="range" min="0" max="1" step=".05" value="1"></label><label class="sl"><span>도시 흐리게</span><input id="gh" type="range" min="0" max="1" step=".05" value=".1"></label><button id="cut" class="wide" aria-pressed="false">화면 가운데 땅 파서 보기</button></section>
 <section id="pane1" role="tabpanel" aria-labelledby="tab1" hidden><h3>상수도</h3>${m([["trans",x?"배수지 공급관 (가상)":"송수관 (공식 노선)",1],["distr","배수관 (가상)",1],["bd","생활권·소블록 경계",1],["lab","이름표",1]])}<h3>도시</h3>${m([["bld","건물",1],["roads","도로",1],["str","차선·신호등·표지판",1],["tree","나무 (추정)",1],["sat","위성사진 입히기",0]])}<h3>빛</h3>${m([["sun","시각에 맞춘 햇빛",0],["q","고품질 그늘",1]])}</section>
 <section id="pane2" role="tabpanel" aria-labelledby="tab2" hidden><h3>건물 찾기</h3><input id="find" type="search" aria-label="건물 찾기" placeholder="건물 이름이나 지번 주소"><div id="hits"></div></section>
 <section id="pane3" role="tabpanel" aria-labelledby="tab3" hidden><h3>출처</h3><button id="src" class="wide">출처와 정확도</button><h3>실제 지도와 비교</h3><button id="gsat" class="wide">같은 위치 위성사진 열기 (구글)</button></section>`;const C=E=>{l.querySelectorAll("[data-tab]").forEach((O,P)=>O.setAttribute("aria-selected",P===E)),l.querySelectorAll("section").forEach((O,P)=>O.hidden=P!==E)},S=document.body.classList,L=matchMedia("(max-width:760px)"),T=lt("#menu"),f=(E,O)=>{S.remove("clean"),S.toggle("menu",E),O>=0&&C(O),E&&L.matches&&(c.hidden=!0),A()},_=E=>{S.toggle("clean",E),E?S.remove("menu"):b(),A()},A=()=>{const E=S.contains("menu"),O=S.contains("clean");T.setAttribute("aria-expanded",E),T.querySelector("span").textContent=E?"접기":O?"메뉴 보이기":"메뉴",T.setAttribute("aria-label",E?"메뉴 접기":O?"메뉴 보이기":"메뉴 열기"),T.title=O?"메뉴 보이기 (H)":E?"메뉴 접기 (Esc)":"메뉴 열기"};T.onclick=()=>S.contains("clean")?_(!1):f(!S.contains("menu")),lt("#clean").onclick=()=>_(!0),lt("#legend").onclick=()=>f(!0,0),A(),addEventListener("keydown",E=>{E.ctrlKey||E.metaKey||E.altKey||E.repeat||/^(search|text)$/.test(E.target.type||"")||(E.key.toLowerCase()==="h"?_(!S.contains("clean")):E.key==="Escape"&&(S.contains("clean")?_(!1):S.contains("menu")?(f(!1),T.focus()):c.hidden||Xe.clear()))});const y=()=>{const E=eu[r.mode];lt("#leg").innerHTML=E[1]?`<div class="leg" style="background:${$c}"></div><div class="tick">${E[1].map(O=>`<span>${O}</span>`).join("")}</div>`:`<div class="cat">${t.zones.map((O,P)=>`<span><i style="background:${g(P)}"></i>${jn[O]||O}</span>`).join("")}</div>`,lt("#legend").innerHTML=`<b>${E[0]}</b>`+(E[1]?`<span><i style="background:${$c}"></i><u>${E[1].map(O=>`<s>${O}</s>`).join("")}</u></span>`:"<em>색마다 다른 배수지</em>")};y(),l.onclick=E=>{const O=E.target.closest("button");if(O){if(O.dataset.tab&&C(+O.dataset.tab),O.dataset.m&&(r.mode=+O.dataset.m,n.PU.uMode.value=r.mode,l.querySelectorAll("#mode button").forEach(P=>P.setAttribute("aria-pressed",P===O)),y()),O.id==="cut"){const P=!r.cut;n.cam.position.distanceTo(n.ctl.target),P?(n.setCut(!0),n.go(r.cutC[0],r.cutC[1],52,.8,.5,1600)):n.setCut(!1),O.setAttribute("aria-pressed",P),O.textContent=P?"다시 덮기 (관 굵기 3배로 표시 중)":"화면 가운데 땅 파서 보기"}if(O.id==="src"&&Q(),O.id==="gsat"){const P=n.view(),[B,U]=kx(e.geo,P.x,P.y),W=Math.round(Math.max(8,Math.min(20,Math.log2(156543*Math.cos(U/57.3)/(.768*P.d/innerHeight)))));window.open(`https://www.google.com/maps/@?api=1&map_action=map&center=${U.toFixed(6)},${B.toFixed(6)}&zoom=${W}&basemap=satellite`,"_blank","noopener")}if(O.dataset.go){const[P,B,U]=O.dataset.go.split(",").map(Number);n.go(P,B,320,.95,.5),U>=0&&Xe.building(U)}}},l.oninput=E=>{const O=E.target;O.id==="xr"&&(r.xray=+O.value),O.id==="gh"&&(r.ghost=+O.value);const P=O.dataset.k;if(P){const B=O.checked;P==="bd"?r.bd=B:n.grp[P]&&(n.grp[P].visible=B),P==="tree"&&(r.tree=B),P==="sat"&&wt(B),P==="trans"&&(r.trans=B),P==="distr"&&(r.distr=B),P==="lab"&&(lt("#labels").hidden=!B,lt("#labels").style.display=B?"":"none"),P==="sun"&&(r.sunLink=B,n.light()),P==="q"&&(r.q=B),r.dirty=!0}};let k=null,F=null;const I=()=>lt("#hits"),G=()=>F??(F=(async()=>{const E=[...new Set(e.buildings.tiles.map(P=>Math.floor(P.x/5)+"_"+Math.floor(P.y/5)))],O=await Promise.all(E.map(Y));return k=new Map,n.B.where.forEach((P,B)=>k.set(P.join(),B)),bv(O,Bt.name)})().catch(E=>{throw F=null,E})),H=({a:E,x:O,y:P,n:B})=>`<button class="hit" data-go="${re(O,P,B)},${k.get([O,P,B].join())}">${Qt(E[0]||E[2])} ${Qt(E[1])}<br><span class="note">${Qt(E[2])}, ${Ke(E[5],1)} m</span></button>`,Z=async(E,O)=>{k||(I().innerHTML='<p class="note">건물 목록을 불러오는 중</p>');const P=await G(),B=n.view();return I().innerHTML="",P.find(E,[B.x,B.y],O)},R=(E,O=0)=>{if(E.kind==="dong"){Xe.clear(),n.go(E.x,E.y,1900,.8,.3);return}const P=E.groups[O][0];I().innerHTML=H(P),I().querySelector("button").click()},z=async E=>{if(!E.trim()){I().innerHTML="";return}const O=await Z(E,!0);if((O==null?void 0:O.kind)==="dong")return R(O);const P=O?(O.groups.length>7?O.groups.map(B=>B[0]):O.groups.flat()).slice(0,8):[];I().innerHTML=P.map(H).join("")||'<p class="note">찾은 건물이 없습니다.</p>'};lt("#find").onchange=E=>z(E.target.value);const V={},Y=E=>V[E]??(V[E]=Yu(un+"attr/"+E+".bgz")),re=(E,O,P)=>{var W,ee;const B=n.B.where.findIndex(D=>D[0]===E&&D[1]===O&&D[2]===P),U=(ee=(W=n.B).center)==null?void 0:ee.call(W,B);return U?U.join(","):`${E*1e3+500},${O*1e3+500}`},ae=new Map;n.B.center=E=>{if(ae.has(E))return ae.get(E);for(const O of n.B.grp.children){const P=O.geometry.attributes.aI.array,B=O.geometry.attributes.position.array;P[3]<=E;{let U=0,W=0,ee=0;for(let D=3,j=0;D<P.length;D+=4,j+=3)P[D]===E&&(U+=B[j],W-=B[j+2],ee++);if(ee)return ae.set(E,[U/ee,W/ee]),ae.get(E)}}};const de=E=>{c.innerHTML=E;{let O=null;for(const P of[...c.childNodes]){if(P.nodeType!==1){P.remove();continue}if(P.id==="kp"||P.className==="kp"){O=null;continue}(!O||P.tagName==="H3"&&O.childElementCount)&&(O=document.createElement("div"),O.className="cd",P.before(O)),O.append(P)}c.firstElementChild.insertAdjacentHTML("afterbegin",'<button class="x" aria-label="닫기">×</button>')}c.hidden=!1,L.matches&&(S.remove("menu"),A()),c.scrollTop=0,c.querySelector(".x").onclick=Xe.clear},J=E=>"<dl>"+E.filter(O=>O&&O[1]!=="").map(([O,P])=>`<dt>${O}</dt><dd>${P}</dd>`).join("")+"</dl>";let pe=[];const me=["#2fa8d6","#d9822b","#9a6bff"],ye=310,ue=112,ge=34,Pe=E=>ge+Math.min(E,23)/23*(ye-ge-8),ce=(E,O)=>{const B=E.flatMap(ie=>ie.v),U=Math.max(...B),W=O==="m"?Math.max(0,Math.floor((Math.min(...B)-2)/5)*5):Math.min(0,...B),ee=ie=>8+(1-(ie-W)/(U-W||1))*(ue-20-8),D=ie=>ie.v.map((fe,le)=>Pe(le).toFixed(1)+","+ee(fe).toFixed(1)).join(" "),j=pe.push({ss:E,unit:O})-1,se=E.filter(ie=>!ie.d).length===1;return`<div class="ro" data-ro="${j}"></div><svg class="ch" data-ch="${j}" viewBox="0 0 ${ye} ${ue}" role="img" aria-label="${O==="m"?"시간별 수압":"시간별 유입 유량"}">${[W,(W+U)/2,U].map(ie=>`<line x1="${ge}" x2="${ye-8}" y1="${ee(ie)}" y2="${ee(ie)}" stroke="#ffffff1c"/><text x="${ge-5}" y="${ee(ie)+4}" text-anchor="end">${Ke(ie,U<20&&ie!==W?1:0)}</text>`).join("")}${[0,6,12,18,23].map(ie=>`<text x="${Pe(ie)}" y="${ue-3}" text-anchor="${ie===23?"end":"middle"}">${ie}시</text>`).join("")}${se?`<polygon fill="${E[0].c}" opacity=".14" points="${Pe(0)},${ee(W)} ${D(E[0])} ${Pe(23)},${ee(W)}"/>`:""}<line class="now" x1="${Pe(r.h)}" x2="${Pe(r.h)}" y1="4" y2="${ue-20}" stroke="#fff9"/>${[...E].reverse().map(ie=>`<polyline fill="none" stroke="${ie.c}" stroke-width="2" stroke-linejoin="round" ${ie.d?'stroke-dasharray="4 3" opacity=".75"':""} points="${D(ie)}"/>`).join("")}</svg>`},Le=(E,O)=>{const P=Math.floor(O)%24,B=O-Math.floor(O);return E[P]*(1-B)+E[(P+1)%24]*B},Ae=(E,O)=>{const P=c.querySelector(`[data-ro="${E}"]`),B=pe[E];!P||!B||(P.innerHTML=`<time>${String(Math.floor(O)%24).padStart(2,"0")}:${String(Math.floor(O%1*60)).padStart(2,"0")}</time>`+B.ss.filter(U=>!U.d).map(U=>{const W=B.ss.find(ee=>ee.d&&ee.n===U.n);return`<span><i style="background:${U.c}"></i>${U.n} <b>${Ke(Le(U.v,O),1)}</b>${W?` <small>정상 ${Ke(Le(W.v,O),1)}</small>`:""}</span>`}).join(""))},Ue=(E,O)=>{const P=E.querySelector(".now");P.setAttribute("x1",Pe(O)),P.setAttribute("x2",Pe(O))};let ke=null;c.onpointermove=E=>{var U,W;const O=(W=(U=E.target).closest)==null?void 0:W.call(U,"svg.ch");if(ke&&ke!==O&&(Ue(ke,r.h),Ae(+ke.dataset.ch,r.h),ke=null),!O)return;ke=O;const P=O.getBoundingClientRect(),B=Math.max(0,Math.min(23,Math.round(((E.clientX-P.left)/P.width*ye-ge)/(ye-ge-8)*23)));Ue(O,B),Ae(+O.dataset.ch,B)},c.onpointerleave=()=>{ke&&(Ue(ke,r.h),Ae(+ke.dataset.ch,r.h),ke=null)};const ve=()=>{const E=lt("#kp");E&&pt&&(E.innerHTML=pt()),c.querySelectorAll("svg.ch").forEach(O=>{O!==ke&&(Ue(O,r.h),Ae(+O.dataset.ch,r.h))})};let pt=null;const et=E=>{const O=Math.min(...E),P=Math.max(...E)-O||1,B=W=>(Math.min(W,23)/23*96+2).toFixed(1),U=W=>(20-(W-O)/P*16).toFixed(1);return`<svg class="sp" viewBox="0 0 100 24" aria-hidden="true"><polyline points="${E.map((W,ee)=>B(ee)+","+U(W)).join(" ")}"/><circle cx="${B(r.h)}" cy="${U(Le(E,Math.min(r.h,23)))}" r="2.6"/></svg>`},He=E=>'<div class="kp">'+E.map(([O,P,B,U,W,ee])=>`<div${W?' class="w"':""}><span>${O}</span><b>${P}<small>${B}</small></b>${U?`<em>${U}</em>`:""}${ee?et(ee):""}</div>`).join("")+"</div>",ht=E=>{const O=Math.floor(r.h)%24,P=r.h-Math.floor(r.h);return E[O]*(1-P)+E[(O+1)%24]*P},Pt=E=>{var fe;h=E,d={k:"b",i:E};const O=t.blocks[E],P=((fe=r.scen)==null?void 0:fe.i)===E?r.scen.k:"base";n.PU.uBlk.value=E,n.PU.uDim.value=.8;const B=O.sensors.filter(le=>le.t==="flow"),U=O.sensors.filter(le=>le.t!=="flow"),W=me;pe=[];const ee=le=>B[0].base.map((Se,oe)=>B.reduce((Be,De)=>Be+De[le][oe],0)),D=P!=="base",j=le=>ee(le).reduce((Se,oe)=>Se+oe,0),se=D&&j("base")>O.demand*1.2,ie=(le,Se)=>{const oe=le-Se;return D&&!se?Math.abs(oe)<.05?"정상과 같음":`정상보다 ${oe<0?"−":"+"}${Ke(Math.abs(oe),1)}`:""};pt=()=>{const le=ht(ee(P)),Se=U.map(Be=>ht(Be[P])),oe=Se.indexOf(Math.min(...Se));return He([["지금 유입 유량",Ke(le,1),"m³/h",ie(le,ht(ee("base"))),D,ee(P)],["가장 낮은 수압 ("+U[oe].id.split("-")[1]+")",Se[oe]<0?"0 미만":Ke(Se[oe],1),Se[oe]<0?"":"m",Se[oe]<0?"물을 보내지 못하는 상태":ie(Se[oe],ht(U[oe].base)),D,Se[oe]<0?0:U[oe][P]]])+(se?'<p class="note">이 소블록은 정상 계산의 유입량이 수요보다 많아(다른 곳으로 지나가는 물 포함) 정상과 직접 비교하지 않습니다.</p>':"")},de(`<h2>소블록 ${O.id} <span class="tag v">임의 경계</span></h2><p class="note">${p(O)} 생활권. 실제 소블록 경계를 받으면 바꿉니다.</p><div id="kp">${pt()}</div>${J([["가상 관로",Ke(O.km,1)+" km"],["가상 수요",Ke(O.demand)+" m³/일"],["공급 배수지",jn[O.zone]],["경계 밸브",O.valves.length+"개 닫힘"]])}
  <h3>상황 재생</h3><div class="seg" id="sc"><button data-s="base" aria-pressed="${P==="base"}">정상</button><button data-s="leak" aria-pressed="${P==="leak"}">누수</button><button data-s="rev" aria-pressed="${P==="rev"}">유향 반전</button></div><p class="note">${P==="leak"?`가상 누수 평균 ${Ke(O.leak.q.reduce((le,Se)=>le+Se,0)/24,1)} m³/h를 넣은 결과입니다. 점선은 정상일 때입니다.`:P==="rev"?`상시 유입 밸브를 닫고 예비 유입(F2)을 열었습니다. 오전 8시 기준 관 ${O.common}개 중 ${O.reversed}개에서 물 방향이 바뀝니다.`:"유량계 2대와 압력계 3대를 둔 가상 배치입니다."}</p>
  <h3>블록 유입 유량 (m³/h)</h3>${ce([{n:"유입",v:ee(P),c:W[0]},...P!=="base"?[{n:"유입",v:ee("base"),c:"#a9a5bd",d:1}]:[]],"q")}<h3>수압 (m)</h3>${ce([...U.map((le,Se)=>({n:le.id.split("-")[1],v:le[P],c:W[Se]})),...P!=="base"?U.map((le,Se)=>({n:le.id.split("-")[1],v:le.base,c:W[Se],d:1})):[]],"m")}`),ve(),lt("#sc").onclick=le=>{const Se=le.target.dataset.s;Se&&(n.scenario(E,Se),Pt(E))}},St=E=>E>=i.n?"":jn[t.zones[i.zone[E]]]||"",Xe={clear(){c.hidden=!0,d=null,h=-1,n.U.sel.value.set(-1,-1),n.PU.uSel.value=-1,n.PU.uBlk.value=-1,n.PU.uDim.value=0,n.scenario(0,null),r.dirty=!0,Oe()},pipe(E){n.PU.uSel.value=E,n.U.sel.value.set(-1,-1),d={k:"p",e:E};const O=a.val(E,r.h);if(E>=i.n){const U=t.mains[E-i.n];de(`<h2>${x?"배수지 공급관":"송수관"} ${x?'<span class="tag v">가상</span>':'<span class="tag o">공식 노선</span>'}</h2>${He([["유량 (가상)",Ke(U.q),"m³/h"],["관경 (가상)",Ke(U.dn),"mm"]])}${J([["출발",t.plants.find(W=>W.id===U.plant).name],["가는 곳",U.to.map(W=>jn[W]).join(", ")||"계통 연결관"],["길이",Ke(U.km,1)+" km"]])}<p class="note">${x?"노선은 "+(t.plants.find(W=>W.id===U.plant).ext?"시 경계의 가상 자리":"정수장")+"에서 배수지까지 큰길을 따라 만든 가상 노선입니다.":"노선은 상수도사업본부 급수구역도에서 옮겼습니다."} 관경과 유량은 계산값입니다.</p>`);return}const P=a.day(E),B=Math.abs(O.q)/3600/(Math.PI/4*(i.dn[E]/1e3)**2);de(`<h2>${Qt(t.names[i.name[E]]||"이름 없는 도로")} 아래 배수관 <span class="tag v">가상</span></h2>${He([["유량",Ke(Math.abs(O.q),1),"m³/h",0,0,P.q],["수압",Ke(O.p,1),"m",0,0,P.p],["유속",Ke(B,2),"m/s"],["관경",Ke(i.dn[E]),"mm"]])}${J([["길이",Ke(i.len[E])+" m"],["공급 배수지",St(E)],["상태",i.closed[E]?"경계 밸브 닫힘":"통수 중"]])}<p class="note">도로 위치는 실제 자료이고, 관은 도로를 따라 만든 가상 관입니다.</p>`)},async building(E){n.PU.uSel.value=-1,n.U.sel.value.set(E,0),d={k:"g",i:E};const[O,P,B]=n.B.where[E],U=(await Y(Math.floor(O/5)+"_"+Math.floor(P/5)))[O+"_"+P][B];(d==null?void 0:d.i)===E&&de(`<h2>${Qt(U[0]||U[3]||"건물")} ${Qt(U[1])}</h2><p class="note">${Qt(U[2])}</p>${J([["높이",Ke(U[5],1)+" m"],["높이 근거",U[12]==2?"추정값":U[12]==3||U[12]==5?"층수를 추정해 환산":["건축물대장 높이","층수로 환산","정보 없음, 4 m로 표시"][U[11]]],["층수",(U[6]?`지상 ${U[6]}층`:"")+(U[7]?`, 지하 ${U[7]}층`:"")],["용도",Qt(U[3])],["구조",Qt(U[4])],["건축면적",U[8]?Ke(U[8])+" m²":""],["연면적",U[9]?Ke(U[9])+" m²":""],["사용승인",Qt(U[10])]])}<p class="note">${U[12]==2?"위성지도에서 외곽을 재어 넣은 추정 건물":U[12]==1||U[12]==3?"행정안전부 도로명주소 건물":"국토교통부 GIS건물통합정보"+(U[12]?", 층수는 도로명주소":"")}. 지붕 색은 연출입니다. <a href="https://map.naver.com/p/search/${encodeURIComponent(e.city.name+" "+U[2])}" target="_blank" rel="noopener">네이버 지도에서 이 주소 보기</a></p>`)},time(){const E=Math.floor(r.h)%24,O=Math.floor(r.h%1*60);lt("#clock").textContent=String(E).padStart(2,"0")+":"+String(O).padStart(2,"0"),lt("#hour").value=r.h,lt("#dem").textContent=`가상 수요 ${Ke(t.stats.demand_day/24*ht(t.pattern))} m³/h`,(d==null?void 0:d.k)==="b"&&ve(),(d==null?void 0:d.k)==="p"&&Math.abs((Xe.lt||0)-r.h)>.2&&(Xe.lt=r.h,Xe.pipe(d.e))},sat(E){E&&(q().checked=!0,wt(!0))},compass(E,O){const P=Math.atan2(E.position.x-O.target.x,E.position.z-O.target.z),B=P.toFixed(2);B!==Xe.ca&&(Xe.ca=B,$e.firstElementChild.style.transform=`rotate(${B}rad)`)},labels(E,O,P){if(lt("#labels").style.display==="none")return;const B=innerWidth,U=innerHeight;for(const W of u){let ee=W.on(O)&&Math.hypot(W.p[0]-E.position.x,W.p[1]+E.position.z)<Math.max(900,O*6);if(ee&&(P.set(W.p[0],s.at(W.p[0],W.p[1])+W.up,-W.p[1]).project(E),ee=P.z<1&&Math.abs(P.x)<1.05&&Math.abs(P.y)<1.05),ee!==W.vis&&(W.vis=ee,W.el.style.display=ee?"":"none"),ee){if(W.txt){const D=W.txt();if(D!==W.last){W.last=D;const[j,se]=D.split("|");W.el.innerHTML=`<small>${j}</small><b>${se}</b>`}}W.el.style.transform=`translate(${((P.x+1)*B/2).toFixed(1)}px,${((1-P.y)*U/2).toFixed(1)}px) translate(-50%,-100%)`}}}},q=()=>l.querySelector("[data-k=sat]"),wt=E=>{if(E&&!n.sat.key)return q().checked=!1,ft();E&&n.sat.bad&&!n.sat.ok&&n.sat.setKey(n.sat.key),n.sat.on=E;for(const O of["str","tree"]){const P=l.querySelector(`[data-k=${O}]`);P.checked===E&&(P.checked=!E,P.dispatchEvent(new Event("input",{bubbles:!0})))}lt("#attr").hidden=!E},ft=E=>de(`<h2>위성사진 입히기</h2><p class="note">${E||"위성사진은 아직 준비 중입니다. 준비되면 이 단추만 켜면 바로 보입니다."}</p>`);n.sat.onstate=E=>{E==="bad"&&(q().checked=!1,wt(!1),ft("지금은 브이월드에서 위성사진을 받지 못합니다. 잠시 뒤 다시 켜 주세요."))};const $e=lt("#comp");$e.onclick=()=>{const E=n.view();n.glide({...E,az:0,pol:.03})};const xe=(E,O,P,B,U,W)=>{const ee=document.createElement("div");ee.className="lb "+O,ee.textContent=P,ee.style.display="none",lt("#labels").append(ee),u.push({p:E,el:ee,up:B,on:U,txt:W,vis:!1})},dt=E=>{let O=0,P=0,B=0;for(let U=0;U<E.length-1;U++){const W=E[U][0]*E[U+1][1]-E[U+1][0]*E[U][1];O+=W,P+=(E[U][0]+E[U+1][0])*W,B+=(E[U][1]+E[U+1][1])*W}return[P/(3*O),B/(3*O)]};for(const E in e.base.gu)xe(dt(e.base.gu[E][0]),"gu",E,120,O=>O>7e3);for(const E of t.plants)xe(E.p,"plant",E.name+M(E),60,O=>O>200);for(const E of t.boosters||[])xe(E.p,"tank",E.name+(E.off?" (가동중지)":""),9,O=>O<4500);for(const E of t.tanks)xe(E.p,"tank",`${E.name}${E.vol?` ${Ke(E.vol)} m³`:""}${E.off?` (${E.off})`:""}`,30,O=>O<13e3);t.blocks.forEach((E,O)=>{E.c=dt(E.ring),xe(E.c,"block",E.id,45,P=>P<9e3&&P>250);for(const P of E.sensors)xe(P.p,"sen",P.id,6,B=>h===O&&B<4e3,()=>{var U;const B=((U=r.scen)==null?void 0:U.i)===O?r.scen.k:"base";return`${P.t==="flow"?"유량계":"압력계"} ${P.id.split("-")[1]}|${Ke(ht(P[B]),1)} ${P.t==="flow"?"m³/h":"m"}`});xe(E.leak.p,"leak","가상 누수 지점",22,()=>{var P;return((P=r.scen)==null?void 0:P.i)===O&&r.scen.k==="leak"},()=>`가상 누수 지점|${Ke(ht(E.leak.q),1)} m³/h`)});for(const E of t.areas)xe(dt(E.ring[0]),"block",`${p(E)} 생활권 (${Bt.tag})`,150,O=>O>=9e3&&O<22e3);const Ie=lt("#views"),Oe=()=>Ie.querySelectorAll("button").forEach(E=>E.setAttribute("aria-pressed",E.dataset.b!==void 0&&+E.dataset.b===h));Ie.innerHTML=`<select id="city" aria-label="도시 고르기">${Object.keys(ni).map(E=>`<option value="${E}" ${E===dl?"selected":""}>${ni[E].name}</option>`).join("")}</select><div class="g"><button data-v="map">지도처럼 보기</button><button data-v="cross">교차로 보기</button><button data-v="all">${Bt.name} 전체</button></div>`+t.areas.map((E,O)=>`<div class="g"><button data-v="${O}">${E.gu} 생활권</button>${t.blocks.map((P,B)=>P.area===E.id?`<button class="bk" data-b="${B}" aria-label="소블록 ${P.id}">${P.id}</button>`:"").join("")}</div>`).join("");const N=()=>{const E=n.view(),O=n.grp.str.userData.cross(E.x,E.y);return O?(r.cut&&lt("#cut").click(),n.go(O.x,O.y,44,1.36,O.az),O.name):null},b=()=>{if(S.contains("clean"))return;S.remove("tight","stack");const E=()=>lt("#top").offsetWidth+Ie.scrollWidth+44>innerWidth;E()&&(S.add("tight"),E()&&S.add("stack"))};b(),addEventListener("resize",b),(he=document.fonts)==null||he.addEventListener("loadingdone",b),lt("#city").onchange=E=>qu(E.target.value),Ie.onclick=E=>{const O=E.target.closest("button");if(O){if(O.dataset.b!==void 0){const P=+O.dataset.b;n.scenario(0,null),Pt(P);const B=t.blocks[P].c;n.go(B[0],B[1],1050,.8,.35)}else if(O.dataset.v==="map"){$e.click();return}else if(O.dataset.v==="cross")Xe.clear(),N();else if(Xe.clear(),O.dataset.v==="all")n.go(...Xu(e.base),.86,.32);else{const P=t.areas[+O.dataset.v].id,B=t.blocks.filter(W=>W.area===P),U=B.reduce((W,ee)=>[W[0]+ee.c[0]/B.length,W[1]+ee.c[1]/B.length],[0,0]);n.go(U[0],U[1],2600,.82,.35)}Oe()}};const Q=()=>de(`<h2>출처와 정확도</h2><p><span class="tag">실제 자료</span></p>${J([["건물",`${Ke(o.total)}동`],["자료에 적힌 높이",`${Ke(o.measured)}동`],["층수로 환산",`${Ke(o.floors)}동`],["높이 정보 없음",`${Ke(o.default)}동`],["도로 면적",Ke(e.surface.roads.area_km2,1)+" km²"],o.juso?["도로명주소 건물로 채움",`${Ke(o.juso)}동`]:0,["지형 격자","25 m"],["시 면적",Ke(e.base.area_km2,1)+" km²"]])}<p class="note">국토교통부 GIS건물통합정보(${Qt(o.date)}), 행정안전부 실폭도로·도로구간${o.juso?"·도로명주소 건물":""}, 국토지리정보원 등고선${e.surface.water.area_km2?"·실폭하천":""}. 모두 브이월드에서 받았습니다. 나무, 지붕 색, 건물 외벽 무늬는 연출입니다. 숲은 건물과 도로에서 떨어진 비탈을, 운동장은 학교 건물 사이의 빈 땅을 추정해 칠했습니다. ${o.juso?"건물통합정보에 없는 건물은 도로명주소 건물로 채웠고, 높이는 층수로 환산했습니다. ":""}${o.hand?`두 자료에 모두 없는 건물 ${o.hand}동은 브이월드 위성지도에서 재어 넣었습니다(추정). `:""}${o.demolished?`재개발로 헐린 것으로 보이는 옛 건물 ${Ke(o.demolished)}동은 뺐습니다. `:""}${o.floor_est?`층수가 없거나 잘못 적힌 건물 ${Ke(o.floor_est)}동은 층수를 추정했습니다. `:""}그 밖에 자료에 없는 건물은 빠져 있을 수 있습니다. 도로의 위치, 폭, 이름은 실제 자료이고, 차로 수, 차선, 횡단보도, 신호등, 표지판, 가로등, 제한속도의 자리와 값은 도로 폭과 교차로 모양에서 추정했습니다.${e.surface.water.area_km2?"":" 강과 하천은 자료를 아직 받지 못해 빠져 있습니다."}${e.surface.water.sea_km2?" 바다는 행정구역 밖의 해안을 대강 그려 해수면 높이로 평평하게 둔 것입니다.":""}${e.base.outside_estimated?" 시 경계 밖의 땅 높이는 등고선이 없어 추정한 값입니다.":""}</p><p><span class="tag o">${x?"공식 자료에서 옮김":"공식 도면에서 옮김"}</span></p><p class="note">${t.notes?Qt(t.notes.tanks+" "+(t.tanks_note||"")+" "+t.notes.mains):x?"정수장과 배수지의 이름, 용량, 주소는 상수도사업본부 공개 자료입니다. 위치는 주소로 찾은 뒤 공식 수위와 땅 높이가 맞는 곳으로 맞춘 추정값이라 실제와 차이가 있을 수 있습니다. "+Qt(t.tanks_note||"")+" 대전시 통계는 별도의 송수관이 없다고 적고 있어, 정수장에서 배수지까지 가는 길은 가상 공급관으로 그렸습니다.":"정수장, 배수지, 송수관 노선은 상수도사업본부 급수구역도의 그림에서 읽었습니다."}${t.georef.err_m!=null?` 경계선을 맞춘 오차는 중앙값 ${Ke(t.georef.err_m)} m입니다.`:""} 측량 좌표가 아닙니다.</p><p><span class="tag v">가상 모의</span></p>${J([["배수관 총연장",Ke(t.stats.km)+" km"],t.official.pipe_dist_m?["공식 배수관 통계",Ke(t.official.pipe_dist_m/1e3)+" km"]:0,["하루 수요",Ke(t.stats.demand_day)+" m³"],["유량 수지 오차",t.stats.mass_err_m3h.toExponential(0)+" m³/h"]])}<p class="note">배수관은 도로를 따라 만들었고 관경, 유량, 수압은 수리계산 결과입니다. ${t.notes?Qt(t.notes.sim):`하루 수요는 공식 급수인구와 1인당 급수량(${t.official.year||2025}년)을 곱했습니다.`} ${t.stats.devices?"산과 언덕이 있어 수압이 15 m보다 낮은 곳에는 가상 가압장, 65 m보다 높은 곳에는 가상 감압밸브를 두었습니다. ":""}${t.boosters&&!t.notes?`물 사용량은 동별 급수인구와 구별 사용량에, 관경은 구별 관경 연장에 맞췄습니다(2025년 말 대전시 통계). 가압장 ${t.boosters.length}곳은 통계의 주소로 놓았고, 그중 ${t.boosters.filter(E=>E.loc==="dong").length}곳은 번지가 없거나 찾지 못해 동 안의 대략 자리입니다. `:""}소블록 6개의 경계와 계측기 위치는 임의로 정했습니다. 물이 움직이는 속도는 보기 쉽게 과장했습니다.</p>`);lt("#play").onclick=()=>{r.play=!r.play,lt("#play").setAttribute("aria-pressed",r.play),lt("#play").setAttribute("aria-label",r.play?"멈춤":"재생")};{const E=t.pattern,O=Math.max(...E)*1.08,P=[...E,E[0]].map((B,U)=>`${U*10},${(30-B/O*30).toFixed(1)}`).join(" ");lt("#curve").innerHTML=`<polygon points="0,30 ${P} 240,30"/><polyline points="${P}" vector-effect="non-scaling-stroke"/>`}return lt("#hour").oninput=E=>{r.h=+E.target.value%24,Xe.time(),r.sunLink&&n.light()},Xe.time(),Xe.cross=N,Xe.block=Pt,Xe.place=Z,Xe.visit=R,Xe.load=G,Xe.panel=de,Xe.menu=f,Xe.clean=_,Xe}const Tv={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12},tu="열두|열한|열|다섯|여섯|일곱|여덟|아홉|한|두|세|네|\\d{1,2}",nu=n=>Tv[n]??+n,wv={1:1,2:2,3:3,일:1,이:2,삼:3,원:1,투:2,쓰리:3,둘:2,셋:3,하나:1},Av=/켜|보여|보이게|표시|나타|띄워|틀어/,Ia=/꺼|끄|숨겨|숨기|없애|안보이|지워|가려|빼/,Rv=/찾아|찾기|찾고|검색|어디/,nh=[["수압",1],["압력",1],["유속",2],["속도",2],["관경",3],["굵기",3],["급수구역",4],["유량",0]],Fo=[["trans",/송수관|공급관/,"송수관"],["distr",/배수관/,"배수관"],["bld",/건물|빌딩/,"건물"],["str",/차선|신호등|표지판|가로등|횡단보도/,"차선과 신호등"],["roads",/도로/,"도로"],["sat",/위성|항공사진/,"위성사진"],["tree",/나무|숲/,"나무"],["bd",/경계|테두리/,"경계"],["lab",/이름표|라벨|이름|글자/,"이름표"],["sun",/햇빛|햇볕|태양/,"시각에 맞춘 햇빛"],["q",/그늘|그림자/,"고품질 그늘"]],Cv=(n,e)=>{const t=e.replace(/\s/g,""),i=t.replace(/\d?배수지$/,""),s=t.match(/^제?(\d)배수지$/);return s?new RegExp(`(^|[^\\d가-힣]|제|세종)(${s[1]}|${"영일이삼사오육칠팔구"[s[1]]})배수지`).test(n):n.includes(t)||n.includes(i+"배수지")};function Fa(n,e){var T;let t=n.toLowerCase().replace(/[.,!?~·"'%]/g,f=>f==="%"?"퍼센트":"").replace(/\s+/g,""),i=[],s;const r=f=>f.test(t),a=r(/많이|크게돌|확|훨씬|더욱/)?2.2:r(/조금|살짝|약간/)?.4:1;if(r(/마이크(를)?(꺼|끄|종료)|그만들어|음성(을)?(꺼|끄|종료)|음성인식(을)?(꺼|끄)/))return[{k:"mic"}];if(r(/도움말|명령어|사용법|뭐라고말|할수있는말/))return[{k:"help"}];if(r(/화면만|지도만/))return[{k:"clean",on:!r(/해제|취소|그만/)}];if(r(/메뉴|패널/))return[{k:"menu",on:!r(/접|닫|꺼|끄|숨|없애|치워/)}];if(r(Rv)){const f=n.replace(/[.,!?]/g,"").replace(/\s*(을|를|이|가|은|는)?\s*(좀\s*)?(찾아|찾기|찾고|검색|어디).*$/,"").replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,"").trim();if(f)return[{k:"find",q:f}]}const o=r(/이동|가자|가줘|가봐|가보|로가|데려|보여|비춰|날아|선택|열어/);let l=!1;const c=e.areas.findIndex(f=>t.includes(f.gu)),u=c<0?null:e.areas[c].id,d=e.areas.findIndex(f=>t.includes(f.dong.replace(/[동읍면]$/,""))),h=t.replace(e.gu,"");for(const f of e.others)if(h.includes(f.name)&&o)return i.push({k:"city",id:f.id}),i;s=t.match(/(에이|a|비|b|삐|v)(?:소?블[록럭])?-?(1|2|3|일|이|삼|원|투|쓰리|둘|셋|하나)(?!\d|0|시|분|퍼)/);let x=-1;if(s&&!(/^(비|삐)$/.test(s[1])&&/^(일|이)$/.test(s[2])&&!r(/블[록럭]|누수|반전|정상|이동|보여|가/))&&(x=e.blocks.indexOf((/에이|a/.test(s[1])?"A":"B")+wv[s[2]])),x<0&&(s=t.match(/(?:([1-6])번?째?|(첫|두|세|네|다섯|여섯)번째?)소?블[록럭]|소?블[록럭]([1-6])번?/))){let f=+(s[1]||s[3]||0)||{첫:1,두:2,세:3,네:4,다섯:5,여섯:6}[s[2]];x=u?e.blocks.indexOf(u+f):f-1}if(x>=0&&x<e.blocks.length&&(i.push({k:"block",i:x}),l=!0),!l){for(const[f,_]of e.tanks.entries())if(Cv(t,_)){i.push({k:"tank",i:f}),l=!0;break}}if(!l){for(const[f,_]of e.plants.entries())if(t.includes(_)||t.includes(_.replace(/(아리수)?정수(장|센터)$/,"")+"정수")||t.includes(_.replace(/정수(장|센터)$/,"")+"정수")){i.push({k:"plant",i:f}),l=!0;break}}if(!l){for(const[f,_]of(e.boosters||[]).entries())if(t.includes(_.replace(/\s/g,""))){i.push({k:"boost",i:f}),l=!0;break}}!l&&r(/교차로|사거리|네거리|거리(보기|모습|풍경)|신호등(보러|으로|쪽)/)&&(o||r(/보기|모습|풍경/))&&(i.push({k:"cross"}),l=!0),!l&&((T=e.peak)!=null&&T.re.test(t))&&(i.push({k:"mt"}),l=!0),!l&&(r(/전체|전부다|처음(으로|화면)|초기화면|도시전체/)||new RegExp(e.city+"(광역시|특별자치시|특별시|시)?(으로|로|를|을)?(보여|이동|가)").test(t))&&!Fo.some(f=>r(f[1]))&&(i.push({k:"all"}),l=!0);const p=r(/누수|물새|새는/)&&!r(/누수(를)?(꺼|끄|멈|중지|해제)/)?"leak":r(/유향|반전|역류|거꾸로흐/)?"rev":r(/정상(상태|으로|보기|운영|$|보여|재생)|누수(를)?(꺼|끄|멈|중지|해제)/)&&!r(/산정상/)?"base":null;p&&(!l&&u&&(i.push({k:"block",i:e.blocks.indexOf(u+"1")}),l=!0),i.push({k:"scen",s:p})),!l&&(r(/생활권/)&&(c>=0||d>=0)||d>=0&&o)&&(i.push({k:"area",i:c>=0?c:d}),l=!0),!l&&(s=t.match(e.gu))&&t.replace(e.gu,"").replace(new RegExp("^"+e.city+"(특별자치시|특별시|광역시|시)?"),"").replace(/로|으로|를|을|좀|이동|가자|가줘|가|보여|줘|해|주세요|봐|비춰/g,"").length<2&&(i.push({k:"gu",g:s[0]}),l=!0);let M=!1;if(s=t.match(new RegExp(`(${tu})시간(뒤|후|앞|이후|전|이전)`)))i.push({k:"dt",v:nu(s[1])*(/전/.test(s[2])?-1:1)}),M=!0;else if(s=t.match(new RegExp(`(오전|오후|새벽|아침|저녁|밤|낮)?(${tu})시(?!간)(?:(\\d{1,2})분|(반))?`))){let f=nu(s[2]);/오후|저녁|낮/.test(s[1]||"")&&f<12&&!(s[1]==="낮"&&f>6)&&(f+=12),s[1]==="밤"&&(f=f===12?0:f>=6&&f<12?f+12:f),/오전|새벽/.test(s[1]||"")&&f===12&&(f=0),f<=24&&(i.push({k:"time",h:f%24+(s[3]?+s[3]/60:s[4]?.5:0)}),M=!0)}else r(/정오/)?(i.push({k:"time",h:12}),M=!0):r(/자정/)?(i.push({k:"time",h:0}),M=!0):r(/야경|밤(으로|에|풍경|모습|보여|이)|한밤/)?(i.push({k:"time",h:21,sun:!0}),M=!0):r(/노을|해질|석양/)?(i.push({k:"time",h:17.6,sun:!0}),M=!0):r(/낮(으로|에|풍경|모습|보여)|대낮/)&&(i.push({k:"time",h:13,sun:!0}),M=!0);r(/덮어|덮기|메워|땅(을)?닫/)?i.push({k:"cut",on:!1}):r(/땅.{0,3}(파|열)|파서|굴착|땅속|지하(를)?(보|열)|단면/)&&i.push({k:"cut",on:!0});const g=(s=t.match(/(\d{1,3})(퍼센트|프로)/))?Math.min(+s[1],100)/100:r(/절반|반만|중간/)?.5:r(/최대|완전히|끝까지/)?1:r(/최소/)?0:null,m=r(/비침|투시|비치게|비쳐/)?"xr":r(/흐리|투명|흐림|희미|선명|또렷/)?"gh":null;if(m){const f=r(/선명|또렷/),_=r(/내려|낮춰|줄여|덜|약하게/)||r(Ia),A=r(/올려|높여|늘려|더|강하게/);i.push({k:"slide",id:m,...g!==null?{v:f?1-g:g}:f?{v:0}:r(Ia)?{v:0}:_?{d:-.25}:A?{d:.25}:{v:m==="xr"?1:.7}})}if(!m){for(const[f,_]of nh)if(t.includes(f)&&!(f==="속도"&&/돌|재생/.test(t))){i.push({k:"mode",i:_});break}}if(!m)for(const[f,_,A]of Fo){const y=t.match(_);if(!y||f==="trans"&&r(/송수관색/))continue;const k=t.slice(y.index),F=k.search(Av),I=k.search(Ia);F<0&&I<0||f==="bld"&&l&&I<0||i.push({k:"tog",id:f,n:A,on:I<0||F>=0&&F<I})}r(/출처|정확도/)&&i.push({k:"src"}),r(/닫아|닫기|창(을)?(꺼|끄|없)|정보(를|창)?(꺼|끄|닫|없)|선택(을)?해제|취소/)&&!i.length&&i.push({k:"close"});const v=r(/왼쪽|좌측|좌로|왼편/),C=r(/오른쪽|우측|우로|오른편/),S=r(/돌려|돌아|회전|돌리|빙글|한바퀴/),L=!l&&!m;if(r(/멈춰|멈추|정지|스톱|그만|일시중지/)&&!p?i.push({k:"stop"}):S&&!p?r(/계속|빙글|한바퀴|자동/)||!v&&!C?i.push({k:"spin",v:v?1:-1}):i.push({k:"cam",az:(v?1:-1)*.7*a}):r(/재생|시간(을)?(흐르|돌|움직)|물(을)?(흘려|흐르게)|시작/)&&!p&&!M&&i.push({k:"play"}),r(/확대|가까이|줌인|당겨|다가|크게보/)?i.push({k:"cam",z:1/(1+.8*a)}):r(/축소|멀리|줌아웃|물러|작게보|뒤로빠/)&&i.push({k:"cam",z:1+.8*a}),r(/지도처럼|지도로보|지도보기/)?i.push({k:"cam",pol:.03,face:0}):r(/위에서|내려다|수직|평면/)?i.push({k:"cam",pol:.03}):r(/옆에서|눕혀|낮게|비스듬|지평|땅높이/)&&i.push({k:"cam",pol:r(/비스듬/)?.85:1.32}),(s=t.match(/(북|동|남|서)쪽(을|으로)?(봐|바라|보기|보여|향)/))?i.push({k:"cam",face:{북:0,동:-Math.PI/2,남:Math.PI,서:Math.PI/2}[s[1]]}):L&&(s=t.match(/(북|동|남|서)쪽/))&&i.push({k:"cam",wx:{동:.5,서:-.5}[s[1]]*a||0,wy:{북:.5,남:-.5}[s[1]]*a||0}),L&&!S){const f=r(/위로|위쪽|앞으로|앞쪽|전진/)&&!M?1:r(/아래로|아래쪽|뒤로|뒤쪽|후진/)&&!r(/뒤로빠/)?-1:0;(v||C||f)&&!m&&i.push({k:"cam",r:(C?1:v?-1:0)*.45*a,f:f*.45*a})}if(!i.length&&o){const f=n.replace(/[.,!?]/g,"").replace(/\s*(으로|로|에|을|를)?\s*(좀\s*)?(이동|가자|가\s?줘|가\s?봐|가\s?보|데려|보여|비춰|날아|선택|열어|가$).*$/,"").trim();f.length>1&&i.push({k:"find",q:f})}return i}const Pv="이동|가자|(?<!로\\s?[\\d일이삼사오육칠])(?:가\\s?줘|가\\s?주세요|가\\s?봐|가\\s?보)|갈래|가고\\s?싶|데려|데리고|안내|보여|비춰|날아|선택|열어|찾아|찾기|찾고|검색|어디|가$";function Lv(n){const e=n.replace(/[.,!?~"']/g," ").replace(/\s+/g," ").trim(),t=e.match(new RegExp(`^(.+?)\\s*(?:좀|한번|빨리)?\\s*(${Pv})(.*)$`)),i=a=>a.replace(/^(저기|여기|음|어|그럼|이제|자)\s+/,"").replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,"").trim();if(!t)return{q:[i(e)],verb:!1,rest:""};const s=i(t[1].replace(/\s*(좀|한번|빨리)$/,"")),r=s.replace(/\s*(쪽)?(으로|로|에|을|를|은|는|이|가)$/,"").trim();return{q:r&&r!==s?[r,s]:[s],verb:!0,rest:t[3]}}const Dv=new RegExp([...nh.map(n=>n[0]),...Fo.map(n=>n[1].source),"수도관|색|전체|화면|도시|시간|낮|밤|야경|지도|지하|땅속?|상황|상태|정상|누수|유향|반전|왼쪽|오른쪽|위쪽?|아래쪽?|앞|뒤|[동서남북]쪽|조금|더|많이|다시|교차로|사거리|도움말|명령어|출처"].join("|"),"g"),Wi=n=>{const e=n.charCodeAt(n.length-1)-44032;return n+(/[136]$/.test(n)&&!/3$/.test(n)?/6$/.test(n)?"으로":"로":/3$/.test(n)||e>=0&&e<11172&&e%28&&e%28!==8?"으로":"로")},Nv=[["장소",""],["건물",""],["화면",'"확대", "조금 멀리", "왼쪽으로 이동", "오른쪽으로 돌려", "위에서 보기", "지도처럼 보기", "교차로 보기", "북쪽 봐", "계속 돌려", "멈춰"'],["소블록",'"B2 누수 보여줘", "유향 반전", "정상으로"'],["색",'"수압 보여줘", "유량", "유속", "관경", "급수구역"'],["표시",'"건물 꺼", "이름표 켜", "도로 숨겨", "신호등 꺼", "송수관 꺼", "배수관 켜", "경계 꺼", "그늘 꺼"'],["땅속",'"땅 파서 보기", "다시 덮어", "비침 50%", "도시 더 흐리게"'],["시간",'"오후 3시", "두 시간 뒤", "재생", "멈춰", "야경 보여줘"'],["메뉴",'"메뉴 열어", "메뉴 접어", "화면만 보기"'],["기타",'"출처 보여줘", "닫아", "도움말", "마이크 꺼"']];function Uv(n,e){const{N:t,M:i,st:s}=n,r=R=>document.querySelector(R),a=r("#mic"),o=r("#say"),l={blocks:t.blocks.map(R=>R.id),tanks:t.tanks.map(R=>R.name),plants:t.plants.map(R=>R.name),boosters:(t.boosters||[]).map(R=>R.name),areas:t.areas,city:Bt.name,others:Object.keys(ni).filter(R=>R!==dl).map(R=>({id:R,name:ni[R].name})),peak:Bt.peak,gu:new RegExp(Object.keys(i.base.gu).sort((R,z)=>z.length-R.length).flatMap(R=>/[읍면]$/.test(R)?[R,R.slice(0,-1)+"(?=으?로|을|를|보여|이동|가자|가줘|$)"]:[R]).join("|"))};let c;const u=(R,z,V)=>{if(o.replaceChildren(),R){const Y=document.createElement("b");Y.textContent=R,o.append(Y)}if(z){const Y=document.createElement("span");Y.textContent=z,o.append(Y)}o.hidden=!1,clearTimeout(c),V||(c=setTimeout(()=>{A?u("",'듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',!0):o.hidden=!0},5e3))},d=(R,z)=>{R.type==="checkbox"?R.checked=z:R.value=z,R.dispatchEvent(new Event("input",{bubbles:!0}))},h=R=>r(R).click(),x=R=>{const z=R.map(Y=>Y[0]),V=R.map(Y=>Y[1]);return[(Math.min(...z)+Math.max(...z))/2,(Math.min(...V)+Math.max(...V))/2]},p=()=>r("#clock").textContent,M=()=>{const R=r("#views [data-b][aria-pressed=true]");return R?+R.dataset.b:-1},g=()=>{s.cut&&h("#cut")},m=R=>{g();const z=n.view(),V=z.d,Y=Math.sin(z.az),re=Math.cos(z.az);if(R.z&&(z.d*=R.z),R.az&&(z.az+=R.az),R.pol&&(z.pol=R.pol),R.face!==void 0){const ae=R.face-z.az;z.az+=Math.atan2(Math.sin(ae),Math.cos(ae))}return z.x+=((R.r||0)*re-(R.f||0)*Y+(R.wx||0))*V,z.y+=((R.r||0)*Y+(R.f||0)*re+(R.wy||0))*V,n.glide(z),R.z?R.z<1?"확대했습니다":"축소했습니다":R.az?"화면을 돌렸습니다":R.pol?"보는 각도를 바꿨습니다":R.face!==void 0?"보는 방향을 바꿨습니다":"화면을 옮겼습니다"};let v=null;const C=(R,z)=>{if(R.kind==="dong")return`${R.gu} ${Wi(R.do)} 이동했습니다`.trim();const[V]=R.groups[z],Y=V.a,re=R.same||R.groups.length,ae=V.no?Y[2]+"번지":Y[2].trim(),de=Y[0]?`${(Y[0]+" "+(R.kind==="name"?Y[1]:"")).trim()} (${ae})`:ae;return(R.other&&!z?`${R.want}번지에는 건물 자료가 없어 가까운 `:"")+de+(Y[0]?" 건물로":"로")+" 이동했습니다"+(re>1&&R.kind==="name"?`. 비슷한 곳이 ${re-1}곳 더 있습니다. "다음"이라고 하면 보여 드립니다`:"")},S=/^(block|tank|plant|boost|area|all|gu|cross|mt|city|scen)$/,L=async R=>{const z=R.replace(/[\s.,!?]/g,"");if(/^(그?다음|다른)(곳|데|거|건물|장소)?(을|를|으로|로)?(보여줘|보여주세요|이동|이동해줘|가줘|가자)?$/.test(z))return{cs:[{k:"next"}],s:9};const V=Fa(R,l),Y=V.filter(Pe=>Pe.k!=="find"),re=Lv(R);if(Y.some(Pe=>/^(mic|help|menu|clean)$/.test(Pe.k)))return{cs:V,s:9};const ae=Y.find(Pe=>Pe.k==="city");if(ae&&new RegExp("^"+ni[ae.id].name+"(특별자치시|특별시|광역시|시)?(화면|지도|전체|도시)?$").test(re.q[0].replace(/\s+/g,"")))return{cs:[ae],s:9};const de=re.q[0].replace(/\s+/g,""),J=!de.replace(l.gu,"").replace(new RegExp("^"+Bt.name+"(특별자치시|특별시|광역시|시)?"),""),pe=J?"":de.replace(Dv,"").replace(l.gu,"").replace(Bt.name,"").replace(/시$/,"");if(Y.length&&(!re.verb&&!/[동가리]\s*(산\s*)?[\d일이삼사오육칠팔구십백천]/.test(R)||!pe||Y.some(Pe=>S.test(Pe.k))&&(/배수지|정수장|가압장|블[록럭]|생활권|누수|반전|교차로|사거리/.test(de)||t.areas.some(Pe=>Pe.dong===de))))return{cs:V,s:9};if(de.length<2)return{cs:Y,s:Y.length?9:0};let me=null,ye=re.q[0];for(const Pe of re.q){const ce=await e.place(Pe,re.verb);ce&&(!me||ce.score>me.score)&&(me=ce,ye=Pe)}const ue=(me==null?void 0:me.score)||0,ge=me&&(me.kind!=="name"||ue>=5.5||ue>=4&&me.len>=4);return Y.length&&!ge?{cs:Y,s:9}:!re.verb&&!(me&&(me.kind!=="name"||ue>=5.5&&me.len>=3||ue>=4&&me.len>=5))?{cs:[],s:0}:{cs:[{k:"find",q:ye,r:me},...re.rest?Fa(re.rest,l).filter(Pe=>Pe.k!=="find"):[]],s:ue>=4||(me==null?void 0:me.kind)==="addr"&&ue?9:.5+ue}},T=async R=>{switch(R.k){case"block":return g(),h(`#views [data-b="${R.i}"]`),`소블록 ${Wi(l.blocks[R.i])} 이동했습니다`;case"area":return g(),h(`#views [data-v="${R.i}"]`),`${t.areas[R.i].gu} 생활권으로 이동했습니다`;case"all":return g(),h('#views [data-v="all"]'),`${Bt.name} 전체를 보여 드립니다`;case"gu":{g(),e.clear();const z=Object.keys(i.base.gu).find(re=>re.startsWith(R.g)),[V,Y]=x(i.base.gu[z][0]);return n.go(V,Y,9500,.8,.3),`${Wi(z)} 이동했습니다`}case"tank":case"plant":{g(),e.clear();const z=(R.k==="tank"?t.tanks:t.plants)[R.i];return n.go(z.p[0],z.p[1],R.k==="tank"?520:900,.9,.4),z.ext?`${z.name} 물이 들어오는 자리로 이동했습니다. 정수장은 시 밖에 있습니다`:`${Wi(z.name)} 이동했습니다`}case"boost":{g(),e.clear();const z=t.boosters[R.i];return n.go(z.p[0],z.p[1],260,.95,.4),`${Wi(z.name)} 이동했습니다`}case"cross":{const z=e.cross();return z?`가까운 교차로로 이동했습니다. ${z}`:"신호 교차로를 찾지 못했습니다"}case"mt":return g(),e.clear(),n.go(...Bt.peak.at),`${Wi(Bt.peak.name)} 이동했습니다`;case"city":return setTimeout(()=>qu(R.id),700),`${ni[R.id].name} 화면을 엽니다`;case"find":{g();const z=R.r;return!z||!z.score?(z==null?void 0:z.kind)==="addr"?`${z.want}번지에는 건물 자료가 없습니다`:`"${R.q}" 이름의 건물이나 주소를 찾지 못했습니다`:(v={r:z,i:0},e.visit(z),C(z,0))}case"next":return!v||v.r.groups.length<2?"이어서 보여 드릴 다른 곳이 없습니다":(g(),v.i=(v.i+1)%v.r.groups.length,e.visit(v.r,v.i),C(v.r,v.i));case"scen":{let z=M(),V="";return z<0&&(z=0,T({k:"block",i:z}),V=`소블록 ${l.blocks[0]}에서 `),n.scenario(z,R.s),e.block(z),V+{leak:"누수 상황을 보여 드립니다",rev:"유향 반전 상황을 보여 드립니다",base:"정상 상태로 돌렸습니다"}[R.s]}case"mode":return h(`#mode [data-m="${R.i}"]`),`수도관을 ${["유량","수압","유속","관경","급수구역"][R.i]} 색으로 보여 드립니다`;case"tog":return d(r(`#left [data-k="${R.id}"]`),R.on),`${R.id==="trans"&&t.mains_virtual?"배수지 공급관":R.n} ${R.on?"켬":"끔"}`;case"slide":{const z=r("#"+R.id),V=Math.max(0,Math.min(1,R.v??+z.value+R.d));return d(z,V),`${R.id==="xr"?"수도관 비침":"도시 흐리게"} ${Math.round(V*100)}%`}case"cut":return s.cut!==R.on&&h("#cut"),R.on?"화면 가운데 땅을 팠습니다":"땅을 다시 덮었습니다";case"time":case"dt":{R.sun&&d(r('#left [data-k="sun"]'),!0);const z=((R.k==="dt"?s.h+R.v:R.h)%24+24)%24;return d(r("#hour"),z),`시각을 ${p()}로 맞췄습니다`}case"play":return s.play||h("#play"),"시간을 재생합니다";case"stop":return s.play&&h("#play"),n.halt(),"멈췄습니다";case"spin":return g(),n.halt(),s.spin=R.v,'화면을 계속 돌립니다. "멈춰"라고 하면 섭니다';case"src":return h("#src"),"출처를 보여 드립니다";case"menu":return e.menu(R.on),R.on?"메뉴를 열었습니다":"메뉴를 접었습니다";case"clean":return e.clean(R.on),R.on?'화면만 보여 드립니다. "메뉴 열어"라고 하면 다시 나옵니다':"메뉴를 다시 보여 드립니다";case"close":return e.clear(),"닫았습니다";case"help":return e.panel(`<h2>음성 명령</h2><dl class="vh">${Nv.map(([z,V])=>[z,z==="장소"?`"B2 보여줘", "${t.areas[0].gu} 생활권으로 가", "${t.tanks[0].name}로 이동", "${Bt.name} 전체", "${l.others[0].name} 보여줘"`:z==="건물"?Bt.say:V]).map(([z,V])=>`<dt>${z}</dt><dd>${V}</dd>`).join("")}</dl><p class="note">비슷하게 말해도 알아듣습니다. "B2 누수 보여 주고 확대해 줘"처럼 이어서 말해도 됩니다. 키보드 M으로도 마이크를 켜고 끕니다.</p><p class="note">말소리는 브라우저의 음성 인식 기능이 글자로 바꿉니다. 크롬과 엣지는 이때 소리를 자기 회사 서버로 보냅니다. 이 사이트는 소리를 저장하지 않습니다.</p>`),"할 수 있는 말을 보여 드립니다";case"mic":return G(),"마이크를 껐습니다";default:return m(R)}},f=async(R,z)=>{let V=R[0].trim(),Y=[],re=0;for(const de of R){const J=await L(de.trim());if(J.s>re&&(re=J.s,V=de.trim(),Y=J.cs),re>=9)break}if(!Y.length)return u(V,'알아듣지 못한 명령입니다. "도움말"이라고 말해 보세요.'),[];const ae=[];for(const de of Y)ae.push(await T(de));return u(V,ae.join(", ")),Y},_=window.SpeechRecognition||window.webkitSpeechRecognition;let A=!1,y=null,k=0,F=Promise.resolve();const I=()=>{a.setAttribute("aria-pressed",A),a.setAttribute("aria-label",A?"마이크 끄기":"마이크 켜기"),a.title=A?"마이크 끄기 (M)":"음성으로 조작하기 (M)"},G=()=>{A=!1,I();try{y==null||y.stop()}catch{}y=null,o.hidden=!0},H=()=>{if(!_){u("","이 브라우저는 음성 인식을 지원하지 않습니다. 크롬이나 엣지에서 열어 주세요.");return}A=!0,k=0,I(),Z(),e.load().catch(()=>{}),u("",'듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',!0)},Z=()=>{const R=y=new _;R.lang="ko-KR",R.continuous=!0,R.interimResults=!0,R.maxAlternatives=4;const z=new Set;R.onresult=V=>{if(y===R){k=0;for(let Y=V.resultIndex;Y<V.results.length;Y++){const re=V.results[Y];if(!re.isFinal){u(re[0].transcript.trim(),"",!0);continue}if(z.has(Y))continue;z.add(Y);const ae=Array.from(re,de=>de.transcript).filter(de=>de.trim());ae.length&&(F=F.then(()=>f(ae)).catch(de=>{console.error(de),u(ae[0],"명령을 실행하지 못했습니다.")}))}}},R.onerror=V=>{if(y!==R)return;const Y={"not-allowed":"마이크 사용이 막혀 있습니다. 주소창 왼쪽의 사이트 설정에서 마이크를 허용해 주세요.","service-not-allowed":"브라우저가 음성 인식을 막았습니다. 크롬이나 엣지에서 열어 주세요.","audio-capture":"마이크를 찾지 못했습니다. 마이크 연결을 확인해 주세요.","language-not-supported":"이 브라우저는 한국어 음성 인식을 지원하지 않습니다."}[V.error];Y?(G(),u("",Y)):V.error==="network"&&++k>2&&(G(),u("","음성 인식 서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요."))},R.onend=()=>{A&&y===R&&setTimeout(()=>A&&y===R&&Z(),250+k*600)};try{R.start()}catch(V){console.error(V),G(),u("","마이크를 켜지 못했습니다. 다시 눌러 주세요.")}};return a.onclick=()=>A?G():H(),addEventListener("keydown",R=>{R.key.toLowerCase()==="m"&&!R.ctrlKey&&!R.metaKey&&!R.altKey&&!R.repeat&&!/^(search|text)$/.test(R.target.type||"")&&a.click()}),document.addEventListener("visibilitychange",()=>{document.hidden&&A&&G()}),I(),{command:R=>f([R]),parse:R=>Fa(R,l)}}const Vn=n=>document.querySelector(n),Xi=(n,e)=>(Vn("#load u").style.width=n+"%",Vn("#load span").textContent=e,new Promise(t=>setTimeout(t,20)));document.title=Bt.name+" 상수도 3D 물흐름";Vn("#top h1").textContent=document.title;Vn("#load b").textContent=Bt.name+" 지도를 불러오는 중";async function Iv(){await Xi(4,"자료 목록");const n=await(await fetch(un+"meta.json")).json(),e=n.net,[t,i,s,r,a,o,l,c,u]=await Promise.all([Fn(un+"terrain.bgz"),Fn(un+"buildings.bgz"),Fn(un+"roads.bgz"),Fn(un+"water.bgz"),Fn(un+"network.bgz"),Yu(un+"scenario.bgz"),Fn(un+"lanes.bgz"),Fn(un+"cover.bgz"),n.lanes.junc?Fn(un+"junc.bgz"):null]);await Xi(35,"지형");const d=mx(n.base,t),h=gx(a,e.n,e.nc),x=new V0({canvas:Vn("#gl"),antialias:!1,powerPreference:"high-performance"});x.setPixelRatio(Math.min(devicePixelRatio,2)),x.shadowMap.enabled=!0,x.shadowMap.type=Ms,x.shadowMap.autoUpdate=!1,x.toneMapping=Kr,x.toneMappingExposure=1;const p=new Gs,M=new Gs,g=new vn(42,1,2,9e4);p.fog=new tl(12175827,22e-6),await Xi(45,`건물 ${n.buildings.stats.total.toLocaleString()}동`);const m=qx(i,n.buildings.tiles,d);await Xi(70,"도로와 하천");const v=Yx(c,n.cover,n.base),C=Vx(d,m.dens),S=qc(s,n.surface.roads.tiles,Wx(),0),L=qc(r,n.surface.water.tiles,Xx(),0),T=Kx(d,v,e.tanks.map(P=>[...P.p,Math.sqrt((P.vol||2e4)/5/Math.PI)+5])),f=Zx(d);f.visible=!1;const _=_v(u?nv(Kc(l,n.lanes),u,n.lanes.junc):Kc(l,n.lanes),n.lanes,d);p.add(C,S,L,m.grp,T,f,_),await Xi(82,`수도관 ${e.stats.km.toLocaleString()} km`);const A=$x(h,e.mains);M.add(A.dist,A.trans);const y=new tn,k=new nn({color:13621468,roughness:.55}),F=new nn({color:1929103,roughness:.08}),I=(P,B)=>new K(P[0],B,-P[1]);p.add(y);for(const P of e.tanks){if(e.mains_virtual&&/정수장/.test(P.name))continue;const B=Math.sqrt((P.vol||2e4)/5/Math.PI),U=[...Array(12)].map((se,ie)=>d.at(P.p[0]+B*Math.cos(ie*.5236),P.p[1]+B*Math.sin(ie*.5236))),W=Math.max(P.z,...U),ee=W-Math.min(P.z,...U)+5,D=new xt(new ti(B,B,ee,48),k);D.position.copy(I(P.p,W+4.5-ee/2)),D.castShadow=!0;const j=new xt(new ti(B*.94,B*.94,.3,48),F);j.position.copy(I(P.p,W+4.6)),y.add(D,j)}for(const P of e.plants){if(P.ext)continue;const B=Math.round(Math.sqrt((P.cap||9e4)/9e3));for(let U=0;U<B;U++)for(let W=0;W<3;W++){const ee=P.p[0]+(U-B/2)*34,D=P.p[1]+(W-1)*34,j=new xt(new ti(14,14,4,40),k),se=new xt(new ti(12.8,12.8,.3,40),F),ie=d.at(ee,D);j.position.set(ee,ie+1.4,-D),se.position.set(ee,ie+3.35,-D),j.castShadow=!0,y.add(j,se)}}const G=new nn({color:14275268,roughness:.8}),H=new nn({color:2781096,roughness:.6});for(const P of e.boosters||[]){const B=new xt(new li(7,3.4,5),G),U=new xt(new li(7.6,.35,5.6),H);B.position.copy(I(P.p,P.z+1.5)),U.position.copy(I(P.p,P.z+3.35)),B.castShadow=U.castShadow=!0,y.add(B,U)}const Z=new tn;M.add(Z);const R=(P,B,U,W)=>{const ee=[],D=[],j=[];P.forEach(([fe,le],Se)=>{const oe=d.at(fe,le);if(ee.push(fe,oe,-le,fe,oe+B,-le),D.push(1,0),Se<P.length-1){const Be=Se*2;j.push(Be,Be+1,Be+2,Be+1,Be+3,Be+2)}});const se=new Mt;return se.setAttribute("position",new rt(ee,3)),se.setAttribute("a",new rt(D,1)),se.setIndex(j),new xt(se,new Tt({transparent:!0,depthWrite:!1,side:zt,uniforms:{c:{value:new Ve(U)},o:{value:W}},vertexShader:"attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float o;varying float v;void main(){gl_FragColor=vec4(c,o*(v*v*.75+smoothstep(.93,1.,v)));}"}))},z=P=>{const B=[];for(let U=0;U<P.length-1;U++){const W=Math.max(1,Math.ceil(Math.hypot(P[U+1][0]-P[U][0],P[U+1][1]-P[U][1])/40));for(let ee=0;ee<W;ee++)B.push([P[U][0]+(P[U+1][0]-P[U][0])*ee/W,P[U][1]+(P[U+1][1]-P[U][1])*ee/W])}return B.push(P[P.length-1]),B};for(const P of e.areas)for(const B of P.ring)Z.add(R(z(B),70,16777215,.32));const V=[16757844,16743001,16767053,8315009,5035972,12033023];e.blocks.forEach((P,B)=>{const U=R(z(P.ring),34,V[B],.75);P.col="#"+new Ve(V[B]).getHexString(),Z.add(U)});const Y=new tn;M.add(Y);const re=new xt(new ol(.86,1,64).rotateX(-Math.PI/2),new nl({color:16730682,transparent:!0,side:zt,depthTest:!1})),ae=new Pf(new Mt().setAttribute("position",new rt(new Float32Array(900),3)),new bu({color:10217471,size:3,transparent:!0,opacity:.9,depthTest:!1}));Y.add(re,ae),Y.visible=!1;const de=new xt(new ll(1,48,32),new Tt({side:jt,depthWrite:!1,fog:!1,uniforms:{sd:{value:new K(0,1,0)},dy:{value:1},lw:{value:0},hz:{value:new Ve}},vertexShader:"varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position*50000.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 v;uniform vec3 sd,hz;uniform float dy,lw;float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.3);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(v);float y=max(d.y,0.);float s=max(dot(d,sd),0.);vec3 z=mix(vec3(.006,.012,.03),vec3(.12,.27,.56),dy);vec3 c=mix(hz,z,pow(smoothstep(0.,.75,y),.55));c+=vec3(1.,.45,.15)*lw*dy*pow(s,6.)*.6*(1.-y);c+=vec3(1.,.9,.75)*dy*(pow(s,350.)*2.+pow(s,24.)*.14);
if(d.y>.02){vec2 q=d.xz/(d.y+.12)*1.6;float f=.5*n(q)+.25*n(q*2.1)+.13*n(q*4.3)+.07*n(q*9.)+.05*n(q*19.);float k=smoothstep(.50,.74,f)*smoothstep(.02,.22,d.y);c=mix(c,mix(vec3(.02,.025,.04),mix(vec3(.80,.83,.87),vec3(1.,.7,.5),lw*.7),dy),k*.62);if(dy<.4)c+=(1.-k)*(1.-dy*2.5)*step(.9985,h(floor(d.xz/(d.y+.3)*420.)))*.5;}gl_FragColor=vec4(c,1.);}`}));de.frustumCulled=!1,de.renderOrder=-5,p.add(de);const J=new zf(16777215,3);J.castShadow=!0,J.shadow.mapSize.set(4096,4096),J.shadow.bias=-4e-4,J.shadow.normalBias=.6;const pe=new Ff(12572394,7037520,1);p.add(J,J.target,pe);const me=new Ps(x),ye=new Gs;let ue=null;const ge=new sx(g,x.domElement);ge.enableDamping=!0,ge.dampingFactor=.08,ge.maxPolarAngle=1.5,ge.minDistance=12,ge.maxDistance=52e3,ge.zoomToCursor=!0;const Pe=new ux(x,new Ot(4,4,{type:kt,depthTexture:new Ti(4,4,Zt)})),ce=new kc(p,g),Le=new hx(g),Ae=new kc(M,g);Ae.clear=!1,Ae.clearDepth=!0;const Ue=new es(new we(4,4),.22,.45,1.05);Pe.addPass(ce),Pe.addPass(Le),Pe.addPass(Ae),Pe.addPass(Ue),Pe.addPass(new px),Pe.addPass(new dx);const ke=()=>{const P=innerWidth,B=innerHeight;x.setSize(P,B),Pe.setPixelRatio(x.getPixelRatio()),Pe.setSize(P,B),g.aspect=P/B,g.updateProjectionMatrix(),ve.dirty=!0},ve={h:8,play:!1,mode:0,xray:1,cut:!1,cutR:20,cutC:null,sunLink:!1,ex:1,q:!0,scen:null,blk:-1,dirty:!0,trans:!0,distr:!0,minDn:0,ghost:.1},pt=()=>{const P=ve.sunLink?ve.h:14.2,B=(P-6)/12*Math.PI,U=Math.sin(B)*(ve.sunLink?58:46)*Math.PI/180,W=(P-12)/12*Math.PI*1.05,ee=new K(Math.sin(W)*-Math.cos(U)*-1*-1,Math.sin(U),Math.cos(W)*Math.cos(U)),D=Yi.smoothstep(Math.sin(U),-.06,.22),j=1-Yi.smoothstep(Math.sin(U),.05,.5);hn.night.value=1-D,J.userData.dir=D>.02?ee:new K(.4,.8,.3).normalize(),J.color.setRGB(1,1-.32*j,1-.6*j),J.intensity=.12+3.3*D,pe.intensity=.08+.35*D,p.fog.color.setRGB(.012+.5*D+.1*j*D,.018+.58*D-.06*j*D,.032+.67*D-.22*j*D),p.fog.density=14e-6;const se=de.material.uniforms;se.sd.value.copy(ee),se.dy.value=D,se.lw.value=j,se.hz.value.copy(p.fog.color),ye.add(de),ue==null||ue.dispose(),ue=me.fromScene(ye,0,1,9e4),p.add(de),p.environment=ue.texture,p.environmentIntensity=.25+.55*D,ve.dirty=!0},et=(P,B,U,W,ee)=>{const D=d.at(P,B);return{t:new K(P,D,-B),c:new K(P+Math.sin(ee)*Math.sin(W)*U,D+Math.cos(W)*U,-B+Math.cos(ee)*Math.sin(W)*U)}};let He=null;const ht=(P,B,U,W=.95,ee=.35,D=1800)=>{const j=et(P,B,U,W,ee);if(ve.spin=0,!D){g.position.copy(j.c),ge.target.copy(j.t);return}He={a:g.position.clone(),b:ge.target.clone(),c:j.c,t:j.t,s:performance.now(),ms:D}},Pt=()=>{const P=(He==null?void 0:He.c)||g.position,B=(He==null?void 0:He.t)||ge.target,U=P.clone().sub(B),W=U.length();return He!=null&&He.b2?{...He.b2}:{x:B.x,y:-B.z,d:W,pol:Math.acos(Yi.clamp(U.y/W,-1,1)),az:Math.atan2(U.x,U.z)}},St=n.base,Xe=Yi.clamp,q=(P,B=1100)=>{ve.spin=0,P.d=Xe(P.d,20,45e3),P.pol=Xe(P.pol,.03,1.42),P.x=Xe(P.x,St.x0,St.x0+(St.w-1)*St.cell),P.y=Xe(P.y,St.y0,St.y0+(St.h-1)*St.cell),He=null;const U=g.position.clone().sub(ge.target),W=U.length();let ee={x:ge.target.x,y:-ge.target.z,d:W,pol:Math.acos(Xe(U.y/W,-1,1)),az:Math.atan2(U.x,U.z)};ee.az+=Math.round((P.az-ee.az)/6.2832)*6.2832,He={a2:ee,b2:P,h0:ge.target.y-d.at(ee.x,ee.y),s:performance.now(),ms:B}},wt=Hx(n.geo,x),$e={sat:wt,M:n,N:e,E:h,G:d,P:A,B:m,st:ve,go:ht,view:Pt,glide:q,halt:()=>{ve.spin=0,He=null},light:pt,cam:g,ctl:ge,sc:o,U:hn,PU:Kt,roads:S,water:L,grp:{terr:C,str:_,roads:S,water:L,bld:m.grp,tree:T,fac:y,bd:Z},setCut(P){if(ve.cut=P,P){let B=1e9,U=ge.target.x,W=-ge.target.z,ee=U,D=W;for(let j=0;j<h.n;j++){const se=h.off[j]*3,ie=h.xyz[se],fe=h.xyz[se+1],le=Math.hypot(ie-U,fe-W);if(le<260){const Se=le-Math.min(h.dn[j],600)*.35;Se<B&&(B=Se,ee=ie,D=fe)}}ve.cutC=[ee,D],f.userData.build(ve.cutC[0],ve.cutC[1],ve.cutR,6.5),hn.cut.value.set(ve.cutC[0],-ve.cutC[1],ve.cutR,1)}else hn.cut.value.w=0;f.visible=P,ve.dirty=!0,Kt.uTrue.value=P?1:0},scenario(P,B){if(A.ov.clear(),ve.scen=B&&B!=="base"?{i:P,k:B}:null,ve.scen&&A.ov.set(P,{k:P+B,s:o[P][B]}),Y.visible=B==="leak",Y.visible){const[U,W]=e.blocks[P].leak.p;Y.position.set(U,d.at(U,W)+1,-W)}}},xe=new Ot(1,1),dt=new Uint8Array(4),Ie=(P,B)=>{const U=innerWidth,W=innerHeight;new Gs,g.setViewOffset(U,W,P,B,1,1);const ee=m.grp.visible;p.overrideMaterial=m.pick;const D=[C,_,S,L,T,f,y,de].map(fe=>[fe,fe.visible]);D.forEach(([fe])=>fe.visible=!1),p.background;const j=new Ve,se=x.getClearAlpha();x.getClearColor(j),x.setClearColor(0,0),x.setRenderTarget(xe),x.clear(),x.render(p,g),x.readRenderTargetPixels(xe,0,0,1,1,dt),x.setRenderTarget(null),x.setClearColor(j,se),p.overrideMaterial=null,D.forEach(([fe,le])=>fe.visible=le),g.clearViewOffset();const ie=dt[0]+dt[1]*256+dt[2]*65536;return ie&&ee?ie-1:-1};let Oe=null;x.domElement.addEventListener("pointerdown",P=>{Oe=[P.clientX,P.clientY],He=null,ve.spin=0}),x.domElement.addEventListener("pointerup",P=>{if(!Oe||Math.hypot(P.clientX-Oe[0],P.clientY-Oe[1])>4)return;const B=g.position.distanceTo(ge.target);let U=ve.xray>.15||ve.cut?A.pick(g,P.clientX,P.clientY,innerWidth,innerHeight,ge.target.x,ge.target.z,Math.max(B*2.5,800)):-1;if(U>=0)return N.pipe(U);const W=Ie(P.clientX,P.clientY);W>=0?N.building(W):N.clear()});const N=Ev($e);$e.voice=Uv($e,N),pt(),addEventListener("resize",ke),ke(),A.hour(ve.h),n.base,ht(...Xu(n.base),.86,.32,0),wt.init().then(P=>N.sat(P)),await Xi(100,"화면 준비");let b=performance.now(),Q=new K,he=-1;const E=new K,O=P=>{const B=Math.min((P-b)/1e3,.1);if(b=P,ve.play&&(ve.h=(ve.h+B*.6)%24,N.time(),ve.sunLink&&Math.abs(ve.h-he)>.12&&(he=ve.h,pt())),He){const ee=Math.min((P-He.s)/He.ms,1),D=ee<.5?4*ee**3:1-(-2*ee+2)**3/2;if(He.b2){const j=He.a2,se=He.b2,ie=le=>j[le]+(se[le]-j[le])*D,fe=et(ie("x"),ie("y"),j.d*(se.d/j.d)**D,ie("pol"),ie("az"));fe.c.y+=He.h0*(1-D),fe.t.y+=He.h0*(1-D),g.position.copy(fe.c),ge.target.copy(fe.t)}else g.position.lerpVectors(He.a,He.c,D),ge.target.lerpVectors(He.b,He.t,D);ee>=1&&(He=null)}if(ve.spin&&!He){const ee=g.position.clone().sub(ge.target).applyAxisAngle(new K(0,1,0),ve.spin*B*.16);g.position.copy(ge.target).add(ee)}ge.update();const U=d.at(g.position.x,-g.position.z);g.position.y<U+2.5&&(g.position.y=U+2.5);const W=g.position.distanceTo(ge.target);if(g.near=Math.max(.6,Math.min(W*.05,g.position.y-U)),g.far=Math.max(6e4,W*4),g.updateProjectionMatrix(),ve.dirty||g.position.distanceTo(Q)>W*.04){Q.copy(g.position),ve.dirty=!1;const ee=Yi.clamp(W*1.05,140,9e3),D=J.shadow.camera,j=ge.target;D.left=D.bottom=-ee,D.right=D.top=ee,D.near=10,D.far=ee*4+3e3,D.updateProjectionMatrix(),J.target.position.copy(j),J.position.copy(j).addScaledVector(J.userData.dir,ee*2+1200),J.shadow.normalBias=Math.max(.15,ee/2500),J.target.updateMatrixWorld(),x.shadowMap.needsUpdate=!0,T.userData.update(j.x,-j.z,W)}if(wt.update(ge.target.x,-ge.target.z,W),T.visible=T.visible&&ve.tree!==!1,_.visible&&!He&&_.userData.update(ge.target.x,-ge.target.z,W)&&(ve.dirty=!0),A.hour(ve.h),Kt.uT.value=P/1e3,hn.time.value=P/1e3,Kt.uPix.value=2*Math.tan(g.fov*Math.PI/360)/innerHeight*(W>9e3?.8:1.25),Kt.uLam.value=2**Math.round(Math.log2(Math.max(6,W/26))),Kt.uMin.value=Math.max(ve.minDn,W>9e3?120:0),Kt.uEx.value=ve.cut?3:ve.ex,Kt.uFar.value=W<600?60+W*4*(1+(W/300)**2):1e9,Kt.uAlpha.value=ve.cut?1:ve.xray,hn.ghost.value=ve.cut?0:ve.ghost||0,A.dist.visible=ve.distr,A.trans.visible=ve.trans,Ae.enabled=!ve.cut,ve.cut?A.dist.parent!==p&&p.add(A.dist,A.trans):A.dist.parent!==M&&M.add(A.dist,A.trans),Z.visible=ve.bd!==!1&&W>420,Y.visible){const ee=P/1400%1,D=Math.max(12,W*.05);re.scale.setScalar(D*(.2+ee)),re.material.opacity=1-ee;const j=ae.geometry.attributes.position;for(let se=0;se<300;se++){const ie=(P/900+se*.618)%1,fe=se*2.4;j.setXYZ(se,Math.cos(fe)*ie*D*.22,(ie*2.2-ie*ie*2.4)*D*.28,Math.sin(fe)*ie*D*.22)}j.needsUpdate=!0}Le.enabled=ve.q&&W<5e3,Pe.render(B),N.labels(g,W,E),N.compass(g,ge),$e.frames=($e.frames||0)+1,requestAnimationFrame(O)};requestAnimationFrame(O),window.__app=$e,setTimeout(()=>{Vn("#load").style.opacity=0,setTimeout(()=>Vn("#load").remove(),700)},300)}Iv().catch(n=>{console.error(n),Vn("#load b").textContent="불러오지 못했습니다",Vn("#load span").textContent=n.message});
