from sahne import *
Z=json.load(open('zaman1.json'));OFF=.12
SN=[[a+OFF,b+OFF,s] for a,b,s,_ in Z['a']];TOT=SN[-1][1]+2.3
class Q:
    def __init__(s,t0,t1):s.t0,s.D=t0,t1-t0
    def a(s,i,k=0):x=SN[i];return x[0]+(x[1]-x[0])*k-s.t0
P=lambda **k:k
def on(img,draw):s,c=surf();draw(c);return over(img,s)
def pop(t,d=.22):
    if t<=0:return 1e-3
    x=min(1,t/d);return 1+2.7*(x-1)**3+1.7*(x-1)**2
SUN=.12
def uc(c,x,y,s,r,Lk=TAHSIN,cay=0,t=0,**kw):
    c.save();c.translate(x,y);c.rotate(r)
    person(c,0,92*s,s,Lk,t=t,sh=0,**kw)
    if cay:
        T=kw.get('aR',(34,52));hx,hy=s*(27+3*kw.get('d',.25)+T[0]),s*(-74+T[1]);c.translate(hx+2*s,hy-1*s);c.rotate(-r*.85);tea(c,6*s,2*s,s*.62,t)
    c.restore()
def saat(c,x,y,R,k,t):
    c.save();c.translate(x,y);rr(c,-R*.13,-R*1.36,R*.26,R*.3,6);c.set_source_rgb(.80,.52,.24);c.fill_preserve();ink(c,4)
    ell(c,0,0,R*1.1,R*1.1);c.set_source_rgb(.78,.50,.22);c.fill_preserve();ink(c,5);ell(c,0,0,R*.94,R*.94);c.set_source_rgb(.98,.94,.84);c.fill_preserve();ink(c,3)
    if k>0:c.move_to(0,0);c.arc(0,0,R*.9,-PI/2,-PI/2+2*PI*min(1,k));c.close_path();c.set_source_rgba(1,.42,.16,.75);c.fill()
    for j in range(12):a=j*PI/6;c.move_to(R*.78*math.cos(a),R*.78*math.sin(a));c.line_to(R*.88*math.cos(a),R*.88*math.sin(a))
    ink(c,4);a=-PI/2+2*PI*k;c.move_to(0,0);c.line_to(R*.74*math.cos(a),R*.74*math.sin(a));c.set_source_rgb(.8,.1,.08);c.set_line_width(7);c.set_line_cap(1);c.stroke();ell(c,0,0,7,7);c.set_source_rgb(*INK);c.fill();c.restore()
def araba(c,x,y,s,r,t,col=(.86,.24,.18)):
    c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)
    c.move_to(-120,20);c.curve_to(-128,-12,-112,-22,-78,-26);c.curve_to(-58,-66,-40,-72,0,-72);c.curve_to(42,-72,58,-56,76,-26);c.curve_to(116,-22,126,-8,122,22);c.close_path()
    g=cr.LinearGradient(0,-72,0,24);g.add_color_stop_rgb(0,*mix(col,(1,.85,.6),.45));g.add_color_stop_rgb(.5,*col);g.add_color_stop_rgb(1,*mix(col,(.1,.03,.06),.55));c.set_source(g);c.fill_preserve();ink(c,4.5)
    for a in((-62,-28,-48,-58,-8,-60,-8,-28),(4,-28,4,-60,42,-56,60,-28)):
        c.move_to(a[0],a[1]);[c.line_to(a[k],a[k+1]) for k in(2,4,6)];c.close_path();c.set_source_rgb(.30,.32,.42);c.fill_preserve();ink(c,3)
    ell(c,112,-4,8,9);c.set_source_rgb(1,.95,.65);c.fill_preserve();ink(c,2.5)
    for k in(-66,66):
        ell(c,k,24,25,25);c.set_source_rgb(.10,.08,.09);c.fill_preserve();ink(c,3);ell(c,k,24,12,12);c.set_source_rgb(.7,.66,.62);c.fill_preserve();ink(c,2.5)
        a=t*25;c.move_to(k-11*math.cos(a),24-11*math.sin(a));c.line_to(k+11*math.cos(a),24+11*math.sin(a));ink(c,2.5)
    c.restore()
def terlik(c,x,y,s,r,col=(.25,.50,.62)):
    c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);c.move_to(-34,6);c.curve_to(-40,-10,-10,-6,12,-10);c.curve_to(42,-14,44,8,30,10);c.line_to(-28,12);c.close_path();c.set_source_rgb(.86,.70,.48);c.fill_preserve();ink(c,3)
    c.move_to(-2,-7);c.curve_to(4,-32,34,-26,38,0);c.line_to(4,6);c.close_path();c.set_source_rgb(*col);c.fill_preserve();ink(c,3);c.restore()
def bez(c,x,y,s,r,t,k):
    col=[(.86,.30,.26),(.96,.74,.30),(.52,.65,.42),(.60,.34,.55),(.95,.92,.85)][k%5];c.save();c.translate(x,y);c.rotate(r+.2*math.sin(t*7+k));c.scale(s,s);w=5*math.sin(t*15+k)
    if k%2:c.move_to(-26,-26);c.curve_to(-8,-26+w,8,-26-w,28,-24);c.curve_to(26+w,-4,30-w,10,26,30);c.curve_to(8,30-w,-8,30+w,-26,28);c.close_path()
    else:c.move_to(-16,-26);c.line_to(16,-26);c.line_to(32,-10+w);c.line_to(22,0+w);c.line_to(15,-6);c.line_to(17+w,30);c.line_to(-17+w,30);c.line_to(-15,-6);c.line_to(-24,2-w);c.line_to(-32,-8-w);c.close_path()
    c.set_source_rgb(*col);c.fill_preserve();ink(c,3);c.restore()
def gok(t,sp=2.5,cy=60,hor=.93):return sea(t,sun=.17,hor=hor,cy=cy,foc=.9,sx=-.10,wt=t*sp,boats=(),sky=False)
CIZ=lambda c,t,w=1.,n=150:streaks(c,t,w,n,-1,1.9)
def s0(t,q):
    img=sea(t+8,A=36,XF=330,wt=4+t*1.2,sun=SUN,foc=1.5,hor=.60,cy=9,ride=52+14*t,boats=((-58,104,1.15,1,0),(-96,104,1,0,2)));img=comp(img,QUAY())
    def d(c):
        CIZ(c,t,1);terlik(c,790+12*math.sin(t*5),440,1.0,t*5);bez(c,480+10*t,215+8*math.sin(t*6),1.1,-.5,t,1)
        uc(c,585+7*math.sin(t*4),412+9*math.sin(t*6),1.62,.55+.05*math.sin(t*5),t=t,d=.35,eye=1.5,mouth='open',mo=1,wind=-1,brow=2,bt=-1,aL=(-46,-26+7*math.sin(t*17)),aR=(46,-30+7*math.sin(t*15)),hL='open',hR='open',blink=False)
        a=1+.12*math.exp(-t*5);c.save();c.translate(640,82);c.scale(a,a);c.rotate(-.04);txt(c,'1 SANİYE',0,20,84,(1,.78,.16),font='Anton',st=11);c.restore()
    return on(img,d),P(z=1.05,jx=4*math.sin(t*37),jy=4*math.cos(t*43))
def s1(t,q):
    img=comp(sea(t,sun=.14,sx=.05,foc=1.2),QUAY());k=ss(0,.9,t)
    def d(c):
        person(c,610,905,2.6,TAHSIN,t=t,d=.3,eye=1.15,mouth='open',mo=.35+.4*abs(math.sin(t*11)),brow=1,bt=-.5,aR=(40,-42),hR='point',ang=-1.5)
        a=pop(t+.12);c.save();c.translate(716,150);c.scale(a,a);saat(c,0,0,74,k,t);c.restore()
    return on(img,d),P(z=1.03+.04*t/q.D)
def s2(t,q):
    img=street(t,sun=.14);b=q.a(2,.36);k=pop(t-b)
    def d(c):
        laundry(c,t,.08,y0=70,n=5,x0=430,x1=850);person(c,605,700,1.85,TAHSIN,t=t,d=.35,aR=(40,6),mouth='smile',brow=.5,px=.5*(t>b));tea(c,734,415,1.15,t)
        if k>0:
            c.save();c.translate(640,150);c.scale(k,k);rr(c,-168,-62,336,122,20);c.set_source_rgba(.06,.035,.06,.90);c.fill();txt(c,'350 m/sn',0,28,74,(1,.78,.16),font='Anton',st=0);c.restore()
        g=pop(t-q.a(2,.80))
        if g>0:
            for j in range(3):
                x=520+((t*190+j*120)%360)-60;al=math.sin(PI*min(1,max(0,(x-460)/360)));c.save();c.translate(x,640);c.move_to(-34,-12);c.line_to(6,-12);c.line_to(6,-28);c.line_to(42,0);c.line_to(6,28);c.line_to(6,12);c.line_to(-34,12);c.close_path();c.set_source_rgba(1,.55,.18,al);c.fill();c.restore()
            txt(c,'DOĞU',640,695,34,(1,.85,.6),st=6)
    return on(img,d),P(z=1.02+.05*t/q.D)
def s3(t,q):
    b=q.a(3,.12);f=q.a(3,.50);img=street(t,sun=.14);u=max(0,t-f)
    if b<t<b+.35:pass
    def d(c):
        laundry(c,t,.1 if t<f else -1.2,y0=70,n=5,x0=430,x1=850)
        if t>f:CIZ(c,t,min(1,u*5))
        x=580+10*u+20*u*u;y=530-300*u+40*u*u;pr=ss(f-.28,f,t)
        if u<=0:
            person(c,590,700,1.85,TAHSIN,t=t,d=.4,lean=.05+.35*pr,eye=1+.5*pr,mouth='o' if t>b else 'smile',mo=.6,brow=2*(t>b),aR=(40,6),wind=-pr);tea(c,722+52*pr,415+26*pr,1.15,t,.6*pr)
        else:uc(c,x,y,1.85-.35*min(1,u),.25+.55*min(1,u*1.3)+.08*math.sin(t*9),cay=1,t=t,d=.4,eye=1.5,mouth='open',mo=1,wind=-1,brow=2,bt=-1,aL=(-46,-26),aR=(46,-6),hL='open',blink=False)
        a=pop(t-b)*(1-ss(f,f+.2,t))
        if a>.02:
            c.save();c.translate(640,170);c.scale(a,a);c.rotate(-.05);txt(c,'DUR!',0,34,120,(1,.30,.20),font='Anton',st=14);c.restore()
    e=math.exp(-max(0,t-b)*7)*(t>b)
    return on(img,d),P(z=1.05,jx=16*e*math.sin(t*60),jy=10*e*math.cos(t*53))
def saha(c,x0,y0,w,h,n,yan):
    sk=.35*h;c.save();c.move_to(x0+sk,y0);c.line_to(x0+w+sk,y0);c.line_to(x0+w-sk*.6,y0+h);c.line_to(x0-sk*.6,y0+h);c.close_path();c.set_source_rgb(*(mix((.22,.46,.18),(.5,.85,.25),.55*yan)));c.fill_preserve();c.save();c.clip()
    for k in range(0,8,2):
        a=k/8;b=(k+1)/8;c.move_to(x0+sk+w*a,y0);c.line_to(x0+sk+w*b,y0);c.line_to(x0-sk*.6+w*b,y0+h);c.line_to(x0-sk*.6+w*a,y0+h);c.close_path();c.set_source_rgba(1,1,.6,.12);c.fill()
    c.restore();c.set_source_rgb(.98,.95,.85);c.set_line_width(5);c.stroke();c.move_to(x0+w/2+sk,y0);c.line_to(x0+w/2-sk*.6,y0+h);c.stroke();ell(c,x0+w/2+sk*.2,y0+h/2,34,22);c.stroke()
    c.restore();txt(c,str(n),x0+w/2+sk*.2,y0+h/2+30,86,(1,.82,.2) if yan>.3 else (1,1,1),font='Anton',st=9)
def s4(t,q):
    img=gok(t,3);b=q.a(5,0);k2=ss(b-.25,b+.1,t);v=350*ss(q.a(4,.15),q.a(4,.72),t)
    def d(c):
        r=rs(6);X=0
        off=(t*820)%2200
        for j in range(2):   # arka catilar
            for i in range(18):
                w=100+r.random()*50;h=60+r.random()*110;x=i*122+j*2200-off;q_=i%4
                if -200<x<W+50:
                    y=720-h*(1-k2);col=[(.50,.30,.25),(.62,.42,.30),(.40,.30,.32),(.56,.36,.27)][q_]
                    if k2<.98:
                        c.rectangle(x,y-60*(1-k2),w,300);c.set_source_rgb(*mix(col,(.12,.06,.1),.35));c.fill_preserve();ink(c,3);c.move_to(x-8,y-60*(1-k2));c.line_to(x+w/2,y-60*(1-k2)-34);c.line_to(x+w+8,y-60*(1-k2));c.close_path();c.set_source_rgb(.62,.24,.16);c.fill_preserve();ink(c,3)
                        for m in range(3):c.rectangle(x+16+m*30,y-34*(1-k2),16,22);c.set_source_rgb(1,.76,.4);c.fill()
        if k2>0:
            c.rectangle(0,470+260*(1-k2),W,400);c.set_source_rgb(.20,.24,.14);c.fill()
            sh=(t-b);
            for n in range(3):
                x=470+n*0;ya=pop(sh-.12-n*.32)
                y=(478+n*0)+300*(1-k2)
            c.save();c.translate(0,250*(1-k2))
            for n in range(3):saha(c,470+118*0,410+n*0+[62,150,238][n]*1.0-30,310,80,n+1,ss(.15+n*.3,.3+n*.3,sh))
            c.restore()
        CIZ(c,t,1);uc(c,590+6*math.sin(t*4),312-26*k2+9*math.sin(t*5),1.5-.2*k2,.95+.06*math.sin(t*4),cay=1,t=t,d=.5,eye=1.35,mouth='open',mo=.9,wind=-1,brow=1.6,bt=-.7,aL=(-48,-14+8*math.sin(t*14)),aR=(46,-8),hL='open',blink=False)
        txt(c,f'{int(v)} m',640,104,92,(1,.78,.16),font='Anton',st=12)
    return on(img,d),P(z=1.03,jx=2*math.sin(t*31),jy=2*math.cos(t*35))
def s5(t,q):
    img=gok(t+3,3,cy=40,hor=.80);W_=lambda i,k:t-q.a(i,k)
    def gel(u,x):return x-620*(1-ss(0,.45,u))
    def d(c):
        CIZ(c,t,.9);
        for k,(x,y,s,fr) in enumerate(((500,560,1.2,.50),(800,500,1.15,.55),(470,250,1.0,.60),(792,215,1.1,.65),(655,600,1.0,.70))):
            u=W_(7,fr)
            if u>0:bez(c,gel(u,x)+9*math.sin(t*3+k),y+10*math.sin(t*4+k*2),s,-.4+.3*k,t,k)
        u=W_(7,0)
        if u>-.1:araba(c,gel(u+.1,640)+8*math.sin(t*2.4),496+10*math.sin(t*3.1),1.12,-.14+.08*math.sin(t*2),t)
        u=W_(7,.17)
        if u>0:terlik(c,gel(u,500),385+8*math.sin(t*5),1.15,.5+t*2.4);terlik(c,gel(u-.12,770),372+8*math.cos(t*4),1.15,-.6-t*2.1)
        uc(c,596+8*math.sin(t*3.2),262+9*math.sin(t*4.4),1.5,.72+.08*math.sin(t*3),cay=1,t=t,d=.3 if t<q.a(7,0) else -.1,px=-.3,py=.8*(t>q.a(7,0)),eye=1.3,mouth='o' if t>q.a(7,0) else 'flat',mo=.7,wind=-1,brow=1.5,aL=(-48,-10+6*math.sin(t*12)),aR=(46,-8),hL='open')
    return on(img,d),P(z=1.03)
def s6(t,q):
    A=20+20*ss(0,q.D*.6,t);img=sea(t+5,A=A,XF=-20+400*ss(-.4,q.D*.6,t),wt=2+t*1.1,sun=SUN,foc=1.35,hor=.56,cy=8,ride=34+20*t,boats=((-58,104,1.2,1,0),));img=comp(img,QUAY())
    x=500+230*t/q.D
    def d(c):
        CIZ(c,t,.5);person(c,x,690,1.75,RIZA,t=t,d=.85,walk=t*17,lean=.2,wind=-.4,mouth='open',mo=1,eye=1.45,brow=2,bt=-1,aL=(-32*math.sin(t*17),30),aR=(32*math.sin(t*17),26),hop=6*abs(math.sin(t*17)),blink=False)
        for a,b,e,f_ in SP[:40]:
            l=(t*1.6+a)%1;c.arc(x-60-150*b*l,680-120*l*e+90*l*l,3+4*f_*(1-l),0,7);c.set_source_rgba(.85,.95,1,.7*(1-l));c.fill()
    return on(img,d),P(z=1.04,jx=4*math.sin(t*33),jy=4*math.cos(t*39))
def s7(t,q):
    img=gok(t+6,1.2,cy=50,hor=.88);z=1+.35*ss(q.a(9,.55),q.D,t)
    def d(c):
        c.translate(690,300);c.scale(z,z);c.translate(-690,-300);CIZ(c,t*.5,.8);bez(c,480+20*t,150,1.2,t*.6,t*.5,0);terlik(c,505+14*t,470,1.3,t*1.2)
        k=t>q.a(9,.5);uc(c,570,345+5*math.sin(t*2),1.8,.42+.03*math.sin(t*2),cay=1,t=t,d=.75 if k else .1,px=.9*k,py=.1,eye=1.3,mouth='flat' if k else 'grit',wind=-1,brow=1.4,aL=(-46,-20),aR=(44,-6),hL='open',blink=False)
    return on(img,d),P(z=1.02)
def s8(t,q):
    img=gok(t+8,.5,cy=50,hor=.88)
    def d(c):
        a=.35+.1*math.sin(t*3);g=cr.RadialGradient(640,330,20,640,330,260);g.add_color_stop_rgba(0,1,.85,.45,.75);g.add_color_stop_rgba(1,1,.7,.3,0);c.set_source(g);c.paint()
        for k in range(12):
            an=k*PI/6+t*.25;c.move_to(640+150*math.cos(an),320+150*math.sin(an));c.line_to(640+430*math.cos(an-.07),320+430*math.sin(an-.07));c.line_to(640+430*math.cos(an+.07),320+430*math.sin(an+.07));c.close_path();c.set_source_rgba(1,.88,.55,.20);c.fill()
        p=.8+.2*pop(t+.05);tea(c,640,440+4*math.sin(t*2),5.0*p,t)
        # huzurlu yuz
        c.set_line_cap(1)
        for x in(612,660):c.new_sub_path();c.arc(x,350,11,.15*PI,.85*PI);ink(c,5)
        c.new_sub_path();c.arc(636,372,13,.15*PI,.85*PI);ink(c,5)
    return on(img,d),P(z=1.0+.05*t/q.D)
def s9(t,q):
    img=gok(t+10,2.4,cy=60,hor=.93);e=q.a(12,0)
    def d(c):
        CIZ(c,t,.9);h=t>e
        uc(c,590,490+8*math.sin(t*3),1.55,.30+.03*math.sin(t*2.6),cay=1,t=t,d=.6,px=.7,py=0,eye=1.1,mouth='laugh' if h else 'smile',wind=-1,brow=.8,aL=(-24,30) if not h else (-44,-34),hL='' if not h else 'open',aR=(46,-8))
        for s,y,i,fr in(('ÇAY',52,11,.10),('BARDAK',108,11,.30),('TAHSİN',164,11,.50)):
            a=pop(t-q.a(i,fr))
            if a>0:
                c.save();c.translate(640,y);c.scale(a,a);rr(c,-176,-27,352,54,14);c.set_source_rgba(.06,.035,.06,.88);c.fill();txt(c,s,-88,12,31,(1,1,1),st=0);txt(c,'350 m/sn',88,13,33,(1,.78,.16),font='Anton',st=0);c.restore()
    return on(img,d),P(z=1.02)
def s10(t,q):
    b=q.a(13,.62);img=street(t,sun=.14);u=t-b;son=SN[-1][1]-q.t0
    def yigin(c,sq):
        for k,(x,y,r) in enumerate(((560,668,.3),(620,684,-.2),(690,676,.5),(735,690,-.4),(520,694,.1),(655,650,.9))):bez(c,x,y+10*sq,1.35,r,0,k)
    def d(c):
        laundry(c,t,.05,y0=70,n=5,x0=430,x1=850,gone=3)
        if u<0:
            yigin(c,0);v=ss(-.42,0,u)
            if u>-.42:uc(c,560+70*v,-120+760*v*v,1.8,1.4+1.2*v,cay=1,t=t,d=.3,eye=1.5,mouth='open',mo=1,wind=-1,brow=2,bt=-1,aL=(-46,-30),aR=(46,-20),hL='open',blink=False)
            else:person(c,770,690,1.45,NERMIN,t=t,d=-.6,py=-.7,mouth='flat',brow=1)
        if u>=0 or u>-.42:person(c,770,690,1.45,NERMIN,t=t,d=-.8,px=-.7,py=.2,eye=1.4,mouth='o' if u<.9 else 'laugh',mo=.6,brow=2 if u<.9 else .5,aL=(-40,-34) if u<.9 else (-20,20),hL='open' if u<.9 else '')
        if u>=0:
            person(c,598,770-16*pop(u-.1),1.85,TAHSIN,t=t,d=.1,eye=1 if u>.5 else .1,mouth='flat' if u>.5 else 'grit',px=0,py=-.6*(u>.5),brow=-.6,bt=.7,blink=u>1);yigin(c,math.exp(-u*6)*math.sin(u*30))
            c.save();c.translate(604,236-16*pop(u-.1));c.rotate(PI+.18);tea(c,0,0,1.35,9);c.restore()
            for k,(x,L_) in enumerate(((549,85),(585,30),(655,105))):
                l=min(1,max(0,(u-.25-k*.12)*1.5));c.move_to(x,288);c.curve_to(x+3,300,x-3,310,x,288+L_*l+1);c.set_source_rgb(.74,.46,.14);c.set_line_width(9);c.set_line_cap(1);c.stroke()
            for a,e,f_,g in SP[:60]:
                l=u*(1.3+f_)+a*.1
                if l<1:an=-PI*(.05+.9*e);R=l*(120+190*g);c.arc(610+R*math.cos(an),640+R*math.sin(an)+130*l*l,4*(1-l)+1,0,7);c.set_source_rgba(.78,.50,.16,1-l) if g>.5 else c.set_source_rgba(.9,.75,.6,1-l);c.fill()
        a=pop(t-son-.25)
        if a>0:c.save();c.translate(640,120);c.scale(a,a);rr(c,-172,-36,344,68,18);c.set_source_rgba(.75,.10,.07,.95);c.fill();txt(c,'UZUN VİDEO KANALDA',0,9,28,(1,1,1),st=0);c.restore()
    e=math.exp(-max(0,u)*6)*(u>0)
    return on(img,d),P(z=1.04,jx=14*e*math.sin(t*60),jy=20*e*math.cos(t*55))
TL=[];_G=[(0,s0),(1,s1),(2,s2),(3,s3),(4,s4),(6,s5),(8,s6),(9,s7),(10,s8),(11,s9),(13,s10)]
_cut=lambda i:0 if i==0 else (SN[i-1][1]+SN[i][0])/2
for k,(i,fn) in enumerate(_G):TL.append((_cut(i),_cut(_G[k+1][0]) if k+1<len(_G) else TOT,fn))
SUBN=[('üç yüz elli','350'),('bir saniye','1 saniye'),('Bir saniye','1 saniye'),('üç futbol','3 futbol')]
def capfix(s):
    for a,b in SUBN:s=s.replace(a,b)
    return s
CAP=[]
for a,b,s in SN:
    s=capfix(s);ws=s.split();ch=[[]]
    for w in ws:
        if len(' '.join(ch[-1]+[w]))>30 or (ch[-1] and ch[-1][-1][-1] in ',.' and len(' '.join(ch[-1]))>13):ch.append([])
        ch[-1].append(w)
    if len(ch)>1 and len(' '.join(ch[-1]))<8:l_=ch.pop();ch[-1]+=l_
    ln=[len(' '.join(x))+2 for x in ch];T0=a
    for x,l in zip(ch,ln):d=(b-a)*l/sum(ln);CAP.append((T0,T0+d,' '.join(x)));T0+=d
CAP[0]=(0,CAP[0][1],CAP[0][2])
KAD={}
if __name__=='__main__':
    for a,b,f_ in TL:print(f_.__name__,round(a,2),round(b,2))
    print(TOT)
