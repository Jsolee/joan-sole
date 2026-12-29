export const vert = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

// One pixel of wall: find what stands there (wall, letter, panel or the accent), then walk towards the light to see if anything is in the way.
export const frag = `#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D F,P,N;
uniform vec4 B,K;uniform vec2 R,O,W,V,S;uniform float D,HL,HP,HA,IN,NT,PAD;
uniform vec3 cW,cL,cA,cP,sun,sky,lamp;
out vec4 o;
float rnd;
vec2 LA(vec2 p){vec2 q=clamp(p,B.xy,B.zw);float e=length(p-q);return e>0.?vec2(e+PAD):texture(F,(q-B.xy)/(B.zw-B.xy)).rg;}
float PA(vec2 p){return HP>0.?texture(P,p/W).r:1e3;}
float taper(float d,float z){return HA>0.?d+IN*z/HA:1e3;}
// clear path to the light along s (shadow offset per unit of height), stopping at tm
float clear(vec2 p,float z0,vec2 s,float tm,float soft){
  float l=max(length(s),1e-3),r=1./l,t=1.2+rnd*1.5,open=1.,top=max(max(HL,HP),HA);vec2 dir=-s*r;
  for(int i=0;i<80;i++){
    float z=z0+t*r;if(z>top||t>tm)break;
    vec2 q=p+dir*t,f=LA(q);
    float d=min(min(z<HL?f.x:1e3,z<HP?PA(q):1e3),taper(f.y,z));
    open=min(open,.5+.5*d/(t*soft+.7));
    if(open<=0.)return 0.;
    t+=clamp(abs(d)*.7,.9,60.);
  }
  return smoothstep(0.,1.,open);
}
void main(){
  vec2 p=O+vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/D;
  rnd=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  float lv=length(V)+1e-4,z=0.;int m=0;bool side=false;vec2 q=p;
  if(HL>0.){
    float h=HL;q=p+V*h;float d=LA(q).x;
    if(d<0.){z=h;m=1;}
    else for(int i=0;i<36;i++){h-=max(d/lv,.35);if(h<=0.)break;q=p+V*h;d=LA(q).x;if(d<0.){z=h;m=1;side=true;break;}}
  }
  if(HP>z){
    float h=HP;q=p+V*h;float d=PA(q);
    if(d<0.){o=vec4(pow(cP,vec3(1./2.2)),1.);return;}
    for(int i=0;i<36;i++){h-=max(d/lv,.35);if(h<=z)break;q=p+V*h;d=PA(q);if(d<0.){z=h;m=3;side=true;break;}}
  }
  if(HA>z){
    float h=HA;
    for(int i=0;i<90;i++){q=p+V*h;float d=taper(LA(q).y,h);if(d<0.){z=h;m=2;side=true;break;}h-=max(d/(lv+IN/HA),.5);if(h<=z)break;}
  }
  q=p+V*z;
  vec2 e=vec2(1.2,0.),f=LA(q),g=vec2(0.);
  if(m==3)g=vec2(PA(q+e.xy)-PA(q-e.xy),PA(q+e.yx)-PA(q-e.yx));
  else if(m==2)g=vec2(LA(q+e.xy).y-LA(q-e.xy).y,LA(q+e.yx).y-LA(q-e.yx).y);
  else g=vec2(LA(q+e.xy).x-LA(q-e.xy).x,LA(q+e.yx).x-LA(q-e.yx).x);
  g/=max(length(g),1e-3);
  vec3 b1=texture(N,q/900.).rgb*2.-1.,b2=texture(N,q.yx/310.).rgb*2.-1.;
  vec2 bn=b1.xy*.34+b2.xy*.16;
  vec3 n=vec3(bn,1.);
  if(m==2)n=vec3(g+bn*.12,IN/HA*1.5);
  else if(side)n=vec3(g+bn*.12,.06);
  else if(m==1)n=vec3(g*smoothstep(-min(HL*.12,4.),0.,f.x)*.8+bn*.3,1.);
  n=normalize(n);
  float near=min(min(f.x,f.y),PA(q)),hm=max(HL,HP);
  float ao=m==0?mix(.5,1.,1.-exp(-max(near,0.)/(hm*.5+1.))):side?mix(.55,1.,clamp(z/(m==2?HA*.3:hm),0.,1.)):1.;
  vec3 alb=m==0?cW:m==1?cL:m==2?cA:cP;alb*=1.+b1.z*.05;
  vec3 c=sky*ao*(m==2?1.5:1.);
  if(NT<1.){
    vec3 L=normalize(vec3(-S,1.));
    float k=max(dot(n,L),0.);
    float vis=k>0.?clear(q,z,S,1e4,.035):0.;
    c+=sun*k*vis*pow(length(vec3(S,1.)),.86)*(1.-NT);
    if(m==0)c+=cL*sun*exp(-max(f.x,0.)/(HL*.9+1.))*.14*max(dot(g,normalize(S)),0.)*(1.-NT);
  }
  if(NT>0.){
    vec2 v=q-K.xy;float h=max(K.z-z,8.);vec2 s=v/h;
    vec3 L=normalize(vec3(-s,1.));
    float k=max(dot(n,L),0.);
    float vis=k>0.?clear(q,z,s,length(v),.05):0.;
    c+=lamp*k*vis*pow(length(vec3(s,1.)),.7)/(1.+dot(v,v)/(K.w*K.w))*NT;
  }
  c*=alb;
  c=c/(1.+max(c-.75,0.)*.55);
  o=vec4(pow(c,vec3(1./2.2))+(rnd-.5)/255.,1.);
}`;
