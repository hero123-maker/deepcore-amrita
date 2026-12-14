# 딥코어 암리타 · 기지 내부 검토판

[Habitat.html](Habitat.html)을 내려받고 브라우저로 열면 된다. 화면을 클릭하거나 이동하면 사운드가 시작된다. **M**으로 음소거와 해제를 전환한다. 파일 주소 끝에 표의 # 코드를 붙이고 새로고침하면 해당 위치에서 시작한다.

## 같은 위치에서 본 변경 전후

| 위치 | 이전 | 이번 빌드 |
|---|---|---|
| 작업대 배선과 방수 소켓 `#leads` | ![이전](review/pulse/before/leads.jpg) | ![변경](review/pulse/after/leads.jpg) |
| 장비함 손잡이와 단자 `#cases` | ![이전](review/pulse/before/cases.jpg) | ![변경](review/pulse/after/cases.jpg) |
| 점검구와 배전반 `#wall` | ![이전](review/pulse/before/wall.jpg) | ![변경](review/pulse/after/wall.jpg) |
| 천장 배관 지지대와 관통부 `#overhead` | ![이전](review/pulse/before/overhead.jpg) | ![변경](review/pulse/after/overhead.jpg) |
| 델트라 에어록 바닥 `#seal` | ![이전](review/pulse/before/seal.jpg) | ![변경](review/pulse/after/seal.jpg) |
| 알파 에어록 바닥 `#aseal` | ![이전](review/pulse/before/aseal.jpg) | ![변경](review/pulse/after/aseal.jpg) |
| 연결 통로 `#passage` | ![이전](review/pulse/before/passage.jpg) | ![변경](review/pulse/after/passage.jpg) |
| 정비실 `#repair` | ![이전](review/pulse/before/repair.jpg) | ![변경](review/pulse/after/repair.jpg) |
| 음향 분석기 `#acoustic` | ![이전](review/pulse/before/acoustic.jpg) | ![변경](review/pulse/after/acoustic.jpg) |
| 이지스 데이터뱅크 `#vault` | ![이전](review/pulse/before/vault.jpg) | ![변경](review/pulse/after/vault.jpg) |
| 승무원 구역 `#personal` | ![이전](review/pulse/before/personal.jpg) | ![변경](review/pulse/after/personal.jpg) |
| 세면 구역 `#vanity` | ![이전](review/pulse/before/vanity.jpg) | ![변경](review/pulse/after/vanity.jpg) |
| 주방 `#D-3r1` | ![이전](review/pulse/before/D-3r1.jpg) | ![변경](review/pulse/after/D-3r1.jpg) |
| 개인실 `#suite` | ![이전](review/pulse/before/suite.jpg) | ![변경](review/pulse/after/suite.jpg) |

## 기지 작동음과 화면

| 음향 분석기 첫 프레임 | 같은 자리에서 다음 프레임 |
|---|---|
| ![파형 1](review/pulse/after/wave1.jpg) | ![파형 2](review/pulse/after/wave2.jpg) |

분석기와 관제 단말은 가까이에서 파형과 계측값이 움직인다. 값은 연출용이다. 환기음, 발걸음, 격벽 구동음, 슈트 체결음, 입수와 운반 장치, 리프트 소리는 브라우저에서 합성한다.

## 적용 범위와 검증

실내 공통 재질과 설비 모듈을 세 기지에 적용했다. 같은 규격의 장비는 여러 방에서 공유한다. 개별 제작은 배선과 단자, 보관함, 침상, 조리대, 작업대, 데이터 랙 등 가까이에서 보는 부위에 집중했다. 기존 외부 시추장과 샤프트의 모델 및 배치는 유지했다.

- `npm test`로 이동과 충돌 등 15개 항목을 검사한다.
- `python review/doors.py`로 격벽 단면 6개 높이와 에어록 바닥 900개 지점, 운반 장치 공간을 검사한다.
- `python review/routes.py`로 브라우저에서 이동 키와 E를 입력해 델트라, 알파, 이지스, 베르타, 하강 및 수평 이동, 시추장과 하부 작업층을 확인한다.
- `python review/pulse.py`로 고정 시점 화면 변화 및 오디오 출력과 음소거, 복귀를 검사한다. 실제 스피커 청취와 모든 방의 개별 동선 검사는 남아 있다.
