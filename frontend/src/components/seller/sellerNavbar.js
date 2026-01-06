import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const SellerNavbar = ({ toggleDarkMode, darkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  return (
    <nav className=" bg-white shadow-lg sticky top-0 z-50 border-b border-gray-200 ">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              to="/"
              className="flex items-center text-gray-800 font-bold text-xl no-underline"
            >
              <img
                src="/logo.jpg"
                alt="AkkoRent Seller"
                className="w-10 h-10 mr-2"
              />
              <span className="text-blue-500">AkkoRent</span>
              {/* <span className="text-purple-500 px-1">Seller</span> */}
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div
            className="md:hidden flex flex-col cursor-pointer p-1"
            onClick={toggleMenu}
          >
            <span
              className={`w-6 h-0.5 bg-gray-800 my-0.5 transition-all duration-300 ${
                isMenuOpen ? "transform rotate-45 translate-y-1.5" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-gray-800 my-0.5 transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-gray-800 my-0.5 transition-all duration-300 ${
                isMenuOpen ? "transform -rotate-45 -translate-y-1.5" : ""
              }`}
            ></span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center flex-1 justify-between ml-4 lg:ml-8">
            <ul className="flex list-none m-0 p-0 space-x-4 lg:space-x-8">
              {[
                { to: "/", label: "Home" },
                { to: "/seller", label: "Dashboard" },
                { to: "/seller/listings", label: "My Listings" },
                // { to: "/seller/bookings", label: "Bookings" },
                // {
                //   to: "/seller/analytics",
                //   label: "Analytics",
                // },
                { to: "/seller/earnings", label: "Earnings", hideBelow: "xl" },
              ].map(({ to, label, hideBelow }) => {
                // ✅ Match exact page only
                const isActive = location.pathname === to;

                return (
                  <li
                    key={to}
                    className={hideBelow ? `hidden ${hideBelow}:block` : ""}
                  >
                    <Link
                      to={to}
                      className={`relative font-medium py-2 no-underline text-sm lg:text-base transition-colors duration-300 group ${
                        isActive
                          ? "text-blue-600 font-semibold"
                          : "text-gray-600 hover:text-blue-500"
                      }`}
                    >
                      {label}
                      <span
                        className={`absolute bottom-0 left-0 h-0.5 bg-blue-500 transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      ></span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Notifications & Profile */}
            <div className="flex items-center space-x-2 lg:space-x-4">
              <div className="flex items-center space-x-2 lg:space-x-4 mx-4 lg:mx-8">
                <Link
                  to="/seller/listings/add"
                  className="flex items-center text-white bg-gradient-to-r from-blue-500 to-purple-600 py-2 lg:py-2.5 px-4 lg:px-6 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 space-x-1 lg:space-x-2 no-underline shadow-md hover:shadow-lg transform hover:scale-105 text-sm lg:text-base"
                >
                  <svg
                    width="16"
                    height="16"
                    className="lg:w-[18px] lg:h-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  <span className="hidden lg:inline">Add Listing</span>
                  <span className="lg:hidden">Add</span>
                </Link>
              </div>

              <Link
                to="/seller/notifications"
                className={`
    relative p-2 rounded-full transition-all duration-300 no-underline
    ${
      location.pathname === "/seller/notifications"
        ? "text-blue-600 bg-blue-50"
        : "text-gray-600 hover:text-blue-500 hover:bg-gray-50"
    }
  `}
              >
                <svg
                  width="20"
                  height="20"
                  className="lg:w-6 lg:h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>

                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-xs font-bold">
                  3
                </span>
              </Link>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleProfileDropdown}
                  className="flex items-center space-x-2 lg:space-x-3 p-1 lg:p-2 text-gray-600 hover:text-blue-500 hover:bg-gray-50 rounded-lg transition-all duration-300"
                >
                  <div className="w-7 h-7 lg:w-8 lg:h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-xs lg:text-sm">
                      JS
                    </span>
                  </div>
                  <div className="hidden xl:block text-left">
                    <p className="text-sm font-medium">John Seller</p>
                    <p className="text-xs text-gray-500">Premium Seller</p>
                  </div>
                  <svg
                    width="14"
                    height="14"
                    className={`lg:w-4 lg:h-4 transition-transform duration-300 ${
                      isProfileDropdownOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6,9 12,15 18,9"></polyline>
                  </svg>
                </button>

                {/* Profile Dropdown Menu */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-lg rounded-xl shadow-2xl border border-gray-200 py-2 z-50 transition-all duration-300">
                    {/* Profile Header */}
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-900">
                        John Seller
                      </p>
                      <p className="text-sm text-gray-500">
                        john.seller@example.com
                      </p>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full mt-1">
                        Premium Seller
                      </span>
                    </div>

                    {/* Menu Options */}
                    <Link
                      to="/seller"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Dashboard
                    </Link>

                    <Link
                      to="/seller/listings"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      My Listings
                    </Link>

                    <Link
                      to="/seller/settings"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Settings
                    </Link>

                    <Link
                      to="/support"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Help & Support
                    </Link>

                    <div
                      className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-blue-50 hover:text-blue-700 transition"
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                      }}
                    >
                      <span className="text-sm">Dark Mode</span>

                      <div
                        className={`w-10 h-5 flex items-center rounded-full transition ${
                          darkMode ? "bg-blue-600" : "bg-gray-300"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 bg-white rounded-full shadow transform transition ${
                            darkMode ? "translate-x-5" : "translate-x-1"
                          }`}
                        ></div>
                      </div>
                    </div>

                    <Link
                      to="/"
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Customer View
                    </Link>

                    <div className="border-t border-gray-200 mt-2 pt-2">
                      <button
                        className="block w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          // handleLogout();
                        }}
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden transition-all duration-300 ${
            isMenuOpen
              ? "max-h-screen opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="py-4 space-y-2">
            <Link
              to="/"
              className="flex items-center py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline space-x-3"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                ></path>
              </svg>
              <span>Home</span>
            </Link>

            <Link
              to="/seller/dashboard"
              className="flex items-center py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline space-x-3"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                ></path>
              </svg>
              <span>Dashboard</span>
            </Link>

            <Link
              to="/seller/listings"
              className="flex items-center py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline space-x-3"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                ></path>
              </svg>
              <span>My Listings</span>
            </Link>

            {/* <Link
              to="/seller/bookings"
              className="flex items-center py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline space-x-3"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
              <span>Bookings</span>
            </Link> */}

            <Link
              to="/seller/analytics"
              className="flex items-center py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline space-x-3"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                ></path>
              </svg>
              <span>Analytics</span>
            </Link>

            {/* <Link
              to="/seller/earnings"
              className="flex items-center py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline space-x-3"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                ></path>
              </svg>
              <span>Earnings</span>
            </Link> */}

            {/* Mobile Quick Actions */}
            <div className="pt-4 space-y-3">
              <Link
                to="/seller/listings/add"
                className="flex items-center justify-center text-white bg-gradient-to-r from-blue-500 to-purple-600 py-3 px-6 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 space-x-2 no-underline"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                <span>Add New Listing</span>
              </Link>

              <Link
                to="/seller/notifications"
                className="flex items-center justify-center text-gray-600 py-3 px-4 rounded-lg hover:text-blue-500 hover:bg-gray-50 transition-all duration-300 relative space-x-2 no-underline"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
                <span className="font-medium">Notifications</span>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  3
                </span>
              </Link>
            </div>

            {/* Mobile Profile Section */}
            <div className="pt-4 border-t border-gray-200 mt-4">
              <div className="flex items-center space-x-3 py-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">JS</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    John Seller
                  </p>
                  <p className="text-xs text-gray-500">Premium Seller</p>
                </div>
              </div>

              <div className="space-y-1">
                <Link
                  to="/seller/profile"
                  className="flex items-center py-2 text-gray-600 hover:text-blue-500 no-underline space-x-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    ></path>
                  </svg>
                  <span className="text-sm">Profile</span>
                </Link>

                <Link
                  to="/seller/settings"
                  className="flex items-center py-2 text-gray-600 hover:text-blue-500 no-underline space-x-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    ></path>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                  </svg>
                  <span className="text-sm">Settings</span>
                </Link>

                <Link
                  to="/"
                  className="flex items-center py-2 text-gray-600 hover:text-blue-500 no-underline space-x-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                    ></path>
                  </svg>
                  <span className="text-sm">Customer View</span>
                </Link>

                <button
                  className="flex items-center w-full py-2 text-red-600 hover:text-red-700 space-x-3"
                  onClick={() => {
                    setIsMenuOpen(false);
                    // Handle logout
                  }}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    ></path>
                  </svg>
                  <span className="text-sm">Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SellerNavbar;
