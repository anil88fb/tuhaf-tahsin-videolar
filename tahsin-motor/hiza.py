import numpy as np,subprocess,json
from metin import *
SR=16000;H=160
def al(f,txt):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    e=np.array([np.sqrt((x[i:i+320]**2).mean())for i in range(0,len(x)-320,H)]);th=.012*max(1,e.max()/.3);q=e<max(.006,np.percentile(e,95)*.035)
    sil=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if j-i>=7:sil.append((i*.01,j*.01))
            i=j
        else:i+=1
    S=txt.split('|');wt=[len([c for c in s if c.isalnum()])+2.2*s.count(',')+5*s.count('...') for s in S]
    st=sil[0][1] if sil[0][0]<.05 else 0;en=sil[-1][0] if sil[-1][1]>len(e)*.01-.05 else len(e)*.01
    cand=[s for s in sil if s[0]>st+.1 and s[1]<en-.1];pts=[(0,st)]+cand+[(en,en+.3)]
    n=len(S);gap=.32;rate=(en-st-gap*(n-1))/sum(wt);INF=1e9
    D=np.full((n+1,len(pts)),INF);B=np.zeros((n+1,len(pts)),int);D[0,0]=0
    for k in range(1,n+1):
        for j in range(k,len(pts)):
            for i in range(max(k-1,j-14),j):
                if D[k-1,i]>=INF:continue
                d=pts[j][0]-pts[i][1];ex=wt[k-1]*rate
                if d<=0:continue
                cst=(np.log(d/ex))**2*8+(0 if j==len(pts)-1 else .9*max(0,.45-(pts[j][1]-pts[j][0]))*4)
                if D[k-1,i]+cst<D[k,j]:D[k,j]=D[k-1,i]+cst;B[k,j]=i
    j=len(pts)-1;r=[]
    for k in range(n,0,-1):i=B[k,j];r.append((round(float(pts[i][1]),2),round(float(pts[j][0]),2),S[k-1],round((pts[j][0]-pts[i][1])/(wt[k-1]*rate),2)));j=i
    return r[::-1],len(x)/SR
a,d1=al('v1.mp3',P1);b,d2=al('v2.mp3',P2);json.dump(dict(a=a,b=b,d1=d1,d2=d2),open('zaman.json','w'),ensure_ascii=False)
for i,r in enumerate(a+b):print(i,r[0],r[1],r[3],r[2][:44])
