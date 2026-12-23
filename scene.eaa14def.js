/* Bewegte Hintergründe. Ein Shader je Welt, kleine Auflösung, höchstens 30 Bilder pro Sekunde.
   D: 0 hell, 1 dunkel. K: kurzer Impuls nach einem fertigen Satz. G: Anteil der geschafften Sätze, die Welt wächst mit (Mond steigt, Scheibe wird klar, Metall glüht). Fällt WebGL aus, bleibt der Verlauf aus app.css. */
const Scene = (() => {
const HEAD = `precision highp float;uniform vec2 R;uniform float T,D,K,G;uniform vec4 C;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h22(vec2 p){float n=h2(p);return vec2(n,h2(p+n+7.7));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return v;}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
`, TAIL = `void main(){vec2 u=gl_FragCoord.xy/R,p=gl_FragCoord.xy/R.x;vec3 c=D<.5?day(u,p):night(u,p);if(C.a>0.){float y=dot(c,vec3(.299,.587,.114));c=mix(c,clamp(vec3(y)+C.rgb*(length(c-y)*1.15+.05),0.,1.),C.a);}c+=(h2(gl_FragCoord.xy+fract(T))-.5)/160.;gl_FragColor=vec4(c,1.);}`;
// s: Auflösung im Verhältnis zur Anzeige, v: Tempo
const W = {
glas:{s:.4,v:1,c:`
vec3 day(vec2 u,vec2 p){vec3 c=mix(vec3(1.,.90,.84),vec3(.80,.90,1.),ss(.0,.95,u.y+.12*sin(u.x*3.+T*.12)));
 for(int i=0;i<5;i++){float f=float(i);vec2 o=vec2(.5+.55*sin(T*.07*(1.+f*.23)+f*2.1),R.y/R.x*(.5+.5*cos(T*.055*(1.+f*.31)+f*1.7)));float d=length((p-o)*vec2(1.,.8))/(.42+.08*f);
  vec3 t=f<1.?vec3(.62,.80,1.):f<2.?vec3(1.,.78,.80):f<3.?vec3(.78,.96,.90):f<4.?vec3(.86,.80,1.):vec3(1.,.93,.72);c=mix(c,t,(.52+.22*G)*exp(-d*d*2.2));}
 vec2 q=p*3.+vec2(T*.05,-T*.03);float w=abs(sin(q.x*1.4+q.y+2.2*ns(q*.8+T*.06)));c+=.065*pow(1.-w,7.);return c+.05*K;}
vec3 night(vec2 u,vec2 p){vec3 c=mix(vec3(.035,.055,.10),vec3(.02,.025,.06),u.y);vec2 g=floor(p*70.);float st=step(.988,h2(g))*ss(.35,.0,length(fract(p*70.)-.5));c+=st*.5*u.y*(.6+.4*sin(T*1.5+h2(g+3.)*60.));
 for(int i=0;i<3;i++){float f=float(i);float x=p.x*1.3+f*3.7+.5*ns(vec2(p.x*1.6+f*9.,T*.07));float base=.38+.17*f+.13*sin(x*2.1+T*.09+f)+.10*ns(vec2(x*2.,T*.1+f));float up=u.y-base;
  float ray=.55+.45*ns(vec2(x*16.,T*.22+f*5.));float a=ss(-.02,.035,up)*exp(-max(up,0.)*(4.6-f*.7))*ray;vec3 t=mix(vec3(.10,.78,.56),vec3(.44,.30,.95),clamp(up*3.2+f*.22,0.,1.));c+=t*a*(.29+.16*G+.22*K);}
 return c;}`},
rauch:{s:.35,v:1,c:`
// Rauch: bauschige Schwaden, die unten dicht aufsteigen, sich einrollen und nach oben dünner werden
float puf(vec2 q){float v=0.,a=.54;for(int i=0;i<5;i++){v+=a*abs(2.*ns(q)-1.);q=mat2(1.55,1.25,-1.25,1.55)*q+4.7;a*=.5;}return 1.-v;}
float den(vec2 q,float t){vec2 w=vec2(ns(q*.75+vec2(2.,-t*.9)),ns(q*.75+vec2(8.2,-t*.8)))-.5;vec2 w2=vec2(ns(q*1.9+vec2(4.,-t*1.5)),ns(q*1.9+vec2(1.2,-t*1.4)))-.5;q+=1.15*w+.42*w2;return puf(q*.82+vec2(0.,-t*.75));}
vec3 night(vec2 u,vec2 p){float t=T*.13;vec2 q=p*vec2(2.1,1.75);float s=den(q,t),e=den(q+vec2(-.09,-.11),t),b=den(q*.55+vec2(7.,2.),t*.55);float col=.16*(ns(vec2(p.x*2.2+.4*ns(vec2(p.y*2.,t)),t*.6))-.5);float hgt=.45+.18*u.y+col;
 float d=ss(hgt,hgt+.38,s),bd=ss(.50,.92,b);float li=clamp(.34+(s-e)*2.6,0.,1.);float lamp=exp(-length((u-vec2(.10,-.10))*vec2(.9,.80))*1.9)*(.60+.55*G+.5*K),cool=exp(-length((u-vec2(1.02,.80))*vec2(1.,1.))*2.);
 vec3 c=mix(vec3(.052,.059,.073),vec3(.030,.035,.046),u.y);c+=vec3(.075,.092,.118)*bd*.55;vec3 sm=mix(vec3(.105,.122,.150),vec3(.340,.385,.445),li);c=mix(c,sm,d*(.86-.34*u.y));
 c+=vec3(.70,.46,.19)*lamp*(.10+.62*d*(.35+li));c+=vec3(.16,.27,.42)*cool*(.10+.40*d*(.3+li));c+=vec3(.050,.052,.060)*ss(.42,.0,u.y+.35*(1.-b));float mx=max(c.r,max(c.g,c.b));return c*min(1.,(.30+.16*(1.-exp(-max(mx-.30,0.)*4.)))/max(mx,.001));}
vec3 day(vec2 u,vec2 p){float t=T*.10,H=R.y/R.x;vec2 sp=vec2(.74,(.60+.13*G)*H);float sd=length((p-sp)*vec2(1.,1.05));vec3 c=mix(vec3(.80,.835,.86),vec3(.915,.93,.94),ss(.2,.95,u.y));c+=vec3(.13,.085,.02)*exp(-sd*2.3)*(.75+.4*G+.3*K);c=mix(c,vec3(1.,.975,.92),ss(.115,.095,sd)*.85);
 for(int i=0;i<5;i++){float f=float(i);float y=.60-.135*f;float r=y+.13*(ns(vec2(p.x*(1.5+f*.45)+f*7.3,f))-.4)+.05*ns(vec2(p.x*(4.5+f)+f*3.,f))+.012*ns(vec2(p.x*24.,f))*f*.3;float m=ss(r+.012-.0022*f,r-.004,u.y);vec3 k=mix(vec3(.775,.815,.845),vec3(.49,.565,.61),f/4.);k=mix(k,vec3(.93,.90,.85),.30*exp(-abs(p.x-sp.x)*2.2)*(1.-f*.18));float dep=ss(.0,.17,r-u.y);c=mix(c,mix(k,vec3(.90,.92,.93),dep*.86),m*.94);
  float fg=fbm(vec2(p.x*1.15-t*(1.+.45*f)+f*5.,u.y*3.4+f*2.+t*.25));c=mix(c,vec3(.945,.955,.96),ss(.40,.80,fg)*(.62-.26*G));}
 return min(c,1.);}`},
brandung:{s:.55,v:1,c:`
// Abstand zur Zellgrenze: daraus werden Lichtnetz im Wasser und Schaumspitze
float cel(vec2 p,float t){vec2 i=floor(p),f=fract(p);float a=8.,b=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=.5+.42*sin(t+6.283*h22(i+g));vec2 r=g+o-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
vec3 day(vec2 u,vec2 p){float H=R.y/R.x;vec2 wv=vec2(ns(p*2.6+T*.07),ns(p*2.6+vec2(9.,-T*.06)))-.5;float sway=.050*sin(T*.38)+.020*sin(T*.67+1.);float sh=.672+.070*G+sway-.03*K+.030*sin(p.x*2.6+.6+T*.10)+.055*(ns(vec2(p.x*2.1+3.,T*.06))-.5);float d=(sh-u.y)*H+.02*wv.x;
 vec3 sand=mix(vec3(.985,.950,.880),vec3(.955,.900,.800),.5*fbm(p*vec2(3.,7.))+.5*ns(p*vec2(1.2,2.)));sand*=1.-.05*(fbm(p*vec2(2.2,15.)+ns(p*3.)*1.6)-.5);
 float wet=ss(-.20-.05*sin(T*.38+1.2),-.03,d);vec3 c=mix(sand,vec3(.865,.805,.705),wet*.80);c+=vec3(.05,.07,.08)*wet*ss(-.06,-.01,d);
 vec3 w=mix(vec3(.800,.945,.905),vec3(.485,.850,.845),ss(.0,.30,d));w=mix(w,vec3(.245,.690,.745),ss(.25,1.25,d));w+=(ns(p*vec2(2.2,3.2)+vec2(T*.05,0.))-.5)*.09;
 vec2 q=p+.16*wv+.045*(vec2(ns(p*9.+T*.09),ns(p*9.+vec2(5.,-T*.08)))-.5);float c1=cel(q*4.6+vec2(T*.04,0.),T*.55),c2=cel(q*7.3+vec2(4.,-T*.05),T*.7+2.);float net=pow(1.-ss(.0,.42,c1),2.2)*.62+pow(1.-ss(.0,.40,c2),2.4)*.38;w+=vec3(.24,.19,.15)*net*ss(.03,.35,d)*(1.-.45*ss(.7,1.5,d));w=min(w,vec3(1.));
 c=mix(c,w,ss(-.006,.05,d));
 for(int i=0;i<3;i++){float f=float(i);float o=d-.004-f*(.34+.05*f)-.05*f*sin(T*.24+f*1.7)-.035*f*sin(p.x*(2.4+f*.8)+T*.16+f*2.);float edge=ss(-.004,.008,o)*ss(.040-.006*f,.006,o+.018*(ns(p*19.+f)-.5));float nf=fbm(q*vec2(15.,19.)+vec2(f*4.,T*.10)),reach=(.17-.03*f)*(.35+1.1*ns(vec2(p.x*3.6+f*5.,T*.12+f)));float lace=ss(.0,.01,o)*ss(reach,.0,o)*ss(.20,.60,nf+.24*ss(reach,.0,o)-.10*ss(.25,.0,cel(q*17.+f*3.,T*.3+f))*0.)*ss(.05,.32,cel(q*(15.-f*2.)+.5*nf+f*3.,T*.35+f)*-1.+.36);float back=ss(-.10,-.0,o)*step(o,.0)*step(.5,f);c*=1.-.075*back;c=mix(c,vec3(1.),clamp(edge*(.95-.22*f)+lace*(.72-.18*f),0.,1.));}
 return min(c,1.);}
vec3 night(vec2 u,vec2 p){float hz=.735,H=R.y/R.x;vec3 c=mix(vec3(.075,.150,.205),vec3(.016,.036,.078),ss(hz-.02,1.,u.y));vec2 m=vec2(.5,(.712+.075*G)*H);float md=length(p-m);
 float disc=ss(.092,.088,md);c+=vec3(.42,.52,.54)*.32*exp(-md*3.6);c=mix(c,vec3(.80,.86,.82)*(.70+.16*ns(p*16.+3.)),disc*.86);
 vec2 g=floor(p*60.);c+=step(.988,h2(g))*ss(.3,.0,length(fract(p*60.)-.5))*.36*ss(hz+.03,hz+.14,u.y)*(1.-disc);
 for(int i=0;i<8;i++){float f=float(i),z=f/7.;float y=hz-.004-.055*f-.0062*f*f;float A=.0040+.0300*z;float x=p.x*mix(14.,2.7,sqrt(z))+T*(.20+.10*z)*(mod(f,2.)<.5?1.:-.8)+f*2.7;
  float sw=sin(x)*.62+.30*sin(x*1.73+T*.22+f)+.7*(ns(vec2(x*.55,T*.10+f*3.))-.5);float dd=y+A*(1.+.8*K)*sw+(p.x-.5)*.035*z*sin(f*2.4+T*.05)-u.y;float in_=ss(-.0016,.0016,dd);dd=max(dd,0.);vec3 w=mix(vec3(.052,.145,.190),vec3(.012,.052,.090),z);w*=1.-.45*ss(.0,.10,dd);
  float lit=ss(.30,.80,ns(vec2(x*.75-T*.12,f*4.+T*.07)));float fr=.6+.4*ns(vec2(x*5.,dd*160.+T*.4));w+=vec3(.12,.74,.78)*exp(-dd*(210.-120.*z))*(.10+.62*lit)*(.72+.35*G+.9*K);w+=vec3(.03,.30,.36)*exp(-dd*(46.-22.*z))*lit*fr*(.50+.35*G+.5*K);
  float path=ss(.05+.16*z,.0,abs(p.x-m.x+.03*sin(dd*60.+f)));float gl=ss(.50,.95,ns(vec2(p.x*(20.-9.*z)+f*3.+.8*sin(u.y*40.),u.y*(300.-150.*z)+T*.55)));w+=vec3(.62,.72,.70)*path*path*(gl*(.38-.13*z)+.05)*(.6+.5*G);w=min(w,vec3(.36,.485,.505)*(1.+.7*K));c=mix(c,w,in_);}
 return c;}`},
regen:{s:.86,v:1,c:`
// Lichter der Stadt hinter beschlagenem Glas; b: 1 unscharf durch den Beschlag, 0 klar durch einen Tropfen
vec3 bgN(vec2 u,float b){float H=R.y/R.x;vec3 c=mix(vec3(.085,.070,.092),vec3(.022,.032,.062),ss(-.05,.80,u.y));c+=vec3(.12,.062,.030)*exp(-pow((u.y-.18)*4.6,2.))*.75;
 for(int i=0;i<13;i++){float f=float(i),a=h1(f+4.7),r=.040+.060*h1(f+9.1);float x=fract(h1(f+.3)+(i<4?T*.0035*(f<2.?1.:-1.):0.))*1.3-.15;vec2 o=vec2(x,i<4?.13+.035*f:.10+.62*a*a);float l=length((u-o)*vec2(1.,H))/r;
  float m=ss(1.+.24*b,1.-.40*b-.08,l)*(.80+.30*ss(.45,.95,l)*(1.-b*.5))+.16*exp(-l*l*.55);float k=h1(f+2.2);vec3 t=k<.50?vec3(1.,.60,.25):k<.64?vec3(.96,.27,.22):k<.86?vec3(.40,.60,.96):vec3(.98,.84,.62);c+=t*m*(.13+.10*h1(f+6.))*(.88+.12*sin(T*.22*(1.+a)+f*3.));}return c;}
vec3 bgD(vec2 u,float b){vec3 c=mix(vec3(.775,.815,.825),vec3(.925,.938,.942),ss(.25,1.,u.y));float e=.05+.11*b;
 for(int i=0;i<3;i++){float f=float(i),x=u.x*(2.2+f*1.1)+f*7.3;float y=.47-.145*f+.17*(ns(vec2(x,f))-.5)+.05*(ns(vec2(x*3.7,f+4.))-.5);c=mix(c,mix(vec3(.70,.765,.765),vec3(.47,.565,.550),f*.5),ss(y+e,y-e,u.y)*.72);}
 for(int i=0;i<3;i++){float f=float(i);vec2 d=(u-vec2(.20+.31*f+.06*sin(f*5.),.20+.05*sin(f*4.+1.)))*vec2(1.,R.y/R.x);c+=vec3(.25,.175,.055)*exp(-dot(d,d)*mix(620.,150.,b))*(.8+.2*sin(T*.2+f*2.));}return c;}
// Ein Tropfen: Neigung der Oberfläche xy, Deckung z, Abstand zum Rand w
vec4 drop(vec2 d,float r){float l=length(d)/r;return vec4(d/r,ss(1.,.82,l),l);}
// Laufende Tropfen: jeder rinnt einmal von oben nach unten, stockt, rutscht weiter. Die Spur und ihre Perlen bleiben am Glas stehen und trocknen
void run(vec2 p,float n,float t,float sd,inout vec4 o,inout float film){float H=R.y/R.x,g=p.x*n,c=floor(g),fx=fract(g)-.5,yd=H-p.y;
 for(int j=0;j<2;j++){float fj=float(j),ph=t/mix(26.,50.,h1(c*1.7+sd))+h1(c*3.1+sd)+fj*.5,k=floor(ph),tt=ph-k,r1=h1(c*7.3+k*3.7+sd+fj*5.1),r2=h1(c*2.9+k*5.3+sd+fj*9.7);if(r1>.72)continue;
  float m=6.283*(3.+floor(r1*6.)),hy=(tt-.90*sin(m*tt+r2*6.)/m)*(H+1.05)-.12,rad=.105+.105*r2*r2,fade=ss(1.,.93,tt);
  float cx=(r2-.5)*.34+.075*sin(yd*4.3+r1*40.)+.030*sin(yd*11.+r2*40.),dx=fx-cx,dy=(yd-hy)*n;
  vec4 q=drop(vec2(dx,dy*(dy<0.?.60:.98)),rad*(1.-.10*ss(0.,-rad*2.,dy)));if(q.z>o.z)o=q;
  float s=hy-yd;if(s>0.){float dry=exp(-s*2.4)*fade,w=rad*(.34+.42*exp(-s*9.)),e=abs(dx)/w;float fl=ss(1.,.55,e)*ss(0.,.05,s)*dry;film=max(film,fl);
   float by=yd*n*2.1,id=floor(by),h=h1(id*1.3+r1*77.),yb=(id+.5+.36*(h-.5))/(n*2.1),sb=hy-yb;float br=rad*(.20+.30*h1(id*2.7+r2*55.))*ss(.03,.13,sb)*(.35+.65*exp(-sb*1.6))*ss(1.,.90,tt);
   if(h>.30&&br>.008){vec4 z=drop(vec2(dx+.05*(h-.65),(yd-yb)*n*.88),br);if(z.z>o.z)o=z;}}}}
// Stehende Tropfen: wachsen langsam, trocknen, entstehen woanders neu. Ein laufender Tropfen wischt sie weg
void still_(vec2 p,float n,float sd,float am,float clear,inout vec4 o){vec2 g=p*n,id=floor(g);float a=h2(id+sd),ph=T*mix(.012,.026,a)+a*17.,k=floor(ph),l=ph-k;vec2 r=h22(id+sd+k*1.37);if(h2(id+k*2.1+sd+3.)>am)return;
 float rad=(.10+.20*r.x*r.x)*(.35+.65*ss(0.,.55,l))*ss(1.,.80,l)*ss(0.,.05,l)*clear;if(rad<.012)return;vec2 d=fract(g)-.5-(r-.5)*.32;float an=atan(d.y,d.x+1e-5);vec4 q=drop(vec2(d.x,-d.y),rad*(1.+.09*sin(an*2.+r.y*6.)+.05*sin(an*3.+r.x*9.)));if(q.z>o.z)o=q;}
vec3 rain(vec2 u,vec2 p){vec4 o=vec4(0.);float film=0.;run(p,4.3,T,1.,o,film);run(p+vec2(.31,0.),7.6,T*.86,17.,o,film);float cl=1.-ss(.05,.45,film),am=.74-.34*G;
 still_(mat2(.83,.56,-.56,.83)*p,11.,3.,am*.55,1.,o);still_(mat2(.31,.95,-.95,.31)*p+.21,21.,8.,am*.62,1.,o);still_(mat2(.95,-.31,.31,.95)*p+.47,38.,5.,am*.50,cl,o);
 float b=1.-.55*film-.25*G;vec3 c;vec2 nn=vec2(o.x,-o.y),v=clamp(u-nn*vec2(.20,.17),vec2(-.1),vec2(1.1));float rim=ss(.55,1.,o.w),sp=ss(.34,.10,length(o.xy-vec2(-.34,-.40))),lo=ss(.35,.95,o.y)*ss(1.02,.80,o.w);
 if(D>.5){c=bgN(u,b)*(.92-.05*film)+.010*(1.-film);if(o.z>0.){vec3 q=bgN(v,0.)*1.45+.018;q*=1.-.50*rim;q+=vec3(.34,.38,.46)*sp*.62+vec3(.24,.22,.24)*lo*.42;c=mix(c,q,o.z);}}
 else{c=bgD(u,b);c=mix(c,c*.965+.040,1.-film);if(o.z>0.){vec3 q=bgD(vec2(v.x,u.y+(u.y-v.y)*-1.),0.);q=mix(q,mix(vec3(.60,.68,.69),vec3(.97,.98,.98),ss(-.75,.80,o.y)),.55);q*=1.-.20*rim*(1.-lo);q+=.24*sp+.07*lo;c=mix(c,q,o.z*.78);}}
 return c*(1.+.16*K);}
vec3 night(vec2 u,vec2 p){return rain(u,p);}
vec3 day(vec2 u,vec2 p){return rain(u,p);}`},
glut:{s:.6,v:1,c:`
float emb(vec2 p,float n,float v,float sd,float sz){vec2 g=p*n;g.y-=T*v;g.x+=.35*sin(g.y*.9+T*.4+sd);vec2 id=floor(g),r=h22(id+sd);vec2 q=fract(g)-.5-(r-.5)*.6;float s=sz*(.4+r.x);return step(.62-.30*K,r.y)*(ss(s,s*.2,length(q))+.35*exp(-length(q)*9.))*(.55+.45*sin(T*(3.+5.*r.x)+r.y*40.));}
vec3 night(vec2 u,vec2 p){vec3 c=mix(vec3(.085,.040,.030),vec3(.030,.022,.022),ss(0.,.7,u.y));float n=fbm(p*vec2(3.2,2.2)+vec2(.3*sin(T*.2),-T*.42));float f=ss(.62,-.05,u.y+.45*(1.-n)-.10*K);c+=vec3(.80,.20,.03)*f*f*(.42+.38*G)+vec3(.9,.5,.12)*pow(f,5.)*(.30+.45*G);
 float up=ss(1.05,.1,u.y);vec3 e=vec3(1.,.45,.12);c+=e*emb(p,6.,.85,1.,.06)*up*.75;c+=e*emb(p,11.,1.25,7.,.07)*up*.55;c+=vec3(1.,.66,.3)*emb(p,19.,1.7,13.,.08)*up*.42;return c;}
vec3 day(vec2 u,vec2 p){vec3 c=mix(vec3(1.,.90,.80),vec3(.965,.955,.945),ss(0.,.75,u.y));vec2 q=p*vec2(2.6,1.5);q.x+=.12*sin(p.y*16.-T*1.6)*ss(.8,.0,u.y);float n=fbm(q+vec2(0.,-T*.30));float f=ss(.70,-.1,u.y+.55*(1.-n)-.10*K);c=mix(c,vec3(1.,.76,.48),f*(.70+.30*G));c=mix(c,vec3(1.,.95,.80),pow(f,4.)*.9);
 for(int i=0;i<3;i++){float k=float(i);vec2 g=p*(7.+4.*k);g.y-=T*(.30+.1*k);g.x+=.5*sin(g.y*.6+T*.3+k*2.);vec2 id=floor(g),r=h22(id+k*9.);vec2 w=fract(g)-.5-(r-.5)*.5;float a=T*(r.x-.5)*2.+r.y*6.;w=mat2(cos(a),-sin(a),sin(a),cos(a))*w;float fl=ss(.075,.04,max(abs(w.x)*(1.+r.x*2.),abs(w.y)*1.2))*step(.66,r.y);c=mix(c,vec3(.60,.55,.53),fl*.42);}
 return c;}`},
knete:{s:.5,v:1,c:`
vec4 blobs(vec2 p){float H=R.y/R.x,m=0.;vec3 t=vec3(0.);for(int i=0;i<8;i++){float f=float(i);float r=(.13+.11*h1(f+1.3))*(.88+.24*G);float sp=.035+.03*h1(f+5.);float y=mod(T*sp*H*.5+h1(f+8.)*(H+.8),H+.8)-.4;vec2 o=vec2(.5+.46*sin(f*2.4+.25*sin(T*.13+f)),y);vec2 d=p-o;d.y*=.86+.1*sin(T*.4+f);float w=r*r/(dot(d,d)+.0004)*(1.+.25*K);m+=w;float k=mod(f,4.);vec3 q=D<.5?(k<1.?vec3(1.,.72,.62):k<2.?vec3(.66,.88,.80):k<3.?vec3(1.,.84,.50):vec3(.80,.76,.98)):(k<1.?vec3(.86,.27,.33):k<2.?vec3(.13,.47,.50):k<3.?vec3(.86,.45,.16):vec3(.45,.28,.72));t+=q*w*w;t.r+=0.;}
 return vec4(t,m);}
vec3 go(vec2 p){vec4 b=blobs(p);float s=0.;for(int i=0;i<1;i++)s+=0.;vec4 bx=blobs(p+vec2(.012,0.)),by=blobs(p+vec2(0.,.012));float nrm=0.;vec3 bg=D<.5?vec3(1.,.955,.89):vec3(.115,.070,.135);
 float in_=ss(.97,1.03,b.w);vec2 g=vec2(bx.w-b.w,by.w-b.w);float e=ss(0.,1.,inversesqrt(max(b.w,1.)))*.95;vec2 nn=-g/max(length(g),1e-5)*e;float li=clamp(dot(vec3(nn,sqrt(max(0.,1.-e*e))),normalize(vec3(-.45,.65,.8))),0.,1.);
 float big=0.;vec3 col=b.rgb/max(b.r+b.g+b.b,.001);float mx=max(col.r,max(col.g,col.b));col/=mx;
 vec3 q=D<.5?mix(col*vec3(.96,.90,.92),mix(vec3(1.),col,.42),.25+.75*li):col*(.18+.36*li);float sh=ss(.55,1.,blobs(p+vec2(-.02,.035)).w);bg*=1.-(D<.5?.07:.35)*sh;return mix(bg,q,in_);}
vec3 day(vec2 u,vec2 p){return go(p);}vec3 night(vec2 u,vec2 p){return go(p);}`},
arcade:{s:1,v:1,px:1,c:`
float N=96.;
vec3 day(vec2 u,vec2 p){vec2 g=floor(p*N);float H=floor(N*R.y/R.x);float y=g.y/H;vec3 c=mix(vec3(.80,.93,1.),vec3(.58,.82,1.),floor(ss(.2,1.,y)*6.)/6.);
 for(int i=0;i<2;i++){float f=float(i);float x=g.x+floor(T*(2.+2.*f));vec2 cc=vec2(floor(x/34.),floor((g.y+f*17.)/38.));vec2 r=h22(cc+f*5.);vec2 q=vec2(mod(x,34.),mod(g.y+f*17.,38.))-vec2(9.+r.x*10.,12.+r.y*12.);if(r.y>.35&&y>.3){float b=max(step(abs(q.x),9.)*step(abs(q.y),2.),max(step(abs(q.x+2.),5.)*step(abs(q.y-2.),3.),step(abs(q.x-3.),3.)*step(abs(q.y-3.),5.)));c=mix(c,q.y<-1.?vec3(.86,.93,.99):vec3(1.),b);}}
 float x=g.x+floor(T*3.);float a=floor(H*.20+9.*sin(x*.055)+5.*sin(x*.13));if(g.y<a)c=vec3(.62,.86,.66);x=g.x+floor(T*6.);a=floor(H*.10+6.*sin(x*.08+1.)+3.*sin(x*.19));if(g.y<a)c=g.y>a-3.?vec3(.40,.76,.46):mod(floor(x/4.)+floor(g.y/4.),2.)<.5?vec3(.86,.68,.48):vec3(.80,.61,.42);
 return c+.08*step(.5,K);}
vec3 night(vec2 u,vec2 p){vec2 g=floor(p*N);float H=floor(N*R.y/R.x);float y=g.y/H;vec3 c=mix(vec3(.17,.10,.30),vec3(.055,.050,.16),floor(ss(.0,.8,y)*7.)/7.);
 for(int i=0;i<3;i++){float f=float(i);vec2 s=vec2(g.x+floor(T*(1.+2.5*f)),g.y);float r=h2(s+f*31.);if(r>.9945&&y>.2)c=mix(vec3(.5,.55,.9),vec3(1.,.95,.8),f*.5)*(.30+.28*step(.3,sin(T*2.+r*9000.)));}
 vec2 m=g-vec2(48.,floor(H*.735));if(dot(m,m)<90.)c=vec3(.93,.85,.62)*(dot(m+vec2(3.,-2.),m+vec2(3.,-2.))<62.?.78:.6);
 float sx=mod(T*26.,260.);vec2 q=g-vec2(120.-sx,H*.8-sx*.35);if(q.x>=0.&&q.x<10.&&abs(q.y-floor(q.x*.35))<1.)c+=vec3(.5,.5,.6)*(1.-q.x/10.);
 float x=g.x+floor(T*2.);float id=floor(x/9.);float a=floor(H*.10+H*.13*h1(id));if(g.y<a){c=vec3(.10,.075,.21);vec2 w=vec2(mod(x,9.),mod(g.y,5.));if(w.x>1.&&w.x<8.&&mod(w.x,3.)>.5&&w.y>1.&&w.y<4.&&h2(vec2(floor(x/3.),floor(g.y/5.)))>.90-.62*G)c=vec3(.80,.52,.32);}
 x=g.x+floor(T*5.);id=floor(x/13.);a=floor(H*.03+H*.09*h1(id+40.));if(g.y<a){c=vec3(.050,.035,.12);vec2 w=vec2(mod(x,13.),mod(g.y,6.));if(w.x>1.&&w.x<12.&&mod(w.x,4.)>1.&&w.y>1.&&w.y<4.&&h2(vec2(floor(x/4.)+9.,floor(g.y/6.)))>.90-.65*G)c=vec3(.22,.62,.68);}
 return c+.06*step(.5,K);}`},
lichtung:{s:.5,v:1,c:`
vec3 day(vec2 u,vec2 p){vec3 c=mix(vec3(.80,.885,.70),vec3(.91,.945,.80),u.y);float sw=.03*sin(T*.5)+.02*sin(T*.83);
 for(int k=0;k<3;k++){float f=float(k);float n=4.5-f*1.1;vec2 g=(p+vec2(sw*(1.+f*.5),sw*.4))*n+f*3.3;vec2 id=floor(g);float a=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j));vec2 r=h22(id+o+f*11.);vec2 d=fract(g)-o-.5-(r-.5)*.9;d+=.05*vec2(sin(T*.6+r.x*20.),cos(T*.5+r.y*20.));float rad=(.18+.34*r.x);a=max(a,ss(rad,rad*.66,length(d*vec2(1.,.82)))*step(.28,r.y));}
  c=mix(c,mix(vec3(1.,.985,.84),vec3(.985,1.,.90),f*.5),a*(.38+.24*G-.08*f));}
 float bm=ss(.35,.75,ns(vec2((p.x+p.y*.45)*3.2+T*.05,T*.05)));c+=vec3(.10,.09,.02)*bm*u.y;float lf=fbm(p*vec2(5.,3.)+sw*3.);c=mix(c,vec3(.62,.76,.50),ss(.80,1.02,u.y+.30*(lf-.5))*.55);return min(c+.04*K,1.);}
vec3 night(vec2 u,vec2 p){float H=R.y/R.x;vec3 c=mix(vec3(.045,.105,.095),vec3(.018,.040,.062),ss(.0,.9,u.y));c+=vec3(.05,.11,.10)*exp(-length((u-vec2(.65,.72))*vec2(1.3,1.))*2.6);
 for(int k=0;k<3;k++){float f=float(k);float n=3.+1.6*(2.-f);float x=p.x*n+f*4.1;float id=floor(x);float r=h1(id+f*13.);float wd=.05+.10*r;float d=abs(fract(x)-.5-(r-.5)*.5+.03*sin(p.y*3.+id));float tr=ss(wd+.03,wd,d)*step(.35,r);c=mix(c,mix(vec3(.040,.085,.085),vec3(.012,.030,.034),f/2.),tr*.85);}
 float gr=.05+.05*ns(vec2(p.x*34.,1.))+.035*ns(vec2(p.x*90.+.2*sin(T*.7+p.x*8.),2.));c=mix(c,vec3(.010,.028,.024),ss(gr+.012,gr-.006,u.y));
 for(int i=0;i<16;i++){float f=float(i);vec2 o=vec2(.5+.55*sin(T*.05*(1.+h1(f))+f*2.4+.5*sin(T*.11+f)),H*(.08+.72*h1(f+3.)+.05*sin(T*.17*(1.+h1(f+1.))+f*5.)));float d=length(p-o);float b=pow(.5+.5*sin(T*(.5+.6*h1(f+7.))+f*4.),1.8);b=max(b,K*.9)*ss(f/16.-.06,f/16.+.02,.30+.75*G);float s=.004+.004*h1(f+2.);c+=vec3(.86,.92,.36)*b*(ss(s,s*.3,d)*.8+.11*exp(-d*34.)+.030*exp(-d*9.));}
 return c;}`},
nacht:{s:.5,v:1,c:`
float con(vec2 p){return .5*fbm(p*3.)+.3*fbm(p*11.+4.)+.2*ns(p*60.);}
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
vec3 night(vec2 u,vec2 p){float H=R.y/R.x;float k=con(p);vec2 j=abs(vec2(fract(p.x*1.0+.18)-.5,fract(p.y*1.35)-.5));float jo=ss(.004,.0,min(j.x,j.y));vec2 hol=abs(fract(vec2(p.x+.18,p.y*1.35)*1.)-.5)-.40;float ho=ss(.012,.006,length(hol*vec2(1.,.74)));
 float hum=.94+.06*sin(T*.9)*sin(T*2.3);float dim=mix(1.,.45,ss(.985,1.,sin(T*.37))*step(.5,fract(T*7.)));float a=seg(p,vec2(-.05,H*.93),vec2(.50,H*.985)),b=seg(p,vec2(1.03,H*.16),vec2(1.0,H*.66)),d=seg(p,vec2(-.02,H*.02),vec2(.62,H*.035));
 vec3 N=vec3(.68,1.,.20);float o1=ss(.25,.45,G),o2=ss(.62,.85,G);vec3 l=vec3(.050)+N*(.22*exp(-a*3.4))*hum*(1.+K)+N*.20*exp(-b*4.2)*hum*o1+N*.18*exp(-d*5.)*dim*o2*(1.+K);vec3 c=l*(.45+1.0*k)*(1.-.45*jo-.5*ho);
 c+=N*(ss(.007,.003,a)*.55*hum+ss(.007,.003,b)*(.06+.7*o1)*hum+ss(.007,.003,d)*(.06+.7*o2)*dim);return c;}
vec3 day(vec2 u,vec2 p){float k=con(p);vec2 j=abs(vec2(fract(p.x*1.0+.18)-.5,fract(p.y*1.35)-.5));float jo=ss(.004,.0,min(j.x,j.y));vec3 c=vec3(.745,.755,.755)*(.84+.34*k)*(1.-.10*jo);
 vec2 q=vec2(p.x*1.+p.y*.55-T*.010,p.y-p.x*.16);vec2 w=vec2(fract(q.x*1.15),fract(q.y*1.05+.1*floor(q.x*1.15)));float e=.025;float win=ss(.10,.10+e,w.x)*ss(.90,.90-e,w.x)*ss(.08,.08+e,w.y)*ss(.93,.93-e,w.y);float bar=ss(.0,.022,abs(w.x-.5)-.008)*ss(.0,.022,abs(w.y-.5)-.008);float cl=.55+.27*G+.18*sin(T*.11);
 c=mix(c,min(c*vec3(1.24,1.18,1.05)+.05,vec3(.985,.975,.94)),win*bar*cl);return c+.03*K;}`}
};
let cv, gl, P = {}, cur = null, dark = 0, t0 = 0, clock = 20, last = 0, raf = 0, still = false, frozen = false, slow = 1, hit = -9, k = 1, late = 0, n = 0, grow = .35, aim = .35, tone = null, soft = false, rest = false, seen = performance.now();
// soft: älteres Gerät, weniger Bilder und gröber gerechnet. rest: ohne Berührung steht das Bild nach 45 Sekunden, damit nichts warm wird
const idle = () => rest&&performance.now()-seen>45e3;
const rm = matchMedia("(prefers-reduced-motion:reduce)");
const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
function ctx(c) { const g = c.getContext("webgl",{alpha:false,antialias:false,depth:false,powerPreference:"low-power"}); if (!g) return null; const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER,b); g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0,2,g.FLOAT,false,0,0); return g; }
function make(g,w) { const p = g.createProgram(); for (const [t,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,HEAD+W[w].c+TAIL]]) { const o = g.createShader(t); g.shaderSource(o,s); g.compileShader(o); g.attachShader(p,o); }
  g.bindAttribLocation(p,0,"a"); g.linkProgram(p); if (!g.getProgramParameter(p,g.LINK_STATUS)) { console.error("Hintergrund "+w,g.getAttachedShaders(p).map(s=>g.getShaderInfoLog(s)).join()); return null; } return {p,R:g.getUniformLocation(p,"R"),T:g.getUniformLocation(p,"T"),D:g.getUniformLocation(p,"D"),K:g.getUniformLocation(p,"K"),G:g.getUniformLocation(p,"G"),C:g.getUniformLocation(p,"C")}; }
function paint(g,q,w,h,t,d,kk,gg=.5,cc=null) { g.viewport(0,0,w,h); g.useProgram(q.p); g.uniform2f(q.R,w,h); g.uniform1f(q.T,t); g.uniform1f(q.D,d); g.uniform1f(q.K,kk); g.uniform1f(q.G,gg); g.uniform4f(q.C,...(cc||[0,0,0]),cc?1:0); g.drawArrays(g.TRIANGLES,0,3); }
function size() { const s = W[cur].s*k, d = W[cur].px?1:Math.min(devicePixelRatio||1,1.5); const w = Math.max(2,Math.round(innerWidth*d*s)), h = Math.max(2,Math.round(innerHeight*d*s)); if (cv.width!==w||cv.height!==h) { cv.width = w; cv.height = h; } }
function draw() { if (cur&&gl&&P[cur]) { size(); const a = (performance.now()-hit)/1000; paint(gl,P[cur],cv.width,cv.height,clock,dark,a>=0&&a<1.6?Math.min(a*8,1)*Math.exp(-a*2.4):0,grow,tone); } }
function loop(t) { raf = 0; if (!cur||document.hidden) return; const dt = t-last;
  if (dt>=(soft?47:31)) { last = t; clock += Math.min(dt,100)/1000*slow; grow += (aim-grow)*Math.min(1,dt/900); draw(); if (dt<400) { n++; if (dt>(soft?90:58)) late++; if (n===90) { if (late>45) { if (k>.6) k = .55; else frozen = true; } n = late = 0; } } }
  go(); }
const go = () => { if (!raf&&cur&&!still&&!frozen&&!rm.matches&&!document.hidden&&!idle()) raf = requestAnimationFrame(loop); };
for (const e of ["pointerdown","keydown","scroll"]) addEventListener(e,()=>{ const w = idle(); seen = performance.now(); if (w) { last = seen; go(); } },{passive:true,capture:true});
document.addEventListener("visibilitychange",()=>{ last = performance.now(); go(); }); addEventListener("resize",()=>draw()); rm.addEventListener("change",()=>{ draw(); go(); });
return {
  has:w=>!!W[w],
  set(w,d,o={}) { if (!cv) { cv = document.createElement("canvas"); cv.id = "scene"; cv.hidden = true; cv.setAttribute("aria-hidden","true"); document.body.prepend(cv); cv.addEventListener("webglcontextlost",e=>{ e.preventDefault(); gl = null; cv.hidden = true; }); cv.addEventListener("webglcontextrestored",()=>{ gl = ctx(cv); P = {}; const c = cur; cur = null; this.set(c,dark,o); }); }
    if (soft!==!!o.soft) { soft = !!o.soft; k = soft?.7:1; } rest = !!o.rest; slow = o.slow||1; aim = o.grow??.35; const st = !!o.still, tn = o.tint||null, same = String(tn)===String(tone); tone = tn; if (!same&&cur===w&&dark===d) draw(); if ((st||rm.matches||frozen)&&grow!==aim) { grow = aim; if (cur===w&&dark===d) draw(); } if (cur===(W[w]?w:null)&&dark===d&&still===st) return; if (cur!==w) { k = soft?.7:1; frozen = false; n = late = 0; } still = st; dark = d;
    if (!W[w]) { cur = null; cv.hidden = true; return; } gl ||= ctx(cv); if (!gl) { cur = null; cv.hidden = true; return; } P[w] ||= make(gl,w); if (!P[w]) { cur = null; cv.hidden = true; return; } cur = w; cv.hidden = false; cv.style.imageRendering = W[w].px?"pixelated":""; last = performance.now(); draw(); go(); },
  pulse() { if (!still&&!frozen&&!rm.matches) hit = performance.now(); },
  // Standbilder für die Auswahl, eines nach dem anderen, damit nichts ruckelt
  snaps(list,done) { const c = document.createElement("canvas"); c.width = 132; c.height = 176; const g = ctx(c); if (!g) return; const L = list.filter(([w])=>W[w]); const nx = () => { const x = L.shift(); if (!x) { g.getExtension("WEBGL_lose_context")?.loseContext(); return; } const q = make(g,x[0]); if (q) { paint(g,q,132,176,24,x[1],0); done(x[0],x[1],c.toDataURL("image/jpeg",.86)); g.deleteProgram(q.p); } setTimeout(nx,0); }; setTimeout(nx,30); },
  _at(t,g) { still = true; clock = t; if (g!=null) grow = aim = g; draw(); }
};
})();
