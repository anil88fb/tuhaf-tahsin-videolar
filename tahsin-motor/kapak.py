from cekim import *
img=sea(9,A=37,XF=330,wt=6,sun=SUN,foc=1.4,hor=.56,cy=9,ride=34,boats=((-58,104,1.5,1,0),));img=comp(img,QUAY())
def d(c):
    streaks(c,3,1,90);person(c,960,1010,3.7,TAHSIN,t=1.3,d=-.25,eye=1.5,mouth='open',mo=1,wind=1,lean=-.06,brow=2,bt=-1,px=-.5,aL=(-50,-30),aR=(46,-34),hL='open',hR='open',blink=False)
    c.save();c.translate(330,330);c.rotate(-.05);txt(c,'DÜNYA',0,0,190,(1,1,1),font='Anton',st=15);txt(c,'DURDU!',0,190,190,(1,.78,.16),font='Anton',st=15);c.restore()
cv2.imwrite('Dunya-Durdu-kapak.jpg',post(on(img*1.12,d),1,z=1.0,vg=.3),[1,94])
