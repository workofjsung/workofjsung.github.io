export const examples = [
  ['공간의 쓰임을 먼저 정한 뒤 가로·세로·천장 높이를 미터로 지정하세요.', 'Model a 7 m × 5 m living room with a 2.8 m ceiling.'],
  ['스타일 이름에 가구의 높이, 목재의 색, 빛의 성격을 덧붙이면 디자인 방향이 구체화됩니다.', 'Create a Japandi interior with low oak seating, linen upholstery and soft daylight.'],
  ['평면을 읽듯 이동 경로와 시선이 머무는 지점을 지정하세요. 통로의 폭을 수치로 남기면 배치하기 쉽습니다.', 'Use an L-shaped layout and leave a 0.9 m circulation path behind the sofa.'],
  ['벽과 개구부의 깊이를 함께 지시하세요. 작은 음영 틈만으로도 서로 다른 구조의 경계가 드러납니다.', 'Recess a wall niche 0.18 m into the plaster wall and align its top with the door frame.'],
  ['가구 이름에 크기와 기준 물체를 붙이세요. 소파와 테이블 사이 거리는 두 물체의 가장자리에서 잽니다.', 'Place a low-profile sofa parallel to the window, with the coffee table 0.4 m in front of it.'],
  ['하부장, 상판, 벽 마감은 각각 다른 요소입니다. 같은 석재가 어느 면까지 이어지는지 명시하세요.', 'Carry the marble countertop down both ends of the waterfall island and use handleless oak cabinetry.'],
  ['소재 이름은 무늬의 방향과 실제 크기를 함께 지정할 때 효과적입니다. 같은 오크라도 나뭇결 방향에 따라 다르게 보입니다.', 'Run the white oak grain along each cabinet door and use honed travertine on the island.'],
  ['마감은 소재 표면이 빛을 되돌리는 방식입니다. 연마 자국의 방향, 광택, 미세한 요철을 구분해 지정하세요.', 'Give the limestone a honed finish with subtle pores and soften the polished edge highlights.'],
  ['패턴 단위와 이음매를 지정하세요. 헤링본은 직사각 조각의 끝과 옆면이 만나고, 셰브런은 사선 끝면끼리 만납니다.', 'Lay oak in a herringbone pattern and align the direction of the pattern with the hallway.'],
  ['가장 넓은 벽면에 바탕색을, 가구와 소품에 중간색과 강조색을 배분하세요.', 'Use a low-saturation tonal palette with ivory walls, sand-colored linen and dark walnut accents.'],
  ['광원의 위치와 면적은 그림자의 방향과 경계를 결정합니다. 커튼이나 넓은 광원으로 경계를 부드럽게 만들 수 있습니다.', 'Filter daylight through the west window and add warm under-cabinet lighting above the worktop.'],
  ['카메라 위치, 방향, 초점거리를 따로 설정하세요. 위치가 같으면 초점거리를 바꿔도 투시 관계는 유지되고 프레임에 들어오는 범위가 달라집니다.', 'Set a level camera at 1.5 m with a 28 mm lens and shift the frame upward to keep verticals straight.'],
  ['Blender에서는 실제 오브젝트의 구조와 형태를 제어할 수 있습니다. 두께와 모서리 반경은 실제 치수로 지정하세요.', 'Apply a 2 mm bevel to the cabinet edges and give each shelf a thickness of 20 mm.'],
  ['재질과 렌더 설정을 구분하세요. Principled BSDF의 Roughness는 반사상의 선명도에, Metallic은 표면의 반사 성질에 영향을 줍니다.', 'Use a Principled BSDF for the brass, set Metallic to 1.0 and Roughness to 0.35, then render in Cycles.'],
  ['자연어로 배치를 지시할 때는 대상과 기준 물체를 함께 쓰세요. 간격, 방향, 기준 축을 넣으면 작업 결과를 확인할 수 있습니다.', 'Place three stools parallel to the island and space their centers 0.65 m apart.'],
  ['수정할 대상, 적용할 동작, 유지할 요소를 구분하세요. 이후에 수정할 수 있어야 하는 항목도 지시할 수 있습니다.', 'Reposition the dining table, preserve the window openings and keep all cabinet modifiers editable.']
];

export const gallery = {
  1: ['styles', [
    '밝은 오크와 흰 벽에 부드러운 창빛을 더해 가구의 가벼운 실루엣을 살립니다.',
    '낮은 목재 가구와 종이 조명이 좌식에 가까운 시선 높이와 넓은 여백을 만듭니다.',
    '고르지 않은 미장면과 오래된 들보의 흔적을 표면에 남깁니다.',
    '얇게 뻗은 가구 다리와 월넛 수납장이 수평선을 강조합니다.',
    '장식을 줄이고 모래색 벽과 부드러운 직물로 온기를 더합니다.',
    '노출 콘크리트의 무게감과 깊은 개구부가 공간의 윤곽을 만듭니다.',
    '간결한 가구와 중성색 마감으로 현재적인 거실을 구성합니다.',
    '아치형 개구부와 흙빛 석재가 실내외 공간을 잇습니다.',
    '둥근 소파와 유기적인 석재 테이블로 직선 벽과 대비를 만듭니다.',
    '노출 벽돌과 철재 프레임, 큰 창에 기존 구조의 흔적을 남깁니다.',
    '기본색의 면과 가는 금속 프레임 가구로 기하학적 구성을 만듭니다.',
    '결이 고운 천과 자연석을 유사한 색조로 맞춰 소재의 차이를 드러냅니다.'
  ]],
  3: ['architecture', [
    '유리면이 바닥부터 천장까지 이어져 외부 풍경과 실내 바닥선이 연결됩니다.',
    '천장 중앙을 높게 들여 주변 테두리와 단차를 만듭니다.',
    '문 위쪽 개구부를 반원으로 연결해 곡선 윤곽을 만듭니다.',
    '닫힌 문짝의 앞면과 벽 마감면이 같은 평면에 놓입니다.',
    '간격을 둔 세로 목재 살이 시선을 부분적으로 통과시킵니다.',
    '벽 두께 안으로 들어간 작은 공간에 물건을 올려놓습니다.'
  ]],
  5: ['kitchen', [
    '아일랜드 상판과 측면을 같은 석재로 연결해 하나의 덩어리처럼 보이게 합니다.',
    '돌출 손잡이를 없애고 문 사이의 홈으로 여는 방식을 표현합니다.',
    '냉장고 전면에 수납장과 같은 패널을 적용해 가전의 경계를 줄입니다.',
    '싱크볼 가장자리를 상판 아래로 넣어 위에서 석재 단면이 보입니다.',
    '조리대 뒤 벽을 오염에서 보호하는 마감으로 덮습니다.',
    '세로로 긴 도어가 천장 가까이 이어져 큰 수납 공간을 만듭니다.'
  ]],
  6: ['materials', [
    '밝은 갈색 바탕에 긴 결이 이어집니다. 문짝과 선반의 결 방향을 따로 지정하세요.',
    '짙은 갈색 결이 만드는 명암 대비가 가구 윤곽을 강조합니다.',
    '작은 구멍과 층리의 규모가 보이도록 텍스처 크기를 맞춥니다.',
    '밝은 석재를 가로지르는 맥이 상판에서 측면으로 어떻게 이어질지 지정합니다.',
    '큰 줄눈 없이 이어지는 미세한 입자와 회색 톤의 변화를 표현합니다.',
    '석회 도료의 옅은 붓자국과 구름처럼 번지는 명도 차이를 살립니다.',
    '한 방향의 헤어라인을 따라 길게 뻗는 반사광을 관찰하세요.',
    '황금빛 금속 반사를 사용하고 브러싱이나 변색 정도를 지정합니다.',
    '표면의 작은 고리 모양 실이 둥글고 촘촘한 요철을 이룹니다.',
    '직조 방향과 불규칙한 실 굵기가 얇은 천의 질감을 만듭니다.',
    '세로 홈이 뒤쪽 형상을 길게 굴절시켜 윤곽을 흐립니다.',
    '라탄 줄기가 엇갈리며 만드는 구멍과 그림자가 재질의 두께를 드러냅니다.'
  ]],
  8: ['floors', [
    '직사각형 판재의 짧은 끝과 긴 옆면이 직각으로 맞물립니다.',
    '비스듬하게 절단한 판재 끝끼리 만나 끊기지 않는 V자 선을 이룹니다.',
    '폭이 넓은 판재는 같은 면적에서 줄눈의 수가 줄어듭니다.',
    '큰 타일 판의 크기와 좁은 줄눈 폭을 함께 지정합니다.',
    '상하 줄의 이음매를 같은 축에 맞춰 규칙적인 격자를 만듭니다.',
    '반복되는 홈에 옆빛이 닿으면 가는 빛과 그림자 띠가 생깁니다.'
  ]],
  10: ['lighting', [
    '얇은 커튼을 통과한 넓은 빛이 그림자의 경계를 부드럽게 합니다.',
    '일정한 방향의 직사광이 창틀 모양의 긴 그림자를 만듭니다.',
    '흐린 하늘 전체에서 들어오는 빛은 밝은 부분과 어두운 부분의 차이가 작습니다.',
    '단차 안쪽에 숨은 광원이 천장에 반사되어 퍼집니다.',
    '상부장 아래의 선형 광원이 작업대와 뒤 벽면을 집중적으로 비춥니다.',
    '벽을 따라 넓게 퍼지는 빛으로 수직면의 밝기를 고르게 만듭니다.'
  ]],
  11: ['camera', [
    '벽과 카메라 센서가 평행한 정면에서 가구의 높이와 대칭을 읽습니다.',
    '모서리 방향을 바라보면 두 벽면이 동시에 보여 공간 깊이가 드러납니다.',
    '짧은 초점거리로 가까운 가구부터 뒤쪽 벽까지 넓은 면적을 담습니다.',
    '프레임을 좁혀 목재 팔걸이와 천의 접합 부위를 관찰합니다.',
    '평행 투영으로 위쪽과 두 측면을 동시에 보여 방 사이의 관계를 읽습니다.',
    '천장을 제거하고 수직으로 내려다보며 가구 배치와 동선을 확인합니다.'
  ]]
};
export const palettes = [
  ['Warm Neutral','따뜻한 뉴트럴 컬러','F2EEE5 DFD3C0 B8A58C 91816C 655548'],
  ['Cool Neutral','차가운 뉴트럴 컬러','F2F3F3 DADFE1 B5BEC4 808B92 49545C'],
  ['Earthy Tones','자연에서 영감을 받은 컬러','E9DFCC C5AC89 AA7858 81846C 625345'],
  ['Muted Pastel','채도를 낮춘 파스텔','E7DED8 C9D3CB D6BEC0 B5C6D0 D9CEB0'],
  ['Natural Scandinavian','북유럽 자연주의 컬러','F8F6F0 DFD6C5 C3A581 A8ACA1 454744'],
  ['Dark & Moody','어둡고 깊이 있는 컬러','C3B8A8 827367 5D4B47 3F4941 292C2E']
];
export const formula = [
  ['Space & Dimensions','공간 유형과 실제 치수'],['Spatial Layout','평면 구조와 동선'],
  ['Architectural Elements','벽, 창문, 천장 등 건축 요소'],['Interior Style','전체 디자인 방향'],
  ['Furniture & Placement','가구 종류 및 배치 관계'],['Materials & Colors','소재, 질감, 컬러'],
  ['Lighting','자연광 및 인공조명'],['Camera & Composition','카메라 위치, 화각 및 구도'],
  ['Rendering','렌더링 엔진 및 품질'],['Constraints','유지해야 할 요소와 제한사항']
];
