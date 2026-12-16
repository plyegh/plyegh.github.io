// About page content. Edit entries here; the page at /about renders them.

export const ABOUT_INTRO = '네트워크, 클라우드 인프라 & 보안에 관심이 많은 Plyegh입니다.';

// rank: final placement. 1–20 → shown under CTF "Top 20"; set it on good results.
// omit (or >20) → "Below 20 · Unplaced".
type Item = { name: string; detail?: string; date?: string; rank?: number };
type Section = { title: string; dot: 'green' | 'amber' | 'blue' | 'red' | 'purple' | 'gold'; items: Item[] };

export const TOP_RANK = 20;

export const ABOUT: Section[] = [
  {
    title: 'Affiliation',
    dot: 'green',
    items: [
      { name: '우석대학교', detail: '정보보안학과 26학번', date: '2026.03 ~ Present' },
      { name: 'APS 동아리', detail: 'APS 부원', date: '2026.03 ~ Present' },
      { name: 'KUCIS 2026 호남권 대표진', detail: '호남권역 대표', date: '2026.05 ~ Present' },
      { name: 'HSPACE', detail: 'Knights Frontier 3기', date: '2026.10 ~ Present' },
    ],
  },
  {
    title: 'Projects',
    dot: 'amber',
    items: [
      { name: 'APS-CSPM 구축', detail: 'KUCIS 동아리 프로젝트', date: '2026.05 ~ 2026.11' },
      { name: 'FSL project', detail: '동아리 DBA 플랫폼 제작', date: '2026.07 ~ Present' },
    ],
  },
  {
    title: 'Activities',
    dot: 'blue',
    items: [
      { name: 'CODEGATE 2026 정보보안 부스 운영', detail: '부스 운영 · 학장님 인증서 수여', date: '2026.07' },
      { name: 'KUCIS 권역별 세미나 참여 및 진행', detail: '호남(기획 · 포스터 · 연사 섭외), 영남 · 충청 · 서경강 참여', date: '2026.08 ~ 2026.11' },
      { name: '2026 부산 사이버보안 콘퍼런스', detail: '부스 운영', date: '2026.11' },
      { name: '2026 KUCIS OSINT 동아리 대항전', detail: 'KUCIS 소속 동아리 대상 온라인 OSINT 대항전 진행', date: '2026.11' },
      { name: 'OWASP Korea Day 2026 부스 운영', detail: 'KUCIS 운영진 · 익명 Q&A 부스와 커뮤니티 세션 운영', date: '2026.11' },
    ],
  },
  {
    title: 'CTF',
    dot: 'red',
    items: [
      { name: '2026 헥테온 세종', detail: '팀 참가 · 본인 4문제 해결', date: '2026.04' },
      { name: 'KISIA CTF 2026', detail: '팀 참가 · 본인 6문제 해결', date: '2026.08' },
      { name: 'DefCamp 2026', detail: '팀 참가 · 본인 3문제 해결', date: '2026.09' },
      { name: 'DEADFACE CTF 2026', detail: '팀 참가 · 본인 11문제 해결', date: '2026.10' },
      { name: 'HITCON CTF 2026', detail: '팀 참가 · 16위', date: '2026.10', rank: 16 },
      { name: '2026 KISA ACDC', detail: '팀 참가', date: '2026.10' },
      { name: 'h4ckc0n CTF 2026', detail: '팀 참가 · 10위', date: '2026.11', rank: 10 },
      { name: 'N0v4CTF 2026', detail: '팀 참가 · 1위 (269팀)', date: '2026.11', rank: 1 },
    ],
  },
  {
    title: 'Awards',
    dot: 'gold',
    items: [
      { name: '2026 AI·SW 창의융합 프로젝트 경진대회 (우석대학교)', detail: '대상 · 상금 50만 원 · 1인 팀, 우석 전주캠퍼스 3D 안내 웹', date: '2026.12' },
    ],
  },
  {
    title: 'Certifications',
    dot: 'purple',
    items: [
      { name: 'MOS Word 2016 Expert', detail: 'Microsoft Office Specialist · YBM IT 시행', date: '2026.04.27' },
      { name: 'MOS Access 2016', detail: 'Microsoft Office Specialist · YBM IT 시행', date: '2026.06.15' },
      { name: '네트워크관리사 2급', detail: '한국정보통신자격협회 · 필기/실기 취득', date: '2026.06.23' },
      { name: 'MOS Excel Expert (Microsoft 365)', detail: 'Microsoft Office Specialist · YBM IT 시행', date: '2026.11.16' },
      { name: 'DATA 2급 (Excel)', detail: 'YBM IT 데이터분석기술평가 · 750점 합격', date: '2026.12.14' },
    ],
  },
];
