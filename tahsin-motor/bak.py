import sys;from cekim import *
n=[]
for a in sys.argv[1:]:
    k,u=a.split(':');x=TL[int(k)] if k.isdigit() else [z for z in TL if getattr(z[2],'__name__','')==k][0];n.append(int((x[0]+(x[1]-x[0])*float(u))*FPS))
for i,k in enumerate(n):cv2.imwrite(f'b{i:02d}.jpg',cv2.resize(gframe(k),(640,360),interpolation=cv2.INTER_AREA))
