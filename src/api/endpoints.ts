export const API = {
  BASE_URL: "https://api.careup.tn",
  TIMEOUT_MS: 10000,

  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    REFRESH: "/auth/refresh",
  },

  SERVICES: {
    TYPES: "/service-types",
    TYPE_DETAIL: (id: string | number) => `/service-types/${id}`,
  },

  DEMANDES: {
    LIST: "/demandes",
    CREATE: "/demandes",
  },
};
