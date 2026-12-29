"""땅 덮임 추정: 건물, 도로, 물에서 떨어진 비탈은 숲, 학교 옆 평평한 빈 땅은 운동장으로 본다 (10 m 격자, 실제 토지피복도가 아님)"""
from common import *
import pickle
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, gaussian_filter, label, zoom, binary_opening
t=T(); R=10.0; F=2                                        # 5 m로 그린 뒤 10 m로 줄인다
b=json.load(open(os.path.join(CACHE,'base.json'),encoding='utf-8')); gr=Ground(); x0,y0=b['x0'],b['y0']
W=int((b['w']-1)*CELL/R); H=int((b['h']-1)*CELL/R); s=R/F
def paint(gs,holes=False):
    im=Image.new('L',(W*F,H*F)); d=ImageDraw.Draw(im); p=shapely.get_parts(gs); p=p[shapely.get_type_id(p)==3]
    for ring,v in [(shapely.get_exterior_ring(p),1)]+([(shapely.get_rings(p[shapely.get_num_interior_rings(p)>0]),None)] if holes else []):
        c,i=shapely.get_coordinates(ring,return_index=True); c=(c-[x0,y0])/s; e=np.r_[0,np.cumsum(np.bincount(i,minlength=len(ring)))]
        if v:
            for k in range(len(ring)): d.polygon(c[e[k]:e[k+1]].ravel().tolist(),fill=1,outline=1)
        else:
            for q in p[shapely.get_num_interior_rings(p)>0]:
                for r in q.interiors: d.polygon(((np.array(r.coords)-[x0,y0])/s).ravel().tolist(),fill=0)
    return np.asarray(im)>0
c=pickle.load(open(next(p for p in(os.path.join(CACHE,n) for n in('bld_all.pkl','bld_src.pkl')) if os.path.exists(p)),'rb')); g=np.concatenate([shapely.from_wkb(w) for w in c['g']]); use=np.concatenate([[str(v or '') for v in f['A9']] for f in c['f']])
bx=(x0,y0,x0+W*R,y0+H*R)
def src(paths):
    o=[]
    for p in layers(paths): o.append(read(p,columns=[],bbox=bx)[0])
    return np.concatenate(o) if o else np.array([],object)
B=paint(g); t('건물'); K=paint(src(find('*실폭도로*.zip','TL_SPRD_RW*.shp')),True); t('도로'); A=paint(src(find('*E0032111*.zip','*실폭하천*.zip','*E0032111*.shp',shared=True)),True); SEA=pickle.load(open(os.path.join(CACHE,'admin.pkl'),'rb')).get('sea')
if SEA is not None: A=A|paint(np.array([SEA],object),True)
t('하천')
edt=lambda m:(distance_transform_edt(m)*s).astype(np.float32)
db=edt(~B); dk=edt(~K)
z=np.zeros((H*F,W*F),np.float32); sl=z.copy()      # 큰 도시도 메모리에 들어가게 가로 띠로 나눠 계산한다
for a in range(0,H*F,1000):
    lo,hi=max(a-12,0),min(a+1012,H*F); X,Y=np.meshgrid(x0+(np.arange(W*F)+.5)*s,y0+(np.arange(lo,hi)+.5)*s); q=gr(X,Y); gy,gx=np.gradient(gaussian_filter(q,2),s); e=min(a+1000,H*F); z[a:e]=q[a-lo:e-lo]; sl[a:e]=np.hypot(gx,gy)[a-lo:e-lo]
del X,Y,q,gy,gx; t('경사')
free=(db>7)&(dk>5)&~A; ok=lambda a,b_,v:np.clip((v-a)/np.float32(b_-a),0,1)
wood=np.where(free,ok(.085,.15,sl)*ok(5,16,db+4),0); far=ok(60,160,np.minimum(db,dk*1.5)); wood=np.maximum(wood,np.where(free,ok(.05,.10,sl)*far,0))
wood*=ok(22,40,z)
# 같은 지번에 큰 건물이 여럿이면 그 사이는 숲이 아니라 마당이다. 학교건물이 모인 곳의 빈 땅은 운동장으로 본다
ji=np.concatenate([[f'{u}|{v}' for u,v in zip(f['A4'],f['A5'])] for f in c['f']]); ar=shapely.area(g); big=np.nonzero(ar>250)[0]; big=big[np.argsort(ji[big],kind='stable')]
cut=np.nonzero(np.r_[True,ji[big][1:]!=ji[big][:-1]])[0]; hy=[]; hs=[]
for q in np.split(big,cut[1:]):
    if len(q)<2: continue
    h=shapely.convex_hull(shapely.union_all(g[q])).buffer(6)
    if h.area<70000: hy.append(h)
sc=g[(use=='교육연구시설')&(ar>150)]
for m_ in shapely.get_parts(shapely.union_all(shapely.buffer(sc,45))):          # 90 m 안에 모인 학교 건물끼리 묶는다
    q=sc[shapely.intersects(m_,sc)]
    if len(q)>1 and (h:=shapely.convex_hull(shapely.union_all(q)).buffer(4)).area<90000: hy.append(h); hs.append(h)
wood[paint(np.array(hy,object))&(sl<.30)]=0; yard=paint(np.array(hs,object))&(db>4)&(dk>4)&~A&(sl<.30); yard=binary_opening(yard,iterations=2); l,n=label(yard); a=np.bincount(l.ravel(),minlength=n+1)*s*s; keep=a>1200; keep[0]=False; yard=keep[l]
dn=lambda a:(a.reshape(H,F,W,F).mean((1,3))*255).round().astype(np.uint8)
o=np.stack([dn(wood.astype(np.float32)),dn(yard.astype(np.float32))]); n_=save_gz('cover.bgz',o.tobytes())
json.dump({'w':W,'h':H,'cell':R},open(os.path.join(CACHE,'cover.json'),'w')); t(W,H,'gz',n_,'숲 %',round(float((o[0]>127).mean()*100),1),'운동장',int(keep.sum()))
if len(__import__('sys').argv)>1: Image.fromarray(np.stack([K.reshape(H,F,W,F).max((1,3))*255,o[0],np.maximum(o[1],B.reshape(H,F,W,F).max((1,3))*120)],2).astype(np.uint8)[::-1]).save(__import__('sys').argv[1])
