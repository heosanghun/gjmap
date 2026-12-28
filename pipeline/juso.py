"""GIS건물통합정보에 없는 건물을 행정안전부 도로명주소 건물(TL_SPBD_BULD)로 채운다"""
from common import *
import pickle, json, re, collections
from scipy.spatial import cKDTree
import scipy.sparse as sp, scipy.sparse.csgraph as cg
U8={'06':'07','07':'09','08':'10','09':'13','10':'14','11':'15','12':'16','13':'17','14':'18'}      # 도로명주소 용도 앞자리 -> 건물통합정보 용도 앞자리
UN={'01':'단독주택','02':'공동주택','03':'제1종근린생활시설','04':'제2종근린생활시설','05':'문화및집회시설','07':'판매시설','09':'의료시설','10':'교육연구시설','13':'운동시설','14':'업무시설','15':'숙박시설','16':'위락시설','17':'공장','18':'창고시설'}
# 건물이 아니라 부지나 마당의 외곽선이거나 이미 헐린 것: (동, 지번, 이 넓이보다 크면 뺌)
SKIP=[('외삼동','37-6',50000),('안영동','423-3',20000),('사정동','142',10000),('내동','220-9',8000),('부사동','209-1',5000),('용계동','71-45',10000),('천동','92-1',3000)]
# 두 자료에 남아 있지만 위성지도에서 공원이나 주차장으로 바뀐 것을 확인한 옛 한밭종합운동장 부속 건물: (동, 지번, 넓이)
GONE=[('부사동','209-1',x) for x in(739,438,486,590,2180,506,94,2533)]
TOP={'도마 e편한세상 포레나':34,'리더스시티5BL':29,'신흥 SKVIEW':33,'둔산자이아이파크':42,'호반써밋 그랜드 센트럴':35,'둔산더샵엘리프':33,'한화포레나 대전월평공원':28}   # 분양 때 발표된 지상 최고 층수
# 도로명주소에는 없지만 위성지도에서 실제로 있는 것을 확인한 곳(비닐하우스 단지): 헐린 것으로 보지 않는다
ALIVE=['노은동']
def fill(g,F,t):
    """돌려주는 값: 합친 도형, 합친 속성, 추가 여부 배열, 통계"""
    ps=layers(find('TL_SPBD_BULD*.shp','*도로명주소*건물_*.zip')); none=np.zeros(len(g),bool)
    if not ps: return g,F,none,{}
    A,f=read(ps[0]); A=shapely.make_valid(A); fl=np.nan_to_num(np.array(f['GRO_FLO_CO'],float)); S=lambda v:'' if v is None or str(v)=='nan' else str(v)
    ok=(fl>0)&np.isin([S(v) for v in f['SIG_CD']],GU5)&(shapely.area(A)>12); A=A[ok]; f={k:np.asarray(v)[ok] for k,v in f.items()}; fl=fl[ok]; aA=shapely.area(A)
    B=shapely.make_valid(g); aB=shapely.area(B); i,j=shapely.STRtree(B).query(A,predicate='intersects'); a=shapely.area(shapely.intersection(A[i],B[j]))
    cov=np.bincount(i,a,len(A))/aA; covB=np.minimum(np.bincount(j,a,len(B))/np.maximum(aB,.1),1)
    dong={c:n for c,n,_ in pickle.load(open(os.path.join(CACHE,'admin.pkl'),'rb'))['dong']}
    if any(len(k)>5 for k in GU):                     # 구가 없는 도시: 읍면 아래 리 이름은 건물통합정보의 법정동 코드에서 가져온다
        li={S(c):S(a) for c,a in zip(F['A3'],F['A4'])}; ad=np.array([li.get(S(s)+S(e)+S(l)) or f"{CT['full']} {dong.get(S(s)+S(e),'')}" for s,e,l in zip(f['SIG_CD'],f['EMD_CD'],f['LI_CD'])],object)
    else: ad=np.array([f"{CT['full']} {GU[S(s)]} {dong.get(S(s)+S(e),'')}" for s,e in zip(f['SIG_CD'],f['EMD_CD'])],object)
    ji=np.array([('산' if S(m)=='1' else '')+str(int(p))+(f'-{int(q)}' if int(q) else '') for m,p,q in zip(f['MNTN_YN'],f['LNBR_MNNM'],f['LNBR_SLNO'])],object)
    best=np.zeros(len(A)); np.maximum.at(best,i,a/(aA[i]+aB[j]-a)); fB=np.nan_to_num(np.array(F['A26'],float)); mf=np.zeros(len(A)); np.maximum.at(mf,i,np.where(a/np.minimum(aA[i],aB[j])>.3,fB[j],0)); yr=np.array([S(v)[:4]>='2012' for v in f['NTFC_DE']])
    rb=(cov>=.12)&(best<.35)&(((fl>=8)&(mf<fl*.5)&(aA>150))|((aA>250)&(best<.15)&(cov<.6)&yr))      # 재개발: 새 건물이 옛 주택 여러 채 위에 겹친 것
    new=(cov<.12)|rb
    # 같은 지번에 짝 없는 기존 건물이 가까이 있으면 같은 건물이 조금 밀려 그려진 것으로 본다
    cA=shapely.get_coordinates(shapely.centroid(A)); cB=shapely.get_coordinates(shapely.centroid(B)); idx={}
    for k in np.nonzero(covB<.12)[0]: idx.setdefault((str(F['A4'][k]),str(F['A5'][k])),[]).append(k)
    for d_,j_,m_ in SKIP: new&=~((ji==j_)&np.array([v.endswith(' '+d_) for v in ad])&(aA>m_))
    sh=0
    for k in np.nonzero(new)[0]:
        for q in idx.get((ad[k],ji[k]),[]):
            if np.hypot(*(cA[k]-cB[q]))<14+.25*np.sqrt(aA[k]) and .4<aA[k]/max(aB[q],1)<2.5: new[k]=False; sh+=1; break
    # 추가분끼리 겹치는 중복은 큰 것 하나만 둔다
    n=np.nonzero(new)[0]; n=n[np.argsort(-aA[n],kind='stable')]; p,q=shapely.STRtree(A[n]).query(A[n],predicate='intersects'); m=q<p; ov=shapely.area(shapely.intersection(A[n[p[m]]],A[n[q[m]]]))/aA[n[p[m]]]; drop=np.zeros(len(n),bool); drop[p[m][ov>.3]]=True; n=np.sort(n[~drop])
    # 새 건물 자리에 남은 옛 건물: 새 건물이 자기 넓이의 30%를 넘게 덮거나, 새 단지(3동 이상) 안에 있으면서 도로명주소에 없는 작은 건물
    inn=np.isin(i,n); on=np.bincount(j[inn],a[inn],len(B))/np.maximum(aB,.1); old=(on>.3)|(np.bincount(j[np.isin(i,np.nonzero(rb)[0])&inn],a[np.isin(i,np.nonzero(rb)[0])&inn],len(B))/np.maximum(aB,.1)>.05)&(covB<.7); k=np.array([ad[x]+ji[x] for x in n]); hull=[]
    for u in np.unique(k):
        z=n[k==u]
        if len(z)>=3 and aA[z].max()>250:
            h=shapely.convex_hull(shapely.union_all(A[z]))
            if h.area<250000: hull.append(h)
    if hull:
        q,p=shapely.STRtree(B).query(np.array(hull,object),predicate='contains'); inh=np.zeros(len(B),bool); inh[p]=True; old|=inh&(covB<.1)&(aB<200)
    for x in n[fl[n]>55]:                             # 층수 오기: 같은 지번 다른 동의 중앙값으로 고친다
        w=n[(k==ad[x]+ji[x])&(fl[n]<=55)]; v=float(np.median(fl[w])) if len(w) else 1.0; print('층수 고침',ad[x],ji[x],fl[x],'->',v); fl[x]=v
    # 아파트 동인데 1~2층으로 적힌 것: 같은 단지 다른 동의 중앙값, 분양 때 발표된 최고 층수, 둘 다 없으면 큰 단지는 시기별 기본값, 작은 단지는 5층(아파트의 법정 최소)
    apt=np.array([S(v)[:5]=='02001' for v in f['BDTYP_CD']]); cn=np.array([S(p) or S(b) for p,b in zip(f['POS_BUL_NM'],f['BULD_NM'])],object); num_=np.array([bool(re.search(r'\d{3,4}동?$',S(v).strip())) for v in f['BULD_NM_DC']])
    ck=np.array([S(a)+S(b)+'|'+S(c) for a,b,c in zip(f['SIG_CD'],f['EMD_CD'],cn)],object); low=apt&num_&(fl<=2)&(aA>200); est=np.zeros(len(A),bool); how=collections.Counter()
    for c in set(ck[low]):
        w=np.nonzero(ck==c)[0]; x=w[low[w]]; hi=fl[w][apt[w]&(fl[w]>4)&(fl[w]<=55)]; m=next((v for q,v in TOP.items() if q in c.split('|')[1]),0)
        v,h=(m,'발표 최고 층수') if m else (float(np.median(hi)),'같은 단지') if len(hi) else ((25. if yr[x].mean()>.5 else 15.),'기본값') if len(x)>=4 else (5.,'최소 5층')
        fl[x]=v; est[x]=True; how[h]+=len(np.intersect1d(x,n))
    print('층수를 추정한 새 아파트 동',dict(how))
    bi=np.zeros(len(B)); np.maximum.at(bi,j,a/(aA[i]+aB[j]-a)); q=(bi[j]>.3)&(a/(aA[i]+aB[j]-a)>=bi[j]-1e-9)&(fl[i]>=2)&(fl[i]<=55); hB=np.nan_to_num(np.array([float(v) if v not in(None,'') else 0 for v in F['A16']])); ff=np.zeros(len(B)); fe=np.zeros(len(B),bool); ff[j[q]]=fl[i[q]]; fe[j[q]]=est[i[q]]
    lv=(hB<=0)&(fB<=0)&(ff>0); F=dict(F); F['A26']=np.where(lv,ff,fB)      # 건물통합정보에 높이도 층수도 없으면 도로명주소 층수를 쓴다
    # 도로명주소에서 통째로 사라진 동네: 40 m 안의 건물 6동 이상 가운데 60% 넘게 없어졌고 그런 건물이 20동 넘게 이어지면 헐린 구역으로 본다
    w=np.nonzero(aB>35)[0]; gone=(aB>35)&(covB<.12)&~np.array([S(v)[:4]>='2012' for v in F['A13']]); nb=cKDTree(cB[w]).query_ball_point(cB[w],40); sc=np.array([len(x)>=6 and gone[w[x]].mean()>.6 for x in nb]); K=w[sc&gone[w]]; dz=np.zeros(len(B),bool)
    if len(K):
        pr=cKDTree(cB[K]).query_pairs(60,output_type='ndarray'); _,lab=cg.connected_components(sp.coo_matrix((np.ones(len(pr)),(pr[:,0],pr[:,1])),(len(K),)*2)); ct=np.bincount(lab); K=K[(ct[lab]>=20)&~np.array([str(F['A4'][x]).split()[-1] in ALIVE for x in K])]; dz[K]=True
        d,_=cKDTree(cB[K]).query(cB,distance_upper_bound=25); dz|=(d<25)&(aB<=35)&(covB<.12)          # 헐린 집에 딸린 작은 부속 건물
        bb=np.zeros(len(B)); np.maximum.at(bb,j,a/(aA[i]+aB[j]-a)); m2,_=cKDTree(cB[K]).query(cB,k=4,distance_upper_bound=45); dz|=(m2[:,3]<45)&(bb<.2)&(aB<400)&(covB<.6)&~np.array([S(v)[:4]>='2012' for v in F['A13']])   # 헐린 구역 안에서 짝을 찾지 못한 나머지
    old|=dz; pickle.dump({'dz':g[dz],'rb':A[np.intersect1d(n,np.nonzero(rb)[0])]},open(os.path.join(CACHE,'redev.pkl'),'wb'))
    s=lambda c:np.array([S(v) or None for v in f[c][n]],object); u=np.array([U8.get(S(v)[:2],S(v)[:2]) for v in f['BDTYP_CD'][n]],object)
    nm=s('POS_BUL_NM'); nm=np.where(nm==None,s('BULD_NM'),nm); z=np.zeros(len(n)); o=np.full(len(n),None,object)
    R={'A3':np.array([S(a)+S(b)+S(c) for a,b,c in zip(f['SIG_CD'][n],f['EMD_CD'][n],f['LI_CD'][n])],object),'A4':ad[n],'A5':ji[n],'A8':np.array([x+'000' for x in u],object),'A9':np.array([UN.get(x,'기타') for x in u],object),'A24':nm,'A25':s('BULD_NM_DC'),'A26':fl[n],'A27':np.nan_to_num(np.array(f['UND_FLO_CO'],float))[n],'A12':aA[n].round(1)}
    G=np.concatenate([g[~old],A[n]]); Q={c:np.concatenate([np.asarray(v,object)[~old],np.asarray(R.get(c,z if c in('A14','A16') else o),object)]) for c,v in F.items()}
    st={'juso':int(len(n)),'juso_big':int((aA[n]>200).sum()),'stale':int(old.sum()),'shifted':sh,'demolished':int(dz.sum()),'rebuilt':int(np.isin(n,np.nonzero(rb)[0]).sum()),'floor_est':int(est[n].sum()+(lv&fe&~old).sum()),'floor_juso':int((lv&~old).sum())}; t('도로명주소 건물로 채움',st)
    J=np.r_[np.where(lv,np.where(fe,5,4),0)[~old],np.where(est[n],3,1)]; hs=[h for h in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'hand_buildings.json'),encoding='utf-8')) if h['city']==os.environ.get('CITY','gwangju')]
    if hs:                                            # 두 자료에 모두 없어 위성지도에서 잰 건물: 그 자리에 남은 옛 도형은 뺀다
        hp=[shapely.Polygon(np.array(h['outer'])-O,[np.array(h['hole'])-O] if 'hole' in h else []) for h in hs]; c=shapely.centroid(G); keep=~np.any([shapely.within(c,shapely.Polygon(p.exterior)) for p in hp],axis=0)
        v={'A3':lambda h:'','A4':lambda h:f"{CT['full']} {h['gu']} {h['dong']}",'A5':lambda h:h['jibun'],'A8':lambda h:h['use']+'000','A9':lambda h:UN[h['use']],'A24':lambda h:h['name'],'A16':lambda h:float(h['h']),'A14':lambda h:0.0,'A26':lambda h:0.0,'A27':lambda h:0.0}
        G=np.concatenate([G[keep],np.array(hp,object)]); Q={c_:np.concatenate([w[keep],np.array([v[c_](h) if c_ in v else (round(p.area,1) if c_=='A12' else None) for h,p in zip(hs,hp)],object)]) for c_,w in Q.items()}; J=np.r_[J[keep],np.full(len(hs),2)]; st['hand']=len(hs); print('손으로 잰 건물',len(hs),'뺀 옛 도형',int((~keep).sum()))
    ar=shapely.area(G).round(); ed=np.array([str(v).split()[-1] if v else '' for v in Q['A4']]); x=np.zeros(len(G),bool)
    for d_,b_,m in GONE: x|=(ed==d_)&(Q['A5']==b_)&(ar==m)
    print('공원 등으로 바뀐 곳의 건물',int(x.sum()),'뺌'); G=G[~x]; Q={c_:w[~x] for c_,w in Q.items()}; J=J[~x]; st['juso']=int(np.isin(J,(1,3)).sum())
    return G,Q,J,st
