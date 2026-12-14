# AMRITA · 베르타 정비실 한쪽 벽 비교

기존 게임 버전 `7676943`의 정비실을 별도 장면으로 불러왔다. 뒤쪽 벽 한 면에 배관과 덕트를 설치했다. 같은 행의 두 화면은 조명과 카메라, 1280×720 해상도, 수직 시야각 52°, 눈높이 1.68m를 공유한다. 설치물 그룹의 표시 여부만 전환했다. 이미지를 클릭하면 크게 볼 수 있다.

| 위치 | 배치 전 | 배치 후 |
|---|---|---|
| 정비실 | [![정비실 전](wide-before.png)](wide-before.png) | [![정비실 후](wide-after.png)](wide-after.png) |
| 밸브와 직관 | [![배관 전](valve-before.png)](valve-before.png) | [![배관 후](valve-after.png)](valve-after.png) |
| 덕트와 후드 | [![덕트 전](duct-before.png)](duct-before.png) | [![덕트 후](duct-after.png)](duct-after.png) |

## 실행

이 폴더에서 `python -m http.server 8037 --bind 127.0.0.1`을 실행하면 아래 두 페이지를 이용할 수 있다. 외부 다운로드는 필요 없다.

- [키트 단독 뷰어](http://127.0.0.1:8037/AssetPreview.html)에서 드래그와 확대를 지원한다. [로드 확인 화면](preview.png)
- [정비실 비교](http://127.0.0.1:8037/Wall.html)에서 시점을 선택하고 전후 버튼을 누른다. 실제 게임 렌더러로 각 시점을 처음 표시할 때 계산한 화면을 재사용한다. 이 페이지는 이동과 충돌을 시험하는 플레이 모드가 아니다.

개발용으로는 저장소 루트에서 `node quality-lab/build.mjs`로 실험실 번들만 다시 만들 수 있다. 캡처 자동화는 저장소 루트에서 같은 포트로 HTTP 서버를 시작한 뒤 `python quality-lab/capture.py`로 실행한다. Chromium과 Python Playwright가 필요하다.

## 사용한 파일

- [Cyber Wall Pipe Duct Kit](https://3d.freegameui.net/models/cyber-wall-pipe-duct-kit) · [동봉 라이선스](assets/CC0-LICENSE.txt) · CC0 1.0
- ZIP 안의 GLB 한 파일만 사용했다. SHA-256은 `488ddceb79ef12ea62b02410fd759e51a55261098bceb9f83dad4edfe97e53b6`이다. 원본의 75개 메시와 8개 재질을 읽고 부품별로 묶어 재배치했다. 일부 직관 길이를 조정했고 벽면 마감과 덕트 그릴은 실험실에서 추가했다.
- [프로젝트 스킬](../.agents/skills/find-game-3d-assets/SKILL.md)은 프로젝트 안에만 설치했다. 이 라이브러리에는 생성 AI로 만든 에셋이 포함되어 있다. 배포 시 각 플랫폼의 최신 신고 규정을 확인한다.
