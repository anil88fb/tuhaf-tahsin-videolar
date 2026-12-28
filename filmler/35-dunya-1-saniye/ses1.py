import re
src=open('miks.py').read()
i=src.index("dec=lambda");j=src.index("V={'a'");k=src.index("fx=np.zeros");l=src.index("S=lambda i,k=0")
import numpy as np,subprocess,json,os,sys
import soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
from birsn import SN,TL,TOT,OFF
SR=48000;N=int(TOT*SR);r=np.random.default_rng(7)
exec(src[i:j]);x=dec('s1.mp3');vo=np.zeros(N+SR*2);n=min(len(x),len(vo)-int(OFF*SR));vo[int(OFF*SR):int(OFF*SR)+n]=x[:n];vo=vo[:N]
vo=sosfilt(butter(2,75,'high',fs=SR,output='sos'),vo);act=np.abs(vo)>.02;vo*=.115/np.sqrt((vo[act]**2).mean());vo=np.tanh(vo*1.15)/1.15
exec(src[k:l]);S=lambda i,k=0:SN[i][0]+(SN[i][1]-SN[i][0])*k
T={f.__name__:(a,b) for a,b,f in TL}
mu=np.zeros((N,2))
for m,(a,b,ruh,to) in enumerate(((0,T['s7'][0],'komik',204),(T['s7'][0],T['s9'][0],'sakin',61),(T['s9'][0],TOT,'oyuncu',88))):
    f=f'mk{m}.wav';d=b-a+.8
    subprocess.run(['python3','/home/claude/muzikrepo/shorts-tools/muzik.py','--sure',f'{d:.2f}','--ruh',ruh,'--tohum',str(to),'--cikti',os.path.abspath(f)],cwd='/home/claude/muzikrepo',check=True,stdout=subprocess.DEVNULL)
    x,sr=sf.read(f,always_2d=True);x=np.repeat(x,2,1) if x.shape[1]==1 else x
    if sr!=SR:x=resample_poly(x,SR,sr,axis=0)
    x=x/np.sqrt((x**2).mean()+1e-9)*.046;fd=int(.3*SR);x[:fd]*=np.linspace(0 if m else .6,1,fd)[:,None];x[-fd:]*=np.linspace(1,0,fd)[:,None];s=int(a*SR);x=x[:N-s];mu[s:s+len(x)]+=x
for a,b,f_ in TL[1:]:whoosh(a,.10)
bed(0,T['s0'][1]-.2,260,950,.16);bed(0,T['s0'][1]-.2,34,230,.34);boom(.02,.4)
for q in np.arange(T['s1'][0]+.05,T['s1'][1]-.1,.25):tick(q,.10)
pop(S(2,.36));pop(S(2,.80));boom(S(3,.12),.45);buzz(S(3,.12),.10);whoosh(S(3,.5)+.15,.3,.6)
for a,b,g in((S(3,.5),T['s5'][1],.12),(T['s7'][0],T['s7'][1],.05),(T['s9'][0],T['s9'][1],.09)):bed(a,b,260,950,g)
for q in np.linspace(S(4,.15),S(4,.72),14):tick(q,.06,1500)
for n in range(3):pop(S(5)+.15+n*.3,.16,420+120*n)
whoosh(S(7,0)+.2,.2);[pop(S(7,k),.10) for k in(.17,.21,.50,.55,.60,.65,.70)]
bed(T['s6'][0],T['s6'][1]-.3,34,230,.34);bed(T['s6'][0],T['s6'][1]-.3,1100,6000,.06)
for q in np.arange(T['s6'][0],T['s6'][1],PI_:=np.pi/17):click(q,.10)
ding(S(10),.12,880);ding(S(10,.4),.12,1320);[pop(S(11,k)) for k in(.10,.30,.50)];ding(S(12,.1),.08,1180)
b=S(13,.62);t_=tt(.5);put(b-.5,np.sin(2*np.pi*(1500*t_-1200*t_**2))*np.clip(t_*8,0,1),.05);boom(b,.6,55);click(b+.02,.4);tick(b+.05,.2,3100);tick(b+.12,.12,2700);pop(SN[-1][1]+.25,.12)
env=np.sqrt(np.convolve(vo**2,np.ones(4800)/4800,'same'));dk=np.clip(env/.05,0,1);k=int(.12*SR);dk=np.convolve(dk,np.ones(k)/k,'same')
y=vo[:,None]+mu*(1-.42*dk)[:,None]+fx*(1-.5*dk)[:,None];fo=int(.35*SR);y[-fo:]*=np.linspace(1,0,fo)[:,None]
sf.write('m1h.wav',y*.7,SR);subprocess.run('ffmpeg -v error -y -i m1h.wav -af loudnorm=I=-14:TP=-1.2:LRA=9 -ar 48000 m1s.wav',shell=True,check=True);print(N/SR)
