(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oo="188",zn={ROTATE:0,DOLLY:1,PAN:2},ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oh=0,Ll=1,lh=2,_s=1,ch=2,gs=3,yi=0,jt=1,Bt=2,Si=0,Ms=1,Fa=2,Dl=3,Nl=4,uh=5,Xi=100,hh=101,fh=102,dh=103,ph=104,mh=200,gh=201,xh=202,vh=203,nu=204,iu=205,_h=206,Mh=207,Sh=208,yh=209,bh=210,Eh=211,Th=212,wh=213,Ah=214,Oa=0,Ba=1,za=2,bs=3,ka=4,Ha=5,Ga=6,Va=7,su=0,Rh=1,Ch=2,kn=0,Bo=1,zo=2,ko=3,Yr=4,Ho=5,Go=6,Vo=7,ru=300,si=301,bi=302,Tr=303,wr=304,Wa=1e3,On=1001,Xa=1002,vt=1003,ea=1004,Ul=1005,Xt=1006,Ph=1007,Ei=1008,ln=1009,au=1010,ou=1011,Es=1012,Wo=1013,Cn=1014,Zt=1015,zt=1016,Xo=1017,qo=1018,Ji=1020,lu=35902,cu=35899,uu=1021,hu=1022,_n=1023,Vn=1026,Fn=1027,Yo=1028,Ko=1029,ri=1030,Zo=1031,jo=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,qa=35840,Ya=35841,Ka=35842,Za=35843,ja=36196,Ja=37492,Qa=37496,$a=37488,eo=37489,Fr=37490,to=37491,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,uo=37816,ho=37817,fo=37818,po=37819,mo=37820,go=37821,xo=36492,vo=36494,_o=36495,Mo=36283,So=36284,Or=36285,yo=36286,Lh=3200,bo=0,Dh=1,Qn="",en="srgb",Br="srgb-linear",zr="linear",ot="srgb",ta=7680,Nh=519,Uh=512,Ih=513,Fh=514,fu=515,Oh=516,Bh=517,du=518,pu=519,zh=35044,Il="300 es",Mn=2e3,Ts=2001;function kh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hh(){const n=kr("canvas");return n.style.display="block",n}const Fl={};function Ol(...n){const e="THREE."+n.shift();console.log(e,...n)}function mu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=mu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=mu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bn(...n){const e=n.join(" ");e in Fl||(Fl[e]=!0,ke(...n))}function Gh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Vh={[Oa]:Oa,[za]:Ga,[ka]:ka,[bs]:Ha,[Ba]:Ba,[Ga]:za,[Va]:Va,[Ha]:bs};class ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const Ss=Math.PI/180,ws=180/Math.PI;function ts(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function Jo(n,e){return(n%e+e)%e}function Wh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Xh(n,e,t){return n!==e?(t-n)/(e-n):0}function ys(n,e,t){return(1-t)*n+t*e}function qh(n,e,t,i){return ys(n,e,1-Math.exp(-t*i))}function Yh(n,e=1){return e-Math.abs(Jo(n,e*2)-e)}function Kh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jh(n,e){return n+Math.random()*(e-n)}function Qh(n){return n*(.5-Math.random())}function $h(n){n!==void 0&&(Bl=n);let e=Bl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ef(n){return n*Ss}function tf(n){return n*ws}function nf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function sf(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Hr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function rf(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),v=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*v,o*c);break;case"YXY":n.set(l*v,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*v,o*u,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Qo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function xu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Qo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const qi={DEG2RAD:Ss,RAD2DEG:ws,generateUUID:ts,clamp:Ke,euclideanModulo:Jo,mapLinear:Wh,inverseLerp:Xh,lerp:ys,damp:qh,pingpong:Yh,smoothstep:Kh,smootherstep:Zh,randInt:jh,randFloat:Jh,randFloatSpread:Qh,seededRandom:$h,degToRad:ef,radToDeg:tf,isPowerOfTwo:nf,ceilPowerOfTwo:sf,floorPowerOfTwo:Hr,setQuaternionFromProperEuler:rf,normalize:xu,denormalize:gu},gl=class gl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gl.prototype.isVector2=!0;let Te=gl;class ai{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],v=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==v||u!==m){let x=l*h+c*v+u*m+d*y;x<0&&(h=-h,v=-v,m=-m,y=-y,x=-x);let p=1-o;if(x<.9995){const _=Math.acos(x),R=Math.sin(_);p=Math.sin(p*_)/R,o=Math.sin(o*_)/R,l=l*p+h*o,c=c*p+v*o,u=u*p+m*o,d=d*p+y*o}else{l=l*p+h*o,c=c*p+v*o,u=u*p+m*o,d=d*p+y*o;const _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],v=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*v-c*h,e[t+1]=l*m+u*h+c*d-o*v,e[t+2]=c*m+u*v+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),v=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*v*m,this._y=c*v*d-h*u*m,this._z=c*u*m+h*v*d,this._w=c*u*d-h*v*m;break;case"YXZ":this._x=h*u*d+c*v*m,this._y=c*v*d-h*u*m,this._z=c*u*m-h*v*d,this._w=c*u*d+h*v*m;break;case"ZXY":this._x=h*u*d-c*v*m,this._y=c*v*d+h*u*m,this._z=c*u*m+h*v*d,this._w=c*u*d-h*v*m;break;case"ZYX":this._x=h*u*d-c*v*m,this._y=c*v*d+h*u*m,this._z=c*u*m-h*v*d,this._w=c*u*d+h*v*m;break;case"YZX":this._x=h*u*d+c*v*m,this._y=c*v*d+h*u*m,this._z=c*u*m-h*v*d,this._w=c*u*d-h*v*m;break;case"XZY":this._x=h*u*d-c*v*m,this._y=c*v*d-h*u*m,this._z=c*u*m+h*v*d,this._w=c*u*d+h*v*m;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const v=.5/Math.sqrt(h+1);this._w=.25/v,this._x=(u-l)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(i>o&&i>d){const v=2*Math.sqrt(1+i-o-d);this._w=(u-l)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>d){const v=2*Math.sqrt(1+o-i-d);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(l+u)/v}else{const v=2*Math.sqrt(1+d-i-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(l+u)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xl=class xl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return na.copy(this).projectOnVector(e),this.sub(na)}reflect(e){return this.sub(na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xl.prototype.isVector3=!0;let K=xl;const na=new K,zl=new ai,vl=class vl{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],v=i[5],m=i[8],y=s[0],x=s[3],p=s[6],_=s[1],R=s[4],E=s[7],P=s[2],M=s[5],g=s[8];return r[0]=a*y+o*_+l*P,r[3]=a*x+o*R+l*M,r[6]=a*p+o*E+l*g,r[1]=c*y+u*_+d*P,r[4]=c*x+u*R+d*M,r[7]=c*p+u*E+d*g,r[2]=h*y+v*_+m*P,r[5]=h*x+v*R+m*M,r[8]=h*p+v*E+m*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,v=c*r-a*l,m=t*d+i*h+s*v;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=d*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=v*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ia.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ia.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vl.prototype.isMatrix3=!0;let Ge=vl;const ia=new Ge,kl=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){const n={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Br]:{primaries:e,whitePoint:i,transfer:zr,toXYZ:kl,fromXYZ:Hl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:kl,fromXYZ:Hl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const $e=af();function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ji(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ci;class of{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ci===void 0&&(Ci=kr("canvas")),Ci.width=e.width,Ci.height=e.height;const s=Ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ci}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hn(t[i]/255)*255):t[i]=Hn(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lf=0;class $o{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sa(s[a].image)):r.push(sa(s[a]))}else r=sa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?of.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let cf=0;const ra=new K;class It extends ui{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=On,s=On,r=Xt,a=Ei,o=_n,l=ln,c=It.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ts(),this.name="",this.source=new $o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ra).x}get height(){return this.source.getSize(ra).y}get depth(){return this.source.getSize(ra).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=ru;It.DEFAULT_ANISOTROPY=1;const _l=class _l{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ke(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],v=l[5],m=l[9],y=l[2],x=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(m+x)<.1&&Math.abs(c+v+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,E=(v+1)/2,P=(p+1)/2,M=(u+h)/4,g=(d+y)/4,S=(m+x)/4;return R>E&&R>P?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=M/i,r=g/i):E>P?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=M/s,r=S/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=g/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((x-m)*(x-m)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(d-y)/_,this.z=(h-u)/_,this.w=Math.acos((c+v+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_l.prototype.isVector4=!0;let ct=_l;class uf extends ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new $o(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ft extends uf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class vu extends It{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hf extends It{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qr=class qr{constructor(e,t,i,s,r,a,o,l,c,u,d,h,v,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,v,m,y,x)}set(e,t,i,s,r,a,o,l,c,u,d,h,v,m,y,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=v,p[7]=m,p[11]=y,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,v=a*d,m=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=v+m*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=m+v*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,v=l*d,m=c*u,y=c*d;t[0]=h+y*o,t[4]=m*o-v,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=v*o-m,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,v=l*d,m=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=m+v*o,t[1]=v+m*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,v=a*d,m=o*u,y=o*d;t[0]=l*u,t[4]=m*c-v,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=v*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,v=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=m*d+v,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=v*d+m,t[10]=h-y*d}else if(e.order==="XZY"){const h=a*l,v=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=v*d-m,t[2]=m*d-v,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,df)}lookAt(e,t,i){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Xn.crossVectors(i,rn),Xn.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Xn.crossVectors(i,rn)),Xn.normalize(),zs.crossVectors(rn,Xn),s[0]=Xn.x,s[4]=zs.x,s[8]=rn.x,s[1]=Xn.y,s[5]=zs.y,s[9]=rn.y,s[2]=Xn.z,s[6]=zs.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],v=i[13],m=i[2],y=i[6],x=i[10],p=i[14],_=i[3],R=i[7],E=i[11],P=i[15],M=s[0],g=s[4],S=s[8],b=s[12],w=s[1],I=s[5],N=s[9],O=s[13],k=s[2],G=s[6],j=s[10],C=s[14],F=s[3],H=s[7],Z=s[11],re=s[15];return r[0]=a*M+o*w+l*k+c*F,r[4]=a*g+o*I+l*G+c*H,r[8]=a*S+o*N+l*j+c*Z,r[12]=a*b+o*O+l*C+c*re,r[1]=u*M+d*w+h*k+v*F,r[5]=u*g+d*I+h*G+v*H,r[9]=u*S+d*N+h*j+v*Z,r[13]=u*b+d*O+h*C+v*re,r[2]=m*M+y*w+x*k+p*F,r[6]=m*g+y*I+x*G+p*H,r[10]=m*S+y*N+x*j+p*Z,r[14]=m*b+y*O+x*C+p*re,r[3]=_*M+R*w+E*k+P*F,r[7]=_*g+R*I+E*G+P*H,r[11]=_*S+R*N+E*j+P*Z,r[15]=_*b+R*O+E*C+P*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],v=e[14],m=e[3],y=e[7],x=e[11],p=e[15],_=l*v-c*h,R=o*v-c*d,E=o*h-l*d,P=a*v-c*u,M=a*h-l*u,g=a*d-o*u;return t*(y*_-x*R+p*E)-i*(m*_-x*P+p*M)+s*(m*R-y*P+p*g)-r*(m*E-y*M+x*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],v=e[11],m=e[12],y=e[13],x=e[14],p=e[15],_=t*o-i*a,R=t*l-s*a,E=t*c-r*a,P=i*l-s*o,M=i*c-r*o,g=s*c-r*l,S=u*y-d*m,b=u*x-h*m,w=u*p-v*m,I=d*x-h*y,N=d*p-v*y,O=h*p-v*x,k=_*O-R*N+E*I+P*w-M*b+g*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/k;return e[0]=(o*O-l*N+c*I)*G,e[1]=(s*N-i*O-r*I)*G,e[2]=(y*g-x*M+p*P)*G,e[3]=(h*M-d*g-v*P)*G,e[4]=(l*w-a*O-c*b)*G,e[5]=(t*O-s*w+r*b)*G,e[6]=(x*E-m*g-p*R)*G,e[7]=(u*g-h*E+v*R)*G,e[8]=(a*N-o*w+c*S)*G,e[9]=(i*w-t*N-r*S)*G,e[10]=(m*M-y*E+p*_)*G,e[11]=(d*E-u*M-v*_)*G,e[12]=(o*b-a*I-l*S)*G,e[13]=(t*I-i*b+s*S)*G,e[14]=(y*R-m*P-x*_)*G,e[15]=(u*P-d*R+h*_)*G,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,v=r*u,m=r*d,y=a*u,x=a*d,p=o*d,_=l*c,R=l*u,E=l*d,P=i.x,M=i.y,g=i.z;return s[0]=(1-(y+p))*P,s[1]=(v+E)*P,s[2]=(m-R)*P,s[3]=0,s[4]=(v-E)*M,s[5]=(1-(h+p))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(m+R)*g,s[9]=(x-_)*g,s[10]=(1-(h+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),l=Pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);const c=1/a,u=1/o,d=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,t.setFromRotationMatrix(dn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),v=(i+s)/(i-s);let m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Mn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ts)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),v=-(i+s)/(i-s);let m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Mn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ts)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qr.prototype.isMatrix4=!0;let nt=qr;const Pi=new K,dn=new nt,ff=new K(0,0,0),df=new K(1,1,1),Xn=new K,zs=new K,rn=new K,Gl=new nt,Vl=new ai;class oi{constructor(e=0,t=0,i=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,v),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,v),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pf=0;const Wl=new K,Li=new ai,Ln=new nt,ks=new K,os=new K,mf=new K,gf=new ai,Xl=new K(1,0,0),ql=new K(0,1,0),Yl=new K(0,0,1),Kl={type:"added"},xf={type:"removed"},Di={type:"childadded",child:null},aa={type:"childremoved",child:null};let oa=!0,la=!0;class sn extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new K,t=new oi,i=new ai,s=new K(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ge}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=oa,this.matrixWorldAutoUpdate=la,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Xl,e)}rotateY(e){return this.rotateOnAxis(ql,e)}rotateZ(e){return this.rotateOnAxis(Yl,e)}translateOnAxis(e,t){return Wl.copy(e).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xl,e)}translateY(e){return this.translateOnAxis(ql,e)}translateZ(e){return this.translateOnAxis(Yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ks.copy(e):ks.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(os,ks,this.up):Ln.lookAt(ks,os,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Ln),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kl),Di.child=e,this.dispatchEvent(Di),Di.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),aa.child=e,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kl),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),v=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),v.length>0&&(i.animations=v),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),la}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),la=e}}sn.DEFAULT_UP=new K(0,1,0);class tn extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vf={type:"move"};class ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const x=t.getJointPose(y,i),p=this._getHandJoint(c,y);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),v=.02,m=.005;c.inputState.pinching&&h>v+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=v-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const _u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},mi={h:0,s:0,l:0};function ua(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class He{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=Jo(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ua(a,r,e+1/3),this.g=ua(a,r,e),this.b=ua(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const i=_u[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return $e.workingToColorSpace(Wt.copy(this),e),Math.round(Ke(Wt.r*255,0,255))*65536+Math.round(Ke(Wt.g*255,0,255))*256+Math.round(Ke(Wt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=en){$e.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,s=Wt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(mi),pn.s===0&&(pn.h=mi.h),mi.s===0&&(mi.h=pn.h);const i=ys(pn.h,mi.h,t),s=ys(pn.s,mi.s,t),r=ys(pn.l,mi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new He;He.NAMES=_u;class tl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hs extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mn=new K,Dn=new K,ha=new K,Nn=new K,Ni=new K,Ui=new K,Zl=new K,fa=new K,da=new K,pa=new K,ma=new ct,ga=new ct,xa=new ct;class $n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mn.subVectors(e,t),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mn.subVectors(s,t),Dn.subVectors(i,t),ha.subVectors(e,t);const a=mn.dot(mn),o=mn.dot(Dn),l=mn.dot(ha),c=Dn.dot(Dn),u=Dn.dot(ha),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,v=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-v-m,m,v)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ma.setScalar(0),ga.setScalar(0),xa.setScalar(0),ma.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,i),xa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ma,r.x),a.addScaledVector(ga,r.y),a.addScaledVector(xa,r.z),a}static isFrontFacing(e,t,i,s){return mn.subVectors(i,t),Dn.subVectors(e,t),mn.cross(Dn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),mn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return $n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ni.subVectors(s,i),Ui.subVectors(r,i),fa.subVectors(e,i);const l=Ni.dot(fa),c=Ui.dot(fa);if(l<=0&&c<=0)return t.copy(i);da.subVectors(e,s);const u=Ni.dot(da),d=Ui.dot(da);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ni,a);pa.subVectors(e,r);const v=Ni.dot(pa),m=Ui.dot(pa);if(m>=0&&v<=m)return t.copy(r);const y=v*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ui,o);const x=u*m-v*d;if(x<=0&&d-u>=0&&v-m>=0)return Zl.subVectors(r,s),o=(d-u)/(d-u+(v-m)),t.copy(s).addScaledVector(Zl,o);const p=1/(x+y+h);return a=y*p,o=h*p,t.copy(i).addScaledVector(Ni,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ai{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gs.copy(i.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ls),Vs.subVectors(this.max,ls),Ii.subVectors(e.a,ls),Fi.subVectors(e.b,ls),Oi.subVectors(e.c,ls),!va(_f,Ii,Fi,Oi,Vs)))return!1;qn.subVectors(Fi,Ii),Yn.subVectors(Oi,Fi),gi.subVectors(Ii,Oi);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-gi.z,gi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,gi.z,0,-gi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-gi.y,gi.x,0];return va(t,Ii,Fi,Oi,Vs)?(Ws.crossVectors(qn,Yn),t=[Ws.x,Ws.y,Ws.z],va(t,Ii,Fi,Oi,Vs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new K,new K,new K,new K,new K,new K,new K,new K],gn=new K,Gs=new Ai,Ii=new K,Fi=new K,Oi=new K,qn=new K,Yn=new K,gi=new K,ls=new K,Vs=new K,Ws=new K,xi=new K,_f=[1,0,0,0,1,0,0,0,1];function va(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xi.fromArray(n,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),u=i.dot(xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const At=new K,Xs=new Te;let Mf=0;class ht extends ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zh,this.updateRanges=[],this.gpuType=Zt,this.version=0,this._normalizationScale=e!==void 0?Qo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):xu(e,this.array)}}class Mu extends ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Su extends ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends ht{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Sf=new Ai,cs=new K,_a=new K;class ns{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Sf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);const t=cs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(_a)),this.expandByPoint(cs.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let yf=0;const cn=new nt,Ma=new sn,Bi=new K,an=new Ai,us=new Ai,yn=new K,qs=new K,Ys=new K;class St extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kh(e)?Su:Mu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,i){return cn.makeTranslation(e,t,i),this.applyMatrix4(cn),this}scale(e,t,i){return cn.makeScale(e,t,i),this.applyMatrix4(cn),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(qs.addVectors(this.boundingBox.min,an.min),Ys.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(qs),this.boundingBox.expandByPoint(Ys)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(qs.addVectors(an.min,us.min),Ys.addVectors(an.max,us.max),an.expandByPoint(qs),an.expandByPoint(Ys)):(an.expandByPoint(us.min),an.expandByPoint(us.max))}an.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),yn.add(Bi)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ht(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)o[b]=new K,l[b]=new K;const u=new K,d=new K,h=new K,v=new Te,m=new Te,y=new Te,x=new K,p=new K;function _(b,w,I){c[b]=c[w]=c[I]=1,u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,w),h.fromBufferAttribute(i,I),v.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),y.fromBufferAttribute(r,I),d.sub(u),h.sub(u),m.sub(v),y.sub(v);const N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(N),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(N),o[b].add(x),o[w].add(x),o[I].add(x),l[b].add(p),l[w].add(p),l[I].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let b=0,w=R.length;b<w;++b){const I=R[b],N=I.start,O=I.count;for(let k=N,G=Math.min(e.count,N+O);k<G;k+=3)_(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const E=new K,P=new K,M=new K,g=new K;function S(b){M.fromBufferAttribute(s,b),g.copy(M);const w=o[b];E.copy(w),E.sub(M.multiplyScalar(M.dot(w))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),P.crossVectors(g,w);const N=P.dot(l[b])<0?-1:1;a.setXYZW(b,E.x,E.y,E.z,N)}for(let b=0,w=i.count;b<w;++b)c[b]&&S(b);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,v=i.count;h<v;h++)i.setXYZ(h,0,0,0);const s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,u=new K,d=new K;if(e)for(let h=0,v=e.count;h<v;h+=3){const m=e.getX(h+0),y=e.getX(h+1),x=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,x),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,v=t.count;h<v;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let v=0,m=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?v=l[y]*o.data.stride+o.offset:v=l[y]*u;for(let p=0;p<u;p++)h[m++]=c[v++]}return new ht(h,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],v=e(h,i);l.push(v)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const v=c[d];u.push(v.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,v=d.length;h<v;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sa=new K,bf=new K,Ef=new Ge;class wn{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Sa.subVectors(i,t).cross(bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Sa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ef.getNormalMatrix(e),s=this.coplanarPoint(Sa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Tf=0;class is extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Ms,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=iu,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const In=new K,ya=new K,Ks=new K,Zs=new K;class Kr{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ya.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Zs.copy(this.origin).sub(ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=Zs.dot(this.direction),l=-Zs.dot(Ks),c=Zs.lengthSq(),u=Math.abs(1-a*a);let d,h,v,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const y=1/u;d*=y,h*=y,v=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),v=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),v=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),v=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),v=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),v=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),v=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ya).addScaledVector(Ks,h),v}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);const i=In.dot(this.direction),s=In.dot(In)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,v=e.z-a.z,m=t.x-a.x,y=t.y-a.y,x=t.z-a.z,p=i.x-a.x,_=i.y-a.y,R=i.z-a.z,E=Math.abs(l),P=Math.abs(c),M=Math.abs(u);let g,S,b,w,I,N,O,k,G,j,C,F;if(E>=P&&E>=M?(b=l,N=d,G=m,F=p,l>=0?(g=c,S=u,w=h,I=v,O=y,k=x,j=_,C=R):(g=u,S=c,w=v,I=h,O=x,k=y,j=R,C=_)):P>=M?(b=c,N=h,G=y,F=_,c>=0?(g=u,S=l,w=v,I=d,O=x,k=m,j=R,C=p):(g=l,S=u,w=d,I=v,O=m,k=x,j=p,C=R)):(b=u,N=v,G=x,F=R,u>=0?(g=l,S=c,w=d,I=h,O=m,k=y,j=p,C=_):(g=c,S=l,w=h,I=d,O=y,k=m,j=_,C=p)),b===0)return null;const H=g/b,Z=S/b,re=1/b,le=w-H*N,ue=I-Z*N,$=O-H*G,de=k-Z*G,pe=j-H*F,Me=C-Z*F,se=pe*de-Me*$,Ee=le*Me-ue*pe,Fe=$*ue-de*le;if(s){if(se<0||Ee<0||Fe<0)return null}else if((se<0||Ee<0||Fe<0)&&(se>0||Ee>0||Fe>0))return null;const ce=se+Ee+Fe;if(ce===0)return null;const Ce=re*(se*N+Ee*G+Fe*F);return(ce>0?Ce<0:Ce>0)?null:this.at(Ce/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nl extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jl=new nt,vi=new Kr,js=new ns,Jl=new K,Js=new K,Qs=new K,$s=new K,Ql=new K,$l=new K,ec=new K,er=new Te,tr=new Te,nr=new Te,ba=new ct,ir=new ct,tc=new K,sr=new K;class gt extends sn{constructor(e=new St,t=new nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){ir.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(ba.fromBufferAttribute(a[c],t),o?ir.addScaledVector(ba,d):ir.addScaledVector(ba.sub(i),d))}i.add(ir)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!(js.containsPoint(vi.origin)===!1&&(vi.intersectSphere(js,Jl)===null||vi.origin.distanceToSquared(Jl)>(e.far-e.near)**2))&&(jl.copy(r).invert(),vi.copy(e.ray).applyMatrix4(jl),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){const x=h[m],p=a[x.materialIndex],_=Math.max(x.start,v.start),R=Math.min(o.count,Math.min(x.start+x.count,v.start+v.count));for(let E=_,P=R;E<P;E+=3){const M=o.getX(E),g=o.getX(E+1),S=o.getX(E+2);s=rr(this,p,e,i,c,u,d,M,g,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,v.start),y=Math.min(o.count,v.start+v.count);for(let x=m,p=y;x<p;x+=3){const _=o.getX(x),R=o.getX(x+1),E=o.getX(x+2);s=rr(this,a,e,i,c,u,d,_,R,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){const x=h[m],p=a[x.materialIndex],_=Math.max(x.start,v.start),R=Math.min(l.count,Math.min(x.start+x.count,v.start+v.count));for(let E=_,P=R;E<P;E+=3){const M=E,g=E+1,S=E+2;s=rr(this,p,e,i,c,u,d,M,g,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const m=Math.max(0,v.start),y=Math.min(l.count,v.start+v.count);for(let x=m,p=y;x<p;x+=3){const _=x,R=x+1,E=x+2;s=rr(this,a,e,i,c,u,d,_,R,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function wf(n,e,t,i,s,r,a,o){let l;if(e.side===jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===yi,o),l===null)return null;sr.copy(o),sr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(sr);return c<t.near||c>t.far?null:{distance:c,point:sr.clone(),object:n}}function rr(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Js),n.getVertexAttribute("position",l,Qs),n.getVertexAttribute("position",c,$s);const u=wf(n,e,t,i,Js,Qs,$s,tc);if(u){const d=new K;$n.getBarycoord(tc,Js,Qs,$s,d),s&&(n.getVertexAttribute("uv",o,er),n.getVertexAttribute("uv",l,tr),n.getVertexAttribute("uv",c,nr),u.uv=new Te().addScaledVector(er,d.x).addScaledVector(tr,d.y).addScaledVector(nr,d.z)),r&&(n.getVertexAttribute("uv1",o,er),n.getVertexAttribute("uv1",l,tr),n.getVertexAttribute("uv1",c,nr),u.uv1=new Te().addScaledVector(er,d.x).addScaledVector(tr,d.y).addScaledVector(nr,d.z)),a&&(n.getVertexAttribute("normal",o,Ql),n.getVertexAttribute("normal",l,$l),n.getVertexAttribute("normal",c,ec),u.normal=new K().addScaledVector(Ql,d.x).addScaledVector($l,d.y).addScaledVector(ec,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new K,materialIndex:0};$n.getNormal(Js,Qs,$s,h.normal),u.face=h,u.barycoord=d}return u}class Is extends It{constructor(e=null,t=1,i=1,s,r,a,o,l,c=vt,u=vt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class As extends ht{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zi=new nt,nc=new nt,ar=[],ic=new Ai,Af=new nt,hs=new gt,fs=new ns;class Lr extends gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zi),ic.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(ic)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zi),fs.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(i),e.ray.intersectsSphere(fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),nc.multiplyMatrices(i,zi),hs.matrixWorld=nc,hs.raycast(e,ar);for(let a=0,o=ar.length;a<o;a++){const l=ar[a];l.instanceId=r,l.object=this,t.push(l)}ar.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,Yo,Zt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const _i=new ns,Rf=new Te(.5,.5),or=new K;class Rs{constructor(e=new wn,t=new wn,i=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],v=r[7],m=r[8],y=r[9],x=r[10],p=r[11],_=r[12],R=r[13],E=r[14],P=r[15];if(s[0].setComponents(c-a,v-u,p-m,P-_).normalize(),s[1].setComponents(c+a,v+u,p+m,P+_).normalize(),s[2].setComponents(c+o,v+d,p+y,P+R).normalize(),s[3].setComponents(c-o,v-d,p-y,P-R).normalize(),i)s[4].setComponents(l,h,x,E).normalize(),s[5].setComponents(c-l,v-h,p-x,P-E).normalize();else if(s[4].setComponents(c-l,v-h,p-x,P-E).normalize(),t===Mn)s[5].setComponents(c+l,v+h,p+x,P+E).normalize();else if(t===Ts)s[5].setComponents(l,h,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=Rf.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(or.x=s.normal.x>0?e.max.x:e.min.x,or.y=s.normal.y>0?e.max.y:e.min.y,or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sc=new nt;class il{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rs),i[s].setFromProjectionMatrix(sc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new il().copy(this)}}class yu extends is{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rc=new nt,Eo=new Kr,lr=new ns,cr=new K;class Cf extends sn{constructor(e=new St,t=new yu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lr.copy(i.boundingSphere),lr.applyMatrix4(s),lr.radius+=r,e.ray.intersectsSphere(lr)===!1)return;rc.copy(s).invert(),Eo.copy(e.ray).applyMatrix4(rc);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),v=Math.min(c.count,a.start+a.count);for(let m=h,y=v;m<y;m++){const x=c.getX(m);cr.fromBufferAttribute(d,x),ac(cr,x,l,s,e,t,this)}}else{const h=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let m=h,y=v;m<y;m++)cr.fromBufferAttribute(d,m),ac(cr,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ac(n,e,t,i,s,r,a){const o=Eo.distanceSqToPoint(n);if(o<t){const l=new K;Eo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class bu extends It{constructor(e=[],t=si,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eu extends It{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti extends It{constructor(e,t,i=Cn,s,r,a,o=vt,l=vt,c,u=Vn,d=1){if(u!==Vn&&u!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Tu extends Ti{constructor(e,t=Cn,i=si,s,r,a=vt,o=vt,l,c=Vn){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class wu extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class li extends St{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,v=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function m(y,x,p,_,R,E,P,M,g,S,b){const w=E/g,I=P/S,N=E/2,O=P/2,k=M/2,G=g+1,j=S+1;let C=0,F=0;const H=new K;for(let Z=0;Z<j;Z++){const re=Z*I-O;for(let le=0;le<G;le++){const ue=le*w-N;H[y]=ue*_,H[x]=re*R,H[p]=k,c.push(H.x,H.y,H.z),H[y]=0,H[x]=0,H[p]=M>0?1:-1,u.push(H.x,H.y,H.z),d.push(le/g),d.push(1-Z/S),C+=1}}for(let Z=0;Z<S;Z++)for(let re=0;re<g;re++){const le=h+re+G*Z,ue=h+re+G*(Z+1),$=h+(re+1)+G*(Z+1),de=h+(re+1)+G*Z;l.push(le,ue,de),l.push(ue,$,de),F+=6}o.addGroup(v,F,b),v+=F,h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sl extends St{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new K,u=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const v=i+d/t*s;c.x=e*Math.cos(v),c.y=e*Math.sin(v),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ti extends St{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],v=[];let m=0;const y=[],x=i/2;let p=0;_(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(v,2));function _(){const E=new K,P=new K;let M=0;const g=(t-e)/i;for(let S=0;S<=r;S++){const b=[],w=S/r,I=w*(t-e)+e;for(let N=0;N<=s;N++){const O=N/s,k=O*l+o,G=Math.sin(k),j=Math.cos(k);P.x=I*G,P.y=-w*i+x,P.z=I*j,d.push(P.x,P.y,P.z),E.set(G,g,j).normalize(),h.push(E.x,E.y,E.z),v.push(O,1-w),b.push(m++)}y.push(b)}for(let S=0;S<s;S++)for(let b=0;b<r;b++){const w=y[b][S],I=y[b+1][S],N=y[b+1][S+1],O=y[b][S+1];(e>0||b!==0)&&(u.push(w,I,O),M+=3),(t>0||b!==r-1)&&(u.push(I,N,O),M+=3)}c.addGroup(p,M,0),p+=M}function R(E){const P=m,M=new Te,g=new K;let S=0;const b=E===!0?e:t,w=E===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,x*w,0),h.push(0,w,0),v.push(.5,.5),m++;const I=m;for(let N=0;N<=s;N++){const k=N/s*l+o,G=Math.cos(k),j=Math.sin(k);g.x=b*j,g.y=x*w,g.z=b*G,d.push(g.x,g.y,g.z),h.push(0,w,0),M.x=G*.5+.5,M.y=j*.5*w+.5,v.push(M.x,M.y),m++}for(let N=0;N<s;N++){const O=P+N,k=I+N;E===!0?u.push(k,k+1,O):u.push(k+1,k,O),S+=3}c.addGroup(p,S,E===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends St{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const R=new K,E=new K,P=new K;for(let M=0;M<t.length;M+=3)v(t[M+0],R),v(t[M+1],E),v(t[M+2],P),l(R,E,P,_)}function l(_,R,E,P){const M=P+1,g=[];for(let S=0;S<=M;S++){g[S]=[];const b=_.clone().lerp(E,S/M),w=R.clone().lerp(E,S/M),I=M-S;for(let N=0;N<=I;N++)N===0&&S===M?g[S][N]=b:g[S][N]=b.clone().lerp(w,N/I)}for(let S=0;S<M;S++)for(let b=0;b<2*(M-S)-1;b++){const w=Math.floor(b/2);b%2===0?(h(g[S][w+1]),h(g[S+1][w]),h(g[S][w])):(h(g[S][w+1]),h(g[S+1][w+1]),h(g[S+1][w]))}}function c(_){const R=new K;for(let E=0;E<r.length;E+=3)R.x=r[E+0],R.y=r[E+1],R.z=r[E+2],R.normalize().multiplyScalar(_),r[E+0]=R.x,r[E+1]=R.y,r[E+2]=R.z}function u(){const _=new K;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];const E=x(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;a.push(E,1-P)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){const R=a[_+0],E=a[_+2],P=a[_+4],M=Math.max(R,E,P),g=Math.min(R,E,P);M>.9&&g<.1&&(R<.2&&(a[_+0]+=1),E<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function v(_,R){const E=_*3;R.x=e[E+0],R.y=e[E+1],R.z=e[E+2]}function m(){const _=new K,R=new K,E=new K,P=new K,M=new Te,g=new Te,S=new Te;for(let b=0,w=0;b<r.length;b+=9,w+=6){_.set(r[b+0],r[b+1],r[b+2]),R.set(r[b+3],r[b+4],r[b+5]),E.set(r[b+6],r[b+7],r[b+8]),M.set(a[w+0],a[w+1]),g.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),P.copy(_).add(R).add(E).divideScalar(3);const I=x(P);y(M,w+0,_,I),y(g,w+2,R,I),y(S,w+4,E,I)}}function y(_,R,E,P){P<0&&_.x===1&&(a[R]=_.x-1),E.x===0&&E.z===0&&(a[R]=P/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.vertices,e.indices,e.radius,e.detail)}}class al extends rl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new al(e.radius,e.detail)}}class ci extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,v=[],m=[],y=[],x=[];for(let p=0;p<u;p++){const _=p*h-a;for(let R=0;R<c;R++){const E=R*d-r;m.push(E,-_,0),y.push(0,0,1),x.push(R/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const R=_+c*p,E=_+c*(p+1),P=_+1+c*(p+1),M=_+1+c*p;v.push(R,E,M),v.push(E,P,M)}this.setIndex(v),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class ol extends St{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/s,v=new K,m=new Te;for(let y=0;y<=s;y++){for(let x=0;x<=i;x++){const p=r+x/i*a;v.x=d*Math.cos(p),v.y=d*Math.sin(p),l.push(v.x,v.y,v.z),c.push(0,0,1),m.x=(v.x/t+1)/2,m.y=(v.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let y=0;y<s;y++){const x=y*(i+1);for(let p=0;p<i;p++){const _=p+x,R=_,E=_+i+1,P=_+i+2,M=_+1;o.push(R,E,M),o.push(E,P,M)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ll extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new K,h=new K,v=[],m=[],y=[],x=[];for(let p=0;p<=i;p++){const _=[],R=p/i,E=a+R*o,P=e*Math.cos(E),M=Math.sqrt(e*e-P*P);let g=0;p===0&&a===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){const b=S/t,w=s+b*r;d.x=-M*Math.cos(w),d.y=P,d.z=M*Math.sin(w),m.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),x.push(b+g,1-R),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const R=u[p][_+1],E=u[p][_],P=u[p+1][_],M=u[p+1][_+1];(p!==0||a>0)&&v.push(R,E,M),(p!==i-1||l<Math.PI)&&v.push(E,P,M)}this.setIndex(v),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(oc(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(oc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Yt(n){const e={};for(let t=0;t<n.length;t++){const i=Qi(n[t]);for(const s in i)e[s]=i[s]}return e}function oc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Pf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Au(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const ii={clone:Qi,merge:Yt};var Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tt extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=Pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ru extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nn extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nf extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Uf extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cu extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class If extends Cu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ea=new nt,lc=new K,cc=new K;class Ff{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;lc.setFromMatrixPosition(e.matrixWorld),t.position.copy(lc),cc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ea,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ur=new K,hr=new ai,bn=new K;class Pu extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ur,hr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,hr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ur,hr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,hr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Kn=new K,uc=new Te,hc=new Te;class vn extends Pu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,uc,hc),t.subVectors(hc,uc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ss*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cl extends Pu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Of extends Ff{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bf extends Cu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Of}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class zf extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ki=-90,Hi=1;class ul extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ki,Hi,e,t);s.layers=this.layers,this.add(s);const r=new vn(ki,Hi,e,t);r.layers=this.layers,this.add(r);const a=new vn(ki,Hi,e,t);a.layers=this.layers,this.add(a);const o=new vn(ki,Hi,e,t);o.layers=this.layers,this.add(o);const l=new vn(ki,Hi,e,t);l.layers=this.layers,this.add(l);const c=new vn(ki,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,v),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class kf extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Hf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Gf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Gf(){this._document.hidden===!1&&this.reset()}const fc=new nt;class Vf{constructor(e,t,i=0,s=1/0){this.ray=new Kr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fc),this}intersectObject(e,t=!0,i=[]){return To(e,this,i,t),i.sort(dc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)To(e[s],this,i,t);return i.sort(dc),i}}function dc(n,e){return n.distance-e.distance}function To(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)To(r[a],e,t,!0)}}class pc{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Wf extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function mc(n,e,t,i){const s=Xf(i);switch(t){case uu:return n*e;case Yo:return n*e/s.components*s.byteLength;case Ko:return n*e/s.components*s.byteLength;case ri:return n*e*2/s.components*s.byteLength;case Zo:return n*e*2/s.components*s.byteLength;case hu:return n*e*3/s.components*s.byteLength;case _n:return n*e*4/s.components*s.byteLength;case jo:return n*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Za:return Math.max(n,16)*Math.max(e,8)/4;case qa:case Ka:return Math.max(n,8)*Math.max(e,8)/2;case ja:case Ja:case $a:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case Fr:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xo:case vo:case _o:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mo:case So:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Or:case yo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xf(n){switch(n){case ln:case au:return{byteLength:1,components:1};case Es:case ou:case zt:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case Cn:case Wo:case Zt:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function qf(n){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,h=u.byteLength,v=n.createBuffer();n.bindBuffer(c,v),n.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let v=0;for(let m=1;m<h.length;m++){const y=h[v],x=h[m];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++v,h[v]=x)}h.length=v+1;for(let m=0,y=h.length;m<y;m++){const x=h[m];n.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,td=`#ifdef USE_BATCHING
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
#endif`,nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ad=`#ifdef USE_IRIDESCENCE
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
#endif`,od=`#ifdef USE_BUMPMAP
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gd=`#define PI 3.141592653589793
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
} // validated`,xd=`vec3 transformedNormal = objectNormal;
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
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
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
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Od=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bd=`#ifdef USE_ANISOTROPY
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
#endif`,zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,Wd=`uniform sampler2D dfgLUT;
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
}`,Xd=`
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform float backgroundBlurriness;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,fm=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,pm=`#define PHONG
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
}`,mm=`#define PHONG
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
}`,gm=`#define STANDARD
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
}`,xm=`#define STANDARD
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
}`,vm=`#define TOON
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
}`,_m=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Yf,alphahash_pars_fragment:Kf,alphamap_fragment:Zf,alphamap_pars_fragment:jf,alphatest_fragment:Jf,alphatest_pars_fragment:Qf,aomap_fragment:$f,aomap_pars_fragment:ed,batching_pars_vertex:td,batching_vertex:nd,begin_vertex:id,beginnormal_vertex:sd,bsdfs:rd,iridescence_fragment:ad,bumpmap_pars_fragment:od,clipping_planes_fragment:ld,clipping_planes_pars_fragment:cd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:hd,color_fragment:fd,color_pars_fragment:dd,color_pars_vertex:pd,color_vertex:md,common:gd,defaultnormal_vertex:xd,displacementmap_pars_vertex:vd,displacementmap_vertex:_d,emissivemap_fragment:Md,emissivemap_pars_fragment:Sd,colorspace_fragment:yd,colorspace_pars_fragment:bd,envmap_fragment:Ed,envmap_common_pars_fragment:Td,envmap_pars_fragment:wd,envmap_pars_vertex:Ad,envmap_physical_pars_fragment:Bd,envmap_vertex:Rd,fog_vertex:Cd,fog_pars_vertex:Pd,fog_fragment:Ld,fog_pars_fragment:Dd,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Fd,lights_pars_begin:Od,lights_toon_fragment:zd,lights_toon_pars_fragment:kd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Gd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Wd,lights_fragment_begin:Xd,lights_fragment_maps:qd,lights_fragment_end:Yd,lightprobes_pars_fragment:Kd,logdepthbuf_fragment:Zd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:Jd,logdepthbuf_vertex:Qd,map_fragment:$d,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:up,normal_fragment_maps:hp,normal_pars_fragment:fp,normal_pars_vertex:dp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:_p,opaque_fragment:Mp,packing:Sp,premultiplied_alpha_fragment:yp,project_vertex:bp,dithering_fragment:Ep,dithering_pars_fragment:Tp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Pp,shadowmask_pars_fragment:Lp,skinbase_vertex:Dp,skinning_pars_vertex:Np,skinning_vertex:Up,skinnormal_vertex:Ip,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:kp,transmission_pars_fragment:Hp,uv_pars_fragment:Gp,uv_pars_vertex:Vp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:qp,background_frag:Yp,backgroundCube_vert:Kp,backgroundCube_frag:Zp,cube_vert:jp,cube_frag:Jp,depth_vert:Qp,depth_frag:$p,distance_vert:em,distance_frag:tm,equirect_vert:nm,equirect_frag:im,linedashed_vert:sm,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:om,meshlambert_vert:lm,meshlambert_frag:cm,meshmatcap_vert:um,meshmatcap_frag:hm,meshnormal_vert:fm,meshnormal_frag:dm,meshphong_vert:pm,meshphong_frag:mm,meshphysical_vert:gm,meshphysical_frag:xm,meshtoon_vert:vm,meshtoon_frag:_m,points_vert:Mm,points_frag:Sm,shadow_vert:ym,shadow_frag:bm,sprite_vert:Em,sprite_frag:Tm};class hl extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:Si});r.uniforms.tEquirect.value=t;const a=new gt(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Xt),new ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Du{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ul(1,10,null),this._boxMesh=new gt(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===si||e.mapping===bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Gr(n,e,t){return new hl(n,{minFilter:Ei,generateMipmaps:e,type:zt,colorSpace:Br,depthBuffer:t})}function ss(n,e,t){return new Tt({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:jt,blending:Si,depthTest:!1,depthWrite:!1})}function gc(n){return ss(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xc(n){return ss(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const wm=256,vc=256,Am=512;class Rm{constructor(e){this._cubeMapGenerator=new Du(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hr(6/r),16),wm),o=Math.min(2*a,vc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Gr(a,!1,!1),i.texture.minFilter=Xt);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cm());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===si||e.mapping===bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Hr(s),vc),Am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Cm(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ye={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},An={basic:{uniforms:Yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Yt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Yt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new He(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Yt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Yt([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Yt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Yt([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Yt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Yt([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Yt([ye.common,ye.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Yt([ye.lights,ye.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};An.physical={uniforms:Yt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const fr={r:0,b:0,g:0},Pm=new nt,Nu=new Ge;Nu.set(-1,0,0,0,1,0,0,0,1);function Lm(n,e,t,i,s,r){const a=new He(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null,v=new WeakMap,m=null;function y(P){let M=P.isScene===!0?P.background:null;if(M&&M.isTexture){const g=M.mapping;(g===si||g===bi||g===Tr||g===wr)&&P.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(P):M=e.get(M)}return M}function x(P){const M=P.background;let g=v.get(P);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},v.set(P,g));const S=P.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==S){const b=M.image;if(!(b&&(M.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;m===null&&(m=new Rm(n)),g.renderTarget=m.fromTexture(M,S,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function p(P){let M=!1;const g=y(P);g===null?R(a,o):g&&g.isColor&&(R(g,1),M=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(P,M){const g=y(M);g&&g.isCubeTexture?(c===void 0&&(c=new gt(new li(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Qi(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=$e.getTransfer(g.colorSpace)!==ot,(u!==g||d!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new gt(new ci(2,2),new Tt({name:"BackgroundMaterial",uniforms:Qi(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$e.getTransfer(g.colorSpace)!==ot,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function R(P,M){P.getRGB(fr,Au(n)),t.buffers.color.setClear(fr.r,fr.g,fr.b,M,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),v=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(P,M=1){a.set(P),o=M,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,R(a,o)},render:p,addToRenderList:_,dispose:E}}function Dm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(I,N,O,k,G){let j=!1;const C=d(I,k,O,N);r!==C&&(r=C,c(r.object)),j=v(I,k,O,G),j&&m(I,k,O,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(I,N,O,k),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function d(I,N,O,k){const G=k.wireframe===!0;let j=i[N.id];j===void 0&&(j={},i[N.id]=j);const C=I.isInstancedMesh===!0?I.id:0;let F=j[C];F===void 0&&(F={},j[C]=F);let H=F[O.id];H===void 0&&(H={},F[O.id]=H);let Z=H[G];return Z===void 0&&(Z=h(l()),H[G]=Z),Z}function h(I){const N=[],O=[],k=[];for(let G=0;G<t;G++)N[G]=0,O[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:k,object:I,attributes:{},index:null}}function v(I,N,O,k){const G=r.attributes,j=N.attributes;let C=0;const F=O.getAttributes();for(const H in F)if(F[H].location>=0){const re=G[H];let le=j[H];if(le===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(le=I.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;C++}return r.attributesNum!==C||r.index!==k}function m(I,N,O,k){const G={},j=N.attributes;let C=0;const F=O.getAttributes();for(const H in F)if(F[H].location>=0){let re=j[H];re===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));const le={};le.attribute=re,re&&re.data&&(le.data=re.data),G[H]=le,C++}r.attributes=G,r.attributesNum=C,r.index=k}function y(){const I=r.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function x(I){p(I,0)}function p(I,N){const O=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;O[I]=1,k[I]===0&&(n.enableVertexAttribArray(I),k[I]=1),G[I]!==N&&(n.vertexAttribDivisor(I,N),G[I]=N)}function _(){const I=r.newAttributes,N=r.enabledAttributes;for(let O=0,k=N.length;O<k;O++)N[O]!==I[O]&&(n.disableVertexAttribArray(O),N[O]=0)}function R(I,N,O,k,G,j,C){C===!0?n.vertexAttribIPointer(I,N,O,G,j):n.vertexAttribPointer(I,N,O,k,G,j)}function E(I,N,O,k){y();const G=k.attributes,j=O.getAttributes(),C=N.defaultAttributeValues;for(const F in j){const H=j[F];if(H.location>=0){let Z=G[F];if(Z===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){const re=Z.normalized,le=Z.itemSize,ue=e.get(Z);if(ue===void 0)continue;const $=ue.buffer,de=ue.type,pe=ue.bytesPerElement,Me=de===n.INT||de===n.UNSIGNED_INT||Z.gpuType===Wo;if(Z.isInterleavedBufferAttribute){const se=Z.data,Ee=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Fe=Z.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)p(H.location+ce,se.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ce=0;ce<H.locationSize;ce++)x(H.location+ce);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ce=0;ce<H.locationSize;ce++)R(H.location+ce,le/H.locationSize,de,re,Ee*pe,(Fe+le/H.locationSize*ce)*pe,Me)}else{if(Z.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)p(H.location+se,Z.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let se=0;se<H.locationSize;se++)x(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,$);for(let se=0;se<H.locationSize;se++)R(H.location+se,le/H.locationSize,de,re,le*pe,le/H.locationSize*se*pe,Me)}}else if(C!==void 0){const re=C[F];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(H.location,re);break;case 3:n.vertexAttrib3fv(H.location,re);break;case 4:n.vertexAttrib4fv(H.location,re);break;default:n.vertexAttrib1fv(H.location,re)}}}}_()}function P(){b();for(const I in i){const N=i[I];for(const O in N){const k=N[O];for(const G in k){const j=k[G];for(const C in j)u(j[C].object),delete j[C];delete k[G]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;const N=i[I.id];for(const O in N){const k=N[O];for(const G in k){const j=k[G];for(const C in j)u(j[C].object),delete j[C];delete k[G]}}delete i[I.id]}function g(I){for(const N in i){const O=i[N];for(const k in O){const G=O[k];if(G[I.id]===void 0)continue;const j=G[I.id];for(const C in j)u(j[C].object),delete j[C];delete G[I.id]}}}function S(I){for(const N in i){const O=i[N],k=I.isInstancedMesh===!0?I.id:0,G=O[k];if(G!==void 0){for(const j in G){const C=G[j];for(const F in C)u(C[F].object),delete C[F];delete G[j]}delete O[k],Object.keys(O).length===0&&delete i[N]}}}function b(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function Nm(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let v=0;v<u;v++)h+=c[v];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Um(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==_n&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ln&&g!==Zt&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:v,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:E,maxSamples:P,samples:M}}function Im(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new wn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const v=d.length!==0||h||i!==0||s;return s=h,i=d.length,v},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,v){const m=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{const _=r?0:i,R=_*4;let E=p.clippingState||null;l.value=E,E=u(m,h,R,v);for(let P=0;P!==R;++P)E[P]=t[P];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,v,m){const y=d!==null?d.length:0;let x=null;if(y!==0){if(x=l.value,m!==!0||x===null){const p=v+y*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let R=0,E=v;R!==y;++R,E+=4)a.copy(d[R]).applyMatrix4(_,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}const _c=256,Fm=3,Om=20,Uu=256,Iu=16,Bm=3,zm=new K,km=new He;class Cs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Du(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=zm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,v=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(km));const x=new ul(i,s,u);return x.position.copy(o),x.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=v,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_c,Hr(e))}_fromTexture(e,t){e.mapping===si||e.mapping===bi?this._setSize(e.image.length===0?_c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Gr(e,!1,!1),i=Math.log2(e)-Fm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hm(),this._integrationMaterial=Gm());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Iu);for(let a=0;a<=i;a++){const o=Cs.lodToRoughness(a,i);if(a>i-Bm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vm());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function Hm(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uu}u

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
	`)}function Gm(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Iu}},`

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
	`)}function Vm(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Om}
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
	`)}function Wm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,v=!1){return h==null?null:v?a(h):r(h)}function r(h){if(h&&h.isTexture){const v=h.mapping;if(v===Tr||v===wr)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const y=new hl(m.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const v=h.mapping,m=v===Tr||v===wr,y=v===si||v===bi;if(m||y){let x=t.get(h);const p=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Cs(n)),x=m?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{const _=h.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Cs(n)),x=m?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function o(h,v){return v===Tr?h.mapping=si:v===wr&&(h.mapping=bi),h}function l(h){let v=0;const m=6;for(let y=0;y<m;y++)h[y]!==void 0&&v++;return v===m}function c(h){const v=h.target;v.removeEventListener("dispose",c);const m=e.get(v);m!==void 0&&(e.delete(v),m.dispose())}function u(h){const v=h.target;v.removeEventListener("dispose",u);const m=t.get(v);m!==void 0&&(t.delete(v),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Xm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Bn("WebGLRenderer: "+i+" extension not supported."),s}}}function qm(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(m){const y=m.attributes;for(const x in y)e.update(y[x],n.ARRAY_BUFFER)}function d(m){const y=m.index,x=m.attributes.position;let p=0;if(x===void 0)return;const _=y!==null?y.count:x.count-1,R=x.count>=65535?Su:Mu,E=new R(Math.ceil(_/3)*6,1),P=E.array;if(y!==null){const g=y.array;p=y.version;for(let S=0,b=0;S<_;S+=3){const w=g[S+0],I=g[S+1],N=g[S+2];P[b++]=w,P[b++]=I,P[b++]=I,P[b++]=N,P[b++]=N,P[b++]=w}}else{p=x.version;for(let g=0,S=0;g<_;g+=3){const b=g+0,w=g+1,I=g+2;P[S++]=b,P[S++]=w,P[S++]=w,P[S++]=I,P[S++]=I,P[S++]=b}}E.version=p;const M=r.get(m);M&&e.remove(M),r.set(m,E)}function h(m){const y=r.get(m);if(y){const x=m.index;x!==null&&y.version<x.version&&d(m)}else d(m);return r.get(m)}function v(){for(const m in s){const y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:v}}function Ym(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,v){v!==0&&(n.drawElementsInstanced(i,h,r,d*a,v),t.update(h,i,v))}function u(d,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,v);let y=0;for(let x=0;x<v;x++)y+=h[x];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Km(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zm(n,e,t){const i=new WeakMap,s=new ct;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let w=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",w)};var v=w;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],R=o.morphAttributes.color||[];let E=0;m===!0&&(E=1),y===!0&&(E=2),x===!0&&(E=3);let P=o.attributes.position.count*E,M=1;P>e.maxTextureSize&&(M=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const g=new Float32Array(P*M*4*d),S=new vu(g,P,M,d);S.type=Zt,S.needsUpdate=!0;const b=E*4;for(let I=0;I<d;I++){const N=p[I],O=_[I],k=R[I],G=P*M*4*I;for(let j=0;j<N.count;j++){const C=j*b;m===!0&&(s.fromBufferAttribute(N,j),g[G+C+0]=s.x,g[G+C+1]=s.y,g[G+C+2]=s.z,g[G+C+3]=0),y===!0&&(s.fromBufferAttribute(O,j),g[G+C+4]=s.x,g[G+C+5]=s.y,g[G+C+6]=s.z,g[G+C+7]=0),x===!0&&(s.fromBufferAttribute(k,j),g[G+C+8]=s.x,g[G+C+9]=s.y,g[G+C+10]=s.z,g[G+C+11]=k.itemSize===4?s.w:1)}}h={count:d,texture:S,size:new Te(P,M)},i.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];const y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function jm(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const v=c.skeleton;r.get(v)!==u&&(v.update(),r.set(v,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Jm={[Bo]:"LINEAR_TONE_MAPPING",[zo]:"REINHARD_TONE_MAPPING",[ko]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[Go]:"AGX_TONE_MAPPING",[Vo]:"NEUTRAL_TONE_MAPPING",[Ho]:"CUSTOM_TONE_MAPPING"};function Qm(n,e,t,i,s,r){const a=new Ft(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new St;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));const d=new Ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new gt(u,d),v=new cl(-1,1,1,-1,0,1);let m=null,y=null,x=!1,p,_=null,R=[],E=!1,P=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let S=0;S<R.length;S++){const b=R[S];b.setSize&&b.setSize(M,g)}},this.setEffects=function(M){R=M,E=R.length>0&&R[0].isRenderPass===!0;const g=a.width,S=a.height;R.length>0&&o===null&&(o=new Ft(g,S,{type:zt,depthBuffer:!1,stencilBuffer:!1}),l=new Ft(g,S,{type:zt,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&R.some(w=>w.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ti(g,S),r===!0&&(c.format=Fn,c.type=Ji)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let w=0;w<R.length;w++){const I=R[w];I.setSize&&I.setSize(g,S),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,g){if(x||M.toneMapping===kn&&R.length===0)return!1;if(_=g,g!==null){const S=g.width,b=g.height;(a.width!==S||a.height!==b)&&this.setSize(S,b)}return E===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=kn,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=p,x=!0;const g=performance.now(),S=(g-P)/1e3;P=g;let b=a,w=o;for(let I=0;I<R.length;I++){const N=R[I];N.enabled!==!1&&(N.render(M,w,b,S),N.needsSwap!==!1&&(b=w,w=w===o?l:o))}if(m!==M.outputColorSpace||y!==M.toneMapping){m=M.outputColorSpace,y=M.toneMapping,d.defines={},$e.getTransfer(m)===ot&&(d.defines.SRGB_TRANSFER="");const I=Jm[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(_),M.render(h,v),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Fu=new It,Ou=new Ti(1,1),Bu=new Tu(1),zu=new vu,ku=new hf,Hu=new bu,Mc=[],Sc=[],yc=new Float32Array(16),bc=new Float32Array(9),Ec=new Float32Array(4);function rs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Mc[s];if(r===void 0&&(r=new Float32Array(s),Mc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zr(n,e){let t=Sc[e];t===void 0&&(t=new Int32Array(e),Sc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $m(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function ig(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Ec.set(i),n.uniformMatrix2fv(this.addr,!1,Ec),Dt(t,i)}}function sg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;bc.set(i),n.uniformMatrix3fv(this.addr,!1,bc),Dt(t,i)}}function rg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;yc.set(i),n.uniformMatrix4fv(this.addr,!1,yc),Dt(t,i)}}function ag(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function ug(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function jr(n){return n.version===0&&(n.compareFunction=pu,n.needsUpdate=!0),n}function pg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jr(Ou):r=Fu,t.setTexture2D(e||r,s)}function mg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ku,s)}function gg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jr(Bu):r=Hu,t.setTextureCube(e||r,s)}function xg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zu,s)}function vg(n){switch(n){case 5126:return $m;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function _g(n,e){n.uniform1fv(this.addr,e)}function Mg(n,e){const t=rs(e,this.size,2);n.uniform2fv(this.addr,t)}function Sg(n,e){const t=rs(e,this.size,3);n.uniform3fv(this.addr,t)}function yg(n,e){const t=rs(e,this.size,4);n.uniform4fv(this.addr,t)}function bg(n,e){const t=rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Eg(n,e){const t=rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Tg(n,e){const t=rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wg(n,e){n.uniform1iv(this.addr,e)}function Ag(n,e){n.uniform2iv(this.addr,e)}function Rg(n,e){n.uniform3iv(this.addr,e)}function Cg(n,e){n.uniform4iv(this.addr,e)}function Pg(n,e){n.uniform1uiv(this.addr,e)}function Lg(n,e){n.uniform2uiv(this.addr,e)}function Dg(n,e){n.uniform3uiv(this.addr,e)}function Ng(n,e){n.uniform4uiv(this.addr,e)}function Ug(n,e,t){const i=this.cache,s=e.length,r=Zr(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jr(Ou):a=Fu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ig(n,e,t){const i=this.cache,s=e.length,r=Zr(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ku,r[a])}function Fg(n,e,t){const i=this.cache,s=e.length,r=Zr(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=jr(Bu):a=Hu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Og(n,e,t){const i=this.cache,s=e.length,r=Zr(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zu,r[a])}function Bg(n){switch(n){case 5126:return _g;case 35664:return Mg;case 35665:return Sg;case 35666:return yg;case 35674:return bg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return wg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}class zg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vg(t.type)}}class kg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bg(t.type)}}class Hg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function Tc(n,e){n.seq.push(e),n.map[e.id]=e}function Gg(n,e,t){const i=n.name,s=i.length;for(Ta.lastIndex=0;;){const r=Ta.exec(i),a=Ta.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tc(t,c===void 0?new zg(o,n,e):new kg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Hg(o),Tc(t,d)),t=d}}}class Dr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Gg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function wc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Vg=37297;let Wg=0;function Xg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ac=new Ge;function qg(n){$e._getMatrix(Ac,$e.workingColorSpace,n);const e=`mat3( ${Ac.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case zr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xg(n.getShaderSource(e),o)}else return r}function Yg(n,e){const t=qg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Kg={[Bo]:"Linear",[zo]:"Reinhard",[ko]:"Cineon",[Yr]:"ACESFilmic",[Go]:"AgX",[Vo]:"Neutral",[Ho]:"Custom"};function Zg(n,e){const t=Kg[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dr=new K;function jg(){$e.getLuminanceCoefficients(dr);const n=dr.x.toFixed(4),e=dr.y.toFixed(4),t=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function Qg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $g(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xs(n){return n!==""}function Cc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(n){return n.replace(e0,t0)}function t0(n,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wo(t)}const n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(n){return n.replace(n0,i0)}function i0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const s0={[_s]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function r0(n){return s0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const a0={[bi]:"ENVMAP_MODE_REFRACTION"};function o0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":a0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const l0={[su]:"ENVMAP_BLENDING_MULTIPLY",[Rh]:"ENVMAP_BLENDING_MIX",[Ch]:"ENVMAP_BLENDING_ADD"};function c0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":l0[n.combine]||"ENVMAP_BLENDING_NONE"}function u0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=r0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=o0(t),d=c0(t),h=Jg(t),v=Qg(r),m=s.createProgram();let y,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(xs).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(xs).join(`
`),x.length>0&&(x+=`
`)):(y=[Dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),x=[Dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==kn?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),a=wo(a),a=Cc(a,t),a=Pc(a,t),o=wo(o),o=Cc(o,t),o=Pc(o,t),a=Lc(a),o=Lc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const _=p+y+a,R=p+x+o,E=wc(s,s.VERTEX_SHADER,_),P=wc(s,s.FRAGMENT_SHADER,R);s.attachShader(m,E),s.attachShader(m,P),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(w){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(P)||"",k=I.trim(),G=N.trim(),j=O.trim();let C=!0,F=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,P);else{const H=Rc(s,E,"vertex"),Z=Rc(s,P,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+H+`
`+Z)}else k!==""?ke("WebGLProgram: Program Info Log:",k):(G===""||j==="")&&(F=!1);F&&(w.diagnostics={runnable:C,programLog:k,vertexShader:{log:G,prefix:y},fragmentShader:{log:j,prefix:x}})}s.deleteShader(E),s.deleteShader(P),g=new Dr(s,m),S=$g(s,m)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,Vg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=P,this}let h0=0;class f0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new d0(e),t.set(e,i)),i}}class d0{constructor(e){this.id=h0++,this.code=e,this.usedTimes=0}}function p0(n){return n===ri||n===Fr||n===Or}function m0(n,e,t,i,s,r){const a=new el,o=new f0,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,b,w,I,N){const O=w.fog,k=I.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,C=e.get(g.envMap||G,j),F=h[g.type];let H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));const Z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,re=Z!==void 0?Z.length:0;let le=0;k.morphAttributes.position!==void 0&&(le=1),k.morphAttributes.normal!==void 0&&(le=2),k.morphAttributes.color!==void 0&&(le=3);let ue,$,de,pe;if(F){const Se=An[F];ue=Se.vertexShader,$=Se.fragmentShader}else{ue=g.vertexShader,$=g.fragmentShader;const Se=o.getVertexShaderStage(g),qe=o.getFragmentShaderStage(g);o.update(g,Se,qe),de=Se.id,pe=qe.id}const Me=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),Ee=I.isInstancedMesh===!0,Fe=I.isBatchedMesh===!0,ce=!!g.map,Ce=!!g.matcap,Pe=!!C,Ne=Pe&&C.isPMREMTexture===!0,me=!!g.aoMap,Ve=!!g.lightMap,ft=!!g.bumpMap&&g.wireframe===!1,we=!!g.normalMap,Et=!!g.displacementMap,_t=!!g.emissiveMap,xt=!!g.metalnessMap,We=!!g.roughnessMap,Nt=g.anisotropy>0,Y=g.clearcoat>0,kt=g.diffuseRoughness>0,et=g.dispersion>0,Je=g.retroreflectivity>0,ge=g.iridescence>0,pt=g.sheen>0,Ue=g.transmission>0,Ie=Nt&&!!g.anisotropyMap,D=Y&&!!g.clearcoatMap,f=Y&&!!g.clearcoatNormalMap,A=Y&&!!g.clearcoatRoughnessMap,B=kt&&!!g.diffuseRoughnessMap,V=ge&&!!g.iridescenceMap,U=ge&&!!g.iridescenceThicknessMap,q=pt&&!!g.sheenColorMap,z=pt&&!!g.sheenRoughnessMap,X=!!g.specularMap,ie=!!g.specularColorMap,oe=!!g.specularIntensityMap,L=Ue&&!!g.transmissionMap,J=Ue&&!!g.thicknessMap,te=!!g.gradientMap,ae=!!g.alphaMap,fe=g.alphaTest>0,xe=!!g.alphaHash,Oe=!!g.extensions;let he=kn;g.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(he=n.toneMapping);const Xe=Ne?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,De={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:ue,fragmentShader:$,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Fe,batchingColor:Fe&&I._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&I.instanceColor!==null,instancingMorph:Ee&&I.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ce,matcap:Ce,envMap:Pe,envMapMode:Pe&&C.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?Xe.length-1:null,envMapSize:Ne?Xe[0].width:null,aoMap:me,lightMap:Ve,bumpMap:ft,normalMap:we,displacementMap:Et,emissiveMap:_t,normalMapObjectSpace:we&&g.normalMapType===Dh,normalMapTangentSpace:we&&g.normalMapType===bo,packedNormalMap:we&&g.normalMapType===bo&&p0(g.normalMap.format),metalnessMap:xt,roughnessMap:We,anisotropy:Nt,anisotropyMap:Ie,clearcoat:Y,clearcoatMap:D,clearcoatNormalMap:f,clearcoatRoughnessMap:A,diffuseRoughness:kt,diffuseRoughnessMap:B,dispersion:et,retroreflection:Je,iridescence:ge,iridescenceMap:V,iridescenceThicknessMap:U,sheen:pt,sheenColorMap:q,sheenRoughnessMap:z,specularMap:X,specularColorMap:ie,specularIntensityMap:oe,transmission:Ue,transmissionMap:L,thicknessMap:J,gradientMap:te,opaque:g.transparent===!1&&g.blending===Ms&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:fe,alphaHash:xe,combine:g.combine,mapUv:ce&&v(g.map.channel),aoMapUv:me&&v(g.aoMap.channel),lightMapUv:Ve&&v(g.lightMap.channel),bumpMapUv:ft&&v(g.bumpMap.channel),normalMapUv:we&&v(g.normalMap.channel),displacementMapUv:Et&&v(g.displacementMap.channel),emissiveMapUv:_t&&v(g.emissiveMap.channel),metalnessMapUv:xt&&v(g.metalnessMap.channel),roughnessMapUv:We&&v(g.roughnessMap.channel),anisotropyMapUv:Ie&&v(g.anisotropyMap.channel),clearcoatMapUv:D&&v(g.clearcoatMap.channel),clearcoatNormalMapUv:f&&v(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&v(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&v(g.diffuseRoughnessMap.channel),iridescenceMapUv:V&&v(g.iridescenceMap.channel),iridescenceThicknessMapUv:U&&v(g.iridescenceThicknessMap.channel),sheenColorMapUv:q&&v(g.sheenColorMap.channel),sheenRoughnessMapUv:z&&v(g.sheenRoughnessMap.channel),specularMapUv:X&&v(g.specularMap.channel),specularColorMapUv:ie&&v(g.specularColorMap.channel),specularIntensityMapUv:oe&&v(g.specularIntensityMap.channel),transmissionMapUv:L&&v(g.transmissionMap.channel),thicknessMapUv:J&&v(g.thicknessMap.channel),alphaMapUv:ae&&v(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(we||Nt),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(ce||ae),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&we===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:ce&&g.map.isVideoTexture===!0&&$e.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:_t&&g.emissiveMap.isVideoTexture===!0&&$e.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Bt,flipSided:g.side===jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Oe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&g.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function y(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const b in g.defines)S.push(b),S.push(g.defines[b]);return g.isRawShaderMaterial===!1&&(x(S,g),p(S,g)),S.push(g.customProgramCacheKey),S.join()}function x(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){const S=h[g.type];let b;if(S){const w=An[S];b=ii.clone(w.uniforms)}else b=g.uniforms;return b}function R(g,S){let b=u.get(S);return b!==void 0?++b.usedTimes:(b=new u0(n,S,g,s),c.push(b),u.set(S,b)),b}function E(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function P(g){o.remove(g)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:R,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:M}}function g0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function x0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Nc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let v=0;return h.isInstancedMesh&&(v+=2),h.isSkinnedMesh&&(v+=1),v}function o(h,v,m,y,x,p){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:v,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:x,group:p},n[e]=_):(_.id=h.id,_.object=h,_.geometry=v,_.material=m,_.materialVariant=a(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=x,_.group=p),e++,_}function l(h,v,m,y,x,p,_){_.reversedDepth===!0&&(x=-x);const R=o(h,v,m,y,x,p);m.transmission>0?i.push(R):m.transparent===!0?s.push(R):t.push(R)}function c(h,v,m,y,x,p){const _=o(h,v,m,y,x,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,v){t.length>1&&t.sort(h||x0),i.length>1&&i.sort(v||Nc),s.length>1&&s.sort(v||Nc)}function d(){for(let h=e,v=n.length;h<v;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function v0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Uc,n.set(i,[a])):s>=r.length?(a=new Uc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new He};break;case"SpotLight":t={position:new K,direction:new K,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function M0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let S0=0;function y0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function b0(n){const e=new _0,t=M0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new nt,a=new nt;function o(c){let u=0,d=0,h=0,v=0,m=0,y=0,x=0,p=0,_=0,R=0,E=0,P=0,M=0,g=0,S=0,b=0;c.sort(y0);for(let I=0,N=c.length;I<N;I++){const O=c[I],k=O.color,G=O.intensity,j=O.distance;let C=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ri?C=O.shadow.map.texture:C=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=k.r*G,d+=k.g*G,h+=k.b*G;else if(O.isSunLight){const F=e.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const H=O.shadow,Z=t.get(O);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=C;const re=H.getViewportCount();for(let le=0;le<re;le++)i.sunShadowMatrix[y+le]=H.getMatrix(le),i.sunShadowCascade[y+le]=H._cascadeData[le];y+=re,m++}i.sun[v]=F,v++}else if(O.isDirectionalLight){const F=e.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const H=O.shadow,Z=t.get(O);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.directionalShadow[x]=Z,i.directionalShadowMap[x]=C,i.directionalShadowMatrix[x]=O.shadow.matrix,P++}i.directional[x]=F,x++}else if(O.isSpotLight){const F=e.get(O);F.position.setFromMatrixPosition(O.matrixWorld),F.color.copy(k).multiplyScalar(G),F.distance=j,F.coneCos=Math.cos(O.angle),F.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),F.decay=O.decay,i.spot[_]=F;const H=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,H.updateMatrices(O),O.castShadow&&b++),i.spotLightMatrix[_]=H.matrix,O.castShadow){const Z=t.get(O);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=C,g++}_++}else if(O.isRectAreaLight){const F=e.get(O);F.color.copy(k).multiplyScalar(G),F.halfWidth.set(O.width*.5,0,0),F.halfHeight.set(0,O.height*.5,0),i.rectArea[R]=F,R++}else if(O.isPointLight){const F=e.get(O);if(F.color.copy(O.color).multiplyScalar(O.intensity),F.distance=O.distance,F.decay=O.decay,O.castShadow){const H=O.shadow,Z=t.get(O);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=C,i.pointShadowMatrix[p]=O.shadow.matrix,M++}i.point[p]=F,p++}else if(O.isHemisphereLight){const F=e.get(O);F.skyColor.copy(O.color).multiplyScalar(G),F.groundColor.copy(O.groundColor).multiplyScalar(G),i.hemi[E]=F,E++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const w=i.hash;(w.sunLength!==v||w.directionalLength!==x||w.pointLength!==p||w.spotLength!==_||w.rectAreaLength!==R||w.hemiLength!==E||w.numSunShadows!==m||w.numDirectionalShadows!==P||w.numPointShadows!==M||w.numSpotShadows!==g||w.numSpotMaps!==S)&&(i.sun.length=v,i.directional.length=x,i.spot.length=_,i.rectArea.length=R,i.point.length=p,i.hemi.length=E,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-b,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=b,w.sunLength=v,w.directionalLength=x,w.pointLength=p,w.spotLength=_,w.rectAreaLength=R,w.hemiLength=E,w.numSunShadows=m,w.numDirectionalShadows=P,w.numPointShadows=M,w.numSpotShadows=g,w.numSpotMaps=S,i.version=S0++)}function l(c,u){let d=0,h=0,v=0,m=0,y=0,x=0;const p=u.matrixWorldInverse;for(let _=0,R=c.length;_<R;_++){const E=c[_];if(E.isSunLight){const P=i.sun[d];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(p),d++}else if(E.isDirectionalLight){const P=i.directional[h];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),h++}else if(E.isSpotLight){const P=i.spot[m];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const P=i.rectArea[y];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){const P=i.point[v];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),v++}else if(E.isHemisphereLight){const P=i.hemi[x];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function Ic(n){const e=new b0(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function E0(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ic(n),e.set(s,[o])):r>=a.length?(o=new Ic(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w0=`uniform sampler2D shadow_pass;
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
}`,A0=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],R0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Fc=new nt,ds=new K,wa=new K;function C0(n,e,t){let i=new Rs;const s=new Te,r=new Te,a=new ct,o=new Nf,l=new Uf,c={},u=t.maxTextureSize,d={[yi]:jt,[jt]:yi,[Bt]:Bt},h=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:T0,fragmentShader:w0}),v=h.clone();v.defines.HORIZONTAL_PASS=1;const m=new St;m.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new gt(m,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let p=this.type;this.render=function(M,g,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===ch&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);const b=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Si),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=p!==this.type;O&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=M.length;k<G;k++){const j=M[k],C=j.shadow;if(C===void 0){ke("WebGLShadowMap:",j,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const F=C.getFrameExtents();s.multiply(F),r.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,C.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,C.mapSize.y=r.y));const H=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=H,C.map===null||O===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===gs){if(j.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Ft(s.x,s.y,{format:ri,type:zt,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),C.map.texture.name=j.name+".shadowMap",C.map.depthTexture=new Ti(s.x,s.y,Zt),C.map.depthTexture.name=j.name+".shadowMapDepth",C.map.depthTexture.format=Vn,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=vt,C.map.depthTexture.magFilter=vt}else j.isPointLight?(C.map=new hl(s.x),C.map.depthTexture=new Tu(s.x,Cn)):(C.map=new Ft(s.x,s.y),C.map.depthTexture=new Ti(s.x,s.y,Cn)),C.map.depthTexture.name=j.name+".shadowMap",C.map.depthTexture.format=Vn,this.type===_s?(C.map.depthTexture.compareFunction=H?du:fu,C.map.depthTexture.minFilter=Xt,C.map.depthTexture.magFilter=Xt):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=vt,C.map.depthTexture.magFilter=vt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);const Z=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();j.isPointLight!==!0&&C.updateMatrices(j,S);const re=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:S.layers;for(let le=0;le<Z;le++){const ue=C.getCamera(le);if(j.isPointLight){const $=C.camera,de=C.matrix,pe=j.distance||$.far;pe!==$.far&&($.far=pe,$.updateProjectionMatrix()),ds.setFromMatrixPosition(j.matrixWorld),$.position.copy(ds),wa.copy($.position),wa.add(A0[le]),$.up.copy(R0[le]),$.lookAt(wa),$.updateMatrixWorld(),de.makeTranslation(-ds.x,-ds.y,-ds.z),Fc.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Fc,$.coordinateSystem,$.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,le),n.clear();else{le===0&&(n.setRenderTarget(C.map),n.clear());const $=C.getViewport(le);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}i=C.getFrustum(le),E(g,S,ue,j,re,this.type)}C.isPointLightShadow!==!0&&this.type===gs&&_(C,S),C.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(b,w,I)};function _(M,g){const S=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,v.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,v.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ft(s.x,s.y,{format:ri,type:zt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,S,h,y,null),v.uniforms.shadow_pass.value=M.mapPass.texture,v.uniforms.resolution.value.set(M.map.width,M.map.height),v.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,S,v,y,null)}function R(M,g,S,b){let w=null;const I=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const N=w.uuid,O=g.uuid;let k=c[N];k===void 0&&(k={},c[N]=k);let G=k[O];G===void 0&&(G=w.clone(),k[O]=G,g.addEventListener("dispose",P)),w=G}if(w.visible=g.visible,w.wireframe=g.wireframe,b===gs?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:d[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=n.properties.get(w);N.light=S}return w}function E(M,g,S,b,w,I){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===gs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const k=e.update(M),G=M.material;if(Array.isArray(G)){const j=k.groups;for(let C=0,F=j.length;C<F;C++){const H=j[C],Z=G[H.materialIndex];if(Z&&Z.visible){const re=R(M,Z,b,I);M.onBeforeShadow(n,M,g,S,k,re,H),n.renderBufferDirect(S,null,k,re,M,H),M.onAfterShadow(n,M,g,S,k,re,H)}}}else if(G.visible){const j=R(M,G,b,I);M.onBeforeShadow(n,M,g,S,k,j,null),n.renderBufferDirect(S,null,k,j,M,null),M.onAfterShadow(n,M,g,S,k,j,null)}}const O=M.children;for(let k=0,G=O.length;k<G;k++)E(O[k],g,S,b,w,I)}function P(M){M.target.removeEventListener("dispose",P);for(const S in c){const b=c[S],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function P0(n,e){function t(){let L=!1;const J=new ct;let te=null;const ae=new ct(0,0,0,0);return{setMask:function(fe){te!==fe&&!L&&(n.colorMask(fe,fe,fe,fe),te=fe)},setLocked:function(fe){L=fe},setClear:function(fe,xe,Oe,he,Xe){Xe===!0&&(fe*=he,xe*=he,Oe*=he),J.set(fe,xe,Oe,he),ae.equals(J)===!1&&(n.clearColor(fe,xe,Oe,he),ae.copy(J))},reset:function(){L=!1,te=null,ae.set(-1,0,0,0)}}}function i(){let L=!1,J=!1,te=null,ae=null,fe=null;return{setReversed:function(xe){if(J!==xe){const Oe=e.get("EXT_clip_control");xe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),J=xe;const he=fe;fe=null,this.setClear(he)}},getReversed:function(){return J},setTest:function(xe){xe?se(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(xe){te!==xe&&!L&&(n.depthMask(xe),te=xe)},setFunc:function(xe){if(J&&(xe=Vh[xe]),ae!==xe){switch(xe){case Oa:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case za:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Ha:n.depthFunc(n.GEQUAL);break;case Ga:n.depthFunc(n.GREATER);break;case Va:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=xe}},setLocked:function(xe){L=xe},setClear:function(xe){fe!==xe&&(fe=xe,J&&(xe=1-xe),n.clearDepth(xe))},reset:function(){L=!1,te=null,ae=null,fe=null,J=!1}}}function s(){let L=!1,J=null,te=null,ae=null,fe=null,xe=null,Oe=null,he=null,Xe=null;return{setTest:function(De){L||(De?se(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(De){J!==De&&!L&&(n.stencilMask(De),J=De)},setFunc:function(De,Se,qe){(te!==De||ae!==Se||fe!==qe)&&(n.stencilFunc(De,Se,qe),te=De,ae=Se,fe=qe)},setOp:function(De,Se,qe){(xe!==De||Oe!==Se||he!==qe)&&(n.stencilOp(De,Se,qe),xe=De,Oe=Se,he=qe)},setLocked:function(De){L=De},setClear:function(De){Xe!==De&&(n.clearStencil(De),Xe=De)},reset:function(){L=!1,J=null,te=null,ae=null,fe=null,xe=null,Oe=null,he=null,Xe=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},v=new WeakMap,m=[],y=null,x=!1,p=null,_=null,R=null,E=null,P=null,M=null,g=null,S=new He(0,0,0),b=0,w=!1,I=null,N=null,O=null,k=null,G=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,F=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(H)[1]),C=F>=1):H.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),C=F>=2);let Z=null,re={};const le=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),$=new ct().fromArray(le),de=new ct().fromArray(ue);function pe(L,J,te,ae){const fe=new Uint8Array(4),xe=n.createTexture();n.bindTexture(L,xe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<te;Oe++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(J+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return xe}const Me={};Me[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(bs),we(!1),Et(Ll),se(n.CULL_FACE),Ve(Si);function se(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ee(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Fe(L,J){return L===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===J&&h[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),h[n.DRAW_FRAMEBUFFER]=J,h[n.READ_FRAMEBUFFER]=J,!0):h[L]===J?!1:(n.bindFramebuffer(L,J),h[L]=J,!0)}function ce(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),h[L]||null}function Ce(L,J){let te=m,ae=!1;if(L){te=v.get(J),te===void 0&&(te=[],v.set(J,te));const fe=L.textures;if(te.length!==fe.length||te[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Oe=fe.length;xe<Oe;xe++)te[xe]=n.COLOR_ATTACHMENT0+xe;te.length=fe.length,ae=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ae=!0);ae&&n.drawBuffers(te)}function Pe(L){return y!==L?(n.useProgram(L),y=L,!0):!1}const Ne={[Xi]:n.FUNC_ADD,[hh]:n.FUNC_SUBTRACT,[fh]:n.FUNC_REVERSE_SUBTRACT};Ne[dh]=n.MIN,Ne[ph]=n.MAX;const me={[mh]:n.ZERO,[gh]:n.ONE,[xh]:n.SRC_COLOR,[nu]:n.SRC_ALPHA,[bh]:n.SRC_ALPHA_SATURATE,[Sh]:n.DST_COLOR,[_h]:n.DST_ALPHA,[vh]:n.ONE_MINUS_SRC_COLOR,[iu]:n.ONE_MINUS_SRC_ALPHA,[yh]:n.ONE_MINUS_DST_COLOR,[Mh]:n.ONE_MINUS_DST_ALPHA,[Eh]:n.CONSTANT_COLOR,[Th]:n.ONE_MINUS_CONSTANT_COLOR,[wh]:n.CONSTANT_ALPHA,[Ah]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(L,J,te,ae,fe,xe,Oe,he,Xe,De){if(L===Si){x===!0&&(Ee(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),L!==uh){if(L!==p||De!==w){if((_!==Xi||P!==Xi)&&(n.blendEquation(n.FUNC_ADD),_=Xi,P=Xi),De)switch(L){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fa:n.blendFunc(n.ONE,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",L);break}else switch(L){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dl:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",L);break}R=null,E=null,M=null,g=null,S.set(0,0,0),b=0,p=L,w=De}return}fe=fe||J,xe=xe||te,Oe=Oe||ae,(J!==_||fe!==P)&&(n.blendEquationSeparate(Ne[J],Ne[fe]),_=J,P=fe),(te!==R||ae!==E||xe!==M||Oe!==g)&&(n.blendFuncSeparate(me[te],me[ae],me[xe],me[Oe]),R=te,E=ae,M=xe,g=Oe),(he.equals(S)===!1||Xe!==b)&&(n.blendColor(he.r,he.g,he.b,Xe),S.copy(he),b=Xe),p=L,w=!1}function ft(L,J){L.side===Bt?Ee(n.CULL_FACE):se(n.CULL_FACE);let te=L.side===jt;J&&(te=!te),we(te),L.blending===Ms&&L.transparent===!1?Ve(Si):Ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const ae=L.stencilWrite;o.setTest(ae),ae&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),xt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(L){I!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),I=L)}function Et(L){L!==oh?(se(n.CULL_FACE),L!==N&&(L===Ll?n.cullFace(n.BACK):L===lh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),N=L}function _t(L){L!==O&&(C&&n.lineWidth(L),O=L)}function xt(L,J,te){L?(se(n.POLYGON_OFFSET_FILL),(k!==J||G!==te)&&(k=J,G=te,a.getReversed()&&(J=-J,te=-te),n.polygonOffset(J,te))):Ee(n.POLYGON_OFFSET_FILL)}function We(L){L?se(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function Nt(L){L===void 0&&(L=n.TEXTURE0+j-1),Z!==L&&(n.activeTexture(L),Z=L)}function Y(L,J,te){te===void 0&&(Z===null?te=n.TEXTURE0+j-1:te=Z);let ae=re[te];ae===void 0&&(ae={type:void 0,texture:void 0},re[te]=ae),(ae.type!==L||ae.texture!==J)&&(Z!==te&&(n.activeTexture(te),Z=te),n.bindTexture(L,J||Me[L]),ae.type=L,ae.texture=J)}function kt(){const L=re[Z];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function ge(){try{n.texSubImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function pt(){try{n.texSubImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function D(){try{n.texStorage2D(...arguments)}catch(L){it("WebGLState:",L)}}function f(){try{n.texStorage3D(...arguments)}catch(L){it("WebGLState:",L)}}function A(){try{n.texImage2D(...arguments)}catch(L){it("WebGLState:",L)}}function B(){try{n.texImage3D(...arguments)}catch(L){it("WebGLState:",L)}}function V(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function U(L,J){d[L]!==J&&(n.pixelStorei(L,J),d[L]=J)}function q(L){$.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function z(L){de.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),de.copy(L))}function X(L,J){let te=c.get(J);te===void 0&&(te=new WeakMap,c.set(J,te));let ae=te.get(L);ae===void 0&&(ae=n.getUniformBlockIndex(J,L.name),n.uniformBlockBinding(J,ae,ae),te.set(L,ae))}function ie(L,J,te){const fe=c.get(J).get(L);l[fe]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,te),l[fe]=te)}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,re={},h={},l={},v=new WeakMap,m=[],y=null,x=!1,p=null,_=null,R=null,E=null,P=null,M=null,g=null,S=new He(0,0,0),b=0,w=!1,I=null,N=null,O=null,k=null,G=null,$.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Ee,bindFramebuffer:Fe,getBoundFramebuffer:ce,drawBuffers:Ce,useProgram:Pe,setBlending:Ve,setMaterial:ft,setFlipSided:we,setCullFace:Et,setLineWidth:_t,setPolygonOffset:xt,setScissorTest:We,activeTexture:Nt,bindTexture:Y,unbindTexture:kt,compressedTexImage2D:et,compressedTexImage3D:Je,texImage2D:A,texImage3D:B,pixelStorei:U,getParameter:V,updateUBOMapping:X,uniformBlockBinding:ie,texStorage2D:D,texStorage3D:f,texSubImage2D:ge,texSubImage3D:pt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ie,scissor:q,viewport:z,reset:oe}}function L0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,d=new Set;let h;const v=new WeakMap,m=new Set,y=new FinalizationRegistry(D=>m.delete(D));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,f){return x?new OffscreenCanvas(D,f):kr("canvas")}function _(D,f,A){let B=1;const V=Ie(D);if((V.width>A||V.height>A)&&(B=A/Math.max(V.width,V.height)),B<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const U=Math.floor(B*V.width),q=Math.floor(B*V.height);h===void 0&&(h=p(U,q));const z=f?p(U,q):h;return z.width=U,z.height=q,z.getContext("2d").drawImage(D,0,0,U,q),ke("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+U+"x"+q+")."),z}else return"data"in D&&ke("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),D;return D}function R(D){return D.type===Zt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function E(D){n.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,f,A,B,V,U=!1){if(D!==null){if(n[D]!==void 0)return n[D];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let q;B&&(q=e.get("EXT_texture_norm16"),q||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=f;if(f===n.RED&&(A===n.FLOAT&&(z=n.R32F),A===n.HALF_FLOAT&&(z=n.R16F),A===n.UNSIGNED_BYTE&&(z=n.R8),A===n.UNSIGNED_SHORT&&q&&(z=q.R16_EXT),A===n.SHORT&&q&&(z=q.R16_SNORM_EXT)),f===n.RED_INTEGER&&(A===n.UNSIGNED_BYTE&&(z=n.R8UI),A===n.UNSIGNED_SHORT&&(z=n.R16UI),A===n.UNSIGNED_INT&&(z=n.R32UI),A===n.BYTE&&(z=n.R8I),A===n.SHORT&&(z=n.R16I),A===n.INT&&(z=n.R32I)),f===n.RG&&(A===n.FLOAT&&(z=n.RG32F),A===n.HALF_FLOAT&&(z=n.RG16F),A===n.UNSIGNED_BYTE&&(z=n.RG8),A===n.UNSIGNED_SHORT&&q&&(z=q.RG16_EXT),A===n.SHORT&&q&&(z=q.RG16_SNORM_EXT)),f===n.RG_INTEGER&&(A===n.UNSIGNED_BYTE&&(z=n.RG8UI),A===n.UNSIGNED_SHORT&&(z=n.RG16UI),A===n.UNSIGNED_INT&&(z=n.RG32UI),A===n.BYTE&&(z=n.RG8I),A===n.SHORT&&(z=n.RG16I),A===n.INT&&(z=n.RG32I)),f===n.RGB_INTEGER&&(A===n.UNSIGNED_BYTE&&(z=n.RGB8UI),A===n.UNSIGNED_SHORT&&(z=n.RGB16UI),A===n.UNSIGNED_INT&&(z=n.RGB32UI),A===n.BYTE&&(z=n.RGB8I),A===n.SHORT&&(z=n.RGB16I),A===n.INT&&(z=n.RGB32I)),f===n.RGBA_INTEGER&&(A===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),A===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),A===n.UNSIGNED_INT&&(z=n.RGBA32UI),A===n.BYTE&&(z=n.RGBA8I),A===n.SHORT&&(z=n.RGBA16I),A===n.INT&&(z=n.RGBA32I)),f===n.RGB&&(A===n.UNSIGNED_SHORT&&q&&(z=q.RGB16_EXT),A===n.SHORT&&q&&(z=q.RGB16_SNORM_EXT),A===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),A===n.UNSIGNED_INT_10F_11F_11F_REV&&(z=n.R11F_G11F_B10F)),f===n.RGBA){const X=U?zr:$e.getTransfer(V);A===n.FLOAT&&(z=n.RGBA32F),A===n.HALF_FLOAT&&(z=n.RGBA16F),A===n.UNSIGNED_BYTE&&(z=X===ot?n.SRGB8_ALPHA8:n.RGBA8),A===n.UNSIGNED_SHORT&&q&&(z=q.RGBA16_EXT),A===n.SHORT&&q&&(z=q.RGBA16_SNORM_EXT),A===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),A===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function g(D,f){let A;return D?f===null||f===Cn||f===Ji?A=n.DEPTH24_STENCIL8:f===Zt?A=n.DEPTH32F_STENCIL8:f===Es&&(A=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===Cn||f===Ji?A=n.DEPTH_COMPONENT24:f===Zt?A=n.DEPTH_COMPONENT32F:f===Es&&(A=n.DEPTH_COMPONENT16),A}function S(D,f){return R(D)===!0||D.isFramebufferTexture&&D.minFilter!==vt&&D.minFilter!==Xt?Math.log2(Math.max(f.width,f.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?f.mipmaps.length:1}function b(D){const f=new WeakRef(D);i.get(D).__ref=f,m.add(f),y.register(D,f,f)}function w(D){const f=i.get(D).__ref;f!==void 0&&(m.delete(f),y.unregister(f))}function I(D){O(D.target)}function N(D){k(D.target)}function O(D){D.removeEventListener("dispose",I),w(D),j(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function k(D){D.removeEventListener("dispose",N),w(D),F(D)}function G(){for(const D of m){const f=D.deref();f!==void 0&&(f.isRenderTarget===!0?k(f):O(f))}m.clear(),d.clear()}function j(D){const f=i.get(D);if(f.__webglInit===void 0)return;const A=D.source,B=v.get(A);if(B){const V=B[f.__cacheKey];V.usedTimes--,V.usedTimes===0&&C(D),Object.keys(B).length===0&&v.delete(A)}i.remove(D)}function C(D){const f=i.get(D);n.deleteTexture(f.__webglTexture);const A=D.source,B=v.get(A);delete B[f.__cacheKey],a.memory.textures--}function F(D){const f=i.get(D);f.__depthDisposeCallback&&f.__depthDisposeCallback();const A=D.depthTexture;if(A&&A.renderTarget===D&&O(A),D.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(f.__webglFramebuffer[V]))for(let U=0;U<f.__webglFramebuffer[V].length;U++)n.deleteFramebuffer(f.__webglFramebuffer[V][U]);else n.deleteFramebuffer(f.__webglFramebuffer[V]);f.__webglDepthbuffer&&n.deleteRenderbuffer(f.__webglDepthbuffer[V])}else{if(Array.isArray(f.__webglFramebuffer))for(let V=0;V<f.__webglFramebuffer.length;V++)n.deleteFramebuffer(f.__webglFramebuffer[V]);else n.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&n.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&n.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let V=0;V<f.__webglColorRenderbuffer.length;V++)f.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(f.__webglColorRenderbuffer[V]);f.__webglDepthRenderbuffer&&n.deleteRenderbuffer(f.__webglDepthRenderbuffer)}const B=D.textures;for(let V=0,U=B.length;V<U;V++){const q=i.get(B[V]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(B[V])}i.remove(D)}let H=0;function Z(){H=0}function re(){return H}function le(D){H=D}function ue(){const D=H;return D>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,D}function $(D){const f=[];return f.push(D.wrapS),f.push(D.wrapT),f.push(D.wrapR||0),f.push(D.magFilter),f.push(D.minFilter),f.push(D.anisotropy),f.push(D.internalFormat),f.push(D.format),f.push(D.type),f.push(D.generateMipmaps),f.push(D.mipmapsAutoUpdate),f.push(D.premultiplyAlpha),f.push(D.flipY),f.push(D.unpackAlignment),f.push(D.colorSpace),f.join()}function de(D,f){const A=i.get(D);if(D.isVideoTexture&&pt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&A.__version!==D.version){const B=D.image;if(B===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(A,D,f);return}}else D.isExternalTexture&&(A.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,A.__webglTexture,n.TEXTURE0+f)}function pe(D,f){const A=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&A.__version!==D.version){Ve(A,D,f);return}else D.isExternalTexture&&(A.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,A.__webglTexture,n.TEXTURE0+f)}function Me(D,f){const A=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&A.__version!==D.version){Ve(A,D,f);return}t.bindTexture(n.TEXTURE_3D,A.__webglTexture,n.TEXTURE0+f)}function se(D,f){const A=i.get(D);if(D.version>0&&A.__version!==D.version){ft(A,D,f);return}t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+f)}const Ee={[Wa]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},Fe={[vt]:n.NEAREST,[ea]:n.NEAREST_MIPMAP_NEAREST,[Ul]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[Ph]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},ce={[Uh]:n.NEVER,[pu]:n.ALWAYS,[Ih]:n.LESS,[fu]:n.LEQUAL,[Fh]:n.EQUAL,[du]:n.GEQUAL,[Oh]:n.GREATER,[Bh]:n.NOTEQUAL};function Ce(D,f){let A=f.magFilter,B=f.minFilter;if(f.type===Zt&&f.format!==Vn&&f.format!==Fn&&e.has("OES_texture_float_linear")===!1&&((A!==vt||B!==vt&&B!==ea)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),A=vt,B=B!==vt&&B!==Xt&&f.mipmaps.length>0?ea:vt),n.texParameteri(D,n.TEXTURE_WRAP_S,Ee[f.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ee[f.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ee[f.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Fe[A]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Fe[B]),f.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ce[f.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===vt||f.minFilter!==Ul&&f.minFilter!==Ei||f.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,s.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function Pe(D,f){let A=!1;D.__webglInit===void 0&&(D.__webglInit=!0,f.addEventListener("dispose",I),b(f));const B=f.source;let V=v.get(B);V===void 0&&(V={},v.set(B,V));const U=$(f);if(U!==D.__cacheKey){V[U]===void 0&&(V[U]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,A=!0),V[U].usedTimes++;const q=V[D.__cacheKey];q!==void 0&&(V[D.__cacheKey].usedTimes--,q.usedTimes===0&&C(f)),D.__cacheKey=U,D.__webglTexture=V[U].texture}return A}function Ne(D,f,A){return Math.floor(Math.floor(D/A)/f)}function me(D,f,A,B){const U=D.updateRanges;if(U.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,f.width,f.height,A,B,f.data);else{U.sort((oe,L)=>oe.start-L.start);let q=0;for(let oe=1;oe<U.length;oe++){const L=U[q],J=U[oe],te=L.start+L.count,ae=Ne(J.start,f.width,4),fe=Ne(L.start,f.width,4);J.start<=te+1&&ae===fe&&Ne(J.start+J.count-1,f.width,4)===ae?L.count=Math.max(L.count,J.start+J.count-L.start):(++q,U[q]=J)}U.length=q+1;const z=t.getParameter(n.UNPACK_ROW_LENGTH),X=t.getParameter(n.UNPACK_SKIP_PIXELS),ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,f.width);for(let oe=0,L=U.length;oe<L;oe++){const J=U[oe],te=Math.floor(J.start/4),ae=Math.ceil(J.count/4),fe=te%f.width,xe=Math.floor(te/f.width),Oe=ae,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(n.TEXTURE_2D,0,fe,xe,Oe,he,A,B,f.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,X),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function Ve(D,f,A){let B=n.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),f.isData3DTexture&&(B=n.TEXTURE_3D);const V=Pe(D,f),U=f.source;t.bindTexture(B,D.__webglTexture,n.TEXTURE0+A);const q=i.get(U);if(U.version!==q.__version||V===!0){if(t.activeTexture(n.TEXTURE0+A),(typeof ImageBitmap<"u"&&f.image instanceof ImageBitmap)===!1){const he=$e.getPrimaries($e.workingColorSpace),Xe=f.colorSpace===Qn?null:$e.getPrimaries(f.colorSpace),De=f.colorSpace===Qn||he===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,f.unpackAlignment);let X=_(f.image,!1,s.maxTextureSize);X=Ue(f,X);const ie=r.convert(f.format,f.colorSpace),oe=r.convert(f.type);let L=M(f.internalFormat,ie,oe,f.normalized,f.colorSpace,f.isVideoTexture);Ce(B,f);let J;const te=f.mipmaps,ae=f.isVideoTexture!==!0,fe=q.__version===void 0||V===!0,xe=U.dataReady,Oe=S(f,X);if(f.isDepthTexture)L=g(f.format===Fn,f.type),fe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,L,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,L,X.width,X.height,0,ie,oe,null));else if(f.isDataTexture)if(te.length>0){ae&&fe&&t.texStorage2D(n.TEXTURE_2D,Oe,L,te[0].width,te[0].height);for(let he=0,Xe=te.length;he<Xe;he++)J=te[he],ae?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,J.width,J.height,ie,oe,J.data):t.texImage2D(n.TEXTURE_2D,he,L,J.width,J.height,0,ie,oe,J.data);f.generateMipmaps=!1}else ae?(fe&&t.texStorage2D(n.TEXTURE_2D,Oe,L,X.width,X.height),xe&&me(f,X,ie,oe)):t.texImage2D(n.TEXTURE_2D,0,L,X.width,X.height,0,ie,oe,X.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){ae&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,L,te[0].width,te[0].height,X.depth);for(let he=0,Xe=te.length;he<Xe;he++)if(J=te[he],f.format!==_n)if(ie!==null)if(ae){if(xe)if(f.layerUpdates.size>0){const De=mc(J.width,J.height,f.format,f.type);for(const Se of f.layerUpdates){const qe=J.data.subarray(Se*De/J.data.BYTES_PER_ELEMENT,(Se+1)*De/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Se,J.width,J.height,1,ie,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,X.depth,ie,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,L,J.width,J.height,X.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,X.depth,ie,oe,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,L,J.width,J.height,X.depth,0,ie,oe,J.data);f.layerUpdates.size>0&&f.clearLayerUpdates()}else{ae&&fe&&t.texStorage2D(n.TEXTURE_2D,Oe,L,te[0].width,te[0].height);for(let he=0,Xe=te.length;he<Xe;he++)J=te[he],f.format!==_n?ie!==null?ae?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,J.width,J.height,ie,J.data):t.compressedTexImage2D(n.TEXTURE_2D,he,L,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,J.width,J.height,ie,oe,J.data):t.texImage2D(n.TEXTURE_2D,he,L,J.width,J.height,0,ie,oe,J.data)}else if(f.isDataArrayTexture)if(ae){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,L,X.width,X.height,X.depth),xe)if(f.layerUpdates.size>0){const he=mc(X.width,X.height,f.format,f.type);for(const Xe of f.layerUpdates){const De=X.data.subarray(Xe*he/X.data.BYTES_PER_ELEMENT,(Xe+1)*he/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,X.width,X.height,1,ie,oe,De)}f.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ie,oe,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,X.width,X.height,X.depth,0,ie,oe,X.data);else if(f.isData3DTexture)ae?(fe&&t.texStorage3D(n.TEXTURE_3D,Oe,L,X.width,X.height,X.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ie,oe,X.data)):t.texImage3D(n.TEXTURE_3D,0,L,X.width,X.height,X.depth,0,ie,oe,X.data);else if(f.isFramebufferTexture){if(fe)if(ae)t.texStorage2D(n.TEXTURE_2D,Oe,L,X.width,X.height);else{let he=X.width,Xe=X.height;for(let De=0;De<Oe;De++)t.texImage2D(n.TEXTURE_2D,De,L,he,Xe,0,ie,oe,null),he>>=1,Xe>>=1}}else if(f.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==he){he.appendChild(X),d.add(f),he.onpaint=qe=>{const wt=qe.changedElements;for(const hn of d)wt.includes(hn.image)&&(hn.needsUpdate=!0)},he.requestPaint();return}let Xe;try{Xe=he.getElementImageDefaultSize(X)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;he.requestPaint();return}const De=Math.ceil(Xe.width),Se=Math.ceil(Xe.height);if(De===0||Se===0)return;(fe||D.__width!==De||D.__height!==Se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,Se,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=De,D.__height=Se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,X,{width:De,height:Se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ae&&fe){const he=Ie(te[0]);t.texStorage2D(n.TEXTURE_2D,Oe,L,he.width,he.height)}for(let he=0,Xe=te.length;he<Xe;he++)J=te[he],ae?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ie,oe,J):t.texImage2D(n.TEXTURE_2D,he,L,ie,oe,J);f.generateMipmaps=!1}else if(ae){if(fe){const he=Ie(X);t.texStorage2D(n.TEXTURE_2D,Oe,L,he.width,he.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,oe,X)}else t.texImage2D(n.TEXTURE_2D,0,L,ie,oe,X);R(f)&&f.mipmapsAutoUpdate===!0&&E(B),q.__version=U.version,f.onUpdate&&f.onUpdate(f)}D.__version=f.version}function ft(D,f,A){if(f.image.length!==6)return;const B=Pe(D,f),V=f.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+A);const U=i.get(V);if(V.version!==U.__version||B===!0){t.activeTexture(n.TEXTURE0+A);const q=$e.getPrimaries($e.workingColorSpace),z=f.colorSpace===Qn?null:$e.getPrimaries(f.colorSpace),X=f.colorSpace===Qn||q===z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const ie=f.isCompressedTexture||f.image[0].isCompressedTexture,oe=f.image[0]&&f.image[0].isDataTexture,L=[];for(let Se=0;Se<6;Se++)!ie&&!oe?L[Se]=_(f.image[Se],!0,s.maxCubemapSize):L[Se]=oe?f.image[Se].image:f.image[Se],L[Se]=Ue(f,L[Se]);const J=L[0],te=r.convert(f.format,f.colorSpace),ae=r.convert(f.type);let fe=M(f.internalFormat,te,ae,f.normalized,f.colorSpace);const xe=f.isVideoTexture!==!0,Oe=U.__version===void 0||B===!0,he=V.dataReady;let Xe=S(f,J);Ce(n.TEXTURE_CUBE_MAP,f);let De;if(f.isDepthTexture){if(fe=g(f.format===Fn,f.type),Oe)if(xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,J.width,J.height,0,te,ae,null)}else if(ie){xe&&Oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,fe,J.width,J.height);for(let Se=0;Se<6;Se++){De=L[Se].mipmaps;for(let qe=0;qe<De.length;qe++){const wt=De[qe];f.format!==_n?te!==null?xe?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,qe,0,0,wt.width,wt.height,te,wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,qe,fe,wt.width,wt.height,0,wt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,qe,0,0,wt.width,wt.height,te,ae,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,qe,fe,wt.width,wt.height,0,te,ae,wt.data)}}}else{if(De=f.mipmaps,xe&&Oe){De.length>0&&Xe++;const Se=Ie(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,fe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(oe){xe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,L[Se].width,L[Se].height,te,ae,L[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,L[Se].width,L[Se].height,0,te,ae,L[Se].data);for(let qe=0;qe<De.length;qe++){const hn=De[qe].image[Se].image;xe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,qe+1,0,0,hn.width,hn.height,te,ae,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,qe+1,fe,hn.width,hn.height,0,te,ae,hn.data)}}else{xe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,te,ae,L[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,te,ae,L[Se]);for(let qe=0;qe<De.length;qe++){const wt=De[qe];xe?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,qe+1,0,0,te,ae,wt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,qe+1,fe,te,ae,wt.image[Se])}}}R(f)&&f.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),U.__version=V.version,f.onUpdate&&f.onUpdate(f)}D.__version=f.version}function we(D,f,A,B,V,U){const q=r.convert(A.format,A.colorSpace),z=r.convert(A.type),X=M(A.internalFormat,q,z,A.normalized,A.colorSpace),ie=i.get(f),oe=i.get(A);if(oe.__renderTarget=f,!ie.__hasExternalTextures){const L=Math.max(1,f.width>>U),J=Math.max(1,f.height>>U);V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?t.texImage3D(V,U,X,L,J,f.depth,0,q,z,null):t.texImage2D(V,U,X,L,J,0,q,z,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),ge(f)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,V,oe.__webglTexture,0,Je(f)):(V===n.TEXTURE_2D||V>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,V,oe.__webglTexture,U),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(D,f,A){if(n.bindRenderbuffer(n.RENDERBUFFER,D),f.depthBuffer){const B=f.depthTexture,V=B&&B.isDepthTexture?B.type:null,U=g(f.stencilBuffer,V),q=f.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(f)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(f),U,f.width,f.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(f),U,f.width,f.height):n.renderbufferStorage(n.RENDERBUFFER,U,f.width,f.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,D)}else{const B=f.textures;for(let V=0;V<B.length;V++){const U=B[V],q=r.convert(U.format,U.colorSpace),z=r.convert(U.type),X=M(U.internalFormat,q,z,U.normalized,U.colorSpace);ge(f)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(f),X,f.width,f.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(f),X,f.width,f.height):n.renderbufferStorage(n.RENDERBUFFER,X,f.width,f.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(D,f,A){const B=f.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const V=i.get(f.depthTexture);V.__renderTarget=f;const U=B?f.depthTexture.image[0]:f.depthTexture.image;(!V.__webglTexture||U.width!==f.width||U.height!==f.height)&&(U.width=f.width,U.height=f.height,f.depthTexture.needsUpdate=!0),B?se(f.depthTexture,0):de(f.depthTexture,0);const q=V.__webglTexture,z=Je(f),X=B?n.TEXTURE_CUBE_MAP_POSITIVE_X+A:n.TEXTURE_2D,ie=f.depthTexture.format===Fn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(f.depthTexture.format===Vn)ge(f)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,X,q,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,ie,X,q,0);else if(f.depthTexture.format===Fn)ge(f)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,X,q,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,ie,X,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(D){const f=i.get(D),A=D.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==D.depthTexture){const B=D.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),B){const V=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,B.removeEventListener("dispose",V)};B.addEventListener("dispose",V),f.__depthDisposeCallback=V}f.__boundDepthTexture=B}if(D.depthTexture&&!f.__autoAllocateDepthBuffer)if(A)for(let B=0;B<6;B++)_t(f.__webglFramebuffer[B],D,B);else D.texture.mipmaps.length>0?_t(f.__webglFramebuffer[0],D,0):_t(f.__webglFramebuffer,D,0);else if(A){f.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer[B]),f.__webglDepthbuffer[B]===void 0)f.__webglDepthbuffer[B]=n.createRenderbuffer(),Et(f.__webglDepthbuffer[B],D,!1);else{const V=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=f.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,U)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=n.createRenderbuffer(),Et(f.__webglDepthbuffer,D,!1);else{const V=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=f.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,U)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(D,f,A){const B=i.get(D);f!==void 0&&we(B.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),A!==void 0&&xt(D)}function Nt(D){const f=D.texture,A=i.get(D),B=i.get(f);D.addEventListener("dispose",N),b(D);const V=D.textures,U=D.isWebGLCubeRenderTarget===!0,q=V.length>1;if(q||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=f.version,a.memory.textures++),U){A.__webglFramebuffer=[];for(let z=0;z<6;z++)if(f.mipmaps.length>0){A.__webglFramebuffer[z]=[];for(let X=0;X<f.mipmaps.length;X++)A.__webglFramebuffer[z][X]=n.createFramebuffer()}else A.__webglFramebuffer[z]=n.createFramebuffer()}else{if(f.mipmaps.length>0){A.__webglFramebuffer=[];for(let z=0;z<f.mipmaps.length;z++)A.__webglFramebuffer[z]=n.createFramebuffer()}else A.__webglFramebuffer=n.createFramebuffer();if(q)for(let z=0,X=V.length;z<X;z++){const ie=i.get(V[z]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&ge(D)===!1){A.__webglMultisampledFramebuffer=n.createFramebuffer(),A.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let z=0;z<V.length;z++){const X=V[z];A.__webglColorRenderbuffer[z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,A.__webglColorRenderbuffer[z]);const ie=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),L=M(X.internalFormat,ie,oe,X.normalized,X.colorSpace,D.isXRRenderTarget===!0),J=Je(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,L,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,A.__webglColorRenderbuffer[z])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(A.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(A.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,f);for(let z=0;z<6;z++)if(f.mipmaps.length>0)for(let X=0;X<f.mipmaps.length;X++)we(A.__webglFramebuffer[z][X],D,f,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,X);else we(A.__webglFramebuffer[z],D,f,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);R(f)?E(n.TEXTURE_CUBE_MAP):f.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}else if(q){for(let z=0,X=V.length;z<X;z++){const ie=V[z],oe=i.get(ie);let L=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(L=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,oe.__webglTexture),Ce(L,ie),we(A.__webglFramebuffer,D,ie,n.COLOR_ATTACHMENT0+z,L,0),R(ie)&&E(L)}t.unbindTexture()}else{let z=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,B.__webglTexture),Ce(z,f),f.mipmaps.length>0)for(let X=0;X<f.mipmaps.length;X++)we(A.__webglFramebuffer[X],D,f,n.COLOR_ATTACHMENT0,z,X);else we(A.__webglFramebuffer,D,f,n.COLOR_ATTACHMENT0,z,0);R(f)?E(z):f.mipmaps.length>0&&n.texParameteri(z,n.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&xt(D)}function Y(D){const f=D.textures;for(let A=0,B=f.length;A<B;A++){const V=f[A];if(R(V)&&V.mipmapsAutoUpdate===!0){const U=P(D),q=i.get(V).__webglTexture;t.bindTexture(U,q),E(U),t.unbindTexture()}}}const kt=[];function et(D){if(D.samples>0){if(ge(D)===!1){const f=D.textures,A=D.width,B=D.height;let V=n.COLOR_BUFFER_BIT;const U=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=i.get(D),z=f.length>1;if(z)for(let ie=0;ie<f.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let ie=0;ie<f.length;ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(V|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(V|=n.STENCIL_BUFFER_BIT)),z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);const oe=i.get(f[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,A,B,0,0,A,B,V,n.NEAREST),l===!0&&(kt.length=0,kt.push(n.COLOR_ATTACHMENT0+ie),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&kt.push(U),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),z)for(let ie=0;ie<f.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);const oe=i.get(f[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const f=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[f])}}}function Je(D){return Math.min(s.maxSamples,D.samples)}function ge(D){const f=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function pt(D){const f=a.render.frame;u.get(D)!==f&&(u.set(D,f),D.update())}function Ue(D,f){const A=D.colorSpace,B=D.format,V=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||A!==Br&&A!==Qn&&($e.getTransfer(A)===ot?(B!==_n||V!==ln)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",A)),f}function Ie(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=Z,this.getTextureUnits=re,this.setTextureUnits=le,this.setTexture2D=de,this.setTexture2DArray=pe,this.setTexture3D=Me,this.setTextureCube=se,this.rebindTextures=We,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ge,this.dispose=G}function D0(n,e){function t(i,s=Qn){let r;const a=$e.getTransfer(s);if(i===ln)return n.UNSIGNED_BYTE;if(i===Xo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===ou)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===Wo)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===Zt)return n.FLOAT;if(i===zt)return n.HALF_FLOAT;if(i===uu)return n.ALPHA;if(i===hu)return n.RGB;if(i===_n)return n.RGBA;if(i===Vn)return n.DEPTH_COMPONENT;if(i===Fn)return n.DEPTH_STENCIL;if(i===Yo)return n.RED;if(i===Ko)return n.RED_INTEGER;if(i===ri)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===jo)return n.RGBA_INTEGER;if(i===Ar||i===Rr||i===Cr||i===Pr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qa||i===Ya||i===Ka||i===Za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ja||i===Ja||i===Qa||i===$a||i===eo||i===Fr||i===to)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ja||i===Ja)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$a)return r.COMPRESSED_R11_EAC;if(i===eo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fr)return r.COMPRESSED_RG11_EAC;if(i===to)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===uo||i===ho||i===fo||i===po||i===mo||i===go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===no)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===so)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ho)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===go)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xo||i===vo||i===_o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xo)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mo||i===So||i===Or||i===yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U0=`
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

}`;class I0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new wu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Tt({vertexShader:N0,fragmentShader:U0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F0 extends ui{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,v=null,m=null;const y=typeof XRWebGLBinding<"u",x=new I0,p={},_=t.getContextAttributes();let R=null,E=null;const P=[],M=[],g=new Te;let S=null,b=null;const w=new vn;w.viewport=new ct;const I=new vn;I.viewport=new ct;const N=[w,I],O=new kf;let k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let de=P[$];return de===void 0&&(de=new ca,P[$]=de),de.getTargetRaySpace()},this.getControllerGrip=function($){let de=P[$];return de===void 0&&(de=new ca,P[$]=de),de.getGripSpace()},this.getHand=function($){let de=P[$];return de===void 0&&(de=new ca,P[$]=de),de.getHandSpace()};function j($){const de=M.indexOf($.inputSource);if(de===-1)return;const pe=P[de];pe!==void 0&&(pe.update($.inputSource,$.frame,c||a),pe.dispatchEvent({type:$.type,data:$.inputSource}))}function C(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",F);for(let $=0;$<P.length;$++){const de=M[$];de!==null&&(M[$]=null,P[$].disconnect(de))}k=null,G=null,x.reset();for(const $ in p)delete p[$];if(e.setRenderTarget(R),v=null,h=null,d=null,s=null,E=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),b!==null){const $=b.camera;$.fov=b.fov,$.zoom=b.zoom,$.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:v},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",C),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Me=null,se=null;_.depth&&(se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?Fn:Vn,Me=_.stencil?Ji:Cn);const Ee={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ee),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Ft(h.textureWidth,h.textureHeight,{format:_n,type:ln,depthTexture:new Ti(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),E=new Ft(v.framebufferWidth,v.framebufferHeight,{format:_n,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F($){for(let de=0;de<$.removed.length;de++){const pe=$.removed[de],Me=M.indexOf(pe);Me>=0&&(M[Me]=null,P[Me].disconnect(pe))}for(let de=0;de<$.added.length;de++){const pe=$.added[de];let Me=M.indexOf(pe);if(Me===-1){for(let Ee=0;Ee<P.length;Ee++)if(Ee>=M.length){M.push(pe),Me=Ee;break}else if(M[Ee]===null){M[Ee]=pe,Me=Ee;break}if(Me===-1)break}const se=P[Me];se&&se.connect(pe)}}function H($,de){de===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(de.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let de=$.near,pe=$.far;x.texture!==null&&(x.depthNear>0&&(de=x.depthNear),x.depthFar>0&&(pe=x.depthFar)),O.near=I.near=w.near=de,O.far=I.far=w.far=pe,(k!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,G=O.far),O.layers.mask=$.layers.mask|6,w.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;const Me=$.parent,se=O.cameras;H(O,Me);for(let Ee=0;Ee<se.length;Ee++)H(se[Ee],Me);O.projectionMatrix.copy(w.projectionMatrix),O.projectionMatrixInverse.copy(w.projectionMatrixInverse),b===null&&$.isPerspectiveCamera&&(b={camera:$,fov:$.fov,zoom:$.zoom}),Z($,O,Me)};function Z($,de,pe){pe===null?$.matrix.copy(de.matrixWorld):($.matrix.copy(pe.matrixWorld),$.matrix.invert(),$.matrix.multiply(de.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ws*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&v===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function($){return p[$]};let re=null;function le($,de){if(u=de.getViewerPose(c||a),m=de,u!==null){const pe=u.views;v!==null&&(e.setRenderTargetFramebuffer(E,v.framebuffer),e.setRenderTarget(E));let Me=!1;pe.length!==O.cameras.length&&(O.cameras.length=0,Me=!0);for(let ce=0;ce<pe.length;ce++){const Ce=pe[ce];let Pe=null;if(v!==null)Pe=v.getViewport(Ce);else{const me=d.getViewSubImage(h,Ce);Pe=me.viewport,ce===0&&(e.setRenderTargetTextures(E,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(E))}let Ne=N[ce];Ne===void 0&&(Ne=new vn,Ne.layers.enable(ce),Ne.viewport=new ct,N[ce]=Ne),Ne.matrix.fromArray(Ce.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ce.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),ce===0&&(O.matrix.copy(Ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Me===!0&&O.cameras.push(Ne)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const ce=d.getDepthInformation(pe[0]);ce&&ce.isValid&&ce.texture&&x.init(ce,s.renderState)}if(se&&se.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ce=0;ce<pe.length;ce++){const Ce=pe[ce].camera;if(Ce){let Pe=p[Ce];Pe||(Pe=new wu,p[Ce]=Pe);const Ne=d.getCameraImage(Ce);Pe.sourceTexture=Ne}}}}for(let pe=0;pe<P.length;pe++){const Me=M[pe],se=P[pe];Me!==null&&se!==void 0&&se.update(Me,de,c||a)}re&&re($,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),m=null}const ue=new Lu;ue.setAnimationLoop(le),this.setAnimationLoop=function($){re=$},this.dispose=function(){}}}const O0=new nt,Gu=new Ge;Gu.set(-1,0,0,0,1,0,0,0,1);function B0(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Au(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,R,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),h(x,p),p.isMeshPhysicalMaterial&&v(x,p,E)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),y(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,_,R):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===jt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===jt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const _=e.get(p),R=_.envMap,E=_.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Gu),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,R){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=R*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function v(x,p,_){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function y(x,p){const _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z0(n,e,t,i){let s={},r={};function a(_,R){const E=R.program;i.uniformBlockBinding(_,E,s[_.id])}function o(_,R){let E=s[_.id];E===void 0&&(m(_),E=l(_),s[_.id]=E,_.addEventListener("dispose",x));const P=R.program;i.updateUBOMapping(_,P);const M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){const R=n.createBuffer(),E=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,E,P),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(_){const R=s[_.id],E=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let M=0,g=E.length;M<g;M++){const S=E[M];if(Array.isArray(S))for(let b=0,w=S.length;b<w;b++)u(S[b],M,b,P);else u(S,M,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,R,E,P){if(h(_,R,E,P)===!0){const M=_.__offset,g=_.value;if(Array.isArray(g)){let S=0;for(let b=0;b<g.length;b++){const w=g[b],I=y(w,!0);d(w,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,R,E){typeof _=="number"||typeof _=="boolean"?R[E]=_:_.isMatrix3?(R[E]=_.elements[0],R[E+1]=_.elements[1],R[E+2]=_.elements[2],R[E+3]=0,R[E+4]=_.elements[3],R[E+5]=_.elements[4],R[E+6]=_.elements[5],R[E+7]=0,R[E+8]=_.elements[6],R[E+9]=_.elements[7],R[E+10]=_.elements[8],R[E+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-E),E):_.toArray(R,E)}function h(_,R,E,P){const M=_.value,g=R+"_"+E;if(Array.isArray(M)){P[g]===void 0&&(P[g]=[]);const S=P[g];let b=!1;for(let w=0;w<M.length;w++)v(M[w],S,w)===!0&&(b=!0);return b}return v(M,P,g)}function v(_,R,E){if(R[E]===void 0)return typeof _=="number"||typeof _=="boolean"?R[E]=_:ArrayBuffer.isView(_)?R[E]=_.slice():R[E]=_.clone(),!0;{const P=R[E];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return R[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function m(_){const R=_.uniforms;let E=0;const P=16;for(let g=0,S=R.length;g<S;g++){const b=Array.isArray(R[g])?R[g]:[R[g]];for(let w=0,I=b.length;w<I;w++){const N=b[w],O=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(R[g])||Array.isArray(N.value);let G=E;for(let C=0,F=O.length;C<F;C++){const H=O[C],Z=y(H,k),re=E%P,le=re%Z.boundary,ue=re+le;E+=le,ue!==0&&P-ue<Z.storage&&(E+=P-ue),C===0&&(G=E),E+=Z.storage}const j=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new j((E-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}const M=E%P;return M>0&&(E+=P-M),_.__size=E,_.__cache={},this}function y(_,R){const E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=16,E.storage=48):_.isMatrix4?(E.boundary=16,E.storage=64):_.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(E.boundary=16,E.storage=_.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(_){const R=_.target;R.removeEventListener("dispose",x),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}const k0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function H0(){return En===null&&(En=new Is(k0,16,16,ri,zt),En.name="DFG_LUT",En.minFilter=Xt,En.magFilter=Xt,En.wrapS=On,En.wrapT=On,En.generateMipmaps=!1,En.needsUpdate=!0),En}class G0{constructor(e={}){const{canvas:t=Hh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:v=ln}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const y=v,x=new Set([jo,Zo,Ko]),p=new Set([ln,Cn,Es,Ji,Xo,qo]),_=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,M=null;const g=[],S=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let I=!1,N=null,O=null,k=null,G=null;this._outputColorSpace=en;let j=0,C=0,F=null,H=-1,Z=null;const re=new ct,le=new ct;let ue=null;const $=new He(0);let de=0,pe=t.width,Me=t.height,se=1,Ee=null,Fe=null;const ce=new ct(0,0,pe,Me),Ce=new ct(0,0,pe,Me);let Pe=!1;const Ne=new Rs,me=new il;let Ve=!1,ft=!1;const we=new nt,Et=new K,_t=new ct,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function Nt(){return F===null?se:1}let Y=i;function kt(T,W){return t.getContext(T,W)}let et,Je,ge,pt,Ue,Ie,D,f,A,B,V,U,q,z,X,ie,oe,L,J,te,ae,fe,xe;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oo}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Se,!1),Y===null){const W="webgl2";if(Y=kt(W,T),Y===null)throw kt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(T){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),it("WebGLRenderer: "+T.message),T}function Oe(){et=new Xm(Y),et.init(),ae=new D0(Y,et),Je=new Um(Y,et,e,ae),ge=new P0(Y,et),Je.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),O=Y.createFramebuffer(),k=Y.createFramebuffer(),G=Y.createFramebuffer(),pt=new Km(Y),Ue=new g0,Ie=new L0(Y,et,ge,Ue,Je,ae,pt),D=new Wm(w),f=new qf(Y),fe=new Dm(Y,f),A=new qm(Y,f,pt,fe),B=new jm(Y,A,f,fe,pt),L=new Zm(Y,Je,Ie),X=new Im(Ue),V=new m0(w,D,et,Je,fe,X),U=new B0(w,Ue),q=new v0,z=new E0(et),oe=new Lm(w,D,ge,B,m,l),ie=new C0(w,B,Je),xe=new z0(Y,pt,Je,ge),J=new Nm(Y,et,pt),te=new Ym(Y,et,pt),pt.programs=V.programs,w.capabilities=Je,w.extensions=et,w.properties=Ue,w.renderLists=q,w.shadowMap=ie,w.state=ge,w.info=pt}y!==ln&&(b=new Qm(y,t.width,t.height,o,s,r));const he=new F0(w,Y);this.xr=he,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(T){T===void 0||T===se||(se=T,this.setSize(pe,Me,!1))},this.getSize=function(T){return T.set(pe,Me)},this.setSize=function(T,W,ne=!0){if(he.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=T,Me=W,t.width=Math.floor(T*se),t.height=Math.floor(W*se),ne===!0&&(t.style.width=T+"px",t.style.height=W+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(pe*se,Me*se).floor()},this.setDrawingBufferSize=function(T,W,ne){pe=T,Me=W,se=ne,t.width=Math.floor(T*ne),t.height=Math.floor(W*ne),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(y===ln){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(re)},this.getViewport=function(T){return T.copy(ce)},this.setViewport=function(T,W,ne,Q){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,W,ne,Q),ge.viewport(re.copy(ce).multiplyScalar(Nt()).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,W,ne,Q){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,W,ne,Q),ge.scissor(le.copy(Ce).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(T){ge.setScissorTest(Pe=T)},this.setOpaqueSort=function(T){Ee=T},this.setTransparentSort=function(T){Fe=T},this.getClearColor=function(T){return T.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,ne=!0){let Q=0;if(T){let ee=!1;if(F!==null){const ve=F.texture.format;ee=x.has(ve)}if(ee){const ve=F.texture.type,Ae=p.has(ve),_e=oe.getClearColor(),be=oe.getClearAlpha(),Be=_e.r,ze=_e.g,Qe=_e.b;Ae?(_[0]=Be,_[1]=ze,_[2]=Qe,_[3]=be,Y.clearBufferuiv(Y.COLOR,0,_)):(R[0]=Be,R[1]=ze,R[2]=Qe,R[3]=be,Y.clearBufferiv(Y.COLOR,0,R))}else Q|=Y.COLOR_BUFFER_BIT}W&&(Q|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),b!==null&&b.dispose(),oe.dispose(),q.dispose(),z.dispose(),Ie.dispose(),Ue.dispose(),D.dispose(),B.dispose(),A.dispose(),fe.dispose(),xe.dispose(),V.dispose(),he.dispose(),he.removeEventListener("sessionstart",Sl),he.removeEventListener("sessionend",yl),fi.stop()};function Xe(T){T.preventDefault(),Ol("WebGLRenderer: Context Lost."),I=!0}function De(){Ol("WebGLRenderer: Context Restored."),I=!1;const T=pt.autoReset,W=ie.enabled,ne=ie.autoUpdate,Q=ie.needsUpdate,ee=ie.type;Oe(),pt.autoReset=T,ie.enabled=W,ie.autoUpdate=ne,ie.needsUpdate=Q,ie.type=ee}function Se(T){it("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){const W=T.target;W.removeEventListener("dispose",qe),wt(W)}function wt(T){hn(T),Ue.remove(T)}function hn(T){const W=Ue.get(T).programs;W!==void 0&&(W.forEach(function(ne){V.releaseProgram(ne)}),(T.isShaderMaterial||T.isNodeMaterial)&&V.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,ne,Q,ee,ve){W===null&&(W=xt);const Ae=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,_e=sh(T,W,ne,Q,ee);ge.setMaterial(Q,Ae);let be=ne.index,Be=1;if(Q.wireframe===!0){if(be=A.getWireframeAttribute(ne),be===void 0)return;Be=2}const ze=ne.drawRange,Qe=ne.attributes.position;let Le=ze.start*Be,Ze=(ze.start+ze.count)*Be;ve!==null&&(Le=Math.max(Le,ve.start*Be),Ze=Math.min(Ze,(ve.start+ve.count)*Be)),be!==null?(Le=Math.max(Le,0),Ze=Math.min(Ze,be.count)):Qe!=null&&(Le=Math.max(Le,0),Ze=Math.min(Ze,Qe.count));const yt=Ze-Le;if(yt<0||yt===1/0)return;fe.setup(ee,Q,_e,ne,be);let dt,ut=J;if(be!==null&&(dt=f.get(be),ut=te,ut.setIndex(dt)),ee.isMesh)Q.wireframe===!0?(ge.setLineWidth(Q.wireframeLinewidth*Nt()),ut.setMode(Y.LINES)):ut.setMode(Y.TRIANGLES);else if(ee.isLine){let Ht=Q.linewidth;Ht===void 0&&(Ht=1),ge.setLineWidth(Ht*Nt()),ee.isLineSegments?ut.setMode(Y.LINES):ee.isLineLoop?ut.setMode(Y.LINE_LOOP):ut.setMode(Y.LINE_STRIP)}else ee.isPoints?ut.setMode(Y.POINTS):ee.isSprite&&ut.setMode(Y.TRIANGLES);if(ee.isBatchedMesh)if(et.get("WEBGL_multi_draw"))ut.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Ht=ee._multiDrawStarts,Re=ee._multiDrawCounts,qt=ee._multiDrawCount,rt=be?f.get(be).bytesPerElement:1,di=Ue.get(Q).currentProgram.getUniforms();for(let Gt=0;Gt<qt;Gt++)di.setValue(Y,"_gl_DrawID",Gt),ut.render(Ht[Gt]/rt,Re[Gt])}else if(ee.isInstancedMesh)ut.renderInstances(Le,yt,ee.count);else if(ne.isInstancedBufferGeometry){const Ht=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Re=Math.min(ne.instanceCount,Ht);ut.renderInstances(Le,yt,Re)}else ut.render(Le,yt)};function Ml(T,W,ne,Q){N!==null&&T.isNodeMaterial&&N.setObject(Q,T),Ve===!0&&X.setState(T,ne,!1),T.transparent===!0&&T.side===Bt&&T.forceSinglePass===!1?(T.side=jt,T.needsUpdate=!0,as(T,W,Q),T.side=yi,T.needsUpdate=!0,as(T,W,Q),T.side=Bt):as(T,W,Q)}this.compile=function(T,W,ne=null){ne===null&&(ne=T),N!==null&&N.renderStart(T,W,ne),M=z.get(ne),M.init(W),S.push(M),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),T!==ne&&T.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),ft=this.localClippingEnabled,Ve=X.init(this.clippingPlanes,ft),Ve===!0&&X.setGlobalState(this.clippingPlanes,W),N!==null&&ie.render(M.state.shadowsArray,ne,W);const Q=new Set;return T.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const ve=ee.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){const _e=ve[Ae];Ml(_e,ne,W,ee),Q.add(_e)}else Ml(ve,ne,W,ee),Q.add(ve)}),M=S.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(T,W,ne=null){const Q=this.compile(T,W,ne);return new Promise(ee=>{function ve(){if(Q.forEach(function(Ae){const be=Ue.get(Ae).currentProgram;(be===void 0||be.isReady())&&Q.delete(Ae)}),Q.size===0){ee(T);return}setTimeout(ve,10)}et.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Qr=null;function nh(T){Qr&&Qr(T)}function Sl(){fi.stop()}function yl(){fi.start()}const fi=new Lu;fi.setAnimationLoop(nh),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(T){Qr=T,he.setAnimationLoop(T),T===null?fi.stop():fi.start()},he.addEventListener("sessionstart",Sl),he.addEventListener("sessionend",yl),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,W);const ne=he.enabled===!0&&he.isPresenting===!0,Q=b!==null&&(F===null||ne)&&b.begin(w,F);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(W),W=he.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,W,F),M=z.get(T,S.length),M.init(W),M.state.textureUnits=Ie.getTextureUnits(),S.push(M),we.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?me.setFromArrayCamera(W):Ne.setFromProjectionMatrix(we,Mn,W.reversedDepth),ft=this.localClippingEnabled,Ve=X.init(this.clippingPlanes,ft),P=q.get(T,g.length),P.init(),g.push(P),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){const Ae=w.xr.getDepthSensingMesh();Ae!==null&&$r(Ae,W,-1/0,w.sortObjects)}$r(T,W,0,w.sortObjects),P.finish(),N!==null&&N.updateLights(M.state.lightsArray),w.sortObjects===!0&&P.sort(Ee,Fe),We=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,We&&oe.addToRenderList(P,T),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&X.beginShadows();const ee=M.state.shadowsArray;if(ie.render(ee,T,W),Ve===!0&&X.endShadows(),(Q&&b.hasRenderPass())===!1){const Ae=P.opaque,_e=P.transmissive;if(M.setupLights(),W.isArrayCamera){const be=W.cameras;if(_e.length>0)for(let Be=0,ze=be.length;Be<ze;Be++){const Qe=be[Be];El(Ae,_e,T,Qe)}We&&oe.render(T);for(let Be=0,ze=be.length;Be<ze;Be++){const Qe=be[Be];bl(P,T,Qe,Qe.viewport)}}else _e.length>0&&El(Ae,_e,T,W),We&&oe.render(T),bl(P,T,W)}F!==null&&C===0&&(Ie.updateMultisampleRenderTarget(F),Ie.updateRenderTargetMipmap(F)),Q&&b.end(w),T.isScene===!0&&T.onAfterRender(w,T,W),fe.resetDefaultState(),H=-1,Z=null,S.pop(),S.length>0?(M=S[S.length-1],Ie.setTextureUnits(M.state.textureUnits),Ve===!0&&X.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,N!==null&&N.renderEnd()};function $r(T,W,ne,Q){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){const Ae=W.isArrayCamera?me:Ne;if(!T.frustumCulled||T.intersectsFrustum(Ae)){Q&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(we);const _e=B.update(T),be=T.material;be.visible&&P.push(T,_e,be,ne,_t.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){const Ae=W.isArrayCamera?me:Ne;if(!T.frustumCulled||T.intersectsFrustum(Ae)){const _e=B.update(T),be=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),_t.copy(_e.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(we)),Array.isArray(be)){const Be=_e.groups;for(let ze=0,Qe=Be.length;ze<Qe;ze++){const Le=Be[ze],Ze=be[Le.materialIndex];Ze&&Ze.visible&&P.push(T,_e,Ze,ne,_t.z,Le,W)}}else be.visible&&P.push(T,_e,be,ne,_t.z,null,W)}}}const ve=T.children;for(let Ae=0,_e=ve.length;Ae<_e;Ae++)$r(ve[Ae],W,ne,Q)}function bl(T,W,ne,Q){const{opaque:ee,transmissive:ve,transparent:Ae}=T;M.setupLightsView(ne),Ve===!0&&X.setGlobalState(w.clippingPlanes,ne),Q&&ge.viewport(re.copy(Q)),ee.length>0&&Os(ee,W,ne),ve.length>0&&Os(ve,W,ne),Ae.length>0&&Os(Ae,W,ne),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function El(T,W,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){const Le=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new Ft(1,1,{generateMipmaps:!0,type:Le?zt:ln,minFilter:Ei,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const ve=M.state.transmissionRenderTarget[Q.id],Ae=Q.viewport||re;ve.setSize(Ae.z*w.transmissionResolutionScale,Ae.w*w.transmissionResolutionScale);const _e=w.getRenderTarget(),be=w.getActiveCubeFace(),Be=w.getActiveMipmapLevel();w.setRenderTarget(ve),w.getClearColor($),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),We&&oe.render(ne);const ze=w.toneMapping;w.toneMapping=kn;const Qe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),Ve===!0&&X.setGlobalState(w.clippingPlanes,Q),Os(T,ne,Q),Ie.updateMultisampleRenderTarget(ve),Ie.updateRenderTargetMipmap(ve),et.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ze=0,yt=W.length;Ze<yt;Ze++){const dt=W[Ze],{object:ut,geometry:Ht,material:Re,group:qt}=dt;if(Re.side===Bt&&ut.layers.test(Q.layers)){const rt=Re.side;Re.side=jt,Re.needsUpdate=!0,Tl(ut,ne,Q,Ht,Re,qt),Re.side=rt,Re.needsUpdate=!0,Le=!0}}Le===!0&&(Ie.updateMultisampleRenderTarget(ve),Ie.updateRenderTargetMipmap(ve))}w.setRenderTarget(_e,be,Be),w.setClearColor($,de),Qe!==void 0&&(Q.viewport=Qe),w.toneMapping=ze}function Os(T,W,ne){const Q=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,ve=T.length;ee<ve;ee++){const Ae=T[ee],{object:_e,geometry:be,group:Be}=Ae;let ze=Ae.material;ze.allowOverride===!0&&Q!==null&&(ze=Q),_e.layers.test(ne.layers)&&Tl(_e,W,ne,be,ze,Be)}}function Tl(T,W,ne,Q,ee,ve){N!==null&&ee.isNodeMaterial&&N.setObject(T,ee),T.onBeforeRender(w,W,ne,Q,ee,ve),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ee.onBeforeRender(w,W,ne,Q,T,ve),ee.transparent===!0&&ee.side===Bt&&ee.forceSinglePass===!1?(ee.side=jt,ee.needsUpdate=!0,w.renderBufferDirect(ne,W,Q,ee,T,ve),ee.side=yi,ee.needsUpdate=!0,w.renderBufferDirect(ne,W,Q,ee,T,ve),ee.side=Bt):w.renderBufferDirect(ne,W,Q,ee,T,ve),T.onAfterRender(w,W,ne,Q,ee,ve)}function wl(T){let W=0;for(const ne of T)ne.texture!==null&&W++;return W}function as(T,W,ne){W.isScene!==!0&&(W=xt);const Q=Ue.get(T),ee=M.state.lights,ve=M.state.shadowsArray,Ae=ee.state.version,_e=V.getParameters(T,ee.state,ve,W,ne,M.state.lightProbeGridArray),be=V.getProgramCacheKey(_e);let Be=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;const ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=D.get(T.envMap||Q.environment,ze),Q.envMapRotation=Q.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",qe),Be=new Map,Q.programs=Be,Q.programVariants=new Map);let Qe=Be.get(be);if(Qe!==void 0){if(Q.currentProgram===Qe&&Q.lightsStateVersion===Ae)return Rl(T,_e),Qe}else _e.uniforms=V.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,ne,_e),T.onBeforeCompile(_e,w),Qe=V.acquireProgram(_e,be),Be.set(be,Qe),Q.uniforms=_e.uniforms;const Le=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=X.uniform),Rl(T,_e),Q.needsLights=ah(T),Q.lightsStateVersion=Ae,Q.needsLights&&(Le.ambientLightColor.value=ee.state.ambient,Le.sunLights.value=ee.state.sun,Le.sunLightShadows.value=ee.state.sunShadow,Le.directionalLights.value=ee.state.directional,Le.directionalLightShadows.value=ee.state.directionalShadow,Le.spotLights.value=ee.state.spot,Le.spotLightShadows.value=ee.state.spotShadow,Le.rectAreaLights.value=ee.state.rectArea,Le.ltc_1.value=ee.state.rectAreaLTC1,Le.ltc_2.value=ee.state.rectAreaLTC2,Le.pointLights.value=ee.state.point,Le.pointLightShadows.value=ee.state.pointShadow,Le.hemisphereLights.value=ee.state.hemi,Le.sunShadowMatrix.value=ee.state.sunShadowMatrix,Le.sunShadowCascade.value=ee.state.sunShadowCascade,Le.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Le.spotLightMatrix.value=ee.state.spotLightMatrix,Le.spotLightMap.value=ee.state.spotLightMap,Le.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=wl(M.state.lightProbeGridArray),Q.currentProgram=Qe,Q.uniformsList=null,Qe}function ih(T,W,ne,Q,ee){const ve=Ue.get(T),Ae=ve.currentProgram.id+","+Q+","+ee;let _e=ve.programVariants.get(Ae);return _e===void 0?(_e=as(T,W,ne),ve.programVariants.set(Ae,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=Q,ve.toneMapping=ee),_e}function Al(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Rl(T,W){const ne=Ue.get(T);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function sh(T,W,ne,Q,ee){W.isScene!==!0&&(W=xt),Ie.resetTextureUnits();const ve=W.fog,Ae=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,_e=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:$e.workingColorSpace,be=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Be=D.get(Q.envMap||Ae,be),ze=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Qe=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Le=!!ne.morphAttributes.position,Ze=!!ne.morphAttributes.normal,yt=!!ne.morphAttributes.color;let dt=kn;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(dt=w.toneMapping);const ut=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ht=ut!==void 0?ut.length:0,Re=Ue.get(Q),qt=M.state.lights;if(Ve===!0&&(ft===!0||T!==Z)){const mt=T===Z&&Q.id===H;X.setState(Q,T,mt)}let rt=!1,di=!1;Q.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==qt.state.version||ee.isBatchedMesh&&Re.batching===!1||!ee.isBatchedMesh&&Re.batching===!0||ee.isBatchedMesh&&Re.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Re.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Re.instancing===!1||!ee.isInstancedMesh&&Re.instancing===!0||ee.isSkinnedMesh&&Re.skinning===!1||!ee.isSkinnedMesh&&Re.skinning===!0||ee.isInstancedMesh&&Re.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Re.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Re.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Re.instancingMorph===!1&&ee.morphTexture!==null||Re.envMap!==Be||Q.fog===!0&&Re.fog!==ve||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==X.numPlanes||Re.numIntersection!==X.numIntersection)||Re.vertexAlphas!==ze||Re.vertexTangents!==Qe||Re.morphTargets!==Le||Re.morphNormals!==Ze||Re.morphColors!==yt||Re.morphTargetsCount!==Ht||Re.numLightProbeGrids!==wl(M.state.lightProbeGridArray)?rt=!0:(Re.outputColorSpace!==_e||Re.toneMapping!==dt)&&(di=!0):(rt=!0,Re.__version=Q.version);let Gt=Re.currentProgram;(rt===!0||di===!0)&&(Gt=di===!0?ih(Q,W,ee,_e,dt):as(Q,W,ee),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,Gt,Re));let Bs=!1,Wn=!1,pi=!1;const tt=Gt.getUniforms(),Ut=Re.uniforms;if(ge.useProgram(Gt.program)&&(Bs=!0,Wn=!0,pi=!0),Q.id!==H&&(H=Q.id,Wn=!0),Bs||Z!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),tt.setValue(Y,"projectionMatrix",T.projectionMatrix),tt.setValue(Y,"viewMatrix",T.matrixWorldInverse);const Ct=tt.map.cameraPosition;Ct!==void 0&&Ct.setValue(Y,Et.setFromMatrixPosition(T.matrixWorld)),Je.logarithmicDepthBuffer&&tt.setValue(Y,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&tt.setValue(Y,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Wn=!0,pi=!0)}if(Re.needsLights&&(qt.state.sunShadowMap.length>0&&tt.setValue(Y,"sunShadowMap",qt.state.sunShadowMap,Ie),qt.state.directionalShadowMap.length>0&&tt.setValue(Y,"directionalShadowMap",qt.state.directionalShadowMap,Ie),qt.state.spotShadowMap.length>0&&tt.setValue(Y,"spotShadowMap",qt.state.spotShadowMap,Ie),qt.state.pointShadowMap.length>0&&tt.setValue(Y,"pointShadowMap",qt.state.pointShadowMap,Ie)),ee.isSkinnedMesh){tt.setOptional(Y,ee,"bindMatrix"),tt.setOptional(Y,ee,"bindMatrixInverse");const mt=ee.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),tt.setValue(Y,"boneTexture",mt.boneTexture,Ie))}ee.isBatchedMesh&&(tt.setOptional(Y,ee,"batchingTexture"),tt.setValue(Y,"batchingTexture",ee._matricesTexture,Ie),tt.setOptional(Y,ee,"batchingIdTexture"),tt.setValue(Y,"batchingIdTexture",ee._indirectTexture,Ie),tt.setOptional(Y,ee,"batchingColorTexture"),ee._colorsTexture!==null&&tt.setValue(Y,"batchingColorTexture",ee._colorsTexture,Ie));const fn=ne.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&L.update(ee,ne,Gt),(Wn||Re.receiveShadow!==ee.receiveShadow)&&(Re.receiveShadow=ee.receiveShadow,tt.setValue(Y,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(Ut.envMapIntensity.value=W.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=H0()),Wn){if(tt.setValue(Y,"toneMappingExposure",w.toneMappingExposure),Re.needsLights&&rh(Ut,pi),ve&&Q.fog===!0&&U.refreshFogUniforms(Ut,ve),U.refreshMaterialUniforms(Ut,Q,se,Me,M.state.transmissionRenderTarget[T.id]),Re.needsLights&&Re.numLightProbeGrids>0){const mt=E;let Ct=0;for(const Sn of M.state.lightProbeGridArray)Sn.texture!==null&&(mt.textures[Ct]=Sn.texture,mt.min[Ct]=Sn.boundingBox.min,mt.max[Ct]=Sn.boundingBox.max,mt.resolution[Ct]=Sn.resolution,mt.intensity[Ct]=Sn.intensity,Ct++);for(const Sn in mt)mt[Sn].length=Ct;Ut.probesSH.value=mt.textures,Ut.probesMin.value=mt.min,Ut.probesMax.value=mt.max,Ut.probesResolution.value=mt.resolution,Ut.probesIntensity.value=mt.intensity}Dr.upload(Y,Al(Re),Ut,Ie)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Dr.upload(Y,Al(Re),Ut,Ie),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&tt.setValue(Y,"center",ee.center),tt.setValue(Y,"modelViewMatrix",ee.modelViewMatrix),tt.setValue(Y,"normalMatrix",ee.normalMatrix),tt.setValue(Y,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const mt=Q.uniformsGroups;for(let Ct=0,Sn=mt.length;Ct<Sn;Ct++){const Pl=mt[Ct];xe.update(Pl,Gt),xe.bind(Pl,Gt)}}return Gt}function rh(T,W){T.ambientLightColor.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function ah(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,W,ne){const Q=Ue.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=W,Ue.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){const ne=Ue.get(T);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,ne=0){F=T,j=W,C=ne;let Q=null,ee=!1,ve=!1;if(T){const _e=Ue.get(T);if(_e.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(Y.FRAMEBUFFER,_e.__webglFramebuffer),re.copy(T.viewport),le.copy(T.scissor),ue=T.scissorTest,ge.viewport(re),ge.scissor(le),ge.setScissorTest(ue),H=-1;return}else if(_e.__webglFramebuffer===void 0)Ie.setupRenderTarget(T);else if(_e.__hasExternalTextures)Ie.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(_e.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(T)}}const be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ve=!0);const Be=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[W])?Q=Be[W][ne]:Q=Be[W],ee=!0):T.samples>0&&Ie.useMultisampledRTT(T)===!1?Q=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?Q=Be[ne]:Q=Be,re.copy(T.viewport),le.copy(T.scissor),ue=T.scissorTest}else re.copy(ce).multiplyScalar(se).round(),le.copy(Ce).multiplyScalar(se).round(),ue=Pe;if(ne!==0&&(Q=O),ge.bindFramebuffer(Y.FRAMEBUFFER,Q)&&ge.drawBuffers(T,Q),ge.viewport(re),ge.scissor(le),ge.setScissorTest(ue),ee){const _e=Ue.get(T.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,_e.__webglTexture,ne)}else if(ve){const _e=W;for(let be=0;be<T.textures.length;be++){const Be=Ue.get(T.textures[be]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+be,Be.__webglTexture,ne,_e)}}else if(T!==null&&ne!==0){const _e=Ue.get(T.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,_e.__webglTexture,ne)}H=-1};function Cl(T){const W=Ue.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=Je.textureFormatReadable(T.format),W.__typeReadable=Je.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,ne,Q,ee,ve,Ae,_e=0){if(!(T&&T.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be){const Be=ge.getBoundFramebuffer(Y.READ_FRAMEBUFFER);ge.bindFramebuffer(Y.READ_FRAMEBUFFER,be);try{const ze=T.textures[_e],Qe=ze.format,Le=ze.type;T.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+_e);const Ze=Cl(ze);if(Ze.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-Q&&ne>=0&&ne<=T.height-ee&&Y.readPixels(W,ne,Q,ee,ae.convert(Qe),ae.convert(Le),ve)}finally{ge.bindFramebuffer(Y.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,W,ne,Q,ee,ve,Ae,_e=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be)if(W>=0&&W<=T.width-Q&&ne>=0&&ne<=T.height-ee){const Be=ge.getBoundFramebuffer(Y.READ_FRAMEBUFFER);ge.bindFramebuffer(Y.READ_FRAMEBUFFER,be);const ze=T.textures[_e],Qe=ze.format,Le=ze.type;T.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+_e);const Ze=Cl(ze);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,yt),Y.bufferData(Y.PIXEL_PACK_BUFFER,ve.byteLength,Y.STREAM_READ),Y.readPixels(W,ne,Q,ee,ae.convert(Qe),ae.convert(Le),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(Y.READ_FRAMEBUFFER,Be);const dt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Gh(Y,dt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,yt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ve),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(yt),Y.deleteSync(dt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,ne=0){const Q=Math.pow(2,-ne),ee=Math.floor(T.image.width*Q),ve=Math.floor(T.image.height*Q),Ae=W!==null?W.x:0,_e=W!==null?W.y:0;Ie.setTexture2D(T,0),ge.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ne,0,0,Ae,_e,ee,ve),ge.unbindTexture()},this.copyTextureToTexture=function(T,W,ne=null,Q=null,ee=0,ve=0){let Ae,_e,be,Be,ze,Qe,Le,Ze,yt;const dt=T.isCompressedTexture?T.mipmaps[ve]:T.image;if(ne!==null)Ae=ne.max.x-ne.min.x,_e=ne.max.y-ne.min.y,be=ne.isBox3?ne.max.z-ne.min.z:1,Be=ne.min.x,ze=ne.min.y,Qe=ne.isBox3?ne.min.z:0;else{const tt=Math.pow(2,-ee);Ae=Math.floor(T.width*tt),_e=Math.floor(T.height*tt),T.isDataArrayTexture?be=dt.depth:T.isData3DTexture?be=Math.floor(dt.depth*tt):be=1,Be=0,ze=0,Qe=0}Q!==null?(Le=Q.x,Ze=Q.y,yt=Q.z):(Le=0,Ze=0,yt=0);const ut=ae.convert(W.format),Ht=ae.convert(W.type);let Re;W.isData3DTexture?(Ie.setTexture3D(W,0),Re=Y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ie.setTexture2DArray(W,0),Re=Y.TEXTURE_2D_ARRAY):(Ie.setTexture2D(W,0),Re=Y.TEXTURE_2D),ge.activeTexture(Y.TEXTURE0),ge.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,W.flipY),ge.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ge.pixelStorei(Y.UNPACK_ALIGNMENT,W.unpackAlignment);const qt=ge.getParameter(Y.UNPACK_ROW_LENGTH),rt=ge.getParameter(Y.UNPACK_IMAGE_HEIGHT),di=ge.getParameter(Y.UNPACK_SKIP_PIXELS),Gt=ge.getParameter(Y.UNPACK_SKIP_ROWS),Bs=ge.getParameter(Y.UNPACK_SKIP_IMAGES);ge.pixelStorei(Y.UNPACK_ROW_LENGTH,dt.width),ge.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,dt.height),ge.pixelStorei(Y.UNPACK_SKIP_PIXELS,Be),ge.pixelStorei(Y.UNPACK_SKIP_ROWS,ze),ge.pixelStorei(Y.UNPACK_SKIP_IMAGES,Qe);const Wn=T.isDataArrayTexture||T.isData3DTexture,pi=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){const tt=Ue.get(T),Ut=Ue.get(W),fn=Ue.get(tt.__renderTarget),mt=Ue.get(Ut.__renderTarget);ge.bindFramebuffer(Y.READ_FRAMEBUFFER,fn.__webglFramebuffer),ge.bindFramebuffer(Y.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Ct=0;Ct<be;Ct++)Wn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,ee,Qe+Ct),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ue.get(W).__webglTexture,ve,yt+Ct)),Y.blitFramebuffer(Be,ze,Be+Ae,ze+_e,Le,Ze,Le+Ae,Ze+_e,Y.DEPTH_BUFFER_BIT,Y.NEAREST);ge.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ge.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ee!==0||T.isRenderTargetTexture||Ue.has(T)){const tt=Ue.get(T),Ut=Ue.get(W);ge.bindFramebuffer(Y.READ_FRAMEBUFFER,k),ge.bindFramebuffer(Y.DRAW_FRAMEBUFFER,G);for(let fn=0;fn<be;fn++)Wn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,tt.__webglTexture,ee,Qe+fn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,tt.__webglTexture,ee),pi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ut.__webglTexture,ve,yt+fn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ut.__webglTexture,ve),ee!==0?Y.blitFramebuffer(Be,ze,Be+Ae,ze+_e,Le,Ze,Le+Ae,Ze+_e,Y.COLOR_BUFFER_BIT,Y.NEAREST):pi?Y.copyTexSubImage3D(Re,ve,Le,Ze,yt+fn,Be,ze,Ae,_e):Y.copyTexSubImage2D(Re,ve,Le,Ze,Be,ze,Ae,_e);ge.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ge.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else pi?T.isDataTexture||T.isData3DTexture?Y.texSubImage3D(Re,ve,Le,Ze,yt,Ae,_e,be,ut,Ht,dt.data):W.isCompressedArrayTexture?Y.compressedTexSubImage3D(Re,ve,Le,Ze,yt,dt.width,dt.height,be,ut,dt.data):Y.texSubImage3D(Re,ve,Le,Ze,yt,Ae,_e,be,ut,Ht,dt):T.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ve,Le,Ze,Ae,_e,ut,Ht,dt.data):T.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ve,Le,Ze,dt.width,dt.height,ut,dt.data):Y.texSubImage2D(Y.TEXTURE_2D,ve,Le,Ze,Ae,_e,ut,Ht,dt);ge.pixelStorei(Y.UNPACK_ROW_LENGTH,qt),ge.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,rt),ge.pixelStorei(Y.UNPACK_SKIP_PIXELS,di),ge.pixelStorei(Y.UNPACK_SKIP_ROWS,Gt),ge.pixelStorei(Y.UNPACK_SKIP_IMAGES,Bs),ve===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Y.generateMipmap(Re),ge.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Ie.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ie.setTextureCube(T,0):T.isData3DTexture?Ie.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ie.setTexture2DArray(T,0):Ie.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){j=0,C=0,F=null,ge.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const Oc={type:"change"},fl={type:"start"},Vu={type:"end"},pr=new Kr,Bc=new wn,V0=Math.cos(70*qi.DEG2RAD),Pt=new K,Jt=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Aa=1e-6;class W0 extends Wf{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.DOLLY,RIGHT:zn.PAN},this.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new ai,this._lastTargetPosition=new K,this._quat=new ai().setFromUnitVectors(e.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pc,this._sphericalDelta=new pc,this._scale=1,this._panOffset=new K,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new K,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q0.bind(this),this._onPointerDown=X0.bind(this),this._onPointerUp=Y0.bind(this),this._onContextMenu=ex.bind(this),this._onMouseWheel=j0.bind(this),this._onKeyDown=J0.bind(this),this._onTouchStart=Q0.bind(this),this._onTouchMove=$0.bind(this),this._onMouseDown=K0.bind(this),this._onMouseMove=Z0.bind(this),this._interceptControlDown=tx.bind(this),this._interceptControlUp=nx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=at.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Oc),this.update(),this.state=at.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Jt:i>Math.PI&&(i-=Jt),s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Pt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new K(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(pr.origin.copy(this.object.position),pr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pr.direction))<V0?this.object.lookAt(this.target):(Bc.setFromNormalAndCoplanarPoint(this.object.up,this.target),pr.intersectPlane(Bc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Aa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Aa||this._lastTargetPosition.distanceToSquared(this.target)>Aa?(this.dispatchEvent(Oc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pt.copy(s).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function X0(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function q0(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Y0(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vu),this.state=at.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function K0(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=at.DOLLY;break;case zn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}break;case zn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(fl)}function Z0(n){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function j0(n){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(n.preventDefault(),this.dispatchEvent(fl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Vu))}function J0(n){this.enabled!==!1&&this._handleKeyDown(n)}function Q0(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ei.ROTATE:if(this.enableRotate===!1){this.state=at.NONE;break}this._handleTouchStartRotate(n),this.state=at.TOUCH_ROTATE;break;case ei.PAN:if(this.enablePan===!1){this.state=at.NONE;break}this._handleTouchStartPan(n),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=at.TOUCH_DOLLY_PAN;break;case ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(fl)}function $0(n){switch(this._trackPointer(n),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=at.NONE}}function ex(n){this.enabled!==!1&&n.preventDefault()}function tx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ra=new wn,mr=new Vf,Gi=new Te,Ca=new K;class ix extends W0{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:zn.PAN,MIDDLE:zn.DOLLY,RIGHT:zn.ROTATE},this.touches={ONE:ei.PAN,TWO:ei.DOLLY_ROTATE},this._panWorldStart=new K}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Ra.setFromNormalAndCoplanarPoint(this.object.up,this.target);const i=this.domElement.getBoundingClientRect();Gi.x=(e.clientX-i.left)/i.width*2-1,Gi.y=-((e.clientY-i.top)/i.height)*2+1,mr.setFromCamera(Gi,this.object),mr.ray.intersectPlane(Ra,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}const i=this.domElement.getBoundingClientRect();Gi.x=(e.clientX-i.left)/i.width*2-1,Gi.y=-((e.clientY-i.top)/i.height)*2+1,mr.setFromCamera(Gi,this.object),mr.ray.intersectPlane(Ra,Ca)&&(Ca.sub(this._panWorldStart),this._panOffset.copy(Ca).negate(),this.update())}}const Nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class hi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sx=new cl(-1,1,1,-1,0,1);class rx extends St{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const ax=new rx;class Fs{constructor(e){this._mesh=new gt(ax,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ox extends hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ii.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class zc extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class lx extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class cx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Te);this._width=i.width,this._height=i.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ox(Nr),this.copyPass.material.blending=Si,this.timer=new Hf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zc!==void 0&&(a instanceof zc?i=!0:a instanceof lx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class kc extends hi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}class ux extends hi{constructor(e){super(),this.cam=e,this.m=new Tt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},d:{value:null},ip:{value:new nt},p:{value:new nt},r:{value:9},px:{value:new Te},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform mat4 ip,p;uniform float r,k;uniform vec2 px;
vec3 P(vec2 q){vec4 a=ip*vec4(vec3(q,texture2D(d,q).x)*2.-1.,1.);return a.xyz/a.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).x;if(z>=1.){gl_FragColor=c;return;}vec3 o=P(u);vec3 dx1=P(u+vec2(px.x,0.))-o,dx2=o-P(u-vec2(px.x,0.)),dy1=P(u+vec2(0.,px.y))-o,dy2=o-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float R=min(r*p[1][1]/-o.z*.5,.12),s=0.;vec2 asp=vec2(px.x/px.y,1.);
for(int i=0;i<16;i++){float f=(float(i)+g)/16.,a=6.2832*(g+float(i)*.618034);vec3 v=P(u+vec2(cos(a),sin(a))*asp*R*sqrt(f))-o;float l=length(v)+1e-4;s+=max(dot(v/l,n)-.08,0.)*smoothstep(r*2.2,r*.4,l);}
float ao=clamp(1.-s/16.*2.3*k,0.,1.);gl_FragColor=vec4(c.rgb*mix(vec3(ao),vec3(1.),.12),c.a);}`}),this.q=new Fs(this.m)}setSize(e,t){this.m.uniforms.px.value.set(1/e,1/t)}render(e,t,i){const s=this.m.uniforms;s.t.value=i.texture,s.d.value=i.depthTexture,s.p.value.copy(this.cam.projectionMatrix),s.ip.value.copy(this.cam.projectionMatrixInverse),e.setRenderTarget(this.renderToScreen?null:t),this.q.render(e)}}const hx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $i extends hi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(r,a,{type:zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Ft(r,a,{type:zt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Ft(r,a,{type:zt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=hx;this.highPassUniforms=ii.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ii.clone(Nr.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:Nr.vertexShader,fragmentShader:Nr.fragmentShader,premultipliedAlpha:!0,blending:Fa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new nl,this._fsQuad=new Fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=$i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=$i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Tt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}}$i.BlurDirectionX=new Te(1,0);$i.BlurDirectionY=new Te(0,1);const gr={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Te(1/1024,1/512)}},vertexShader:`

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

		}`},xr={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Te(1/1024,1/512)}},vertexShader:`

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

		}`},Pa={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Te(1/1024,1/512)}},vertexShader:`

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

		}`};class fx extends hi{constructor(){super(),this._edgesRT=new Ft(1,1,{depthBuffer:!1,type:zt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Ft(1,1,{depthBuffer:!1,type:zt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new It,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Xt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const i=new Image;i.src=this._getSearchTexture(),i.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new It,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=i,this._searchTexture.magFilter=vt,this._searchTexture.minFilter=vt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=ii.clone(gr.uniforms),this._materialEdges=new Tt({defines:Object.assign({},gr.defines),uniforms:this._uniformsEdges,vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader}),this._uniformsWeights=ii.clone(xr.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Tt({defines:Object.assign({},xr.defines),uniforms:this._uniformsWeights,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader}),this._uniformsBlend=ii.clone(Pa.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Tt({uniforms:this._uniformsBlend,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader}),this._fsQuad=new Fs(null)}render(e,t,i){this._uniformsEdges.tDiffuse.value=i.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=i.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const vr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class dx extends hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=ii.clone(vr.uniforms),this.material=new Ru({name:vr.name,uniforms:this.uniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader}),this._fsQuad=new Fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ho&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ni={gwangju:{name:"광주",say:'"광주시청으로 이동", "전남대 보여줘", "치평동 1200번지로 가줘", "쌍촌동 보여줘", "다음"',dir:"data/",home:[-500,600,15500],tag:"실증 후보",peak:{re:/무등산/,name:"무등산",at:[14375,-3975,6500,1.05,.9]},zones:{bongsan:"봉산",sochon:"소촌",songjeong:"송정",songha:"송하",pungam:"풍암",deoknam:"덕남",jinwol:"진월",bongseon:"봉선",wolsan:"월산",jiwon:"지원",wolnam:"월남",sansu:"산수",gakhwa:"각화",ilgok:"일곡",bonchon:"본촌",dongun:"동운"}},daejeon:{name:"대전",say:'"대전시청으로 이동", "충남대 보여줘", "둔산동 1420번지로 가줘", "부사동 보여줘", "다음"',dir:"data-daejeon/",home:null,tag:"예시",peak:{re:/식장산/,name:"식장산",at:[8700,-5575,6500,1.05,.9]},zones:{}},sejong:{name:"세종",say:'"세종시청으로 이동", "정부세종청사 보여줘", "조치원역으로 가줘", "금남면 용포리 보여줘", "다음"',dir:"data-sejong/",home:[-1e3,6500,25e3],tag:"예시",peak:{re:/원수산/,name:"원수산",at:[-1030,4082,4200,1.05,.9]},zones:{}}},Hc=new URLSearchParams(location.search).get("city"),dl=ni[Hc]?Hc:"gwangju",Ot=ni[dl],Wu=n=>Ot.home||[n.x0+n.w*n.cell/2,n.y0+n.h*n.cell/2,Math.max(n.w,n.h*1.3)*n.cell*.43],Xu=n=>{const e=new URL(location.href);n==="gwangju"?e.searchParams.delete("city"):e.searchParams.set("city",n),location.href=e};async function jn(n){const e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);let t=await e.arrayBuffer();const i=new Uint8Array(t,0,2);return i[0]===31&&i[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t}const qu=async n=>JSON.parse(new TextDecoder().decode(await jn(n))),xn="./web/public/"+Ot.dir;function px(n,e){const{w:t,h:i,x0:s,y0:r,cell:a}=n,o=new Uint16Array(e,0,t*i),l=new Uint16Array(e,t*i*2,t*i),c=new Float32Array(t*i);for(let d=0;d<c.length;d++)c[d]=(o[d]-1e3)/10;return{z:c,ins:l,at:(d,h)=>{let v=Math.min(Math.max((d-s)/a,0),t-1.001),m=Math.min(Math.max((h-r)/a,0),i-1.001);const y=v|0,x=m|0,p=v-y,_=m-x,R=x*t+y;return p+_<=1?c[R]+p*(c[R+1]-c[R])+_*(c[R+t]-c[R]):c[R+t+1]+(1-p)*(c[R+t]-c[R+t+1])+(1-_)*(c[R+1]-c[R+t+1])},...n}}function mx(n,e,t){const i=new DataView(n),s={n:e,cnt:new Uint16Array(e),dn:new Uint16Array(e),zone:new Uint8Array(e),closed:new Uint8Array(e),blk:new Int8Array(e),len:new Float32Array(e),off:new Uint32Array(e+1)};for(let a=0;a<e;a++){const o=a*12;s.cnt[a]=i.getUint16(o,1),s.dn[a]=i.getUint16(o+2,1),s.zone[a]=i.getUint8(o+4),s.closed[a]=i.getUint8(o+5),s.blk[a]=i.getInt8(o+6),s.len[a]=i.getFloat32(o+8,1),s.off[a+1]=s.off[a]+s.cnt[a]}let r=e*12;return s.xyz=new Float32Array(n,r,t*3),r+=t*12,s.q=new Int16Array(n,r,24*e),r+=48*e,s.name=new Uint16Array(n,r,e),r+=2*e,r+=(4-2*e%4)%4,s.p=new Uint8Array(n,r,24*e),s}const _r=n=>{const e=n/200;return Math.sign(e)*e*e},Ps=new Set,Ao=[];let Ro=!1,pl=0;function gx(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;Ps.size&&Ps.clear(),pl=0;let r=Yu(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o=0,l=0,c=0;if(i&&(r=yx(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let h=t;h<s;h+=t){const v=n[h],m=n[h+1];v<o&&(o=v),m<l&&(l=m),v>u&&(u=v),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}for(Gc(r,a,o,l,c);Ao.length;)Gc(Ao.pop(),a,o,l,c);return a}function Yu(n,e,t,i,s){let r=null;const a=Ix(n,e,t,i);if(s===a>0)for(let o=e;o<t;o+=i)r=Xc(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Xc(o/i|0,n[o],n[o+1],r);return r&&Ls(r,r.next)&&(Ns(r),r=r.next),r}function wi(n,e=n){const t=e===n;let i=n,s;do s=!1,i!==i.next&&(Ps.size===0||!Ps.has(i))&&(Ls(i,i.next)||Mt(i.prev,i,i.next)===0)?((t||i===e)&&(e=i.prev),Ro=!0,Ns(i),i=i.prev,s=!0):(t||i!==e)&&(i=i.next,s=!t);while(s||i!==e);return e}function Gc(n,e,t,i,s){s&&Cx(n,t,i,s);let r=n,a=!1,o=s?xx(n):!1,l=0;for(;n.prev!==n.next;){const c=n.prev,u=n.next,d=Mt(c,n,u);if(d<0&&(o||(s?_x(n,t,i,s):vx(n)))){e.push(c.i,n.i,u.i),l-=d,Ns(n),n=u,r=u;continue}if(o=!1,n=u,n===r){if(Ro=!1,n=wi(n),Ro){r=n;continue}if(!a){n=Mx(n,e),r=n,a=!0;continue}Sx(n);break}}pl+=l}function xx(n){let e=n;do{if(Mt(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==n);return!0}function vx(n){const e=n.prev,t=n,i=n.next,s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),v=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=v&&!(s===m.x&&o===m.y)&&Wr(s,o,r,l,a,c,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _x(n,e,t,i){const s=n.prev,r=n,a=n.next,o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,v=Math.min(o,l,c),m=Math.min(u,d,h),y=Math.max(o,l,c),x=Math.max(u,d,h),p=Do(v,m,e,t,i),_=Do(y,x,e,t,i);let R=n.prevZ;for(;R&&R.z>=p;){if(R.x>=v&&R.x<=y&&R.y>=m&&R.y<=x&&R!==a&&!(o===R.x&&u===R.y)&&Wr(o,u,l,d,c,h,R.x,R.y)&&Mt(R.prev,R,R.next)>=0)return!1;R=R.prevZ}let E=n.nextZ;for(;E&&E.z<=_;){if(E.x>=v&&E.x<=y&&E.y>=m&&E.y<=x&&E!==a&&!(o===E.x&&u===E.y)&&Wr(o,u,l,d,c,h,E.x,E.y)&&Mt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Mx(n,e){let t=n,i=!1;do{const s=t.prev,r=t.next.next;ju(s,t,t.next,r,!1)&&Ds(s,r)&&Ds(r,s)&&(e.push(s.i,t.i,r.i),pl+=Math.abs(Mt(s,t,r)),Ns(t),Ns(t.next),t=n=r,i=!0),t=t.next}while(t!==n);return i?wi(t):t}function Sx(n){let e=n;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&Dx(e,t)){let i=Ju(e,t);e=wi(e,e.next),i=wi(i,i.next),Ao.push(i,e);return}t=t.next}e=e.next}while(e!==n)}let Co=!1;function yx(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Yu(n,o,l,i,!1);c===c.next&&Ps.add(c),s.push(Lx(c))}s.sort(bx),Tx(n.length/i,e.length),Zu(t,t),Co=!0;for(let r=0;r<s.length;r++)t=Ex(s[r],t);return Co=!1,wi(t)}function bx(n,e){return n.x-e.x||n.y-e.y||(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)}function Ex(n,e){const t=Ax(n,e);if(!t)return e;const i=Ju(t,n),s=i.next;Zu(t,s.next),wi(i.prev,i);const r=t.prev;return Mt(r,t,n)===0&&(r.x-t.x)*(n.x-t.x)+(r.y-t.y)*(n.y-t.y)<0?t:wi(t,t.next)}const Ku=16;let bt=new Float64Array(0),Vr=0;const Po=[],Lo=[];function Tx(n,e){const t=Math.ceil((n+2*e)/Ku)+e+2;bt.length<t*4&&(bt=new Float64Array(t*4)),Vr=0}function Zu(n,e){let t=n;do{const i=Vr++;Po[i]=t;let s=t.x,r=t.y,a=t.x,o=t.y,l=0;do{const u=t.next;t.z=i,u.x<s&&(s=u.x),u.x>a&&(a=u.x),u.y<r&&(r=u.y),u.y>o&&(o=u.y),t=u}while(++l<Ku&&t!==e);Lo[i]=t;const c=i*4;bt[c]=s,bt[c+1]=r,bt[c+2]=a,bt[c+3]=o}while(t!==e)}function wx(n,e){const t=n.z*4;e.x<bt[t]&&(bt[t]=e.x),e.y<bt[t+1]&&(bt[t+1]=e.y),e.x>bt[t+2]&&(bt[t+2]=e.x),e.y>bt[t+3]&&(bt[t+3]=e.y)}function Vc(n){let e=Lo[n];for(;e.prev.next!==e;)e=e.next;return Lo[n]=e,e}function Wc(n){let e=Po[n];for(;e.prev.next!==e;)e=e.next;return Po[n]=e,e}function Ax(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Ls(n,t))return t;for(let h=0,v=0;h<Vr;h++,v+=4){if(s<bt[v+1]||s>bt[v+3]||bt[v]>i||bt[v+2]<=r)continue;const m=Vc(h);t=Wc(h);do{if(Ls(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const y=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=i&&y>r&&(r=y,a=t.x<t.next.x?t:t.next,y===i))return a}t=t.next}while(t!==m)}if(!a)return null;const o=a.x,l=a.y,c=Math.min(s,l),u=Math.max(s,l);let d=1/0;for(let h=0,v=0;h<Vr;h++,v+=4){if(bt[v+2]<o||bt[v]>i||bt[v+3]<c||bt[v+1]>u)continue;const m=Vc(h);t=Wc(h);do{if(i>=t.x&&t.x>=o&&i!==t.x&&Wr(s<l?i:r,s,o,l,s<l?r:i,s,t.x,t.y)){const y=Math.abs(s-t.y)/(i-t.x);(Ds(t,n)||t.y===s&&t.next.y===s&&t.next.x>i)&&(y<d||y===d&&(t.x>a.x||t.x===a.x&&Rx(a,t)))&&(a=t,d=y)}t=t.next}while(t!==m)}return a}function Rx(n,e){return Mt(n.prev,n,e.prev)<0&&Mt(e.next,n,n.next)<0}const on=[];let Yi=[],Mi=new Uint32Array(0),ps=new Uint32Array(0);const ms=new Uint32Array(256);function Cx(n,e,t,i){let s=n,r=0;do s.z=Do(s.x,s.y,e,t,i),on[r++]=s,s=s.next;while(s!==n);Px(r);let a=null;for(let o=0;o<r;o++){const l=on[o];l.prevZ=a,a&&(a.nextZ=l),a=l}a.nextZ=null,on.fill(null,0,r),Yi.fill(null,0,r)}function Px(n){if(n<=32){for(let e=1;e<n;e++){const t=on[e],i=t.z;let s=e-1;for(;s>=0&&on[s].z>i;)on[s+1]=on[s],s--;on[s+1]=t}return}Mi.length<n&&(Mi=new Uint32Array(n),ps=new Uint32Array(n),Yi=new Array(n));for(let e=0;e<n;e++)Mi[e]=on[e].z;Mr(n,on,Mi,Yi,ps,0),Mr(n,Yi,ps,on,Mi,8),Mr(n,on,Mi,Yi,ps,16),Mr(n,Yi,ps,on,Mi,24)}function Mr(n,e,t,i,s,r){ms.fill(0);for(let o=0;o<n;o++)ms[t[o]>>>r&255]++;let a=0;for(let o=0;o<256;o++){const l=ms[o];ms[o]=a,a+=l}for(let o=0;o<n;o++){const l=t[o],c=ms[l>>>r&255]++;i[c]=e[o],s[c]=l}}function Do(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Lx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Wr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Dx(n,e){const t=Ls(n,e)&&Mt(n.prev,n,n.next)>0&&Mt(e.prev,e,e.next)>0;return n.next.i!==e.i&&(t||Ds(n,e)&&Ds(e,n)&&(Mt(n.prev,n,e.prev)!==0||Mt(n,e.prev,e)!==0))&&!Nx(n,e)&&(t||Ux(n,e))}function Mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ls(n,e){return n.x===e.x&&n.y===e.y}function ju(n,e,t,i,s=!0){const r=Mt(n,e,t),a=Mt(n,e,i),o=Mt(t,i,n),l=Mt(t,i,e);return(r>0&&a<0||r<0&&a>0)&&(o>0&&l<0||o<0&&l>0)?!0:s?!!(r===0&&Sr(n,t,e)||a===0&&Sr(n,i,e)||o===0&&Sr(t,n,i)||l===0&&Sr(t,e,i)):!1}function Sr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Nx(n,e){const t=Math.min(n.x,e.x),i=Math.max(n.x,e.x),s=Math.min(n.y,e.y),r=Math.max(n.y,e.y);let a=n;do{const o=a.next;if(a.x>i&&o.x>i||a.x<t&&o.x<t||a.y>r&&o.y>r||a.y<s&&o.y<s){a=o;continue}if(a.i!==n.i&&o.i!==n.i&&a.i!==e.i&&o.i!==e.i&&ju(a,o,n,e))return!0;a=o}while(a!==n);return!1}function Ds(n,e){return Mt(n.prev,n,n.next)<0?Mt(n,e,n.next)>=0&&Mt(n,n.prev,e)>=0:Mt(n,e,n.prev)<0||Mt(n,n.next,e)<0}function Ux(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do{const a=t.next;t.y>r!=a.y>r&&s<(a.x-t.x)*(r-t.y)/(a.y-t.y)+t.x&&(i=!i),t=a}while(t!==n);return i}function Ju(n,e){const t=No(n.i,n.x,n.y),i=No(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Xc(n,e,t,i){const s=No(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ns(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Co&&wx(n.prev,n.next)}function No(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Ix(n,e,t,i){const s=n[e+1];let r=0;for(let a=e,o=t-i;a<t;a+=i)r+=(n[o]-n[a])*(n[a+1]-s+(n[o+1]-s)),o=a;return r}const Tn=8,Ki=256,Fx=19,Ox=7,La=Tn*Ki,Da=()=>{const n=new Is(new Uint8Array(4),1,1);return n.needsUpdate=!0,n},vs={uSat:{value:0},uS0:{value:Da()},uS1:{value:Da()},uS2:{value:Da()},uSC:{value:[0,1,2].map(()=>new ct(0,0,9,9))},uSM:{value:[0,1,2].map(()=>new ct)}},Bx=`uniform float uSat;uniform sampler2D uS0,uS1,uS2;uniform vec4 uSC[3],uSM[3];
vec2 suv(int i,vec2 p){vec4 c=i==0?uSC[0]:i==1?uSC[1]:uSC[2],m=i==0?uSM[0]:i==1?uSM[1]:uSM[2];vec2 q=vec2(p.x,-p.y)-c.xy;return vec2(dot(m.xy,q),dot(m.zw,q))+c.zw;}
float sin1(vec2 u){vec2 a=min(u,1.-u);return smoothstep(0.,.03,min(a.x,a.y));}
vec4 sat(vec2 p){if(uSat<.5)return vec4(0.);vec2 a=suv(0,p),b=suv(1,p),c=suv(2,p);vec4 A=texture2D(uS0,a),B=texture2D(uS1,b),C=texture2D(uS2,c);float w=C.a*sin1(c);vec3 o=C.rgb;float k=B.a*sin1(b);o=mix(o,B.rgb,k);w=max(w,k);k=A.a*sin1(a);o=mix(o,A.rgb,k);return vec4(o*1.12,max(w,k));}`,Ur=(n,e,t)=>{const i=e/n.s,s=t/n.s,r=[0,0];let a=0;for(let o=0;o<4;o++)for(let l=0;l<4-o;l++,a++){const c=i**o*s**l;r[0]+=n.c[0][a]*c,r[1]+=n.c[1][a]*c}return r},zx=(n,e,t)=>{const[i,s]=Ur(n,e,t);return[i*360-180,Math.atan(Math.sinh(Math.PI*(1-2*s)))*180/Math.PI]};function kx(n,e){const t=new Map,i=[0,1,2].map(c=>{const u=document.createElement("canvas");u.width=u.height=La;const d=new Eu(u);return d.colorSpace=en,d.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),d.premultiplyAlpha=!1,vs["uS"+c].value=d,{i:c,c:u,x:u.getContext("2d"),t:d,id:"",dirty:!1}}),s={key:"",on:!1,ok:0,bad:0,onstate:null},r=c=>String(c||"").replace(/[^A-Za-z0-9-]/g,""),a=(c,u,d,h)=>{c.x.drawImage(h,(u-c.tx)*Ki,(d-c.ty)*Ki,Ki,Ki),c.dirty=!0},o=(c,u,d)=>{const h=2**c.z,v=c.z+"/"+d+"/"+u;if(u<0||d<0||u>=h||d>=h)return;let m=t.get(v);if(m){t.delete(v),t.set(v,m),m.ok&&a(c,u,d,m.im);return}m={im:new Image,ok:!1},t.set(v,m);const y=s.key;m.im.crossOrigin="anonymous",m.im.onload=()=>{var x;if(y===s.key){m.ok=!0,s.ok++||(x=s.onstate)==null||x.call(s,"ok");for(const p of i)p.z===c.z&&u>=p.tx&&u<p.tx+Tn&&d>=p.ty&&d<p.ty+Tn&&a(p,u,d,m.im)}},m.im.onerror=()=>{var x;y===s.key&&!s.ok&&++s.bad===12&&((x=s.onstate)==null||x.call(s,"bad"))},m.im.src=`https://api.vworld.kr/req/wmts/1.0.0/${s.key}/Satellite/${c.z}/${d}/${u}.jpeg`,t.size>900&&t.delete(t.keys().next().value)};let l=0;return s.update=(c,u,d)=>{if(vs.uSat.value=s.on&&s.ok?1:0,!s.on||!s.key||s.bad>=12&&!s.ok)return;const h=Ur(n,c,u),v=50,m=Ur(n,c+v,u),y=Ur(n,c,u+v),x=.768*d/innerHeight/Math.min(devicePixelRatio,1.5),p=Math.ceil(Math.log2(v/(m[0]-h[0])/Ki/x)-.35);for(const _ of i){const R=Math.max(Ox,Math.min(Fx,p)-2*_.i),E=2**R,P=Math.round(h[0]*E)-Tn/2,M=Math.round(h[1]*E)-Tn/2,g=R+"/"+P+"/"+M;if(g!==_.id){Object.assign(_,{id:g,z:R,tx:P,ty:M,dirty:!0}),_.x.clearRect(0,0,La,La);const S=[];for(let b=0;b<Tn;b++)for(let w=0;w<Tn;w++)S.push([P+w,M+b,Math.hypot(w-3.5,b-3.5)]);S.sort((b,w)=>b[2]-w[2]);for(const[b,w]of S)o(_,b,w);_.now=!0}if(_.now||_.dirty&&performance.now()-l>180){if(_.now){const S=E/Tn;_.C=[c,u,(h[0]*E-P)/Tn,1-(h[1]*E-M)/Tn],_.M=[(m[0]-h[0])*S/v,(y[0]-h[0])*S/v,-(m[1]-h[1])*S/v,-(y[1]-h[1])*S/v],vs.uSC.value[_.i].set(..._.C),vs.uSM.value[_.i].set(..._.M)}_.now=_.dirty=!1,_.t.needsUpdate=!0,l=performance.now(),s.fresh=!0}}},s.setKey=c=>{s.key=r(c),s.ok=s.bad=0,t.clear(),i.forEach(u=>u.id="")},s.init=async()=>{try{localStorage.removeItem("vworld-key")}catch{}let c="";try{c=(await(await fetch(xn+"../vworld.json",{cache:"no-cache"})).json()).key||""}catch{}return s.setKey(c),!!s.key},s}const Qu={value:null},$u={value:new ct},Jr="{vec4 st=sat(vW.xz);diffuseColor.rgb=mix(diffuseColor.rgb,st.rgb,st.a);}",un={night:{value:0},cut:{value:new ct(0,0,0,0)},ghost:{value:0},sel:{value:new Te(-1,-1)},time:{value:0}},Hx=`float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .5*vn(p)+.25*vn(p*2.1+7.)+.125*vn(p*4.3+3.)+.125*vn(p*8.7);}`,ml="if(uCut.w>0.&&distance(vW.xz,uCut.xy)<uCut.z)discard;";function Pn(n,{vh:e="",vb:t="",fh:i="",color:s="",rough:r="",emi:a="",norm:o=""},l){return n.onBeforeCompile=c=>{Object.assign(c.uniforms,{uNight:un.night,uCut:un.cut,uGhost:un.ghost,uSel:un.sel,uTime:un.time,uCov:Qu,uCovB:$u,...vs}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`+t),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uNight,uGhost,uTime;uniform vec4 uCut;uniform vec2 uSel;`+Hx+(/sat\(|SAT/.test(s)?Bx:"")+i).replace("#include <color_fragment>",`#include <color_fragment>
`+ml+s+`
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2)))*vec3(.32,.42,.5),uGhost*.85);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+r).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+o).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)},n.customProgramCacheKey=()=>l,n}function Gx(n,e){const{w:t,h:i,x0:s,y0:r,cell:a,z:o,ins:l}=n,c=new tn,u=128,d=Pn(new nn({roughness:.96,metalness:0}),{vh:"attribute vec2 aT;varying vec2 vT;",vb:"vT=aT;",fh:"varying vec2 vT;uniform sampler2D uCov;uniform vec4 uCovB;",color:`
 vec2 cv=texture2D(uCov,(vec2(vW.x,-vW.z)-uCovB.xy)*uCovB.zw).rg;
 vec3 gn=normalize(cross(dFdx(vW),dFdy(vW)));float sl=1.-abs(gn.y);float n1=fb(vW.xz/90.),n2=fb(vW.xz/11.),n3=vn(vW.xz/2.3);
 float forest=smoothstep(.25,.75,cv.r+(n2-.5)*.35);
 vec3 field=mix(vec3(.27,.29,.13),vec3(.40,.34,.19),smoothstep(.35,.62,n1));field*=.8+.35*n2;
 vec3 wood=mix(vec3(.045,.085,.032),vec3(.12,.145,.05),n2)*(.65+.6*n3);
 vec3 urban=mix(vec3(.33,.32,.30),vec3(.43,.42,.40),n2)*(.86+.2*n3);
 vec3 lot=mix(urban,field*1.05,smoothstep(.45,.7,n1*.6+n2*.4)*.55);vec3 c=mix(field,lot,smoothstep(.015,.09,vT.x));c=mix(c,mix(vec3(.40,.31,.19),vec3(.46,.38,.26),n2)*(.92+.12*n3),smoothstep(.35,.65,cv.g));c=mix(c,wood,forest);c=mix(c,vec3(.36,.34,.31),smoothstep(.45,.65,sl)*.6*(1.-forest));
 c=mix(vec3(dot(c,vec3(.33)))*vec3(.7,.75,.78),c,.35+.65*vT.y);diffuseColor.rgb=c;${Jr}`},"terr");for(let h=0;h<i-1;h+=u)for(let v=0;v<t-1;v+=u){const m=Math.min(u,t-1-v)+1,y=Math.min(u,i-1-h)+1,x=new Float32Array(m*y*3),p=new Float32Array(m*y*3),_=new Float32Array(m*y*2);let R=0;for(let S=0;S<y;S++)for(let b=0;b<m;b++,R++){const w=v+b,I=h+S,N=I*t+w;x[R*3]=s+w*a,x[R*3+1]=o[N],x[R*3+2]=-(r+I*a);const O=(o[I*t+Math.min(w+1,t-1)]-o[I*t+Math.max(w-1,0)])/(2*a),k=(o[Math.min(I+1,i-1)*t+w]-o[Math.max(I-1,0)*t+w])/(2*a),G=Math.hypot(O,1,k);p[R*3]=-O/G,p[R*3+1]=1/G,p[R*3+2]=k/G,_[R*2]=e[N],_[R*2+1]=l[N]}const E=new Uint32Array((m-1)*(y-1)*6);let P=0;for(let S=0;S<y-1;S++)for(let b=0;b<m-1;b++){const w=S*m+b;E.set([w,w+1,w+m,w+1,w+m+1,w+m],P),P+=6}const M=new St;M.setAttribute("position",new ht(x,3)),M.setAttribute("normal",new ht(p,3)),M.setAttribute("aT",new ht(_,2)),M.setIndex(new ht(E,1));const g=new gt(M,d);g.receiveShadow=!0,g.castShadow=!0,c.add(g)}return c}function qc(n,e,t,i){const s=new tn;for(const r of e){const a=new Int16Array(n,r.off,r.nv*3),o=new Uint32Array(n.slice(r.off+r.nv*6,r.off+r.nv*6+r.ni*4)),l=new Float32Array(r.nv*3),c=new Int8Array(r.nv*4);for(let h=0;h<r.nv;h++)l[h*3]=r.x*2e3+a[h*3]/10,l[h*3+1]=a[h*3+2]/10+i,l[h*3+2]=-(r.y*2e3+a[h*3+1]/10),c[h*4+1]=127;const u=new St;u.setAttribute("position",new ht(l,3)),u.setAttribute("normal",new ht(c,4,!0)),u.setIndex(new ht(o,1));const d=new gt(u,t);d.receiveShadow=!0,s.add(d)}return s}const Vx=()=>Pn(new nn({roughness:.9,side:Bt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{color:`float a=fb(vW.xz/6.),b=vn(vW.xz*1.7);diffuseColor.rgb=mix(vec3(.105,.108,.113),vec3(.17,.172,.175),a)*(.9+.2*b);${Jr}`,emi:"float nr=1.-smoothstep(.15,1.2,length(fwidth(vW.xz)));totalEmissiveRadiance+=uNight*(1.-uGhost)*mix(vec3(1.,.62,.28)*.035*(.5+vn(vW.xz/22.)),diffuseColor.rgb*vec3(1.,.80,.55)*.75,nr);"},"road"),Wx=()=>Pn(new nn({roughness:.12,metalness:0,side:Bt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{color:"diffuseColor.rgb=mix(vec3(.035,.075,.075),vec3(.06,.11,.10),fb(vW.xz/60.));"+Jr,norm:"{vec2 q=vW.xz/7.;float t=uTime*.25;float e=.08;float a=fb(q+t),b=fb(q+vec2(e,0)+t),c=fb(q+vec2(0,e)+t);vec3 wn=normalize(vec3((a-b)/e*.22,1.,(a-c)/e*.22));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}"},"water");function Xx(n,e,t){const i=new DataView(n),s=new tn,r=new Map,a=new Float32Array(t.w*t.h);let o=0;const l=Pn(new nn({roughness:.85,flatShading:!0,side:Bt}),{vh:"attribute vec4 aI;attribute vec2 aU;varying vec4 vI;varying vec2 vU;",vb:"vI=aI;vU=aU;",fh:"varying vec4 vI;varying vec2 vU;",color:`
 vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float ty=floor(vI.x),hs=fract(vI.x)*1.0101;float bh=vI.z-vI.y,hz=vW.y-vI.y;bool roof=vU.y<0.;float glass=0.,lit=0.;float px=length(fwidth(vW));
 vec3 wall=ty<.5?mix(vec3(.50,.33,.24),vec3(.66,.60,.52),hs):ty<1.5?mix(vec3(.80,.79,.76),vec3(.70,.67,.62),hs):ty<2.5?mix(vec3(.60,.57,.53),vec3(.47,.40,.35),hs):ty<3.5?mix(vec3(.42,.47,.52),vec3(.62,.63,.63),hs):ty<4.5?mix(vec3(.62,.38,.28),vec3(.72,.68,.60),hs):ty<5.5?mix(vec3(.55,.61,.66),vec3(.66,.67,.66),hs):mix(vec3(.60,.57,.52),vec3(.50,.50,.49),hs);
 if(roof){vec3 r=ty<.5?(hs<.20?vec3(.075,.20,.42):hs<.44?vec3(.17,.31,.20):hs<.62?vec3(.10,.115,.12):hs<.80?vec3(.42,.43,.42):hs<.91?vec3(.24,.085,.075):vec3(.50,.20,.10)):ty<1.5?vec3(.50,.51,.50):ty<5.5&&ty>4.5?(hs<.5?vec3(.18,.32,.45):vec3(.47,.49,.50)):(hs<.4?vec3(.14,.30,.23):vec3(.38,.38,.37));diffuseColor.rgb=r*(.82+.3*fb(vW.xz/3.5));${Jr}}
 else{float u=vU.x;float fh=ty<1.5?2.9:3.5;float nf=max(1.,floor(bh/fh+.3));fh=bh/nf;float cw=ty>2.5&&ty<3.5?1.6:ty>.5&&ty<1.5?3.6:2.8;float nc=max(1.,floor(vU.y/cw+.25));cw=vU.y/nc;vec2 c=vec2(u/cw,hz/fh),i=floor(c),f=fract(c);vec2 aa=fwidth(c)*.75+.001;vec2 lo=ty>2.5&&ty<3.5?vec2(.05,.16):ty>.5&&ty<1.5?vec2(.10,.26):vec2(.24,.30),hi=ty>2.5&&ty<3.5?vec2(.95,.92):ty>.5&&ty<1.5?vec2(.90,.84):vec2(.76,.80);
  vec2 s=smoothstep(lo-aa,lo+aa,f)*(1.-smoothstep(hi-aa,hi+aa,f));float win=s.x*s.y,avg=(hi.x-lo.x)*(hi.y-lo.y);float far=smoothstep(.35,1.1,max(aa.x,aa.y));win=mix(win,avg,far);if(ty>4.5&&ty<5.5)win*=.25;glass=win;if(vU.y<1.6)win=0.;float r=h2(i+floor(hs*999.)+floor(vU.y*7.));lit=win*mix(step(ty>2.5&&ty<3.5?.72:.55,r),.38,far);
  wall*=.90+.16*fb(vec2(u,vW.y)/5.);wall*=mix(.72,1.,smoothstep(0.,3.,hz));float band=smoothstep(.94-aa.y,.97,f.y)*(1.-far);wall*=1.-.22*band;vec3 gl=mix(vec3(.055,.075,.095),vec3(.12,.16,.19),r*(1.-far)+.4*far);diffuseColor.rgb=mix(wall,gl,win);}
 if(uSel.x>=0.&&abs(vI.w-uSel.x)<.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.75,1.),.65);`,rough:"roughnessFactor=mix(roughnessFactor,.12,glass);",emi:"totalEmissiveRadiance+=uNight*(1.-uGhost)*lit*mix(vec3(1.,.66,.33),vec3(.85,.93,1.),step(.75,hs))*.75;"},"bld");for(const d of e){const h=(d.x>>1)+"_"+(d.y>>1);let v=r.get(h);v||r.set(h,v={p:[],i:[],u:[],ix:[],ids:[]});let m=d.off;for(let y=0;y<d.n;y++,o++){const x=i.getUint16(m,1),p=i.getInt16(m+2,1)/10-.6,_=i.getInt16(m+4,1)/10,R=i.getUint8(m+6);m+=12;const E=[],P=[];for(let G=0;G<x;G++){const j=i.getUint16(m,1);m+=2,G&&P.push(E.length/2);for(let C=0;C<j;C++,m+=4)E.push(d.x*1e3+i.getInt16(m,1)/10,-(d.y*1e3+i.getInt16(m+2,1)/10))}m&1&&m++;const M=E.length/2,g=v.p.length/3,S=o,b=R+Math.abs(Math.sin(o*12.9898)*43758.5453%1)*.98;let w=0,I=0;for(let G=0;G<M;G++){const j=E[G*2],C=E[G*2+1];w+=j,I+=C,v.p.push(j,_,C),v.i.push(b,p+.6,_,S),v.u.push(0,-1)}for(const G of gx(E,P))v.ix.push(g+G);const N=[0,...P,M];for(let G=0;G<x;G++)for(let j=N[G];j<N[G+1];j++){const C=j+1<N[G+1]?j+1:N[G],F=E[j*2],H=E[j*2+1],Z=E[C*2],re=E[C*2+1],le=Math.hypot(Z-F,re-H),ue=v.p.length/3;v.p.push(F,_,H,Z,_,re,F,p,H,Z,p,re);for(let $=0;$<4;$++)v.i.push(b,p+.6,_,S),v.u.push($&1?le:0,le);v.ix.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2)}const O=Math.round((w/M-t.x0)/t.cell),k=Math.round((-I/M-t.y0)/t.cell);for(let G=-1;G<2;G++)for(let j=-1;j<2;j++){const C=(k+G)*t.w+O+j;a[C]!==void 0&&(a[C]=Math.min(1,a[C]+.035))}v.ids.push([S,d.x,d.y,y])}}const c=new Array(o);for(const d of r.values()){for(const[m,...y]of d.ids)c[m]=y;const h=new St;h.setAttribute("position",new ht(new Float32Array(d.p),3)),h.setAttribute("aI",new ht(new Float32Array(d.i),4)),h.setAttribute("aU",new ht(new Float32Array(d.u),2)),h.setIndex(new ht(new Uint32Array(d.ix),1)),h.computeBoundingSphere();const v=new gt(h,l);v.castShadow=v.receiveShadow=!0,s.add(v)}const u=new Tt({side:Bt,uniforms:{uCut:un.cut},vertexShader:"attribute vec4 aI;varying float i;varying vec3 vW;void main(){i=aI.w;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float i;varying vec3 vW;uniform vec4 uCut;void main(){"+ml+"float k=floor(i+.5)+1.;gl_FragColor=vec4(mod(k,256.),mod(floor(k/256.),256.),floor(k/65536.),255.)/255.;}"});return{grp:s,where:c,dens:a,pick:u,mat:l,N:o}}function qx(n,e,t){const i=e.w*e.h,s=new Uint8Array(n),r=new Uint8Array(i*2);for(let o=0;o<i;o++)r[o*2]=s[o],r[o*2+1]=s[i+o];const a=new Is(r,e.w,e.h,ri);return a.minFilter=Ei,a.magFilter=Xt,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,Qu.value=a,$u.value.set(t.x0,t.y0,1/(e.w*e.cell),1/(e.h*e.cell)),(o,l)=>{const c=Math.floor((o-t.x0)/e.cell),u=Math.floor((l-t.y0)/e.cell);return c<0||u<0||c>=e.w||u>=e.h?0:s[u*e.w+c]/255}}function Yx(n,e,t=[]){const i=new al(1,1),s=i.attributes.position;for(let d=0;d<s.count;d++){const h=.82+.3*Math.abs(Math.sin(s.getX(d)*9+s.getY(d)*7+s.getZ(d)*5));s.setXYZ(d,s.getX(d)*h,s.getY(d)*h*1.25+1,s.getZ(d)*h)}i.computeVertexNormals();const r=4e4,a=new Lr(i,Pn(new nn({roughness:1,flatShading:!0}),{vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;",color:"diffuseColor.rgb*=.75+.5*vn(vW.xz/1.3);"},"tree"),r),o=new He,l=new nt;a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.count=0;const c=(d,h)=>{const v=Math.sin(d*127.1+h*311.7)*43758.5453;return v-Math.floor(v)};let u=[1e9,1e9];return a.userData.update=(d,h,v)=>{if(v>3500){a.visible=!1;return}if(a.visible=!0,Math.hypot(d-u[0],h-u[1])<150)return;u=[d,h];let m=0;const y=1100,x=9;for(let p=Math.floor((d-y)/x);p<(d+y)/x;p++)for(let _=Math.floor((h-y)/x);_<(h+y)/x&&m<r;_++){const R=c(p,_),E=(p+R)*x,P=(_+c(_,p))*x;if(Math.hypot(E-d,P-h)>y||e(E,P)<.35+.5*c(p+7,_+3))continue;const M=n.at(E,P);if(t.some(S=>Math.hypot(E-S[0],P-S[1])<S[2]))continue;const g=2.2+c(p+5,_)*2.6;l.makeScale(g,g*1.15,g).setPosition(E,M-.4,-P),a.setMatrixAt(m,l),a.setColorAt(m,o.setHSL(.24+c(p,_+9)*.07,.36,.12+c(p+3,_)*.09)),m++}a.count=m,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)},a}function Kx(n){const e=new tn,t=Pn(new nn({roughness:1,side:Bt}),{vh:"attribute float aD;varying float vD;",vb:"vD=aD;",fh:"varying float vD;",color:"float n=fb(vec2(atan(vW.z-uCut.y,vW.x-uCut.x)*uCut.z,vD*3.)/2.),m=vn(vW.xz*1.5+vD*4.);vec3 c=vD<.35?vec3(.10,.10,.105):vD<.9?mix(vec3(.38,.35,.31),vec3(.29,.27,.24),m):mix(vec3(.36,.24,.14),vec3(.24,.16,.10),n+vD*.06);diffuseColor.rgb=c*(.75+.5*m);"},"pit");return t.onBeforeCompile=(i=>s=>{i(s),s.fragmentShader=s.fragmentShader.replace(ml,"")})(t.onBeforeCompile),e.userData.build=(i,s,r,a)=>{for(const x of[...e.children])x.geometry.dispose(),e.remove(x);const o=160,l=[],c=[],u=[];for(let x=0;x<=o;x++){const p=x/o*Math.PI*2,_=i+Math.cos(p)*r,R=s+Math.sin(p)*r,E=n.at(_,R);for(const P of[-.4,.34,.36,.9,.92,a])l.push(_,E-P,-R),c.push(P);if(x<o)for(let P=0;P<5;P++){const M=x*6+P;u.push(M,M+1,M+6,M+1,M+7,M+6)}}const d=(x,p,_)=>{const R=new St;R.setAttribute("position",new st(x,3)),R.setAttribute("aD",new st(p,1)),R.setIndex(_),R.computeVertexNormals();const E=new gt(R,t);E.receiveShadow=!0,e.add(E)};d(l,c,u);const h=[],v=[],m=[],y=24;for(let x=0;x<=y;x++)for(let p=0;p<=o;p++){const _=p/o*Math.PI*2,R=r*x/y,E=i+Math.cos(_)*R,P=s+Math.sin(_)*R;h.push(E,n.at(E,P)-a,-P),v.push(a)}for(let x=0;x<y;x++)for(let p=0;p<o;p++){const _=x*(o+1)+p;m.push(_,_+o+1,_+1,_+1,_+o+1,_+o+2)}d(h,v,m)},e}const Kt={uT:{value:0},uMode:{value:0},uFQ:{value:null},uTW:{value:1},uMix:{value:0},uPix:{value:1},uEx:{value:1},uAlpha:{value:1},uLam:{value:60},uTrue:{value:0},uSel:{value:-1},uBlk:{value:-1},uDim:{value:0},uMin:{value:0},uFar:{value:1e9}},Zx=`attribute vec3 iA,iB;attribute vec4 iD;attribute float iE;uniform sampler2D uFQ;uniform float uTW,uMix,uPix,uEx,uTrue,uSel,uBlk,uMin;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
void main(){vec2 uv=(vec2(mod(iE,uTW),floor(iE/uTW))+.5)/vec2(uTW,float(textureSize(uFQ,0).y));vec4 f=texture2D(uFQ,uv);float q=mix(f.x,f.y,uMix),p=mix(f.z,f.w,uMix);float dn=iD.x/1000.;vec3 d=iB-iA;float L=length(d);vec3 t=d/max(L,.001),s=normalize(cross(t,vec3(.0,1.,.0001))),u=cross(s,t);
vec3 c=mix(iA,iB,position.y);vec4 mv=modelViewMatrix*vec4(c,1.);float r=dn*.5*uEx;float mn=uPix*max(-mv.z,1.)*(.35+1.9*sqrt(dn));bool sel=abs(iE-uSel)<.5;vSel=sel?1.:0.;if(uTrue<.5)r=max(r,mn);else r=max(r,mn*.75);if(sel)r*=1.8;if(dn*1000.<uMin&&!sel)r=0.;
vec3 n=s*position.x+u*position.z;vec3 w=c+n*r+t*(position.y-.5)*r*.6;vS=iD.y+position.y*L;vA=atan(position.x,position.z);vQ=q;vV=q/3600./(.7854*dn*dn);vP=p;vDn=iD.x;vZ=iD.z;vC=mod(iD.w,2.);vIn=uBlk<-.5?1.:abs(floor(iD.w/2.)-1.-uBlk)<.5?1.:0.;vN=normalize(normalMatrix*n);vec4 m=modelViewMatrix*vec4(w,1.);vP3=-m.xyz;gl_Position=projectionMatrix*m;}`,jx=`uniform float uT,uMode,uAlpha,uLam,uDim,uTrue,uFar;varying float vS,vA,vQ,vV,vP,vDn,vZ,vSel,vIn,vC;varying vec3 vN,vP3;
vec3 ramp(float x){x=clamp(x,0.,1.)*4.;vec3 a=vec3(.16,.27,.62),b=vec3(.10,.56,.86),c=vec3(.20,.86,.80),d=vec3(.98,.87,.35),e=vec3(1.,.42,.18);return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,e,x-3.);}
vec3 hue(float h){return .55+.45*cos(6.283*(h*.618034+vec3(0.,.33,.67)));}
void main(){float fr=1.-smoothstep(uFar*.6,uFar,length(vP3));if(fr<.02&&vSel<.5)discard;float q=abs(vQ);vec3 c=uMode<.5?ramp(log(1.+q)/log(3000.)):uMode<1.5?ramp(vP/80.):uMode<2.5?ramp(vV<0.?-vV/1.2:vV/1.2):uMode<3.5?ramp(log(vDn/80.)/log(16.)):hue(vZ);
float sg=sign(vQ),sp=.35+.65*clamp(abs(vV)/.8,0.,1.);float ph=fract((vS-sg*uT*uLam*sp*.55)/uLam*sg+abs(vA)*.045);float mv=step(.02,q);float pl=smoothstep(.0,.62,ph)*(1.-smoothstep(.62,.72,ph))*mv;
vec3 N=normalize(vN),E=normalize(vP3);float df=max(dot(N,normalize(vec3(.35,.85,.4))),0.),rim=pow(1.-max(dot(N,E),0.),2.5),spc=pow(max(dot(reflect(-E,N),normalize(vec3(.35,.85,.4))),0.),40.);
c=pow(c,vec3(1.7));vec3 o=c*(.38+.5*df)+c*pl*1.15+vec3(.6,.85,1.)*pl*pl*pl*.38+rim*c*.3+spc*.3;if(vC>.5)o=vec3(.75,.25,.22)*(.35+.6*df);if(vSel>.5)o=mix(o,vec3(1.),.45);float a=uAlpha;if(vIn<.5){o=mix(o,vec3(dot(o,vec3(.33)))*.35,uDim);a*=mix(1.,.35,uDim);}
gl_FragColor=vec4(o,a*fr);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,Jx=()=>{const e=[],t=[];for(let i=0;i<=8;i++){const s=i/8*Math.PI*2;if(e.push(Math.sin(s),0,Math.cos(s),Math.sin(s),1,Math.cos(s)),i<8){const r=i*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}}return{p:e,ix:t}};function Qx(n,e){const t=n.n+e.length,i=Jx();let s=0;for(let b=0;b<n.n;b++)s+=Math.max(n.cnt[b]-1,0);for(const b of e)s+=b.pts.length-1;const r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s*4),l=new Float32Array(s);let c=0;const u=(b,w,I,N,O,k,G)=>{r.set([b[0],b[2],-b[1]],c*3),a.set([w[0],w[2],-w[1]],c*3),o.set([I,N,O,k],c*4),l[c]=G,c++};for(let b=0;b<n.n;b++){let w=0;for(let I=n.off[b];I<n.off[b+1]-1;I++){const N=n.xyz.subarray(I*3,I*3+3),O=n.xyz.subarray(I*3+3,I*3+6);u(N,O,n.dn[b],w,n.zone[b],n.closed[b]+2*(n.blk[b]+1),b),w+=Math.hypot(N[0]-O[0],N[1]-O[1])}}const d=c;e.forEach((b,w)=>{let I=0;for(let N=0;N<b.pts.length-1;N++){const O=b.pts[N],k=b.pts[N+1];u(O,k,b.dn,I,b.plant==="deoknam"?31:32,0,n.n+w),I+=Math.hypot(O[0]-k[0],O[1]-k[1])}});const h=512,v=Math.ceil(t/h),m=new Float32Array(h*v*4),y=new Is(m,h,v,_n,Zt);y.needsUpdate=!0,Kt.uFQ.value=y,Kt.uTW.value=h;const x=(b,w,I)=>{const N=new zf;N.setAttribute("position",new st(i.p,3)),N.setIndex(i.ix);const O=(G,j)=>new As(G.subarray(b*j,w*j),j);N.setAttribute("iA",O(r,3)),N.setAttribute("iB",O(a,3)),N.setAttribute("iD",O(o,4)),N.setAttribute("iE",O(l,1)),N.instanceCount=w-b;const k=new gt(N,new Tt({uniforms:{...Kt,uAlpha:I},vertexShader:Zx,fragmentShader:jx,transparent:!0,depthWrite:!0}));return k.frustumCulled=!1,k},p={value:1};Kt.uAlpha=p;const _=x(0,d,p),R=x(d,c,p);R.renderOrder=1;let E=null;const P=new Map;return{dist:_,trans:R,hour:(b,w)=>{const I=Math.floor(b)%24,N=(I+1)%24;Kt.uMix.value=b-Math.floor(b);const O=I+"|"+[...P.values()].map(k=>k.k).join();if(O!==E){E=O;for(let k=0;k<n.n;k++){const G=k*4;m[G]=_r(n.q[I*n.n+k]),m[G+1]=_r(n.q[N*n.n+k]),m[G+2]=n.p[I*n.n+k]/2,m[G+3]=n.p[N*n.n+k]/2}for(const{s:k}of P.values())k.e.forEach((G,j)=>{G>=0&&(m[G*4]=_r(k.q[I][j]),m[G*4+1]=_r(k.q[N][j]))});e.forEach((k,G)=>{const j=(n.n+G)*4;m[j]=m[j+1]=k.q,m[j+2]=m[j+3]=60}),y.needsUpdate=!0}},val:(b,w)=>{const I=b*4,N=Kt.uMix.value;return{q:m[I]*(1-N)+m[I+1]*N,p:m[I+2]*(1-N)+m[I+3]*N}},pick:(b,w,I,N,O,k,G,j)=>{const C=new K,F=new K;let H=9,Z=-1;for(let re=0;re<c;re++){if(Math.abs(r[re*3]-k)>j||Math.abs(r[re*3+2]-G)>j||(C.set(r[re*3],r[re*3+1],r[re*3+2]).project(b),F.set(a[re*3],a[re*3+1],a[re*3+2]).project(b),C.z>1||F.z>1))continue;const le=(C.x+1)*N/2,ue=(1-C.y)*O/2,$=(F.x+1)*N/2,de=(1-F.y)*O/2,pe=($-le)**2+(de-ue)**2,Me=pe?Math.min(1,Math.max(0,((w-le)*($-le)+(I-ue)*(de-ue))/pe)):0,se=Math.hypot(le+Me*($-le)-w,ue+Me*(de-ue)-I);se<H&&(H=se,Z=l[re])}return Z},ov:P,segs:c}}function $x(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new St;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0,v=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),v++}if(v!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const v=n[h].index;for(let m=0;m<v.count;++m)d.push(v.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Yc(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const v=[];for(let y=0;y<a[u].length;++y)v.push(a[u][y][h]);const m=Yc(v);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Yc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?Zt:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new ht(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,v=u.count;h<v;h++)for(let m=0;m<t;m++){const y=u.getComponent(h,m);o.setComponent(h+d,m,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const ev=new Float64Array(1);new Int32Array(ev.buffer);const $t=1e3,Uo=.52;function tv(n,e){const t=new DataView(n),i=[],s=new Map;let r=0,a=e.n*32;for(let o=0;o<e.n;o++,r+=32){const l=t.getUint16(r+8,1),c={x:t.getFloat32(r,1),y:t.getFloat32(r+4,1),n:l,rn:t.getUint16(r+10,1),nl:t.getUint8(r+12),mot:t.getUint8(r+13),f:[t.getUint8(r+14),t.getUint8(r+15)],g:[t.getUint8(r+16),t.getUint8(r+17)],sw:t.getUint8(r+18)/20,cw:t.getUint8(r+19)/5,nb:[0,1,2,3,4,5].map(_=>t.getUint16(r+20+_*2,1))},u=c.p=new Float32Array(l*2),d=c.l=new Float32Array(l),h=c.r=new Float32Array(l),v=c.s=new Float32Array(l);let m=0,y=0;for(let _=0;_<l;_++,a+=6)m+=t.getInt16(a,1),y+=t.getInt16(a+2,1),u[_*2]=c.x+m/50,u[_*2+1]=c.y+y/50,d[_]=t.getUint8(a+4)/5,h[_]=t.getUint8(a+5)/5,_&&(v[_]=v[_-1]+Math.hypot(u[_*2]-u[_*2-2],u[_*2+1]-u[_*2-1]));c.len=v[l-1],c.len<36&&(c.f=[0,0]);const x=(l>>1)*2,p=Math.floor(u[x]/$t)+"_"+Math.floor(u[x+1]/$t);s.has(p)||s.set(p,[]),s.get(p).push(c),i.push(c)}return{E:i,tiles:s}}const yr=(n,e,t)=>{e=Math.min(Math.max(e,0),n.len);let i=1;for(;i<n.n-1&&n.s[i]<e;)i++;const s=n.p,r=i*2,a=n.s[i]-n.s[i-1]||1,o=(e-n.s[i-1])/a,l=(s[r]-s[r-2])/a,c=(s[r+1]-s[r-1])/a;return{x:s[r-2]+(s[r]-s[r-2])*o+c*t,y:s[r-1]+(s[r+1]-s[r-1])*o-l*t,dx:l,dy:c}},nv=`float gF=1.;
float lnw(float x,float w,float a){return (1.-smoothstep(w*.5-a*.5,w*.5+a*.5+.0001,abs(x)))*min(1.,w/max(a,.0001));}
float ln(float x,float w){return lnw(x,w,fwidth(x));}
float bx(vec2 p,vec2 h){vec2 d=abs(p)-h,a=vec2(gF);vec2 s=1.-smoothstep(-a*.5,a*.5+.0001,d);return s.x*s.y;}
float tri(vec2 p,float w,float h){float e=max(abs(p.x)*h/w+p.y-h,-p.y);float a=gF*1.4;return 1.-smoothstep(-a,a+.0001,e);}
float arS(vec2 p){return max(bx(p-vec2(0.,1.5),vec2(.09,1.5)),tri(p-vec2(0.,2.9),.42,1.7));}
float arT(vec2 p,float d){p.x*=d;float s=max(bx(p-vec2(0.,1.2),vec2(.09,1.2)),bx(p-vec2(.3,2.4),vec2(.36,.14)));vec2 q=vec2(p.y-2.4,p.x-.6);return max(s,tri(q,.72,.75));}`,iv=()=>Pn(new nn({roughness:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{vh:"attribute vec4 aR;attribute vec4 aS;varying vec4 vR;varying vec4 vS;",vb:"vR=aR;vS=aS;",fh:"varying vec4 vR;varying vec4 vS;float gMk=0.,gLamp=0.;"+nv,color:`
 // vR: u, s, 길이, 차도 반폭 / vS: 차로 수, 자동차전용, 깃발(시작+끝*4), 보도 폭
 float u=vR.x,s=vR.y,len=vR.z,hw=vR.w,nl=floor(vS.x+.5),lw=(hw-.35)*2./nl,au=abs(u);float fl=floor(vS.z+.5),f0=mod(fl,4.),f1=floor(fl/4.);bool mot=vS.y>.5;float px=max(fwidth(u),fwidth(s));gF=px;float fade=1.-smoothstep(1.2,5.,px);
 float a=fb(vW.xz/6.),b=vn(vW.xz*1.7);vec3 asp=mix(vec3(.105,.108,.113),vec3(.17,.172,.175),a)*(.9+.2*b);
 float d0=s,d1=len-s;float side=step(0.,u);float dStop=mix(d0,d1,side),fe=mix(f0,f1,side);bool cr=fe>.5;bool cr0=f0>.5,cr1=f1>.5;
 float fu=fwidth(u),fs=fwidth(s);float lane=min(floor(au/lw),nl*.5-1.),lu=au-(lane+.5)*lw;asp*=1.-.13*exp(-pow((abs(lu)-.8)/.28,2.))*fade+.05*exp(-pow(lu/.35,2.))*fade;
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
 vec3 c=mix(asp,vec3(.78,.78,.75),ww*wear);c=mix(c,vec3(.80,.50,.06),wy*wear);
 if(au>hw&&vS.w>.4){vec2 q=vec2(u*2.5,s*2.5);q.x+=.5*mod(floor(q.y),2.);vec2 g=abs(fract(q)-.5);float j=smoothstep(.5-.05-fwidth(q.x),.5,g.x)+smoothstep(.45-fwidth(q.y),.5,g.y);j*=1.-smoothstep(.06,.25,px);float hh=h2(floor(q));
  vec3 pv=mix(vec3(.37,.35,.33),vec3(.44,.40,.36),mix(hh,.5,smoothstep(.08,.4,px)))*(.88+.22*fb(vW.xz/4.));pv*=1.-.28*j;float cb=1.-smoothstep(.2,.24+fwidth(u),au-hw);float ta=ln(au-hw-.75,.3)*(1.-smoothstep(4.,9.,min(cr0?d0:99.,cr1?d1:99.)));pv=mix(pv,vec3(.66,.52,.12),ta*.8);c=mix(pv,vec3(.55,.55,.53),cb);gMk=0.;}
 else if(au>hw)c=asp*1.12;
 if(vS.w>1.9||mot){float sp=mot?40.:34.;float z=abs(mod(s+sp*.5*step(0.,-u),sp)-sp*.5);gLamp=exp(-(z*z+pow(au-hw*.72,2.))/95.);}
 diffuseColor.rgb=c;`,rough:"roughnessFactor=mix(roughnessFactor,.6,gMk);",emi:"totalEmissiveRadiance+=uNight*(1.-uGhost)*diffuseColor.rgb*vec3(1.,.80,.55)*(gLamp*2.6+.10);"},"lane");function sv(n,e){const t=[],i=[],s=[],r=[],a=[];for(const l of n){const c=Math.max(l.cw,2.6),u=l.nl,d=(l.f[0]&3)+(l.f[1]&3)*4;let h=0;const v=Math.max(...l.l)+Math.max(...l.r);h=Math.max(3,Math.ceil(v/5)+1),h%2===0&&h++;for(let m=0;m<l.n;m++){const y=Math.max(m-1,0),x=Math.min(m+1,l.n-1),p=l.p[m*2],_=l.p[m*2+1];let R=l.p[x*2]-l.p[y*2],E=l.p[x*2+1]-l.p[y*2+1];const P=Math.hypot(R,E)||1;R/=P,E/=P;const M=t.length/3;for(let g=0;g<h;g++){const S=g/(h-1)*2-1,b=S<0?S*Math.max(l.l[m],c*.8):S*Math.max(l.r[m],c*.8),w=p+E*b,I=_-R*b;t.push(w,e.at(w,I)+Uo,-I),i.push(b,l.s[m],l.len,c),s.push(u,l.mot,d,l.sw),r.push(0,127,0,0)}if(m)for(let g=0;g<h-1;g++){const S=M+g,b=S-h;a.push(b,b+1,S,b+1,S+1,S)}}}const o=new St;return o.setAttribute("position",new ht(new Float32Array(t),3)),o.setAttribute("normal",new ht(new Int8Array(r),4,!0)),o.setAttribute("aR",new ht(new Float32Array(i),4)),o.setAttribute("aS",new ht(new Float32Array(s),4)),o.setIndex(new ht(new Uint32Array(a),1)),o}const es=(n,e,t,i=0,s=0,r=0)=>new li(n,e,t).toNonIndexed().translate(i,s,r),Rn=(n,e,t,i=0,s=0,r=0,a=10)=>new ti(n,e,t,a).toNonIndexed().translate(i,s,r),Rt=(n,e)=>{const t=n.attributes.position.count,i=new Float32Array(t*3),s=new He(e);for(let r=0;r<t;r++)s.toArray(i,r*3);return n.setAttribute("color",new ht(i,3)),n.deleteAttribute("uv"),n},Us=(n,e)=>(n.setAttribute("aL",new ht(new Float32Array(n.attributes.position.count).fill(e),1)),n),Ri=n=>$x(n.map(e=>(e.attributes.aL||Us(e,-1),e))),rv=()=>{const n=[Rt(es(1.5,.44,.22),1316634),Rt(es(1.62,.56,.03,0,0,-.13),1777442)];return[-.54,-.18,.18,.54].forEach((e,t)=>{n.push(Us(Rt(new sl(.145,18).toNonIndexed().translate(e,0,.115),16777215),t));const i=new ti(.17,.17,.2,14,1,!0,-Math.PI/2,Math.PI).toNonIndexed().rotateX(Math.PI/2).translate(e,0,.2);n.push(Rt(i,1053204))}),Ri(n)},av=()=>{const n=[Rt(es(.34,.74,.2,0,2.75,0),1316634)];return n.push(Us(Rt(new ci(.25,.28).toNonIndexed().translate(0,2.92,.105),16777215),4),Us(Rt(new ci(.25,.28).toNonIndexed().translate(0,2.58,.105),16777215),5)),n.push(Rt(Rn(.05,.06,3.2,0,1.6,-.14),9278617)),Ri(n)},ov=()=>Ri([Rt(Rn(.11,.16,6.6,0,3.3,0,14),9278617),Rt(Rn(.24,.26,.3,0,.15,0,14),7305084),Rt(es(.42,.75,.3,0,1.45,.02),7041912)]),lv=()=>Ri([Rt(Rn(.055,.095,1).rotateZ(-Math.PI/2).translate(.5,0,0),9278617)]),cv=()=>Ri([Rt(Rn(.07,.12,8.6,0,4.3,0,12),8357772),Rt(Rn(.19,.21,.4,0,.2,0,12),7041912),Rt(Rn(.045,.06,2.3).rotateZ(Math.PI/2-.12).translate(1.1,8.72,0),8357772),Rt(es(.85,.1,.3,2.25,8.86,0),5594466),Us(Rt(es(.7,.03,.24,2.25,8.8,0),16777215),6)]),uv=()=>Ri([Rt(Rn(.035,.035,2.9,0,1.45,0,8),10133925)]),hv=()=>Ri([Rt(Rn(.14,.19,7,0,3.5,0,14),9278617),Rt(Rn(.28,.3,.35,0,.17,0,14),7305084)]),fv=n=>Pn(new nn({vertexColors:!0,roughness:.5,metalness:.35,side:Bt}),{vh:"attribute float aL;attribute vec2 aP;varying float vL;varying vec2 vP;varying vec3 vO;",vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;vL=aL;vP=aP;vO=position;",fh:"varying float vL;varying vec2 vP;varying vec3 vO;vec3 gE=vec3(0.);",color:`{int L=int(floor(vL+.5));if(vL>-.5){float g=floor(vP.x+.5),t=mod(uTime+vP.y,120.);float ph=mod(t-g*60.+120.,120.);
  // 한 방향 60초: 직진 초록 38초, 좌회전 화살표 14초, 노랑 3초, 나머지 빨강
  bool gr=ph<38.,ar=ph>=38.&&ph<52.,ye=ph>=52.&&ph<55.,re=!(gr||ye);vec3 off=vec3(.05),c=off;
  if(L==0)c=re?vec3(1.,.06,.03):off*vec3(1.6,.4,.4);else if(L==1)c=ye?vec3(1.,.62,.05):off*vec3(1.6,1.2,.4);
  else if(L==2){vec2 q=vec2(-(vO.x-.18),vO.y);float m=max(step(abs(q.y),.022)*step(abs(q.x),.09),step(abs(q.x-.05)+abs(q.y)*1.,.055));c=ar&&m>.5?vec3(.05,1.,.45):off*.7;}
  else if(L==3)c=gr?vec3(.05,1.,.5):off*vec3(.4,1.4,.8);
  else if(L==4||L==5){float o=mod(ph+60.,120.);bool w=o<30.;bool bl=o>16.&&fract(uTime)>.5;vec2 q=vec2(vO.x,vO.y-(L==4?2.92:2.58));float m=max(step(length(q-vec2(0.,.085)),.03),max(step(abs(q.x),.035)*step(abs(q.y-.0),.055),step(abs(abs(q.x)-(L==5?.028+max(0.,-q.y)*.3:.02)),.014)*step(abs(q.y+.07),.05)));c=m>.5&&(L==4?!w:w&&!bl)?(L==4?vec3(1.,.08,.04):vec3(.05,1.,.45)):vec3(.02);}
  else c=mix(vec3(.75),vec3(1.,.86,.62),uNight);
  diffuseColor.rgb=c;gE=L==6?c*uNight*4.:c*step(.3,max(c.r,max(c.g,c.b)))*mix(1.1,2.2,uNight);}}`,emi:"totalEmissiveRadiance+=gE*(1.-uGhost*.6);"},n),dv=512,pv=256,Jn=8,Xr=16;function mv(){const n=document.createElement("canvas");n.width=dv*Jn/2,n.height=pv*Xr/2;const e=n.getContext("2d"),t=new Eu(n);t.colorSpace=en,t.anisotropy=8;const i=n.width/Jn,s=n.height/Xr;return{c:n,x:e,t,w:i,h:s}}const gv='"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif',br=(n,e,t,i,s=700)=>{do{if(n.font=`${s} ${i}px ${gv}`,n.measureText(e).width<=t)break;i-=1}while(i>8);return i},Na=(n,e,t,i,s,r)=>{n.beginPath(),n.roundRect(e,t,i,s,r)},Er=n=>n.replace(/-?beon-gil/,"beon-gil"),eh={dir(n,e,t,i){n.fillStyle="#0b5a34",i.mot||(n.fillStyle="#0a4a9c"),Na(n,0,0,e,t,8),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,Na(n,5,5,e-10,t-10,6),n.stroke(),n.fillStyle=n.strokeStyle="#fff",n.textAlign="center",n.textBaseline="middle";const s=e/2,r=i.l,a=i.a,o=i.r;n.lineWidth=9,n.lineCap="butt",n.beginPath(),n.moveTo(s,t-10),n.lineTo(s,a?t*.52:t*.66),n.stroke();const l=(u,d,h)=>{n.save(),n.translate(u,d),n.rotate(h),n.beginPath(),n.moveTo(0,-13),n.lineTo(11,5),n.lineTo(-11,5),n.fill(),n.restore()};a&&l(s,t*.5,0),r&&(n.beginPath(),n.moveTo(s+4,t*.7),n.lineTo(s-20,t*.7),n.stroke(),l(s-24,t*.7,-Math.PI/2)),o&&(n.beginPath(),n.moveTo(s-4,t*.7),n.lineTo(s+20,t*.7),n.stroke(),l(s+24,t*.7,Math.PI/2));const c=(u,d,h,v)=>{br(n,u.ko,v,23),n.fillText(u.ko,d,h),br(n,Er(u.en),v,12,500),n.fillText(Er(u.en),d,h+20)};a&&c(a,s,t*.2,e*.6),r&&c(r,(s-38)/2+4,t*.66,s-50),o&&c(o,e-(s-38)/2-4,t*.66,s-50)},name(n,e,t,i){n.fillStyle="#0a4a9c";const s=t*.18,r=t*.64;n.beginPath(),n.moveTo(4,s),n.lineTo(e-28,s),n.lineTo(e-4,s+r/2),n.lineTo(e-28,s+r),n.lineTo(4,s+r),n.closePath(),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",br(n,i.ko,e-60,40),n.fillText(i.ko,e/2-10,t*.43),br(n,Er(i.en),e-60,15,500),n.fillText(Er(i.en),e/2-10,t*.68)},spd(n,e,t,i){n.beginPath(),n.arc(e/2,t/2,t*.48,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(e/2,t/2,t*.42,0,7),n.lineWidth=t*.11,n.strokeStyle="#d3121b",n.stroke(),n.fillStyle="#111",n.textAlign="center",n.textBaseline="middle",n.font=`800 ${i.v>99?t*.4:t*.5}px Arial,sans-serif`,n.fillText(i.v,e/2,t*.53)},walk(n,e,t){const i=e/2;n.fillStyle="#0a4a9c",n.beginPath(),n.moveTo(i,2),n.lineTo(i+t*.48,t*.42),n.lineTo(i+t*.48,t-3),n.lineTo(i-t*.48,t-3),n.lineTo(i-t*.48,t*.42),n.closePath(),n.fill(),n.fillStyle="#fff",n.beginPath(),n.moveTo(i,t*.16),n.lineTo(i+t*.36,t*.86),n.lineTo(i-t*.36,t*.86),n.fill(),n.strokeStyle="#111",n.fillStyle="#111",n.beginPath(),n.arc(i+1,t*.36,t*.045,0,7),n.fill(),n.lineWidth=t*.055,n.lineCap="round",n.beginPath(),n.moveTo(i,t*.43),n.lineTo(i-2,t*.6),n.lineTo(i-t*.09,t*.78),n.moveTo(i-2,t*.6),n.lineTo(i+t*.08,t*.78),n.moveTo(i-t*.1,t*.55),n.lineTo(i,t*.45),n.lineTo(i+t*.1,t*.54),n.stroke()},child(n,e,t,i){n.fillStyle="#f4c414",Na(n,e/2-t*.48,2,t*.96,t-4,8),n.fill(),eh.spd(n,e,t,i)}};function xv(n,e,t){const i=new tn,s=new tn,r=new tn;i.add(s,r);const a=iv(),o=new Map,l=b=>b===65535?null:{ko:e.names[b],en:e.en[b]||""},c=mv(),u=fv("stm"),d={head:[rv(),1600],ped:[av(),1600],pole:[ov(),800],arm:[lv(),1e3],lamp:[cv(),1600],sp:[uv(),1200],gant:[hv(),200]},h={};for(const b in d){const[w,I]=d[b],N=new Lr(w,u,I);w.setAttribute("aP",new As(new Float32Array(I*2),2)),N.count=0,N.frustumCulled=!1,N.castShadow=!0,N.receiveShadow=!0,h[b]=N,r.add(N)}const v=Jn*Xr,m=new ci(1,1),y=Pn(new nn({map:c.t,alphaTest:.5,roughness:.45}),{vh:"attribute vec4 aUV;varying vec2 vQ;",vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;vQ=aUV.xy+uv*aUV.zw;",fh:"varying vec2 vQ;",color:"",emi:"totalEmissiveRadiance+=diffuseColor.rgb*(.05+uNight*.55)*(1.-uGhost*.6);"},"sgn"),x=y.onBeforeCompile;y.onBeforeCompile=b=>{x(b),b.fragmentShader=b.fragmentShader.replace("#include <map_fragment>","diffuseColor*=texture2D(map,vQ);")};const p=new Lr(m,y,2400);m.setAttribute("aUV",new As(new Float32Array(2400*4),4)),p.count=0,p.frustumCulled=!1,p.castShadow=!1,r.add(p);const _=new Lr(new ci(1,1).rotateY(Math.PI),Pn(new nn({color:8160393,roughness:.6,metalness:.3}),{vb:"vW=(instanceMatrix*vec4(position,1.)).xyz;"},"sgb"),2400);_.count=0,_.frustumCulled=!1,r.add(_);const R=new nt,E=new nt,P=new K;let M=new Map;const g=(b,w)=>{const N={},O=[];for(const F in h)N[F]=0;let k=0,G=0;M=new Map,c.x.clearRect(0,0,c.c.width,c.c.height);const j=(F,H,Z,re,le,ue=0,$=0,de=1,pe=1,Me=1)=>{const se=h[F];if(N[F]>=se.instanceMatrix.count)return;const Ee=N[F]++;R.makeRotationY(le).scale(P.set(de,pe,Me)).setPosition(H,re,-Z),se.setMatrixAt(Ee,R),se.geometry.attributes.aP.setXY(Ee,ue,$)},C=(F,H,Z,re,le,ue,$,de,pe=1)=>{if(k>=2400)return;const Me=F+JSON.stringify(H);let se=M.get(Me);if(se===void 0){if(M.size>=v)return;se=M.size,M.set(Me,se);const me=se%Jn*c.w,Ve=Math.floor(se/Jn)*c.h;c.x.save(),c.x.translate(me+2,Ve+2),eh[F](c.x,c.w-4,c.h-4,H),c.x.restore()}const Ee=F==="spd"||F==="walk"||F==="child",Fe=se%Jn,ce=Math.floor(se/Jn),Ce=1/Jn,Pe=1/Xr,Ne=Ee?.5:1;m.attributes.aUV.setXYZW(k,Fe*Ce+Ce*(1-Ne)/2+4e-4,1-(ce+1)*Pe+6e-4,Ce*Ne-8e-4,Pe-.0012),R.makeRotationY(ue).scale(P.set($,de,1)).setPosition(Z,le,-re),p.setMatrixAt(k++,R),pe&&!Ee?(E.makeTranslation(-Math.sin(ue)*.03,0,-Math.cos(ue)*.03).multiply(R),_.setMatrixAt(G++,E)):pe&&(E.makeRotationY(ue).scale(P.set($*.62,de*.62,1)).setPosition(Z-Math.sin(ue)*.02,le,-re-Math.cos(ue)*.02),_.setMatrixAt(G++,E))};for(let F=Math.floor((b-650)/$t)-1;F<=(b+650)/$t+1;F++)for(let H=Math.floor((w-650)/$t)-1;H<=(w+650)/$t+1;H++)for(const Z of n.tiles.get(F+"_"+H)||[]){let re=1e9;for(let le=0;le<Z.n;le+=2)re=Math.min(re,Math.hypot(Z.p[le*2]-b,Z.p[le*2+1]-w));re<650&&O.push([re,Z])}O.sort((F,H)=>F[0]-H[0]);for(const[,F]of O){const H=Math.max(F.cw,2.6),Z=F.nl,re=F.sw>1.9||F.mot;for(const le of[0,1]){const ue=F.f[le],$=le?1:-1,de=ce=>le?F.len-ce:ce;if(F.len<16)continue;const pe=(ce,Ce)=>{const Pe=yr(F,de(ce),Ce*$);return Pe.dx*=$,Pe.dy*=$,Pe.z=t.at(Pe.x,Pe.y)+Uo,Pe},Me=ce=>Math.atan2(-ce.dx,ce.dy),se=F.g[le]&1,Ee=(F.g[le]>>1)*2,Fe=H+Math.min(.9,Math.max(F.sw*.4,.35));if(ue&2){const ce=pe(.6,Fe),Ce=Me(ce),Pe=Math.min(Math.max(H-.6,3),Z>5?11:7.5);j("pole",ce.x,ce.y,ce.z,Ce),j("arm",ce.x,ce.y,ce.z+6.2,Ce+Math.PI,0,0,Pe,1,1);const Ne=Z>5?[Pe-.7,Pe*.52]:[Pe-.7];for(const me of Ne){const Ve=ce.x-ce.dy*me,ft=ce.y+ce.dx*me;j("head",Ve,ft,ce.z+5.82,Ce,se,Ee)}C("name",l(F.rn),ce.x-ce.dy*.95,ce.y+ce.dx*.95,ce.z+4.5,Ce,1.7,.85);for(const me of[1,-1]){const Ve=pe(3,me*Fe),ft=Ve.dy*-me,we=-Ve.dx*-me;j("ped",Ve.x,Ve.y,Ve.z,Math.atan2(ft,-we),se,Ee)}}else if(ue&1)for(const ce of[1])for(const Ce of[5.6]){const Pe=pe(Ce,ce*Fe),Ne=Me(Pe);j("sp",Pe.x,Pe.y,Pe.z,Ne),C("walk",{},Pe.x-Math.sin(Ne)*-.06,Pe.y-Math.cos(Ne)*.06,Pe.z+2.6,Ne,.72,.72)}if(ue&2&&Z>3&&F.len>110){const ce=pe(Math.min(75,F.len*.6),Fe),Ce=Me(ce),Pe=Math.min(H*.62,7),Ne=le*3,me={l:l(F.nb[Ne]),a:l(F.nb[Ne+1]),r:l(F.nb[Ne+2]),mot:0};if(me.l||me.a||me.r){j("gant",ce.x,ce.y,ce.z,Ce),j("arm",ce.x,ce.y,ce.z+6.7,Ce+Math.PI,0,0,Pe,1.3,1.3),j("arm",ce.x,ce.y,ce.z+5.7,Ce+Math.PI,0,0,Pe,1.1,1.1);const Ve=Pe-1.9,ft=ce.x-ce.dy*Ve,we=ce.y+ce.dx*Ve;C("dir",me,ft+Math.sin(Ce)*.14,we-Math.cos(Ce)*.14,ce.z+6.2,Ce,3.9,1.95)}}if(F.len>70){const ce=pe(F.len*.5+10,Fe),Ce=Me(ce),Pe=F.mot?80:Z>3?50:30;j("sp",ce.x,ce.y,ce.z,Ce),C("spd",{v:Pe},ce.x+Math.sin(Ce)*.06,ce.y-Math.cos(Ce)*.06,ce.z+2.6,Ce,.66,.66)}}if(re){const le=F.mot?40:34;for(const ue of[1,-1])for(let $=le*.5+(ue<0?le*.5:0);$<F.len-3;$+=le){if($<9)continue;const de=yr(F,$,ue*(H+(F.mot?.6:.55)));j("lamp",de.x,de.y,t.at(de.x,de.y)+Uo,Math.atan2(-de.dx*ue,de.dy*ue)+Math.PI)}}}for(const F in h)h[F].count=N[F],h[F].instanceMatrix.needsUpdate=!0,h[F].geometry.attributes.aP.needsUpdate=!0;p.count=k,_.count=G,p.instanceMatrix.needsUpdate=_.instanceMatrix.needsUpdate=!0,m.attributes.aUV.needsUpdate=!0,c.t.needsUpdate=!0,i.userData.n={...N,sign:k,slots:M.size}};let S=[1e9,1e9];return i.userData.update=(b,w,I)=>{let N=!1;if(r.visible=I<1700,s.visible=I<7e3,I<7e3){const O=Math.min(2600,900+I*.9),k=Math.floor(b/$t),G=Math.floor(w/$t),j=Math.ceil(O/$t);let C=[];for(let F=k-j;F<=k+j;F++)for(let H=G-j;H<=G+j;H++){const Z=F+"_"+H;if(!o.has(Z)&&n.tiles.has(Z)){const re=Math.hypot((F+.5)*$t-b,(H+.5)*$t-w);re<O+$t*.7&&C.push([re,Z])}}C.sort((F,H)=>F[0]-H[0]);for(const[,F]of C.slice(0,3)){const H=new gt(sv(n.tiles.get(F),t),a);H.receiveShadow=!0,s.add(H),o.set(F,H),N=!0}if(o.size>90)for(const[F,H]of o){const[Z,re]=F.split("_").map(Number);Math.hypot((Z+.5)*$t-b,(re+.5)*$t-w)>4800&&(s.remove(H),H.geometry.dispose(),o.delete(F))}}return r.visible&&Math.hypot(b-S[0],w-S[1])>120&&(S=[b,w],g(b,w),N=!0),N},i.userData.cross=(b,w)=>{let I=null,N=1e9;for(const O of n.E)for(const k of[0,1]){if(!(O.f[k]&2)||O.nl<4||O.len<60)continue;const G=yr(O,k?O.len:0,0),j=Math.hypot(G.x-b,G.y-w)-Math.min(O.nl,8)*60;if(j<N){N=j;const C=yr(O,k?O.len-14:14,(k?1:-1)*O.cw*.3),F=k?1:-1;I={x:C.x,y:C.y,az:Math.atan2(-C.dx*F,C.dy*F),name:e.names[O.rn]}}}return I},i}const vv={a:"에이",b:"비",c:"씨",d:"디",e:"이",f:"에프",g:"지",h:"에이치",i:"아이",j:"제이",k:"케이",l:"엘",m:"엠",n:"엔",o:"오",p:"피",q:"큐",r:"알",s:"에스",t:"티",u:"유",v:"브이",w:"더블유",x:"엑스",y:"와이",z:"제트"},Kc={영:0,공:0,일:1,이:2,삼:3,사:4,오:5,육:6,륙:6,칠:7,팔:8,구:9},Zc={십:10,백:100,천:1e3},Io=n=>/[십백천]/.test(n)?[...n].reduce((e,t)=>t in Zc?[e[0]+(e[1]||1)*Zc[t],0]:[e[0],Kc[t]],[0,0]).reduce((e,t)=>e+t):+[...n].map(e=>Kc[e]).join(""),Zi="[영공일이삼사오육륙칠팔구십백천]+",jc=n=>n.replace(new RegExp(Zi,"g"),e=>Io(e)),Ir=n=>n.toLowerCase().replace(/\(주\)|㈜|주식회사|\(유\)|유한회사|재단법인|사단법인/g,"").replace(/[^0-9a-z가-힣]/g,"").replace(/[a-z]/g,e=>vv[e]).replace(/씨/g,"시").replace(/광역시|특별자치시/g,"시").replace(/청사$/,"청").replace(/여자고등학교/g,"여고").replace(/여자중학교/g,"여중").replace(/초등학교/g,"초").replace(/고등학교/g,"고").replace(/중학교/g,"중").replace(/대학교/g,"대").replace(/제(?=\d+(동|단지|차|호))/g,""),_v=[["카이스트","한국과학기술원"],["지스트","광주과학기술원"],["엘에이치","한국토지주택공사"],["코레일","한국철도공사"],["정부청사","정부대전청사"],["정부종합청사","정부대전청사"],["정부청사","정부세종청사"],["정부종합청사","정부세종청사"]].map(n=>n.map(Ir)),Jc=n=>[...n].flatMap(e=>{const t=e.charCodeAt(0)-44032;return t<0||t>11171?[e]:[t/588|0,100+(t%588/28|0),...t%28?[200+t%28]:[]]}),Mv=(n,e,t)=>{if(Math.abs(n.length-e.length)>t)return 99;let i=e.map((s,r)=>r+1);i.unshift(0);for(let s=1;s<=n.length;s++){const r=[s];let a=s;for(let o=1;o<=e.length;o++)r[o]=Math.min(i[o]+1,r[o-1]+1,i[o-1]+(n[s-1]===e[o-1]?0:1)),r[o]<a&&(a=r[o]);if(a>t)return 99;i=r}return i[e.length]};function Sv(n,e){const t=[],i=new Map,s=new Map,r=new RegExp("^"+e+"(시(?!청))?");for(const v of n)for(const m in v){const[y,x]=m.split("_").map(Number);v[m].forEach((p,_)=>{const R=p[2].split(" "),E=R.pop(),P=R.pop()||"",M=R.pop()||"",g={a:p,x:y,y:x,n:_,no:E,do:P,gu:M};t.push(g);let S=i.get(P);if(S||i.set(P,S=[]),S.push(g),p[0]){const b=Ir(p[0]),w=Ir(p[1]),I=b+(w&&!b.endsWith(w)?w:"");g.c=b;let N=s.get(b);N||s.set(b,N={c:b,s:b.replace(r,""),e:[],full:new Map}),N.e.push(g),(I!==b||w)&&N.full.set(I,(N.full.get(I)||[]).concat(g))}})}const a=[...i.keys()].filter(v=>v.length>1).sort((v,m)=>m.length-v.length),o=[...s.values()],l=(v,m)=>m.a[5]-v.a[5]||m.a[8]-v.a[8],c=v=>{let m=v.replace(/\s+/g,"").replace(new RegExp(`(로)(${Zi})가`),(R,E,P)=>E+Io(P)+"가"),y="",x;a.some(R=>m.startsWith(R))||(m=m.replace(new RegExp(`^${e}(특별자치시|광역시|시)?(?=.*[동가로리])`),"")),(x=m.match(/^([가-힣]{1,2}구|[가-힣]{2,3}[읍면])(?=.)/))&&t.some(R=>R.gu===x[1])&&(y=x[1],m=m.slice(x[0].length));let p=a.find(R=>m.startsWith(R)),_=p?m.slice(p.length):"";return!p&&(x=m.match(/^([가-힣]+?)제?(\d|[일이삼사오육칠팔구])동/))&&i.has(x[1]+"동")&&(p=x[1]+"동",_=m.slice(x[0].length)),p?{gu:y,d:p,rest:_,e:i.get(p).filter(R=>!y||R.gu===y)}:null},u=(v,m)=>{const y=new Map;for(const x of v){const p=x.gu+x.do+(x.c||x.no);let _=y.get(p);_||y.set(p,_=[]),_.push(x)}return[...y.values()].map(x=>x.sort(l)).sort((x,p)=>(x[0].a[5]<8)-(p[0].a[5]<8)||(m?Math.hypot(x[0].x+.5-m[0]/1e3,x[0].y+.5-m[1]/1e3)-Math.hypot(p[0].x+.5-m[0]/1e3,p[0].y+.5-m[1]/1e3):l(x[0],p[0])))},d=(v,m,y,x)=>{const p=Ir(v),_=p.replace(r,"")||p;if(p.length<2)return null;const R=b=>y?b.filter(w=>w.gu===y.gu&&w.do===y.do):b,E=[p];for(const[b,w]of _v)(p===b||_===b)&&E.push(w);new RegExp(`(${Zi})(동|단지|차)`).test(p)&&E.push(p.replace(new RegExp(`(${Zi})(?=동|단지|차)`,"g"),b=>Io(b))),E.push(...E.map(b=>b.replace(/아파트/,"")).filter(b=>b.length>1&&!E.includes(b)));const P=[];for(const b of o){let w=0,I=b.e;for(const N of E){const O=N===p?0:.1;let k=0,G=b.e;if(b.c===N||b.s===N||b.c===_||b.s.replace(/아파트$/,"")===N)k=6;else if(/역$/.test(N)&&b.c===N+"사")k=5.8;else if(b.full.has(N))k=6,G=b.full.get(N);else{const j=/\d(동|호)$/.test(N)&&[...b.full.keys()].find(C=>C.replace(/아파트/,"")===N.replace(/아파트/,"")||C.endsWith(N)&&N.length>5);j?(k=5.5,G=b.full.get(j)):b.c.startsWith(N)||b.s.startsWith(N)?k=4:b.c.endsWith(N)?k=4.2:N.length>2&&b.c.includes(N)&&(k=2)}k&&k-O>w&&(w=k-O,I=G)}w&&(I=R(I),I.length&&P.push([w,b,I]))}if(!P.length&&x&&p.length>3){const b=Jc(p),w=Math.max(1,Math.floor(b.length*.16));let I=w+1;for(const N of o)for(const[O,k]of[[N.c,N.e],[N.s,N.e],.../\d(동|호)$/.test(p)?N.full:[]]){if(Math.abs(O.length-p.length)>1||(O.match(/\d+/g)||[]).join()!==(p.match(/\d+/g)||[]).join())continue;const G=Mv(b,Jc(O),w);if(G<I&&(I=G,P.length=0),G===I&&G<=w){const j=R(k);j.length&&P.push([1.5,N,j])}}}if(!P.length)return null;const M=Math.max(...P.map(b=>b[0])),g=[];let S=0;return M>=5&&(S=g.push(...u(P.filter(b=>b[0]===M).flatMap(b=>b[2]),m))),P.filter(b=>M<5||b[0]<M).sort((b,w)=>w[0]-b[0]||b[1].c.length-w[1].c.length||l(b[2][0],w[2][0])).forEach(b=>g.push(...u(b[2],m))),{kind:"name",score:M,groups:g,len:p.length,same:S}};return{find:(v,m,y)=>{const x=v.replace(/(\d)\s+(?=\d)/g,"$1-").trim(),p=c(x);let _=null;if(p){const E=[...new Set(p.e.map(g=>g.gu))];let P=p.rest.replace(/(건물|주소|집)$/,"");if(!P||/^(주민센터|행정복지센터)?$/.test(P)&&!P){const g=E.map(S=>p.e.filter(b=>b.gu===S)).sort((S,b)=>b.length-S.length)[0];if(g){const S=I=>g.map(N=>N[I]).sort((N,O)=>N-O)[g.length>>1],b=S("x"),w=S("y");_={kind:"dong",score:6,gu:g[0].gu,do:p.d,x:b*1e3+500,y:w*1e3+500,groups:[]}}return _}const M=P.replace(/^번지/,"").match(new RegExp(`^(산)?(\\d+|${Zi})(?:번지)?(?:(?:-|다시|대시|에|의|하이픈|번지)?(\\d+|${Zi})(?:번지|호)?)?(?:번지|호)?$`));if(M){const g=(M[1]||"")+jc(M[2]),S=M[3]?jc(M[3]):"",b=g+(+S?"-"+S:"");let w=p.e.filter(N=>N.no===b),I=null;if(!w.length&&(w=p.e.filter(N=>N.no.split("-")[0]===g),w.length)){const N=k=>Math.abs((+k.no.split("-")[1]||0)-(+S||0)),O=Math.min(...w.map(N));w=w.filter(k=>N(k)===O),I=b}return{kind:"addr",score:w.length?6:0,want:(p.gu?p.gu+" ":"")+p.d+" "+b,other:I,groups:w.length?[w.sort((N,O)=>l(N,O)||!N.c-!O.c)]:[]}}for(const g of E){const S=d(P,m,{gu:g,do:p.d},y);S&&(!_||S.score>_.score)&&(_=S)}_&&(_.score=Math.min(_.score,_.score>=4?6:_.score))}const R=d(x,m,null,y);return R&&(!_||R.score>=_.score)?R:_},size:t.length}}const lt=n=>document.querySelector(n),je=(n,e=0)=>Number(n).toLocaleString("ko-KR",{maximumFractionDigits:e,minimumFractionDigits:e}),Qt=n=>String(n).replace(/[&<>"]/g,e=>"&#"+e.charCodeAt(0)+";"),Qc="linear-gradient(90deg,#29459e,#1a8fdb,#33dbcc,#fade59,#ff6b2e)",$c=[["유량",["0","50","600","3,000 m³/h"]],["수압",["0","20","40","60","80 m"]],["유속",["0","0.3","0.6","0.9","1.2 m/s"]],["관경",["80","160","320","640","1,280 mm"]],["급수구역",null]],Zn={...Ot.zones};function yv(n){const{M:e,N:t,E:i,G:s,st:r,P:a}=n,o=e.buildings.stats,l=lt("#left"),c=lt("#right"),u=[];let d=null,h=-1;Object.assign(Zn,t.zone_names||{});for(const f of t.zones)Zn[f]??(Zn[f]=f);const v=!!t.mains_virtual;lt("#truth").textContent=(e.fixture?"시험용 가짜 자료입니다. 실제 도시가 아닙니다. ":"")+(e.base.flat?"땅 높이는 아직 넣지 않아 평평합니다. ":"")+(v?"공급관, ":"")+"배수관과 유량은 가상 모의입니다. 실제 관망도가 아닙니다.";const m=f=>f.gu===f.dong?f.gu:f.gu+" "+f.dong,y=f=>f.ext?"에서 들어오는 물 (가상 자리)":` ${je(f.cap)} m³/일`,x=f=>{const A=B=>Math.round(255*(.55+.45*Math.cos(6.283*(f*.618034+B))));return`rgb(${A(0)},${A(.33)},${A(.67)})`},p=f=>f.map(([A,B,V])=>`<label class="row"><span>${B}</span><input type="checkbox" role="switch" data-k="${A}" ${V?"checked":""}></label>`).join(""),_=["수도관","표시","찾기","자료"];l.innerHTML=`<div class="tabs" role="tablist">${_.map((f,A)=>`<button role="tab" id="tab${A}" aria-controls="pane${A}" data-tab="${A}" aria-selected="${!A}">${f}</button>`).join("")}</div>
 <section id="pane0" role="tabpanel" aria-labelledby="tab0"><h3>수도관 색</h3><div class="seg" id="mode">${$c.map((f,A)=>`<button data-m="${A}" aria-pressed="${!A}">${f[0]}</button>`).join("")}</div><div id="leg"></div>
 <h3>땅속 보기</h3><label class="sl"><span>수도관 비침</span><input id="xr" type="range" min="0" max="1" step=".05" value="1"></label><label class="sl"><span>도시 흐리게</span><input id="gh" type="range" min="0" max="1" step=".05" value=".1"></label><button id="cut" class="wide" aria-pressed="false">화면 가운데 땅 파서 보기</button></section>
 <section id="pane1" role="tabpanel" aria-labelledby="tab1" hidden><h3>상수도</h3>${p([["trans",v?"배수지 공급관 (가상)":"송수관 (공식 노선)",1],["distr","배수관 (가상)",1],["bd","생활권·소블록 경계",1],["lab","이름표",1]])}<h3>도시</h3>${p([["bld","건물",1],["roads","도로",1],["str","차선·신호등·표지판",1],["tree","나무 (추정)",1],["sat","위성사진 입히기",0]])}<h3>빛</h3>${p([["sun","시각에 맞춘 햇빛",0],["q","고품질 그늘",1]])}</section>
 <section id="pane2" role="tabpanel" aria-labelledby="tab2" hidden><h3>건물 찾기</h3><input id="find" type="search" aria-label="건물 찾기" placeholder="건물 이름이나 지번 주소"><div id="hits"></div></section>
 <section id="pane3" role="tabpanel" aria-labelledby="tab3" hidden><h3>출처</h3><button id="src" class="wide">출처와 정확도</button><h3>실제 지도와 비교</h3><button id="gsat" class="wide">같은 위치 위성사진 열기 (구글)</button></section>`;const R=f=>{l.querySelectorAll("[data-tab]").forEach((A,B)=>A.setAttribute("aria-selected",B===f)),l.querySelectorAll("section").forEach((A,B)=>A.hidden=B!==f)},E=document.body.classList,P=matchMedia("(max-width:760px)"),M=lt("#menu"),g=(f,A)=>{E.remove("clean"),E.toggle("menu",f),A>=0&&R(A),f&&P.matches&&(c.hidden=!0),b()},S=f=>{E.toggle("clean",f),f&&E.remove("menu"),b()},b=()=>{const f=E.contains("menu"),A=E.contains("clean");M.setAttribute("aria-expanded",f),M.querySelector("span").textContent=f?"접기":A?"메뉴 보이기":"메뉴",M.setAttribute("aria-label",f?"메뉴 접기":A?"메뉴 보이기":"메뉴 열기"),M.title=A?"메뉴 보이기 (H)":f?"메뉴 접기 (Esc)":"메뉴 열기"};M.onclick=()=>E.contains("clean")?S(!1):g(!E.contains("menu")),lt("#clean").onclick=()=>S(!0),lt("#legend").onclick=()=>g(!0,0),b(),addEventListener("keydown",f=>{f.ctrlKey||f.metaKey||f.altKey||f.repeat||/^(search|text)$/.test(f.target.type||"")||(f.key.toLowerCase()==="h"?S(!E.contains("clean")):f.key==="Escape"&&(E.contains("clean")?S(!1):E.contains("menu")?(g(!1),M.focus()):c.hidden||We.clear()))});const w=()=>{const f=$c[r.mode];lt("#leg").innerHTML=f[1]?`<div class="leg" style="background:${Qc}"></div><div class="tick">${f[1].map(A=>`<span>${A}</span>`).join("")}</div>`:`<div class="cat">${t.zones.map((A,B)=>`<span><i style="background:${x(B)}"></i>${Zn[A]||A}</span>`).join("")}</div>`,lt("#legend").innerHTML=`<b>${f[0]}</b>`+(f[1]?`<span><i style="background:${Qc}"></i><u>${f[1].map(A=>`<s>${A}</s>`).join("")}</u></span>`:"<em>색마다 다른 배수지</em>")};w(),l.onclick=f=>{const A=f.target.closest("button");if(A){if(A.dataset.tab&&R(+A.dataset.tab),A.dataset.m&&(r.mode=+A.dataset.m,n.PU.uMode.value=r.mode,l.querySelectorAll("#mode button").forEach(B=>B.setAttribute("aria-pressed",B===A)),w()),A.id==="cut"){const B=!r.cut;n.cam.position.distanceTo(n.ctl.target),B?(n.setCut(!0),n.go(r.cutC[0],r.cutC[1],52,.8,.5,1600)):n.setCut(!1),A.setAttribute("aria-pressed",B),A.textContent=B?"다시 덮기 (관 굵기 3배로 표시 중)":"화면 가운데 땅 파서 보기"}if(A.id==="src"&&D(),A.id==="gsat"){const B=n.view(),[V,U]=zx(e.geo,B.x,B.y),q=Math.round(Math.max(8,Math.min(20,Math.log2(156543*Math.cos(U/57.3)/(.768*B.d/innerHeight)))));window.open(`https://www.google.com/maps/@?api=1&map_action=map&center=${U.toFixed(6)},${V.toFixed(6)}&zoom=${q}&basemap=satellite`,"_blank","noopener")}if(A.dataset.go){const[B,V,U]=A.dataset.go.split(",").map(Number);n.go(B,V,320,.95,.5),U>=0&&We.building(U)}}},l.oninput=f=>{const A=f.target;A.id==="xr"&&(r.xray=+A.value),A.id==="gh"&&(r.ghost=+A.value);const B=A.dataset.k;if(B){const V=A.checked;B==="bd"?r.bd=V:n.grp[B]&&(n.grp[B].visible=V),B==="tree"&&(r.tree=V),B==="sat"&&Y(V),B==="trans"&&(r.trans=V),B==="distr"&&(r.distr=V),B==="lab"&&(lt("#labels").hidden=!V,lt("#labels").style.display=V?"":"none"),B==="sun"&&(r.sunLink=V,n.light()),B==="q"&&(r.q=V),r.dirty=!0}};let I=null,N=null;const O=()=>lt("#hits"),k=()=>N??(N=(async()=>{const f=[...new Set(e.buildings.tiles.map(B=>Math.floor(B.x/5)+"_"+Math.floor(B.y/5)))],A=await Promise.all(f.map(Z));return I=new Map,n.B.where.forEach((B,V)=>I.set(B.join(),V)),Sv(A,Ot.name)})().catch(f=>{throw N=null,f})),G=({a:f,x:A,y:B,n:V})=>`<button class="hit" data-go="${re(A,B,V)},${I.get([A,B,V].join())}">${Qt(f[0]||f[2])} ${Qt(f[1])}<br><span class="note">${Qt(f[2])}, ${je(f[5],1)} m</span></button>`,j=async(f,A)=>{I||(O().innerHTML='<p class="note">건물 목록을 불러오는 중</p>');const B=await k(),V=n.view();return O().innerHTML="",B.find(f,[V.x,V.y],A)},C=(f,A=0)=>{if(f.kind==="dong"){We.clear(),n.go(f.x,f.y,1900,.8,.3);return}const B=f.groups[A][0];O().innerHTML=G(B),O().querySelector("button").click()},F=async f=>{if(!f.trim()){O().innerHTML="";return}const A=await j(f,!0);if((A==null?void 0:A.kind)==="dong")return C(A);const B=A?(A.groups.length>7?A.groups.map(V=>V[0]):A.groups.flat()).slice(0,8):[];O().innerHTML=B.map(G).join("")||'<p class="note">찾은 건물이 없습니다.</p>'};lt("#find").onchange=f=>F(f.target.value);const H={},Z=f=>H[f]??(H[f]=qu(xn+"attr/"+f+".bgz")),re=(f,A,B)=>{var q,z;const V=n.B.where.findIndex(X=>X[0]===f&&X[1]===A&&X[2]===B),U=(z=(q=n.B).center)==null?void 0:z.call(q,V);return U?U.join(","):`${f*1e3+500},${A*1e3+500}`},le=new Map;n.B.center=f=>{if(le.has(f))return le.get(f);for(const A of n.B.grp.children){const B=A.geometry.attributes.aI.array,V=A.geometry.attributes.position.array;B[3]<=f;{let U=0,q=0,z=0;for(let X=3,ie=0;X<B.length;X+=4,ie+=3)B[X]===f&&(U+=V[ie],q-=V[ie+2],z++);if(z)return le.set(f,[U/z,q/z]),le.get(f)}}};const ue=f=>{c.innerHTML='<button class="x" aria-label="닫기">×</button>'+f,c.hidden=!1,P.matches&&(E.remove("menu"),b()),c.scrollTop=0,c.querySelector(".x").onclick=We.clear},$=f=>"<dl>"+f.filter(A=>A&&A[1]!=="").map(([A,B])=>`<dt>${A}</dt><dd>${B}</dd>`).join("")+"</dl>";let de=[];const pe=["#2fa8d6","#d9822b","#9a6bff"],Me=310,se=112,Ee=34,Fe=f=>Ee+Math.min(f,23)/23*(Me-Ee-8),ce=(f,A)=>{const V=f.flatMap(L=>L.v),U=Math.max(...V),q=A==="m"?Math.max(0,Math.floor((Math.min(...V)-2)/5)*5):Math.min(0,...V),z=L=>8+(1-(L-q)/(U-q||1))*(se-20-8),X=L=>L.v.map((J,te)=>Fe(te).toFixed(1)+","+z(J).toFixed(1)).join(" "),ie=de.push({ss:f,unit:A})-1,oe=f.filter(L=>!L.d).length===1;return`<div class="ro" data-ro="${ie}"></div><svg class="ch" data-ch="${ie}" viewBox="0 0 ${Me} ${se}" role="img" aria-label="${A==="m"?"시간별 수압":"시간별 유입 유량"}">${[q,(q+U)/2,U].map(L=>`<line x1="${Ee}" x2="${Me-8}" y1="${z(L)}" y2="${z(L)}" stroke="#ffffff1c"/><text x="${Ee-5}" y="${z(L)+4}" text-anchor="end">${je(L,U<20&&L!==q?1:0)}</text>`).join("")}${[0,6,12,18,23].map(L=>`<text x="${Fe(L)}" y="${se-3}" text-anchor="${L===23?"end":"middle"}">${L}시</text>`).join("")}${oe?`<polygon fill="${f[0].c}" opacity=".14" points="${Fe(0)},${z(q)} ${X(f[0])} ${Fe(23)},${z(q)}"/>`:""}<line class="now" x1="${Fe(r.h)}" x2="${Fe(r.h)}" y1="4" y2="${se-20}" stroke="#fff9"/>${[...f].reverse().map(L=>`<polyline fill="none" stroke="${L.c}" stroke-width="2" stroke-linejoin="round" ${L.d?'stroke-dasharray="4 3" opacity=".75"':""} points="${X(L)}"/>`).join("")}</svg>`},Ce=(f,A)=>{const B=Math.floor(A)%24,V=A-Math.floor(A);return f[B]*(1-V)+f[(B+1)%24]*V},Pe=(f,A)=>{const B=c.querySelector(`[data-ro="${f}"]`),V=de[f];!B||!V||(B.innerHTML=`<time>${String(Math.floor(A)%24).padStart(2,"0")}:${String(Math.floor(A%1*60)).padStart(2,"0")}</time>`+V.ss.filter(U=>!U.d).map(U=>{const q=V.ss.find(z=>z.d&&z.n===U.n);return`<span><i style="background:${U.c}"></i>${U.n} <b>${je(Ce(U.v,A),1)}</b>${q?` <small>정상 ${je(Ce(q.v,A),1)}</small>`:""}</span>`}).join(""))},Ne=(f,A)=>{const B=f.querySelector(".now");B.setAttribute("x1",Fe(A)),B.setAttribute("x2",Fe(A))};let me=null;c.onpointermove=f=>{var U,q;const A=(q=(U=f.target).closest)==null?void 0:q.call(U,"svg.ch");if(me&&me!==A&&(Ne(me,r.h),Pe(+me.dataset.ch,r.h),me=null),!A)return;me=A;const B=A.getBoundingClientRect(),V=Math.max(0,Math.min(23,Math.round(((f.clientX-B.left)/B.width*Me-Ee)/(Me-Ee-8)*23)));Ne(A,V),Pe(+A.dataset.ch,V)},c.onpointerleave=()=>{me&&(Ne(me,r.h),Pe(+me.dataset.ch,r.h),me=null)};const Ve=()=>{const f=lt("#kp");f&&ft&&(f.innerHTML=ft()),c.querySelectorAll("svg.ch").forEach(A=>{A!==me&&(Ne(A,r.h),Pe(+A.dataset.ch,r.h))})};let ft=null;const we=f=>'<div class="kp">'+f.map(([A,B,V,U,q])=>`<div${q?' class="w"':""}><span>${A}</span><b>${B}<small>${V}</small></b>${U?`<em>${U}</em>`:""}</div>`).join("")+"</div>",Et=f=>{const A=Math.floor(r.h)%24,B=r.h-Math.floor(r.h);return f[A]*(1-B)+f[(A+1)%24]*B},_t=f=>{var J;h=f,d={k:"b",i:f};const A=t.blocks[f],B=((J=r.scen)==null?void 0:J.i)===f?r.scen.k:"base";n.PU.uBlk.value=f,n.PU.uDim.value=.8;const V=A.sensors.filter(te=>te.t==="flow"),U=A.sensors.filter(te=>te.t!=="flow"),q=pe;de=[];const z=te=>V[0].base.map((ae,fe)=>V.reduce((xe,Oe)=>xe+Oe[te][fe],0)),X=B!=="base",ie=te=>z(te).reduce((ae,fe)=>ae+fe,0),oe=X&&ie("base")>A.demand*1.2,L=(te,ae)=>{const fe=te-ae;return X&&!oe?Math.abs(fe)<.05?"정상과 같음":`정상보다 ${fe<0?"−":"+"}${je(Math.abs(fe),1)}`:""};ft=()=>{const te=Et(z(B)),ae=U.map(xe=>Et(xe[B])),fe=ae.indexOf(Math.min(...ae));return we([["지금 유입 유량",je(te,1),"m³/h",L(te,Et(z("base"))),X],["가장 낮은 수압 ("+U[fe].id.split("-")[1]+")",ae[fe]<0?"0 미만":je(ae[fe],1),ae[fe]<0?"":"m",ae[fe]<0?"물을 보내지 못하는 상태":L(ae[fe],Et(U[fe].base)),X]])+(oe?'<p class="note">이 소블록은 정상 계산의 유입량이 수요보다 많아(다른 곳으로 지나가는 물 포함) 정상과 직접 비교하지 않습니다.</p>':"")},ue(`<h2>소블록 ${A.id} <span class="tag v">임의 경계</span></h2><p class="note">${m(A)} 생활권. 실제 소블록 경계를 받으면 바꿉니다.</p><div id="kp">${ft()}</div>${$([["가상 관로",je(A.km,1)+" km"],["가상 수요",je(A.demand)+" m³/일"],["공급 배수지",Zn[A.zone]],["경계 밸브",A.valves.length+"개 닫힘"]])}
  <h3>상황 재생</h3><div class="seg" id="sc"><button data-s="base" aria-pressed="${B==="base"}">정상</button><button data-s="leak" aria-pressed="${B==="leak"}">누수</button><button data-s="rev" aria-pressed="${B==="rev"}">유향 반전</button></div><p class="note">${B==="leak"?`가상 누수 평균 ${je(A.leak.q.reduce((te,ae)=>te+ae,0)/24,1)} m³/h를 넣은 결과입니다. 점선은 정상일 때입니다.`:B==="rev"?`상시 유입 밸브를 닫고 예비 유입(F2)을 열었습니다. 오전 8시 기준 관 ${A.common}개 중 ${A.reversed}개에서 물 방향이 바뀝니다.`:"유량계 2대와 압력계 3대를 둔 가상 배치입니다."}</p>
  <h3>블록 유입 유량 (m³/h)</h3>${ce([{n:"유입",v:z(B),c:q[0]},...B!=="base"?[{n:"유입",v:z("base"),c:"#a9a5bd",d:1}]:[]],"q")}<h3>수압 (m)</h3>${ce([...U.map((te,ae)=>({n:te.id.split("-")[1],v:te[B],c:q[ae]})),...B!=="base"?U.map((te,ae)=>({n:te.id.split("-")[1],v:te.base,c:q[ae],d:1})):[]],"m")}`),Ve(),lt("#sc").onclick=te=>{const ae=te.target.dataset.s;ae&&(n.scenario(f,ae),_t(f))}},xt=f=>f>=i.n?"":Zn[t.zones[i.zone[f]]]||"",We={clear(){c.hidden=!0,d=null,h=-1,n.U.sel.value.set(-1,-1),n.PU.uSel.value=-1,n.PU.uBlk.value=-1,n.PU.uDim.value=0,n.scenario(0,null),r.dirty=!0,Ue()},pipe(f){n.PU.uSel.value=f,n.U.sel.value.set(-1,-1),d={k:"p",e:f};const A=a.val(f,r.h);if(f>=i.n){const V=t.mains[f-i.n];ue(`<h2>${v?"배수지 공급관":"송수관"} ${v?'<span class="tag v">가상</span>':'<span class="tag o">공식 노선</span>'}</h2>${we([["유량 (가상)",je(V.q),"m³/h"],["관경 (가상)",je(V.dn),"mm"]])}${$([["출발",t.plants.find(U=>U.id===V.plant).name],["가는 곳",V.to.map(U=>Zn[U]).join(", ")||"계통 연결관"],["길이",je(V.km,1)+" km"]])}<p class="note">${v?"노선은 "+(t.plants.find(U=>U.id===V.plant).ext?"시 경계의 가상 자리":"정수장")+"에서 배수지까지 큰길을 따라 만든 가상 노선입니다.":"노선은 상수도사업본부 급수구역도에서 옮겼습니다."} 관경과 유량은 계산값입니다.</p>`);return}const B=Math.abs(A.q)/3600/(Math.PI/4*(i.dn[f]/1e3)**2);ue(`<h2>${Qt(t.names[i.name[f]]||"이름 없는 도로")} 아래 배수관 <span class="tag v">가상</span></h2>${we([["유량",je(Math.abs(A.q),1),"m³/h"],["수압",je(A.p,1),"m"],["유속",je(B,2),"m/s"],["관경",je(i.dn[f]),"mm"]])}${$([["길이",je(i.len[f])+" m"],["공급 배수지",xt(f)],["상태",i.closed[f]?"경계 밸브 닫힘":"통수 중"]])}<p class="note">도로 위치는 실제 자료이고, 관은 도로를 따라 만든 가상 관입니다.</p>`)},async building(f){n.PU.uSel.value=-1,n.U.sel.value.set(f,0),d={k:"g",i:f};const[A,B,V]=n.B.where[f],U=(await Z(Math.floor(A/5)+"_"+Math.floor(B/5)))[A+"_"+B][V];(d==null?void 0:d.i)===f&&ue(`<h2>${Qt(U[0]||U[3]||"건물")} ${Qt(U[1])}</h2><p class="note">${Qt(U[2])}</p>${$([["높이",je(U[5],1)+" m"],["높이 근거",U[12]==2?"추정값":U[12]==3||U[12]==5?"층수를 추정해 환산":["건축물대장 높이","층수로 환산","정보 없음, 4 m로 표시"][U[11]]],["층수",(U[6]?`지상 ${U[6]}층`:"")+(U[7]?`, 지하 ${U[7]}층`:"")],["용도",Qt(U[3])],["구조",Qt(U[4])],["건축면적",U[8]?je(U[8])+" m²":""],["연면적",U[9]?je(U[9])+" m²":""],["사용승인",Qt(U[10])]])}<p class="note">${U[12]==2?"위성지도에서 외곽을 재어 넣은 추정 건물":U[12]==1||U[12]==3?"행정안전부 도로명주소 건물":"국토교통부 GIS건물통합정보"+(U[12]?", 층수는 도로명주소":"")}. 지붕 색은 연출입니다. <a href="https://map.naver.com/p/search/${encodeURIComponent(e.city.name+" "+U[2])}" target="_blank" rel="noopener">네이버 지도에서 이 주소 보기</a></p>`)},time(){const f=Math.floor(r.h)%24,A=Math.floor(r.h%1*60);lt("#clock").textContent=String(f).padStart(2,"0")+":"+String(A).padStart(2,"0"),lt("#hour").value=r.h,lt("#dem").textContent=`가상 수요 ${je(t.stats.demand_day/24*Et(t.pattern))} m³/h`,(d==null?void 0:d.k)==="b"&&Ve(),(d==null?void 0:d.k)==="p"&&Math.abs((We.lt||0)-r.h)>.2&&(We.lt=r.h,We.pipe(d.e))},sat(f){f&&(Nt().checked=!0,Y(!0))},compass(f,A){const B=Math.atan2(f.position.x-A.target.x,f.position.z-A.target.z),V=B.toFixed(2);V!==We.ca&&(We.ca=V,et.firstElementChild.style.transform=`rotate(${V}rad)`)},labels(f,A,B){if(lt("#labels").style.display==="none")return;const V=innerWidth,U=innerHeight;for(const q of u){let z=q.on(A)&&Math.hypot(q.p[0]-f.position.x,q.p[1]+f.position.z)<Math.max(900,A*6);z&&(B.set(q.p[0],s.at(q.p[0],q.p[1])+q.up,-q.p[1]).project(f),z=B.z<1&&Math.abs(B.x)<1.05&&Math.abs(B.y)<1.05),z!==q.vis&&(q.vis=z,q.el.style.display=z?"":"none"),z&&(q.txt&&(q.el.textContent=q.txt()),q.el.style.transform=`translate(${((B.x+1)*V/2).toFixed(1)}px,${((1-B.y)*U/2).toFixed(1)}px) translate(-50%,-100%)`)}}},Nt=()=>l.querySelector("[data-k=sat]"),Y=f=>{if(f&&!n.sat.key)return Nt().checked=!1,kt();f&&n.sat.bad&&!n.sat.ok&&n.sat.setKey(n.sat.key),n.sat.on=f;for(const A of["str","tree"]){const B=l.querySelector(`[data-k=${A}]`);B.checked===f&&(B.checked=!f,B.dispatchEvent(new Event("input",{bubbles:!0})))}lt("#attr").hidden=!f},kt=f=>ue(`<h2>위성사진 입히기</h2><p class="note">${f||"위성사진은 아직 준비 중입니다. 준비되면 이 단추만 켜면 바로 보입니다."}</p>`);n.sat.onstate=f=>{f==="bad"&&(Nt().checked=!1,Y(!1),kt("지금은 브이월드에서 위성사진을 받지 못합니다. 잠시 뒤 다시 켜 주세요."))};const et=lt("#comp");et.onclick=()=>{const f=n.view();n.glide({...f,az:0,pol:.03})};const Je=(f,A,B,V,U,q)=>{const z=document.createElement("div");z.className="lb "+A,z.textContent=B,z.style.display="none",lt("#labels").append(z),u.push({p:f,el:z,up:V,on:U,txt:q,vis:!1})},ge=f=>{let A=0,B=0,V=0;for(let U=0;U<f.length-1;U++){const q=f[U][0]*f[U+1][1]-f[U+1][0]*f[U][1];A+=q,B+=(f[U][0]+f[U+1][0])*q,V+=(f[U][1]+f[U+1][1])*q}return[B/(3*A),V/(3*A)]};for(const f in e.base.gu)Je(ge(e.base.gu[f][0]),"gu",f,120,A=>A>7e3);for(const f of t.plants)Je(f.p,"plant",f.name+y(f),60,A=>A>200);for(const f of t.boosters||[])Je(f.p,"tank",f.name+(f.off?" (가동중지)":""),9,A=>A<4500);for(const f of t.tanks)Je(f.p,"tank",`${f.name}${f.vol?` ${je(f.vol)} m³`:""}${f.off?` (${f.off})`:""}`,30,A=>A<13e3);t.blocks.forEach((f,A)=>{f.c=ge(f.ring),Je(f.c,"block",f.id,45,B=>B<9e3&&B>250);for(const B of f.sensors)Je(B.p,"sen",B.id,6,V=>h===A&&V<4e3,()=>{var U;const V=((U=r.scen)==null?void 0:U.i)===A?r.scen.k:"base";return`${B.id.split("-")[1]} ${je(Et(B[V]),1)} ${B.t==="flow"?"m³/h":"m"}`});Je(f.leak.p,"leak","가상 누수 지점",22,()=>{var B;return((B=r.scen)==null?void 0:B.i)===A&&r.scen.k==="leak"})});for(const f of t.areas)Je(ge(f.ring[0]),"block",`${m(f)} 생활권 (${Ot.tag})`,150,A=>A>=9e3&&A<22e3);const pt=lt("#views"),Ue=()=>pt.querySelectorAll("button").forEach(f=>f.setAttribute("aria-pressed",f.dataset.b!==void 0&&+f.dataset.b===h));pt.innerHTML=`<select id="city" aria-label="도시 고르기">${Object.keys(ni).map(f=>`<option value="${f}" ${f===dl?"selected":""}>${ni[f].name}</option>`).join("")}</select><div class="g"><button data-v="map">지도처럼 보기</button><button data-v="cross">교차로 보기</button><button data-v="all">${Ot.name} 전체</button></div>`+t.areas.map((f,A)=>`<div class="g"><button data-v="${A}">${f.gu} 생활권</button>${t.blocks.map((B,V)=>B.area===f.id?`<button class="bk" data-b="${V}" aria-label="소블록 ${B.id}">${B.id}</button>`:"").join("")}</div>`).join("");const Ie=()=>{const f=n.view(),A=n.grp.str.userData.cross(f.x,f.y);return A?(r.cut&&lt("#cut").click(),n.go(A.x,A.y,44,1.36,A.az),A.name):null};lt("#city").onchange=f=>Xu(f.target.value),pt.onclick=f=>{const A=f.target.closest("button");if(A){if(A.dataset.b!==void 0){const B=+A.dataset.b;n.scenario(0,null),_t(B);const V=t.blocks[B].c;n.go(V[0],V[1],1050,.8,.35)}else if(A.dataset.v==="map"){et.click();return}else if(A.dataset.v==="cross")We.clear(),Ie();else if(We.clear(),A.dataset.v==="all")n.go(...Wu(e.base),.86,.32);else{const B=t.areas[+A.dataset.v].id,V=t.blocks.filter(q=>q.area===B),U=V.reduce((q,z)=>[q[0]+z.c[0]/V.length,q[1]+z.c[1]/V.length],[0,0]);n.go(U[0],U[1],2600,.82,.35)}Ue()}};const D=()=>ue(`<h2>출처와 정확도</h2><p><span class="tag">실제 자료</span></p>${$([["건물",`${je(o.total)}동`],["자료에 적힌 높이",`${je(o.measured)}동`],["층수로 환산",`${je(o.floors)}동`],["높이 정보 없음",`${je(o.default)}동`],["도로 면적",je(e.surface.roads.area_km2,1)+" km²"],o.juso?["도로명주소 건물로 채움",`${je(o.juso)}동`]:0,["지형 격자","25 m"],["시 면적",je(e.base.area_km2,1)+" km²"]])}<p class="note">국토교통부 GIS건물통합정보(${Qt(o.date)}), 행정안전부 실폭도로·도로구간${o.juso?"·도로명주소 건물":""}, 국토지리정보원 등고선·실폭하천. 모두 브이월드에서 받았습니다. 나무, 지붕 색, 건물 외벽 무늬는 연출입니다. 숲은 건물과 도로에서 떨어진 비탈을, 운동장은 학교 건물 사이의 빈 땅을 추정해 칠했습니다. ${o.juso?"건물통합정보에 없는 건물은 도로명주소 건물로 채웠고, 높이는 층수로 환산했습니다. ":""}${o.hand?`두 자료에 모두 없는 건물 ${o.hand}동은 브이월드 위성지도에서 재어 넣었습니다(추정). `:""}${o.demolished?`재개발로 헐린 것으로 보이는 옛 건물 ${je(o.demolished)}동은 뺐습니다. `:""}${o.floor_est?`층수가 잘못 적힌 아파트 ${je(o.floor_est)}동은 층수를 추정했습니다. `:""}그 밖에 자료에 없는 건물은 빠져 있을 수 있습니다. 도로의 위치, 폭, 이름은 실제 자료이고, 차로 수, 차선, 횡단보도, 신호등, 표지판, 가로등, 제한속도의 자리와 값은 도로 폭과 교차로 모양에서 추정했습니다.${e.base.outside_estimated?" 시 경계 밖의 땅 높이는 등고선이 없어 추정한 값입니다.":""}</p><p><span class="tag o">${v?"공식 자료에서 옮김":"공식 도면에서 옮김"}</span></p><p class="note">${t.notes?Qt(t.notes.tanks+" "+(t.tanks_note||"")+" "+t.notes.mains):v?"정수장과 배수지의 이름, 용량, 주소는 상수도사업본부 공개 자료입니다. 위치는 주소로 찾은 뒤 공식 수위와 땅 높이가 맞는 곳으로 맞춘 추정값이라 실제와 차이가 있을 수 있습니다. "+Qt(t.tanks_note||"")+" 대전시 통계는 별도의 송수관이 없다고 적고 있어, 정수장에서 배수지까지 가는 길은 가상 공급관으로 그렸습니다.":"정수장, 배수지, 송수관 노선은 상수도사업본부 급수구역도의 그림에서 읽었습니다."}${t.georef.err_m!=null?` 경계선을 맞춘 오차는 중앙값 ${je(t.georef.err_m)} m입니다.`:""} 측량 좌표가 아닙니다.</p><p><span class="tag v">가상 모의</span></p>${$([["배수관 총연장",je(t.stats.km)+" km"],t.official.pipe_dist_m?["공식 배수관 통계",je(t.official.pipe_dist_m/1e3)+" km"]:0,["하루 수요",je(t.stats.demand_day)+" m³"],["유량 수지 오차",t.stats.mass_err_m3h.toExponential(0)+" m³/h"]])}<p class="note">배수관은 도로를 따라 만들었고 관경, 유량, 수압은 수리계산 결과입니다. ${t.notes?Qt(t.notes.sim):`하루 수요는 공식 급수인구와 1인당 급수량(${t.official.year||2025}년)을 곱했습니다.`} ${t.stats.devices?"산과 언덕이 있어 수압이 15 m보다 낮은 곳에는 가상 가압장, 65 m보다 높은 곳에는 가상 감압밸브를 두었습니다. ":""}${t.boosters&&!t.notes?`물 사용량은 동별 급수인구와 구별 사용량에, 관경은 구별 관경 연장에 맞췄습니다(2025년 말 대전시 통계). 가압장 ${t.boosters.length}곳은 통계의 주소로 놓았고, 그중 ${t.boosters.filter(f=>f.loc==="dong").length}곳은 번지가 없거나 찾지 못해 동 안의 대략 자리입니다. `:""}소블록 6개의 경계와 계측기 위치는 임의로 정했습니다. 물이 움직이는 속도는 보기 쉽게 과장했습니다.</p>`);lt("#play").onclick=()=>{r.play=!r.play,lt("#play").setAttribute("aria-pressed",r.play),lt("#play").setAttribute("aria-label",r.play?"멈춤":"재생")};{const f=t.pattern,A=Math.max(...f)*1.08,B=[...f,f[0]].map((V,U)=>`${U*10},${(30-V/A*30).toFixed(1)}`).join(" ");lt("#curve").innerHTML=`<polygon points="0,30 ${B} 240,30"/><polyline points="${B}" vector-effect="non-scaling-stroke"/>`}return lt("#hour").oninput=f=>{r.h=+f.target.value%24,We.time(),r.sunLink&&n.light()},We.time(),We.cross=Ie,We.block=_t,We.place=j,We.visit=C,We.load=k,We.panel=ue,We.menu=g,We.clean=S,We}const bv={한:1,두:2,세:3,네:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12},eu="열두|열한|열|다섯|여섯|일곱|여덟|아홉|한|두|세|네|\\d{1,2}",tu=n=>bv[n]??+n,Ev={1:1,2:2,3:3,일:1,이:2,삼:3,원:1,투:2,쓰리:3,둘:2,셋:3,하나:1},Tv=/켜|보여|보이게|표시|나타|띄워|틀어/,Ua=/꺼|끄|숨겨|숨기|없애|안보이|지워|가려|빼/,wv=/찾아|찾기|찾고|검색|어디/,th=[["수압",1],["압력",1],["유속",2],["속도",2],["관경",3],["굵기",3],["급수구역",4],["유량",0]],Fo=[["trans",/송수관|공급관/,"송수관"],["distr",/배수관/,"배수관"],["bld",/건물|빌딩/,"건물"],["str",/차선|신호등|표지판|가로등|횡단보도/,"차선과 신호등"],["roads",/도로/,"도로"],["sat",/위성|항공사진/,"위성사진"],["tree",/나무|숲/,"나무"],["bd",/경계|테두리/,"경계"],["lab",/이름표|라벨|이름|글자/,"이름표"],["sun",/햇빛|햇볕|태양/,"시각에 맞춘 햇빛"],["q",/그늘|그림자/,"고품질 그늘"]],Av=(n,e)=>{const t=e.replace(/\s/g,""),i=t.replace(/\d?배수지$/,""),s=t.match(/^제?(\d)배수지$/);return s?new RegExp(`(^|[^\\d가-힣]|제|세종)(${s[1]}|${"영일이삼사오육칠팔구"[s[1]]})배수지`).test(n):n.includes(t)||n.includes(i+"배수지")};function Ia(n,e){var P;let t=n.toLowerCase().replace(/[.,!?~·"'%]/g,M=>M==="%"?"퍼센트":"").replace(/\s+/g,""),i=[],s;const r=M=>M.test(t),a=r(/많이|크게돌|확|훨씬|더욱/)?2.2:r(/조금|살짝|약간/)?.4:1;if(r(/마이크(를)?(꺼|끄|종료)|그만들어|음성(을)?(꺼|끄|종료)|음성인식(을)?(꺼|끄)/))return[{k:"mic"}];if(r(/도움말|명령어|사용법|뭐라고말|할수있는말/))return[{k:"help"}];if(r(/화면만|지도만/))return[{k:"clean",on:!r(/해제|취소|그만/)}];if(r(/메뉴|패널/))return[{k:"menu",on:!r(/접|닫|꺼|끄|숨|없애|치워/)}];if(r(wv)){const M=n.replace(/[.,!?]/g,"").replace(/\s*(을|를|이|가|은|는)?\s*(좀\s*)?(찾아|찾기|찾고|검색|어디).*$/,"").replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,"").trim();if(M)return[{k:"find",q:M}]}const o=r(/이동|가자|가줘|가봐|가보|로가|데려|보여|비춰|날아|선택|열어/);let l=!1;const c=e.areas.findIndex(M=>t.includes(M.gu)),u=c<0?null:e.areas[c].id,d=e.areas.findIndex(M=>t.includes(M.dong.replace(/[동읍면]$/,"")));for(const M of e.others)if(t.includes(M.name)&&o)return i.push({k:"city",id:M.id}),i;s=t.match(/(에이|a|비|b|삐|v)(?:소?블[록럭])?-?(1|2|3|일|이|삼|원|투|쓰리|둘|셋|하나)(?!\d|0|시|분|퍼)/);let h=-1;if(s&&!(/^(비|삐)$/.test(s[1])&&/^(일|이)$/.test(s[2])&&!r(/블[록럭]|누수|반전|정상|이동|보여|가/))&&(h=e.blocks.indexOf((/에이|a/.test(s[1])?"A":"B")+Ev[s[2]])),h<0&&(s=t.match(/(?:([1-6])번?째?|(첫|두|세|네|다섯|여섯)번째?)소?블[록럭]|소?블[록럭]([1-6])번?/))){let M=+(s[1]||s[3]||0)||{첫:1,두:2,세:3,네:4,다섯:5,여섯:6}[s[2]];h=u?e.blocks.indexOf(u+M):M-1}if(h>=0&&h<e.blocks.length&&(i.push({k:"block",i:h}),l=!0),!l){for(const[M,g]of e.tanks.entries())if(Av(t,g)){i.push({k:"tank",i:M}),l=!0;break}}if(!l){for(const[M,g]of e.plants.entries())if(t.includes(g)||t.includes(g.replace("정수장","")+"정수")){i.push({k:"plant",i:M}),l=!0;break}}if(!l){for(const[M,g]of(e.boosters||[]).entries())if(t.includes(g.replace(/\s/g,""))){i.push({k:"boost",i:M}),l=!0;break}}!l&&r(/교차로|사거리|네거리|거리(보기|모습|풍경)|신호등(보러|으로|쪽)/)&&(o||r(/보기|모습|풍경/))&&(i.push({k:"cross"}),l=!0),!l&&((P=e.peak)!=null&&P.re.test(t))&&(i.push({k:"mt"}),l=!0),!l&&(r(/전체|전부다|처음(으로|화면)|초기화면|도시전체/)||new RegExp(e.city+"(광역시|특별자치시|시)?(으로|로|를|을)?(보여|이동|가)").test(t))&&!Fo.some(M=>r(M[1]))&&(i.push({k:"all"}),l=!0);const v=r(/누수|물새|새는/)&&!r(/누수(를)?(꺼|끄|멈|중지|해제)/)?"leak":r(/유향|반전|역류|거꾸로흐/)?"rev":r(/정상(상태|으로|보기|운영|$|보여|재생)|누수(를)?(꺼|끄|멈|중지|해제)/)&&!r(/산정상/)?"base":null;v&&(!l&&u&&(i.push({k:"block",i:e.blocks.indexOf(u+"1")}),l=!0),i.push({k:"scen",s:v})),!l&&(r(/생활권/)&&(c>=0||d>=0)||d>=0&&o)&&(i.push({k:"area",i:c>=0?c:d}),l=!0),!l&&(s=t.match(e.gu))&&t.replace(e.gu,"").replace(new RegExp("^"+e.city+"(특별자치시|광역시|시)?"),"").replace(/로|으로|를|을|좀|이동|가자|가줘|가|보여|줘|해|주세요|봐|비춰/g,"").length<2&&(i.push({k:"gu",g:s[0]}),l=!0);let m=!1;if(s=t.match(new RegExp(`(${eu})시간(뒤|후|앞|이후|전|이전)`)))i.push({k:"dt",v:tu(s[1])*(/전/.test(s[2])?-1:1)}),m=!0;else if(s=t.match(new RegExp(`(오전|오후|새벽|아침|저녁|밤|낮)?(${eu})시(?!간)(?:(\\d{1,2})분|(반))?`))){let M=tu(s[2]);/오후|저녁|낮/.test(s[1]||"")&&M<12&&!(s[1]==="낮"&&M>6)&&(M+=12),s[1]==="밤"&&(M=M===12?0:M>=6&&M<12?M+12:M),/오전|새벽/.test(s[1]||"")&&M===12&&(M=0),M<=24&&(i.push({k:"time",h:M%24+(s[3]?+s[3]/60:s[4]?.5:0)}),m=!0)}else r(/정오/)?(i.push({k:"time",h:12}),m=!0):r(/자정/)?(i.push({k:"time",h:0}),m=!0):r(/야경|밤(으로|에|풍경|모습|보여|이)|한밤/)?(i.push({k:"time",h:21,sun:!0}),m=!0):r(/노을|해질|석양/)?(i.push({k:"time",h:17.6,sun:!0}),m=!0):r(/낮(으로|에|풍경|모습|보여)|대낮/)&&(i.push({k:"time",h:13,sun:!0}),m=!0);r(/덮어|덮기|메워|땅(을)?닫/)?i.push({k:"cut",on:!1}):r(/땅.{0,3}(파|열)|파서|굴착|땅속|지하(를)?(보|열)|단면/)&&i.push({k:"cut",on:!0});const y=(s=t.match(/(\d{1,3})(퍼센트|프로)/))?Math.min(+s[1],100)/100:r(/절반|반만|중간/)?.5:r(/최대|완전히|끝까지/)?1:r(/최소/)?0:null,x=r(/비침|투시|비치게|비쳐/)?"xr":r(/흐리|투명|흐림|희미|선명|또렷/)?"gh":null;if(x){const M=r(/선명|또렷/),g=r(/내려|낮춰|줄여|덜|약하게/)||r(Ua),S=r(/올려|높여|늘려|더|강하게/);i.push({k:"slide",id:x,...y!==null?{v:M?1-y:y}:M?{v:0}:r(Ua)?{v:0}:g?{d:-.25}:S?{d:.25}:{v:x==="xr"?1:.7}})}if(!x){for(const[M,g]of th)if(t.includes(M)&&!(M==="속도"&&/돌|재생/.test(t))){i.push({k:"mode",i:g});break}}if(!x)for(const[M,g,S]of Fo){const b=t.match(g);if(!b||M==="trans"&&r(/송수관색/))continue;const w=t.slice(b.index),I=w.search(Tv),N=w.search(Ua);I<0&&N<0||M==="bld"&&l&&N<0||i.push({k:"tog",id:M,n:S,on:N<0||I>=0&&I<N})}r(/출처|정확도/)&&i.push({k:"src"}),r(/닫아|닫기|창(을)?(꺼|끄|없)|정보(를|창)?(꺼|끄|닫|없)|선택(을)?해제|취소/)&&!i.length&&i.push({k:"close"});const p=r(/왼쪽|좌측|좌로|왼편/),_=r(/오른쪽|우측|우로|오른편/),R=r(/돌려|돌아|회전|돌리|빙글|한바퀴/),E=!l&&!x;if(r(/멈춰|멈추|정지|스톱|그만|일시중지/)&&!v?i.push({k:"stop"}):R&&!v?r(/계속|빙글|한바퀴|자동/)||!p&&!_?i.push({k:"spin",v:p?1:-1}):i.push({k:"cam",az:(p?1:-1)*.7*a}):r(/재생|시간(을)?(흐르|돌|움직)|물(을)?(흘려|흐르게)|시작/)&&!v&&!m&&i.push({k:"play"}),r(/확대|가까이|줌인|당겨|다가|크게보/)?i.push({k:"cam",z:1/(1+.8*a)}):r(/축소|멀리|줌아웃|물러|작게보|뒤로빠/)&&i.push({k:"cam",z:1+.8*a}),r(/지도처럼|지도로보|지도보기/)?i.push({k:"cam",pol:.03,face:0}):r(/위에서|내려다|수직|평면/)?i.push({k:"cam",pol:.03}):r(/옆에서|눕혀|낮게|비스듬|지평|땅높이/)&&i.push({k:"cam",pol:r(/비스듬/)?.85:1.32}),(s=t.match(/(북|동|남|서)쪽(을|으로)?(봐|바라|보기|보여|향)/))?i.push({k:"cam",face:{북:0,동:-Math.PI/2,남:Math.PI,서:Math.PI/2}[s[1]]}):E&&(s=t.match(/(북|동|남|서)쪽/))&&i.push({k:"cam",wx:{동:.5,서:-.5}[s[1]]*a||0,wy:{북:.5,남:-.5}[s[1]]*a||0}),E&&!R){const M=r(/위로|위쪽|앞으로|앞쪽|전진/)&&!m?1:r(/아래로|아래쪽|뒤로|뒤쪽|후진/)&&!r(/뒤로빠/)?-1:0;(p||_||M)&&!x&&i.push({k:"cam",r:(_?1:p?-1:0)*.45*a,f:M*.45*a})}if(!i.length&&o){const M=n.replace(/[.,!?]/g,"").replace(/\s*(으로|로|에|을|를)?\s*(좀\s*)?(이동|가자|가\s?줘|가\s?봐|가\s?보|데려|보여|비춰|날아|선택|열어|가$).*$/,"").trim();M.length>1&&i.push({k:"find",q:M})}return i}const Rv="이동|가자|(?<!로\\s?[\\d일이삼사오육칠])(?:가\\s?줘|가\\s?주세요|가\\s?봐|가\\s?보)|갈래|가고\\s?싶|데려|데리고|안내|보여|비춰|날아|선택|열어|찾아|찾기|찾고|검색|어디|가$";function Cv(n){const e=n.replace(/[.,!?~"']/g," ").replace(/\s+/g," ").trim(),t=e.match(new RegExp(`^(.+?)\\s*(?:좀|한번|빨리)?\\s*(${Rv})(.*)$`)),i=a=>a.replace(/^(저기|여기|음|어|그럼|이제|자)\s+/,"").replace(/^(건물|빌딩|장소|주소)\s+(이름\s+)?/,"").trim();if(!t)return{q:[i(e)],verb:!1,rest:""};const s=i(t[1].replace(/\s*(좀|한번|빨리)$/,"")),r=s.replace(/\s*(쪽)?(으로|로|에|을|를|은|는|이|가)$/,"").trim();return{q:r&&r!==s?[r,s]:[s],verb:!0,rest:t[3]}}const Pv=new RegExp([...th.map(n=>n[0]),...Fo.map(n=>n[1].source),"수도관|색|전체|화면|도시|시간|낮|밤|야경|지도|지하|땅속?|상황|상태|정상|누수|유향|반전|왼쪽|오른쪽|위쪽?|아래쪽?|앞|뒤|[동서남북]쪽|조금|더|많이|다시|교차로|사거리|도움말|명령어|출처"].join("|"),"g"),Vi=n=>{const e=n.charCodeAt(n.length-1)-44032;return n+(/[136]$/.test(n)&&!/3$/.test(n)?/6$/.test(n)?"으로":"로":/3$/.test(n)||e>=0&&e<11172&&e%28&&e%28!==8?"으로":"로")},Lv=[["장소",""],["건물",""],["화면",'"확대", "조금 멀리", "왼쪽으로 이동", "오른쪽으로 돌려", "위에서 보기", "지도처럼 보기", "교차로 보기", "북쪽 봐", "계속 돌려", "멈춰"'],["소블록",'"B2 누수 보여줘", "유향 반전", "정상으로"'],["색",'"수압 보여줘", "유량", "유속", "관경", "급수구역"'],["표시",'"건물 꺼", "이름표 켜", "도로 숨겨", "신호등 꺼", "송수관 꺼", "배수관 켜", "경계 꺼", "그늘 꺼"'],["땅속",'"땅 파서 보기", "다시 덮어", "비침 50%", "도시 더 흐리게"'],["시간",'"오후 3시", "두 시간 뒤", "재생", "멈춰", "야경 보여줘"'],["메뉴",'"메뉴 열어", "메뉴 접어", "화면만 보기"'],["기타",'"출처 보여줘", "닫아", "도움말", "마이크 꺼"']];function Dv(n,e){const{N:t,M:i,st:s}=n,r=C=>document.querySelector(C),a=r("#mic"),o=r("#say"),l={blocks:t.blocks.map(C=>C.id),tanks:t.tanks.map(C=>C.name),plants:t.plants.map(C=>C.name),boosters:(t.boosters||[]).map(C=>C.name),areas:t.areas,city:Ot.name,others:Object.keys(ni).filter(C=>C!==dl).map(C=>({id:C,name:ni[C].name})),peak:Ot.peak,gu:new RegExp(Object.keys(i.base.gu).sort((C,F)=>F.length-C.length).flatMap(C=>/[읍면]$/.test(C)?[C,C.slice(0,-1)+"(?=으?로|을|를|보여|이동|가자|가줘|$)"]:[C]).join("|"))};let c;const u=(C,F,H)=>{if(o.replaceChildren(),C){const Z=document.createElement("b");Z.textContent=C,o.append(Z)}if(F){const Z=document.createElement("span");Z.textContent=F,o.append(Z)}o.hidden=!1,clearTimeout(c),H||(c=setTimeout(()=>{b?u("",'듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',!0):o.hidden=!0},5e3))},d=(C,F)=>{C.type==="checkbox"?C.checked=F:C.value=F,C.dispatchEvent(new Event("input",{bubbles:!0}))},h=C=>r(C).click(),v=C=>{const F=C.map(Z=>Z[0]),H=C.map(Z=>Z[1]);return[(Math.min(...F)+Math.max(...F))/2,(Math.min(...H)+Math.max(...H))/2]},m=()=>r("#clock").textContent,y=()=>{const C=r("#views [data-b][aria-pressed=true]");return C?+C.dataset.b:-1},x=()=>{s.cut&&h("#cut")},p=C=>{x();const F=n.view(),H=F.d,Z=Math.sin(F.az),re=Math.cos(F.az);if(C.z&&(F.d*=C.z),C.az&&(F.az+=C.az),C.pol&&(F.pol=C.pol),C.face!==void 0){const le=C.face-F.az;F.az+=Math.atan2(Math.sin(le),Math.cos(le))}return F.x+=((C.r||0)*re-(C.f||0)*Z+(C.wx||0))*H,F.y+=((C.r||0)*Z+(C.f||0)*re+(C.wy||0))*H,n.glide(F),C.z?C.z<1?"확대했습니다":"축소했습니다":C.az?"화면을 돌렸습니다":C.pol?"보는 각도를 바꿨습니다":C.face!==void 0?"보는 방향을 바꿨습니다":"화면을 옮겼습니다"};let _=null;const R=(C,F)=>{if(C.kind==="dong")return`${C.gu} ${Vi(C.do)} 이동했습니다`.trim();const[H]=C.groups[F],Z=H.a,re=C.same||C.groups.length,le=H.no?Z[2]+"번지":Z[2].trim(),ue=Z[0]?`${(Z[0]+" "+(C.kind==="name"?Z[1]:"")).trim()} (${le})`:le;return(C.other&&!F?`${C.want}번지에는 건물 자료가 없어 가까운 `:"")+ue+(Z[0]?" 건물로":"로")+" 이동했습니다"+(re>1&&C.kind==="name"?`. 비슷한 곳이 ${re-1}곳 더 있습니다. "다음"이라고 하면 보여 드립니다`:"")},E=/^(block|tank|plant|boost|area|all|gu|cross|mt|city|scen)$/,P=async C=>{const F=C.replace(/[\s.,!?]/g,"");if(/^(그?다음|다른)(곳|데|거|건물|장소)?(을|를|으로|로)?(보여줘|보여주세요|이동|이동해줘|가줘|가자)?$/.test(F))return{cs:[{k:"next"}],s:9};const H=Ia(C,l),Z=H.filter(Fe=>Fe.k!=="find"),re=Cv(C);if(Z.some(Fe=>/^(mic|help|menu|clean)$/.test(Fe.k)))return{cs:H,s:9};const le=Z.find(Fe=>Fe.k==="city");if(le&&new RegExp("^"+ni[le.id].name+"(특별자치시|광역시|시)?(화면|지도|전체|도시)?$").test(re.q[0].replace(/\s+/g,"")))return{cs:[le],s:9};const ue=re.q[0].replace(/\s+/g,""),$=!ue.replace(l.gu,"").replace(new RegExp("^"+Ot.name+"(특별자치시|광역시|시)?"),""),de=$?"":ue.replace(Pv,"").replace(l.gu,"").replace(Ot.name,"").replace(/시$/,"");if(Z.length&&(!re.verb&&!/[동가리]\s*(산\s*)?[\d일이삼사오육칠팔구십백천]/.test(C)||!de||Z.some(Fe=>E.test(Fe.k))&&(/배수지|정수장|가압장|블[록럭]|생활권|누수|반전|교차로|사거리/.test(ue)||t.areas.some(Fe=>Fe.dong===ue))))return{cs:H,s:9};if(ue.length<2)return{cs:Z,s:Z.length?9:0};let pe=null,Me=re.q[0];for(const Fe of re.q){const ce=await e.place(Fe,re.verb);ce&&(!pe||ce.score>pe.score)&&(pe=ce,Me=Fe)}const se=(pe==null?void 0:pe.score)||0,Ee=pe&&(pe.kind!=="name"||se>=5.5||se>=4&&pe.len>=4);return Z.length&&!Ee?{cs:Z,s:9}:!re.verb&&!(pe&&(pe.kind!=="name"||se>=5.5&&pe.len>=3||se>=4&&pe.len>=5))?{cs:[],s:0}:{cs:[{k:"find",q:Me,r:pe},...re.rest?Ia(re.rest,l).filter(Fe=>Fe.k!=="find"):[]],s:se>=4||(pe==null?void 0:pe.kind)==="addr"&&se?9:.5+se}},M=async C=>{switch(C.k){case"block":return x(),h(`#views [data-b="${C.i}"]`),`소블록 ${Vi(l.blocks[C.i])} 이동했습니다`;case"area":return x(),h(`#views [data-v="${C.i}"]`),`${t.areas[C.i].gu} 생활권으로 이동했습니다`;case"all":return x(),h('#views [data-v="all"]'),`${Ot.name} 전체를 보여 드립니다`;case"gu":{x(),e.clear();const F=Object.keys(i.base.gu).find(re=>re.startsWith(C.g)),[H,Z]=v(i.base.gu[F][0]);return n.go(H,Z,9500,.8,.3),`${Vi(F)} 이동했습니다`}case"tank":case"plant":{x(),e.clear();const F=(C.k==="tank"?t.tanks:t.plants)[C.i];return n.go(F.p[0],F.p[1],C.k==="tank"?520:900,.9,.4),F.ext?`${F.name} 물이 들어오는 자리로 이동했습니다. 정수장은 시 밖에 있습니다`:`${Vi(F.name)} 이동했습니다`}case"boost":{x(),e.clear();const F=t.boosters[C.i];return n.go(F.p[0],F.p[1],260,.95,.4),`${Vi(F.name)} 이동했습니다`}case"cross":{const F=e.cross();return F?`가까운 교차로로 이동했습니다. ${F}`:"신호 교차로를 찾지 못했습니다"}case"mt":return x(),e.clear(),n.go(...Ot.peak.at),`${Vi(Ot.peak.name)} 이동했습니다`;case"city":return setTimeout(()=>Xu(C.id),700),`${ni[C.id].name} 화면을 엽니다`;case"find":{x();const F=C.r;return!F||!F.score?(F==null?void 0:F.kind)==="addr"?`${F.want}번지에는 건물 자료가 없습니다`:`"${C.q}" 이름의 건물이나 주소를 찾지 못했습니다`:(_={r:F,i:0},e.visit(F),R(F,0))}case"next":return!_||_.r.groups.length<2?"이어서 보여 드릴 다른 곳이 없습니다":(x(),_.i=(_.i+1)%_.r.groups.length,e.visit(_.r,_.i),R(_.r,_.i));case"scen":{let F=y(),H="";return F<0&&(F=0,M({k:"block",i:F}),H=`소블록 ${l.blocks[0]}에서 `),n.scenario(F,C.s),e.block(F),H+{leak:"누수 상황을 보여 드립니다",rev:"유향 반전 상황을 보여 드립니다",base:"정상 상태로 돌렸습니다"}[C.s]}case"mode":return h(`#mode [data-m="${C.i}"]`),`수도관을 ${["유량","수압","유속","관경","급수구역"][C.i]} 색으로 보여 드립니다`;case"tog":return d(r(`#left [data-k="${C.id}"]`),C.on),`${C.id==="trans"&&t.mains_virtual?"배수지 공급관":C.n} ${C.on?"켬":"끔"}`;case"slide":{const F=r("#"+C.id),H=Math.max(0,Math.min(1,C.v??+F.value+C.d));return d(F,H),`${C.id==="xr"?"수도관 비침":"도시 흐리게"} ${Math.round(H*100)}%`}case"cut":return s.cut!==C.on&&h("#cut"),C.on?"화면 가운데 땅을 팠습니다":"땅을 다시 덮었습니다";case"time":case"dt":{C.sun&&d(r('#left [data-k="sun"]'),!0);const F=((C.k==="dt"?s.h+C.v:C.h)%24+24)%24;return d(r("#hour"),F),`시각을 ${m()}로 맞췄습니다`}case"play":return s.play||h("#play"),"시간을 재생합니다";case"stop":return s.play&&h("#play"),n.halt(),"멈췄습니다";case"spin":return x(),n.halt(),s.spin=C.v,'화면을 계속 돌립니다. "멈춰"라고 하면 섭니다';case"src":return h("#src"),"출처를 보여 드립니다";case"menu":return e.menu(C.on),C.on?"메뉴를 열었습니다":"메뉴를 접었습니다";case"clean":return e.clean(C.on),C.on?'화면만 보여 드립니다. "메뉴 열어"라고 하면 다시 나옵니다':"메뉴를 다시 보여 드립니다";case"close":return e.clear(),"닫았습니다";case"help":return e.panel(`<h2>음성 명령</h2><dl class="vh">${Lv.map(([F,H])=>[F,F==="장소"?`"B2 보여줘", "${t.areas[0].gu} 생활권으로 가", "${t.tanks[0].name}로 이동", "${Ot.name} 전체", "${l.others[0].name} 보여줘"`:F==="건물"?Ot.say:H]).map(([F,H])=>`<dt>${F}</dt><dd>${H}</dd>`).join("")}</dl><p class="note">비슷하게 말해도 알아듣습니다. "B2 누수 보여 주고 확대해 줘"처럼 이어서 말해도 됩니다. 키보드 M으로도 마이크를 켜고 끕니다.</p><p class="note">말소리는 브라우저의 음성 인식 기능이 글자로 바꿉니다. 크롬과 엣지는 이때 소리를 자기 회사 서버로 보냅니다. 이 사이트는 소리를 저장하지 않습니다.</p>`),"할 수 있는 말을 보여 드립니다";case"mic":return k(),"마이크를 껐습니다";default:return p(C)}},g=async(C,F)=>{let H=C[0].trim(),Z=[],re=0;for(const ue of C){const $=await P(ue.trim());if($.s>re&&(re=$.s,H=ue.trim(),Z=$.cs),re>=9)break}if(!Z.length)return u(H,'알아듣지 못한 명령입니다. "도움말"이라고 말해 보세요.'),[];const le=[];for(const ue of Z)le.push(await M(ue));return u(H,le.join(", ")),Z},S=window.SpeechRecognition||window.webkitSpeechRecognition;let b=!1,w=null,I=0,N=Promise.resolve();const O=()=>{a.setAttribute("aria-pressed",b),a.setAttribute("aria-label",b?"마이크 끄기":"마이크 켜기"),a.title=b?"마이크 끄기 (M)":"음성으로 조작하기 (M)"},k=()=>{b=!1,O();try{w==null||w.stop()}catch{}w=null,o.hidden=!0},G=()=>{if(!S){u("","이 브라우저는 음성 인식을 지원하지 않습니다. 크롬이나 엣지에서 열어 주세요.");return}b=!0,I=0,O(),j(),e.load().catch(()=>{}),u("",'듣고 있습니다. "도움말"이라고 말하면 명령을 보여 줍니다.',!0)},j=()=>{const C=w=new S;C.lang="ko-KR",C.continuous=!0,C.interimResults=!0,C.maxAlternatives=4;const F=new Set;C.onresult=H=>{if(w===C){I=0;for(let Z=H.resultIndex;Z<H.results.length;Z++){const re=H.results[Z];if(!re.isFinal){u(re[0].transcript.trim(),"",!0);continue}if(F.has(Z))continue;F.add(Z);const le=Array.from(re,ue=>ue.transcript).filter(ue=>ue.trim());le.length&&(N=N.then(()=>g(le)).catch(ue=>{console.error(ue),u(le[0],"명령을 실행하지 못했습니다.")}))}}},C.onerror=H=>{if(w!==C)return;const Z={"not-allowed":"마이크 사용이 막혀 있습니다. 주소창 왼쪽의 사이트 설정에서 마이크를 허용해 주세요.","service-not-allowed":"브라우저가 음성 인식을 막았습니다. 크롬이나 엣지에서 열어 주세요.","audio-capture":"마이크를 찾지 못했습니다. 마이크 연결을 확인해 주세요.","language-not-supported":"이 브라우저는 한국어 음성 인식을 지원하지 않습니다."}[H.error];Z?(k(),u("",Z)):H.error==="network"&&++I>2&&(k(),u("","음성 인식 서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요."))},C.onend=()=>{b&&w===C&&setTimeout(()=>b&&w===C&&j(),250+I*600)};try{C.start()}catch(H){console.error(H),k(),u("","마이크를 켜지 못했습니다. 다시 눌러 주세요.")}};return a.onclick=()=>b?k():G(),addEventListener("keydown",C=>{C.key.toLowerCase()==="m"&&!C.ctrlKey&&!C.metaKey&&!C.altKey&&!C.repeat&&!/^(search|text)$/.test(C.target.type||"")&&a.click()}),document.addEventListener("visibilitychange",()=>{document.hidden&&b&&k()}),O(),{command:C=>g([C]),parse:C=>Ia(C,l)}}const Gn=n=>document.querySelector(n),Wi=(n,e)=>(Gn("#load u").style.width=n+"%",Gn("#load span").textContent=e,new Promise(t=>setTimeout(t,20)));document.title=Ot.name+" 상수도 3D 물흐름";Gn("#top h1").textContent=document.title;Gn("#load b").textContent=Ot.name+" 지도를 불러오는 중";async function Nv(){await Wi(4,"자료 목록");const n=await(await fetch(xn+"meta.json")).json(),e=n.net,[t,i,s,r,a,o,l,c]=await Promise.all([jn(xn+"terrain.bgz"),jn(xn+"buildings.bgz"),jn(xn+"roads.bgz"),jn(xn+"water.bgz"),jn(xn+"network.bgz"),qu(xn+"scenario.bgz"),jn(xn+"lanes.bgz"),jn(xn+"cover.bgz")]);await Wi(35,"지형");const u=px(n.base,t),d=mx(a,e.n,e.nc),h=new G0({canvas:Gn("#gl"),antialias:!1,powerPreference:"high-performance"});h.setPixelRatio(Math.min(devicePixelRatio,2)),h.shadowMap.enabled=!0,h.shadowMap.type=_s,h.shadowMap.autoUpdate=!1,h.toneMapping=Yr,h.toneMappingExposure=1;const v=new Hs,m=new Hs,y=new vn(42,1,2,9e4);v.fog=new tl(12175827,22e-6),await Wi(45,`건물 ${n.buildings.stats.total.toLocaleString()}동`);const x=Xx(i,n.buildings.tiles,u);await Wi(70,"도로와 하천");const p=qx(c,n.cover,n.base),_=Gx(u,x.dens),R=qc(s,n.surface.roads.tiles,Vx(),0),E=qc(r,n.surface.water.tiles,Wx(),0),P=Yx(u,p,e.tanks.map(U=>[...U.p,Math.sqrt((U.vol||2e4)/5/Math.PI)+5])),M=Kx(u);M.visible=!1;const g=xv(tv(l,n.lanes),n.lanes,u);v.add(_,R,E,x.grp,P,M,g),await Wi(82,`수도관 ${e.stats.km.toLocaleString()} km`);const S=Qx(d,e.mains);m.add(S.dist,S.trans);const b=new tn,w=new nn({color:13621468,roughness:.55}),I=new nn({color:1929103,roughness:.08}),N=(U,q)=>new K(U[0],q,-U[1]);v.add(b);for(const U of e.tanks){if(e.mains_virtual&&/정수장/.test(U.name))continue;const q=Math.sqrt((U.vol||2e4)/5/Math.PI),z=[...Array(12)].map((J,te)=>u.at(U.p[0]+q*Math.cos(te*.5236),U.p[1]+q*Math.sin(te*.5236))),X=Math.max(U.z,...z),ie=X-Math.min(U.z,...z)+5,oe=new gt(new ti(q,q,ie,48),w);oe.position.copy(N(U.p,X+4.5-ie/2)),oe.castShadow=!0;const L=new gt(new ti(q*.94,q*.94,.3,48),I);L.position.copy(N(U.p,X+4.6)),b.add(oe,L)}for(const U of e.plants){if(U.ext)continue;const q=Math.round(Math.sqrt(U.cap/9e3));for(let z=0;z<q;z++)for(let X=0;X<3;X++){const ie=U.p[0]+(z-q/2)*34,oe=U.p[1]+(X-1)*34,L=new gt(new ti(14,14,4,40),w),J=new gt(new ti(12.8,12.8,.3,40),I),te=u.at(ie,oe);L.position.set(ie,te+1.4,-oe),J.position.set(ie,te+3.35,-oe),L.castShadow=!0,b.add(L,J)}}const O=new nn({color:14275268,roughness:.8}),k=new nn({color:2781096,roughness:.6});for(const U of e.boosters||[]){const q=new gt(new li(7,3.4,5),O),z=new gt(new li(7.6,.35,5.6),k);q.position.copy(N(U.p,U.z+1.5)),z.position.copy(N(U.p,U.z+3.35)),q.castShadow=z.castShadow=!0,b.add(q,z)}const G=new tn;m.add(G);const j=(U,q,z,X)=>{const ie=[],oe=[],L=[];U.forEach(([ae,fe],xe)=>{const Oe=u.at(ae,fe);if(ie.push(ae,Oe,-fe,ae,Oe+q,-fe),oe.push(1,0),xe<U.length-1){const he=xe*2;L.push(he,he+1,he+2,he+1,he+3,he+2)}});const J=new St;return J.setAttribute("position",new st(ie,3)),J.setAttribute("a",new st(oe,1)),J.setIndex(L),new gt(J,new Tt({transparent:!0,depthWrite:!1,side:Bt,uniforms:{c:{value:new He(z)},o:{value:X}},vertexShader:"attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float o;varying float v;void main(){gl_FragColor=vec4(c,o*(v*v*.75+smoothstep(.93,1.,v)));}"}))},C=U=>{const q=[];for(let z=0;z<U.length-1;z++){const X=Math.max(1,Math.ceil(Math.hypot(U[z+1][0]-U[z][0],U[z+1][1]-U[z][1])/40));for(let ie=0;ie<X;ie++)q.push([U[z][0]+(U[z+1][0]-U[z][0])*ie/X,U[z][1]+(U[z+1][1]-U[z][1])*ie/X])}return q.push(U[U.length-1]),q};for(const U of e.areas)for(const q of U.ring)G.add(j(C(q),70,16777215,.32));const F=[16757844,16743001,16767053,8315009,5035972,12033023];e.blocks.forEach((U,q)=>{const z=j(C(U.ring),34,F[q],.75);U.col="#"+new He(F[q]).getHexString(),G.add(z)});const H=new tn;m.add(H);const Z=new gt(new ol(.86,1,64).rotateX(-Math.PI/2),new nl({color:16730682,transparent:!0,side:Bt,depthTest:!1})),re=new Cf(new St().setAttribute("position",new st(new Float32Array(900),3)),new yu({color:10217471,size:3,transparent:!0,opacity:.9,depthTest:!1}));H.add(Z,re),H.visible=!1;const le=new gt(new ll(1,48,32),new Tt({side:jt,depthWrite:!1,fog:!1,uniforms:{sd:{value:new K(0,1,0)},dy:{value:1},lw:{value:0},hz:{value:new He}},vertexShader:"varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position*50000.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 v;uniform vec3 sd,hz;uniform float dy,lw;float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.3);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(v);float y=max(d.y,0.);float s=max(dot(d,sd),0.);vec3 z=mix(vec3(.006,.012,.03),vec3(.12,.27,.56),dy);vec3 c=mix(hz,z,pow(smoothstep(0.,.75,y),.55));c+=vec3(1.,.45,.15)*lw*dy*pow(s,6.)*.6*(1.-y);c+=vec3(1.,.9,.75)*dy*(pow(s,350.)*2.+pow(s,24.)*.14);
if(d.y>.02){vec2 q=d.xz/(d.y+.12)*1.6;float f=.5*n(q)+.25*n(q*2.1)+.13*n(q*4.3)+.07*n(q*9.)+.05*n(q*19.);float k=smoothstep(.50,.74,f)*smoothstep(.02,.22,d.y);c=mix(c,mix(vec3(.02,.025,.04),mix(vec3(.80,.83,.87),vec3(1.,.7,.5),lw*.7),dy),k*.62);if(dy<.4)c+=(1.-k)*(1.-dy*2.5)*step(.9985,h(floor(d.xz/(d.y+.3)*420.)))*.5;}gl_FragColor=vec4(c,1.);}`}));le.frustumCulled=!1,le.renderOrder=-5,v.add(le);const ue=new Bf(16777215,3);ue.castShadow=!0,ue.shadow.mapSize.set(4096,4096),ue.shadow.bias=-4e-4,ue.shadow.normalBias=.6;const $=new If(12572394,7037520,1);v.add(ue,ue.target,$);const de=new Cs(h),pe=new Hs;let Me=null;const se=new ix(y,h.domElement);se.enableDamping=!0,se.dampingFactor=.08,se.maxPolarAngle=1.5,se.minDistance=12,se.maxDistance=52e3,se.zoomToCursor=!0;const Ee=new cx(h,new Ft(4,4,{type:zt,depthTexture:new Ti(4,4,Zt)})),Fe=new kc(v,y),ce=new ux(y),Ce=new kc(m,y);Ce.clear=!1,Ce.clearDepth=!0;const Pe=new $i(new Te(4,4),.22,.45,1.05);Ee.addPass(Fe),Ee.addPass(ce),Ee.addPass(Ce),Ee.addPass(Pe),Ee.addPass(new dx),Ee.addPass(new fx);const Ne=()=>{const U=innerWidth,q=innerHeight;h.setSize(U,q),Ee.setPixelRatio(h.getPixelRatio()),Ee.setSize(U,q),y.aspect=U/q,y.updateProjectionMatrix(),me.dirty=!0},me={h:8,play:!1,mode:0,xray:1,cut:!1,cutR:20,cutC:null,sunLink:!1,ex:1,q:!0,scen:null,blk:-1,dirty:!0,trans:!0,distr:!0,minDn:0,ghost:.1},Ve=()=>{const U=me.sunLink?me.h:14.2,q=(U-6)/12*Math.PI,z=Math.sin(q)*(me.sunLink?58:46)*Math.PI/180,X=(U-12)/12*Math.PI*1.05,ie=new K(Math.sin(X)*-Math.cos(z)*-1*-1,Math.sin(z),Math.cos(X)*Math.cos(z)),oe=qi.smoothstep(Math.sin(z),-.06,.22),L=1-qi.smoothstep(Math.sin(z),.05,.5);un.night.value=1-oe,ue.userData.dir=oe>.02?ie:new K(.4,.8,.3).normalize(),ue.color.setRGB(1,1-.32*L,1-.6*L),ue.intensity=.12+3.3*oe,$.intensity=.08+.35*oe,v.fog.color.setRGB(.012+.5*oe+.1*L*oe,.018+.58*oe-.06*L*oe,.032+.67*oe-.22*L*oe),v.fog.density=14e-6;const J=le.material.uniforms;J.sd.value.copy(ie),J.dy.value=oe,J.lw.value=L,J.hz.value.copy(v.fog.color),pe.add(le),Me==null||Me.dispose(),Me=de.fromScene(pe,0,1,9e4),v.add(le),v.environment=Me.texture,v.environmentIntensity=.25+.55*oe,me.dirty=!0},ft=(U,q,z,X,ie)=>{const oe=u.at(U,q);return{t:new K(U,oe,-q),c:new K(U+Math.sin(ie)*Math.sin(X)*z,oe+Math.cos(X)*z,-q+Math.cos(ie)*Math.sin(X)*z)}};let we=null;const Et=(U,q,z,X=.95,ie=.35,oe=1800)=>{const L=ft(U,q,z,X,ie);if(me.spin=0,!oe){y.position.copy(L.c),se.target.copy(L.t);return}we={a:y.position.clone(),b:se.target.clone(),c:L.c,t:L.t,s:performance.now(),ms:oe}},_t=()=>{const U=(we==null?void 0:we.c)||y.position,q=(we==null?void 0:we.t)||se.target,z=U.clone().sub(q),X=z.length();return we!=null&&we.b2?{...we.b2}:{x:q.x,y:-q.z,d:X,pol:Math.acos(qi.clamp(z.y/X,-1,1)),az:Math.atan2(z.x,z.z)}},xt=n.base,We=qi.clamp,Nt=(U,q=1100)=>{me.spin=0,U.d=We(U.d,20,45e3),U.pol=We(U.pol,.03,1.42),U.x=We(U.x,xt.x0,xt.x0+(xt.w-1)*xt.cell),U.y=We(U.y,xt.y0,xt.y0+(xt.h-1)*xt.cell),we=null;const z=y.position.clone().sub(se.target),X=z.length();let ie={x:se.target.x,y:-se.target.z,d:X,pol:Math.acos(We(z.y/X,-1,1)),az:Math.atan2(z.x,z.z)};ie.az+=Math.round((U.az-ie.az)/6.2832)*6.2832,we={a2:ie,b2:U,h0:se.target.y-u.at(ie.x,ie.y),s:performance.now(),ms:q}},Y=kx(n.geo,h),et={sat:Y,M:n,N:e,E:d,G:u,P:S,B:x,st:me,go:Et,view:_t,glide:Nt,halt:()=>{me.spin=0,we=null},light:Ve,cam:y,ctl:se,sc:o,U:un,PU:Kt,roads:R,water:E,grp:{terr:_,str:g,roads:R,water:E,bld:x.grp,tree:P,fac:b,bd:G},setCut(U){if(me.cut=U,U){let q=1e9,z=se.target.x,X=-se.target.z,ie=z,oe=X;for(let L=0;L<d.n;L++){const J=d.off[L]*3,te=d.xyz[J],ae=d.xyz[J+1],fe=Math.hypot(te-z,ae-X);if(fe<260){const xe=fe-Math.min(d.dn[L],600)*.35;xe<q&&(q=xe,ie=te,oe=ae)}}me.cutC=[ie,oe],M.userData.build(me.cutC[0],me.cutC[1],me.cutR,6.5),un.cut.value.set(me.cutC[0],-me.cutC[1],me.cutR,1)}else un.cut.value.w=0;M.visible=U,me.dirty=!0,Kt.uTrue.value=U?1:0},scenario(U,q){if(S.ov.clear(),me.scen=q&&q!=="base"?{i:U,k:q}:null,me.scen&&S.ov.set(U,{k:U+q,s:o[U][q]}),H.visible=q==="leak",H.visible){const[z,X]=e.blocks[U].leak.p;H.position.set(z,u.at(z,X)+1,-X)}}},Je=new Ft(1,1),ge=new Uint8Array(4),pt=(U,q)=>{const z=innerWidth,X=innerHeight;new Hs,y.setViewOffset(z,X,U,q,1,1);const ie=x.grp.visible;v.overrideMaterial=x.pick;const oe=[_,g,R,E,P,M,b,le].map(ae=>[ae,ae.visible]);oe.forEach(([ae])=>ae.visible=!1),v.background;const L=new He,J=h.getClearAlpha();h.getClearColor(L),h.setClearColor(0,0),h.setRenderTarget(Je),h.clear(),h.render(v,y),h.readRenderTargetPixels(Je,0,0,1,1,ge),h.setRenderTarget(null),h.setClearColor(L,J),v.overrideMaterial=null,oe.forEach(([ae,fe])=>ae.visible=fe),y.clearViewOffset();const te=ge[0]+ge[1]*256+ge[2]*65536;return te&&ie?te-1:-1};let Ue=null;h.domElement.addEventListener("pointerdown",U=>{Ue=[U.clientX,U.clientY],we=null,me.spin=0}),h.domElement.addEventListener("pointerup",U=>{if(!Ue||Math.hypot(U.clientX-Ue[0],U.clientY-Ue[1])>4)return;const q=y.position.distanceTo(se.target);let z=me.xray>.15||me.cut?S.pick(y,U.clientX,U.clientY,innerWidth,innerHeight,se.target.x,se.target.z,Math.max(q*2.5,800)):-1;if(z>=0)return Ie.pipe(z);const X=pt(U.clientX,U.clientY);X>=0?Ie.building(X):Ie.clear()});const Ie=yv(et);et.voice=Dv(et,Ie),Ve(),addEventListener("resize",Ne),Ne(),S.hour(me.h),n.base,Et(...Wu(n.base),.86,.32,0),Y.init().then(U=>Ie.sat(U)),await Wi(100,"화면 준비");let D=performance.now(),f=new K,A=-1;const B=new K,V=U=>{const q=Math.min((U-D)/1e3,.1);if(D=U,me.play&&(me.h=(me.h+q*.6)%24,Ie.time(),me.sunLink&&Math.abs(me.h-A)>.12&&(A=me.h,Ve())),we){const ie=Math.min((U-we.s)/we.ms,1),oe=ie<.5?4*ie**3:1-(-2*ie+2)**3/2;if(we.b2){const L=we.a2,J=we.b2,te=fe=>L[fe]+(J[fe]-L[fe])*oe,ae=ft(te("x"),te("y"),L.d*(J.d/L.d)**oe,te("pol"),te("az"));ae.c.y+=we.h0*(1-oe),ae.t.y+=we.h0*(1-oe),y.position.copy(ae.c),se.target.copy(ae.t)}else y.position.lerpVectors(we.a,we.c,oe),se.target.lerpVectors(we.b,we.t,oe);ie>=1&&(we=null)}if(me.spin&&!we){const ie=y.position.clone().sub(se.target).applyAxisAngle(new K(0,1,0),me.spin*q*.16);y.position.copy(se.target).add(ie)}se.update();const z=u.at(y.position.x,-y.position.z);y.position.y<z+2.5&&(y.position.y=z+2.5);const X=y.position.distanceTo(se.target);if(y.near=Math.max(.6,Math.min(X*.05,y.position.y-z)),y.far=Math.max(6e4,X*4),y.updateProjectionMatrix(),me.dirty||y.position.distanceTo(f)>X*.04){f.copy(y.position),me.dirty=!1;const ie=qi.clamp(X*1.05,140,9e3),oe=ue.shadow.camera,L=se.target;oe.left=oe.bottom=-ie,oe.right=oe.top=ie,oe.near=10,oe.far=ie*4+3e3,oe.updateProjectionMatrix(),ue.target.position.copy(L),ue.position.copy(L).addScaledVector(ue.userData.dir,ie*2+1200),ue.shadow.normalBias=Math.max(.15,ie/2500),ue.target.updateMatrixWorld(),h.shadowMap.needsUpdate=!0,P.userData.update(L.x,-L.z,X)}if(Y.update(se.target.x,-se.target.z,X),P.visible=P.visible&&me.tree!==!1,g.visible&&!we&&g.userData.update(se.target.x,-se.target.z,X)&&(me.dirty=!0),S.hour(me.h),Kt.uT.value=U/1e3,un.time.value=U/1e3,Kt.uPix.value=2*Math.tan(y.fov*Math.PI/360)/innerHeight*(X>9e3?.8:1.25),Kt.uLam.value=2**Math.round(Math.log2(Math.max(6,X/26))),Kt.uMin.value=Math.max(me.minDn,X>9e3?120:0),Kt.uEx.value=me.cut?3:me.ex,Kt.uFar.value=X<600?60+X*4*(1+(X/300)**2):1e9,Kt.uAlpha.value=me.cut?1:me.xray,un.ghost.value=me.cut?0:me.ghost||0,S.dist.visible=me.distr,S.trans.visible=me.trans,Ce.enabled=!me.cut,me.cut?S.dist.parent!==v&&v.add(S.dist,S.trans):S.dist.parent!==m&&m.add(S.dist,S.trans),G.visible=me.bd!==!1&&X>420,H.visible){const ie=U/1400%1,oe=Math.max(12,X*.05);Z.scale.setScalar(oe*(.2+ie)),Z.material.opacity=1-ie;const L=re.geometry.attributes.position;for(let J=0;J<300;J++){const te=(U/900+J*.618)%1,ae=J*2.4;L.setXYZ(J,Math.cos(ae)*te*oe*.22,(te*2.2-te*te*2.4)*oe*.28,Math.sin(ae)*te*oe*.22)}L.needsUpdate=!0}ce.enabled=me.q&&X<5e3,Ee.render(q),Ie.labels(y,X,B),Ie.compass(y,se),et.frames=(et.frames||0)+1,requestAnimationFrame(V)};requestAnimationFrame(V),window.__app=et,setTimeout(()=>{Gn("#load").style.opacity=0,setTimeout(()=>Gn("#load").remove(),700)},300)}Nv().catch(n=>{console.error(n),Gn("#load b").textContent="불러오지 못했습니다",Gn("#load span").textContent=n.message});
