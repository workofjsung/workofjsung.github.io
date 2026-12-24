// English labels are also search and copy targets.
export const vocabulary = {
  '시간과 속도': [
    ['Timing','타이밍','시작과 끝을 정한다. 30fps에서 15프레임은 0.5초다.'],
    ['Spacing','프레임 간격','연속된 두 프레임 사이의 이동 거리. 간격이 넓을수록 빠르다.'],
    ['Linear','등속','같은 시간에 같은 거리만큼 움직인다.','#m6'],
    ['Ease In','느린 출발','천천히 움직이기 시작해 점차 빨라진다.'],
    ['Ease Out','부드러운 도착','빠르게 출발해 목표점에 가까워질수록 감속한다.'],
    ['Ease In-Out','가속 후 감속','양 끝에서 느리고 중간에서 빠르다.','#m5'],
    ['Acceleration','가속'],['Deceleration','감속'],
    ['Overshoot','목표점 초과','목표를 살짝 지나친 뒤 제자리로 돌아온다.','#m10'],
    ['Bounce','튕김','바닥에 닿은 뒤 다시 튀어 오르는 동작.'],
    ['Elastic','탄성','목표점 양쪽을 오가다가 정착한다.','#m10'],
    ['Damping','감쇠','시간이 흐를수록 진동 폭이 작아진다.','#m10'],
    ['Hold','정지 구간','메시지를 읽는 동안 상태를 유지한다.'],
    ['Stagger','순차 지연','여러 요소의 시작 시점을 차례로 늦춘다.','#m8'],
    ['Time Offset','시간차','두 동작의 시작 시각을 다르게 한다.']
  ],
  '이동과 회전': [
    ['Translate','위치 이동'],['Scale Up / Down','확대와 축소'],['Rotate','회전'],
    ['Orbit','중심을 기준으로 공전'],['Spin','자체 축을 중심으로 회전'],
    ['Slide','미끄러지듯 이동'],['Drift','흐름을 따라 천천히 이동',null,'#m9'],
    ['Float','공중에 부유'],['Swing','좌우로 흔들림'],['Oscillate','기준점을 오가는 왕복 운동'],
    ['Vibrate','빠르고 미세한 진동'],['Pulse','맥박처럼 팽창과 수축 반복',null,'#m5'],
    ['Snap','짧고 빠르게 이동해 정지'],['Jitter','불규칙하고 미세한 떨림'],['Wobble','균형을 잃은 듯 흔들림']
  ],
  '형태 변화': [
    ['Morph','한 형태에서 다른 형태로 전환'],['Warp','표면이나 전체 형태를 휘어 변형'],
    ['Distort','형태 왜곡'],['Stretch','늘이기'],['Compress','압축'],['Expand','팽창'],['Contract','수축'],
    ['Twist','비틀기',null,'#m7'],['Bend','휘기'],['Fold','접기'],['Unfold','펼치기'],
    ['Inflate','공기를 넣듯 부풀리기'],['Deflate','공기가 빠지듯 줄어들기'],['Melt','녹아내림'],
    ['Fragment','파편으로 분리'],['Dissolve','서서히 사라지거나 다른 이미지에 섞임'],
    ['Merge','하나로 합쳐짐',null,'#liquid'],['Split','여러 형태로 나뉨',null,'#liquid']
  ],
  '라인과 패턴': [
    ['Convergence','중심을 향한 수렴',null,'#m1'],['Divergence','여러 방향으로 발산',null,'#m4'],
    ['Radial Expansion','방사형 확산',null,'#m5'],['Radial Contraction','방사형 수축',null,'#m5'],
    ['Ripple','물결처럼 퍼지는 파동',null,'#m6'],['Concentric Waves','동심원 파동',null,'#m6'],
    ['Wave Propagation','파동의 전파',null,'#m2'],['Undulation','부드러운 물결 운동',null,'#m9'],
    ['Sinusoidal Motion','사인 곡선 운동',null,'#m2'],['Phase Shift','위상차','같은 주기에서 서로 다른 지점을 지난다.','#m3'],
    ['Amplitude','진폭','기준선에서 가장 멀리 움직이는 거리다.','#m2'],
    ['Frequency','주파수','1초에 반복되는 횟수다.','#m2'],['Wavelength','파장','두 파봉 사이의 거리다.','#m2'],
    ['Sequential Motion','순차적인 움직임'],['Center-out Stagger','안쪽부터 순차 실행',null,'#study'],
    ['Outside-in Stagger','바깥쪽부터 순차 실행',null,'#study'],['Asynchronous Motion','서로 다른 시점과 주기로 움직임'],
    ['Cascading Motion','연쇄적으로 이어지는 동작'],['Flow Field','흐름장','공간의 위치마다 다른 방향과 속도를 지정한다.'],
    ['Turbulence','불규칙한 난류'],['Organic Motion','유기적인 움직임',null,'#m9'],
    ['Seamless Loop','끊김 없는 반복','한 주기 뒤에 위치와 속도가 자연스럽게 이어진다.','#gradient']
  ],
  '키네틱 타이포그래피': [
    ['Kinetic Typography','시간에 따라 움직이는 글자'],['Variable Typography','가변 폰트의 축을 이용한 변화'],
    ['Weight Animation','획 굵기 변화'],['Width Animation','글자 너비 변화'],['Tracking Animation','자간 변화'],
    ['Character Offset','글자별 위치와 시간차'],['Text Reveal','글자가 드러나는 연출'],['Masked Reveal','마스크를 통한 등장'],
    ['Type Morphing','글자 형태 변형'],['Letter Rotation','개별 글자 회전'],['Text Extrusion','입체적인 글자 돌출'],
    ['Oversized Typography','화면을 채우는 대형 글자'],['Typographic Rhythm','글자의 크기와 등장 순서가 만드는 리듬'],
    ['Text Scramble','문자를 무작위로 바꿔 가며 문구 완성'],['Type Displacement','글자의 일부 또는 전체 위치 왜곡']
  ],
  '카메라와 전환': [
    ['Pan','카메라 좌우 회전'],['Tilt','카메라 상하 회전'],['Dolly In / Out','카메라 전진과 후진','피사체와의 거리가 변해 원근 관계가 달라진다.'],
    ['Truck','카메라 좌우 이동'],['Pedestal','카메라 상하 이동'],['Orbit Shot','피사체 주변을 도는 촬영'],
    ['Zoom In / Out','렌즈의 초점거리로 화각 변경','위치를 유지한 채 화면에 담기는 범위를 바꾼다.'],
    ['Parallax','시차','카메라가 이동하면 가까운 물체가 먼 배경보다 화면에서 더 많이 움직인다.'],
    ['Rack Focus','초점 대상 전환'],['Whip Pan','빠른 좌우 회전을 이용한 전환'],
    ['Match Cut','유사한 형태나 구도를 연결'],['Wipe','경계가 이동하며 다음 장면을 드러냄'],
    ['Cross Dissolve','두 장면을 겹치면서 전환'],['Speed Ramp','구간별 재생 속도 변화']
  ],
  '영상 제작 기초': [
    ['Frame','영상을 구성하는 한 장의 이미지'],['FPS','초당 프레임 수'],['Keyframe','특정 시점에 지정한 속성값'],
    ['Interpolation','보간','키프레임 사이의 값을 계산하는 방식이다.'],['Timeline','시간 순서로 요소를 배치하는 작업 공간'],
    ['Composition','레이어를 결합하는 작업 단위'],['Anchor Point','회전과 크기 변화의 기준점'],
    ['Motion Path','오브젝트가 이동하는 경로'],['Graph Editor','시간에 따른 값이나 속도를 곡선으로 편집'],
    ['Motion Blur','빠른 동작에 생기는 잔상'],['Mask','레이어의 가시 영역 제어'],['Track Matte','다른 레이어의 알파나 밝기로 노출 영역 제어'],
    ['Parenting','상위 레이어의 변형을 하위 레이어에 전달'],['Null Object','여러 요소를 제어하는 보이지 않는 레이어'],
    ['Pre-compose','레이어를 하나의 컴포지션으로 묶기'],['Expression','코드로 속성과 움직임 제어'],
    ['Rendering','장면을 이미지나 영상으로 계산하는 과정'],['Alpha Channel','픽셀별 투명도 정보']
  ]
};

export const principles = [
  ['Squash & Stretch','압축과 늘어남','글자가 착지할 때 높이를 줄이고 폭을 넓혔다가 복원한다.'],
  ['Anticipation','예비 동작','오른쪽으로 출발하기 직전 살짝 왼쪽으로 물러난다.'],
  ['Staging','시선 연출','제품명이 등장하는 순간 배경 패턴의 움직임을 줄인다.'],
  ['Straight Ahead & Pose to Pose','순차 제작과 주요 포즈 중심 제작','연기는 프레임 순서대로 그려 보고, 로고는 시작과 끝을 먼저 정한다.'],
  ['Follow Through & Overlapping Action','후속 동작과 동작의 중첩','상자가 멈춘 뒤에도 리본 끝이 조금 더 흔들린다.'],
  ['Slow In & Slow Out','가속과 감속','시작과 끝에 프레임을 촘촘히 배치한다.'],
  ['Arcs','곡선 경로','아이콘이 원호를 따라 이동하도록 경로를 편집한다.'],
  ['Secondary Action','보조 동작','제품이 떠오르면 그림자가 퍼지게 한다.'],
  ['Timing','시간 설계','같은 거리라도 무거운 제품의 출발에는 더 많은 시간을 준다.'],
  ['Exaggeration','과장','강조할 글자를 화면 밖까지 확대한다.'],
  ['Solid Drawing','입체와 구조','패키지가 돌아갈 때 부피와 원근 관계를 유지한다.'],
  ['Appeal','시각적 매력','실루엣과 리듬만으로도 브랜드를 알아볼 수 있게 한다.']
];

export const production = {
  '제작 과정': [
    ['Creative Brief','목적, 대상, 핵심 메시지를 한 문장으로 정리한다.'],['Research','경쟁사의 영상과 유사한 표현을 조사한다.'],
    ['Moodboard','색, 소재, 조명과 분위기를 정한다.'],['Motion Reference','움직임과 카메라의 기준이 될 영상을 모은다.'],
    ['Concept Development','메시지를 전달할 핵심 동작을 정한다.'],['Style Frame','완성 화면을 대표하는 정지 이미지를 만든다.'],
    ['Storyboard','장면 순서와 전환 방법을 그린다.'],['Animatic','스토리보드에 시간과 임시 사운드를 넣어 편집한다.'],
    ['Motion Test','가장 어려운 동작을 짧게 시험한다.'],['Animation','장면별 키프레임과 리듬을 조절한다.'],
    ['Compositing','여러 영상과 그래픽을 합성한다.'],['Sound Design','음악과 효과음을 주요 동작에 맞춘다.'],
    ['Color Grading','장면 간 색감과 명암을 맞춘다.'],['Rendering & Export','용도에 맞게 출력하고 첫 프레임과 마지막 프레임을 확인한다.']
  ],
  '프레임 속도': [
    ['12 fps','손그림이나 스톱모션처럼 분절된 질감'],['24 fps','영화적인 리듬의 브랜드 필름'],['25 fps','25fps 방송 규격에 맞춘 영상'],
    ['30 fps','웹과 소셜 영상 연습. 1920 × 1080에서 5초면 150프레임이다.'],['60 fps','빠른 움직임을 세밀하게 보여 주는 영상']
  ],
  'After Effects 핵심 기능': [
    ['Graph Editor','값 그래프에서 위치를, 속도 그래프에서 변화율을 읽는다.'],['Shape Layer','벡터 도형을 만든다.'],
    ['Trim Paths','선의 시작과 끝을 움직여 그리거나 지운다.'],['Repeater','하나의 도형으로 반복 패턴을 만든다.'],
    ['Text Animator','글자 단위로 위치와 크기를 바꾼다.'],['Range Selector','효과를 적용할 글자 범위와 순서를 지정한다.'],
    ['Track Matte','다른 레이어의 모양 안에서 글자를 드러낸다.'],['Gradient Ramp','두 색의 위치와 범위를 움직인다.'],
    ['Turbulent Displace','표면과 윤곽을 유기적으로 왜곡한다.'],['Fractal Noise','질감이나 흐르는 노이즈를 만든다.'],
    ['Expressions','반복과 시간차를 코드로 제어한다.'],['3D Camera','깊이와 시점을 조절한다.']
  ],
  '도구 선택': [
    ['After Effects','2D 모션과 키네틱 타이포그래피'],['Illustrator','벡터 소스 제작'],['Photoshop','이미지와 텍스처 제작'],
    ['Blender','제품, 패키지, 소재의 3D 표현'],['Premiere Pro','편집, 사운드와 장면 연결'],['Higgsfield','생성형 영상으로 분위기와 연출 테스트'],
    ['Cavalry','규칙에 따라 반복되는 2D 그래픽'],['Cinema 4D','3D 모션 디자인'],['TouchDesigner','실시간 생성형 미디어 아트'],
    ['GSAP','웹과 스크롤 애니메이션'],['Rive','인터랙티브 벡터 애니메이션'],['Houdini','물리 시뮬레이션과 절차적 3D']
  ],
  '브랜드 모션 가이드': [
    ['Motion Personality','절제된 움직임과 경쾌한 움직임 중 브랜드에 어울리는 성격을 정한다.'],
    ['Motion Principles','모든 매체에서 지킬 동작 원칙을 정한다.'],['Duration','등장, 정지, 퇴장의 시간을 각각 정한다.'],
    ['Easing','속도 곡선을 대표 동작에 적용한다.'],['Choreography','로고, 제품, 문구가 등장하는 순서와 시차를 정한다.'],
    ['Logo Animation','심볼과 로고타입이 완성되는 과정을 정의한다.'],['Typography Motion','글자의 굵기, 폭, 자간의 변화 범위를 정한다.'],
    ['Graphic Motion','패턴과 그래픽 요소가 확장되는 방식을 정한다.'],['Transition System','장면을 연결하는 공통 규칙을 만든다.'],
    ['Sound Identity','브랜드 사운드와 동작의 기준점을 맞춘다.'],['Motion Guidelines','좋은 사례와 금지 사례를 함께 기록한다.']
  ]
};

export const keywords = [
  ['미니멀','Minimal Motion Design, Minimalist Animation, Swiss Motion Graphics'],
  ['타이포그래피','Kinetic Typography, Experimental Typography, Variable Font Animation'],
  ['기하학','Geometric Motion Design, Abstract Geometric Animation'],
  ['라인','Line Animation, Procedural Line Motion, Concentric Line Animation'],
  ['패턴','Animated Pattern, Modular Motion Design, Tessellation Animation'],
  ['그라데이션','Fluid Gradient Animation, Mesh Gradient Motion, Animated Gradient'],
  ['유기적 움직임','Organic Motion, Fluid Dynamics, Liquid Animation'],
  ['생성형 그래픽','Generative Motion Design, Creative Coding, Algorithmic Animation'],
  ['브랜드','Motion Identity, Dynamic Brand Identity, Motion Branding System'],
  ['패키지','Packaging Animation, CGI Packaging, Packaging Reveal'],
  ['제품','Product Motion Design, Product Film, Product Visualization'],
  ['소재','Material Exploration, Tactile Motion Design, Material Animation'],
  ['럭셔리','Luxury Product Film, Premium CGI, Beauty Product Animation'],
  ['실험 영상','Experimental Motion Design, Abstract Motion Studies'],
  ['반복 영상','Seamless Loop, Perfect Loop, Infinite Animation'],
  ['제작 과정','Motion Design Breakdown, Animation Process, Behind the Scenes']
];

export const weeks = [
  ['기본 동작','Timing · Spacing','원을 같은 거리만큼 이동시킨다. 소요 시간을 바꿔 10가지 동작을 만든다.','속도 비교','#study'],
  ['가속과 감속','Easing · Graph Editor','하나의 그래픽에 속도 곡선을 8가지로 적용한다. 튕김이 멈추는 순간을 비교한다.','탄성과 감쇠','#m10'],
  ['라인 애니메이션','Trim Paths · Repeater · Stagger','선 굵기는 고정하고 그리는 순서와 시간차를 달리해 5개 버전을 만든다.','라인 실습','#m8'],
  ['추상 그래픽','Abstract Motion · Seamless Loop','파동과 색의 방향을 조합해 반복되는 웹 배경 3개를 만든다.','그라데이션 비교','#gradient-compare'],
  ['키네틱 타이포그래피','Kinetic Typography','LOUD의 자간과 굵기, 크기로 음량 변화를 표현한다. 읽을 시간을 남긴다.','Nike Basketball','https://dia.tv/project/nike-basketball/'],
  ['브랜드 모션','Motion Identity','로고, 컬러, 그래픽을 하나의 리듬으로 묶고 적용 규칙과 예외를 기록한다.','IBM 모션 가이드','https://www.ibm.com/design/language/animation/overview/'],
  ['제품 모션','Blender · Lighting · Camera','제품 또는 패키지의 소재가 가장 잘 보이는 조명과 카메라 동선을 찾아 짧은 영상을 만든다.','Gabrielle Chanel','https://builders-club.com/3d-motion/chanel-gabrielle'],
  ['쇼릴 편집','Showreel · Sound Design','가장 강한 장면을 앞에 배치한다. 작업을 30초로 묶어 음악 없이도 리듬이 읽히는지 확인한다.','포트폴리오와 쇼릴','#resources']
];

export const questions = [
  ['Visual Concept','어떤 메시지를 어떤 형태로 전달하는가?'],['Composition','화면 구성이 어떻게 바뀌는가?'],
  ['Motion Type','무엇이 움직이고 무엇이 고정되는가?'],['Direction','어디에서 어디로 이동하는가?'],
  ['Timing','몇 프레임 동안 움직이고 멈추는가?'],['Easing','어느 구간에서 가장 빠른가?'],
  ['Rhythm','반복과 정지의 간격은 어떠한가?'],['Transition','두 장면을 연결하는 공통 요소는 무엇인가?'],
  ['Camera','카메라와 피사체 중 무엇이 움직이는가?'],['Sound','어떤 동작에 소리가 맞춰지는가?'],
  ['Technique','어떤 도구와 기법으로 구현할 수 있는가?'],['Application','내 프로젝트에 적용할 규칙 한 가지는 무엇인가?']
];
