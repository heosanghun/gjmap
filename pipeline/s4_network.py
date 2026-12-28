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
OFF=json.load(open(os.path.join(ROOT,'pipeline','official.json'),encoding='utf-8')); rng=np.random.default_rng(20261228)
city=A['city']
# ---------- 공개 급수구역도 좌표 맞춤 ----------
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
    from scipy.optimize import least_squares
    r,gc,bb=im[...,0],im[...,1],im[...,2]; dark=(abs(r-gc)<14)&(abs(gc-bb)<14)&(r<150)&(r>70); yy,xx=np.nonzero(dark)
    lines=shapely.union_all([shapely.boundary(g) for g in A['gu'].values()]); lp=shapely.get_coordinates(shapely.segmentize(lines,40))
    lon,lat=TR.from_crs(EPSG,4326,always_xy=True).transform(lp[:,0]+O[0],lp[:,1]+O[1]); LM=np.column_stack(ll2m.transform(lon,lat)); LM=LM[::3]
    tree=cKDTree(np.column_stack([xx,yy]))
    def res(q):
        s=q[0]*par[0]; u=np.column_stack([(LM[:,0]-par[1]-q[1]*1000)/s,(par[2]+q[2]*1000-LM[:,1])/s]); return np.minimum(tree.query(u)[0],12)
    best=min((least_squares(res,[k,dx,dy],x_scale=[.01,.3,.3],loss='soft_l1') for k in(.98,1,1.02) for dx in(-1,0,1) for dy in(-1,0,1)),key=lambda o:o.cost)
    q=best.x; par=np.array([par[0]*q[0],par[1]+q[1]*1000,par[2]+q[2]*1000]); e=res(q); fit={'method':'boundary','err_m':round(float(np.median(e)*par[0]*np.cos(np.radians(35.15))),0),'p90_m':round(float(np.quantile(e,.9)*par[0]*.8176),0)}
PAR=par; t('georef',fit,'m/px',round(par[0]*.8176,1))
def region(xy):
    lon,lat=TR.from_crs(EPSG,4326,always_xy=True).transform(xy[:,0]+O[0],xy[:,1]+O[1]); X,Y=ll2m.transform(lon,lat)
    i=np.clip(((X-PAR[1])/PAR[0]).round().astype(int),0,1399);j=np.clip(((PAR[2]-Y)/PAR[0]).round().astype(int),0,729); c=im[j,i]
    r,g_,b=c.T; out=np.full(len(xy),-1); out[(b-g_>25)&(r-g_>15)]=0; out[(b-r>35)&(b-g_>20)]=1; out[(g_-b>40)&(g_-r>15)]=1; return out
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
TK=OFF['tanks']; TX=np.array([px2xy(k['px'])[0] for k in TK]); gn={}
dong=A['dong']; 
def where(xy):
    p=shapely.Point(xy)
    for c,n,g in dong:
        if g.contains(p): return GU[c[:5]],n
    return '',''
amb=[i for i,k in enumerate(TK) if k.get('ambiguous')]
if len(amb)==2 and where(TX[amb[0]])[0]=='서구' and where(TX[amb[1]])[0]!='서구': TX[amb]=TX[amb[::-1]]    # 서구의 배수지는 풍암(3,000m3) 한 곳
used=np.unique(np.r_[ea,eb]); nt=cKDTree(N[used]); zones=sorted({k['zone'] for k in TK}); Z={}
for zn in zones:
    ii=[i for i,k in enumerate(TK) if k['zone']==zn]; xy=TX[ii].mean(0); vol=sum(TK[i]['vol'] for i in ii); d,j=nt.query(xy); Z[zn]={'vol':vol,'plant':TK[ii[0]]['plant'],'node':int(used[j]),'d':d,'xy':xy}
cost=el*np.where(sw>=20,.75,np.where(sw>=10,.9,1.15)); Gm=sp.coo_matrix((np.r_[cost,cost],(np.r_[ea,eb],np.r_[eb,ea])),(len(N),)*2).tocsr()
D=np.stack([dijkstra(Gm,indices=Z[k]['node']) for k in zones]); rg=region(N); pl=np.array([0 if Z[k]['plant']=='deoknam' else 1 for k in zones])
pen=np.where((rg>=0)[None]&(pl[:,None]!=rg[None]),9000.,0.); nd=np.bincount(ea,de/2,len(N))+np.bincount(eb,de/2,len(N))
tg=np.array([Z[k]['vol'] for k in zones],float)**.85; off=np.zeros(len(zones))
for _ in range(120):
    zi=np.argmin(D+pen+off[:,None],0); q=np.bincount(zi,nd,len(zones)); tt=tg/tg.sum()*nd.sum(); off+=350*np.clip(np.log((q+1)/(tt+1)),-1.5,1.5)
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
same=zi[ea]==zi[eb]; t('zone demand m3/h',{k:int(v) for k,v in zip(zones,np.bincount(zi,nd,len(zones)))},'경계 밸브',int((~same).sum()))
# ---------- 실증 후보 생활권·소블록 (임의 경계) ----------
TARGET=[('A','북구','본촌동'),('B','서구','금호동')]; closed=~same; blocks=[]; eblk=np.full(len(S),-1); areas=[]
for lab,gu,dn in TARGET:
    ar=shapely.union_all([g for c,n,g in dong if n==dn and GU[c[:5]]==gu])
    if ar.is_empty: print('!! 동을 찾지 못함',gu,dn); continue
    areas.append({'id':lab,'gu':gu,'dong':dn,'ring':[np.round(shapely.get_coordinates(p.exterior),1).tolist() for p in shapely.get_parts(shapely.simplify(ar,5)) if p.area>1e4]})
    mp=shapely.points((N[ea]+N[eb])/2); ins=shapely.contains(ar,mp)&same; zz=np.bincount(zi[ea[ins]],de[ins]).argmax(); ins&=zi[ea]==zz; Q=np.nonzero(ins)[0]
    M=shapely.get_coordinates(mp); C=M[Q]; ww=de[Q]+1e-6; cen=[(C*ww[:,None]).sum(0)/ww.sum()]; cen=[C[np.argmin(((C-cen[0]-o)**2).sum(1))] for o in(np.array([0,330]),np.array([-330,-190]),np.array([330,-190]))]
    sd=[int(ea[Q[np.argmin(((C-s)**2).sum(1))]]) for s in cen]; gs=sp.coo_matrix((np.r_[el[Q],el[Q]],(np.r_[ea[Q],eb[Q]],np.r_[eb[Q],ea[Q]])),(len(N),)*2).tocsr(); DD=np.stack([dijkstra(gs,indices=s) for s in sd]); own=DD.argmin(0); dm=DD.min(0)
    for j in range(3):
        e=Q[(own[ea[Q]]==j)&(own[eb[Q]]==j)&np.isfinite(dm[ea[Q]])]; e=e[np.argsort(np.maximum(dm[ea[e]],dm[eb[e]]))]; e=e[np.cumsum(el[e])<=7000]; g_=np.unique(np.r_[ea[e],eb[e]])
        # 가지치기 없이 연결 성분만
        c3=connected_components(sp.coo_matrix((np.ones(len(e)),(ea[e],eb[e])),(len(N),)*2),False)[1]; e=e[c3[ea[e]]==c3[sd[j]]]; eblk[e]=len(blocks); blocks.append({'id':f'{lab}{j+1}','area':lab,'gu':gu,'dong':dn,'zone':zones[zz],'e':e})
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
    s=int(np.searchsorted(u,Z[zk]['node'])); d=ndm[u]/3600; hz=float(np.quantile(np.repeat(zN[u],1),.985)); tz=float(gr(*Z[zk]['xy'][:,None])[0]); hd=max(tz+4,hz+28)
    for _ in range(5):        # 첨두시 손실이 큰 관을 한 치수 키운다
        H,q,_,_,_,_=gga(len(u),a,bb,el[ei],dn[ei],d*PK,np.array([s]),np.array([hd])); J=10.667*(np.abs(q)/120)**1.852/(dn[ei]/1000)**4.871
        up=J>.006
        if not up.any(): break
        dn[ei[up]]=DN[np.minimum(np.searchsorted(DN,dn[ei[up]])+1,len(DN)-1)]
    pmin=(H-zN[u])[d>0]; hd+=max(0,18-float(np.quantile(pmin,.02))) ; q=None
    for h in range(24):
        H,q,_,mr,er,it=gga(len(u),a,bb,el[ei],dn[ei],d*PAT[h],np.array([s]),np.array([hd]),q); QH[h,ei]=q*3600; PH[h,u]=H-zN[u]; chk.append((mr*3600,er,it))
    zinf[zk]={'head':round(hd,1),'ground':round(tz,1),'demand':round(float(ndm[u].sum())*24),'km':round(float(el[ei].sum()/1e3),1),'pmin':round(float(PH[:,u][:,d>0].min()),1),'pavg':round(float(PH[:,u].mean()),1)}
    if hd>tz+6: zinf[zk]['boost']=True
chk=np.array(chk); t('수리 검산: 질량오차 최대',chk[:,0].max(),'m3/h, 에너지오차 최대',chk[:,1].max(),'m, 반복',chk[:,2].max()); print(zinf)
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
zd={k:v['demand'] for k,v in zinf.items()}; mains=[]
for m in OFF['mains']:
    p=px2xy(m['pts']); q=sum(zd.get(k,0) for k in m['to'])/24; d=float(DN[min(np.searchsorted(cap,q*1.2),len(DN)-1)]) if q else 800.; p=shapely.get_coordinates(shapely.segmentize(shapely.LineString(p),40)); mains.append({'plant':m['plant'],'to':m['to'],'link':m.get('link',False),'dn':d,'q':round(q,1),'pts':np.round(np.column_stack([p,gr(p[:,0],p[:,1])-2.0-d/2000]),1).tolist(),'km':round(float(np.hypot(*np.diff(p,axis=0).T).sum()/1e3),2)})
plants=[{**{k:v for k,v in p.items() if k!='px'},'p':np.round(px2xy(p['px'])[0],1).tolist()} for p in OFF['plants']]
tanks=[{'name':k['name'],'vol':k['vol'],'zone':k['zone'],'plant':k['plant'],'ambiguous':bool(k.get('ambiguous')),'p':np.round(x,1).tolist(),'at':' '.join(where(x)),**zinf.get(k['zone'],{})} for k,x in zip(TK,TX)]
for x in plants+tanks: x['z']=round(float(gr(np.array([x['p'][0]]),np.array([x['p'][1]]))[0]),1)
json.dump({'n':len(kp),'nc':int(nc.sum()),'names':nm,'zones':zones,'zinf':zinf,'pattern':PAT.round(3).tolist(),'blocks':BL,'areas':areas,'mains':mains,'plants':plants,'tanks':tanks,'official':OFF['stats'],'official_source':OFF['source'],'georef':fit,
 'stats':{'km':round(float(el[kp].sum()/1e3),1),'closed':int(closed[kp].sum()),'mass_err_m3h':float(chk[:,0].max()),'energy_err_m':float(chk[:,1].max()),'demand_day':round(float(ndm.sum()*24)),'isolated_km':round(float(lostkm),1),'p_low_nodes':round(float((PH[:,(ndm>0)&~iso].min(0)<10).mean()),4)}},open(os.path.join(CACHE,'network.json'),'w',encoding='utf-8'),ensure_ascii=False)
t('network gz',sz,'pipes',len(kp),'km',round(el[kp].sum()/1e3),'dn',dict(zip(*[v.tolist() for v in np.unique(dn[kp],return_counts=True)])))
