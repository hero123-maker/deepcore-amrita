# 레비아탄 실내 확장과 조명

[Habitat.html](Habitat.html)을 다운로드해 브라우저로 연다. 주소 끝에 `#passage`를 붙이고 새로고침하면 델트라 L2 복도에서 시작한다. WASD로 이동하고 주요 방 단말기 앞에서 E를 누른다.

## 통로와 격벽

카메라 눈높이 1.68m와 수직 시야각 74°를 유지했다. 알프하, 베르타, 델트라의 지상·지하 보조층 18개에서 양쪽 방과 설비를 1m씩 바깥으로 옮겼다. 복도 벽 사이 거리가 4m에서 6m로 늘었고, 침대·작업대·세면대는 원래 크기를 유지한다.

| 위치 | 변경 전 | 변경 후 |
|---|---|---|
| 보조층 주 복도 구획문 | 약 2.99 × 2.83m | 약 3.34 × 3.05m |
| 기본층 일반 격벽 | 약 2.30 × 2.34m | 약 2.81 × 2.86m |
| 기본층 광폭 격벽 | 약 2.30 × 2.34m | 약 3.04 × 2.86m |

폭은 문틀 안쪽, 높이는 바닥에서 위쪽 씰까지 잰 모델 치수다. 모서리 보강재와 문턱, 플레이어 충돌 반경 때문에 실제 통과 범위는 더 작다. 베르타 하강 운반대의 입구는 발판 폭에 맞춰 유지했다. 양쪽 문짝과 잠금쇠, 바닥 홈은 같은 비율로 맞췄다. 실린더와 고정구는 외관 부품이다.

## 같은 시점에서 비교

방이 이동한 곳은 방 안에서 같은 상대 위치에 카메라를 놓았다. 이미지를 누르면 원본 크기로 볼 수 있다.

| 위치 | 변경 전 | 변경 후 |
|---|---|---|
| 주복도 `#passage` | [![주복도](review/light/before/passage.jpg)](review/light/before/passage.jpg) | [![주복도](review/light/after/passage.jpg)](review/light/after/passage.jpg) |
| 폐쇄격벽 `#isolate` | [![폐쇄격벽](review/light/before/isolate.jpg)](review/light/before/isolate.jpg) | [![폐쇄격벽](review/light/after/isolate.jpg)](review/light/after/isolate.jpg) |
| 문턱 `#crack` | [![문턱](review/light/before/crack.jpg)](review/light/before/crack.jpg) | [![문턱](review/light/after/crack.jpg)](review/light/after/crack.jpg) |
| 주거동 `#wing` | [![주거동](review/light/before/wing.jpg)](review/light/before/wing.jpg) | [![주거동](review/light/after/wing.jpg)](review/light/after/wing.jpg) |
| 잠금부 `#joint` | [![잠금부](review/light/before/joint.jpg)](review/light/before/joint.jpg) | [![잠금부](review/light/after/joint.jpg)](review/light/after/joint.jpg) |
| 개인실 `#suite` | [![개인실](review/light/before/suite.jpg)](review/light/before/suite.jpg) | [![개인실](review/light/after/suite.jpg)](review/light/after/suite.jpg) |
| 작업대 `#office` | [![작업대](review/light/before/office.jpg)](review/light/before/office.jpg) | [![작업대](review/light/after/office.jpg)](review/light/after/office.jpg) |
| 침상통로 `#aisle` | [![침상통로](review/light/before/aisle.jpg)](review/light/before/aisle.jpg) | [![침상통로](review/light/after/aisle.jpg)](review/light/after/aisle.jpg) |
| 조리실 `#galley` | [![조리실](review/light/before/galley.jpg)](review/light/before/galley.jpg) | [![조리실](review/light/after/galley.jpg)](review/light/after/galley.jpg) |
| 세면대 `#vanity` | [![세면대](review/light/before/vanity.jpg)](review/light/before/vanity.jpg) | [![세면대](review/light/after/vanity.jpg)](review/light/after/vanity.jpg) |
| 슈트 `#don` | [![슈트](review/light/before/don.jpg)](review/light/before/don.jpg) | [![슈트](review/light/after/don.jpg)](review/light/after/don.jpg) |

## 조명과 검증 범위

가까운 등기구 최대 12개의 위치와 길이, 색을 반영해 실내 조명과 금속 반사를 계산한다. 침구에는 섬유 결을 적용했다. 바닥 그림자는 주변 상자형 구조물의 바닥 투영과 화면 깊이를 조합한 근사치다. 벽을 통한 빛샘이나 얇은 부품의 그림자가 빠지는 현상이 남을 수 있다. 외부 채굴장 구조와 침수 시스템은 변경하지 않았다.

- `npm test`로 108개 방, 개인실 48곳, 계단, 단말기, 통로 양쪽 경계를 포함한 16개 검사를 실행한다.
- `python review/doors.py`로 양쪽 잠금쇠의 이동 순서와 기본층 문틀의 일곱 높이를 확인한다.
- `python review/routes.py`로 브라우저에서 이동 키와 E 입력을 재생한다. 중간 프레임은 렌더링을 생략하므로 프레임 속도 측정용으로 사용할 수 없다.
