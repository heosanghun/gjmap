"""수도관 배치와 수리계산.
- 정수장·배수지·송수관: 상수도사업본부 공개 급수구역도에서 옮긴 위치 (official)
- 배수관: 실제 도로 중심선을 따라 만든 '가상' 관망. 실제 관망도가 아니다.
수리계산: Hazen-Williams + 전역 경사법(Todini GGA), 배수지별로 독립 계산"""
from common import *
import pickle, collections, scipy.sparse as sp
from scipy.sparse.linalg import splu
from scipy.sparse.csgraph import dijkstra, connected_components
from scipy.spatial import cKDTree
t=T(); gr=Ground(); A=pickle.load(open(os.path.join(CACHE,'admin.pkl'),'rb')); base=json.load(open(os.path.join(CACHE,'base.json'),encoding='utf-8'))
OFF=json.load(open(os.path.join(ROOT,'pipeline',CT['official']),encoding='utf-8')); rng=np.random.default_rng(20261228)
city=A['city']
# ---------- 공개 급수구역도 좌표 맞춤 ----------
MAP='control' in OFF      # 그림으로 된 급수구역도가 있는 도시. 없으면 주소로 위치를 찾는다
if MAP:
    from pyproj import Transformer as TR
    m2ll=TR.from_crs(3857,4326,always_xy=True); ll2m=TR.from_crs(4326,3857,always_xy=True)
    full=lambda p:np.asarray(p,float)/3+np.array([380,180])
    cp=np.array([full(c['px']) for c in OFF['control']]); cm=np.array([ll2m.transform(*c['ll']) for c in OFF['control']])
    sc=(cm[1,0]-cm[0,0])/(cp[1,0]-cp[0,0]); par=np.array([sc,*(cm-cp*[sc,-sc]).mean(0)])
    def px2xy(p,par=None):
        par=PAR if par is None else par; p=np.atleast_2d(full(p)); X,Y=par[1]+p[:,0]*par[0],par[2]-p[:,1]*par[0]
        return ll2xy(*m2ll.transform(X,Y))
    from PIL import Image
    im=np.asarray(Image.open(os.path.join(ROOT,'data/raw/waterworks/img_area.png')).convert('RGB')).astype(int)
    fit={'method':'control','err_m':None}
    if not os.environ.get('GW_FIXTURE'):
        # 지도 바깥 경계선(회색)과 실제 시 경계를 맞춘다
        r,gc,bb=im[...,0],im[...,1],im[...,2]; dark=(abs(r-gc)<30)&(abs(gc-bb)<30)&(r<175)&(r>70)
        from scipy.ndimage import label
        from scipy.ndimage import find_objects
        lb,_n=label(dark,np.ones((3,3))); sz=np.bincount(lb.ravel()); ob=find_objects(lb)      # 길게 이어진 덩어리 = 경계선(글자 제외)
        dark=np.isin(lb,[k+1 for k,o in enumerate(ob) if sz[k+1]>300 and max(o[0].stop-o[0].start,o[1].stop-o[1].start)>90])
        yy,xx=np.nonzero(dark)
        out_=max(shapely.get_parts(city.buffer(30).buffer(-30)),key=lambda p:p.area); lp=shapely.get_coordinates(shapely.segmentize(shapely.LineString(out_.exterior.coords),60))
        lon,lat=TR.from_crs(EPSG,4326,always_xy=True).transform(lp[:,0]+O[0],lp[:,1]+O[1]); LM=np.column_stack(ll2m.transform(lon,lat)); LM=LM[::max(1,len(LM)//1500)]
        tree=cKDTree(np.column_stack([xx,yy]))
        P0=par.copy(); px=lambda q:np.column_stack([(LM[:,0]-P0[1])/(q[0]*P0[0])-q[1],(P0[2]-LM[:,1])/(q[0]*P0[0])-q[2]])
        def res(q,cap=12.): return np.minimum(tree.query(px(q),distance_upper_bound=cap)[0],cap)
        # 넓은 범위를 훑어 시작점을 고른 뒤 허용 거리를 줄여 가며 맞춘다
        best=min(((k,dx,dy) for k in np.arange(.94,1.061,.02) for dx in range(-48,49,8) for dy in range(-48,49,8)),key=lambda q:res(q,25.)[::4].mean())
        for cap in(25.,12.,6.):
            for _ in range(3):
                st_=[.004,1.5,1.5] if cap>6 else [.001,.4,.4]
                best=min(((best[0]+i*st_[0],best[1]+j*st_[1],best[2]+k*st_[2]) for i in range(-4,5) for j in range(-4,5) for k in range(-4,5)),key=lambda q:res(q,cap)[::2].mean())
        q=best; m=P0[0]*q[0]; par=np.array([m,P0[1]+q[1]*m,P0[2]-q[2]*m]); e=res(q,1e9)*m*np.cos(np.radians(35.15))
        fit={'method':'boundary','err_m':round(float(np.median(e)),0),'p90_m':round(float(np.quantile(e,.9)),0),'scale':round(float(q[0]),4),'shift_px':[round(float(v),1) for v in q[1:]]}
    PAR=par; t('georef',fit,'m/px',round(par[0]*.8176,1))
    def region(xy):
        lon,lat=TR.from_crs(EPSG,4326,always_xy=True).transform(xy[:,0]+O[0],xy[:,1]+O[1]); X,Y=ll2m.transform(lon,lat)
        i=np.clip(((X-PAR[1])/PAR[0]).round().astype(int),0,1399);j=np.clip(((PAR[2]-Y)/PAR[0]).round().astype(int),0,729); c=im[j,i]
        r,g_,b=c.T; out=np.full(len(xy),-1); out[(b-g_>25)&(r-g_>15)]=0; out[(b-r>35)&(b-g_>20)]=1; out[(g_-b>40)&(g_-r>15)]=1; return out
else:
    fit={'method':'address','err_m':None}
    from locate import locate
    SV=collections.defaultdict(set)                     # 구마다 물을 대는 정수장(공식 급수구역). 한 곳뿐인 구는 그 정수장만 쓴다
    for p_ in OFF['plants']:
        for g_ in p_.get('serves',[]): SV[g_].add(p_['id'])
    def region(xy):
        out=np.full(len(xy),-1)
        for g_,s_ in SV.items():
            if len(s_)==1: out[shapely.contains_xy(A['gu'][g_],xy)]=PID.index(next(iter(s_)))
        return out
# ---------- 도로 중심선 그래프 ----------
b=(base['x0'],base['y0'],base['x0']+(base['w']-1)*CELL,base['y0']+(base['h']-1)*CELL); Ls=[];W=[];RN=[]
for p in layers(find('*도로구간*.zip','TL_SPRD_MANAGE*.shp')):
    g,f=read(p,columns=['RN','ROAD_BT','SIG_CD'],bbox=b); g,i=shapely.get_parts(g,return_index=True); Ls.append(g)
    W.append(np.nan_to_num(np.array([float(v or 0) for v in f['ROAD_BT']]))[i]); RN.append(np.array([str(v or '') for v in f['RN']],object)[i]); t(p,len(g))
L=np.concatenate(Ls);W=np.concatenate(W);RN=np.concatenate(RN); shapely.prepare(city); k=shapely.intersects(city,L)&(shapely.length(L)>1)
L=L[k];W=W[k];RN=RN[k]; mot=np.array(['고속' in n or '순환도로' in n for n in RN]); L=L[~mot];W=W[~mot];RN=RN[~mot]
S=shapely.get_parts(shapely.node(shapely.union_all(shapely.set_precision(L,0.5)))); S=S[shapely.length(S)>0.6]; t('noded',len(S))
rt=shapely.STRtree(L); near=rt.nearest(shapely.line_interpolate_point(S,0.5,normalized=True)); sw=np.where(W[near]>0,W[near],6.0); sn=RN[near]
c0=shapely.get_coordinates(shapely.get_point(S,0));c1=shapely.get_coordinates(shapely.get_point(S,-1))
def nid(cs):
    q=np.round(cs/1.0).astype(np.int64); _,f,i=np.unique(q[:,0]*10**7+q[:,1],return_index=True,return_inverse=True); return cs[f],i.ravel()
N,ix=nid(np.vstack([c0,c1])); ea,eb=ix[:len(S)],ix[len(S):]; el=shapely.length(S)
# 끊긴 곳(12 m 이내)을 잇는다
cc=connected_components(sp.coo_matrix((np.ones(len(ea)),(ea,eb)),(len(N),)*2),False)[1]; pr=cKDTree(N).query_pairs(12,output_type='ndarray'); pr=pr[cc[pr[:,0]]!=cc[pr[:,1]]]
if len(pr):
    S=np.concatenate([S,shapely.linestrings(np.stack([N[pr[:,0]],N[pr[:,1]]],1))]); ea=np.r_[ea,pr[:,0]];eb=np.r_[eb,pr[:,1]];el=np.r_[el,np.maximum(np.hypot(*(N[pr[:,0]]-N[pr[:,1]]).T),1)]; sw=np.r_[sw,np.full(len(pr),6.)];sn=np.r_[sn,np.full(len(pr),'',object)]
cc=connected_components(sp.coo_matrix((np.ones(len(ea)),(ea,eb)),(len(N),)*2),False)[1]; main=np.bincount(cc).argmax(); k=(cc[ea]==main)&(ea!=eb); S,ea,eb,el,sw,sn=[v[k] for v in(S,ea,eb,el,sw,sn)]; t('graph nodes',len(np.unique(np.r_[ea,eb])),'edges',len(ea),'km',round(el.sum()/1e3))
# ---------- 수요: 건물 연면적 비례, 총량은 공식 통계 ----------
Bd=np.load(os.path.join(CACHE,'bdem.npz')); st=OFF['stats']; Qday=st['lpcd_2025']*st['pop_2025']/1000   # m3/일
wt=Bd['a']*np.array([1.0,1.0,1.1,1.6,.6,.35,.5])[Bd['u'].astype(int)]
mid=shapely.get_coordinates(shapely.line_interpolate_point(S,0.5,normalized=True)); lt=shapely.STRtree(S); bp=shapely.points(Bd['x'],Bd['y']); be=lt.nearest(bp); bd=shapely.distance(bp,S[be]); okb=bd<150
if OFF.get('dong_pop'):
    # 가정용은 동별 급수인구에, 나머지는 구별 사용량에서 가정용을 뺀 양에 맞춘다. 동과 구 안에서는 건물 연면적으로 나눈다
    home=np.isin(Bd['u'].astype(int),[0,1])&okb; w2=np.zeros(len(wt)); U_=OFF['use']; pc=U_['home']/sum(d_['pop'] for d_ in OFF['dong_pop']); left=dict(U_['gu']); chk_=[]
    for d_ in OFF['dong_pop']:
        ar_=shapely.union_all([g for c,n,g in A['dong'] if gu_of(c)==d_['gu'] and n in d_['dong']]); shapely.prepare(ar_); m=home&shapely.contains_xy(ar_,Bd['x'],Bd['y']); assert m.any(),d_
        w2[m]=Bd['a'][m]/Bd['a'][m].sum()*d_['pop']*pc; left[d_['gu']]-=d_['pop']*pc; chk_.append((round(float(Bd['a'][m].sum()/d_['pop'])),d_['hdong'][0]))
    assert min(left.values())>0,left
    for g_,v in left.items(): m=~home&okb&shapely.contains_xy(A['gu'][g_],Bd['x'],Bd['y']); w2[m]=wt[m]/wt[m].sum()*v
    t('1인당 주거 연면적 m2(동 대응 점검)',sorted(chk_)); wt=w2
de=np.bincount(be[okb],wt[okb],len(S)); de*=Qday/24/de.sum()               # m3/h
# 건물이 없는 말단 도로는 관을 놓지 않는다
alive=np.ones(len(S),bool)
for _ in range(60):
    dg=np.bincount(np.r_[ea[alive],eb[alive]],minlength=len(N)); r=alive&(de<=0)&((dg[ea]==1)|(dg[eb]==1))
    if not r.any(): break
    alive[r]=False
z=gr(N[:,0],N[:,1]); hi=(z[ea]>230)|(z[eb]>230); alive&=~hi
S,ea,eb,el,sw,sn,de=[v[alive] for v in(S,ea,eb,el,sw,sn,de)]; t('piped edges',len(S),'km',round(el.sum()/1e3))
# ---------- 배수지 급수구역 ----------
for p_ in OFF['plants']:                                # 시 밖의 정수장: 그 방향의 시 경계에서 가장 가까운 큰길을 물이 들어오는 자리로 본다
    if 'toward' in p_:
        q_=np.unique(np.r_[ea[sw>=15],eb[sw>=15]]); q_=q_[shapely.distance(city.boundary,shapely.points(N[q_]))<600]; p_['xy']=np.round(N[q_[np.argmin(np.hypot(*(N[q_]-ll2xy(*p_['toward'])).T))]],1).tolist(); print('인입점',p_['name'],p_['xy'])
TK=OFF['tanks']; TX=np.array([px2xy(k['px'])[0] if MAP else locate(k,A,gr) for k in TK]); gn={}
dong=A['dong']; 
def where(xy):
    p=shapely.Point(xy)
    for c,n,g in dong:
        if g.contains(p): return gu_of(c),n
    return '',''
amb=[i for i,k in enumerate(TK) if k.get('ambiguous')]
if len(amb)==2 and where(TX[amb[0]])[0]=='서구' and where(TX[amb[1]])[0]!='서구': TX[amb]=TX[amb[::-1]]    # 서구의 배수지는 풍암(3,000m3) 한 곳
used=np.unique(np.r_[ea,eb]); lb_=connected_components(sp.coo_matrix((np.ones(len(ea)),(ea,eb)),(len(N),)*2),False)[1][used]; used=used[lb_==np.bincount(lb_).argmax()]; nt=cKDTree(N[used]); zones=sorted({k['zone'] for k in TK if not k.get('off')}); Z={}
for zn in zones:
    ii=[i for i,k in enumerate(TK) if k['zone']==zn and not k.get('off')]; xy=TX[ii].mean(0); vol=sum(TK[i]['vol'] or 0 for i in ii); d,j=nt.query(xy); Z[zn]={'vol':vol,'plant':TK[ii[0]]['plant'],'node':int(used[j]),'d':d,'xy':xy,'dem':TK[ii[0]].get('dem'),'lwl':TK[ii[0]].get('lwl'),'hwl':TK[ii[0]].get('hwl')}
    if any(Z[o_]['node']==Z[zn]['node'] for o_ in Z if o_!=zn):      # 이미 다른 배수지가 붙은 절점이면 다음으로 가까운 절점
        for d,j in zip(*nt.query(xy,30)):
            if all(Z[o_]['node']!=int(used[j]) for o_ in Z if o_!=zn): Z[zn].update(node=int(used[j]),d=d); break
cost=el*np.where(sw>=20,.75,np.where(sw>=10,.9,1.15)); PID=list(dict.fromkeys(Z[k]['plant'] for k in zones)) if not MAP else ['deoknam','yongyeon']; pl=np.array([PID.index(Z[k]['plant']) for k in zones])
# 배수지에서 관로를 따라 가까운 곳부터 넓힌다. 용량(목표 수요) 대비 덜 찬 구역이 먼저 넓힌다.
# 공개 급수구역도에서 다른 정수장 색인 곳은 건너뛰고(배수지 1.5 km 안은 예외), 남은 곳은 마지막에 이웃 구역에 붙인다
import heapq
rn=region(N); nd=np.bincount(ea,de/2,len(N))+np.bincount(eb,de/2,len(N)); used=np.unique(np.r_[ea,eb])
vol=np.array([Z[k]['vol'] or 1 for k in zones],float)**.85; tt=np.zeros(len(zones))
for v in range(len(PID)):
    m=pl==v
    if not MAP:
        s_=sum(OFF['stats']['gu_pop'].get(g_,1)/len(x_) for g_,x_ in SV.items() if PID[v] in x_); tt[m]=vol[m]/vol[m].sum()*s_; continue
    share=nd[(rn==v)].sum()+nd[(rn<0)|(rn>1)].sum()/2; tt[m]=vol[m]/vol[m].sum()*share
OWN=None
if any(k.get('own') for k in TK):
    # 배수지마다 공식 급수지역(동, 읍면)이 있는 도시: 그 동의 수요를 맡은 배수지끼리 용량대로 나눈다. 맡은 곳이 없는 동은 pool 배수지가 나눠 맡는다
    dn_=np.full(len(N),-1); nm_=[n for c,n,g in dong]
    for q_,(c,n,g) in enumerate(dong): shapely.prepare(g); dn_[shapely.contains_xy(g,N)]=q_
    ow={zn:[x for k in TK if k['zone']==zn for x in k.get('own',[])] for zn in zones}; po={k['zone'] for k in TK if k.get('pool')}; fn_=[f'{gu_of(c)} {n}' for c,n,g in dong]; M_=np.array([[n in ow[zn] or f in ow[zn] for n,f in zip(nm_,fn_)]+[False] for zn in zones]); v_=np.array([Z[k]['vol'] or 15000 for k in zones],float); qd=np.bincount(dn_[dn_>=0],nd[dn_>=0],len(nm_)); de_=np.zeros(len(zones))
    for x_ in ow.values(): assert set(x_)<=set(nm_)|set(fn_),set(x_)-set(nm_)-set(fn_)      # 이름이 겹치는 동은 '구 동'으로 적는다
    for q_ in range(len(nm_)):
        m=M_[:,q_] if M_[:,q_].any() else np.array([k in po for k in zones]); de_[m]+=qd[q_]*v_[m]/v_[m].sum()
    for k,d_ in zip(zones,de_): Z[k]['dem']=max(float(d_),1e-3)
    OWN=~M_[:,dn_]&M_[:,dn_].any(0); t('동별 수요로 나눈 목표 m3/일',{k:round(float(d_*24)) for k,d_ in zip(zones,de_)})
DEM=not MAP and all(Z[k]['dem'] for k in zones)
if DEM: tt=np.array([Z[k]['dem'] for k in zones],float)       # 공식 급수인구와 정수 생산량으로 나눈 구역별 수요
zg=gr(N[:,0],N[:,1])
def pen(i,n):      # 배수지 수위로 물을 줄 수 없는 높은 땅과, 가압이 필요 없는 낮은 땅은 나중에 넓힌다
    k=Z[zones[i]]; o_=6. if OWN is not None and OWN[i,n] else 1.
    if k['lwl'] is None: return o_
    return o_*5. if zg[n]>k['lwl']-12 else 4. if k['plant']!=zones[i] and zg[n]<k['lwl']-65 else o_
tt*=nd.sum()/tt.sum(); nb=[[] for _ in range(len(N))]
for i,(a_,b_) in enumerate(zip(ea.tolist(),eb.tolist())): nb[a_].append((b_,cost[i]));nb[b_].append((a_,cost[i]))
zi=np.full(len(N),-1); fr=[[] for _ in zones]; q=np.zeros(len(zones)); held=[]
for i,k in enumerate(zones):
    if zi[Z[k]['node']]>=0: raise SystemExit('배수지 두 곳이 같은 관로 끝에 붙음: '+k)
    zi[Z[k]['node']]=i
def push(i,n,d,free):
    for m_,c in nb[n]:
        if zi[m_]<0:
            near=np.hypot(*(N[m_]-Z[zones[i]]['xy']))<1500
            if free or near or rn[m_] in(-1,2) or rn[m_]==pl[i]: heapq.heappush(fr[i],(d+c*pen(i,m_),m_))
            else: held.append((d+c,i,m_))
for i,k in enumerate(zones): push(i,Z[k]['node'],0.,False); q[i]+=nd[Z[k]['node']]
act=[(0.,i) for i in range(len(zones))]; heapq.heapify(act)
while act:
    _,i=heapq.heappop(act)
    while fr[i] and zi[fr[i][0][1]]>=0: heapq.heappop(fr[i])
    if not fr[i]: continue
    d,n=heapq.heappop(fr[i]); zi[n]=i; q[i]+=nd[n]; push(i,n,d,False); heapq.heappush(act,(q[i]/tt[i],i))
hp=[(d,n,i) for d,i,n in held]; heapq.heapify(hp); n0=int((zi[used]<0).sum())
while hp:
    d,n,i=heapq.heappop(hp)
    if zi[n]>=0: continue
    zi[n]=i
    for m_,c in nb[n]:
        if zi[m_]<0: heapq.heappush(hp,(d+c,m_,i))
zi[zi<0]=0; t('색이 다른 곳에 붙인 절점',n0)
if DEM and OFF.get('dong_pop'):
    # 이웃에 둘러싸여 목표 수요를 못 채운 작은 구역은, 목표를 넘긴 이웃에서 가까운 곳부터 넘겨받는다
    q=np.bincount(zi,nd,len(zones)); src_n={Z[k]['node'] for k in zones}
    for i in np.argsort(q/tt):
        if q[i]>.75*tt[i]: break
        hp=[(0.,Z[zones[i]]['node'])]; seen=set()
        while hp and q[i]<.95*tt[i]:
            d,n=heapq.heappop(hp)
            if n in seen: continue
            seen.add(n); j=zi[n]
            if j!=i:
                if n in src_n or q[j]-nd[n]<.9*tt[j]: continue
                q[j]-=nd[n];q[i]+=nd[n];zi[n]=i
            for m_,c in nb[n]:
                if m_ not in seen: heapq.heappush(hp,(d+c*pen(i,m_),m_))
# 연결이 끊긴 조각은 이웃 구역에 붙인다
for _ in range(6):
    same=zi[ea]==zi[eb]; c2=connected_components(sp.coo_matrix((np.ones(same.sum()),(ea[same],eb[same])),(len(N),)*2),False)[1]; root={i:c2[Z[k]['node']] for i,k in enumerate(zones)}
    for i,k in enumerate(zones): zi[Z[k]['node']]=i
    lost=np.array([c2[n]!=root[zi[n]] for n in range(len(N))]); lost[np.setdiff1d(np.arange(len(N)),used)]=False
    if not lost.any(): break
    ch=False
    for a_,b_ in((ea,eb),(eb,ea)):
        m=lost[a_]&~lost[b_]; 
        if m.any():
            comp=dict(zip(c2[a_[m]],zi[b_[m]])); s=np.isin(c2,list(comp))&lost; zi[s]=[comp[c] for c in c2[s]]; lost=lost&~s; ch=True
    if not ch: break
same=zi[ea]==zi[eb]; t('zone demand/target m3/h',{k:(int(v),int(w)) for k,v,w in zip(zones,np.bincount(zi,nd,len(zones)),tt)},'경계 밸브',int((~same).sum()))
# ---------- 실증 후보 생활권·소블록 (임의 경계) ----------
TARGET=CT['target']; closed=~same; blocks=[]; eblk=np.full(len(S),-1); areas=[]
for lab,gu,dn in TARGET:
    ar=shapely.union_all([g for c,n,g in dong if n==dn and gu in(n,gu_of(c))])
    if ar.is_empty: print('!! 동을 찾지 못함',gu,dn); continue
    areas.append({'id':lab,'gu':gu,'dong':dn,'ring':[np.round(shapely.get_coordinates(p.exterior),1).tolist() for p in shapely.get_parts(shapely.simplify(ar,5)) if p.area>1e4]})
    # 큰길(폭 25 m 이상)의 관은 간선으로 남기고, 큰길 사이 골목 관망을 소블록 후보로 삼는다
    mp=shapely.points((N[ea]+N[eb])/2); ins=shapely.contains(ar,mp)
    if el[ins].sum()<2e4: ins=shapely.contains(ar.buffer(400),mp)       # 동이 작으면 둘레 400 m까지 생활권으로 본다
    free=ins&same&(sw<25); got=0; rej=set(); wide=False
    while got<3:
        q_=np.nonzero(free)[0]; q_=q_[~np.isin(q_,list(rej))]
        if not len(q_):
            if wide or not (OFF.get('dong_pop') or OWN is not None): break
            wide=True; mb=np.zeros(len(N),bool)                       # 동 안에서 3개를 못 채우면 둘레 700 m까지 넓혀 찾는다
            for B in blocks: mb[np.r_[ea[B['e']],eb[B['e']]]]=True
            free=shapely.contains(ar.buffer(700),mp)&same&(sw<30)&~(mb[ea]|mb[eb]); rej=set(); continue
        c=connected_components(sp.coo_matrix((np.ones(len(q_)),(ea[q_],eb[q_])),(len(N),)*2),False)[1][ea[q_]]; sc=np.bincount(c,de[q_])*np.minimum(np.bincount(c,el[q_])/2500,1)**2; e=q_[c==sc.argmax()]
        if el[e].sum()>7000:                                            # 크면 한쪽 끝에서부터 6 km만 떼어 낸다
            C=(N[ea[e]]+N[eb[e]])/2; s0=int(ea[e[np.argmax(((C-C.mean(0))**2).sum(1))]]); gs=sp.coo_matrix((np.r_[el[e],el[e]],(np.r_[ea[e],eb[e]],np.r_[eb[e],ea[e]])),(len(N),)*2).tocsr(); dm=dijkstra(gs,indices=s0); r_=np.maximum(dm[ea[e]],dm[eb[e]]); e=e[np.argsort(r_)]; e=e[np.cumsum(el[e])<=6000]
            c3=connected_components(sp.coo_matrix((np.ones(len(e)),(ea[e],eb[e])),(len(N),)*2),False)[1]; e=e[c3[ea[e]]==c3[s0]]
        # 이미 정한 블록을 모두 닫아도 블록마다 간선에서 닿는 연결이 2곳 이상인지 본다
        T_=[B['e'] for B in blocks]+[e]; nk=np.full(len(N),-1)
        for i_,x_ in enumerate(T_): nk[np.r_[ea[x_],eb[x_]]]=i_
        out=(~closed)&(nk[ea]<0)&(nk[eb]<0); g_=sp.coo_matrix((np.ones(out.sum()),(ea[out],eb[out])),(len(N),)*2); cc_=connected_components(g_,False)[1]; good=True; zz=int(zi[ea[e[0]]])
        for i_,x_ in enumerate(T_):
            m1=(~closed)&(nk[ea]==i_)&(nk[eb]<0);m2=(~closed)&(nk[eb]==i_)&(nk[ea]<0); on=np.unique(np.r_[eb[m1],ea[m2]]); zk=int(zi[ea[x_[0]]]); good&=(cc_[on]==cc_[Z[zones[zk]]['node']]).sum()>=2
        if not good or el[e].sum()<900: rej|=set(e.tolist()); continue
        eblk[e]=len(blocks); got+=1; blocks.append({'id':f'{lab}{got}','area':lab,'gu':gu,'dong':dn,'zone':zones[zz],'e':e})
        nn=np.zeros(len(N),bool); nn[np.r_[ea[e],eb[e]]]=True; free&=~(nn[ea]|nn[eb])
for bi,B in enumerate(blocks):
    e=B['e']; nn=np.zeros(len(N),bool); nn[ea[e]]=nn[eb[e]]=True; B['nn']=nn
nblk=np.full(len(N),-1)
for bi,B in enumerate(blocks): nblk[B['nn']]=bi
for bi,B in enumerate(blocks):
    x=np.nonzero((~closed)&(eblk!=bi)&(nblk[ea]!=nblk[eb])&((nblk[ea]==bi)|(nblk[eb]==bi)))[0]
    x2=np.nonzero((~closed)&(eblk<0)&(nblk[ea]==bi)&(nblk[eb]==bi))[0]; eblk[x2]=bi; B['e']=np.r_[B['e'],x2]; B['bd']=x
# 블록 유입점: 배수지에서 가까운 외부 연결 2곳(상시, 예비). 나머지는 경계 밸브 닫힘
bo=np.unique(np.concatenate([B['bd'] for B in blocks])) if blocks else np.array([],int); op=~closed; op[bo]=False
def reach(o,zz):
    g=sp.coo_matrix((np.r_[el[o],el[o]],(np.r_[ea[o],eb[o]],np.r_[eb[o],ea[o]])),(len(N),)*2).tocsr(); return dijkstra(g,indices=Z[zz]['node'])
for B in blocks:
    r=reach(op,B['zone']); x=B['bd']; ot=np.where(B['nn'][ea[x]],eb[x],ea[x]); inn=np.where(B['nn'][ea[x]],ea[x],eb[x]); ok=np.isfinite(r[ot]); x,ot,inn=x[ok],ot[ok],inn[ok]; o=np.argsort(r[ot]-sw[x]*8); B['in']=int(x[o[0]]); P0=N[inn[o[0]]]; far=np.argmax(np.hypot(*(N[inn]-P0).T)); B['in2']=int(x[far]); op[B['in']]=True
closed=~op
# 폐쇄로 고립된 관은 다시 연다
for _ in range(8):
    o=~closed; c2=connected_components(sp.coo_matrix((np.ones(o.sum()),(ea[o],eb[o])),(len(N),)*2),False)[1]; rt_=np.array([c2[Z[k]['node']] for k in zones]); iso=(c2!=rt_[zi]); iso[np.setdiff1d(np.arange(len(N)),used)]=False
    cand=np.nonzero(closed&same&(iso[ea]!=iso[eb])&(eblk<0)&~((nblk[ea]>=0)|(nblk[eb]>=0)))[0]
    if not len(cand): break
    seen=set()
    for x in cand:
        c=c2[ea[x]] if iso[ea[x]] else c2[eb[x]]
        if c not in seen: seen.add(c); closed[x]=False
keep=~(iso[ea]&iso[eb]); lostkm=el[~keep].sum()/1e3; t('blocks',[(B['id'],len(B['e']),round(el[B['e']].sum()/1e3,1),'km') for B in blocks],'고립 제외 km',round(lostkm,1))
# ---------- 관경 산정 ----------
DN=np.array([80,100,150,200,250,300,400,500,600,700,800,900,1000,1200,1350,1500,1800,2000]); VMAX=np.array([.45,.5,.6,.65,.7,.8,.9,1,1.1,1.15,1.2,1.25,1.3,1.35,1.4,1.5,1.6,1.7])
PAT=np.array([.55,.46,.42,.41,.45,.62,.95,1.32,1.42,1.28,1.18,1.12,1.15,1.12,1.05,1.02,1.05,1.18,1.36,1.42,1.35,1.2,.98,.93]); PAT/=PAT.mean(); PK=PAT.max()
o=np.nonzero(~closed&keep)[0]; ndm=np.zeros(len(N)); eo=np.ones(len(S)); 
for a_ in(ea,eb): np.add.at(ndm,a_[keep],de[keep]/2)
ndm[iso]=0; qt=np.zeros(len(S)); lk={}; 
for x in o: lk[(int(ea[x]),int(eb[x]))]=int(x);lk[(int(eb[x]),int(ea[x]))]=int(x)
g=sp.coo_matrix((np.r_[cost[o],cost[o]],(np.r_[ea[o],eb[o]],np.r_[eb[o],ea[o]])),(len(N),)*2); g=sp.csr_matrix(g); src=np.array([Z[k]['node'] for k in zones]); dist,pred,_=dijkstra(g,indices=src,return_predecessors=True,min_only=True); acc=ndm.copy()
for n in np.argsort(-np.where(np.isfinite(dist),dist,-1)):
    p=pred[n]
    if p>=0: qt[lk[(int(p),int(n))]]+=acc[n]; acc[p]+=acc[n]
cap=np.pi/4*(DN/1000)**2*VMAX*3600; dn=DN[np.minimum(np.searchsorted(cap,qt*PK),len(DN)-1)].astype(float); dn=np.maximum(dn,np.where(sw>=25,200,np.where(sw>=12,150,np.where(sw>=6,100,80)))); 
for B in blocks: dn[[B['in'],B['in2']]]=np.maximum(dn[[B['in'],B['in2']]],200)
mains=None
def build_mains(zd):
    mains=[]; PX={p['id']:(px2xy(p['px'])[0] if MAP else np.asarray(locate(p,A,gr))) for p in OFF['plants']}
    def add_main(m,p):
        q=sum(zd.get(k,0) for k in m['to'])/24; d=float(DN[min(np.searchsorted(cap,q*1.2),len(DN)-1)]) if q else 800.; p=shapely.get_coordinates(shapely.segmentize(shapely.LineString(p),40)); mains.append({'plant':m['plant'],'to':m['to'],'link':m.get('link',False),'dn':d,'q':round(q,1),'pts':np.round(np.column_stack([p,gr(p[:,0],p[:,1])-2.0-d/2000]),1).tolist(),'km':round(float(np.hypot(*np.diff(p,axis=0).T).sum()/1e3),2)})
    if MAP:
        for m in OFF['mains']: add_main(m,px2xy(m['pts']))
    else:
        # 송수관 노선이 공개되지 않은 도시: 정수장에서 배수지까지 큰길을 따라가는 가장 짧은 길로 만든 가상 노선
        cw=el*np.where(sw>=20,.6,np.where(sw>=10,.8,1.4)); E_={}
        for j,(x,y) in enumerate(zip(ea.tolist(),eb.tolist())):
            for k_ in((x,y),(y,x)):
                if k_ not in E_ or cw[j]<cw[E_[k_]]: E_[k_]=j
        g_=sp.csr_matrix((np.minimum(1e9,[cw[j] for j in E_.values()]),(np.array([k_[0] for k_ in E_]),np.array([k_[1] for k_ in E_]))),(len(N),)*2)
        lb_=sp.csgraph.connected_components(g_,directed=False)[1]; u_=np.asarray(used); u_=u_[lb_[u_]==np.bincount(lb_[u_]).argmax()]     # 떨어진 길 조각에 있는 정수장은 가장 큰 도로망의 가까운 곳에 잇는다
        for pid in PID:
            s0=int(u_[np.argmin(np.hypot(*(N[u_]-PX[pid]).T))]); D_,P_=dijkstra(g_,indices=s0,return_predecessors=True); down=collections.defaultdict(list)
            for zn in zones:
                if Z[zn]['plant']!=pid: continue
                n=Z[zn]['node']; assert np.isfinite(D_[n]),zn
                while n!=s0: down[E_[(int(P_[n]),n)]].append((zn,int(P_[n]))); n=int(P_[n])
            grp=collections.defaultdict(list)
            for j,v in down.items(): grp[tuple(sorted(x for x,_ in v))].append(j)
            for to,js in grp.items():
                for l in shapely.get_parts(shapely.line_merge(shapely.union_all(S[js]))): add_main({'plant':pid,'to':list(to)},shapely.get_coordinates(l))
            for zn in zones:                                    # 관로 끝에서 배수지까지, 정수장에서 첫 관로까지
                if Z[zn]['plant']==pid and Z[zn]['d']>5: add_main({'plant':pid,'to':[zn]},[N[Z[zn]['node']],Z[zn]['xy']])
            if np.hypot(*(N[s0]-PX[pid]))>5: add_main({'plant':pid,'to':[z_ for z_ in zones if Z[z_]['plant']==pid]},[PX[pid],N[s0]])
    return mains,PX
if OFF.get('pipe_dn'):
    # 구마다 공식 관경별 연장에 맞춘다. 물이 많이 흐르는 관부터 큰 관경을 준다. 공급관도 공식 배수관 통계에 들어 있어 함께 나눈다
    mains,PX=build_mains({k:float(ndm[zi==i].sum())*24 for i,k in enumerate(zones)}); DN=np.unique(np.r_[DN,[350,450,1100,1650]]); kk=np.nonzero(keep)[0]
    mp=np.array([m['pts'][len(m['pts'])//2][:2] for m in mains]); C_=np.vstack([mid[alive][kk],mp]); ln_=np.r_[el[kk],[m['km']*1e3 for m in mains]]; q_=np.r_[qt[kk]*PK,[m['q']*1.2 for m in mains]]; d0=np.r_[dn[kk],[m['dn'] for m in mains]]; w_=np.r_[sw[kk],np.full(len(mains),99.)]; nd_=d0.copy()
    fx=np.r_[(eblk[kk]>=0)|np.isin(kk,[B[k] for B in blocks for k in('in','in2')]),np.zeros(len(mains),bool)]; rk=np.where(w_<15,np.minimum(d0,250),d0); q_=np.where(w_<15,np.minimum(q_,150),q_)      # 소블록 안의 관은 계산한 관경을 그대로 두고, 좁은 길에는 큰 관을 놓지 않는다
    for g_,h_ in OFF['pipe_dn'].items():
        m=np.nonzero(shapely.contains_xy(A['gu'][g_],C_[:,0],C_[:,1]))[0]; tot_=ln_[m].sum(); ds=np.array(sorted(int(k) for k in h_)); hh_=np.array([h_[str(k)] for k in ds],float); hh_*=tot_/hh_.sum()
        for j in m[fx[m]]: hh_[min(np.searchsorted(ds,d0[j]),len(ds)-1)]-=ln_[j]
        cu=np.cumsum(np.maximum(hh_,0)); m=m[~fx[m]]; m=m[np.lexsort((w_[m],q_[m],rk[m]))]; f_=(np.cumsum(ln_[m])-ln_[m]/2)/ln_[m].sum(); nd_[m]=np.clip(ds[np.minimum(np.searchsorted(cu/cu[-1],f_),len(ds)-1)],80,2000)
    dn[kk]=nd_[:len(kk)]
    for m,v in zip(mains,nd_[len(kk):]): m['dn']=float(v)
    for B in blocks: dn[[B['in'],B['in2']]]=np.maximum(dn[[B['in'],B['in2']]],200)
# ---------- 수리계산 ----------
def gga(nn,a,bb,ln,d,dem,fix,hfix,q0=None,C=120.,emit=None):
    """a->bb 관로. 단위 m, m3/s. emit=(node, coef): q=coef*sqrt(압력)"""
    m=len(a); R=10.667*ln/(C**1.852*(d/1000)**4.871); fr=np.ones(nn,bool); fr[fix]=False; mp=np.full(nn,-1); mp[fr]=np.arange(fr.sum()); nf=int(fr.sum()); q=np.full(m,1e-3) if q0 is None else q0.copy(); H=np.zeros(nn);H[fix]=hfix; ze=None
    inc=sp.csr_matrix((np.r_[-np.ones(m),np.ones(m)],(np.r_[np.arange(m)]*2 if False else np.r_[np.arange(m),np.arange(m)],np.r_[a,bb])),(m,nn)); Af=inc[:,fr]; A0H=inc[:,fix]@hfix; qe=0.; dem=dem.copy()
    for it in range(60):
        aq=np.maximum(np.abs(q),1e-6); G11=R*aq**.852; Di=1/(1.852*G11); F=dem[fr].copy()
        rhs=Af.T@(q-Di*(G11*q+A0H)) - F; M=(Af.T@sp.diags(Di)@Af).tocsc()
        # A21 q = dem :  Af' q = F ; q = q - Di*(G11 q + Af H + A0 H0)
        if emit is not None:
            i=mp[emit[0]]; ze=emit[2]; p=max(H[emit[0]]-ze,1.) if it else 30.; qe=emit[1]*p**.5; dqe=.5*emit[1]*p**-.5; E=np.zeros(nf);E[i]=dqe; M=M+sp.diags(E).tocsc(); rhs[i]+= -(qe-dqe*(p+ze))
        h=splu(M,permc_spec='MMD_AT_PLUS_A').solve(rhs); H[fr]=h; dq=Di*(G11*q+Af@h+A0H); q-=dq
        if np.abs(dq).sum()/np.abs(q).sum()<1e-6: break
    if emit is not None: qe=emit[1]*max(H[emit[0]]-ze,0)**.5
    r=Af.T@q-dem[fr]; 
    if emit is not None: r[mp[emit[0]]]-=qe
    el_=np.abs(inc@H+R*np.abs(q)**.852*q)
    return H,q,qe,float(np.abs(r).max()),float(el_[np.abs(q)>1e-5].max() if (np.abs(q)>1e-5).any() else 0),it+1
zN=gr(N[:,0],N[:,1])-1.2; QH=np.zeros((24,len(S)),np.float32); PH=np.zeros((24,len(N)),np.float32); chk=[]; zinf={}
def sub(ei):
    u,inv=np.unique(np.r_[ea[ei],eb[ei]],return_inverse=True); return u,inv[:len(ei)],inv[len(ei):]
for i,zk in enumerate(zones):
    ei=o[zi[ea[o]]==i]; u,a,bb=sub(ei)
    if not len(ei): continue
    s=int(np.searchsorted(u,Z[zk]['node'])); d=ndm[u]/3600; hz=float(np.average(zN[u],weights=ndm[u]+1e-9)); tz=float(gr(*Z[zk]['xy'][:,None])[0]); hd=max(tz+4,hz+35) if Z[zk]['hwl'] is None else (Z[zk]['lwl']+Z[zk]['hwl'])/2
    for _ in range(5):        # 첨두시 손실이 큰 관을 한 치수 키운다
        H,q,_,_,_,_=gga(len(u),a,bb,el[ei],dn[ei],d*PK,np.array([s]),np.array([hd])); J=10.667*(np.abs(q)/120)**1.852/(dn[ei]/1000)**4.871
        up=J>.006
        if not up.any(): break
        dn[ei[up]]=DN[np.minimum(np.searchsorted(DN,dn[ei[up]])+1,len(DN)-1)]
    q=None
    for h in range(24):
        H,q,_,mr,er,it=gga(len(u),a,bb,el[ei],dn[ei],d*PAT[h],np.array([s]),np.array([hd]),q); QH[h,ei]=q*3600; PH[h,u]=H-zN[u]; chk.append((mr*3600,er,it))
    zinf[zk]={'head':round(hd,1),'ground':round(tz,1),'demand':round(float(ndm[u].sum())*24),'km':round(float(el[ei].sum()/1e3),1)}
    if hd>tz+6 and Z[zk]['hwl'] is None: zinf[zk]['boost']=True
chk=np.array(chk); t('수리 검산: 질량오차 최대',chk[:,0].max(),'m3/h, 에너지오차 최대',chk[:,1].max(),'m, 반복',chk[:,2].max())
# 높낮이가 큰 곳: 수압이 15 m보다 낮으면 가압, 65 m보다 높으면 감압한 구간으로 둔다(가상 가압장·감압밸브, 30 m 단위).
# 구간 경계 관로에서 수두만 바꾸므로 유량 해는 그대로 성립한다. 소블록 안팎은 한 구간으로 묶는다
lo_,hi_=PH.min(0),PH.max(0); act_=np.zeros(len(N),bool); act_[np.r_[ea[o],eb[o]]]=True; adj=np.where(lo_<15,np.ceil((15-lo_)/30)*30,np.where(hi_>65,-np.minimum(np.ceil((hi_-65)/30)*30,np.floor(np.maximum(lo_-15,0)/30)*30),0.)); adj[~act_]=0
vs_=[]                      # 유입점을 나눠 쓰는 소블록은 한 구간으로 묶어야 수두가 어긋나지 않는다
for B in blocks:
    v=set(np.nonzero(B['nn']&act_)[0].tolist())|{int(x_) for x_ in np.r_[ea[[B['in'],B['in2']]],eb[[B['in'],B['in2']]]]}
    for w_ in [w_ for w_ in vs_ if w_&v]: v|=w_; vs_.remove(w_)
    vs_.append(v)
for v in vs_:
    v=np.array(sorted(v)); l0,h0=lo_[v].min(),hi_[v].max(); adj[v]=np.ceil((15-l0)/30)*30 if l0<15 else -min(np.ceil(max(h0-65,0)/30),np.floor((l0-15)/30))*30
PH+=adj.astype(np.float32); PH[:,~act_]=0; da=adj[eb[o]]-adj[ea[o]]; dev={'booster':int((adj[ea[o]]!=adj[eb[o]])[np.maximum(adj[ea[o]],adj[eb[o]])>0].sum()),'prv':int((adj[ea[o]]!=adj[eb[o]])[np.maximum(adj[ea[o]],adj[eb[o]])<=0].sum())}
for i,zk in enumerate(zones):
    u=np.nonzero((zi==i)&act_&(ndm>0))[0]
    if zk in zinf and len(u): zinf[zk].update(pmin=round(float(PH[:,u].min()),1),pavg=round(float(PH[:,u].mean()),1),pmax=round(float(PH[:,u].max()),1))
u_all=np.nonzero(act_&(ndm>0))[0]; u=u_all; t('수압 m 분위(1,10,50,90,99%)',np.quantile(PH[:,u],[.01,.1,.5,.9,.99]).round(1).tolist(),'구간 경계 관',dev); print(zinf)
BO=[]
if OFF.get('boosters'):
    # 공식 가압장을 주소로 놓고, 계산에서 가압이 필요하다고 나온 구간의 입구와 견준다
    up=np.nonzero((da!=0)&(np.maximum(adj[ea[o]],adj[eb[o]])>0))[0]; up=(N[ea[o[up]]]+N[eb[o[up]]])/2; hot=np.nonzero((adj>0)&act_)[0]; from locate import _locate
    for k in OFF['boosters']:
        k=dict(k); x_=np.asarray(_locate(k,A,gr),float); BO.append({**{q:k[q] for q in('name','gu','dong','pop','serves','inline','off','loc') if q in k},'addr':(k['gu']+' '+k['dong']+' '+k.get('jibun','')).strip(),'p':np.round(x_,1).tolist()})
    X_=np.array([b_['p'] for b_ in BO if not b_.get('off')]); d_=cKDTree(X_).query(up)[0] if len(up) else np.zeros(0); dev.update(official=len(BO),near=int((d_<1500).sum())); hd_=cKDTree(X_).query(N[hot])[0]
    t('가압장',collections.Counter(b_['loc'] for b_ in BO),'가압 구간 입구',len(up),'그중 공식 가압장 1.5 km 안',dev['near'],'가압 구간 수요 중 1.5 km 안 비율',round(float(ndm[hot][hd_<1500].sum()/max(ndm[hot].sum(),1e-9)),2),'가압 구간 수요 비율',round(float(ndm[hot].sum()/ndm.sum()),3))
# ---------- 소블록 시나리오 ----------
SC=[];BL=[]
for bi,B in enumerate(blocks):
    ei=np.unique(np.r_[B['e'][~closed[B['e']]],B['in']]); ei=ei[keep[ei]]; u,a,bb=sub(ei); x=B['in']; ext=int(eb[x] if B['nn'][ea[x]] else ea[x]); y=B['in2']; ext2=int(eb[y] if B['nn'][ea[y]] else ea[y]); inn2=int(ea[y] if B['nn'][ea[y]] else eb[y])
    d=ndm[u]/3600; d[np.searchsorted(u,ext)]=0; f=np.array([np.searchsorted(u,ext)]); mids=[k for k in np.nonzero(d>0)[0] if k!=f[0]]
    # 센서: 유입 유량계 1 + 압력계 3 (서로 먼 지점)
    P=N[u]; sen=[int(np.argmax(np.hypot(*(P-P[f[0]]).T)))]
    while len(sen)<3: sen.append(int(np.argmax(np.min([np.hypot(*(P-P[k]).T) for k in sen+[int(f[0])]],0))))
    lk_=int(rng.choice(mids)); pm=float(PH[:,u[lk_]].mean()); co=max(6.,.35*float(ndm[u].sum()))/3600/max(pm,5)**.5
    e2=np.r_[ei[ei!=x],y]; u2,a2,b2=sub(e2); d2=ndm[u2]/3600; d2[np.searchsorted(u2,ext2)]=0; f2=np.array([np.searchsorted(u2,ext2)])
    ql=np.zeros((24,len(ei)));pl_=np.zeros((24,3));qr=np.zeros((24,len(e2)));prv=np.zeros((24,3)); le=[]; q=qq=None; qb=[]
    for h in range(24):
        hh=np.array([PH[h,ext]+zN[ext]]); H,q,qe,_,_,_=gga(len(u),a,bb,el[ei],dn[ei],d*PAT[h],f,hh,q,emit=(lk_,co,zN[u[lk_]])); ql[h]=q*3600; pl_[h]=(H-zN[u])[sen]; le.append(qe*3600)
        H,qq,_,_,_,_=gga(len(u2),a2,b2,el[e2],dn[e2],d2*PAT[h],f2,np.array([PH[h,ext2]+zN[ext2]]),qq); qr[h]=qq*3600; m2=np.searchsorted(u2,u[sen]); prv[h]=(H-zN[u2])[m2]; sgn=np.sign(QH[h,ei]); 
    com=np.intersect1d(ei,e2); rv=int(((np.sign(QH[8,com])!=np.sign(qr[8][np.searchsorted(np.sort(e2),com,sorter=None)] if False else np.array([dict(zip(e2.tolist(),qr[8]))[c] for c in com.tolist()])))&(np.abs(QH[8,com])>.05)).sum())
    si=1 if B['nn'][eb[x]] else -1; s2=1 if B['nn'][eb[y]] else -1; r1=lambda v:np.round(np.asarray(v,float),2).tolist()
    hull=shapely.simplify(shapely.union_all(shapely.buffer(S[B['e']],42)).buffer(25).buffer(-25),3); hull=max(shapely.get_parts(hull),key=lambda p:p.area)
    BL.append({'id':B['id'],'area':B['area'],'gu':B['gu'],'dong':B['dong'],'zone':B['zone'],'ring':np.round(shapely.get_coordinates(hull.exterior),1).tolist(),'km':round(float(el[B['e']].sum()/1e3),2),'pipes':int(len(B['e'])),'demand':round(float(ndm[u].sum())*24,1),'in':x,'in2':y,'valves':[int(v) for v in B['bd'] if v not in(x,y)],
      'sensors':[{'id':f"{B['id']}-F1",'t':'flow','p':r1([*((N[ea[x]]+N[eb[x]])/2)]),'base':r1(QH[:,x]*si),'leak':r1(ql[:,np.nonzero(ei==x)[0][0]]*si),'rev':r1(np.zeros(24))},{'id':f"{B['id']}-F2",'t':'flow','p':r1([*((N[ea[y]]+N[eb[y]])/2)]),'base':r1(np.zeros(24)),'leak':r1(np.zeros(24)),'rev':r1(qr[:,np.nonzero(e2==y)[0][0]]*s2)}]+
        [{'id':f"{B['id']}-P{k+1}",'t':'pressure','p':r1(N[u[s_]]),'base':r1(PH[:,u[s_]]),'leak':r1(pl_[:,k]),'rev':r1(prv[:,k])} for k,s_ in enumerate(sen)],
      'leak':{'p':r1(N[u[lk_]]),'q':r1(le)},'reversed':rv,'common':int(len(com))})
    SC.append((ei,ql,e2,qr)); print(BL[-1]['id'],BL[-1]['km'],'km',BL[-1]['demand'],'m3/d 누수',round(np.mean(le),1),'m3/h 유향반전 관',rv,'/',len(com),'압력강하',round(float((PH[:,u[sen]]-pl_).max()),1))
# ---------- 저장 ----------
kp=np.nonzero(keep)[0]; new=np.full(len(S),-1); new[kp]=np.arange(len(kp)); zone_e=zi[ea]
SS=shapely.simplify(S[kp],.6); C_,ci=shapely.get_coordinates(SS,return_index=True); nc=np.bincount(ci,minlength=len(kp)); zz=gr(C_[:,0],C_[:,1])
dep=1.2+dn[kp]/2000; hdr=np.zeros(len(kp),dtype=[('n','<u2'),('dn','<u2'),('z','u1'),('f','u1'),('b','i1'),('w','u1'),('len','<f4')]); hdr['n']=nc;hdr['dn']=dn[kp];hdr['z']=zone_e[kp];hdr['f']=closed[kp];hdr['b']=eblk[kp];hdr['w']=np.minimum(sw[kp],255);hdr['len']=el[kp]
pmean=(PH[:,ea[kp]]+PH[:,eb[kp]])/2; xyz=np.column_stack([C_,zz-dep[ci]]).astype('<f4')
cq=np.clip(np.round(np.sign(QH[:,kp])*np.sqrt(np.abs(QH[:,kp]))*200),-32767,32767).astype('<i2'); cp_=np.clip(np.round(pmean*2),0,255).astype('u1')
nm=sorted(set(sn[kp])); ni=np.searchsorted(nm,sn[kp]).astype('<u2')
sz=save_gz('network.bgz',hdr.tobytes()+xyz.tobytes()+cq.tobytes()+ni.tobytes()+(b'\0'*(-(2*len(kp))%4))+cp_.tobytes())
sq=lambda v:np.clip(np.round(np.sign(v)*np.sqrt(np.abs(v))*200),-32767,32767).astype(int).tolist()
save_json('scenario.bgz',[{'leak':{'e':new[a].tolist(),'q':[sq(r) for r in b_]},'rev':{'e':new[c].tolist(),'q':[sq(r) for r in d]}} for a,b_,c,d in SC],gz=True)
for B in BL: B['in']=int(new[B['in']]);B['in2']=int(new[B['in2']]);B['valves']=[int(new[v]) for v in B['valves'] if new[v]>=0]
if mains is None: mains,PX=build_mains({k:v['demand'] for k,v in zinf.items()})
plants=[{**{k:v for k,v in p.items() if k!='px'},'p':np.round(PX[p['id']],1).tolist()} for p in OFF['plants']]
tanks=[{'name':k['name'],'vol':k['vol'],'zone':k['zone'],'plant':k['plant'],'ambiguous':bool(k.get('ambiguous')),'p':np.round(x,1).tolist(),'at':' '.join(dict.fromkeys(v for v in where(x) if v!='행복도시')),'loc':k.get('loc','map'),**{q:k[q] for q in('off','lwl','hwl','serves','addr','pop','moved') if q in k},**(zinf.get(k['zone'],{}) if not k.get('off') else {})} for k,x in zip(TK,TX)]
for x in plants+tanks+BO: x['z']=round(float(gr(np.array([x['p'][0]]),np.array([x['p'][1]]))[0]),1)
json.dump({'n':len(kp),'nc':int(nc.sum()),'names':nm,'zones':zones,'zinf':zinf,'pattern':PAT.round(3).tolist(),'blocks':BL,'areas':areas,'mains':mains,**({'boosters':BO} if BO else {}),'plants':plants,'tanks':tanks,'official':OFF['stats'],'official_source':OFF['source'],'mains_virtual':not MAP,'tanks_note':OFF.get('tanks_note'),**({'notes':OFF['notes']} if 'notes' in OFF else {}),'zone_names':OFF.get('zone_names',{}),'georef':fit,
 'stats':{'km':round(float(el[kp].sum()/1e3),1),'closed':int(closed[kp].sum()),'mass_err_m3h':float(chk[:,0].max()),'energy_err_m':float(chk[:,1].max()),'demand_day':round(float(ndm.sum()*24)),'isolated_km':round(float(lostkm),1),'devices':dev,'p_q':np.quantile(PH[:,u_all],[.01,.5,.99]).round(1).tolist(),'p_low_nodes':round(float((PH[:,(ndm>0)&~iso].min(0)<10).mean()),4)}},open(os.path.join(CACHE,'network.json'),'w',encoding='utf-8'),ensure_ascii=False)
if OFF.get('pipe_dn'):
    a_=collections.Counter(); b_=collections.Counter()
    for d,l in zip(np.r_[dn[kp],[m['dn'] for m in mains]],np.r_[el[kp],[m['km']*1e3 for m in mains]]): a_[int(d)]+=l/1e3
    for h_ in OFF['pipe_dn'].values():
        for k,v in h_.items(): b_[min(max(int(k),80),2000)]+=v/1e3
    t('관경별 km (모형/공식)',{k:(round(a_[k]),round(b_[k])) for k in sorted(set(a_)|set(b_))})
t('network gz',sz,'pipes',len(kp),'km',round(el[kp].sum()/1e3),'dn',dict(zip(*[v.tolist() for v in np.unique(dn[kp],return_counts=True)])))
