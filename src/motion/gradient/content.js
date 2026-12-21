export const samples = [
  {
    "slug": "sweep",
    "file": "01-sweep",
    "en": "Sweep",
    "ko": "쓸고 지나가기",
    "kind": "선형 그라데이션",
    "value": "위치",
    "note": "비스듬한 빛의 띠가 왼쪽에서 오른쪽으로 지나가요.",
    "use": "제품 위로 조명이 스치거나 장면을 전환할 때",
    "term": "Linear gradient",
    "brief": "빛의 폭과 기울기는 유지하고, 가장 밝은 부분이 화면을 한 번 가로지르게 해 주세요.",
    "prompt": "Sweep a broad diagonal highlight from left to right across a warm linear gradient. Keep its tilt and width constant."
  },
  {
    "slug": "pulse",
    "file": "02-pulse",
    "en": "Pulse",
    "ko": "팽창과 수축",
    "kind": "방사형 그라데이션",
    "value": "반지름",
    "note": "중심은 고정한 채 빛의 고리가 숨 쉬듯 커졌다 작아져요.",
    "use": "시선을 한곳에 모으거나 호흡의 리듬을 줄 때",
    "term": "Radial gradient",
    "brief": "전반부에는 고리를 넓히고 후반부에는 원래 크기로 돌아오게 해 주세요. 방향이 바뀔 때는 부드럽게 감속해 주세요.",
    "prompt": "Expand a soft radial ring for the first half, then contract it for the second half. Keep the center fixed and ease through each turn."
  },
  {
    "slug": "rotate",
    "file": "03-rotate",
    "en": "Rotate",
    "ko": "회전하기",
    "kind": "각도 그라데이션",
    "value": "회전각",
    "note": "중심을 축으로 색의 부채꼴이 시계 방향으로 돌아요.",
    "use": "음반 커버나 원형 로고에 방향감을 줄 때",
    "term": "Conic gradient",
    "brief": "화면 중앙에 축을 고정하고, 색이 시계 방향으로 한 바퀴 돌게 해 주세요.",
    "prompt": "Rotate a conic gradient one full turn clockwise around the center of the frame. Keep the pivot fixed."
  },
  {
    "slug": "drift",
    "file": "04-drift",
    "en": "Drift",
    "ko": "떠다니기",
    "kind": "다점 그라데이션",
    "value": "색점의 위치",
    "note": "여러 색 덩어리가 제각기 다른 경로로 느리게 떠다녀요.",
    "use": "글자 뒤의 배경을 은은하게 움직일 때",
    "term": "Freeform gradient",
    "brief": "각 색점의 출발 시점과 경로를 조금씩 어긋나게 해 주세요. 경계는 옅게 섞어 주세요.",
    "prompt": "Let soft pools of color drift along different paths with staggered phases. Blend the edges gently."
  },
  {
    "slug": "flow",
    "file": "05-flow",
    "en": "Flow",
    "ko": "굽이쳐 흐르기",
    "kind": "그라데이션 왜곡",
    "value": "물결의 위상",
    "note": "색의 경계가 비단처럼 휘어지며 굵기와 방향이 달라져요.",
    "use": "유체나 실크의 질감을 표현할 때",
    "term": "Gradient distortion",
    "brief": "넓고 부드러운 물결로 색의 경계를 휘어 주세요. 밝은 띠가 얇아졌다 다시 넓어지게 해 주세요.",
    "prompt": "Warp the gradient into broad, silky waves. Let the highlight narrow and widen as its contours bend."
  },
  {
    "slug": "hue-shift",
    "file": "06-hue-shift",
    "en": "Hue shift",
    "ko": "색상 바꾸기",
    "kind": "색상 순환",
    "value": "색상각",
    "note": "밝은 곡선의 위치와 모양은 그대로 두고 색상만 순환해요.",
    "use": "구도를 유지하면서 분위기를 바꿀 때",
    "term": "Hue cycling",
    "brief": "밝은 곡선의 모양은 고정하고, 색상환을 한 바퀴 돌아 처음 색으로 이어지게 해 주세요.",
    "prompt": "Keep the luminous curve fixed in place. Cycle its hues once around the color wheel and return to the starting palette."
  }
];

export const groups = [
  [
    "색을 어디에 놓을까?",
    [
      [
        "선형",
        "Linear",
        "직선 방향으로 색을 섞어요. 선을 기울이면 빛이 비스듬히 스치는 인상을 줍니다."
      ],
      [
        "방사형",
        "Radial",
        "중심에서 떨어진 거리에 따라 색이 달라져요. 중심은 빛의 위치를, 반지름은 퍼지는 범위를 정합니다."
      ],
      [
        "각도형",
        "Conic / Angular",
        "중심을 둘러싼 각도에 따라 색을 배치해요. 시작과 끝 색을 맞추면 이음새가 덜 보입니다."
      ],
      [
        "다점과 메시",
        "Freeform / Mesh",
        "다점 방식은 여러 곳에 색점을 놓아 섞어요. 메시는 격자의 점과 곡선을 조절해 색이 휘어지는 모양까지 만듭니다."
      ],
      [
        "색상 정지점",
        "Color stop",
        "특정 위치의 색과 불투명도를 정하는 기준점이에요. 서로 다른 두 색의 간격을 좁히면 경계가 또렷해집니다."
      ]
    ]
  ],
  [
    "어떤 리듬으로 움직일까?",
    [
      [
        "키프레임",
        "Keyframe",
        "특정 시점에 값을 지정한 지점이에요. 펄스라면 0초에 작게, 3초에 크게, 6초에 다시 작게 설정합니다."
      ],
      [
        "이징",
        "Easing",
        "시간에 따라 속도가 바뀌는 방식이에요. 등속은 일정하게, 이즈 인·아웃은 처음과 끝을 느리게 움직입니다."
      ],
      [
        "진폭과 주기",
        "Amplitude / Period",
        "진폭은 기준점에서 얼마나 멀리 움직이는지, 주기는 한 번 반복하는 데 몇 초가 걸리는지를 뜻해요."
      ],
      [
        "위상차",
        "Phase offset",
        "반복 동작의 타이밍 차이예요. 6초 주기에서 1.5초씩 어긋나게 하면 각 동작이 ¼주기 차이로 이어집니다."
      ],
      [
        "심리스 루프",
        "Seamless loop",
        "끝과 시작의 모양, 속도, 방향이 자연스럽게 이어지는 반복이에요. 첫 프레임을 끝에 중복해서 넣으면 잠깐 멈춘 듯 보일 수 있어요."
      ]
    ]
  ],
  [
    "경계와 표면을 어떻게 다듬을까?",
    [
      [
        "색상·채도·명도",
        "Hue / Saturation / Value",
        "파랑에서 보라로 바뀌는 건 색상, 선명함이 줄어드는 건 채도, 어두워지는 건 명도의 변화예요."
      ],
      [
        "보간",
        "Interpolation",
        "두 기준값 사이를 채우는 방식이에요. 같은 두 색도 어떤 색 공간에서 섞느냐에 따라 중간색이 달라집니다."
      ],
      [
        "변위",
        "Displacement",
        "위치마다 다른 방향과 거리로 픽셀을 밀어내요. 물결의 폭을 키우면 경계가 더 크게 굽이칩니다."
      ],
      [
        "블러와 글로우",
        "Blur / Glow",
        "블러는 경계를 부드럽게 흐리고, 글로우는 밝은 부분 주변에 빛 번짐을 더해요."
      ],
      [
        "밴딩과 디더링",
        "Banding / Dithering",
        "완만한 색 변화가 띠처럼 끊겨 보이는 현상이 밴딩이에요. 디더링은 미세한 패턴으로 그 경계를 덜 보이게 합니다. 그레인(Grain)은 필름 같은 입자 질감이에요."
      ]
    ]
  ]
];
