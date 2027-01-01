// A small path tracer: products and the F mark in a photo studio. Everything is a distance field, light comes from softboxes
const FRAG=`#version 300 es
precision highp float;precision highp int;
uniform vec2 res,shift;uniform float seed,T,zoom,ap;uniform int scene,look;uniform vec3 cam,aim,bg;uniform float floorY,gloss,lit;uniform sampler2D tex;out vec4 o;
#define PI 3.14159265
uint st;float rnd(){st=st*747796405u+2891336453u;uint w=((st>>((st>>28)+4u))^st)*277803737u;return float((w>>22)^w)/4294967296.;}
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*h*k/6.;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float box2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float cyl(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xz)-r,abs(p.y)-h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float tor(vec3 p,float R0,float r){return length(vec2(length(p.xy)-R0,p.z))-r;}
// The F mark: two polygons traced from the avatar
const vec2 A[6]=vec2[6](vec2(-.435,.988),vec2(1.165,.988),vec2(.881,.573),vec2(-.142,.573),vec2(-.542,-.465),vec2(-1.165,-.988));
const vec2 C[4]=vec2[4](vec2(-.181,.258),vec2(.650,.258),vec2(.415,-.081),vec2(-.304,-.081));
float polyA(vec2 p){float d=dot(p-A[0],p-A[0]),s=1.;for(int i=0,j=5;i<6;j=i,i++){vec2 e=A[j]-A[i],w=p-A[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));bvec3 c=bvec3(p.y>=A[i].y,p.y<A[j].y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s=-s;}return s*sqrt(d);}
float polyC(vec2 p){float d=dot(p-C[0],p-C[0]),s=1.;for(int i=0,j=3;i<4;j=i,i++){vec2 e=C[j]-C[i],w=p-C[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));bvec3 c=bvec3(p.y>=C[i].y,p.y<C[j].y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s=-s;}return s*sqrt(d);}
float chisel(float d,float z,float h,float slope,float top){float e=clamp(-d,0.,top),q=(abs(z)-h-e*slope*(1.25-.55*e/top))/sqrt(1.+slope*slope);return smax(d,q,.03);}
float mark(vec3 p){float a=polyA(p.xy),c=polyC(p.xy);return min(chisel(a,p.z,.13,.62,.3),chisel(c,p.z,.13,.62,.3));}
//SCENES
vec3 nrm(vec3 p){vec2 e=vec2(.0006,-.0006);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float soft(vec2 p,vec2 b,float e){vec2 d=abs(p)-b;return smoothstep(e,-e,max(d.x,d.y));}
float card(vec3 d,vec3 n,vec3 u,vec2 b,float e){float k=dot(d,n);if(k<=0.)return 0.;vec3 v=cross(n,u),q=d/k;return soft(vec2(dot(q,v),dot(q,u)),b,e);}
const vec3 LIME=vec3(.455,1.,.008);
vec3 env(vec3 d){
 vec3 e=d;e.xz=R(lit)*e.xz; // the lamps turn around the set, the room stays
 if(look==0){ // white studio: bright room, black flags that draw the metal
  float y=d.y;vec3 c=mix(vec3(.62),vec3(1.),smoothstep(-.2,.9,y));c*=mix(.03,1.,smoothstep(.0,.5,abs(y-.12)));
  c+=2.2*card(e,normalize(vec3(-.35,1.,.45)),normalize(vec3(1,.3,0)),vec2(1.,.34),.12);
  c*=1.-.97*card(e,normalize(vec3(.9,.4,.7)),vec3(.1,1,0),vec2(.2,1.3),.1);c*=1.-.97*card(e,normalize(vec3(-.5,.1,1.)),vec3(-.2,1,0),vec2(.24,.9),.16);
  c+=1.6*card(e,normalize(vec3(-.1,.22,1.)),vec3(.1,1,0),vec2(.07,.9),.05);
  c+=LIME*1.3*card(e,normalize(vec3(1.,-.1,.15)),vec3(0,1,0),vec2(.34,.5),.2);return c;}
 vec3 c=vec3(.004)+vec3(.035)*smoothstep(-.3,1.,d.y);
 c+=4.6*card(e,normalize(vec3(-.45,1.,.5)),normalize(vec3(1,.35,0)),vec2(.95,.26),.16)*(.35+.65*smoothstep(-.8,.5,e.x));
 c+=3.2*card(e,normalize(vec3(-1.,.25,.55)),vec3(.12,1,0),vec2(.1,1.2),.05);
 c+=1.5*card(e,normalize(vec3(.1,.3,1.)),normalize(vec3(.25,1,0)),vec2(.36,.8),.3)*smoothstep(-.5,.6,e.y+e.x*.6);
 c+=LIME*3.2*card(e,normalize(vec3(1.,.1,.35)),vec3(-.1,1,0),vec2(.16,1.),.1);
 c+=LIME*1.6*card(e,normalize(vec3(.3,-.5,1.)),vec3(1,.1,0),vec2(.12,1.),.12);return c;}
vec3 cosdir(vec3 n){float a=6.2831853*rnd(),z=2.*rnd()-1.,r=sqrt(max(0.,1.-z*z));return normalize(n+vec3(r*cos(a),r*sin(a),z)*.9999);}
vec3 rough(vec3 r,float k){return k<=0.?r:normalize(r+k*cosdir(r)*rnd());}
uniform vec3 lo,hi; // rays that pass the box around the object cost nothing
vec2 march(vec3 ro,vec3 rd,float far,float s){float t=.002;vec3 k=(lo-ro)/rd,l=(hi-ro)/rd,a=min(k,l),b=max(k,l);float n=max(a.x,max(a.y,a.z)),f=min(b.x,min(b.y,b.z));if(n>f||f<0.)return vec2(-1,0);t=max(t,n);far=min(far,f+.01);for(int i=0;i<150;i++){vec2 h=map(ro+rd*t);h.x*=s;if(h.x<.0004+.0002*t)return vec2(t,h.y);t+=h.x*.92;if(t>far)break;}return vec2(-1,0);}
void main(){
 st=uint(gl_FragCoord.x)*1973u+uint(gl_FragCoord.y)*9277u+uint(seed*4096.)*26699u|1u;rnd();rnd();
 vec2 uv=(gl_FragCoord.xy+vec2(rnd(),rnd())-.5*res)/res.y*2.-shift;
 vec3 f=normalize(aim-cam),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f),rd=normalize(f*zoom+r*uv.x+u*uv.y),ro=cam;
 if(ap>0.){float fd=length(aim-cam)/dot(rd,f),a=6.2831853*rnd(),q=ap*sqrt(rnd());vec3 P=ro+rd*fd;ro+=(r*cos(a)+u*sin(a))*q;rd=normalize(P-ro);}
 vec3 col=vec3(0),th=vec3(1);bool primary=true,inside=false;
 for(int b=0;b<7;b++){
  float tf=rd.y<0.&&!inside?(floorY-ro.y)/rd.y:-1.;vec2 h=march(ro,rd,tf>0.?tf:14.,inside?-1.:1.);
  if(h.x<0.){if(tf>0.){vec3 p=ro+rd*tf;float fr=gloss*mix(.35,1.,pow(1.+rd.y,4.));
    if(primary&&rnd()<fr){ro=p;rd=rough(reflect(rd,vec3(0,1,0)),.03);vec2 k=march(ro,rd,12.,1.);if(k.x<0.){col+=th*bg;break;}ro+=rd*k.x;rd=rd;vec3 n=nrm(ro);int m=int(k.y+.5);if(m==9||m==5){col+=th*LIME*(m==9?1.6:.7);break;}if(m==1){rd=reflect(rd,n);th*=.9;}else{th*=m==3?LIME:m==4?vec3(.8):vec3(.03);rd=cosdir(n);}ro+=n*.003;primary=false;continue;}
    vec3 dd=cosdir(vec3(0,1,0));vec2 k=march(p+vec3(0,.002,0),dd,3.5,1.);float q=k.x<0.?1.:smoothstep(.0,3.5,k.x)*.8;if(k.x>0.&&(int(k.y+.5)==9||int(k.y+.5)==5))col+=th*LIME*.9;if(!primary&&look==1)col+=th*LIME*.3*exp(-dot(p.xz-vec2(.8,1.),p.xz-vec2(.8,1.))*.35);col+=th*bg*q;break;}
   col+=th*(primary?bg:env(rd));break;}
  vec3 p=ro+rd*h.x,n=nrm(p);int m=int(h.y+.5);primary=false;
  if(m==9){col+=th*LIME*1.7;break;}if(m==10){col+=th*texture(tex,uvOf(p)).rgb*1.3;break;}
  if(m==1||m==5){if(m==5)col+=th*LIME*.5;float c=1.-abs(dot(n,rd));vec3 F=mix(m==5?LIME*.9:vec3(.93,.94,.95),vec3(1),pow(c,5.));th*=F;rd=rough(reflect(rd,n),m==5?.1:.012);ro=p+n*.003;continue;}
  if(m==6){float io=inside?1.24:1./1.24;vec3 N=inside?-n:n;float c=-dot(rd,N),f0=.034,F=f0+(1.-f0)*pow(1.-c,5.);vec3 q=refract(rd,N,io);if(inside&&length(q)<.1)break;if(!inside&&rnd()<F){rd=reflect(rd,N);ro=p+N*.003;th*=.45;}else{rd=q;ro=p-N*.003;inside=!inside;th*=1.16;}continue;}
  float c=1.-max(0.,-dot(n,rd)),F=.045+.955*pow(c,5.);if(rnd()<F){rd=rough(reflect(rd,n),m==4?.16:m==8?.34:.02);ro=p+n*.003;continue;}
  vec3 al=m==3?vec3(.42,.95,.012):m==4?vec3(.84):m==2?vec3(.012):m==8?vec3(.02):m==7?texture(tex,uvOf(p)).rgb:vec3(.05);if(m==7){col+=th*al;break;}
  th*=al;rd=cosdir(n);ro=p+n*.003;
 }
 o=vec4(min(col,vec3(8.)),1);}`
const SHOW=`#version 300 es
precision highp float;uniform sampler2D a;uniform float n,ex;out vec4 o;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texelFetch(a,ivec2(gl_FragCoord.xy),0).rgb/n*ex;
 // keep the room colour exact, roll off only the highlights
 vec3 k=mix(c,vec3(.8)+.2*(1.-exp(-(c-.8)/.2)),step(.8,c));o=vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),1);}`
export function studio(canvas,scenes){
 const g=canvas.getContext('webgl2',{preserveDrawingBuffer:true,alpha:false,antialias:false});if(!g||!g.getExtension('EXT_color_buffer_float'))throw Error('no webgl2 float')
 const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},prog=f=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,`#version 300 es
void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0,1);}`));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const L={};return{p,u:n=>L[n]??=g.getUniformLocation(p,n)}}
 const P=prog(FRAG.replace('//SCENES',scenes)),Q=prog(SHOW),W=canvas.width,H=canvas.height,tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA32F,W,H);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST)
 const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tx,0);g.bindVertexArray(g.createVertexArray());g.getExtension('EXT_float_blend')
 let pic=g.createTexture();g.bindTexture(g.TEXTURE_2D,pic);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([20,20,20,255]))
 return{texture(c){g.bindTexture(g.TEXTURE_2D,pic);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.SRGB8_ALPHA8,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)},
 draw(o,t,spp,px){g.viewport(0,0,W,H);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.useProgram(P.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,pic);g.uniform1i(P.u('tex'),0)
  const f=(n,...v)=>g['uniform'+v.length+'f'](P.u(n),...v);f('res',W,H);f('T',t);f('shift',...(o.shift||[0,0]));f('zoom',o.zoom);f('ap',o.ap||0);f('cam',...o.cam);f('aim',...o.aim);f('bg',...o.bg);f('floorY',o.floor??-1);f('lit',o.lit||0);f('lo',...o.lo);f('hi',...o.hi);f('gloss',o.gloss??.1);g.uniform1i(P.u('scene'),o.scene);g.uniform1i(P.u('look'),o.look)
  for(let i=0;i<spp;i++){if(o.blur)f('T',(t+(i*.7548777%1)*o.blur/o.frames)%1);f('seed',(i*.61803+.137)%1);g.drawArrays(g.TRIANGLES,0,3);if(i%8===7)g.finish()}
  g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,null);g.useProgram(Q.p);g.bindTexture(g.TEXTURE_2D,tx);g.uniform1i(Q.u('a'),0);g.uniform1f(Q.u('n'),spp);g.uniform1f(Q.u('ex'),o.ex||1);g.drawArrays(g.TRIANGLES,0,3);g.finish();const b=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b);return g.getError()}}}
