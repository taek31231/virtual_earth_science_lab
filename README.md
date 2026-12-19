# 용산고 지구과학실 · 가상 실험실 튜토리얼

비싸거나 위험한 지구과학 실험 도구를 실제로 만지기 전 차시에, 가상 지구과학실에서 조작법을 먼저 익히는 사이트입니다. 고등학생 대상입니다.

첫 화면은 위에서 내려다본 지구과학실입니다(왼쪽 나무틀 창문과 창가 실험대, 정면 흰 유리 수납장과 천체사진). 6인 모둠 책상 6개 중 하나를 누르면 그 활동으로 들어갑니다.

| 모둠 | 활동 | 상태 |
|---|---|---|
| 1 | 실험실 안전교육 | [바로가기](https://taek31231.github.io/virtual_lab_safety/) (`virtual_lab_safety`) |
| 2 | 편광현미경 | [바로가기](https://taek31231.github.io/virtual_polarization_microscope/) (`virtual_polarization_microscope`) |
| 3 | 방전관과 분광기 | [바로가기](https://taek31231.github.io/virtual_spectrum_tube/) (`virtual_spectrum_tube`) |
| 4 | 천체망원경 조립·정렬 + 태양 관측 | [바로가기](https://taek31231.github.io/virtual_telescope/) (`virtual_telescope`) |
| 5, 6 | 빈 자리 | |

## 실행

ES 모듈을 쓰므로 간단한 웹 서버로 엽니다.

```bash
python3 -m http.server 8000
```

## 파일

| 파일 | 내용 |
|---|---|
| `js/activities.js` | **모둠별 활동** (제목·설명·주소·상태). 활동을 연결할 때는 이 파일만 |
| `js/classroom.js` | 교실 그림 (원근법 SVG), 책상 자리 `SEATS`, 도구 그림 |
| `js/main.js` | 책상 고르기·들어가기 |
