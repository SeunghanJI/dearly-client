export const strings = {
  app: {
    title: 'Base Login App',
    description: '로그인과 공통 UI를 위한 기본 프로젝트입니다.',
  },
  home: {
    title: '로그인 기반 프로젝트 틀이 준비되었습니다.',
    description:
      '불필요한 도메인 화면을 제거하고 인증, 공통 레이아웃, 버튼, 입력, axios 설정만 남겨둔 상태입니다.',
  },
  error: {
    unknown: '알 수 없는 오류가 발생했습니다.',
    serverUnknown: '알 수 없는 서버 오류가 발생했습니다.',
    pageLoadFailed: '페이지를 불러오지 못했습니다.',
    tryAgainLater: '잠시 후 다시 시도해주세요.',
    retry: '다시 시도',
  },
  auth: {
    loginPrompt: '로그인이 필요합니다.',
    loginJoin: '로그인',
    logout: '로그아웃',
    nicknameSuffix: (nickName: string) => `${nickName} 님`,
    id: '아이디',
    password: '비밀번호',
    login: '로그인',
  },
  common: {
    brand: {
      name: 'Base App',
    },
  },
  login: {
    heroTitle: ['로그인하고', '서비스를 시작하세요.'],
    heroDescription: ['인증 흐름과 공통 UI만 남긴', '가벼운 기본 틀입니다.'],
  },
  server: {
    tokenRefreshFailed: '액세스 토큰 재발급에 실패했습니다.',
    ssrAuthMissing: 'SSR 인증 정보가 없습니다.',
    apiBaseUrlMissing: 'SSR 요청을 위한 NEXT_PUBLIC_API_URL 설정이 없습니다.',
    requestFailed: (status: number) => `서버 요청에 실패했습니다. (${status})`,
  },
} as const;

export default strings;
