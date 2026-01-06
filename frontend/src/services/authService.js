import { API_ENDPOINTS } from '../config/api';

/**
 * Request OTP for email verification
 * @param {string} email - User's email address
 * @param {string} purpose - Purpose of OTP (e.g., 'signup_verification')
 * @param {string} channel - Channel to send OTP (default: 'email')
 * @returns {Promise<Object>} Response containing otp_request_id
 */
export const requestOTP = async (email, purpose = 'signup', channel = 'email') => {
  try {
    const response = await fetch(API_ENDPOINTS.AUTH.OTP_REQUEST, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        recipient: email,
        purpose: purpose,
        channel: channel,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to send OTP');
    }

    return {
      success: true,
      data: data,
      otp_request_id: data.otp_request_id,
    };
  } catch (error) {
    console.error('OTP Request Error:', error);
    return {
      success: false,
      error: error.message || 'Failed to send OTP',
    };
  }
};

/**
 * Verify OTP
 * @param {string} email - User's email address
 * @param {string} otpRequestId - OTP request ID from requestOTP
 * @param {string} otp - 6-digit OTP code
 * @returns {Promise<Object>} Verification result
 */
export const verifyOTP = async (email, otpRequestId, otp) => {
  try {
    const response = await fetch(API_ENDPOINTS.AUTH.OTP_VERIFY, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        recipient: email,
        otp_request_id: otpRequestId,
        otp: otp,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Invalid OTP');
    }

    return {
      success: true,
      data: data,
      verified: data.ok,
    };
  } catch (error) {
    console.error('OTP Verification Error:', error);
    return {
      success: false,
      error: error.message || 'Failed to verify OTP',
    };
  }
};

/**
 * Signup user after OTP verification
 * @param {Object} userData - User registration data
 * @returns {Promise<Object>} Signup result with tokens
 */
export const signupUser = async (userData) => {
  try {
    const response = await fetch(API_ENDPOINTS.AUTH.SIGNUP, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    //   credentials: 'include', // Important: to receive httpOnly cookies
      body: JSON.stringify({
        first_name: userData.firstName,
        last_name: userData.lastName,
        username: userData.username || userData.email.split('@')[0],
        email: userData.email,
        phone: userData.phoneNumber,
        password: userData.password,
        device_id: userData.deviceId || generateDeviceId(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Signup failed');
    }

    // Store access token in localStorage
    if (data.access_token) {
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }

    return {
      success: true,
      data: data,
      user: data.user,
      accessToken: data.access_token,
    };
  } catch (error) {
    console.error('Signup Error:', error);
    return {
      success: false,
      error: error.message || 'Signup failed',
    };
  }
};

/**
 * Generate a unique device ID
 * @returns {string} Device ID
 */
const generateDeviceId = () => {
  // Check if device ID already exists in localStorage
  let deviceId = localStorage.getItem('device_id');
  
  if (!deviceId) {
    // Generate a new device ID
    deviceId = 'device_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
    localStorage.setItem('device_id', deviceId);
  }
  
  return deviceId;
};

/**
 * Login user
 * @param {string} identifier - Username, email, or phone
 * @param {string} password - User password
 * @returns {Promise<Object>} Login result with tokens
 */
export const loginUser = async (identifier, password) => {
  try {
    const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    //   credentials: 'include',
      body: JSON.stringify({
        identifier: identifier,
        password: password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Login failed');
    }

    // Store access token in localStorage
    if (data.access_token) {
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }

    return {
      success: true,
      data: data,
      user: data.user,
      accessToken: data.access_token,
    };
  } catch (error) {
    console.error('Login Error:', error);
    return {
      success: false,
      error: error.message || 'Login failed',
    };
  }
};

/**
 * Logout user
 * @returns {void}
 */
export const logoutUser = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('user');
};
