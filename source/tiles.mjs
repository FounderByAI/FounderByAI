// Every tile: what stands in the studio, how it is lit, and the words
const D=[.0024,.0027,.0023],L=[.84,.85,.83],G=[.455,1,.008],tau=Math.PI*2,sin=t=>Math.sin(t*tau),ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
const UV='vec2 uvOf(vec3 p){return p.xy;}\n'
export const tiles={
hero:{box:[[-1.25,-1.02,-.8],[1.25,1.02,.8]],w:846,h:560,ph:[390,560],frames:120,
 glsl:UV+`vec2 map(vec3 p){vec3 q=p;q.xz=R(-.32+.1*sin(T*6.2831853))*q.xz;return vec2(mark(q),1.);}`,
 set:t=>({look:1,bg:D,cam:[1.1,-.42,6],aim:[0,.02,0],zoom:3.55,shift:[.62,.02],floor:-.99,gloss:.55,lit:.42+.55*sin(t)}),phone:{zoom:2.55,shift:[.02,-.13],gloss:.2},
 html:`<h1>What can one entrepreneur build with AI?</h1><p>I’m Evgeny, founder of ReloSale.<br>This page is my answer so far.</p>`},
relosale:{box:[[-4.5,-1.05,-.5],[4.5,.1,.5]],w:564,h:380,ph:[390,330],frames:84,
 glsl:UV+`float house(vec3 p){vec2 q=vec2(abs(p.x),p.y);float d=smax(max(q.x-.42,-q.y-.5),dot(q-vec2(0,.52),normalize(vec2(.78,1.))),.02);return smax(d,abs(p.z)-.42,.03);}
vec2 map(vec3 p){p.y+=.5;float i=clamp(round(p.x/1.3),-3.,3.);vec3 q=p;q.x-=i*1.3;q.y-=.0;float on=abs(floor(T*7.+.001)-(i+3.))<.5?1.:0.;vec2 a=vec2(house(q),on>.5?1.:4.),b=vec2(box(q-vec3(0,-.27,.43),vec3(.115,.225,.016),.01),on>.5?9.:2.);return a.x<b.x?a:b;}`,
 set:t=>({look:0,bg:L,cam:[5.2,.75,6.4],aim:[.25,-.62,0],zoom:3.1,shift:[.1,-.3],floor:-1,gloss:.3,ap:.07,lit:.2}),phone:{},
 html:`<h2>ReloSale</h2><p>Homes, jobs and local services in seven countries, for people who move abroad.</p><i>relosale.com</i>`},
optimizer:{box:[[-5,-.45,-5],[5,.5,5]],w:282,h:380,ph:[390,330],frames:84,
 glsl:UV+`vec2 map(vec3 p){float i=clamp(round(p.x/.66),-6.,6.),d=.018*(i+3.),z=-float[13](.3,-.5,.6,-.35,.55,-.62,.3,.85,-.55,.6,-.3,.5,-.4)[int(i)+6]*smoothstep(.04+d,.34+d,T)*smoothstep(.98,.68,T);vec3 q=p;q.x-=i*.66;
 float s=smax(p.y,-box(q,vec3(.05,.12,1.35),.02),.012);vec2 a=vec2(s,8.);float l=box(q-vec3(0,-.06,.5*(1.32+z)),vec3(.034,.03,.5*(1.32-z)),.01);if(l<a.x)a=vec2(l,9.);
 vec3 c=q-vec3(0,.19,z);float k=smax(box(c,vec3(.2,.17,.34),.05),-cyl((c-vec3(0,.62,0)).yxz,.5,1.,0.),.03);if(k<a.x)a=vec2(k,1.);float m=box(c-vec3(0,.118,0),vec3(.2,.012,.022),.004);if(m<a.x)a=vec2(m,9.);a.x=min(a.x*.9,max(.06,.4-abs(q.x)));return a;}`,
 set:t=>({look:1,bg:D,cam:[1.9,4.2,3.5],aim:[0,0,0],zoom:3.2,shift:[.06,-.42],floor:-.5,gloss:.1,ap:.07,lit:.3+.25*sin(t)}),phone:{shift:[.3,-.57],zoom:3.1},
 html:`<h2>Optimizer</h2><p>Shows where to raise an ad bid and where to cut it.</p><i>Live in a $1M+ business</i>`},
crm:{box:[[-2.1,-1.02,-.6],[2.1,.7,.6]],w:564,h:380,ph:[390,330],frames:60,
 glsl:UV+`vec2 map(vec3 p){vec3 q=vec3(p.xy,abs(p.z));vec2 a=vec2(length(vec2(box2(q.xy-vec2(0,-.55),vec2(1.3,1.17),.22),q.z-.5))-.042,1.);
 for(int k=0;k<5;k++){float x=(float(k)-2.)*.43,w=sin(T*6.2831853),g=k==0?-.64*max(0.,w):k==4?.64*max(0.,-w):0.;vec3 b=vec3(x+1.2*sin(g),.62-1.2*cos(g),0);float d=length(q-b)-.212;if(d<a.x)a=vec2(d,k==4?5.:1.);d=cap(q,b,vec3(x,.62,.5),.009);if(d<a.x)a=vec2(d,4.);}return a;}`,
 set:t=>({look:1,bg:D,cam:[2.3,.55,6],aim:[0,-.2,0],zoom:3.4,shift:[.52,-.33],floor:-1,gloss:.5,lit:.5}),phone:{zoom:2.75,shift:[.24,-.3]},
 html:`<h2>Agency CRM</h2><p>Takes an introduction from the first conversation to the commission.</p><i>My agency earns with it</i>`},
auction:{box:[[-1.12,-1.05,-1],[1.12,1.15,1]],w:282,h:380,ph:[390,300],frames:72,inv:1,
 glsl:UV+`vec2 map(vec3 p){p.y-=.05;p.xz=R(-.55)*p.xz;p.yz=R(.12)*p.yz;float d=tor(p,.86,.17),a1=smoothstep(0.,.62,T)*6.2831853,a0=smoothstep(.38,1.,T)*6.2831853,mid=.5*(a0+a1),a=atan(p.x,p.y)-mid;a-=6.2831853*round(a/6.2831853);float m=mid+clamp(a,-.5*(a1-a0),.5*(a1-a0));vec3 c=vec3(sin(m)*.86,cos(m)*.86,0);float e=length(p-c)-.205;return d<e?vec2(d,2.):vec2(e,1.);}`,
 set:t=>({look:0,bg:G,cam:[0,.5,6],aim:[0,0,0],zoom:3,shift:[0,-.2],floor:-1.05,gloss:.3,lit:.3}),phone:{shift:[.6,0],zoom:3.5},
 html:`<h2>120 ms</h2><p>The highest bid loses if it’s late. Replay an ad auction.</p><i>OpenRTB Simulator</i>`},
keyproof:{box:[[-4.9,-.75,-4.9],[4.9,.12,4.9]],w:282,h:360,ph:[390,300],frames:60,
 glsl:UV+`vec2 map(vec3 p){vec2 i=clamp(round(p.xz/1.08),vec2(-4),vec2(4));vec3 q=p;q.xz-=i*1.08;bool me=i==vec2(0);float push=me?.2*smoothstep(.1,.18,T)*smoothstep(.62,.36,T):0.;q.y+=push;float k=.05*(q.y+.3);vec3 w=q;w.xz*=1.+k*1.4;float dish=.03*(1.-dot(w.xz,w.xz)*3.);float d=box(w-vec3(0,-.28,0),vec3(.475,.32+min(0.,-dish),.475),.1)*.85;vec2 a=vec2(d,8.);if(me){float s=cap(q,vec3(-.1,.045-.01,.17),vec3(.1,.045-.01,-.17),.035);if(s<d)a=vec2(s,9.);}return a;}`,
 set:t=>({look:1,bg:D,cam:[1.6,4.2,3.6],aim:[0,0,0],zoom:3.1,shift:[0,-.16],floor:-.55,gloss:.1,ap:.11,lit:.25+.25*sin(t)}),phone:{shift:[.55,0],zoom:2.7},
 html:`<h2>16 of 24</h2><p>keyboard layouts break Ctrl+/. Check yours.</p><i>KeyProof</i>`},
seo:{box:[[-1.2,-1.01,-.2],[1.2,1.2,.2]],w:282,h:360,ph:[390,300],frames:72,
 glsl:UV+`vec2 map(vec3 p){p.y+=1.;vec2 a=vec2(1e3,1.);for(int k=0;k<5;k++){float g=smoothstep(.05,.45,T)*smoothstep(1.,.72,T),h=k==4?.55+.5*g:float[4](.3,.46,.64,.84)[k];vec3 q=p-vec3((float(k)-2.)*.47,h,0);float d=box(q,vec3(.165,h,.165),.05);if(d<a.x)a=vec2(d,k==4?3.:1.);}return a;}`,
 set:t=>({look:0,bg:L,cam:[3.2,1.5,5.6],aim:[0,.1,0],zoom:2.95,shift:[0,-.1],floor:-1,gloss:.35,lit:.1}),phone:{shift:[.66,.02],zoom:3},
 html:`<h2>One push</h2><p>Find the pages that are close to more clicks.</p><i>SEO Opportunity Finder</i>`},
inspector:{box:[[-6,-6,-1],[6,6,1]],w:282,h:360,ph:[390,300],frames:72,tex:1,
 glsl:`vec2 uvOf(vec3 p){return vec2(p.x/4.8+.5,p.y/4.8+.5);}
vec2 map(vec3 p){vec2 a=vec2(box(p-vec3(0,0,-.9),vec3(6.,6.,.03),0.),10.),b=vec2(length(p-vec3(-.5+.42*sin(T*6.2831853),.1+.1*cos(T*6.2831853),-.13))-.72,6.);return a.x<b.x?a:b;}`,
 set:t=>({look:1,bg:D,cam:[0,0,6],aim:[0,0,0],zoom:3.6,shift:[0,-.2],floor:-9,gloss:0,lit:.3}),phone:{shift:[.5,-.2],zoom:3.3},
 html:`<h2>See inside</h2><p>Spot what is wrong in an ad bid and its reply.</p><i>OpenRTB Inspector</i>`},
passport:{box:[[-1,-1,-1],[1,1.02,1]],w:282,h:360,ph:[390,300],frames:84,inv:1,
 glsl:UV+`vec2 map(vec3 p){p.y-=.02;p.xz=R(T*6.2831853-.62)*p.xz;if(p.z<0.)p.xz=-p.xz; /* same face on both sides */float d=smax(cyl(p.xzy,.95,.14,.025),length(p+vec3(0,0,3.3))-3.4,.02);d=smin(d,tor(p-vec3(0,0,.085),.86,.05),.03);d=min(d,smax(d,-tor(p-vec3(0,0,.1),.7,.022),.01));float c=min(cap(p,vec3(-.32,.0,.1),vec3(-.08,-.25,.1),.062),cap(p,vec3(-.08,-.25,.1),vec3(.36,.25,.1),.062));return vec2(smin(d,c,.03),1.);}`,
 set:t=>({look:0,bg:G,cam:[0,.55,6],aim:[0,0,0],zoom:3,shift:[0,-.19],floor:-1.02,gloss:.35,lit:.5}),phone:{shift:[.55,0],zoom:3.6},
 html:`<h2>Stamped</h2><p>Turn accepted pull requests into passport stamps.</p><i>Open Source Passport</i>`},
fixes:{box:[[-4.7,-.75,-1.6],[4.7,1,1.6]],w:564,h:360,ph:[390,340],frames:84,
 glsl:UV+`float arch(float x){return -.42+.95*pow(sin(3.14159265*clamp((x/3.4+.4)/.8,0.,1.)),2.);}
vec2 pt(float u){float x=mix(-1.7,1.7,u);return vec2(x,arch(x));}
vec2 map(vec3 p){p.xz=R(-.3)*p.xz;float d=cap(p,vec3(-4.6,-.42,0),vec3(4.6,-.42,0),.085),k=(arch(p.x+.001)-arch(p.x-.001))/.002,b=(length(vec2((p.y-arch(p.x))/sqrt(1.+k*k),p.z))-.085)*.85;d=smin(d,b,.1);d=smin(d,length(p-vec3(pt(.1),0))-.2,.06);d=smin(d,length(p-vec3(pt(.9),0))-.2,.06);float u=.1+.8*(T<.8?smoothstep(0.,.8,T):1.);float s=length(p-vec3(pt(u),0))-.19-(T>.8?.14*sin((T-.8)*15.708):0.);return d<s?vec2(d,1.):vec2(s,9.);}`,
 set:t=>({look:1,bg:D,cam:[.6,.5,6.4],aim:[0,0,0],zoom:3.5,shift:[.3,-.3],floor:-.86,gloss:.6,lit:.35+.3*sin(t)}),phone:{zoom:3,shift:[.1,-.34]},
 html:`<h2>12 fixes merged</h2><p>into eight open-source projects, including Ultralytics and pnpm.</p><i>See the pull requests</i>`},
games:{box:[[-1.75,-1,-1.1],[1.75,1,1.1]],w:423,h:340,ph:[390,300],frames:84,tex:1,
 glsl:`vec3 tilt(vec3 p){p.y-=.06+.04*sin(T*6.2831853);p.xz=R(-.5+.14*sin(T*6.2831853))*p.xz;p.yz=R(.3)*p.yz;return p;}
vec2 uvOf(vec3 p){vec3 q=tilt(p);return vec2(q.x/1.9+.5,q.y/1.06+.5);}
vec2 map(vec3 p){vec3 q=tilt(p);vec2 a=vec2(box(q,vec3(1.03,.6,.065),.03),8.);float s=box(q-vec3(0,0,.066),vec3(.95,.53,.004),.003);if(s<a.x)a=vec2(s,7.);
 for(int k=0;k<2;k++){float e=k==0?-1.:1.;vec3 g=q-vec3(e*1.24,0,0);float d=box2(g.xy+vec2(e*.25,0),vec2(.45,.6),.28);d=max(d,-e*(q.x)+1.045);d=smax(d,abs(g.z)-.085,.04);if(d<a.x)a=vec2(d,k==0?3.:4.);vec3 t0=g-vec3(0,k==0?.24:-.2,.09);float c=min(cyl(t0.xzy,.075,.07,.02),cyl((t0-vec3(0,0,.07)).xzy,.125,.022,.02));if(c<a.x)a=vec2(c,8.);vec3 f=g-vec3(0,k==0?-.2:.24,.09);float z=min(length(vec2(abs(f.x)-.0,abs(f.y)-.105)),length(vec2(abs(f.x)-.105,f.y)));z=max(z-.045,abs(f.z)-.02);if(z<a.x)a=vec2(z,8.);}return a;}`,
 set:t=>({look:0,bg:L,cam:[0,.3,6],aim:[0,0,0],zoom:3.7,shift:[.3,-.2],floor:-1.05,gloss:.3,lit:.2}),phone:{zoom:3.1,shift:[.24,-.26]},
 html:`<h2>Play tested</h2><p>I test fan-made game ports on my own Switch.</p><i>Nintendo Switch ports</i>`},
birthday:{box:[[-.96,-1.01,-.96],[.96,1.05,.96]],w:423,h:340,ph:[390,300],frames:60,
 glsl:UV+`vec2 map(vec3 p){p.y+=1.;vec2 a=vec2(min(cyl(p-vec3(0,.24,0),.92,.24,.05),cyl(p-vec3(0,.66,0),.58,.2,.05)),1.);float c=cyl(p-vec3(0,1.12,0),.055,.28,.012);if(c<a.x)a=vec2(c,4.);vec3 q=p-vec3(0,1.56,0);q.x-=.05*sin(T*6.2831853*2.)*(q.y+.12);float k=smoothstep(-.14,.26,q.y);q.y/=1.9+.18*sin(T*6.2831853*3.);float f=(length(q*vec3(1.,1.,1.))-.095*(1.-.55*k))*.6;if(f<a.x)a=vec2(f,9.);return a;}`,
 set:t=>({look:1,bg:D,cam:[0,1.9,6],aim:[0,-.05,0],zoom:3.35,shift:[.5,-.16],floor:-1,gloss:.08,lit:.5+.12*sin(t)}),phone:{},
 html:`<h2>Still open</h2><p>Give an old GitHub issue a birthday card.</p><i>Issue Birthday</i>`},
follow:{box:[[-1.25,-1.02,-.8],[1.25,1.02,.8]],w:846,h:230,ph:[390,260],frames:84,inv:1,
 glsl:UV+`vec2 map(vec3 p){vec3 q=p;q.xz=R(-.5)*q.xz;return vec2(mark(q),2.);}`,
 set:t=>({look:0,bg:G,cam:[1.4,-.3,5],aim:[.1,.1,0],zoom:5.4,shift:[2.1,-.15],floor:-.99,gloss:.3,lit:.9*sin(t)}),phone:{shift:[1.12,.1],zoom:2.9},
 html:`<h2>I share every launch and every failure.</h2><i>Follow @FounderByAI on X</i>`}}
export const pictures={
 inspector(c){c.width=c.height=2048;const k=2048/1400,x=c.getContext('2d');x.scale(k,k);x.fillStyle='#090a09';x.fillRect(0,0,1400,1400);x.font='500 60px Menlo,monospace';['  "id": "req-7f2",','  "bid": {','    "impid": "2",','    "price": 1.20','  },','  "tmax": 120'].forEach((r,i)=>{x.fillStyle=/impid|price/.test(r)?'#b4ff17':'#565a54';x.fillText(r,340,486+i*84)})},
 games(c){c.width=1400;c.height=780;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,780);g.addColorStop(0,'#0a0c08');g.addColorStop(.52,'#1c2a08');g.addColorStop(.53,'#0b0c0a');g.addColorStop(1,'#050505');x.fillStyle=g;x.fillRect(0,0,1400,780);x.fillStyle='#b4ff17';x.beginPath();x.arc(700,404,150,Math.PI,0);x.fill();x.strokeStyle='#b4ff17';for(const k of[-1,1]){x.lineWidth=9;x.beginPath();x.moveTo(700+k*26,408);x.lineTo(700+k*620,790);x.stroke()}x.lineWidth=12;for(let i=0;i<7;i++){const a=408+Math.pow(i/7,2)*380,b=408+Math.pow((i+.5)/7,2)*380;x.lineWidth=3+i*3;x.beginPath();x.moveTo(700,a);x.lineTo(700,b);x.stroke()}}}
