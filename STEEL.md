# DEEPCORE AMRITA · 실내 재질과 표찰

[실행 파일](Habitat.html)을 Download raw file로 저장한다. 조작과 기지 경로는 [이동 안내](DECKS.md)를 참고한다.

## 같은 시점에서 본 변화

|장소|이전|현재|
|---|---|---|
|델트라·복도|![이전](review/detail/passage.jpg)|![현재](review/steel/passage.jpg)|
|베르타·입구|![이전](review/detail/start.jpg)|![현재](review/steel/start.jpg)|
|개인수납칸|![이전](review/detail/locker.jpg)|![현재](review/steel/locker.jpg)|
|교대숙소|![이전](review/detail/D1r1.jpg)|![현재](review/steel/D1r1.jpg)|
|펌프와부품|![이전](review/detail/repair.jpg)|![현재](review/steel/repair.jpg)|
|세면실|![이전](review/detail/vanity.jpg)|![현재](review/steel/vanity.jpg)|
|계단실|![이전](review/decks/landing.jpg)|![현재](review/steel/landing.jpg)|

## 제작과 검토

- 실내 표찰, 개인 번호판, 장비 화면에 Barlow Condensed SemiBold를 적용했다. 글꼴과 [OFL 라이선스](seabed/type/OFL.txt)는 HTML에 내장했다.
- 금속 모서리와 압연 무늬, 바닥판 체결부, 광택을 조절했다. 실내에만 화면 깊이를 사용하는 접촉 음영을 적용했다. 화면 밖의 물체는 음영 계산에서 빠지며 고해상도에서는 그래픽 부하가 늘 수 있다.
- 복도 배수로와 배선, 문틀 패킹, 펌프 연결부와 호스, 세면대 곡면을 추가했다. 기존 가구의 반복 배치와 일부 각진 형태는 남아 있다.
- 이동·충돌 11개 검사와 L1 문틀 검사를 통과했다. Chromium에서 델트라 숙소와 화장실, 알파, 베르타, 에어록, 시추장과 리프트 아래 작업층까지 이동했다. 브라우저 정책상 로컬 파일 주소는 차단되어 오프라인 페이지에 HTML 내용을 직접 로드해 글꼴을 확인했다.
- 재현은 npm run build, npm test, python review/routes.py 순서로 진행한다. 화면은 CAPTURES=review/steel python review/detail.py 960 passage start locker D1r1 repair vanity landing 명령으로 저장한다.
