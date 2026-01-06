import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Toast from '../../../components/common/Toast';
import StepIndicator from './components/StepIndicator';
import ForgotPasswordEmailForm from './components/ForgotPasswordEmailForm';
import ForgotPasswordOtpForm from './components/ForgotPasswordOtpForm';
import ForgotPasswordResetForm from './components/ForgotPasswordResetForm';

const SellerForgotPassword = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  // Toast state
  const [toast, setToast] = useState({ message: '', type: '' });

  // Form data state
  const [formData, setFormData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Error state
  const [errors, setErrors] = useState({});

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // OTP state
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Handle next step
  const handleNext = () => {
    // Validate email for step 1
    if (currentStep === 1) {
      const newErrors = {};
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email address';
      }
      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;

      // Simulate sending OTP
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setCurrentStep(2);
        setToast({ message: 'Verification code sent to your email', type: 'success' });
        setResendTimer(30);
      }, 1000);
    }
    // Validate OTP for step 2
    else if (currentStep === 2) {
      if (otp.join('').length !== 6) {
        setToast({ message: 'Please enter the 6-digit verification code', type: 'error' });
        return;
      }
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setCurrentStep(3);
        setToast({ message: 'Code verified successfully', type: 'success' });
      }, 1000);
    }
  };

  // Handle previous step
  const handlePrevious = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
      setOtp(['', '', '', '', '', '']);
    } else if (currentStep === 3) {
      setCurrentStep(2);
      setFormData((prev) => ({ ...prev, newPassword: '', confirmPassword: '' }));
    }
  };

  // Handle OTP input
  const handleOtpChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Auto-focus next
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData('Text').replace(/\D/g, '').slice(0, 6).split('');
    if (pasted.length === 6) {
      setOtp(pasted);
      setTimeout(() => {
        const lastInput = document.getElementById('otp-5');
        if (lastInput) lastInput.focus();
      }, 0);
    }
  };

  // Handle resend OTP
  const handleResendOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setResendTimer(30);
      setToast({ message: 'Verification code resent to your email', type: 'success' });
    }, 1000);
  };

  // OTP resend timer effect
  React.useEffect(() => {
    if (currentStep === 2 && resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer, currentStep]);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep === 1) {
      handleNext();
    } else if (currentStep === 2) {
      handleNext();
    } else if (currentStep === 3) {
      // Validate new password
      const newErrors = {};
      if (!formData.newPassword) {
        newErrors.newPassword = 'New password is required';
      } else if (
        formData.newPassword.length < 8 ||
        !/[A-Z]/.test(formData.newPassword) ||
        !/[a-z]/.test(formData.newPassword) ||
        !/[0-9]/.test(formData.newPassword)
      ) {
        newErrors.newPassword = 'Password must be at least 8 characters with uppercase, lowercase, and numbers';
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;

      // Reset password
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setToast({ message: 'Password reset successfully!', type: 'success' });
        setTimeout(() => navigate('/seller/login'), 1500);
      }, 1200);
    }
  };

  return (
    <>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: toast.type })}
      />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Reset Password</h1>
            <p className="text-gray-600">Recover your seller account access</p>
          </div>

          {/* Main Form */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <StepIndicator currentStep={currentStep} totalSteps={3} />
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <ForgotPasswordEmailForm
                  formData={formData}
                  errors={errors}
                  handleChange={handleChange}
                  isLoading={isLoading}
                />
              )}
              {currentStep === 2 && (
                <ForgotPasswordOtpForm
                  formData={formData}
                  otp={otp}
                  handleOtpChange={handleOtpChange}
                  handleOtpKeyDown={handleOtpKeyDown}
                  handleOtpPaste={handleOtpPaste}
                  handleResendOtp={handleResendOtp}
                  resendTimer={resendTimer}
                  isLoading={isLoading}
                  handlePrevious={handlePrevious}
                />
              )}
              {currentStep === 3 && (
                <ForgotPasswordResetForm
                  formData={formData}
                  errors={errors}
                  handleChange={handleChange}
                  showPassword={showPassword}
                  setShowPassword={setShowPassword}
                  showConfirmPassword={showConfirmPassword}
                  setShowConfirmPassword={setShowConfirmPassword}
                  isLoading={isLoading}
                  handlePrevious={handlePrevious}
                />
              )}
            </form>
          </div>

          {/* Back to Login Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Remember your password?{' '}
              <Link
                to="/seller/login"
                className="font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerForgotPassword;
