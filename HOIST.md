# AMRITA · 심해 작업 슈트와 시추 승강기

[Habitat.html](Habitat.html)을 다운로드해 브라우저에서 연다. 주소 끝에 `#shell`이나 `#cage`를 붙이고 새로고침하면 바로 확인할 수 있다. 클릭 후 WASD로 이동하고 E로 장비와 승강기를 조작한다. M은 음소거이며 자막은 계속 표시된다.

## 작업 슈트

| 정면 `#shell` | 후면 검토용으로 돌려 놓은 슈트 `#pack` |
|---|---|
| ![정면](review/hoist/after/shell.jpg) | ![등판](review/hoist/after/pack.jpg) |

어깨 외피 아래에 팔꿈치 주름을 넣고 허벅지 보호판과 정강이 사이에 무릎 관절을 노출했다. 헬멧에는 삼중 작업등과 측면 카메라를, 어깨에는 별도 브래킷과 작업등을 달았다. 후면에는 출입 해치, 병 고정용 밴드, 주름관이 있다. 미착용 상태라 안쪽에 인물은 없다. 외피 손상은 절차적으로 표현했다.

![슈트 측면](review/hoist/after/oblique.jpg)

## 48m 시추 승강기

`#cage`에서 E를 누르면 경고 방송이 나오고 격자문이 닫힌다. 3초 후 출발해 2초 동안 가속하고 최대 초속 4.8m로 움직인다. 마지막 2초 동안 감속하고 완전히 멈춘 뒤 1초 동안 문이 열린다. 한 번 이동하는 데 총 16초가 걸린다. 상승도 같은 순서다. 모터음의 높이가 속도에 따라 변하며 4m 간격으로 레일 이음부를 지나는 소리가 난다.

![하강 방송](review/hoist/after/down-pa.jpg)

## 베르타에서 중앙 채굴장으로

`#don`에서 E로 착용한 뒤 운반대에 탑승한다. `#pod`에서는 E로 바로 출발할 수 있다. 양쪽 출입구가 차례로 닫히고 아래로 8m, 수평으로 36m 이동한다. 현지 수심은 절대 수심 대신 출발 갑판 기준의 하강 거리로 표시한다.

![채굴장 이동 방송](review/hoist/after/rail-pa.jpg)

[출발 경고](seabed/pa/warning.mp3) · [하강 안내](seabed/pa/down.mp3) · [수평 이동 안내](seabed/pa/rail.mp3) · [전체 대사](seabed/pa/lines.json)

영어 안내 16개는 FFmpeg의 Flite SLT 합성 음성으로 제작해 HTML에 내장했다. 다시 만들 때는 python seabed/pa/render.py 다음에 npm run build를 실행한다.

## 전후 비교

| 장면 | 이전 | 변경 후 |
|---|---|---|
| 착용대 `#don` | ![이전](review/hoist/before/don.jpg) | ![변경](review/hoist/after/don.jpg) |
| 시추장 `#lift` | ![이전](review/hoist/before/lift.jpg) | ![변경](review/hoist/after/lift.jpg) |
| 운반대 `#pod` | ![이전](review/hoist/before/pod.jpg) | ![변경](review/hoist/after/pod.jpg) |

게임 안에서 캡처한 화면이다. 이동은 정해진 속도 곡선으로 제어한다. 케이블의 물리 장력이나 슈트 착용자의 관절 운동은 시뮬레이션하지 않는다.

## 확인 방법

- npm test로 이동 범위, 양방향 잠금 순서와 속도 변화 등 17개 항목을 검사한다.
- python review/announcer.py로 Chromium에서 E를 입력하고 승강기와 운반대 왕복 시 자막과 음원 재생 시작을 확인한다. 16개 음원이 모두 디코딩되는지도 확인한다.
