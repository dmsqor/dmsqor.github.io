/**
 * 사이트 전체에서 쓰는 "나"에 대한 정보.
 * 여기만 고치면 홈 / About / 푸터에 모두 반영됩니다.
 */
export const site = {
  name: '홍정표',
  nameEn: 'Jungpyo Hong',
  title: '홍정표 — Signal & Sound',
  description: '정보통신공학을 공부하고 클라리넷을 연주하는 홍정표의 포트폴리오',
  tagline: '신호를 설계하고, 소리를 연주합니다.',
  intro:
    '정보통신공학을 전공하며 보이지 않는 신호가 세상을 연결하는 방식에 매료되었습니다. ' +
    '그리고 같은 "파동"을 숨으로 만들어내는 클라리넷을 연주합니다.',
  major: '정보통신공학과',
  school: '동국대학교',
  grade: '2학년',
  email: 'dmsqor3485@naver.com',
  links: {
    github: 'https://github.com/dmsqor',
    // youtube: 'https://www.youtube.com/@채널',
    // instagram: 'https://instagram.com/아이디',
  } as Record<string, string>,
};

/** About 페이지 타임라인. 위에서부터 최신순으로 적으세요. */
export const timeline: { period: string; title: string; detail?: string; kind: 'eng' | 'music' | 'life' }[] = [
  // 예) { period: '2026', title: '교내 오케스트라 정기연주회', detail: '클라리넷', kind: 'music' },
  { period: '2024', title: 'OPUS 동국대학교 오케스트라 제23회 정기연주회', detail: '클라리넷 · 추계예술대학교 콘서트홀', kind: 'music' },
  { period: '2023', title: '동국대학교 정보통신공학과 입학', kind: 'life' },
];

/**
 * Music 페이지 "경력". 오래된 것부터 시간순으로 적으세요.
 * period, role, detail 은 선택 항목입니다. (예: period: '2019 – 2021')
 */
export const musicGroups: { name: string; period?: string; role?: string; detail?: string }[] = [
  { name: '한영윈드오케스트라', period: '2016 – 2018', detail: '중학교 재학 중' },
  { name: '강동구 청소년 교향악단', period: '2017 – 2019', detail: '중2 – 고1' },
  { name: 'OPUS 동국대학교 아마추어 오케스트라', period: '2023 – 현재', role: '정단원', detail: '2024 제23회 정기연주회' },
  { name: 'DSO', role: '1기 · 2nd Clarinet' },
  { name: '유성우', role: '3rd Clarinet' },
];

/** About 페이지 "이런 것들을 다룹니다" */
export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C', 'Python', 'MATLAB', 'Verilog'] },
  { group: 'Communication & Network', items: ['디지털 통신', '신호처리', 'TCP/IP', '무선 네트워크'] },
  { group: 'Hardware', items: ['Arduino', 'Raspberry Pi', 'STM32', '회로 설계'] },
  { group: 'Music', items: ['B♭ 클라리넷', '오케스트라', '목관 앙상블', '솔로 레퍼토리'] },
];

/** 링크 이름을 화면용 표기로 바꾼다. (github → GitHub) */
const linkLabels: Record<string, string> = { github: 'GitHub', youtube: 'YouTube', instagram: 'Instagram' };
export const linkLabel = (name: string) => linkLabels[name] ?? name.charAt(0).toUpperCase() + name.slice(1);
