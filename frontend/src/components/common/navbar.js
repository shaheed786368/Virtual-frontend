import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Handle search functionality here
    console.log("Searching for:", searchQuery);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact Us" },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-200">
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
                alt="AkkoRent"
                className="w-10 h-10 mr-2 rounded-lg object-cover"
              />
              <span className="text-blue-500">AkkoRent</span>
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
          <div className="hidden md:flex items-center flex-1 justify-between ml-8">
            <ul className="flex list-none m-0 p-0 space-x-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className={`relative font-medium py-2 no-underline transition-all duration-300 group ${
                        isActive
                          ? "text-blue-600"
                          : "text-gray-600 hover:text-blue-500"
                      }`}
                    >
                      <span className="inline-block transition-transform duration-300 group-hover:scale-105">
                        {link.label}
                      </span>
                      <span
                        className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                          isActive
                            ? "w-full bg-blue-600"
                            : "w-0 bg-blue-500 group-hover:w-full"
                        }`}
                      ></span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Search Bar */}
            <form className="mx-8" onSubmit={handleSearchSubmit}>
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-56 py-3 px-4 pr-12 border-2 border-gray-200 rounded-full outline-none focus:border-blue-500 transition-colors duration-300 text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-2 bg-transparent border-none cursor-pointer p-2 text-gray-500 hover:text-blue-500 hover:bg-gray-100 transition-all duration-300 rounded-full"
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
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                </button>
              </div>
            </form>

            {/* Seller Link */}

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              <Link
                to="/wishlist"
                className="flex items-center text-gray-600 py-2 px-4 rounded-lg hover:text-blue-500 hover:bg-gray-50 transition-all duration-300 relative space-x-2 no-underline"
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
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <span className="font-medium">Wishlist</span>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  0
                </span>
              </Link>

              <div className="mr-4">
                <Link
                  to="/seller"
                  className="flex items-center text-white bg-blue-500 py-3 px-6 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-300 space-x-2 no-underline"
                >
                  Rent Out
                </Link>
              </div>
              <Link
                to="/login"
                className="flex items-center text-white bg-blue-500 py-3 px-6 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-300 space-x-2 no-underline"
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
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>Login</span>
              </Link>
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
              className="block py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/about"
              className="block py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="block py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>

            {/* Mobile Search */}
            <form className="py-4" onSubmit={handleSearchSubmit}>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-3 px-4 pr-12 border-2 border-gray-200 rounded-full outline-none focus:border-blue-500 transition-colors duration-300"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-transparent border-none cursor-pointer p-2 text-gray-500 hover:text-blue-500 transition-colors duration-300 rounded-full"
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
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                </button>
              </div>
            </form>

            {/* mobile seller link */}
            <Link
              to="/seller"
              className="block py-3 text-gray-600 hover:text-blue-500 border-b border-gray-200 no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              Rent Out
            </Link>

            {/* Mobile Action Buttons */}
            <div className="flex flex-col space-y-3 pt-4">
              <Link
                to="/wishlist"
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
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <span className="font-medium">Wishlist</span>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  0
                </span>
              </Link>

              <Link
                to="/login"
                className="flex items-center justify-center text-white bg-blue-500 py-3 px-6 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-300 space-x-2 no-underline"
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
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>Login</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
