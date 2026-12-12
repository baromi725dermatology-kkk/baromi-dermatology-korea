export interface TreatmentItem {
  id: string;
  category: 'lifting' | 'collagen' | 'pore-scar' | 'petit';
  categoryLabel: string;
  name: string;
  englishName: string;
  summary: string;
  target: string;
  duration: string;
  anesthesia: string;
  recovery: string;
  cycle: string;
  highlights: string[];
}

export interface EquipmentItem {
  id: string;
  name: string;
  subtitle: string;
  modality: string;
  targetLayer: string;
  depthMm: string;
  image: string;
  description: string;
  clinicalSpecs: { label: string; value: string }[];
  indications: string[];
}

export interface ClinicSpace {
  id: string;
  title: string;
  zone: string;
  image: string;
  description: string;
}

export interface SkinConcernOption {
  id: string;
  label: string;
  detail: string;
  recommendedIds: string[];
  protocolTitle: string;
  protocolSummary: string;
  expectedTimeline: string;
}

export const CLINIC_IMAGES = {
  heroInterior: '/src/assets/images/clinic_hero_baromi_1797049267137.jpg',
  consultationSuite: '/src/assets/images/clinic_consultation_suite_1797047464337.jpg',
  equipmentLifting: '/src/assets/images/equipment_lifting_suite_1797047464865.jpg',
  equipmentLaser: '/src/assets/images/equipment_laser_ldm_1797047465809.jpg',
  privateRoom: '/src/assets/images/clinic_private_room_1797047465571.jpg',
  skinboosterCare: '/src/assets/images/clinic_skinbooster_baromi_1797049267652.jpg',
};

export const CLINIC_INFO = {
  name: '바로미 피부과의원',
  englishName: 'VAROMI DERMATOLOGY',
  phone: '02-543-4041',
  smsPhone: '010-3962-7856',
  smsPhoneDigits: '01039627856',
  address: '서울특별시 강남구 삼성로 725, 피제이빌딩 4층 (청담동 31-12)',
  subway: '지하철 7호선 청담역 8번 출구 도보 약 2분 (135m)',
  parking: '건물 내 주차 가능 (내원 전 데스크 사전 문의 권장)',
  director: {
    name: '유재욱',
    role: '대표원장 · 마취통증의학과 전문의',
    bio: '풍부한 마취통증의학과 임상 노하우와 미용의학 학술 연구를 바탕으로, 시술 중 통증과 불안을 최소화하면서 해부학적으로 가장 안전하고 자연스러운 안티에이징 결과를 설계합니다.',
    credentials: [
      '마취통증의학과 전문의',
      '현) 바로미 피부과의원 대표원장',
      '전) 대한필러학회 회장',
      '전·현) 대한비만미용학회 수석부회장',
      '대한미용의학회 등 다수 학술대회 리프팅·스킨부스터 초청 강연',
    ],
    principles: [
      {
        title: '01. 마취통증의학과 전문의 통증 케어',
        body: '고에너지 리프팅이나 스킨부스터 시술 시 고객이 느끼는 통증 부담을 줄이기 위해 개인별 통증 역치에 맞춘 다중 마취·쿨링 프로토콜을 적용합니다.',
      },
      {
        title: '02. 1인 프라이빗 맞춤 진단과 정품·정량',
        body: '피부 두께, 지방층 분포, 근막 탄력을 초음파 및 육안으로 정밀 분석한 뒤 꼭 필요한 장비와 정품 정량 팁·바이알만을 조합해 시술합니다.',
      },
      {
        title: '03. 재생과 구조 개선의 조화',
        body: '일시적인 당김이나 과도한 볼륨 대신 자가 콜라겐 재생과 진피 환경 개선을 병행하여 시간이 지날수록 자연스럽게 빛나는 피부를 지향합니다.',
      },
    ],
  },
  hours: [
    { day: '월 · 목 · 금', time: '10:30 - 19:00', note: '점심시간 12:30 - 13:30' },
    { day: '화요일 (야간)', time: '10:30 - 21:00', note: '야간진료 · 점심 12:30 - 13:30' },
    { day: '토요일', time: '10:00 - 15:00', note: '점심시간 없이 연속 진료' },
    { day: '수 · 일 · 공휴일', time: '정기 휴진', note: '사전 예약 문의 가능' },
  ],
};

export const TREATMENT_CATEGORIES = [
  { id: 'all', label: '전체 프로그램' },
  { id: 'lifting', label: '리프팅 · 타이트닝' },
  { id: 'collagen', label: '콜라겐 · 줄기세포' },
  { id: 'pore-scar', label: '모공 · 흉터 · 레이저' },
  { id: 'petit', label: '쁘띠 · 윤곽 · 통증케어' },
] as const;

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'tentherma-tenthera',
    category: 'lifting',
    categoryLabel: '리프팅 · 타이트닝',
    name: '텐써마 · 텐테라 듀얼 리프팅',
    englishName: '10THERMA RF + 10THERA HIFU',
    summary:
      '모노폴라 고주파(10THERMA)로 진피층 콜라겐을 수축·재생시키고, 2라인 집속 초음파(10THERA)로 SMAS 근막층을 정밀하게 끌어올리는 바로미 시그니처 복합 리프팅입니다.',
    target: '볼 처짐 · 팔자주름 · 턱선 탄력 저하',
    duration: '약 40-50분',
    anesthesia: '연고마취 · STC 쿨링케어',
    recovery: '즉시 일상생활 가능',
    cycle: '6-12개월 간격',
    highlights: ['진피 + SMAS 이중 타겟', '7단계 S.T.C 쿨링으로 화상·통증 감소', '개인별 임피던스 실시간 체크'],
  },
  {
    id: 'premium-lifting-trio',
    category: 'lifting',
    categoryLabel: '리프팅 · 타이트닝',
    name: '울쎄라 리프팅 · 써마지 · 인모드 맞춤 프로토콜',
    englishName: 'Ultherapy · Thermage · InMode Protocol',
    summary:
      '실시간 초음파 영상(DeepSEE)으로 SMAS 근막층을 직접 확인하며 시술하는 울쎄라 리프팅을 중심으로, 피부 두께·지방량에 따라 써마지·인모드 에너지를 정밀 조합합니다.',
    target: '턱선 처짐 · 이중턱 · 심부볼 윤곽',
    duration: '약 45-60분',
    anesthesia: '맞춤 국소/수면 마취 선택',
    recovery: '당일 세안 및 메이크업 가능',
    cycle: '6-12개월 간격',
    highlights: ['울쎄라 정품 팁 정밀 샷 배분', '볼패임 방지 해부학 디자인', '텐써마·실리프팅 병행 가능'],
  },
  {
    id: 'radiesse-sculptra',
    category: 'collagen',
    categoryLabel: '콜라겐 · 줄기세포',
    name: '래디어스 전문 · 스컬트라 · 엘란쎄 콜라겐',
    englishName: 'Radiesse CaHA · Sculptra · Ellansé',
    summary:
      '즉각적인 윤곽 지지력과 함께 체내 타입 I·III 콜라겐 및 엘라스틴 생성을 촉진하는 래디어스(CaHA) 전문 시술을 비롯하여, 스컬트라·엘란쎄로 자연스러운 탄력 볼륨을 완성합니다.',
    target: '꺼진 볼 · 턱끝 윤곽 · 목·얼굴 탄력 저하',
    duration: '약 30분',
    anesthesia: '무통 캐뉼라 국소 마취',
    recovery: '1-2일 내 미세 붓기 진정',
    cycle: '12-18개월 이상 유지',
    highlights: ['래디어스 정품 CaHA 콜라겐 리모델링', '턱끝·중안면 자연스러운 입체감', '대표원장 직접 층별 주입'],
  },
  {
    id: 'hillowave-stemcell',
    category: 'collagen',
    categoryLabel: '콜라겐 · 줄기세포',
    name: '힐로웨이브 · 제대혈 줄기세포 · 엑소부스터',
    englishName: 'HILO WAVE · Cord Blood Stem Cell · ExoBoost',
    summary:
      '듀얼 히알루론산 복합체 힐로웨이브(HILO WAVE)와 제대혈 줄기세포 배양액·엑소좀을 결합하여, 얇고 건조해진 진피층에 수분과 탄력 밀도를 채우고 피부 장벽을 건강하게 회복합니다.',
    target: '속건조 · 잔주름 · 칙칙한 안색 · 탄력 저하',
    duration: '약 30-40분',
    anesthesia: '연고마취 + LDM 진정 관리',
    recovery: '엠보싱 1-2일 내 흡수',
    cycle: '2-4주 간격 3회 권장',
    highlights: ['힐로웨이브 진피 수분·탄력 동시 케어', '키토산·줄기세포 스킨부스터 결합', '시술 직후 LDM 진정 포함'],
  },
  {
    id: 'manhole-pore-scar',
    category: 'pore-scar',
    categoryLabel: '모공 · 흉터 · 레이저',
    name: '맨홀주사 · 흉터재생 · 모공 스킨부스터',
    englishName: 'Manhole Pore & Scar Regeneration',
    summary:
      '넓어진 모공과 깊이 패인 여드름 흉터 바닥의 섬유화된 유착을 섬세하게 풀어주고, 진피 재생 유효 성분을 직접 전달해 매끄러운 피부 결을 되살리는 바로미 특화 치료입니다.',
    target: '나비존 모공 · 패인 여드름 흉터 · 요철',
    duration: '약 30분',
    anesthesia: '미세 국소 통증 케어',
    recovery: '1-3일 내 붉은기 완화',
    cycle: '3-4주 간격 3-5회',
    highlights: ['흉터 유착 박리 + 콜라겐 재생 동시 진행', '프락셔널 레이저 병행 시너지', '모공 탄력 및 피지 밸런스 개선'],
  },
  {
    id: 'clarity-ldm',
    category: 'pore-scar',
    categoryLabel: '모공 · 흉터 · 레이저',
    name: '클라리티 레이저 · LDM 물방울 리프팅',
    englishName: 'Clarity Dual Laser & LDM-MED',
    summary:
      '755nm·1064nm 듀얼 파장 클라리티 레이저로 홍조·색소·제모·탄력을 정밀하게 개선하고, LDM 고밀도 교차 초음파로 시술 후 열감 진정과 수분 재생을 극대화합니다.',
    target: '안면 홍조 · 기미/잡티 · 민감 피부 진정',
    duration: '약 30-45분',
    anesthesia: '무마취 (쿨링 가스 시스템)',
    recovery: '다운타임 없음 · 즉시 세안',
    cycle: '2-3주 간격 꾸준히 관리',
    highlights: ['아이스 쿨링 시스템으로 저자극 시술', '붉은기·색소 동시 케어', '레이저 후 LDM 장벽 강화 결합'],
  },
  {
    id: 'petit-contour',
    category: 'petit',
    categoryLabel: '쁘띠 · 윤곽 · 통증케어',
    name: '입술필러 · 커스텀 필러 · 보톡스 · GPC 윤곽주사',
    englishName: 'Lip Filler · Custom Filler · Botulinum Toxin',
    summary:
      '대한필러학회 회장을 역임한 유재욱 대표원장이 인중 비율과 입꼬리 각도를 정교하게 맞춰주는 입술필러부터 얼굴 전체 비율 맞춤 필러·보톡스·GPC 윤곽주사를 시행합니다.',
    target: '입술 볼륨·인중 비율 · 이마·앞볼 · 이중턱',
    duration: '약 20-30분',
    anesthesia: '신경차단 무통케어 · 미세 캐뉼라',
    recovery: '즉시 일상생활 가능',
    cycle: '보톡스 3-6개월 · 필러 12개월+',
    highlights: ['자연스러운 인중 단축 입술필러 디자인', '정품 정량 눈앞 개봉 원칙', '과교정 없는 청담 프리미엄 밸런스'],
  },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: '10therma',
    name: '텐써마 (10THERMA)',
    subtitle: '6.78MHz 모노폴라 고주파(RF) 리프팅',
    modality: 'Monopolar RF',
    targetLayer: '진피층 · 피하지방 상부',
    depthMm: '1.5 ~ 3.5 mm',
    image: CLINIC_IMAGES.equipmentLifting,
    description:
      '최대 출력 400W의 모노폴라 고주파 에너지를 진피층 깊숙이 전달해 기존 노화 콜라겐을 수축시키고 새로운 콜라겐 합성을 촉진합니다. 1샷당 7회의 S.T.C 쿨링 펄스와 실시간 임피던스 체크로 피부 표면을 안전하게 보호합니다.',
    clinicalSpecs: [
      { label: '주파수 / 출력', value: '6.78 MHz · Max 400W' },
      { label: '팁 면적', value: '5㎠ 대형 페이스 팁 (25% 더 넓은 커버)' },
      { label: '쿨링 시스템', value: 'S.T.C 7단 냉매 분사 쿨링' },
      { label: '안전 제어', value: '실시간 임피던스 매칭 피드백' },
    ],
    indications: ['전체적인 탄력 저하', '잔주름·피부결 개선', '볼살이 적어 울쎄라가 부담스러운 얼굴'],
  },
  {
    id: '10thera',
    name: '텐테라 (10THERA)',
    subtitle: '2-Line 하이푸(HIFU) 초음파 리프팅',
    modality: 'Dual-Line HIFU',
    targetLayer: 'SMAS 근막층 · 심부 진피',
    depthMm: '3.0 ~ 4.5 mm',
    image: CLINIC_IMAGES.equipmentLifting,
    description:
      '한 번의 조사로 두 줄의 열응고점을 동시에 형성하는 2-Line HIFU 시스템입니다. 시술 시간을 단축시켜 환자의 통증 피로도를 낮추면서도 처진 턱선과 심부 근막층을 탄탄하게 끌어올립니다.',
    clinicalSpecs: [
      { label: '조사 방식', value: '2-Line 동시 하이푸 조사' },
      { label: '카트리지 깊이', value: '1.5mm / 3.0mm / 4.5mm' },
      { label: '시술 속도', value: '기존 단선 대비 약 2배 빠른 타겟팅' },
      { label: '병행 시너지', value: '텐써마와 텐텐 리프팅 조합 최적' },
    ],
    indications: ['무너진 턱선·이중턱', '팔자 위 볼 처짐', '빠르고 편안한 초음파 리프팅'],
  },
  {
    id: 'clarity',
    name: '클라리티 (CLARITY)',
    subtitle: '듀얼 파장 알렉산드라이트·엔디야그 레이저',
    modality: '755nm + 1064nm Laser',
    targetLayer: '표피 색소 · 진피 혈관 · 모낭',
    depthMm: '0.5 ~ 3.0 mm',
    image: CLINIC_IMAGES.equipmentLaser,
    description:
      '755nm 알렉산드라이트와 1064nm 롱펄스 엔디야그 파장을 한 대에 결합한 프리미엄 레이저입니다. 인텔리전트 쿨링 디바이스(ICD)가 레이저 조사 직전 피부를 순간 냉각하여 마취 없이도 편안하게 색소, 홍조, 제네시스 토닝을 시행합니다.',
    clinicalSpecs: [
      { label: '듀얼 파장', value: '755nm Alexandrite / 1064nm Nd:YAG' },
      { label: '냉각 장치', value: 'ICD 가스 쿨링 + 에어 쿨링' },
      { label: '주요 모드', value: '아이스 토닝 · 혈관 홍조 · 제모' },
      { label: '다운타임', value: '딱지 없이 즉각 일상 복귀' },
    ],
    indications: ['기미·주근깨·잡티', '안면홍조·모세혈관 확장', '모공·피부톤 균일화'],
  },
  {
    id: 'ldm-med',
    name: 'LDM-MED',
    subtitle: '고밀도 교차 파장 초음파 재생 시스템',
    modality: 'Dual-Frequency Ultrasound',
    targetLayer: '표피 · 진피 상부 세포외기질',
    depthMm: '0.3 ~ 3.0 mm',
    image: CLINIC_IMAGES.equipmentLaser,
    description:
      '1/3/10MHz의 다중 주파수를 초당 수백 회 교차 조사하여 피부 세포 내 단백질 분해 효소(MMPs)를 조절하고 히알루론산 보습 인자를 증대시킵니다. 리프팅·스킨부스터 시술 후 진정과 효과 증폭에 필수적으로 활용됩니다.',
    clinicalSpecs: [
      { label: '교차 주파수', value: '1/3 MHz 및 3/10 MHz 동시 교차' },
      { label: '생물학적 작용', value: 'HSP(열충격단백질) 활성화 · MMPs 억제' },
      { label: '자극도', value: '열손상 0% · 예민·트러블 피부 가능' },
      { label: '시술 시간', value: '12 ~ 24분 집중 케어' },
    ],
    indications: ['레이저·주사 후 빠른 진정', '속건조·물광 탄력', '홍조·아토피·여드름 장벽 회복'],
  },
];

export const CLINIC_SPACES: ClinicSpace[] = [
  {
    id: 'reception',
    title: '리셉션 & 트래버틴 라운지',
    zone: 'Welcome Zone',
    image: CLINIC_IMAGES.heroInterior,
    description:
      '청담역 8번 출구 피제이빌딩 4층에 들어서면 따뜻한 자연광과 라임스톤·오크우드 톤의 편안한 대기 라운지가 내원 고객을 맞이합니다.',
  },
  {
    id: 'consultation',
    title: '1:1 정밀 상담실',
    zone: 'Diagnosis Suite',
    image: CLINIC_IMAGES.consultationSuite,
    description:
      '타인의 시선 없이 원장님과 얼굴 구조, 피부 두께, 통증 민감도를 세밀하게 상의하고 정밀 진단 데이터를 확인하는 독립 상담 공간입니다.',
  },
  {
    id: 'lifting-room',
    title: '프리미엄 리프팅 시술실',
    zone: 'Lifting Center',
    image: CLINIC_IMAGES.equipmentLifting,
    description:
      '텐써마, 텐테라 등 정품 고주파·초음파 리프팅 장비와 최적의 냉각·마취 케어 시스템이 세팅된 전용 리프팅 룸입니다.',
  },
  {
    id: 'laser-room',
    title: '레이저 · LDM 케어실',
    zone: 'Laser & Calm',
    image: CLINIC_IMAGES.equipmentLaser,
    description:
      '클라리티 듀얼 레이저와 LDM-MED 고밀도 초음파 장비가 배치되어 색소·홍조 치료 직후 즉각적인 진정 관리를 원스톱으로 진행합니다.',
  },
  {
    id: 'private-vip',
    title: '1인 프라이빗 회복 케어실',
    zone: 'Private Recovery',
    image: CLINIC_IMAGES.privateRoom,
    description:
      '시술 전 마취 도포부터 시술 후 쿨링 진정·회복까지 온전히 혼자만의 시간을 누릴 수 있도록 설계된 1인 프라이빗 스위트입니다.',
  },
  {
    id: 'booster-bar',
    title: '스킨부스터 · 무균 조제 존',
    zone: 'Sterile Lab',
    image: CLINIC_IMAGES.skinboosterCare,
    description:
      '제대혈 줄기세포, 스컬트라, 엘란쎄, 엑소부스터 등 모든 바이알을 1인 1회 원칙으로 철저히 멸균 관리·정량 개봉하는 공간입니다.',
  },
];

export const SKIN_CONCERNS: SkinConcernOption[] = [
  {
    id: 'sagging',
    label: '볼 처짐 · 무너진 턱선 · 이중턱',
    detail: '피부 속 탄력과 SMAS 근막층을 동시에 당겨 탄탄한 윤곽을 원할 때',
    recommendedIds: ['tentherma-tenthera', 'premium-lifting-trio'],
    protocolTitle: '텐써마(RF) + 텐테라(HIFU) 듀얼 텐텐 리프팅',
    protocolSummary:
      '진피층 타이트닝(텐써마)과 근막층 리프팅(텐테라)을 피부 두께에 맞춰 샷 수를 배분하고, S.T.C 쿨링과 전문의 통증 케어로 편안하게 진행합니다.',
    expectedTimeline: '시술 직후 타이트닝 체감 · 4~8주 후 콜라겐 재생 극대화',
  },
  {
    id: 'pore-scar',
    label: '넓은 모공 · 패인 여드름 흉터 · 피부 요철',
    detail: '화장으로 가려지지 않는 나비존 모공과 오래된 흉터 결 개선이 필요할 때',
    recommendedIds: ['manhole-pore-scar', 'clarity-ldm'],
    protocolTitle: '맨홀주사 흉터재생 + LDM 진정 재생 프로그램',
    protocolSummary:
      '섬유화된 흉터 바닥 유착을 정교하게 풀어낸 뒤 진피 재생 성분을 직접 주입하고, LDM 교차 초음파로 붉은기 회복과 피부 치밀도를 높입니다.',
    expectedTimeline: '3~4주 간격 3회 누적 시 모공 수축 및 요철 완만화',
  },
  {
    id: 'volume-aging',
    label: '얼굴 꺼짐 · 잔주름 · 푸석한 피부 노화',
    detail: '필러의 인위적인 볼륨감보다 자연스러운 자가 콜라겐 탄력을 원할 때',
    recommendedIds: ['radiesse-sculptra', 'hillowave-stemcell'],
    protocolTitle: '래디어스·스컬트라 + 힐로웨이브 · 줄기세포 부스터',
    protocolSummary:
      '꺼진 부위에는 래디어스·콜라겐 부스터로 자연스러운 볼륨을 세우고, 표층 피부에는 힐로웨이브·줄기세포·엑소좀을 더해 속광과 장벽을 동시에 회복합니다.',
    expectedTimeline: '시술 후 2~4주부터 서서히 차오르는 자연스러운 탄력과 광채',
  },
  {
    id: 'redness-tone',
    label: '안면 홍조 · 기미 잡티 · 예민한 장벽',
    detail: '자극이 적고 다운타임 없이 깨끗한 피부 톤과 수분 진정을 원할 때',
    recommendedIds: ['clarity-ldm', 'hillowave-stemcell'],
    protocolTitle: '클라리티 아이스 토닝 + LDM-MED 수분 장벽 케어',
    protocolSummary:
      '듀얼 파장 클라리티의 ICD 쿨링 조사로 색소와 혈관 홍조를 저자극으로 완화한 뒤, LDM 고밀도 초음파로 예민해진 피부 장벽을 즉각 진정시킵니다.',
    expectedTimeline: '당일 세안·화장 가능 · 2~3주 간격 관리 시 맑은 안색 유지',
  },
];

export const CLINIC_FAQS = [
  {
    question: '리프팅이나 스킨부스터 시술 시 통증이 많이 아픈가요?',
    quickAnswer: '전문의 무통 케어 적용',
    highlightQuickAnswer: false,
    answer:
      '마취통증의학과 전문의 유재욱 대표원장이 직접 진료하며, 연고·국소 신경 마취 및 쿨링 케어로 시술 통증을 최소화해 편안하게 받으실 수 있습니다.',
  },
  {
    question: '화요일 야간진료와 수요일 휴진 일정을 자세히 알고 싶습니다.',
    quickAnswer: '화 21시 야간 · 수·일 휴진',
    highlightQuickAnswer: false,
    answer:
      '매주 화요일은 오후 9시(21:00)까지 야간진료를 운영합니다. 수·일·공휴일은 정기 휴진이며, 토요일은 점심시간 없이 10:00~15:00 진료합니다.',
  },
  {
    question: '정품·정량 사용 확인이 가능한가요?',
    quickAnswer: '시술 전 정품·정량 직접 확인',
    highlightQuickAnswer: false,
    answer:
      '텐써마·텐테라 정품 팁과 필러·스킨부스터 전 제품은 시술 전 고객님 눈앞에서 미개봉 패키지를 직접 확인시켜 드린 후 개봉하는 원칙을 지킵니다.',
  },
  {
    question: '시술 후 바로 세안이나 메이크업, 일상생활이 가능한가요?',
    quickAnswer: '레이저·리프팅 당일 세안 가능',
    highlightQuickAnswer: false,
    answer:
      '레이저·리프팅은 당일 세안 및 가벼운 메이크업이 바로 가능합니다. 주사 시술 후에는 24시간 내 과음·사우나·격한 운동만 피해 주시면 됩니다.',
  },
  {
    question: '자차 방문 시 주차가 가능한가요?',
    quickAnswer: '건물내 주차가능합니다.',
    highlightQuickAnswer: true,
    answer:
      '서울 강남구 삼성로 725 피제이빌딩 내 주차가 가능하며, 7호선 청담역 8번 출구에서도 도보 2분(135m) 거리입니다. (문의 02-543-4041)',
  },
];

export interface ConsultationTopicOption {
  value: string;
  label: string;
  isExactFormCheckbox?: boolean;
}

export const CONSULTATION_TOPIC_OPTIONS: ConsultationTopicOption[] = [
  {value: '입술필러', label: '입술필러 (Lip Filler)', isExactFormCheckbox: true},
  {value: '힐로웨이브', label: '힐로웨이브 (HILO WAVE)', isExactFormCheckbox: true},
  {value: '래디어스', label: '래디어스 전문 (Radiesse)', isExactFormCheckbox: true},
  {value: '울쎄라 리프팅', label: '울쎄라 리프팅 (Ultherapy Lifting)', isExactFormCheckbox: true},
  {value: '텐써마 · 텐테라 듀얼 리프팅', label: '텐써마 · 텐테라 듀얼 리프팅'},
  {value: '영상 속 비율·윤곽 맞춤 상담', label: '영상 속 비율·윤곽 맞춤 상담'},
  {value: '제대혈 줄기세포 · 엑소부스터', label: '제대혈 줄기세포 · 엑소부스터'},
  {value: '맨홀주사 · 모공·흉터 재생 치료', label: '맨홀주사 · 모공·흉터 재생 치료'},
  {value: '클라리티 레이저 · LDM 물방울 리프팅', label: '클라리티 레이저 · LDM 물방울 리프팅'},
];

export const CONSULTATION_TOPICS = CONSULTATION_TOPIC_OPTIONS.map((item) => item.value);

export const GOOGLE_FORM_CONFIG = {
  shortUrl: 'https://forms.gle/kqJu5NeW7iWVCS4K9',
  formUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSdX-XZTVe8Jp_5iI4G__LlA97h11kYuKsuFAipj9wtJ-AOjTQ/viewform',
  entryIds: {
    nickname: 'entry.2005620554',
    phone: 'entry.1045781291',
    email: 'entry.1065046570',
    topic: 'entry.1166974658',
  },
};

export function buildGoogleFormUrl(params: {
  nickname: string;
  phone: string;
  email?: string;
  topic?: string;
}): string {
  const url = new URL(GOOGLE_FORM_CONFIG.formUrl);
  url.searchParams.set('usp', 'pp_url');

  if (params.nickname.trim()) {
    url.searchParams.set(GOOGLE_FORM_CONFIG.entryIds.nickname, params.nickname.trim());
  }
  if (params.phone.trim()) {
    url.searchParams.set(GOOGLE_FORM_CONFIG.entryIds.phone, params.phone.trim());
  }
  if (params.email && params.email.trim()) {
    url.searchParams.set(GOOGLE_FORM_CONFIG.entryIds.email, params.email.trim());
  }

  const cleanTopic = params.topic?.trim();
  if (cleanTopic) {
    const matchedExact = CONSULTATION_TOPIC_OPTIONS.find(
      (opt) => opt.isExactFormCheckbox && opt.value === cleanTopic
    );
    if (matchedExact) {
      url.searchParams.set(GOOGLE_FORM_CONFIG.entryIds.topic, matchedExact.value);
    } else {
      // Map longer or custom treatment names to Google Form checkbox "Other" field
      const fuzzyExact = CONSULTATION_TOPIC_OPTIONS.find(
        (opt) => opt.isExactFormCheckbox && cleanTopic.includes(opt.value)
      );
      if (fuzzyExact) {
        url.searchParams.set(GOOGLE_FORM_CONFIG.entryIds.topic, fuzzyExact.value);
      } else {
        url.searchParams.set(GOOGLE_FORM_CONFIG.entryIds.topic, '__other_option__');
        url.searchParams.set(
          `${GOOGLE_FORM_CONFIG.entryIds.topic}.other_option_response`,
          cleanTopic
        );
      }
    }
  }

  return url.toString();
}

export function buildSmsUri(message: string): string {
  const encoded = encodeURIComponent(message);
  const isIOS =
    typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent);
  const separator = isIOS ? '&' : '?';
  return `sms:${CLINIC_INFO.smsPhoneDigits}${separator}body=${encoded}`;
}

export function normalizeConsultationTopic(preset?: string): string {
  if (!preset) return '';
  const trimmed = preset.trim();
  const exact = CONSULTATION_TOPIC_OPTIONS.find((opt) => opt.value === trimmed);
  if (exact) return exact.value;
  const keywordMatch = CONSULTATION_TOPIC_OPTIONS.find(
    (opt) => trimmed.includes(opt.value) || opt.value.includes(trimmed)
  );
  if (keywordMatch) return keywordMatch.value;
  if (trimmed.includes('클라리티') || trimmed.includes('LDM')) {
    return '클라리티 레이저 · LDM 물방울 리프팅';
  }
  if (trimmed.includes('맨홀') || trimmed.includes('모공') || trimmed.includes('흉터')) {
    return '맨홀주사 · 모공·흉터 재생 치료';
  }
  if (trimmed.includes('텐써마') || trimmed.includes('텐테라')) {
    return '텐써마 · 텐테라 듀얼 리프팅';
  }
  if (trimmed.includes('줄기세포') || trimmed.includes('엑소부스터')) {
    return '제대혈 줄기세포 · 엑소부스터';
  }
  return trimmed;
}

export const CALENDAR_BOOKING_CONFIG = {
  clinicEmail: 'baromi725dermatology@gmail.com',
  defaultHourlyCapacity: 10,
  capacityPresets: [5, 10, 15, 20],
};

export interface ClinicScheduleOptions {
  openWednesday: boolean;
  openSunday: boolean;
}

export const DEFAULT_CLINIC_SCHEDULE_OPTIONS: ClinicScheduleOptions = {
  openWednesday: false,
  openSunday: false,
};

export interface ClinicDaySchedule {
  dateKey: string; // YYYY-MM-DD
  weekdayIndex: number; // 0=Sun ... 6=Sat
  weekdayLabel: string;
  monthDayLabel: string;
  isPast: boolean;
  isClosed: boolean;
  isNightClinic: boolean;
  hoursLabel: string;
  slots: string[]; // HH:MM start times (1-hour blocks)
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function getWeekdayScheduleRule(
  weekdayIndex: number,
  options: ClinicScheduleOptions
): {
  isClosed: boolean;
  isNightClinic: boolean;
  hoursLabel: string;
  slots: string[];
} {
  // Sunday (0)
  if (weekdayIndex === 0) {
    if (!options.openSunday) {
      return {
        isClosed: true,
        isNightClinic: false,
        hoursLabel: '정기 휴진',
        slots: [],
      };
    }
    return {
      isClosed: false,
      isNightClinic: false,
      hoursLabel: '10:00 - 15:00 (일요진료)',
      slots: ['10:00', '11:00', '12:00', '13:00', '14:00'],
    };
  }

  // Wednesday (3)
  if (weekdayIndex === 3) {
    if (!options.openWednesday) {
      return {
        isClosed: true,
        isNightClinic: false,
        hoursLabel: '정기 휴진',
        slots: [],
      };
    }
    return {
      isClosed: false,
      isNightClinic: false,
      hoursLabel: '10:30 - 19:00',
      slots: ['10:30', '11:30', '13:30', '14:30', '15:30', '16:30', '17:30'],
    };
  }

  // Saturday (6): 10:00 - 15:00 continuous
  if (weekdayIndex === 6) {
    return {
      isClosed: false,
      isNightClinic: false,
      hoursLabel: '10:00 - 15:00',
      slots: ['10:00', '11:00', '12:00', '13:00', '14:00'],
    };
  }

  // Tuesday (2): 10:30 - 21:00 (Night Clinic), lunch 12:30 - 13:30
  if (weekdayIndex === 2) {
    return {
      isClosed: false,
      isNightClinic: true,
      hoursLabel: '10:30 - 21:00 (야간)',
      slots: ['10:30', '11:30', '13:30', '14:30', '15:30', '16:30', '17:30', '18:30', '19:30'],
    };
  }

  // Monday (1), Thursday (4), Friday (5): 10:30 - 19:00, lunch 12:30 - 13:30
  return {
    isClosed: false,
    isNightClinic: false,
    hoursLabel: '10:30 - 19:00',
    slots: ['10:30', '11:30', '13:30', '14:30', '15:30', '16:30', '17:30'],
  };
}

export function getClinicCalendarDays(
  options: ClinicScheduleOptions = DEFAULT_CLINIC_SCHEDULE_OPTIONS
): ClinicDaySchedule[] {
  const days: ClinicDaySchedule[] = [];
  const weekdayNames = ['일', '월', '화', '수', '목', '금', '토'];
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayWeekday = todayStart.getDay();

  // Align strictly to Monday start: 월 화 수 목 금 토 (and 일 if openSunday is enabled)
  const startOffset =
    todayWeekday === 0 ? (options.openSunday ? -6 : 1) : 1 - todayWeekday;
  const numWeeks =
    todayWeekday === 5 || todayWeekday === 6 || (todayWeekday === 0 && options.openSunday)
      ? 3
      : 2;

  for (let week = 0; week < numWeeks; week += 1) {
    const daysInWeek = options.openSunday ? 7 : 6;
    for (let col = 0; col < daysInWeek; col += 1) {
      const date = new Date(
        todayStart.getFullYear(),
        todayStart.getMonth(),
        todayStart.getDate() + startOffset + week * 7 + col
      );
      const weekdayIndex = date.getDay();
      const dateKey = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
      const monthDayLabel = `${date.getMonth() + 1}/${date.getDate()}`;
      const weekdayLabel = weekdayNames[weekdayIndex];
      const isPast = date.getTime() < todayStart.getTime();
      const rule = getWeekdayScheduleRule(weekdayIndex, options);

      days.push({
        dateKey,
        weekdayIndex,
        weekdayLabel,
        monthDayLabel,
        isPast,
        isClosed: rule.isClosed,
        isNightClinic: rule.isNightClinic,
        hoursLabel: rule.hoursLabel,
        slots: rule.slots,
      });
    }
  }

  return days;
}

export function buildGoogleCalendarAddUrl(params: {
  dateKey: string;
  slotStart: string;
  patientName: string;
  phone: string;
  topic: string;
}): string {
  const [year, month, day] = params.dateKey.split('-');
  const [startHourStr, startMinStr] = params.slotStart.split(':');
  const endHour = Number(startHourStr) + 1;

  const startToken = `${year}${month}${day}T${pad2(Number(startHourStr))}${startMinStr}00`;
  const endToken = `${year}${month}${day}T${pad2(endHour)}${startMinStr}00`;

  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set(
    'text',
    `[${CLINIC_INFO.name}] ${params.topic || '진료예약'} (${params.patientName})`
  );
  url.searchParams.set('dates', `${startToken}/${endToken}`);
  url.searchParams.set('ctz', 'Asia/Seoul');
  url.searchParams.set('location', CLINIC_INFO.address);
  url.searchParams.set(
    'details',
    [
      `예약자: ${params.patientName}`,
      `연락처: ${params.phone}`,
      `진료항목: ${params.topic || '초진 상담 및 맞춤 진료'}`,
      `병원 대표전화: ${CLINIC_INFO.phone}`,
      `오시는길: ${CLINIC_INFO.subway}`,
    ].join('\n')
  );
  url.searchParams.set('add', CALENDAR_BOOKING_CONFIG.clinicEmail);
  return url.toString();
}
