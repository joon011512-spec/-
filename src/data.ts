import { TimelineEvent, ExperienceCard, GrowthJourneyItem, LearningTopic, CoreValue, Certificate } from './types';

export const timelineData: TimelineEvent[] = [
  {
    id: 'story-1',
    period: '학창 시절',
    title: '고등학교 시절',
    subtitle: '체력과 책임감을 기른 시기',
    description: '공부와 체력 증진을 병행하며 끈기와 인내심을 배웠습니다.',
    icon: 'School',
  },
  {
    id: 'story-2',
    period: '학창 시절',
    title: '축구부 주장',
    subtitle: '소통과 협업의 가치 발견',
    description: '주장으로서 팀원들의 다양한 목소리를 듣고, 공동의 목표를 위해 조율하고 배려하는 리더십과 소통 능력을 키웠습니다.',
    icon: 'Trophy',
  },
  {
    id: 'story-3',
    period: '2021년',
    title: '명지대학교 편입',
    subtitle: '새로운 도약과 도전',
    description: '더 큰 성장을 위해 명지대학교 편입학에 도전하여 합격하였고, 적극적으로 새로운 환경에 적응해 나갔습니다.',
    icon: 'ArrowUpRight',
  },
  {
    id: 'story-4',
    period: '2021년 - 2024년',
    title: '환경에너지공학 전공',
    subtitle: '안전과 환경의 기초 학문 정립',
    description: '공학적 기초를 바탕으로 대기, 수질, 환경 보건 및 유해 물질 관리를 공부하며 자연스럽게 작업환경 관리와 산업안전 분야에 눈을 뜨게 되었습니다.',
    icon: 'GraduationCap',
  },
  {
    id: 'story-5',
    period: '2023년 - 2024년',
    title: '안전 및 환경 전문 기사 취득',
    subtitle: '전문 지식의 체계화',
    description: '안전관리자로서 전문 역량을 확보하기 위해 산업안전기사, 대기환경기사, 위험물산업기사를 차례로 공부하며 이론적 기반을 탄탄히 다졌습니다.',
    icon: 'Award',
  },
  {
    id: 'story-6',
    period: '2024.01 - 2024.06',
    title: 'KCL (한국건설생활환경시험연구원)',
    subtitle: '체계적인 행정 및 자료 관리 경험',
    description: '공공 연구기관에서 시료 관리와 문서 작업, 행정 업무를 지원하며 정확하고 꼼꼼한 프로세스 준수의 중요성을 체험했습니다.',
    icon: 'FileText',
  },
  {
    id: 'story-7',
    period: '2025.03 - 2026.05',
    title: '성균관대학교 환경포렌식연구소',
    subtitle: '현장 실무와 안전의 밀착 경험',
    description: '연구원 업무와 함께 연구실 안전관리자 업무를 수행하며 안전관리 업무에 깊은 흥미와 사명감을 느끼게 되었습니다.',
    icon: 'Activity',
  },
  {
    id: 'story-8',
    period: '현재',
    title: '성장하는 안전관리자를 꿈꾸며',
    subtitle: '현장에서 배우고 실천하는 전문가로',
    description: '전공 지식과 실무 지원 경험을 바탕으로, 근로자가 신뢰할 수 있고 스스로 끊임없이 보완해 나가는 신입 안전관리자로 출발할 준비를 마쳤습니다.',
    icon: 'Heart',
  },
];

export const experienceData: ExperienceCard[] = [
  {
    id: 'exp-snu',
    organization: '성균관대학교 환경포렌식연구소',
    role: '연구실 안전관리 및 사업장 조사 지원',
    period: '2025.03 - 2026.05',
    tasks: [
      '연구실 일상 안전점검 및 안전관리 업무 수행',
      'MSDS 관리 및 시약 보관 상태 점검',
      '사업장 실태조사 및 악취기술진단 업무 수행',
      '연구실 위험성평가표 작성 및 안전등급 1등급 유지 기여',
    ],
  },
  {
    id: 'exp-kcl',
    organization: 'KCL (한국건설생활환경시험연구원)',
    role: '시험업무 지원 및 행정 지원',
    period: '2024.01 - 2024.06',
    tasks: [
      '시료 전처리 업무 수행',
      '소모품 입·출고 관리',
      '시약 및 폐시약 관리',
    ],
  },
];

export const growthJourneyData: GrowthJourneyItem[] = [
  {
    id: 'journey-safety-rating',
    title: '연구실 안전등급 1등급 유지에 기여한 경험',
    context: '연구실 안전관리 업무를 맡게 되면서 연구실 안전등급을 유지하기 위해 필요한 관리 기준을 확인하던 중 위험성평가표가 작성되어 있지 않다는 점을 알게 되었습니다.',
    challenge: '연구실 안전등급 1등급을 유지하기 위해서는 위험성평가를 수행하고 관련 문서를 갖추는 것이 필요했습니다. 하지만 기존 자료가 없어 관련 기준을 직접 찾아보고 작성해야 했습니다.',
    action: [
      '연구실 안전관리 기준과 작성 사례를 직접 찾아보며 위험성평가표 작성 방법을 학습했습니다.',
      '연구실에서 사용하는 장비와 화학물질을 확인하며 발생 가능한 위험요인을 정리했습니다.',
      '연구실 환경에 맞는 위험성평가표를 직접 작성하고 부족한 부분을 보완했습니다.',
      '이후에도 연구실 안전점검, MSDS 관리, 시약 보관 상태 등을 함께 점검하며 안전관리 업무를 지속적으로 수행했습니다.',
    ],
    result: '작성한 위험성평가표를 포함한 안전관리 업무를 통해 연구실 안전등급 1등급 유지에 기여할 수 있었습니다.',
    learning: '이 경험을 통해 안전관리는 특별한 활동보다 기본적인 기준을 꾸준히 관리하는 것이 가장 중요하다는 것을 배웠습니다. 또한 부족한 부분이 있더라도 스스로 학습하며 해결하는 과정이 안전관리자로 성장하는 데 큰 도움이 된다는 것을 느꼈습니다.',
    icon: 'ShieldCheck',
  },
  {
    id: 'journey-workplace-survey',
    title: '사업장 조사를 통해 배운 작업환경의 중요성',
    context: '성균관대학교 환경포렌식연구소에서 악취기술진단과 사업장 실태조사 업무를 수행하며 다양한 산업현장을 직접 방문할 기회가 있었습니다.',
    challenge: '현장에서는 작업환경과 설비 운영 상태뿐 아니라 보호구 착용 여부, 작업환경 관리 상태 등 안전과 관련된 다양한 요소를 함께 확인해야 했습니다. 특히 작업환경이 열악하거나 보호구 착용이 제대로 이루어지지 않는 사례도 확인할 수 있었습니다.',
    action: [
      '사업장 작업환경과 설비 운영 상태를 직접 확인했습니다.',
      '악취 발생 원인과 작업환경을 조사하고 관련 내용을 기록했습니다.',
      '현장에서 확인한 내용을 바탕으로 기술진단 보고서를 작성하고 개선이 필요한 사항을 정리했습니다.',
    ],
    result: '다양한 사업장의 작업환경을 직접 경험하며 작업환경 관리와 안전관리가 사업장 운영에 중요한 요소라는 점을 배울 수 있었습니다.',
    learning: '현장을 직접 확인하면서 작은 작업환경의 차이도 근로자의 안전과 건강에 영향을 줄 수 있다는 것을 느꼈습니다. 이를 통해 안전관리는 사고가 발생한 이후의 대응보다 위험요인을 미리 발견하고 개선하는 과정이 중요하다는 것을 배우게 되었습니다.',
    icon: 'UserCheck',
  },
];

export const learningTopics: LearningTopic[] = [
  {
    id: 'learn-law',
    title: '산업안전보건법',
    status: 'studying',
    description: '안전관리의 가장 든든한 법적 뼈대가 되는 법률입니다. 신입으로서 현장에 즉시 적용할 수 있도록 사업주의 의무와 관리감독자의 역할을 조문 위주로 체득하고 있습니다.',
    keyConcepts: [
      '안전보건관리책임자 및 안전관리자의 법적 직무',
      '유해·위험 방지조치 및 근로자의 의무',
      '도급사업 시 도급인의 안전·보건조치 의무(원하청 상생)',
      '중대재해처벌법과의 연계성 이해',
    ],
    progress: 75,
  },
  {
    id: 'learn-risk',
    title: '위험성평가 (Risk Assessment)',
    status: 'completed_basics',
    description: '사고가 나기 전에 유해·위험요인을 찾아 제거하는 예방적 활동의 핵심입니다. 정성적/정량적 평가 기법과 함께 최근 개정된 상시 위험성평가 고시 기준을 깊이 공부했습니다.',
    keyConcepts: [
      '유해·위험요인 파악(발로 뛰는 현장 조사 기법)',
      '빈도·강도법, 체크리스트법, 핵심질문법(SJB) 활용',
      '근로자가 참여하는 위험성평가 회의(TBM 연계) 운영',
      '개선대책 수립 및 실행 확인 프로세스',
    ],
    progress: 90,
  },
  {
    id: 'learn-msds',
    title: 'MSDS (물질안전보건자료)',
    status: 'completed_basics',
    description: '화학물질 유해성으로 인한 급·만성 직업병을 예방하기 위한 안전관리 필수 지식입니다. 연구실 안전 점검 경험을 바탕으로 실무 경고표시 제작 능력을 배양했습니다.',
    keyConcepts: [
      'GHS 분류 기준에 따른 16가지 항목 해독',
      '물질 혼재 금지 기준 및 MSDS 경고표지 한글화 작업',
      '특별관리물질 및 허용기준 설정 물질 관리 요령',
      '화학물질 누출 시 비상대응 시나리오 및 개인보호구 매칭',
    ],
    progress: 95,
  },
  {
    id: 'learn-iso',
    title: 'ISO 45001 & 안전보건경영체계',
    status: 'studying',
    description: '안전을 단순한 수칙 준수를 넘어 기업의 경영 시스템으로 내재화하는 국제 표준입니다. Plan-Do-Check-Act(PDCA) 관점에서 안전 문화가 구축되는 원리를 학습하고 있습니다.',
    keyConcepts: [
      '안전보건 방침 설정과 근로자의 참여·협의',
      '비상사태 대비 및 대응 절차 구축',
      '안전보건 성과 측정 및 지속적 개선 활동',
      '안전경영 매뉴얼과 절차서, 지침서 문서 체계',
    ],
    progress: 60,
  },
];

export const coreValues: CoreValue[] = [
  {
    id: 'value-responsibility',
    title: '책임감 (Responsibility)',
    keyword: '맡은 일은 끝까지 수행합니다.',
    description: '안전관리는 작은 실수 하나도 사고로 이어질 수 있는 만큼, 맡은 업무를 끝까지 확인하고 책임감있게 관리하는 자세를 가장 중요하게 생각합니다.',
    example: 'KCL 및 성균관대 연구소 재직 당시, 당일 배정된 시료 관리 내역과 MSDS 오기입 사항은 정해진 퇴근 시간이 지나더라도 완벽하게 더블 체크를 끝마친 후 일과를 정리했습니다.',
    icon: 'CheckCircle2',
  },
  {
    id: 'value-meticulousness',
    title: '꼼꼼함 (Meticulousness)',
    keyword: '작은 위험요인도 놓치지 않으려고 합니다.',
    description: '안전관리는 작은 위험요인을 미리 발견하고 관리하는 것에서 시작된다고 생각합니다. 점검과 문서관리 업무를 수행할 때에도 관련 기준을 꼼꼼히 확인하며, 작은 부분까지 놓치지 않기 위해 항상 한 번 더 확인하는 습관을 가지고 있습니다.',
    example: '실험실 구획 내 소방 장비 앞에 엉켜 있던 배선들과 박스들을 손수 정비하고 소화기 표식 가림 상태를 해소하는 등, 일주일 만에 연구소 내 미결 지적 사항 10여 개를 선제적으로 조치했습니다.',
    icon: 'Search',
  },
  {
    id: 'value-communication',
    title: '소통 (Communication)',
    keyword: '안전은 함께 만들어가는 것이라고 생각합니다.',
    description: '다양한 사람들과 함께 업무를 수행하며 상대방의 의견을 존중하고 필요한 내용을 정확하게 전달하는 습관을 길렀습니다. 앞으로도 열린 자세로 소통하며 함께 성장하는 구성원이 되고 싶습니다.',
    example: '축구부 주장 시절 상반된 팀원들의 의견을 경청해 합의점을 조율했던 소통 습관을 현장에 적용하여, 연구실 선배들과 사업장 근로자분들의 불편 사항을 적극 경청해 개선안에 녹여냈습니다.',
    icon: 'MessageSquare',
  },
];

export const certificateData: Certificate[] = [
  {
    id: 'cert-safety',
    name: '산업안전기사',
    issuer: '한국산업인력공단',
    date: '2023.11',
    category: '국가기술자격',
  },
  {
    id: 'cert-air',
    name: '대기환경기사',
    issuer: '한국산업인력공단',
    date: '2024.08',
    category: '국가기술자격',
  },
  {
    id: 'cert-hazardous',
    name: '위험물산업기사',
    issuer: '한국산업인력공단',
    date: '2023.06',
    category: '국가기술자격',
  },
];
