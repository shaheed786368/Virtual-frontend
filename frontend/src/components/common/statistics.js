import React, { useState, useEffect, useRef } from 'react';

const Statistics = () => {
  const [counts, setCounts] = useState({
    products: 0,
    sellers: 0,
    customers: 0
  });

  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  // Target values
  const targets = {
    products: 500,
    sellers: 150,
    customers: 2000
  };

  // Intersection Observer to trigger animation when component is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [isVisible]);

  // Animate counters when component becomes visible
  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60; // 60 frames
    const stepDuration = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCounts({
        products: Math.floor(targets.products * easeOutQuart),
        sellers: Math.floor(targets.sellers * easeOutQuart),
        customers: Math.floor(targets.customers * easeOutQuart)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(targets); // Ensure final values are exact
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible]);

  const StatCard = ({ icon, value, label, iconBg }) => (
    <div className="group bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 p-8 flex flex-col items-center">
      <div className={`${iconBg} w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {icon}
        </svg>
      </div>
      <div className="text-4xl font-bold text-gray-900 mb-2">
        {value.toLocaleString()}+
      </div>
      <div className="text-gray-600 text-base font-medium">
        {label}
      </div>
    </div>
  );

  return (
    <div ref={statsRef} className="w-full py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Our Growing Community
          </h2>
          <p className="text-gray-600 text-base">
            Join thousands of satisfied users on our platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            }
            value={counts.products}
            label="Products Listed"
            iconBg="bg-blue-500"
          />
          <StatCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            }
            value={counts.sellers}
            label="Active Sellers"
            iconBg="bg-blue-500"
          />
          <StatCard
            icon={
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            }
            value={counts.customers}
            label="Happy Customers"
            iconBg="bg-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Statistics;
