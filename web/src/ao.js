import * as THREE from 'three'
import {Pass,FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js'
// 깊이 버퍼만 쓰는 간단한 화면공간 그늘
export class AOPass extends Pass{constructor(cam){super();this.cam=cam;this.m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:null},d:{value:null},ip:{value:new THREE.Matrix4()},p:{value:new THREE.Matrix4()},r:{value:9},px:{value:new THREE.Vector2()},k:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform mat4 ip,p;uniform float r,k;uniform vec2 px;
vec3 P(vec2 q){vec4 a=ip*vec4(vec3(q,texture2D(d,q).x)*2.-1.,1.);return a.xyz/a.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).x;if(z>=1.){gl_FragColor=c;return;}vec3 o=P(u);vec3 dx1=P(u+vec2(px.x,0.))-o,dx2=o-P(u-vec2(px.x,0.)),dy1=P(u+vec2(0.,px.y))-o,dy2=o-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float R=min(r*p[1][1]/-o.z*.5,.12),s=0.;vec2 asp=vec2(px.x/px.y,1.);
for(int i=0;i<16;i++){float f=(float(i)+g)/16.,a=6.2832*(g+float(i)*.618034);vec3 v=P(u+vec2(cos(a),sin(a))*asp*R*sqrt(f))-o;float l=length(v)+1e-4;s+=max(dot(v/l,n)-.08,0.)*smoothstep(r*2.2,r*.4,l);}
float ao=clamp(1.-s/16.*2.3*k,0.,1.);gl_FragColor=vec4(c.rgb*mix(vec3(ao),vec3(1.),.12),c.a);}`});this.q=new FullScreenQuad(this.m)}
 setSize(w,h){this.m.uniforms.px.value.set(1/w,1/h)}
 render(R,w,r){const u=this.m.uniforms;u.t.value=r.texture;u.d.value=r.depthTexture;u.p.value.copy(this.cam.projectionMatrix);u.ip.value.copy(this.cam.projectionMatrixInverse);R.setRenderTarget(this.renderToScreen?null:w);this.q.render(R)}}
