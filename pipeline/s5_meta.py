from common import *
j=lambda n:json.load(open(os.path.join(CACHE,n),encoding='utf-8'))
save_json('meta.json',{'city':{'id':CITY,'name':CT['name'],'full':CT['full'],'area_tag':CT['area_tag']},'fixture':bool(os.environ.get('GW_FIXTURE')),'origin':O.tolist(),'epsg':EPSG,'base':j('base.json'),'buildings':j('buildings.json'),'surface':j('surface.json'),'net':j('network.json'),'lanes':j('lanes.json')})
print({f:round(os.path.getsize(os.path.join(OUT,f))/1e6,2) for f in os.listdir(OUT) if os.path.isfile(os.path.join(OUT,f))})
