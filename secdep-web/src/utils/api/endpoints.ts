// ============================================
// API Endpoints — Future FastAPI Backend
// ============================================

/**
 * Centralized endpoint constants for the SECDEP FastAPI backend.
 * Update BASE_URL via NEXT_PUBLIC_API_URL environment variable.
 */

export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    REFRESH: "/auth/refresh",
  },

  // Loan Services
  LOANS: {
    LIST: "/loans",
    DETAIL: (id: string) => `/loans/${id}`,
    APPLY: "/loans/apply",
    STATUS: (id: string) => `/loans/${id}/status`,
  },

  // Services
  SERVICES: {
    LIST: "/services",
    DETAIL: (id: string) => `/services/${id}`,
  },

  // Training Programs
  TRAINING: {
    LIST: "/training",
    DETAIL: (id: string) => `/training/${id}`,
    ENROLL: (id: string) => `/training/${id}/enroll`,
  },

  // Contact
  CONTACT: {
    SUBMIT: "/contact",
    LOCATIONS: "/contact/locations",
  },

  // Impact / Statistics
  IMPACT: {
    STATS: "/impact/stats",
    STORIES: "/impact/stories",
  },
} as const;
