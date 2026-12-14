# DEEPCORE AMRITA · 베르타 이송장과 이지스 코어

[Habitat.html](Habitat.html)에서 **Download raw file**로 저장해 데스크톱 브라우저로 연다. 클릭해 마우스를 잡고 WASD로 걷는다. Shift로 빠르게 걷고 Esc로 마우스를 해제한다.

## 베르타에서 해저로

1. 시작점에서 PRE-DIVE 방향으로 직진한다. 검사 구역을 지나 AIRLOCK 안쪽에서 오른쪽 슈트를 확인하고 **E**로 착용한다. 헬멧 가장자리가 보이고 탑승문이 열린다.
2. 정면의 TRANSIT 발판 가운데로 들어가 **E**를 다시 누른다. 출입문 폐쇄 후 8m 하강하고 하부 출구가 열리면 36m 전진한다. 편도 약 25초다. 도중에 시점을 움직일 수 있다.
3. 출발 방향을 보고 있다면 **오른쪽**으로 내린다. 노란 화살표를 따라 드론 앞에서 좌회전하고 계단 하단을 돌아 올라간다. 위쪽 연결 발판을 건너 왼쪽으로 가면 중앙 시추장이다. 시추장 리프트에서도 E를 쓴다.
4. 돌아올 때는 하부 BERTA 승강장에서 E를 누른다. 빈 장치가 반대쪽에 있다면 먼저 호출한 후 도착해서 탑승한다. 기지로 복귀해 슈트 보관대에서 E로 벗는다.

|준비실|이송 발판|
|---|---|
|![착용](review/nexus/after/don.jpg)|![탑승](review/nexus/after/pod.jpg)|
|수면 통과|하부 레일|
|![하강](review/nexus/after/flood.jpg)|![전진](review/nexus/after/rail.jpg)|
|하차 구역|6륜 운반차|
|![정비장](review/nexus/after/yard.jpg)|![차량](review/nexus/after/crawler.jpg)|
|수중 드론|운송·소나·케이블·냉각 단말|
|![드론](review/nexus/after/drone.jpg)|![운영 콘솔](review/nexus/after/terminal.jpg)|

## 기지 내부

[기지별 계단실 위치](DECKS.md)에서 해당 층으로 이동한다. 아래 두 구역 모두 계단실에서 복도 끝으로 가서 화장실 직전 06번 방을 통과하면 된다.

- 알파 B3의 AEGIS 구역은 전실을 포함해 폭 44m, 길이 38m, 높이 17m다. 양측에 서버 열 6개와 랙 30개를 두었다.
- 델트라 L2·L3·B1·B2의 SUITES 구역은 층마다 개인실 12개와 24×14m 공동 라운지로 구성된다. 식당과 조리실은 델트라 B3에 있다.

|이지스 전실|코어 홀|
|---|---|
|![전실](review/nexus/after/A-3r6.jpg)|![홀](review/nexus/after/aegis.jpg)|
|코어 근접|델트라 숙소 입구|
|![중앙 기둥](review/nexus/after/vault.jpg)|![접수](review/nexus/after/D1r6.jpg)|
|개인실 복도|개인실 내부|
|![복도](review/nexus/after/wing.jpg)|![개인실](review/nexus/after/suite.jpg)|
|라운지|B3 식당|
|![라운지](review/nexus/after/commons.jpg)|![식당](review/nexus/after/D-3r2.jpg)|

## 동일 시점 비교

|장소|이전|현재|
|---|---|---|
|베르타 표찰|![기존](review/nexus/before/sign.jpg)|![수정](review/nexus/after/sign.jpg)|
|델트라 L1|![기존](review/nexus/before/deltra.jpg)|![수정](review/nexus/after/deltra.jpg)|
|다층 복도|![기존](review/nexus/before/passage.jpg)|![수정](review/nexus/after/passage.jpg)|

## 검증과 남은 범위

- 밝은 글자의 복제 잔상을 만들던 주변 샘플 합성을 제거했다. 시점은 포인터 잠금·포커스 직후 65ms의 입력과 비정상적으로 큰 단일 이동값을 거르고 정상 입력은 유지한다. 마우스 기종별 재현은 추가 확인이 필요하다.
- 기존 상하층 108개 방의 문틀 개구부는 약 3.3×2.9m로 확장했다. L1 연결 통로 8곳에 격벽을 추가했다. 1인칭 눈높이는 1.68m다.
- npm test 15개 통과. review/doors.py로 슈트 착용 상태에서 L1 문틀 27곳을 여섯 높이로 검사했다. review/routes.py로 Chromium에서 델트라 숙소·화장실·개인실·라운지, 알파 B3 코어 일주, 베르타 슈트와 이송장, 시추장 및 지하 48m 작업층을 확인했다. 이동 키와 E를 사용하며 검사 중 시간 간격은 고정하고 중간 렌더링을 생략한다.
- 새 승하강 장치는 베르타에 적용했다. 기존 시추탑과 샤프트를 유지하고 접근로 하부 지형과 계단 연결부를 수정했다. 알파와 델트라의 해저 연결로는 기존 방식이다.
- 슈트 착용은 보관대와 1인칭 헬멧 상태 전환으로 표현한다. 수면과 계기등은 연출용이다. 실제 압력 계산, 전신 착용 애니메이션, 운반차 운전, 드론 조종, AI 동작과 침수 이벤트는 포함하지 않았다.
