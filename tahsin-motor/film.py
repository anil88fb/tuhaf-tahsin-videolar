import ctypes as C,numpy as np,cv2,cairocffi as cr,math,sys,random,subprocess,os
W,H,FPS,DUR=1280,720,24,13.6
G=float(os.environ.get('OLCEK','1.5'));PW,PH=int(W*G),int(H*G)
L=C.CDLL('./sea.so');f=C.c_float
L.hgt.restype=f;L.hgt.argtypes=[f,f];L.setp.argtypes=[f]*6
HOR,CY,ZF=.47,7.0,1.05
ss=lambda a,b,x:(lambda k:k*k*(3-2*k))(min(1,max(0,(x-a)/(b-a))))
STOP=2.15
def surf():
    s=cr.ImageSurface(cr.FORMAT_ARGB32,PW,PH);c=cr.Context(s);c.scale(G,G);return s,c
def arr(s):return np.frombuffer(s.get_data(),np.uint8).reshape(PH,PW,4).astype(np.float32)/255
def over(img,s,m=None):
    a=arr(s);al=a[...,3:4];rgb=a[...,:3]
    if m is not None: al=al*m[...,None];rgb=rgb*m[...,None]
    return img*(1-al)+rgb*al
def skyline():
    s,c=surf();y0=HOR*H+3;r=random.Random(4)
    def hill(col,base,amp,seed,build):
        q=random.Random(seed);ph=[q.random()*6 for _ in range(4)]
        g=lambda x:base+amp*(.5*math.sin(x/210+ph[0])+.3*math.sin(x/90+ph[1])+.15*math.sin(x/37+ph[2]))
        c.set_source_rgba(*col);c.move_to(0,y0)
        for x in range(0,W+4,4):c.line_to(x,y0-max(2,g(x)))
        c.line_to(W,y0);c.fill()
        x=0
        while x<W:
            w=q.randint(5,13);h=q.randint(3,build)
            c.rectangle(x,y0-max(2,g(x))-h,w,h+14);c.fill()
            if q.random()<.25:c.rectangle(x+w*.4,y0-max(2,g(x))-h-4,1.2,5);c.fill()
            x+=w+q.randint(0,3)
        return g
    hill((.63,.33,.21,1),26,16,2,9)
    g=hill((.40,.20,.17,1),17,13,8,11)
    def mosque(x,k):
        y=y0-g(x)-4;c.set_source_rgba(.30,.15,.14,1)
        c.arc(x,y-8*k,13*k,math.pi,0);c.fill();c.rectangle(x-19*k,y-9*k,38*k,20*k);c.fill()
        for dx in(-9,9):c.arc(x+dx*1.3*k,y-6*k,6*k,math.pi,0);c.fill()
        c.rectangle(x-.6,y-26*k,1.2,6*k);c.fill()
        for dx in(-26,26):
            c.rectangle(x+dx*k-1.3*k,y-38*k,2.6*k,48*k);c.fill();c.move_to(x+dx*k-1.8*k,y-38*k);c.line_to(x+dx*k,y-49*k);c.line_to(x+dx*k+1.8*k,y-38*k);c.fill()
            c.rectangle(x+dx*k-2.2*k,y-27*k,4.4*k,1.8*k);c.fill()
    mosque(250,1.35);mosque(1130,.95)
    # asma kopru
    c.set_source_rgba(.27,.13,.13,1);a,b,ty,dk=520,985,y0-92,y0-26
    for x in(a,b):
        for d in(-4,4):c.rectangle(x+d-1.6,ty,3.2,y0-ty);c.fill()
        for yy in(ty+2,ty+30,ty+58):c.rectangle(x-5,yy,10,2.6);c.fill()
    c.rectangle(330,dk,860,3.2);c.fill();c.set_line_width(1.7)
    cab=lambda x:ty+(dk-ty-5)*(1-((x-(a+b)/2)/((b-a)/2))**2)
    c.move_to(a,ty)
    for x in range(a,b+1,5):c.line_to(x,cab(x))
    c.stroke();c.move_to(a,ty);c.line_to(345,dk);c.move_to(b,ty);c.line_to(1175,dk);c.stroke();c.set_line_width(.6)
    for x in range(a+12,b,12):c.move_to(x,cab(x));c.line_to(x,dk)
    c.stroke();return s
SKY=skyline()
def proj(x,y,z):return W/2+x/z*ZF*H, HOR*H-(y-CY)/z*ZF*H
def boat(c,x,y,k,ang,ferry):
    c.save();c.translate(x,y);c.rotate(ang);c.scale(k,k)
    if ferry:
        c.move_to(-50,-9);c.line_to(52,-11);c.line_to(43,7);c.line_to(-44,7);c.close_path();c.set_source_rgb(.13,.09,.10);c.fill()
        c.rectangle(-48,-12,99,3);c.set_source_rgb(.85,.62,.42);c.fill()
        for(x0,y0,w,h)in((-40,-22,78,11),(-30,-32,56,10),(8,-40,15,8)):
            c.rectangle(x0,y0,w,h);c.set_source_rgb(.63,.48,.38);c.fill();c.rectangle(x0,y0,w,1.6);c.set_source_rgb(1,.80,.55);c.fill()
            c.set_source_rgb(.18,.12,.13)
            for q in range(int(w//7)):c.rectangle(x0+3+q*7,y0+4,4,3.6);c.fill()
        c.move_to(-12,-32);c.line_to(-10,-50);c.line_to(0,-50);c.line_to(1,-32);c.set_source_rgb(.72,.36,.14);c.fill();c.rectangle(-10.5,-50,11,4);c.set_source_rgb(.1,.07,.08);c.fill()
        c.set_source_rgb(.15,.1,.1);c.rectangle(32,-44,1.3,24);c.fill()
    else:
        c.move_to(-20,-7);c.curve_to(-5,-1,8,-2,22,-10);c.line_to(15,6);c.line_to(-16,6);c.close_path();c.set_source_rgb(.20,.12,.11);c.fill()
        c.rectangle(-10,-15,12,11);c.set_source_rgb(.62,.42,.30);c.fill();c.rectangle(6,-30,1.2,26);c.set_source_rgb(.15,.1,.1);c.fill()
    c.restore()
def quay(c):
    y=H*.80;g=cr.LinearGradient(0,y,0,H);g.add_color_stop_rgb(0,.20,.125,.095);g.add_color_stop_rgb(1,.045,.035,.045);c.rectangle(0,y,W,H-y);c.set_source(g);c.fill()
    g=cr.RadialGradient(900,y,10,900,y+30,520);g.add_color_stop_rgba(0,1,.55,.22,.50);g.add_color_stop_rgba(1,1,.5,.2,0);c.rectangle(0,y,W,H-y);c.set_source(g);c.fill()
    c.set_source_rgba(.02,.015,.02,.75);c.set_line_width(2)
    for k in(.12,.30,.56):
        c.move_to(0,y+(H-y)*k);c.line_to(W,y+(H-y)*k);c.stroke()
    q=random.Random(3);rows=[0,.12,.30,.56,1]
    for r in range(4):
        for i in range(-14,15):
            X=i*120+(r%2)*60;a=y+(H-y)*rows[r];b=y+(H-y)*rows[r+1];fa=.62+rows[r]*.6;fb=.62+rows[r+1]*.6
            c.move_to(640+X*fa,a);c.line_to(640+X*fb,b);c.stroke()
            if q.random()<.45:
                c.save();c.move_to(640+X*fa,a+1);c.line_to(640+(X+120)*fa,a+1);c.line_to(640+(X+120)*fb,b);c.line_to(640+X*fb,b);c.close_path();c.set_source_rgba(1,.6,.3,q.random()*.07);c.fill();c.restore();c.set_source_rgba(.02,.015,.02,.75)
    c.rectangle(0,y-5,W,6);c.set_source_rgb(.34,.20,.13);c.fill();c.rectangle(0,y-6,W,1.6);c.set_source_rgb(.95,.58,.30);c.fill()
    for x in(180,1030):
        c.save();c.translate(x,y+26);c.scale(1.15,1.15)
        c.save();c.scale(1,.22);c.arc(0,30,50,0,7);c.restore();c.set_source_rgba(0,0,0,.45);c.fill()
        c.move_to(-22,8);c.curve_to(-14,-6,-14,-20,-20,-32);c.line_to(20,-32);c.curve_to(14,-20,14,-6,22,8);c.close_path()
        g=cr.LinearGradient(-22,0,22,0);g.add_color_stop_rgb(0,.06,.05,.06);g.add_color_stop_rgb(.7,.17,.12,.11);g.add_color_stop_rgb(1,.85,.47,.22);c.set_source(g);c.fill()
        c.save();c.scale(1,.34);c.arc(0,-98,31,0,7);c.restore();c.set_source(g);c.fill();c.restore()
def tahsin(c,t,w):
    # w: ruzgar 0..1 ; arkadan gorunus
    fl=lambda k,s=1:math.sin(t*(9+k*1.7)*s+k*2.1)
    c.save();c.translate(400,H*.925);c.scale(1.32,1.32);lean=-.17*w+.012*math.sin(t*13)*w
    c.save();c.scale(1,.16);c.arc(18,0,62,0,7);c.restore();c.set_source_rgba(0,0,0,.5);c.fill()
    c.rotate(lean*.55);INK=(.035,.028,.035)
    def limb(p,wd,col,rim=True):
        c.set_line_cap(cr.LINE_CAP_ROUND);c.set_line_join(cr.LINE_JOIN_ROUND)
        def go(dx=0):
            c.move_to(p[0][0]+dx,p[0][1]);c.curve_to(p[1][0]+dx,p[1][1],p[1][0]+dx,p[1][1],p[2][0]+dx,p[2][1])
        go();c.set_source_rgb(*INK);c.set_line_width(wd+4);c.stroke();go();c.set_source_rgb(*col);c.set_line_width(wd);c.stroke()
        if rim:go(wd*.42);c.set_source_rgba(1,.62,.30,.55);c.set_line_width(wd*.1);c.stroke()
    limb([(-10,-88),(-20-6*w,-50),(-21-13*w,-6)],19,(.09,.085,.11));limb([(12,-88),(17+4*w,-46),(20+12*w,-6)],19,(.09,.085,.11))
    for x in(-24-13*w,17+12*w):
        c.move_to(x-8,-10);c.line_to(x+11,-10);c.curve_to(x+15,-2,x+13,4,x+11,4);c.line_to(x-9,4);c.close_path();c.set_source_rgb(.20,.10,.06);c.fill_preserve();c.set_source_rgb(*INK);c.set_line_width(2);c.stroke()
    c.translate(0,-88);c.rotate(lean);
    # kravat savrulur
    if w>.05:
        c.move_to(14,-76)
        for k in range(1,9):c.line_to(14+k*9*w,-76+k*4*(1-w)+5*w*math.sin(t*17-k*.8)*(k/8)+k*1.2)
        c.set_source_rgb(.03,.27,.28);c.set_line_width(9);c.stroke()
    # govde
    b=5*w
    c.move_to(-24,-84);c.curve_to(-31,-50,-27,-20,-22,3);c.line_to(23,3);c.curve_to(30+b+3*w*fl(1),-20,31+b*2+4*w*fl(2),-50,25,-84);c.curve_to(10,-93,-10,-93,-24,-84);c.close_path()
    g=cr.LinearGradient(-30,0,36,0);g.add_color_stop_rgb(0,.30,.27,.31);g.add_color_stop_rgb(.55,.50,.43,.42);g.add_color_stop_rgb(.85,.80,.60,.46);g.add_color_stop_rgb(1,1,.80,.55)
    c.set_source(g);c.fill_preserve();c.set_source_rgb(*INK);c.set_line_width(2.6);c.stroke()
    c.set_source_rgba(.16,.12,.16,.55);c.set_line_width(1.7)
    for k in range(6):
        y=-72+k*13;o=2.5*w*fl(k);c.move_to(-20+k%2*9,y+o);c.curve_to(-6,y+5+o,8,y+1-o,19-k%3*4,y+7-o);c.stroke()
    c.rectangle(-22,-1,45,6);c.set_source_rgb(.13,.07,.05);c.fill()
    limb([(-24,-78),(-44-8*w,-52-8*w),(-38-22*w,-24-34*w)],12,(.42,.36,.37),False);limb([(25,-78),(43+4*w,-52),(38+13*w,-20-12*w)],12,(.70,.54,.43))
    for x,y in((-38-22*w,-20-36*w),(39+14*w,-15-12*w)):
        c.arc(x,y,6.6,0,7);c.set_source_rgb(.72,.62,.55);c.fill_preserve();c.set_source_rgb(*INK);c.set_line_width(2);c.stroke()
    c.rectangle(-5,-97,10,13);c.set_source_rgb(.55,.47,.44);c.fill()
    # kafa
    c.translate(0,-120);c.rotate(.05*math.sin(t*1.3)-.05*w);c.arc(0,0,33,0,7)
    g=cr.RadialGradient(22,-6,4,2,0,40);g.add_color_stop_rgb(0,1,.86,.66);g.add_color_stop_rgb(.55,.72,.62,.58);g.add_color_stop_rgb(1,.42,.37,.41);c.set_source(g);c.fill_preserve();c.set_source_rgb(*INK);c.set_line_width(3);c.stroke()
    for sx in(-1,1):
        c.move_to(sx*32,-3);c.line_to(sx*37,-1);c.set_line_width(4);c.stroke()
    # sac (dikenli)
    n=9;pts=[]
    for k in range(n+1):
        a=math.pi*(1.02+.96*k/n);pts.append((34*math.cos(a),34*math.sin(a)))
    def hair():
        c.move_to(-35,7);c.line_to(*pts[0])
        for k in range(n):
            a=math.pi*(1.02+.96*(k+.5)/n);r=54+5*math.sin(k*2.4)
            tx=r*math.cos(a)+w*(15+5*fl(k));ty=r*math.sin(a)+w*(5+2*fl(k+3));c.line_to(tx,ty);c.line_to(*pts[k+1])
        c.line_to(35,7)
        for k in range(7):c.line_to(35-10*(k+.5)+w*3,17+3*(k%2)+w*fl(k));c.line_to(35-10*(k+1),6)
        c.close_path()
    hair();g=cr.LinearGradient(-40,0,48,0);g.add_color_stop_rgb(0,.42,.12,.03);g.add_color_stop_rgb(.6,.83,.30,.06);g.add_color_stop_rgb(1,1,.66,.22);c.set_source(g);c.fill_preserve();c.set_source_rgb(*INK);c.set_line_width(2.8);c.stroke()
    c.set_source_rgba(.35,.09,.02,.5);c.set_line_width(1.6)
    for k in range(7):c.move_to(-24+k*8,8);c.line_to(-21+k*7.4+w*3,-20-3*(k%3));c.stroke()
    c.restore()
R=random.Random(9)
SP=[(R.random(),R.random(),R.random(),R.random())for _ in range(520)]
def frame(i):
    t=i/FPS
    tt=min(t,STOP);sun=.150-.030*tt/STOP;w=ss(2.5,5.2,t);wt=max(0,t-STOP);wt=wt*wt/(wt+1.2)
    A=36*ss(4.0,10.6,t)**1.05;XF=-190+470*ss(3.6,9.8,t);SX=.315
    slow=t if t<STOP else STOP+(t-STOP)
    L.setp(slow,wt,A,XF,SX,sun)
    img=np.empty((H,W,3),np.float32);m=np.empty((H,W),np.float32)
    L.render(W,H,f(HOR),f(CY),img.ctypes.data_as(C.c_void_p),m.ctypes.data_as(C.c_void_p))
    img=img[...,::-1].copy();m=cv2.GaussianBlur(m,(3,3),0)
    img=1-np.exp(-img*1.45)
    img=over(img,SKY,1-m)
    s,c=surf()
    for x0,z,k,fr,ph in((-58,104,1.0,1,0),(-105,96,.85,0,1.7),(-20,120,.9,0,3.1)):
        x=x0+(46*max(0,wt-1.1)*.27 if A>.5 else 0)+t*.5
        y=L.hgt(x,z);y2=L.hgt(x+5,z);X,Y=proj(x,y,z);X2,Y2=proj(x+5,y2,z)
        ang=math.atan2(Y2-Y,X2-X)*.8+.05*math.sin(t*1.6+ph)+(.16*math.sin(t*2.3+ph))*min(1,A/15)
        boat(c,X,Y-1,k*104/z*(1.25 if fr else 1.1),ang,fr)
    img=over(img,s)
    # serpinti
    if A>2:
        lay=np.zeros((H//2,W//2),np.float32);k=min(1,A/26)
        for a,b,d,e in SP[:int(520*k)]:
            life=(t*(.55+.5*d)+a)%1;x=(-170+340*b)+46*.25*life*3;z=104+10*e
            h=L.hgt(x,z)
            if h<6:continue
            X,Y=proj(x+life*26,h+4*life-9*life*life*d+1,z);r=int(2+9*life*(1+e))
            if 0<X<W and 0<Y<H:cv2.circle(lay,(int(X/2),int(Y/2)),r,float(1.0*(1-life)),-1)
        lay=cv2.GaussianBlur(lay,(0,0),4.5);lay=cv2.resize(lay,(W,H));a=np.clip(lay,0,.9)[...,None]
        img=img*(1-a)+np.array([.50,.66,.86],np.float32)*a
        # taban sisi
        yy=np.arange(H,dtype=np.float32)[:,None];fog=np.exp(-((yy-H*.735)/38)**2)*.42*k
        n=cv2.resize(np.random.default_rng(i//3).random((9,20)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
        fog=(fog*(.75+.0*n))[...,None];img=img*(1-fog)+np.array([.36,.50,.68],np.float32)*fog
    s,c=surf();quay(c);tahsin(c,t,w);img=over(img,s)
    # ruzgarda ucan damla/toz
    s,c=surf()
    if w>.02:
        for a,b,d,e in SP[:150]:
            sp=1.1+1.6*d;X=((a+t*sp*.75)%1.15-.07)*W;Y=(b*1.05+.05*math.sin(t*3+e*9))*H;l=(14+58*d)*w
            c.move_to(X,Y);c.line_to(X+l,Y+l*.10*(e-.4));c.set_source_rgba(1,.80,.58,.34*w*(.3+e*.7));c.set_line_width(.8+1.9*d);c.stroke()
    img=over(img,s)
    glow=cv2.GaussianBlur(cv2.resize(np.maximum(img-.72,0),(W//4,H//4)),(0,0),11);img=img+cv2.resize(glow,(W,H))*.9
    fl=math.exp(-((t-STOP)/.07)**2)*.35 if t>STOP-.1 else 0
    img=img*(1+fl)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);vg=1-.42*(((xx/W-.5)*1.5)**2+((yy/H-.5)*1.25)**2);img*=vg[...,None]
    img=img+np.random.default_rng(i).normal(0,.011,(H,W,1)).astype(np.float32)
    o=(np.clip(img,0,1)*255).astype(np.uint8)
    j=5*math.exp(-max(0,t-STOP)*5)*(t>STOP)+3.4*ss(5.5,10,t);z=1.025+.055*t/DUR
    M=np.float32([[z,0,W/2*(1-z)+j*math.sin(t*37)],[0,z,H*.55*(1-z)+j*math.cos(t*43)]])
    return cv2.warpAffine(o,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
if __name__=='__main__':
    if sys.argv[1]=='still':
        for s in sys.argv[2:]:cv2.imwrite(f's_{float(s):05.2f}.jpg',frame(int(float(s)*FPS)))
    else:
        p,n=int(sys.argv[2]),int(sys.argv[3]);N=int(DUR*FPS);a,b=N*p//n,N*(p+1)//n
        q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p',f'tmp{p}.mp4'],stdin=subprocess.PIPE)
        for i in range(a,b):q.stdin.write(frame(i).tobytes())
        q.stdin.close()
        if q.wait()==0:os.rename(f'tmp{p}.mp4',f'part{p}.mp4')
