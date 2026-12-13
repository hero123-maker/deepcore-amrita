# 암리타 · 실내 장비 검토판

[Habitat.html](Habitat.html)에서 **Download raw file**을 선택해 저장한다. 데스크톱 브라우저에서 파일을 열고 화면을 클릭하면 마우스로 시점을 바꿀 수 있다. WASD 이동, 왼쪽 Shift 빠르게 걷기, E 리프트 호출과 탑승 후 운행, Esc 마우스 해제. 로컬 파일이 차단되면 파일이 있는 폴더에서 `python3 -m http.server 4173` 실행 후 `http://localhost:4173/Habitat.html`로 접속한다.

## 베르타 동선

정면 PRE-DIVE 문을 통과하면 출입 전 점검실이다. 바닥 배수판을 지나 오른쪽에 검사대와 밀폐 상태 점검용 계기판이 있고 반대쪽에는 세척 배관이 있다. AIRLOCK과 OUTER LOCK을 더 지나면 해저 접근로가 나온다. 출입 검사와 장비 조작은 이번 범위에 포함하지 않았다.

![점검실](review/fit/prep.jpg)

시작점에서 뒤로 돌아 오른쪽 SUIT BAY로 가면 대기용 세 벌과 정비 중인 한 벌이 있다. 헬멧은 대기용에 체결하고 정비용은 분리했다. 작업복과 장갑을 착용한 성인 체형을 참고했다. 문 개구부는 폭 약 2.31m, 높이 2.42m이고 카메라 높이는 1.68m다. 실제 착용과 관절 운동은 검증 대상에서 제외했다.

![대기용 랙](review/fit/rack.jpg)

## 동일 시점 비교

| 위치 | 이전 | 현재 |
|---|---|---|
| 베르타 중앙 | ![이전](review/start.jpg) | ![현재](review/fit/start.jpg) |
| 채굴 장비 정비와 보급 | ![이전](review/bench.jpg) | ![현재](review/fit/bench.jpg) |
| 정비고 | ![이전](review/hangar.jpg) | ![현재](review/fit/hangar.jpg) |
| 슈트 정비대 | ![이전](review/suits.jpg) | ![현재](review/fit/suits.jpg) |
| 델트라 숙소 | ![이전](review/bunks.jpg) | ![현재](review/fit/bunks.jpg) |

## 레비아탄 시트에서 가져온 공간별 용도

기존에 들어갈 수 있는 방을 우선 채웠다. 시트의 모든 시설을 독립된 방으로 신설하지는 않았다. 수량과 배치는 이번 검토안이다.

| 구역 | 장비 | 화면 |
|---|---|---|
| 베르타 정비고 | 무인잠수정, 회수 윈치, 원격 점검 콘솔 | ![정비](review/fit/rov.jpg) |
| 베르타 보급 | 고정 밴드가 달린 운반함, 드릴 정비대 | ![보급](review/fit/supply.jpg) |
| 알파 중앙 제어 | 해류·소나, 전력·산소, 통신 화면과 배선 | ![제어](review/fit/control.jpg) |
| 알파 기술 지원 | 시료 거치대, 여과 장치, 밸브와 순환 배관 | ![분석](review/fit/power.jpg) |
| 델트라 식당 | 조리대, 식판, 저장 선반, 세탁기와 구급함 | ![식당](review/fit/galley.jpg) |
| 델트라 휴게 | 소파, 책, 보드게임, 개인 작업대 | ![휴게](review/fit/rest.jpg) |

## 검증

- `npm ci`, `npm run build`, `npm test`로 재현한다. 8개 검사에 격벽 15곳의 중앙과 좌우 0.8m 왕복, 점검대 뒤와 관제 콘솔 옆 통로, 슈트 랙 앞, 숙소, 계단과 리프트가 포함된다.
- Chromium과 Python Playwright 환경에서 `python review/doors.py`는 문을 연 상태의 구조물 경계를 여섯 높이에서 5cm 간격으로 검사한다. `python review/routes.py`는 브라우저 키 입력으로 델트라에서 알파와 베르타를 통과해 해저 시추장으로 이동한 뒤 리프트로 48m 내려가 작업층에 도착하는지 검사한다. 테스트 시계를 앞당기고 주요 지점에서만 렌더링한다.
- 검토용 시점은 파일 주소 뒤에 `#prep`, `#rack`, `#rov`, `#power`, `#control`, `#galley`, `#rest` 등을 붙이고 새로고침하면 볼 수 있다.
