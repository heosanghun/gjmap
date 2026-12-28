import os, glob, gzip, json, time
os.environ.setdefault('GDAL_SKIP','OGR_VRT,VRT,GDALG,GTI,MRF,WMS,WMTS,STACIT,STACTA')
os.environ.setdefault('SHAPE_ENCODING','')
import numpy as np, shapely, pyogrio
from pyogrio import raw
from pyproj import CRS, Transformer
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CITY=os.environ.get('CITY','gwangju'); CT=json.load(open(os.path.join(ROOT,'pipeline','cities.json'),encoding='utf-8'))[CITY]
RAW=os.environ.get('GW_RAW',os.path.join(ROOT,'data',CT['raw']))
CACHE=os.environ.get('GW_CACHE',os.path.join(ROOT,'data',CT['cache']))
OUT=os.environ.get('GW_OUT',os.path.join(ROOT,'web','public',CT['out']))
EPSG=5186
_ll=Transformer.from_crs(4326,EPSG,always_xy=True)
O=np.round(np.array(_ll.transform(*CT['center'])))      # 원점: 시청 부근
GU=CT['gu']; GU5=sorted({k[:5] for k in GU})
def gu_of(c):
    """행정구역 코드 -> 구 이름. 구가 없는 도시는 읍면을 8자리 코드로 적고, 나머지는 5자리 코드의 이름을 쓴다"""
    c=str(c); return GU.get(c[:8]) or GU.get(c[:5],'')
CELL=25.0
def ll2xy(lon,lat):
    x,y=_ll.transform(lon,lat); return np.array([x-O[0],y-O[1]]).T
def find(*pats,shared=False):
    """shared: 전국 파일이라 도시 폴더에 없으면 data/raw에서 찾는다"""
    r=[]
    for d in [RAW]+([os.path.join(ROOT,'data','raw')] if shared else []):
        for p in pats: r+=glob.glob(os.path.join(glob.escape(d),'**',p),recursive=True)
        if r: break
    return sorted(set(r))
def layers(paths):
    """zip/shp 목록 -> pyogrio 경로"""
    import zipfile
    out=[]
    for p in paths:
        if p.lower().endswith('.zip'):
            for n in zipfile.ZipFile(p).namelist():
                if n.lower().endswith('.shp'): out.append('/vsizip/'+p.replace('\\','/')+'/'+n)
        else: out.append(p.replace('\\','/'))
    return out
def read(path,columns=None,bbox=None,where=None,enc=None):
    info=pyogrio.read_info(path)
    crs=CRS.from_user_input(info['crs']) if info['crs'] else CRS.from_epsg(EPSG)
    tr=None if crs.to_epsg()==EPSG else Transformer.from_crs(crs,EPSG,always_xy=True)
    if bbox is not None:
        b=(bbox[0]+O[0],bbox[1]+O[1],bbox[2]+O[0],bbox[3]+O[1])
        if tr is not None: b=tr.transform_bounds(*b,direction='INVERSE')
        bbox=b
    if columns is not None: columns=[c for c in columns if c in set(info['fields'])]
    # 국토부 자료는 cpg 표기와 달리 실제로는 CP949인 경우가 많다
    for e in ([enc] if enc else ['CP949','UTF-8']):
        try: meta,_,geom,fld=raw.read(path,columns=columns,bbox=bbox,where=where,encoding=e,force_2d=True); break
        except UnicodeDecodeError as err: last=err
    else: raise last
    g=shapely.from_wkb(geom)
    def f(c):
        x,y=(c[:,0],c[:,1]) if tr is None else tr.transform(c[:,0],c[:,1])
        return np.column_stack([x-O[0],y-O[1]])
    g=shapely.transform(g,f)
    return g,dict(zip(meta['fields'],fld))
def save_gz(name,data):
    os.makedirs(OUT,exist_ok=True); p=os.path.join(OUT,name)
    os.makedirs(os.path.dirname(p),exist_ok=True)
    with open(p,'wb') as f: f.write(gzip.compress(data,6,mtime=0))
    return os.path.getsize(p)
def save_json(name,o,gz=False):
    s=json.dumps(o,ensure_ascii=False,separators=(',',':'),allow_nan=False).encode()
    if gz: return save_gz(name,s)
    os.makedirs(OUT,exist_ok=True); open(os.path.join(OUT,name),'wb').write(s)
class T:
    def __init__(s): s.t=time.time()
    def __call__(s,*a): print(f'[{time.time()-s.t:6.1f}s]',*a,flush=True)
class Ground:
    def __init__(s,z=None):
        d=np.load(os.path.join(CACHE,'terrain.npz')); s.z=d['z']; s.x0,s.y0=d['o']; s.h,s.w=s.z.shape
    def __call__(s,x,y):
        """뷰어 지형 삼각망과 같은 대각선으로 보간"""
        u=np.clip((np.asarray(x)-s.x0)/CELL,0,s.w-1.001); v=np.clip((np.asarray(y)-s.y0)/CELL,0,s.h-1.001)
        i=u.astype(int); j=v.astype(int); a=u-i; b=v-j
        z00=s.z[j,i]; z10=s.z[j,i+1]; z01=s.z[j+1,i]; z11=s.z[j+1,i+1]
        lo=z00+a*(z10-z00)+b*(z01-z00)                       # a+b<=1
        hi=z11+(1-a)*(z01-z11)+(1-b)*(z10-z11)
        return np.where(a+b<=1,lo,hi)
