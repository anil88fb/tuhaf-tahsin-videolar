"""9:16 Short: 16:9 sahnenin ortasindan dikey kadraj alir. OLCEK=2 ile calistir.
Kullanim: OLCEK=2 python3 dikey.py <cekim modulu> kare 1.5 4 9 | render
Modulde TL, SN, CAP, TOT, Q olmali (cekim.py gibi). Istege bagli KAD={'c79':(cx,zoom)}:
cx = sahnede ortalanacak yatay nokta (0..1280), zoom>=1. Gorunen genislik 405/zoom."""
import sys,os,importlib,random,subprocess,cv2,numpy as np
import sahne;from sahne import *
M=importlib.import_module(sys.argv[1]);KAD=getattr(M,'KAD',{})
OW,OH=1080,1920
def yazi(s):
    S=cr.ImageSurface(cr.FORMAT_ARGB32,OW,OH);c=cr.Context(S);sat=[[]]
    c.select_font_face('Poppins',0,1);c.set_font_size(66)
    for w in s.split():
        if sat[-1] and c.text_extents(' '.join(sat[-1]+[w]))[4]>900:sat.append([])
        sat[-1].append(w)
    for k,l in enumerate(sat):txt(c,' '.join(l),OW/2,1400+k*84,66,st=13)
    a=np.frombuffer(S.get_data(),np.uint8).reshape(OH,OW,4).astype(np.float32)/255;return a[...,:3].copy(),a[...,3:4].copy()
def kare(i):
    t=i/FPS
    for a,b,fn in M.TL:
        if a<=t<b:break
    random.seed(1);img,p=fn(t-a,M.Q(a,b));o=post(img,i,**p)
    cx,z=KAD.get(getattr(fn,'__name__',''),(640,1));h=PH/z;w=h*9/16;x=min(max(cx*G-w/2,0),PW-w);y=(PH-h)/2
    o=cv2.resize(o[int(y):int(y+h),int(x):int(x+w)],(OW,OH),interpolation=cv2.INTER_CUBIC);cur=None
    for x0,y0,s in M.CAP:
        if x0-.04<=t<y0+.10:cur=sahne.cached(('dy',s),lambda s=s:yazi(M.capfix(s)))
    if cur is not None:o=(np.clip(o/255.*(1-cur[1])+cur[0]*cur[1],0,1)*255).astype(np.uint8)
    return o
if __name__=='__main__':
    if sys.argv[2]=='kare':
        for s in sys.argv[3:]:cv2.imwrite(f'd_{s}.jpg',kare(int(float(s)*FPS)))
    else:
        N=int(M.TOT*FPS);K=FPS*8;os.makedirs('pard',exist_ok=True)
        for k,a in enumerate(range(0,N,K)):
            o=f'pard/{k:03d}.mp4';tmp=f'pard/tmp{k:03d}.mp4'
            if os.path.exists(o):continue
            try:os.close(os.open(o+'.lock',os.O_CREAT|os.O_EXCL))
            except FileExistsError:continue
            sahne._c.clear();sahne._sk.clear()
            q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{OW}x{OH}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','12288',tmp],stdin=subprocess.PIPE)
            for i in range(a,min(N,a+K)):q.stdin.write(kare(i).tobytes())
            q.stdin.close()
            if q.wait()==0:os.rename(tmp,o)
