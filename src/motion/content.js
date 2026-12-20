export const studies = [
  ['Organic convergence','유기적 수렴과 확산','양 끝은 고정하고 중앙부만 좁힙니다. 미세한 물결이 선마다 시차를 두고 흘러갑니다.','Pin both ends of 25 horizontal white lines. Over three seconds, bend their midsections inward into a narrow flowing waist without touching. Release over three seconds. Layer subtle traveling waves with a small phase offset between neighboring lines.'],
  ['Traveling wave','진행파','물결의 높이와 간격을 유지하며 파봉을 왼쪽에서 오른쪽으로 보냅니다.','Move a sine wave from left to right across parallel lines at constant speed. Keep amplitude and wavelength uniform.'],
  ['Phase offset','위상차','아래쪽 선이 조금 늦게 따라옵니다. 같은 파형이 겹치며 좁고 넓은 간격이 교대로 나타납니다.','Delay each successive wave slightly from top to bottom, creating alternating bands of compression and expansion.'],
  ['Gather & spread','평행 수렴과 확산','직선을 휘지 않고 위아래 간격만 줄였다가 다시 넓힙니다.','Slide straight horizontal lines vertically toward the centerline, ease to a near stop, then spread them back out.'],
  ['Radial pulse','방사형 맥동','각 선이 중심을 향해 이동한 뒤 바깥으로 밀려납니다. 선의 길이와 각도는 고정합니다.','Move equal-length radial strokes inward and outward in unison. Keep each stroke aligned with its radius.'],
  ['Ripple','동심원 파동','중심에서 새로운 원이 생기고 바깥쪽으로 퍼지며 서서히 사라집니다.','Emit concentric rings at regular intervals. Expand them at constant speed and fade them near the perimeter.'],
  ['Twist','비틀림','선의 양끝을 고정하고 중심에 가까운 부분만 회전시켜 소용돌이를 만듭니다.','Twist the middle of the line field clockwise, taper the rotation to zero at the edges, then smoothly unwind.'],
  ['Trim paths','선 그리기와 지우기','선의 앞끝이 경로를 그린 뒤 뒤끝이 같은 경로를 따라가며 지웁니다.','Reveal curved paths from left to right. Stagger the start times, then let each trailing end erase the stroke along the same path.'],
  ['Organic drift','유기적 흐름','주기와 크기가 다른 곡선을 겹쳐 일정한 패턴이 덜 드러나는 움직임을 만듭니다.','Blend slow broad undulations with smaller faster waves. Vary the phase gradually across the field for a fluid drifting motion.'],
  ['Elastic settling','탄성과 감쇠','선의 중앙이 목표를 지나쳐 튕긴 뒤 진동 폭이 줄어듭니다. 3초 후 반대 방향으로 움직입니다.','Keep both ends fixed. Spring the middle of each line downward with a small overshoot and damped oscillations. Reverse after three seconds.']
];

export const promptSuffix = ' Keep stroke width, background color and camera fixed. Use white lines on solid cobalt blue. Create a seamless six-second loop.';
export const example = 'Animate the thin white lines with continuous organic motion. Gradually converge toward the center, then gently expand outward. Introduce subtle phase offsets between neighboring lines for a flowing wave effect. Ease into and out of each movement. Preserve the original stroke thickness, line count, background color and composition. Keep the camera locked. Avoid flicker and additional graphic elements. Create a seamless six-second loop.';

export const glossary = [
  [2, 'Amplitude', '진폭', '기준선에서 가장 멀리 벗어나는 거리입니다. 물결을 더 크게 만들 때 높입니다.'],
  [2, 'Frequency', '주파수', '1초 동안 반복되는 횟수입니다. 02에서 재생 속도를 2배로 올리면 한 지점을 통과하는 파봉 수도 두 배가 됩니다.'],
  [2, 'Wavelength', '파장', '이웃한 두 파봉 사이의 거리입니다. 짧을수록 같은 화면 안에 물결이 더 많이 보입니다.'],
  [3, 'Phase offset', '위상차', '같은 주기의 어느 시점에서 시작할지 선마다 다르게 정합니다. 02와 03을 비교해 보세요.'],
  [8, 'Stagger', '순차 지연', '각 선의 출발 시각을 조금씩 늦춥니다. 위에서 아래로 차례로 그려지는 효과가 생깁니다.'],
  [4, 'Oscillation', '왕복 운동', '두 위치 사이를 반복해서 오갑니다. 중심까지 이동한 선들이 원래 자리로 돌아옵니다.'],
  [9, 'Undulation', '물결 운동', '곡선의 봉우리와 골이 연속으로 이동합니다. 여러 파장을 섞으면 흐름이 불규칙해 보입니다.'],
  [10, 'Elasticity', '탄성', '목표를 살짝 지나쳤다가 되돌아옵니다. 로고나 선이 튕기듯 멈추는 연출에 씁니다.'],
  [10, 'Damping', '감쇠', '진동의 폭이 시간에 따라 줄어듭니다. 감쇠가 강할수록 잔떨림이 빨리 사라집니다.'],
  [5, 'Ease in / out', '가속과 감속', '천천히 출발해 중간에서 빨라지고 도착 직전에 다시 느려집니다.'],
  [6, 'Linear', '등속', '같은 시간에 같은 거리를 이동합니다. 파동이 일정한 속도로 퍼집니다.'],
  [1, 'Seamless loop', '끊김 없는 반복', '끝과 시작에서 위치와 속도가 자연스럽게 이어집니다. 타임라인 끝부분을 재생해 보세요.']
];
