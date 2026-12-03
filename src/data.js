// 모든 값은 샘플입니다. 실제 내용으로 바꿔 주세요.
export const profile = {
  name: 'LEE HUNGSOO',
  role: '프론트엔드 개발자',
  intro: '팀이 목표 지점까지 갈 수 있도록, 빠르고 튼튼한 화면을 만듭니다.',
  email: 'hello@example.com',
  github: 'https://github.com/leehungsoo',
}

// role: 'tank' | 'damage' | 'support' (카드 아이콘과 색이 달라집니다)
export const roles = {
  tank: { label: '설계', color: '#ffc23d' },
  damage: { label: '구현', color: '#ff7a3d' },
  support: { label: '지원', color: '#35d0b5' },
}

export const projects = [
  {
    id: 'shop',
    code: 'MARKET',
    title: '쇼핑몰 리뉴얼',
    role: 'tank',
    summary: '컴포넌트 구조를 다시 설계해 상품 목록과 결제 흐름을 개편한 샘플 프로젝트입니다.',
    stack: ['React', 'TypeScript', 'Zustand'],
    stats: { 설계: 90, 구현: 70, 협업: 60 },
    link: 'https://github.com/leehungsoo',
  },
  {
    id: 'dash',
    code: 'RADAR',
    title: '실시간 대시보드',
    role: 'damage',
    summary: '웹소켓으로 들어오는 데이터를 차트로 보여주는 운영 화면 샘플입니다.',
    stack: ['React', 'WebSocket', 'D3'],
    stats: { 설계: 65, 구현: 92, 협업: 55 },
    link: 'https://github.com/leehungsoo',
  },
  {
    id: 'ui',
    code: 'TOOLKIT',
    title: '사내 UI 라이브러리',
    role: 'support',
    summary: '버튼, 입력창, 모달을 모아 문서와 함께 배포하는 디자인 시스템 샘플입니다.',
    stack: ['React', 'Storybook', 'Vite'],
    stats: { 설계: 75, 구현: 68, 협업: 95 },
    link: 'https://github.com/leehungsoo',
  },
  {
    id: 'app',
    code: 'DASH',
    title: '모바일 웹 예약 서비스',
    role: 'damage',
    summary: '작은 화면에서 세 번의 터치로 예약을 끝내는 모바일 우선 샘플입니다.',
    stack: ['Next.js', 'PWA', 'CSS'],
    stats: { 설계: 60, 구현: 88, 협업: 70 },
    link: 'https://github.com/leehungsoo',
  },
]

export const skills = [
  { key: 'SHIFT', name: 'React', text: '상태와 컴포넌트 경계를 나눠 화면을 구성합니다.' },
  { key: 'E', name: 'TypeScript', text: '타입으로 실수를 배포 전에 잡습니다.' },
  { key: 'RMB', name: '반응형 CSS', text: '데스크톱과 모바일에서 같은 경험을 만듭니다.' },
  { key: 'Q', name: '성능 최적화', text: '측정한 뒤 병목부터 줄입니다.', ultimate: true },
]

export const history = [
  { period: '2024 – 현재', place: '샘플 컴퍼니', job: '프론트엔드 개발자', text: '서비스 화면 개발과 공통 컴포넌트 관리' },
  { period: '2022 – 2024', place: '예시 스튜디오', job: '웹 퍼블리셔', text: '반응형 웹사이트 제작 및 유지보수' },
  { period: '2021', place: '개발 교육 과정', job: '수료', text: '웹 개발 기초와 팀 프로젝트' },
]

export const sections = [
  { id: 'home', label: '홈' },
  { id: 'projects', label: '프로젝트' },
  { id: 'skills', label: '기술' },
  { id: 'history', label: '경력' },
  { id: 'contact', label: '연락' },
]
