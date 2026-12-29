"""Canva parcalarini tek videoya cevirir (ElevenLabs sandbox icinde calisir; ffmpeg, numpy, soundfile hazir).
Kullanim: python3 kurgu.py plan.json <bas> <son>  -> yalniz [bas,son) araligindaki sahneleri isler (180 sn sinirina sigsin diye)
          python3 kurgu.py plan.json son          -> ses + muzik + altyazi + son kodlama -> film.mp4
plan.json: {"en":1080,"boy":1920,"T":59.9,
 "sahne":[["a1.mp4",0.0,3.33,3.7],["b1.mp4",2.9,5.7,34.75,"ters"]],   # dosya, kaynak basi, kaynak sonu, FILMDEKI bitis ani, istege bagli "ters"
 "ses":[["ses.mp3",0.0,41.0,6.8]],                                     # dosya, kaynak basi, kaynak sonu, filmdeki baslangic
 "alt":[[0,2.0,"Tahsin, hayatının en uzun"]],                         # altyazi: bas, son, metin (film zamani)
 "ust":[57.6,59.9,"Uzun video kanalda"],                               # istege bagli kucuk ust yazi
 "muzik":{"bpm":100,"tohum":5,"ruh":"neseli","seviye":0.42}}           # ya da {"dosya":"muzik.mp3","seviye":0.3}
Girdiler /workspace/in, Poppins-Bold.ttf dahil."""
import json,sys,subprocess as sp,numpy as np
I='/workspace/in/';P=json.load(open(sys.argv[1]));EN,BOY,T=P.get('en',1080),P.get('boy',1920),P['T'];sr=48000
def run(*a):
    r=sp.run(a,capture_output=True,text=True)
    if r.returncode:print(r.stderr[-1500:]);sys.exit(1)
def ts(t):return '%d:%02d:%05.2f'%(t//3600,t%3600//60,t%60)
def sahne(i):
    s=P['sahne'][i];t0=P['sahne'][i-1][3] if i else 0;n=round(s[3]*24)-round(t0*24);k=n/24/(s[2]-s[1])
    if not .5<k<1.7:print('UYARI sahne',i,'hiz carpani',round(k,2))
    ters='reverse,setpts=PTS-STARTPTS,' if len(s)>4 else '';ic='minterpolate=fps=24:mi_mode=blend,' if k>1.4 else ''
    run('ffmpeg','-v','error','-y','-i',I+s[0],'-an','-vf',f"trim={s[1]}:{s[2]},setpts=PTS-STARTPTS,{ters}setpts=PTS*{k:.5f},{ic}fps=24,tpad=stop_mode=clone:stop_duration=1,scale={EN}:{BOY}:force_original_aspect_ratio=increase:flags=lanczos,crop={EN}:{BOY},setsar=1,format=yuv420p",'-frames:v',str(n),'-c:v','libx264','-preset','ultrafast','-crf','12',f's{i:03d}.mp4')
def muzik(m):
    import soundfile as sf
    N=int(T*sr);M=np.zeros(N+sr*4);rg=np.random.default_rng(m.get('tohum',5));b=60/m.get('bpm',100);hz=lambda k:440*2**((k-69)/12)
    def pl(f,d,g):
        n=int(sr*d);p=int(sr/f);x=np.convolve(rg.uniform(-1,1,p+6),np.ones(7)/7,'valid');y=np.empty(n)
        for k in range(0,n,p):y[k:k+p]=x[:min(p,n-k)];x=.5*(x+np.roll(x,1))*.996
        return g*y*np.exp(-np.arange(n)/sr*2.2)
    def ak(f,d,g):
        t=np.arange(int(sr*d))/sr;ph=2*np.pi*np.cumsum(f*(1+.003*np.sin(2*np.pi*5*t)))/sr
        return g*sum(np.sin(ph*h)/h**1.3 for h in range(1,7))*np.minimum(1,t/.06)*np.minimum(1,(d-t)/.1)
    def ad(t,y):
        i=int(t*sr);j=min(len(M),i+len(y))
        if i<len(M):M[i:j]+=y[:j-i]
    A={'neseli':[(60,64,67,72),(57,64,69,72),(65,69,72,77),(55,62,67,71)],'merak':[(57,64,69,72),(65,69,72,77),(62,65,69,74),(64,68,71,76)],'sakin':[(65,69,72,77),(60,64,67,72),(62,65,69,74),(58,65,70,74)]}[m.get('ruh','neseli')]
    q=0;t=0;ton=m.get('ton',0)
    while t<T:
        c=[k+ton for k in A[q%4]];ad(t,pl(hz(c[0]-12),1.4,.5))
        for h,u in((0,1),(1,0),(1.5,1),(2.5,1),(3,0),(3.5,1)):
            for z,k in enumerate(c if u else c[::-1]):ad(t+h*b+z*.012,pl(hz(k),.8,.22))
        if q%8<4:
            v=0
            while v<4:d=rg.choice([.5,1,1.5]);d=min(d,4-v);ad(t+v*b,ak(hz(c[rg.integers(1,4)]),d*b*.95,.035));v+=d
        t+=4*b;q+=1
    M=M[:N]/np.abs(M[:N]).max()*.8;M[-int(sr*1.2):]*=np.linspace(1,0,int(sr*1.2));sf.write('muzik.wav',np.stack([M,np.roll(M,528)],1),sr);return 'muzik.wav'
def son():
    open('liste.txt','w').write('\n'.join(f"file 's{i:03d}.mp4'" for i in range(len(P['sahne']))))
    o=BOY/1920 if BOY>EN else BOY/1080;y=int(1300*o) if BOY>EN else int(.80*BOY);fs=int(112*o) if BOY>EN else int(86*o)
    h=f"""[Script Info]
PlayResX: {EN}
PlayResY: {BOY}
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: A,Poppins,{fs},&H00FFFFFF,&H00FFFFFF,&H000D080D,&H00000000,-1,0,0,0,100,100,0,0,1,9,0,8,70,70,{y},1
Style: U,Poppins,{int(fs*.68)},&H0028C7FF,&H00FFFFFF,&H000D080D,&H00000000,-1,0,0,0,100,100,0,0,1,7,0,8,70,70,{int(.1*BOY)},1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
    h+=''.join(f"Dialogue: 0,{ts(a)},{ts(b)},A,,0,0,0,,{t}\n" for a,b,t in P['alt'])
    if P.get('ust'):a,b,t=P['ust'];h+=f"Dialogue: 0,{ts(a)},{ts(b)},U,,0,0,0,,{{\\fad(200,0)}}{t}\n"
    open('alt.ass','w').write(h);m=P.get('muzik',{});mz=I+m['dosya'] if 'dosya' in m else muzik(m);V=P['ses'];F='aresample=48000,aformat=channel_layouts=stereo'
    g=[];f=''
    for i,(d,a,b,t) in enumerate(V):g+=['-i',I+d];f+=f"[{i}:a]{F},atrim={a}:{b},asetpts=PTS-STARTPTS,adelay={int(t*1000)}:all=1[v{i}];"
    f+=''.join(f'[v{i}]' for i in range(len(V)))+f"amix=inputs={len(V)}:normalize=0:duration=longest,loudnorm=I=-15:TP=-2,{F},apad=whole_dur={T},asplit[v][k];[{len(V)}:a]{F},volume={m.get('seviye',.42)}[m];[m][k]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=350[d];[v][d]amix=inputs=2:normalize=0,afade=t=out:st={T-.5}:d=0.5"
    run('ffmpeg','-v','error','-y',*g,'-stream_loop','-1','-i',mz,'-filter_complex',f,'-t',str(T),'ses.wav')
    run('ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','liste.txt','-i','ses.wav','-vf','ass=alt.ass:fontsdir='+I,'-c:v','libx264','-preset','veryfast','-crf','22','-profile:v','high','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-af','loudnorm=I=-14:TP=-1.2:LRA=11','-ar','48000','-c:a','aac','-b:a','256k','-t',str(T),'-movflags','+faststart','film.mp4')
if sys.argv[2]=='son':son()
else:[sahne(i) for i in range(int(sys.argv[2]),min(int(sys.argv[3]),len(P['sahne'])))]
