import React from "react";
import { Link } from "react-router-dom";
import {
  FiTrendingUp,
  FiPackage,
  FiStar,
  FiUsers,
  FiZap,
  FiEye,
  FiHeart,
} from "react-icons/fi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// SellerDashboard (Dummy Data Only)
const SellerDashboard = () => {
  // ----- DUMMY DATA -----
  const stats = [
    {
      title: "Total Revenue",
      value: "$3,245",
      change: "+12%",
      color: "bg-blue-50",
      icon: <FiTrendingUp className="w-6 h-6 text-blue-600" />,
    },
    {
      title: "Orders This Month",
      value: "34",
      change: "+8%",
      color: "bg-green-50",
      icon: <FiPackage className="w-6 h-6 text-green-600" />,
    },
    {
      title: "Active Rentals",
      value: "6",
      change: "Stable",
      color: "bg-yellow-50",
      icon: <FiStar className="w-6 h-6 text-yellow-600" />,
    },
    {
      title: "Total Customers",
      value: "120+",
      change: "+5%",
      color: "bg-purple-50",
      icon: <FiUsers className="w-6 h-6 text-purple-600" />,
    },
  ];

  const performanceStats = [
    { title: "Conversion Rate", value: "32%", change: "+4%" },
    { title: "Avg Response Time", value: "1.4 hrs", change: "Fast" },
    { title: "Customer Rating", value: "4.6/5", change: "Improved" },
    { title: "Monthly Growth", value: "18%", change: "+3%" },
  ];

  const revenueData = [
    { name: "Jan", revenue: 400, previous: 300 },
    { name: "Feb", revenue: 300, previous: 280 },
    { name: "Mar", revenue: 500, previous: 350 },
    { name: "Apr", revenue: 700, previous: 620 },
    { name: "May", revenue: 650, previous: 540 },
    { name: "Jun", revenue: 900, previous: 720 },
  ];

  const categoryData = [
    { name: "Camera Gear", value: 45 },
    { name: "Vehicles", value: 30 },
    { name: "Electronics", value: 25 },
  ];

  const listings = [
    {
      title: "Canon EOS DSLR Camera",
      views: 540,
      likes: 82,
      bookings: 14,
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&w=800&q=80",
    },
    {
      title: "Gaming Laptop",
      views: 410,
      likes: 65,
      bookings: 10,
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&w=800&q=80",
    },
    {
      title: "Royal Enfield Classic 350",
      views: 360,
      likes: 58,
      bookings: 7,
      img: "https://images.unsplash.com/photo-1542382257-80dedb725088?auto=format&w=800&q=80",
    },
  ];

  const messages = [
    "Rohit: Is the DSLR available on weekends?",
    "Ankit: Can you deliver laptop to Sector 62?",
    "Megha: Need the bike for 2 days.",
    "Vishal: Is there any discount for students?",
  ];

  const tips = [
    "Add more photos to increase bookings.",
    "Respond quickly to get higher ratings.",
    "Update unavailable items to avoid cancellations.",
  ];

  // ----- RENDER -----
  return (
    <div className="min-h-screen bg-gray-100 p-6 ">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 ">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border shadow ">
            <div className={`${s.color} p-3 rounded-lg w-fit mb-3`}>
              {s.icon}
            </div>
            <p className="text-gray-500 text-sm">{s.title}</p>
            <h2 className="text-2xl font-bold">{s.value}</h2>
            <span className="text-xs text-green-600 font-medium">
              {s.change}
            </span>
          </div>
        ))}
      </div>

      {/* Performance Overview */}
      <h3 className="text-lg font-semibold mb-3">Performance Overview</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10 ">
        {performanceStats.map((p, i) => (
          <div
            key={i}
            className="bg-white border rounded-xl p-5 shadow text-center "
          >
            <p className="text-gray-500 text-sm">{p.title}</p>
            <h2 className="text-xl font-bold mt-1">{p.value}</h2>
            <span className="text-xs text-blue-600">{p.change}</span>
          </div>
        ))}
      </div>

      {/* Revenue + Categories Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 ">
        <div className="bg-white rounded-xl border shadow p-6 lg:col-span-2 ">
          <h3 className="text-lg font-semibold mb-1">Revenue Overview</h3>
          <p className="text-sm text-gray-500 mb-4">
            Your monthly earning pattern with last month's comparison.
          </p>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                {/* Gradient Background */}
                <defs>
                  <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    padding: "10px",
                    border: "1px solid #e5e7eb",
                  }}
                  formatter={(value) => [`₹${value}`, "Revenue"]}
                />

                {/* Smooth Gradient Area */}
                <div
                  type="monotone"
                  dataKey="revenue"
                  stroke="none"
                  fill="url(#revGradient)"
                />

                {/* Main Revenue Line */}
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 8, strokeWidth: 2, stroke: "#1d4ed8" }}
                />

                {/* Comparison Line */}
                <LineChart
                  type="monotone"
                  dataKey="previous"
                  stroke="#9ca3af"
                  strokeDasharray="5 5"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Growth Insight */}
          <p className="text-xs text-green-600 mt-2">
            📈 Revenue up by <span className="font-semibold">14%</span> compared
            to last month.
          </p>
        </div>

        <div className="bg-white rounded-xl border shadow p-6 ">
          <h3 className="text-lg font-semibold mb-1">Category Performance</h3>
          <p className="text-sm text-gray-500 mb-4">
            Breakdown of bookings across your product categories (last 30 days).
          </p>

          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={85}
                  label={(entry) => `${entry.name} ${entry.value}%`}
                >
                  {categoryData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={["#2563eb", "#16a34a", "#f59e0b", "#ec4899"][i % 4]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Category breakdown list */}
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            {categoryData.map((c, i) => (
              <li key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: [
                        "#2563eb",
                        "#16a34a",
                        "#f59e0b",
                        "#ec4899",
                      ][i % 4],
                    }}
                  ></span>
                  {c.name}
                </div>
                <span className="font-medium">{c.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent Activity + Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-xl border shadow p-6 lg:col-span-2 ">
          <h3 className="text-lg font-semibold mb-4">Top Listings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {listings.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border shadow hover:shadow-lg transition overflow-hidden "
              >
                <img
                  src={item.img}
                  className="w-full h-40 object-cover"
                  alt={item.title}
                />
                <div className="p-4 ">
                  <h4 className="font-semibold text-gray-800">{item.title}</h4>
                  <div className="flex justify-between mt-3 text-sm text-gray-500">
                    <span className="flex gap-1 items-center">
                      <FiEye className="w-4 h-4" /> {item.views}
                    </span>
                    <span className="flex gap-1 items-center">
                      <FiHeart className="w-4 h-4" /> {item.likes}
                    </span>
                    <span className="flex gap-1 items-center">
                      <FiPackage className="w-4 h-4" /> {item.bookings}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="bg-white rounded-xl border shadow p-6 ">
          <h3 className="text-lg font-semibold mb-4">Recent Messages</h3>
          <ul className="space-y-3 text-gray-600">
            {messages.map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <FiZap className="text-blue-500 mt-1" />
                <div>
                  <p className="text-sm">{m}</p>
                  <p className="text-xs text-gray-400">2 hours ago</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Link
              to="/seller/messages"
              className="text-blue-600 text-sm hover:underline"
            >
              View all messages →
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions — upgraded (Manage Bookings + Boost + Payouts + Alerts) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 ">
        {/* Manage Bookings */}
        <Link
          to="/seller/bookings"
          className="p-6 bg-white border rounded-xl shadow hover:shadow-md transition flex flex-col justify-between "
        >
          <div>
            <h3 className="font-semibold text-gray-900">Manage Bookings</h3>
            <p className="text-sm text-gray-500 mt-1">
              View requests, accept or decline
            </p>

            <div className="flex gap-3 mt-4">
              <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                Pending 3
              </span>
              <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">
                Active 6
              </span>
              <span className="text-xs bg-red-50 text-red-700 px-2 py-1 rounded-full">
                Canceled 1
              </span>
            </div>
          </div>

          <div className="mt-4">
            <button className="text-sm bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition">
              Go to bookings
            </button>
          </div>
        </Link>

        {/* Boost Listing (Promote) */}
        <div className="p-6 bg-white border rounded-xl shadow hover:shadow-md transition flex flex-col justify-between ">
          <div>
            <h3 className="font-semibold text-gray-900">Promote Listing</h3>
            <p className="text-sm text-gray-500 mt-1">
              Quick boost to get more views
            </p>

            <div className="mt-4 space-y-2">
              <div className="text-sm text-gray-600">
                Recommended: <strong>Gaming Laptop</strong>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <select className="border rounded px-2 py-1 text-sm">
                  <option>24 hours — $2</option>
                  <option>3 days — $5</option>
                  <option>7 days — $9</option>
                </select>
                <button className="text-sm bg-yellow-500 text-white px-3 py-2 rounded-lg hover:bg-yellow-600 transition">
                  Boost
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 text-xs text-gray-400">
            Estimated impressions: <strong>120–450</strong>
          </div>
        </div>

        {/* Payout Summary / Alerts */}
        <div className="p-6 bg-white border rounded-xl shadow hover:shadow-md transition flex flex-col justify-between ">
          <div>
            <h3 className="font-semibold text-gray-900">Payout Summary</h3>
            <p className="text-sm text-gray-500 mt-1">
              Wallet balance & next payout
            </p>

            <div className="mt-4">
              <div className="text-2xl font-bold">$1,280</div>
              <div className="text-sm text-gray-500 mt-1">
                Next payout: <strong>Nov 20, 2025</strong>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="text-sm bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition">
                Withdraw
              </button>
              <Link
                to="/seller/earnings"
                className="text-sm px-3 py-2 rounded-lg border"
              >
                Statements
              </Link>
            </div>
          </div>

          <div className="mt-4 text-xs text-red-500">
            <strong>Alerts:</strong> 2 pending settlements
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
