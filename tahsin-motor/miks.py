import numpy as np,subprocess,json,os,sys
import soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
sys.argv=['x','none']
from cekim import SN,CUTS,TL,TOT,cut
SR=48000;N=int(TOT*SR);r=np.random.default_rng(4)
dec=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
V={'a':dec('v1.mp3'),'b':dec('v2.mp3')};vo=np.zeros(N+SR)
for i,(p,a,nx,_) in enumerate(CUTS):
    s0=0 if (i==0 or CUTS[i-1][0]!=p) else a-.03;x=V[p][int(max(0,a-.03)*SR):int(max(a,nx-.03)*SR)].copy()
    n=min(len(x)//4,240)
    if n:x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    st=int((SN[i][0]-min(.03,a))*SR);vo[st:st+len(x)]+=x
vo=vo[:N]
vo=sosfilt(butter(2,75,'high',fs=SR,output='sos'),vo);act=np.abs(vo)>.02;vo*=.115/np.sqrt((vo[act]**2).mean());vo=np.tanh(vo*1.15)/1.15
secs=[(0,'gerilim',71),(9,'sakin',12),(14,'oyuncu',35),(28,'gerilim',36),(41,'komik',37),(47,'merak',38),(51,'caz',39),(58,'bilim',40),(64,'merak',41),(72,'gerilim',42),(80,'macera',43),(85,'ukulele',44)]
mu=np.zeros((N,2))
for k,(i,ruh,to) in enumerate(secs):
    a=cut(i);b=cut(secs[k+1][0]) if k+1<len(secs) else TOT;f=f'mz{k}.wav';d=b-a+.8
    if not os.path.exists(f):subprocess.run(['python3',os.path.join(os.environ['MUZIK_REPO'],'shorts-tools/muzik.py'),'--sure',f'{d:.2f}','--ruh',ruh,'--tohum',str(to),'--cikti',os.path.abspath(f)],cwd=os.environ['MUZIK_REPO'],check=True,stdout=subprocess.DEVNULL)
    x,sr=sf.read(f,always_2d=True)
    if x.shape[1]==1:x=np.repeat(x,2,1)
    if sr!=SR:x=resample_poly(x,SR,sr,axis=0)
    x=x/np.sqrt((x**2).mean()+1e-9)*.046;fd=int(.45*SR);x[:fd]*=np.linspace(0,1,fd)[:,None];x[-fd:]*=np.linspace(1,0,fd)[:,None];s=int(a*SR);x=x[:N-s];mu[s:s+len(x)]+=x
fx=np.zeros((N,2));bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def put(t,x,g=1,pan=0):
    s=int(t*SR);x=x if x.ndim==2 else np.stack([x*(1-max(0,pan)),x*(1+min(0,pan))],1)
    if s<0:x=x[-s:];s=0
    x=x[:N-s];fx[s:s+len(x)]+=x*g
tt=lambda d:np.arange(int(d*SR))/SR
def noise(d,a,b):x=bp(r.normal(0,1,(int(d*SR),2)).T,a,b).T;return x/np.abs(x).max()
def bed(t0,t1,a,b,g,fi=.6,fo=.8,mod=2.1):
    d=t1-t0+fo;t=tt(d);x=noise(d,a,b);e=np.clip(t/fi,0,1)*np.clip((d-t)/fo,0,1)*(1+.35*np.sin(t*mod)+.2*np.sin(t*5.1));n=min(len(x),len(e));put(t0,x[:n]*e[:n,None],g)
def whoosh(t,g=.12,d=.38):x=tt(d);w=noise(d,350,3200);put(t-d*.6,w*(np.sin(np.pi*x/d)**2)[:,None],g)
def boom(t,g=.5,f=38):x=tt(1.9);put(t,np.sin(2*np.pi*(f*x+f*.6*(1-np.exp(-x*7))/7))*np.exp(-x*2),g);w=noise(.5,60,700);put(t,w*np.exp(-tt(.5)*9)[:,None],g*.5)
def pop(t,g=.13,f=520):x=tt(.11);put(t,np.sin(2*np.pi*(f*x+f*2.2*x*x))*np.exp(-x*34),g)
def ding(t,g=.10,f=1180):x=tt(1.1);put(t,(np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*2.76*x))*np.exp(-x*5),g)
def tick(t,g=.10,f=2300):x=tt(.05);put(t,np.sin(2*np.pi*f*x)*np.exp(-x*110),g)
def buzz(t,g=.12):x=tt(.4);put(t,np.tanh(3*np.sin(2*np.pi*118*x))*np.clip((.4-x)*12,0,1),g)
def click(t,g=.3):x=tt(.09);put(t,(np.sin(2*np.pi*170*x)+.6*r.normal(0,1,len(x)))*np.exp(-x*60),g)
S=lambda i,k=0:SN[i][0]+(SN[i][1]-SN[i][0])*k
T={}
for a,b,fn in TL:T.setdefault(getattr(fn,'__name__','x'),(a,b))
for a,b,_ in TL[1:]:whoosh(a,.075)
for a,b in((0,S(0,1)-.3),(T['rew'][0],T['c12'][1]),(T['c41'][0],T['c44'][1]),(T['c64'][0],T['c66'][1]),(T['c82'][0],T['c84'][1]),(T['c87'][0],T['c87'][1]),(T['c90'][0],TOT)):bed(a,b,180,1300,.045,mod=1.4)
for a,b,g in((S(0,1)-.3,T['c2b'][1],.16),(T['c30'][0],T['c30'][1],.24),(T['c33'][0],T['c33'][1],.15),(T['c35'][0],T['c35'][1],.06),(T['c36'][0],T['c39'][1],.14),(T['c73'][0],T['c73'][1],.15),(T['c20'][0],T['c20'][1],.12)):bed(a,b,260,950,g)
for a,b,g in((T['c2'][0],T['c2b'][1],.34),(T['c36'][0],T['c39'][1],.34),(T['c73'][0],T['c73'][1],.32)):bed(a,b,34,230,g,1.4);bed(a,b,1100,6000,.055,1.6)
bed(T['c49'][0],T['c49'][1],300,900,.09)
for a,b in((T['c3'][0],T['c5'][1]),(T['c67'][0],T['c69'][1]),(T['c75'][0],T['c75'][1]),(T['c79'][0],T['c80'][1])):
    x=tt(b-a);put(a,(np.sin(2*np.pi*58*x)+.5*np.sin(2*np.pi*116.3*x))*np.clip(x*3,0,1)*np.clip((b-a-x)*3,0,1),.022)
    for q in np.arange(a+.2,b-.2,1):tick(q,.05)
boom(S(0,1)-.35,.42);boom(S(3,.76),.22,60);pop(S(8,0),.15);d=S(8,1)-S(8,0);x=tt(d);put(S(8,0),np.sin(2*np.pi*np.cumsum(300+900*(x/d)**2)/SR)*np.clip((d-x)*6,0,1)*(.5+.5*np.sin(2*np.pi*17*x)),.035)
click(S(12,.8),.2)
for q in np.arange(S(13,.45),T['c13'][1]-.1,.143*2):click(q,.10)
buzz(S(16,0));ding(S(18,.75),.07);ding(S(19,.8),.07,980)
for k in(.22,.36,.52,.68):pop(S(21,k))
x=tt(.75);put(S(23,.55),np.sin(2*np.pi*(2100*x-500*x*x)+3*np.sin(2*np.pi*31*x))*np.clip((.75-x)*4,0,1)*np.clip(x*30,0,1),.05);boom(S(23,.55)+1.2,.2,70)
bed(S(25,.4),T['c25'][1],1500,5200,.07,.2,.3,40)
click(S(28,.45),.35);click(S(28,.45)+.2,.4);boom(S(28,.45)+.22,.55);boom(S(29,.12),.35)
ding(S(31,.92),.07);boom(S(32,0)+.6,.3,55);pop(S(32,0)+.5);ding(S(33,.45),.12,660);pop(S(33,.45),.12,300);boom(S(37,.4),.35)
for q in np.arange(S(42),S(42,.45),.16):tick(q,.08)
click(S(43)+.3,.25);click(S(43)+.42,.2)
for k in(.35,.58,.78):click(S(46,k),.22);ding(S(46,k),.05,900)
ding(S(51,.35),.08,700);ding(S(56,.95),.09);pop(S(57,.2));pop(S(57,.6))
for k in(.40,.72,.80):pop(S(62,k))
boom(S(69,.5),.15,80);boom(S(72),.25,50);boom(S(74,.3),.3);pop(S(76,.2));ding(S(77),.10,880)
for q in np.linspace(S(79,.12),S(79,.42),9):tick(q,.10,1500)
click(S(79,.93),.4);boom(S(79,.93)+.05,.16,60)
for q in np.arange(S(81,.58),T['c81'][1],.047):tick(q,.05,3900+200*r.random())
for q in np.arange(T['c84'][0]+.1,T['c84'][1]-.3,.035):x=tt(.035);put(q+.02*r.random(),bp(r.normal(0,1,len(x)),900,3500)*np.exp(-x*130),.055*(.5+r.random()),r.uniform(-.7,.7))
for q in np.arange(T['c86'][0]+.2,T['c86'][1]-.2,1.0):tick(q,.07)
ding(S(86,.55),.10);ding(S(88),.08,1320);pop(S(89,.35));ding(S(89,.55),.09,740);pop(S(90,.35));ding(S(91),.10,1320)
env=np.sqrt(np.convolve(vo**2,np.ones(4800)/4800,'same'));dk=np.clip(env/.05,0,1);k=int(.12*SR);dk=np.convolve(dk,np.ones(k)/k,'same')
y=vo[:,None]*1.0+mu*(1-.42*dk)[:,None]+fx*(1-.50*dk)[:,None]
fo=int(1.2*SR);y[-fo:]*=np.linspace(1,0,fo)[:,None]
sf.write('mix_ham.wav',y*.7,SR)
subprocess.run('ffmpeg -v error -y -i mix_ham.wav -af loudnorm=I=-14:TP=-1.2:LRA=9 -ar 48000 mix_son.wav',shell=True,check=True)
q=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9);print('ses',q(vo[act]),'muzik',q(mu),'efekt',q(fx),N/SR)
