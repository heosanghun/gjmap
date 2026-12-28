"""대전시 상수도 통계(2025-12-31 기준, 사용자가 받은 엑셀)에서 배수지, 동별 급수인구, 구별 사용량, 관경별 연장, 가압장 표를 읽어 official_daejeon.json을 만든다.
사용: python -I pipeline/import_daejeon.py <엑셀 경로>"""
import sys,os,re,json,openpyxl
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'official_daejeon.json'); O=json.load(open(P,encoding='utf-8')); w=openpyxl.load_workbook(sys.argv[1],data_only=True)
G={'동구':'동구','중구':'중구','서구':'서구','유성':'유성구','대덕':'대덕구'}; cl=lambda c:re.sub(r'\s+',' ',str(c)).strip()
# 가압장 표(2-12)의 가압장 지번과 급수인구. 배수지 이름 -> (동, 지번, 인구)
B={'가양':('가양동','171-7',15910),'가오':('가오동','427-1',8735),'갑동':('덕명동','44-13',2576),'관저1':('관저동','1128',654),'구즉':('봉산동','산13-3',331),'낭월':('낭월동','653',8056),'하소':('상소동','496-44',351),'노은1':('하기동','530',17373),'노은3':('노은동','499-9',1632+165),
 '도룡':('도룡동','379',928),'도마':('도마동','120-40',10984),'동부':('자양동','20-53',905),'문화':('문화동','722-20',3209),'방동':('원내동','389-3',975),'보문':('대사동','199',6513),'부사':('부사동','304-33',3646),'마산':('비룡동','94-3',1661),'비룡':('판암동','496-24',2801),'산내4':('하소동','402-1',739),
 '송촌':('송촌동','493',30459),'오동':('오동','356',90),'용운1':('용운동','328-1',20883),'용운3':('자양동','60-1',15353),'자운대2':('신봉동','112',4648),'자운대1':('신봉동','112',None),'장동1':('와동','107-5',1034),'장동2':('장동','64-14',None),'호동':('호동','19-18',7507),'학하':('복용동','556-1',2931)}
PL={'월평정수장':'wolpyeong','송촌정수장':'songchon','신탄진정수장':'sintanjin','회덕정수장':'hoedeok'}
XY={'신탄진정수장':[5320,10345]}      # 건축물대장 이름이 '정수장', '배수지 계단실'인 건물 자리
s=w['1-2급수현황(급수과)']; row=lambda s,a,c:next(r for r in s.iter_rows(values_only=True) if any(a in cl(x) for x in r if x is not None))
val=lambda t,k=-3:[x for r in w['1-2급수현황(급수과)'].iter_rows(values_only=True) if any(t in cl(x) for x in r if x is not None) for x in [[y for y in r if isinstance(y,(int,float))]] ][0]
lp=next([y for y in r if isinstance(y,(int,float))][1] for r in s.iter_rows(min_row=16,max_row=16,values_only=True)); pop=[y for y in next(s.iter_rows(min_row=5,max_row=5,values_only=True)) if isinstance(y,(int,float))][1]
out=[y for y in next(w['2-6정수 생산량(수질관리과)'].iter_rows(min_row=7,max_row=7,values_only=True)) if isinstance(y,(int,float))]; assert len(out)==11,out
sup={'songchon':out[2],'wolpyeong':out[4],'sintanjin':out[8]}      # 대전 관내로 보낸 생활용수, m3/일
T=[]; ZN={}
for r in w['2-13 배수지(수시,정수장)'].iter_rows(min_row=5,max_row=47,values_only=True):
    v=[cl(c) for c in r if c is not None]; n=v[1]; gu=G[v[2]]; m=re.match(r'(\S*?)\s*(산?[\d-]+)',v[3]); d,j=m[1],m[2]; d=d if d.endswith('동') else d+'동'
    if d=='도안동': gu='서구'                                      # 표에는 유성으로 적혀 있으나 법정동 도안동은 서구
    lo,hi=sorted(float(x) for x in re.findall(r'\d+\.?\d*',' '.join(v[6:8]))[:2])      # 도안, 방동은 최저와 최고가 뒤바뀌어 적혀 있다
    idle='가동중지' in ' '.join(v[8:]) or '휴지' in ' '.join(v[8:]); ind='공업' in n; b=n.split('정수장')[0]+'정수장' if '정수장' in n else None
    k={'name':(n if b else n)+' 배수지' if b else n+'배수지','vol':float(v[5]),'gu':gu,'dong':d,'jibun':j,'addr':f'{gu} {d} {j}','lwl':lo,'hwl':hi,'area':v[9] if not idle else ''}
    k['serves']=k.pop('area')
    if idle or ind: k['off']='가동중지' if idle else '공업용수'
    if b: k['plant']=PL[b]; k['zone']=PL[b]; k['xy']=XY.get(b)
    else: k['plant']='songchon' if gu in('동구','중구') or n=='송촌' else 'sintanjin' if gu=='대덕구' or n in('구즉','둔곡') else 'wolpyeong'; k['zone']=n
    if b and not k['xy']: k.pop('xy')
    if b=='송촌정수장': k['jibun']='236-3'
    if b=='회덕정수장': k['booster']={'dong':'연축동','jibun':'39-2'}
    if n in B: k['booster']={'dong':B[n][0],'jibun':B[n][1]}; k['pop']=B[n][2]
    if not k.get('off') and not b:
        # 급수인구가 없거나 산업단지인 곳은 하루 수요를 배수지 용량의 90%로 가정한다(가정값)
        k['dem']=round(k['vol']*.9 if n in('하소','둔곡','죽동','도안') else k['pop']*lp/1000,1); sup[k['plant']]-=k['dem']
    if not k.get('off'): ZN[k['zone']]=n.replace('정수장','')+('정수장' if b else '')
    T.append(k)
for k in T:
    if k['zone'] in sup and not k.get('off'): k['dem']=round(sup[k['zone']],1)
print(sup,len(T),sum(k['vol'] for k in T),'가동',sum(not k.get('off') for k in T)); assert len(T)==43 and abs(sum(k['vol'] for k in T)-441150)<1 and min(sup.values())>0
O['tanks']=T; O['zone_names']=ZN; O.pop('tanks_partial',None); O['tanks_note']='배수지 43곳의 이름, 용량, 주소, 수위는 2025년 말 기준 대전시 상수도 통계입니다. 운영을 멈춘 곳과 공업용수 배수지는 자리만 표시했습니다.'
O['source']='대전시 상수도 통계(2025-12-31 기준), 대전광역시 상수도사업본부 급수정보'; O['note']='정수장 용량, 배수지, 급수량, 관로 연장은 공식 자료다. 대전시 통계는 송수관이 없다고 적고 있어(직접급수방식), 정수장에서 배수지까지 잇는 관은 가상 공급관으로 그린다.'
g=[r for r in w['2-1구별기본현황(급수과)'].iter_rows(values_only=True)]; nn=lambda t:[y for y in next(r for r in g if any(cl(x).replace(' ','').startswith(t) for x in r if x is not None)) if isinstance(y,(int,float))]
O['stats'].update(year=2025,lpcd_2025=round(lp,1),pop_2025=int(pop),pipe_dist_m=round(nn('배수관')[0]),pipe_service_m=round(nn('급수관')[0]),pipe_trans_m=round(nn('도수관')[0]),pipe_total_m=round(nn('수도관연장')[0]) if nn('수도관연장') else 4003506,gu_pop=dict(zip(['동구','중구','서구','유성구','대덕구'],map(int,nn('급수인구(C)')[1:]))))
next(p for p in O['plants'] if p['id']=='sintanjin').update(serves=['대덕구','유성구'],area='대덕구, 유성구 일부')
# ---------- 동별 급수인구, 구별 사용량, 구별 관경 연장, 가압장 ----------
import unicodedata
nk=lambda c:re.sub(r'\s+','',unicodedata.normalize('NFKC',str(c)))
GN=['동구','중구','서구','유성구','대덕구']
# 행정동과 법정동의 대응. 경계가 겹치는 동은 한 묶음으로 둔다
DM=[('동구','중앙동 신인동 대동 자양동 효동 산내동','원동 정동 중동 소제동 신안동 인동 신흥동 대동 자양동 효동 천동 가오동 대성동 이사동 대별동 삼괴동 낭월동 상소동 하소동 소호동 장척동 구도동'),('동구','판암1동 판암2동 대청동','판암동 삼정동 비룡동 세천동 신상동 주산동 용계동 마산동 효평동 직동 신하동 신촌동 사성동 내탑동 오동 주촌동 추동'),('동구','용운동','용운동'),('동구','가양1동 가양2동','가양동'),('동구','용전동','용전동'),('동구','성남동','성남동'),('동구','홍도동','홍도동'),('동구','삼성동','삼성동'),
 ('중구','은행선화동','은행동 선화동'),('중구','목동','목동'),('중구','중촌동','중촌동'),('중구','대흥동','대흥동'),('중구','문창동','문창동'),('중구','석교동','석교동 호동 옥계동'),('중구','대사동','대사동'),('중구','부사동','부사동'),('중구','용두동','용두동'),('중구','오류동','오류동'),('중구','태평1동 태평2동','태평동'),('중구','유천1동 유천2동','유천동'),('중구','문화1동 문화2동','문화동'),('중구','산성동','산성동 사정동 안영동 구완동 무수동 침산동 목달동 정생동 어남동 금동'),
 ('서구','복수동','복수동'),('서구','도마1동 도마2동','도마동'),('서구','정림동','정림동'),('서구','변동','변동'),('서구','용문동','용문동'),('서구','탄방동 둔산1동 둔산2동 둔산3동','탄방동 둔산동'),('서구','괴정동','괴정동'),('서구','가장동','가장동'),('서구','내동','내동'),('서구','갈마1동 갈마2동','갈마동'),('서구','월평1동 월평2동 월평3동','월평동'),('서구','만년동','만년동'),('서구','가수원동 도안동','가수원동 도안동 괴곡동'),('서구','관저1동 관저2동','관저동'),('서구','기성동','흑석동 매노동 산직동 장안동 평촌동 오동 우명동 원정동 용촌동 봉곡동'),
 ('유성구','진잠동 학하동 상대동 원신흥동 온천1동','원내동 교촌동 대정동 용계동 학하동 계산동 성북동 세동 송정동 방동 덕명동 복용동 상대동 원신흥동 봉명동 구암동 갑동'),('유성구','온천2동 노은1동 노은2동 노은3동 신성동','장대동 궁동 어은동 구성동 죽동 노은동 지족동 하기동 반석동 안산동 외삼동 수남동 신성동 가정동 도룡동 장동 방현동 화암동 덕진동 추목동 신봉동 자운동'),('유성구','전민동','전민동 문지동 원촌동'),('유성구','구즉동','봉산동 송강동 구룡동 둔곡동 신동 금탄동 대동 금고동'),('유성구','관평동','관평동 용산동 탑립동'),
 ('대덕구','오정동','오정동'),('대덕구','대화동','대화동'),('대덕구','회덕동 법1동 법2동','읍내동 연축동 신대동 와동 장동 법동'),('대덕구','비래동','비래동'),('대덕구','송촌동','송촌동'),('대덕구','중리동','중리동'),('대덕구','신탄진동 석봉동 덕암동 목상동','신탄진동 삼정동 갈전동 이현동 미호동 용호동 황호동 부수동 석봉동 덕암동 상서동 평촌동 목상동 문평동 신일동')]
gi=-1; HP={}
for r in w['2-2동별 급수인구(급수과)'].iter_rows(values_only=True):
    v=[c for c in r if c is not None]; c0=nk(v[0]) if v else ''
    if c0=='합계': gi+=1; tot=int(v[-1]); HP[GN[gi],'계']=tot
    elif gi>=0 and len(v)>=8 and str(v[0]).strip().isdigit(): HP[GN[gi],nk(v[1])]=int([y for y in v if isinstance(y,(int,float))][-1])
for g_ in GN: assert sum(v for (a,b),v in HP.items() if a==g_ and b!='계')==HP[g_,'계'],g_
used=set(); O['dong_pop']=[]
for g_,h,l in DM:
    ks=[(g_,x) for x in h.split()]; used|=set(ks); assert all(k in HP for k in ks),[k for k in ks if k not in HP]; O['dong_pop'].append({'gu':g_,'hdong':h.split(),'dong':l.split(),'pop':sum(HP[k] for k in ks)})
assert {k for k in HP if k[1]!='계'}==used,{k for k in HP if k[1]!='계'}-used
fee=[[c for c in r if c is not None] for r in w['1-6사용료부과(기획요금과)'].iter_rows(values_only=True)]; fv=lambda t:next([y for y in v if isinstance(y,(int,float))][2] for v in fee if v and nk(v[0])==t)
O['use']={'home':fv('가정용'),'gu':dict(zip(GN,[fv('동부'),fv('중부'),fv('서부'),next([y for y in v if isinstance(y,(int,float))][2] for v in fee if len(v)>2 and nk(v[0])=='유성'),next([y for y in v if isinstance(y,(int,float))][2] for v in fee if len(v)>2 and nk(v[0]).startswith('대덕'))]))}
gi=-1; PD={}
for r in w['2-8-2배수관(급수과)'].iter_rows(min_row=4,values_only=True):
    if nk(r[1])=='계': gi+=1; cur=PD.setdefault((['합계']+GN)[gi],{}); cur['계']=float(r[2] or 0)
    elif gi>=0 and (m:=re.match(r'\D?(\d+)$',nk(r[1]))) and isinstance(r[2],(int,float)): cur[m[1]]=cur.get(m[1],0)+max(float(r[2]),0)
assert len(PD)==6,list(PD); [print(g_,round(PD[g_]['계']),round(sum(v for k,v in PD[g_].items() if k!='계'))) for g_ in PD]
O['pipe_dn']={g_:{k:round(v) for k,v in PD[g_].items() if k!='계' and v>0} for g_ in GN}
O['boosters']=[]; HAND={'대동':('대동',None),'침산':('침산동',None),'판암2':('판암동',None),'옥계':('옥계동',None),'회덕2':('연축동',None)}      # 표에 주소가 없는 곳은 이름의 동
for r in w['2-12가압장(수시)'].iter_rows(min_row=14,values_only=True):
    if not(str(r[0] or '').strip().isdigit() and r[1]): continue
    n=nk(r[1]); g_=nk(r[2]); m=re.match(r'(\D+?)(산?\d[\d-]*)',nk(r[4])) if nk(r[3])=='위치' else None; d,j=(m[1],m[2]) if m else HAND[n]; tail=nk(r[10])+nk(r[9]); pp=nk(r[8]).replace(',','')
    if (n,d)==('변동','변동') or d.endswith('동'): pass
    else: d+='동'
    o_={'name':n+' 가압장','gu':g_,'dong':d,**({'jibun':j} if j else {}),'pop':int(pp) if pp.isdigit() else 0,'serves':re.sub(r'\s+',' ',str(r[9] or '')).strip(),'inline':'관로가압' in tail}
    if '운영중지' in tail or '가동중지' in tail: o_['off']=True
    O['boosters'].append(o_)
print('가압장',len(O['boosters']),'급수인구',sum(b['pop'] for b in O['boosters'])); assert len(O['boosters'])==67
json.dump(O,open(P,'w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=1); print(O['stats'])
