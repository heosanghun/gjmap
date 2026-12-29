"""실폭도로·하천 면을 지형 격자에 맞춰 잘라 얹는다"""
from common import *
import pickle, collections, mapbox_earcut as ec
from concurrent.futures import ProcessPoolExecutor
base=json.load(open(os.path.join(CACHE,'base.json'),encoding='utf-8'))
def sea(A):
    """바다: 높이가 같은 평면이라 지형 격자(25 m) 대신 400 m 칸으로만 나눠 2 km 조각에 담는다"""
    V=collections.defaultdict(list); g=A.get('sea')
    if g is None: return V,0.
    x0=base['x0'];y0=base['y0']; g=shapely.clip_by_rect(g,x0,y0,x0+(base['w']-1)*CELL,y0+(base['h']-1)*CELL); o=[]
    for p in shapely.get_parts(g):
        b=shapely.bounds(p); a,c=np.floor(b[0]/2000)*2000,np.floor(b[1]/2000)*2000; n=1
        while a+n*400<b[2] or c+n*400<b[3]: n*=2
        split(p,a,c,n,o,400.)
    for r in shapely.get_parts(np.array(o,object)):
        if shapely.get_type_id(r)!=3 or r.area<1: continue
        rs=[shapely.get_coordinates(q)[:-1] for q in [r.exterior,*r.interiors]]; c=np.vstack(rs); tri=ec.triangulate_float64(c,np.cumsum([len(q) for q in rs]).astype(np.uint32)); m=c.mean(0); k=(int(m[0]//2000),int(m[1]//2000))
        V[k].append((np.column_stack([np.round((c-[k[0]*2000,k[1]*2000])*10),np.full(len(c),2)]).astype('<i2'),tri.astype('<u4')))
    return V,float(g.area/1e6)
def split(p,x0,y0,n,out,C=CELL):
    if n==1: out.append(p); return
    b=shapely.bounds(p); h=n//2; S=h*C
    for dx in(0,1):
        for dy in(0,1):
            a,b_=x0+dx*S,y0+dy*S
            if b[0]>=a+S or b[2]<=a or b[1]>=b_+S or b[3]<=b_: continue
            q=shapely.clip_by_rect(p,a,b_,a+S,b_+S)
            if not q.is_empty: split(q,a,b_,h,out,C)
def work(args):
    wk,lift=args; gr=Ground(); V=collections.defaultdict(dict);I=collections.defaultdict(list)
    for p in shapely.from_wkb(wk):
        b=shapely.bounds(p); x0=np.floor(b[0]/CELL)*CELL;y0=np.floor(b[1]/CELL)*CELL; n=1
        while x0+n*CELL<b[2] or y0+n*CELL<b[3]: n*=2
        o=[]; split(p,x0,y0,n,o)
        for q in o:
            for r in shapely.get_parts(q):
                if shapely.get_type_id(r)!=3 or r.area<0.3: continue
                rs=[shapely.get_coordinates(x)[:-1] for x in [r.exterior,*r.interiors]]; c=np.vstack(rs)
                tri=ec.triangulate_float64(c,np.cumsum([len(x) for x in rs]).astype(np.uint32))
                m=c.mean(0); k=(int(m[0]//2000),int(m[1]//2000)); d=V[k]; qx=np.round((c-[k[0]*2000,k[1]*2000])*10).astype(int); z=np.round((gr(c[:,0],c[:,1])+lift)*10).astype(int)
                ix=[d.setdefault((a,b2,zz),len(d)) for a,b2,zz in zip(qx[:,0].tolist(),qx[:,1].tolist(),z.tolist())]
                I[k].extend(ix[j] for j in tri.tolist())
    return {k:(np.array(list(V[k]),dtype='<i2'),np.array(I[k],dtype='<u4')) for k in V}
def run(name,paths,lift,t):
    A=pickle.load(open(os.path.join(CACHE,'admin.pkl'),'rb')); city=A['city'].buffer(300); shapely.prepare(city)
    b=(base['x0'],base['y0'],base['x0']+(base['w']-1)*CELL,base['y0']+(base['h']-1)*CELL); P=[]
    for p in layers(paths):
        g,_=read(p,columns=[],bbox=b); g=shapely.get_parts(shapely.make_valid(g)); g=g[shapely.get_type_id(g)==3]; g=g[shapely.intersects(city,g)]; P.append(g); t(p,len(g))
    P=np.concatenate(P) if P else np.array([],object)
    SV_,sa=sea(A) if name=='water' else ({},0.)
    if not len(P) and not SV_: return {'tiles':[],'area_km2':0}
    P=shapely.simplify(shapely.clip_by_rect(P,*b),0.15); P=shapely.get_parts(P); P=P[(shapely.get_type_id(P)==3)&(shapely.area(P)>2)]
    big=[]                                                # 큰 면은 2 km 조각으로 먼저 나눠 병렬 처리한다
    for q in P:
        b_=shapely.bounds(q)
        if max(b_[2]-b_[0],b_[3]-b_[1])<=1600: big.append(q); continue
        n=1
        while n*1600<max(b_[2]-b_[0],b_[3]-b_[1])+CELL: n*=2
        o=[]; split(q,np.floor(b_[0]/CELL)*CELL,np.floor(b_[1]/CELL)*CELL,n,o,1600.0); big+=o
    P=shapely.get_parts(np.array(big,object)) if big else P; P=P[shapely.get_type_id(P)==3]
    P=P[np.argsort(-shapely.get_num_coordinates(P))]; n=min(12,(os.cpu_count() or 4)-2); jobs=[(shapely.to_wkb(P[i::n*4]),lift) for i in range(n*4)]
    acc=collections.defaultdict(list); [acc[k].extend(v) for k,v in SV_.items()]
    with ProcessPoolExecutor(n) as ex:
        for r in ex.map(work,jobs):
            for k,v in r.items(): acc[k].append(v)
    buf=bytearray();tl=[]
    for k,vs in sorted(acc.items()):
        off=np.cumsum([0]+[len(v[0]) for v in vs]); v=np.vstack([x[0] for x in vs]); i=np.concatenate([x[1]+o for x,o in zip(vs,off)])
        if len(v)*3%2: v=np.vstack([v,v[-1:]])
        tl.append({'x':k[0],'y':k[1],'nv':len(v),'ni':len(i),'off':len(buf)}); buf+=v.astype('<i2').tobytes()+i.astype('<u4').tobytes()
    a=float(shapely.area(P).sum()/1e6); t(name,'tri',sum(x['ni'] for x in tl)//3,'gz',save_gz(name+'.bgz',bytes(buf)),'km2',round(a,2))
    return {'tiles':tl,'area_km2':round(a,2),'count':len(P),**({'sea_km2':round(sa,1)} if sa else {})}
if __name__=='__main__':
    import sys; t=T()
    if sys.argv[1:]==['water']: r=json.load(open(os.path.join(CACHE,'surface.json'))); r['water']=run('water',find('*E0032111*.zip','*실폭하천*.zip','*E0032111*.shp',shared=True),0.2,t); json.dump(r,open(os.path.join(CACHE,'surface.json'),'w')); raise SystemExit      # 하천 파일만 나중에 온 경우
    r={'roads':run('roads',find('*실폭도로*.zip','TL_SPRD_RW*.shp'),0.35,t),'water':run('water',find('*E0032111*.zip','*실폭하천*.zip','*E0032111*.shp',shared=True),0.2,t)}
    json.dump(r,open(os.path.join(CACHE,'surface.json'),'w'))
