export const ENDPOINTS = {
    AUTH: {
      SIGN_UP: '/auth/signup',
      SIGN_IN: '/auth/signin',
      LOGOUT: '/auth/logout',
      ME: '/auth/me',
    },
    USER: {
      PROFILE: (id: string | number) => `/users/${id}`,
    },
  };