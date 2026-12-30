import sys
from birsn import *
V=sys.argv[1] if len(sys.argv)>1 else 'a'
T=1.3
img=street(T,sun=.13) if V=='b' else sea(9,A=46,XF=420,wt=6,sun=.10,foc=1.25,hor=.60,cy=9,ride=40,boats=((-58,104,1.6,1,0),))
def d(c):
    CIZ(c,T,1.4,170)
    araba(c,250,560,1.25,-.32,T)
    terlik(c,520,640,1.5,.9);bez(c,1150,600,1.5,-.5,T,0);bez(c,120,330,1.4,.4,T,3)
    uc(c,905,385,2.6,.80,cay=1,t=T,d=.35,eye=1.6,mouth='open',mo=1,wind=-1,brow=2,bt=-1,aL=(-50,-30),aR=(46,-8),hL='open',blink=False)
    c.save();c.translate(345,165);c.rotate(-.06)
    w=txt(c,'1 SANİYE',0,0,96,(1,1,1),font='Anton',st=11)
    c.move_to(-w/2-14,-28);c.line_to(w/2+14,-42);c.set_source_rgb(*INK);c.set_line_width(16);c.set_line_cap(1);c.stroke()
    c.move_to(-w/2-14,-28);c.line_to(w/2+14,-42);c.set_source_rgb(.95,.15,.12);c.set_line_width(8);c.stroke()
    txt(c,'24 SAAT!',0,205,185,(1,.78,.16),font='Anton',st=16)
    c.restore()
cv2.imwrite(f'kapak2-{V}.jpg',post(on(img*1.08,d),1,z=1.0,vg=.3),[1,94])
