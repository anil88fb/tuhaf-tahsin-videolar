#include <math.h>
#include <stdint.h>
#include <stdlib.h>
typedef struct{float x,y,z;}V;
static float P[256*256];static int init=0;
static void ini(){if(init)return;uint32_t s=1234567;for(int i=0;i<65536;i++){s^=s<<13;s^=s>>17;s^=s<<5;P[i]=(s&0xffffff)/16777215.f;}init=1;}
static inline float cl(float a,float b,float c){return a<b?b:a>c?c:a;}
static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline float mx(float a,float b,float t){return a+(b-a)*t;}
static inline float ns(float x,float y){float fx=floorf(x),fy=floorf(y);int i=(int)fx&255,j=(int)fy&255,i1=(i+1)&255,j1=(j+1)&255;x-=fx;y-=fy;x=x*x*(3-2*x);y=y*y*(3-2*y);
 return mx(mx(P[j*256+i],P[j*256+i1],x),mx(P[j1*256+i],P[j1*256+i1],x),y);}
static float fbm(float x,float y,int o){float a=.5,s=0;for(int i=0;i<o;i++){s+=a*ns(x,y);float t=x*.8f*2.03f-y*.6f*2.03f;y=x*.6f*2.03f+y*.8f*2.03f;x=t+13.7f;a*=.5f;}return s;}
static float T,WT,A,XF,SX,SY,FO=1.05f,YA=0;static int NI=0;void cam(float f,float y,int n){FO=f;YA=y;NI=n;}
static float env(float x){return 1-ss(XF-60,XF+25,x);}
static float wall(float x,float z){float e=env(x);if(e<=0||A<=0||z<55||z>260)return 0;float xx=x-WT*46;
 float c=.80f+.34f*ns(xx*.022f+5,1.5f)+.12f*ns(xx*.085f,7.5f);float zz=z+9*ns(xx*.03f,3.3f)-4;
 float f=ss(62,112,zz);f=f*f*(.55f+.45f*f);float b=1-.55f*ss(125,250,zz);return A*e*c*f*b;}
static float H(float x,float z){float t=T;float h=.32f*sinf(x*.11f+z*.16f+t*1.3f)+.22f*sinf(-x*.21f+z*.27f+t*1.7f)+.12f*sinf(x*.5f+z*.36f+t*2.2f);return h+wall(x,z);}
static float D(float x,float z,float dist){float t=T;float k=1/(1+dist*.012f);float fl=WT*46;float e=A>0?env(x)*cl(A/20,0,1):0;float xx=x-fl*e;
 return H(x,z)+k*(.40f*fbm(xx*.42f+t*.35f,z*.62f-t*.3f,4)+.10f*fbm(xx*1.9f-t*.7f,z*2.6f+t*.5f,3))*(1+2.2f*e)+e*(3.6f*fbm(xx*.075f,z*.13f+3,3)+1.3f*fbm(xx*.24f,z*.34f+9,3));}
static void sky(V d,float *c,int hq){float e=d.y<0?0:d.y;float k=ss(0,.16f,e),k2=ss(.10f,.52f,e);
 float a[3]={1.05f,.56f,.22f},b[3]={.72f,.36f,.27f},g[3]={.13f,.15f,.27f};if(NI){a[0]=.075f;a[1]=.13f;a[2]=.24f;b[0]=.035f;b[1]=.07f;b[2]=.16f;g[0]=.008f;g[1]=.018f;g[2]=.055f;}
 for(int i=0;i<3;i++)c[i]=mx(mx(a[i],b[i],k),g[i],k2);
 float az=d.x/d.z-SX,el=d.y/d.z-SY,r=sqrtf(az*az+el*el);
 if(hq){float q=1/(d.y+.10f);float cx=d.x*q*1.5f+WT*.55f+T*.02f,cy=d.z*q*1.5f*.9f;float n=fbm(cx,cy,6);float n2=fbm(cx-.22f*(SX>0?1:-1)*.5f,cy+.10f,5);
  float den=ss(.44f,.70f,n)*ss(.015f,.10f,e);float lit=cl((n-n2)*5+.45f,0,1);float nr=expf(-r*2.6f);
  float cc[3]={mx(.17f,1.25f,lit*(.35f+.75f*nr)),mx(.12f,.62f,lit*(.32f+.7f*nr)),mx(.17f,.30f,lit*(.4f+.4f*nr))};
  if(NI){cc[0]=.05f+.10f*lit;cc[1]=.075f+.13f*lit;cc[2]=.12f+.17f*lit;}for(int i=0;i<3;i++)c[i]=mx(c[i],cc[i],den*(NI?.6f:.93f));
  float vis=1-den*.75f;float disc=1-ss(.040f,.0435f,r);c[0]+=disc*2.2f*vis;c[1]+=disc*1.7f*vis;c[2]+=disc*.95f*vis;}
 float gl=expf(-r*9)*.75f+expf(-r*3.0f)*.33f;if(NI){c[0]+=gl*.18f;c[1]+=gl*.26f;c[2]+=gl*.38f;}else{c[0]+=gl*1.0f;c[1]+=gl*.56f;c[2]+=gl*.20f;}}
void setp(float t,float wt,float a,float xf,float sx,float sy){ini();T=t;WT=wt;A=a;XF=xf;SX=sx;SY=sy;}
float hgt(float x,float z){return H(x,z);}
/* out: float rgb linear-ish, mask = water */
void render(int W,int Hh,float hor,float cy,float *out,float *mask){
 for(int j=0;j<Hh;j++)for(int i=0;i<W;i++){float u=(i-W*.5f)/Hh,v=(hor*Hh-j)/Hh;V d={u*cosf(YA)+FO*sinf(YA),v,FO*cosf(YA)-u*sinf(YA)};float l=1/sqrtf(d.x*d.x+d.y*d.y+d.z*d.z);d.x*=l;d.y*=l;d.z*=l;
  float *c=out+3*(j*W+i);float m=0;float hit=-1;float top=A*1.3f+3;
  if(d.y<0||(A>0&&cy+d.y/d.z*260>0&&d.y/d.z*55<top)){
   float s=d.y<0?fminf(fmaxf(6,(cy-3)/(-d.y)*.6f),A>0?42:1e9):40;float ps=s;
   float zmx=d.y<0?fminf(900,(cy+1.2f)/(-d.y)):275/d.z;if(d.y<0&&A>0&&zmx>900)zmx=900;
   for(int k=0;k<230&&s<zmx+2;k++){float y=cy+d.y*s;float h=H(d.x*s,d.z*s);float df=y-h;if(df<0){float a=ps,b=s;for(int q=0;q<9;q++){float mm=.5f*(a+b);if(cy+d.y*mm-H(d.x*mm,d.z*mm)<0)b=mm;else a=mm;}hit=b;break;}ps=s;s+=cl(df*.42f,.25f+s*.006f,14);}
   if(hit<0&&d.y<0)hit=zmx;}
  if(hit>0){m=1;float x=d.x*hit,z=d.z*hit,e=.05f+hit*.0022f;float h0=D(x,z,hit);float nx=-(D(x+e,z,hit)-h0)/e,nz=-(D(x,z+e,hit)-h0)/e;float il=1/sqrtf(nx*nx+nz*nz+1);V n={nx*il,il,nz*il};
   float dn=d.x*n.x+d.y*n.y+d.z*n.z;if(dn>0)dn=0;V r={d.x-2*dn*n.x,d.y-2*dn*n.y,d.z-2*dn*n.z};if(r.y<0)r.y=-r.y*.5f;if(r.z<.05f)r.z=.05f+fabsf(r.z)*.3f;
   float F=.03f+.97f*powf(cl(1+dn,0,1),5);F*=1/(1+hit*.0009f);float rc[3];sky(r,rc,0);if(r.y<.05f)for(int q=0;q<3;q++)rc[q]*=.62f;
   float wh=wall(x,z);float rel=A>1?cl(wh/(A*.95f),0,1.2f):0;float az=x/z-SX;float th=rel*rel*(.35f+.65f*rel)*(.25f+1.15f*expf(-az*az*3.2f))*(.55f+.9f*cl(.5f+nx*.5f,0,1));
   float bd[3]={.010f+.02f*rel+.46f*th,.050f+.07f*rel+.56f*th,.068f+.08f*rel+.30f*th};
   float dif=cl(n.y*.35f+n.x*1.1f*cl((SX-x/z)*3.5f,-1,1)+.28f,0,1.3f);for(int q=0;q<3;q++)c[q]=mx(bd[q]*(.40f+1.15f*dif),rc[q],F);
   /* sun glitter */
   float ex=r.x/r.z-SX,ey=r.y/r.z-SY;float gs=expf(-(ex*ex*60+ey*ey*26))*(1-.72f*ss(17,32,A));if(NI){c[0]+=gs*.35f;c[1]+=gs*.45f;c[2]+=gs*.6f;}else{c[0]+=gs*1.15f;c[1]+=gs*.66f;c[2]+=gs*.26f;}
   if(wh>.4f){float xx=x-WT*46;float yy=wh;float st=fbm(xx*.16f+yy*.05f,yy*.055f-WT*1.6f+z*.03f,5);float fi=fbm(xx*.75f,yy*.42f-WT*4+z*.2f,4);
    float crest=ss(.70f,1.04f,rel+.22f*(fi-.45f));float fo=ss(.50f,.72f,st*.62f+fi*.42f)*(.30f+.5f*rel)+crest*(.55f+.7f*fi);float base=ss(9,0,wh)*ss(.4f,2,wh)*ss(.32f,.6f,fi);fo=cl(fo+base*.9f,0,1);
    float sh=.42f+.55f*fi+.35f*expf(-az*az*3);float hg=expf(-az*az*5)*(.25f+.75f*rel);sh*=.62f+.75f*dif;float fc[3]={.66f*sh+.07f+.75f*hg*fi,.55f*sh+.08f+.42f*hg*fi,.50f*sh+.12f+.13f*hg*fi};for(int q=0;q<3;q++)c[q]=mx(c[q],fc[q],fo*.90f);}
   else{float fo=ss(.60f,.74f,fbm(x*.35f+T*.2f,z*.5f,5))*cl(A/25,0,1)*.6f;for(int q=0;q<3;q++)c[q]=mx(c[q],q==0?.62f:q==1?.48f:.40f,fo);}
   float fg=1-expf(-hit*(hit>250?.0032f:.0013f));float hc[3]={.86f,.47f,.25f};if(NI){hc[0]=.05f;hc[1]=.09f;hc[2]=.17f;}for(int q=0;q<3;q++)c[q]=mx(c[q],hc[q],fg*.85f);
  }else sky(d,c,1);
  mask[j*W+i]=m;}
}
