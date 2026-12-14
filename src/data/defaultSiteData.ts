import { AppSiteData, ThemePreset } from '../types/site';

export const GENERATED_IMAGES = {
  hero: '/assets/aistudio/image_94e7f977.png',
  mainHall: '/assets/aistudio/KakaoTalk_20261124_112924012_fda5d261.jpg',
  diningRoom: '/assets/aistudio/KakaoTalk_20261124_112924012_02_9e60f602.jpg',
  terrace: '/assets/aistudio/KakaoTalk_20261124_112924012_03_74751379.jpg',
  styling: '/assets/aistudio/KakaoTalk_20261124_112924012_04_7da80015.jpg',
  hallWide: '/assets/aistudio/KakaoTalk_20261124_112924012_06_11b4b9f2.jpg',
  loungeAngle: '/assets/aistudio/KakaoTalk_20261124_112924012_01_36b3ccee.jpg',
  sofaCorner: '/assets/aistudio/KakaoTalk_20261124_112924012_09_dec9cc86.jpg',
  terraceWindow: '/assets/aistudio/KakaoTalk_20261124_112924012_07_22a3a828.jpg',
  terraceDecor: '/assets/aistudio/KakaoTalk_20261124_112924012_08_1b2d7f8c.jpg',
  restroom: '/assets/aistudio/KakaoTalk_20261124_112924012_05_e3b9daef.jpg',
} as const;

export const IMAGE_PRESET_OPTIONS = [
  {
    id: 'hero',
    label: '메인 대표 배너 이미지',
    url: GENERATED_IMAGES.hero,
  },
  {
    id: 'mainHall',
    label: '메인 파티 홀 전경 (테이블·TV)',
    url: GENERATED_IMAGES.mainHall,
  },
  {
    id: 'diningRoom',
    label: '실내 테라스 & 전기그릴 바비큐',
    url: GENERATED_IMAGES.diningRoom,
  },
  {
    id: 'terrace',
    label: '네이비 소파 라운지 & 포토월',
    url: GENERATED_IMAGES.terrace,
  },
  {
    id: 'styling',
    label: '인덕션 주방 & 와인잔·식기',
    url: GENERATED_IMAGES.styling,
  },
  {
    id: 'hallWide',
    label: '입구 · 홀 · 테라스 넓은 전경',
    url: GENERATED_IMAGES.hallWide,
  },
  {
    id: 'loungeAngle',
    label: '다이닝 테이블 & 소파 라운지',
    url: GENERATED_IMAGES.loungeAngle,
  },
  {
    id: 'sofaCorner',
    label: '스탠드 조명 & 소파 감성 코너',
    url: GENERATED_IMAGES.sofaCorner,
  },
  {
    id: 'terraceWindow',
    label: '창가 인조잔디 테라스 캠핑석',
    url: GENERATED_IMAGES.terraceWindow,
  },
  {
    id: 'terraceDecor',
    label: '실내 테라스 파티 가랜드 전경',
    url: GENERATED_IMAGES.terraceDecor,
  },
  {
    id: 'restroom',
    label: '깔끔한 마블 타일 전용 화장실',
    url: GENERATED_IMAGES.restroom,
  },
];

export const DISPLAY_FONT_OPTIONS = [
  {
    id: 'noto-serif',
    label: 'Noto Serif KR (클래식 명조)',
    value: "'Noto Serif KR', 'Cormorant Garamond', serif",
  },
  {
    id: 'gowun-batang',
    label: '고운바탕 (단아한 서정 명조)',
    value: "'Gowun Batang', 'Cormorant Garamond', serif",
  },
  {
    id: 'hahmlet',
    label: '함렛 (모던 에디토리얼 세리프)',
    value: "'Hahmlet', 'Noto Serif KR', serif",
  },
  {
    id: 'noto-sans',
    label: 'Noto Sans KR (컨템포러리 고딕)',
    value: "'Noto Sans KR', sans-serif",
  },
];

export const BODY_FONT_OPTIONS = [
  {
    id: 'noto-sans',
    label: 'Noto Sans KR (균형 잡힌 고딕)',
    value: "'Noto Sans KR', sans-serif",
  },
  {
    id: 'ibm-plex',
    label: 'IBM Plex Sans KR (선명한 모던 산스)',
    value: "'IBM Plex Sans KR', 'Noto Sans KR', sans-serif",
  },
  {
    id: 'gowun-dodum',
    label: '고운돋움 (부드러운 감성 고딕)',
    value: "'Gowun Dodum', 'Noto Sans KR', sans-serif",
  },
  {
    id: 'gowun-batang',
    label: '고운바탕 (에디토리얼 본문 명조)',
    value: "'Gowun Batang', serif",
  },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'ivory-royal-plum',
    name: '아이보리 가든 & 로열 플럼',
    description: '따스한 웜 아이보리 바탕에 깊고 우아한 보라빛 포인트를 더한 데일리가든 시그니처 무드',
    theme: {
      presetId: 'ivory-royal-plum',
      backgroundColor: '#FAF7F2',
      surfaceColor: '#F2ECE1',
      cardColor: '#FFFFFF',
      textColor: '#1E1824',
      mutedColor: '#655D6D',
      accentColor: '#5E2B97',
      accentHoverColor: '#4A1D7A',
      accentSoftColor: '#EFE8F8',
      borderColor: '#E5DEC9',
      displayFont: "'Noto Serif KR', 'Cormorant Garamond', serif",
      bodyFont: "'Noto Sans KR', sans-serif",
      radiusStyle: 'soft',
    },
  },
  {
    id: 'alabaster-lavender',
    name: '알라바스터 & 소프트 바이올렛',
    description: '밝고 투명한 크림 톤과 선명한 바이올렛 포인트로 화사한 브라이덜 샤워 감성 구현',
    theme: {
      presetId: 'alabaster-lavender',
      backgroundColor: '#FCFBF8',
      surfaceColor: '#F3EFF7',
      cardColor: '#FFFFFF',
      textColor: '#211A2C',
      mutedColor: '#6D6478',
      accentColor: '#6D28D9',
      accentHoverColor: '#5B21B6',
      accentSoftColor: '#EDE9FE',
      borderColor: '#E6DFF0',
      displayFont: "'Gowun Batang', 'Cormorant Garamond', serif",
      bodyFont: "'Gowun Dodum', 'Noto Sans KR', sans-serif",
      radiusStyle: 'arch',
    },
  },
  {
    id: 'linen-mulberry',
    name: '리넨 아이보리 & 딥 멀베리',
    description: '차분한 린넨 베이지와 와인빛이 감도는 멀베리 퍼플이 조화를 이루는 프라이빗 다이닝 무드',
    theme: {
      presetId: 'linen-mulberry',
      backgroundColor: '#F7F3EA',
      surfaceColor: '#ECE5D8',
      cardColor: '#FCFBF7',
      textColor: '#241B23',
      mutedColor: '#6B5E69',
      accentColor: '#702963',
      accentHoverColor: '#561E4C',
      accentSoftColor: '#F3E5F0',
      borderColor: '#DFD6C7',
      displayFont: "'Hahmlet', 'Noto Serif KR', serif",
      bodyFont: "'IBM Plex Sans KR', 'Noto Sans KR', sans-serif",
      radiusStyle: 'sharp',
    },
  },
  {
    id: 'midnight-amethyst',
    name: '미드나잇 퍼플 살롱 (다크)',
    description: '깊은 밤의 와인 파티와 연말 프라이빗 게더링을 위한 딥 플럼 다크 에디션',
    theme: {
      presetId: 'midnight-amethyst',
      backgroundColor: '#16111D',
      surfaceColor: '#211A2B',
      cardColor: '#282034',
      textColor: '#F8F5FC',
      mutedColor: '#B8AEC6',
      accentColor: '#7E22CE',
      accentHoverColor: '#6B21A8',
      accentSoftColor: '#36264B',
      borderColor: '#3B2F4A',
      displayFont: "'Noto Serif KR', 'Cormorant Garamond', serif",
      bodyFont: "'Noto Sans KR', sans-serif",
      radiusStyle: 'soft',
    },
  },
];

export const DEFAULT_SITE_DATA: AppSiteData = {
  theme: THEME_PRESETS[0].theme,
  content: {
    brandName: '파티룸 데일리가든',
    heroKicker: '경기도 화성시 동탄영천로 105',
    heroTitle: '평범한 하루를 특별한 추억으로 만들어 드립니다.',
    heroSubtitle:
      '소중한 사람들과 함께하는 시간은 언제나 특별해야 합니다. 생일파티, 브라이덜 샤워, 기념일, 친구들과의 모임, 가족 행사까지, 오직 우리만을 위한 프라이빗한 공간에서 누구의 방해도 없이 편안하고 자유롭게 즐겨보세요. 일상의 작은 순간도 오래도록 기억에 남을 수 있도록, 특별한 공간과 따뜻한 분위기를 준비했습니다.',
    heroCtaLabel: '프라이빗 예약 문의',
    heroImage: GENERATED_IMAGES.hero,
    heroImageCaption: '동탄 파티룸 데일리가든 · 경기도 화성시 동탄영천로 105 이든앤스페이스 4층',
    aboutKicker: '공간 철학',
    aboutTitle: '동탄에서 만나는 우리만의\n프라이빗 가든 라운지',
    aboutLead:
      '파티룸 데일리가든은 경기도 화성시 동탄영천로 105 이든앤스페이스 4층에 자리한 약 20평 규모의 단독 프라이빗 파티 공간입니다.',
    aboutBody:
      '사계절 날씨에 구애받지 않는 실내 테라스와 실내 전기그릴 바비큐 시설, 취사가 가능한 주방(인덕션 2구·냉장고·조리도구), 대형 TV와 오락기, 14종의 보드게임까지 즐거운 모임을 위한 모든 요소를 한곳에 담았습니다. 반려견 동반 입장이 가능해 소중한 가족·친구·반려견과 함께 눈치 보지 않고 온전한 추억을 만드실 수 있습니다.',
    capacitySummary: '기준 4인 · 최대 12인',
    priceSummary: '낮 타임 60,000원~',
    hoursSummary: '데이 · 올데이 · 올나잇',
    locationSummary: '화성 동탄영천로 105 (4층)',
    address: '경기도 화성시 동탄영천로 105, 이든앤스페이스 빌딩 4층 (영천동 878-1)',
    phone: '네이버 예약 · 1:1 톡톡 문의',
    email: '동탄 이든앤스페이스 4층 단독 대관',
    parkingNote: '건물 지하 주차장 1대 무료 지원 (퇴실 1시간 전 차량번호 등록 필수) · 지하 2층 47번 기둥 맞은편 9호기 엘리베이터 이용',
    footerNote: '© 2026 파티룸 데일리가든 (경기도 화성시 동탄영천로 105 이든앤스페이스 4층). 프라이빗 단독 대관 운영.',
    notificationWebhookUrl: '',
    managerEmail: '',
    naverTalkUrl: '',
    socialLinks: {
      instagramUrl: 'https://instagram.com',
      instagramHandle: '@dailygarden_dongtan',
      kakaoChannelUrl: 'https://pf.kakao.com',
      naverBlogUrl: 'https://blog.naver.com',
      naverMapUrl: 'https://map.naver.com/p/entry/place/1197523258',
      naverBookingUrl: 'https://map.naver.com/p/entry/place/1197523258?placePath=%2Fbooking',
    },
  },
  spaces: [
    {
      id: 'space-main-hall',
      indexLabel: '01. 메인 파티 라운지',
      name: '약 20평 단독 실내 파티 홀',
      subtitle: '대형 다이닝 테이블과 오락기·보드게임이 어우러진 프라이빗 메인 공간',
      capacity: '기준 4인 · 최대 12인',
      area: '약 20평 단독 대관',
      hourlyPrice: 60000,
      minimumHours: 5,
      description:
        '화성 동탄영천로 105 이든앤스페이스 4층에 위치한 데일리가든의 중심 라운지입니다. 넉넉한 다이닝 테이블과 포토존, 대형 TV 및 블루투스 스피커, 오락기와 14종의 보드게임이 구비되어 있어 생일파티, 브라이덜 샤워, 소규모 모임에 최적화되어 있습니다.',
      amenities: [
        '대형 TV · 블루투스 스피커 · 오락기 & 보드게임 14종',
        '취사 가능 주방 (인덕션 2구 · 냉장고 · 조리도구 및 식기 완비)',
        '기준 4인 / 최대 12인 프라이빗 단독 사용',
        '지하 주차장 1대 무료 지원 (B2층 47번 기둥 앞 9호기 엘리베이터)',
      ],
      image: GENERATED_IMAGES.mainHall,
      imageAlt: '파티룸 데일리가든 메인 파티 홀 전경과 대형 테이블, 소파, TV',
    },
    {
      id: 'space-dining-room',
      indexLabel: '02. 실내 테라스 & 바비큐',
      name: '실내 테라스 & 전기그릴 바비큐 존',
      subtitle: '날씨 걱정 없이 사계절 내내 즐기는 프라이빗 바비큐·다이닝',
      capacity: '기준 4인 · 최대 12인',
      area: '실내 테라스 포함',
      hourlyPrice: 110000,
      minimumHours: 10,
      description:
        '야외 감성을 그대로 담은 실내 테라스 공간에서 날씨나 계절 제약 없이 바비큐 파티를 즐기실 수 있습니다. 실내 전기그릴 바비큐 옵션은 당일 추가도 가능하며, 외부 음식 배달과 주류 반입 모두 자유롭습니다.',
      amenities: [
        '실내 전기그릴 바비큐 이용 가능 (당일 옵션 추가 가능)',
        '브라이덜 샤워 · 기념일 캔들 & 테이블 세팅 연출',
        '외부 음식 · 케이터링 · 주류 자유 반입 (콜키지 프리)',
        '올데이 패키지 (12:00 – 22:00) 여유로운 종일 이용 가능',
      ],
      image: GENERATED_IMAGES.diningRoom,
      imageAlt: '인조잔디와 캠핑 의자, 전기그릴이 준비된 실내 테라스 바비큐 존',
    },
    {
      id: 'space-terrace-lounge',
      indexLabel: '03. 반려견 동반 & 올나잇',
      name: '반려견 동반 · 올나잇 패키지',
      subtitle: '사랑하는 반려견과 함께 밤새도록 편안하게 머무는 프라이빗 스테이',
      capacity: '기준 4인 · 최대 12인',
      area: '전 구역 애견 동반 가능',
      hourlyPrice: 120000,
      minimumHours: 15,
      description:
        '소중한 반려견도 함께 초대할 수 있는 동탄 데일리가든만의 특화 이용 안내입니다. 낮 타임(12:00–17:00), 올데이(12:00–22:00)는 물론 밤 타임 올나잇 패키지(19:00–익일 10:00)로 늦은 밤까지 여유롭게 파티를 이어가세요.',
      amenities: [
        '반려견 동반 입장 가능 (애견 동반 보증금 안내 적용)',
        '밤 타임 올나잇 패키지 (19:00 – 익일 10:00) 운영',
        '낮 타임 데이 패키지 (12:00 – 17:00) 60,000원부터',
        '화성 · 동탄 · 오산 · 용인 남부권 접근성 우수',
      ],
      image: GENERATED_IMAGES.terrace,
      imageAlt: '따뜻한 플로어 조명과 네이비 소파가 마련된 프라이빗 라운지 공간',
    },
  ],
  posts: [
    {
      id: 'post-bridal-lavender',
      title: '동탄 데일리가든 브라이덜 샤워 & 기념일 테이블 스타일링 기록',
      category: '파티 후기',
      summary:
        '경기도 화성시 동탄영천로 105 이든앤스페이스 4층에서 진행된 감성 브라이덜 샤워와 캔들 테이블 연출 후기를 소개합니다.',
      content: `동탄테크노밸리 이든앤스페이스 4층에 위치한 파티룸 데일리가든에서 열린 주말 브라이덜 샤워 기록입니다.

약 20평 규모의 단독 공간을 우리 일행만 프라이빗하게 사용할 수 있어 다른 팀 눈치 보지 않고 음악과 대화를 마음껏 즐길 수 있었습니다. 대형 테이블 위에 보라빛 포인트 플라워와 캔들을 배치하고, 외부에서 준비해 온 디저트와 와인을 곁들이며 특별한 오후를 보냈습니다.

지하 2층 47번 기둥 맞은편 9호기 엘리베이터로 바로 4층까지 이동할 수 있어 파티 소품이나 음식을 옮기기에도 무척 편리했다는 후기를 남겨주셨습니다.`,
      author: '데일리가든 운영팀',
      publishedAt: '2026-12-01',
      readTime: '3분 읽기',
      coverImage: GENERATED_IMAGES.loungeAngle,
      featured: true,
      published: true,
      tags: ['동탄파티룸', '브라이덜샤워', '데일리가든'],
    },
    {
      id: 'post-styling-guide',
      title: '실내 테라스 전기그릴 바비큐와 보드게임 14종 즐기기 가이드',
      category: '공간 스타일링',
      summary:
        '인덕션 2구 주방부터 당일 추가 가능한 실내 전기그릴 바비큐, 오락기·보드게임 활용 팁까지 한눈에 정리했습니다.',
      content: `파티룸 데일리가든은 음식 준비와 놀 거리가 한 공간에 모두 갖춰져 있어 모임 준비 부담이 적습니다.

1. 실내 전기그릴 바비큐: 비가 오거나 추운 날에도 실내 테라스에서 쾌적하게 고기 파티를 즐길 수 있습니다. 바비큐 옵션은 사전 예약은 물론 당일 추가 신청도 가능합니다.
2. 취사 가능한 주방: 인덕션 2구, 냉장고, 기본 조리도구 및 식기가 준비되어 있어 간단한 요리나 밀키트 조리도 간편합니다.
3. 엔터테인먼트: 대형 TV와 블루투스 스피커로 원하는 플레이리스트와 영상을 재생할 수 있고, 오락기와 14종의 다양한 보드게임이 구비되어 있어 시간이 금세 지나갑니다.`,
      author: '데일리가든 운영팀',
      publishedAt: '2026-11-24',
      readTime: '3분 읽기',
      coverImage: GENERATED_IMAGES.diningRoom,
      featured: false,
      published: true,
      tags: ['동탄바비큐파티', '실내테라스', '보드게임'],
    },
    {
      id: 'post-winter-promo',
      title: '낮 타임·올데이·올나잇 패키지별 이용 시간 및 요금 안내',
      category: '이벤트·프로모션',
      summary:
        '기준 4인(최대 12인) 프라이빗 모임을 위한 데이(6만원~), 올데이(11만원~), 밤 타임 올나잇(12만원~) 구성을 확인하세요.',
      content: `모임 성격과 일정에 맞춰 합리적으로 선택하실 수 있도록 시간대별 패키지를 운영하고 있습니다.

• 낮 타임 (12:00 – 17:00): 60,000원부터~ (브라이덜 샤워, 낮 생일파티, 모임 추천)
• 올데이 (12:00 – 22:00): 110,000원부터~ (낮부터 밤까지 여유로운 종일 행사 추천)
• 밤 타임 · 올나잇 (19:00 – 익일 10:00): 120,000원부터~ (저녁 바비큐, 와인 모임, 밤샘 파티 추천)

※ 기준 인원은 4명, 최대 수용 인원은 12명이며 요일(평일/주말) 및 시즌·추가 옵션에 따라 요금이 달라질 수 있습니다. 정확한 실시간 예약 현황은 네이버 예약 및 문의 폼을 통해 확인해 주세요.`,
      author: '데일리가든 운영팀',
      publishedAt: '2026-11-18',
      readTime: '2분 읽기',
      coverImage: GENERATED_IMAGES.mainHall,
      featured: false,
      published: true,
      tags: ['동탄올나잇', '데이패키지', '대관요금'],
    },
    {
      id: 'post-terrace-evening',
      title: '반려견 동반 파티룸 이용 안내 및 에티켓 가이드',
      category: '이용 안내',
      summary:
        '사랑하는 반려견과 함께 동탄 데일리가든을 방문하시는 분들을 위한 애견 동반 수칙과 보증금 안내입니다.',
      content: `파티룸 데일리가든은 소중한 반려견과 함께 특별한 기념일을 보낼 수 있는 애견 동반 가능 파티룸입니다.

반려견과 함께 방문하실 경우 예약 시 미리 동반 여부를 알려주셔야 하며, 쾌적한 공간 관리를 위해 별도의 애견 동반 보증금 규정이 적용됩니다. 퇴실 시 공간 컨디션 확인 후 안내 절차에 따라 반환해 드립니다.

실내 패드 및 기본 에티켓을 함께 지켜주시면 다음 팀도 쾌적하게 공간을 이용하실 수 있습니다.`,
      author: '데일리가든 운영팀',
      publishedAt: '2026-11-09',
      readTime: '2분 읽기',
      coverImage: GENERATED_IMAGES.terraceWindow,
      featured: false,
      published: true,
      tags: ['반려견동반파티룸', '동탄애견동반', '이용에티켓'],
    },
    {
      id: 'post-usage-notice',
      title: '이든앤스페이스 4층 오시는 길 및 무료 주차(1대) 등록 안내',
      category: '이용 안내',
      summary:
        '경기도 화성시 동탄영천로 105 지하 주차장 이용 방법과 9호기 엘리베이터 동선, 주차 등록 시간을 꼭 확인해 주세요.',
      content: `파티룸 데일리가든 방문 시 빠르고 편리한 입실을 위한 오시는 길 및 주차 안내입니다.

1. 주소: 경기도 화성시 동탄영천로 105, 이든앤스페이스 빌딩 4층 (지번: 영천동 878-1)
2. 엘리베이터 안내: 건물 지하 주차장에 주차하신 뒤, 지하 2층 47번 기둥 맞은편에 위치한 엘리베이터(9호기)를 이용하시면 가장 빠르게 4층으로 올라오실 수 있습니다.
3. 무료 주차 지원: 예약 당 차량 1대 무료 주차가 지원됩니다. 원활한 출차를 위해 반드시 퇴실 1시간 전까지 차량 번호를 전달해 주셔야 주차 등록이 완료됩니다. (추가 차량은 이용 시간에 따른 별도 주차 요금이 발생할 수 있습니다.)`,
      author: '데일리가든 운영팀',
      publishedAt: '2026-10-28',
      readTime: '2분 읽기',
      coverImage: GENERATED_IMAGES.hallWide,
      featured: false,
      published: true,
      tags: ['오시는길', '동탄주차지원', '이든앤스페이스'],
    },
  ],
  seo: {
    metaTitle: '파티룸 데일리가든 | 동탄 단독 대관·실내 테라스 바비큐·애견동반',
    metaDescription:
      '화성시 동탄영천로 105 이든앤스페이스 4층 약 20평 단독 프라이빗 파티룸 데일리가든입니다. 실내 테라스 전기그릴 바비큐, 취사 주방, 보드게임 14종, 반려견 동반 모임과 브라이덜 샤워를 지금 네이버에서 간편하게 예약해 보세요.',
    keywords: '파티룸 데일리가든, 동탄 파티룸, 동탄영천로 105, 이든앤스페이스 파티룸, 동탄 브라이덜샤워, 동탄 애견동반 파티룸, 동탄 바비큐 파티룸, 화성 파티룸',
    ogTitle: '파티룸 데일리가든 | 동탄 단독 대관·실내 테라스 바비큐·애견동반',
    ogDescription:
      '화성시 동탄영천로 105 이든앤스페이스 4층 약 20평 단독 프라이빗 파티룸 데일리가든. 실내 테라스 바비큐, 보드게임 14종, 반려견 동반 가능, 데이·올나잇 패키지 운영.',
    ogImage: GENERATED_IMAGES.hero,
    siteName: '파티룸 데일리가든',
    streetAddress: '동탄영천로 105 이든앤스페이스 4층',
    addressLocality: '화성시',
    addressRegion: '경기도',
    telephone: '',
    openingHours: 'Mo-Su 12:00-22:00',
    maxCapacity: 12,
  },
  inquiries: [],
};
