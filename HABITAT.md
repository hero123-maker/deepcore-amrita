> [실내 장비 검토판과 최신 실행 안내](INTERIORS.md) · 아래는 이전 공간 빌드 기록이다.

# DEEPCORE AMRITA · 공간 검토판

[Habitat.html](Habitat.html)을 GitHub에서 **Download raw file**로 저장하고 데스크톱 Chrome 또는 Edge에서 연다. 외부 리소스가 필요 없는 단일 파일이다. 로컬 파일을 제한하는 브라우저에서는 저장한 폴더에서 `python3 -m http.server 4173`을 실행하고 `http://localhost:4173/Habitat.html`을 연다. 시작 위치는 베르타 중앙 통로다.

화면을 클릭한 뒤 마우스로 둘러보고 **WASD**로 걷는다. **왼쪽 Shift**를 누르면 빨라지고 **Esc**로 마우스가 풀린다. 격벽은 접근하면 좌우로 열린다. 리프트가 다른 층에 있으면 승강장 앞에서 **E**로 부른다. 발판에 올라 **E**를 누르면 반대 층으로 이동한다. 편도 48m, 약 12초다.

## 베르타에서 찾는 길

- **정비고**는 시작할 때 정면의 CENTRAL 왼쪽 SERVICE 문 안에 있다.
- **슈트실**은 시작 위치에서 뒤로 돌아 동쪽 벽까지 간 뒤 오른쪽 SUIT BAY로 들어간다. 왼쪽은 알파로 가는 북쪽 통로다.
- **외부 시추장**은 CENTRAL과 OUTER LOCK을 차례로 통과해 직진한다. 리프트에서 내릴 때는 들어온 방향으로 돌아 나와 오른쪽의 작업등을 따라간다. 나선 계단으로도 같은 층에 닿는다.
- **델트라에서 출발**하려면 파일 주소 끝에 `#deltra`를 붙이고 새로고침한다. 처음 바라보는 방향에서 오른쪽으로 이동해 북쪽 끝에서 동쪽으로 꺾는다. 알파를 가로질러 복도 끝에서 남쪽으로 돌면 베르타다. 게르마는 남동쪽 먼 곳에 분리해 두었다.

## 한 벌의 중량 잠수복

| 45도 | 측면 |
|---|---|
| ![사선](review/quarter.jpg) | ![측면](review/side.jpg) |

목 링 위에서 발부터 들어가는 설정이다. 헬멧은 그 옆 원형 받침대에 놓인다. 정비 프레임은 골반 아래와 부츠를 받치며, 상단 작업등을 앞으로 빼서 정수리 위 공간을 비웠다. 임시 PS 07은 원본 파일에 보존했고 이 빌드에는 불러오지 않는다. 착용과 관절 작동은 구현 범위에서 제외했다.

## 1인칭 화면 비교

첫 행은 승인 화면 4번이다. 이후 행은 중간 빌드와 현재 빌드에서 같은 위치와 방향으로 본 화면이다. 새로 들어갈 수 있게 된 공간은 아래에 따로 표시했다.

| 장소 | 이전 | 현재 |
|---|---|---|
| 베르타 입구 | ![4번](review/before/berta-v2.jpg) | ![현재](review/start.jpg) |
| 중앙 격벽 | ![이전](review/before/start.jpg) | ![현재](review/start.jpg) |
| 정비고 입구 | ![이전](review/before/service.jpg) | ![현재](review/service.jpg) |
| 측벽 작업대 | ![이전](review/before/bench.jpg) | ![현재](review/bench.jpg) |
| 슈트실 | ![이전](review/before/suits.jpg) | ![현재](review/suits.jpg) |
| 리프트 | ![이전](review/before/lift.jpg) | ![현재](review/lift.jpg) |
| 하부 작업층 | ![이전](review/before/lower.jpg) | ![현재](review/lower.jpg) |
| 알파 접근로 | ![이전](review/before/north.jpg) | ![현재](review/north.jpg) |
| 알파 관제실 | ![이전](review/before/lab.jpg) | ![현재](review/lab.jpg) |
| 델트라 식당 | ![이전](review/before/mess.jpg) | ![현재](review/mess.jpg) |
| 델트라 숙소 | ![이전](review/before/bunks.jpg) | ![현재](review/bunks.jpg) |

### 정비고 내부

![정비고와 권양기](review/hangar.jpg)

## 외부 원본과 현재 배치

[보존 커밋](https://github.com/hero123-maker/deepcore-amrita/commit/947d3db)의 세 파일은 기존 Seabed 빌드의 원본과 바이트 단위로 일치한다. 현재 전경은 멀어진 게르마까지 담도록 시야를 넓혔다. 기존 샤프트 촬영 위치 바로 앞에 승강장이 들어와 아래가 가려진다. 계단 위에서 내려다본 구도를 추가했다.

| 장소 | 승인 원본 | 현재 |
|---|---|---|
| 전경 | ![1](review/approved/overview.jpg) | ![배치](review/overview.jpg) |
| 시추탑 접근로 | ![2](review/approved/lock.jpg) | ![접근로](review/lock.jpg) |
| 샤프트 | ![3](review/approved/rim.jpg) | ![상부 승강장](review/rim.jpg) |

![나선 계단 시점](review/stairs.jpg)

## 검증 범위

- Chromium에서 델트라 → 알파 → 베르타 → 에어록 → 외부 시추장 → 리프트 → 하부 작업층까지 중간 순간이동 없이 키 입력으로 통과했다. 테스트 시계를 앞당기고 일부 지점에서만 WebGL 화면을 그렸다. 하부 도착 시 바닥은 −48m, 눈높이는 −46.32m였다. 실시간 프레임률은 측정하지 않았다.
- 이동 및 충돌 검사 6건에는 나선 계단 왕복, 방과 작업대 경계, 빈 승강로 진입 차단, 리프트 호출과 왕복, 하부 난간이 포함된다.
- 기지 안에는 부유물 효과가 없고 에어록을 벗어나면 거리별 감쇠와 부유물, 기포가 나타난다. 산소·수압 시뮬레이션, NPC, 채굴, 퀘스트는 추가하지 않았다.

재현하려면 Node 환경에서 `npm ci`, `npm run build`, `npm test`를 순서대로 실행한다. Chromium과 Python Playwright가 있으면 `python review/routes.py`로 키 입력 경로를 검증할 수 있다. 화면 재촬영과 마우스 입력 검사는 `python3 -m http.server 4180 -d dist`를 띄운 뒤 `python review/capture.py 1040 start quarter side`, `python review/input.py`를 실행한다.
