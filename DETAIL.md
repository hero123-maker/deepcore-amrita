# 딥코어 암리타 · 교대 생활과 설비

[실행 파일](Habitat.html)을 **Download raw file**로 저장해 데스크톱 브라우저에서 연다. 클릭 후 마우스와 WASD로 탐색한다. [계단실 찾아가기](DECKS.md)

델트라 L2 첫 숙소 안에서 침상 옆 개인 수납칸과 방 끝 건조대를 볼 수 있다. 다시 복도로 나와 계단실 반대편 끝까지 가면 공용 화장실이다. 베르타 B3 모터 정비실은 작업대 뒤쪽에 회수 작업을 위한 구역을 두었다.

## 같은 위치에서 본 변화

|공간|이전|현재|
|---|---|---|
|베르타|![이전](review/decks/start.jpg)|![현재](review/detail/start.jpg)|
|델트라·복도|![이전](review/decks/passage.jpg)|![현재](review/detail/passage.jpg)|
|교대숙소|![이전](review/decks/D1r1.jpg)|![현재](review/detail/D1r1.jpg)|
|입원실|![이전](review/decks/A-1r2.jpg)|![현재](review/detail/A-1r2.jpg)|
|식당|![이전](review/decks/D-3r2.jpg)|![현재](review/detail/D-3r2.jpg)|
|모터정비실|![이전](review/decks/B-3r2.jpg)|![현재](review/detail/B-3r2.jpg)|
|잠수정도크|![이전](review/decks/B-2r2.jpg)|![현재](review/detail/B-2r2.jpg)|
|취수실|![이전](review/decks/A-4r1.jpg)|![현재](review/detail/A-4r1.jpg)|
|관제실|![이전](review/decks/A1r1.jpg)|![현재](review/detail/A1r1.jpg)|
|체력단련실|![이전](review/decks/D2r2.jpg)|![현재](review/detail/D2r2.jpg)|

## 가까이에서 보기

|개인 수납칸|침상 옆 소지품|
|---|---|
|![사물함](review/detail/locker.jpg)|![침상](review/detail/personal.jpg)|
|건조대와 충전 선반|회수 펌프와 부품 선반|
|![건조](review/detail/dry.jpg)|![정비](review/detail/repair.jpg)|
|화장실 입구|개별 칸|
|![화장실](review/detail/wash.jpg)|![칸](review/detail/stall.jpg)|
|세면대와 반사 거울|천장 설비|
|![세면](review/detail/vanity.jpg)|![설비](review/detail/fan.jpg)|

## 범위와 검증

- 세 기지의 L2·L3·B1~B4에 공용 화장실 18곳을 배치했다. 한 곳에 세면대 6개와 칸 10개가 있다. 칸 8개는 열려 있고 2개는 닫혀 있다. 소품과 칸문은 고정 상태다.
- 기존 L1을 포함해 2인용 수납장 214개에 개인 칸 428개를 배정했다. 상하층 108개 방에는 가벽과 가림막 439개를 배치했다.
- 벽과 천장 설비 3,456개는 본체 56종과 장착 구조 12종, 보조 장치 16종을 조합했다. 색과 표기, 설치 위치를 제외한 형상은 3,405가지다. 같은 본체가 여러 방에서 반복된다.
- npm test로 108개 방과 화장실 출입, 개방 칸 진입, 폐쇄 칸 및 세면대 충돌 등을 검사했다. review/catalog.py는 실제 생성된 도형과 변환 행렬을 비교한다. review/doors.py는 L1 문틀을 여섯 높이에서 검사한다.
- review/routes.py로 브라우저에서 이동 키와 리프트를 검증했다. 델트라 L2 숙소와 화장실 → 알파 B1 → 베르타 B1 → 에어록 → 해저 시추장 → 리프트 → 48m 아래 작업층 순서다. 검사용으로 시간 간격을 고정하고 중간 프레임 일부를 생략한다.
