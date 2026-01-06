import React, { useState, useEffect, useRef } from 'react';
import { faqs, suggestions, contactInfo, welcomeMessage, getFallbackMessage, getContactMessage } from '../../utils/customerSupportData';

const CustomerSupportChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [relatedQuestions, setRelatedQuestions] = useState([]);
  const messagesEndRef = useRef(null);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize with welcome message when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          type: 'bot',
          text: welcomeMessage,
          timestamp: new Date()
        }
      ]);
    }
  }, [isOpen]);

  // Find matching FAQ answer
  const findAnswer = (query) => {
    const lowerQuery = query.toLowerCase();
    
    for (let faq of faqs) {
      for (let keyword of faq.keywords) {
        if (lowerQuery.includes(keyword)) {
          return {
            answer: faq.answer,
            relatedQuestions: faq.relatedQuestions || []
          };
        }
      }
    }
    
    return null;
  };

  // Handle sending message
  const handleSend = (text = inputValue) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage = {
      type: 'user',
      text: text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setShowSuggestions(false);

    // Simulate bot thinking and respond
    setTimeout(() => {
      const result = findAnswer(text);
      
      if (result) {
        const botMessage = {
          type: 'bot',
          text: result.answer,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setRelatedQuestions(result.relatedQuestions);
      } else {
        const botMessage = {
          type: 'bot',
          text: getFallbackMessage(),
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setRelatedQuestions([]);
      }
    }, 500);
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    handleSend(suggestion);
  };

  // Format timestamp
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <>
      {/* Chat Toggle Button - Responsive positioning */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-blue-500 text-white rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shadow-lg hover:bg-blue-600 transition-all duration-300 hover:scale-110"
        aria-label="Toggle chat"
      >
        {isOpen ? (
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs font-bold animate-pulse">
            !
          </span>
        )}
      </button>

      {/* Chat Window - Full screen on mobile, floating on desktop */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-20 sm:right-6 z-50 sm:w-96 bg-white sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border-0 sm:border border-gray-200 sm:max-h-[600px] h-full sm:h-auto">
          {/* Chat Header - Responsive padding and sizing */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 sm:p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                <img src="/logo.jpg" alt="AkkoRent" className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg object-cover" />
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg">AkkoRent Support</h3>
                <p className="text-xs text-blue-100">Online • Instant replies</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-blue-600 rounded-full p-1.5 sm:p-1 transition-colors flex-shrink-0"
              aria-label="Close chat"
            >
              <svg
                className="w-5 h-5 sm:w-5 sm:h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Messages Container - Responsive height and padding */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-3 py-2 sm:px-4 ${
                    message.type === 'user'
                      ? 'bg-blue-500 text-white rounded-br-none'
                      : 'bg-white text-gray-800 rounded-bl-none shadow-sm border border-gray-100'
                  }`}
                >
                  <p className="text-xs sm:text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.type === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />

            {/* Related Questions - Show after bot response */}
            {relatedQuestions.length > 0 && messages.length > 1 && (
              <div className="space-y-2 pt-2">
                <p className="text-xs text-gray-500 font-medium">💡 You might also want to know:</p>
                <div className="flex flex-col gap-1.5">
                  {relatedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(question)}
                      className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 text-xs px-3 py-2 rounded-lg border border-blue-200 hover:from-blue-100 hover:to-indigo-100 transition-all shadow-sm text-left font-medium"
                    >
                      ❓ {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Suggestions - Responsive layout */}
            {showSuggestions && messages.length === 1 && (
              <div className="space-y-2 pt-2">
                <p className="text-xs text-gray-500 font-medium">Quick questions:</p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="bg-white text-blue-500 text-xs px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full border border-blue-200 hover:bg-blue-50 transition-colors shadow-sm"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Helpline Info Banner - Responsive padding */}
          <div className="bg-yellow-50 border-t border-yellow-100 px-3 py-2 sm:px-4">
            <div className="flex items-start space-x-2">
              <svg
                className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div className="text-xs text-yellow-800">
                <p className="font-semibold">Need more help?</p>
                <p className="break-all">Call: <span className="font-bold">{contactInfo.helpline}</span></p>
              </div>
            </div>
          </div>

          {/* Input Area - Responsive padding and button size */}
          <div className="p-3 sm:p-4 bg-white border-t border-gray-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 px-3 py-2.5 sm:px-4 sm:py-3 border border-gray-300 rounded-full outline-none focus:border-blue-500 transition-colors text-sm"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-blue-600 transition-colors shadow-md flex-shrink-0"
                aria-label="Send message"
              >
                <svg
                  className="w-5 h-5 sm:w-5 sm:h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default CustomerSupportChatbot;
