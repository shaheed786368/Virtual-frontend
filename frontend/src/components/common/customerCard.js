import React from "react";

const CustomerCard = ({ className = "" }) => {
  const customers = [
    { id: 1, name: "Er Varshith", avatar: "/Varshith.jpg", rating: 5, review: "Absolutely amazing experience! The apartment was exactly as described and the host was incredibly responsive." },
    { id: 2, name: "Mr Akash", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80", rating: 4, review: "The BMW rental was in perfect condition and made my business trip so much more comfortable. Excellent service!" },
    { id: 3, name: "Miss Ayushi", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80", rating: 4, review: "Great family house with all the amenities we needed. The kids loved the garden and pool area." },
    { id: 4, name: "Mr Govind", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80", rating: 5, review: "The electric bike was perfect for exploring the city. Great battery life and smooth ride throughout my trip." },
    { id: 5, name: "Er Kaif", avatar: "/Kaif.jpg", rating: 4, review: "Outstanding service and beautiful apartment. The location was perfect and everything was spotless." },
    { id: 6, name: "Mr Sumit", avatar: "/Sumit.jpg", rating: 4, review: "Smooth car rental experience. The vehicle was clean and well-maintained. Highly recommend for business travel." },
    { id: 7, name: "Er Salman", avatar: "/Salman.jpg", rating: 5, review: "Smooth car rental experience. The vehicle was clean and well-maintained. Highly recommend for business travel." },
    { id: 8, name: "Er Saquib", avatar: "/saquib.jpg", rating: 4, review: "Smooth car rental experience. The vehicle was clean and well-maintained. Highly recommend for business travel." },
  ];

  const renderStars = (rating) => (
    <div className="flex">
      {[...Array(5)].map((_, idx) => (
        <svg
          key={idx}
          className={`w-4 h-4 ${idx < rating ? "text-yellow-400" : "text-gray-300"} fill-current`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );

  const CreateCard = ({ customerData }) => (
    <div className="bg-white rounded-lg border border-gray-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300 p-4 mx-2 w-64 sm:w-72 md:w-80 shrink-0">
      <div className="flex items-center mb-3">
        <img
          src={customerData.avatar}
          alt={customerData.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="ml-2">
          <h3 className="font-semibold text-gray-900 text-sm">
            {customerData.name}
          </h3>
        </div>
      </div>
      <div className="flex items-center mb-2">
        {renderStars(customerData.rating)}
        <span className="ml-2 text-xs font-medium text-gray-700">
          {customerData.rating}.0
        </span>
      </div>
      <blockquote className="text-gray-600 text-xs leading-relaxed mb-3">
        "{customerData.review}"
      </blockquote>
    </div>
  );

  return (
    <div className={`w-full ${className}`}>
      <style>{`
        .scroll-container {
          overflow: hidden;
          width: 100%;
        }

        .scroll-track {
          display: flex;
          width: max-content;
          animation: scroll 50s linear infinite;
        }

        .scroll-track.reverse {
          animation-direction: reverse;
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* Duplicate rows for seamless loop */
        .scroll-track > * {
          flex-shrink: 0;
        }

        .scroll-container:hover .scroll-track {
          animation-play-state: paused;
        }

        @media (max-width: 768px) {
          .scroll-track.reverse {
            display: none;
          }
          .scroll-track {
            animation-duration: 25s;
          }
        }
      `}</style>

      <div className="text-center mb-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Customer Reviews
        </h2>
        <p className="text-sm md:text-base text-gray-600">
          What our customers say about us
        </p>
      </div>

      
      <div className="scroll-container mb-6">
        <div className="scroll-track">
          {[...customers, ...customers].map((c, i) => (
            <CreateCard key={`r1-${i}`} customerData={c} />
          ))}
        </div>
      </div>

      
      <div className="scroll-container hidden md:block">
        <div className="scroll-track reverse">
          {[...customers, ...customers].map((c, i) => (
            <CreateCard key={`r2-${i}`} customerData={c} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerCard;
