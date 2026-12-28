"""주소로 시설 위치를 찾는다. 지번은 건물 자료의 지번, 도로명은 도로구간의 기점 거리로 맞춘다.
결과의 k['loc']에 찾은 방법을 남긴다: ll 좌표, xy 건물 자료에서 확인한 자리(원점 기준 m), jibun 같은 지번의 건물, near 가까운 지번, road 도로명주소, dong 동 안의 높은 곳"""
from common import *
import pickle, re
_b=None
def _bld():
    global _b
    if _b is None:
        c=pickle.load(open(os.path.join(CACHE,'bld_src.pkl'),'rb')); g=np.concatenate([shapely.from_wkb(np.array(x,object)) for x in c['g'] if len(x)]); F={k:np.concatenate([f[k] for f,x in zip(c['f'],c['g']) if len(x)]) for k in('A4','A5')}
        ce=shapely.centroid(g); _b=(np.array([str(v).split()[-1] for v in F['A4']]),np.array([str(v) for v in F['A5']]),np.array([str(v) for v in F['A4']]),np.column_stack([shapely.get_x(ce),shapely.get_y(ce)]),shapely.area(g))
    return _b
_r={}
def _road(rn):
    if not _r:
        for p in layers(find('*도로구간*.zip','TL_SPRD_MANAGE*.shp')):
            g,f=read(p,columns=['RN']); 
            for a,n in zip(g,f['RN']): _r.setdefault(str(n),[]).append(a)
    return _r.get(rn)
num=lambda s:tuple(int(x) for x in re.findall(r'\d+',s)[:2]+['0'][:max(0,2-len(re.findall(r'\d+',s)))])
def level(p,k,A,gr):
    # 공식 수위(최저~최고)와 땅 높이가 맞는 가장 가까운 곳으로 옮긴다. 같은 지번 건물을 찾았고 높이도 맞으면 그대로 둔다
    lo,hi=k['lwl'],k['hwl']; z0=float(gr(p[:1],p[1:])[0]); k['ground0']=round(z0,1); k['moved']=0
    if lo-(6 if k['loc'] in('jibun','xy') else 2)<=z0<=hi+(6 if k['loc'] in('jibun','xy') else 3): return p
    a=[g for c,n,g in A['dong'] if n==k['dong'] and k.get('gu') in(None,gu_of(c))] or [g for c,n,g in A['dong'] if n==k.get('gu')]; a=shapely.union_all(a); R=1500 if a.distance(shapely.Point(p))<60 else 6000; r=np.arange(-R,R+1,15 if R<2000 else 40); X,Y=[v.ravel() for v in np.meshgrid(r+p[0],r+p[1])]; q=np.hypot(X-p[0],Y-p[1]); z=gr(X,Y)
    m=(z>=lo-1)&(z<=hi+2)&shapely.contains_xy(a,X,Y)&(q<R)
    if not m.any(): k['level_fail']=True; return p
    i=np.argmin(np.where(m,q,1e9)); k['moved']=round(float(q[i])); return np.array([X[i],Y[i]])
def locate(k,A,gr):
    p=np.asarray(_locate(k,A,gr),float)
    if k['loc']=='dong' and k.get('booster'):      # 산번지는 건물이 없으므로 물을 올려 주는 가압장의 지번을 기준으로 삼는다
        b={'gu':k.get('gu'),**k['booster']}; q=_locate(b,A,gr)
        if b['loc'] in('jibun','near'): p=np.asarray(q,float); k['loc']='booster'
    return level(p,k,A,gr) if 'lwl' in k else p
def _locate(k,A,gr):
    if 'll' in k: k['loc']='ll'; return ll2xy(*k['ll'])
    if 'xy' in k: k['loc']='xy'; return np.array(k['xy'],float)
    gu,dong,ji=k.get('gu'),k.get('dong'),k.get('jibun')
    if ji:
        d,j,full,xy,ar=_bld(); m=(d==dong)&np.array([gu in v if gu else True for v in full]); i=np.nonzero(m)[0]; mt=ji.startswith('산')
        i=i[[j[q].startswith('산')==mt for q in i]]; e=i[j[i]==ji]
        if len(e): k['loc']='jibun'; return xy[e[np.argmax(ar[e])]]
        if len(i) and not mt:
            n=np.array([num(j[q]) for q in i]); t=num(ji); s=np.abs(n[:,0]-t[0])*1000+np.abs(n[:,1]-t[1]); o=np.argsort(s)[:3]
            if s[o[0]]<4000: k['loc']='near'; return np.median(xy[i[o[s[o]<=s[o[0]]+1000]]],0)
    if k.get('road') and (g:=_road(k['road'])):
        l=shapely.line_merge(shapely.union_all(g)); l=max(shapely.get_parts(l),key=lambda x:x.length); k['loc']='road'; return np.array(shapely.line_interpolate_point(l,min(k['no']*10,l.length)).coords[0])
    a=[g for c,n,g in A['dong'] if n==dong and (not gu or gu_of(c)==gu)]
    if not a and any(n==gu for c,n,g in A['dong']):      # 읍면 아래 리: 경계 자료가 없어 그 리에 있는 건물들의 가운데를 쓴다
        d,j,full,xy,ar=_bld(); m=(d==dong)&np.array([gu in v for v in full]); assert m.any(),k; k['loc']='dong'; return np.median(xy[m],0)
    a=shapely.union_all(a); assert not a.is_empty,k
    b=a.buffer(-150); b=a if b.is_empty else b; x0,y0,x1,y1=b.bounds; X,Y=np.meshgrid(np.arange(x0,x1,50),np.arange(y0,y1,50)); q=shapely.contains_xy(b,X,Y); X,Y=X[q],Y[q]
    # 동 안에서 건물이 많은 땅보다 40 m쯤 높은 곳
    z=gr(X,Y); k['loc']='dong'; i=np.argmin(np.abs(z-(np.quantile(z,.3)+40))); return np.array([X[i],Y[i]])
