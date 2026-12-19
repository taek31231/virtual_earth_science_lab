// 지구과학실 장면: 위에서 내려다본 교실(천장을 걷어 낸 모습)과 6개 모둠 책상.
// 모둠 정보(제목·도구·주소)는 activities.js 에 있다.
import { GROUPS } from './activities.js';
const HZ = -456, FY = 1216, CH = 330, W = 640, K = 0.8;
const TS = 0.62; // 도구·팻말 크기 보정
const sc = Z => 1 / (1 + K * Z);
const P = (X, Y, Z) => { const k = sc(Z); return [640 + X * W * k, HZ + (FY - Y * CH) * k]; };
const f = v => v.toFixed(1);
const pts = a => a.map(p => f(p[0]) + ',' + f(p[1])).join(' ');
const poly = (a, attr) => `<polygon points="${pts(a)}" ${attr}/>`;
// 벽면 위 사각형: 왼벽(X 고정) / 앞벽(Z 고정)
const onX = (X, Z0, Z1, Y0, Y1, attr) => poly([P(X, Y0, Z0), P(X, Y0, Z1), P(X, Y1, Z1), P(X, Y1, Z0)], attr);
const onZ = (Z, X0, X1, Y0, Y1, attr) => poly([P(X0, Y0, Z), P(X1, Y0, Z), P(X1, Y1, Z), P(X0, Y1, Z)], attr);
const onY = (Y, X0, X1, Z0, Z1, attr) => poly([P(X0, Y, Z0), P(X1, Y, Z0), P(X1, Y, Z1), P(X0, Y, Z1)], attr);
// 상자 (보이는 면만): 앞면(Z0), 위, 안쪽 옆면
function box(X0, X1, Y0, Y1, Z0, Z1, c) {
  let s = '';
  // 옆면: 보는 사람(X=0) 쪽 면
  if (X1 < 0) s += poly([P(X1, Y0, Z0), P(X1, Y0, Z1), P(X1, Y1, Z1), P(X1, Y1, Z0)], `fill="${c.side}"`);
  else if (X0 > 0) s += poly([P(X0, Y0, Z0), P(X0, Y0, Z1), P(X0, Y1, Z1), P(X0, Y1, Z0)], `fill="${c.side}"`);
  if (Y1 < FY / CH) s += onY(Y1, X0, X1, Z0, Z1, `fill="${c.top}"`);
  s += onZ(Z0, X0, X1, Y0, Y1, `fill="${c.front}"`);
  return s;
}

// 모둠 책상 자리 (X: 왼쪽 -1 ~ 오른쪽 1, Z: 뒤 0 ~ 앞 수납장 1)
const SEATS = { 1: [-0.46, 0.3], 2: [0.46, 0.3], 3: [-0.46, 0.53], 4: [0.46, 0.53], 5: [-0.46, 0.76], 6: [0.46, 0.76] };

/* ---------- 도구 그림 (책상 위 가운데 기준, 크기 1 = 가장 가까운 거리) ---------- */
const TOOLS = {
  safety: `
    <g transform="translate(-95 -8)">
      <rect x="-34" y="-46" width="68" height="46" rx="6" fill="#fff" stroke="#c9ced6" stroke-width="3"/>
      <rect x="-7" y="-39" width="14" height="32" fill="#d23c3c"/><rect x="-16" y="-30" width="32" height="14" fill="#d23c3c"/>
    </g>
    <g transform="translate(10 -12)">
      <path d="M-46 -14 Q0 -30 46 -14" stroke="#2f3640" stroke-width="5" fill="none"/>
      <rect x="-48" y="-22" width="44" height="26" rx="12" fill="#bfe6f0" stroke="#2f3640" stroke-width="4"/>
      <rect x="4" y="-22" width="44" height="26" rx="12" fill="#bfe6f0" stroke="#2f3640" stroke-width="4"/>
    </g>
    <g transform="translate(95 -6)">
      <path d="M-30 0 L-22 -70 L22 -70 L30 0 Z" fill="#fff" stroke="#c9ced6" stroke-width="3"/>
      <path d="M-10 -70 L0 -50 L10 -70" fill="none" stroke="#9aa3ae" stroke-width="3"/>
      <text x="0" y="-22" text-anchor="middle" font-size="16" font-weight="700" fill="#283b8f">실험복</text>
    </g>`,
  safetyFloor: `
    <g><rect x="-22" y="-120" width="44" height="120" rx="14" fill="#d23c3c" stroke="#8f1f1a" stroke-width="3"/>
      <rect x="-12" y="-138" width="24" height="20" fill="#2f3640"/><path d="M12 -132 Q40 -128 34 -96" stroke="#2f3640" stroke-width="6" fill="none"/>
      <rect x="-16" y="-84" width="32" height="34" fill="#fff" opacity=".9"/><text x="0" y="-61" text-anchor="middle" font-size="13" font-weight="700" fill="#d23c3c">소화기</text></g>`,
  microscope: `
    <g transform="scale(.78)">
      <rect x="-70" y="-26" width="140" height="26" rx="8" fill="#e6dfcf" stroke="#8a826f" stroke-width="3"/>
      <path d="M30 -26 L30 -170 Q30 -190 10 -195 L-20 -200 L-20 -175 L5 -170 L5 -26 Z" fill="#efe9dc" stroke="#8a826f" stroke-width="3"/>
      <rect x="-60" y="-92" width="96" height="14" rx="4" fill="#2f3640"/>
      <rect x="-40" y="-60" width="40" height="34" fill="#4a525e"/>
      <rect x="-42" y="-160" width="30" height="62" rx="4" fill="#cfd4da" stroke="#5b636e" stroke-width="3"/>
      <path d="M-34 -196 L-60 -250 L-38 -258 L-14 -204 Z" fill="#3a414b"/>
      <circle cx="34" cy="-70" r="14" fill="#5b636e"/>
    </g>`,
  spectrum: `
    <g transform="translate(-60 0)">
      <rect x="-60" y="-70" width="120" height="70" rx="6" fill="#30363f" stroke="#151a20" stroke-width="3"/>
      <circle cx="-28" cy="-38" r="14" fill="#cfd4da"/><circle cx="18" cy="-24" r="7" fill="#d23c3c"/><circle cx="40" cy="-24" r="7" fill="#1a1a1a" stroke="#888"/>
      <text x="0" y="-52" text-anchor="middle" font-size="12" font-weight="700" fill="#ffd34d">⚡ 고전압</text>
      <rect x="64" y="-190" width="14" height="190" fill="#4a525e"/>
      <ellipse cx="71" cy="-108" rx="22" ry="60" fill="#ff5fc8" opacity=".18"/>
      <rect x="64" y="-160" width="14" height="104" rx="7" fill="#ffb3ea" stroke="#ff5fc8" stroke-width="3"/>
    </g>
    <g transform="translate(95 -10) rotate(-12)">
      <rect x="-50" y="-14" width="100" height="24" rx="10" fill="#283b8f"/>
      <rect x="-56" y="-16" width="12" height="28" rx="3" fill="#1b2766"/>
      <g transform="translate(-20 -50)"><rect x="0" y="0" width="70" height="10" fill="url(#hubRainbow)"/></g>
    </g>`,
  telescopeTable: `
    <g transform="translate(-40 -4)"><rect x="-46" y="-34" width="92" height="34" rx="5" fill="#3a414b"/><rect x="-40" y="-28" width="80" height="20" rx="3" fill="#ccd3da"/>
      <circle cx="-22" cy="-18" r="7" fill="#2f3640"/><circle cx="0" cy="-18" r="7" fill="#2f3640"/><circle cx="22" cy="-18" r="7" fill="#2f3640"/></g>
    <g transform="translate(70 -4)"><circle r="36" cy="-30" fill="#152040" stroke="#c9ced6" stroke-width="4"/><circle cx="-10" cy="-40" r="3" fill="#fff"/><circle cx="12" cy="-24" r="2.5" fill="#fff"/><circle cx="4" cy="-48" r="2" fill="#fff"/><circle cx="-16" cy="-16" r="2" fill="#fff"/></g>`,
  telescope: `
    <g>
      <path d="M0 -150 L-60 0 M0 -150 L60 0 M0 -150 L0 4" stroke="#3a414b" stroke-width="7" stroke-linecap="round"/>
      <rect x="-14" y="-168" width="28" height="22" rx="4" fill="#2f3640"/>
      <g transform="translate(0 -176) rotate(-28)">
        <rect x="-110" y="-20" width="210" height="40" rx="8" fill="#c8202a" stroke="#7a1218" stroke-width="3"/>
        <rect x="88" y="-26" width="34" height="52" rx="6" fill="#e9eaec" stroke="#7a1218" stroke-width="3"/>
        <rect x="-136" y="-10" width="28" height="20" fill="#2f3640"/>
        <rect x="-40" y="-40" width="70" height="14" rx="6" fill="#2f3640"/>
      </g>
      <path d="M0 -60 L-40 -54 L40 -54 Z" fill="#3a414b"/>
    </g>`,
  empty: `
    <g><path d="M-120 0 Q-110 -40 -60 -46 L60 -46 Q110 -40 120 0 Z" fill="#e3e6ea" stroke="#b9c0c9" stroke-width="3"/>
      <text x="0" y="-16" text-anchor="middle" font-size="22" font-weight="700" fill="#8a929d">준비 중</text></g>`,
};

// 의자: 책상 옆(X 방향)에 앉아 책상을 바라본다. side=-1 이면 책상 왼쪽에 앉음 → 등받이는 왼쪽
function chair(x, z, side) {
  const c = { front: '#2b3a67', top: '#3b4c80', side: '#22305a' };
  const bx = side < 0 ? x - 0.035 : x + 0.027;
  return box(x - 0.035, x + 0.035, 0.14, 0.16, z - 0.022, z + 0.022, c)
    + box(bx, bx + 0.008, 0.16, 0.3, z - 0.022, z + 0.022, { front: '#1f2a4d', top: '#3b4c80', side: '#33447a' });
}

function group(G) {
  // 3인용 책상 두 개를 마주 붙인 6인 모둠. 긴 쪽이 앞뒤(Z) 방향, 학생은 좌우에서 마주 봄
  const g = G.g, [X, Z] = SEATS[g], hw = 0.12, hd = 0.085, top = 0.25;
  const k = sc(Z);
  let s = `<g class="grp" data-g="${g}" tabindex="0" role="button" aria-label="${g}모둠 ${G.title}">`;
  s += onY(0.001, X - hw - 0.12, X + hw + 0.12, Z - hd - 0.035, Z + hd + 0.035, 'class="hl" fill="#ffd34d"');
  const zs = [hd * 0.66, 0, -hd * 0.66].map(d => Z + d); // 먼 의자부터
  const inner = X < 0 ? 1 : -1;            // 가운데 통로 쪽
  const cxOuter = X - inner * (hw + 0.045), cxInner = X + inner * (hw + 0.045);
  for (const z of zs) s += chair(cxOuter, z, -inner);   // 바깥쪽 의자는 책상 뒤에 가려진다
  s += box(X - hw, X + hw, 0, top, Z - hd, Z + hd, { front: '#d6dade', top: '#fafbfc', side: '#c3c8ce' });
  s += poly([P(X - 0.002, top, Z - hd), P(X + 0.002, top, Z - hd), P(X + 0.002, top, Z + hd), P(X - 0.002, top, Z + hd)], 'fill="#cdd2d8"');
  s += onZ(Z - hd, X - hw, X + hw, top - 0.02, top, 'fill="#eef0f2"');
  const [tx, ty] = P(X, top, Z);
  s += `<g transform="translate(${f(tx)} ${f(ty)}) scale(${(k * 0.85 * TS).toFixed(3)})">${TOOLS[G.tool === 'telescope' ? 'telescopeTable' : G.tool]}</g>`;
  for (const z of zs) s += chair(cxInner, z, inner);
  if (G.tool === 'telescope') { const [fx, fy] = P(X + hw + 0.26, 0, Z + 0.03); s += `<g transform="translate(${f(fx)} ${f(fy)}) scale(${(k * 1.1 * TS).toFixed(3)})">${TOOLS.telescope}</g>`; }
  if (G.tool === 'safety') { const [fx, fy] = P(X, 0, Z - hd - 0.06); s += `<g transform="translate(${f(fx)} ${f(fy)}) scale(${(k * 1.0 * TS).toFixed(3)})">${TOOLS.safetyFloor}</g>`; }
  // 팻말
  const [lx, ly] = P(X, 0.32, Z - hd + 0.01);
  const ready = G.status === 'ready', empty = G.tool === 'empty';
  const wpx = 64 + G.title.length * 23;
  s += `<g class="sign" transform="translate(${f(lx)} ${f(ly)}) scale(${(k * 1.25 * TS).toFixed(3)})">
    <rect x="${-wpx / 2}" y="-21" width="${wpx}" height="42" rx="21" fill="${ready ? '#283b8f' : empty ? '#aab1ba' : '#fff'}" stroke="${ready ? '#1b2766' : '#9aa3ae'}" stroke-width="2.5"/>
    <circle cx="${-wpx / 2 + 21}" cy="0" r="15" fill="${ready ? '#ffd34d' : empty ? '#fff' : '#8a5a12'}"/>
    <text x="${-wpx / 2 + 21}" y="6.5" text-anchor="middle" font-size="18" font-weight="800" fill="${ready ? '#1b2766' : empty ? '#8a929d' : '#fff'}">${g}</text>
    <text x="${-wpx / 2 + 44}" y="7" font-size="20" font-weight="700" fill="${ready ? '#fff' : empty ? '#fff' : '#1f2933'}">${G.title}</text>
  </g>`;
  return s + '</g>';
}

function room() {
  let s = '';
  // 천장·벽·바닥
  s += onX(-1, 0, 1, 0, 1, 'fill="#ecebe6"');
  s += onX(1, 0, 1, 0, 1, 'fill="#efeff0"');
  s += onZ(1, -1, 1, 0, 1, 'fill="#f3f2ee"');
  s += onY(0, -1, 1, 0, 1, 'fill="#c9cbce"');
  // 바닥 타일 줄
  for (let x = -1; x <= 1.001; x += 0.2) s += `<line x1="${f(P(x, 0, 0)[0])}" y1="${f(P(x, 0, 0)[1])}" x2="${f(P(x, 0, 1)[0])}" y2="${f(P(x, 0, 1)[1])}" stroke="#bfc2c6" stroke-width="1"/>`;
  for (let z = 0; z <= 1.001; z += 0.1) s += `<line x1="${f(P(-1, 0, z)[0])}" y1="${f(P(-1, 0, z)[1])}" x2="${f(P(1, 0, z)[0])}" y2="${f(P(1, 0, z)[1])}" stroke="#bfc2c6" stroke-width="1"/>`;
  // 잘라 낸 벽 윗면 (인형의 집처럼 위에서 내려다봄)
  s += onY(1, -1.04, -1, 0.0, 1.04, 'fill="#9aa0a7"') + onY(1, 1, 1.04, 0.0, 1.04, 'fill="#9aa0a7"') + onY(1, -1.04, 1.04, 1, 1.04, 'fill="#9aa0a7"');
  // 걸레받이
  s += onX(-1, 0, 1, 0, 0.03, 'fill="#9aa0a7"') + onX(1, 0, 1, 0, 0.03, 'fill="#9aa0a7"') + onZ(1, -1, 1, 0, 0.03, 'fill="#9aa0a7"');

  // ===== 앞벽: 흰 유리 수납장과 천체사진 게시 =====
  s += onZ(0.999, -1, 1, 0, 0.3, 'fill="#f6f7f8" stroke="#d9dce1" stroke-width="2"');
  s += onZ(0.999, -1, 1, 0.34, 0.86, 'fill="#eef1f3" stroke="#d9dce1" stroke-width="2"');
  for (let x = -1; x < 0.999; x += 0.125) {
    s += onZ(0.998, x + 0.008, x + 0.117, 0.36, 0.84, 'fill="#e2ebee" stroke="#c9d1d6" stroke-width="1.5"');
    s += onZ(0.998, x + 0.008, x + 0.117, 0.02, 0.28, 'fill="#f9fafb" stroke="#d9dce1" stroke-width="1.5"');
    s += onZ(0.997, x + 0.055, x + 0.07, 0.13, 0.17, 'fill="#aab1ba"');
  }
  // 유리 너머 선반
  for (const y of [0.52, 0.68]) s += onZ(0.9975, -1, 1, y, y + 0.012, 'fill="#cfd8dc"');
  // 천체사진 게시판 (유리장 가운데)
  s += onZ(0.996, -0.42, 0.42, 0.5, 0.8, 'fill="#fff" stroke="#c9ced6" stroke-width="2"');
  const photos = ['#0d1530', '#1c2440', '#3a1d1d', '#101010', '#1d2b4a', '#7a2a12', '#0b0f1a', '#2a3550', '#161a26', '#8a3a1a', '#0f1a30', '#24304a', '#121a2c', '#5a2614'];
  let pi = 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
    const x0 = -0.4 + c * 0.115, y0 = 0.52 + r * 0.092;
    s += onZ(0.995, x0, x0 + 0.1, y0, y0 + 0.075, `fill="${photos[pi++ % photos.length]}"`);
  }
  // 제목 현판
  s += onZ(0.995, -0.3, 0.3, 0.88, 0.98, 'fill="#283b8f"');
  const [sx, sy] = P(0, 0.93, 1), k1 = sc(1);
  s += `<text x="${f(sx)}" y="${f(sy + 7)}" text-anchor="middle" font-size="${f(30 * k1 * 1.0)}" font-weight="800" fill="#fff">용산고 지구과학실</text>`;
  // 앞문 (오른쪽 앞)
  s += onX(0.999, 0.8, 0.94, 0, 0.72, 'fill="#c9a77d" stroke="#8e6a43" stroke-width="2"');
  s += onX(0.998, 0.82, 0.92, 0.42, 0.64, 'fill="#cfe4ea"');
  // 뒷문
  s += onX(0.999, 0.06, 0.2, 0, 0.72, 'fill="#c9a77d" stroke="#8e6a43" stroke-width="2"');
  s += onX(0.998, 0.08, 0.18, 0.42, 0.64, 'fill="#cfe4ea"');

  // ===== 왼벽: 나무틀 창문, 표본 액자 =====
  for (const [z0, z1] of [[0.02, 0.26], [0.32, 0.56], [0.62, 0.86]]) {
    s += onX(-0.999, z0, z1, 0.36, 0.92, 'fill="#a5672f"');
    const zm = (z0 + z1) / 2;
    for (const [a, b] of [[z0 + 0.012, zm - 0.006], [zm + 0.006, z1 - 0.012]]) {
      s += onX(-0.998, a, b, 0.39, 0.62, 'fill="#7fc0b8"');
      s += onX(-0.998, a, b, 0.66, 0.89, 'fill="#9fd3cb"');
    }
    s += onX(-0.997, z0, z1, 0.625, 0.655, 'fill="#a5672f"');
  }
  // 창가 실험대
  s += box(-1, -0.86, 0, 0.3, 0.02, 0.96, { front: '#e9ecef', top: '#fbfcfd', side: '#dfe3e7' });
  for (const [z0, z1] of [[0.27, 0.31], [0.57, 0.61]]) s += onX(-0.998, z0, z1, 0.36, 0.92, 'fill="#d9d6cd"');
  // 빨간 암석·화석 표본 액자 (창가 실험대 위에 세워 둠)
  for (const [z0, z1] of [[0.06, 0.15], [0.16, 0.25]]) {
    s += onX(-0.96, z0, z1, 0.3, 0.62, 'fill="#7a5a3a"');
    s += onX(-0.959, z0 + 0.004, z1 - 0.004, 0.32, 0.6, 'fill="#b3242c"');
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
      const zz = z0 + 0.012 + a * 0.019, yy = 0.35 + b * 0.065;
      s += onX(-0.958, zz, zz + 0.011, yy, yy + 0.035, `fill="${['#d8c3a5', '#bfa98a', '#e5dccb', '#a39486'][(a + b) % 4]}"`);
    }
  }
  // ===== 오른벽: 게시판 =====
  s += onX(0.999, 0.34, 0.66, 0.4, 0.78, 'fill="#c9a77d"');
  s += onX(0.998, 0.35, 0.65, 0.42, 0.76, 'fill="#e8e2d0"');
  for (const [z, y, c] of [[0.38, 0.5, '#fff'], [0.46, 0.56, '#ffe9a8'], [0.55, 0.48, '#d7ecff'], [0.42, 0.66, '#ffd9d9'], [0.56, 0.64, '#fff']])
    s += onX(0.997, z, z + 0.06, y, y + 0.08, `fill="${c}"`);
  return s;
}

export function classroomSVG() {
  let s = `<svg id="hubSvg" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="지구과학실">
  <defs>
    <linearGradient id="hubRainbow"><stop offset="0" stop-color="#7a00ff"/><stop offset=".2" stop-color="#0040ff"/><stop offset=".4" stop-color="#00c0ff"/><stop offset=".55" stop-color="#00e040"/><stop offset=".72" stop-color="#ffe000"/><stop offset=".86" stop-color="#ff7a00"/><stop offset="1" stop-color="#e00000"/></linearGradient>
    <filter id="hubGlow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#ffd34d" flood-opacity=".95"/></filter>
  </defs>`;
  s += room();
  // 먼 모둠부터 그린다
  for (const G of [...GROUPS].sort((a, b) => SEATS[b.g][1] - SEATS[a.g][1])) s += group(G);
  return s + '</svg>';
}
