import React from 'react';

const OtpVerificationForm = ({
  formData,
  otp,
  handleOtpChange,
  handleOtpKeyDown,
  handleOtpPaste,
  handleResendOtp,
  resendTimer,
  isLoading,
  handlePrevious
}) => (
  <div className="space-y-6">
    <div className="text-center">
      <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">Verify Your Email</h3>
      <p className="text-gray-600 mb-1">We've sent a 6-digit verification code to</p>
      <p className="text-blue-600 font-medium">{formData.email}</p>
    </div>
    {/* OTP Input */}
    <div className="flex justify-center gap-2 sm:gap-3">
      {otp.map((digit, index) => (
        <input
          key={index}
          id={`otp-${index}`}
          type="text"
          maxLength={1}
          value={digit}
          onChange={(e) => handleOtpChange(index, e.target.value)}
          onKeyDown={(e) => handleOtpKeyDown(index, e)}
          onPaste={index === 0 ? handleOtpPaste : undefined}
          className="w-12 h-12 sm:w-14 sm:h-14 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
          autoComplete="off"
        />
      ))}
    </div>
    {/* Resend OTP */}
    <div className="text-center">
      <p className="text-sm text-gray-600 mb-2">Didn't receive the code?</p>
      <button
        type="button"
        onClick={handleResendOtp}
        disabled={resendTimer > 0 || isLoading}
        className={`text-sm font-medium transition-colors duration-200 ${
          resendTimer > 0 || isLoading
            ? 'text-gray-400 cursor-not-allowed'
            : 'text-blue-600 hover:text-blue-700'
        }`}
      >
        {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
      </button>
    </div>
    {/* Info Box */}
    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
      <div className="flex items-start">
        <svg className="w-5 h-5 text-yellow-600 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
        <div className="text-sm text-yellow-800">
          <p className="font-medium">Check your spam folder</p>
          <p className="mt-1">If you don't see the email in your inbox, please check your spam or junk folder.</p>
        </div>
      </div>
    </div>
    {/* Edit Email Option */}
    <div className="text-center pt-4 border-t">
      <button
        type="button"
        onClick={handlePrevious}
        className="text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
      >
        <span className="flex items-center justify-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          Change email address
        </span>
      </button>
    </div>
  </div>
);

export default OtpVerificationForm;
