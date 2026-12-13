// Each entry contains its persistent ID, English keyword, Korean label, definition and copyable example.
export const catalog = [
  ["피사체·인물", [
    ["피사체 유형", ["피사체"], [
      ["사람·캐릭터", [
        ["sheet-person", "Person", "사람", "사람을 주된 피사체로 삼습니다. 인원수나 행동을 덧붙이면 장면이 구체화됩니다.", "a person waiting at a rainy bus stop"],
        ["sheet-character", "Character", "캐릭터", "작품 속 등장인물을 중심으로 외형과 복장을 설계합니다.", "an original character wearing a patched flight jacket"],
      ]],
      ["동물", [
        ["sheet-animal", "Animal", "동물", "동물을 중심에 둡니다. 종과 자세를 함께 적을 수 있습니다.", "a red fox curled up in snow"],
      ]],
      ["공간·사물", [
        ["sheet-location", "Location", "장소", "장소 자체를 주인공으로 삼아 공간의 구조와 특징을 보여 줍니다.", "an abandoned railway station at dusk"],
        ["sheet-object", "Object", "사물", "사물을 중심에 둡니다. 물건의 이름·재료·형태를 함께 적습니다.", "a brass compass on a map"],
      ]],
    ]],
    ["성별·연령", ["sex", "성별", "인물", "성별·연령"], [
      ["남성", [
        ["0-6-0", "Male", "남성", "인물의 성별을 남성으로 지정할 때 쓰며 나이는 따로 적습니다.", "a studio portrait, male"],
        ["0-6-2-1", "Man", "남자", "성인 남성을 주인공으로 삼을 때 씁니다.", "a studio portrait, man"],
        ["0-6-4", "Boy", "소년", "어린 남자아이를 묘사할 때 씁니다.", "a studio portrait, boy"],
      ]],
      ["여성", [
        ["0-6-1", "Female", "여성", "인물의 성별을 여성으로 지정할 때 쓰며 나이는 따로 적습니다.", "a studio portrait, female"],
        ["0-6-2-0", "Woman", "여자", "성인 여성을 주인공으로 삼을 때 씁니다.", "a studio portrait, woman"],
        ["0-6-3", "Girl", "소녀", "어린 여자아이를 묘사할 때 씁니다.", "a studio portrait, girl"],
      ]],
      ["중성적 표현", [
        ["0-6-5", "Androgynous", "중성적인", "옷차림이나 헤어스타일 등에서 중성적인 인상을 표현합니다.", "a studio portrait, androgynous"],
      ]],
    ]],
    ["인종", ["인물", "인종", "민족", "race"], [
      ["인종적 배경", [
        ["black-person", "Black person", "흑인", "흑인으로 정체화하는 인물을 묘사할 때 씁니다. 국적이나 거주지는 별도로 지정할 수 있습니다.", "a Black person selecting records in a music shop"],
        ["5-0-0", "White person", "백인", "백인으로 정체화하는 인물을 묘사할 때 씁니다. 장면에 필요한 복장이나 행동을 함께 적을 수 있습니다.", "a White person mending a bicycle by a window"],
        ["multiracial-person", "Multiracial person", "둘 이상의 인종적 배경을 지닌 사람", "여러 인종적 배경을 지닌 인물을 폭넓게 표현할 때 씁니다.", "a multiracial person sketching the view from a train"],
        ["biracial-person", "Biracial person", "두 인종적 배경을 지닌 사람", "인물에게 두 가지 인종적 배경이 있다는 점을 명시할 때 씁니다.", "a biracial person taking a self-portrait in a home studio"],
      ]],
      ["지역·민족 배경", [
        ["0-4-0-0", "Asian", "아시아계", "아시아 지역과 관련된 배경을 나타냅니다. 구체적인 장소나 문화가 중요하면 함께 적습니다.", "an environmental portrait, Asian"],
        ["east-asian", "East Asian", "동아시아계", "인물의 배경을 동아시아 지역으로 구체화합니다.", "an East Asian designer arranging fabric samples"],
        ["5-0-4", "Southeast Asian", "동남아시아계", "동남아시아 지역과 관련된 인물의 배경을 나타냅니다.", "a documentary portrait, Southeast Asian"],
        ["south-asian", "South Asian", "남아시아계", "인물의 배경을 남아시아 지역으로 구체화합니다.", "a South Asian musician tuning a guitar before rehearsal"],
        ["central-asian", "Central Asian", "중앙아시아계", "인물의 배경을 중앙아시아 지역으로 구체화합니다.", "a Central Asian photographer preparing a print for an exhibition"],
        ["0-4-2", "Middle Eastern", "중동계", "중동 지역과 관련된 인물의 배경을 나타냅니다.", "an environmental portrait, Middle Eastern"],
        ["0-4-0-2", "African", "아프리카계", "아프리카 지역과 관련된 배경을 나타냅니다. 특정 국가나 문화권을 함께 적을 수 있습니다.", "an environmental portrait, African"],
        ["0-4-1", "European", "유럽계", "유럽 지역과 관련된 인물의 배경을 나타냅니다.", "an environmental portrait, European"],
        ["0-4-0-1", "Latin American", "라틴아메리카계", "라틴아메리카와 관련된 인물의 문화적 배경을 나타냅니다.", "an environmental portrait, Latin American"],
        ["0-4-3", "Indigenous", "원주민", "원주민 정체성을 나타냅니다. 특정 공동체를 묘사한다면 그 이름을 함께 적습니다.", "an environmental portrait, Indigenous"],
      ]],
      ["국적", [
        ["5-0-1", "British", "영국인", "영국 국적이나 영국과의 문화적 연관성을 나타냅니다.", "a documentary portrait, British"],
        ["5-0-2", "French", "프랑스인", "프랑스 국적이나 프랑스와의 문화적 연관성을 나타냅니다.", "a documentary portrait, French"],
      ]],
      ["문화적 배경", [
        ["5-0-3", "Hispanic", "히스패닉계", "스페인어권의 문화적 배경을 나타냅니다.", "a documentary portrait, Hispanic"],
      ]],
    ]],
    ["옷", ["인물", "옷", "의상", "패션", "clothing"], [
      ["일상복", [
        ["5-1-0", "Basic T-shirt", "기본 티셔츠", "무늬와 장식이 적은 기본형 티셔츠를 입힙니다.", "a fashion portrait, basic T-shirt"],
        ["5-1-1", "V-neck T-shirt", "브이넥 티셔츠", "목선이 V자로 파인 티셔츠를 입힙니다.", "a model wearing a navy V-neck T-shirt"],
        ["5-1-2", "Sleeveless blouse", "민소매 블라우스", "소매가 없어 어깨와 팔이 드러나는 블라우스를 입힙니다.", "a sleeveless blouse in white linen"],
        ["5-1-3", "Denim shirt", "데님 셔츠", "데님 원단의 결이 보이는 셔츠를 입힙니다.", "a fashion portrait, denim shirt"],
        ["5-1-4", "Hoodie", "후드티", "등 뒤로 후드가 달린 상의를 입힙니다.", "a fashion portrait, hoodie"],
        ["5-1-5", "Wide-leg pants", "통이 넓은 바지", "허벅지부터 밑단까지 바지통이 넓은 실루엣을 만듭니다.", "a fashion portrait, wide-leg pants"],
      ]],
      ["겉옷", [
        ["5-1-6", "Blazer", "블레이저", "라펠과 각이 잡힌 어깨선이 있는 재킷을 입힙니다.", "a fashion portrait, blazer"],
        ["5-1-12", "Varsity jacket", "야구잠바", "시보리 깃과 소맷단이 특징인 학교 대표팀 스타일의 재킷을 입힙니다.", "a fashion portrait, varsity jacket"],
        ["5-1-10", "Bomber jacket", "봄버 재킷", "허리와 소맷단을 조인 짧고 풍성한 재킷을 입힙니다.", "a fashion portrait, bomber jacket"],
        ["5-1-8", "Windbreaker", "바람막이", "가볍고 바스락거리는 방풍 재킷을 입힙니다.", "a fashion portrait, windbreaker"],
        ["5-1-11", "Trench coat", "트렌치코트", "허리띠와 접어 내린 깃이 있는 긴 코트를 입힙니다.", "a fashion portrait, trench coat"],
      ]],
      ["특수 의상", [
        ["5-1-9", "School uniform", "교복", "학교에서 정한 복장을 입힙니다. 재킷이나 넥타이 등 원하는 구성도 적을 수 있습니다.", "a fashion portrait, school uniform"],
        ["5-1-7", "Spacesuit", "우주복", "우주 활동용 보호복을 입힙니다. 헬멧이나 장갑을 함께 묘사할 수 있습니다.", "a fashion portrait, spacesuit"],
      ]],
    ]],
    ["눈", ["인물", "눈", "eyes", "눈매"], [
      ["눈 모양", [
        ["5-2-0", "Monolid", "쌍꺼풀 선이 드러나지 않는 눈", "윗눈꺼풀에 접히는 선이 뚜렷하게 드러나지 않는 눈을 묘사합니다.", "a portrait with monolid eyes in soft light"],
        ["5-2-1", "Round eyes", "둥근 눈", "눈매의 세로 폭이 비교적 커서 둥글게 보입니다.", "a detailed portrait, round eyes"],
        ["5-2-2", "Upturned eyes", "위로 올라간 눈", "눈의 바깥쪽 끝이 안쪽보다 위로 올라갑니다.", "a detailed portrait, upturned eyes"],
      ]],
      ["간격·깊이", [
        ["5-2-3", "Wide-set eyes", "멀리 떨어진 눈", "두 눈 사이의 간격을 넓게 표현합니다.", "a detailed portrait, wide-set eyes"],
        ["5-2-4", "Close-set eyes", "서로 가까이 붙은 눈", "두 눈 사이의 간격을 좁게 표현합니다.", "a detailed portrait, close-set eyes"],
        ["5-2-5", "Deep-set eyes", "깊숙이 박힌 눈", "눈이 눈썹뼈 아래 깊이 들어가 보입니다.", "a detailed portrait, deep-set eyes"],
        ["5-2-6", "Prominent eyes", "도드라진 눈", "눈이 눈확에서 도드라져 보이는 형태를 묘사합니다.", "a portrait with prominent eyes and a direct gaze"],
      ]],
      ["눈썹·시선", [
        ["5-2-8", "Straight eyebrows", "일자눈썹", "눈썹의 굴곡을 줄여 일자에 가까운 선으로 그립니다.", "a detailed portrait, straight eyebrows"],
        ["5-2-9", "Thin arched eyebrows", "얇은 아치형 눈썹", "가느다란 눈썹이 활처럼 휘어 올라갑니다.", "a detailed portrait, thin arched eyebrows"],
        ["5-2-7", "Sharp gaze", "날카로운 눈매", "한 지점을 날카롭게 바라보는 시선을 표현합니다.", "a detailed portrait, sharp gaze"],
      ]],
    ]],
    ["신체", ["인물", "신체", "body", "몸"], [
      ["이마·눈", [
        ["5-3-0", "Forehead", "이마", "눈썹과 머리카락 사이의 이마를 강조합니다.", "an anatomical study, forehead"],
        ["5-3-10", "Eyelid", "눈꺼풀", "눈을 덮는 피부의 선이나 접힌 주름을 강조합니다.", "an anatomical study, eyelid"],
        ["5-3-9", "Eyelashes", "속눈썹", "눈꺼풀 가장자리의 속눈썹을 강조합니다.", "an anatomical study, eyelashes"],
        ["5-3-1", "Pupils", "눈동자", "홍채 중앙의 동공을 강조합니다. 크기를 함께 지정할 수 있습니다.", "an anatomical study, pupils"],
      ]],
      ["턱 모양", [
        ["5-3-5", "Square chin", "각진 턱", "턱끝을 넓고 각지게 묘사합니다.", "an anatomical study, square chin"],
        ["5-3-6", "Round chin", "둥근 턱", "턱끝을 둥글고 완만한 곡선으로 그립니다.", "an anatomical study, round chin"],
        ["5-3-7", "Pointed chin", "뾰족한 턱", "턱끝으로 갈수록 폭이 좁아지게 그립니다.", "an anatomical study, pointed chin"],
        ["5-3-8", "Receding chin", "뒤로 물러난 턱", "옆모습에서 턱끝이 뒤쪽으로 들어가 보이게 합니다.", "an anatomical study, receding chin"],
      ]],
      ["피부·다리", [
        ["5-3-3", "Mole", "점", "피부 위에 점을 더합니다. 위치를 함께 적으면 더 구체적입니다.", "an anatomical study, mole"],
        ["5-3-2", "Thigh", "허벅지", "골반 아래에서 무릎 위까지의 허벅지를 강조합니다.", "an anatomical study, thigh"],
        ["5-3-4", "Calf", "종아리", "무릎 아래 다리 뒤쪽의 종아리를 강조합니다.", "an anatomical study, calf"],
      ]],
    ]],
  ]],
  ["행동", [
    ["포즈", ["행동", "포즈", "pose", "자세"], [
      ["방향", [
        ["4-0-0", "Front view", "정면", "인물의 정면이 카메라를 향합니다.", "a full-body portrait, front view"],
        ["4-0-1", "Three-quarter view", "반측면 시점", "얼굴이나 몸을 비스듬히 돌려 정면과 측면이 함께 보입니다.", "a full-body portrait, three-quarter view"],
        ["4-0-2", "Side view", "측면", "인물의 한쪽 옆면이 카메라를 향합니다.", "a full-body portrait, side view"],
        ["4-0-3", "Rear view", "뒷모습", "카메라에 등을 보이도록 인물을 돌립니다.", "a full-body portrait, rear view"],
      ]],
      ["서기·굽히기", [
        ["4-0-4", "Standing", "서 있는", "양발로 몸을 지탱하며 서 있는 자세입니다.", "a full-body portrait, standing"],
        ["4-0-11", "Leaning forward", "앞으로 기댄", "상체의 무게를 앞쪽으로 기울입니다.", "a full-body portrait, leaning forward"],
        ["4-0-7", "Knee bend", "무릎을 굽힌", "선 상태에서 한쪽 또는 양쪽 무릎을 굽힙니다.", "a full-body portrait, knee bend"],
        ["4-0-8", "Squatting", "쪼그려 앉은", "무릎과 엉덩이를 굽혀 몸을 낮게 웅크립니다.", "a full-body portrait, squatting"],
        ["4-0-15", "Kneeling", "무릎을 꿇은", "한쪽 또는 양쪽 무릎을 바닥에 댑니다.", "a full-body portrait, kneeling"],
      ]],
      ["앉기·눕기", [
        ["4-0-5", "Seated", "앉은", "의자나 바닥에 엉덩이를 대고 앉습니다.", "a full-body portrait, seated"],
        ["4-0-14", "Cross-legged sitting", "양반다리로 앉은", "바닥에 앉아 양다리를 앞으로 포개거나 교차합니다.", "a full-body portrait, cross-legged sitting"],
        ["4-0-6", "Reclining", "기대어 누운", "등이나 팔에 몸을 기대어 뒤로 비스듬히 눕습니다.", "a full-body portrait, reclining"],
        ["4-0-13", "Lying on side pose", "옆으로 누운 자세", "한쪽 어깨와 골반을 아래로 향해 옆으로 눕습니다.", "a full-body portrait, lying on side pose"],
      ]],
      ["손·팔", [
        ["4-0-9", "Crossed arms", "팔짱을 낀", "양팔을 가슴 앞에서 교차합니다.", "a full-body portrait, crossed arms"],
        ["4-0-10", "Hands on hips", "허리에 손을 얹은", "한 손이나 양손을 허리에 얹고 팔꿈치를 밖으로 향합니다.", "a full-body portrait, hands on hips"],
        ["4-0-16", "Fist-on-shin", "정강이에 주먹을 댄", "주먹을 쥐고 정강이에 대는 손동작을 지정합니다.", "a full-body portrait, fist-on-shin"],
        ["4-0-17", "Hand on face", "얼굴에 손을 댄", "손바닥이나 손가락을 뺨이나 턱에 댑니다.", "a full-body portrait, hand on face"],
      ]],
      ["모델·요가", [
        ["4-0-22", "Cosmetic model pose", "화장품 모델 자세", "화장 부위가 잘 보이도록 고개와 손의 위치를 잡습니다.", "a full-body portrait, cosmetic model pose"],
        ["4-0-21", "Fashion model pose", "패션 모델 자세", "옷의 실루엣을 보여 주도록 모델의 몸과 팔다리를 배치합니다.", "a full-body portrait, fashion model pose"],
        ["4-0-18-1", "Yoga pose", "요가 자세", "요가 동작을 취합니다. 원하는 아사나를 함께 적으면 자세가 구체화됩니다.", "a full-body portrait, yoga pose"],
        ["4-0-18-0", "Leg-up", "다리를 든", "한쪽 다리를 들어 올린 자세를 묘사합니다.", "a full-body portrait, leg-up"],
        ["4-0-19", "Arms in the air", "팔을 높이 든", "팔을 머리 위로 높이 들어 올립니다.", "a full-body portrait, arms in the air"],
      ]],
      ["동작", [
        ["4-0-23", "Walking forward", "앞으로 걷는", "몸이 향한 쪽으로 걸음을 내딛습니다.", "a full-body portrait, walking forward"],
        ["4-0-24", "Running pose", "달리는 자세", "달리는 순간처럼 팔과 다리를 앞뒤로 벌립니다.", "a full-body portrait, running pose"],
        ["4-0-12", "Jump shot", "점프 사진", "인물이 뛰어올라 두 발이 공중에 뜬 순간을 포착합니다.", "a full-body portrait, jump shot"],
        ["4-0-20", "Dynamic pose", "역동적인 자세", "몸통과 팔다리의 방향에 변화를 주어 움직임이 느껴지게 합니다.", "a full-body portrait, dynamic pose"],
      ]],
    ]],
    ["기본 감정", ["expression", "표정", "감정", "행동", "기본감정"], [
      ["기쁨", [
        ["0-1-0", "Happy", "행복한", "기분이 좋은 인물을 표현합니다. 가벼운 미소와 함께 쓸 수 있습니다.", "a candid portrait, happy"],
        ["0-1-3", "Joyful", "기쁨에 찬", "기쁨이 겉으로 드러나는 인물을 표현합니다.", "a candid portrait, joyful"],
      ]],
      ["놀람·혼란", [
        ["0-1-4", "Surprised", "놀란", "뜻밖의 일을 마주한 순간의 놀람을 표현합니다.", "a candid portrait, surprised"],
        ["0-1-5", "Confused", "혼란스러운", "상황을 이해하기 어려워 망설이는 인물을 표현합니다.", "a candid portrait, confused"],
      ]],
      ["슬픔·분노", [
        ["0-1-2", "Sad", "슬픈", "상실이나 실망으로 가라앉은 감정을 표현합니다.", "a candid portrait, sad"],
        ["0-1-1", "Angry", "화난", "불쾌감이나 분노가 드러나는 인물을 표현합니다.", "a candid portrait, angry"],
      ]],
    ]],
    ["표정", ["행동", "표정", "expression", "감정"], [
      ["평온·친근함", [
        ["4-1-13", "Calm face", "동요 없는 표정", "눈썹과 입가에 힘이 들어가지 않아 주변이 소란해도 차분해 보입니다.", "a pilot with a calm face amid a noisy crowd"],
        ["4-1-7", "Relaxed look", "긴장이 풀린 표정", "턱과 눈가의 힘이 풀리고 얼굴 근육이 느슨해진 모습입니다.", "a traveler with a relaxed look, eyes half closed in the afternoon sun"],
        ["4-1-5", "Calm smile", "잔잔한 미소", "입꼬리를 살짝 올려 조용히 미소 짓습니다.", "a close-up portrait, calm smile"],
        ["4-1-9", "Kind face", "다정한 얼굴", "부드러운 눈길과 입매로 다정함을 드러냅니다.", "a close-up portrait, kind face"],
        ["4-1-8", "Friendly expression", "친근한 표정", "상대에게 말을 걸 듯 열린 시선과 미소를 짓습니다.", "a close-up portrait, friendly expression"],
      ]],
      ["기쁨·웃음", [
        ["4-1-1", "Happy face", "기쁜 표정", "눈매와 입꼬리에 기쁨이 드러나는 얼굴입니다. 웃음의 크기는 따로 정할 수 있습니다.", "a child with a happy face opening a letter from a friend"],
        ["4-1-0", "Big smile", "활짝 웃는 미소", "입꼬리를 크게 올려 활짝 웃습니다.", "a close-up portrait, big smile"],
        ["4-1-4", "Laughing face", "웃는 얼굴", "입을 벌리거나 눈을 접으며 소리 내어 웃는 순간입니다.", "a close-up portrait, laughing face"],
        ["4-1-3", "Excited expression", "들뜬 표정", "눈을 크게 뜨거나 얼굴을 밝히며 기대감을 드러냅니다.", "a close-up portrait, excited expression"],
      ]],
      ["사색·집중", [
        ["4-1-10", "Thoughtful expression", "생각에 잠긴 표정", "생각에 잠겨 시선을 멈추거나 미간을 살짝 좁힙니다.", "a close-up portrait, thoughtful expression"],
        ["4-1-11", "Focused look", "집중한 표정", "시선을 한 대상에 고정해 집중하는 모습을 표현합니다.", "a close-up portrait, focused look"],
        ["4-1-14", "Straight face", "무표정", "웃음이나 감정을 겉으로 드러내지 않는 무표정입니다.", "a close-up portrait, straight face"],
        ["4-1-12", "Serious expression", "진지한 표정", "웃음기 없는 입매와 단단한 시선으로 진지함을 드러냅니다.", "a close-up portrait, serious expression"],
      ]],
      ["걱정·절박함", [
        ["4-1-15", "Concerned", "걱정스러운", "눈썹을 살짝 모으는 등 걱정이 드러나는 표정입니다.", "a close-up portrait, concerned"],
        ["4-1-16", "Troubled", "괴로운", "해결하기 어려운 일을 안고 있는 듯 표정이 어둡습니다.", "a close-up portrait, troubled"],
        ["4-1-17", "Desperate", "절박한", "절박한 마음이 긴장된 눈가와 입매에 드러납니다.", "a close-up portrait, desperate"],
      ]],
    ]],
    ["움직임", ["행동", "움직임", "motion", "동작"], [
      ["정지·안정", [
        ["4-2-1", "Motionless", "꼼짝하지 않는", "바람이나 주변의 움직임 속에서도 피사체의 몸짓이 완전히 멎은 순간입니다.", "a motionless heron above rippling water"],
        ["4-2-2", "Stationary", "한자리에 머무는", "대상의 위치가 고정된 상태입니다. 일부가 움직이는 모습과도 함께 쓸 수 있습니다.", "a stationary bicycle with its rear wheel spinning on a repair stand"],
        ["4-2-3", "Steady", "흔들림 없이 일정한", "이동 중에도 속도나 방향, 카메라의 움직임이 안정적으로 유지됩니다.", "a steady tracking shot alongside a walking violinist"],
      ]],
      ["느리고 부드러운 움직임", [
        ["4-2-6", "Slow motion", "느린 동작", "영상의 시간이 느리게 흐르는 듯 동작의 단계를 강조합니다.", "a dancer in motion, slow motion"],
        ["4-2-5", "Gentle movement", "부드러운 움직임", "가벼운 몸짓처럼 작고 부드러운 움직임을 표현합니다.", "a dancer in motion, gentle movement"],
        ["4-2-7", "Drifting", "떠다니는", "물살이나 바람에 실려 천천히 떠가는 움직임입니다.", "a dancer in motion, drifting"],
        ["4-2-8", "Swaying", "흔들리는", "한쪽에서 다른 쪽으로 번갈아 기울며 흔들립니다.", "a dancer in motion, swaying"],
        ["4-2-9", "Gliding", "미끄러지듯 움직이는", "표면 위나 공중을 미끄러지듯 매끄럽게 나아갑니다.", "a dancer in motion, gliding"],
        ["4-2-12", "Graceful movement", "우아한 움직임", "몸짓의 곡선과 연결이 우아하게 보입니다.", "a dancer in motion, graceful movement"],
      ]],
      ["흐름·리듬", [
        ["4-2-10", "Flowing", "흐르는", "물이나 옷자락처럼 한 방향으로 이어져 흐릅니다.", "a dancer in motion, flowing"],
        ["4-2-11", "Fluid motion", "유연한 움직임", "동작 사이에 끊김이 없이 유연하게 이어집니다.", "a dancer in motion, fluid motion"],
        ["4-2-13", "Smooth transition", "부드러운 전환", "두 자세나 장면이 갑작스러운 변화 없이 이어집니다.", "a dancer in motion, smooth transition"],
        ["4-2-14", "Continuous motion", "연속 동작", "동작이 중간에 멈추지 않고 계속됩니다.", "a dancer in motion, continuous motion"],
        ["4-2-19", "Rhythmic motion", "리드미컬한 움직임", "비슷한 간격을 두고 되풀이되는 움직임입니다.", "a dancer in motion, rhythmic motion"],
        ["4-2-18", "Dynamic flow", "역동적인 흐름", "방향과 세기가 변하면서 동작이 이어집니다.", "a dancer in motion, dynamic flow"],
      ]],
      ["활력", [
        ["4-2-15", "Lively movement", "생기 있는 움직임", "몸짓이 생기 있고 가볍게 튀는 인상을 줍니다.", "a dancer in motion, lively movement"],
        ["4-2-17", "Vibrant activity", "활발한 활동", "장면 곳곳에서 활발한 활동이 동시에 일어납니다.", "a dancer in motion, vibrant activity"],
        ["4-2-16", "Energetic motion", "에너지 넘치는 움직임", "힘이 실린 큰 동작으로 활기를 표현합니다.", "a dancer in motion, energetic motion"],
      ]],
      ["속도", [
        ["4-2-21", "Rapid movement", "재빠른 움직임", "한 대상이 짧은 시간에 빠르게 움직이는 모습을 강조합니다.", "rapid movement of a hummingbird’s wings above a flower"],
        ["4-2-20", "Fast-paced action", "빠르게 전개되는 장면", "추격이나 경기처럼 여러 행동이 빠른 템포로 이어집니다.", "fast-paced action as three cyclists overtake one another on a tight bend"],
        ["4-2-24", "Whirlwind activity", "소용돌이치는 움직임", "여러 움직임이 소용돌이처럼 정신없이 이어집니다.", "a dancer in motion, whirlwind activity"],
      ]],
    ]],
  ]],
  ["스타일·배경", [
    ["표현 스타일", ["style", "화풍", "스타일", "그림", "스타일·배경", "표현스타일"], [
      ["회화·사실 묘사", [
        ["0-8-0", "Realistic", "사실적인", "실제 대상의 비례와 공간 관계에 가까운 모습으로 묘사합니다.", "a coastal village, realistic"],
        ["0-8-8", "Oil painting", "유화", "겹겹이 쌓인 색과 붓 자국, 두꺼운 물감의 질감을 표현할 때 사용합니다.", "a coastal village, oil painting"],
        ["0-8-7", "Watercolor", "수채화", "물에 번지는 안료와 종이의 질감으로 투명하고 부드러운 색면을 표현합니다.", "a coastal village, watercolor"],
        ["sheet-hyperrealistic", "Hyper-realistic", "극사실주의", "피부결이나 표면의 작은 흠까지 또렷하게 묘사해 사실감을 강조합니다.", "a coastal village, hyper-realistic"],
        ["sheet-paintbynumbers", "Paint-by-numbers", "번호에 따라 칠하는 그림", "번호에 맞춰 칸마다 색을 채운 그림처럼 색면을 구획합니다.", "a coastal village, paint-by-numbers"],
        ["sheet-blacklightpainting", "Blacklight painting", "블랙라이트 페인팅", "자외선 조명 아래에서 형광 안료가 빛나는 모습을 표현합니다.", "a coastal village, blacklight painting"],
        ["sheet-photorealistic", "Photorealistic", "사진처럼 사실적인", "실제로 촬영한 사진처럼 빛·재질·원근이 자연스럽게 보이게 합니다.", "a photorealistic portrait in natural window light"],
      ]],
      ["그래픽·애니메이션", [
        ["0-8-4", "Minimalism", "미니멀리즘", "색과 형태, 디테일을 줄이고 핵심 피사체와 여백을 강조합니다.", "a coastal village, minimalism"],
        ["0-8-6", "Pixel art", "픽셀 아트", "눈에 보이는 개별 픽셀의 배치로 윤곽과 색면을 만듭니다.", "a coastal village, pixel art"],
        ["0-8-1", "Animation", "애니메이션", "애니메이션 작품의 한 프레임처럼 캐릭터와 배경을 구성합니다.", "a coastal village, animation"],
        ["sheet-disneystyle", "Disney-style", "디즈니 스타일", "디즈니 애니메이션을 시각적 참고 대상으로 지정합니다. 원하는 시대나 기법을 덧붙일 수 있습니다.", "a Disney-style animated woodland scene"],
        ["sheet-cartoonish", "Cartoonish", "만화풍", "형태와 표정을 과장해 만화처럼 보이게 합니다.", "a coastal village, cartoonish"],
        ["sheet-3d", "3D", "3D 입체", "입체 모델을 렌더링한 듯 부피와 공간감을 표현합니다.", "a coastal village, 3D"],
        ["sheet-comic", "Comic", "만화", "만화책의 장면처럼 윤곽선이나 칸 구성을 활용합니다.", "a coastal village, comic"],
        ["sheet-vintageanimation", "Vintage animation", "빈티지 애니메이션", "옛 애니메이션을 떠올리게 하는 선과 색으로 그립니다.", "a coastal village, vintage animation"],
        ["sheet-manga", "Manga", "만화 스타일", "일본 만화의 선화나 스크린톤 같은 표현을 참고합니다.", "a coastal village, manga"],
        ["sheet-niji", "Niji", "니지 · 애니메이션풍 모델", "애니메이션풍 이미지 생성에 쓰이는 니지 계열 모델을 가리킵니다. 모델 선택 방법은 생성 도구에 따라 다릅니다.", "an anime-style sky city, rendered with a niji model"],
      ]],
      ["상상 속 세계", [
        ["0-8-3", "Fantasy", "판타지", "현실에 없는 생물이나 마법이 존재하는 세계를 그립니다.", "a coastal village, fantasy"],
        ["0-8-5", "Surrealism", "초현실주의", "현실적인 사물을 낯선 관계나 불가능한 장면 속에 배치합니다.", "a coastal village, surrealism"],
        ["0-8-2", "Cyberpunk", "사이버펑크", "첨단 기술과 혼잡한 도시 생활이 공존하는 미래적 세계를 표현합니다.", "a coastal village, cyberpunk"],
      ]],
      ["사진·인화", [
        ["sheet-film", "Film", "영화 필름", "필름으로 촬영한 장면의 색감이나 입자감을 참고합니다.", "a coastal village on color film, subtle grain"],
        ["sheet-cyanotype", "Cyanotype", "시아노타이프 · 청사진 인화", "감광 인화 기법인 시아노타이프처럼 짙은 청색과 밝은 실루엣으로 표현합니다.", "a coastal village, cyanotype"],
      ]],
      ["그래픽·공공 미술", [
        ["sheet-posterart", "Poster art", "포스터 아트", "제목과 주요 형상이 한눈에 읽히는 포스터처럼 구성합니다.", "a coastal village, poster art"],
        ["sheet-graffiti", "Graffiti", "그래피티", "벽면에 스프레이나 마커로 그린 글씨와 그림을 표현합니다.", "a coastal village, graffiti"],
      ]],
      ["공예·입체", [
        ["sheet-sculpture", "Sculpture", "조각", "깎거나 빚은 입체 작품처럼 부피와 재료를 드러냅니다.", "a coastal village, sculpture"],
        ["sheet-tapestry", "Tapestry", "태피스트리", "색실을 짜서 그림을 만든 직물처럼 표현합니다.", "a coastal village, tapestry"],
        ["sheet-crossstitch", "Cross stitch", "십자수", "X자 모양의 바늘땀이 격자 위에 그림을 이루게 합니다.", "a coastal village, cross stitch"],
      ]],
      ["인쇄·판화", [
        ["sheet-ukiyoe", "Ukiyo-e", "우키요에", "일본 우키요에의 평평한 색면과 윤곽선을 참고합니다.", "a coastal village, ukiyo-e"],
        ["sheet-blockprint", "Block print", "볼록판 인쇄", "판에 잉크를 묻혀 찍은 듯 색면과 판 자국을 살립니다.", "a coastal village, block print"],
        ["sheet-risograph", "Risograph", "리소그래프", "리소 인쇄처럼 별색 잉크가 겹치거나 판이 조금 어긋난 질감을 냅니다.", "a coastal village, risograph"],
      ]],
      ["민속 미술", [
        ["sheet-folkart", "Folk art", "민속 예술", "특정 공동체의 민속 미술을 참고합니다. 지역이나 매체를 함께 적으면 더 구체적입니다.", "a coastal village, folk art"],
      ]],
    ]],
    ["작가·스튜디오", ["artist", "작가", "화가", "사진작가", "스튜디오", "스타일·배경", "작가·스튜디오"], [
      ["애니메이션", [
        ["0-0-0", "Studio Ghibli", "스튜디오 지브리", "일본 애니메이션 제작사 스튜디오 지브리의 작품을 시각적 참고로 지정합니다.", "a visual reference board inspired by Studio Ghibli"],
        ["0-0-2", "Pixar", "픽사", "애니메이션 제작사 픽사의 작품을 캐릭터와 장면 연출의 참고로 지정합니다.", "a visual reference board inspired by Pixar"],
      ]],
      ["회화·일러스트", [
        ["0-0-4", "Jean Giraud", "장 지로", "뫼비우스라는 필명으로도 알려진 장 지로의 만화와 일러스트를 참고합니다.", "a visual reference board inspired by Jean Giraud"],
        ["0-0-5", "Syd Mead", "시드 미드", "시드 미드의 미래적 운송수단이나 환경 디자인을 참고합니다.", "a visual reference board inspired by Syd Mead"],
        ["0-0-6", "Van Gogh", "반 고흐", "빈센트 반 고흐의 회화를 참고합니다. 선명한 붓 자국처럼 원하는 특징을 덧붙일 수 있습니다.", "a visual reference board inspired by Van Gogh"],
      ]],
      ["사진작가", [
        ["0-0-1", "Alessio Albi", "알레시오 알비", "사진가 알레시오 알비의 인물 사진을 참고합니다.", "a visual reference board inspired by Alessio Albi"],
        ["0-0-3", "Alfred Eisenstaedt", "앨프리드 아이젠스타트", "사진가 앨프리드 아이젠스타트의 보도·인물 사진을 참고합니다.", "a visual reference board inspired by Alfred Eisenstaedt"],
      ]],
    ]],
    ["색상·배색", ["color", "색상", "컬러", "색채", "스타일·배경", "색상·배색"], [
      ["배색", [
        ["0-2-3", "Monochrome", "단색조", "한 가지 색상 안에서 밝기와 채도 차이로 형태를 구분합니다.", "an editorial still life, monochrome"],
        ["0-2-2", "Complementary", "보색", "색상환에서 마주 보는 색을 짝지어 두 색이 서로 돋보이게 합니다.", "an editorial still life, complementary"],
        ["sheet-colorful", "Colorful", "다채로운", "여러 색을 폭넓게 사용해 다채로운 화면을 만듭니다.", "an editorial still life, colorful"],
        ["sheet-twotoned", "Two-tone palette", "두 가지 색으로 짠 배색", "두 가지 색조로 팔레트를 제한합니다.", "an editorial still life, two-tone palette"],
      ]],
      ["색상", [
        ["0-2-0", "Pastel red", "파스텔 빨강", "흰 기운이 섞인 연한 빨강을 주조색이나 포인트로 씁니다.", "an editorial still life, pastel red"],
        ["0-2-1", "Dark blue", "짙은 파랑", "명도가 낮고 깊은 파랑을 지정합니다.", "an editorial still life, dark blue"],
        ["sheet-millennialpink", "Millennial pink", "밀레니얼 핑크", "부드럽고 탁한 연분홍을 색상 기준으로 삼습니다.", "an editorial still life, millennial pink"],
        ["sheet-acidgreen", "Acid green", "애시드 그린", "노랑 기운이 강한 선명한 연두색을 지정합니다.", "an editorial still life, acid green"],
        ["sheet-canaryyellow", "Canary yellow", "카나리아 옐로", "카나리아 깃털처럼 밝고 선명한 노란색을 지정합니다.", "an editorial still life, canary yellow"],
        ["sheet-peach", "Peach", "복숭아색", "분홍과 연한 주황 사이의 복숭아색을 지정합니다.", "an editorial still life, peach"],
        ["sheet-mauve", "Mauve", "모브색", "회색이나 분홍 기운이 도는 연보라색을 지정합니다.", "an editorial still life, mauve"],
        ["sheet-ebony", "Ebony", "흑단색", "흑단을 떠올리는 짙은 흑갈색 또는 검정 계열을 지정합니다.", "an editorial still life, ebony"],
      ]],
      ["선명한 색감", [
        ["0-2-5", "Vibrant gradient", "생동감 있는 그라데이션", "선명한 색들이 단계 없이 서로 이어지게 합니다.", "an editorial still life, vibrant gradient"],
        ["0-2-4", "Neon colors", "네온 컬러", "네온사인처럼 강렬하고 밝은 색을 배치합니다.", "an editorial still life, neon colors"],
        ["sheet-dayglo", "Fluorescent colors", "형광색", "형광 잉크처럼 눈에 띄는 고채도 색을 사용합니다.", "an editorial still life, fluorescent colors"],
      ]],
      ["채도", [
        ["sheet-desaturated", "Desaturated", "채도를 낮춘", "장면의 색을 회색 쪽으로 빼는 처리입니다. 약하게 적용하거나 거의 흑백까지 낮출 수 있습니다.", "a nearly desaturated street scene with only a trace of red in the signs"],
        ["3-0-4", "Muted colors", "차분하게 누른 색감", "먼지 낀 장밋빛이나 회녹색처럼 강도가 낮은 색으로 팔레트를 구성합니다.", "a still life in muted colors, dusty rose linen beside a sage-green bowl"],
      ]],
      ["명도", [
        ["sheet-bright", "Bright", "밝은 색감", "명도가 높은 색을 써서 화면을 환하게 만듭니다.", "an editorial still life, bright"],
      ]],
      ["색조·팔레트", [
        ["sheet-pastel", "Pastel", "파스텔", "흰색이 섞인 듯 옅고 부드러운 색들을 사용합니다.", "an editorial still life, pastel"],
        ["sheet-neutral", "Neutral", "중성색", "회색·베이지처럼 특정 색의 기운이 적은 팔레트를 사용합니다.", "an editorial still life, neutral"],
        ["sheet-greentinted", "Green tinted", "초록빛을 띤", "화면 전체나 특정 표면에 초록 기운을 더합니다.", "an editorial still life, green tinted"],
      ]],
    ]],
    ["분위기", ["atmosphere", "분위기", "감성", "무드", "스타일·배경"], [
      ["평온·온기", [
        ["0-11-0", "Serene", "마음이 평온해지는", "화면을 보는 사람이 편안함을 느끼도록 여백과 균형을 살립니다.", "a serene lake with a single boat reflected in pale morning light"],
        ["0-11-12", "Tranquil", "인기척 없이 고요한", "움직임과 소리가 거의 느껴지지 않는 장소의 정적을 강조합니다.", "a tranquil courtyard before the first footsteps of the day"],
        ["0-11-6-1", "Cozy", "아늑한", "작은 실내나 따뜻한 불빛처럼 아늑한 느낌을 냅니다.", "a quiet lakeside at dawn, cozy"],
        ["0-11-7", "Nostalgic", "향수를 불러일으키는", "과거를 떠올릴 때의 그리움과 정겨움을 표현합니다.", "a quiet lakeside at dawn, nostalgic"],
        ["sheet-sedate", "Sedate", "차분하고 절제된", "색과 몸짓이 절제되고 장면의 템포가 느긋하게 느껴집니다.", "a sedate hotel lounge in muted brown, guests reading in armchairs"],
        ["sheet-calm", "Calm", "소란이 가라앉은", "긴장이나 소동이 잦아든 장면의 상태를 표현합니다.", "a calm harbor after the storm, boats resting against the pier"],
      ]],
      ["밝고 유쾌한", [
        ["0-11-2", "Radiant mood", "환희가 느껴지는 분위기", "사람들의 표정과 몸짓에서 기쁨이 장면 전체로 번지는 느낌입니다.", "a radiant mood at a reunion, friends laughing with their arms around each other"],
        ["0-11-5", "Whimsical", "기발하고 장난스러운", "뜻밖의 소품이나 장난스러운 형태로 유쾌한 상상을 불러옵니다.", "a quiet lakeside at dawn, whimsical"],
      ]],
      ["몽환·신비", [
        ["0-11-4", "Dreamlike", "꿈처럼 이어지는", "현실에서 함께 있기 어려운 장소나 사건이 자연스럽게 연결되는 느낌입니다.", "a dreamlike hallway opening directly onto a moonlit ocean"],
        ["0-11-8", "Ethereal", "가볍고 아스라한", "옅은 빛과 희미한 윤곽으로 손에 잡히지 않을 듯한 인상을 냅니다.", "an ethereal veil floating in pale light above a dancer"],
        ["0-11-1", "Mystical", "숨은 힘이 느껴지는", "의식이나 상징을 통해 신비한 힘이 작용하는 듯한 인상을 줍니다.", "a mystical shrine ringed with glowing symbols in a forest"],
        ["0-11-11", "Otherworldly", "다른 세계처럼 낯선", "익숙한 풍경에서 벗어난 형태와 색으로 낯선 세계를 표현합니다.", "an otherworldly plain of violet stone beneath two suns"],
      ]],
      ["긴장·어둠", [
        ["0-11-6-0", "Epic", "장대한", "거대한 규모나 극적인 전개가 느껴지게 합니다.", "a quiet lakeside at dawn, epic"],
        ["0-11-10", "Suspenseful", "긴장감 넘치는", "다음 순간에 무슨 일이 일어날지 모르는 긴장을 만듭니다.", "a quiet lakeside at dawn, suspenseful"],
        ["0-11-9", "Haunting", "으스스한 여운이 남는", "장면을 떠난 뒤에도 떠오르는 애잔함이나 으스스함을 담습니다.", "a haunting image of a single lit window in an abandoned hotel"],
        ["0-11-3", "Gloomy", "음울한", "빛과 정서가 가라앉은 우울한 분위기를 표현합니다.", "a quiet lakeside at dawn, gloomy"],
        ["sheet-darkmood", "Dark mood", "어두운 분위기", "어둡고 무거운 감정이 장면을 지배하게 합니다.", "a quiet lakeside at dawn, dark mood"],
      ]],
      ["활기·소란", [
        ["sheet-vibrant", "Vibrant", "생동감 있는", "장면 전체에 생동감과 활기가 느껴지게 합니다.", "a quiet lakeside at dawn, vibrant"],
        ["sheet-raucous", "Raucous", "시끌벅적한", "군중의 소리와 움직임이 뒤섞인 듯 떠들썩하게 연출합니다.", "a quiet lakeside at dawn, raucous"],
        ["sheet-energetic", "Energetic", "활기찬", "자세와 장면 배치에서 강한 활력이 느껴지게 합니다.", "a quiet lakeside at dawn, energetic"],
      ]],
      ["절제·대비", [
        ["sheet-stark", "Stark", "극명한", "장식이 적고 요소 사이의 대비가 두드러지는 인상을 줍니다.", "a quiet lakeside at dawn, stark"],
      ]],
    ]],
    ["미감", ["행동", "세련", "스타일", "우아함", "스타일·배경"], [
      ["우아함·품격", [
        ["4-3-0", "Refined elegance", "세련된 우아함", "장식을 절제하고 균형을 맞춰 우아한 인상을 줍니다.", "an editorial fashion photograph, refined elegance"],
        ["4-3-3", "Classy design", "품격 있는 디자인", "형태와 재료 선택에서 품격이 느껴지게 합니다.", "an editorial fashion photograph, classy design"],
        ["4-3-4", "Tasteful aesthetics", "감각적인 미학", "색과 소품을 조화롭게 골라 안목이 느껴지게 합니다.", "an editorial fashion photograph, tasteful aesthetics"],
        ["4-3-13", "Cultured presentation", "교양 있는 연출", "전시나 응접 공간처럼 교양 있고 격식을 갖춘 연출을 합니다.", "an editorial fashion photograph, cultured presentation"],
      ]],
      ["단정함", [
        ["4-3-1", "Polished appearance", "세련된 외모", "옷매무새나 마감이 빈틈없이 정돈된 인상을 줍니다.", "an editorial fashion photograph, polished appearance"],
        ["4-3-19", "Well-groomed visuals", "단정한 모습", "머리와 복장이 잘 손질되어 단정해 보이게 합니다.", "an editorial fashion photograph, well-groomed visuals"],
        ["4-3-12", "Dapper aesthetics", "말쑥한 미감", "재단이 잘된 옷을 차려입은 듯 말쑥하게 연출합니다.", "an editorial fashion photograph, dapper aesthetics"],
        ["4-3-16", "Debonair look", "멋스럽고 여유로운 인상", "몸가짐과 옷차림에서 멋스럽고 여유로운 태도를 드러냅니다.", "an editorial fashion photograph, debonair look"],
      ]],
      ["패션·트렌드", [
        ["4-3-7", "Sleek lines", "매끈한 선", "매끄럽고 간결하게 이어지는 선을 강조합니다.", "an editorial fashion photograph, sleek lines"],
        ["4-3-2", "Chic style", "간결하고 세련된 스타일", "적은 수의 색과 잘 고른 소품으로 세련미를 냅니다.", "a chic style built around a black jacket and a single silver pin"],
        ["4-3-5", "Stylish presentation", "멋스러운 연출", "색·의상·소품 선택이 멋스럽게 어우러지도록 합니다.", "an editorial fashion photograph, stylish presentation"],
        ["4-3-6", "Fashionable look", "유행을 따른 옷차림", "특정 시기에 유행한 실루엣이나 액세서리를 입은 모습을 표현합니다.", "a fashionable look from the 1980s, with broad shoulders and oversized sunglasses"],
        ["4-3-9", "Trendy composition", "트렌디한 구도", "동시대의 광고나 화보를 연상시키는 화면 배치를 사용합니다.", "an editorial fashion photograph, trendy composition"],
      ]],
      ["고급스러움", [
        ["4-3-14", "Upscale design", "고급스러운 디자인", "정교한 마감과 재료로 고급 제품이나 공간의 인상을 냅니다.", "an editorial fashion photograph, upscale design"],
        ["4-3-17", "Posh appearance", "고급스러운 외모", "고급스럽게 차려입은 듯한 외관을 표현합니다.", "an editorial fashion photograph, posh appearance"],
        ["4-3-10", "Posh details", "고급스러운 디테일", "손잡이·단추·몰딩 등 작은 부위에 고급스러운 장식을 넣습니다.", "an editorial fashion photograph, posh details"],
        ["4-3-11", "Swanky ambiance", "화려한 분위기", "화려하게 꾸민 고급 공간의 분위기를 표현합니다.", "an editorial fashion photograph, swanky ambiance"],
        ["4-3-15", "Ritzy style", "호화로운 스타일", "보석이나 반짝이는 장식처럼 호화로운 요소를 강조합니다.", "an editorial fashion photograph, ritzy style"],
        ["4-3-8", "Glamorous appearance", "화려한 외모", "빛나는 의상과 극적인 연출로 시선을 끄는 외모를 표현합니다.", "an editorial fashion photograph, glamorous appearance"],
      ]],
    ]],
    ["장소·배경", ["space", "장소", "공간", "배경", "스타일·배경", "장소·배경"], [
      ["일상 공간", [
        ["0-3-1", "Photo studio", "사진 스튜디오", "조명과 배경지를 갖춘 촬영 스튜디오를 배경으로 삼습니다.", "a lone traveler, photo studio"],
        ["0-3-0-0", "Park", "공원", "산책로나 잔디가 있는 공공 녹지에 장면을 놓습니다.", "a lone traveler, park"],
        ["0-3-0-1", "Forest", "숲", "나무가 밀집한 숲속을 배경으로 삼습니다.", "a lone traveler, forest"],
        ["0-3-5", "Underwater", "수중", "수면 아래에 피사체를 놓고 물속의 공간감을 표현합니다.", "a lone traveler, underwater"],
      ]],
      ["도시·미래", [
        ["0-3-0-2", "City", "도시", "건물과 거리가 밀집한 도시를 배경으로 삼습니다.", "a lone traveler, city"],
        ["0-3-2", "Cyberpunk cityscape", "사이버펑크 도시 풍경", "첨단 기술과 네온 간판이 뒤섞인 미래 도시를 묘사합니다.", "a lone traveler, cyberpunk cityscape"],
        ["0-3-3", "Futuristic landscape", "미래적 풍경", "미래의 건축이나 지형이 펼쳐진 풍경을 만듭니다.", "a lone traveler, futuristic landscape"],
      ]],
      ["암울한 세계", [
        ["0-3-6", "Dystopian city", "디스토피아 도시", "감시나 통제가 느껴지는 암울한 도시를 배경으로 삼습니다.", "a lone traveler, dystopian city"],
        ["0-3-4", "Post-apocalyptic ruins", "종말 이후의 폐허", "문명이 붕괴한 뒤 남은 폐허를 배경으로 삼습니다.", "a lone traveler, post-apocalyptic ruins"],
      ]],
      ["실내·야외", [
        ["sheet-indoors", "Indoors", "실내", "천장과 벽으로 둘러싸인 실내에 장면을 배치합니다.", "a lone traveler, indoors"],
        ["sheet-outdoors", "Outdoors", "야외", "건물 밖의 열린 공간에 장면을 배치합니다.", "a lone traveler, outdoors"],
      ]],
      ["우주·가상 세계", [
        ["sheet-onthemoon", "On the Moon", "달 위", "달 표면의 분화구와 지평선을 배경으로 삼습니다.", "a lone traveler, on the Moon"],
        ["sheet-innarnia", "In Narnia", "나니아에서", "판타지 세계 나니아를 장면의 무대로 지정합니다.", "a lone traveler, in Narnia"],
      ]],
      ["자연 지형·생태", [
        ["sheet-tundra", "Tundra", "툰드라", "키 작은 식생이 펼쳐지는 추운 툰드라 지대를 묘사합니다.", "a lone traveler, tundra"],
        ["sheet-saltsea", "Sea", "바다", "염수가 펼쳐진 바다를 장면의 배경으로 삼습니다.", "a ferry crossing the open sea"],
        ["sheet-jungle", "Jungle", "정글", "초목과 덩굴이 무성한 열대 숲을 배경으로 삼습니다.", "a lone traveler, jungle"],
        ["sheet-desert", "Desert", "사막", "모래나 암석이 드러난 건조 지대를 배경으로 삼습니다.", "a lone traveler, desert"],
        ["sheet-mountain", "Mountain", "산", "산봉우리나 비탈 등 고도 차가 큰 지형에 장면을 배치합니다.", "a lone traveler, mountain"],
        ["sheet-cloudforest", "Cloud forest", "운무림", "안개가 자주 걸리는 산지의 운무림을 묘사합니다.", "a lone traveler, cloud forest"],
      ]],
      ["날씨·환경", [
        ["3-0-18", "Misty environments", "안개 낀 환경", "안개 때문에 먼 배경의 대비가 낮아지는 공간을 표현합니다.", "a misty valley with distant hills fading into fog"],
      ]],
    ]],
    ["스케치 기법", ["스타일·배경", "스케치기법"], [
      ["선·윤곽", [
        ["sheet-doodle", "Doodle", "낙서화", "낙서하듯 짧고 자유로운 선으로 형태를 잡습니다.", "a playful doodle of a cat in the margin"],
        ["sheet-continuousline", "Continuous line", "이어 그리기", "선을 끊지 않고 이어서 대상의 윤곽과 형태를 그립니다.", "a continuous line drawing of a hand"],
        ["sheet-loosegestural", "Loose gestural", "자유로운 제스처 드로잉", "빠르고 자유로운 선으로 인물의 자세와 움직임을 잡습니다.", "a loose gestural drawing of a dancer"],
        ["sheet-blindcontour", "Blind contour", "블라인드 컨투어", "종이를 보지 않고 대상을 관찰하며 윤곽을 따라 그립니다.", "a blind contour drawing of a shoe"],
      ]],
      ["드로잉 재료", [
        ["sheet-pencilsketch", "Pencil sketch", "연필 스케치", "연필의 선 굵기와 해칭으로 형태와 명암을 잡습니다.", "a pencil sketch of a folded scarf"],
        ["sheet-charcoalsketch", "Charcoal sketch", "목탄 스케치", "목탄의 굵은 선과 문질러 번진 면으로 명암을 잡습니다.", "a charcoal sketch of a face in side light"],
      ]],
      ["관찰·명암 연습", [
        ["sheet-lifedrawing", "Life drawing", "인체 사생", "실제 모델을 관찰하며 인체의 비례와 자세를 그리는 사생입니다.", "a life drawing of a seated model"],
        ["sheet-valuestudy", "Value study", "명암 연구", "색보다 밝고 어두운 면의 관계를 단순화해 살펴보는 습작입니다.", "a grayscale value study of a folded sheet"],
      ]],
    ]],
    ["시대", ["스타일·배경", "시대"], [
      ["역사적 시기", [
        ["sheet-1700s", "1700s", "1700년대", "18세기 무렵을 의도하면 18th century, 1700~1709년을 의도하면 정확한 연도 범위를 덧붙입니다.", "a street market in London in 1705"],
        ["sheet-1800s", "1800s", "1800년대", "19세기 무렵을 의도하면 19th century, 1800~1809년을 의도하면 정확한 연도 범위를 덧붙입니다.", "a tailor’s workshop in Paris in 1805"],
        ["sheet-1900s", "1900s", "1900년대", "20세기 전체와 첫 10년으로 모두 읽힐 수 있습니다. 1900~1909년을 뜻한다면 연도 범위를 함께 적습니다.", "a railway station in 1905"],
      ]],
      ["20세기 연대", [
        ["sheet-1980s", "1980s", "1980년대", "1980~1989년의 복식·소품·거리 풍경을 참고합니다.", "a 1980s record shop with cassette displays"],
      ]],
    ]],
  ]],
  ["연출 지시어", [
    ["장식·디테일", ["명령/장식", "장식", "꾸미기", "연출지시어", "장식·디테일"], [
      ["장식·강조", [
        ["1-5-0-2", "Decorated with", "~로 장식한", "장식의 종류를 뒤에 붙입니다. 꽃·리본처럼 대상에 더할 요소를 지정할 때 씁니다.", "a doorway decorated with paper flowers"],
        ["1-5-0-1", "Ornamented with", "장식물을 더한", "새김이나 장식 문양처럼 격식 있는 장식 요소를 연결합니다.", "a bronze frame ornamented with vines"],
        ["1-5-0-3", "Embellished with", "화려하게 꾸민", "기존 형태에 덧붙일 장식 디테일을 연결합니다.", "a bodice embellished with glass beads"],
        ["1-5-2-0", "Accented with", "~로 포인트를 준", "전체에서 포인트가 될 색이나 작은 장식을 연결합니다.", "a black vase accented with gold"],
        ["1-5-2-1", "Highlighted with", "강조한", "색이나 재료로 도드라지게 할 부분을 연결합니다.", "a contour map highlighted with red ink"],
      ]],
      ["가장자리", [
        ["1-5-3-0", "Bordered by", "~로 테두리를 두른", "테두리를 이루는 선이나 무늬를 뒤에 적습니다.", "a print bordered by a thin blue line"],
        ["1-5-1", "Trimmed with", "가장자리를 꾸민", "가장자리를 마감할 띠·레이스·재료를 연결합니다.", "a coat trimmed with velvet"],
        ["1-5-3-1", "Fringed with", "~로 술 장식을 단", "가장자리에 늘어지는 술이나 장식의 재료를 연결합니다.", "a shawl fringed with silk tassels"],
      ]],
      ["분포·무늬", [
        ["1-5-3-2", "Studded with", "~을 촘촘히 박은", "표면에 박힌 징이나 보석을 연결합니다.", "a leather collar studded with brass rivets"],
        ["1-5-3-3", "Dotted with", "점점이 놓인", "표면에 점처럼 흩어질 작은 요소를 연결합니다.", "a meadow dotted with poppies"],
        ["1-5-4", "Sprinkled with", "흩뿌린", "가루나 작은 조각을 가볍게 흩뿌린 모습을 더합니다.", "a cake sprinkled with lemon zest"],
        ["1-5-5", "Patterned with", "무늬를 넣은", "반복해서 넣을 패턴이나 무늬를 연결합니다.", "a rug patterned with blue diamonds"],
      ]],
      ["직물", [
        ["1-5-6", "Woven with", "엮어 짠", "직물을 짤 때 함께 엮어 넣은 실이나 섬유를 연결합니다.", "a tapestry woven with gold thread"],
        ["1-5-7", "Embroidered with", "수를 놓은", "천 위에 실로 수놓을 무늬를 연결합니다.", "a cuff embroidered with tiny daisies"],
      ]],
    ]],
    ["강조·스타일 참조", ["명령/강조", "강조", "명령", "연출지시어", "강조·스타일참조"], [
      ["강조·집중", [
        ["1-6-0-0", "Highlighting", "~을 돋보이게 하는", "빛·색·구도로 관람자의 시선이 머물 요소를 지정합니다.", "a portrait highlighting the red stitching on a dark coat"],
        ["1-6-0-2", "Focusing on", "~에 초점을 맞춰", "구도나 묘사의 중심이 될 대상을 뒤에 적습니다.", "an editorial illustration focusing on the floral embroidery"],
        ["1-6-1-3", "Emphasizing the role of", "역할을 강조하는", "장면에서 특정 대상이 하는 역할을 부각합니다.", "an illustration emphasizing the role of water in the village"],
      ]],
      ["활용·결합", [
        ["1-6-1-0", "Creatively using", "창의적으로 사용하는", "재료나 기법을 색다른 용도로 사용하는 연출입니다.", "a collage creatively using scraps of old maps"],
        ["1-6-1-2", "Uniquely applying", "독특하게 적용하는", "특정 기법을 적용할 대상이나 방식에 변화를 줍니다.", "a poster uniquely applying embroidery to lettering"],
        ["1-6-1-1", "Cleverly incorporating", "영리하게 녹여 내는", "배경이나 무늬 속에 다른 요소가 어우러지게 넣습니다.", "a portrait cleverly incorporating leaves into the hairstyle"],
        ["1-6-2", "Innovatively combining", "혁신적으로 결합하는", "서로 다른 재료나 시각적 요소를 새롭게 결합합니다.", "a sculpture innovatively combining glass and woven fabric"],
      ]],
      ["감정·분위기", [
        ["1-6-3-0", "Evoking the feeling of", "느낌을 불러일으키는", "장면을 통해 떠올리게 할 감정이나 경험을 연결합니다.", "a landscape evoking the feeling of returning home"],
        ["1-6-3-1", "Conveying the mood of", "분위기를 전달하는", "그림 전체에서 전달하고 싶은 분위기를 뒤에 적습니다.", "a still life conveying the mood of a winter morning"],
      ]],
      ["스타일·기법", [
        ["1-6-3-2", "Mimicking the style of", "스타일을 모방하는", "참고 작품의 선이나 색 등 스타일을 가깝게 따릅니다.", "a map mimicking the style of a woodcut"],
        ["1-6-4-0", "Emulating the look of", "외관을 재현하는", "참고 대상에서 보이는 전체적인 외관을 재현하려 할 때 씁니다.", "a print emulating the look of folded linen"],
        ["1-6-4-2", "Echoing the technique of", "기법을 연상시키는", "참고 작품의 붓질이나 인쇄 방식처럼 특정 기법을 빌립니다.", "a landscape echoing the technique of drypoint etching"],
      ]],
      ["참조·헌사", [
        ["1-6-4-1", "Inspired by", "영감을 받은", "작품의 발상이 된 대상이나 장면을 연결합니다.", "an illustration inspired by tide pools"],
        ["1-6-5-1", "Referencing the iconic", "상징적인 요소를 참조하는", "널리 알려진 디자인이나 장면의 구체적인 특징을 인용합니다.", "a poster referencing the iconic silhouette of the Eiffel Tower"],
        ["1-6-5-0", "Paying homage to", "경의를 표하는", "존경을 담아 기릴 작품·작가·시각적 전통을 연결합니다.", "a cityscape paying homage to early silent cinema"],
      ]],
    ]],
  ]],
  ["재질", [
    ["재질 프리셋", ["재질", "재질프리셋", "material", "소재", "재료"], [
      ["직물", [
        ["2-0-3", "Fabric", "천", "실을 짜거나 엮은 천의 조직과 주름을 표현합니다.", "a sculptural object, fabric"],
        ["2-0-5", "Linen", "리넨", "아마 섬유로 짠 리넨 특유의 불규칙한 실결을 살립니다.", "a sculptural object, linen"],
        ["2-0-6", "Denim", "데님", "데님 원단의 촘촘한 사선 조직을 드러냅니다.", "a sculptural object, denim"],
        ["2-0-0", "Silk", "실크", "비단의 가는 실결과 부드럽게 흐르는 광택을 표현합니다.", "a sculptural object, silk"],
        ["2-0-1", "Velvet", "벨벳", "짧은 털이 촘촘히 서서 방향에 따라 명암이 달라지는 벨벳을 표현합니다.", "a sculptural object, velvet"],
        ["2-0-4", "Wool", "울", "양모 섬유의 포슬포슬한 표면을 표현합니다.", "a sculptural object, wool"],
      ]],
      ["천연 소재", [
        ["2-0-2", "Fur", "모피", "겹쳐 난 털의 길이와 방향을 드러냅니다.", "a sculptural object, fur"],
        ["2-0-7", "Leather", "가죽", "가죽의 잔주름과 모공 같은 표면 결을 표현합니다.", "a sculptural object, leather"],
        ["2-0-8", "Paper", "종이", "얇은 종이의 섬유질과 접힌 자국을 표현합니다.", "a sculptural object, paper"],
        ["2-0-15", "Wooden", "나무 재질", "목재의 나뭇결과 옹이가 보이도록 합니다.", "a sculptural object, wooden"],
      ]],
      ["성형 소재", [
        ["2-0-9", "Wax", "왁스", "밀랍처럼 매끈하거나 살짝 반투명한 표면을 표현합니다.", "a sculptural object, wax"],
        ["2-0-11", "Resin", "수지", "틀에 부어 굳힌 수지의 형태와 표면을 표현합니다.", "a sculptural object, resin"],
        ["2-0-10", "Plastic", "플라스틱", "성형한 플라스틱의 균일한 표면을 표현합니다.", "a sculptural object, plastic"],
        ["2-0-12", "Rubber", "고무", "눌리거나 휘는 탄성 있는 고무 재료를 표현합니다.", "a sculptural object, rubber"],
      ]],
      ["도자기·석재", [
        ["2-0-16", "Ceramic", "도자기", "흙을 빚어 구운 도자기의 표면을 표현합니다.", "a sculptural object, ceramic"],
        ["2-0-13", "Porcelain", "자기", "치밀하고 고운 흰 바탕의 자기를 묘사합니다.", "a sculptural object, porcelain"],
        ["2-0-17", "Stone", "돌", "천연석의 입자나 돌결을 살립니다.", "a sculptural object, stone"],
        ["2-0-18", "Concrete", "콘크리트", "콘크리트의 회색 바탕과 골재 흔적을 표현합니다.", "a sculptural object, concrete"],
      ]],
      ["금속·신소재", [
        ["2-0-19", "Metallic", "금속성", "빛을 금속처럼 반사하는 외관을 만듭니다. 금속 종류는 따로 지정할 수 있습니다.", "a sculptural object, metallic"],
        ["2-0-21", "Titanium", "티타늄", "티타늄을 소재로 지정하고 연마나 착색 등 원하는 마감을 덧붙입니다.", "a sculptural object, titanium"],
        ["2-0-22", "Graphene", "그래핀", "탄소 원자가 벌집 모양 격자를 이루는 얇은 층을 도식화할 때 쓸 수 있습니다.", "a sculptural object, graphene"],
      ]],
      ["유리·보석", [
        ["2-0-14", "Glass", "유리", "유리의 투과와 반사, 가장자리의 두께를 표현합니다.", "a sculptural object, glass"],
        ["2-0-20", "Diamond", "다이아몬드", "다이아몬드의 절단면에서 꺾이고 반짝이는 빛을 표현합니다.", "a sculptural object, diamond"],
      ]],
    ]],
    ["질감", ["광원효과", "질감", "texture", "촉감", "재질"], [
      ["부드러운 소재", [
        ["3-1-1", "Soft cotton", "부드러운 면", "면섬유가 부드럽고 포근하게 드러나는 천을 묘사합니다.", "a macro material study, soft cotton"],
        ["3-1-0", "Smooth silk", "매끄러운 실크", "매끄러운 비단에 길게 이어지는 하이라이트를 표현합니다.", "a macro material study, smooth silk"],
        ["3-1-9", "Soft leather", "부드러운 가죽", "유연한 가죽이 접힐 때 생기는 부드러운 주름을 표현합니다.", "a macro material study, soft leather"],
        ["3-1-12", "Textured fabric", "질감 있는 천", "실의 굵기와 조직이 눈에 띄는 천을 묘사합니다.", "a macro material study, textured fabric"],
      ]],
      ["매끈한 표면", [
        ["3-1-6", "Smooth wood", "매끄러운 나무", "손질한 목재의 매끄러운 표면에 나뭇결을 남깁니다.", "a macro material study, smooth wood"],
        ["3-1-3", "Sleek plastic", "매끈한 플라스틱", "이음매가 적고 매끈한 플라스틱 표면을 표현합니다.", "a macro material study, sleek plastic"],
        ["3-1-2", "Polished marble", "광택을 낸 대리석", "연마한 대리석의 반사와 돌무늬를 함께 드러냅니다.", "a macro material study, polished marble"],
        ["3-1-4", "Shiny metal", "빛나는 금속", "금속 면에 밝은 반사광이 맺히게 합니다.", "a macro material study, shiny metal"],
        ["3-1-8", "Frosted glass", "반투명 유리", "빛이 퍼져 반대편 윤곽이 흐려지는 무광 유리를 표현합니다.", "a macro material study, frosted glass"],
        ["3-1-7", "Matte paper", "무광 종이", "광택이 적어 반사가 눈에 띄지 않는 종이를 표현합니다.", "a macro material study, matte paper"],
      ]],
      ["거친 표면", [
        ["3-1-5", "Fine sand", "고운 모래", "고운 모래알이 촘촘하게 쌓인 표면을 표현합니다.", "a macro material study, fine sand"],
        ["3-1-11", "Coarse sandpaper", "거친 사포", "굵은 연마 입자가 돌출된 사포의 표면을 표현합니다.", "a macro material study, coarse sandpaper"],
        ["3-1-16", "Gritty concrete", "거친 콘크리트", "모래와 골재가 느껴지는 거친 콘크리트입니다.", "a macro material study, gritty concrete"],
        ["3-1-10", "Rough stone", "거친 돌", "울퉁불퉁하고 불규칙한 돌의 표면을 묘사합니다.", "a macro material study, rough stone"],
        ["3-1-15", "Jagged rocks", "뾰족한 바위", "끝이 날카롭고 각진 바위들이 맞물린 모습을 만듭니다.", "a macro material study, jagged rocks"],
        ["3-1-20", "Prickly thorns", "가시돋친 가시", "뾰족한 가시가 겉으로 솟은 표면을 묘사합니다.", "a macro material study, prickly thorns"],
      ]],
      ["풍화·부식", [
        ["3-1-13", "Weathered wood", "풍화된 나무", "햇빛과 비를 맞아 색이 바래고 결이 드러난 나무입니다.", "a macro material study, weathered wood"],
        ["3-1-22", "Splintered wood", "쪼개진 나무", "갈라진 목재에서 얇은 가시가 삐져나온 모습을 표현합니다.", "a macro material study, splintered wood"],
        ["3-1-14", "Rusty metal", "녹슨 금속", "금속 표면에 붉은 녹과 얼룩이 번진 상태를 묘사합니다.", "a macro material study, rusty metal"],
        ["3-1-19", "Corroded steel", "부식된 철", "강철이 부식되어 패이거나 표면층이 벗겨진 상태를 표현합니다.", "a macro material study, corroded steel"],
      ]],
      ["균열·변형", [
        ["3-1-17", "Cracked paint", "갈라진 페인트", "마른 페인트 막에 잔금이 갈라진 모습을 표현합니다.", "a macro material study, cracked paint"],
        ["3-1-18", "Peeling wallpaper", "벗겨지는 벽지", "벽지가 들떠 말리면서 밑면이 드러나게 합니다.", "a macro material study, peeling wallpaper"],
        ["3-1-21", "Crumbling ruins", "부서져가는 폐허", "부서지는 벽과 떨어져 나온 잔해로 폐허의 질감을 만듭니다.", "a macro material study, crumbling ruins"],
        ["3-1-23", "Molten lava", "녹아내리는 용암", "흐르는 용암의 밝은 틈과 식어 가는 어두운 표면을 묘사합니다.", "a macro material study, molten lava"],
      ]],
    ]],
    ["투명도", ["재질", "투명도", "transparency", "투과"], [
      ["맑고 투명한", [
        ["2-1-1", "Clear", "맑은", "이물질이나 뿌연 막이 없어 맑아 보이는 상태입니다.", "a sculptural vase, clear"],
        ["2-1-0", "Transparent", "뒤가 또렷이 비치는", "재료 너머의 형태와 무늬가 선명하게 보입니다.", "a transparent glass vase with the striped wallpaper clearly visible through it"],
        ["2-1-2", "Crystalline", "수정처럼 맑은", "결정처럼 맑고 각진 면에서 빛이 꺾이는 느낌을 줍니다.", "a sculptural vase, crystalline"],
      ]],
      ["얇고 비치는", [
        ["2-1-3", "Sheer", "아주 얇고 투명한", "얇은 천 사이로 피부나 배경이 비칩니다.", "a sculptural vase, sheer"],
        ["2-1-4", "Gossamer", "거미줄 같은", "거미줄처럼 가볍고 섬세해 보이는 얇은 층을 표현합니다.", "a sculptural vase, gossamer"],
        ["2-1-5", "Filmy", "얇고 거의 투명한", "얇은 막이 한 겹 덮인 듯 희미하게 비칩니다.", "a sculptural vase, filmy"],
        ["2-1-6", "Gauzy", "거즈 같은, 얇고 투명한", "성긴 직조 사이로 빛이 퍼져 비치는 거즈 같은 상태입니다.", "a sculptural vase, gauzy"],
      ]],
      ["반투명", [
        ["2-1-7", "Translucent", "반투명한", "빛은 통과하지만 뒤쪽 물체의 윤곽은 흐릿하게 보입니다.", "a sculptural vase, translucent"],
      ]],
      ["안개·흐림", [
        ["2-1-11", "Misty", "안개가 낀", "안개가 낀 듯 앞뒤 물체 사이의 대비가 옅어집니다.", "a sculptural vase, misty"],
        ["2-1-12", "Hazy", "흐릿한, 안개 낀", "옅은 연무를 통해 보는 듯 먼 윤곽이 흐려집니다.", "a sculptural vase, hazy"],
        ["2-1-17", "Nebulous", "희미한, 애매모호한", "경계와 형태가 뚜렷하게 잡히지 않는 모습을 표현합니다.", "a sculptural vase, nebulous"],
        ["2-1-10", "Cloudy", "뿌연", "물질 속에 뿌연 부분이 생겨 시야가 가려집니다.", "a sculptural vase, cloudy"],
      ]],
      ["탁함·불투명", [
        ["2-1-13", "Turbid", "탁한, 혼탁한", "부유 입자가 많은 액체가 탁해 보입니다.", "a sculptural vase, turbid"],
        ["2-1-14", "Murky", "어둡고 탁한, 불투명한", "빛이 적고 탁해서 깊은 곳이 잘 보이지 않습니다.", "a sculptural vase, murky"],
        ["2-1-15", "Obscure", "불분명한, 모호한", "대상의 형태나 세부가 가려져 분간하기 어렵습니다.", "a sculptural vase, obscure"],
        ["2-1-16", "Opaque", "불투명한", "빛이 재료를 통과하지 않아 뒤의 물체가 보이지 않습니다.", "a sculptural vase, opaque"],
      ]],
      ["투과·반투명", [
        ["3-0-5", "Translucent skin", "반투명한 피부", "빛이 피부에 들어갔다 퍼져 나와 얇은 부위가 은은하게 비칩니다.", "translucent skin along a backlit ear"],
      ]],
    ]],
    ["광택", ["재질", "광택", "gloss", "윤기"], [
      ["무광", [
        ["2-2-1", "Dull", "광택이 없는", "빛이 둔하게 반사되어 표면이 칙칙해 보입니다.", "a blue ceramic sphere, dull"],
        ["2-2-2", "Flat", "평평한 무광", "광택이 거의 없는 균일한 마감을 표현합니다.", "a blue ceramic sphere, flat"],
        ["2-2-0", "Matte", "무광", "표면에 강한 반사광이 맺히지 않아 색과 형태가 차분하게 드러납니다.", "a blue ceramic sphere, matte"],
        ["2-2-3", "Roughened", "거칠게 처리한", "표면을 거칠게 해 반사광이 여러 방향으로 흩어지게 합니다.", "a blue ceramic sphere, roughened"],
        ["2-2-8", "Frosted", "약간 흐린 광택이 있는", "미세한 요철이 빛을 흩어 서리가 낀 듯 보이게 합니다.", "a blue ceramic sphere, frosted"],
      ]],
      ["은은한 광택", [
        ["2-2-5", "Eggshell", "달걀 껍질 같은 은은한 광택", "달걀껍데기처럼 약한 윤기가 도는 마감을 표현합니다.", "a blue ceramic sphere, eggshell"],
        ["2-2-4", "Satin", "새틴 광택", "반사광이 가볍게 퍼져 무광과 유광 사이의 은은한 윤기를 냅니다.", "a blue ceramic sphere, satin"],
        ["2-2-7", "Semi-gloss", "반광", "무광과 고광택 사이의 또렷한 반사광을 냅니다.", "a blue ceramic sphere, semi-gloss"],
      ]],
      ["유광", [
        ["2-2-12", "Lustrous", "윤기가 흐르는", "넓은 면을 따라 빛이 부드럽게 이어지는 윤기를 강조합니다.", "lustrous silk with a ribbon of light running down each fold"],
        ["2-2-9", "Glossy", "윤기 나는", "매끈한 표면에 밝고 경계가 또렷한 반사광을 만듭니다.", "a blue ceramic sphere, glossy"],
        ["2-2-11", "Shiny", "반짝이는 표면", "표면에 맺힌 밝은 반사점이 눈에 띄게 합니다. 가공 방식은 따로 정할 수 있습니다.", "shiny black balloons catching white points of light"],
      ]],
      ["반사·반짝임", [
        ["2-2-13", "Reflective", "빛을 반사하는", "주변의 빛이나 형상이 표면에 비치게 합니다.", "a blue ceramic sphere, reflective"],
        ["2-2-18", "Mirrored", "거울같은, 반짝이는", "거울처럼 주변 형상이 뚜렷하게 비칩니다.", "a blue ceramic sphere, mirrored"],
        ["2-2-14", "Gleaming", "반짝이는, 빛나는", "빛을 받아 한 부분이 눈에 띄게 환하게 빛납니다.", "a blue ceramic sphere, gleaming"],
        ["2-2-15", "Glistening", "반짝이는, 눈부신", "젖은 표면에 작은 반사광이 맺힌 듯 반짝입니다.", "a blue ceramic sphere, glistening"],
        ["2-2-16", "Sparkling", "반짝반짝 빛나는", "작은 빛점이 여기저기에서 반짝이는 효과입니다.", "a blue ceramic sphere, sparkling"],
        ["2-2-19", "Glittering", "화려하게 반짝이는", "여러 반사점이 촘촘하게 번쩍이는 화려한 광택입니다.", "a blue ceramic sphere, glittering"],
      ]],
      ["발광", [
        ["2-2-20", "Brilliant", "눈부신", "유난히 밝고 강한 광채를 표현합니다.", "a blue ceramic sphere, brilliant"],
        ["2-2-17", "Radiant glow", "밖으로 퍼지는 광채", "발광체 주변까지 환해지는 모습을 강조합니다.", "a pendant emitting a radiant glow that lights the folds of a dark cloak"],
        ["2-2-23", "Luminous", "스스로 빛나는 듯한", "물체 자체가 어둠 속에서도 밝게 보일 때 씁니다.", "luminous watch hands visible in a pitch-dark room"],
        ["2-2-21", "Incandescent", "백열의, 빛나는", "가열된 필라멘트나 금속처럼 열을 받아 빛나는 상태입니다.", "a blue ceramic sphere, incandescent"],
      ]],
      ["표면의 색 변화", [
        ["2-1-8", "Pearlescent", "진주빛 윤기가 도는", "진주층처럼 부드럽고 얇은 색광이 표면을 따라 흐릅니다.", "a pearlescent shell with a soft silvery sheen along its ridges"],
        ["2-1-9", "Opalescent", "오팔빛이 감도는", "우윳빛 바탕에 분홍이나 푸른빛이 어른거리는 표면을 묘사합니다.", "an opalescent glass bead with shifting pink and blue patches"],
        ["2-2-22", "Iridescent", "각도에 따라 색이 바뀌는", "빛이나 시선의 각도가 달라질 때 서로 다른 색이 선명하게 나타납니다.", "an iridescent beetle shell shifting from green to violet as it turns"],
      ]],
      ["표면 반사", [
        ["3-0-6", "Soft reflections", "부드러운 반사", "표면에 비친 형상의 윤곽이 부드럽게 퍼집니다.", "a window-lit interior, soft reflections"],
        ["3-0-10", "Glossy reflections", "윤기 나는 반사", "광택 있는 면에 밝은 형상이 반사되게 합니다.", "a window-lit interior, glossy reflections"],
        ["3-0-12", "Metallic sheen", "금속성 광택", "금속 특유의 방향성 있는 윤기와 반사광을 표현합니다.", "a window-lit interior, metallic sheen"],
      ]],
    ]],
    ["마감", ["재질", "마감", "finish", "표면"], [
      ["원재료·표면", [
        ["2-3-1", "Raw", "가공하지 않은", "자르거나 채취한 재료의 본래 표면을 남깁니다.", "a furniture detail, raw"],
        ["2-3-0", "Unfinished", "마감하지 않은", "샌딩·도장·코팅 등 최종 마감 전의 상태를 표현합니다.", "a furniture detail, unfinished"],
        ["2-3-2", "Rough", "거친", "표면 높낮이가 고르지 않아 거칠게 보입니다.", "a furniture detail, rough"],
        ["2-3-3", "Coarse", "거친, 결이 고른", "눈에 띄는 굵은 입자나 결을 강조합니다.", "a furniture detail, coarse"],
        ["2-3-4", "Textured", "질감이 있는", "평평한 면 위에 만져질 듯한 요철이나 무늬를 더합니다.", "a furniture detail, textured"],
      ]],
      ["시간의 흔적", [
        ["2-3-6", "Aged", "오래된", "오래 쓰면서 색이 바래거나 모서리가 닳은 흔적을 남깁니다.", "a furniture detail, aged"],
        ["2-3-11", "Patina", "녹청", "시간이 지나며 금속 등의 표면에 생기는 변색과 질감을 보여 줍니다.", "a furniture detail, patina"],
      ]],
      ["도색·코팅", [
        ["2-3-10", "Stained", "착색한", "착색제가 스며들어 바탕의 결을 살리면서 색이 변합니다.", "a furniture detail, stained"],
        ["2-3-7", "Painted", "페인트칠한", "물체 표면을 도료층으로 덮은 상태입니다.", "a furniture detail, painted"],
        ["2-3-9", "Varnished", "바니시를 칠한", "투명한 바니시를 씌워 바탕의 무늬와 보호막을 함께 보입니다.", "a furniture detail, varnished"],
        ["2-3-8", "Lacquered", "래커칠한", "래커를 입혀 단단하고 매끈한 도막을 만듭니다.", "a furniture detail, lacquered"],
      ]],
      ["금속 가공", [
        ["2-3-5", "Brushed", "결을 낸", "한 방향으로 난 미세한 결이 빛을 길게 반사하도록 표현합니다.", "a furniture detail, brushed"],
        ["2-3-12", "Polished", "매끄럽게 연마한", "표면을 문질러 고르게 다듬어 결 사이로 반사광이 이어지는 마감입니다.", "a polished brass handle reflecting the line of a window"],
        ["2-3-13", "Plated", "도금된", "바탕 재료 위에 다른 금속을 얇게 입힙니다.", "a furniture detail, plated"],
        ["2-3-14", "Galvanized", "아연도금된", "강철 등에 아연을 입힌 방청 마감의 외관을 표현합니다.", "a furniture detail, galvanized"],
        ["2-3-15", "Chrome", "크롬 마감", "크롬 도금처럼 밝고 거울 같은 금속 표면을 표현합니다.", "a furniture detail, chrome"],
      ]],
      ["특수 효과", [
        ["2-3-16", "Holographic", "홀로그래픽", "보는 각도에 따라 색이나 패턴이 바뀌는 홀로그램 마감입니다.", "a furniture detail, holographic"],
        ["2-3-17", "Prismatic", "빛을 분산시키는", "프리즘처럼 빛이 여러 색으로 갈라지는 마감을 표현합니다.", "a furniture detail, prismatic"],
      ]],
    ]],
  ]],
  ["광원 효과", [
    ["기본 조명", ["lighting", "조명", "라이팅", "빛", "광원효과", "기본조명"], [
      ["부드러운 빛", [
        ["0-10-0", "Soft light", "그림자 경계가 부드러운 빛", "빛을 받은 면에서 그늘까지 밝기가 완만하게 변합니다.", "a face in soft light, with a gradual shadow across the cheek"],
        ["0-10-6", "Soft glow", "은은한 빛", "점광원이나 밝은 면 주위에 은은한 빛 번짐을 만듭니다.", "a studio portrait, soft glow"],
      ]],
      ["시간대·색감", [
        ["0-10-3", "Golden hour", "황금빛 시간대", "해가 낮은 시간대의 따뜻한 빛과 길게 드리워진 그림자를 표현합니다.", "a studio portrait, golden hour"],
        ["0-10-5", "Moonlit", "달빛이 비치는", "달빛이 비치는 밤의 명암을 표현합니다.", "a studio portrait, moonlit"],
        ["0-10-4", "Neon glow", "네온 불빛", "네온 광원 주변에 색이 선명하게 번집니다.", "a studio portrait, neon glow"],
        ["sheet-warmtungsten", "Warm tungsten", "따뜻한 텅스텐 조명", "텅스텐 전구의 따뜻한 주황빛을 냅니다.", "a studio portrait, warm tungsten"],
        ["sheet-coolfluorescent", "Cool fluorescent", "차가운 형광등", "형광등의 차가운 색조로 실내를 비춥니다.", "a studio portrait, cool fluorescent"],
        ["sheet-sunsetradiance", "Sunset radiance", "석양빛", "석양의 낮고 따뜻한 빛이 풍경에 퍼집니다.", "a studio portrait, sunset radiance"],
        ["sheet-firelightwarmth", "Firelight warmth", "따뜻한 불빛", "불꽃의 따뜻한 주황빛으로 가까운 대상을 비춥니다.", "a studio portrait, firelight warmth"],
        ["3-0-2", "Warm glow", "따뜻한 빛", "노랑이나 주황 계열 빛이 주변으로 부드럽게 번집니다.", "a window-lit interior, warm glow"],
      ]],
      ["영화적 조명", [
        ["0-10-8", "Volumetric light", "입체적인 빛줄기", "안개나 먼지에 산란한 빛이 공간 속에서 줄기처럼 보이는 효과입니다.", "a studio portrait, volumetric light"],
        ["0-10-1", "Cinematic", "영화 같은 조명", "영화 장면처럼 광원의 방향과 명암을 의도적으로 구성합니다.", "a studio portrait, cinematic"],
        ["0-10-10", "Spot lighting", "집중 조명", "좁은 영역에 빛을 집중시켜 특정 대상을 강조합니다.", "a studio portrait, spot lighting"],
      ]],
      ["윤곽·대비", [
        ["0-10-9", "Rim lighting", "윤곽 조명", "피사체 뒤쪽에서 들어온 빛이 가장자리에 밝은 윤곽을 만듭니다.", "a studio portrait, rim lighting"],
        ["0-10-2", "Silhouette", "실루엣", "밝은 배경 앞의 피사체를 어두운 윤곽으로 보여 줍니다.", "a studio portrait, silhouette"],
        ["0-10-7", "Harsh shadow", "강한 그림자", "작거나 강한 광원이 만드는 경계가 뚜렷한 그림자입니다.", "a studio portrait, harsh shadow"],
        ["sheet-shadowplay", "Shadow play", "그림자 연출", "물체가 드리우는 그림자 모양을 장면의 주요 요소로 삼습니다.", "a studio portrait, shadow play"],
        ["3-0-0", "Soft shadows", "부드러운 그림자", "밝은 면과 그림자의 경계가 넓고 흐리게 보입니다.", "a window-lit interior, soft shadows"],
        ["3-0-13", "Smooth shadows", "매끄러운 그림자", "그림자 안의 농도가 갑자기 끊기지 않고 이어집니다.", "a window-lit interior, smooth shadows"],
        ["3-0-3", "Gentle shading", "은은한 음영", "형태가 완만한 밝기 변화로 드러나게 합니다.", "a window-lit interior, gentle shading"],
      ]],
      ["자연광·날씨", [
        ["sheet-naturallight", "Natural light", "자연광", "해나 하늘 등 자연에서 오는 빛으로 장면을 비춥니다.", "a studio portrait, natural light"],
        ["sheet-diffuseddaylight", "Diffused daylight", "확산된 주광", "구름이나 커튼을 거친 낮빛으로 그림자 경계를 부드럽게 합니다.", "a studio portrait, diffused daylight"],
        ["sheet-morningmistlight", "Morning mist light", "아침 안개 속 빛", "아침 안개 속에 낮은 햇빛이 퍼지는 모습을 표현합니다.", "a studio portrait, morning mist light"],
        ["sheet-overcast", "Overcast", "흐린 날의 빛", "흐린 하늘이 넓은 광원처럼 작용해 그림자가 옅어집니다.", "a studio portrait, overcast"],
      ]],
      ["플래시", [
        ["sheet-studioflash", "Studio flash", "스튜디오 플래시", "스튜디오 플래시의 짧은 섬광으로 피사체를 비춥니다.", "a studio portrait, studio flash"],
        ["sheet-flashstrobe", "Flash strobe", "스트로브 플래시", "스트로브의 짧은 섬광으로 순간 동작을 비춥니다.", "a studio portrait, flash strobe"],
      ]],
      ["광원 배치", [
        ["sheet-overheadspotlights", "Overhead spotlights", "머리 위 스포트라이트", "머리 위에 설치한 스포트라이트로 아래쪽을 비춥니다.", "a studio portrait, overhead spotlights"],
        ["sheet-reflectivebouncelight", "Reflective bounce light", "반사광", "벽이나 반사판에 한 번 튕긴 빛으로 그늘을 채웁니다.", "a studio portrait, reflective bounce light"],
        ["3-0-7", "Ambient lighting", "주변광", "장면 전체를 깔아 주는 주변광으로 어두운 부분을 채웁니다.", "a window-lit interior, ambient lighting"],
      ]],
    ]],
    ["빛 산란", ["광원효과", "빛산란", "조명", "lighting", "산란"], [
      ["빛의 확산", [
        ["3-0-1", "Diffused light", "확산광", "빛이 넓게 퍼져 한 방향에서 오는 강한 그림자가 줄어듭니다.", "a ceramic bowl in diffused light from a curtained window"],
      ]],
      ["안개·빛줄기", [
        ["3-0-19", "Luminous fog", "빛나는 안개", "안개 입자에 빛이 퍼져 안개 자체가 밝아 보입니다.", "luminous fog around a streetlamp at night"],
        ["3-0-21", "Radiant beams", "밝게 뻗는 빛줄기", "어두운 공간을 가로지르는 밝은 빛줄기를 표현합니다.", "radiant beams breaking through fog in a forest"],
      ]],
    ]],
    ["빛 연출", ["광원효과", "빛연출", "조명", "lighting", "광원"], [
      ["반짝임·하이라이트", [
        ["sheet-starlighttwinkle", "Starlight twinkle", "반짝이는 별빛", "밤하늘에 작은 별빛이 점점이 반짝이게 합니다.", "a studio portrait, starlight twinkle"],
        ["3-0-8", "Gentle highlights", "은은한 하이라이트", "밝은 부분의 반사를 약하고 부드럽게 표현합니다.", "a window-lit interior, gentle highlights"],
        ["3-0-11", "Sparkling highlights", "반짝이는 하이라이트", "하이라이트가 작은 점처럼 흩어져 반짝입니다.", "a window-lit interior, sparkling highlights"],
        ["3-0-16", "Shimmering lights", "아른거리는 빛", "여러 빛이 작게 흔들리거나 밝기가 달라지는 듯 보입니다.", "a window-lit interior, shimmering lights"],
      ]],
      ["굴절·색 분산", [
        ["3-0-15", "Rainbows and prisms", "무지개와 프리즘", "프리즘을 지난 빛이 갈라져 여러 색 띠로 나타납니다.", "a window-lit interior, rainbows and prisms"],
      ]],
      ["빛나는 입자", [
        ["3-0-20", "Glowing particles", "빛나는 입자", "공중에 떠 있는 작은 입자가 빛점처럼 보입니다.", "a window-lit interior, glowing particles"],
      ]],
      ["환상적인 빛", [
        ["3-0-17", "Ethereal glow", "신비로운 빛", "얇은 베일처럼 희미하게 번지는 빛을 더합니다.", "a window-lit interior, ethereal glow"],
        ["3-0-22", "Otherworldly light", "이세계의 빛", "빛의 색이나 방향을 낯설게 연출해 비현실적인 인상을 냅니다.", "a window-lit interior, otherworldly light"],
      ]],
      ["자연광·실내광", [
        ["3-2-0", "Bright daylight", "밝은 햇빛", "환한 대낮의 야외광으로 장면을 밝힙니다.", "a cinematic environment, bright daylight"],
        ["3-2-4", "Natural window light", "창으로 들어오는 자연광", "창문으로 들어오는 자연광으로 창가 쪽을 밝힙니다.", "a cinematic environment, natural window light"],
        ["3-2-1", "Soft indoor lighting", "부드러운 실내 조명", "실내 광원을 부드럽게 퍼뜨려 강한 그림자를 줄입니다.", "a cinematic environment, soft indoor lighting"],
        ["3-2-3", "Gentle table lamp", "은은한 탁상등", "탁상 조명 가까이에 작은 빛의 영역을 만듭니다.", "a cinematic environment, gentle table lamp"],
        ["3-2-2", "Warm candlelight", "따뜻한 촛불", "촛불의 따뜻한 빛이 주변을 좁게 비춥니다.", "a cinematic environment, warm candlelight"],
        ["3-2-5", "Romantic moonlight", "낭만적인 달빛", "은은한 달빛으로 낭만적인 야경을 연출합니다.", "a cinematic environment, romantic moonlight"],
        ["3-2-20", "Majestic northern lights", "장엄한 오로라", "밤하늘에 넓은 오로라 빛띠가 펼쳐지게 합니다.", "a cinematic environment, majestic northern lights"],
      ]],
      ["전시·무대", [
        ["3-2-9", "Soft gallery spotlights", "은은한 갤러리 스포트라이트", "갤러리의 스포트라이트로 전시 작품을 은은하게 비춥니다.", "a cinematic environment, soft gallery spotlights"],
        ["3-2-10", "Dramatic stage lighting", "극적인 무대 조명", "강한 방향광과 짙은 암부로 극적인 무대를 만듭니다.", "a cinematic environment, dramatic stage lighting"],
        ["3-2-11", "Glamorous Hollywood lighting", "화려한 할리우드 조명", "고전 할리우드 화보처럼 인물의 윤곽과 하이라이트를 강조합니다.", "a cinematic environment, glamorous Hollywood lighting"],
        ["3-2-7", "Bright stadium lights", "밝은 경기장 조명", "경기장 투광등으로 넓은 필드를 환하게 비춥니다.", "a cinematic environment, bright stadium lights"],
        ["3-2-6", "Colorful party lights", "형형색색의 파티 조명", "여러 색의 파티 조명을 섞어 활기찬 공간을 만듭니다.", "a cinematic environment, colorful party lights"],
      ]],
      ["도시·건축", [
        ["3-2-12", "Neon city lights", "도시의 네온 불빛", "간판과 건물의 네온 불빛으로 도심 야경을 채웁니다.", "a cinematic environment, neon city lights"],
        ["3-2-8", "Mysterious street lamps", "신비로운 가로등", "어두운 거리에서 가로등만 띄엄띄엄 빛나게 합니다.", "a cinematic environment, mysterious street lamps"],
        ["3-2-18", "Eerie ghost town lamps", "으스스한 유령 도시의 등불", "인기척 없는 마을에 남은 등불로 으스스함을 냅니다.", "a cinematic environment, eerie ghost town lamps"],
        ["3-2-13", "Eerie dungeon torches", "섬뜩한 지하 감옥의 횃불", "어두운 지하 통로에 흔들리는 횃불을 둡니다.", "a cinematic environment, eerie dungeon torches"],
        ["3-2-15", "Majestic cathedral lighting", "장엄한 대성당 조명", "높은 성당 내부의 창과 기둥 사이에 빛이 들어오게 합니다.", "a cinematic environment, majestic cathedral lighting"],
      ]],
      ["판타지·수중", [
        ["3-2-14", "Enchanting forest lanterns", "매혹적인 숲속 등불", "숲길에 늘어선 등불로 작은 빛의 영역을 연결합니다.", "a cinematic environment, enchanting forest lanterns"],
        ["3-2-19", "Enchanting fairy lights", "매혹적인 요정 조명", "작은 전구나 요정의 불빛 같은 점광원을 흩어 놓습니다.", "a cinematic environment, enchanting fairy lights"],
        ["3-2-23", "Enchanting crystal cavern", "매혹적인 수정 동굴", "수정 면이 빛을 반사하는 환상적인 동굴을 묘사합니다.", "a cinematic environment, enchanting crystal cavern"],
        ["3-2-17", "Mysterious underwater lights", "신비로운 수중 조명", "물속에서 퍼지는 빛으로 깊이와 신비감을 드러냅니다.", "a cinematic environment, mysterious underwater lights"],
        ["3-2-22", "Mysterious bioluminescence", "신비로운 생물 발광", "생물의 몸에서 나는 빛으로 주변 어둠을 밝힙니다.", "a cinematic environment, mysterious bioluminescence"],
      ]],
      ["미래 조명", [
        ["3-2-16", "Futuristic spaceship lights", "미래적인 우주선 조명", "우주선 내부의 패널이나 선형 조명으로 공간을 밝힙니다.", "a cinematic environment, futuristic spaceship lights"],
        ["3-2-21", "Futuristic holographic lights", "미래적인 홀로그램 조명", "공중에 떠 있는 홀로그램에서 빛이 나오는 듯 연출합니다.", "a cinematic environment, futuristic holographic lights"],
      ]],
    ]],
  ]],
  ["카메라·구도", [
    ["촬영 유형", ["shottype", "촬영", "구도", "샷", "숏", "카메라·구도", "촬영유형"], [
      ["인물 촬영", [
        ["0-5-5", "Portrait", "인물 사진", "한 인물의 얼굴과 인상을 중심으로 촬영합니다. 화면에 담는 범위는 따로 지정할 수 있습니다.", "a dancer on stage, portrait"],
        ["sheet-headshot", "Headshot", "얼굴 중심 사진", "머리와 얼굴을 중심으로 인물의 인상이 잘 보이게 촬영합니다.", "a dancer on stage, headshot"],
      ]],
      ["근접 촬영", [
        ["0-5-4", "Macro shot", "접사", "작은 피사체에 가까이 다가가 표면의 미세한 구조를 크게 보여 줍니다.", "a dancer on stage, macro shot"],
      ]],
      ["장면 커버리지", [
        ["1-1-7", "Master shot", "장면 전체를 담는 기본 숏", "한 장면의 주요 동선과 인물 관계를 한 번에 담는 기본 촬영분입니다.", "a musician holding a violin, master shot"],
      ]],
    ]],
    ["샷 크기", ["확대수준", "shot", "샷", "숏", "화면크기", "카메라·구도"], [
      ["근접 촬영", [
        ["1-1-0", "Extreme close-up", "익스트림 클로즈업", "눈동자나 물체의 작은 부분이 프레임을 채우는 크기입니다.", "a musician holding a violin, extreme close-up"],
        ["1-1-1", "Close-up", "클로즈업", "인물의 얼굴이나 물체의 일부가 화면을 크게 차지합니다.", "a musician holding a violin, close-up"],
        ["1-1-2", "Medium close-up", "가슴 위까지 담는 숏", "인물의 가슴 위를 담아 얼굴과 어깨 움직임을 함께 보여 줍니다.", "a musician holding a violin, medium close-up"],
      ]],
      ["인물 중심", [
        ["1-1-3", "Medium shot", "허리 위까지 담는 숏", "인물의 허리 위를 담아 표정과 손동작을 함께 보여 줍니다.", "a musician holding a violin, medium shot"],
        ["1-1-4", "Medium full shot", "무릎 위까지 담는 숏", "인물의 무릎 부근부터 머리까지 담습니다.", "a musician holding a violin, medium full shot"],
        ["1-1-5", "Full shot", "전신 숏", "인물의 머리부터 발끝까지 온몸이 보이게 담습니다.", "a musician holding a violin, full shot"],
      ]],
      ["장면 전체", [
        ["1-1-6", "Wide shot", "넓은 화각의 숏", "피사체 주변 환경을 넓게 담아 장면 속 위치와 규모를 보여 줍니다.", "a musician holding a violin, wide shot"],
      ]],
    ]],
    ["카메라 각도", ["카메라각도", "angle", "시점", "앵글", "카메라·구도", "시점·화각"], [
      ["방향·기울기", [
        ["sheet-profile", "Profile view", "옆얼굴 시점", "얼굴을 옆에서 보아 이마·코·턱의 윤곽이 드러나게 합니다.", "a profile view of a singer against a window"],
        ["1-0-11", "Close-up frontal view", "정면 클로즈업", "피사체 정면에서 얼굴이나 한 부분을 크게 담습니다.", "a cyclist on a bridge, close-up frontal view"],
        ["1-0-3", "Side angle", "측면 각도", "피사체의 옆에서 한쪽 측면을 바라봅니다.", "a cyclist on a bridge, side angle"],
        ["1-0-7", "Dutch angle", "기울어진 앵글", "카메라를 옆으로 기울여 수평선을 비스듬히 배치하고 불안정한 인상을 줍니다.", "a cyclist on a bridge, Dutch angle"],
      ]],
      ["높은 시점", [
        ["0-7-3", "Bird’s-eye view", "높은 곳에서 내려다보는 시점", "높은 곳에서 아래를 내려다보며 위치 관계를 보여 주는 시점입니다.", "an urban courtyard, bird’s-eye view"],
        ["1-0-0", "Overhead angle", "수직으로 내려다보는 각도", "카메라를 피사체 바로 위에 두고 수직에 가깝게 내려다봅니다.", "a cyclist on a bridge, overhead angle"],
        ["1-0-1", "Extreme high angle", "극단적인 하이 앵글", "높은 위치에서 급한 각도로 내려다봐 피사체와 바닥의 관계를 보여 줍니다.", "a cyclist on a bridge, extreme high angle"],
        ["1-0-2", "High angle", "하이 앵글", "카메라를 피사체보다 높게 두고 아래를 향합니다.", "a cyclist on a bridge, high angle"],
      ]],
      ["낮은 시점", [
        ["0-7-1", "Low angle", "로우 앵글", "카메라를 낮게 두고 올려다봐 피사체의 높이와 존재감을 강조합니다.", "an urban courtyard, low angle"],
        ["0-7-2", "Extreme low angle", "극단적인 로우 앵글", "아주 낮은 위치에서 급한 각도로 올려다봐 높이를 강조합니다.", "an urban courtyard, extreme low angle"],
        ["0-7-6", "Worm’s-eye view", "지면에서 올려다보는 시점", "땅에 바짝 붙은 작은 생물의 눈높이에서 위를 올려다봅니다.", "a worm’s-eye view of ferns towering overhead"],
        ["1-0-9", "Ground-level angle", "지면 높이 각도", "카메라를 지면 가까이에 놓습니다. 위를 보는 정도는 따로 정합니다.", "a cyclist on a bridge, ground-level angle"],
      ]],
      ["신체 높이", [
        ["1-0-4", "Eye-level angle", "눈높이 각도", "피사체의 눈높이에서 수평에 가깝게 바라봅니다.", "a cyclist on a bridge, eye-level angle"],
        ["1-0-5", "Shoulder-level angle", "어깨 높이 각도", "인물의 어깨 높이에 카메라를 놓습니다.", "a cyclist on a bridge, shoulder-level angle"],
        ["1-0-6", "Knee-level angle", "무릎 높이 각도", "인물의 무릎 높이에 카메라를 놓습니다.", "a cyclist on a bridge, knee-level angle"],
      ]],
    ]],
    ["초점·피사계심도", ["피사계심도", "focus", "초점", "심도", "카메라·구도"], [
      ["선명도·깊이", [
        ["1-2-3", "Soft focus", "윤곽이 부드럽게 번지는 초점", "선명한 경계와 잔무늬의 대비를 낮춰 피사체 자체도 부드럽게 보이게 합니다.", "a soft focus portrait with gently blooming highlights around the eyes"],
        ["1-2-4", "Shallow focus", "좁은 범위만 선명한 초점", "피사체의 특정 거리만 또렷하고 그 앞뒤는 흐려집니다.", "a shallow focus portrait with sharp eyelashes and a blurred garden behind"],
        ["1-2-5", "Deep focus", "깊은 심도", "가까운 전경부터 먼 배경까지 넓은 범위를 선명하게 보여 줍니다.", "a flower in a garden, deep focus"],
      ]],
      ["초점 기법", [
        ["1-2-2", "Rack focus", "초점 이동", "같은 장면에서 초점이 맞는 대상을 바꾸어 시선을 이동시킵니다.", "a flower in a garden, rack focus"],
        ["1-2-1", "Split diopter", "분할 초점 렌즈", "분할 렌즈를 이용해 가까운 피사체와 먼 피사체를 동시에 선명하게 보이게 합니다.", "a flower in a garden, split diopter"],
        ["1-2-0", "Tilt shift", "틸트 시프트", "렌즈의 기울기나 이동으로 초점면 또는 원근 표현을 조절합니다.", "a flower in a garden, tilt shift"],
      ]],
    ]],
    ["구성", ["구성", "composition", "구도", "카메라·구도", "시점·화각"], [
      ["시선·공간", [
        ["0-7-4", "Over the shoulder", "어깨 너머 시점", "앞사람의 어깨 일부를 전경에 넣고 그 너머의 피사체를 보여 줍니다.", "an urban courtyard, over the shoulder"],
        ["1-3-5", "Leading lines", "시선 유도선", "길이나 난간 같은 선을 이용해 시선을 피사체로 유도합니다.", "a modern courtyard, leading lines"],
        ["1-3-6", "Framing the subject", "피사체를 감싸는 구도", "문틀·창문·나뭇가지처럼 장면 안의 요소로 피사체를 둘러쌉니다.", "a modern courtyard, framing the subject"],
        ["1-3-7", "Negative space", "여백", "피사체 주변을 비워 윤곽과 시선의 방향을 강조합니다.", "a modern courtyard, negative space"],
        ["1-3-12", "Depth and layering", "깊이와 층위", "전경·중경·배경을 겹쳐 거리감을 만듭니다.", "a modern courtyard, depth and layering"],
      ]],
      ["균형·대칭", [
        ["1-3-1", "Centered composition", "중앙 구도", "주요 피사체를 화면 한가운데 배치합니다.", "a modern courtyard, centered composition"],
        ["1-3-2", "Symmetrical arrangement", "대칭 배치", "중앙 축의 양쪽에 비슷한 형상이나 무게를 배치합니다.", "a modern courtyard, symmetrical arrangement"],
        ["1-3-0", "Balanced layout", "균형 잡힌 배치", "형태·색·면적을 조절해 화면 한쪽으로 무게가 쏠리지 않게 합니다.", "a modern courtyard, balanced layout"],
        ["1-3-3", "Asymmetrical composition", "비대칭 구도", "좌우 모양을 다르게 두고 크기나 색으로 화면의 균형을 잡습니다.", "a modern courtyard, asymmetrical composition"],
      ]],
      ["비율·도형", [
        ["1-3-4", "Rule of thirds", "삼분할 법칙", "화면을 가로세로 세 부분으로 나누고 선이나 교차점 주변에 주요 피사체를 배치합니다.", "a modern courtyard, rule of thirds"],
        ["1-3-11", "Golden ratio", "황금비", "주요 요소 사이의 비율이나 위치를 황금비에 맞춰 배치합니다.", "a modern courtyard, golden ratio"],
        ["1-3-9", "Triangular composition", "삼각형 구도", "세 요소나 윤곽이 삼각형을 이루도록 배치합니다.", "a modern courtyard, triangular composition"],
        ["1-3-8", "Diagonal composition", "대각선 구도", "주요 선이나 움직임이 화면을 비스듬히 가로지르게 합니다.", "a modern courtyard, diagonal composition"],
      ]],
      ["리듬·긴장", [
        ["1-3-10", "Repetition and pattern", "반복과 패턴", "같은 형태나 무늬를 되풀이해 화면에 리듬을 만듭니다.", "a modern courtyard, repetition and pattern"],
        ["1-3-13", "Dynamic tension", "역동적 긴장감", "서로 어긋나는 방향과 힘을 배치해 시각적 긴장을 만듭니다.", "a modern courtyard, dynamic tension"],
      ]],
    ]],
    ["상대위치", ["상대위치", "position", "배치", "카메라·구도"], [
      ["중심·사이", [
        ["1-4-2", "At the center of", "중심에", "특정 영역의 중심점에 대상을 놓습니다.", "a fountain at the center of a square"],
        ["1-4-1", "In the middle of", "한가운데에", "공간이나 무리 한가운데에 대상을 놓습니다.", "a cabin in the middle of a forest"],
        ["1-4-11", "Between", "둘 사이에", "구분되는 두 대상 사이에 주인공을 놓습니다.", "a red vase between two blue bowls"],
        ["1-4-10", "Among", "여럿 가운데", "여러 대상이 모인 무리 속에 하나를 놓습니다.", "a poppy among daisies"],
      ]],
      ["분포", [
        ["1-4-0", "Surrounded by", "둘러싸인", "주변 대상들이 중심 대상을 에워싸게 합니다.", "a tower surrounded by trees"],
        ["1-4-12", "Intermingled with", "뒤섞인", "두 종류 이상의 요소가 서로 섞여 보이게 합니다.", "blue tiles intermingled with white stones"],
        ["1-4-13", "Scattered throughout", "곳곳에 흩어진", "여러 작은 대상을 공간 곳곳에 흩어 놓습니다.", "petals scattered throughout a courtyard"],
      ]],
      ["근접", [
        ["1-4-5", "Close to", "가까이에", "두 대상 사이의 거리를 가깝게 합니다.", "a bench close to a fountain"],
        ["1-4-3", "Adjacent to", "인접한", "두 대상을 바로 이웃한 위치에 배치합니다.", "a greenhouse adjacent to a cottage"],
        ["1-4-4", "Beside", "옆에", "한 대상을 다른 대상의 옆에 놓습니다.", "a bicycle beside a gate"],
      ]],
      ["방향", [
        ["1-4-6", "In front of", "앞에", "한 대상을 다른 대상보다 관찰자 쪽에 놓습니다.", "a statue in front of an arch"],
        ["1-4-7", "Behind", "뒤에", "한 대상을 다른 대상의 뒤쪽에 놓습니다.", "a cat behind a curtain"],
        ["1-4-8", "On top of", "바로 위에", "한 대상을 다른 대상의 윗면에 올려놓습니다.", "a book on top of a trunk"],
        ["1-4-9", "Beneath", "아래에", "한 대상을 다른 대상보다 아래에 둡니다.", "a lantern beneath a bridge"],
      ]],
    ]],
    ["필름 종류", ["film", "필름", "사진", "카메라·구도", "필름종류"], [
      ["컬러 필름", [
        ["0-9-0", "Fujifilm Superia X-TRA 400", "후지필름 수페리아 엑스트라 400", "후지필름의 ISO 400 컬러 네거티브 필름을 색감과 입자의 참고로 삼습니다.", "a street portrait, Fujifilm Superia X-TRA 400"],
        ["0-9-3", "Kodak Gold 200", "코닥 골드 200", "코닥 골드 200 컬러 네거티브 필름의 색 표현을 참고합니다.", "a street portrait, Kodak Gold 200"],
        ["0-9-1", "Portra 400", "포트라 400", "코닥 포트라 400 컬러 네거티브 필름의 인물 사진 색감을 참고합니다.", "a street portrait, Portra 400"],
        ["0-9-5", "CineStill 800T", "시네스틸 800T", "텅스텐 조명에 맞춘 시네스틸 800T 필름과 밝은 광원 주위의 번짐을 참고합니다.", "a street portrait, CineStill 800T"],
      ]],
      ["흑백·즉석 필름", [
        ["0-9-4", "Ilford HP5", "일포드 HP5", "일포드 HP5 계열 흑백 필름의 명암과 입자를 참고합니다.", "a street portrait, Ilford HP5"],
        ["0-9-6", "Polaroid SX-70", "폴라로이드 SX-70", "폴라로이드 SX-70 계열 즉석 사진의 색과 질감을 참고합니다.", "a street portrait, Polaroid SX-70"],
      ]],
    ]],
    ["필름 효과", ["광원효과", "필름효과", "film", "카메라·구도"], [
      ["필름 입자·색조", [
        ["0-9-2", "Instant film grain", "즉석 필름 입자감", "즉석 사진처럼 거친 입자가 보이는 효과를 더합니다.", "a street portrait, instant film grain"],
        ["3-3-2", "Gentle grain", "은은한 입자감", "고운 필름 입자를 은은하게 더해 매끈한 면에 질감을 줍니다.", "a cinematic still, gentle grain"],
        ["3-3-7", "Retro film grain", "복고풍 필름 입자", "옛 필름 사진을 떠올리는 눈에 띄는 입자를 더합니다.", "a cinematic still, retro film grain"],
        ["3-3-6", "Faded vintage colors", "빛바랜 빈티지 색감", "시간이 지나 채도가 낮아지고 색이 바랜 사진처럼 만듭니다.", "a cinematic still, faded vintage colors"],
        ["3-3-3", "Nostalgic sepia", "향수를 부르는 세피아", "갈색 계열의 세피아 톤으로 오래된 사진의 인상을 냅니다.", "a cinematic still, nostalgic sepia"],
        ["3-3-1", "Warm color tone", "따뜻한 색조", "주황이나 노랑 계열로 전체 색온도를 따뜻하게 조정합니다.", "a cinematic still, warm color tone"],
      ]],
      ["흑백·암부", [
        ["3-3-4", "Classic black and white", "고전적인 흑백", "색을 덜어 내고 흰색부터 검정까지의 명암으로 묘사합니다.", "a cinematic still, classic black and white"],
        ["3-3-11", "Gritty film noir", "거친 필름 느와르", "거친 입자와 짙은 그림자로 필름 누아르의 분위기를 냅니다.", "a cinematic still, gritty film noir"],
        ["3-3-9", "Soft vignette", "부드러운 비네팅", "화면 가장자리를 서서히 어둡게 해 중심부로 시선을 모읍니다.", "a cinematic still, soft vignette"],
      ]],
      ["초점·빛", [
        ["3-3-5", "Dreamy glow", "꿈같은 빛", "밝은 부분을 몽환적으로 번지게 합니다.", "a cinematic still, dreamy glow"],
        ["3-3-13", "Atmospheric haze effect", "대기연무 효과", "화면 사이에 얇은 연무를 둔 듯 먼 곳의 대비를 줄입니다.", "a cinematic still, atmospheric haze effect"],
        ["3-3-14", "Cinematic anamorphic flares", "영화적인 아나모픽 렌즈 플레어", "밝은 광원에서 옆으로 길게 뻗는 아나모픽 렌즈 플레어를 표현합니다.", "a cinematic still, cinematic anamorphic flares"],
      ]],
      ["움직임", [
        ["3-3-8", "Smooth cinematic motion", "부드러운 영화적 움직임", "영상에서 움직임이나 카메라 이동이 매끄럽게 이어집니다.", "a cinematic still, smooth cinematic motion"],
        ["3-3-17", "Dynamic slow motion", "역동적인 슬로 모션", "격한 동작을 느리게 재생해 움직임의 단계를 드러냅니다.", "a cinematic still, dynamic slow motion"],
      ]],
      ["색채·스타일", [
        ["3-3-10", "Vivid Technicolor", "선명한 테크니컬러", "테크니컬러 영화처럼 풍부하고 선명한 색을 참고합니다.", "a cinematic still, vivid Technicolor"],
        ["3-3-16", "Intense color grading", "강렬한 색보정", "색 보정을 강하게 적용해 장면의 색조와 명암을 바꿉니다.", "a cinematic still, intense color grading"],
        ["3-3-12", "Stylized anime aesthetic", "양식화된 애니메이션 미학", "애니메이션의 선화와 색면 처리를 장면에 적용합니다.", "a cinematic still, stylized anime aesthetic"],
        ["3-3-15", "Surreal infrared colors", "초현실적인 적외선 색감", "적외선 촬영을 연상시키는 낯선 밝기 관계와 색을 사용합니다.", "a cinematic still, surreal infrared colors"],
      ]],
      ["실험적 효과", [
        ["3-3-18", "Dreamlike double exposure", "꿈같은 이중 노출", "두 장면을 겹쳐 피사체 안에 풍경이나 무늬가 비치게 합니다.", "a cinematic still, dreamlike double exposure"],
        ["3-3-19", "Psychedelic kaleidoscope", "사이키델릭한 만화경", "만화경처럼 대칭 무늬와 색이 반복되도록 만듭니다.", "a cinematic still, psychedelic kaleidoscope"],
        ["3-3-21", "Trippy fractal patterns", "환각적인 프랙탈 패턴", "비슷한 모양이 여러 크기로 반복되는 프랙털 무늬를 사용합니다.", "a cinematic still, trippy fractal patterns"],
        ["3-3-23", "Mind-bending optical illusions", "정신을 뒤흔드는 착시 효과", "형태나 공간 관계가 두 가지로 읽히는 착시를 만듭니다.", "a cinematic still, mind-bending optical illusions"],
        ["3-3-20", "Glitchy datamosh effect", "글리치한 데이터모쉬 효과", "영상 압축 오류처럼 프레임의 색과 형상이 뭉개져 이어집니다.", "a cinematic still, glitchy datamosh effect"],
        ["3-3-22", "Abstract experimental visuals", "추상적인 실험적 비주얼", "구체적인 사물보다 색·선·형태를 자유롭게 결합합니다.", "a cinematic still, abstract experimental visuals"],
      ]],
    ]],
    ["렌즈·화각", ["카메라·구도", "렌즈", "시점·화각"], [
      ["광각", [
        ["0-7-0", "Wide-angle", "광각", "넓은 시야를 담으며 가까운 피사체와 배경의 거리 차이를 강조할 수 있습니다.", "an urban courtyard, wide-angle"],
      ]],
      ["초점거리", [
        ["sheet-50mmlens", "50mm lens", "50mm 렌즈", "초점거리 50mm 렌즈를 지정합니다. 실제 화각은 센서 크기에 따라 달라집니다.", "a street portrait taken with a 50mm lens"],
      ]],
    ]],
    ["이미지 품질", ["이미지품질"], [
      ["전반적 품질", [
        ["sheet-bestquality", "Best quality", "최고 품질", "전반적으로 완성도 높은 결과를 요청하는 포괄적인 표현입니다. 원하는 세부 특징을 함께 적습니다.", "best quality, clearly defined stitching on a leather bag"],
      ]],
      ["해상도·확대", [
        ["sheet-ultrahd", "Ultra-HD", "초고화질", "고해상도 화면을 연상시키는 선명함을 요청합니다. 실제 픽셀 수는 출력 설정에서 정합니다.", "an ultra-HD panorama of a mountain ridge"],
        ["sheet-8k", "8K", "8K 해상도", "미세한 디테일이 드러나는 8K급 이미지를 요청하는 표현입니다. 실제 해상도는 생성 도구의 출력 설정에서 정합니다.", "8K detail, individual threads visible in a linen scarf"],
        ["sheet-superresolution", "Super-resolution", "초해상도", "작은 원본을 확대하면서 세부를 복원하는 초해상도 처리를 가리킵니다.", "super-resolution restoration of a scanned family photograph"],
      ]],
      ["명암 범위", [
        ["sheet-hdr", "HDR", "넓은 명암 범위", "밝은 하늘과 어두운 그늘 양쪽의 디테일이 함께 보이는 넓은 명암 범위를 표현합니다.", "HDR landscape, details in both the sunlit clouds and shaded cliffs"],
      ]],
      ["디테일·선명도", [
        ["sheet-hyperdetailed", "Hyper-detailed", "매우 정교한 디테일", "옷감의 실밥이나 금속의 흠집처럼 작은 요소까지 촘촘하게 묘사합니다.", "a hyper-detailed pocket watch with engraved gears"],
        ["sheet-sharpdetails", "Sharp details", "선명한 디테일", "윤곽과 미세한 무늬가 흐려지지 않고 또렷하게 보이도록 합니다.", "sharp details in the veins of a maple leaf"],
      ]],
    ]],
  ]],
];

// Redirect retired duplicate IDs so saved items survive catalog changes.
export const redirects = {
  "0-5-3": "1-1-5",
  "0-5-2": "1-1-3",
  "0-5-0": "1-1-1",
  "0-5-1": "1-1-0",
  "sheet-longshot": "1-1-6",
  "0-7-5": "1-0-7",
  "1-0-8": "0-7-1",
  "1-0-10": "0-7-2",
  "0-7-7": "1-0-0",
  "3-3-0": "1-2-3",
  "0-11-13": "0-11-9",
  "2-0-23": "2-1-9",
  "2-2-10": "2-3-12",
  "4-2-4": "4-2-1",
  "4-2-0": "4-2-1",
  "4-2-22": "4-2-21",
  "4-1-6": "4-1-13",
  "4-1-2": "4-1-1",
  "sheet-muted": "3-0-4",
  "1-5-0-0": "1-5-0-2",
  "1-6-0-1": "1-6-0-0",
  "4-3-18": "4-3-6",
  "2-2-6": "2-2-12",
  "3-0-9": "2-2-11",
  "3-0-14": "2-1-0",
  "4-2-23": "4-2-21",
};

export const searchAliases = {
  "5-0-0": ["Caucasian"],
  "1-1-5": ["Full-body shot", "전신 사진"],
  "1-1-3": ["Medium Shot", "미디엄 숏"],
  "1-1-1": ["Close-up", "클로즈업", "Closeup shot", "클로즈업 숏"],
  "1-1-0": ["Extreme Close-up", "극단적인 클로즈업", "Extreme Close Up Shot", "극단적인 클로즈업 숏"],
  "1-1-6": ["long shot", "롱 숏"],
  "1-0-7": ["Dutch Angle", "기울어진 구도"],
  "0-7-1": ["Low Angle", "로우 앵글", "Low-angle"],
  "0-7-2": ["Extreme Low", "극단적으로 낮은 시점", "Extreme low-angle"],
  "1-0-0": ["Overhead Perspective", "수직으로 내려다보는 시점"],
  "1-2-3": ["Soft Focus", "부드러운 초점"],
  "0-4-0-1": ["Latin", "라틴계"],
  "5-1-1": ["V-neck T-chart"],
  "5-1-2": ["Sleevesless blouse"],
  "5-2-0": ["무쌍꺼풀"],
  "5-2-6": ["Prominent", "돌출된 눈"],
  "4-0-1": ["Half side view", "반측면"],
  "4-0-3": ["Behind view"],
  "4-1-10": ["Thinking faces", "생각에 잠긴 얼굴"],
  "sheet-niji": ["니지 스타일"],
  "sheet-blockprint": ["판화"],
  "sheet-cyanotype": ["청사진"],
  "sheet-paintbynumbers": ["숫자 유화"],
  "0-0-0": ["Ghibli studio"],
  "0-0-4": ["Jean Glraud"],
  "0-0-1": ["Alesslo Albi"],
  "0-0-3": ["Alfred Elsenstaedt"],
  "sheet-twotoned": ["two toned", "두 가지 색조"],
  "sheet-dayglo": ["day glo"],
  "sheet-saltsea": ["salt sea", "염해"],
  "1-5-0-2": ["Decorated", "장식된", "Adorned with", "장식한"],
  "1-5-2-0": ["Accented", "포인트를 준"],
  "1-5-3-0": ["Bordered", "테두리를 두른"],
  "1-5-3-1": ["Fringed", "술 장식을 단"],
  "1-5-3-2": ["Studded", "촘촘히 박힌"],
  "1-6-0-2": ["Focusing one", "하나에 초점을 맞추는"],
  "3-0-21": ["Radiant Beans", "빛나는 콩 (원문 직역)"],
  "sheet-profile": ["profile", "측면 인물 사진"],
  "1-1-2": ["Medium Close up shot"],
  "0-7-3": ["Birds eye view", "조감도"],
  "0-7-6": ["Worn’s Eye View", "바닥에서 올려다보는 시점"],
  "0-9-2": ["Instant Noise Film", "즉석 필름 노이즈"],
  "sheet-hdr": ["고명암비"],
  "0-11-9": ["Haunting", "잊히지 않는", "뇌리에 남는"],
  "2-1-9": ["Opalescent", "오팔빛", "유백색의, 오팔같은"],
  "2-3-12": ["Polished", "광택있는, 정교한"],
  "4-2-1": ["Unmoving", "움직이지 않는", "Still", "정지한", "움직임이 없는"],
  "4-2-21": ["Swift motion", "재빠른 동작", "High-speed dynamics", "고속의 역동성", "빠른 움직임"],
  "4-1-13": ["Peaceful face", "평화로운 얼굴", "차분한 얼굴"],
  "4-1-1": ["Joyful look", "기쁜 표정", "행복한 얼굴"],
  "3-0-4": ["Muted", "차분한 색감"],
  "1-6-0-0": ["Drawing attention to", "시선을 유도하는", "강조하는"],
  "4-3-6": ["Modish aesthetics", "현대적인 미감", "유행에 맞는 모습"],
  "2-2-12": ["Luster", "약간의 광택이 있는", "광택있는, 반짝이는"],
  "2-2-11": ["Shiny surfaces", "빛나는 표면", "빛나는"],
  "2-1-0": ["Transparent objects", "투명한 물체", "투명한"],
  "0-11-2": ["Radiant", "눈부시게 밝은"],
  "2-2-17": ["Radiant", "빛나는, 광채 나는"],
  "2-2-23": ["빛나는, 밝은"],
  "2-1-8": ["진주빛의"],
  "2-2-22": ["각도에 따라 색이 변하는"],
  "4-2-2": ["제자리에 있는"],
  "4-2-3": ["안정적인"],
  "4-2-20": ["속도감 있는 액션"],
  "4-1-7": ["편안한 표정"],
  "0-11-0": ["고요한"],
  "0-11-12": ["평온한"],
  "sheet-calm": ["평온한"],
  "sheet-sedate": ["차분한"],
  "4-3-2": ["시크한 스타일"],
  "0-10-0": ["부드러운 조명"],
  "1-2-4": ["얕은 심도"],
  "0-11-4": ["꿈같은"],
  "0-11-8": ["비현실적으로 아름다운"],
  "0-11-1": ["신비로운"],
  "0-11-11": ["이세계의"],
};
