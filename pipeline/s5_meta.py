from common import *
# 화면 좌표(m) -> 웹 메르카토르(0~1) 3차식: 위성사진 타일과 외부 지도 연결에 쓴다
b=json.load(open(os.path.join(CACHE,'base.json'),encoding='utf-8')); u,v=[a.ravel() for a in np.meshgrid(np.linspace(-1,1,25),np.linspace(-1,1,25))]; S_=30000.
mx,my=Transformer.from_crs(EPSG,3857,always_xy=True).transform(u*S_+O[0],v*S_+O[1]); C_=20037508.342789244; m=np.column_stack([mx/C_/2+.5,.5-my/C_/2]); P_=np.column_stack([u**i*v**k for i in range(4) for k in range(4-i)])
co=np.linalg.lstsq(P_,m,rcond=None)[0]; print('좌표 변환 최대 오차 m',round(float(np.abs(P_@co-m).max()*C_*2*.8),4))
j=lambda n:json.load(open(os.path.join(CACHE,n),encoding='utf-8'))
save_json('meta.json',{'city':{'id':CITY,'name':CT['name'],'full':CT['full'],'area_tag':CT['area_tag']},'fixture':bool(os.environ.get('GW_FIXTURE')),'origin':O.tolist(),'epsg':EPSG,'base':j('base.json'),'buildings':j('buildings.json'),'surface':j('surface.json'),'net':j('network.json'),'lanes':j('lanes.json'),'cover':j('cover.json'),'geo':{'s':S_,'c':co.T.tolist()}})
print({f:round(os.path.getsize(os.path.join(OUT,f))/1e6,2) for f in os.listdir(OUT) if os.path.isfile(os.path.join(OUT,f))})
