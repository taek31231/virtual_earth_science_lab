// 지구과학실 첫 화면: 모둠 책상을 누르면 아래 카드에 활동 설명이 나오고, 「들어가기」로 이동한다.
// (태블릿은 마우스 올리기가 없으니, 누르기 → 설명 확인 → 들어가기 두 단계로 한다)
import { classroomSVG } from './classroom.js';
import { GROUPS } from './activities.js';

const $ = id => document.getElementById(id);
$('room').innerHTML = classroomSVG();

const STATUS = { ready: '바로 시작할 수 있어요', soon: '만드는 중이에요', empty: '' };
let picked = null;

function show(g, pin) {
  const G = GROUPS.find(x => x.g === g);
  if (!G) return;
  if (pin) picked = g;
  document.querySelectorAll('.grp').forEach(el => el.classList.toggle('on', +el.dataset.g === picked));
  $('cardNum').textContent = G.g;
  $('cardNum').className = 'num ' + G.status;
  $('cardTitle').textContent = G.status === 'empty' ? `${G.g}모둠 · 빈 자리` : `${G.g}모둠 · ${G.title}`;
  $('cardSub').textContent = G.sub;
  $('cardAbout').textContent = G.about;
  $('cardAbout').hidden = !G.about;
  $('cardStatus').textContent = STATUS[G.status];
  $('cardStatus').className = 'status ' + G.status;
  const go = $('cardGo');
  go.hidden = G.status !== 'ready';
  go.href = G.href || '#';
  $('card').classList.add('show');
}
function reset() {
  if (picked) return show(picked);
  $('card').classList.remove('show');
}

for (const el of document.querySelectorAll('.grp')) {
  const g = +el.dataset.g;
  el.addEventListener('mouseenter', () => show(g));
  el.addEventListener('mouseleave', reset);
  el.addEventListener('focus', () => show(g));
  el.addEventListener('click', () => {
    const G = GROUPS.find(x => x.g === g);
    // 이미 고른 책상을 한 번 더 누르면 들어간다
    if (picked === g && G.status === 'ready') { location.href = G.href; return; }
    show(g, true);
  });
  el.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    const G = GROUPS.find(x => x.g === g);
    if (G.status === 'ready') location.href = G.href; else show(g, true);
  });
}
// 빈 바닥을 누르면 선택 해제
$('room').addEventListener('click', e => {
  if (e.target.closest('.grp')) return;
  picked = null;
  document.querySelectorAll('.grp.on').forEach(el => el.classList.remove('on'));
  $('card').classList.remove('show');
});

// 사이트 소개 창 (소개 · 교육적 의도 · 주요 기능)
const info = $('info');
const openInfo = () => { info.hidden = false; $('infoX').focus(); };
const closeInfo = () => { info.hidden = true; $('infoBtn').focus(); };
$('infoBtn').addEventListener('click', openInfo);
$('infoX').addEventListener('click', closeInfo);
info.addEventListener('click', e => { if (e.target === info) closeInfo(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !info.hidden) closeInfo(); });
info.querySelectorAll('.itabs button').forEach(b => b.addEventListener('click', () => {
  info.querySelectorAll('.itabs button').forEach(x => x.classList.toggle('on', x === b));
  info.querySelectorAll('.ibody').forEach(p => { p.hidden = p.dataset.p !== b.dataset.t; });
  info.querySelector('.infoBox').scrollTop = 0;
}));
