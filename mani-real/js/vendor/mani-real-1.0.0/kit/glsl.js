const e=`
#ifndef K_HASH
#define K_HASH
uvec3 k_pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 hash33(vec3 p){return vec3(k_pcg(uvec3(ivec3(floor(p))+ivec3(65536))))*(1./4294967295.);}
float hash13(vec3 p){return hash33(p).x;}
float hash12(vec2 p){return hash33(vec3(p,7.)).x;}
vec2 hash22(vec2 p){return hash33(vec3(p,3.)).xy;}
float hash11(float p){return hash33(vec3(p,1.,5.)).x;}
#endif
`,v=`${e}
#ifndef K_NOISE
#define K_NOISE
float k_g(vec3 i,vec3 f,vec3 o){return dot(hash33(i+o)*2.-1.,f-o);}
float gnoise(vec3 p){vec3 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);
 return 1.55*mix(mix(mix(k_g(i,f,vec3(0,0,0)),k_g(i,f,vec3(1,0,0)),u.x),mix(k_g(i,f,vec3(0,1,0)),k_g(i,f,vec3(1,1,0)),u.x),u.y),
  mix(mix(k_g(i,f,vec3(0,0,1)),k_g(i,f,vec3(1,0,1)),u.x),mix(k_g(i,f,vec3(0,1,1)),k_g(i,f,vec3(1,1,1)),u.x),u.y),u.z);}
float gnoise(vec2 p){return gnoise(vec3(p,.37));}
float fbm(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*gnoise(p);p=p*2.03+vec3(17.1,9.2,4.7);a*=.5;}return s;}
float fbm(vec3 p){return fbm(p,4);}
float ridge(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){float r=1.-abs(gnoise(p));s+=a*r*r;p=p*2.07+vec3(3.1,11.7,5.3);a*=.5;}return s;}
// x=最近距离 y=第二近距离 z=格子随机数
vec3 voronoi(vec3 p){vec3 i=floor(p),f=p-i;float a=9.,b=9.,id=0.;
 for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(x,y,z),h=hash33(i+g);float d=length(g+h-f);if(d<a){b=a;a=d;id=h.x;}else if(d<b)b=d;}
 return vec3(a,b,id);}
vec3 voronoi(vec2 p){vec2 i=floor(p),f=p-i;float a=9.,b=9.,id=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),h=hash22(i+g);float d=length(g+h-f);if(d<a){b=a;a=d;id=hash12(i+g+31.);}else if(d<b)b=d;}
 return vec3(a,b,id);}
vec3 curl(vec3 p){const float e=.08;vec3 dx=vec3(e,0,0),dy=vec3(0,e,0),dz=vec3(0,0,e),q=p+31.4,r=p-47.2;
 return vec3((gnoise(r+dy)-gnoise(r-dy))-(gnoise(q+dz)-gnoise(q-dz)),(gnoise(p+dz)-gnoise(p-dz))-(gnoise(r+dx)-gnoise(r-dx)),(gnoise(q+dx)-gnoise(q-dx))-(gnoise(p+dy)-gnoise(p-dy)))/(2.*e);}
#endif
`,t=`
#ifndef K_DEPTH
#define K_DEPTH
uniform sampler2D tDepth,tScene;uniform vec2 uRes;uniform float uNear,uFar;
float k_lin(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
float sceneZ(vec2 uv){return k_lin(texture(tDepth,uv).r);}
float fragZ(){return k_lin(gl_FragCoord.z);}
// 0=贴着场景物体 1=离开超过 w 米
float softEdge(float w){return clamp((sceneZ(gl_FragCoord.xy/uRes)-fragZ())/w,0.,1.);}
#endif
`,a=`
#ifndef K_UTIL
#define K_UTIL
#ifndef PI
#define PI 3.14159265359
#endif
#ifndef saturate
#define saturate(a) clamp(a,0.,1.)
#endif
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 hsv(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
float fres(vec3 n,vec3 v,float p){return pow(1.-saturate(abs(dot(normalize(n),normalize(v)))),p);}
float aaline(float x,float w){float d=fwidth(x);return 1.-smoothstep(w-d,w+d,abs(fract(x-.5)-.5));}
// 六边形网格：xy=格内坐标 z=到边距离 w=格子随机数需另取
vec4 hexgrid(vec2 p){const vec2 s=vec2(1.,1.7320508);vec4 c=floor(vec4(p,p-vec2(.5,1.))/s.xyxy)+.5;vec4 h=vec4(p-c.xy*s,p-(c.zw+.5)*s);
 vec4 r=dot(h.xy,h.xy)<dot(h.zw,h.zw)?vec4(h.xy,c.xy):vec4(h.zw,c.zw+.5);vec2 a=abs(r.xy);return vec4(r.xy,.5-max(dot(a,s*.5),a.x),hash12(r.zw*2.));}
#endif
`,i=`
varying vec3 vP,vN,vV,vO;varying vec2 vUv;
#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
void main(){
 vUv=uv;vO=position;
 #include <beginnormal_vertex>
 #include <morphnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 #include <skinning_vertex>
 vec4 w=vec4(transformed,1.);vec3 n=objectNormal;
 #ifdef USE_INSTANCING
 w=instanceMatrix*w;n=mat3(instanceMatrix)*n;
 #endif
 w=modelMatrix*w;/*W*/vP=w.xyz;vN=normalize(mat3(modelMatrix)*n);vV=cameraPosition-w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;}
`,c=(n="",r="")=>r+i.replace("/*W*/",n),o={hash:e,noise:v,depth:t,util:e+a,vert:i,vertex:c};export{o as GLSL};
