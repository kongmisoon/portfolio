// Archive 데이터. 아래 항목은 모두 특정 개인과 무관한 "예시" 학습 기록입니다.
// 실제 공부한 내용으로 바꿔서 사용하세요. 대상자를 식별할 수 있는 정보는 넣지 않습니다.
// 사진을 쓰려면 항목에 image: 'images/archive/파일명.jpg', imageAlt: '사진 설명' 을 추가하세요.
// 사진이 없으면 단색 바탕이 표시됩니다.

const CATEGORIES = [
  { id: 'all', label: '전체' },
  { id: 'counsel', label: '상담심리' },
  { id: 'care', label: '암환자 간호·요양' },
  { id: 'food', label: '식품영양·요리' },
  { id: 'art', label: '푸드아트·식탁' },
  { id: 'space', label: '공간·플라워' },
];

const ARCHIVE_ENTRIES = [
  {
    id: 1,
    image: 'images/archive/01.jpg',
    imageAlt: '해 질 녘 바다를 바라보며 나란히 앉은 두 사람의 실루엣',
    credit: { author: 'PattayaPatrol', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:DSC_8691_Two_people_relaxing_in_deck_chairs_under_a_tree_watching_the_sun_shimmer_on_the_calm_sea_at_sunset.jpg' },
    category: 'counsel',
    date: '2026.11',
    title: '경청의 세 층위: 들리는 말, 느껴지는 말, 말하지 않은 말',
    summary: '내용을 듣는 것에서 감정을 듣는 것으로, 다시 필요를 듣는 것으로 넘어가는 순서를 정리했다. 조언보다 되묻기가 먼저라는 점이 핵심.',
    tags: ['적극적 경청', '공감', '질문법'],
  },
  {
    id: 2,
    image: 'images/archive/02.jpg',
    imageAlt: '돌로 된 벽에 난 푸른색 닫힌 문',
    credit: { author: 'Radomianin', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Dorfkirche_Sanitz_(main_door),_2025-04-20.jpg' },
    category: 'counsel',
    date: '2026.10',
    title: '암환우와 보호자의 마음챙김',
    summary: '아픈 사람과 곁을 지키는 사람 모두에게 필요한 마음 돌봄을 정리했다. 지금 이 순간의 호흡과 감각에 머무는 연습, 감정을 판단하지 않고 알아차리기, 보호자가 스스로를 돌보는 방법을 개념 중심으로 요약했다. 학습 노트이며 심리 치료를 대신하지 않는다.',
    tags: ['마음챙김', '암환우', '보호자 돌봄'],
  },
  {
    id: 3,
    image: 'images/archive/03.jpg',
    imageAlt: '플래너에 메모를 적는 손',
    credit: { author: 'Shixart1985', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Hands_of_a_woman_writing_notes_in_her_planner_closeup.jpg' },
    category: 'care',
    date: '2026.11',
    title: '관찰과 해석을 나눠서 기록하기',
    summary: '"기운이 없어 보인다"는 해석이고, "식사량이 평소의 절반이었다"는 관찰이다. 기록은 관찰을 먼저 적고 해석은 따로 둔다는 연습 노트.',
    tags: ['관찰', '기록', '암환자 간호'],
    detail: {
      intro: '돌봄 기록은 나중에 읽는 사람이 같은 장면을 떠올릴 수 있어야 한다. 그래서 본 것과 짐작한 것을 나눠 적는 연습을 했다.',
      sections: [
        { heading: '관찰과 해석 나누기', items: [
          '관찰: 점심 죽을 절반 남겼다. 숟가락을 든 채 10분쯤 앉아 있었다.',
          '해석: 입맛이 없어 보인다. 기운이 없는 것 같다.',
          '관찰은 누가 봐도 같은 내용이고, 해석은 사람마다 다르다. 관찰을 먼저 적고 해석은 따로 둔다.',
        ] },
        { heading: '하루에 남기는 항목', items: [
          '식사: 시각, 먹은 양, 먹은 뒤 반응',
          '수분: 마신 시각과 대략의 양',
          '수면과 활동: 잠든 시각, 깨어 있던 시간, 걸은 거리',
          '증상: 환자가 한 말을 그대로, 언제부터인지, 얼마나 지속됐는지',
          '복약: 정해진 시각에 먹었는지 (약은 처방대로만, 기록은 확인용)',
        ] },
        { heading: '의료진에게 전할 때', items: [
          '"요즘 잘 못 먹어요" 대신 "이틀 동안 하루 한 끼, 절반씩"처럼 숫자와 기간으로 말한다.',
          '물어볼 것은 방문 전에 세 가지 이내로 적어 간다.',
        ] },
      ],
      note: '기록 양식에 대한 학습 노트이며, 증상을 판단하는 기준이 아닙니다. 증상이 걱정되면 의료진에게 바로 연락합니다.',
    },
  },
  {
    id: 4,
    image: 'images/archive/04.jpg',
    imageAlt: '손을 맞잡고 걷는 두 사람',
    credit: { author: 'Crew crew', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Crew_2016-01-10_(Unsplash_xCmvrpzctaQ).jpg' },
    category: 'care',
    date: '2026.09',
    title: '일상을 지키는 돌봄: 해 주는 것과 함께 하는 것',
    summary: '요양보호의 기본 태도를 정리했다. 대신 해 주기보다 스스로 할 수 있는 부분을 남겨 두는 것이 존엄을 지키는 방법이라는 내용.',
    tags: ['요양보호', '자립 지원', '존엄'],
    detail: {
      intro: '아픈 사람 곁에서 해 줄 수 있는 일은 많다. 그중 무엇을 남겨 둘지 정하는 일이 돌봄의 태도라고 정리했다.',
      sections: [
        { heading: '해 주는 것과 함께 하는 것', items: [
          '대신 하면 빠르지만, 스스로 할 수 있는 부분까지 가져가면 자신감도 같이 가져가게 된다.',
          '단추 채우기, 컵 들기, 메뉴 고르기처럼 할 수 있는 한 가지를 남겨 둔다.',
          '도움이 필요한 순간에는 "해 드릴까요?" 대신 "어디부터 도와드릴까요?"라고 묻는다.',
        ] },
        { heading: '선택권 돌려주기', items: [
          '식사 시간, 앉는 자리, 입을 옷처럼 작은 일에서 두 가지 중 고르게 한다.',
          '거절해도 괜찮은 분위기를 만든다. 거절은 그날의 컨디션을 알려 주는 정보다.',
        ] },
        { heading: '곁에 있는 사람도 돌본다', items: [
          '보호자가 지치면 돌봄의 질도 떨어진다. 쉬는 시간과 도움 요청도 돌봄 계획에 넣는다.',
          '혼자 감당하지 않도록 가족, 지역 돌봄 서비스, 병원 사회복지 상담을 알아 둔다.',
        ] },
      ],
      note: '요양보호의 기본 태도를 정리한 학습 노트입니다. 구체적인 돌봄 방법은 담당 의료진과 돌봄 전문가의 안내를 따릅니다.',
    },
  },
  {
    id: 5,
    image: 'images/archive/05.jpg',
    imageAlt: '영양성분표가 인쇄된 식품 포장을 가까이서 찍은 사진',
    credit: { author: 'B137', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Nutrition_Facts_label_with_94%25_saturated_fat_per_serving.jpg' },
    category: 'food',
    date: '2026.12',
    title: '건강한 식재료 챙기기: 성분표 분석, 칼로리 계산, 영양 밸런스 식단',
    summary: '장보기부터 식단까지 한 흐름으로 정리했다. 성분표는 1회 제공량을 먼저 보고 나트륨, 당류, 포화지방 순으로 비교한다. 칼로리는 탄수화물, 단백질, 지방의 그램 수에서 계산하고, 한 끼 접시는 곡류, 단백질, 채소의 균형으로 맞춘다. 일반적인 영양 학습 노트이며 개인별 식사 처방이 아니다.',
    tags: ['성분표 분석', '칼로리 계산', '영양 밸런스', '식단'],
  },
  {
    id: 6,
    image: 'images/archive/06.jpg',
    imageAlt: '빵 한 조각과 함께 나온 김이 나는 채소 수프',
    credit: { author: 'PattayaPatrol', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:DFC_3982_A_steaming_bowl_of_homemade_vegetable_soup_garnished_with_chopped_parsley_served_with_a_slice_of_rustic_brown_bread.jpg' },
    category: 'food',
    date: '2026.10',
    title: '항암식단의 연구와 시도',
    summary: '입맛이 변하고 식욕이 떨어진 사람도 먹을 수 있는 식탁을 찾아 가족으로서 시도한 기록. 향, 온도, 질감, 양을 바꿔 가며 무엇이 부담을 줄였는지 적었다. 개인 경험이며 치료 중에는 반드시 의료진, 영양사와 상의해야 한다.',
    tags: ['항암식단', '경험 기록', '시도와 관찰'],
    detail: {
      intro: '항암식단을 "암을 이기는 음식"으로 읽지 않기로 했다. 특정 음식이 암을 낫게 한다는 근거로 쓰지 않고, 치료 중에도 먹을 수 있는 식탁을 지키는 일로 정리했다.',
      sections: [
        { heading: '증상별로 시도해 본 것', items: [
          '속이 울렁일 때: 한 번에 적게, 여러 번 나눠 먹는다. 뜨거운 음식보다 식힌 음식이 냄새 부담이 적었다.',
          '입맛이 변했을 때: 금속 맛이 나면 플라스틱이나 나무 수저를 쓴다. 맛이 밋밋하면 레몬, 허브처럼 약한 향으로 보완한다.',
          '입안이 헐었을 때: 부드럽고 미지근한 음식으로 맞추고, 자극적인 맛은 피한다.',
          '식욕이 없을 때: 양을 줄이고 좋아하는 음식을 한 입 크기로 낸다. 국물, 죽, 스무디처럼 넘기기 편한 질감을 활용한다.',
        ] },
        { heading: '식품 안전', items: [
          '치료 중에는 면역이 낮아질 수 있어 익혀 먹고, 조리 도구와 손 위생을 챙긴다.',
          '생식, 회, 반숙 달걀, 살균하지 않은 식품은 먹어도 되는지 의료진에게 먼저 확인한다.',
        ] },
        { heading: '건강기능식품과 민간요법', items: [
          '치료 약과 상호작용이 있을 수 있어 먹기 전에 의료진이나 영양사에게 상의한다.',
          '"좋다더라"는 말은 근거가 아니다. 출처가 논문인지, 광고인지부터 구분한다.',
        ] },
        { heading: '식탁 차리기', items: [
          '작은 접시와 따뜻한 색 그릇으로 양에 대한 부담을 줄인다.',
          '향이 강한 꽃은 두지 않는다. 식탁 위 꽃은 낮고 향이 약한 것으로 고른다.',
          '먹은 양보다 먹은 뒤의 반응을 기록한다. 관찰과 해석은 나눠 적는다.',
        ] },
      ],
      note: '가족으로서의 시도와 일반적인 영양 교육 내용을 정리한 학습 기록이며 의료 조언이 아닙니다. 식사 제한과 보충제는 치료 단계에 따라 달라서 반드시 의료진, 영양사와 상의합니다.',
    },
  },
  {
    id: 7,
    image: 'images/archive/07.jpg',
    imageAlt: '생선, 아스파라거스, 아티초크가 놓인 17세기 정물화',
    credit: { author: 'Jacob van Es', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Jacob_Foppens_van_Es_-_Still_life_with_a_fish_on_a_terracotta_plate,_asparagus,_artichokes_and_cherries_in_a_scalloped_dish,_cheese,_bread_rolls_on_a_table_top.jpg' },
    category: 'art',
    date: '2026.11',
    title: '식탁 위의 아트와 치유: 식재료로 하는 푸드아트',
    summary: '요리는 가장 가까운 아트라고 생각한다. 환자와 가족이 함께 앉는 식탁을 케이터링과 스타일링의 눈으로 바라보고, 식재료의 색과 모양으로 작은 그림을 올려 보는 시도. 먹는 일이 치유의 시간이 되도록 접시 위를 디자인한다.',
    tags: ['푸드아트', '식탁 스타일링', '케이터링', '치유'],
  },
  {
    id: 8,
    image: 'images/archive/08.jpg',
    imageAlt: '창가 탁자 위에 꽃과 과일이 놓인 17세기 정물화',
    credit: { author: 'Balthasar van der Ast', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Balthasar_van_der_Ast_-_Flowers_and_Fruit_on_a_Table_-_Georgium.jpg' },
    category: 'space',
    date: '2026.12',
    title: '꽃이 있는 키친: 치유하는 식탁 공간 디자인',
    summary: '키친을 요리하는 곳에서 함께 회복하는 곳으로 다시 설계하는 아이디어 노트. 창가의 허브 화단, 식탁 중앙의 계절 꽃 한 송이, 향이 약하고 색이 따뜻한 꽃 고르기, 앉은 눈높이에 맞춘 조명과 동선을 한 장면으로 묶었다.',
    tags: ['키친 디자인', '플라워', '공간 스타일링', '치유 공간'],
  },
  {
    id: 9,
    category: 'care',
    date: '2026.09',
    title: '난소암 치료 논문 읽기: 근거의 강도 구분하기',
    summary: '보호자가 치료 이야기를 이해하려고 PubMed 논문을 찾아 읽은 노트. 임상시험 원저와 리뷰, 증례를 구분하고 백금저항성 난소암 연구의 흐름을 정리했다.',
    tags: ['문헌 읽기', '난소암', '근거 구분'],
    detail: {
      intro: '치료를 고르는 글이 아니라, 용어와 근거의 강도를 구분하는 연습이다. 치료 결정은 담당 의료진과 환자가 함께 한다.',
      sections: [
        { heading: '논문을 읽는 순서', items: [
          '원저(임상시험)와 리뷰를 먼저 나눈다. 리뷰의 수치는 다른 연구를 인용한 것이다.',
          '근거의 무게는 대략 무작위배정 3상, 관찰연구, 리뷰, 증례보고 순서로 본다.',
          '연구비 출처와 이해상충, 정정 공지가 있는지 확인한다.',
        ] },
        { heading: '백금저항성 난소암이란', items: [
          '백금 기반 항암 치료를 받은 뒤 6개월 이내에 다시 진행한 경우를 말한다. (KEYNOTE-B96 연구의 대상 기준)',
          '예전에는 항암제 단독 요법이 중심이었고 무진행생존과 효과 지속이 짧다는 한계가 있었다.',
        ] },
        { heading: '최근 3상 연구 세 갈래 (리뷰 정리)', items: [
          'MIRASOL: 엽산수용체알파(FRα)가 양성인 경우에 쓰는 항체-약물접합체, 미르베툭시맙 소라반신',
          'KEYNOTE-B96: PD-L1 CPS 양성 집단에서 펨브롤리주맙과 주간 파클리탁셀(베바시주맙은 선택)',
          'ROSELLA: 렐라코릴란트와 nab-파클리탁셀, 종양 바이오마커가 아닌 임상 기준으로 선별',
          '세 연구는 우열을 가리는 것이 아니라, 바이오마커, 이전 치료 이력, 부작용 위험, 환자 선호를 함께 보고 순서를 정하라고 말한다.',
        ] },
        { heading: 'KEYNOTE-B96 원저에서 읽은 것', items: [
          '대상: 643명, 위약 대조 이중맹검 3상.',
          '무진행생존 중앙값(전체 집단): 8.3개월 대 6.4개월 (HR 0.70).',
          '전체생존 중앙값(전체 집단): 17.7개월 대 14.0개월 (HR 0.82).',
          '3등급 이상 치료 관련 이상반응: 68% 대 55%. 효과와 함께 부담도 늘었다.',
          '연구비는 제약회사(MSD)가 지원했다. 이 논문에는 정정 공지가 게시되어 있어 수치는 원문으로 확인해야 한다.',
        ] },
        { heading: '읽고 나서 조심하기로 한 것', items: [
          '중앙값은 집단의 가운데 값이지 한 사람의 결과가 아니다.',
          '같은 약이라도 암종이 다르면 결과를 그대로 옮기지 않는다. (자궁경부암 메타분석은 난소암에 적용하지 않았다.)',
          '인터넷 요약보다 원문 초록을 먼저 보고, 모르는 부분은 진료 때 질문으로 바꿔 간다.',
        ] },
      ],
      sources: [
        { label: 'Colombo 외, Lancet 2026 (KEYNOTE-B96, 원저)', url: 'https://doi.org/10.1016/S0140-6736(26)00602-1' },
        { label: 'Liu 외, Int J Womens Health 2026 (치료 순서, 리뷰)', url: 'https://doi.org/10.2147/IJWH.S624084' },
        { label: 'Noronha 외, Ther Adv Med Oncol 2026 (ADC 외 전략, 리뷰)', url: 'https://doi.org/10.1177/17588359261480350' },
      ],
      note: '논문 정보는 PubMed 검색 결과를 바탕으로 정리했습니다. 학습 기록이며 의료 조언이 아닙니다. 특정 개인의 치료와 무관합니다.',
    },
  },
];

const PROFILE_CREDIT = {
  author: 'Ronald Saunders',
  license: 'CC BY-SA 2.0',
  url: 'https://commons.wikimedia.org/wiki/File:Flickr_-_ronsaunders47_-_BLOOMS_ON_THE_TABLE._1..jpg',
};
