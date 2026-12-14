# 레비아탄 출입 및 실내 검토판

[Habitat.html](Habitat.html)을 내려받아 브라우저로 연다. **WASD**로 이동하고 **E**로 단말기와 승강 장치를 사용한다. **M**은 음소거다.

## 출입 방식

- 주 통로와 계단 격벽은 접근하면 열린다. 주요 방에 들어갈 때는 복도에서 방 입구에 다가가 **E**를 누른다. 문 옆 단말기에 출입 상태가 표시된다. 정상 상태에서는 실내에서 접근하면 자동으로 열린다.
- 알프하와 델트라의 중앙 방향 외측 격벽은 양방향 폐쇄 상태다. 중앙 채굴장으로 가려면 연결 복도로 베르타에 가서 착용대, 운반 장치, 시추장 순으로 이동한다.
- 침수 경보에 사용할 잠금 판정과 단말기 표시를 마련했다. 실제 침수 이벤트와 탈출 포드 운행은 이번 공간 빌드에 포함하지 않았다. 게르마는 기존의 떨어진 위치와 미사용 상태를 유지했다.

## 같은 시점의 1인칭 화면

브라우저 주소의 파일명 뒤에 표의 코드를 붙인 뒤 새로고침하면 해당 위치를 확인할 수 있다. 각 사진을 누르면 원본 크기로 열린다.

| 위치 | 이전 | 변경 후 |
|---|---|---|
| 격벽 레일과 분할 발판 `#sill` | [![이전](review/access/before/sill.jpg)](review/access/before/sill.jpg) | [![변경](review/access/after/sill.jpg)](review/access/after/sill.jpg) |
| 베르타 출입 단말기 `#reader` | [![이전](review/access/before/reader.jpg)](review/access/before/reader.jpg) | [![변경](review/access/after/reader.jpg)](review/access/after/reader.jpg) |
| 알프하 외측 격벽 `#isolate` | [![이전](review/access/before/isolate.jpg)](review/access/before/isolate.jpg) | [![변경](review/access/after/isolate.jpg)](review/access/after/isolate.jpg) |
| 공동 숙소 통로 `#aisle` | [![이전](review/access/before/aisle.jpg)](review/access/before/aisle.jpg) | [![변경](review/access/after/aisle.jpg)](review/access/after/aisle.jpg) |
| 배차실 워크스테이션 `#office` | [![이전](review/access/before/office.jpg)](review/access/before/office.jpg) | [![변경](review/access/after/office.jpg)](review/access/after/office.jpg) |
| 대량 조리 설비 `#galley` | [![이전](review/access/before/galley.jpg)](review/access/before/galley.jpg) | [![변경](review/access/after/galley.jpg)](review/access/after/galley.jpg) |
| 제빵실 오븐 `#bakery` | [![이전](review/access/before/bakery.jpg)](review/access/before/bakery.jpg) | [![변경](review/access/after/bakery.jpg)](review/access/after/bakery.jpg) |
| 델트라 탈출 포트 `#escape` | [![이전](review/access/before/escape.jpg)](review/access/before/escape.jpg) | [![변경](review/access/after/escape.jpg)](review/access/after/escape.jpg) |
| 개인실 책상 `#cabinpc` | [![이전](review/access/before/cabinpc.jpg)](review/access/before/cabinpc.jpg) | [![변경](review/access/after/cabinpc.jpg)](review/access/after/cabinpc.jpg) |
| 세면대와 수전 `#vanity` | [![이전](review/access/before/vanity.jpg)](review/access/before/vanity.jpg) | [![변경](review/access/after/vanity.jpg)](review/access/after/vanity.jpg) |
| 착용대 사선 `#oblique` | [![이전](review/access/before/oblique.jpg)](review/access/before/oblique.jpg) | [![변경](review/access/after/oblique.jpg)](review/access/after/oblique.jpg) |
| 정비대 측면 `#profile` | [![이전](review/access/before/profile.jpg)](review/access/before/profile.jpg) | [![변경](review/access/after/profile.jpg)](review/access/after/profile.jpg) |
| 헬멧 분리 상태 `#quarter` | [![이전](review/access/before/quarter.jpg)](review/access/before/quarter.jpg) | [![변경](review/access/after/quarter.jpg)](review/access/after/quarter.jpg) |
| 착용대 정면 `#don` | [![이전](review/access/before/don.jpg)](review/access/before/don.jpg) | [![변경](review/access/after/don.jpg)](review/access/after/don.jpg) |

## 확인한 범위

- 델트라의 공동 침상 384개를 유지했다. 마주 보는 침상 사이의 가구 점유 폭을 제외한 간격은 약 76cm다. 모든 공동 침실에서 침대 쌍 사이로 양쪽 끝까지 접근하는 경로를 검사했다.
- `npm test`로 108개 방의 무단 진입 차단, 비상 잠금, 단말기 사용, 퇴실과 기지 간 이동 등 15개 테스트를 실행했다.
- `python review/doors.py`로 격벽 6개 높이와 에어록 바닥을 검사했다. `python review/routes.py`로 브라우저에서 델트라, 알프하, 이지스, 베르타, 중앙 시추장과 하부 작업층을 이동했다.
- [설정 시트](https://docs.google.com/spreadsheets/d/15VpfHh5Q6Wj2ulS7N4mQ9G09HntZPwRaSwu-S1XGBs4/edit?gid=1235662928#gid=1235662928)의 구역별 조사 탭과 대조했다. 같은 기능을 가진 방은 일부 가구와 장비를 공유한다. 슈트는 실시간 렌더링용 모델이며 참고 이미지의 원단 주름과 미세 표면 묘사까지 구현되지는 않았다.
