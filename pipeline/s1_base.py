"""행정경계와 지형: 읍면동 경계 + 등고선 -> 25 m 표고 격자"""
from common import *
from scipy.interpolate import LinearNDInterpolator
from scipy.ndimage import gaussian_filter
t=T(); os.makedirs(CACHE,exist_ok=True)
G=[];C=[];N=[];LAND=None
for p in layers(find('*ADM_SECT_UMD*.zip','*ADM_SECT_UMD*.shp'))[:1]:
    g,f=read(p); code=np.array([str(c) for c in f['EMD_CD']]); keep=np.isin([c[:5] for c in code],GU5)&~np.isin(code,CT.get('skip',[]))
    print(p,'fields',list(f)); LAND=shapely.make_valid(g); G=shapely.make_valid(g[keep]);C=code[keep];N=np.array(f['EMD_NM'],dtype=object)[keep]
assert len(G),'읍면동 경계를 찾지 못함'
gu={}
C_=[gu_of(c) for c in C]
for k in dict.fromkeys(C_): gu[k]=shapely.union_all(G[[c==k for c in C_]])
city=shapely.union_all(list(gu.values())); b=np.array(shapely.bounds(city))
print('면적 km2',{k:round(v.area/1e6,2) for k,v in gu.items()},round(city.area/1e6,2))
x0,y0=np.floor((b[:2]-800)/CELL)*CELL; x1,y1=np.ceil((b[2:]+800)/CELL)*CELL
SEA=None
if CT.get('sea'):      # 바다: cities.json에 대강 그린 둘레(경위도)에서 행정구역(섬 포함)을 뺀 곳. 해수면 높이로 평평하게 둔다
    SEA=shapely.polygons([ll2xy(*np.array(r_).T) for r_ in CT['sea']]); SEA=shapely.difference(shapely.intersection(shapely.union_all(SEA),shapely.box(x0-600,y0-600,x1+600,y1+600)),shapely.union_all(LAND).buffer(1)); SEA=shapely.simplify(SEA,2); print('바다 km2',round(SEA.area/1e6,1))
w=int((x1-x0)/CELL)+1;h=int((y1-y0)/CELL)+1
pts=[];zs=[]; src=''
for p in layers(find('*등고선*.zip','*ctrln*.shp','*F0010000*.zip','*F0010000*.shp','*등고선*.shp')):
    info=pyogrio.read_info(p)
    cand=[c for c in info['fields'] if c.upper() in('CTRLN_HG','CONT','등고수치','HEIGHT','ELEV','CTRLN_VLUE','등고선수치','CONT_VAL') or '고수치' in c]
    print(p,info['fields'],info['features'],'->',cand)
    if not cand: raise SystemExit('등고선 높이 필드를 확인해야 함: '+str(info['fields']))
    g,f=read(p,columns=cand[:1],bbox=(x0-600,y0-600,x1+600,y1+600)); z=np.asarray(f[cand[0]],float)
    ok=~shapely.is_missing(g)&np.isfinite(z); g=g[ok];z=z[ok]; g=shapely.segmentize(g,30)
    if not len(g): continue
    c,i=shapely.get_coordinates(g,return_index=True); pts.append(c);zs.append(z[i]); t('contours',len(g),'pts',len(c),'z',z.min(),z.max())
pts=np.vstack(pts);zs=np.concatenate(zs)
q=np.floor(pts/18).astype(np.int64); _,u=np.unique(q[:,0]*10**7+q[:,1],return_index=True); pts=pts[u];zs=zs[u]
m=(pts[:,0]>x0-600)&(pts[:,0]<x1+600)&(pts[:,1]>y0-600)&(pts[:,1]<y1+600); pts=pts[m];zs=zs[m]; t('thinned',len(pts))
from scipy.spatial import cKDTree
f=LinearNDInterpolator(pts,zs); t('delaunay')
X,Y=np.meshgrid(x0+np.arange(w)*CELL,y0+np.arange(h)*CELL)
Z=f(X,Y); bad=~np.isfinite(Z)
if bad.any(): Z[bad]=zs[cKDTree(pts).query(np.column_stack([X[bad],Y[bad]]))[1]]
if bad.mean()>.05:
    # 등고선이 시 경계까지만 있는 도시: 경계 밖은 안쪽 높이를 부드럽게 늘인 추정값으로 채운다
    out=~shapely.contains_xy(city.buffer(60),X,Y); out[out]&=cKDTree(pts).query(np.column_stack([X[out],Y[out]]),distance_upper_bound=150)[0]>150
    F=np.zeros_like(Z); W=np.zeros_like(Z); k_=(~out).astype(float); a_=np.where(out,0,Z)
    for s_ in(4,12,36,110):
        w_=gaussian_filter(k_,s_); F+=gaussian_filter(a_,s_)/np.maximum(w_,1e-9)*w_*(1-W); W+=w_*(1-W)
    Z=np.where(out,F/np.maximum(W,1e-9),Z)
if SEA is not None: shapely.prepare(SEA); Z[shapely.contains_xy(SEA,X,Y)]=0.
Z=gaussian_filter(Z,0.8).astype(np.float32); t('grid',Z.shape,Z.min(),Z.max(),'filled',int(bad.sum()))
np.savez(os.path.join(CACHE,'terrain.npz'),z=Z,o=np.array([x0,y0]))
ins=shapely.contains_xy(city.buffer(0),X,Y)
save_gz('terrain.bgz',np.concatenate([np.clip(np.round(Z*10)+1000,0,65535).astype('<u2').ravel(),ins.astype('<u2').ravel()]).tobytes())
def rings(g,s=8):
    g=shapely.simplify(g,s); return [np.round(shapely.get_coordinates(p.exterior),1).tolist() for p in shapely.get_parts(g) if p.area>2e4]
json.dump({'w':w,'h':h,'x0':x0,'y0':y0,'cell':CELL,'zmin':float(Z.min()),'zmax':float(Z[ins].max()),'contour_pts':int(len(pts)),
  'area_km2':round(city.area/1e6,2),'outside_estimated':bool(bad.mean()>.05),'gu':{k:rings(v) for k,v in gu.items()}},open(os.path.join(CACHE,'base.json'),'w',encoding='utf-8'),ensure_ascii=False)
import pickle; pickle.dump({'gu':gu,'city':city,'sea':SEA,'dong':list(zip(C,N,G))},open(os.path.join(CACHE,'admin.pkl'),'wb')); t('done')
