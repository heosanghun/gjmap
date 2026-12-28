"""시험용 가짜 자료. 국토부 파일과 같은 필드명으로 만든다. 실제 광주 자료가 아니다."""
from common import *
from pyogrio.raw import write
import sys
d=sys.argv[1]; os.makedirs(d,exist_ok=True); r=np.random.default_rng(1)
def w(n,g,gt,**f):
    g=shapely.transform(np.asarray(g,object),lambda c:c+O); write(os.path.join(d,n),shapely.to_wkb(g),[np.asarray(v,dtype=object if isinstance(v[0],str) else None) for v in f.values()],list(f),geometry_type=gt,crs='EPSG:5186',encoding='CP949',driver='ESRI Shapefile')
el=lambda x,y:15+6*np.sin(x/1900)*np.cos(y/2300)+500*np.exp(-((x-14000)**2+(y+2500)**2)/9e6)+130*np.exp(-((x-4500)**2+(y-7500)**2)/2e6)+90*np.exp(-((x+9000)**2+(y-2000)**2)/3e6)
bx=lambda a,b,c,e:shapely.box(a,b,c,e)
gu=[('12330',-20000,-9000,-3000,12000,'소촌동'),('12240',-3000,-6000,3000,2500,'금호동'),('12270',-3000,-10000,6000,-6000,'덕남동'),('12210',3000,-6000,15000,1000,'용연동'),('12300',-3000,2500,14000,12000,'용봉동')]
P=[];C=[];N=[]
for c,a,b,e,f,n in gu:
    m=(a+e)/2; P+= [bx(a,b,m,f),bx(m,b,e,f)]; C+=[c+'10100',c+'10200']; N+=[n,n+'2']
P.append(bx(-900,4500,900,6200));C.append('1230010300');N.append('본촌동'); w('LSMD_ADM_SECT_UMD_t.shp',P,'Polygon',EMD_CD=C,EMD_NM=N)
from contourpy import contour_generator
X,Y=np.meshgrid(np.arange(-22000,17001,100),np.arange(-12000,14001,100)); cg=contour_generator(X,Y,el(X,Y)); G=[];H=[]
for h in np.arange(5,540,5):
    for l in cg.lines(h):
        if len(l)>2: G.append(shapely.LineString(l));H.append(float(h))
w('N3L_F0010000.shp',G,'LineString',CONT=H)
xs=np.arange(-19500,14500,170.);ys=np.arange(-9500,11800,150.); G=[];B=[];R=[]
for i,x in enumerate(xs): G.append(shapely.LineString([(x+20*np.sin(y/900),y) for y in ys]));B.append(30. if i%8==0 else 6.);R.append(f'시험로{i}')
for i,y in enumerate(ys): G.append(shapely.LineString([(x+20*np.sin(y/900),y) for x in xs]));B.append(25. if i%8==0 else 8.);R.append(f'시험대로{i}')
w('TL_SPRD_MANAGE.shp',G,'LineString',RN=R,ROAD_BT=B,SIG_CD=['12300']*len(G)); w('TL_SPRD_RW.shp',shapely.get_parts(shapely.union_all([shapely.buffer(g,b/2,cap_style='flat') for g,b in zip(G,B)])),'Polygon',SIG_CD=['12300'])
w('N3A_E0032111.shp',[shapely.LineString([(-6000+900*np.sin(y/2500),y) for y in range(-9900,12000,200)]).buffer(90)],'Polygon',NAME=['시험강'])
X,Y=np.meshgrid(xs[:-1]+85,ys[:-1]+75); X=X.ravel()+20*np.sin(Y.ravel()/900);Y=Y.ravel(); k=el(X,Y)<45; X,Y=X[k],Y[k]; G=[];F={c:[] for c in['A3','A4','A5','A8','A9','A11','A12','A13','A14','A16','A24','A25','A26','A27','A22']}
for x,y in zip(X,Y):
    apt=r.random()<.12+.2*(abs(x)<3000)
    for dx in(-45,-15,15,45) if not apt else (-38,38):
        for dy in(-35,0,35) if not apt else(-28,28):
            if r.random()<.15: continue
            a,b=(r.uniform(9,13),r.uniform(9,14)) if not apt else (30,7); f=int(r.integers(1,5)) if not apt else int(r.integers(10,26)); g=shapely.box(x+dx-a,y+dy-b,x+dx+a,y+dy+b); h=f*3.1 if r.random()<.7 else 0
            u=('02000','공동주택') if apt else [('01000','단독주택'),('04000','제2종근린생활시설'),('14000','업무시설')][int(r.integers(0,3))]
            G.append(g)
            for c,v in zip(F,['1230010300','시험광역시 북구 본촌동',str(len(G)),u[0],u[1],'철근콘크리트구조',4*a*b,'1998-05-01',4*a*b*f,float(h),'시험건물' if apt else '','',f,0,'2026-12-09']): F[c].append(v)
w('AL_D010_t.shp',G,'Polygon',**F); print('buildings',len(G))
