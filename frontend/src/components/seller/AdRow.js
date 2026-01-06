import React, { useState } from "react";
import {
  FiMoreVertical,
  FiEye,
  FiHeart,
  FiCalendar,
  FiEdit,
  FiTrash2,
  FiEyeOff,
  FiBookOpen,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiExternalLink,
} from "react-icons/fi";

const AdRow = ({ listing }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="
        bg-white border rounded-xl shadow-sm p-5 
        flex flex-col md:flex-row gap-6 relative 
        hover:shadow-lg hover:-translate-y-1 transition-all duration-300
      "
    >
      {/* ⭐ THREE DOT MENU */}
      <div className="absolute top-3 right-3 z-20">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-xl text-gray-700 hover:text-black px-2"
        >
          <FiMoreVertical />
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 bg-white border shadow-xl rounded-lg w-48 overflow-hidden">
            {[
              { label: "Edit Listing", icon: <FiEdit /> },
              { label: "Preview Listing", icon: <FiExternalLink /> },
              { label: "View Bookings", icon: <FiBookOpen /> },
              { label: "Deactivate", icon: <FiEyeOff /> },
              { label: "Delete", icon: <FiTrash2 />, danger: true },
            ].map((item, i) => (
              <button
                key={i}
                className={`flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition 
                  ${item.danger ? "text-red-500" : "text-gray-700"}`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ⭐ IMAGE */}
      <div className="flex-shrink-0 w-full md:w-44">
        <img
          src={listing.images[0]}
          alt=""
          className="w-full h-36 md:h-32 rounded-lg object-cover shadow-sm"
        />

        {/* Dates Desktop */}
        <p className="hidden md:block text-xs text-gray-500 mt-2 flex items-center gap-1">
          <FiCalendar /> FROM: Jan 01, 25 <br />
          <span className="ml-5">TO: Jan 10, 25</span>
        </p>
      </div>

      {/* ⭐ MIDDLE CONTENT */}
      <div className="flex-1 md:pr-4">
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-lg font-semibold line-clamp-1">
            {listing.title}
          </h2>

          {/* Category */}
          <span className="hidden md:inline-block px-3 py-1 text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded-md">
            {listing.category}
          </span>
        </div>

        <p className="text-gray-600 text-sm">{listing.location}</p>

        {/* PRICE */}
        <p className="font-bold text-gray-900 mt-2 text-base md:text-lg">
          {listing.currency}
          {listing.price}
          <span className="text-gray-500 text-sm"> / {listing.period}</span>
        </p>

        {/* ⭐ Stats Row */}
        <div className="flex flex-wrap items-center gap-3 mt-4 text-sm">
          {[
            {
              label: "Views",
              value: listing.views || 120,
              icon: <FiEye />,
            },
            {
              label: "Likes",
              value: listing.likes || 34,
              icon: <FiHeart />,
            },
            {
              label: "Bookings",
              value: listing.bookings?.length || 0,
              icon: <FiBookOpen />,
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-full text-gray-600 
                hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 transition-all duration-300 cursor-default"
            >
              {item.icon}
              <span className="font-medium">{item.value}</span> {item.label}
            </div>
          ))}
        </div>

        {/* Mobile dates */}
        <p className="md:hidden text-xs text-gray-500 mt-3 flex items-center gap-1">
          <FiCalendar /> FROM: Jan 01, 25 — TO: Jan 10, 25
        </p>
      </div>

      {/* ⭐ RIGHT SIDE STATUS PANEL */}
      <div className="md:w-72 w-full flex flex-col gap-3 mt-3 md:mt-0 bg-white border border-gray-200 rounded-xl shadow-sm p-4 transition-all duration-300 hover:shadow-md">
        {/* Status Badge */}
        <div
          className={`flex items-center justify-center gap-2 px-3 py-2 rounded-full font-semibold text-sm border transition-all duration-300
            ${
              listing.status === "inactive"
                ? "bg-gray-100 text-gray-700 border-gray-300"
                : listing.status === "pending"
                ? "bg-yellow-100 text-yellow-800 border-yellow-300"
                : "bg-green-100 text-green-800 border-green-300"
            }`}
        >
          {listing.status === "inactive" && <FiXCircle />}
          {listing.status === "pending" && <FiClock />}
          {listing.status === "active" && <FiCheckCircle />}

          {listing.status === "inactive" && "Inactive Listing"}
          {listing.status === "pending" && "Pending Review"}
          {listing.status === "active" && "Active Listing"}
        </div>
        {/* Info Box */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-700 text-xs md:text-sm leading-snug">
          {listing.status === "inactive" &&
            "This listing is hidden and not visible to users."}

          {listing.status === "pending" &&
            "This listing is being reviewed and will be approved soon."}

          {listing.status === "active" &&
            "Your listing is live and visible to customers."}
        </div>
        {/* ✅ Analytics Section - Always one line, compact */}
        <div className="flex items-center gap-2 mt-2 text-xs text-gray-700 whitespace-nowrap overflow-hidden">
          <div
            className="flex-1 min-w-[80px] bg-gray-50 border border-gray-100 rounded-md px-2 py-1.5 
                  text-center hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 cursor-pointer"
          >
            <p className="font-medium truncate">
              Engagement: {listing.score || 87}%
            </p>
          </div>

          <div
            className="flex-1 min-w-[80px] bg-gray-50 border border-gray-100 rounded-md px-2 py-1.5 
                  text-center hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 cursor-pointer"
          >
            <p className="font-medium truncate">
              Rating: {listing.rating || 4.5}/5
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdRow;
