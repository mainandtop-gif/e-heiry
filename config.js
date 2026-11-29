/* =======================================================================
   SITE CONFIG — e편한세상 헤이리
   이 파일 하나만 수정하면 페이지 내용이 전부 바뀝니다.
   (이미지를 새로 넣으면 index.html 의 IMG_SIZE 에 가로·세로도 등록)
   ======================================================================= */
const SITE_CONFIG = {
  /* ── 기본 정보 ── */
  siteName:   "e편한세상 헤이리",
  brandEN:    "e-PYUNHANSESANG HEYRI",
  logoKo:     "e편한세상 헤이리",
  tagline:    "1,057세대 대단지 · 즉시입주 · 잔금유예(무이자)",

  /* 하단 '전화연결' 버튼 및 상담 대표번호 (이 한 곳만 바꾸면 전부 반영) */
  callPhone:  "1666-6459",

  address:      "경기도 파주시 탄현면 축현리 868-6번지 일원",
  modelHouse:   "홍보관 방문 상담 — 방문 전 전화 예약 부탁드립니다",
  developer:    "DL건설",
  totalUnits:   "전용 84㎡ 1,057세대",
  unitTypes:    ["84㎡ A Type (판상형)", "84㎡ B Type (탑상형)"],
  openHours:    "방문 전 전화 예약 부탁드립니다",
  region:       "경기도",
  locality:     "파주시",
  year:         2026,

  /* 히어로(첫 화면) */
  heroBadge:     "e편한세상 헤이리 방문예약 접수중",
  heroImage:     "assets/images/visual1.jpg",
  heroTitleHTML: "GTX-A 운정중앙역 생활권<br><b>e편한세상 헤이리</b>",
  heroInfoHTML:  "경기도 파주시 탄현면 축현리 · <b>전용 84㎡ 1,057세대 대단지</b>",
  noticeText:    "분양 상담·방문예약 <strong>1666-6459</strong> · <strong>즉시입주</strong> 가능",

  /* 분양조건 가로 배너 — 사업개요 바로 위에 표시 (누르면 방문예약 폼으로 이동)
     원본: _banner_src/benefit.html → 크롬으로 캡처해 이미지 교체 */
  topBanner: {
    img:  "assets/images/banner_benefit.jpg",
    alt:  "e편한세상 헤이리 특별 분양조건 — 즉시입주, 실입주금 최소 5천만원, 대출 60~70%, 잔금유예(무이자), 계약 시 파격 혜택, 옵션 무상",
    link: "#register",
    notes: [
      "대출 한도·조건은 개인 신용 및 소득에 따라 달라질 수 있습니다.",
      "혜택 및 분양조건은 사전 예고 없이 변경될 수 있으니 홍보관 상담 시 확인하시기 바랍니다."
    ]
  },

  /* SEO */
  seo: {
    title:       "e편한세상 헤이리 | 공식 방문예약",
    description: "e편한세상 헤이리 공식 홍보 페이지. 경기도 파주시 탄현면 축현리, 지하 3층~지상 25층 8개동 전용 84㎡ 1,057세대 대단지. GTX-A 운정중앙역 생활권, LG디스플레이 직주근접, 탄현초·중 도보 학세권. 즉시입주, 실입주금 최소 5천만원, 잔금유예(무이자), 옵션 무상. 방문예약 시 분양 조건을 우선 안내드립니다.",
    keywords:    "e편한세상 헤이리, e편한세상헤이리, 파주 e편한세상, 탄현 아파트, 축현리 아파트, 파주 새아파트, 운정 GTX 아파트, 파주 즉시입주 아파트, 파주 84타입, DL건설",
    ogImage:     "assets/images/visual1.jpg",
    canonical:   "" // 배포 후 실제 도메인 입력 (예: https://e-heyri.vercel.app/)
  },

  /* ── 상단/모바일 내비게이션 ──
     각 항목의 href는 아래 sections의 id와 1:1로 맞출 것 */
  nav: [
    { label: "사업개요",  href: "#overview" },
    { label: "입지환경",  href: "#location" },
    { label: "프리미엄",  href: "#premium" },
    { label: "개발호재",  href: "#development" },
    { label: "단지안내",  href: "#complex" },
    { label: "조경",      href: "#landscape" },
    { label: "C2 HOUSE",  href: "#special" },
    { label: "세대안내",  href: "#units" }
  ],

  /* ── 사업개요 표 ── */
  overviewTable: [
    ["사 업 명",  "<strong>e편한세상 헤이리</strong>"],
    ["대지위치",  "경기도 파주시 탄현면 축현리 868-6번지 일원"],
    ["용도지역",  "제2종 일반주거지역"],
    ["건축규모",  "지하 3층 ~ 지상 19~25층, 8개동"],
    ["세 대 수",  "<strong>공동주택 총 1,057세대</strong> (84A 537세대 · 84B 520세대)"],
    ["대지면적",  "61,920.00㎡ (18,730.80평)"],
    ["연 면 적",  "170,708.96㎡ (51,638.86평)"],
    ["용적률/건폐율", "189.91% / 13.85%"],
    ["주차대수",  "총 1,548대 (지상 171대 포함 · 세대당 1.46대)"],
    ["시 &nbsp; 공",  "DL건설"],
    ["문의전화",  "<strong>1666-6459</strong>"]
  ],

  /* ── 섹션 ──
     table   : true 이면 위 overviewTable 렌더링
     images  : 본문 이미지(여러 장 가능, 탭하면 확대)
     cards   : { no, title, desc } 카드 목록
     gallery : 사진 격자(탭하면 확대)
     tabs    : { label, images, area } 1단 탭
     notes   : 하단 유의사항 문구 목록                                     */
  sections: [
    {
      id: "overview", ko: "사업개요", en: "BUSINESS OVERVIEW",
      desc: "공동주택 전 세대 선호도 높은 전용 84㎡ 중소형 평형. 1,057세대 대단지로 쾌적한 단지생활과 여유로운 주차공간을 누립니다.",
      table: true,
      images: ["assets/images/overview_1.jpg"],
      notes: [
        "상기 투시도는 소비자의 이해를 돕기 위해 제작된 CG이미지로 실제와 차이가 있을 수 있습니다.",
        "본 사이트의 면적, 수치 등은 인쇄 및 편집 과정에서 오류가 있을 수 있으니 계약 시 반드시 홍보관에서 확인하시기 바랍니다."
      ]
    },
    {
      id: "location", ko: "입지환경", en: "LOCATION",
      desc: "GTX-A · 서울문산고속도로 · 359번 지방도 확장 등 광역교통망의 요충지. 녹지환경이 우수한 숲세권에 국공립유치원·초·중교 도보 학세권까지 갖췄습니다.",
      images: [
        "assets/images/loc_wide.jpg",
        "assets/images/loc_detail.jpg",
        "assets/images/loc_life.jpg"
      ],
      cards: [
        { title: "직주근접", desc: "파주 LCD산업단지 내 LG디스플레이 고용인원 약 2만여 명. 사업지 반경 5km 이내 약 2만2천여 명, 15km 이내 약 4만3천여 명이 근무합니다." },
        { title: "교통환경", desc: "GTX-A 운정중앙역~서울역 개통 완료(2028년 전 구간 개통 예정), 서울문산고속도로 개통, 359번 지방도 4차선 확포장 공사(2026년 착공 목표), 제2외곽순환 김포~파주 구간(2027년 개통 예정)." },
        { title: "교육환경", desc: "사업지 반경 500m 이내 국공립 탄현초 병설유치원·탄현초등학교, 1km 이내 탄현중학교가 위치한 도보 학세권." },
        { title: "생활환경", desc: "신세계·롯데 프리미엄아울렛, 스타필드빌리지 등 쇼핑시설과 이마트·홈플러스, 단지 인근 농협 하나로마트·탄현면 행정복지센터 이용." },
        { title: "자연환경", desc: "보현산 산림공원과 월롱산 등산로가 인접한 숲세권. 단지 내 소하천(금산천)을 따라 산책로가 이어집니다." }
      ],
      notes: [
        "지역도는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 차이가 있을 수 있습니다.",
        "개발계획·교통계획 등은 관계기관의 사정에 따라 변경 및 취소될 수 있으며 이는 사업주체 및 시공사와 무관합니다."
      ]
    },
    {
      id: "premium", ko: "프리미엄", en: "SELLING POINT",
      desc: "e편한세상 헤이리만의 셀링 포인트. 아래 탭을 눌러 항목별 자세한 내용을 확인하세요.",
      cards: [
        { no: "01", title: "GTX-A 서울 1시간 생활권", desc: "GTX-A 운정중앙역까지 단지 전용 셔틀버스 운행. 운정~서울역 개통 완료, 2028년 삼성역 개통 예정." },
        { no: "02", title: "풍부한 산업단지 직주근접", desc: "LG디스플레이 등 반경 5km 내 2만2천여 명, 15km 내 4만3천여 명 근무 — 풍부한 실수요·임대수요." },
        { no: "03", title: "359번 지방도 왕복 4차로 확장", desc: "갈현~축현 구간 확포장 공사 2026년 착공 목표, GTX 운정역 및 운정신도시 접근성 향상 기대." },
        { no: "04", title: "GTX-A 주변 전세가보다 낮은 새 아파트", desc: "계약자 특별혜택 적용 시 운정신도시 주요 단지 전세가보다 낮은 분양가." },
        { no: "05", title: "학세권 · 숲세권", desc: "국공립 유치원·탄현초·탄현중 도보권, 보현산 산림공원 숲세권에서 누리는 웰빙 라이프." },
        { no: "06", title: "오르는 건축비, 지금이 기회", desc: "자재비·인건비 상승과 제로에너지건축물 의무화로 신규 분양가 상승 흐름." }
      ],
      tabs: [
        { label: "GTX-A",       images: ["assets/images/sp_gtx.jpg", "assets/images/sp_gtx2.jpg"] },
        { label: "직주근접",    images: ["assets/images/sp_job1.jpg", "assets/images/sp_job2.jpg"] },
        { label: "359지방도",   images: ["assets/images/sp_road.jpg"] },
        { label: "학세권·숲세권", images: ["assets/images/sp_school.jpg"] },
        { label: "지역·상품 프리미엄", images: ["assets/images/sp_premium.jpg"] }
      ],
      notes: [
        "계약자 특별혜택의 조건 및 금액은 분양 상황에 따라 변경될 수 있으니 반드시 홍보관 상담 시 확인하시기 바랍니다.",
        "타 단지 분양가·전세가는 각 사 입주자모집공고 및 부동산 포털 매물가 등을 기준으로 한 참고 자료이며 시점에 따라 달라질 수 있습니다.",
        "개발계획·교통계획 등은 관계기관의 사정에 따라 변경 및 취소될 수 있습니다."
      ]
    },
    {
      id: "development", ko: "개발호재", en: "DEVELOPMENT",
      desc: "광역도로망 완성과 GTX-A 개통, LG디스플레이 투자와 메디컬클러스터·운정테크노밸리 조성으로 파주의 미래가치가 높아지고 있습니다.",
      tabs: [
        { label: "광역도로망",   images: ["assets/images/dev_road1.jpg", "assets/images/dev_road2.jpg"] },
        { label: "GTX-A",        images: ["assets/images/dev_gtx.jpg"] },
        { label: "LG디스플레이", images: ["assets/images/dev_lcd.jpg"] },
        { label: "일자리 클러스터", images: ["assets/images/dev_cluster.jpg"] }
      ],
      notes: [
        "개발계획·교통계획 등은 관계기관의 사정에 따라 변경 및 취소될 수 있으며 이는 사업주체 및 시공사와 무관합니다.",
        "기사 내용은 보도 시점 기준이며 이후 변경될 수 있습니다."
      ]
    },
    {
      id: "complex", ko: "단지안내", en: "SITE PLAN",
      desc: "남향 위주 클러스터형 배치와 최고 79m의 넓은 동간거리, 단지 내 소하천(금산천) 조경, 총 915.76평 규모의 커뮤니티 시설.",
      tabs: [
        { label: "단지배치도", images: ["assets/images/siteplan.jpg"] },
        { label: "동간거리",   images: ["assets/images/distance.jpg"] },
        { label: "타입별 배치", images: ["assets/images/dong.jpg"] },
        { label: "커뮤니티",   images: ["assets/images/community.jpg"] },
        { label: "어린이집·경로당", images: ["assets/images/daycare.jpg"] }
      ],
      notes: [
        "단지배치도 및 커뮤니티 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.",
        "커뮤니티 시설의 운영 방식 및 일부 시설은 입주자 대표회의 결정에 따라 달라질 수 있습니다."
      ]
    },
    {
      id: "landscape", ko: "조경 · 단지전경", en: "LANDSCAPE",
      desc: "썬큰광장·중앙광장·어린이놀이터, 단지를 가로지르는 소하천(금산천)까지 — 자연을 품은 대단지의 여유를 만나보세요.",
      gallery: [
        "assets/images/photo_aerial.jpg",
        "assets/images/photo_gate.jpg",
        "assets/images/photo_ext1.jpg",
        "assets/images/photo_ext2.jpg",
        "assets/images/land_sunken.jpg",
        "assets/images/land_plaza.jpg",
        "assets/images/land_play.jpg",
        "assets/images/land_stream.jpg"
      ],
      notes: [
        "상기 이미지는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 차이가 있을 수 있습니다.",
        "조경 수목의 종류·규격·식재 위치 등은 실제 시공 시 변경될 수 있습니다."
      ]
    },
    {
      id: "special", ko: "C2 HOUSE", en: "PRODUCT SPECIAL",
      desc: "360도 전방위 조사와 빅데이터 분석으로 탄생한 e편한세상의 라이프스타일 맞춤 플랫폼 C2 HOUSE. 수납을 극대화한 공간설계와 미세먼지 걱정 없는 스마트 클린&케어 솔루션을 적용했습니다.",
      images: ["assets/images/c2house.jpg"],
      notes: [
        "상기 이미지는 소비자의 이해를 돕기 위한 것으로 일부 품목은 유상옵션이며 실제 시공 시 변경될 수 있습니다."
      ]
    },
    {
      id: "units", ko: "세대안내", en: "UNIT PLANS",
      desc: "전 세대 선호도 높은 전용 84㎡. 4Bay 3Room 판상형 A타입과 개방감 좋은 탑상형 B타입을 확인하세요.",
      tabs: [
        { label: "84㎡ A Type", images: ["assets/images/type84a.jpg"],
          area: [["세 대 수", "537세대 (판상형)"], ["전용면적", "84.9820㎡ (25.71평)"], ["공급면적", "109.4141㎡ (33.10평)"], ["특 징", "4Bay 3Room 판상형 · ㄷ자형 오픈형 주방 · 발코니 확장면적 약 9.20평"]] },
        { label: "84㎡ B Type", images: ["assets/images/type84b.jpg"],
          area: [["세 대 수", "520세대 (탑상형)"], ["전용면적", "84.9563㎡ (25.70평)"], ["공급면적", "109.9553㎡ (33.26평)"], ["특 징", "열린 거실 · ㄱ자형 주방 · 대형 현관팬트리·드레스룸 · 발코니 확장면적 약 7.39평"]] }
      ],
      notes: [
        "단위세대 평면도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으며, 발코니 확장 및 유상옵션 품목이 포함될 수 있습니다.",
        "면적 및 치수는 계약 시 반드시 홍보관에서 확인하시기 바랍니다."
      ]
    },
    {
      id: "brand", ko: "브랜드", en: "BRAND",
      desc: "국내 최초 아파트 브랜드 e편한세상. 소비자가 뽑은 가장 신뢰하는 브랜드 대상 총 13회, 대한민국 올해의 브랜드 대상 총 11회 수상한 대한민국 No.1 주거 브랜드입니다.",
      images: ["assets/images/brand_1.jpg", "assets/images/brand_2.jpg"],
      notes: [
        "수상 내역은 각 주최 기관 발표 기준입니다."
      ]
    }
  ],

  /* ── 개인정보/푸터 ── */
  privacyPurpose: "e편한세상 헤이리 관련 분양 상담 및 방문예약 안내 서비스 제공",
  footerDisclaimer: "본 홈페이지에 사용된 이미지 및 내용, 문구 등은 소비자의 이해를 돕기 위해 제작 또는 표기된 것으로 실제와 차이가 있습니다. 개발 및 교통계획에 대한 사항은 추후 관계기관의 사정에 따라 변경 및 취소될 수 있으며, 이는 사업주체 및 시공사와 무관합니다. 계약자 특별혜택 등 분양 조건은 변경될 수 있으니 정확한 내용은 반드시 홍보관 및 공급 계약서를 통해 확인하시기 바랍니다."
};
