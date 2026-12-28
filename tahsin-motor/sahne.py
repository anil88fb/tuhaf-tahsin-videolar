from film import *
from kisi import *
import json
L.cam.argtypes=[f,f,C.c_int]
rs=lambda k:random.Random(k)
# ---- yardimci
def tex(seed,sx,sy,o=5):
    r=np.random.default_rng(seed);a=np.zeros((PH,PW),np.float32);am=.5
    for i in range(o):
        a+=am*cv2.resize(r.random((max(2,int(sy*2**i)),max(2,int(sx*2**i)))).astype(np.float32),(PW,PH),interpolation=cv2.INTER_CUBIC);am*=.5
    return a/(1-am*2+1e-6)*1.0
TEX=None
def grunge(img,k=.34):
    global TEX
    if TEX is None:TEX=(tex(5,9,5,7)-.5)
    return img*(1+k*2*TEX)[...,None]
def txt(c,s,x,y,sz,col=(1,1,1),font='Poppins',al=.5,st=5,bold=True,sc=(.05,.03,.05)):
    c.select_font_face(font,cr.FONT_SLANT_NORMAL,cr.FONT_WEIGHT_BOLD if bold else cr.FONT_WEIGHT_NORMAL);c.set_font_size(sz);e=c.text_extents(s)
    c.move_to(x-e[2]*al-e[0],y);c.text_path(s);c.set_line_join(cr.LINE_JOIN_ROUND)
    if st:c.set_source_rgb(*sc);c.set_line_width(st*2);c.stroke_preserve()
    c.set_source_rgb(*col);c.fill();return e[2]
def rr(c,x,y,w,h,r):
    c.new_sub_path();c.arc(x+w-r,y+r,r,-PI/2,0);c.arc(x+w-r,y+h-r,r,0,PI/2);c.arc(x+r,y+h-r,r,PI/2,PI);c.arc(x+r,y+r,r,PI,1.5*PI);c.close_path()
def chip(c,s,a=1,x=36,y=34,col=(.93,.36,.10)):
    c.push_group();c.select_font_face('Poppins',0,1);c.set_font_size(27);w=c.text_extents(s)[4]+40;rr(c,x,y,w,50,12);c.set_source_rgba(.06,.035,.06,.9);c.fill();c.rectangle(x+10,y+46,w-20,4);c.set_source_rgb(*col);c.fill();txt(c,s,x+20,y+35,27,al=0,st=0);p=c.pop_group();c.set_source(p);c.paint_with_alpha(a)
# ---- deniz + gokyuzu
_sk={}
def sky_layer(foc,hor,sil):
    k=(round(foc,3),round(hor,3),sil)
    if k not in _sk:
        s,c=surf();r=foc/1.05;c.translate(W/2,hor*H);c.scale(r,r);c.translate(-W/2,-HOR*H);c.scale(1/G,1/G);c.set_source_surface(SKY);c.get_source().set_filter(cr.FILTER_BEST);c.paint();a=arr(s)
        if sil:a[...,:3]*=np.array([.62,.42,.30])*.55
        _sk[k]=(a[...,:3].copy(),a[...,3:4].copy())
    return _sk[k]
def sea(t,A=0,XF=-300,wt=0,sun=.12,sx=.315,foc=1.05,hor=.47,cy=7,night=0,boats=((-58,104,1,1,0),(-20,150,.9,0,3)),ride=0,sky=True,spray=True,yaw=0):
    L.cam(foc,yaw,int(night));L.setp(t,wt,A,XF,sx,sun)
    sw,sh=int(PW*.72)//2*2,int(PH*.72)//2*2;img=np.empty((sh,sw,3),np.float32);m=np.empty((sh,sw),np.float32)
    L.render(sw,sh,f(hor),f(cy),img.ctypes.data_as(C.c_void_p),m.ctypes.data_as(C.c_void_p));img=cv2.resize(img,(PW,PH),interpolation=cv2.INTER_CUBIC);m=np.clip(cv2.resize(m,(PW,PH),interpolation=cv2.INTER_LINEAR),0,1)
    img=1-np.exp(-img[...,::-1]*1.45);m=cv2.GaussianBlur(m,(3,3),0)[...,None]
    if night:
        s,c=surf();r=rs(8)
        for k in range(170):
            x,y,b=r.random()*W,r.random()**1.4*hor*H,r.random();c.arc(x,y,.5+b*1.1,0,7);c.set_source_rgba(.85,.92,1,(.25+.6*b)*(.75+.25*math.sin(t*2+k)));c.fill()
        img=img*(1-arr(s)[...,3:4]*(1-m))+arr(s)[...,:3]*(1-m)*arr(s)[...,3:4]
    if sky:
        p,a=sky_layer(foc,hor,night);a=a*(1-m);img=img*(1-a)+p*a
        if night:
            s,c=surf();r=rs(3)
            for k in range(230):
                x=r.random()*W;y=hor*H-2-r.random()**1.6*24*foc;c.rectangle(x,y,2.2,2.2);c.set_source_rgba(1,.78,.40,(.35+.6*r.random())*(1 if math.sin(t*.7+k*9)>-.93 else .2));c.fill()
            img=over(img,s,(1-m[...,0]))
    P=lambda x,y,z:(W/2+x/z*foc*H,hor*H-(y-cy)/z*foc*H)
    s,c=surf()
    for x0,z,k,fr,ph in boats:
        x=x0+ride+t*.4;y=L.hgt(x,z);y2=L.hgt(x+5,z);X,Y=P(x,y,z);X2,Y2=P(x+5,y2,z)
        ang=math.atan2(Y2-Y,X2-X)*.8+.04*math.sin(t*1.6+ph)+.15*math.sin(t*2.3+ph)*min(1,A/15)
        boat(c,X,Y-1,k*104/z*foc/1.05*(1.25 if fr else 1.1),ang,fr)
    img=over(img,s)
    if A>2 and spray:
        lay=np.zeros((PH//2,PW//2),np.float32);k=min(1,A/26)
        for a,b,d,e in SP[:int(520*k)]:
            life=(t*(.55+.5*d)+a)%1;x=(-170+340*b)+34*life;z=104+10*e;h=L.hgt(x,z)
            if h<6:continue
            X,Y=P(x+life*26,h+4*life-9*life*life*d+1,z);r=int((2+9*life*(1+e))*foc/1.05)
            if 0<X<W and 0<Y<H:cv2.circle(lay,(int(X*G/2),int(Y*G/2)),int(r*G),float(1-life),-1)
        lay=cv2.resize(cv2.GaussianBlur(lay,(0,0),4.5*G),(PW,PH));a=np.clip(lay,0,.9)[...,None];img=img*(1-a)+np.array([.50,.66,.86],np.float32)*a
        yy=np.arange(PH,dtype=np.float32)[:,None]/G;fog=(np.exp(-((yy-(hor+.265*foc/1.05)*H)/38)**2)*.42*k)[...,None]*np.ones((1,PW,1),np.float32);img=img*(1-fog)+np.array([.36,.50,.68],np.float32)*fog
    return img
def streaks(c,t,w,n=150,dirn=1,sp0=1.1):
    if w<=.02:return
    for a,b,d,e in SP[:n]:
        sp=sp0+1.6*d;X=((a+t*sp*.75)%1.15-.07)*W;X=X if dirn>0 else W-X;Y=(b*1.05+.05*math.sin(t*3+e*9))*H;l=(14+58*d)*w*dirn
        c.move_to(X,Y);c.line_to(X+l,Y+abs(l)*.10*(e-.4));c.set_source_rgba(1,.82,.62,.34*w*(.3+e*.7));c.set_line_width(.8+1.9*d);c.stroke()
_c={}
def cached(k,fn):
    v=_c.pop(k,None)
    if v is None:
        v=fn()
        while len(_c)>=28:_c.pop(next(iter(_c)))
    _c[k]=v
    return v
def comp(img,la):return img*(1-la[1])+la[0]*la[1]
def layer(draw,gr=.3):
    s,c=surf();draw(c);a=arr(s);rgb=a[...,:3]/np.maximum(a[...,3:4],1e-3)
    if gr:rgb=grunge(rgb,gr)
    return np.clip(rgb,0,1).astype(np.float32),a[...,3:4].copy()
QUAY=lambda:cached('quay',lambda:layer(quay,.35))
def qnight(la):return la[0]*np.array([.75,.42,.28],np.float32)*np.array([1.5,.95,.65],np.float32)*.62,la[1]
# ---- sokak
def street_bg(c,seed=2,hor=.46,warm=1):
    F=1.05*H;cx,cy=W*.5,hor*H;P=lambda x,y,z:(cx+x/z*F,cy-(y-1.9)/z*F);r=rs(seed)
    def quad(p,col):
        c.move_to(*P(*p[0]))
        for q in p[1:]:c.line_to(*P(*q))
        c.close_path()
        if col:c.set_source_rgb(*col);c.fill()
    lit=lambda col,z:mix(mix(col,(.10,.05,.09),max(0,.66-z*.016)),(1,.62,.32),min(.55,z*.011)*warm)
    # yol
    g=cr.LinearGradient(0,cy,0,H);g.add_color_stop_rgb(0,.98,.62,.33);g.add_color_stop_rgb(.25,.55,.32,.22);g.add_color_stop_rgb(1,.15,.10,.12)
    c.rectangle(0,cy+4,W,H);c.set_source(g);c.fill()
    for z in [1.75+.32*k*(1+k*.028) for k in range(90)]:
        for x in range(-6,6):
            o=.5*(int(z*7)%2);p=[(x*.62+o,0,z),(x*.62+o+.56,0,z),(x*.62+o+.56,0,z+.27),(x*.62+o,0,z+.27)];v=r.random();quad(p,None);c.set_source_rgba(*((1,.72,.45) if v>.5 else (0,0,0)),.05+.12*v);c.fill()
    for sd in(-1,1):
        quad([(sd*4.0,0.02,1.4),(sd*4.0,0.02,62),(sd*5.4,0.02,62),(sd*5.4,0.02,1.4)],(.34,.22,.19));quad([(sd*4,0,1.4),(sd*4,0,62),(sd*4,.17,62),(sd*4,.17,1.4)],(.72,.43,.27))
    B=[]
    for sd in(-1,1):
        z=1.3
        while z<58:
            w=3.6+r.random()*2.2;h=7.5+r.random()*5;B.append((z,w,h,sd,r.choice([(.80,.56,.38),(.62,.38,.30),(.86,.72,.52),(.48,.52,.48),(.74,.44,.32),(.58,.55,.62),(.88,.62,.40)]),r.random()));z+=w
    for z,w,h,sd,col,q in sorted(B,key=lambda b:-b[0]):
        X=sd*5.4;z1=z+w;zm=z+w/2;C0=lit(col,zm);D=mix(C0,(.08,.04,.07),.45);Lt=mix(C0,(1,.78,.48),.4)
        quad([(X,0,z),(X,h,z),(X,h,z1),(X,0,z1)],C0);quad([(X,h,z),(X,h+.35,z),(X,h+.35,z1),(X,h,z1)],D)
        quad([(X-sd*.35,h,z),(X-sd*.35,h,z1),(X,h+.05,z1),(X,h+.05,z)],Lt)
        nf=int(h//2.7)
        for fl in range(nf):
            y=.35+fl*2.7
            if fl==0:
                quad([(X-sd*.02,.15,z+w*.12),(X-sd*.02,2.25,z+w*.12),(X-sd*.02,2.25,z+w*.34),(X-sd*.02,.15,z+w*.34)],mix((.32,.16,.10),D,.4))
                if q>.35:
                    quad([(X-sd*.03,.6,z+w*.45),(X-sd*.03,2.2,z+w*.45),(X-sd*.03,2.2,z+w*.92),(X-sd*.03,.6,z+w*.92)],lit((.95,.70,.36),zm))
                    for k in range(6):
                        a=z+w*.42+w*.54*k/6;b=a+w*.09;quad([(X,2.75,a),(X-sd*1.0,2.3,a),(X-sd*1.0,2.3,b),(X,2.75,b)],lit((.75,.18,.14) if k%2 else (.93,.88,.78),zm))
                continue
            bay=q<.55 and w>4.2
            if bay:
                b0,b1=z+w*.25,z+w*.75;Xo=X-sd*.95;quad([(X,y-.3,b0),(Xo,y-.3,b0),(Xo,y+2.4,b0),(X,y+2.4,b0)],D);quad([(Xo,y-.3,b0),(Xo,y+2.4,b0),(Xo,y+2.4,b1),(Xo,y-.3,b1)],mix(C0,(1,.8,.5),.12));quad([(X,y-.3,b0),(Xo,y-.3,b0),(Xo,y-.3,b1),(X,y-.3,b1)],mix(D,(0,0,0),.5))
            for k in range(3):
                a=z+w*(.10+.30*k);b=a+w*.18;Xw=X-sd*.02
                if bay and k==1:Xw=X-sd*.97;a-=w*.03;b+=w*.03
                gl=(1,.80,.45) if r.random()<.45 else (.30,.27,.36);quad([(Xw,y+.35,a-.09),(Xw,y+2.0,a-.09),(Xw,y+2.0,b+.09),(Xw,y+.35,b+.09)],Lt);quad([(Xw-sd*.01,y+.45,a),(Xw-sd*.01,y+1.9,a),(Xw-sd*.01,y+1.9,b),(Xw-sd*.01,y+.45,b)],mix(gl,(1,.7,.4),min(.5,z*.012)))
                m=(a+b)/2;c.move_to(*P(Xw-sd*.01,y+.45,m));c.line_to(*P(Xw-sd*.01,y+1.9,m));c.set_source_rgb(*D);c.set_line_width(max(.6,14/zm));c.stroke()
        c.move_to(*P(X,0,z));c.line_to(*P(X,h+.35,z));c.set_source_rgba(.05,.02,.04,.75);c.set_line_width(max(.7,16/z));c.stroke()
def laundry(c,t,w,y0=150,n=7,x0=330,x1=930,gone=0):
    yy=lambda x:y0+34*(1-((x-(x0+x1)/2)/((x1-x0)/2))**2);c.move_to(x0,y0)
    for k in range(21):x=x0+(x1-x0)*k/20;c.line_to(x,yy(x))
    c.set_source_rgb(.1,.06,.07);c.set_line_width(2);c.stroke()
    for i in range(n-gone):
        x=x0+40+(x1-x0-80)*i/(n-1);y=yy(x);c.save();c.translate(x,y);c.rotate(-.5*w*(1+.2*math.sin(t*9+i))+.05*math.sin(t*2+i));col=[(.86,.30,.26),(.95,.92,.85),(.25,.50,.62),(.96,.74,.30),(.52,.65,.42),(.93,.90,.84),(.60,.34,.55)][i%7]
        if i%2:c.move_to(-22,0);c.line_to(22,0);c.curve_to(24,20,20+4*math.sin(t*3+i),34,22,52);c.line_to(-21,52);c.close_path()
        else:c.move_to(-16,0);c.line_to(16,0);c.line_to(28,14);c.line_to(20,22);c.line_to(15,17);c.line_to(16,50);c.line_to(-16,50);c.line_to(-15,17);c.line_to(-20,22);c.line_to(-28,14);c.close_path()
        c.set_source_rgb(*col);c.fill_preserve();ink(c,2.2);c.restore()
def street(t,sun=.10,seed=2,**k):
    img=cached(('stsky',round(sun,2)),lambda:sea(3,sun=sun,sx=.05,hor=.46,cy=6,boats=((-6,150,.8,1,0),)))
    return comp(img,cached(('st',seed),lambda:layer(lambda c:street_bg(c,seed),.4)))
# ---- atolye
def machine(c,t,on=0,dial=1.,press=0,glow=1,lev=0,labels=True):
    """tezgah ustunde; 0,0 = tabla ortasi. dial 0 yavas..1 hizli"""
    br=(.80,.52,.24);dk=(.34,.19,.10)
    def box(x,y,w,h,r=10,col=br):
        rr(c,x,y,w,h,r);g=cr.LinearGradient(x,y,x,y+h);g.add_color_stop_rgb(0,*mix(col,(1,.9,.6),.45));g.add_color_stop_rgb(.35,*col);g.add_color_stop_rgb(1,*mix(col,(.1,.03,.05),.6));c.set_source(g);c.fill_preserve();ink(c,3)
    for k in range(3):
        x=-150+k*52;c.move_to(x,-150);c.curve_to(x,-215-k*8,x+70,-215-k*8,x+70,-150);c.set_source_rgb(*INK);c.set_line_width(17);c.stroke_preserve();c.set_source_rgb(.72,.36,.18);c.set_line_width(11);c.stroke()
    for k in range(2):
        x=105+k*52;box(x-20,-160,40,16,4);c.move_to(x-15,-160);c.line_to(x-15,-196);c.arc(x,-196,15,PI,0);c.line_to(x+15,-160);c.close_path();c.set_source_rgba(1,.75,.35,.35+.35*on*(.6+.4*math.sin(t*20+k)));c.fill_preserve();ink(c,2.5);c.move_to(x,-162);c.line_to(x,-184);c.set_source_rgb(1,.85,.5);c.set_line_width(3);c.stroke()
    box(-190,-152,390,146,16)
    for x in(-176,186):
        for y in(-138,-22):ell(c,x,y,4,4);c.set_source_rgb(*dk);c.fill()
    for k,(x,r) in enumerate(((-128,38),(-52,28))):
        ell(c,x,-92,r+6,r+6);c.set_source_rgb(*dk);c.fill_preserve();ink(c);ell(c,x,-92,r,r);c.set_source_rgb(.96,.91,.79);c.fill_preserve();ink(c,2)
        for j in range(9):a=PI*(.8+1.4*j/8);c.move_to(x+(r-3)*math.cos(a),-92+(r-3)*math.sin(a));c.line_to(x+(r-9)*math.cos(a),-92+(r-9)*math.sin(a));ink(c,2)
        a=PI*(.8+1.4*(.12+.75*on+.04*on*math.sin(t*23+k)));c.move_to(x,-92);c.line_to(x+(r-8)*math.cos(a),-92+(r-8)*math.sin(a));c.set_source_rgb(.8,.12,.08);c.set_line_width(3.5);c.stroke();ell(c,x,-92,4,4);c.set_source_rgb(*INK);c.fill()
    # dugme
    if glow:
        g=cr.RadialGradient(35,-86,8,35,-86,95);gl=glow*(.65+.35*math.sin(t*5));g.add_color_stop_rgba(0,1,.2,.1,.75*gl);g.add_color_stop_rgba(1,1,.1,.05,0);c.set_source(g);ell(c,35,-86,95,95);c.fill()
    ell(c,35,-80,37,33);c.set_source_rgb(*dk);c.fill_preserve();ink(c,3);yb=-88+9*press;ell(c,35,yb+6,28,24);c.set_source_rgb(.45,.03,.03);c.fill_preserve();ink(c,2);ell(c,35,yb,28,23);g=cr.RadialGradient(26,yb-9,3,35,yb,30);g.add_color_stop_rgb(0,1,.72,.6);g.add_color_stop_rgb(.3,.97,.17,.11);g.add_color_stop_rgb(1,.66,.04,.05);c.set_source(g);c.fill_preserve();ink(c,2.4)
    # ayar kolu
    rr(c,92,-122,94,72,8);c.set_source_rgb(.15,.09,.09);c.fill_preserve();ink(c,2.5);rr(c,102,-79,74,7,3);c.set_source_rgb(.9,.8,.6);c.fill()
    x=106+66*dial;rr(c,x-7,-94,14,37,5);c.set_source_rgb(.95,.42,.12);c.fill_preserve();ink(c,2.2)
    if labels:txt(c,'YAVAŞ',117,-103,11,(.6,.95,.6),st=0);txt(c,'HIZLI',163,-103,11,(1,.5,.4),st=0)
    # freni kolu
    c.save();c.translate(-190,-60);c.rotate(.9-1.4*lev);c.move_to(0,0);c.line_to(-78,0);c.set_source_rgb(*INK);c.set_line_width(15);c.set_line_cap(1);c.stroke_preserve();c.set_source_rgb(.65,.62,.6);c.set_line_width(9);c.stroke();ell(c,-82,0,14,14);c.set_source_rgb(.88,.16,.10);c.fill_preserve();ink(c);c.restore();ell(c,-190,-60,13,13);c.set_source_rgb(*dk);c.fill_preserve();ink(c)
BX,BY=880,560
def shop_bg(c):
    g=cr.LinearGradient(0,0,W,0);g.add_color_stop_rgb(0,.17,.17,.18);g.add_color_stop_rgb(.55,.30,.27,.24);g.add_color_stop_rgb(1,.20,.13,.13)
    c.rectangle(0,0,W,H);c.new_sub_path();wx,wy,ww,wh=455,95,280,310;c.move_to(wx,wy+wh);c.line_to(wx,wy+ww/2);c.arc(wx+ww/2,wy+ww/2,ww/2,PI,0);c.line_to(wx+ww,wy+wh);c.close_path();c.set_fill_rule(1);c.set_source(g);c.fill();c.set_fill_rule(0)
    r=rs(5)
    for k in range(16):
        x,y=r.random()*W,r.random()*480
        if 400<x<780:continue
        c.new_path();n=9
        for j in range(n):a=j*2*PI/n;q=(20+30*r.random());c.line_to(x+q*1.4*math.cos(a),y+q*math.sin(a))
        c.close_path();c.set_source_rgba(.52,.37,.26,.28);c.fill()
    c.move_to(wx,wy+wh);c.line_to(wx,wy+ww/2);c.arc(wx+ww/2,wy+ww/2,ww/2,PI,0);c.line_to(wx+ww,wy+wh);c.close_path();c.set_source_rgb(*INK);c.set_line_width(26);c.stroke_preserve();c.set_source_rgb(.50,.29,.17);c.set_line_width(19);c.stroke()
    for x in(wx+ww/3,wx+2*ww/3):c.move_to(x,wy+18);c.line_to(x,wy+wh)
    c.move_to(wx,wy+ww/2);c.line_to(wx+ww,wy+ww/2);c.move_to(wx,wy+ww/2+90);c.line_to(wx+ww,wy+ww/2+90);c.set_source_rgb(.38,.21,.13);c.set_line_width(8);c.stroke()
    rr(c,wx-26,wy+wh-4,ww+52,20,4);c.set_source_rgb(.55,.33,.19);c.fill_preserve();ink(c,3)
    # raf + aletler
    for y in(170,290):
        rr(c,55,y,300,14,3);c.set_source_rgb(.42,.24,.14);c.fill_preserve();ink(c,2.5)
        x=70
        while x<330:
            w=r.randint(14,40);h=r.randint(26,70);col=r.choice([(.62,.24,.16),(.20,.42,.42),(.78,.58,.26),(.45,.42,.40),(.66,.48,.36)]);rr(c,x,y-h,w,h,4);c.set_source_rgb(*mix(col,(.1,.05,.08),.25));c.fill_preserve();ink(c,2);x+=w+r.randint(3,12)
    for k in range(6):
        x=850+k*62;c.move_to(x,60);c.line_to(x,95+k%3*22);c.set_source_rgb(.10,.07,.08);c.set_line_width(8);c.stroke();rr(c,x-14,95+k%3*22,28,20+k%2*16,5);c.set_source_rgb(*[(.55,.52,.5),(.62,.30,.14),(.35,.33,.35)][k%3]);c.fill_preserve();ink(c,2)
    c.rectangle(815,52,390,10);c.set_source_rgb(.45,.26,.15);c.fill_preserve();ink(c,2)
    # zemin
    g=cr.LinearGradient(0,560,0,H);g.add_color_stop_rgb(0,.36,.21,.13);g.add_color_stop_rgb(1,.14,.08,.07);c.rectangle(0,560,W,H-560);c.set_source(g);c.fill();c.set_source_rgba(.05,.02,.03,.7);c.set_line_width(2)
    for k in range(-14,15):c.move_to(640+k*70,560);c.line_to(640+k*150,H);c.stroke()
    c.rectangle(0,548,W,14);c.set_source_rgb(.24,.13,.09);c.fill_preserve();ink(c,2)
def bench(c):
    for x in(640,1150):c.rectangle(x,600,34,130);c.set_source_rgb(.26,.14,.09);c.fill_preserve();ink(c,3)
    c.rectangle(600,556,630,48);g=cr.LinearGradient(0,556,0,604);g.add_color_stop_rgb(0,.66,.40,.22);g.add_color_stop_rgb(.35,.46,.26,.15);g.add_color_stop_rgb(1,.28,.15,.10);c.set_source(g);c.fill_preserve();ink(c,3.2)
def tea(c,x,y,s=1,t=0,sh=0):
    c.save();c.translate(x,y);c.scale(s,s);ell(c,0,0,26,6);c.set_source_rgb(.93,.88,.82);c.fill_preserve();ink(c,2);j=sh*1.2*math.sin(t*46)
    c.move_to(-12+j,-2);c.curve_to(-9+j,-14,-8+j,-20,-14+j,-40);c.line_to(14+j,-40);c.curve_to(8+j,-20,9+j,-14,12+j,-2);c.close_path();c.set_source_rgba(1,.95,.88,.35);c.fill_preserve();ink(c,2.2)
    c.move_to(-11+j,-3);c.curve_to(-8+j,-14,-7+j,-20,-11+j,-31);c.line_to(11+j,-31+sh*math.sin(t*40));c.curve_to(7+j,-20,8+j,-14,11+j,-3);c.close_path();c.set_source_rgb(.76,.22,.06);c.fill()
    a=.42+sh*.10*math.sin(t*52);c.save();c.translate(4+j,-8);c.rotate(a);c.move_to(0,0);c.line_to(0,-52);c.set_source_rgb(*INK);c.set_line_width(5.5);c.set_line_cap(1);c.stroke_preserve();c.set_source_rgb(.85,.85,.88);c.set_line_width(3);c.stroke();c.restore()
    for k in range(3):
        u=(t*.35+k/3)%1;c.move_to(-6+k*6,-44-u*22);c.curve_to(-12+k*6,-52-u*22,k*6,-58-u*22,-6+k*6,-68-u*22);c.set_source_rgba(1,.95,.9,.35*(1-u));c.set_line_width(3);c.stroke()
    c.restore()
def shop(t,draw,cam=(640,360,1),sun=.12,front=None,night=0):
    """cam: merkez x,y, zoom. draw(c): karakter ve makine"""
    x,y,z=cam
    img=cached(('shsky',round(sun,3),night),lambda:sea(3,sun=sun,sx=-.02,hor=.52,cy=14,foc=1.5,night=night,boats=()));bg=cached('shop',lambda:layer(shop_bg,.45));base=cached(('shb',round(sun,3),night),lambda:comp(img,bg))
    M=np.float32([[z,0,(W/2-x*z)*G],[0,z,(H/2-y*z)*G]]);im=cv2.warpAffine(base,M,(PW,PH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    s,c=surf();c.translate(W/2-x*z,H/2-y*z);c.scale(z,z)
    draw(c);im=over(im,s)
    # isik huzmesi
    s,c=surf();c.translate(W/2-x*z,H/2-y*z);c.scale(z,z)
    for k in range(3):
        g=cr.LinearGradient(560,120,220,700);g.add_color_stop_rgba(0,1,.62,.28,.22);g.add_color_stop_rgba(1,1,.5,.2,0);a=470+k*92;c.move_to(a,150);c.line_to(a+70,150);c.line_to(a-260,730);c.line_to(a-420,730);c.close_path();c.set_source(g);c.fill()
    for a,b,d,e in SP[:70]:
        px=180+a*560+10*math.sin(t*.6+b*9);py=130+((b+t*.02*(1+d))%1)*560;c.arc(px,py,1+d*1.4,0,7);c.set_source_rgba(1,.8,.5,.5*e);c.fill()
    return over(im,s)
# ---- dunya
LAND=cv2.morphologyEx(np.load('land.npy'),cv2.MORPH_OPEN,np.ones((4,1),np.uint8)).astype(np.float32)/255;LAND[:26]=0
def wrapx(a):
    w=a.shape[1];k=w//8;u=np.linspace(0,1,k,dtype=np.float32)[None];a=a.copy();e=a[:,-k:].copy();b=a[:,:k][:,::-1];a[:,-k:]=e*(1-u*u*(3-2*u))+b*(u*u*(3-2*u));return a
def mk_tex(pole=0,burn=0):
    h,w=LAND.shape;lat=np.linspace(90,-90,h)[:,None]*np.ones((1,w));lon=np.linspace(-180,180,w)[None]*np.ones((h,1))
    n=cached('en',lambda:wrapx(sum(.5**(i+1)*cv2.resize(np.random.default_rng(20+i).random((6*2**i,12*2**i)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC) for i in range(7))))
    ld=LAND
    dry=np.abs(lat)/70
    veg=np.exp(-(lat/11)**2)+.75*np.exp(-((np.abs(lat)-50)/16)**2);des=np.exp(-((np.abs(lat)-24)/9)**2);sn=1/(1+np.exp(-(np.abs(lat)+ (n-.5)*22-68)/2.5))
    v=np.clip(veg*1.0-des*.55+(n-.5)*1.5,0,1)[...,None]
    land=np.array([.30,.55,.80])*(1-v)+np.array([.16,.42,.22])*v;land=land*(.72+.6*n[...,None]);land=land*(1-sn[...,None])+np.array([.98,.96,.93])*sn[...,None]
    se=np.array([.42,.20,.045])*(.75+.6*n[...,None]);coast=cv2.GaussianBlur(LAND,(0,0),7)[...,None];se=se+np.array([.24,.26,.09])*coast*(1-LAND[...,None])
    if pole>0:
        lim=62-34*pole+(n-.5)*16;wat=1/(1+np.exp(-(np.abs(lat)-lim)/1.3));wat=wat*pole+(1-ld)*(1-pole)*1.0+0;eq=np.exp(-(lat/(4+70*pole))**2)
        bed=np.array([.36,.50,.66])*(.55+.8*n[...,None]);l2=land*ld[...,None]+bed*(1-ld[...,None]);w2=(np.clip(1/(1+np.exp(-(np.abs(lat)-lim)/1.3)),0,1)*ss(0,.25,pole)+(1-ld)*(1-ss(0,.35,pole)*np.clip((lim+3-np.abs(lat))/8,0,1)))
        w2=np.clip(w2,0,1)[...,None];out=l2*(1-w2)+se*w2
    else:out=land*ld[...,None]+se*(1-ld[...,None])
    if pole==0:ic=(1/(1+np.exp(-(lat+(n-.5)*14-77)/1.2)))[...,None];out=out*(1-ic)+np.array([.97,.95,.92])*ic
    return np.clip(out,0,1).astype(np.float32)
def clouds():
    h,w=512,1024;r=np.random.default_rng(3);n=sum(.52**(i+1)*cv2.resize(r.random((5*2**i,9*2**i)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC) for i in range(7));n=(n-n.min())/(n.max()-n.min());return wrapx(np.clip((n-.50)*3.4,0,1).astype(np.float32))
def globe(t,lon0,R=235,cx=640,cy=350,cl=0,tilt=.35,lx=(.75,.30,.58),pole=0,squash=1,night=1,tint=None,stars=True):
    T=cached(('tx',round(pole*24)),lambda:mk_tex(round(pole*24)/24))
    img=np.zeros((PH,PW,3),np.float32);img[:]=(.045,.02,.022)
    if stars:
        def st():
            a=np.zeros((PH,PW,3),np.float32);r=rs(12)
            for k in range(420):x,y,b=r.randrange(W),r.randrange(H),r.random()**3;cv2.circle(a,(int(x*G),int(y*G)),1 if b<.5 else 2,(float(.4+b),float(.35+b*.8),float(.3+b*.75)),-1,cv2.LINE_AA)
            nb=(tex(33,4,3,6)-.42)[...,None]*np.array([.28,.10,.13],np.float32);return a*.8+np.clip(nb,0,1)
        img=img+cached('stars',st)
    yy,xx=np.mgrid[0:PH,0:PW].astype(np.float32)/np.float32(G);x=(xx-cx)/(R*squash);y=-(yy-cy)/(R/squash**.5);r2=x*x+y*y;z=np.sqrt(np.maximum(0,1-r2))
    ct,st_=math.cos(tilt),math.sin(tilt);Y=y*ct+z*st_;Z=-y*st_+z*ct;lat=np.arcsin(np.clip(Y,-1,1));lon=np.arctan2(x,Z)+math.radians(lon0)
    mx_=((lon/(2*PI)+.5)%1)*2047;my=(.5-lat/PI)*1023;tc=cv2.remap(T,mx_.astype(np.float32),my.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
    if cl is not None:
        CL=cached('cl',clouds);k=cv2.remap(CL,(((lon-math.radians(cl))/(2*PI)+.5)%1*1023).astype(np.float32),((.5-lat/PI)*511).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)[...,None]*.82;tc=tc*(1-k)+.97*k
    l=np.array(lx)/np.linalg.norm(lx);d=x*l[0]+y*l[1]+z*l[2];li=np.clip(d*1.25+.12,0,1)[...,None]
    warm=np.exp(-(d/.13)**2)[...,None]*np.array([.05,.16,.42],np.float32);tc2=tc*(li*1.12+.035)+warm*.5*tc
    if night:
        def nl():
            a=np.zeros((1024,2048),np.float32);r=rs(5);n=0
            while n<1500:
                i,j=r.randrange(170,800),r.randrange(2048)
                if LAND[i,j]>.5 and r.random()<math.exp(-((i-300)/160)**2)+.25:cv2.circle(a,(j,i),r.choice([1,1,2]),float(.5+.5*r.random()),-1);n+=1
            return cv2.GaussianBlur(a,(0,0),1.1)
        q=cv2.remap(cached('nl',nl),mx_.astype(np.float32),my.astype(np.float32),cv2.INTER_LINEAR)*np.clip(-d*6,0,1);tc2=tc2+q[...,None]*np.array([.30,.68,1.0],np.float32)*.95
    if tint is not None:tc2=tint(tc2,d,x,y)
    fr=(1-z)[...,None]**2.6;tc2=tc2+fr*np.array([1.0,.60,.28],np.float32)*(.18+.9*li)
    a=np.clip((1-np.sqrt(r2))*R*G*.8+.5,0,1)[...,None];img=img*(1-a)+tc2*a
    rr_=np.sqrt(r2);h=np.where(rr_>1,np.exp(-(rr_-1)*13),0)[...,None]*np.clip((x*l[0]+y*l[1])/np.maximum(rr_,1e-3)*.75+.45,.05,1.2)[...,None];return img+h*np.array([1.0,.56,.24],np.float32)*.62
# ---- sonlandirma
def post(img,i,z=1.02,jx=0,jy=0,bloom=.8,vg=.42,ox=0,oy=0):
    g=cv2.GaussianBlur(cv2.resize(np.maximum(img-.74,0),(PW//4,PH//4)),(0,0),11*G);img=img+cv2.resize(g,(PW,PH))*bloom
    yy,xx=cached('gr',lambda:np.mgrid[0:PH,0:PW].astype(np.float32)/np.float32(G));V=cached(('vg',vg),lambda:(1-vg*(((xx/W-.5)*1.5)**2+((yy/H-.5)*1.25)**2))[...,None]);img=img*V+np.random.default_rng(i).normal(0,.009,(PH,PW,1)).astype(np.float32)
    o=(np.clip(img,0,1)*255).astype(np.uint8);M=np.float32([[z,0,(W/2*(1-z)+jx+ox)*G],[0,z,(H*.5*(1-z)+jy+oy)*G]]);return cv2.warpAffine(o,M,(PW,PH),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
