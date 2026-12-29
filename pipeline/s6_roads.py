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
L,W,RN,EN=[np.concatenate(v) for v in(L,W,RN,EN)]; k=shapely.intersects(city,L)&(shapely.length(L)>1); L,W,RN,EN=[v[k] for v in(L,W,RN,EN)]
MOT=np.array(['고속' in n or '순환도로' in n for n in RN]); en=dict(zip(RN,EN)); t('도로',len(L),'km',round(shapely.length(L).sum()/1e3),'자동차 전용',int(MOT.sum()))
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
def join(S,W):
    """선이 넓은 길의 가장자리에서 끝난 곳은 그 길의 중심선까지 이어 교차로가 되게 한다"""
    C=[shapely.get_coordinates(g) for g in S]; key=lambda p:tuple(np.round(p*2).astype(int)); deg=collections.Counter(key(c[i]) for c in C for i in(0,-1)); tr=shapely.STRtree(S); ins=collections.defaultdict(list); add={}; n=0
    for e,c in enumerate(C):
        for i in(0,-1):
            if deg[key(c[i])]>1: continue
            pt=shapely.Point(c[i]); u=c[i]-shapely.get_coordinates(S[e].interpolate(min(12,S[e].length/2) if i==0 else -min(12,S[e].length/2)))[0]; u/=max(np.hypot(*u),1e-6); best=None
            for k in tr.query(pt,predicate='dwithin',distance=34):
                if k==e: continue
                d=S[k].project(pt); q=shapely.get_coordinates(S[k].interpolate(d))[0]; v=q-c[i]; r=np.hypot(*v)
                if r<=W[k]/2+4 and (r<1 or v@u>r*.5) and (best is None or r<best[0]): best=(r,k,d,np.round(q*2)/2)
            if best is None: continue
            _,k,d,q=best; add[e,i]=q; ins[k].append((d,q)); n+=1
    for e in {k[0] for k in add}|set(ins):
        c=C[e]; m=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; v=sorted([(d,0,*x) for d,x in zip(m,c)]+[(min(max(d,1e-3),m[-1]-1e-3),1,*x) for d,x in ins.get(e,[])]); c=np.array([x[2:] for x in v])
        if (e,0) in add: c=np.vstack([add[e,0],c])
        if (e,-1) in add: c=np.vstack([c,add[e,-1]])
        S[e]=shapely.LineString(c)
    t('끊긴 끝을 이은 곳',n); return S
def widen(L,W,RN,MOT):
    """도로구간의 폭이 8 m 미만으로 적혔어도 실폭도로에서 잰 폭이 넓은 구간은 살린다. 대장에는 넓은 길의 일부가 3 m로만 적힌 곳이 많다"""
    big=W>=MINW; S=shapely.get_parts(shapely.node(shapely.union_all(shapely.set_precision(L[~MOT],0.5)))); S=S[shapely.length(S)>0.6]
    idx=np.flatnonzero(~MOT); mid=shapely.line_interpolate_point(S,.5,normalized=True); tb=shapely.STRtree(L[idx]); i,j=tb.query(mid,predicate='dwithin',distance=.6); own=idx[tb.nearest(mid)]
    # 같은 자리에 선이 겹치면 대장 폭이 넓은 쪽을 쓴다
    o=np.argsort(W[idx[j]],kind='stable'); own[i[o]]=idx[j[o]]
    keep=big[own]; n=np.clip(np.ceil(shapely.length(S)/STEP).astype(int),3,None); n[keep|np.array(['자전거' in RN[o] for o in own])]=0; r=np.repeat(np.arange(len(S)),n); f=(np.arange(len(r))-np.r_[0,np.cumsum(n)][r]+.5)/n[r]; ln=shapely.length(S)[r]; at=lambda d:shapely.get_coordinates(shapely.line_interpolate_point(S[r],np.clip(f*ln+d,0,ln)))
    X=at(0); D=at(3)-at(-3); D/=np.maximum(np.hypot(*D.T),1e-6)[:,None]; l,rt=measure(X,D); w=l+rt; Wn=W[own].copy(); q=np.r_[0,np.cumsum(n)]; cand=[]
    for e in np.flatnonzero(n):
        v=w[q[e]:q[e+1]]; ok=~np.isnan(v)
        if ok.mean()<.7: continue
        a,m,b_=np.quantile(v[ok],[.25,.5,.75]); off=np.median(np.abs(l-rt)[q[e]:q[e+1]][ok])
        if m>=MINW+.5 and m<=60 and b_<=a*1.7+2 and off<m*.55: cand.append((shapely.length(S[e]),e,m))
    # 이미 있는 넓은 길의 폭 안을 나란히 지나는 선은 같은 길이므로 넣지 않는다
    cor=[*shapely.buffer(S[keep],np.maximum(Wn[keep],MINW)/2),*shapely.buffer(L[MOT],W[MOT]/2+3)]; pts=shapely.points(X); t0=shapely.STRtree(cor); ins=np.zeros(len(X),bool); ins[t0.query(pts,predicate='intersects')[0]]=True; new=[]
    for _,e,m in sorted(cand,key=lambda c:-c[0]):
        s_=slice(q[e],q[e+1]); h=ins[s_].copy()
        for g_ in new: h|=shapely.intersects(g_,pts[s_])
        if h.mean()>.6: continue
        keep[e]=True; Wn[e]=m; new.append(S[e].buffer(m/2)); shapely.prepare(new[-1])
    t('폭 보정으로 살린 길',len(new),'km',round(sum(shapely.length(S[e]) for _,e,m in cand if keep[e])/1e3,1)); mo=MOT&big
    S=join(S[keep],Wn[keep])
    return np.concatenate([S,L[mo]]),np.r_[Wn[keep],W[mo]],np.concatenate([RN[own[keep]],RN[mo]]),np.r_[np.zeros(keep.sum(),bool),np.ones(mo.sum(),bool)]
L,W,RN,MOT=widen(L,W,RN,MOT)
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
names=sorted(set(RN)); ni={n:i for i,n in enumerate(names)}; H=[];V=[]; km=0; ends=collections.defaultdict(list); jp={}
def jr(x):
    while jp.get(x,x)!=x: x=jp[x]
    return x
skip=lambda e:None if e['mot'] else jp.__setitem__(jr(e['j'][0]),jr(e['j'][1])); stat=collections.Counter()
hd=np.dtype([('x','<f4'),('y','<f4'),('n','<u2'),('rn','<u2'),('nl','u1'),('t','u1'),('f','u1',2),('g','u1',2),('sw','u1'),('cw','u1'),('nb','<u2',6)])
for e in E_:
    # 가운데를 도로 면의 중심으로 옮기고, 교차로 안쪽을 잘라 낸다
    ln=shapely.LineString(e['x']+np.column_stack([e['d'][:,1],-e['d'][:,0]])*((e['mr']-e['ml'])/2)); c0,c1=[q['cut'] for q in e['end']]
    if ln.length<c0+c1+6:
        if ln.length<14: skip(e); continue
        k=(ln.length-6)/(c0+c1); 
        if k<.55: skip(e); continue
        c0*=k;c1*=k
    n=max(int(np.ceil((ln.length-c0-c1)/STEP)),1); s=np.linspace(c0,ln.length-c1,n+1); X=shapely.get_coordinates(shapely.line_interpolate_point(ln,s)); hw=e['w']/2; o=np.linspace(0,ln.length,len(e['x'])); sh=(e['mr']-e['ml'])/2
    def sm(v,m):
        v=np.clip(v,m-1.5,m+3.); p=np.pad(v,3,mode='edge'); v=np.median(np.lib.stride_tricks.sliding_window_view(p,7),1); return np.interp(s,o,v)
    lw,rw=sm(e['l']+sh,hw),sm(e['r']-sh,hw); h=np.zeros(1,hd); X=np.round(X,2); h['x'],h['y']=X[0]; h['n']=n+1; h['rn']=ni[e['rn']]; h['nl']=min(e['nl'],14); h['t']=int(e['mot']); h['sw']=round(e['sw']*20); h['cw']=min(round((hw-e['sw'])*5),255)
    for q in(0,1):
        E1=e['end'][q]; h['f'][0,q]=E1['f'];h['g'][0,q]=E1['g'];h['nb'][0,q*3:q*3+3]=[ni[v] if v else 65535 for v in E1['n']]
    if not e['mot']:
        cw=max(hw-e['sw'],2.6)
        for q in(0,1):
            a,b_=(X[0],X[1]) if q==0 else (X[-1],X[-2]); u=(b_-a)/max(np.hypot(*(b_-a)),1e-6); L_,R_=(lw[0],rw[0]) if q==0 else (rw[-1],lw[-1]); ends[e['j'][q]].append((a,u,max(L_,cw*.8),max(R_,cw*.8),min(cw,L_),min(cw,R_)))
    H.append(h); v=np.zeros(n+1,[('d','<i2',2),('l','u1'),('r','u1')]); acc=np.round((X-np.float32(X[0]))*50).astype(int); v['d'][1:]=np.diff(acc,axis=0); v['l']=np.clip(np.round(lw*5),0,255);v['r']=np.clip(np.round(rw*5),0,255); V.append(v); km+=s[-1]-s[0]; stat[e['nl']]+=(s[-1]-s[0])/1e3
# 교차로 안쪽 면: 만나는 길들의 끝을 이어 차도와 모퉁이 보도를 만든다. 모퉁이 둥글기는 연출이다
import mapbox_earcut as ec
def corner(p,u,q,v,n):
    """p(안쪽 방향 -u)와 q(안쪽 방향 -v)를 잇는 모퉁이 곡선"""
    m=(p+q)/2; d=u[0]*v[1]-u[1]*v[0]; g=np.hypot(*(q-p))
    if abs(d)>.17:
        w=q-p; a=(w[0]*v[1]-w[1]*v[0])/d; b_=(w[0]*u[1]-w[1]*u[0])/d            # p+a*u = q+b*v
        if a<=.5 and b_<=.5 and max(-a,-b_)<g*1.6: m=p+a*u
    s_=np.linspace(0,1,n)[:,None]; return p*(1-s_)**2+2*m*s_*(1-s_)+q*s_*s_
grp=collections.defaultdict(list); JV=[];JI=[];nj=0;area=[0.,0.]; jgeo=[]
for j,a in ends.items(): grp[jr(j)]+=a
for a in grp.values():
    if len(a)<3: continue
    c=np.mean([q[0] for q in a],0); a=sorted(a,key=lambda q:np.arctan2(*(q[0]-c)[::-1])); ring=[];strip=[]
    for i,(p,u,Lo,Ro,Lc,Rc) in enumerate(a):
        p2,u2,L2,R2,l2,r2=a[(i+1)%len(a)]; nl=np.array([-u[1],u[0]]); nr=np.array([u2[1],-u2[0]]); g=np.hypot(*(p2+nr*r2-p-nl*Lc)); n=int(np.clip(np.ceil(g/4),4,16))+1
        ci=corner(p+nl*Lc,u,p2+nr*r2,u2,n); co=corner(p+nl*Lo,u,p2+nr*R2,u2,n); ring+=[*ci]
        if Lo-Lc>.3 or R2-r2>.3: strip.append((ci,co))
    r=shapely.make_valid(shapely.Polygon(ring)); parts=[x for x in shapely.get_parts(r) if x.geom_type=='Polygon' and x.area>1]
    if not parts: continue
    r=shapely.union_all(parts)
    fc=P[tr.query(r,predicate='intersects')]; inn=shapely.area(shapely.intersection(shapely.union_all(fc),r))/r.area if len(fc) else 0.
    if r.area>9000 or (r.area>700 and inn<.55): continue            # 입체 교차처럼 실제 도로 면이 비어 있는 큰 자리는 메우지 않는다
    b0=r.bounds; V_=[];I_=[]; st=CELL; nj+=1; jgeo.append((c,r,strip,len(a)))
    for ci,co in strip:
        k0=len(V_); d=np.r_[0,np.cumsum(np.hypot(*np.diff(ci,axis=0).T))]
        for x,y,q in zip(ci,co,d): V_+=[(x[0],x[1],0.,q,1),(y[0],y[1],np.hypot(*(y-x)),q,1)]
        for k in range(len(ci)-1): o=k0+k*2; I_+=[o,o+1,o+2,o+1,o+3,o+2]
        area[1]+=abs(shapely.Polygon([*ci,*co[::-1]]).area)
    area[0]+=r.area
    for gx in np.arange(np.floor(b0[0]/st)*st,b0[2],st):
        for gy in np.arange(np.floor(b0[1]/st)*st,b0[3],st):
            y=shapely.clip_by_rect(r,gx,gy,gx+st,gy+st)                       # 지형 삼각망과 같은 대각선으로 한 번 더 나눠 땅에 꼭 맞춘다
            if y.is_empty: continue
            for x in shapely.get_parts(shapely.intersection(y,[shapely.Polygon([(gx,gy),(gx+st,gy),(gx,gy+st)]),shapely.Polygon([(gx+st,gy),(gx+st,gy+st),(gx,gy+st)])])).tolist():
                if x.geom_type!='Polygon' or x.area<.02: continue
                rs=[shapely.get_coordinates(q)[:-1] for q in [x.exterior,*x.interiors]]; k0=len(V_); cc=np.vstack(rs); V_+=[(q[0],q[1],0.,0.,0) for q in cc]; I_+=(ec.triangulate_float64(cc,np.cumsum([len(q) for q in rs]).astype(np.uint32)).astype(int)+k0).tolist()
    va=np.array(V_); ia=np.array(I_).reshape(-1,3); A_,B_,C_=[va[ia[:,q],:2] for q in range(3)]; z=(B_[:,0]-A_[:,0])*(C_[:,1]-A_[:,1])-(B_[:,1]-A_[:,1])*(C_[:,0]-A_[:,0]); ia[z<0]=ia[z<0][:,::-1]; JV.append((c,va));JI.append(ia[np.abs(z)>1e-3])
if os.environ.get('GW_DEBUG'): pickle.dump(jgeo,open(os.path.join(CACHE,'junc.pkl'),'wb'))
# 1 km 조각으로 모은다: 조각 가운데에서 2.5 cm 단위 좌표, 보도 폭 방향 거리, 길이 방향 거리, 종류
tj=collections.defaultdict(list); jt=[];buf=bytearray()
for i,(c,_) in enumerate(JV): tj[(int(c[0]//1000),int(c[1]//1000))].append(i)
for (kx,ky),q in sorted(tj.items()):
    va=np.vstack([JV[i][1] for i in q]); off=np.cumsum([0]+[len(JV[i][1]) for i in q]); ia=np.vstack([JI[i]+o for i,o in zip(q,off)]); assert len(va)<2**32
    v=np.zeros(len(va),[('p','<i2',2),('u','<u2'),('s','<u2')]); v['p']=np.round((va[:,:2]-[kx*1000+500,ky*1000+500])*40); v['u']=np.round(va[:,2]*100)+va[:,4]*32768; v['s']=np.minimum(np.round(va[:,3]*50),65535)
    jt.append({'x':kx,'y':ky,'nv':len(v),'ni':int(ia.size),'off':len(buf)}); buf+=v.tobytes()+ia.astype('<u4').tobytes()
t('교차로 면',nj,'gz',save_gz('junc.bgz',bytes(buf)),'차도, 보도 m2',[round(x) for x in area])
H=np.concatenate(H);V=np.concatenate(V); sz=save_gz('lanes.bgz',H.tobytes()+V.tobytes())
r=np.array([e['w']/e['w0'] for e in E_ if e['w0']]); t('측정 폭/대장 폭 분위',np.quantile(r,[.1,.5,.9]).round(2).tolist())
json.dump({'n':len(H),'nv':len(V),'junc':jt,'names':names,'en':[en[n] for n in names],'stats':{'km':round(km/1e3),'signals':int(sig),'crossings':int((H['f']&1).sum())}},open(os.path.join(CACHE,'lanes.json'),'w',encoding='utf-8'),ensure_ascii=False)
t('gz',sz,'구간',len(H),'점',len(V),'km',round(km/1e3),'신호 교차로',int(sig),'교차로',len(J),'차로별 km',{k:round(v) for k,v in sorted(stat.items())})
