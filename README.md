# 광주 상수도 3D 물흐름

국토부 지도 자료로 만든 광주 3D 지형·도로·건물 위에 상수도관과 물흐름을 보여 주는 웹뷰.

> **현재 상태 (2026-12-28):** 저장소에 든 `web/public/data`는 시험용 가짜 도시입니다. 실제 광주 자료가 아닙니다. 브이월드 자료를 받으면 바꿉니다.

## 바로 보기
`cd web && npm install && npx vite build && npx vite preview` 후 http://localhost:5188

## 배포
https://gjmap.pages.dev 는 저장소 최상위 폴더를 그대로 내보낸다. 화면 코드를 고친 뒤에는 `cd web && npm run pages`로 최상위 `index.html`과 `assets/`를 다시 만들고 푸시한다. 자료는 `web/public/data`를 읽는다.

## 자료 구분
| 구분 | 내용 |
|---|---|
| 실제 자료 | 건물(GIS건물통합정보 AL_D010), 실폭도로, 도로구간, 등고선, 실폭하천, 읍면동 경계 (브이월드) |
| 공식 도면에서 옮김 | 정수장, 배수지, 송수관 노선 (상수도사업본부 급수구역도 그림을 읽음, 측량 좌표 아님) |
| 가상 모의 | 배수관 배치, 관경, 유량, 수압, 소블록 경계, 계측기, 누수·유향 반전 상황 |

## 실행
1. 브이월드에서 받은 zip을 `data/raw/`에 그대로 넣는다. 공식 급수구역도는 상수도사업본부 누리집의 급수구역 화면에서 받아 `data/raw/waterworks/img_area.png`로 둔다. 원자료는 저장소에 넣지 않는다.
2. `python -m venv .venv` 후 `pip install -r requirements.txt`
3. `bash run_pipeline.sh` (결과: `web/public/data`)
4. `cd web && npm install && npx vite build && npx vite preview` 후 http://localhost:5188

시험용 가짜 자료: `python pipeline/fixture.py data/fixture` 후 `GW_FIXTURE=1 GW_RAW=... GW_CACHE=... bash run_pipeline.sh`. 화면에 시험용이라고 표시된다.
