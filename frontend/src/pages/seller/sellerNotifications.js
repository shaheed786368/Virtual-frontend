import React, { useState } from "react";

const SellerNotifications = () => {
  const [filter, setFilter] = useState("all");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Booking Received",
      message: "A user has booked your room at Noida Sector 62.",
      time: "2 hours ago",
      type: "booking",
      read: false,
    },
    {
      id: 2,
      title: "Payment Successful",
      message: "₹1,200 has been credited to your wallet.",
      time: "1 day ago",
      type: "payment",
      read: true,
    },
    {
      id: 3,
      title: "Profile Updated",
      message: "Your seller profile was updated successfully.",
      time: "3 days ago",
      type: "profile",
      read: true,
    },
    {
      id: 4,
      title: "New Review Received",
      message: "A customer left a 5⭐ review for your listing.",
      time: "4 days ago",
      type: "review",
      read: false,
    },
    {
      id: 5,
      title: "Document Verification Pending",
      message: "Please upload your KYC documents.",
      time: "5 days ago",
      type: "alert",
      read: true,
    },
  ]);

  const getTypeBadge = (type) => {
    const styles = {
      booking: "bg-blue-100 text-blue-700",
      payment: "bg-green-100 text-green-700",
      profile: "bg-purple-100 text-purple-700",
      review: "bg-yellow-100 text-yellow-700",
      alert: "bg-red-100 text-red-700",
    };
    return styles[type] || "bg-gray-100 text-gray-700";
  };

  const filteredNotifications =
    filter === "all"
      ? notifications
      : filter === "unread"
      ? notifications.filter((n) => !n.read)
      : notifications.filter((n) => n.type === filter);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <h1 className="text-2xl font-semibold">Notifications</h1>

        <button
          onClick={markAllRead}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Mark All as Read
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { key: "all", label: "All" },
          { key: "unread", label: "Unread" },
          { key: "booking", label: "Booking" },
          { key: "payment", label: "Payment" },
          { key: "profile", label: "Profile" },
          { key: "review", label: "Reviews" },
          { key: "alert", label: "Alerts" },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1 rounded-full text-sm border transition-all ${
              filter === f.key
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white dark:bg-gray-800 dark:border-gray-700 border-gray-200 text-gray-700 dark:text-gray-300"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No notifications found for this filter.
          </p>
        ) : (
          filteredNotifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-xl border shadow-sm hover:shadow-md transition-all cursor-pointer 
                ${
                  n.read
                    ? "bg-gray-50 dark:bg-gray-800 dark:border-gray-700"
                    : "bg-white dark:bg-gray-800 border-blue-300"
                }
              `}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2
                    className={`text-lg font-medium ${
                      !n.read ? "text-blue-600 dark:text-blue-400" : ""
                    }`}
                  >
                    {n.title}
                  </h2>
                  <p className="mt-1 text-sm opacity-90">{n.message}</p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {n.time}
                  </p>
                </div>

                <span
                  className={`text-xs px-2 py-1 rounded-full h-fit ${getTypeBadge(
                    n.type
                  )}`}
                >
                  {n.type.toUpperCase()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SellerNotifications;
