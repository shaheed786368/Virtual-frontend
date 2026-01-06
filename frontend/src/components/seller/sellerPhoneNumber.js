import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Toast from '../common/Toast';

const SellerPhoneNumber = () => {
    const navigate = useNavigate();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [countryCode, setCountryCode] = useState('+1');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [toast, setToast] = useState({ message: '', type: 'success' });

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast({ message: '', type }), 3000);
    };

    const validatePhoneNumber = (phone) => {
        // Remove all non-digit characters
        const cleanPhone = phone.replace(/\D/g, '');
        
        // Check if it's a valid phone number (10-15 digits)
        if (cleanPhone.length < 10) {
            return 'Phone number must be at least 10 digits';
        }
        if (cleanPhone.length > 15) {
            return 'Phone number is too long';
        }
        return '';
    };

    const formatPhoneNumber = (value) => {
        // Remove all non-digit characters
        const cleaned = value.replace(/\D/g, '');
        
        // Format as (XXX) XXX-XXXX for US numbers
        if (countryCode === '+1') {
            if (cleaned.length <= 3) {
                return cleaned;
            } else if (cleaned.length <= 6) {
                return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
            } else {
                return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
            }
        }
        
        // For other countries, just return the cleaned number
        return cleaned;
    };

    const handlePhoneChange = (e) => {
        const formatted = formatPhoneNumber(e.target.value);
        setPhoneNumber(formatted);
        
        // Clear error when user starts typing
        if (error) {
            setError('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const validationError = validatePhoneNumber(phoneNumber);
        if (validationError) {
            setError(validationError);
            showToast(validationError, 'error');
            return;
        }

        setIsLoading(true);
        
        try {
            // TODO: Replace with actual API call
            // Simulate API call to save phone number
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const cleanPhone = phoneNumber.replace(/\D/g, '');
            const fullPhone = `${countryCode}${cleanPhone}`;
            
            console.log('Saving seller phone number:', fullPhone);
            
            // Update seller profile with phone number
            const sellerAuth = JSON.parse(localStorage.getItem('sellerAuth') || '{}');
            localStorage.setItem('sellerAuth', JSON.stringify({
                ...sellerAuth,
                phoneNumber: fullPhone,
                phoneVerified: false
            }));

            showToast('Phone number saved successfully!', 'success');
            
            // Redirect to seller dashboard
            setTimeout(() => {
                navigate('/seller');
            }, 1000);
            
        } catch (error) {
            console.error('Error saving phone number:', error);
            showToast('Failed to save phone number. Please try again.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSkip = () => {
        // Mark that user skipped phone number entry
        const sellerAuth = JSON.parse(localStorage.getItem('sellerAuth') || '{}');
        localStorage.setItem('sellerAuth', JSON.stringify({
            ...sellerAuth,
            phoneSkipped: true
        }));

        showToast('You can add your phone number later from settings', 'info');
        
        // Redirect to seller dashboard
        setTimeout(() => {
            navigate('/seller');
        }, 1000);
    };

    const countryCodes = [
        { code: '+1', country: 'US/CA', flag: '🇺🇸' },
        { code: '+44', country: 'UK', flag: '🇬🇧' },
        { code: '+91', country: 'India', flag: '🇮🇳' },
        { code: '+86', country: 'China', flag: '🇨🇳' },
        { code: '+81', country: 'Japan', flag: '🇯🇵' },
        { code: '+49', country: 'Germany', flag: '🇩🇪' },
        { code: '+33', country: 'France', flag: '🇫🇷' },
        { code: '+61', country: 'Australia', flag: '🇦🇺' },
    ];

    return (
        <>
            <Toast 
                message={toast.message} 
                type={toast.type} 
                onClose={() => setToast({ message: '', type: toast.type })} 
            />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center py-12 px-4">
                <div className="max-w-md w-full">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Add Your Phone Number</h1>
                        <p className="text-gray-600">Help buyers contact you easily about your products</p>
                    </div>

                    {/* Phone Number Form */}
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Info Banner */}
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                                <div className="flex items-start">
                                    <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                    </svg>
                                    <div className="text-sm text-blue-800">
                                        <p className="font-medium mb-1">Why we need your phone number?</p>
                                        <ul className="text-blue-700 list-disc list-inside space-y-1">
                                            <li>Buyers can reach you quickly</li>
                                            <li>Receive important order notifications</li>
                                            <li>Verify your seller account</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Phone Number Field */}
                            <div>
                                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone Number
                                </label>
                                <div className="flex gap-2">
                                    {/* Country Code Select */}
                                    <div className="relative w-32">
                                        <select
                                            value={countryCode}
                                            onChange={(e) => setCountryCode(e.target.value)}
                                            className="w-full pl-3 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer"
                                        >
                                            {countryCodes.map((item) => (
                                                <option key={item.code} value={item.code}>
                                                    {item.flag} {item.code}
                                                </option>
                                            ))}
                                        </select>
                                        <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Phone Input */}
                                    <div className="flex-1 relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <input
                                            type="tel"
                                            id="phoneNumber"
                                            name="phoneNumber"
                                            value={phoneNumber}
                                            onChange={handlePhoneChange}
                                            placeholder={countryCode === '+1' ? '(555) 123-4567' : '1234567890'}
                                            className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 ${
                                                error 
                                                    ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                                                    : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'
                                            }`}
                                        />
                                    </div>
                                </div>
                                {error && (
                                    <p className="mt-2 text-sm text-red-600 flex items-center">
                                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                        {error}
                                    </p>
                                )}
                            </div>

                            {/* Privacy Notice */}
                            <div className="flex items-start p-3 bg-gray-50 rounded-lg">
                                <svg className="w-5 h-5 text-gray-500 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <p className="text-xs text-gray-600">
                                    Your phone number will be kept private and only shared with verified buyers for product inquiries.
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-3">
                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-all duration-200 transform ${
                                        isLoading 
                                            ? 'bg-blue-400 cursor-not-allowed' 
                                            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 hover:shadow-lg active:scale-95'
                                    }`}
                                >
                                    {isLoading ? (
                                        <div className="flex items-center justify-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Saving...
                                        </div>
                                    ) : (
                                        <span className="flex items-center justify-center">
                                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            Save Phone Number
                                        </span>
                                    )}
                                </button>

                                {/* Skip Button */}
                                <button
                                    type="button"
                                    onClick={handleSkip}
                                    disabled={isLoading}
                                    className="w-full py-3 px-4 rounded-lg font-medium text-gray-600 bg-white border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Skip for Now
                                </button>
                            </div>

                            {/* Additional Info */}
                            <p className="text-xs text-center text-gray-500 mt-4">
                                You can add or update your phone number anytime from your seller dashboard settings.
                            </p>
                        </form>
                    </div>

                    {/* Benefits Section */}
                    <div className="mt-6 bg-white rounded-xl shadow-md border border-gray-100 p-6">
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Benefits of Adding Phone Number</h3>
                        <div className="space-y-3">
                            <div className="flex items-start">
                                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Faster Communication</p>
                                    <p className="text-xs text-gray-600">Respond to buyer inquiries instantly via call or text</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Increased Trust</p>
                                    <p className="text-xs text-gray-600">Verified sellers get more inquiries and sales</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Order Updates</p>
                                    <p className="text-xs text-gray-600">Receive SMS notifications for new orders and messages</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SellerPhoneNumber;
