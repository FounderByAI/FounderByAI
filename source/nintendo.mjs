// The header of the nintendo page, in the same studio as tiles.mjs. Tiles added here appear under it
const D=[.0024,.0027,.0023],sin=t=>Math.sin(t*Math.PI*2)
export const nintendo={
play:{box:[[-2.1,-1,-1.2],[2.1,2.3,1.2]],w:846,h:420,ph:[390,480],frames:132,tex:1,live:1,
 glsl:`vec3 tilt(vec3 p){p.y-=-.1+.03*sin(T*6.2831853);p.xz=R(-.46+.09*sin(T*6.2831853))*p.xz;p.yz=R(.2)*p.yz;return p;}
vec2 uvOf(vec3 p){vec3 q=tilt(p);return vec2(q.x/1.9+.5,q.y/1.06+.5);}
vec2 map(vec3 p){vec3 q=tilt(p);vec2 a=vec2(box(q,vec3(1.03,.6,.065),.03),8.);float s=box(q-vec3(0,0,.066),vec3(.95,.53,.004),.003);if(s<a.x)a=vec2(s,10.);
 s=box(vec3(abs(q.x)-1.036,q.y,q.z),vec3(.014,.52,.03),.005);if(s<a.x)a=vec2(s,1.);
 for(int k=0;k<2;k++){float e=k==0?-1.:1.,h=.05*float(k),o=1.-smoothstep(.04+h,.19+h,T)+smoothstep(.82+h,.95+h,T);vec3 g=q-vec3(e*(1.24+(scene==1?.16:.07)*smoothstep(.75,1.,o)),(scene==1?.62:.95)*o,0);float d=box2(g.xy+vec2(e*.25,0),vec2(.45,.6),.28);d=max(d,-e*g.x-.195);d=smax(d,abs(g.z)-.085,.04);if(d<a.x)a=vec2(d,k==0?3.:4.);vec3 t0=g-vec3(0,k==0?.24:-.2,.09);float c=min(cyl(t0.xzy,.075,.07,.02),cyl((t0-vec3(0,0,.07)).xzy,.125,.022,.02));if(c<a.x)a=vec2(c,8.);vec3 f=g-vec3(0,k==0?-.2:.24,.09);float z=min(length(vec2(f.x,abs(f.y)-.105)),length(vec2(abs(f.x)-.105,f.y)));z=max(z-.045,abs(f.z)-.02);if(z<a.x)a=vec2(z,8.);}return a;}`,
 set:t=>({look:1,ex:1.5,bg:D.map(x=>x/1.5),cam:[0,.25,6],aim:[0,0,0],zoom:4.1,shift:[.98,-.2],floor:-1,gloss:.5,lit:.3+.2*sin(t),blur:.5}),phone:{zoom:2.75,shift:[0,-.16],gloss:0,scene:1},
 html:`<h1>Tested on a real Switch.</h1><p>I play community game ports on my own console, find what breaks and write tools for it.</p>`}}
export const pictures={
 // the console's screen: dark, a lime line that opens, then a road. u runs from 0 to 1 over the loop
 play(c,u){c.width=1400;c.height=780;const x=c.getContext('2d'),on=Math.min(1,Math.max(0,(u-.25)/.09)),off=Math.min(1,Math.max(0,(u-.79)/.05)),k=Math.pow(on,3)*(1-off);x.fillStyle='#050605';x.fillRect(0,0,1400,780);if(on<=0||off>=1)return
  x.save();x.beginPath();x.rect(700-700*Math.min(1,on*3),390-390*Math.max(.008,k),1400*Math.min(1,on*3),780*Math.max(.008,k));x.clip();const g=x.createLinearGradient(0,0,0,780);g.addColorStop(0,'#0a0c08');g.addColorStop(.52,'#233409');g.addColorStop(.53,'#0b0c0a');g.addColorStop(1,'#050505');x.fillStyle=g;x.fillRect(0,0,1400,780);x.fillStyle='#b4ff17';x.beginPath();x.arc(700,404,170,Math.PI,0);x.fill();x.fillStyle='#1b2808';for(let i=0;i<4;i++)x.fillRect(500,300+i*30,400,4+i*4)
  const at=z=>408+390*Math.pow(z,2.2);x.strokeStyle='#b4ff17';for(const e of[-1,1]){x.lineWidth=10;x.beginPath();x.moveTo(700+e*26,408);x.lineTo(700+e*640,800);x.stroke()}x.fillStyle='#b4ff17';for(let i=-1;i<8;i++){const a=(i+(u*22)%1)/8,b=a+.06;if(b<0)continue;const A=at(Math.max(0,a)),B=at(b),w=z=>2+22*Math.pow(Math.max(0,z),2.2);x.beginPath();x.moveTo(700-w(a),A);x.lineTo(700+w(a),A);x.lineTo(700+w(b),B);x.lineTo(700-w(b),B);x.fill()}
  if(k<.6){x.fillStyle=`rgba(200,255,90,${.8*(1-k/.6)})`;x.fillRect(0,0,1400,780)}x.restore()}}
