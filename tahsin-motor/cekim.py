from sahne import *
from sahne import _c
Z=json.load(open('zaman.json'));PAUSE={3:.3,8:.7,13:.7,21:.4,27:.3,28:1.5,32:.4,35:.3,40:1.2,46:.5,50:.5,57:.5,63:.6,71:.7,74:.4,79:2.2,84:1.8,89:.3}
SN=[];CUTS=[];off=.25
for part,dd in(('a',Z['d1']),('b',Z['d2'])):
    A_=Z[part];base=off
    for j,(a,b,s,_) in enumerate(A_):
        i=len(SN);SN.append([a+base,b+base,s]);p=PAUSE.get(i,0);nx=A_[j+1][0] if j+1<len(A_) else dd+.25
        CUTS.append((part,a,nx,p));base+=p
    off=base+dd+.25-0
TOT=SN[-1][1]+4.2
class Q: # cekim ici zaman
    def __init__(s,t0,t1):s.t0,s.D=t0,t1-t0
    def a(s,i,k=0):x=SN[i];return x[0]+(x[1]-x[0])*k-s.t0
P=lambda **k:k
def on(img,draw):s,c=surf();draw(c);return over(img,s)
def pop(t,d=.22):
    if t<=0:return 0
    x=min(1,t/d);return 1+2.7*(x-1)**3+1.7*(x-1)**2
SUN=.12
def q_people(t,ppl,w=0,sun=SUN,**k):
    img=comp(sea(t,sun=sun,**k),QUAY());s,c=surf()
    for a in ppl:x,y,sz,Lk,kw=a;person(c,x,y,sz,Lk,t=t,wind=w,**kw)
    img=over(img,s)
    if w:img=on(img,lambda c:streaks(c,t,w))
    return img
# --- cekimler
def c0(t,q):
    ts=q.a(0,1)-.35;w=ss(ts+.4,ts+2.2,t);sun=.155-.036*min(t,ts)/ts;fz=t>ts
    kw=dict(d=.35,eye=1.25 if fz else 1,mouth='o' if fz else 'smile',mo=.5,aR=(30,8),aL=(-34,52),hR='',lean=-.12*w,brow=1.6*fz,px=.7*fz)
    img=q_people(t if not fz else ts+(t-ts),[(400,845,2.25,TAHSIN,kw)],w=w*.9,sun=sun,sx=.36,wt=max(0,t-ts)*.6)
    img=on(img,lambda c:tea(c,540+26*w,500+4*w,1.35,t,.8*fz))
    j=9*math.exp(-max(0,t-ts)*5)*fz;return img*(1+.35*math.exp(-((t-ts)/.08)**2)),P(z=1.03+.03*t/q.D,jx=j*math.sin(t*51),jy=j*math.cos(t*47))
def c2(t,q):
    A=6+32*ss(0,q.D*.8,t);img=sea(t+3,A=A,XF=-60+420*ss(-.5,q.D*.55,t),wt=1.3+t*.8,sun=SUN,boats=((-58,104,1.1,1,0),(-92,96,.9,0,1.7),(-24,112,1,0,3.1)),ride=2+17*t)
    img=comp(img,QUAY());img=on(img,lambda c:(person(c,330,668,1.12,TAHSIN,t=t,wind=1,lean=-.2,d=.7,eye=1.4,px=.8,py=-.5,mouth='open',mo=1,brow=2,bt=-1,aL=(-44,6),aR=(36,-34),hL='open',hR='open'),streaks(c,t,1)));return img,P(z=1.05,jx=3*math.sin(t*37),jy=3*math.cos(t*43))
def c2b(t,q):
    img=sea(t+6,A=37,XF=330,wt=4+t*.8,sun=SUN,foc=1.5,hor=.55,cy=9,ride=20+16*t,boats=((-58,104,1.1,1,0),(-80,104,1,0,2)));img=comp(img,QUAY())
    return on(img,lambda c:(person(c,400,930,3.1,TAHSIN,t=t,d=.3,eye=1.45,mouth='open',mo=1,wind=1,lean=-.1,brow=2,bt=-1,px=.3*math.sin(t*5),aL=(-46,-22+5*math.sin(t*9)),aR=(46,-34),hL='open',hR='open'),streaks(c,t,1))),P(z=1.04,jx=4*math.sin(t*37),jy=4*math.cos(t*41))
def shopT(t,kw,cam,on_=.6,dial=1,press=0,lev=1,arm=None,extra=None,x=600,s=1.95,L_=TAHSIN,sun=SUN,teash=0,front=True):
    def d(c):
        if extra and extra[0]:extra[0](c)
        person(c,x,690,s,L_,t=t,**kw);bench(c);c.save();c.translate(BX,BY);machine(c,t,on=on_,dial=dial,press=press,lev=lev);c.restore()
        if arm:person(c,x,690,s,L_,t=t,**dict(kw,only=arm))
        tea(c,1150,557,1.15,t,teash)
        if extra and len(extra)>1:extra[1](c)
    return shop(t,d,cam,sun)
def c3(t,q):
    k=ss(q.a(3,.72),q.a(3,.8),t)
    return shopT(t,dict(d=.1 if k else .8,eye=1.1,px=0 if k else .6,mouth='grit' if k else 'flat',sweat=k,brow=1.5*k,bt=-1*k,aR=(26,-46) if k else (40,30),hR='open' if k else ''),(640-60*k,360-70*k,1.02+.75*k)),P(z=1.01)
def c4(t,q):return shopT(t,dict(d=.8,px=.6,py=.6,mouth='grit',sweat=1,aR=(48+1.2*math.sin(t*12),19),hR='point',bR=2,ang=1.2),(890,440,1.75+.4*t/q.D),x=745,arm=1),P(z=1.01)
def c5(t,q,near=0):
    h=8*math.sin(t*13);b=q.a(6,0);k=ss(b,b+.5,t) if b<q.D else 0
    return shopT(t,dict(d=.75,eye=1.2,px=.7,py=.7,mouth='grit',sweat=1,brow=1,bt=-1,aR=(48-14*k,19-11*k+h*.2),hR='point',bR=2,ang=1.2-.5*k),(790,410,1.45+.12*t/q.D),x=745,arm=1),P(z=1.01)
def rew(t,q):
    b=q.a(8,0);k=ss(b-.1,q.D,t)
    img=q_people(40-t*1.0-k*30,[(420,900,2.6,TAHSIN,dict(d=0,eye=1.1,mouth='flat' if t<b else 'smile',brow=1,aR=(20,-44) if t>b else (34,52),hR='point'))],sun=.12+.10*k,sx=.36,wt=-14*k*k)
    def d(c):
        if t>b:a=pop(t-b);c.save();c.translate(835,230);c.scale(a,a);rr(c,-235,-62,470,118,18);c.set_source_rgba(.06,.035,.06,.9);c.fill();txt(c,'24 SAAT ÖNCE',0,22,58,(1,.72,.3),st=0);c.restore()
    img=on(img,d)
    if t>b:
        for y in range(3):yy=int(((t*900+y*260)%H)*G);h_=int(6*G);img[yy:yy+h_]=np.clip(img[yy:yy+h_]*1.35,0,1)
    return img,P(z=1.03)
def c9(t,q):
    sg=ss(q.a(10,.75),q.a(10,1),t)*(1-ss(q.a(11,.2),q.a(11,.4),t));sun=.175-.04*t/q.D;tk=q.a(11,0)<t<q.a(11,.7)
    img=q_people(t,[(360,700,1.55,TAHSIN,dict(d=.85,px=.8,py=-.2,mouth='open' if tk else 'smile',mo=.35+.3*math.sin(t*17),aR=(30,12),tilt=-.05*sg,brow=.8,bt=-.7,hop=2*sg))],sun=sun,sx=.36)
    return on(img,lambda c:tea(c,456,474,.95,t)),P(z=1.0+.07*t/q.D,ox=18*t/q.D)
def c12(t,q):
    fl=math.exp(-((t-q.a(12,.8))/.06)**2)
    img=q_people(t,[(760,700,1.5,NERMIN,dict(d=.8,px=.7,mouth='smile',aR=(46,-6),aL=(20,8)))],sun=.135,sx=.05,boats=((20,120,1,1,0),))
    def d(c):
        c.save();c.translate(876,432);c.rotate(-.1);rr(c,-14,-26,28,50,5);c.set_source_rgb(.1,.09,.12);c.fill_preserve();ink(c);rr(c,-11,-21,22,39,2);c.set_source_rgb(1,.62,.3);c.fill();c.restore();person(c,360,700,1.5,TAHSIN,t=t,d=.9,mouth='flat',px=.7,brow=-1,bt=.6)
    return on(img,d)*(1+1.6*fl),P(z=1.03)
def c13(t,q):
    m=q.a(13,.42)
    if t<m:
        x=-80+t*560;img=street(t,sun=.14)
        return on(img,lambda c:(laundry(c,t,.1),person(c,x+200,690,1.75,TAHSIN,t=t,d=.9,walk=t*15,lean=.16,wind=-.7,mouth='laugh',eye=1.2,aL=(-30*math.sin(t*15),34),aR=(34*math.sin(t*15),30),hop=5*abs(math.sin(t*15))))),P(z=1.03)
    u=t-m
    def sp(c):
        for a,b,d,e in SP[:46]:
            l=(u*(1.5+d)+a)%1;an=-PI*(.1+.8*b);r=l*(110+130*e);c.arc(840+r*math.cos(an),440+r*math.sin(an)+90*l*l,2.8*(1-l),0,7);c.set_source_rgba(1,.8,.35,1-l);c.fill()
    h=math.sin(u*22)
    return shopT(t,dict(d=.8,px=.6,py=.4,mouth='laugh',aR=(74,-30+34*max(0,h)),brow=1,bt=-.5,hop=2*abs(h)),(780,430,1.35+.1*u),lev=0,on_=.3+.6*abs(math.sin(u*9)),extra=(None,sp),x=670),P(z=1.02,jy=2*h)
def c14(t,q):
    b=q.a(16,0);k=t>b
    img=street(t,sun=.14)
    def d(c):
        laundry(c,t,.12);person(c,640,705,1.95,TAHSIN,t=t,d=0,mouth='o' if k else 'smile',eye=1.3 if k else 1,brow=2*k,aL=(-24,44),aR=(24,44) if not k else (40,-20),hR='open')
        if k:a=pop(t-b);c.save();c.translate(930,250);c.scale(a,a);c.rotate(.06);ell(c,0,0,82,82);c.set_source_rgb(.88,.15,.10);c.fill_preserve();ink(c,6);c.set_line_cap(1);c.move_to(-32,-32);c.line_to(32,32);c.move_to(32,-32);c.line_to(-32,32);c.set_source_rgb(1,1,1);c.set_line_width(17);c.stroke();c.restore()
    return on(img,d),P(z=1.02+.05*t/q.D)
def rimman(c,cx,cy,R,a,s,Lk,t,**kw):c.save();c.translate(cx+R*math.sin(a),cy-R*math.cos(a));c.rotate(a);person(c,0,3,s,Lk,t=t,sh=0,**kw);c.restore()
def c17(t,q):
    img=globe(t,40-t*46,R=215,cy=440,cl=8,tilt=.2);return on(img,lambda c:(rimman(c,640,440,215,-.35+t*.22,.5,TAHSIN,t,d=.3,mouth='laugh',aL=(-44,-10+8*math.sin(t*8)),aR=(44,-10-8*math.sin(t*8)),wind=-.3),arrow(c,640,440,268,-.95+.0*t,.9,t))),P(z=1.02)
def arrow(c,cx,cy,R,a0,a1,t,col=(1,.72,.25)):
    c.save();c.translate(cx,cy);c.new_sub_path();c.arc(0,0,R+92,-PI/2+a0,-PI/2+a1);c.set_line_cap(1);c.set_source_rgb(*INK);c.set_line_width(17);c.stroke_preserve();c.set_source_rgb(*col);c.set_line_width(9);c.stroke();a=a1-PI/2;c.translate((R+92)*math.cos(a),(R+92)*math.sin(a));c.rotate(a+PI/2);c.move_to(26,0);c.line_to(-8,-19);c.line_to(-8,19);c.close_path();c.set_source_rgb(*col);c.fill_preserve();ink(c,4);c.restore()
def fmt(v):return f'{int(v):,}'.replace(',','.')
def c18(t,q):
    b=q.a(19,0);k=ss(b-.3,b+.4,t);img=globe(t,60-t*40,R=250,cx=430,cy=360,cl=8,tilt=.05+.25*k)
    def d(c):
        lat=0 if k<.5 else math.radians(41);y=360-250*math.sin(lat+0)*(.96);w=250*math.cos(lat)
        c.save();c.translate(430,y+(14 if k>.5 else 0));c.scale(1,.13 if k<.5 else .22);c.new_sub_path();c.arc(0,0,w,0,PI);c.restore();c.set_source_rgb(*((1,.75,.2) if k<.5 else (1,.38,.2)));c.set_line_width(7);c.stroke()
        v=1670*ss(q.a(18,.1),q.a(18,.75),t) if k<.5 else 1670-410*ss(b-.1,b+1.2,t);txt(c,'EKVATOR' if k<.5 else 'İSTANBUL',960,212,40,(1,.72,.3));txt(c,fmt(v),960,390,150,font='Anton',st=8);txt(c,'km / saat',960,445,38,(.95,.88,.82))
    return on(img,d),P(z=1.02)
def c20(t,q):
    img=sea(t,sun=.16,hor=.93,cy=60,foc=.9,sx=-.35,wt=t*3.2,boats=(),sky=False)
    def d(c):
        x=900-200*ss(0,q.D,t);y=230+8*math.sin(t*3);c.save();c.translate(x,y);c.rotate(-.04)
        c.move_to(-190,0);c.curve_to(-180,-34,120,-40,185,-12);c.curve_to(215,4,190,22,150,24);c.line_to(-130,22);c.close_path();g=cr.LinearGradient(0,-36,0,26);g.add_color_stop_rgb(0,1,.88,.74);g.add_color_stop_rgb(1,.55,.40,.42);c.set_source(g);c.fill_preserve();ink(c,3.5)
        c.move_to(-186,-2);c.line_to(-222,-74);c.line_to(-180,-74);c.line_to(-128,-18);c.close_path();c.set_source_rgb(.85,.20,.14);c.fill_preserve();ink(c,3.5);c.move_to(20,8);c.line_to(-66,84);c.line_to(-26,84);c.line_to(82,10);c.close_path();c.set_source_rgb(.72,.56,.50);c.fill_preserve();ink(c,3.5)
        for k in range(11):rr(c,-105+k*22,-15,11,13,4);c.set_source_rgb(.18,.20,.30);c.fill()
        c.restore();txt(c,'yaklaşık 900 km/s',x-10,y-86,26,st=4)
        X=-160+920*ss(.0,q.D*.95,t);Y=560+6*math.sin(t*4);c.move_to(X-130,Y);c.line_to(X+130,Y);c.curve_to(X+105,Y+62,X+20,Y+74,X,Y+96);c.curve_to(X-24,Y+70,X-104,Y+56,X-130,Y);c.close_path();c.set_source_rgb(.40,.25,.16);c.fill_preserve();ink(c,3.5);rr(c,X-134,Y-10,268,20,8);c.set_source_rgb(.45,.58,.25);c.fill_preserve();ink(c,3)
        person(c,X,Y-6,1.25,TAHSIN,t=t,d=.8,mouth='laugh',wind=-.95,lean=.1,aR=(52,-22),hR='point',eye=1.2);txt(c,'1.260 km/s',X,Y+46,30,(1,.75,.3),st=5)
        streaks(c,t,1,120,-1,1.8)
    return on(img,d),P(z=1.02)
def c21(t,q):
    img=street(t,sun=.14)
    def d(c):
        laundry(c,t,.08);person(c,560,705,1.8,TAHSIN,t=t,d=.4,aR=(40,6),mouth='smile',brow=.6);tea(c,686,432,1.15,t)
        for i,(s,x,y,fr) in enumerate((('EV',215,330,.22),('ÇAY',815,430,.36),('HAVA',640,205,.52),('SEN',385,560,.68))):
            a=pop(t-q.a(21,fr))
            if a>0:
                c.save();c.translate(x,y);c.scale(a,a);rr(c,-78,-30,156,60,14);c.set_source_rgba(.06,.035,.06,.88);c.fill();txt(c,s,-14,13,32,(1,1,1),st=0);c.move_to(38,-12);c.line_to(62,0);c.line_to(38,12);c.close_path();c.set_source_rgb(1,.6,.2);c.fill();c.restore()
    return on(img,d),P(z=1.02+.03*t/q.D)
def bus(c,x,y,t,sq=0,ppl=(),spin=0):
    c.save();c.translate(x,y);c.transform(cr.Matrix(1,0,.10*sq,1,0,0));ell(c,0,70,360,16);c.set_source_rgba(0,0,0,.4);c.fill()
    rr(c,-340,-190,680,240,30);g=cr.LinearGradient(0,-190,0,50);g.add_color_stop_rgb(0,.95,.45,.22);g.add_color_stop_rgb(1,.58,.14,.12);c.set_source(g);c.fill_preserve();ink(c,4.5)
    rr(c,-318,-165,640,120,14);c.save();c.clip();c.set_source_rgb(.42,.30,.32);c.paint();c.restore()
    c.save();rr(c,-318,-165,640,120,14);c.clip()
    for a in ppl:a(c)
    c.restore();rr(c,-318,-165,640,120,14);c.set_source_rgba(1,.85,.6,.10);c.fill_preserve();ink(c,4)
    for k in(-190,-60,70,200):c.move_to(k,-165);c.line_to(k,-45);ink(c,7)
    c.rectangle(-340,-20,680,14);c.set_source_rgb(.98,.86,.66);c.fill_preserve();ink(c,2.5);ell(c,322,18,12,16);c.set_source_rgb(1,.95,.6);c.fill_preserve();ink(c,3)
    for k in(-210,205):
        ell(c,k,50,44,44);c.set_source_rgb(.10,.08,.09);c.fill_preserve();ink(c,3);ell(c,k,50,22,22);c.set_source_rgb(.65,.6,.58);c.fill_preserve();ink(c,2.5)
        for j in range(5):a=spin+j*2*PI/5;c.move_to(k,50);c.line_to(k+20*math.cos(a),50+20*math.sin(a))
        ink(c,2.5)
    c.restore()
def c22(t,q):
    b=q.a(23,.55);v=1-ss(b,b+.35,t);tr=min(t,b)+(.35-(.35-min(.35,max(0,t-b)))**2/.35)/2*(t>b);sc=tr*640
    img=cached('bussky',lambda:sea(3,sun=.15,sx=.3,hor=.56,cy=20,boats=((-30,170,1,1,0),))).copy();fly=max(0,t-b)
    def d(c):
        c.rectangle(0,540,W,180);g=cr.LinearGradient(0,540,0,H);g.add_color_stop_rgb(0,.42,.26,.20);g.add_color_stop_rgb(1,.14,.09,.10);c.set_source(g);c.fill()
        for k in range(9):x=((k*230-sc)%2070)-200;c.rectangle(x,640,120,10);c.set_source_rgba(1,.85,.6,.75);c.fill()
        for k in range(7):
            x=((k*330-sc*.8)%2310)-160;c.rectangle(x,372,8,170);c.set_source_rgb(.14,.08,.09);c.fill();ell(c,x+4,366,15,18);c.set_source_rgb(1,.80,.45);c.fill_preserve();ink(c,2.5)
        j=6*math.exp(-fly*4)*(t>b);sl=min(fly*620,150)*(t>b);sh=ss(b,b+.12,t)
        pp=[lambda c,i=i,Lk=Lk:person(c,-250+i*118+min(sl,(3-i)*22+40),26,.62,Lk,t=t+i,sh=0,d=.6,lean=.38*sh,mouth='open' if sh else 'smile',eye=1.4 if sh else 1,brow=2*sh,aL=(30,-30) if sh else (-20,40),aR=(50,-20) if sh else (20,40)) for i,Lk in enumerate((USUYEN,COCUK2,NERMIN,COCUK1))]+[lambda c:person(c,268,26,.62,RIZA,t=t,sh=0,d=.8,lean=.2*sh,mouth='o' if sh else 'smile',aR=(34,14),aL=(30,20))]
        bus(c,560,520,t,sq=1.2*sh*math.exp(-fly*2),ppl=pp,spin=sc/40)
        if fly>.05:
            u=min(fly/1.15,1);x=880+u*330;y=430-190*math.sin(PI*min(1,u*.9))+u*120;c.save();c.translate(x,y);c.rotate(1.25+fly*1.1);person(c,0,90,1.25,TAHSIN,t=t,sh=0,d=.4,eye=1.45,mouth='open',mo=1,wind=-.9,aL=(-40,-46),aR=(44,-50),hL='open',hR='open',brow=2);c.restore()
            for a,e,g_,h in SP[:20]:
                l=fly*1.3+a*.4
                if l<1:c.arc(760-200*l*a,585-60*l*e,10+30*l,0,7);c.set_source_rgba(.9,.75,.62,.32*(1-l));c.fill()
    j=10*math.exp(-fly*5)*(t>b);return on(img,d),P(z=1.03,jx=j*math.sin(t*60),jy=j*math.cos(t*55))
def c25(t,q):
    b=q.a(25,.3);k=ss(b,b+.4,t);r=40-(min(t,b)*70+(t>b)*22*(1-math.exp(-(t-b)*3.2)));img=globe(t,r,R=215,cy=350,cl=8-(t*70-abs(r-40))*.55*(t>b),tilt=.12)
    def d(c):
        for s in(-1,1):
            c.save();c.translate(640+s*(215+150-132*k),350);c.scale(s,1);c.move_to(0,-92);c.curve_to(-34,-40,-34,40,0,92);c.line_to(46,92);c.line_to(46,-92);c.close_path();c.set_source_rgb(.80,.20,.13);c.fill_preserve();ink(c,4);rr(c,44,-34,300,68,10);c.set_source_rgb(.55,.52,.52);c.fill_preserve();ink(c,4);rr(c,92,-48,46,96,8);c.set_source_rgb(.95,.62,.2);c.fill_preserve();ink(c,3.5);c.restore()
        if k>.9:
            for a,b_,d_,e in SP[:120]:
                l=(t*(1.8+d_)+a)%1;s=1 if b_>.5 else -1;x=640+s*(225+l*150*e);y=350+(b_*2%1-.5)*150-120*l*d_+160*l*l;c.arc(x,y,3.4*(1-l),0,7);c.set_source_rgba(1,.82,.35,1-l);c.fill()
        txt(c,'DÜNYA FRENİ',640,88,46,(1,.72,.3))
    return on(img,d),P(z=1.02,jx=3*k*math.sin(t*55))
def c26(t,q):
    b=q.a(27,.5);k=max(0,t-b);img=globe(t,50-min(t,b)*42,R=210,cy=380,cl=8-t*30,tilt=.15)
    LK=[TAHSIN,NERMIN,RIZA,COCUK1,COCUK2,USUYEN]
    def d(c):
        n=16
        for i in range(n):
            a=-PI+2*PI*i/n+min(t,b)*.35;x=640+214*math.sin(a);y=380-214*math.cos(a)
            if k:x+=k*620*math.cos(a);y+=k*620*math.sin(a)-0*k;
            c.save();c.translate(x,y);c.rotate(a+k*5*(1 if i%2 else -1));person(c,0,2,.44,LK[i%6],t=t+i,sh=0,d=.3,mouth='open' if k else ('laugh' if i%2 else 'smile'),eye=1.5 if k else 1,aL=(-42,-40) if k else (-30,40),aR=(42,-40) if k else (30,40),walk=None);c.restore()
        if not k and t>q.a(26,.35):txt(c,'8 MİLYAR YOLCU',640,70,44,(1,.72,.3))
    return on(img,d),P(z=1.02)
def c28(t,q):
    b=q.a(28,.45);k=ss(b,b+.22,t);j=12*math.exp(-max(0,t-b-.2)*3.5)*(t>b+.2)
    return shopT(t,dict(d=.8,px=.6,py=.5,mouth='grit' if k<.5 else 'open',mo=.8,eye=1.2,aR=(15-14*k,34+36*k),brow=1,bt=-.6,lean=.0),(710,420,1.4),x=560,lev=k,on_=.4+.5*k)*(1+.6*math.exp(-((t-b-.22)/.07)**2)),P(z=1.03,jx=j*math.sin(t*57),jy=j*math.cos(t*63))
def c29(t,q):
    b=q.a(29,.12);r=20-min(t,b)*70;c0_=t*70-max(0,0);return on(globe(t,r,R=235,cl=8-(t-min(t,b))*(-75),tilt=.12),lambda c:(txt(c,'TOPRAK: 0 km/s',300,110,34,(1,.5,.35)) if t>b else None,txt(c,'HAVA: 1.260 km/s',980,110,34,(.6,.88,1)) if t>q.a(29,.55) else None)),P(z=1.02,jx=8*math.exp(-max(0,t-b)*6)*(t>b)*math.sin(t*60))
def debris(c,t,n=16,sp=1.,al=1,ymin=60,ymax=560):
    for i in range(n):
        a,b,d,e=SP[200+i];x=((a+t*(.55+.6*d)*sp)%1.25-.12)*W;y=ymin+(ymax-ymin)*b+26*math.sin(t*4+i);c.save();c.translate(x,y);c.rotate(t*(4+6*e)*(1 if i%2 else -1));s=.7+d*.8;c.scale(s,s);k=i%6
        if k==0:ell(c,0,0,17,17);c.set_source_rgb(.82,.50,.18);c.fill_preserve();ink(c,3);ell(c,0,0,7,7);c.set_source_rgb(.35,.2,.15);c.fill_preserve();ink(c,2.5)
        elif k==1:
            c.move_to(-34,0);c.curve_to(-30,-38,30,-38,34,0);c.curve_to(20,-7,12,-7,0,0);c.curve_to(-12,-7,-20,-7,-34,0);c.close_path();c.set_source_rgb(.80,.18,.20);c.fill_preserve();ink(c,2.5);c.move_to(0,-2);c.line_to(0,34);ink(c,3.5)
        elif k==2:
            for p in((-16,-16,32,6),(-16,-40,6,60),(-14,-14,5,34),(11,-14,5,34)):c.rectangle(*p);c.set_source_rgb(.60,.35,.18);c.fill_preserve();ink(c,2.2)
        elif k==3:c.rectangle(-20,-14,40,28);c.set_source_rgb(.95,.90,.80);c.fill_preserve();ink(c,2);c.move_to(-14,-5);c.line_to(14,-5);c.move_to(-14,3);c.line_to(8,3);ink(c,2)
        elif k==4:ell(c,0,8,26,7);c.set_source_rgb(.25,.18,.2);c.fill_preserve();ink(c,2.4);c.move_to(-14,6);c.curve_to(-14,-22,14,-22,14,6);c.close_path();c.set_source_rgb(.30,.22,.25);c.fill_preserve();ink(c,2.4)
        else:c.move_to(-15,0);c.curve_to(-5,-14,8,-12,16,0);c.curve_to(6,8,-6,10,-15,0);c.set_source_rgb(.55,.60,.22);c.fill_preserve();ink(c,2)
        c.restore()
def c30(t,q):
    w=ss(0,.6,t);img=comp(sea(t+3,sun=SUN,wt=1+t*2.2,A=3,XF=300),QUAY());img=on(img,lambda c:(debris(c,t,18,1.3),streaks(c,t,1,300,1,1.6)))
    v=1235*ss(.2,1.6,t);return on(img,lambda c:(txt(c,fmt(v),640,330,170,font='Anton',st=9),txt(c,'km/saat RÜZGÂR',640,402,40,(1,.72,.3)))),P(z=1.05,jx=5*w*math.sin(t*41),jy=5*w*math.cos(t*47))
def c31(t,q):
    img=cached('g31',lambda:comp(sea(5,sun=SUN,wt=6),QUAY())*.38)
    def d(c):
        txt(c,'EN GÜÇLÜ RÜZGÂRLAR',640,110,44,(1,.72,.3));m=q.a(32,0);b1=408*ss(q.a(31,.55),q.a(31,.92),t);b2=1235*ss(m,m+.7,t)
        for y,v,l,col in((210,b1,'Ölçülen rekor (hortumlar hariç)',(.45,.75,.95)),(400,b2,"Dünya Freni'nde",(.97,.34,.16))):
            txt(c,l,130,y,30,(.95,.9,.86),al=0,st=4);rr(c,130,y+18,1020,74,14);c.set_source_rgba(1,1,1,.13);c.fill()
            if v>12:rr(c,130,y+18,max(30,1020*v/1300),74,14);c.set_source_rgb(*col);c.fill_preserve();ink(c,3);txt(c,fmt(v)+' km/s',min(1130,150+1020*v/1300) if v<900 else 1080,y+70,42,al=0 if v<900 else 1,st=5)
        if t>m+.5:a=pop(t-m-.5);c.save();c.translate(1130,335);c.rotate(.12);c.scale(a,a);txt(c,'3 KAT!',0,0,66,(1,.85,.3),font='Anton',st=8);c.restore()
    return on(img,d),P(z=1.02)
def dome_bg(c):
    r=rs(7)
    g=cr.LinearGradient(0,520,0,H);g.add_color_stop_rgb(0,.40,.24,.16);g.add_color_stop_rgb(1,.12,.07,.08);c.rectangle(0,560,W,170);c.set_source(g);c.fill()
    for lay in(0,1):
        x=250+lay*18
        while x<1010-lay*20:
            w=r.randint(62,96);h=(r.randint(170,260) if not lay else r.randint(90,170))*(1-.55*(abs(x+w/2-640)/420)**2);y=566+lay*34;col=mix(r.choice([(.80,.50,.34),(.66,.40,.32),(.88,.72,.50),(.50,.52,.50),(.76,.44,.30)]),(.12,.06,.1),.35-.22*lay)
            c.rectangle(x,y-h,w,h);g=cr.LinearGradient(x,0,x+w,0);g.add_color_stop_rgb(0,*mix(col,(0,0,0),.25));g.add_color_stop_rgb(1,*mix(col,(1,.75,.45),.35));c.set_source(g);c.fill_preserve();ink(c,2.4)
            c.move_to(x-5,y-h);c.line_to(x+w/2,y-h-24);c.line_to(x+w+5,y-h);c.close_path();c.set_source_rgb(*mix((.66,.24,.14),(.1,.05,.08),.25-.2*lay));c.fill_preserve();ink(c,2.4)
            for a in range(int(w//28)):
                for b in range(int(h//38)):c.rectangle(x+10+a*28,y-h+12+b*38,13,18);c.set_source_rgb(*((1,.82,.45) if r.random()<.6 else (.25,.2,.28)));c.fill_preserve();ink(c,1.4)
            x+=w+2
def c33(t,q):
    img=comp(sea(5,sun=SUN,wt=5+t*2,sx=.42,hor=.66,cy=10,foc=.95,boats=(),sky=False),cached('dome',lambda:layer(dome_bg,.35)));k=pop(t-q.a(33,.45),.5)
    def d(c):
        streaks(c,t,1,260,1,1.7);debris(c,t,16,1.3)
    im2=on(img,d)
    if k>0:
        m=cached('dm',lambda:np.zeros((PH,PW),np.float32)).copy();cv2.ellipse(m,(int(640*G),int(600*G)),(int(455*k*G),int(430*k*G)),0,180,360,1,-1,cv2.LINE_AA);m=cv2.GaussianBlur(m,(3,3),0)[...,None];im2=im2*(1-m)+(img*1.06+np.array([.05,.035,.01],np.float32))*m
        def dm(c):
            c.save();c.translate(640,600);c.scale(455*k,430*k);c.new_sub_path();c.arc(0,0,1,PI,0);c.restore();g=cr.RadialGradient(640,600,360*k,640,600,460*k);g.add_color_stop_rgba(0,.6,.9,1,0);g.add_color_stop_rgba(1,.65,.92,1,.38);c.set_source(g);c.fill_preserve();c.set_source_rgba(.85,.97,1,.9);c.set_line_width(5);c.stroke()
            c.save();c.translate(640,600);c.scale(410*k,385*k);c.new_sub_path();c.arc(0,0,1,1.12*PI,1.36*PI);c.restore();c.set_source_rgba(1,1,1,.65);c.set_line_width(12);c.set_line_cap(1);c.stroke()
            for a,b,d_,e in SP[:26]:
                l=(t*2+a)%1;an=PI+.12*PI+.35*PI*b;c.arc(640+455*k*math.cos(an)-26*l,600+430*k*math.sin(an)-20*l,7*(1-l),0,7);c.set_source_rgba(1,1,1,.8*(1-l));c.fill()
        im2=on(im2,dm)
    return im2,P(z=1.03+.02*t/q.D,jx=2*math.sin(t*41))
def c35(t,q):
    img=street(t,sun=.12);b=q.a(35,.48);k=ss(b-.2,b+.3,t)
    s,c=surf();c.rectangle(360,0,560,215);c.clip();debris(c,t,20,1.7,ymin=0,ymax=190);streaks(c,t,1,300,1,2);img=over(img,s)
    def d(c):
        g=cr.LinearGradient(0,0,0,240);g.add_color_stop_rgba(0,.65,.92,1,.30);g.add_color_stop_rgba(1,.65,.92,1,0);c.rectangle(0,0,W,240);c.set_source(g);c.fill()
        laundry(c,t,0,190,7,330,950,gone=int(3*ss(b,q.D,t)));u=t-b
        person(c,840-60*0,705,1.75,NERMIN,t=t,d=-.6,mouth='smile',aL=(-44,-50+12*math.sin(t*5)),aR=(26,24),hL='open',tilt=.05*math.sin(t*3),px=-.5,py=-.5)
        c.move_to(905,650);c.line_to(1015,650);c.line_to(1000,708);c.line_to(920,708);c.close_path();c.set_source_rgb(.80,.58,.30);c.fill_preserve();ink(c,3);ell(c,960,648,54,18);c.set_source_rgb(.93,.90,.84);c.fill_preserve();ink(c,3)
        person(c,420,705,1.6,TAHSIN,t=t,d=.7,px=.5,py=-.9,eye=1.3,mouth='o',brow=1.5)
    return on(img,d),P(z=1.03)
def c36(t,q):
    A=38*ss(-.6,q.D*.75,t);img=sea(t+2,A=A,XF=-190+520*ss(0,q.D*.75,t),wt=1+t*.9,sun=SUN,foc=1.2,hor=.50,cy=6,boats=((-58,104,1.1,1,0),(-95,96,.9,0,1.7)),ride=11*t)
    return on(comp(img,QUAY()),lambda c:streaks(c,t,.9)),P(z=1.04,jx=3.5*math.sin(t*37)*A/38,jy=3.5*math.cos(t*43)*A/38)
def c38(t,q):
    img=sea(t+7,A=36,XF=420,wt=5+t*.7,sun=SUN,foc=1.25,hor=.52,cy=7,boats=((-46,104,1.35,1,0),),ride=9.5*t)
    b=q.a(38,.8);k=t>b
    return on(comp(img,QUAY()),lambda c:(person(c,860,705,1.6,RIZA,t=t,d=-.6,wind=.7,px=-.6,py=-.8,mouth='open' if k else 'o',mo=.4+.5*abs(math.sin(t*14)),eye=1.3,brow=1.6,aL=(-50,-46) if k else (-30,40),hL='open',aR=(34,46)),streaks(c,t,.8))),P(z=1.03)
def c39(t,q):
    img=sea(t+12,A=36,XF=420,wt=8+t*.7,sun=SUN,foc=1.7,hor=.55,cy=9,boats=((-16,104,1.3,1,0),),ride=9*t,sx=.5);img=comp(img,QUAY());m=t<q.a(39,1) or q.a(40,0)<t<q.a(40,1)
    return on(img,lambda c:(person(c,880,930,3.0,RIZA,t=t,d=-.45,wind=.8,px=-.5,mouth='open' if m else 'flat',mo=.4+.6*abs(math.sin(t*15)),bt=.9,brow=-.4,aL=(-54,-40+6*math.sin(t*18)),hL='open',aR=(40,-14),hR='point'),streaks(c,t,.8))),P(z=1.03)
CH=lambda img,s,t:on(img,lambda c:chip(c,s,min(1,t*4)))
def c41(t,q):
    w=.35*(1-ss(0,2.2,t));img=q_people(t,[(380,700,1.55,TAHSIN,dict(d=.7,px=.7,mouth='smile' if t>q.a(42,.4) else 'o',eye=1.15,brow=1))],w=w,sx=.36,wt=2+t*.4*(1-ss(0,2,t)));m=min(59,int(0+t*3))
    b=q.a(43,0)
    def d(c):
        if q.a(42,0)<t<b:
            c.save();c.translate(1000,190);ell(c,0,0,92,92);c.set_source_rgb(.97,.92,.80);c.fill_preserve();ink(c,7)
            for k in range(12):a=k*PI/6;c.move_to(78*math.sin(a),-78*math.cos(a));c.line_to(66*math.sin(a),-66*math.cos(a));ink(c,5)
            h=18+3*ss(q.a(42,0),q.a(42,.45),t)
            for a,l,wd in((h/12*2*PI,42,8),(h*2*PI,64,5)):c.move_to(0,0);c.line_to(l*math.sin(a),-l*math.cos(a));c.set_line_cap(1);ink(c,wd)
            c.restore()
        if t>b+.3:
            a=pop(t-b-.3);X,Y=640+.36*H*1.05,.47*H-.12*1.05*H;c.save();c.translate(X,Y);c.scale(a,a);c.rotate(.0);
            for k in range(4):c.save();c.rotate(PI/4+k*PI/2);rr(c,44,-8,46,16,5);c.set_source_rgb(.7,.68,.68);c.fill_preserve();ink(c,3);ell(c,88,0,13,13);c.set_source_rgb(.55,.52,.52);c.fill_preserve();ink(c,3);c.restore()
            c.restore()
    return CH(on(img,d),'3. SAAT',t),P(z=1.02+.04*t/q.D)
def c44(t,q):
    img=q_people(t,[(520,910,2.7,TAHSIN,dict(d=.3,eye=.05,mouth='laugh',aR=(20,-10),aL=(-20,20),tilt=.05*math.sin(t*2),blink=False))],sx=.36);return on(img,lambda c:tea(c,652,455,1.6,t)),P(z=1.03)
def c45(t,q):
    img=street(t,sun=.12)
    def d(c):
        laundry(c,t,.1)
        for i,(x,Lk,s) in enumerate(((330,COCUK1,1.25),(640,COCUK2,1.2),(930,dict(COCUK1,top=(.75,.25,.25),hc=(.75,.5,.25)),1.15))):h=30*abs(math.sin(t*5+i*1.1));person(c,x,690,s,Lk,t=t+i,d=.4-.4*i,hop=h,mouth='laugh',aL=(-40,-34),aR=(40,-34),hL='open',hR='open')
        u=(t*.8)%2;u=u if u<1 else 2-u;x=400+460*u;y=470-150*math.sin(PI*u);c.save();c.translate(x,y);c.rotate(t*6);ell(c,0,0,27,27);c.set_source_rgb(.95,.92,.86);c.fill_preserve();ink(c,3)
        for k in range(5):a=k*2*PI/5;ell(c,17*math.cos(a),17*math.sin(a),6,6);c.set_source_rgb(.15,.1,.12);c.fill()
        c.restore()
    return CH(on(img,d),'3. SAAT',9),P(z=1.03)
def c46(t,q):
    n=[pop(t-q.a(46,f_)) for f_ in(.35,.58,.78)]
    def d(c):
        person(c,560,700,1.95,NERMIN,t=t,d=.5,px=.6,py=.4,mouth='flat' if t<q.a(46,.6) else 'grit',bt=.6,aR=(66,14),aL=(-30,20),brow=-.3,sweat=t>q.a(46,.55));bench(c)
        for i,a in enumerate(n):
            if a>0:
                c.save();c.translate(745+i*165,558);c.scale(a,a);rr(c,-52,-62,104,62,12);c.set_source_rgb(*[(.80,.22,.16),(.20,.45,.48),(.92,.62,.20)][i]);c.fill_preserve();ink(c,3.5);rr(c,-60,-74,120,15,6);c.set_source_rgb(.75,.72,.70);c.fill_preserve();ink(c,3);ell(c,0,-80,9,8);c.set_source_rgb(.2,.14,.15);c.fill();c.move_to(-52,-40);c.line_to(-70,-40);c.move_to(52,-40);c.line_to(70,-40);ink(c,8)
                for k in range(3):u=(t*.6+k/3)%1;ell(c,-20+k*20+6*math.sin(t*3+k),-95-u*50,9+9*u,9+9*u);c.set_source_rgba(1,.95,.9,.35*(1-u));c.fill()
                c.restore()
    return shop(t,d,(760,420,1.3)),P(z=1.02)
def c47(t,q):
    k=ss(q.a(47,.1),q.a(47,.95),t);return globe(t,30+150*k,R=240+20*k,cl=12,tilt=.15,lx=(.8-1.7*k,.25,.55-.95*k)),P(z=1.02)
def city2(c):
    r=rs(17)
    for lay,(col,mx,mn) in enumerate((((.05,.08,.16),150,60),((.025,.04,.09),120,40))):
        x=-10
        while x<W:
            w=r.randint(26,64);h=r.randint(mn,mx)*(1.5 if r.random()<.15 else 1);c.rectangle(x,340-h,w,h+4);c.set_source_rgb(*col);c.fill()
            for a in range(int(w//9)):
                for b in range(int(h//13)):
                    if r.random()<.33:c.rectangle(x+4+a*9,340-h+7+b*13,4,6);c.set_source_rgba(1,.80,.45,.75);c.fill()
            x+=w+r.randint(0,5)
def c49(t,q,cold=1):
    img=sea(t,night=1,sun=.27,sx=-.30,sky=False,boats=());img=comp(img,cached('ct2',lambda:layer(city2,0)));img=comp(img,qnight(QUAY()));k=ss(0,q.D,t);h=q.a(49,0);on_=t>h
    def d(c):
        c.rectangle(0,H*.80,W,H*.2);c.set_source_rgba(.75,.88,1,.40*k);c.fill()
        sk=3*math.sin(t*38) if on_ else 0;person(c,800+sk,700,1.65,USUYEN,t=t,d=-.3,shade=.42,rim=(.55,.72,1),mouth='grit' if on_ else 'flat',aL=(18,34) if on_ else (-34,50),aR=(-18,34) if on_ else (34,50),wind=.25,bt=-1,brow=1,py=-.3)
        for u_ in range(2):
            u=(t*.5+u_*.5)%1;ell(c,745-50*u,480-14*u,8+22*u,6+13*u);c.set_source_rgba(.85,.93,1,.35*(1-u));c.fill()
        for a,b,d_,e in SP[:260]:
            if a<k*1.3:c.arc(((b+.03*math.sin(t+e*9)-t*.03)%1)*W,((e+t*(.07+.10*d_))%1)*H,1+2.3*d_,0,7);c.set_source_rgba(.92,.97,1,.8);c.fill()
        if on_:
            v=15-22*ss(h,q.D,t);rr(c,150,170,190,84,14);c.set_source_rgba(.03,.05,.10,.85);c.fill();txt(c,f'{v:.0f} °C'.replace('-','−'),245,230,52,(.65,.88,1),st=0)
    return CH(on(img,d),'ÖBÜR YÜZ: SONSUZ GECE',9 if on_ else t),P(z=1.02+.03*t/q.D)
def c50(t,q):
    a,b=ss(q.a(50,.42),q.a(50,.62),t),ss(q.a(50,.72),q.a(50,.92),t)
    def tint(tc,d,x,y):
        g=(tc.mean(2)[...,None]);hot=np.clip(d*3+.3,0,1)[...,None]*a;co=np.clip(-d*3+.3,0,1)[...,None]*b;tc=tc*(1-hot)+(g*np.array([.10,.55,1.5],np.float32)+np.array([.02,.16,.50],np.float32))*hot;return tc*(1-co)+(g*2.2+np.array([.80,.62,.42],np.float32)*.75)*co
    img=globe(t,30,R=250,cl=None if a>.8 else 8,tilt=.1,lx=(1,.1,.12),tint=tint,night=b<.5)
    def d(c):
        if a>0:txt(c,'KAVRULUR',1080,370,50,(1,.55,.2),font='Anton',st=6)
        if b>0:txt(c,'BUZ TUTAR',200,370,50,(.65,.9,1),font='Anton',st=6)
    return on(img,d),P(z=1.02)
def scale_scene(t,q,kg,pose,face,cam,bak=0):
    def d(c):
        rr(c,520,664,240,40,10);c.set_source_rgb(.75,.72,.72);c.fill_preserve();ink(c,4);ell(c,640,664,104,12);c.set_source_rgb(.30,.27,.30);c.fill_preserve();ink(c,3);person(c,640,664,1.85,TAHSIN,t=t,sh=0,**pose,**face)
        rr(c,846,250,16,440,4);c.set_source_rgb(.5,.48,.5);c.fill_preserve();ink(c,3);ell(c,854,250,84,84);c.set_source_rgb(.97,.93,.83);c.fill_preserve();ink(c,6)
        for k in range(21):a=PI*(.75+1.5*k/20);c.move_to(854+74*math.cos(a),250+74*math.sin(a));c.line_to(854+(60 if k%5==0 else 66)*math.cos(a),250+(60 if k%5==0 else 66)*math.sin(a));ink(c,3)
        a=PI*(.75+1.5*kg);c.move_to(854,250);c.line_to(854+58*math.cos(a),250+58*math.sin(a));c.set_source_rgb(.85,.12,.08);c.set_line_width(6);c.set_line_cap(1);c.stroke();ell(c,854,250,8,8);ink(c,0);ell(c,854,250,8,8);c.set_source_rgb(*INK);c.fill()
        if bak:
            c.rectangle(930,560,240,150);c.set_source_rgb(.42,.24,.14);c.fill_preserve();ink(c,3);rr(c,920,548,260,18,5);c.set_source_rgb(.62,.38,.2);c.fill_preserve();ink(c,3);ell(c,1050,546,100,16);c.set_source_rgb(.92,.90,.88);c.fill_preserve();ink(c,3)
            for k in range(9-int(bak*6)):x=985+(k%5)*30+(k//5)*15;y=532-(k//5)*22;c.move_to(x-17,y);c.line_to(x,y-9);c.line_to(x+17,y);c.line_to(x,y+9);c.close_path();c.set_source_rgb(.93,.64,.22);c.fill_preserve();ink(c,2);c.move_to(x-17,y);c.line_to(x-17,y+8);c.line_to(x,y+17);c.line_to(x+17,y+8);c.line_to(x+17,y);c.line_to(x,y+9);c.close_path();c.set_source_rgb(.72,.42,.14);c.fill_preserve();ink(c,2);ell(c,x,y-1,5,3);c.set_source_rgb(.45,.62,.2);c.fill()
    return shop(t,d,cam)
def c51(t,q):
    b=q.a(51,.55);s=t>b;m=q.a(52,0)<t<q.a(52,1)
    return CH(scale_scene(t,q,.45+.08*pop(t-q.a(51,.35))+.01*math.sin(t*20)*math.exp(-t),dict(aL=(-52,-30) if s else (-34,50),aR=(50,-34) if s else (34,50),hL='open',hR='open'),dict(d=.2,px=.4 if not s else 0,py=.9 if not s else 0,eye=1.4 if s else 1.05,mouth='open' if (m or s) else 'flat',mo=.5+.5*abs(math.sin(t*13)),brow=2*s,bt=-s),(690,400-20*s,1.22+.12*s)),'12. SAAT',t),P(z=1.02)
def c54(t,q):
    b=q.a(55,.1);k=1-ss(b,b+.7,t);sp=min(t,b)+(1-k)*.35;img=globe(t,40-sp*60,R=205,cy=425,cl=8,tilt=.1)
    def d(c):
        rimman(c,640,425,205,0,.62,TAHSIN,t,d=.2,mouth='laugh' if k>.5 else 'o',aL=(-40,-20 if k>.5 else 40),aR=(40,-20 if k>.5 else 40),hop=16*k*abs(math.sin(t*4)))
        for i in range(9):
            a=-PI*.42*2+i*PI*.21
            if i==4:continue
            c.save();c.translate(640,425);c.rotate(a);l=70*k*(.85+.15*math.sin(t*7+i))
            if l>4:c.move_to(0,-225);c.line_to(0,-225-l);c.set_source_rgb(*INK);c.set_line_width(15);c.stroke_preserve();c.set_source_rgb(1,.72,.25);c.set_line_width(8);c.stroke();c.move_to(0,-252-l);c.line_to(-16,-223-l);c.line_to(16,-223-l);c.close_path();c.set_source_rgb(1,.72,.25);c.fill_preserve();ink(c,3)
            c.restore()
    return on(img,d),P(z=1.02)
def c56(t,q):
    img=globe(t,20,R=520,cy=880,cl=8,tilt=.05);b=q.a(56,.58);g=250*ss(b,q.a(56,.95),t)
    def d(c):
        rr(c,400,150,480,250,26);c.set_source_rgba(.06,.035,.06,.88);c.fill_preserve();c.set_source_rgb(.95,.55,.2);c.set_line_width(5);c.stroke();txt(c,'EKVATORDA TARTI',640,200,30,(1,.72,.3),st=0);txt(c,f'{70+g/1000:.2f}'.replace('.',',')+' kg',640,318,100,font='Anton',st=0)
        if g>5:txt(c,f'+{g:.0f} gram',640,374,38,(1,.45,.3),st=0)
    return on(img,d),P(z=1.02)
def c57(t,q):
    k=ss(.1,.9,t);h=math.sin(t*16);return scale_scene(t,q,.55,dict(aR=(26,-40+8*h),aL=(-30,30)),dict(d=.4,mouth='open' if h>0 else 'smile',mo=.4,eye=.9,px=.4,brow=.6),(760,430,1.35),bak=min(1,k)),P(z=1.02)
def c58(t,q):
    b=q.a(59,0);b2=q.a(60,.3);k=ss(b2,b2+.6,t);img=globe(t,30-t*24,R=230,cl=8,tilt=.06,squash=1+.13*k)
    def d(c):
        if t>b+.3:
            c.set_dash([14,10]);c.new_sub_path();c.arc(640,350,230,0,7);c.set_source_rgba(1,1,1,.85*min(1,(t-b-.3)*3));c.set_line_width(4);c.stroke();c.set_dash([])
        if k>.3:
            for s in(-1,1):c.save();c.translate(640+s*(300+8*math.sin(t*6)),350);c.scale(s,1);c.move_to(0,0);c.line_to(60,0);c.set_source_rgb(1,.72,.25);c.set_line_width(11);c.stroke();c.move_to(88,0);c.line_to(54,-20);c.line_to(54,20);c.close_path();c.fill();c.restore()
            txt(c,'abartılı çizim',640,660,24,(.85,.8,.78),st=3)
    return on(img,d),P(z=1.02)
def c61(t,q):
    b=q.a(62,.3);p=ss(q.a(61,.25),q.a(62,.45),t);img=globe(t,20-t*9,R=250,cl=8 if p<.02 else None,tilt=.05,pole=p,night=0)
    def d(c):
        for i,(s,y,f_,col) in enumerate((('KARA KUŞAĞI',368,.40,(1,.75,.35)),('KUZEY OKYANUSU',165,.72,(.65,.88,1)),('GÜNEY OKYANUSU',580,.80,(.65,.88,1)))):
            a=pop(t-q.a(62,f_))
            if a>0:c.save();c.translate(1010,y);c.scale(a,a);txt(c,s,0,0,37,col,st=5);c.restore();c.move_to(845,y-13);c.line_to(730,350+(y-13-350)*.93);c.set_source_rgba(1,1,1,.8);c.set_line_width(3);c.stroke()
        if p<.85 and t<b:
            for s in(-1,1):
                for i in(-1,0,1):c.save();c.translate(640+i*120,350+s*(60+60*((t*.9+.2*abs(i))%1)));c.scale(1,s);c.move_to(0,34);c.line_to(-18,4);c.line_to(18,4);c.close_path();c.set_source_rgba(1,1,1,.8);c.fill();c.restore()
    return on(img,d),P(z=1.02)
def dry_bg(c):
    g=cr.LinearGradient(0,330,0,H);g.add_color_stop_rgb(0,.86,.55,.32);g.add_color_stop_rgb(.4,.60,.36,.22);g.add_color_stop_rgb(1,.28,.16,.12);c.rectangle(0,336,W,H);c.set_source(g);c.fill();r=rs(6);P_=lambda x,z:(640+x/z*760,336+1.6/z*760)
    for z in [1.5+.4*k*(1+.05*k) for k in range(34)]:
        for x in range(-9,10):
            X=x*1.1+r.uniform(-.3,.3);c.move_to(*P_(X,z));c.line_to(*P_(X+r.uniform(-.4,.4),z+.45*(1+z*.05)));c.line_to(*P_(X+r.uniform(.4,1.1),z+.5*(1+z*.05)));c.set_source_rgba(.12,.05,.05,.8);c.set_line_width(max(.5,6/z));c.stroke()
    boat(c,960,430,2.3,.22,1);boat(c,260,395,1.8,-.3,0)
def c63(t,q):
    img=comp(cached('drysky',lambda:sea(4,sun=.2,sx=.2,wt=2,boats=(),sky=False)),cached('dry',lambda:layer(dry_bg,.4)))
    def d(c):
        person(c,560,700,1.8,TAHSIN,t=t,d=.1,mouth='sad',brow=.6,bt=-1.2,aL=(-46,30),aR=(46,30),py=.3);c.save();c.translate(560,556);c.scale(1,.36);c.new_sub_path();c.arc(0,0,74,0,PI);c.restore();c.set_source_rgb(*INK);c.set_line_width(38);c.stroke_preserve();c.set_source_rgb(.95,.35,.25);c.set_line_width(31);c.stroke_preserve();c.set_dash([26,30]);c.set_source_rgb(.97,.94,.9);c.stroke();c.set_dash([])
        rr(c,506,238,112,42,16);c.set_source_rgba(.3,.75,.9,.45);c.fill_preserve();ink(c,4)
    return on(img,d),P(z=1.02+.04*t/q.D)
def c64(t,q):
    img=q_people(t,[(430,900,2.55,TAHSIN,dict(d=.15,eye=.42,mouth='sad',brow=-1.2,bt=-.9,aL=(-30,56),aR=(30,56),tilt=.06*math.sin(t*1.2),blink=False))],sx=.30,sun=.16)
    return CH(img*(1+.05*math.sin(t*3)),'23. SAAT',t),P(z=1.03+.03*t/q.D)
def c66(t,q):
    b=q.a(66,.62);k=ss(b,b+.2,t);img=q_people(t,[(250,690,1.25,NERMIN,dict(d=.8,eye=.55,px=.8,mouth='flat',bt=.9,blink=False)),(420,690,1.3,RIZA,dict(d=.8,eye=.55,px=.8,mouth='flat',bt=.9,blink=False)),(590,690,.95,COCUK1,dict(d=.8,eye=.5,px=.8,mouth='sad',bt=.7,blink=False)),(710,690,.9,COCUK2,dict(d=.8,eye=.5,px=.8,mouth='sad',bt=.7,blink=False)),(980,700,1.55,TAHSIN,dict(d=-.6,eye=1.1 if k else .5,px=-.8*k,mouth='grit' if k else 'sad',sweat=k,brow=1.3*k,aR=(18,-46) if not k else (28,40),hR='open',blink=False))],sx=.36);return CH(img,'23. SAAT',9),P(z=1.03)
def c67(t,q):return CH(c5(t,q)[0],'23. SAAT',9),P(z=1.01)
def c69(t,q):
    k=ss(q.a(69,.2),q.a(69,.7),t);tk=(q.a(70,0)<t<q.a(70,1)) or (q.a(71,0)<t<q.a(71,1))
    ex=(lambda c:person(c,360+30*k,690,1.95,RIZA,t=t,d=.8,mouth='open' if tk else 'flat',mo=.25+.4*abs(math.sin(t*12)),px=.6,aR=(96+50*k,30),aL=(-28,48),hR='open',brow=.3),None)
    def d(c):
        person(c,650,690,1.95,TAHSIN,t=t,d=.8 if not tk else -.4,px=.6 if not tk else -.7,eye=1.2,mouth='grit' if not tk else 'o',mo=.3,sweat=1,aR=(56,22),hR='point',bR=2,ang=.7);bench(c);c.save();c.translate(BX,BY);machine(c,t,on=.7,lev=1);c.restore();person(c,650,690,1.95,TAHSIN,t=t,d=.8 if not tk else -.4,aR=(56,22),hR='point',bR=2,ang=.7,only=1);person(c,430,690,1.95,RIZA,t=t,d=.8,mouth='open' if tk else 'flat',mo=.25+.4*abs(math.sin(t*12)),px=.6,aR=(150*k+34*(1-k)-55*(1-k),20),aL=(-28,48),hR='open',brow=.3,bt=.3)
    return shop(t,d,(650,415,1.3+.1*ss(q.a(71,0),q.a(71,1),t))),P(z=1.01)
def c72(t,q):
    k=ss(0,.5,t);return shopT(t,dict(d=0,eye=1.5,mouth='o',mo=.35,sweat=1,brow=2,aL=(-30,50),aR=(30,50),blink=False),(600,330,1.7+.5*k)),P(z=1.01)
def c73(t,q):
    img,p=c2(min(t+1.0,9),type('o',(),dict(D=5.2))());b=q.a(74,.3);img=img[:,::-1].copy()
    def d(c):
        if t>b:a=pop(t-b);c.save();c.translate(700,180);c.scale(a,a);c.move_to(-150,0);c.line_to(-90,-42);c.line_to(-90,-18);c.line_to(-60,-18);c.line_to(-60,18);c.line_to(-90,18);c.line_to(-90,42);c.close_path();c.set_source_rgb(1,.45,.2);c.fill_preserve();ink(c,5);txt(c,'BATI',55,28,78,font='Anton',st=8);c.restore()
    return on(img,d),p
def c75(t,q):
    b=q.a(76,.2);k=ss(b,b+.7,t);s=q.a(77,0);dl=1-.0*k
    img=shopT(t,dict(d=.8,px=.6,py=.5,mouth='flat',aR=(62,20)),(915+100*k,480,2.0+.9*k),dial=1)
    def d(c):
        if t>b:c.save();c.translate(640,215+10*math.sin(t*7));c.move_to(0,50);c.line_to(-28,8);c.line_to(-11,8);c.line_to(-11,-40);c.line_to(11,-40);c.line_to(11,8);c.line_to(28,8);c.close_path();c.set_source_rgb(1,.8,.25);c.fill_preserve();ink(c,4);c.restore()
        if t>s:a=pop(t-s);c.save();c.translate(640,120);c.scale(a,a);txt(c,'YAVAŞ!',0,0,96,(.6,1,.6),font='Anton',st=9);c.restore()
    return on(img,d),P(z=1.01)
def c78(t,q):
    u=t/q.D;r=40-26*u*u*q.D;img=globe(t,r,R=200,cy=282,cl=8,tilt=.12)
    def d(c):
        txt(c,"DÜNYA'NIN HIZI",640,545,28,(1,.72,.3));rr(c,240,562,800,44,14);c.set_source_rgba(1,1,1,.16);c.fill();v=ss(.1,1.05,u)**1.2;rr(c,240,562,max(28,800*v),44,14);c.set_source_rgb(.45,.85,.45);c.fill_preserve();ink(c,3);txt(c,fmt(1260*v)+' km/s',640,595,30,st=4);arrow(c,640,282,118,-.8,-.8+1.6*max(.02,v),t,(.55,.95,.55))
    return on(img,d),P(z=1.02)
def c79(t,q):
    a1=ss(q.a(79,.12),q.a(79,.42),t);ey=t>q.a(79,.5);b=q.a(79,.93);pr=ss(b,b+.12,t)*(1-ss(b+.6,b+.9,t));go=ss(q.a(79,.60),q.a(79,.85),t)
    dx=(14-34*a1)*(1-go)-53*go;dy=45*(1-go)+(30+6*pr)*go-22*math.sin(PI*go)
    return shopT(t,dict(d=-.6,px=-.8,py=.7,eye=.05 if ey else 1.1,blink=False,mouth='grit',sweat=1,brow=1,bt=-1,aL=(dx,dy),hL='point',bL=2,ang=1.75+.3*go),(878,400,1.6+.12*go),x=1085,dial=1-a1,press=pr,on_=.5+.4*(t>b),arm=-1),P(z=1.01)
def c80(t,q):
    b=q.a(80,.4);return shopT(t,dict(d=.2,px=.5*math.sin(t*2.5),eye=.5 if t>b else .05,blink=False,mouth='flat',brow=.6,sweat=.6,aL=(20,-44),aR=(-20,-44),lean=0),(660,370,1.45),x=640,dial=0),P(z=1.01)
def c81(t,q):
    k=ss(q.a(81,.55),q.a(81,.7),t);return shopT(t,dict(d=.8,px=.9,py=.5,mouth='o',mo=.3,eye=1.3),(1130,505,4.2),dial=0,teash=k),P(z=1.01,jx=1.2*k*math.sin(t*60))
def c82(t,q):
    b=q.a(82,.55);sun=SUN-.0*0-.030*ss(b,q.D-1,t)-.105*ss(q.a(83,.1),q.D,t);j=ss(b,b+.3,t)
    G=[(210,695,1.22,NERMIN,dict(d=.8,px=.8)),(345,695,1.28,RIZA,dict(d=.8,px=.8)),(470,695,.92,COCUK1,dict(d=.8,px=.8)),(570,700,1.42,TAHSIN,dict(d=.75,px=.8,py=-.2)),(690,695,.9,COCUK2,dict(d=.6,px=.7))]
    img=q_people(t,[(x,y,s,Lk,dict(k,mouth='o' if t<q.a(83,.2) else 'smile',mo=.3,eye=1.2)) for x,y,s,Lk,k in G],sun=sun,sx=.315);d=1-.32*ss(q.a(83,.4),q.D,t);return img*(1-(1-np.array([1.02,.80,.88],np.float32))*(1-d)/.32)*(.35+.65*d),P(z=1.03+.05*t/q.D)
def c84(t,q):
    G=[(210,695,1.22,NERMIN),(345,695,1.28,RIZA),(480,695,.92,COCUK1),(620,700,1.42,TAHSIN),(770,695,.9,COCUK2),(890,695,1.2,USUYEN)];img=comp(sea(t,sun=-.02,sx=.315),QUAY())*np.array([.92,.70,.72],np.float32)*.85;s,c=surf()
    for i,(x,y,z,Lk) in enumerate(G):
        g=abs(math.sin(t*11+i));T_=i==3;person(c,x,y,z,Lk,t=t+i,d=0,shade=.16,mouth='laugh',hop=10*abs(math.sin(t*5+i)),aL=(-44,-46) if T_ else (18-10*g,14),aR=(44,-46) if T_ else (-18+10*g,14),hL='open',hR='open')
    for a,b,d,e in SP[:120]:
        x=a*W+30*math.sin(t*3+e*9);y=((b+t*(.25+.3*d))%1.1-.05)*H;c.save();c.translate(x,y);c.rotate(t*5+e*7);c.rectangle(-5,-3,10,6);c.set_source_rgb(*[(1,.6,.2),(.3,.8,.75),(1,.85,.35),(.95,.35,.35)][int(e*4)%4]);c.fill();c.restore()
    return over(img,s),P(z=1.03)
def c85(t,q):return globe(t,50-t*14,R=250,cl=8-t*3,tilt=.2),P(z=1.0+.05*t/q.D)
def c86(t,q):
    img=globe(t,0-t*12,R=560,cy=960,cl=8,tilt=.05)
    def d(c):
        c.save();c.translate(640,290);rr(c,-14,-218,28,34,6);c.set_source_rgb(.8,.55,.25);c.fill_preserve();ink(c,4);ell(c,0,0,184,184);c.set_source_rgb(.82,.55,.25);c.fill_preserve();ink(c,6);ell(c,0,0,160,160);c.set_source_rgb(.97,.93,.83);c.fill_preserve();ink(c,4)
        for k in range(60):a=k*PI/30;r=134 if k%5==0 else 146;c.move_to(152*math.sin(a),-152*math.cos(a));c.line_to(r*math.sin(a),-r*math.cos(a));ink(c,4 if k%5==0 else 2)
        a=t*1.05;c.move_to(-24*math.sin(a),24*math.cos(a));c.line_to(134*math.sin(a),-134*math.cos(a));c.set_source_rgb(.88,.16,.10);c.set_line_width(6);c.set_line_cap(1);c.stroke();ell(c,0,0,10,10);c.set_source_rgb(*INK);c.fill();c.restore()
        b=q.a(86,.55)
        if t>b:a=pop(t-b);c.save();c.translate(640,540);c.scale(a,a);rr(c,-330,-52,660,122,20);c.set_source_rgba(.06,.035,.06,.9);c.fill();txt(c,'+0,002 saniye',0,12,56,(1,.72,.3),st=0);txt(c,'100 yılda, bir günün uzaması',0,50,27,(.93,.88,.85),st=0);c.restore()
    return on(img,d),P(z=1.02)
def c87(t,q):
    b=q.a(88,0)
    if t<b-.15:
        yw=ss(.2,.9,t)*(1-ss(1.2,1.5,t));img=comp(sea(t,night=1,sun=.24,sx=.36),qnight(QUAY()));return on(img,lambda c:person(c,420,900,2.5,TAHSIN,t=t,d=.2,shade=.38,rim=(.6,.75,1),eye=.25,blink=False,mouth='open' if yw>.1 else 'smile',mo=yw,aR=(14,-34) if yw>.1 else (30,50),hR='open')),P(z=1.03)
    u=t-b;img=q_people(t,[(400,700,1.55,TAHSIN,dict(d=.7,px=.7,mouth='smile'))],sun=-.05+.19*ss(-.2,1.5,u),sx=.36);return img,P(z=1.03)
def c89(t,q):
    k=ss(q.a(89,.3),q.a(89,.55),t)
    def ex(c):
        if k<.02:return
        c.save();c.translate(560,470-0*k);c.scale(k,k);rr(c,-150,-95,300,190,6);c.set_source_rgb(.16,.33,.55);c.fill_preserve();ink(c,4);c.set_source_rgb(.85,.93,1);c.set_line_width(3);ell(c,-60,5,46,46);c.stroke();c.new_sub_path();c.arc(-46,-8,40,-1.2,1.9);c.stroke();txt(c,'AY FRENİ',62,-42,24,(1,1,1),st=0)
        for y in(-10,10,30,50):c.move_to(20,y);c.line_to(118,y);c.set_source_rgba(.85,.93,1,.7);c.set_line_width(3);c.stroke()
        c.restore()
    return shopT(t,dict(d=0,eye=.8,mouth='laugh' if k else 'smile',brow=1,bt=.9,aL=(-66,14) if k else (-30,40),aR=(66,14) if k else (30,40),tilt=.06*k),(600,390,1.5),x=560,extra=(None,ex)),P(z=1.01)
def c90(t,q):
    b=q.a(91,0);k=t>b;tk=t<q.a(90,1) or q.a(91,0)<t<q.a(91,1)
    img=q_people(t,[(330,900,2.55,TAHSIN,dict(d=.12,mouth='laugh' if not tk or math.sin(t*13)>0 else 'smile',brow=.8,aR=(58,-8) if not k else (58,30+8*math.sin(t*8)),hR='point' if not k else 'point',aL=(-34,50),eye=1.1))],sun=.17,sx=.62)
    def d(c):
        a=pop(t-q.a(90,.35))
        if a>0:
            c.save();c.translate(850,250);c.scale(a,a);rr(c,-310,-120,620,230,26);c.set_source_rgba(.06,.035,.06,.9);c.fill_preserve();c.set_source_rgb(.95,.5,.18);c.set_line_width(5);c.stroke();txt(c,'SEN OLSAN DÜNYAYI',0,-48,40,st=0);txt(c,'HANGİ ANDA',0,20,60,(1,.72,.3),font='Anton',st=0);txt(c,'DURDURURDUN?',0,82,46,st=0);c.restore()
        if k:a=pop(t-b);c.save();c.translate(850,440);c.scale(a,a);rr(c,-170,-36,340,72,36);c.set_source_rgb(.9,.17,.12);c.fill_preserve();ink(c,4);txt(c,'YORUMLARA YAZ',0,13,33,st=0);c.restore()
    return on(img,d),P(z=1.02)
SH=[(0,1,c0),(2,2,(c2,.60,c2b)),(3,3,c3),(4,4,c4),(5,6,c5),(7,8,rew),(9,11,c9),(12,12,c12),(13,13,c13),(14,16,c14),(17,17,c17),(18,19,c18),(20,20,c20),(21,21,c21),(22,24,c22),(25,25,c25),(26,27,c26),(28,28,c28),(29,29,c29),(30,30,c30),(31,32,c31),(33,34,c33),(35,35,c35),(36,37,c36),(38,38,c38),(39,40,c39),(41,43,c41),(44,44,c44),(45,45,c45),(46,46,c46),(47,47,c47),(48,49,c49),(50,50,c50),(51,52,c51),(53,53,lambda t,q:(scale_scene(t,q,.53,dict(aL=(-34,40),aR=(20,-46),hR='open'),dict(d=.2,mouth='flat',px=.3*math.sin(t*3),bt=.5),(640,380,1.5)),P(z=1.01))),(54,55,c54),(56,56,c56),(57,57,c57),(58,60,c58),(61,62,c61),(63,63,c63),(64,65,c64),(66,66,c66),(67,68,c67),(69,71,c69),(72,72,c72),(73,74,c73),(75,77,c75),(78,78,c78),(79,79,c79),(80,80,c80),(81,81,c81),(82,83,c82),(84,84,c84),(85,85,c85),(86,86,c86),(87,88,c87),(89,89,c89),(90,91,c90)]
TL=[]
def cut(i):return 0 if i==0 else max(SN[i-1][1]+.05,SN[i][0]-.16)
for k,(a,b,fn) in enumerate(SH):
    t0=cut(a);t1=TOT if k==len(SH)-1 else cut(b+1)
    if isinstance(fn,tuple):
        m=SN[a][0]+(SN[a][1]-SN[a][0])*fn[1];TL.append((t0,m,fn[0]));TL.append((m,t1,fn[2]))
    else:TL.append((t0,t1,fn))
SUBN=[('bin iki yüz altmış','1.260'),('bin altı yüz yetmiş','1.670'),('dört yüz sekiz','408'),('iki yüz elli','250'),('yirmi dört','24'),('sekiz milyar','8 milyar'),('yetmiş kiloluk','70 kiloluk'),('yirmi bir ','21.00 '),('on sekizde',"18.00'de")]
CAP=[]
for a,b,s in SN:
    for x_,y_ in SUBN:s=s.replace(x_,y_)
    ws=s.split();ch=[[]]
    for w in ws:
        if len(' '.join(ch[-1]+[w]))>40 or (ch[-1] and ch[-1][-1][-1] in ',:.' and len(' '.join(ch[-1]))>17):ch.append([])
        ch[-1].append(w)
    if len(ch)>1 and len(' '.join(ch[-1]))<9:l_=ch.pop();ch[-1]+=l_
    ln=[len(' '.join(x))+2 for x in ch];T0=a
    for x,l in zip(ch,ln):d=(b-a)*l/sum(ln);CAP.append((T0,T0+d,' '.join(x)));T0+=d
def capfix(s):
    for a,b in SUBN:s=s.replace(a,b)
    return s
def gframe(i):
    t=i/FPS
    for a,b,fn in TL:
        if a<=t<b:break
    random.seed(1);img,p=fn(t-a,Q(a,b));o=post(img,i,**p)
    e=t-a
    if e<.10 and a>0:o=np.clip(o.astype(np.float32)*(1+.22*(1-e/.10)),0,255).astype(np.uint8)
    for x,y,s in CAP:
        if x-.04<=t<y+.10:
            def mk(s=capfix(s)):
                S,c=surf();txt(c,s,W/2,H-34,37,st=6);a_=arr(S);return a_[...,:3].copy(),a_[...,3:4].copy()
            if len(_c)>400:_c.clear()
            la=cached(('cap',s),mk);cur=la
        else:continue
    if 'cur' in dir():pass
    try:o=(np.clip(o.astype(np.float32)/255*(1-cur[1])+cur[0]*cur[1],0,1)*255).astype(np.uint8)
    except UnboundLocalError:pass
    if t>TOT-.6:o=(o*max(0,(TOT-t)/.6)).astype(np.uint8)
    return o
def render(p,n):
    N=int(TOT*FPS);K=24*12;parts=[(a,min(N,a+K)) for a in range(0,N,K)]
    os.makedirs('par2',exist_ok=True)
    for k,(a,b) in enumerate(parts):
        o=f'par2/{k:03d}.mp4';lk=o+'.lock'
        if os.path.exists(o):continue
        try:os.close(os.open(lk,os.O_CREAT|os.O_EXCL))
        except FileExistsError:continue
        q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{PW}x{PH}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','12288',f'par2/tmp{k:03d}.mp4'],stdin=subprocess.PIPE)
        import sahne;sahne._c.clear();sahne._sk.clear()
        for i in range(a,b):q.stdin.write(gframe(i).tobytes())
        q.stdin.close()
        if q.wait()==0:os.rename(f'par2/tmp{k:03d}.mp4',o)
if __name__=='__main__':
    if sys.argv[1]=='render':render(0,2)
    elif sys.argv[1]=='list':
        for k,(a,b,fn) in enumerate(TL):print(k,round(a,2),round(b,2),getattr(fn,'__name__',''))
        print(TOT)
    elif sys.argv[1]=='sheet':
        fr=[]
        for a,b,fn in TL:
            for k in((.35,.85) if len(sys.argv)<3 else (.6,)):fr.append(int((a+(b-a)*k)*FPS))
        from multiprocessing import Pool
        with Pool(2) as p:
            for n,im in enumerate(p.imap(gframe,fr,chunksize=2)):cv2.imwrite(f'sh/{n:03d}.jpg',cv2.resize(im,(426,240),interpolation=cv2.INTER_AREA))
