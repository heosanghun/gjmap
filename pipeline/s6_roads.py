"""차선, 횡단보도, 신호등, 표지판을 그리기 위한 도로 뼈대 자료.
- 실제 자료: 도로 중심선, 도로명(도로구간), 도로 면의 폭(실폭도로)
- 추정: 차로 수, 보도 폭, 횡단보도, 정지선, 신호등 위치. 폭과 교차로 모양에서 규칙으로 만든다. 실제 시설물 대장이 아니다"""
from common import *
import collections, pickle
t=T(); base=json.load(open(os.path.join(CACHE,'base.json'),encoding='utf-8')); A=pickle.load(open(os.path.join(CACHE,'admin.pkl'),'rb')); city=A['city']; shapely.prepare(city)
MINW=8.0; STEP=8.0
b=(base['x0'],base['y0'],base['x0']+(base['w']-1)*CELL,base['y0']+(base['h']-1)*CELL)
L=[];W=[];RN=[];EN=[]
for p in layers(find('*도로구간*.zip','TL_SPRD_MANAGE*.shp')):
    g,f=read(p,columns=['RN','ENG_RN','ROAD_BT'],bbox=b); g,i=shapely.get_parts(g,return_index=True); L.append(g); W.append(np.array([float(v or 0) for v in f['ROAD_BT']])[i])
    for o,c in((RN,'RN'),(EN,'ENG_RN')): o.append(np.array([str(v or '') for v in f[c]],object)[i])
L,W,RN,EN=[np.concatenate(v) for v in(L,W,RN,EN)]; k=shapely.intersects(city,L)&(shapely.length(L)>1)&(W>=MINW); L,W,RN,EN=[v[k] for v in(L,W,RN,EN)]
MOT=np.array(['고속' in n or '순환도로' in n for n in RN]); en=dict(zip(RN,EN)); t('도로',len(L),'km',round(shapely.length(L).sum()/1e3),'자동차 전용',int(MOT.sum()))
def graph(L,W,RN):
    """교차점에서 나누고 짧은 조각으로 이어진 교차점은 한 교차로로 묶는다"""
    S=shapely.get_parts(shapely.node(shapely.union_all(shapely.set_precision(L,0.5)))); S=S[shapely.length(S)>0.6]
    if not len(S): return S,*[np.array([],int)]*4,np.zeros((0,2))
    # 같은 도로끼리 이어진 두 갈래 점은 한 선으로 합친다
    S=shapely.get_parts(shapely.line_merge(shapely.union_all(S))); near=shapely.STRtree(L).nearest(shapely.line_interpolate_point(S,.5,normalized=True))
    c=np.vstack([shapely.get_coordinates(shapely.get_point(S,0)),shapely.get_coordinates(shapely.get_point(S,-1))]); q=np.round(c).astype(np.int64); _,fi,ix=np.unique(q[:,0]*10**7+q[:,1],return_index=True,return_inverse=True); N=c[fi]; ix=ix.ravel(); a,d=ix[:len(S)],ix[len(S):]
    par=np.arange(len(N))
    def fd(x):
        while par[x]!=x: par[x]=par[par[x]]; x=par[x]
        return x
    sh=shapely.length(S)<np.clip(W[near]*.9,10,28); deg=np.bincount(ix,minlength=len(N))
    for x,y in zip(a[sh],d[sh]):
        if deg[x]>2 and deg[y]>2: par[fd(x)]=fd(y)
    r=np.array([fd(x) for x in range(len(N))]); k=(~sh)|((r[a]!=r[d])); k&=shapely.length(S)>8
    return S[k],r[a][k],r[d][k],near[k],a[k],N
P=[]
for p in layers(find('*실폭도로*.zip','TL_SPRD_RW*.shp')):
    g,_=read(p,columns=[],bbox=b); g=shapely.get_parts(shapely.make_valid(g)); P.append(g[shapely.get_type_id(g)==3])
P=np.concatenate(P); tr=shapely.STRtree(P); t('도로 면',len(P))
def measure(X,D,R=45.):
    """중심선의 점마다 직각 방향으로 도로 면이 이어지는 거리(왼쪽, 오른쪽)를 잰다"""
    nr=np.column_stack([D[:,1],-D[:,0]]); ln=shapely.linestrings(np.stack([X-nr*R,X+nr*R],1)); i,j=tr.query(ln,predicate='intersects'); s=shapely.intersection(ln[i],P[j]); s,o=shapely.get_parts(s,return_index=True); m=shapely.get_type_id(s)==1; s=s[m]; i=i[o[m]]
    c0=shapely.get_coordinates(shapely.get_point(s,0));c1=shapely.get_coordinates(shapely.get_point(s,-1)); u0=((c0-X[i])*nr[i]).sum(1);u1=((c1-X[i])*nr[i]).sum(1); lo,hi=np.minimum(u0,u1),np.maximum(u0,u1); o=np.lexsort((lo,i)); lf=np.full(len(X),np.nan);rt=lf.copy()
    cur=-1;a0=a1=0.
    def done():
        if cur>=0 and a0<=1.5 and a1>=-1.5 and a1-a0>3 and (np.isnan(lf[cur]) or a1-a0>lf[cur]+rt[cur]): lf[cur]=-a0;rt[cur]=a1
    for n,x,y in zip(i[o].tolist(),lo[o].tolist(),hi[o].tolist()):
        if n!=cur or x>a1+.4: done(); cur,a0,a1=n,x,y
        else: a1=max(a1,y)
    done(); return lf,rt
E_=[]; J=[]; nid0=0
for mot in(False,True):
    m=MOT==mot
    if not m.any(): continue
    S,ja,jb,near,_,N=graph(L[m],W[m],RN[m]); w0=W[m][near]; nm=RN[m][near]
    n=np.maximum(np.ceil(shapely.length(S)/STEP).astype(int),2); rep=np.repeat(np.arange(len(S)),n+1); off=np.r_[0,np.cumsum(n+1)]; fr=(np.arange(len(rep))-off[rep])/n[rep]; ln=shapely.length(S)[rep]
    at=lambda d:shapely.get_coordinates(shapely.line_interpolate_point(S[rep],np.clip(d,0,ln))); X=at(fr*ln); D=at(fr*ln+3)-at(fr*ln-3); D/=np.maximum(np.hypot(*D.T),1e-6)[:,None]; cf=os.path.join(CACHE,f'width{int(mot)}.npz'); c_=np.load(cf) if os.path.exists(cf) else None
    if c_ is not None and c_['x'].shape==X.shape and np.allclose(c_['x'],X): lf,rt=c_['l'],c_['r']
    else: lf,rt=measure(X,D); np.savez(cf,x=X,l=lf,r=rt)
    t('폭 측정',len(X),'실패',round(float(np.isnan(lf).mean()),3))
    for e in range(len(S)):
        s=slice(off[e],off[e+1]); l,r=lf[s],rt[s]; ok=~np.isnan(l); w=w0[e]
        if ok.sum()>=2: ml,mr=np.median(l[ok]),np.median(r[ok]); 
        else: ml=mr=w/2
        mw=ml+mr
        if mw>max(w*1.9,w+12) or mw<w*.45: ml=mr=w/2; mw=w; l=np.full(len(l),w/2); r=l.copy()          # 광장, 주차장에 걸친 곳은 대장의 폭을 쓴다
        l=np.where(np.isnan(l),ml,l);r=np.where(np.isnan(r),mr,r); E_.append({'x':X[s],'d':D[s],'l':l,'r':r,'ml':ml,'mr':mr,'w':mw,'w0':w,'j':(int(ja[e])+nid0,int(jb[e])+nid0),'rn':nm[e],'mot':mot})
    nid0+=len(N)
arm=collections.defaultdict(list)
for i,e in enumerate(E_):
    if e['mot']: e['sw']=0.; cw=max(e['w']-4.,6.4); e['nl']=max(2,int(cw/3.6/2+.35)*2)
    else:
        w=e['w']; e['sw']=0. if w<9 else min(2.,(w-6.2)/2) if w<15 else 3. if w<25 else 4. if w<38 else 5.; cw=w-2*e['sw']; e['nl']=max(2,int(cw/3.15/2+.3)*2)
    for s in(0,1):
        q=e['x'] if s==0 else e['x'][::-1]; g=min(4,len(q)-1); v=q[g]-q[0]; arm[e['j'][s]].append((i,s,np.arctan2(v[1],v[0])))
sig=0
for j,a in arm.items():
    for i,s,_ in a: E_[i].setdefault('end',[None,None])
    if len(a)<3 or E_[a[0][0]]['mot']: 
        # 두 갈래 점과 자동차 전용도로: 아무것도 두지 않는다
        for i,s,_ in a: E_[i]['end'][s]={'cut':0. if len(a)<3 else 4.,'f':0,'n':(None,)*3,'g':0}
        continue
    ax=max(a,key=lambda q:(E_[q[0]]['nl'],E_[q[0]]['w']))[2]; df=lambda x,y:abs((x-y+np.pi)%(2*np.pi)-np.pi)
    side=[q for q in a if min(df(q[2],ax),np.pi-df(q[2],ax))>.5]; mx=max(E_[q[0]]['nl'] for q in a); sm=max([E_[q[0]]['w'] for q in side],default=0)
    S_=(mx>=4 and sm>=13) or (mx>=6 and sm>=11); sig+=S_; J.append(S_)
    for i,s,th in a:
        cut=4.
        for i2,s2,t2 in a:
            if (i2,s2)==(i,s): continue
            d=df(th,t2)
            if .35<d<2.8: cut=max(cut,(E_[i2]['w']/2+E_[i]['w']/2*abs(np.cos(d)))/max(np.sin(d),.45)+1.)
        nb=[None]*3                                    # 다가오는 차에서 본 왼쪽, 앞, 오른쪽 길 이름
        for i2,s2,t2 in a:
            if (i2,s2)==(i,s): continue
            u=((t2-(th+np.pi))+np.pi)%(2*np.pi)-np.pi; q=1 if abs(u)<.7 else 0 if u>0 else 2
            if nb[q] is None or E_[i2]['w']>nb[q][1]: nb[q]=(E_[i2]['rn'],E_[i2]['w'])
        E_[i]['end'][s]={'cut':min(cut,45.),'f':(1 if S_ or (E_[i]['w']>=9 and mx>=4) else 0)|(2 if S_ else 0),'n':tuple(v and v[0] for v in nb),'g':int(min(df(th,ax),np.pi-df(th,ax))>.5)|((j*37%60)<<1)}
names=sorted(set(RN)); ni={n:i for i,n in enumerate(names)}; H=[];V=[]; km=0; stat=collections.Counter()
hd=np.dtype([('x','<f4'),('y','<f4'),('n','<u2'),('rn','<u2'),('nl','u1'),('t','u1'),('f','u1',2),('g','u1',2),('sw','u1'),('cw','u1'),('nb','<u2',6)])
for e in E_:
    # 가운데를 도로 면의 중심으로 옮기고, 교차로 안쪽을 잘라 낸다
    ln=shapely.LineString(e['x']+np.column_stack([e['d'][:,1],-e['d'][:,0]])*((e['mr']-e['ml'])/2)); c0,c1=[q['cut'] for q in e['end']]
    if ln.length<c0+c1+6:
        if ln.length<14: continue
        k=(ln.length-6)/(c0+c1); 
        if k<.55: continue
        c0*=k;c1*=k
    n=max(int(np.ceil((ln.length-c0-c1)/STEP)),1); s=np.linspace(c0,ln.length-c1,n+1); X=shapely.get_coordinates(shapely.line_interpolate_point(ln,s)); hw=e['w']/2; o=np.linspace(0,ln.length,len(e['x'])); sh=(e['mr']-e['ml'])/2
    def sm(v,m):
        v=np.clip(v,m-1.5,m+3.); p=np.pad(v,3,mode='edge'); v=np.median(np.lib.stride_tricks.sliding_window_view(p,7),1); return np.interp(s,o,v)
    lw,rw=sm(e['l']+sh,hw),sm(e['r']-sh,hw); h=np.zeros(1,hd); X=np.round(X,2); h['x'],h['y']=X[0]; h['n']=n+1; h['rn']=ni[e['rn']]; h['nl']=min(e['nl'],14); h['t']=int(e['mot']); h['sw']=round(e['sw']*20); h['cw']=min(round((hw-e['sw'])*5),255)
    for q in(0,1):
        E1=e['end'][q]; h['f'][0,q]=E1['f'];h['g'][0,q]=E1['g'];h['nb'][0,q*3:q*3+3]=[ni[v] if v else 65535 for v in E1['n']]
    H.append(h); v=np.zeros(n+1,[('d','<i2',2),('l','u1'),('r','u1')]); acc=np.round((X-np.float32(X[0]))*50).astype(int); v['d'][1:]=np.diff(acc,axis=0); v['l']=np.clip(np.round(lw*5),0,255);v['r']=np.clip(np.round(rw*5),0,255); V.append(v); km+=s[-1]-s[0]; stat[e['nl']]+=(s[-1]-s[0])/1e3
H=np.concatenate(H);V=np.concatenate(V); sz=save_gz('lanes.bgz',H.tobytes()+V.tobytes())
r=np.array([e['w']/e['w0'] for e in E_ if e['w0']]); t('측정 폭/대장 폭 분위',np.quantile(r,[.1,.5,.9]).round(2).tolist())
json.dump({'n':len(H),'nv':len(V),'names':names,'en':[en[n] for n in names],'stats':{'km':round(km/1e3),'signals':int(sig),'crossings':int((H['f']&1).sum())}},open(os.path.join(CACHE,'lanes.json'),'w',encoding='utf-8'),ensure_ascii=False)
t('gz',sz,'구간',len(H),'점',len(V),'km',round(km/1e3),'신호 교차로',int(sig),'교차로',len(J),'차로별 km',{k:round(v) for k,v in sorted(stat.items())})
