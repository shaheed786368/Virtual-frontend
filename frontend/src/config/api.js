// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://127.0.0.1:5050';

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    OTP_REQUEST: `${API_BASE_URL}/auth/otp/request`,
    OTP_VERIFY: `${API_BASE_URL}/auth/otp/verify`,
    SIGNUP: `${API_BASE_URL}/auth/signup`,
    LOGIN: `${API_BASE_URL}/auth/login`,
  },
  // Items endpoints
  ITEMS: {
    CREATE: `${API_BASE_URL}/api/items/`,
    CATEGORIES: `${API_BASE_URL}/api/items/categories`,
    MEDIA_SIGN: `${API_BASE_URL}/api/items/media/sign`,
  }
};

export default API_BASE_URL;
