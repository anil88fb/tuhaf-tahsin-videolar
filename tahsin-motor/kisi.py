import math,cairocffi as cr
PI=math.pi;INK=(.045,.03,.035)
def mix(a,b,t):return tuple(x+(y-x)*t for x,y in zip(a,b))
def ell(c,x,y,rx,ry):c.save();c.translate(x,y);c.scale(rx,ry);c.new_sub_path();c.arc(0,0,1,0,7);c.restore()
def ink(c,w=2.6):c.set_source_rgb(*INK);c.set_line_width(w);c.stroke()
def ik(ax,ay,tx,ty,l1,l2,bend):
    dx,dy=tx-ax,ty-ay;d=max(1e-3,math.hypot(dx,dy));m=l1+l2-.5
    if d>m:tx,ty=ax+dx*m/d,ay+dy*m/d;dx,dy=tx-ax,ty-ay;d=m
    d=max(d,abs(l1-l2)+.5);a=math.acos(max(-1,min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));g=math.atan2(dy,dx)+bend*a
    return ax+l1*math.cos(g),ay+l1*math.sin(g),tx,ty
def limb(c,pts,wd,col,rim):
    c.set_line_cap(cr.LINE_CAP_ROUND);c.set_line_join(cr.LINE_JOIN_ROUND)
    (x0,y0),(x1,y1),(x2,y2)=pts
    def go(d=0):
        c.move_to(x0+d,y0);c.curve_to((x0+2*x1)/3+d,(y0+2*y1)/3,(x2+2*x1)/3+d,(y2+2*y1)/3,x2+d,y2)
    go();c.set_source_rgb(*INK);c.set_line_width(wd+4.6);c.stroke();go();c.set_source_rgb(*mix(col,(0,0,0),.22));c.set_line_width(wd);c.stroke()
    go(wd*.14);c.set_source_rgb(*col);c.set_line_width(wd*.62);c.stroke()
    go(wd*.38);c.set_source_rgba(*rim,.55);c.set_line_width(wd*.13);c.stroke()
def rr2(c,x,y,w,h,r):c.new_sub_path();c.arc(x+w-r,y+r,r,-PI/2,0);c.arc(x+w-r,y+h-r,r,0,PI/2);c.arc(x+r,y+h-r,r,PI/2,PI);c.arc(x+r,y+r,r,PI,1.5*PI);c.close_path()
def caps(c,x0,y0,r0,x1,y1,r1):
    d=math.hypot(x1-x0,y1-y0)
    if d<1e-3:c.new_sub_path();c.arc(x0,y0,max(r0,r1),0,2*PI);return
    a=math.atan2(y1-y0,x1-x0);b=math.acos(max(-1,min(1,(r0-r1)/d)));c.new_sub_path();c.arc(x0,y0,r0,a+b,a-b+2*PI);c.arc(x1,y1,r1,a-b,a+b);c.close_path()
def ik2(ax,ay,tx,ty,l1,l2,sd,up=0):
    """dirsek dogal tarafa: asagi ve disari"""
    best=None
    for b in(-1,1):
        q=ik(ax,ay,tx,ty,l1,l2,b);sc=-q[1] if up else q[1]*1.0+sd*q[0]*.75
        if best is None or sc>best[0]:best=(sc,q)
    return best[1]
def hand(c,x,y,ang,skin,kind,sd=1,sc=1.12):
    """el: avuc + ince parmaklar; sd=-1 sol el (basparmak yonu)"""
    c.save();c.translate(x,y);c.rotate(ang);c.scale(sc,sc)
    up=math.cos(ang)<0
    th=-1 if (sd>0)!=up else 1
    if kind=='open':F=[(5,-5.6,-.42,11.5,2.5),(7,-2.2,-.13,13.5,2.6),(7,1.8,.13,13,2.6),(5.5,5.2,.42,10.5,2.4)];T=(1,6.5*th,1.05*th,9.5,2.7)
    elif kind=='point':F=[(6,-3.6*1,0,16,2.7)];T=(3,5.0*th,.75*th,7,2.6)
    else:F=[(6,-3.8,.10,7.5,2.7),(7,-.6,.10,8,2.8),(6,2.7,.10,7.2,2.7)];T=(1,5.2*th,.55*th,8,2.6)
    P=[(a,b,a+l*math.cos(g),b+l*math.sin(g),r) for a,b,g,l,r in F+[T]]
    for o,col in((1.9,INK),(0,skin)):
        c.set_source_rgb(*col)
        for a,b,e,f_,r in P:caps(c,a,b,r+o,e,f_,r*.88+o);c.fill()
        c.save();c.translate(3.4,0);c.scale(1,.92);c.new_sub_path();c.arc(0,0,7.4+o,0,2*PI);c.restore();c.fill()
    if kind=='point':
        c.set_source_rgb(*INK);c.set_line_width(1.3)
        for k in(-.2,2.6):c.move_to(6,k);c.curve_to(9,k-.6,10,k+.6,10.4,k+1.8);c.stroke()
    elif kind!='open':
        c.set_source_rgba(*INK,.65);c.set_line_width(1.1)
        for k in(-2.2,1.1):c.move_to(8.5,k);c.line_to(13.6,k+.6);c.stroke()
    c.restore()
TAHSIN=dict(head=(.97,.93,.88),hair='diken',hc=(.93,.36,.07),top=(.90,.87,.83),pant=(.17,.17,.23),shoe=(.36,.18,.09),tie=(.03,.42,.43),gl=1)
NERMIN=dict(head=(.97,.88,.80),hair='topuz',hc=(.55,.53,.56),top=(.72,.26,.36),pant=(.42,.20,.36),shoe=(.25,.12,.14),gl=1,skirt=1,apron=1)
RIZA=dict(head=(.93,.80,.68),hair='kasket',hc=(.90,.88,.85),top=(.13,.20,.36),pant=(.14,.14,.18),shoe=(.10,.08,.08),beard=1,badge=1)
COCUK1=dict(head=(.98,.90,.82),hair='kisa',hc=(.22,.13,.09),top=(.86,.62,.12),pant=(.20,.30,.52),shoe=(.8,.8,.8))
COCUK2=dict(head=(.98,.90,.82),hair='kuyruk',hc=(.45,.22,.10),top=(.25,.60,.52),pant=(.55,.25,.40),shoe=(.8,.8,.8))
USUYEN=dict(head=(.93,.88,.85),hair='bere',hc=(.70,.18,.20),top=(.30,.36,.50),pant=(.15,.16,.22),shoe=(.12,.10,.1),scarf=1)
def person(c,x,y,s,L,t=0,d=.25,lean=0,wind=0,aL=(-34,52),aR=(34,52),bL=1,bR=-1,hL='',hR='',walk=None,eye=1,px=0,py=0,brow=0,bt=0,mouth='smile',mo=.5,sweat=0,tilt=0,rim=(1,.68,.38),sh=1,shade=0,hop=0,blink=True,crop=False,only=None,ang=None):
    """d: -1..1 bakis yonu; aL/aR: omuzdan el hedefi; mouth: smile,flat,sad,open,grit,o"""
    dim=lambda k:mix(k,(.10,.07,.16),shade)
    skin,hc,top,pant,shoe=map(dim,(L['head'],L['hc'],L['top'],L['pant'],L['shoe']))
    fl=lambda k:math.sin(t*(11+k*1.9)+k*2.3)
    if blink and (t*.37+s)%1<.035:eye=min(eye,.08)
    c.save();c.translate(x,y);c.scale(s,s)
    if sh and not crop and only is None:ell(c,10,2,58,8);c.set_source_rgba(0,0,0,.36);c.fill()
    c.translate(0,-hop);br=math.sin(t*2.1)*1.1
    hipy=-92
    if not crop and only is None:
        for sd in(-1,1):
            if walk is None:fx=sd*17+lean*-30;fy=-5;k=sd*2
            else:ph=walk+(0 if sd>0 else PI);fx=30*math.sin(ph);fy=-5-max(0,math.cos(ph))*17
            kx,ky,ex,ey=ik(sd*10,hipy,fx,fy-6,46,46,-1 if walk is not None else -.25*sd)
            limb(c,[(sd*10,hipy),(kx,ky),(ex,ey)],20 if not L.get('skirt') else 13,pant if not L.get('skirt') else skin,rim)
            q=1 if (d>=0 or walk is not None) else -1
            if walk is None and abs(d)<.5:q=sd
            c.move_to(fx-9*q,fy-9);c.line_to(fx+7*q,fy-9);c.curve_to(fx+20*q,fy-6,fx+22*q,fy+5,fx+18*q,fy+5);c.line_to(fx-9*q,fy+5);c.close_path();c.set_source_rgb(*shoe);c.fill_preserve();ink(c,2.4)
    c.translate(0,hipy);c.rotate(lean)
    Sx,Sy=27,-74+br;off=d*3
    sw=math.sin(t*1.7+s)*1.6
    def arm(sd):
        T=aL if sd<0 else aR;hk=hL if sd<0 else hR
        rest=T[1]>=46 and abs(T[0])<=50
        T=(sd*9+(T[0]-sd*34)*.35+sw*sd*.5,69+sw*.3) if rest else T
        ax,ay=sd*24+off,-73+br
        kx,ky,ex,ey=ik2(ax,ay,sd*27+off+T[0],-74+br+T[1],37,35,sd,(bL if sd<0 else bR)==2)
        fa=math.atan2(ey-ky,ex-kx);R0,R1,R2=9.6,7.7,5.7
        wx,wy=ex-3*math.cos(fa),ey-3*math.sin(fa)
        ha=fa if not rest else fa*.5+PI*.25
        if ang is not None and hk=='point':ha=ang
        hand(c,ex+2*math.cos(fa),ey+2*math.sin(fa),ha,skin,hk,sd)
        dk=mix(top,(.10,.05,.16),.30)
        c.set_source_rgb(*INK)
        caps(c,ax,ay,R0+2.4,kx,ky,R1+2.4);c.fill();caps(c,kx,ky,R1+2.4,wx,wy,R2+2.4);c.fill()
        c.set_source_rgb(*dk);caps(c,ax,ay,R0,kx,ky,R1);c.fill();caps(c,kx,ky,R1,wx,wy,R2);c.fill()
        # isikli taraf
        for x0,y0,r0,x1,y1,r1 in((ax,ay,R0,kx,ky,R1),(kx,ky,R1,wx,wy,R2)):
            g=math.atan2(y1-y0,x1-x0);nx,ny=-math.sin(g),math.cos(g)
            if nx*.8-ny*.6<0:nx,ny=-nx,-ny
            c.save();caps(c,x0,y0,r0,x1,y1,r1);c.clip()
            c.set_source_rgb(*top);caps(c,x0+nx*r0*.32,y0+ny*r0*.32,r0*.86,x1+nx*r1*.32,y1+ny*r1*.32,r1*.86);c.fill()
            c.set_source_rgba(*rim,.55);c.set_line_width(r1*.34);c.move_to(x0+nx*r0*.88,y0+ny*r0*.88);c.line_to(x1+nx*r1*.88,y1+ny*r1*.88);c.stroke();c.restore()
        # omuz govdeye karissin
        TG=cr.LinearGradient(-32,0,36,0);TG.add_color_stop_rgb(0,*mix(top,(.12,.08,.18),.42));TG.add_color_stop_rgb(.5,*top);TG.add_color_stop_rgb(1,*mix(top,rim,.42));c.set_source(TG);c.new_sub_path();c.arc(ax-sd*4.5,ay+3,R0+.2,0,2*PI);c.fill()
        # dirsek kirisigi
        g=math.atan2(ky-ay,kx-ax);bend=abs(math.sin((fa-g)/1))
        if bend>.25:
            c.set_source_rgba(*mix(top,(.1,.05,.12),.75),.6);c.set_line_width(1.3);m=(g+fa)/2+PI/2;q=1 if math.sin(fa-g)>0 else -1
            ix,iy=kx+q*math.cos(m)*(R1-.5),ky+q*math.sin(m)*(R1-.5)
            for v in(-.38,.38):c.move_to(ix,iy);c.line_to(ix-q*math.cos(m+v)*7,iy-q*math.sin(m+v)*7);c.stroke()
        # manset
        c.save();c.translate(wx,wy);c.rotate(fa);rr2(c,-4.6,-R2-1.7,7,2*R2+3.4,2.2);c.set_source_rgb(*mix(top,(1,1,1),.35));c.fill_preserve();ink(c,1.9);c.restore()
    if only is not None:arm(only);c.restore();return
    far=-1 if d>=0 else 1
    arm(far)
    # kravat ruzgarda arkaya
    if L.get('skirt'):
        c.move_to(-25,-14);c.curve_to(-36,10,-40+wind*8,34,-37+wind*16,56);c.line_to(37+wind*22,56+3*fl(1)*wind);c.curve_to(38+wind*8,30,34,8,25,-14);c.close_path();c.set_source_rgb(*pant);c.fill_preserve();ink(c)
    w2=wind*5
    c.move_to(-29+off,-82+br);c.curve_to(-35,-55,-28,-20,-25,4);c.line_to(26,4);c.curve_to(30+w2+2*wind*fl(1),-20,36+w2*1.7+3*wind*fl(2),-55,29+off,-82+br);c.curve_to(14+off,-94+br,-14+off,-94+br,-29+off,-82+br);c.close_path()
    g=cr.LinearGradient(-32,0,36,0);g.add_color_stop_rgb(0,*mix(top,(.12,.08,.18),.42));g.add_color_stop_rgb(.5,*top);g.add_color_stop_rgb(1,*mix(top,rim,.42));c.set_source(g);c.fill_preserve();ink(c,2.8)
    c.set_source_rgba(*mix(top,(.1,.05,.12),.72),.5);c.set_line_width(1.5)
    for k in range(5):
        yy=-62+k*13;o=1.8*wind*fl(k);q=-1 if k%2 else 1;c.move_to(q*26,yy+o);c.curve_to(q*17,yy+4,q*10,yy+5-o,q*(4+k),yy+9);c.stroke()
    if L.get('apron'):
        c.move_to(-17+off,-58);c.line_to(17+off,-58);c.line_to(25+wind*8,38);c.line_to(-25+wind*8,38);c.close_path();c.set_source_rgb(*dim((.93,.88,.78)));c.fill_preserve();ink(c,2)
    if L.get('badge'):
        c.move_to(off,-84+br);c.line_to(off*1.5,2);ink(c,1.8)
        for k in range(3):ell(c,off+7,-62+k*20,2.6,2.6);c.set_source_rgb(*dim((.95,.76,.3)));c.fill()
    if L.get('tie'):
        c.move_to(-13+off*1.6,-88+br);c.line_to(off*2,-76+br);c.line_to(13+off*2,-88+br);c.set_source_rgb(*mix(top,(1,1,1),.35));c.set_line_width(6);c.stroke_preserve();ink(c,1.4)
        c.set_source_rgb(*dim(L['tie']));bx=off*2;ell(c,bx,-77+br,5.4,5);c.fill_preserve();ink(c,1.8)
        c.set_source_rgb(*dim(L['tie']));n=9;P=[]
        for k in range(n+1):
            u=k/n;P.append((bx+u*58*wind*(1 if wind>=0 else 1)+off*u*.6,-75+br+u*(56*(1-min(1,abs(wind))*.95))+5*abs(wind)*math.sin(t*16-k*.9)*u))
        c.move_to(P[0][0],P[0][1])
        nx=lambda k:(0,1) if abs(wind)>.55 else (1,0)
        for k in range(1,n+1):a=nx(k);w=4+3.5*k/n;c.line_to(P[k][0]+a[0]*w,P[k][1]+a[1]*w)
        c.line_to(P[n][0]+(8 if abs(wind)>.55 else 0),P[n][1]+(0 if abs(wind)>.55 else 9))
        for k in range(n,0,-1):a=nx(k);w=4+3.5*k/n;c.line_to(P[k][0]-a[0]*w,P[k][1]-a[1]*w)
        c.close_path();c.set_source_rgb(*dim(L['tie']));c.fill_preserve();ink(c,2)
    if L.get('scarf'):
        ell(c,off,-86+br,25,9);c.set_source_rgb(*dim((.85,.55,.2)));c.fill_preserve();ink(c,2.2)
    c.rectangle(-25,-1,51,6);c.set_source_rgb(*dim((.15,.08,.06)))
    if not L.get('skirt'):c.fill()
    else:c.new_path()
    arm(-far)
    # bas
    c.translate(off*1.7,-122+br);c.rotate(tilt-lean*.45);R=38;hx=d*13
    def hair_back():
        if L['hair']=='topuz':ell(c,-d*8,-42,17,15);c.set_source_rgb(*hc);c.fill_preserve();ink(c)
        if L['hair']=='kuyruk':
            for q in(-1,1):ell(c,q*41+wind*8,-4+4*fl(3)*wind,10,17);c.set_source_rgb(*hc);c.fill_preserve();ink(c)
    hair_back()
    for q in(-1,1):
        if q*d<.55:ell(c,q*(R-1)-d*4,3,6,8);c.set_source_rgb(*mix(skin,(.6,.3,.2),.12));c.fill_preserve();ink(c,2.2)
    ell(c,0,0,R,R);g=cr.RadialGradient(16,-8,6,3,0,R*1.18);g.add_color_stop_rgb(0,*mix(skin,(1,.93,.82),.5));g.add_color_stop_rgb(.6,*skin);g.add_color_stop_rgb(1,*mix(skin,(.33,.18,.28),.42));c.set_source(g);c.fill_preserve();ink(c,3)
    c.save();ell(c,0,0,R-1.5,R-1.5);c.clip();ell(c,-6,0,R+1,R+3);c.set_fill_rule(cr.FILL_RULE_EVEN_ODD);c.rectangle(-60,-60,120,120);c.set_source_rgba(*rim,.45);c.fill();c.restore();c.set_fill_rule(cr.FILL_RULE_WINDING)
    if L.get('beard'):
        c.move_to(-R+3,4);c.curve_to(-R,30,-16,48,hx*.6,48);c.curve_to(18,48,R,30,R-3,4);c.curve_to(R-10,14,18+hx*.5,13,hx,13);c.curve_to(-18+hx*.5,13,-R+10,14,-R+3,4);c.close_path();c.set_source_rgb(*hc);c.fill_preserve();ink(c,2.4)
    # gozler
    ey=-3;er=11.5
    for q in(-1,1):
        X=hx+q*13.5;sq=1-.18*max(0,q*d)
        if eye>.12:
            ell(c,X,ey,er*sq*.92,er*min(1.25,.35+.72*eye));c.set_source_rgb(1,1,1);c.fill_preserve();ink(c,1.6)
            pr=4.6 if eye<1.15 else 3.3;ell(c,X+px*4.6,ey+py*4.6,pr,pr*1.12);c.set_source_rgb(.06,.04,.05);c.fill();ell(c,X+px*4.6+1.5,ey+py*4.6-1.8,1.4,1.4);c.set_source_rgb(1,1,1);c.fill()
        else:c.move_to(X-8,ey);c.curve_to(X-4,ey+5,X+4,ey+5,X+8,ey);ink(c,2.6)
        if L.get('gl'):ell(c,X,ey,er*sq+3.4,er+4.2);c.set_source_rgba(1,1,1,.08);c.fill_preserve();c.set_source_rgb(.07,.05,.06);c.set_line_width(3.1);c.stroke()
        by=ey-19-3*brow;c.move_to(X-8,by+q*bt*5);c.line_to(X+8,by-q*bt*5);c.set_line_cap(cr.LINE_CAP_ROUND);c.set_source_rgb(*mix(hc,(0,0,0),.45));c.set_line_width(4);c.stroke()
    if L.get('gl'):
        c.move_to(hx-1.5,ey-2);c.line_to(hx+1.5,ey-2)
        for q in(-1,1):c.move_to(hx+q*(13.5+er+3),ey-1);c.line_to(q*(R-1),ey-1)
        c.set_source_rgb(.07,.05,.06);c.set_line_width(3);c.stroke()
    c.move_to(hx*1.35-1,ey+7);c.curve_to(hx*1.35+6*(1 if d>=0 else -1),ey+12,hx*1.35+4*(1 if d>=0 else -1),ey+14,hx*1.35-1,ey+13.5);ink(c,2)
    mx,my=hx*1.1,21
    if mouth=='open' or mouth=='o':
        rx=(9 if mouth=='open' else 5.5);ry=3+10*mo
        ell(c,mx,my+2,rx,ry);c.set_source_rgb(.26,.06,.07);c.fill_preserve();c.save();c.clip();ell(c,mx,my+2+ry*.9,rx*.8,ry*.6);c.set_source_rgb(.85,.35,.32);c.fill()
        if mouth=='open':c.rectangle(mx-10,my-ry-1,20,4.5);c.set_source_rgb(1,1,1);c.fill()
        c.restore();ell(c,mx,my+2,rx,ry);ink(c,2.3)
    elif mouth=='grit':
        c.rectangle(mx-10,my-3,20,8.5);c.set_source_rgb(1,1,1);c.fill_preserve();ink(c,2.2)
        for k in(-5,0,5):c.move_to(mx+k,my-3);c.line_to(mx+k,my+5.5)
        c.move_to(mx-10,my+1.2);c.line_to(mx+10,my+1.2);ink(c,1.2)
    elif mouth=='laugh':
        c.move_to(mx-12,my-3);c.line_to(mx+12,my-3);c.curve_to(mx+11,my+13,mx-11,my+13,mx-12,my-3);c.close_path();c.set_source_rgb(.30,.07,.08);c.fill_preserve();ink(c,2.3);c.rectangle(mx-10,my-2,20,4);c.set_source_rgb(1,1,1);c.fill()
    else:
        k={'smile':7,'flat':0,'sad':-7}[mouth];c.move_to(mx-10,my+(-k*.3));c.curve_to(mx-4,my+k,mx+4,my+k,mx+10,my+(-k*.3));ink(c,2.8)
    if sweat:
        for k in range(3):
            u=(t*.6+k*.37)%1;X=(-1 if k%2 else 1)*(27+k*3);Y=-24+u*34;c.move_to(X,Y-6);c.curve_to(X+5,Y+1,X+3,Y+5,X,Y+5);c.curve_to(X-3,Y+5,X-5,Y+1,X,Y-6);c.set_source_rgba(.62,.85,1,.9*sweat*(1-u*.5));c.fill_preserve();c.set_source_rgba(.1,.2,.3,.6);c.set_line_width(1);c.stroke()
    # sac
    h=L['hair'];g=cr.LinearGradient(-40,0,44,0);g.add_color_stop_rgb(0,*mix(hc,(.12,.03,.08),.5));g.add_color_stop_rgb(.6,*hc);g.add_color_stop_rgb(1,*mix(hc,(1,.85,.45),.5))
    if h=='diken':
        n=9;A0,A1=1.06,1.94
        pt=[((R-1)*math.cos(PI*(A0+(A1-A0)*k/n)),(R-1)*math.sin(PI*(A0+(A1-A0)*k/n))) for k in range(n+1)]
        c.move_to(-R+1,-1);c.line_to(*pt[0])
        for k in range(n):
            a=PI*(A0+(A1-A0)*(k+.5)/n);r=R+17+6*math.sin(k*2.4)
            c.line_to(r*math.cos(a)+wind*(17+5*fl(k)),r*math.sin(a)+abs(wind)*(6+2*fl(k+3))+.8*math.sin(t*2+k));c.line_to(*pt[k+1])
        c.line_to(R-1,-1)
        for k in range(6):c.line_to(R-5-(2*R-10)*(k+.5)/6+hx*.3,-15-4*(k%2)+wind*2);c.line_to(R-5-(2*R-10)*(k+1)/6+hx*.3,-27)
        c.close_path();c.set_source(g);c.fill_preserve();ink(c,2.8)
    elif h=='kasket':
        c.move_to(-R-3,-12);c.curve_to(-R-9,-52,R+9,-52,R+3,-12);c.close_path();c.set_source_rgb(*dim((.12,.17,.30)));c.fill_preserve();ink(c)
        c.move_to(-R-1+hx*.3,-15);c.curve_to(-20+hx,-4,20+hx,-4,R+1+hx*.3,-15);c.curve_to(20,-21,-20,-21,-R-1+hx*.3,-15);c.close_path();c.set_source_rgb(.06,.06,.08);c.fill_preserve();ink(c);ell(c,hx*.8,-28,6,6);c.set_source_rgb(*dim((.95,.76,.3)));c.fill_preserve();ink(c,1.5)
    elif h=='bere':
        c.move_to(-R-2,-10);c.curve_to(-R-4,-54,R+4,-54,R+2,-10);c.close_path();c.set_source_rgb(*hc);c.fill_preserve();ink(c);c.rectangle(-R-4,-18,2*R+8,11);c.set_source_rgb(*mix(hc,(1,1,1),.25));c.fill_preserve();ink(c);ell(c,0,-50,9,9);c.set_source_rgb(.95,.93,.9);c.fill_preserve();ink(c,2)
    else:
        c.move_to(-R-1,2);c.curve_to(-R-7,-48,R+7,-48,R+1,2);c.curve_to(R-6,-16,R*.4+hx*.4,-20,hx*.6,-26);c.curve_to(-R*.4,-20,-R+6,-14,-R-1,2);c.close_path();c.set_source(g);c.fill_preserve();ink(c)
    c.restore()
