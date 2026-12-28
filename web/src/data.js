export async function bin(u){const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);let b=await r.arrayBuffer();const h=new Uint8Array(b,0,2);if(h[0]===31&&h[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return b}
export const jz=async u=>JSON.parse(new TextDecoder().decode(await bin(u)))
import {C} from './cities.js'
export const D=(import.meta.env.VITE_DATA||'./')+C.dir
export function ground(base,buf){const {w,h,x0,y0,cell}=base,q=new Uint16Array(buf,0,w*h),ins=new Uint16Array(buf,w*h*2,w*h),z=new Float32Array(w*h);for(let i=0;i<z.length;i++)z[i]=(q[i]-1000)/10
 const at=(x,y)=>{let u=Math.min(Math.max((x-x0)/cell,0),w-1.001),v=Math.min(Math.max((y-y0)/cell,0),h-1.001);const i=u|0,j=v|0,a=u-i,b=v-j,k=j*w+i;return a+b<=1?z[k]+a*(z[k+1]-z[k])+b*(z[k+w]-z[k]):z[k+w+1]+(1-a)*(z[k+w]-z[k+w+1])+(1-b)*(z[k+1]-z[k+w+1])}
 return{z,ins,at,...base}}
export function network(buf,n,nc){const v=new DataView(buf),E={n,cnt:new Uint16Array(n),dn:new Uint16Array(n),zone:new Uint8Array(n),closed:new Uint8Array(n),blk:new Int8Array(n),len:new Float32Array(n),off:new Uint32Array(n+1)};for(let i=0;i<n;i++){const o=i*12;E.cnt[i]=v.getUint16(o,1);E.dn[i]=v.getUint16(o+2,1);E.zone[i]=v.getUint8(o+4);E.closed[i]=v.getUint8(o+5);E.blk[i]=v.getInt8(o+6);E.len[i]=v.getFloat32(o+8,1);E.off[i+1]=E.off[i]+E.cnt[i]}
 let o=n*12;E.xyz=new Float32Array(buf,o,nc*3);o+=nc*12;E.q=new Int16Array(buf,o,24*n);o+=48*n;E.name=new Uint16Array(buf,o,n);o+=2*n;o+=(4-(2*n)%4)%4;E.p=new Uint8Array(buf,o,24*n);return E}
export const dq=s=>{const a=s/200;return Math.sign(a)*a*a}
