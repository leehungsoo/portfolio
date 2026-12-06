// 이력서를 바탕으로 작성한 내용입니다. 공개 페이지이므로 전화번호, 주소 등은 넣지 않았습니다.
const GITHUB = 'https://github.com/leehungsoo'
const repo = (label, name) => ({ label, url: `${GITHUB}/${name}` })

export const profile = {
  name: 'LEE HUNG\u00a0SOO',
  koreanName: '이흥수',
  role: '풀스택 개발자',
  intro: '13년간 안드로이드와 Java 응용 프로그램을 만들었고, 이제 서버와 웹까지 설계하고 구현합니다.',
  email: 'lhs6212@naver.com',
  github: GITHUB,
}

export const strengths = [
  { title: '오래 유지하는 개발', text: '실제 운영 장비를 다루는 프로그램을 맡아, 한 번 만든 기능을 안정적으로 유지해 왔습니다.' },
  { title: '외부 장비와 시스템 연동', text: '커스텀 PCB, 아파트 홈넷 소켓통신, 카드결제 모듈, PG사 결제를 연결했습니다.' },
  { title: '앱과 서버를 함께 보는 시선', text: 'API를 만들 때 호출하는 앱과 관리자 페이지가 어떻게 쓸지를 먼저 생각합니다.' },
]

// 바로북 화면과 영상은 public/projects/barobook/ 에 있습니다. (회원 정보는 가린 상태)
const baro = (file) => `./projects/barobook/${file}`
const shot = (file, caption) => ({ src: baro(`${file}.webp`), caption })

const barobookMedia = [
  {
    title: '모바일 앱 (Flutter)',
    type: 'phone',
    video: { src: baro('app-demo.mp4'), poster: baro('app-demo-poster.webp') },
    shots: [
      shot('app-home', '홈'), shot('app-register', '책 등록 방법'), shot('app-search', '도서 검색'),
      shot('app-barcode', '바코드 촬영'), shot('app-records', '나의 독서 기록'), shot('app-detail', '대여 도서 상세'),
      shot('app-mypage', '마이페이지'), shot('app-goal', '독서 목표 설정'),
    ],
  },
  {
    title: '웹 (React)',
    type: 'web',
    video: { src: baro('web-demo.mp4'), poster: baro('web-demo-poster.webp') },
    shots: [shot('web-landing', '소개 페이지'), shot('web-admin', '관리자 콘솔')],
  },
]

// 건강·안전 관리자 페이지 (주소와 로그인 입력칸은 가린 상태)
const restayMedia = [
  {
    title: '사용자 사이트',
    type: 'web',
    video: { src: './projects/restay/site-demo.mp4', poster: './projects/restay/site-demo-poster.webp' },
    shots: [
      { src: './projects/restay/site-main.webp', caption: '메인' },
      { src: './projects/restay/site-facilities.webp', caption: '부대시설' },
      { src: './projects/restay/site-rooms.webp', caption: '숙소 안내' },
      { src: './projects/restay/site-room-detail.webp', caption: '숙소 상세' },
      { src: './projects/restay/site-reserve.webp', caption: '실시간 예약' },
      { src: './projects/restay/site-qna.webp', caption: 'Q&A 문의 목록' },
      { src: './projects/restay/site-qna-detail.webp', caption: 'Q&A 답변 확인' },
      { src: './projects/restay/site-login.webp', caption: '로그인' },
    ],
  },
  {
    title: '관리자 페이지',
    type: 'web',
    shots: [
      { src: './projects/restay/admin-login.webp', caption: '관리자 로그인' },
      { src: './projects/restay/admin-members.webp', caption: '회원 관리' },
      { src: './projects/restay/admin-rooms.webp', caption: '숙소 목록' },
      { src: './projects/restay/admin-reservations.webp', caption: '전체 예약 현황' },
      { src: './projects/restay/admin-qna.webp', caption: 'Q&A 문의 목록' },
      { src: './projects/restay/admin-qna-reply.webp', caption: 'Q&A 답글 작성' },
    ],
  },
]

const healthMedia = [
  {
    title: '관리자 웹 (React)',
    type: 'web',
    video: { src: './projects/health/web-demo.mp4', poster: './projects/health/web-demo-poster.webp' },
    shots: [
      { src: './projects/health/web-login.webp', caption: '관리자 로그인' },
      { src: './projects/health/web-dashboard.webp', caption: '통합 대시보드' },
      { src: './projects/health/web-map.webp', caption: '근로자 실시간 위치' },
    ],
  },
  {
    title: '모바일 앱 (Flutter)',
    type: 'phone',
    video: { src: './projects/health/app-demo.mp4', poster: './projects/health/app-demo-poster.webp' },
    shots: [
      { src: './projects/health/app-home.webp', caption: '근무 대기 홈' },
      { src: './projects/health/app-measure.webp', caption: '워치 건강 측정' },
      { src: './projects/health/app-working.webp', caption: '근무 중 생체 데이터' },
      { src: './projects/health/app-alert.webp', caption: '건강 안전 알림' },
    ],
  },
  {
    title: 'Wear OS 앱 (Kotlin)',
    type: 'watch',
    shots: [
      { src: './projects/health/watch-perm-heart.webp', caption: '심박 측정 권한 안내' },
      { src: './projects/health/watch-sys-heart.webp', caption: '심박수 접근 허용' },
      { src: './projects/health/watch-perm-activity.webp', caption: '활동 인식 권한 안내' },
      { src: './projects/health/watch-sys-activity.webp', caption: '신체 활동 접근 허용' },
      { src: './projects/health/watch-perm-background.webp', caption: '백그라운드 측정 안내' },
      { src: './projects/health/watch-sys-background.webp', caption: '백그라운드 접근 선택' },
      { src: './projects/health/watch-sensors.webp', caption: '측정 가능 항목' },
      { src: './projects/health/watch-connected.webp', caption: '휴대폰 연결 완료' },
      { src: './projects/health/watch-waiting.webp', caption: '근무 시작 대기' },
      { src: './projects/health/watch-measuring.webp', caption: '심박 측정 중' },
    ],
  },
]

export const projects = [
  {
    id: 'health',
    media: healthMedia,
    title: '시니어 건강·안전 관제',
    planet: ['#e8c08a', '#5a3218'],
    planetKind: 'gas',
    period: '2026.11.02 – 11.27',
    team: '5인 팀 프로젝트',
    summary: '웨어러블로 실외 근무자의 심박수, 산소포화도, 낙상을 수집해 4단계로 분류하고, 위험하거나 SOS가 오면 관제 웹과 모바일 앱에 알립니다.',
    duties: [
      'Spring Boot REST API 서버 구현, Flutter 앱과 관리자 페이지 연동',
      'Wear OS 앱과 Flutter 앱 사이의 생체 데이터 송수신',
      '근로자 활동 데이터를 임의로 생성해 보내는 C# 테스트 프로그램 개발',
    ],
    stack: ['Spring Boot', 'JPA', 'MySQL', 'React', 'Flutter', 'Kotlin', 'C#'],
    links: [
      repo('API 서버', 'health-guard-server'),
      repo('Flutter 앱', 'aws402_flutter'),
      repo('Wear OS 앱', 'seniorsafe-wear'),
      repo('관리자 웹', 'health-guard-admin-web'),
    ],
  },
  {
    id: 'book',
    media: barobookMedia,
    title: '도서 관리 앱 바로북',
    planet: ['#a9d3e6', '#173a56'],
    planetKind: 'ocean',
    period: '2026.10.13 – 10.23',
    team: '5인 팀 프로젝트',
    summary: '개인의 독서 상태를 추적하고 반납 D-Day를 알려 주며, 관리자가 회원과 독서 현황을 한곳에서 보는 서비스입니다.',
    duties: [
      'Spring Boot REST API 서버 구현, Flutter 앱과 React 관리자 페이지 연동',
      '바코드 라이브러리로 도서 바코드 인식',
      '카카오 검색 API에서 도서 정보를 가져와 파싱',
    ],
    stack: ['Spring Boot', 'MyBatis', 'MySQL', 'React', 'Flutter'],
    links: [
      repo('API 서버', 'aws402_book_server'),
      repo('Flutter 앱', 'aws402_book_flutter'),
      repo('관리자 웹', 'barobook_landing'),
    ],
  },
  {
    id: 'restay',
    media: restayMedia,
    title: '캠핑장 웹사이트 Restay',
    planet: ['#e9eef2', '#4b5866'],
    planetKind: 'ring',
    period: '2026.08.28 – 09.04',
    team: '5인 팀 프로젝트',
    summary: '필요한 정보 중심의 숙소 탐색, 날짜별 중복 예약 방지, 통합 관리 백오피스를 갖춘 캠핑장 예약 사이트입니다.',
    duties: ['DB 설계', '팀원 코드를 합치며 충돌과 오류 수정', '화면 레이아웃 통합'],
    stack: ['Spring Boot', 'MyBatis', 'MySQL', 'Java'],
    links: [repo('저장소', 'miniporject')],
  },
]

// icon 이름은 components/Skills.jsx 의 icons 와 맞춰 주세요.
// 라이브러리에 로고가 없는 기술은 icon 대신 badge 글자를 표시합니다.
const item = (name, icon, color) => ({ name, icon, color })
const badge = (name, text, color) => ({ name, badge: text, color })

export const skillGroups = [
  { title: '언어', items: [
    item('Java', 'java', '#f89820'), item('C#', 'csharp', '#a179dc'), item('Python', 'python', '#5a9fd4'),
    item('JavaScript', 'javascript', '#f7df1e'), item('Kotlin', 'kotlin', '#a97bff'), item('Dart', 'dart', '#40c4ff'),
  ] },
  { title: '웹 프론트엔드', items: [
    item('React', 'react', '#61dafb'), item('HTML5', 'html5', '#e34f26'), item('CSS', 'css', '#9b6fd0'),
    item('Bootstrap', 'bootstrap', '#9a6bff'), item('jQuery', 'jquery', '#4aa8e0'),
  ] },
  { title: '백엔드', items: [
    item('Spring', 'spring', '#6db33f'), item('Spring Boot', 'springboot', '#6db33f'), item('Node.js', 'nodejs', '#5fa04e'),
    badge('JSP', 'JSP', '#f89820'), badge('ASP', 'ASP', '#6bb7f0'),
    badge('MyBatis', 'MB', '#e0605a'), badge('JPA', 'JPA', '#bcae79'),
  ] },
  { title: '모바일', items: [
    item('Android', 'android', '#3ddc84'), item('Flutter', 'flutter', '#47c5fb'),
    item('Wear OS', 'wearos', '#6aa5ff'), item('Cordova', 'cordova', '#e8e8e8'),
  ] },
  { title: '데스크톱', items: [badge('WPF', 'WPF', '#a179dc'), badge('Swing', 'SW', '#f89820')] },
  { title: '자동화·영상인식', items: [item('Selenium', 'selenium', '#43b02a'), item('YOLOv8', 'yolo', '#6f8bff')] },
  { title: '데이터베이스', items: [
    item('MySQL', 'mysql', '#5d9ec4'), item('MSSQL', 'mssql', '#e0605a'), item('Oracle DB', 'oracle', '#f4564a'),
  ] },
  { title: '클라우드·도구', items: [
    item('AWS', 'aws', '#ff9900'), item('Firebase', 'firebase', '#ffa000'), item('GitHub', 'github', '#e8ecf2'),
    item('Gradle', 'gradle', '#6fb7c4'), item('IntelliJ', 'intellij', '#e8ecf2'),
    item('Android Studio', 'androidstudio', '#3ddc84'), item('Eclipse', 'eclipse', '#8f86d8'),
    badge('Visual Studio', 'VS', '#a179dc'),
  ] },
]

export const career = [
  {
    period: '2011.11 – 2024.10',
    place: '주식회사 케이지시스템즈',
    job: '안드로이드, Java, C# 개발',
    details: [
      '안드로이드 앱 개발: GCM 푸시, 인앱 결제와 서버 영수증 검증, 접근성 서비스 화면 자동화, 채팅',
      '무인택배함 제어·연결 프로그램 개발과 유지관리: 커스텀 PCB 제어, 홈넷·서버 소켓통신, Java에서 C#으로 전환',
      'JSP 기반 API 서버 구축 (MSSQL 연동)',
      'C# WPF 응용 프로그램: 독서실 키오스크, 바코드·NFC 리더, 영수증 출력기, 카드결제와 PG 연동',
      'Selenium 기반 네이버·포스팅 자동화 시스템',
      'YOLOv8 주사위 번호 탐지',
    ],
  },
]

export const education = [
  {
    period: '2026.06 – 2026.12',
    place: '부산IT교육센터 (부산인재개발원)',
    job: 'React 프론트엔드·Spring 백엔드 개발 및 AWS 클라우드 배포과정',
  },
  { period: '2007.03 – 2013.02', place: '경성대학교', job: '컴퓨터공학 졸업' },
]

export const sections = [
  { id: 'home', label: '홈' },
  { id: 'projects', label: '프로젝트' },
  { id: 'skills', label: '기술' },
  { id: 'history', label: '경력' },
  { id: 'contact', label: '연락' },
]
