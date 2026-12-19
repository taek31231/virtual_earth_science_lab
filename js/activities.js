// 모둠 책상마다 들어갈 활동. 선생님이 활동을 바꾸거나 새로 연결할 때는 이 파일만 고치면 된다.
//  g       모둠 번호 (1~6, 책상 자리는 classroom.js 의 SEATS)
//  tool    책상 위에 그릴 도구 그림: safety | microscope | spectrum | telescope | empty
//  status  ready(들어갈 수 있음) | soon(만드는 중) | empty(빈 자리)
//  href    활동 주소 (다른 저장소의 GitHub Pages 주소도 됨)
export const GROUPS = [
  { g: 1, tool: 'safety', status: 'ready', title: '실험실 안전교육', href: 'https://taek31231.github.io/virtual_lab_safety/',
    sub: '안전 설비 찾기 · 보호장비 고르기 · 상황 카드 · 사고 대처 훈련 · 안전 서약',
    about: '모든 활동의 첫 단계예요. 지구과학실에서 위험한 것을 찾고, 사고가 나면 어떻게 하는지 익혀요.' },
  { g: 2, tool: 'microscope', status: 'ready', title: '편광현미경', href: 'https://taek31231.github.io/virtual_polarization_microscope/',
    sub: '조작 순서 · 개방니콜/직교니콜 · 암석 14종 관찰',
    about: '박편을 올리고 초점을 맞춘 뒤, 다색성·간섭색·소광으로 광물과 암석을 알아봐요.' },
  { g: 3, tool: 'spectrum', status: 'ready', title: '방전관과 분광기', href: 'https://taek31231.github.io/virtual_spectrum_tube/',
    sub: '고전압 전원장치 다루기 · CD 분광기 관찰 · 디벗 촬영 · 미지 기체 맞히기',
    about: '방전관을 안전하게 바꿔 끼우며 수소·헬륨·네온·수은의 선 스펙트럼을 관찰하고, 찍은 사진은 「원소의 기원」에서 분석해요.' },
  { g: 4, tool: 'telescope', status: 'ready', title: '천체망원경', href: 'https://taek31231.github.io/virtual_telescope/',
    sub: '적도의 조립과 균형 · 남산타워로 초점·파인더 정렬 · 태양필터로 흑점 관측 · 정리',
    about: '적도의식 굴절망원경을 순서대로 조립하고 균형을 맞춰요. 창밖 남산타워로 파인더를 정렬하고, 태양필터를 끼워 흑점을 찾아요.' },
  { g: 5, tool: 'empty', status: 'empty', title: '빈 자리', href: '', sub: '새 활동이 들어올 자리예요.', about: '' },
  { g: 6, tool: 'empty', status: 'empty', title: '빈 자리', href: '', sub: '새 활동이 들어올 자리예요.', about: '' },
];
