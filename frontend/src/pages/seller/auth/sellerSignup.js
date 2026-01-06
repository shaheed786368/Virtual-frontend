import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Toast from '../../../components/common/Toast';
import StepIndicator from './components/StepIndicator';
import AccountDetailsForm from './components/AccountDetailsForm';
import OtpVerificationForm from './components/OtpVerificationForm';
import NavigationButtons from './components/NavigationButtons';
import { requestOTP, verifyOTP, signupUser } from '../../../services/authService';

const SellerSignup = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);


  // Toast state
  const [toast, setToast] = useState({ message: '', type: '' });

  // Form data state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    agreeToSellerPolicy: false,
    subscribeNewsletter: false,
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
  const [otpRequestId, setOtpRequestId] = useState('');

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Handle next step
  const handleNext = async () => {
    // Validate form for step 1
    if (currentStep === 1) {
      const newErrors = {};
      if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) newErrors.email = 'Invalid email';
      // Phone number is optional, no validation needed
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 8 ||
        !/[A-Z]/.test(formData.password) ||
        !/[a-z]/.test(formData.password) ||
        !/[0-9]/.test(formData.password)) {
        newErrors.password = 'Password must be at least 8 characters and include uppercase, lowercase, and numbers';
      }
      if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
      else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
      if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the Terms of Service';
      if (!formData.agreeToSellerPolicy) newErrors.agreeToSellerPolicy = 'You must agree to the Seller Policy';
      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;
      
      // Send OTP via API
      setIsLoading(true);
      try {
        const result = await requestOTP(formData.email, 'signup', 'email');
        
        if (result.success) {
          setOtpRequestId(result.otp_request_id);
          setCurrentStep(2);
          setToast({ message: 'OTP sent to your email', type: 'success' });
          setResendTimer(30);
        } else {
          setToast({ message: result.error || 'Failed to send OTP', type: 'error' });
        }
      } catch (error) {
        setToast({ message: 'Failed to send OTP. Please try again.', type: 'error' });
        console.error('OTP Request Error:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle previous step
  const handlePrevious = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
      setOtp(['', '', '', '', '', '']);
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
  const handleResendOtp = async () => {
    setIsLoading(true);
    try {
      const result = await requestOTP(formData.email, 'signup_verification', 'email');
      
      if (result.success) {
        setOtpRequestId(result.otp_request_id);
        setResendTimer(30);
        setToast({ message: 'OTP resent to your email', type: 'success' });
        // Clear previous OTP input
        setOtp(['', '', '', '', '', '']);
      } else {
        setToast({ message: result.error || 'Failed to resend OTP', type: 'error' });
      }
    } catch (error) {
      setToast({ message: 'Failed to resend OTP. Please try again.', type: 'error' });
      console.error('OTP Resend Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // OTP resend timer effect
  React.useEffect(() => {
    if (currentStep === 2 && resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer, currentStep]);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (currentStep === 1) {
      handleNext();
    } else if (currentStep === 2) {
      // Validate OTP
      const otpCode = otp.join('');
      if (otpCode.length !== 6) {
        setToast({ message: 'Please enter the 6-digit OTP', type: 'error' });
        return;
      }
      
      setIsLoading(true);
      try {
        // Step 1: Verify OTP
        const verifyResult = await verifyOTP(formData.email, otpRequestId, otpCode);
        
        if (!verifyResult.success) {
          setToast({ message: verifyResult.error || 'Invalid OTP', type: 'error' });
          setIsLoading(false);
          return;
        }
        
        // Step 2: Create user account after OTP verification
        const signupResult = await signupUser({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          password: formData.password,
        });
        
        if (signupResult.success) {
          setToast({ message: 'Signup successful!', type: 'success' });
          // Redirect to seller dashboard or login after 1.5 seconds
          setTimeout(() => {
            navigate('/seller/login');
          }, 1500);
        } else {
          setToast({ message: signupResult.error || 'Signup failed', type: 'error' });
        }
      } catch (error) {
        setToast({ message: 'An error occurred during signup. Please try again.', type: 'error' });
        console.error('Signup Error:', error);
      } finally {
        setIsLoading(false);
      }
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
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Become a Seller</h1>
            <p className="text-gray-600">Join AkkoRent and start earning by renting your items</p>
          </div>

          {/* Main Form */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <StepIndicator currentStep={currentStep} />
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <AccountDetailsForm
                  formData={formData}
                  errors={errors}
                  handleChange={handleChange}
                  showPassword={showPassword}
                  setShowPassword={setShowPassword}
                  showConfirmPassword={showConfirmPassword}
                  setShowConfirmPassword={setShowConfirmPassword}
                />
              )}
              {currentStep === 2 && (
                <OtpVerificationForm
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
              <NavigationButtons
                currentStep={currentStep}
                isLoading={isLoading}
                handleNext={handleNext}
                handlePrevious={handlePrevious}
                isOtpStep={currentStep === 2}
              />
            </form>
          </div>

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have a seller account?{' '}
              <Link 
                to="/seller/login" 
                className="font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                Sign in here
              </Link>
            </p>
          </div>

          {/* Customer Link */}
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500">
              Looking to rent items?{' '}
              <Link 
                to="/signup" 
                className="font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
              >
                Create customer account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerSignup;
