# 레비아탄 격벽과 실내 마감

[검토용 Habitat.html](Habitat.html)을 내려받아 브라우저에서 열고 주소 끝에 아래 코드를 붙여 새로고침하면 해당 위치에서 시작한다. 이동은 WASD, 출입 단말기는 E를 사용한다.

## 문이 닫히는 순서

두 문짝의 앞뒤 턱이 서로 다른 깊이에서 겹친다. 닫히면 각 문짝 하부의 잠금쇠 두 개가 문턱의 네 홈에 내려간다. 열릴 때는 잠금쇠가 먼저 올라가고 문짝이 벽 안으로 들어간다. 베르타 운반 장치 쪽은 승강 공간이 비어 있도록 기지 쪽에만 고정 발판을 설치했다.

기본 문짝 본체 두께는 게임 안에서 36.6cm다. 양면의 보강판과 중앙 체결부는 추가로 돌출된다. 문턱은 바닥에서 경사판, 미끄럼 방지판, 중앙의 홈과 씰 순으로 높아진다. 이 수치는 게임 모델의 치수다. 실제 내압 성능과 침수 물리는 이번 검토 범위에 포함하지 않았다.

## 동일 위치에서 본 1인칭 화면

| 위치 | 변경 전 | 변경 후 |
|---|---|---|
| 알프하 폐쇄 격벽 `#isolate` | [![알프하 폐쇄 격벽](review/forge/before/isolate.jpg)](review/forge/before/isolate.jpg) | [![알프하 폐쇄 격벽](review/forge/after/isolate.jpg)](review/forge/after/isolate.jpg) |
| 잠금부 근접 `#joint` | [![잠금부 근접](review/forge/before/joint.jpg)](review/forge/before/joint.jpg) | [![잠금부 근접](review/forge/after/joint.jpg)](review/forge/after/joint.jpg) |
| 부분 개방 `#crack` | [![부분 개방](review/forge/before/crack.jpg)](review/forge/before/crack.jpg) | [![부분 개방](review/forge/after/crack.jpg)](review/forge/after/crack.jpg) |
| 델트라 문턱 `#sill` | [![델트라 문턱](review/forge/before/sill.jpg)](review/forge/before/sill.jpg) | [![델트라 문턱](review/forge/after/sill.jpg)](review/forge/after/sill.jpg) |
| 문틀 단면 `#pocket` | [![문틀 단면](review/forge/before/pocket.jpg)](review/forge/before/pocket.jpg) | [![문틀 단면](review/forge/after/pocket.jpg)](review/forge/after/pocket.jpg) |
| 단말기 장착부 `#reader` | [![단말기 장착부](review/forge/before/reader.jpg)](review/forge/before/reader.jpg) | [![단말기 장착부](review/forge/after/reader.jpg)](review/forge/after/reader.jpg) |
| 층별 복도 `#passage` | [![층별 복도](review/forge/before/passage.jpg)](review/forge/before/passage.jpg) | [![층별 복도](review/forge/after/passage.jpg)](review/forge/after/passage.jpg) |
| 작업대와 바닥 `#office` | [![작업대와 바닥](review/forge/before/office.jpg)](review/forge/before/office.jpg) | [![작업대와 바닥](review/forge/after/office.jpg)](review/forge/after/office.jpg) |
| 개인실 선반과 책상 `#cabinpc` | [![개인실 선반과 책상](review/forge/before/cabinpc.jpg)](review/forge/before/cabinpc.jpg) | [![개인실 선반과 책상](review/forge/after/cabinpc.jpg)](review/forge/after/cabinpc.jpg) |

## 확인한 범위

- 실내 공통 금속 재질에 모서리 반사와 마모 표현을 적용했다. 배관 플랜지, 점검구 장착판, 가벽 기초, 모니터 받침과 배선, 의자 지지대, 개인실 선반과 집기 등은 형상을 수정했다. 공용 규격 부품은 여러 공간에서 공유한다.
- `npm test`로 이동과 충돌, 단말기 출입, 침상 접근, 운반 장치와 리프트 동작을 검사한다.
- `python review/doors.py`로 양쪽 잠금쇠의 개폐 과정, 문틀 여섯 높이와 바닥 연결을 검사한다.
- `python review/routes.py`로 델트라에서 알프하와 베르타를 거쳐 하부 작업층까지 브라우저에서 키보드 이동을 재현한다.
