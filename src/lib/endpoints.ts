export const ENDPOINTS = {
    AUTH: {
      SIGN_UP: '/auth/signup',
      SIGN_IN: '/auth/signin',
      LOGOUT: '/auth/logout',
    },
    USER: {
      PROFILE: (id: string | number) => `/user/${id}`,
    },
  };