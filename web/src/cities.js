// 도시별 화면 설정. 자료는 도시마다 따로 둔다. map은 한반도 지도의 경도, 위도, 이름을 둘 쪽, 이름을 위아래로 옮길 거리
export const CITIES={
 gwangju:{map:[126.85,35.16,'L',0],name:'광주',say:'"광주시청으로 이동", "전남대 보여줘", "치평동 1200번지로 가줘", "쌍촌동 보여줘", "다음"',dir:'data/',home:[-500,600,15500],tag:'실증 후보',peak:{re:/무등산/,name:'무등산',at:[14375,-3975,6500,1.05,.9]},
  zones:{bongsan:'봉산',sochon:'소촌',songjeong:'송정',songha:'송하',pungam:'풍암',deoknam:'덕남',jinwol:'진월',bongseon:'봉선',wolsan:'월산',jiwon:'지원',wolnam:'월남',sansu:'산수',gakhwa:'각화',ilgok:'일곡',bonchon:'본촌',dongun:'동운'}},
 daejeon:{map:[127.38,36.35,'R',4],name:'대전',say:'"대전시청으로 이동", "충남대 보여줘", "둔산동 1420번지로 가줘", "부사동 보여줘", "다음"',dir:'data-daejeon/',home:null,tag:'예시',peak:{re:/식장산/,name:'식장산',at:[8700,-5575,6500,1.05,.9]},zones:{}},
 sejong:{map:[127.29,36.48,'L',-2],name:'세종',say:'"세종시청으로 이동", "정부세종청사 보여줘", "조치원역으로 가줘", "금남면 용포리 보여줘", "다음"',dir:'data-sejong/',home:[-1000,6500,25000],tag:'예시',peak:{re:/원수산/,name:'원수산',at:[-1030,4082,4200,1.05,.9]},zones:{}},
 incheon:{map:[126.70,37.46,'L',6],name:'인천',say:'"인천시청으로 이동", "인천대 보여줘", "구월동 보여줘", "인천국제공항으로 가줘", "다음"',dir:'data-incheon/',home:[-5500,4500,25000],tag:'예시',peak:{re:/계양산/,name:'계양산',at:[850,10746,5200,1.05,.9]},zones:{}},
 seoul:{map:[126.98,37.57,'R',-6],name:'서울',say:'"서울시청으로 이동", "서울대 보여줘", "역삼동 보여줘", "서울역으로 가줘", "다음"',dir:'data-seoul/',home:null,tag:'예시',peak:{re:/북한산/,name:'북한산',at:[152,9983,6500,1.05,.9]},zones:{}},
 busan:{map:[129.07,35.18,'R',14],name:'부산',say:'"부산시청으로 이동", "부산대 보여줘", "온천동 보여줘", "부산역으로 가줘", "다음"',dir:'data-busan/',home:null,tag:'예시',peak:{re:/금정산/,name:'금정산',at:[-2498,11111,6500,1.05,.9]},zones:{}},
 daegu:{map:[128.60,35.87,'R',-14],name:'대구',say:'"대구시청으로 이동", "경북대 보여줘", "범어동 보여줘", "동대구역으로 가줘", "다음"',dir:'data-daegu/',home:[0,1500,27000],tag:'예시',peak:{re:/팔공산/,name:'팔공산',at:[8145,16230,7500,1.05,.9]},zones:{}},
 ulsan:{map:[129.31,35.54,'R',1],name:'울산',say:'"울산시청으로 이동", "울산대 보여줘", "삼산동 보여줘", "태화강역으로 가줘", "다음"',dir:'data-ulsan/',home:[-1000,1500,26000],tag:'예시',peak:{re:/문수산/,name:'문수산',at:[-8585,-678,6500,1.05,.9]},zones:{}},
 jeju:{map:[126.53,33.42,'R',-2],name:'제주',say:'"제주시청으로 이동", "제주대 보여줘", "노형동 보여줘", "제주국제공항으로 가줘", "다음"',dir:'data-jeju/',home:null,tag:'예시',peak:{re:/한라산|백록담/,name:'한라산',at:[-150,-15290,9000,1.05,.9]},zones:{}}}
const q=new URLSearchParams(location.search).get('city')
export const CITY=CITIES[q]?q:'gwangju',C=CITIES[CITY]
// 첫 화면 위치: 정해 두지 않은 도시는 시 경계 전체가 들어오게 잡는다
export const home=b=>C.home||[b.x0+b.w*b.cell/2,b.y0+b.h*b.cell/2,Math.max(b.w,b.h*1.3)*b.cell*.43]
// 도시를 바꾸면 화면을 새로 연다. ui가 참이면 새 화면에서 메뉴들이 보인 채로 시작한다
export const goCity=(id,ui)=>{try{sessionStorage.setItem('ui',ui?'1':'')}catch{}const u=new URL(location.href);if(id==='gwangju')u.searchParams.delete('city');else u.searchParams.set('city',id);location.href=u}
