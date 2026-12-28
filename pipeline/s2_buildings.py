"""GIS건물통합정보(AL_D010) -> 건물 입체 자료. 높이(A16)가 없으면 층수로 환산하고 출처를 남긴다"""
from common import *
import struct, collections, juso
t=T(); gr=Ground(); base=json.load(open(os.path.join(CACHE,'base.json'),encoding='utf-8'))
cols=['A3','A4','A5','A8','A9','A11','A12','A13','A14','A16','A24','A25','A26','A27','A22']
gs=[];fs=[]
import pickle, hashlib
src_=layers(find('AL_D010*.zip','AL_D010*.shp','*GIS건물통합정보*.zip')); key=hashlib.md5(repr([(p,os.path.getmtime(p.replace('/vsizip/','').split('.zip')[0]+('.zip' if '.zip' in p else ''))) for p in src_]).encode()).hexdigest(); cf=os.path.join(CACHE,'bld_src.pkl')
if os.path.exists(cf) and (c_:=pickle.load(open(cf,'rb')))['key']==key: gs,fs=[shapely.from_wkb(w) for w in c_['g']],c_['f']; t('건물 캐시 사용')
else:
    for p in layers(find('AL_D010*.zip','AL_D010*.shp','*GIS건물통합정보*.zip')):
        fl=pyogrio.read_info(p)['fields']; assert 'A16' in fl,fl
        b=(base['x0'],base['y0'],base['x0']+base['w']*CELL,base['y0']+base['h']*CELL)
        g,f=read(p,columns=cols,bbox=b); k=np.isin([str(c)[:5] for c in f['A3']],GU5)&~shapely.is_missing(g)
        gs.append(g[k]);fs.append({c:np.asarray(v)[k] for c,v in f.items()}); t(p,len(g),CT['name'],int(k.sum()))
    pickle.dump({'key':key,'g':[shapely.to_wkb(x) for x in gs],'f':fs},open(cf,'wb'),protocol=4)
g=np.concatenate(gs); F={c:np.concatenate([f[c] for f in fs]) for c in fs[0]}
F['A4']=np.array([' '.join(str(v or '').split()) for v in F['A4']],object); g,F,JU,jst=juso.fill(g,F,t); al=os.path.join(CACHE,'bld_all.pkl')
if jst: pickle.dump({'g':[shapely.to_wkb(g)],'f':[{c:F[c] for c in('A4','A5','A9')}]},open(al,'wb'),protocol=4)
elif os.path.exists(al): os.remove(al)
num=lambda c:np.nan_to_num(np.array([float(v) if v not in(None,'') else 0 for v in F[c]]))
H0=num('A16');fl=num('A26').astype(int);ub=num('A27').astype(int);use=np.array([str(v or '')[:2] for v in F['A8']])
use=np.array([u if len(str(v or ''))>=5 else ('0'+str(v or '')[:1]) for u,v in zip(use,F['A8'])])
okh=(H0>=2)&(H0<=300)&((fl<=0)|((H0>=1.9*fl)&(H0<=np.maximum(12*fl,20))))
both=okh&(fl>=2); per={u:float(np.median(H0[both&(use==u)]/fl[both&(use==u)])) for u in set(use) if (both&(use==u)).sum()>=50}
glob_=float(np.median(H0[both]/fl[both])) if both.any() else 3.3
hp=np.array([per.get(u,glob_) for u in use]); src=np.where(okh,0,np.where(fl>0,1,2))
H=np.where(okh,H0,np.where(fl>0,fl*hp+0.6,4.0))
cnt={'total':len(g),'measured':int((src==0).sum()),'floors':int((src==1).sum()),'default':int((src==2).sum()),'floor_h':round(glob_,2),
 'rejected_height':int(((H0>0)&~okh).sum()),'max_h':float(H.max()),'date':str(max(str(v) for v in F['A22'][:2000])),**jst}
t(cnt)
cat=lambda u:{'01':0,'02':1,'03':2,'04':2,'05':2,'07':2,'14':3,'10':4,'17':5,'18':5}.get(u,6)
own,parts=[],[]
pr,pi=shapely.get_parts(g,return_index=True); pr=shapely.simplify(pr,0.15)
ok=(shapely.get_type_id(pr)==3)&(shapely.area(pr)>4); pr=pr[ok];pi=pi[ok]
cen=shapely.centroid(pr); cx,cy=shapely.get_x(cen),shapely.get_y(cen)
tx=np.floor(cx/1000).astype(int);ty=np.floor(cy/1000).astype(int)
ec_,ei_=shapely.get_coordinates(shapely.get_exterior_ring(pr),return_index=True); ez=gr(ec_[:,0],ec_[:,1]); es_=np.r_[0,np.cumsum(np.bincount(ei_,minlength=len(pr)))]; ni=shapely.get_num_interior_rings(pr)
order=np.lexsort((tx,ty)); tiles={};buf=bytearray();attr=collections.defaultdict(dict); nv=0
fl1=lambda v:round(float(np.nan_to_num(float(v or 0))),1)
s=lambda v:'' if v is None or str(v)=='nan' else str(v)
for k in order:
    a,b_=int(tx[k]),int(ty[k]); key=f'{a}_{b_}'
    T_=tiles.get(key)
    if T_ is None: T_=tiles[key]={'x':a,'y':b_,'n':0,'off':len(buf)}; attr[key]=[]
    i=pi[k]; cs=[ec_[es_[k]:es_[k+1]-1]]
    if ni[k]: cs+=[shapely.get_coordinates(r)[:-1] for r in pr[k].interiors if shapely.area(shapely.polygons(r))>4]
    z=ez[es_[k]:es_[k+1]-1]; zb=float(z.min()); zt=float(np.sort(z)[len(z)//2])+H[i]
    buf+=struct.pack('<HhhBBI',len(cs),int(round(zb*10)),int(round(zt*10)),cat(use[i]),int(src[i]),int(i)&0xffffffff)
    for c in cs:
        q=np.round((c-[a*1000,b_*1000])*10).astype('<i2'); buf+=struct.pack('<H',len(q))+q.tobytes(); nv+=len(q)
    if len(buf)%2: buf+=b'\0'
    T_['n']+=1
    attr[key].append([s(F['A24'][i]),s(F['A25'][i]),s(F['A4'][i]).split(' ',1)[-1]+' '+s(F['A5'][i]),s(F['A9'][i]),s(F['A11'][i]),round(float(H[i]),2),int(fl[i]),int(ub[i]),fl1(F['A12'][i]),fl1(F['A14'][i]),s(F['A13'][i]),int(src[i])]+([int(JU[i])] if JU[i] else []))
t('packed',len(buf),'verts',nv,'tiles',len(tiles)); sz=save_gz('buildings.bgz',bytes(buf))
grp=collections.defaultdict(dict)
for k,v in attr.items(): a,b_=map(int,k.split('_')); grp[f'{a//5}_{b_//5}'][k]=v
for k,v in grp.items(): save_json(f'attr/{k}.bgz',v,gz=True)
json.dump({'tiles':list(tiles.values()),'stats':cnt},open(os.path.join(CACHE,'buildings.json'),'w',encoding='utf-8'),ensure_ascii=False)
np.savez(os.path.join(CACHE,'bdem.npz'),x=cx,y=cy,a=np.where(shapely.area(pr)>0,shapely.area(pr)*np.maximum(fl[pi],1),0),u=np.array([cat(u) for u in use[pi]]))
t('gz',sz,'attr files',len(grp))
