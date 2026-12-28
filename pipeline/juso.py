"""GIS건물통합정보에 없는 건물을 행정안전부 도로명주소 건물(TL_SPBD_BULD)로 채운다"""
from common import *
import pickle, json
U8={'06':'07','07':'09','08':'10','09':'13','10':'14','11':'15','12':'16','13':'17','14':'18'}      # 도로명주소 용도 앞자리 -> 건물통합정보 용도 앞자리
UN={'01':'단독주택','02':'공동주택','03':'제1종근린생활시설','04':'제2종근린생활시설','05':'문화및집회시설','07':'판매시설','09':'의료시설','10':'교육연구시설','13':'운동시설','14':'업무시설','15':'숙박시설','16':'위락시설','17':'공장','18':'창고시설'}
# 건물이 아니라 부지나 마당의 외곽선이거나 이미 헐린 것: (동, 지번, 이 넓이보다 크면 뺌)
SKIP=[('외삼동','37-6',50000),('안영동','423-3',20000),('사정동','142',10000),('내동','220-9',8000),('부사동','209-1',5000)]
def fill(g,F,t):
    """돌려주는 값: 합친 도형, 합친 속성, 추가 여부 배열, 통계"""
    ps=layers(find('TL_SPBD_BULD*.shp','*도로명주소*건물_*.zip')); none=np.zeros(len(g),bool)
    if not ps: return g,F,none,{}
    A,f=read(ps[0]); A=shapely.make_valid(A); fl=np.nan_to_num(np.array(f['GRO_FLO_CO'],float)); S=lambda v:'' if v is None or str(v)=='nan' else str(v)
    ok=(fl>0)&np.isin([S(v) for v in f['SIG_CD']],list(GU))&(shapely.area(A)>12); A=A[ok]; f={k:np.asarray(v)[ok] for k,v in f.items()}; fl=fl[ok]; aA=shapely.area(A)
    B=shapely.make_valid(g); aB=shapely.area(B); i,j=shapely.STRtree(B).query(A,predicate='intersects'); a=shapely.area(shapely.intersection(A[i],B[j]))
    cov=np.bincount(i,a,len(A))/aA; covB=np.minimum(np.bincount(j,a,len(B))/np.maximum(aB,.1),1)
    dong={c:n for c,n,_ in pickle.load(open(os.path.join(CACHE,'admin.pkl'),'rb'))['dong']}
    ad=np.array([f"{CT['full']} {GU[S(s)]} {dong.get(S(s)+S(e),'')}" for s,e in zip(f['SIG_CD'],f['EMD_CD'])],object)
    ji=np.array([('산' if S(m)=='1' else '')+str(int(p))+(f'-{int(q)}' if int(q) else '') for m,p,q in zip(f['MNTN_YN'],f['LNBR_MNNM'],f['LNBR_SLNO'])],object)
    new=cov<.12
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
    inn=np.isin(i,n); on=np.bincount(j[inn],a[inn],len(B))/np.maximum(aB,.1); old=on>.3; k=np.array([ad[x]+ji[x] for x in n]); hull=[]
    for u in np.unique(k):
        z=n[k==u]
        if len(z)>=3 and aA[z].max()>250:
            h=shapely.convex_hull(shapely.union_all(A[z]))
            if h.area<250000: hull.append(h)
    if hull:
        q,p=shapely.STRtree(B).query(np.array(hull,object),predicate='contains'); inh=np.zeros(len(B),bool); inh[p]=True; old|=inh&(covB<.1)&(aB<200)
    for x in n[fl[n]>55]:                             # 층수 오기: 같은 지번 다른 동의 중앙값으로 고친다
        w=n[(k==ad[x]+ji[x])&(fl[n]<=55)]; v=float(np.median(fl[w])) if len(w) else 1.0; print('층수 고침',ad[x],ji[x],fl[x],'->',v); fl[x]=v
    s=lambda c:np.array([S(v) or None for v in f[c][n]],object); u=np.array([U8.get(S(v)[:2],S(v)[:2]) for v in f['BDTYP_CD'][n]],object)
    nm=s('POS_BUL_NM'); nm=np.where(nm==None,s('BULD_NM'),nm); z=np.zeros(len(n)); o=np.full(len(n),None,object)
    R={'A3':np.array([S(a)+S(b)+S(c) for a,b,c in zip(f['SIG_CD'][n],f['EMD_CD'][n],f['LI_CD'][n])],object),'A4':ad[n],'A5':ji[n],'A8':np.array([x+'000' for x in u],object),'A9':np.array([UN.get(x,'기타') for x in u],object),'A24':nm,'A25':s('BULD_NM_DC'),'A26':fl[n],'A27':np.nan_to_num(np.array(f['UND_FLO_CO'],float))[n],'A12':aA[n].round(1)}
    G=np.concatenate([g[~old],A[n]]); Q={c:np.concatenate([np.asarray(v,object)[~old],np.asarray(R.get(c,z if c in('A14','A16') else o),object)]) for c,v in F.items()}
    st={'juso':int(len(n)),'juso_big':int((aA[n]>200).sum()),'stale':int(old.sum()),'shifted':sh}; t('도로명주소 건물로 채움',st)
    J=np.r_[np.zeros((~old).sum(),int),np.ones(len(n),int)]; hs=[h for h in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'hand_buildings.json'),encoding='utf-8')) if h['city']==os.environ.get('CITY','gwangju')]
    if hs:                                            # 두 자료에 모두 없어 위성지도에서 잰 건물: 그 자리에 남은 옛 도형은 뺀다
        hp=[shapely.Polygon(np.array(h['outer'])-O,[np.array(h['hole'])-O] if 'hole' in h else []) for h in hs]; c=shapely.centroid(G); keep=~np.any([shapely.within(c,shapely.Polygon(p.exterior)) for p in hp],axis=0)
        v={'A3':lambda h:'','A4':lambda h:f"{CT['full']} {h['gu']} {h['dong']}",'A5':lambda h:h['jibun'],'A8':lambda h:h['use']+'000','A9':lambda h:UN[h['use']],'A24':lambda h:h['name'],'A16':lambda h:float(h['h']),'A14':lambda h:0.0,'A26':lambda h:0.0,'A27':lambda h:0.0}
        G=np.concatenate([G[keep],np.array(hp,object)]); Q={c_:np.concatenate([w[keep],np.array([v[c_](h) if c_ in v else (round(p.area,1) if c_=='A12' else None) for h,p in zip(hs,hp)],object)]) for c_,w in Q.items()}; J=np.r_[J[keep],np.full(len(hs),2)]; st['hand']=len(hs); print('손으로 잰 건물',len(hs),'뺀 옛 도형',int((~keep).sum()))
    return G,Q,J,st
