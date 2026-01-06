import { useState } from "react";

const SellerSettings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Dummy Data
  const [profile, setProfile] = useState({
    name: "Saurabh Mishra",
    email: "saurabh@example.com",
    phone: "+91 9876543210",
    address: "Noida, Uttar Pradesh",
    photo: "/Kaif.jpg",
  });

  const [business, setBusiness] = useState({
    businessName: "Saurabh Store",
    gst: "",
    storeAddress: "Greater Noida",
    support: "+91 9000000000",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    bookings: true,
    payments: false,
  });

  const [preferences, setPreferences] = useState({
    currency: "INR",
    theme: "light",
    language: "English",
  });

  // Sidebar Options
  const tabs = [
    "profile",
    "business",
    "security",
    "notifications",
    "preferences",
    "account",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* HEADING */}
      <h1 className="text-3xl font-bold mb-8">Seller Settings</h1>

      <div className="flex gap-6">
        {/* ---------- SIDEBAR (Desktop Only) ---------- */}
        <div className="hidden md:block w-64 bg-white shadow-lg rounded-xl border p-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`w-full text-left px-5 py-3 my-1 rounded-lg transition-all capitalize 
                ${
                  activeTab === tab
                    ? "bg-blue-600 text-white font-semibold shadow"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.replace("-", " ")}
            </button>
          ))}
        </div>

        {/* ---------- MOBILE ACCORDION (instead of dropdown) ---------- */}
        <div className="md:hidden w-full">
          {tabs.map((tab) => (
            <div key={tab} className="mb-3 border rounded-lg bg-white shadow">
              {/* Accordion Header */}
              <button
                className="w-full flex justify-between items-center px-4 py-3 text-left font-medium capitalize"
                onClick={() => setActiveTab(activeTab === tab ? "" : tab)}
              >
                {tab.replace("-", " ")}
                <span
                  className={`transition-transform duration-300 ${
                    activeTab === tab ? "rotate-180" : "rotate-0"
                  }`}
                >
                  {/* Angular bracket up/down icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-gray-700"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </button>

              {/* Accordion Content */}
              {activeTab === tab && (
                <div className="p-4 border-t animate-fadeIn">
                  {/* PROFILE (Mobile) */}
                  {tab === "profile" && (
                    <div className="mt-3">
                      <h2 className="text-lg font-semibold mb-3">
                        Profile Information
                      </h2>

                      <div className="flex items-center gap-4 mb-4">
                        <img
                          src={profile.photo}
                          className="w-16 h-16 rounded-full object-cover border"
                        />
                        <button className="px-3 py-2 bg-gray-200 rounded-md text-sm">
                          Upload New Photo
                        </button>
                      </div>

                      <div className="flex flex-col gap-3">
                        <input
                          className="p-3 border rounded"
                          value={profile.name}
                        />
                        <input
                          className="p-3 border rounded"
                          value={profile.email}
                        />
                        <input
                          className="p-3 border rounded"
                          value={profile.phone}
                        />
                        <input
                          className="p-3 border rounded"
                          value={profile.address}
                        />
                      </div>

                      <button className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md w-fit">
                        Save Changes
                      </button>
                    </div>
                  )}

                  {/* BUSINESS (Mobile) */}
                  {tab === "business" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-3">
                        Business Info
                      </h2>
                      <div className="flex flex-col gap-3">
                        <input
                          className="p-3 border rounded"
                          value={business.businessName}
                        />
                        <input
                          className="p-3 border rounded"
                          value={business.gst}
                        />
                        <input
                          className="p-3 border rounded"
                          value={business.storeAddress}
                        />
                        <input
                          className="p-3 border rounded"
                          value={business.support}
                        />
                      </div>

                      <button className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md w-fit">
                        Save Business Info
                      </button>
                    </div>
                  )}

                  {/* SECURITY (Mobile) */}
                  {tab === "security" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-3">
                        Security Settings
                      </h2>
                      <input
                        className="p-3 border rounded mb-2"
                        placeholder="Current Password"
                      />
                      <input
                        className="p-3 border rounded mb-2"
                        placeholder="New Password"
                      />
                      <input
                        className="p-3 border rounded mb-2"
                        placeholder="Confirm Password"
                      />

                      <label className="flex items-center gap-2 mt-2">
                        <input type="checkbox" /> Enable Two-Factor
                        Authentication
                      </label>

                      <button className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md w-fit">
                        Update Password
                      </button>
                    </div>
                  )}

                  {/* NOTIFICATIONS (Mobile) */}
                  {tab === "notifications" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-4">
                        Notifications
                      </h2>

                      <div className="flex flex-col gap-4">
                        {[
                          { key: "email", label: "Email Notifications" },
                          { key: "bookings", label: "Booking Updates" },
                          { key: "payments", label: "Payment Alerts" },
                        ].map((item) => (
                          <div
                            key={item.key}
                            className="flex items-center justify-between"
                          >
                            <span className="text-gray-800 text-sm">
                              {item.label}
                            </span>

                            {/* Toggle Switch */}
                            <button
                              onClick={() =>
                                setNotifications({
                                  ...notifications,
                                  [item.key]: !notifications[item.key],
                                })
                              }
                              className={`w-12 h-6 flex items-center rounded-full p-1 transition-all duration-300 ${
                                notifications[item.key]
                                  ? "bg-blue-600"
                                  : "bg-gray-300"
                              }`}
                            >
                              <div
                                className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-300 ${
                                  notifications[item.key]
                                    ? "translate-x-6"
                                    : "translate-x-0"
                                }`}
                              ></div>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PREFERENCES (Mobile) */}
                  {tab === "preferences" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-3">
                        Preferences
                      </h2>

                      <select
                        className="p-3 border rounded mb-3"
                        value={preferences.theme}
                      >
                        <option value="light">Light Mode</option>
                        <option value="dark">Dark Mode</option>
                      </select>

                      <select
                        className="p-3 border rounded mb-3"
                        value={preferences.currency}
                      >
                        <option value="INR">INR (₹)</option>
                        <option value="USD">USD ($)</option>
                      </select>

                      <select
                        className="p-3 border rounded"
                        value={preferences.language}
                      >
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Spanish</option>
                      </select>
                    </div>
                  )}

                  {/* ACCOUNT (Mobile) */}
                  {tab === "account" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-4">Account</h2>

                      <div className="flex flex-col gap-4">
                        {/* Download My Data */}
                        <button className="flex items-center gap-2 px-4 py-2 border border-gray-400 rounded-md text-gray-800 hover:bg-gray-100 transition-all duration-200 w-fit text-sm">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M12 3v12m0 0l4-4m-4 4l-4-4M4 19h16" />
                          </svg>
                          Download My Data
                        </button>

                        {/* Delete Account */}
                        <button
                          className="flex items-center gap-2 px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition-all duration-200 w-fit text-sm"
                          onClick={() => setShowDeleteModal(true)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6l1-2H8l1 2z" />
                          </svg>
                          Delete Account
                        </button>

                        {/* Logout */}
                        <button
                          className="flex items-center gap-2 px-4 py-2 border border-black text-black rounded-md hover:bg-black hover:text-white transition-all duration-200 w-fit text-sm"
                          onClick={() => setShowLogoutModal(true)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M15 3h4v18h-4M10 17l5-5-5-5M15 12H3" />
                          </svg>
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ---------- RIGHT CONTENT PANEL (Desktop) ---------- */}
        <div className="hidden md:block flex-1 bg-white shadow-lg rounded-xl p-7 border animate-fadeIn">
          {/* ========== PROFILE ========== */}
          {activeTab === "profile" && (
            <div>
              <h2 className="text-xl font-semibold mb-5">
                Profile Information
              </h2>

              {/* Profile Photo */}
              <div className="flex items-center gap-6 mb-6 relative">
                <div className="relative group w-24 h-24">
                  <img
                    src={profile.photo}
                    className="w-24 h-24 rounded-full border shadow object-cover"
                  />

                  <div
                    className="absolute inset-0 bg-black bg-opacity-50 text-white rounded-full
                    flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                  >
                    Change
                  </div>
                </div>

                <button className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">
                  Upload New Photo
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  className="p-3 border rounded-md"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                />

                <input
                  className="p-3 border rounded-md"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                />

                <input
                  className="p-3 border rounded-md"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                />

                <input
                  className="p-3 border rounded-md"
                  value={profile.address}
                  onChange={(e) =>
                    setProfile({ ...profile, address: e.target.value })
                  }
                />
              </div>

              <button className="px-6 py-3 bg-blue-600 text-white rounded-md mt-6 hover:bg-blue-700">
                Save Changes
              </button>
            </div>
          )}

          {/* ========== BUSINESS ========== */}
          {activeTab === "business" && (
            <div>
              <h2 className="text-xl font-semibold mb-5">Business Details</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  className="p-3 border rounded-md"
                  value={business.businessName}
                  onChange={(e) =>
                    setBusiness({ ...business, businessName: e.target.value })
                  }
                />

                <input
                  className="p-3 border rounded-md"
                  placeholder="GST Number"
                  value={business.gst}
                  onChange={(e) =>
                    setBusiness({ ...business, gst: e.target.value })
                  }
                />

                <input
                  className="p-3 border rounded-md"
                  value={business.storeAddress}
                  onChange={(e) =>
                    setBusiness({ ...business, storeAddress: e.target.value })
                  }
                />

                <input
                  className="p-3 border rounded-md"
                  value={business.support}
                  onChange={(e) =>
                    setBusiness({ ...business, support: e.target.value })
                  }
                />
              </div>

              <button className="px-6 py-3 bg-blue-600 text-white mt-6 rounded-md hover:bg-blue-700">
                Save Business Info
              </button>
            </div>
          )}

          {/* ========== SECURITY ========== */}
          {activeTab === "security" && (
            <div>
              <h2 className="text-xl font-semibold mb-5">Security Settings</h2>

              <div className="flex flex-col gap-4">
                <input
                  className="p-3 border rounded-md"
                  placeholder="Current Password"
                />
                <input
                  className="p-3 border rounded-md"
                  placeholder="New Password"
                />
                <input
                  className="p-3 border rounded-md"
                  placeholder="Confirm Password"
                />

                <label className="flex items-center gap-3 mt-3">
                  <input type="checkbox" />
                  Enable Two Factor Authentication (2FA)
                </label>
              </div>

              <button className="px-6 py-3 bg-blue-600 text-white mt-6 rounded-md hover:bg-blue-700">
                Update Password
              </button>
            </div>
          )}

          {/* ========== NOTIFICATIONS ========== */}
          {activeTab === "notifications" && (
            <div>
              <h2 className="text-xl font-semibold mb-5">Notifications</h2>

              <div className="flex flex-col gap-4">
                {[
                  { key: "email", label: "Email Notifications" },
                  { key: "bookings", label: "Booking Updates" },
                  { key: "payments", label: "Payment Alerts" },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between"
                  >
                    <span className="text-gray-800">{item.label}</span>

                    {/* Toggle Switch */}
                    <button
                      onClick={() =>
                        setNotifications({
                          ...notifications,
                          [item.key]: !notifications[item.key],
                        })
                      }
                      className={`w-12 h-6 flex items-center rounded-full p-1 transition-all duration-300 ${
                        notifications[item.key] ? "bg-blue-600" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-300 ${
                          notifications[item.key]
                            ? "translate-x-6"
                            : "translate-x-0"
                        }`}
                      ></div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== PREFERENCES ========== */}
          {activeTab === "preferences" && (
            <div>
              <h2 className="text-xl font-semibold mb-5">Preferences</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <select
                  className="p-3 border rounded-md"
                  value={preferences.theme}
                  onChange={(e) =>
                    setPreferences({ ...preferences, theme: e.target.value })
                  }
                >
                  <option value="light">Light Mode</option>
                  <option value="dark">Dark Mode</option>
                </select>

                <select
                  className="p-3 border rounded-md"
                  value={preferences.currency}
                  onChange={(e) =>
                    setPreferences({ ...preferences, currency: e.target.value })
                  }
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                </select>

                <select
                  className="p-3 border rounded-md"
                  value={preferences.language}
                  onChange={(e) =>
                    setPreferences({ ...preferences, language: e.target.value })
                  }
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Spanish</option>
                </select>
              </div>
            </div>
          )}

          {/* ========== ACCOUNT ========== */}
          {activeTab === "account" && (
            <div>
              <h2 className="text-xl font-semibold mb-6">Account</h2>

              <div className="flex flex-col gap-4">
                {/* Download My Data */}
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-400 rounded-md text-gray-800 hover:bg-gray-100 transition-all duration-200 w-fit text-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 3v12m0 0l4-4m-4 4l-4-4M4 19h16" />
                  </svg>
                  Download My Data
                </button>

                {/* Delete Account */}
                <button
                  className="flex items-center gap-2 px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition-all duration-200 w-fit text-sm"
                  onClick={() => setShowDeleteModal(true)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6l1-2H8l1 2z" />
                  </svg>
                  Delete Account
                </button>

                {/* Logout */}
                <button
                  className="flex items-center gap-2 px-4 py-2 border border-black text-black rounded-md hover:bg-black hover:text-white transition-all duration-200 w-fit text-sm"
                  onClick={() => setShowLogoutModal(true)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M15 3h4v18h-4M10 17l5-5-5-5M15 12H3" />
                  </svg>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =================== LOGOUT MODAL =================== */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-80 p-6 rounded-xl shadow-xl">
            <h2 className="text-xl font-semibold mb-2">Logout?</h2>
            <p className="text-gray-600 mb-5">
              Are you sure you want to logout from your account?
            </p>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-200 rounded-md"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-black text-white rounded-md">
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================== DELETE MODAL =================== */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-80 p-6 rounded-xl shadow-xl">
            <h2 className="text-xl font-semibold mb-2 text-red-600">
              Delete Account?
            </h2>
            <p className="text-gray-600 mb-5">
              This action is permanent. All your data will be erased.
            </p>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-200 rounded-md"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-red-600 text-white rounded-md">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerSettings;
