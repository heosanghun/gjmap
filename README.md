# 광주 상수도 3D 물흐름

국토부 지도 자료로 만든 광주 3D 지형·도로·건물 위에 상수도관과 물흐름을 보여 주는 웹뷰.

> **현재 상태 (2026-12-28):** `web/public/data`는 국토부 자료로 만든 실제 광주의 지형, 건물, 도로, 하천입니다. 배수관, 유량, 수압, 소블록 경계는 가상 모의이며 실제 관망도가 아닙니다.

## 바로 보기
`cd web && npm install && npx vite build && npx vite preview` 후 http://localhost:5188

## 음성 조작
아래쪽 마이크 단추나 키보드 M을 누르고 말한다. 화면 이동과 모든 메뉴를 말로 바꿀 수 있고, "도움말"이라고 하면 명령 목록이 나온다. 크롬과 엣지의 음성 인식(Web Speech API)을 쓰며, 소리는 브라우저 회사의 서버에서 글자로 바뀐다. 명령 해석은 `web/src/voice.js`의 `parse()`에 있다.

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

## 자료 출처와 이용 조건
모두 브이월드(https://www.vworld.kr)에서 2026-12-28에 받아 가공했다. 이용 조건은 브이월드 표기를 따른다.

| 자료 | 제공 | 이용 조건 |
|---|---|---|
| GIS건물통합정보 | 국토교통부 | CC BY |
| 국가기본도 등고선 | 국토지리정보원 | CC BY |
| 연속수치지형도 실폭하천 | 국토지리정보원 | CC BY |
| (도로명주소)도로구간 | 행정안전부 | CC BY-NC-ND |
| 행정구역 읍면동(법정동) | 국토교통부 | CC BY-NC-ND |
| (도로명주소)실폭도로 | 행정안전부 | 표기 없음 |
